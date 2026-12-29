# SPEC: Warung Hitung 1.1

Rincian teknis untuk sesi kerja berikutnya. Keputusan produk ada di `PRD.md`.

## Struktur
`aturan.js` (murni, tanpa DOM dan teks) → `level.js` (data) → `teks.js` (bahasa) → `simpan.js` → `gambar.js`, `suara.js` → `main.js` (DOM). Tanpa build dan tanpa dependensi. `sw.js` menyimpan semua file untuk offline.

## Layar
`pemain` → `baru` (hewan, lalu kelas) → langsung `main` level pertama. `pemain` → `rumah` → `bab` → `main` → `selesai` → level berikutnya. Dari `rumah`: `hias`, `ortu`. Dari `bab`: Mode Kilat → `kilatSelesai`.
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
