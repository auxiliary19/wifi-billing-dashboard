from flask import Flask, render_template, request, redirect, url_for
from data_pelanggan import daftar_pelanggan

app = Flask(__name__)
def simpan_ke_file():
    with open('data_pelanggan.py', 'w', encoding='utf-8') as f:
        f.write("daftar_pelanggan = " + repr(daftar_pelanggan))
@app.route('/')
def home():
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
    
    total_terkumpul = sum(p["harga"] for p in lunas_list)
    total_tertunda = sum(p["harga"] for p in belum_list)
    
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
    for p in daftar_pelanggan:
        # Tombol reset bulanan HANYA menyegarkan status pembayaran bulanan,
        # TIDAK mengubah atau memasukkan data ke daftar nunggak independen.
        if p["status"] == "Lunas":
            p["status"] = "Belum Bayar"
            
    simpan_ke_file()
    return redirect(url_for('home'))
@app.route('/tambah', methods=['POST'])
def tambah_pelanggan():
    nama_baru = request.form.get('nama')
    user_baru = request.form.get('user')  # Tangkap input username dari form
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
            "user": user_baru if user_baru else "default"
        })
    simpan_ke_file()
    return redirect(url_for('home'))
@app.route('/hapus/<int:id>')
def hapus_pelanggan(id):
    global daftar_pelanggan
    daftar_pelanggan = [p for p in daftar_pelanggan 
         if p["id"] != id]
    simpan_ke_file()
    return redirect(url_for('home'))


@app.route('/bayar/<int:id>')
def bayar_lunas(id):
    for p in daftar_pelanggan:
        if p["id"] == id:
            p["status"] = "Lunas"
            # Jika dibayar lunas, status nunggak independennya juga dimatikan
            p["nunggak"] = False
            break
    simpan_ke_file()
    return "OK"

@app.route('/batal_bayar/<int:id>')
def batal_bayar(id):
    for p in daftar_pelanggan:
        if p["id"] == id:
            p["status"] = "Belum Bayar"
            break
    simpan_ke_file()
    return "OK"
@app.route('/edit/<int:id>', methods=['GET', 'POST'])
def edit_pelanggan(id):
    pelanggan_target = None
    for p in daftar_pelanggan:
        if p["id"] == id:
            pelanggan_target = p
            break
            
    if request.method == 'POST':
        pelanggan_target["nama"] = request.form.get('nama')
        pelanggan_target["user"] = request.form.get('user')
        paket_baru = request.form.get('paket')
        pelanggan_target["paket"] = paket_baru
        
        if "25K" in paket_baru:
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
            
        simpan_ke_file() 
        return redirect(url_for('home'))
        
    return render_template('edit.html', pelanggan=pelanggan_target)
@app.route('/nunggak')
def daftar_nunggak():
    # Daftar nunggak independen: hanya diisi pelanggan yang secara khusus ditandai nunggak,
    # atau kita buat field tersendiri p.get('nunggak', False)
    pelanggan_nunggak = [p for p in daftar_pelanggan if p.get("nunggak", False)]
    
    total_tertunda = sum(p["harga"] for p in pelanggan_nunggak)
    data_mitra = {
        "nama": "META",
        "total_pelanggan": len(pelanggan_nunggak),
        "tagihan_tertunda": f"Rp {total_tertunda:,}".replace(",", ".")
    }
    
    return render_template('nunggak.html', data=data_mitra, pelanggan=pelanggan_nunggak)
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
# ARSIP REKAPAN BULANAN BACKEND
arsip_bulanan = []

@app.route('/arsip')
def halaman_arsip():
    return render_template('arsip.html', arsip_list=arsip_bulanan)
