import os
from datetime import datetime
import json
from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from werkzeug.security import check_password_hash, generate_password_hash

from database import get_db_connection, init_db

app = Flask(__name__)
app.secret_key = os.environ.get('BILLING_SECRET_KEY') or os.urandom(24)

init_db()


def _cek_password(password_tersimpan, password_input):
    if password_tersimpan.startswith(('scrypt:', 'pbkdf2:')):
        return check_password_hash(password_tersimpan, password_input)
    return password_tersimpan == password_input


@app.before_request
def wajib_login():
    if request.endpoint in ('login', 'static'):
        return None
    if not session.get('user_id'):
        return redirect(url_for('login'))
    return None


@app.route('/login', methods=['GET', 'POST'])
def login():
    pesan_error = None
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')
        conn = get_db_connection()
        row = conn.execute("SELECT id, username, password FROM users WHERE username = ?", (username,)).fetchone()
        conn.close()
        if row and _cek_password(row["password"], password):
            session['user_id'] = row["id"]
            session['username'] = row["username"]
            return redirect(url_for('home'))
        pesan_error = "Username atau password salah."
    return render_template('login.html', pesan_error=pesan_error)


@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))


def ambil_pengaturan(kunci, default=None):
    conn = get_db_connection()
    row = conn.execute("SELECT nilai FROM pengaturan WHERE kunci = ?", (kunci,)).fetchone()
    conn.close()
    return row["nilai"] if row else default


def simpan_pengaturan(kunci, nilai):
    conn = get_db_connection()
    conn.execute(
        "INSERT INTO pengaturan (kunci, nilai) VALUES (?, ?) ON CONFLICT(kunci) DO UPDATE SET nilai = excluded.nilai",
        (kunci, nilai),
    )
    conn.commit()
    conn.close()


def ambil_username_online():
    """Ambil username hotspot yang sedang online dari MikroTik tersimpan.

    Mengembalikan (daftar_username_lowercase, terhubung).
    """
    host = ambil_pengaturan('mikrotik_host')
    if not host:
        return set(), False
    from mikrotik import MikrotikManager
    manager = MikrotikManager(
        host,
        ambil_pengaturan('mikrotik_username', 'admin'),
        ambil_pengaturan('mikrotik_password', ''),
        timeout=3,
    )
    success, _ = manager.connect()
    if not success:
        return set(), False
    try:
        active = manager.get_active_users()
    except Exception:
        active = []
    finally:
        manager.disconnect()
    usernames = set()
    for a in active:
        if isinstance(a, dict) and a.get('user'):
            usernames.add(str(a['user']).strip().lower())
    return usernames, True


def _format_rupiah(nilai):
    return f"Rp {int(nilai):,}".replace(",", ".")


def _baris_ke_pelanggan(row):
    """Konversi baris SQLite ke dict pelanggan yang dipakai template."""
    paket_nama = row["nama_paket"] or ""
    harga = int(row["harga"] or 0)
    paket_tampil = f"{paket_nama} ({_format_rupiah(harga)})".strip() if paket_nama else f"Paket ({_format_rupiah(harga)})"
    return {
        "id": row["id"],
        "nama": row["nama"],
        "user": row["username"],
        "paket_id": row["paket_id"],
        "paket": paket_tampil,
        "harga": harga,
        "status": row["status"] or "Belum Bayar",
        "nunggak": bool(row["nunggak"]),
        "periode_nunggak": row["periode_nunggak"],
    }


def load_pelanggan():
    conn = get_db_connection()
    rows = conn.execute(
        """SELECT p.*, k.nama_paket
           FROM pelanggan p
           LEFT JOIN paket k ON k.id = p.paket_id
           ORDER BY p.id"""
    ).fetchall()
    conn.close()
    return [_baris_ke_pelanggan(r) for r in rows]


def _label_paket(harga_val):
    if harga_val % 1000 == 0:
        return f"Paket {harga_val // 1000}K"
    return f"Paket {harga_val}"


def _harga_dari_teks(teks):
    """Ambil angka harga dari input seperti '70000', '70k', 'Paket 70K', 'Rp 70.000'."""
    import re
    bersih = teks.replace(".", "").replace(",", "")
    if bersih.isdigit():
        return int(bersih)
    m = re.search(r'(\d+)\s*[kK]\b', bersih)
    if m:
        return int(m.group(1)) * 1000
    m = re.search(r'rp\s*(\d+)', bersih, re.IGNORECASE)
    if m:
        return int(m.group(1))
    m = re.search(r'\d+', bersih)
    if m:
        return int(m.group(0))
    return None


def resolve_paket(paket_text, harga_input=None):
    """Tentukan paket dari input bebas: ketik '70000' -> Paket 70K, harga 70000."""
    if harga_input is not None and str(harga_input).strip():
        paket_text = f"{paket_text or ''} {harga_input}".strip()
    paket_text = (paket_text or "").strip()

    # 1) coba cocokkan nama paket yang sudah ada (kecuali input murni angka)
    if not paket_text.replace(".", "").replace(" ", "").isdigit():
        conn = get_db_connection()
        row = conn.execute(
            "SELECT id, harga FROM paket WHERE nama_paket = ? OR nama_paket LIKE ? ORDER BY id LIMIT 1",
            (paket_text, f"%{paket_text}%"),
        ).fetchone()
        conn.close()
        if row:
            return row["id"], int(row["harga"])

    # 2) parse harga dari teks
    harga_val = _harga_dari_teks(paket_text)
    if harga_val is None or harga_val <= 0:
        return None, 30000

    nama_p = _label_paket(harga_val) if paket_text.replace(".", "").replace(" ", "").isdigit() else paket_text
    conn = get_db_connection()
    row = conn.execute("SELECT id FROM paket WHERE harga = ? ORDER BY id LIMIT 1", (harga_val,)).fetchone()
    if row:
        paket_id = row["id"]
    else:
        cur = conn.execute(
            "INSERT INTO paket (nama_paket, harga, keterangan) VALUES (?, ?, ?)",
            (nama_p, harga_val, nama_p),
        )
        paket_id = cur.lastrowid
        conn.commit()
    conn.close()
    return paket_id, harga_val


def load_arsip():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM arsip_bulanan ORDER BY id").fetchall()
    conn.close()
    hasil = []
    for r in rows:
        try:
            snapshot = json.loads(r["snapshot"]) if r["snapshot"] else []
        except (ValueError, TypeError):
            snapshot = []
        hasil.append({
            "id": r["id"],
            "bulan": r["bulan"],
            "total_pelanggan": r["total_pelanggan"],
            "lunas": r["lunas"],
            "belum": r["belum"],
            "terkumpul": r["terkumpul"],
            "tertunda": r["tertunda"],
            "snapshot": snapshot,
        })
    return hasil


@app.route('/pelanggan')
def pelanggan_page():
    daftar_pelanggan = load_pelanggan()
    status_filter = request.args.get('filter')

    online_users, _ = ambil_username_online()
    for p in daftar_pelanggan:
        usernames = [u.strip().lower() for u in str(p.get("user") or "").split(",") if u.strip()]
        p["online"] = any(u in online_users for u in usernames)

    if status_filter == 'lunas':
        pelanggan_tampil = [p for p in daftar_pelanggan if p["status"] == "Lunas"]
    elif status_filter == 'belum':
        pelanggan_tampil = [p for p in daftar_pelanggan if p["status"] == "Belum Bayar"]
    else:
        pelanggan_tampil = daftar_pelanggan

    return render_template('pelanggan.html', pelanggan=pelanggan_tampil, filter_aktif=status_filter)


def ambil_ringkasan_mikrotik():
    """Ringkasan hotspot untuk dashboard overview (satu koneksi, gagal aman)."""
    kosong = {"terhubung": False, "aktif": 0, "total_in": 0, "total_out": 0, "total_user": 0}
    host = ambil_pengaturan('mikrotik_host')
    if not host:
        return kosong
    manager = MikrotikManager(
        host,
        ambil_pengaturan('mikrotik_username', 'admin'),
        ambil_pengaturan('mikrotik_password', ''),
        timeout=3,
    )
    success, _ = manager.connect()
    if not success:
        return kosong
    try:
        active = manager.api.get_resource('/ip/hotspot/active').get()
        all_users = manager.api.get_resource('/ip/hotspot/user').get()
    except Exception:
        active, all_users = [], []
    finally:
        manager.disconnect()
    total_in = sum(int(u.get('bytes-in', 0) or 0) for u in active if isinstance(u, dict))
    total_out = sum(int(u.get('bytes-out', 0) or 0) for u in active if isinstance(u, dict))
    return {
        "terhubung": True,
        "aktif": len(active),
        "total_in": total_in,
        "total_out": total_out,
        "total_user": len(all_users),
    }


@app.route('/')
def home():
    daftar_pelanggan = load_pelanggan()

    total_pelanggan = len(daftar_pelanggan)
    lunas_list = [p for p in daftar_pelanggan if p["status"] == "Lunas"]
    belum_list = [p for p in daftar_pelanggan if p["status"] == "Belum Bayar"]

    total_terkumpul = sum(int(p.get("harga", 0)) for p in lunas_list)
    total_tertunda = sum(int(p.get("harga", 0)) for p in belum_list)
    jumlah_nunggak = sum(1 for p in daftar_pelanggan if p.get("nunggak", False))

    data_mitra = {
        "nama": "META",
        "total_pelanggan": total_pelanggan,
        "total_nilai": _format_rupiah(total_terkumpul + total_tertunda),
        "lunas": len(lunas_list),
        "terkumpul": _format_rupiah(total_terkumpul),
        "belum_bayar": len(belum_list),
        "tagihan_tertunda": _format_rupiah(total_tertunda),
        "pelanggan_nunggak": jumlah_nunggak,
    }

    ringkasan = ambil_ringkasan_mikrotik()
    return render_template('index.html', data=data_mitra, ringkasan=ringkasan)


@app.route('/pengaturan', methods=['GET', 'POST'])
def pengaturan_page():
    pesan = None
    error = None
    if request.method == 'POST':
        aksi = request.form.get('aksi')
        if aksi == 'password':
            username_baru = request.form.get('username_baru', '').strip()
            lama = request.form.get('password_lama', '')
            baru = request.form.get('password_baru', '')
            konfirmasi = request.form.get('password_konfirmasi', '')
            conn = get_db_connection()
            row = conn.execute("SELECT id, username, password FROM users WHERE id = ?", (session.get('user_id'),)).fetchone()
            conn.close()
            bentrok = None
            if row and username_baru and username_baru != row['username']:
                conn = get_db_connection()
                bentrok = conn.execute("SELECT id FROM users WHERE username = ? AND id != ?", (username_baru, session.get('user_id'))).fetchone()
                conn.close()
            if not row or not _cek_password(row['password'], lama):
                error = "Password lama salah."
            elif username_baru and bentrok:
                error = "Username sudah dipakai akun lain."
            elif not username_baru and not baru:
                error = "Username baru atau password baru wajib diisi."
            elif baru and len(baru) < 4:
                error = "Password baru minimal 4 karakter."
            elif baru != konfirmasi:
                error = "Konfirmasi password baru tidak cocok."
            else:
                conn = get_db_connection()
                if username_baru and username_baru != row['username']:
                    conn.execute("UPDATE users SET username = ? WHERE id = ?", (username_baru, session.get('user_id')))
                    session['username'] = username_baru
                if baru:
                    conn.execute("UPDATE users SET password = ? WHERE id = ?",
                                 (generate_password_hash(baru), session.get('user_id')))
                conn.commit()
                conn.close()
                pesan = "Pengaturan akun admin berhasil diperbarui."
        elif aksi == 'mikrotik':
            simpan_pengaturan('mikrotik_host', request.form.get('host', '').strip())
            simpan_pengaturan('mikrotik_username', request.form.get('username', '').strip())
            password_baru = request.form.get('password', '')
            if password_baru:
                simpan_pengaturan('mikrotik_password', password_baru)
            pesan = "Kredensial koneksi MikroTik berhasil disimpan."
    return render_template(
        'pengaturan.html',
        pesan=pesan,
        error=error,
        m_host=ambil_pengaturan('mikrotik_host', ''),
        m_user=ambil_pengaturan('mikrotik_username', ''),
        m_pass_set=bool(ambil_pengaturan('mikrotik_password', '')),
    )


@app.route('/api/mikrotik/traffic')
def api_mikrotik_traffic():
    return jsonify(ambil_ringkasan_mikrotik())


@app.route('/api/mikrotik/active')
def api_mikrotik_active():
    """Daftar user hotspot aktif beserta byte kumulatif untuk hitung kecepatan real-time."""
    kosong = {"terhubung": False, "users": []}
    host = ambil_pengaturan('mikrotik_host')
    if not host:
        return jsonify(kosong)
    manager = MikrotikManager(
        host,
        ambil_pengaturan('mikrotik_username', 'admin'),
        ambil_pengaturan('mikrotik_password', ''),
        timeout=3,
    )
    success, _ = manager.connect()
    if not success:
        return jsonify(kosong)
    try:
        active = manager.api.get_resource('/ip/hotspot/active').get()
    except Exception:
        active = []
    finally:
        manager.disconnect()
    users = []
    for u in active:
        if not isinstance(u, dict):
            continue
        users.append({
            "user": u.get("user", ""),
            "ip": (u.get("address", "") or "").replace("`", ""),
            "uptime": u.get("uptime", ""),
            "bytes_in": int(u.get("bytes-in", 0) or 0),
            "bytes_out": int(u.get("bytes-out", 0) or 0),
        })
    return jsonify({"terhubung": True, "users": users})


@app.route('/reset')
def reset_data():
    daftar_pelanggan = load_pelanggan()
    lunas_list = [p for p in daftar_pelanggan if p["status"] == "Lunas"]
    belum_list = [p for p in daftar_pelanggan if p["status"] == "Belum Bayar"]

    total_terkumpul = sum(int(p.get("harga", 0)) for p in lunas_list)
    total_tertunda = sum(int(p.get("harga", 0)) for p in belum_list)
    bulan_ini = datetime.now().strftime('%B %Y')

    snapshot_pelanggan = [
        {
            "id": p["id"],
            "nama": p["nama"],
            "harga": int(p.get("harga", 0)),
            "status": p["status"],
            "nunggak": p.get("nunggak", False),
        }
        for p in daftar_pelanggan
    ]

    conn = get_db_connection()
    conn.execute(
        """INSERT INTO arsip_bulanan (bulan, total_pelanggan, lunas, belum, terkumpul, tertunda, snapshot)
           VALUES (?, ?, ?, ?, ?, ?, ?)""",
        (
            bulan_ini,
            len(daftar_pelanggan),
            len(lunas_list),
            len(belum_list),
            _format_rupiah(total_terkumpul),
            _format_rupiah(total_tertunda),
            json.dumps(snapshot_pelanggan),
        ),
    )

    for p in daftar_pelanggan:
        if p["status"] == "Belum Bayar":
            conn.execute(
                "UPDATE pelanggan SET nunggak = 1, periode_nunggak = ?, status = 'Belum Bayar' WHERE id = ?",
                (bulan_ini, p["id"]),
            )
        else:
            conn.execute("UPDATE pelanggan SET status = 'Belum Bayar' WHERE id = ?", (p["id"],))
    conn.commit()
    conn.close()
    return redirect(url_for('home'))


@app.route('/bayar_nunggak/<int:id>')
def bayar_nunggak(id):
    conn = get_db_connection()
    row = conn.execute("SELECT * FROM pelanggan WHERE id = ?", (id,)).fetchone()
    if row:
        periode_asal = row["periode_nunggak"]
        conn.execute("UPDATE pelanggan SET nunggak = 0 WHERE id = ?", (id,))

        arsip_row = None
        if periode_asal:
            arsip_row = conn.execute(
                "SELECT * FROM arsip_bulanan WHERE bulan = ? ORDER BY id DESC LIMIT 1", (periode_asal,)
            ).fetchone()
        if not arsip_row:
            arsip_row = conn.execute("SELECT * FROM arsip_bulanan ORDER BY id DESC LIMIT 1").fetchone()

        if arsip_row and arsip_row["snapshot"]:
            try:
                snapshot = json.loads(arsip_row["snapshot"])
            except (ValueError, TypeError):
                snapshot = []
            for sp in snapshot:
                if sp.get("id") == id:
                    sp["status"] = "Lunas"
                    sp["nunggak"] = False
                    break
            snap_lunas = [s for s in snapshot if s.get("status") == "Lunas"]
            snap_belum = [s for s in snapshot if s.get("status") == "Belum Bayar" or s.get("nunggak", False)]
            t_terkumpul = sum(int(s.get("harga", 0)) for s in snap_lunas)
            t_tertunda = sum(int(s.get("harga", 0)) for s in snap_belum)
            conn.execute(
                """UPDATE arsip_bulanan
                   SET lunas = ?, belum = ?, terkumpul = ?, tertunda = ?, snapshot = ?
                   WHERE id = ?""",
                (
                    len(snap_lunas),
                    len(snap_belum),
                    _format_rupiah(t_terkumpul),
                    _format_rupiah(t_tertunda),
                    json.dumps(snapshot),
                    arsip_row["id"],
                ),
            )
    conn.commit()
    conn.close()
    return "OK"


@app.route('/tambah', methods=['POST'])
def tambah_pelanggan():
    nama_baru = request.form.get('nama')
    user_baru = request.form.get('user') or "default"
    paket_baru = request.form.get('paket', '')

    if nama_baru:
        paket_id, harga = resolve_paket(paket_baru)
        conn = get_db_connection()
        conn.execute(
            """INSERT INTO pelanggan (nama, username, paket_id, harga, status, nunggak)
               VALUES (?, ?, ?, ?, 'Belum Bayar', 0)""",
            (nama_baru, user_baru, paket_id, harga),
        )
        conn.commit()
        conn.close()
    return redirect(url_for('pelanggan_page'))


@app.route('/hapus/<int:id>')
def hapus_pelanggan(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM pelanggan WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return redirect(url_for('pelanggan_page'))


@app.route('/bayar/<int:id>')
def bayar_lunas(id):
    conn = get_db_connection()
    conn.execute("UPDATE pelanggan SET status = 'Lunas', nunggak = 0 WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return "OK"


@app.route('/batal_bayar/<int:id>')
def batal_bayar(id):
    conn = get_db_connection()
    conn.execute("UPDATE pelanggan SET status = 'Belum Bayar' WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return "OK"


@app.route('/edit/<int:id>', methods=['GET', 'POST'])
def edit_pelanggan(id):
    conn = get_db_connection()
    row = conn.execute(
        """SELECT p.*, k.nama_paket
           FROM pelanggan p LEFT JOIN paket k ON k.id = p.paket_id
           WHERE p.id = ?""",
        (id,),
    ).fetchone()
    pelanggan_target = _baris_ke_pelanggan(row) if row else None

    if request.method == 'POST' and pelanggan_target is not None:
        paket_baru = request.form.get('paket', '')
        paket_id, harga = resolve_paket(paket_baru)
        conn.execute(
            "UPDATE pelanggan SET nama = ?, username = ?, paket_id = ?, harga = ? WHERE id = ?",
            (request.form.get('nama'), request.form.get('user'), paket_id, harga, id),
        )
        conn.commit()
        conn.close()
        return redirect(url_for('pelanggan_page'))

    conn.close()
    return render_template('edit.html', pelanggan=pelanggan_target)


@app.route('/nunggak')
def daftar_nunggak():
    daftar_pelanggan = load_pelanggan()
    pelanggan_nunggak = [p for p in daftar_pelanggan if p.get("nunggak", False)]
    total_tertunda = sum(int(p.get("harga", 0)) for p in pelanggan_nunggak)
    data_mitra = {
        "nama": "META",
        "total_pelanggan": len(pelanggan_nunggak),
        "tagihan_tertunda": _format_rupiah(total_tertunda),
    }
    return render_template('nunggak.html', data=data_mitra, pelanggan=pelanggan_nunggak)


@app.route('/arsip')
def halaman_arsip():
    arsip_bulanan = load_arsip()
    return render_template('arsip.html', arsip_list=arsip_bulanan)


def _hitung_ringkasan_snapshot(snapshot):
    lunas = [s for s in snapshot if s.get('status') == 'Lunas']
    belum = [s for s in snapshot if s.get('status') != 'Lunas']
    terkumpul = sum(int(s.get('harga', 0) or 0) for s in lunas)
    tertunda = sum(int(s.get('harga', 0) or 0) for s in belum)
    return {
        "lunas": len(lunas),
        "belum": len(belum),
        "terkumpul": _format_rupiah(terkumpul),
        "tertunda": _format_rupiah(tertunda),
    }


@app.route('/arsip/hapus/<int:arsip_id>')
def hapus_arsip(arsip_id):
    conn = get_db_connection()
    conn.execute("DELETE FROM arsip_bulanan WHERE id = ?", (arsip_id,))
    conn.commit()
    conn.close()
    return redirect(url_for('halaman_arsip'))


@app.route('/arsip/<int:arsip_id>')
def detail_arsip(arsip_id):
    conn = get_db_connection()
    row = conn.execute("SELECT * FROM arsip_bulanan WHERE id = ?", (arsip_id,)).fetchone()
    conn.close()
    if not row:
        return redirect(url_for('halaman_arsip'))
    try:
        snapshot = json.loads(row["snapshot"]) if row["snapshot"] else []
    except (ValueError, TypeError):
        snapshot = []
    arsip = {
        "id": row["id"],
        "bulan": row["bulan"],
        "total_pelanggan": row["total_pelanggan"],
        "lunas": row["lunas"],
        "belum": row["belum"],
        "terkumpul": row["terkumpul"],
        "tertunda": row["tertunda"],
    }
    return render_template('arsip_detail.html', arsip=arsip, snapshot=snapshot)


@app.route('/arsip/<int:arsip_id>/bayar/<int:pelanggan_id>', methods=['POST'])
def bayar_di_arsip(arsip_id, pelanggan_id):
    conn = get_db_connection()
    row = conn.execute("SELECT * FROM arsip_bulanan WHERE id = ?", (arsip_id,)).fetchone()
    if not row:
        conn.close()
        return jsonify({"ok": False, "error": "Arsip tidak ditemukan"}), 404
    try:
        snapshot = json.loads(row["snapshot"]) if row["snapshot"] else []
    except (ValueError, TypeError):
        snapshot = []
    target = None
    for s in snapshot:
        if s.get("id") == pelanggan_id:
            target = s
            break
    if not target:
        conn.close()
        return jsonify({"ok": False, "error": "Pelanggan tidak ada di arsip ini"}), 404
    if target.get("status") == "Lunas":
        conn.close()
        return jsonify({"ok": True, "sudah_lunas": True})
    target["status"] = "Lunas"
    target["nunggak"] = False
    ringkas = _hitung_ringkasan_snapshot(snapshot)
    conn.execute(
        """UPDATE arsip_bulanan
           SET lunas = ?, belum = ?, terkumpul = ?, tertunda = ?, snapshot = ?
           WHERE id = ?""",
        (
            ringkas["lunas"],
            ringkas["belum"],
            ringkas["terkumpul"],
            ringkas["tertunda"],
            json.dumps(snapshot),
            arsip_id,
        ),
    )
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "ringkasan": ringkas})


from mikrotik import MikrotikManager


@app.route('/mikrotik', methods=['GET', 'POST'])
def mikrotik_dashboard():
    config_m = {
        "host": ambil_pengaturan('mikrotik_host', '192.168.1.1'),
        "username": ambil_pengaturan('mikrotik_username', 'admin'),
        "password": ambil_pengaturan('mikrotik_password', ''),
    }
    connected = False
    active_users = []
    profiles = []
    all_users = []

    if request.method == 'POST':
        config_m["host"] = request.form.get('host')
        config_m["username"] = request.form.get('username')
        config_m["password"] = request.form.get('password')

        manager = MikrotikManager(config_m["host"], config_m["username"], config_m["password"])
        success, msg = manager.connect()
        if success:
            connected = True
            simpan_pengaturan('mikrotik_host', config_m["host"] or '')
            simpan_pengaturan('mikrotik_username', config_m["username"] or '')
            simpan_pengaturan('mikrotik_password', config_m["password"] or '')
            active_users = manager.get_active_users()
            profiles = manager.get_profiles()
            all_users = manager.get_all_users()
    elif ambil_pengaturan('mikrotik_host'):
        manager = MikrotikManager(
            ambil_pengaturan('mikrotik_host'),
            ambil_pengaturan('mikrotik_username', 'admin'),
            ambil_pengaturan('mikrotik_password', ''),
            timeout=3
        )
        success, _ = manager.connect()
        if success:
            connected = True
            active_users = manager.get_active_users()
            profiles = manager.get_profiles()
            all_users = manager.get_all_users()
            manager.disconnect()

    return render_template('mikrotik.html', config_m=config_m, connected=connected, active_users=active_users, profiles=profiles, all_users=all_users)


@app.route('/mikrotik/voucher', methods=['POST'])
def mikrotik_voucher():
    host = request.form.get('host', '192.168.1.1')
    username = request.form.get('username', 'admin')
    password = request.form.get('password', '')
    profile = request.form.get('profile')
    prefix = request.form.get('prefix', 'v')

    manager = MikrotikManager(host, username, password)
    success, res = manager.generate_voucher(profile=profile, user_prefix=prefix)

    return redirect(url_for('mikrotik_dashboard'))


@app.route('/mikrotik/kick', methods=['POST'])
def mikrotik_kick():
    session_id = (request.form.get('session_id') or '').strip()
    target_user = (request.form.get('target_user') or '').strip()
    host = request.form.get('host') or ambil_pengaturan('mikrotik_host', '')
    username = request.form.get('username') or ambil_pengaturan('mikrotik_username', 'admin')
    password = request.form.get('password') if request.form.get('password') is not None else ambil_pengaturan('mikrotik_password', '')

    if not host or (not session_id and not target_user):
        return "Data tidak lengkap", 400

    manager = MikrotikManager(host, username, password, timeout=5)
    if not session_id and target_user:
        # cari id sesi berdasarkan username
        success, _ = manager.connect()
        if success:
            try:
                for a in manager.get_active_users():
                    if str(a.get('user', '')).lower() == target_user.lower():
                        session_id = str(a.get('.id', ''))
                        break
            finally:
                manager.disconnect()

    if not session_id:
        return "Sesi pengguna tidak ditemukan", 404

    success, msg = manager.kick_user(session_id)
    if success:
        return "OK"
    return msg, 500


@app.route('/mikrotik/user/status', methods=['POST'])
def mikrotik_user_status():
    user_id = (request.form.get('user_id') or '').strip()
    disabled = request.form.get('disabled') == '1'
    host = ambil_pengaturan('mikrotik_host', '')
    if not host or not user_id:
        return "Data tidak lengkap", 400
    manager = MikrotikManager(
        host,
        ambil_pengaturan('mikrotik_username', 'admin'),
        ambil_pengaturan('mikrotik_password', ''),
        timeout=5,
    )
    success, msg = manager.set_user_status(user_id, disabled)
    if success:
        return "OK"
    return msg, 500


@app.route('/mikrotik/user/delete', methods=['POST'])
def mikrotik_user_delete():
    user_id = (request.form.get('user_id') or '').strip()
    host = ambil_pengaturan('mikrotik_host', '')
    if not host or not user_id:
        return "Data tidak lengkap", 400
    manager = MikrotikManager(
        host,
        ambil_pengaturan('mikrotik_username', 'admin'),
        ambil_pengaturan('mikrotik_password', ''),
        timeout=5,
    )
    success, msg = manager.delete_user(user_id)
    if success:
        return "OK"
    return msg, 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
