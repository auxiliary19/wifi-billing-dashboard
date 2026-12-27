# META.NET - WiFi Billing & Management Dashboard

Dashboard penagihan, manajemen pelanggan hotspot/WiFi, dan pencatatan keuangan bulanan yang modern menggunakan **Flask** dengan tampilan **3D Glassmorphism** yang elegan dan responsif.

---

## 🚀 Fitur Utama
- **Executive Dashboard**: Ringkasan total klien, status lunas, belum bayar, dan total nilai tagihan secara real-time.
- **Daftar Nunggak**: Pengelolaan khusus pelanggan yang belum melunasi tagihan dengan fitur pelunasan langsung.
- **Arsip Bulanan (Aging Report)**: Rekapitulasi keuangan historis per periode dengan sistem snapshot mandiri.
- **Manajemen Pelanggan**: Tambah, edit, hapus, dan filter status pelanggan dengan mudah.
- **Responsive 3D UI**: Tampilan antarmuka futuristik menggunakan CSS Glassmorphism dan ikon Lucide.

---

## 🛠️ Teknologi yang Digunakan
- **Backend**: Python, Flask
- **Frontend**: HTML5, CSS3 (3D Glassmorphism), JavaScript
- **Icons & UI Effects**: Lucide Icons, SweetAlert2

---

## ⚙️ Cara Menjalankan Project

1. **Clone Repository ini:**
   ```bash
   git clone https://github.com/auxiliary19/wifi-billing-dashboard.git
   cd wifi-billing-dashboard
   ```

2. **Install Library Python yang Dibutuhkan:**
   Pastikan Python sudah terinstal di komputermu, lalu install Flask:
   ```bash
   pip install flask
   ```

3. **Jalankan Aplikasi:**
   ```bash
   python app.py
   ```

4. **Buka di Browser:**
   Buka browser dan akses alamat: `http://localhost:5000`

---

## 📂 Struktur Data
Project ini menggunakan file Python lokal (`data_pelanggan.py` dan `data_arsip.py`) untuk penyimpanan data lokal yang ringan dan mudah dikelola tanpa konfigurasi database SQL yang rumit. Data pribadi/klien aslimu otomatis diabaikan oleh `.gitignore` agar aman saat di-push ke GitHub.
