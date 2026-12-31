# Generator Sanad A3 (2-Up) - Bustan Usyaqil Qur'an

Aplikasi statis. Unggah seluruh isi folder ini (misalnya ke GitHub Pages), lalu buka index.html.

- index.html: struktur
- style.css: tampilan (HP < 768px: kontrol dan daftar; layar besar: preview + panel kanan)
- app.js: logika
- assets/images.js: gambar latar sertifikat

Pegon: G = U+08B4, NY = U+06D1.

Kunci akses: pakai Code.gs terbaru di Apps Script, lalu isi kunci yang sama di menu Sinkronisasi.

Perhatian: app.js masih memuat URL Apps Script dan contoh nama santri.

## Struktur Repo
- `index.html` — halaman utama (3 akordion: Muallim/Input/Daftar, Setelan, Preview/Unduh/Cetak)
- `style.css` — tata letak mobile-first, tema hijau hutan & emas, watermark transparan, A3/A4 print rules
- `app.js` — logika aplikasi, OSK Arab Pegon (`U+08B4`), ukuran teks per kotak (`A-`/`A+`/`Wrap`), ekspor PDF A3 (isi 2) / A4 (tunggal), sync Google Sheet
- `assets/images.js` — background sertifikat resolusi tinggi & patch panah jalur Yi Harir
- `apps-script/Code.gs` — referensi backend Google Apps Script (pastikan versi yang ter-deploy sudah memvalidasi parameter `key`)

## Cara Pasang di GitHub Pages
1. Ekstrak seluruh isi zip ini ke root repository GitHub.
2. Buka **Settings → Pages → Build and deployment**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
