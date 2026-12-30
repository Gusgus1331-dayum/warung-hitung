# Warung Hitung

Game matematika gratis untuk anak 5 tahun sampai dewasa muda, langsung di browser. Ada enam tempat:

- **Warung (TK sampai kelas 3):** pembeli memesan jajanan, lalu anak memecah dan menggabungkan kotak kue sampai jumlahnya pas.
- **Kantin (kelas 4 sampai 6):** kali dan bagi, pecahan, desimal, jam, luas, dan uang belanja.
- **Angkringan (SMP):** 8 topik, dari bilangan negatif sampai peluang. Jawabannya digeser, diketuk, atau diseimbangkan, dan tiap soal punya penjelasan dengan bahasa sehari-hari.
- **Warkop (SMA ke atas):** mengatur uang (bunga, cicilan, paylater, gaji), fungsi, logaritma, barisan, trigonometri, dan statistik.
- **Bursa (SMP ke atas):** hitung cepat, peluang, nilai harapan, risiko, teka-teki, dan strategi.
- **Olimpiade (SMP ke atas):** soal yang sedikit tapi dalam, tanpa jam, dengan petunjuk yang dibuka satu-satu.

Menu utamanya meja trader. Setiap latihan dari Kantin sampai Bursa jadi satu lilin di grafik nilai, dan setiap soal dicatat waktunya, supaya terbiasa dengan hitungan yang dinilai dari tepat dan cepat.

**Latihan hari ini** berisi 8 soal campuran. Yang salah muncul lagi besok, yang lancar muncul makin jarang, dan hari yang kosong tidak dihukum.

**Simulasi tes** ada di menu utama untuk kelas 4 ke atas: 20, 40, atau 80 soal hitungan dengan waktu yang jalan terus, benar +1 dan salah −1. Bentuknya meniru cerita orang yang pernah ikut tes masuk perusahaan trading, jadi tes aslinya bisa berbeda. Ada juga tes pola angka dan tes peluang, dengan jumlah soal dan waktu yang kami pilih sendiri.

Level baru dibuka dengan contoh yang sudah dikerjakan, kecuali di Olimpiade. Mulai dari Kantin, setiap soal ditutup dengan cara lain ke jawaban yang sama: satu soal, dua jalan. Latihan campur mengacak topik dan mengulang soal yang pernah salah.

**[Mainkan sekarang](https://gusgus1331-dayum.github.io/warung-hitung/)**

Tidak perlu memasang apa pun atau membuat akun. Setelah dibuka sekali, game bisa dimainkan tanpa internet. Di HP, pilih "Tambahkan ke layar utama" dari menu browser supaya terbuka seperti aplikasi.

Cara belajarnya mengikuti pendekatan matematika Singapura: benda dulu, lalu gambar, lalu angka. Dasarnya number bond (memecah angka) dan bar model (menggambar soal cerita sebagai balok). Topik kelas 4 ke atas dipilih dari materi yang umum di Kurikulum Merdeka, topik SMP juga dari Secondary 1–2 Singapura. Urutan materinya disusun sendiri dan bukan kurikulum resmi. Bursa melatih cara mengambil keputusan dengan angka. Isinya bukan saran investasi.

## Menjalankan di komputer sendiri

Bagian ini untuk yang mau mengubah kodenya. Tidak ada yang perlu dipasang. Jalankan server lokal di folder ini, lalu buka <http://localhost:8080>.

```bash
npm start
```

Butuh Python 3. Server file statis lain juga bisa. Membuka `index.html` dengan klik dua kali tidak jalan, karena browser memblokir modul JavaScript dari file lokal.

## Tes

```bash
npm test
```

Butuh Node.js 22 atau lebih baru. Tes membuat 1.900 soal untuk setiap level, ditambah 10.800 soal Dapur Jenius, 300.000 soal kelas 4 ke atas, 14.400 jalur hitung, dan 41.500 soal simulasi tes, dan memastikan semuanya benar serta bisa diselesaikan.

## Merilis versi baru

1. Ganti nomor versi di `package.json`, `js/versi.js`, dan `sw.js`.
2. Tulis perubahannya di `CHANGELOG.md`, dan `yangBaru` di `js/teks.js`.
3. Push ke `main`. GitHub Actions menjalankan tes, lalu membuat tag dan halaman rilisnya sendiri.

Nomor versi wajib naik setiap ada perubahan file game. Kalau tidak, pemain lama tetap memakai file offline yang lama. Setelah naik, mereka melihat pemberitahuan "Versi baru sudah siap".

## Isi folder

| Tempat | Isi |
|---|---|
| `js/aturan.js` | Pembuat soal dan aturan main |
| `js/jenius.js` | Pembuat soal Dapur Jenius |
| `js/level.js` | Data 56 level, soal cabai, dan harga hiasan |
| `js/remaja.js` | Pembuat soal SMP, aturan jawaban, dan latihan campur |
| `js/sd.js`, `js/sma.js`, `js/bursa.js`, `js/olim.js` | Pembuat soal kelas 4 sampai 6, SMA, Bursa, dan Olimpiade |
| `js/jalur.js` | Pembuat Jalur hitung |
| `js/jadwal.js` | Jadwal latihan hari ini |
| `js/lilin.js` | Nilai dan grafik lilin |
| `js/tes.js`, `js/tes-lain.js`, `js/layar-tes.js` | Soal, nilai, dan layar simulasi tes |
| `js/teks.js`, `js/teks-*.js` | Semua teks |
| `js/simpan.js` | Format dan pemeriksaan simpanan |
| `js/main.js` | Menu dan layar mode anak |
| `js/gambar.js` | Gambar tempat, meja trader, dan grafik |
| `css/gaya.css`, `css/remaja.css` | Tampilan Warung, dan tampilan layar lainnya |
| `js/lembar.js` | Layar kelas 4 ke atas dan Jalur hitung |
| `js/suara.js` | Efek suara, musik, dan pembaca soal |
| `docs/` | PRD (rencana) dan SPEC (rincian teknis) |

## Data dan lisensi

Tanpa akun, iklan, atau pelacak. Progres hanya disimpan di browser, jadi orang yang paham bisa mengubah progresnya sendiri di perangkatnya. Itu tidak memengaruhi pemain lain. Font Baloo 2 berlisensi SIL OFL 1.1 (`aset/LISENSI-FONT-Baloo2.txt`), begitu juga Barlow Semi Condensed (`aset/LISENSI-FONT-Barlow.txt`). Gambar, musik, dan efek suara dibuat dari kode di repo ini.
