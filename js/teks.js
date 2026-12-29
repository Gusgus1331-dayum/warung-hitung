// Semua teks game. Bahasa lain nanti = file baru dengan bentuk yang sama.
export const JAJAN = ['klepon', 'onde-onde', 'kue ku', 'kue lumpur', 'bolu kukus'];
export const HEWAN = ['Anoa', 'Komodo', 'Orangutan', 'Jalak bali', 'Tarsius', 'Penyu'];
export const TOKOH = ['Sari', 'Budi', 'Made', 'Dewi', 'Ucok', 'Ayu'];
export const KELAS = ['TK', 'Kelas 1', 'Kelas 2', 'Kelas 3', 'SMP'];
export const WAKTU = ['Pagi', 'Sore'];

export const BAB = [
  { nama: 'Mengenal jumlah', isi: '1 sampai 10' },
  { nama: 'Pasangan 10', isi: 'Pecah dan gabung' },
  { nama: 'Tambah kurang', isi: 'Sampai 20' },
  { nama: 'Tambah kurang', isi: 'Sampai 100' },
  { nama: 'Kali dan bagi', isi: '2, 3, 4, 5, dan 10' },
  { nama: 'Soal cerita', isi: 'Pakai gambar balok' },
  { nama: 'Tukar 10', isi: 'Sampai 1.000' },
];

export const NAMA_LEVEL = {
  '1-1': 'Satu sampai tiga', '1-2': 'Sampai lima', '1-3': 'Empat sampai tujuh', '1-4': 'Sampai sepuluh',
  '1-5': 'Cari kotaknya', '1-6': 'Tambah lagi', '1-7': 'Baca angkanya', '1-8': 'Campuran',
  '2-1': 'Pasangan 5', '2-2': 'Pasangan 6 sampai 9', '2-3': 'Pasangan 10', '2-4': 'Pasangan 10 pakai angka',
  '2-5': 'Gabung kotak', '2-6': 'Pecah kotak', '2-7': 'Pilih, lalu pecah', '2-8': 'Pasangan 10 di kepala',
  '3-1': 'Sepuluh dan sisanya', '3-2': 'Tambah sampai 10', '3-3': 'Ambil dari piring', '3-4': 'Tambah lewat 10',
  '3-5': 'Tambah lewat 10 pakai angka', '3-6': 'Ambil lewat 10', '3-7': 'Kurang lewat 10', '3-8': 'Campuran sampai 20',
  '4-1': 'Puluhan dan satuan', '4-2': 'Tambah kurang puluhan', '4-3': 'Tambah satuan', '4-4': 'Tambah lewat puluhan',
  '4-5': 'Pasangan 100', '4-6': 'Tambah dua angka', '4-7': 'Kurang dua angka', '4-8': 'Campuran sampai 100',
  '5-1': 'Kelompok sama banyak', '5-2': 'Kali 2', '5-3': 'Kali 5 dan 10', '5-4': 'Kali 3',
  '5-5': 'Kali 4', '5-6': 'Bagi rata', '5-7': 'Pembagian', '5-8': 'Campuran kali bagi',
  '6-1': 'Digabung', '6-2': 'Cari bagiannya', '6-3': 'Lebih banyak', '6-4': 'Cari selisih',
  '6-5': 'Kelompok', '6-6': 'Dibagi rata', '6-7': 'Dua langkah', '6-8': 'Campuran cerita',
  '7-1': 'Kemas 10 jadi 1', '7-2': 'Ratusan, puluhan, satuan', '7-3': 'Tambah per kolom', '7-4': 'Tukar sekali',
  '7-5': 'Tukar dua kali', '7-6': 'Buka kotak', '7-7': 'Kurang sampai 1.000', '7-8': 'Campuran tanpa gambar',
};

const CERITA = {
  gabung: (p, j, x) => `${x} membuat ${p.a} ${j} pagi hari dan ${p.b} ${j} sore hari. Berapa ${j} semuanya?`,
  bagian: (p, j, x) => `${x} punya ${p.t} ${j}. ${p.a} sudah dibungkus. Berapa yang belum dibungkus?`,
  lebih: (p, j, x, y) => `${x} punya ${p.a} ${j}. ${y} punya ${p.b} lebih banyak dari ${x}. Berapa ${j} punya ${y}?`,
  selisih: (p, j, x, y) => `${x} punya ${p.a} ${j}. ${y} punya ${p.t}. Berapa lebih banyak punya ${y}?`,
  kali: (p, j, x) => `${x} menyiapkan ${p.n} piring. Tiap piring berisi ${p.k} ${j}. Berapa ${j} semuanya?`,
  bagi: (p, j, x) => `${x} membagi rata ${p.t} ${j} ke ${p.n} piring. Berapa ${j} di tiap piring?`,
  duaTambah: (p, j, x) => `Pagi, ${x} menjual ${p.a} ${j}. Sore, terjual ${p.d} lebih banyak dari pagi. Berapa yang terjual seharian?`,
  duaSisa: (p, j, x) => `${x} punya ${p.n} kotak. Tiap kotak berisi ${p.k} ${j}. Terjual ${p.c}. Berapa sisanya?`,
};

export const PESAN = {
  mau: (p, j) => `Aku mau ${p.n} ${j}!`,
  tambah: (p, j) => `Aku mau ${p.a} + ${p.b} ${j}!`,
  kurang: (p, j) => `Aku mau ${p.a} − ${p.b} ${j}!`,
  ambil: (p, j) => `Ada ${p.a} ${j}. Tolong ambil ${p.b}!`,
  kelompok: (p, j) => `Aku mau ${p.n} kotak, tiap kotak isi ${p.k} ${j}!`,
  kali: (p, j) => `${p.n} piring, tiap piring isi ${p.k} ${j}. Berapa semuanya?`,
  bagi: (p, j) => `${p.t} ${j} dibagi rata ke ${p.n} piring. Satu piring isi berapa?`,
  ikatan: (p, j, j2) => (p.gambar ? `Ada ${p.a} ${j} dan ${p.b} ${j2}. Isi bulatannya!` : 'Isi bulatan yang kosong!'),
  timbangan: () => 'Buat timbangannya seimbang!',
  dua: (p) => `Kami pesan bareng! Piring kiri ${p.a}, piring kanan ${p.b}.`,
  mesin: (p) => `Tebak aturan mesinnya. Kalau masuk ${p.x}, keluar berapa?`,
  cerita: (p, j) => CERITA[p.jenis](p, j, TOKOH[p.tokoh[0]], TOKOH[p.tokoh[1]]),
};

export const BANTU = {
  hitungSatu: (p) => `Hitung pelan-pelan. Butuh ${p.butuh}.`,
  pasangan: (p) => `${p.t} itu ${p.a} dan ${p.b}.`,
  butuhLagi: (p) => `Butuh ${p.butuh} lagi supaya jadi ${p.t}. Pecah kotaknya!`,
  rakit: (p) => (p.n > 10 && p.n % 10 ? `${p.n} itu ${p.n - (p.n % 10)} dan ${p.n % 10}.` : `Kumpulkan sampai ${p.n}.`),
  tambah: (p) => {
    const puluh = p.b - (p.b % 10);
    return puluh && p.b % 10 ? `${p.a} + ${puluh} = ${p.a + puluh}, lalu tambah ${p.b % 10}.` : `Mulai dari ${p.a}, lalu tambah ${p.b}.`;
  },
  kurang: (p) => {
    const puluh = p.b - (p.b % 10);
    return puluh && p.b % 10 ? `${p.a} − ${puluh} = ${p.a - puluh}, lalu kurangi ${p.b % 10}.` : `Mulai dari ${p.a}, lalu kurangi ${p.b}.`;
  },
  lewatTambah: (p) => `${p.a} + ${p.c} = ${p.puluh}, lalu tambah ${p.sisa} lagi.`,
  lewatKurang: (p) => `${p.a} − ${p.s} = ${p.puluh}, lalu kurangi ${p.sisa} lagi.`,
  ambil: (p) => `Pecah kotaknya, lalu keluarkan ${p.b} dari piring.`,
  kali: (p) => (p.n > 5 ? `5 × ${p.k} = ${5 * p.k}, lalu tambah ${p.n - 5} × ${p.k}.` : `Tambahkan ${p.k} sebanyak ${p.n} kali: ${Array(p.n).fill(p.k).join(' + ')}.`),
  bagi: (p) => `${p.n} kali berapa yang hasilnya ${p.t}?`,
  ceritaTambah: (p) => `Lihat baloknya: ${p.a} + ${p.b}.`,
  ceritaKurang: (p) => `Lihat baloknya: ${p.t} − ${p.a}.`,
  duaTambah: (p) => `Sore: ${p.a} + ${p.d} = ${p.a + p.d}. Lalu tambah yang pagi, ${p.a}.`,
  duaSisa: (p) => `Semua: ${p.n} × ${p.k} = ${p.n * p.k}. Lalu kurangi ${p.c}.`,
};

export const KOLOM = ['Peti', 'Kotak', 'Satuan'];
const URUTAN = { a: (p) => `${p.t} − ${p.b} = ${p.a}`, b: (p) => `${p.t} − ${p.a} = ${p.b}`, t: (p) => `${p.a} + ${p.b} = ${p.t}` };
Object.assign(BANTU, {
  ikatan: (p) => (p.semua ? `Hitung tiap kelompok, lalu gabungkan semuanya: ${p.a} + ${p.b}.` : `Coba hitung: ${URUTAN[p.kosong](p).split(' = ')[0]}.`),
  tukarTambah: (p) => (p.k ? `${p.x} + ${p.y} = ${p.x + p.y}. Kemas 10, sisanya ${p.x + p.y - 10}.` : 'Tambahkan tiap kolom, mulai dari satuan.'),
  tukarKurang: (p) => (p.k ? `${p.x} tidak cukup diambil ${p.y}. Buka 1 dari kolom kirinya jadi 10: ${p.x + 10} − ${p.y}.` : 'Kurangi tiap kolom, mulai dari satuan.'),
  timbangan: (p) => `Kanan: ${p.b} ${p.jenis} ${p.c} = ${p.t}. Kiri sudah ${p.a}, jadi butuh ${p.butuh} lagi.`,
  dua: (p) => `Piring kiri: ${p.bagian} = ${p.a}.${p.pecah ? ' Ada kotak yang perlu dipecah.' : ''}`,
  mesin: (p) => ({ '+': `Mesin ini selalu menambah ${p.n}.`, '−': `Mesin ini selalu mengurangi ${p.n}.`, '×': `Mesin ini mengalikan dengan ${p.k}.`, '×+': `Mesin ini mengalikan dengan ${p.k}, lalu menambah ${p.n}.` })[p.jenis],
});

export const JENIUS_NAMA = {
  timbangan: ['Timbangan', 'Samakan kiri dan kanan'],
  dua: ['Dua pembeli', 'Bagi kotak untuk dua pesanan'],
  mesin: ['Mesin kue', 'Tebak aturan mesinnya'],
};

export const HIASAN_NAMA = {
  toples: 'Toples kerupuk', pandan: 'Pot pandan', bendera: 'Umbul-umbul', kucing: 'Kucing warung', lampu: 'Lampu gantung', bangku: 'Bangku kayu',
  layangan: 'Layangan', radio: 'Radio tua', lukisan: 'Lukisan gunung', payung: 'Payung hias', sangkar: 'Sangkar burung', sepeda: 'Sepeda ontel',
};

export const T = {
  judul: 'Warung Hitung',
  halo: (n) => `Halo, ${n}!`, modeAnak: 'Warung', modeAnakIsi: 'TK sampai kelas 3', musikNyala: 'Musik nyala', musikMati: 'Musik mati', keMenu: 'Menu utama',
  siapa: 'Siapa yang jaga warung?', baru: 'Pemain baru', pilihHewan: 'Pilih penjaga warungmu', pilihKelas: 'Kamu kelas berapa?',
  kembali: 'Kembali', ganti: 'Ganti pemain', hias: 'Hias warung', ortu: 'Orang tua', mulaiSini: 'Mulai di sini',
  suaraNyala: 'Matikan suara', suaraMati: 'Nyalakan suara', bacakan: 'Bacakan lagi',
  sajikan: 'Sajikan', pecah: 'Pecah', ulang: 'Ulangi', batal: 'Batal', lanjut: 'Lanjut', lewati: 'Lewati',
  pecahMana: 'Ketuk kotak yang mau dipecah', pecahJadi: (n) => `Pecah ${n} jadi`,
  isiDulu: 'Isi piringnya dulu, ya!', ambilDulu: 'Ambil dulu dari piring, ya!',
  kurang: 'Masih kurang. Coba lagi!', lebih: 'Kebanyakan. Coba lagi!',
  benar: ['Pas!', 'Enak!', 'Terima kasih!', 'Mantap!', 'Hore!'],
  peraga: 'Lihat caranya, ya!', peragaSelesai: (n) => `Jadi jawabannya ${n}. Sekarang coba yang mirip!`, peragaLanjut: (n) => `Jadi jawabannya ${n}. Nanti kita coba lagi!`,
  isiSemua: 'Isi semua yang kosong dulu, ya!', piringKe: ['Piring kiri', 'Piring kanan'], masihKurang: 'masih kurang.', masihLebih: 'kebanyakan.', belumPas: 'Belum pas. Coba lagi!',
  kemas: 'Kemas 10', buka: 'Buka 1', kosong: 'kosong', masuk: 'Masuk', keluar: 'Keluar',
  lanjutkan: (nama, ke) => `Lanjutkan: ${nama}, pesanan ${ke}`,
  jenius: 'Dapur Jenius', jeniusIsi: 'Makin jago, makin sulit', tingkat: (n) => `Tingkat ${n}`, tertinggi: (n) => `Tertinggi ${n}`, naik: 'Naik tingkat!',
  cabai: (n) => `Soal cabai tingkat ${n}`, cabaiDapat: (n) => `${n} soal cabai terjawab`,
  lompat: 'Tes lompat', lompatIsi: 'Lolos 6 soal sulit, bab ini selesai', lompatLolos: 'Kamu lolos!', lompatLolosIsi: 'Semua level di bab ini sudah terbuka.', lompatGagal: 'Belum lolos', lompatGagalIsi: 'Latihan beberapa level dulu, lalu coba lagi.',
  gerbang: 'Khusus orang tua', gerbangIsi: (a, b) => `Berapa ${a} × ${b}?`, gerbangBuka: 'Buka', gerbangSalah: 'Belum tepat. Coba soal yang baru.',
  selesai: ['Warung laris!', 'Kerja bagus!', 'Semua kebagian!'], bintangDapat: (n) => `Dapat ${n} bintang`,
  levelBerikut: 'Level berikutnya', mainLagi: 'Main lagi', keBab: 'Pilih level',
  kilat: 'Mode Kilat', kilatIsi: '60 detik, kalahkan rekormu', kilatKunci: 'Selesaikan 8 level dulu', rekor: (n) => `Rekor ${n}`,
  kilatHasil: (n) => `${n} pesanan dalam 60 detik`, rekorBaru: 'Rekor baru!', kilatHabis: 'Waktu habis',
  hiasIsi: (n) => `Bintangmu: ${n}`, terpasang: 'Terpasang',
  ortuKosong: 'Belum ada yang dimainkan. Data muncul setelah satu level selesai.',
  ortuBab: (s, b) => `${s} dari 8 level, ${b} dari 24 bintang`, ortuTepat: (n) => `${n}% benar di percobaan pertama`,
  ortuSulit: 'Perlu dilatih lagi', ortuSulitKosong: 'Tidak ada. Soal yang salah akan muncul di sini dan diulang di level berikutnya.',
  ortuCadangan: 'Cadangan progres', ortuCadanganIsi: 'Progres hanya ada di browser perangkat ini dan hilang kalau data browser dihapus. Simpan cadangannya sesekali.',
  simpanFile: 'Simpan ke file', pulihkan: 'Pulihkan dari file', pulihOk: 'Progres sudah dipulihkan.', pulihGagal: 'File itu bukan cadangan Warung Hitung.',
  pulihTanya: 'Ganti semua progres?', pulihTanyaIsi: 'Semua pemain di perangkat ini diganti dengan isi file.', ganti2: 'Ganti',
  hapus: 'Hapus pemain ini', hapusTanya: 'Hapus pemain ini?', hapusIsi: 'Bintang, hiasan, dan rekornya ikut hilang.', hapusYa: 'Hapus',
  suaraTidakAda: 'Perangkat ini tidak punya suara Bahasa Indonesia, jadi soal tidak dibacakan. Efek suara tetap jalan.',
  tentang: (v) => `Versi ${v}`, privasi: 'Tanpa akun, iklan, atau pelacak.',
  // Isi daftar ini diganti tiap rilis. Muncul di menu utama dan halaman orang tua.
  yangBaru: ['Angkringan: mode SMP dengan 8 topik, dikerjakan dengan digeser dan diketuk', 'Jalur hitung: isi kotak dari awal sampai garis akhir, ada di setiap bab dan di Angkringan', 'Musik yang makin ramai kalau jawabanmu benar', 'Tombol "Maksudnya apa?" untuk menjelaskan soal dengan bahasa sehari-hari', 'Menu utama baru'],
  yangBaruJudul: 'Yang baru',
  rusak: 'Simpanan lama rusak, jadi mulai dari awal. Kalau punya file cadangan, pulihkan lewat halaman Orang tua.',
  diblokir: 'Browser ini tidak mengizinkan simpanan. Game tetap jalan, tapi progres hilang kalau ditutup.',
  versiBaru: 'Versi baru sudah siap.', perbarui: 'Perbarui', sudahBaru: (v) => `Sudah diperbarui ke versi ${v}.`, tutup: 'Tutup',
};

export const ucapan = (s) => s.replaceAll('+', ' tambah ').replaceAll('−', ' kurang ').replaceAll('×', ' kali ').replaceAll('÷', ' bagi ').replaceAll('=', ' sama dengan ');
