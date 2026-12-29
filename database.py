import sqlite3
import os

DB_NAME = 'billing_meta.db'

def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Tabel Paket
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS paket (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama_paket TEXT NOT NULL,
            harga INTEGER NOT NULL,
            keterangan TEXT
        )
    ''')
    
    # Tabel Pelanggan
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS pelanggan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama TEXT NOT NULL,
            username TEXT NOT NULL,
            paket_id INTEGER,
            harga INTEGER NOT NULL,
            status TEXT DEFAULT 'Belum Bayar',
            nunggak BOOLEAN DEFAULT 0,
            periode_nunggak TEXT,
            FOREIGN KEY (paket_id) REFERENCES paket(id)
        )
    ''')
    
    # Tabel Arsip Bulanan
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS arsip_bulanan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            bulan TEXT NOT NULL,
            total_pelanggan INTEGER,
            lunas INTEGER,
            belum INTEGER,
            terkumpul TEXT,
            tertunda TEXT,
            snapshot TEXT
        )
    ''')
    
    # Tabel Users (untuk Login Sederhana)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    ''')
    
    # Tabel Pengaturan (mis. kredensial MikroTik tersimpan)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS pengaturan (
            kunci TEXT PRIMARY KEY,
            nilai TEXT
        )
    ''')
    
    conn.commit()
    
    # Seed default packages & admin if empty
    cursor.execute("SELECT COUNT(*) FROM paket")
    if cursor.fetchone()[0] == 0:
        default_paket = [
            ("Internet 25K", 25000, "Paket 25K"),
            ("Internet 30K", 30000, "Paket 30K"),
            ("Internet 35K", 35000, "Paket 35K"),
            ("Paket 50K", 50000, "Paket 50K"),
            ("Paket 60K", 60000, "Paket 60K"),
            ("Paket 100K", 100000, "Paket 100K")
        ]
        cursor.executemany("INSERT INTO paket (nama_paket, harga, keterangan) VALUES (?, ?, ?)", default_paket)
        conn.commit()
        
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        from werkzeug.security import generate_password_hash
        # Default admin / admin123
        cursor.execute("INSERT INTO users (username, password) VALUES (?, ?)", ("admin", generate_password_hash("admin123")))
        conn.commit()
        
    conn.close()

if __name__ == '__main__':
    init_db()
    print("Database SQLite berhasil diinisialisasi!")
