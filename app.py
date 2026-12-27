from flask import Flask, render_template, request, redirect, url_for
from datetime import datetime
import os

app = Flask(__name__)

ARSIP_FILE = 'data_arsip.py'
PELANGGAN_FILE = 'data_pelanggan.py'
SAMPLE_PELANGGAN_FILE = 'data_pelanggan_sample.py'

def load_arsip():
    if os.path.exists(ARSIP_FILE):
        try:
            with open(ARSIP_FILE, 'r', encoding='utf-8') as f:
                content = f.read().strip()
                if content:
                    local_vars = {}
                    exec(content, {}, local_vars)
                    return local_vars.get('arsip_bulanan', [])
        except Exception:
            pass
    return []

def save_arsip(arsip_data):
    with open(ARSIP_FILE, 'w', encoding='utf-8') as f:
        f.write("arsip_bulanan = " + repr(arsip_data))

def load_pelanggan():
    # Jika data_pelanggan.py belum ada (misal habis di-git clone), pakai sample
    target_file = PELANGGAN_FILE if os.path.exists(PELANGGAN_FILE) else SAMPLE_PELANGGAN_FILE
    if os.path.exists(target_file):
        try:
            with open(target_file, 'r', encoding='utf-8') as f:
                content = f.read().strip()
                if content:
                    local_vars = {}
                    exec(content, {}, local_vars)
                    return local_vars.get('daftar_pelanggan', [])
        except Exception:
            pass
    return []

def save_pelanggan(pelanggan_data):
    with open(PELANGGAN_FILE, 'w', encoding='utf-8') as f:
        f.write("daftar_pelanggan = " + repr(pelanggan_data))

@app.route('/')
def home():
    daftar_pelanggan = load_pelanggan()
    status_filter = request.args.get('filter')
    
    if status_filter == 'lunas':
        pelanggan_tampil = [p for p in daftar_pelanggan if p["status"] == "Lunas"]
    elif status_filter == 'belum':
        pelanggan_tampil = [p for p in daftar_pelanggan if p["status"] == "Belum Bayar"]
    else:
        pelanggan_tampil = daftar_pelanggan
        
    total_pelanggan = len(daftar_pelanggan)
    lunas_list = [p for p in daftar_pelanggan if p["status"] == "Lunas"]
    belum_list = [p for p in daftar_pelanggan if p["status"] == "Belum Bayar"]
    
    jumlah_lunas = len(lunas_list)
    jumlah_belum = len(belum_list)
    
    total_terkumpul = sum(int(p.get("harga", 0)) for p in lunas_list)
    total_tertunda = sum(int(p.get("harga", 0)) for p in belum_list)
    
    jumlah_nunggak = sum(1 for p in daftar_pelanggan if p.get("nunggak", False))

    data_mitra = {
        "nama": "META",
        "total_pelanggan": total_pelanggan,
        "total_nilai": f"Rp {total_terkumpul + total_tertunda:,}".replace(",", "."),
        "lunas": jumlah_lunas,
        "terkumpul": f"Rp {total_terkumpul:,}".replace(",", "."),
        "belum_bayar": jumlah_belum,
        "tagihan_tertunda": f"Rp {total_tertunda:,}".replace(",", "."),
        "pelanggan_nunggak": jumlah_nunggak
    }
    
    return render_template('index.html', data=data_mitra, pelanggan=pelanggan_tampil, filter_aktif=status_filter)

@app.route('/reset')
def reset_data():
    daftar_pelanggan = load_pelanggan()
    arsip_bulanan = load_arsip()
    
    total_pelanggan = len(daftar_pelanggan)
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
            "nunggak": p.get("nunggak", False)
        } for p in daftar_pelanggan
    ]
    
    arsip_bulanan.append({
        "bulan": bulan_ini,
        "total_pelanggan": int(total_pelanggan),
        "lunas": int(len(lunas_list)),
        "belum": int(len(belum_list)),
        "terkumpul": f"Rp {total_terkumpul:,}".replace(",", "."),
        "tertunda": f"Rp {total_tertunda:,}".replace(",", "."),
        "snapshot": snapshot_pelanggan
    })
    save_arsip(arsip_bulanan)

    for p in daftar_pelanggan:
        if p["status"] == "Belum Bayar":
            p["nunggak"] = True
            p["periode_nunggak"] = bulan_ini
        p["status"] = "Belum Bayar"
            
    save_pelanggan(daftar_pelanggan)
    return redirect(url_for('home'))

@app.route('/bayar_nunggak/<int:id>')
def bayar_nunggak(id):
    daftar_pelanggan = load_pelanggan()
    arsip_bulanan = load_arsip()
    
    target_p = None
    for p in daftar_pelanggan:
        if p["id"] == id:
            target_p = p
            p["nunggak"] = False
            break
            
    if target_p:
        periode_asal = target_p.get("periode_nunggak")
        target_arsip = None
        if periode_asal:
            for arsip in arsip_bulanan:
                if arsip["bulan"] == periode_asal:
                    target_arsip = arsip
                    break
        if not target_arsip and arsip_bulanan:
            target_arsip = arsip_bulanan[-1]
            
        if target_arsip and "snapshot" in target_arsip:
            for sp in target_arsip["snapshot"]:
                if sp["id"] == id:
                    sp["status"] = "Lunas"
                    sp["nunggak"] = False
                    break
            
            snap_lunas = [s for s in target_arsip["snapshot"] if s["status"] == "Lunas"]
            snap_belum = [s for s in target_arsip["snapshot"] if s["status"] == "Belum Bayar" or s.get("nunggak", False)]
            
            t_terkumpul = sum(s["harga"] for s in snap_lunas)
            t_tertunda = sum(s["harga"] for s in snap_belum)
            
            target_arsip["lunas"] = len(snap_lunas)
            target_arsip["belum"] = len(snap_belum)
            target_arsip["terkumpul"] = f"Rp {t_terkumpul:,}".replace(",", ".")
            target_arsip["tertunda"] = f"Rp {t_tertunda:,}".replace(",", ".")

    save_pelanggan(daftar_pelanggan)
    save_arsip(arsip_bulanan)
    return "OK"

@app.route('/tambah', methods=['POST'])
def tambah_pelanggan():
    daftar_pelanggan = load_pelanggan()
    nama_baru = request.form.get('nama')
    user_baru = request.form.get('user')
    paket_baru = request.form.get('paket')
    
    if "OFF" in paket_baru:
        harga = 35000
    elif "25K" in paket_baru:
        harga = 25000
    elif "35K" in paket_baru:
        harga = 35000
    elif "50K" in paket_baru:
        harga = 50000
    elif "60K" in paket_baru:
        harga = 60000
    elif "100K" in paket_baru:
        harga = 100000
    else:
        harga = 30000
    
    if nama_baru:
        id_baru = len(daftar_pelanggan) + 1
        daftar_pelanggan.append({
            "id": id_baru,
            "nama": nama_baru,
            "status": "Belum Bayar",
            "paket": paket_baru,
            "harga": harga,
            "user": user_baru if user_baru else "default",
            "nunggak": False
        })
    save_pelanggan(daftar_pelanggan)
    return redirect(url_for('home'))

@app.route('/hapus/<int:id>')
def hapus_pelanggan(id):
    daftar_pelanggan = load_pelanggan()
    daftar_pelanggan = [p for p in daftar_pelanggan if p["id"] != id]
    save_pelanggan(daftar_pelanggan)
    return redirect(url_for('home'))

@app.route('/bayar/<int:id>')
def bayar_lunas(id):
    daftar_pelanggan = load_pelanggan()
    for p in daftar_pelanggan:
        if p["id"] == id:
            p["status"] = "Lunas"
            p["nunggak"] = False
            break
    save_pelanggan(daftar_pelanggan)
    return "OK"

@app.route('/batal_bayar/<int:id>')
def batal_bayar(id):
    daftar_pelanggan = load_pelanggan()
    for p in daftar_pelanggan:
        if p["id"] == id:
            p["status"] = "Belum Bayar"
            break
    save_pelanggan(daftar_pelanggan)
    return "OK"

@app.route('/edit/<int:id>', methods=['GET', 'POST'])
def edit_pelanggan(id):
    daftar_pelanggan = load_pelanggan()
    pelanggan_target = None
    for p in daftar_pelanggan:
        if p["id"] == id:
            pelanggan_target = p
            break
            
    if request.method == 'POST' and pelanggan_target is not None:
        pelanggan_target["nama"] = request.form.get('nama')
        pelanggan_target["user"] = request.form.get('user')
        paket_baru = request.form.get('paket')
        pelanggan_target["paket"] = paket_baru
        
        if "OFF" in paket_baru:
            pelanggan_target["harga"] = 35000
        elif "25K" in paket_baru:
            pelanggan_target["harga"] = 25000
        elif "30K" in paket_baru:
            pelanggan_target["harga"] = 30000
        elif "35K" in paket_baru:
            pelanggan_target["harga"] = 35000
        elif "50K" in paket_baru:
            pelanggan_target["harga"] = 50000
        elif "60K" in paket_baru:
            pelanggan_target["harga"] = 60000
        elif "100K" in paket_baru:
            pelanggan_target["harga"] = 100000
        else:
            pelanggan_target["harga"] = 30000
            
        save_pelanggan(daftar_pelanggan)
        return redirect(url_for('home'))
        
    return render_template('edit.html', pelanggan=pelanggan_target)

@app.route('/nunggak')
def daftar_nunggak():
    daftar_pelanggan = load_pelanggan()
    pelanggan_nunggak = [p for p in daftar_pelanggan if p.get("nunggak", False)]
    total_tertunda = sum(int(p.get("harga", 0)) for p in pelanggan_nunggak)
    data_mitra = {
        "nama": "META",
        "total_pelanggan": len(pelanggan_nunggak),
        "tagihan_tertunda": f"Rp {total_tertunda:,}".replace(",", ".")
    }
    return render_template('nunggak.html', data=data_mitra, pelanggan=pelanggan_nunggak)

@app.route('/arsip')
def halaman_arsip():
    arsip_bulanan = load_arsip()
    return render_template('arsip.html', arsip_list=arsip_bulanan)

@app.route('/arsip/hapus/<int:index>')
def hapus_arsip(index):
    arsip_bulanan = load_arsip()
    if 0 <= index < len(arsip_bulanan):
        arsip_bulanan.pop(index)
        save_arsip(arsip_bulanan)
    return redirect(url_for('halaman_arsip'))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
