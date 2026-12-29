# Cara Build APK Android di GitHub

Aplikasi ini sudah disiapkan agar **langsung jadi APK otomatis** di GitHub Actions tanpa perlu Android Studio di komputer.

## Langkah Build
1. Hubungkan dan kirim (push) aplikasi ini ke repository GitHub Anda menggunakan tombol **GitHub** di AI Studio.
2. Buka repository tersebut di GitHub, lalu klik tab **Actions**.
3. Workflow **Build Android APK** akan berjalan otomatis setiap kali ada *push* ke branch `main` (atau klik **Build Android APK → Run workflow** untuk menjalankan manual).
4. Setelah selesai (centang hijau, sekitar 3–5 menit), klik proses build tersebut lalu unduh file **`CardiacScan-QRMA999-APK`** di bagian **Artifacts**.
5. Ekstrak file ZIP tersebut, lalu pasang **`CardiacScan-QRMA999.apk`** di HP Android Anda.

## Isi Otomatis dalam Build
- Ikon aplikasi khusus **Cardiac Scan** (semua ukuran mipmap & *round/adaptive icon*).
- Orientasi layar **horizontal (landscape)**.
- Konfigurasi **USB Host** untuk perangkat **QRMA-999** (`VID 0x5608 / PID 0x0808`).
- File rekaman `.txt` tidak ikut dibundel agar ukuran APK lebih ringan.
