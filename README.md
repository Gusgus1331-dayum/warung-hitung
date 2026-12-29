# Warung Hitung

Game matematika gratis untuk anak 5 sampai 9 tahun, langsung di browser. Pembeli memesan jajanan, lalu anak memecah dan menggabungkan kotak kue sampai jumlahnya pas.

Cara belajarnya mengikuti pendekatan matematika Singapura: benda dulu, lalu gambar, lalu angka. Dasarnya number bond (memecah angka) dan bar model (menggambar soal cerita sebagai balok). Urutan materinya disusun sendiri dan bukan kurikulum resmi.

## Menjalankan

Tidak ada yang perlu dipasang. Jalankan server lokal di folder ini, lalu buka <http://localhost:8080>.

```bash
npm start
```

Butuh Python 3. Server file statis lain juga bisa. Membuka `index.html` dengan klik dua kali tidak jalan, karena browser memblokir modul JavaScript dari file lokal.

## Tes

```bash
npm test
```

Butuh Node.js 22 atau lebih baru. Tes membuat 1.000 soal untuk setiap level dan memastikan semuanya benar serta bisa diselesaikan.

## Merilis versi baru

1. Ganti nomor versi di `package.json`, `js/versi.js`, dan `sw.js`.
2. Tulis perubahannya di `CHANGELOG.md`, dan `yangBaru` di `js/teks.js`.
3. Push ke `main`. GitHub Actions menjalankan tes, lalu membuat tag dan halaman rilisnya sendiri.

Nomor versi wajib naik setiap ada perubahan file game. Kalau tidak, pemain lama tetap memakai file offline yang lama. Setelah naik, mereka melihat pemberitahuan "Versi baru sudah siap".

## Isi folder

| Tempat | Isi |
|---|---|
| `js/aturan.js` | Pembuat soal dan aturan main |
| `js/level.js` | Data 48 level dan harga hiasan |
| `js/teks.js` | Semua teks |
| `js/simpan.js` | Format dan pemeriksaan simpanan |
| `js/main.js` | Layar dan tombol |
| `docs/` | PRD (rencana) dan SPEC (rincian teknis) |

## Data dan lisensi

Tanpa akun, iklan, atau pelacak. Progres hanya disimpan di browser. Font Baloo 2 berlisensi SIL OFL 1.1 (`aset/LISENSI-FONT-Baloo2.txt`). Gambar dan efek suara dibuat dari kode di repo ini.
