# Web dan Ruang Kerja HMJK

Satu web dengan dua pintu. Pengurus mengisi Ruang Kerja, lalu web utama mengikuti.

## Memasang di Netlify

1. Unggah folder ini ke repo GitHub (Private).
2. Di Netlify, pilih **Add new project**, lalu hubungkan repo ini. Pengaturan sudah ada di `netlify.toml`.
3. Buka `alamat-web/#mulai`. Masukkan kode awal untuk membuat akun Wakil Ketua Internal. Kode ini hanya berlaku sekali.
4. Di **Ruang Kerja > Akun**, buat akun pribadi untuk tiap inti dan satu akun bersama untuk tiap departemen. Kata sandi akun departemen hanya bisa diganti oleh inti.

## Aturan akses

| Peran | Boleh |
|---|---|
| Pengurus departemen | Proker, kegiatan, KPI, pengurus, dan foto departemennya. Target KPI dikunci inti. Perubahan tanggal menunggu persetujuan |
| Kastrad | Seperti departemen lain, ditambah membaca dan menanggapi aspirasi |
| Hubungan Internal | Jadwal semua departemen, menyetujui tanggal, mencatat surat, mengisi rapor selain anggota Hubin, memeriksa KPI inti |
| Inti | Semua data, memeriksa KPI departemen, profil web, akun |
| Wakil Ketua Internal | Seperti inti, ditambah menutup periode. Hanya peran ini yang bisa memberikan peran yang sama |
| Bendahara | Seperti inti tanpa akun, ditambah mencatat keuangan |

Aturan diperiksa di server lewat `public/inti.js`. Kolom bertanda `pub` tampil untuk umum, sisanya tidak.

Tanpa login: siapa pun bisa mengirim aspirasi, dan pengurus membuka rapornya dengan kode pribadi.

## KPI dari hasil raker

1. Buka **KPI > Isi hasil raker**. Isi tabelnya, atau tempel dari spreadsheet dengan kolom: Program kerja, Penanggung jawab, Indikator, Target, Satuan, Triwulan.
2. Setelah disepakati, inti mengunci semua target triwulan itu dengan satu tombol.
3. Departemen memperbarui hasil dan langkah langsung di kartunya.

## Pengaman data

- Data yang dihapus masuk tempat sampah 30 hari di tab **Riwayat**. Tab itu juga mencatat siapa mengubah apa.
- Inti mengunduh cadangan di tab **Arsip**. Foto dan akun tidak ikut. Berkasnya bisa dimuat kembali ke web yang masih kosong.
- Foto yang dihapus tidak bisa dibuka lagi lewat tautan lamanya setelah beberapa menit.

## Serah terima kepengurusan

1. Wakil Ketua Internal lama membuat akun Wakil Ketua Internal baru dan inti baru di tab **Akun**.
2. Wakil Ketua Internal menutup periode di tab **Tutup Periode**. Data lama menjadi arsip, dan akun departemen terkunci.
3. Inti baru membuat kata sandi baru untuk tiap departemen, lalu menghapus akun inti lama.
4. Serahkan juga email himpunan, akun Netlify, akun GitHub, dan `KODE-AWAL.txt`.

Kalau semua inti lupa kata sandi, hapus kunci `akun` di penyimpanan `hmjk` pada Netlify Blobs. Setelah itu halaman `#mulai` bisa dipakai lagi dengan kode awal.

## Isi folder

- `public/`: tampilan web. `contoh.js` hanya untuk pratinjau.
- `netlify/functions/`: server. Data disimpan di Netlify Blobs.
- `uji/`: jalankan `npm install`, lalu `npm test`. Untuk mencoba di komputer: `node uji/lokal.mjs`.

## Penting

Jangan unggah `KODE-AWAL.txt`, kata sandi, atau data pribadi ke repo.
