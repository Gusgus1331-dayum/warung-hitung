// Semua teks game. Bahasa lain nanti = file baru dengan bentuk yang sama.
export const JAJAN = ['klepon', 'onde-onde', 'kue ku', 'kue lumpur', 'bolu kukus'];
export const HEWAN = ['Anoa', 'Komodo', 'Orangutan', 'Jalak bali', 'Tarsius', 'Penyu'];
export const TOKOH = ['Sari', 'Budi', 'Made', 'Dewi', 'Ucok', 'Ayu'];
export const KELAS = ['TK', 'Kelas 1', 'Kelas 2', 'Kelas 3', 'SMP', 'Kelas 4 sampai 6', 'SMA ke atas'];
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
  '2-1': 'Pasangan 3 sampai 5', '2-2': 'Pasangan 6 sampai 9', '2-3': 'Pasangan 10', '2-4': 'Pasangan 10 pakai angka',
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

// Beberapa kalimat untuk soal yang sama. v datang dari seed soal.
const ragam = (v = 0, ...kalimat) => kalimat[v % kalimat.length];

const CERITA = {
  gabung: (p, j, x) => ragam(p.v, `${x} membuat ${p.a} ${j} pagi hari dan ${p.b} ${j} sore hari. Berapa ${j} semuanya?`, `Di meja ada ${p.a} ${j}. ${x} menaruh ${p.b} lagi. Berapa ${j} di meja sekarang?`, `${x} menjual ${p.a} ${j} kemarin dan ${p.b} hari ini. Berapa ${j} yang terjual?`),
  bagian: (p, j, x) => ragam(p.v, `${x} punya ${p.t} ${j}. ${p.a} sudah dibungkus. Berapa yang belum dibungkus?`, `${x} membawa ${p.t} ${j}. ${p.a} dibagikan ke teman. Berapa sisanya?`, `Ada ${p.t} ${j}. ${p.a} di piring, yang lain di kotak. Berapa yang di kotak?`),
  lebih: (p, j, x, y) => ragam(p.v, `${x} punya ${p.a} ${j}. ${y} punya ${p.b} lebih banyak dari ${x}. Berapa ${j} punya ${y}?`, `${x} menjual ${p.a} ${j}. ${y} menjual ${p.b} lebih banyak dari ${x}. Berapa ${j} yang dijual ${y}?`, `${x} memesan ${p.a} ${j}. Pesanan ${y} lebih banyak ${p.b}. Berapa pesanan ${y}?`),
  selisih: (p, j, x, y) => ragam(p.v, `${x} punya ${p.a} ${j}. ${y} punya ${p.t} ${j}. Punya ${y} lebih banyak berapa?`, `${x} baru membuat ${p.a} ${j}. ${y} sudah membuat ${p.t}. ${x} harus membuat berapa lagi supaya sama banyak?`, `${y} menjual ${p.t} ${j}, ${x} menjual ${p.a}. Berapa selisihnya?`),
  kali: (p, j, x) => ragam(p.v, `${x} menyiapkan ${p.n} piring. Tiap piring berisi ${p.k} ${j}. Berapa ${j} semuanya?`, `${p.n} teman ${x} datang. Tiap teman membawa ${p.k} ${j}. Berapa ${j} yang dibawa?`, `Selama ${p.n} hari, ${x} membuat ${p.k} ${j} tiap hari. Berapa ${j} semuanya?`),
  bagi: (p, j, x) => ragam(p.v, `${x} membagi rata ${p.t} ${j} ke ${p.n} piring. Berapa ${j} di tiap piring?`, `${p.t} ${j} dibagi rata untuk ${p.n} teman ${x}. Tiap teman dapat berapa?`, `${x} menata ${p.t} ${j} jadi ${p.n} baris sama banyak. Berapa ${j} di tiap baris?`),
  duaTambah: (p, j, x) => ragam(p.v, `Pagi, ${x} menjual ${p.a} ${j}. Sore, ${p.d} lebih banyak dari pagi. Berapa yang terjual seharian?`, `Pagi, ${x} membuat ${p.a} ${j}. Sore, ${x} membuat ${p.d} lebih banyak dari pagi. Berapa semuanya?`, `Pagi datang ${p.a} pembeli. Sore datang ${p.d} lebih banyak dari pagi. Berapa pembeli seharian?`),
  duaSisa: (p, j, x) => ragam(p.v, `${x} punya ${p.n} kotak. Tiap kotak berisi ${p.k} ${j}. Terjual ${p.c} ${j}. Berapa ${j} yang tersisa?`, `${x} mengisi ${p.n} piring, masing-masing ${p.k} ${j}. ${p.c} sudah dimakan. Berapa yang masih ada?`, `Ada ${p.n} bungkus, tiap bungkus isi ${p.k} ${j}. ${x} memberikan ${p.c} ${j} ke tetangga. Berapa sisanya?`),
};

export const PESAN = {
  mau: (p, j) => ragam(p.v, `Aku mau ${p.n} ${j}!`, `Tolong siapkan ${p.n} ${j}!`, `Boleh minta ${p.n} ${j}?`, `Bungkus ${p.n} ${j}, ya!`),
  sebanyak: (p, j) => ragam(p.v, `Aku mau ${j} sebanyak di gambar!`, `Hitung gambarnya, lalu siapkan sebanyak itu!`, `Samakan banyaknya dengan gambar, ya!`),
  beda: (p, j) => ragam(p.v, `Temanku pesan ${p.a} ${j}. Aku mau ${p.b} lebih ${p.tambah ? 'banyak' : 'sedikit'}!`, `Kemarin aku beli ${p.a} ${j}. Hari ini ${p.b} lebih ${p.tambah ? 'banyak' : 'sedikit'}, ya!`),
  ganda: (p, j) => ragam(p.v, `Kami kembar! Masing-masing mau ${p.k} ${j}.`, `Aku mau ${p.k} ${j}, adikku juga ${p.k}!`),
  tambah: (p, j) => ragam(p.v, `Aku mau ${p.a} + ${p.b} ${j}!`, `Aku mau ${p.a} ${j}, lalu tambah ${p.b} lagi!`, `Kakakku mau ${p.a}, aku mau ${p.b}. Siapkan semuanya!`),
  kurang: (p, j) => ragam(p.v, `Aku mau ${p.a} − ${p.b} ${j}!`, `Ada ${p.a} ${j}, sudah laku ${p.b}. Aku mau sisanya!`, `Tadi aku pesan ${p.a}. Kurangi ${p.b}, ya!`),
  ambil: (p, j) => ragam(p.v, `Ada ${p.a} ${j} di piring. Keluarkan ${p.b}, ya!`, `Dari ${p.a} ${j}, keluarkan ${p.b}!`, `Di piring ada ${p.a} ${j}. Aku tidak jadi ${p.b}. Keluarkan, ya!`),
  kelompok: (p, j) => ragam(p.v, `Aku mau ${p.n} kotak, tiap kotak isi ${p.k} ${j}!`, `Kami ${p.n} orang. Tiap orang satu kotak isi ${p.k}!`),
  kali: (p, j) => ragam(p.v, `${p.n} piring, tiap piring isi ${p.k} ${j}. Berapa semuanya?`, `${p.n} anak, masing-masing minta ${p.k} ${j}. Berapa semuanya?`, `${p.n} kotak, tiap kotak isi ${p.k} ${j}. Berapa semuanya?`),
  bagi: (p, j) => ragam(p.v, `${p.t} ${j} dibagi rata ke ${p.n} piring. Satu piring isi berapa?`, `${p.t} ${j} untuk ${p.n} anak, sama banyak. Satu anak dapat berapa?`, `${p.t} ${j} dimasukkan ke ${p.n} kotak, sama banyak. Satu kotak isi berapa?`),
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
  rakit: (p) => (p.n > 100 && p.n % 100 ? `${p.n} itu ${[p.n - (p.n % 100), (p.n % 100) - (p.n % 10), p.n % 10].filter(Boolean).join(' dan ')}.` : p.n > 10 && p.n % 10 ? `${p.n} itu ${p.n - (p.n % 10)} dan ${p.n % 10}.` : `Kumpulkan sampai ${p.n}.`),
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
  tukarKurang: (p) => (p.kosong ? `${p.x} tidak cukup diambil ${p.y}, dan kolom Kotak kosong. Buka 1 Peti dulu, lalu buka 1 Kotak jadi 10: ${p.x + 10} − ${p.y}.` : p.k ? `${p.x} tidak cukup diambil ${p.y}. Buka 1 dari kolom kirinya jadi 10: ${p.x + 10} − ${p.y}.` : 'Kurangi tiap kolom, mulai dari satuan.'),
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
  slogan: 'Latihan hitungan, peluang, dan strategi. Dari hitungan TK sampai jenis soal di tes masuk perusahaan trading.', mejaKu: (n) => `Meja ${n}`, tempatLatihan: 'Tempat latihan', nilai: 'Nilai', tepat: 'Tepat', perSoal: 'Per soal', detik: (n) => `${n} detik`, beda: (n) => (n > 0 ? `naik ${n}` : n < 0 ? `turun ${-n}` : 'tetap'), tepatDari: '10 latihan terakhir', satuLilin: 'Satu lilin, satu latihan', lilinKosong: 'Nilaimu mulai dari 100. Selesaikan satu latihan untuk membuat lilin pertama.', mulai: (n) => `Mulai ${n}`, bukaWarung: 'Buka warung',
  modeAnak: 'Warung', modeAnakIsi: 'TK sampai kelas 3', musikNyala: 'Musik nyala', musikMati: 'Musik mati', keMenu: 'Menu utama',
  siapa: 'Siapa yang main?', baru: 'Pemain baru', pilihHewan: 'Pilih hewanmu', pilihKelas: 'Kamu kelas berapa?',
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
  kelasnya: 'Kelasnya', yangBaru: ['Tempat baru, Olimpiade: soal dalam tanpa jam, dengan petunjuk yang dibuka satu-satu', 'Latihan hari ini: 8 soal, yang salah muncul lagi besok dan yang lancar makin jarang', 'Simulasi tes pola angka dan tes peluang'],
  yangBaruJudul: 'Yang baru',
  rusak: 'Simpanan lama rusak, jadi mulai dari awal. Kalau punya file cadangan, pulihkan lewat halaman Orang tua.',
  diblokir: 'Browser ini tidak mengizinkan simpanan. Game tetap jalan, tapi progres hilang kalau ditutup.',
  versiBaru: 'Versi baru sudah siap.', perbarui: 'Perbarui', sudahBaru: (v) => `Sudah diperbarui ke versi ${v}.`, tutup: 'Tutup',
};

export const TES = {
  judul: 'Simulasi tes', soal: 'Soal', waktu: 'Waktu', kembali: 'Kembali', lewati: 'Lewati', berhenti: 'Berhenti', sisaWaktu: 'Sisa waktu',
  isi: 'Kerjakan secepat dan setepat mungkin, tanpa kalkulator.',
  aturan: ['Benar dapat 1, salah dikurangi 1, dilewati tidak dihitung.', 'Betul atau salahnya baru kelihatan di akhir.', 'Musiknya berhenti dulu, dan waktunya tidak bisa dijeda.'],
  paket: (n, m) => `${n} soal, ${m} menit`, paketIsi: ['Pemanasan', 'Setengah tes', 'Tes penuh', 'Angka berikutnya berapa', 'Dadu, koin, dan taruhan'],
  macam: { hitung: 'Hitung cepat', pola: 'Pola angka', peluang: 'Peluang' }, rekor: (n) => `Terbaik ${n}`,
  asal: 'Bentuk 80 soal 8 menit diceritakan orang yang pernah ikut tes masuk perusahaan trading. Jumlah soal dan waktu untuk pola dan peluang kami pilih sendiri. Tes aslinya bisa berbeda.',
  soalKe: (a, b) => `Soal ${a} dari ${b}`, skor: (n) => `Skor ${n}`, rincian: (b, s, k) => `${b} benar, ${s} salah, ${k} kosong`, rekorBaru: 'Ini skor terbaikmu',
  jejak: 'Skormu selama tes', jejakIsi: (w) => `Selesai di ${w}. Garis putus-putus itu lajunya kalau semua soal terjawab benar tepat waktu.`,
  jenis: 'Jenis', benar: 'Benar', perSoal: 'Per soal', detik: (n) => `${n} detik`, lagi: 'Tes lagi', keliru: (n) => `Lihat ${n} yang salah`, jawabanmu: (x) => `kamu jawab ${x}`,
  berhentiTanya: 'Berhenti di tengah tes?', berhentiIsi: 'Hasil tes ini tidak disimpan. Waktunya masih jalan.',
  nama: { tambah: 'Tambah', kurang: 'Kurang', kali: 'Kali', bagi: 'Bagi', desimal: 'Desimal', pecahan: 'Pecahan', kosong: 'Cari angkanya', tetap: 'Naik atau turun tetap', naik: 'Selisihnya berubah', kaliPola: 'Dikali terus', jumlah: 'Jumlah dua sebelumnya', seling: 'Dua deret berselang', ganti: 'Tambah lalu kali', dadu: 'Dua dadu', koin: 'Koin', cacah: 'Banyaknya cara', harapan: 'Rata-rata hasil', kantong: 'Ambil bola', minimal: 'Minimal sekali' },
  latih: { tambah: ['jurus-2', 'Latih tambah kurang'], kurang: ['jurus-2', 'Latih tambah kurang'], kali: ['jurus-1', 'Latih kali cepat'], bagi: ['kalibagi-4', 'Latih pembagian'], desimal: ['desimal-5', 'Latih desimal'], pecahan: ['pecahan-4', 'Latih pecahan'], kosong: ['negatif-5', 'Latih cari angka'], tetap: ['barisan-1', 'Latih pola angka'], naik: ['barisan-1', 'Latih pola angka'], kaliPola: ['barisan-4', 'Latih barisan kali'], jumlah: ['barisan-1', 'Latih pola angka'], seling: ['barisan-1', 'Latih pola angka'], ganti: ['barisan-4', 'Latih barisan kali'], dadu: ['cerdik-2', 'Latih dua dadu'], koin: ['statistik-4', 'Latih peluang'], cacah: ['statistik-3', 'Latih menghitung cara'], harapan: ['harapan-1', 'Latih rata-rata hasil'], kantong: ['statistik-4', 'Latih peluang'], minimal: ['cerdik-1', 'Latih minimal sekali'] },
};

export const ucapan = (s) => s.replace(/<sup>(\d+)<\/sup>log/g, 'log basis $1 dari').replace(/<sup>(.*?)<\/sup>/g, ' pangkat $1 ').replaceAll('√', ' akar ').replace(/(\d)\/(?=[\d?])/g, '$1 per ').replaceAll('²', ' kuadrat ').replaceAll('³', ' pangkat tiga ').replaceAll('+', ' tambah ').replaceAll('−', ' kurang ').replaceAll('×', ' kali ').replaceAll('÷', ' bagi ').replaceAll('=', ' sama dengan ');
