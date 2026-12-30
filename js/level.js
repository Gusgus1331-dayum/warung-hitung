// Data level. Menambah level = menambah baris di sini, dan nama level di teks.js.
// g = pembuat soal di aturan.js. rupa: titik (benda) -> dua (gambar + angka) -> angka.
// pandu = tangan penunjuk muncul di soal pertama. Id level yang sudah dirilis jangan diubah: dipakai simpanan pemain.
const bab = (nomor, daftar) => daftar.map((l, i) => ({ id: `${nomor}-${i + 1}`, bab: nomor, ...l }));

export const LEVEL = [
  ...bab(1, [
    { pandu: true, rupa: 'titik', buat: [{ g: 'satuan', min: 1, maks: 3 }, { g: 'sebanyak', min: 1, maks: 3, satu: true }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 2, maks: 5 }, { g: 'sebanyak', min: 2, maks: 5, satu: true }, { g: 'beda', min: 2, maks: 5, b: [1, 1], satu: true }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 4, maks: 7 }, { g: 'sebanyak', min: 4, maks: 7, satu: true }, { g: 'beda', min: 4, maks: 7, b: [1, 1], satu: true }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 6, maks: 10 }, { g: 'sebanyak', min: 6, maks: 10, satu: true }, { g: 'beda', min: 5, maks: 10, b: [1, 2], satu: true }] },
    { pandu: true, rupa: 'titik', buat: [{ g: 'pas', min: 1, maks: 5, kosong: true }, { g: 'sebanyak', min: 1, maks: 6 }] },
    { rupa: 'titik', buat: [{ g: 'satuan', min: 4, maks: 10, tetap: true }, { g: 'beda', min: 3, maks: 10, b: [1, 3], satu: true }] },
    { rupa: 'angka', buat: [{ g: 'pas', min: 2, maks: 10, kosong: true }, { g: 'beda', min: 2, maks: 10, b: [1, 1] }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 3, maks: 10, kosong: true }, { g: 'satuan', min: 5, maks: 10, tetap: true }, { g: 'sebanyak', min: 4, maks: 10 }, { g: 'beda', min: 3, maks: 10, b: [1, 3] }] },
  ]),
  ...bab(2, [
    { pandu: true, rupa: 'dua', buat: [{ g: 'pas', min: 4, maks: 5 }, { g: 'ikatan', min: 3, maks: 5, gambar: true }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 6, maks: 9 }, { g: 'ikatan', min: 6, maks: 9, gambar: true }] },
    { rupa: 'dua', buat: [{ g: 'pas', min: 10, maks: 10 }, { g: 'ikatan', min: 10, maks: 10, gambar: true }] },
    { rupa: 'angka', buat: [{ g: 'pas', min: 10, maks: 10 }, { g: 'ikatan', min: 10, maks: 10, kosong: 1 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'dua', min: 7, maks: 10 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'belah', target: 10, kotak: 1 }] },
    { rupa: 'angka', buat: [{ g: 'belah', target: 10, kotak: 2 }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'belah', target: 10, kotak: 1 }, { g: 'dua', min: 10, maks: 10 }, { g: 'pas', min: 10, maks: 10 }] },
  ]),
  ...bab(3, [
    { pandu: true, rupa: 'dua', buat: [{ g: 'bangun', min: 11, maks: 19 }, { g: 'beda', min: 11, maks: 19, b: [1, 2] }] },
    { rupa: 'dua', buat: [{ g: 'ganda', min: 2, maks: 5 }, { g: 'tambah', a: [2, 8], b: [1, 7], maks: 10, min: 4, gambar: true }, { g: 'ikatan', min: 6, maks: 10, gambar: true }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'ambil', a: [5, 10], b: [1, 6], maks: 9 }] },
    { rupa: 'dua', buat: [{ g: 'tambah', a: [6, 9], b: [3, 9], min: 11, maks: 18, gambar: true }, { g: 'ganda', min: 6, maks: 9 }] },
    { rupa: 'angka', buat: [{ g: 'tambah', a: [6, 9], b: [3, 9], min: 11, maks: 18 }, { g: 'ikatan', min: 11, maks: 18, kosong: 1 }] },
    { pandu: true, rupa: 'dua', buat: [{ g: 'ambil', a: [11, 17], b: [3, 9], maks: 9, lewat: true }] },
    { rupa: 'angka', buat: [{ g: 'kurang', a: [11, 18], b: [3, 9], maks: 9, min: 2, lewat: true }] },
    { rupa: 'angka', hitung: false, buat: [{ g: 'tambah', a: [5, 12], b: [3, 9], min: 11, maks: 20 }, { g: 'kurang', a: [11, 20], b: [3, 9], min: 2, maks: 17 }] },
  ]),
  ...bab(4, [
    { pandu: true, rupa: 'angka', buat: [{ g: 'bangun', min: 21, maks: 99 }, { g: 'beda', min: 21, maks: 99, b: [10, 10] }] },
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
    { rupa: 'dua', buat: [{ g: 'bagi', tabel: [2, 3, 4, 5], maks: 7, gambar: true }] },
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
  ...bab(7, [
    { pandu: true, rupa: 'angka', buat: [{ g: 'tukarTambah', a: [15, 69], b: [12, 29], maks: 99, tukar: 1 }] },
    { rupa: 'angka', buat: [{ g: 'bangun', min: 101, maks: 999 }] },
    { rupa: 'angka', buat: [{ g: 'tukarTambah', a: [110, 600], b: [101, 380], maks: 999, tukar: 0 }] },
    { rupa: 'angka', buat: [{ g: 'tukarTambah', a: [115, 600], b: [105, 380], maks: 999, tukar: 1 }] },
    { rupa: 'angka', buat: [{ g: 'tukarTambah', a: [115, 600], b: [105, 380], maks: 999, tukar: 2 }] },
    { pandu: true, rupa: 'angka', buat: [{ g: 'tukarKurang', a: [31, 95], b: [12, 69], min: 5, tukar: 1 }] },
    { rupa: 'angka', buat: [{ g: 'tukarKurang', a: [210, 900], b: [105, 600], min: 40, tukar: 1 }, { g: 'tukarKurang', a: [210, 900], b: [105, 600], min: 40, tukar: 2 }] },
    { rupa: 'angka', buat: [{ g: 'tukarTambah', a: [115, 600], b: [105, 380], maks: 999, tukar: 2, polos: true }, { g: 'tukarKurang', a: [210, 900], b: [105, 600], min: 40, tukar: 2, polos: true }] },
  ]),
];

// Soal cabai: level n dengan c cabai memakai anak tangga n + 2c. Anak tangga 9-14 ada di sini.
export const EKSTRA = {
  1: [
    [{ g: 'dua', min: 6, maks: 10 }], [{ g: 'dua', min: 8, maks: 10 }], [{ g: 'bangun', min: 11, maks: 15 }],
    [{ g: 'bangun', min: 11, maks: 19 }], [{ g: 'tambah', a: [2, 6], b: [1, 5], min: 4, maks: 10 }], [{ g: 'ikatan', min: 7, maks: 10, kosong: 1 }],
  ],
  2: [
    [{ g: 'belah', target: 10, kotak: 2 }], [{ g: 'bangun', min: 11, maks: 19 }], [{ g: 'belah', target: 20, kotak: 1 }],
    [{ g: 'belah', target: 20, kotak: 2 }], [{ g: 'ikatan', min: 11, maks: 18, kosong: 1 }], [{ g: 'tambah', a: [6, 9], b: [3, 9], min: 11, maks: 18 }],
  ],
  3: [
    [{ g: 'tambah', a: [11, 19], b: [3, 9], maks: 28 }], [{ g: 'kurang', a: [21, 30], b: [3, 9], maks: 27, lewat: true }], [{ g: 'tambah', a: [11, 19], b: [11, 19], maks: 38 }],
    [{ g: 'kurang', a: [22, 40], b: [11, 19], maks: 29, min: 3 }], [{ g: 'tambah', a: [15, 39], b: [13, 29], maks: 60, lewat: true }], [{ g: 'kurang', a: [31, 60], b: [13, 29], maks: 47, min: 3, lewat: true }],
  ],
  4: [
    [{ g: 'tambah', a: [45, 89], b: [25, 69], min: 101, maks: 150 }], [{ g: 'kurang', a: [101, 150], b: [15, 69], min: 5, maks: 130 }], [{ g: 'tambah', a: [65, 99], b: [35, 99], min: 101, maks: 190, lewat: true }],
    [{ g: 'kurang', a: [101, 180], b: [25, 95], min: 5, maks: 150, lewat: true }], [{ g: 'tambah', a: [105, 180], b: [35, 99], maks: 270, lewat: true }], [{ g: 'kurang', a: [201, 300], b: [35, 99], maks: 260, lewat: true }],
  ],
  5: [
    [{ g: 'kali', tabel: [6] }], [{ g: 'kali', tabel: [7, 9] }], [{ g: 'bagi', tabel: [6, 7] }],
    [{ g: 'kali', tabel: [6, 7, 8, 9] }], [{ g: 'bagi', tabel: [6, 7, 8, 9] }], [{ g: 'kali', tabel: [11, 12, 15] }],
  ],
  6: [
    [{ g: 'cerita', jenis: 'gabung', maks: 150 }], [{ g: 'cerita', jenis: 'selisih', maks: 150 }], [{ g: 'cerita', jenis: 'kali', maks: 100, n: 8 }],
    [{ g: 'cerita', jenis: 'bagi', maks: 100, n: 8 }], [{ g: 'cerita', jenis: 'duaSisa', maks: 100, n: 7 }], [{ g: 'cerita', jenis: 'duaSisa', maks: 100, n: 9 }, { g: 'cerita', jenis: 'lebih', maks: 200 }],
  ],
  7: [
    [{ g: 'tukarTambah', a: [115, 600], b: [105, 380], maks: 999, tukar: 1, polos: true }], [{ g: 'tukarKurang', a: [210, 900], b: [105, 600], min: 40, tukar: 1, polos: true }],
    [{ g: 'tambah', a: [105, 600], b: [35, 99], maks: 700, lewat: true }], [{ g: 'kurang', a: [210, 900], b: [35, 99], maks: 870, lewat: true }],
    [{ g: 'tambah', a: [115, 500], b: [115, 480], maks: 999, lewat: true }], [{ g: 'kurang', a: [310, 999], b: [115, 600], min: 20, maks: 880, lewat: true }],
  ],
};

export const JENIUS = ['timbangan', 'dua', 'mesin'];
export const JUMLAH_BAB = 7;
export const levelBab = (n) => LEVEL.filter((l) => l.bab === n);

// Bab awal sesuai kelas: TK, 1, 2, 3. Kelas 4 ke atas mulai di mode topik.
export const BAB_AWAL = [1, 2, 4, 5];

export const HIASAN = [
  { id: 'toples', harga: 3 }, { id: 'pandan', harga: 4 }, { id: 'bendera', harga: 6 }, { id: 'kucing', harga: 8 },
  { id: 'lampu', harga: 9 }, { id: 'bangku', harga: 10 }, { id: 'layangan', harga: 11 }, { id: 'radio', harga: 12 },
  { id: 'lukisan', harga: 13 }, { id: 'payung', harga: 15 }, { id: 'sangkar', harga: 17 }, { id: 'sepeda', harga: 20 },
];

// Topik tiap mode. Ini juga kunci simpanan, jadi jangan diubah setelah dirilis.
export const MODE = {
  sd: ['kalibagi', 'pecahan', 'desimal', 'waktu', 'bangun', 'uang'],
  smp: ['negatif', 'urutan', 'persen', 'aljabar', 'persamaan', 'grafik', 'segitiga', 'data'],
  sma: ['keuangan', 'fungsi', 'pangkat', 'barisan', 'trigono', 'statistik'],
  bursa: ['jurus', 'cerdik', 'harapan', 'risiko', 'akal', 'lawan'],
  olim: ['sifat', 'cacah', 'bentuk', 'strategi'],
};
// Nomor kelas ikut tersimpan, jadi yang baru selalu ditambah di belakang. Urutan tampilnya terpisah.
export const URUT_KELAS = [0, 1, 2, 3, 5, 4, 6];
export const MODE_KELAS = { 4: 'smp', 5: 'sd', 6: 'sma' };
export const TOPIK_ID = Object.values(MODE).flat();
export const modeTopik = (t) => Object.keys(MODE).find((m) => MODE[m].includes(t));
export const olimpiade = (id) => MODE.olim.includes(id.split('-')[0]); // tanpa jam, tidak ikut latihan harian dan nilai
export const JALUR = ['1', '2', '3', '4', '5', '6', '7', 'r'];
