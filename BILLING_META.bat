@echo off
title META.NET Billing WiFi
echo ========================================================
echo       MENJALANKAN APLIKASI BILLING WIFI META.NET
echo ========================================================
echo Memeriksa Python dan Flask...

cd /d "D:\billing_META"

:: Cek path Python 3.12 dengan Flask
set PYTHON_EXE=C:\Users\anjin\AppData\Local\Programs\Python\Python312\python.exe

if not exist "%PYTHON_EXE%" (
    echo [INFO] Python 3.12 default path tidak ditemukan, mencoba python di PATH...
    set PYTHON_EXE=python
)

echo Memulai server Flask pada http://127.0.0.1:5000 ...
echo Tekan CTRL+C untuk menghentikan server.
echo --------------------------------------------------------

start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:5000"

"%PYTHON_EXE%" app.py

pause
