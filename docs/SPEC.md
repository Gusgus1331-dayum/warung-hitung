# SPEC: Warung Hitung 2.5

Rincian teknis untuk sesi kerja berikutnya. Keputusan produk ada di `PRD.md`.

## Struktur
`aturan.js` (murni, tanpa DOM dan teks) → `level.js` (data) → `teks.js` (bahasa) → `simpan.js` → `gambar.js`, `suara.js` → `main.js` (DOM). Tanpa build dan tanpa dependensi. `sw.js` menyimpan semua file untuk offline.

## Layar
`pemain` → `baru` (hewan, lalu kelas) → langsung `main` level pertama. `pemain` → `rumah` → `bab` → `main` → `selesai` → level berikutnya. Dari `rumah`: `hias`. Sejak 2.0 lihat bagian Tambahan 2.0 untuk menu utama. Dari `bab`: Mode Kilat → `kilatSelesai`.
Semua lewat `buka(nama, isi)`. `sesi` naik setiap pindah layar, dan setiap jeda (`await tunggu`) wajib memeriksanya.

## Soal
`buatSoal(idLevel, seed)` selalu menghasilkan soal yang sama untuk level + seed yang sama. Bentuk pentingnya:

| Bidang | Arti |
|---|---|
| `target`, `tetap` | Jumlah yang dicari, dan isi piring yang tidak bisa dipindah |
| `kotak: [{n, on}]` | Kotak kue. `on` = di piring |
| `pecah` | Tombol Pecah tersedia |
| `ambil` | Semua kotak mulai di piring, pemain mengeluarkan |
| `pesan: [jenis, angka]`, `bantu` | Kunci teks di `teks.js` |
| `bar`, `gambar`, `gambarBantu`, `bond` | Gambar soal dan bantuan |
| `rupa`, `papan`, `hitung` | Isi kotak (titik/dua/angka), papan sepuluh, jumlah piring terlihat |

Benar kalau `tetap + jumlah kotak yang on === target`. Pecahan: n ≤ 10 bebas, kelipatan 10 per puluhan, sisanya jadi puluhan + satuan.
`langkah(soal, kotak)` mencari langkah menuju jawaban. Dipakai tangan penunjuk, peragaan, dan tes.

Pembuat soal: `satuan`, `pas`, `dua`, `belah`, `bangun`, `genap`, `tambah`, `kurang`, `ambil`, `kelompok`, `kali`, `bagi`, `cerita`. Menambah level cukup lewat `level.js` dan `NAMA_LEVEL`.

## Aturan
- 6 soal per level. Bintang: salah ≤ 1 → 3, ≤ 4 → 2, selebihnya 1. Nilai terbaik yang disimpan.
- Salah ke-2: `bantu`. Salah ke-3: peragaan, lalu soal serupa di urutan yang sama. Kalau diperagakan dua kali, lanjut ke soal berikutnya.
- Menekan Sajikan tanpa memindahkan apa pun tidak dihitung salah.
- Soal yang salah ≥ 2 kali masuk `salah` (maksimal 20). Yang tertua dari bab yang sama atau lebih rendah diselipkan di urutan ke-3, dan dihapus kalau benar di percobaan pertama.
- Mode Kilat: level acak dari bab itu, langsung dinilai begitu pas. Satu frame dihitung maksimal 250 ms, jadi waktu berhenti saat tab ditinggalkan.
- Saldo hiasan = total bintang − harga hiasan yang dimiliki.

## Simpanan
`localStorage['warung-hitung']`, format versi 1:

```json
{"v":1,"versi":"1.0.0","aktif":0,"suara":true,"profil":[{"hewan":2,"kelas":1,"bintang":{"2-1":3},"hiasan":["toples"],"kilat":{"1":9},"salah":[{"lv":"2-6","seed":3}],"catatan":{"2":{"total":6,"benar":5}}},null,null]}
```

Semua data yang dibaca atau diimpor lewat `rapikan()`. Data rusak disalin ke `warung-hitung-rusak`, lalu game mulai dari awal dengan pemberitahuan. Kalau format berubah, naikkan `VERSI_DATA` dan isi `NAIK`. Jangan mengubah id level yang sudah dirilis.

## Kontrol
Ketuk atau klik. Keyboard: Tab dan Enter, `1`–`9` kotak, `P` pecah, `S` sajikan, `Esc` batal pecah.

## Tes
`npm test`: jawaban tiap soal dihitung ulang terpisah dari pembuatnya, 1.000 soal per level, simpanan rusak dan diutak-atik, nomor versi sama di semua tempat.

## Batas yang diketahui
- Batas "cepat" di `ritme()` masih tebakan, belum dicoba ke anak asli.
- Simpanan bisa diubah pemiliknya lewat alat pengembang browser. Tidak bisa dicegah tanpa server.
- Muat ulang di tengah level kembali ke awal soal yang sedang dikerjakan.
- Tanpa suara Indonesia di perangkat, soal tidak dibacakan.

## Tambahan 1.1

### Cara menjawab
`soal.cara` menentukan aturan dan papan. Semua lewat `keadaanAwal`, `pas`, `langkah`, dan `jalankan` di `aturan.js`:

| cara | Keadaan | Benar kalau |
|---|---|---|
| `kotak` | `kotak[].on` true/false | tetap + isi piring = target |
| `dua` | `kotak[].on` 0/1/2 (nomor piring) | tiap piring = target[i] |
| `ikatan` | `isian[]` | a + b = t, bagian boleh tertukar |
| `tukar` | `isian[]` dan `kol[3]` (peti, kotak, satuan) | semua angka hasil benar, menukar tidak wajib |

### Soal cabai
`buatSoal(level, seed, c)`: level n dengan c cabai memakai anak tangga n + 2c. Anak tangga 9–14 ada di `EKSTRA`. `ritme()` menghitung naik turunnya per bab. Soal pertama di level baru dan soal ulangan tidak diberi cabai.

### Dapur Jenius
`buatJenius(permainan, tk, seed)`. Dua soal beruntun benar di percobaan pertama = tingkat naik. Peragaan = tingkat turun.

### Simpanan
Masih format versi 1. Bidang baru di profil, semuanya boleh tidak ada: `ritme`, `jenius`, `lanjut`, dan `c` di `salah`.

### Riwayat browser
`DALAM` mencatat kedalaman layar. Masuk lebih dalam menambah riwayat, dan `popstate` menekan tombol `#balik` di layar. Layar baru wajib punya `#balik` dan nilai di `DALAM`.

## Tambahan 2.0

### Layar
`pemain` → `menu` → `rumah` (anak) atau `remaja` (SMP). `ortu` dibuka dari `menu`. `remaja` → `topik` → `lembar` → `lembarSelesai`. `lembar` juga dipakai Jalur hitung, yang dibuka dari `bab` atau `remaja`.
`lembar.js` mendaftarkan layar dan tombolnya ke `HALAMAN` dan `AKSI` milik `main.js` lewat `pasang()`. Nama aksi harus unik di kedua file.

### Mode remaja
`buatRemaja(topik, lv, seed)` → soal dengan `alat` dan `teks: [kunci, angka]`. Kalimatnya di `SOAL[kunci]` (`teks-remaja.js`): `tanya`, `cari`, `arti` (bahasa sehari-hari), dan dua `cara`. Lima soal per level.

| alat | Cara menjawab | Benar kalau |
|---|---|---|
| `ketik` | Papan angka, satu atau dua kotak | `nilai` = `jawab` |
| `garis`, `bar`, `roda`, `data`, `grafik` | Digeser atau diketuk | `nilai` = `jawab` |
| `urut` | Ketuk operasi yang boleh dihitung (`bolehHitung`) | tinggal satu angka |
| `suku` | Ketuk dua suku sejenis (`gabung`) | tiap jenis tinggal satu |
| `timbang` | Operasi ke dua sisi (`keduaSisi`) | `jarak` = 0, x sendirian |

Salah 1 dan 2 kali membuka satu baris `cara`. Salah ketiga membuka semuanya, lalu lanjut. Topik baru: tambah di `BUAT`, `TOPIK_ID`, `TOPIK_NAMA`, `LEVEL_TOPIK`, dan `SOAL`.

### Jalur hitung
`buatJalur(jenis, tk, seed)`, jenis `1`–`7` (bab) atau `r` (remaja, dengan bilangan negatif). Panjangnya 5 + tingkat, maksimal 16. Benar di percobaan pertama ≥ 80% = naik tingkat. Salah ketiga di satu kotak membuka jawabannya.

### Musik
Dibuat dari kode di `suara.js`, tanpa file audio. Sejak 3.1 ada tiga lagu di `LAGU` (tempo, ayunan, akor bagian A dan B) dan pola di `KETUK`. `LAGU_LAYAR` di `main.js` memilih lagu per halaman, halaman yang tidak ada di situ sunyi. Melodinya lima nada (do re mi sol la), jadi cocok dengan semua akornya. `ubahIrama(true)` menambah satu lapis, sampai 3. `ubahIrama(false)` meredupkan musik sekitar satu detik dan mengurangi satu lapis. Bas sengaja pelan, karena speaker HP hampir tidak bisa membunyikannya.

### Simpanan
Masih format versi 1. Bidang baru, semuanya boleh tidak ada: `musik`, dan di profil `remaja` (`{"negatif-1": 3}`) serta `jalur` (`{"3": {"tk": 2, "rekor": 2}}`). `kelas` 4 = SMP.
Sejak 2.5 level yang belum selesai disimpan, lihat Tambahan 2.5.

## Variasi soal (2.1)

- `pilihSegar(buat, sidik, lama)` di `aturan.js` dipakai semua mode. Urutan syaratnya: angka soal belum keluar di 40 soal terakhir, jawabannya beda dari 5 soal terakhir, lalu cerita dan jenisnya berganti. Kalau stok habis, soal yang paling lama tidak muncul dipakai lagi.
- Riwayat per level hanya di memori (`RIWAYAT` di `main.js` dan `lembar.js`), tidak ikut simpanan.
- `pesan[1].v` memilih kalimat (`ragam` di `teks.js`, daftar berindeks `[v]` di `teks-remaja.js`). Angka soal tidak bergantung pada `v`.
- Tes menjaga stok: tiap level SMP minimal 100 soal, 20 sesi beruntun tanpa soal atau jawaban kembar. Tiap level anak 6 soal berbeda.
- Jenis soal SMP baru = satu fungsi di `BUAT` (`remaja.js`), satu kalimat di `SOAL` (`teks-remaja.js`), satu rumus pembanding di `HITUNG` (`tes/remaja.test.js`).

## Tambahan 2.5

### Tempat
`MODE` di `level.js` memetakan tempat ke topik: `sd` (Kantin), `smp` (Angkringan), `sma` (Warkop), `bursa` (sejak 2.6). `MODE_KELAS` memetakan kelas ke tempat: 5 = `sd`, 4 = `smp`, 6 = `sma`. Nomor 4 tetap SMP supaya simpanan lama terbaca; urutan tampil ada di `URUT_KELAS`. Topik baru: tambah id di `MODE`, pembuat di `sd.js` atau `sma.js` (keduanya mengisi `BUAT`), dan kalimat di `teks-sd.js` atau `teks-sma.js` (keduanya mengisi `SOAL`).

### Alur
- Semua level terbuka. "Mulai di sini" menandai level pertama yang belum punya bintang.
- Level tanpa bintang dibuka dengan satu contoh yang sudah dikerjakan (`halamanContoh`).
- Keluar di tengah level menyimpan `lanjutTopik`. Memilih level yang sama, atau tombol Lanjutkan, meneruskan soal itu.
- Latihan campur (`susunCampur`) terbuka setelah dua level selesai: 8 soal, maksimal 4 dari `ulangTopik`, sisanya dari level yang sudah selesai. Topik yang sama tidak berurutan. Tidak memberi bintang.
- Soal yang salah dua kali atau lebih masuk `ulangTopik`, dan keluar kalau kemudian benar di percobaan pertama.

### Simpanan
Tetap format versi 1. Bidang baru di profil, boleh tidak ada: `ulangTopik` (`[{"id":"fungsi-3","seed":7}]`, maksimal 30) dan `lanjutTopik` (`{"id","seed","ke","salah"}` atau `null`). `kelas` 5 = kelas 4 sampai 6, 6 = SMA ke atas.

## Tambahan 2.6

- Tempat `bursa`: soal di `bursa.js`, kalimat di `teks-bursa.js`. Tidak ada kelas yang langsung menuju ke sana, jadi pintunya selalu baris pendek.
- `lain` di `SOAL`: jalan kedua ke jawaban yang sama. Setelah benar, layar tidak lanjut sendiri. Panelnya tampil dan pemain menekan Lanjut. Sebelum soalnya selesai panel itu tidak tampil. Sejak 2.7 semua jenis soal di empat tempat wajib punya (dites).
- Alat `pilih`: `soal.jawab = [nomor pilihan]`, tulisannya di `pilih` pada `SOAL` (tiga, tidak boleh kembar). Supaya soal beruntun tidak dianggap kembar, sidik jawabannya memakai seed.
- Uang di Bursa dihitung dalam ribuan rupiah.
- Pembanding di `tes/remaja.test.js` mendaftar semua kemungkinan (dadu, bola, batu, tumpukan), bukan mengulang rumus pembuatnya.
- Simpanan tidak berubah.

## Tambahan 2.7

- Pembantu kalimat `lain` yang dipakai bersama ada di `teks-remaja.js` (`fpb`, `koma`, `deretan`, `loncat`, `paket`, `tetangga`, `setengahDulu`, `tebak10`). Yang hanya dipakai satu tempat ada di file tempat itu.
- Soal urutan hitung: `LAIN_URUT` memetakan bentuk soal (misalnya `n+n×n`) ke jalan keduanya. Bentuk baru di `remaja.js` wajib ditambah di sini, kalau tidak tesnya gagal.
- Soal `suku` menitipkan sukunya di `teks[1].s`, supaya `lain` bisa menguji dengan x = 10 dan y = 100.
- Setelah soal selesai, `kendali` hanya menampilkan jawaban `ketik` dan `pilih`. Di HP kecil gambarnya mengecil lewat `:has(.lain)`.
- Tes `cekHitungan` menghitung ulang setiap "hitungan = hasil" di dalam kalimat `lain`. Bagian yang memuat huruf dilewati.
- Simpanan tidak berubah.

## Tambahan 3.0

### Tampilan
- `gambar` di `main.js` memberi kelas `anak` (daftar `ANAK`) atau `trader` pada halaman. `gaya.css` untuk `anak`, `remaja.css` untuk `trader`. Huruf dan latar halaman ikut lewat `body:has(.trader)`.
- Warna trader ada di variabel atas `remaja.css`. Kuning hanya untuk tombol utama dan pilihan. Hijau dan merah muda hanya untuk naik dan turun, dan selalu ditemani tanda, tulisan, atau letak (atas dan bawah).
- Gambar baru di `gambar.js`: `mejaTrader(hewan, lilin)` dan `grafikLilin(lilin, lebar, tinggi)`. Lilin naik berongga, lilin turun terisi.

### Nilai (`lilin.js`)
- `rekam`: `[[tepat 1 atau 0, detik], ...]`, satu per soal. Lilin: `[awal, tertinggi, terendah, akhir, tepat, banyakSoal, detik]`.
- Nilai mulai 100, naik atau turun 1 per soal, tidak pernah di bawah 0. Awal lilin baru = akhir lilin sebelumnya. Maksimal 40 lilin disimpan.
- `saran(p)` di `main.js` memilih isi tombol utama: Warung untuk TK sampai kelas 3, lalu latihan yang belum selesai, lalu level berikutnya.
- Jam di layar soal bertambah tiap detik dan berhenti saat tab ditinggalkan. Jalur hitung dan Warung tidak dinilai.

### Simpanan
Tetap format versi 1. Bidang baru, boleh tidak ada: `lilin` di profil dan `rekam` di `lanjutTopik`. Isi yang tidak masuk akal dibuang saat dibaca.

## Tambahan 3.1

### Simulasi tes
- `tes.js`: `PAKET_TES` = `[banyak, detik]`. `buatTes(banyak, seed)` membagi jenis per 10 soal menurut `PORSI`, sulitnya naik tiga tahap, dan tidak ada soal kembar. Desimal dihitung sebagai bilangan bulat lalu diberi koma, jadi tidak ada galat pecahan biner.
- Pilihan selalu empat dengan nilai berbeda. Sebagian pengecoh berangka satuan sama dengan jawabannya, supaya tidak bisa ditebak dari angka belakang.
- `nilaiTes`: benar +1, salah −1, dilewati dan belum dikerjakan 0.
- `layar-tes.js`: sisa waktu dihitung dari `Date.now()`, jadi tetap berjalan walau tab ditinggalkan. Tombol kembali bertanya dulu. Tes yang ditinggalkan tidak disimpan. Papan tik: 1 sampai 4 menjawab, 0 melewati.
- Tes menghitung ulang 28.000 soal dengan penghitung terpisah.

### Karakter
- Semua hewan di `gambar.js` memakai `mata`, `mulut`, dan `badan` yang sama. Ekspresinya `biasa`, `senang`, dan `bingung`.
- `.teman` di lembar soal hanya tampil di layar tegak setinggi 700px ke atas, dan di laptop.

### Simpanan
Tetap format versi 1. Bidang baru di profil, boleh tidak ada: `tes`, berisi `[banyak soal, benar, salah, detik]`, maksimal 20.

## Tambahan 4.0

### Olimpiade (`olim.js`, `teks-olim.js`)
- `MODE.olim` di `level.js`. `olimpiade(id)` menandai topik yang tanpa jam, tanpa contoh, tanpa lilin, dan tidak ikut `ulangTopik`, `jadwal`, dan Latihan campur.
- Tiga soal per level (`SOAL_OLIM` di `lembar.js`). `L.coba` berarti banyaknya petunjuk yang dibuka, bukan banyaknya salah. Petunjuk ketiga membuka cara lengkap dan jawabannya. Bintang dari jumlah petunjuk: 0 sampai 1 tiga bintang, 2 sampai 4 dua bintang, sisanya satu.
- `cara` di `teks-olim.js` selalu berisi tiga kalimat petunjuk. Topik lain tetap dua.
- Level 2 sampai 5 mencampur seperempat jenis soal dari level sebelumnya.
- Tes menghitung ulang jawabannya dengan mendaftar semua kemungkinan atau mencoba semua strategi. Stok minimal 30 soal per level, topik lain 100.

### Latihan hari ini (`jadwal.js`)
- `jadwal[id] = [lancar 0..5, hari berikutnya]`. Tepat di hari yang dijadwalkan: jaraknya jadi 1, 2, 4, 8, 16, lalu 32 hari. Salah: kembali besok. Mengerjakan lebih awal tidak memajukan jadwal.
- `susunHarian` mengambil sampai 4 soal yang pernah salah, lalu level yang paling lama menunggu.
- Hari dihitung menurut jam perangkat.

### Tes pola dan peluang (`tes-lain.js`)
- `PAKET_TES` = `[banyak, detik, macam]`. Banyak soal menjadi tanda paket di simpanan, jadi harus beda tiap paket.
- `lanjutan(t)` mencari semua aturan sederhana yang cocok dengan deret. Soal hanya dipakai kalau semuanya memberi jawaban yang sama.
- Soal peluang diperiksa di tes dengan mendaftar semua kemungkinan dari kalimatnya.

### Simpanan
Tetap format versi 1. Bidang baru di profil, boleh tidak ada: `jadwal` dan `harian` (nomor hari, maksimal 30).
