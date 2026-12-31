# Generator Sanad A3 / A4 — Bustan Usyaqil Qur'an

Aplikasi web untuk membuat, merapikan, dan mencetak sertifikat Sanad **A3 (isi 2)** maupun **A4 (tunggal)** langsung dari browser, tersinkronisasi dengan Google Sheets via Google Apps Script.

## Alur 3 Akordion
1. **Pilih Muallim** — terbuka otomatis di awal; menentukan jalur (`Yi Harir` / `Mbah Wo`) dan kotak tujuan santri (`39` / `40`).
2. **Input & Daftar** — terkunci sampai muallim dipilih; memuat input manual (OSK Arab Pegon `U+08B4`), impor Excel/CSV, tempel tabel, dan daftar siap cetak (default tidak tercentang).
3. **Setelan, Preview & Cetak** — pilihan kertas A3/A4, tahun Hijriyah, garis potong, kontrol ukuran teks & wrap per kotak (`A-`/`A+`/`Wrap`), kalibrasi halus, tombol Unduh PDF/Cetak/CSV (admin), dan preview.

## Struktur Repo
- `index.html` — halaman utama
- `style.css` — tata letak mobile-first, tema hijau hutan & emas, watermark transparan, A3/A4 print rules
- `app.js` — logika aplikasi, OSK Pegon, PDF A3/A4 + wrap RTL, login-logout admin, sync Google Sheet
- `assets/images.js` — background sertifikat resolusi tinggi & patch panah jalur Yi Harir
- `apps-script/Code.gs` — referensi backend Google Apps Script

## Cara Pasang di GitHub Pages
1. Ekstrak seluruh isi zip ini ke root repository GitHub.
2. Buka **Settings → Pages → Build and deployment**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
