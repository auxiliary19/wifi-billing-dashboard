import json
import os
import sqlite3

from database import DB_NAME, get_db_connection, init_db


def load_py_var(path, var_name):
    if not os.path.exists(path):
        return []
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read().strip()
    if not content:
        return []
    local_vars = {}
    exec(content, {}, local_vars)
    return local_vars.get(var_name, [])


def migrate():
    init_db()
    conn = get_db_connection()
    cur = conn.cursor()

    # Migrate pelanggan
    pelanggan_list = load_py_var('data_pelanggan.py', 'daftar_pelanggan')
    paket_rows = cur.execute("SELECT id, harga FROM paket ORDER BY id").fetchall()
    harga_to_paket = {}
    for r in paket_rows:
        harga_to_paket.setdefault(r['harga'], r['id'])

    inserted_p = 0
    for p in pelanggan_list:
        harga = int(p.get('harga', 0))
        paket_id = harga_to_paket.get(harga)
        cur.execute(
            """INSERT INTO pelanggan (id, nama, username, paket_id, harga, status, nunggak, periode_nunggak)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                p.get('id'),
                p.get('nama', ''),
                p.get('user', 'default'),
                paket_id,
                harga,
                p.get('status', 'Belum Bayar'),
                1 if p.get('nunggak', False) else 0,
                p.get('periode_nunggak'),
            ),
        )
        inserted_p += 1

    # Migrate arsip
    arsip_list = load_py_var('data_arsip.py', 'arsip_bulanan')
    inserted_a = 0
    for a in arsip_list:
        cur.execute(
            """INSERT INTO arsip_bulanan (bulan, total_pelanggan, lunas, belum, terkumpul, tertunda, snapshot)
               VALUES (?, ?, ?, ?, ?, ?, ?)""",
            (
                a.get('bulan', ''),
                int(a.get('total_pelanggan', 0)),
                int(a.get('lunas', 0)),
                int(a.get('belum', 0)),
                str(a.get('terkumpul', 'Rp 0')),
                str(a.get('tertunda', 'Rp 0')),
                json.dumps(a.get('snapshot', [])),
            ),
        )
        inserted_a += 1

    conn.commit()
    conn.close()
    print(f"Migrasi selesai: {inserted_p} pelanggan, {inserted_a} arsip dimasukkan ke {DB_NAME}")


if __name__ == '__main__':
    migrate()
