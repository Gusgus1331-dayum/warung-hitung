// Data level. Menambah level = menambah baris di sini, dan nama level di teks.js.
// g = pembuat soal di aturan.js. rupa: titik (benda) -> dua (gambar + angka) -> angka.
// pandu = tangan penunjuk muncul di soal pertama.
const bab = (nomor, daftar) => daftar.map((l, i) => ({ id: `${nomor}-${i + 1}`, bab: nomor, ...l }));

export const LEVEL = [
  ...bab(1, [
    { pandu: true, rupa: 'titik', buat: [{ g: 'satuan', min: 1, maks: 3 }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 2, maks: 5 }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 4, maks: 7 }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 6, maks: 10 }] },
    { pandu: true, rupa: 'titik', buat: [{ g: 'pas', min: 1, maks: 5, kosong: true }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 4, maks: 10, tetap: true }] },
    { rupa: 'angka', buat: [{ g: 'pas', min: 2, maks: 10, kosong: true }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 3, maks: 10, kosong: true }, { g: 'satuan', min: 5, maks: 10, tetap: true }] },
  ]),
  ...bab(2, [
    { pandu: true, rupa: 'dua', buat: [{ g: 'pas', min: 4, maks: 5 }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 6, maks: 9 }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 10, maks: 10 }] },
    { rupa: 'angka', buat: [{ g: 'pas', min: 10, maks: 10 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'dua', min: 7, maks: 10 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'belah', target: 10, kotak: 1 }] },
    { rupa: 'angka', buat: [{ g: 'belah', target: 10, kotak: 2 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'belah', target: 10, kotak: 1 }, { g: 'dua', min: 10, maks: 10 }, { g: 'pas', min: 10, maks: 10 }] },
  ]),
  ...bab(3, [
    { pandu: true, rupa: 'dua', buat: [{ g: 'bangun', min: 11, maks: 19 }] },
    { rupa: 'dua', buat: [{ g: 'tambah', a: [2, 8], b: [1, 7], maks: 10, min: 4, gambar: true }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'ambil', a: [5, 10], b: [1, 6], maks: 9 }] },
    { rupa: 'dua', buat: [{ g: 'tambah', a: [6, 9], b: [3, 9], min: 11, maks: 18, gambar: true }] },
    { rupa: 'angka', buat: [{ g: 'tambah', a: [6, 9], b: [3, 9], min: 11, maks: 18 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'ambil', a: [11, 17], b: [3, 9], maks: 9, lewat: true }] },
    { rupa: 'angka', buat: [{ g: 'kurang', a: [11, 18], b: [3, 9], maks: 9, min: 2, lewat: true }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'tambah', a: [5, 12], b: [3, 9], min: 11, maks: 20 }, { g: 'kurang', a: [11, 20], b: [3, 9], min: 2, maks: 17 }] },
  ]),
  ...bab(4, [
    { pandu: true, rupa: 'angka', buat: [{ g: 'bangun', min: 21, maks: 99 }] },
    { rupa: 'angka', buat: [{ g: 'tambah', a: [1, 8], b: [1, 8], kali: 10, min: 30, maks: 100 }, { g: 'kurang', a: [4, 10], b: [1, 8], kali: 10, min: 10, maks: 90 }] },
    { rupa: 'angka', buat: [{ g: 'tambah', a: [21, 88], b: [1, 8], maks: 99, lewat: false }] },
    { rupa: 'angka', buat: [{ g: 'tambah', a: [15, 89], b: [3, 9], maks: 99, lewat: true }] },
    { pandu: true, rupa: 'angka', buat: [{ g: 'genap', target: 100 }, { g: 'belah', target: 100, kali: 10, kotak: 1 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'tambah', a: [12, 70], b: [11, 60], maks: 100, min: 30 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'kurang', a: [21, 95], b: [3, 9], maks: 90, lewat: true }, { g: 'kurang', a: [35, 99], b: [11, 60], min: 5, maks: 80 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'tambah', a: [15, 70], b: [11, 60], maks: 100, min: 35, lewat: true }, { g: 'kurang', a: [31, 99], b: [12, 70], min: 5, maks: 80, lewat: true }, { g: 'genap', target: 100 }] },
  ]),
  ...bab(5, [
    { pandu: true, rupa: 'dua', buat: [{ g: 'kelompok', tabel: [2, 3, 5, 10] }] },
    { rupa: 'angka', buat: [{ g: 'kali', tabel: [2] }] },
    { rupa: 'angka', buat: [{ g: 'kali', tabel: [5, 10] }] },
    { rupa: 'angka', buat: [{ g: 'kali', tabel: [3] }] },
    { rupa: 'angka', buat: [{ g: 'kali', tabel: [4] }] },
    { rupa: 'dua', buat: [{ g: 'bagi', tabel: [2, 3, 4, 5], maks: 5, gambar: true }] },
    { rupa: 'angka', buat: [{ g: 'bagi', tabel: [2, 3, 4, 5, 10] }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'kali', tabel: [2, 3, 4, 5, 10] }, { g: 'bagi', tabel: [2, 3, 4, 5, 10] }] },
  ]),
  ...bab(6, [
    { pandu: true, rupa: 'angka', buat: [{ g: 'cerita', jenis: 'gabung', maks: 40 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'bagian', maks: 40 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'lebih', maks: 50 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'selisih', maks: 60 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'kali' , maks: 50 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'bagi', maks: 50 }] },
    { rupa: 'angka', buat: [{ g: 'cerita', jenis: 'duaTambah', maks: 100 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'cerita', jenis: 'duaTambah', maks: 100 }, { g: 'cerita', jenis: 'duaSisa', maks: 100 }, { g: 'cerita', jenis: 'selisih', maks: 100 }] },
  ]),
];

export const JUMLAH_BAB = 6;
export const levelBab = (n) => LEVEL.filter((l) => l.bab === n);

// Bab awal sesuai kelas: TK, 1, 2, 3
export const BAB_AWAL = [1, 2, 4, 5];

export const HIASAN = [
  { id: 'toples', harga: 3 }, { id: 'pandan', harga: 4 }, { id: 'bendera', harga: 6 }, { id: 'kucing', harga: 8 },
  { id: 'lampu', harga: 9 }, { id: 'bangku', harga: 10 }, { id: 'layangan', harga: 11 }, { id: 'radio', harga: 12 },
  { id: 'lukisan', harga: 13 }, { id: 'payung', harga: 15 }, { id: 'sangkar', harga: 17 }, { id: 'sepeda', harga: 20 },
];
