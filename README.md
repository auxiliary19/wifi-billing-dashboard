# 🌐 BILLING META - WiFi & Hotspot Billing Dashboard

Dashboard penagihan, manajemen pelanggan hotspot/WiFi, dan pencatatan keuangan bulanan yang modern menggunakan **Flask** dengan tampilan **3D Glassmorphism** yang elegan, responsif, dan terintegrasi langsung dengan **MikroTik RouterOS**.

---

## 🖼️ Tampilan Antarmuka (Preview)

### 💻 Tampilan Desktop (PC)
| Executive Dashboard | Manajemen Pelanggan |
| :---: | :---: |
| ![Dashboard](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/dashboard.png) | ![Pelanggan](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/pelanggan.png) |

| Panel MikroTik (Traffic & Active Users) | Arsip Bulanan (Aging Report) |
| :---: | :---: |
| ![MikroTik](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/mikrotik.png) | ![Arsip](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/arsip_detail.png) |

### 📱 Tampilan Handphone (Mobile Responsive)
<p align="center">
  <img src="https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/hp/dashboard_hp.png" width="280" alt="Dashboard HP" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/hp/mikrotik_hp.png" width="280" alt="MikroTik HP" />
</p>

---

## 🚀 Fitur Utama

- **Executive Dashboard**: Ringkasan total klien, status lunas, belum bayar, grafik trafik real-time, dan total nilai tagihan secara real-time.
- **Integrasi MikroTik RouterOS**: 
  - Pantau user aktif hotspot secara real-time (Kecepatan Download/Upload per user).
  - Fitur Putus Koneksi (*Kick*), Aktifkan/Nonaktifkan user, dan Hapus user langsung dari web.
  - Generate Voucher hotspot.
- **Daftar Nunggak**: Pengelolaan khusus pelanggan yang belum melunasi tagihan dengan fitur pelunasan langsung.
- **Arsip Bulanan (Aging Report)**: Rekapitulasi keuangan historis per periode dengan sistem snapshot mandiri (pembayaran historis tetap tercatat aman di bulan terkait).
- **Manajemen Pelanggan & Paket**: Tambah, edit, hapus, filter status, dan pengaturan paket dinamis.
- **Responsive 3D UI**: Tampilan antarmuka futuristik menggunakan CSS Glassmorphism, dengan navigasi khusus (Bottom Nav) yang dioptimalkan untuk layar HP.

---

## 🛠️ Teknologi yang Digunakan

- **Backend**: Python 3.12+, Flask
- **Database**: SQLite (`billing_meta.db`, aman dari eksposur publik via `.gitignore`)
- **Router Integration**: `routeros-api`
- **Frontend**: HTML5, CSS3 (3D Glassmorphism), JavaScript (Chart.js untuk grafik trafik)
- **Icons & UI Effects**: Lucide Icons, SweetAlert2

---

## ⚙️ Cara Instalasi & Menjalankan (Installation Guide)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer lokal (Windows / Linux / macOS):

### 1. Clone Repository
Buka terminal / Git Bash, lalu clone repository ini:
```bash
git clone https://github.com/auxiliary19/wifi-billing-dashboard.git
cd wifi-billing-dashboard
```

### 2. Install Python & Dependencies
Pastikan Python sudah terinstal di sistemmu, lalu install modul Flask dan MikroTik API:
```bash
pip install flask routeros-api werkzeug
```

### 3. Konfigurasi Awal & Database
Database SQLite akan otomatis terinisialisasi saat pertama kali aplikasi dijalankan. 
- Username & password default admin pertama kali: `admin` / `admin123` (bisa diubah nanti melalui menu Pengaturan di dalam aplikasi).

### 4. Jalankan Aplikasi
Jalankan file utama Flask:
```bash
python app.py
```
*(Atau jika di Windows, kamu bisa langsung klik dua kali pada file `BILLING_META.bat` jika tersedia).*

### 5. Akses di Browser
Buka browser kesayanganmu dan ketikkan alamat:
```text
http://localhost:5000
```
Login menggunakan akun admin default, lalu atur koneksi MikroTik Anda melalui menu **Pengaturan** (`/pengaturan`) untuk menghubungkannya langsung ke router.

---

## 🔒 Keamanan & Privasi
Data pelanggan asli, file database SQLite (`billing_meta.db`), dan kredensial sensitif router otomatis di-exclude oleh `.gitignore` sehingga **aman** untuk di-push ke repository publik.

---

## 📄 License
Project ini dilisensikan di bawah [MIT License](LICENSE). Silakan gunakan, modifikasi, dan kembangkan sesuai kebutuhan!

---

## 📸 Galeri Tampilan Lengkap

### 💻 Desktop Version
| Dashboard | Pelanggan | MikroTik | Arsip |
| :---: | :---: | :---: | :---: |
| ![Dashboard](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/dashboard.png) | ![Pelanggan](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/pelanggan.png) | ![MikroTik](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/mikrotik.png) | ![Arsip](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/arsip_detail.png) |

### 📱 Mobile Version
| Dashboard HP | Pelanggan HP | MikroTik HP |
| :---: | :---: | :---: |
| ![Dashboard HP](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/hp/dashboard_hp.png) | ![Pelanggan HP](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/hp/pelanggan_hp.png) | ![MikroTik HP](https://raw.githubusercontent.com/auxiliary19/wifi-billing-dashboard/main/screenshots/hp/mikrotik_hp.png) |

