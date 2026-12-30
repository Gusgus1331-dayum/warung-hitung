// Semua kalimat mode remaja. Tiap soal punya:
// tanya = soalnya, cari = yang dicari, arti = soal yang sama dengan bahasa sehari-hari, cara = petunjuk langkah demi langkah, lain = jalan kedua ke jawaban yang sama (muncul setelah soalnya selesai), isi = teks di kiri dan kanan kotak isian.
export const m = (n) => (n < 0 ? '−' + -n : String(n));
export const mk = (n) => (n < 0 ? `(${m(n)})` : String(n));
export const tambah = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
export const pk = (a, n) => `${a}<sup>${m(n)}</sup>`; // pangkat
export const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
export const kx = (n, x = 'x') => (n === 1 ? x : n === -1 ? '−' + x : m(n) + x);
export const tulisGaris = ([g, c]) => `y = ${g ? kx(g) : ''}${g ? (c ? ' ' + tambah(c) : '') : m(c)}`.replaceAll(' ', '\u00a0'); // tidak terpotong di ujung baris
export const tulisSisi = (a, b) => (a ? kx(a) + (b ? ' ' + tambah(b) : '') : m(b));
export const tulisSuku = (s) => s.map(({ v, n }, i) => { const t = v ? kx(Math.abs(n), v) : Math.abs(n); return i ? `${n < 0 ? '−' : '+'} ${t}` : (n < 0 ? '−' : '') + t; }).join(' ');
export const tulisUrut = (t) => t.map(m).join(' ').replaceAll('( ', '(').replaceAll(' )', ')').replaceAll(' ²', '²');

export const MODE_NAMA = {
  sd: ['Kantin', 'Kelas 4 sampai 6'],
  smp: ['Angkringan', 'Kelas 7 sampai 9'],
  sma: ['Warkop', 'SMA ke atas'],
  bursa: ['Bursa', 'SMP ke atas'],
  olim: ['Olimpiade', 'SMP ke atas, tanpa jam'],
};
export const TOPIK_NAMA = {
  sifat: ['Sifat bilangan', 'Pembagi, sisa, dan pangkat'],
  cacah: ['Menghitung cara', 'Banyaknya rute, susunan, dan pembagian'],
  bentuk: ['Bentuk', 'Sudut, diagonal, kubus, lingkaran'],
  strategi: ['Teka-teki strategi', 'Cari cara yang paling hemat'],
  kalibagi: ['Kali dan bagi', 'Tabel 6 sampai 9, KPK, FPB'],
  pecahan: ['Pecahan', 'Dari gambar sampai menghitung'],
  desimal: ['Desimal dan satuan', 'Angka di belakang koma'],
  waktu: ['Jam dan waktu', 'Baca jam dan kecepatan'],
  bangun: ['Luas dan keliling', 'Persegi, segitiga, balok'],
  uang: ['Uang dan belanja', 'Kembalian, harga, tabungan'],
  keuangan: ['Mengatur uang', 'Bunga, cicilan, paylater, gaji'],
  fungsi: ['Fungsi dan kuadrat', 'f(x), akar, titik puncak'],
  pangkat: ['Pangkat dan logaritma', 'Pangkat, akar, log'],
  barisan: ['Barisan dan deret', 'Pola angka, urutan ke-n, jumlah'],
  trigono: ['Trigonometri', 'Sin, cos, tan'],
  statistik: ['Peluang dan statistik', 'Berapa cara, peluang, data'],
  jurus: ['Hitung kilat', 'Jurus cepat dan kira-kira'],
  cerdik: ['Peluang cerdik', 'Kebalikan, tes, dua dadu'],
  harapan: ['Nilai harapan', 'Ikut atau jangan?'],
  risiko: ['Risiko dan modal', 'Rugi, untung, menyebar uang'],
  akal: ['Soal akal', 'Teka-teki dari Tiongkok kuno'],
  lawan: ['Adu strategi', 'Berpikir mundur dari akhir'],
  negatif: ['Bilangan negatif', 'Di bawah nol'],
  urutan: ['Urutan hitung', 'Mana yang dihitung dulu'],
  persen: ['Persen dan rasio', 'Diskon dan campuran'],
  aljabar: ['Aljabar', 'Kenalan dengan x'],
  persamaan: ['Persamaan', 'Cari nilai x'],
  grafik: ['Grafik garis', 'Titik dan garis'],
  segitiga: ['Segitiga', 'Sudut dan Pythagoras'],
  data: ['Peluang dan data', 'Roda putar dan rata-rata'],
};
export const LEVEL_TOPIK = {
  sifat: ['Banyaknya pembagi', 'Nol di belakang', 'Sisa pangkat besar', 'Angka yang hilang', 'Selisih kuadrat'],
  cacah: ['Kotak di papan', 'Rute ke sekolah', 'Yang tidak tercoret', 'Duduk berjajar', 'Tangga dan permen'],
  bentuk: ['Sudut segi banyak', 'Diagonal', 'Jarum jam', 'Kubus dicat', 'Segitiga siku-siku'],
  strategi: ['Siput dan bilangan berurutan', 'Pintu', 'Koin ringan', 'Jembatan', 'Dua telur'],
  kalibagi: ['Kali 6 sampai 9', 'Puluhan dan ratusan', 'Kali dua angka', 'Bagi dan sisa', 'KPK dan FPB'],
  pecahan: ['Kenal pecahan', 'Pecahan senilai', 'Samakan penyebut', 'Tambah dan kurang', 'Kali dan bagian'],
  desimal: ['Persepuluh, perseratus', 'Tambah dan kurang', 'Ubah satuan', 'Jadi persen', 'Kali desimal'],
  waktu: ['Baca jam', 'Berapa lama', 'Mulai dan selesai', 'Ubah satuan waktu', 'Jarak dan kecepatan'],
  bangun: ['Persegi panjang', 'Cari sisinya', 'Segitiga dan jajar genjang', 'Bentuk L', 'Isi balok'],
  uang: ['Kembalian', 'Total belanja', 'Harga satu barang', 'Untung dan diskon', 'Menabung'],
  keuangan: ['Bunga tabungan', 'Cicilan dan paylater', 'Diskon ganda dan pajak', 'Gaji dan anggaran', 'Bunga berbunga'],
  fungsi: ['Nilai fungsi', 'Fungsi di dalam fungsi', 'Akar kuadrat', 'Titik puncak', 'Diskriminan dan akar'],
  pangkat: ['Sifat pangkat', 'Nilai pangkat', 'Bentuk akar', 'Logaritma', 'Persamaan pangkat dan log'],
  barisan: ['Lanjutkan polanya', 'Angka urutan ke-n', 'Jumlahkan semuanya', 'Barisan kali', 'Dari cerita'],
  trigono: ['Kenalan sin, cos, tan', 'Sudut istimewa', 'Cari panjang sisi', 'Sudut lebih dari 90°', 'Luas, cosinus, menara'],
  statistik: ['Berapa cara', 'Urutan penting', 'Urutan tidak penting', 'Peluang', 'Baca data'],
  jurus: ['Kali 5, 25, dan 11', 'Hampir bulat', 'Kuadrat dan tengahnya', 'Persen dibalik', 'Kira-kira saja'],
  cerdik: ['Minimal sekali', 'Dua dadu dan dua syarat', 'Ada info baru', 'Tepat satu', 'Bagi hadiah dan pintu'],
  harapan: ['Rata-rata main', 'Ikut atau jangan', 'Pasti atau untung-untungan', 'Untung sama dengan rugi', 'Lempar ulang dan asuransi'],
  risiko: ['Rugi lalu untung', 'Aturan 72', 'Batas rugi', 'Sebar uangnya', 'Kalah beruntun'],
  akal: ['Ayam dan kelinci', 'Berpikir mundur', 'Burung dan turnamen', 'Sisa bagi Sunzi', 'Pasti ketemu'],
  lawan: ['Batu terakhir', 'Balapan angka', 'Dua tumpuk', 'Harga jual', 'Pedagang perantara'],
  negatif: ['Naik dan turun', 'Lewat nol', 'Kurangi yang negatif', 'Kali dan bagi', 'Jarak dan gabungan'],
  urutan: ['Kali lebih dulu', 'Tiga operasi', 'Kurung dulu', 'Kurung dan campuran', 'Pangkat dua'],
  persen: ['Persen gampang', 'Persen apa saja', 'Harga setelah diskon', 'Bagi menurut rasio', 'Cari harga awal'],
  aljabar: ['Gabung yang sejenis', 'Ada x dan y', 'Ganti x dengan angka', 'Buka kurung', 'Buka lalu gabung'],
  persamaan: ['Satu langkah', 'Dua langkah', 'Ada yang dikurangi', 'x di dua sisi', 'Dari cerita'],
  grafik: ['Cari titik', 'Garis lewat 2 bintang', 'Garis naik dan turun', 'Garis dari cerita', 'Dua rumus, satu titik'],
  segitiga: ['Sudut ketiga', 'Pythagoras pelan-pelan', 'Sisi miring', 'Sisi tegak', 'Dari cerita'],
  data: ['Warnai peluang', 'Pecahan yang sama', 'Peluang dalam persen', 'Ratakan batang', 'Rata-rata baru'],
};

const naik = (b) => (b > 0 ? 'naik' : 'turun');
const arah = (n, plus, minus) => (n ? `${Math.abs(n)} ke ${n > 0 ? plus : minus}` : `tidak ke ${plus} atau ${minus}`);
const awalPersen = (p, T, sepuluh) => (p % 25 ? `Cari 10% dulu: ${T} dibagi 10 = ${sepuluh}.` : `${p}% itu sama dengan ${p === 50 ? 'setengah' : p === 25 ? 'seperempat' : 'tiga perempat'}.`);
export const BARANG = ['jaket', 'tas', 'sepatu', 'helm', 'topi', 'baju'];
const BELANJA = [['es teh', 'Ongkir'], ['buku', 'Satu tas'], ['tiket', 'Parkir'], ['nasi bungkus', 'Kerupuk'], ['stiker', 'Bingkai'], ['bola', 'Pompa']];
export const CAMPURAN = [['susu', 'teh', 'ml'], ['sirop', 'air', 'ml'], ['tepung', 'gula', 'gram'], ['kopi', 'susu', 'ml']];
// Tiga cerita yang bertambah, lalu tiga yang berkurang. Waktunya: jam, minggu, minggu, jam, jam, jam.
const perubahan = (v, c, g) => [
  `Sewa sepeda ${c ? `Rp${c} ribu di awal, lalu` : 'tanpa bayar awal,'} Rp${g} ribu tiap jam.`,
  `Tabunganmu ${c ? `Rp${c} ribu` : 'masih kosong'}. Tiap minggu tambah Rp${g} ribu.`,
  `${c ? `Tanaman tingginya ${c} cm` : 'Benih baru ditanam, tingginya 0 cm'}. Tiap minggu tumbuh ${g} cm.`,
  `Lilin tingginya ${c} cm. Tiap jam habis ${g} cm.`,
  `Bak air berisi ${c} liter. Tiap jam bocor ${g} liter.`,
  `Baterai HP sisa ${c}%. Tiap jam habis ${g}%.`,
][v];

const phy = 'Di segitiga siku-siku: sisi tegak dikuadratkan, sisi datar dikuadratkan, lalu dijumlahkan. Hasilnya sama dengan sisi miring dikuadratkan.';
/* ---------- Pembantu untuk `lain` ---------- */

export const fpb = (a, b) => (b ? fpb(b, a % b) : a);
export const koma = (n) => m(+n.toFixed(6)).replace('.', ',');
export const deretan = (n, f, sambung = ', ') => Array.from({ length: n }, (_, i) => m(f(i))).join(sambung);
export const loncat = (a, total) => { const h = total / a; return h > 5 ? `Mulai dari 5 kali: 5 × ${a} = ${5 * a}. Kurangnya ${total} − ${5 * a} = ${total - 5 * a}, itu ${h - 5} kali ${a} lagi. Jadi 5 + ${h - 5} = ${h}.` : `Hitung loncat ${a}: ${deretan(h, (i) => a * (i + 1))}. Ada ${h} loncatan.`; };
export const paket = (a, x, b, y, tulis) => { const n = Math.min(a, b), s = Math.abs(a - b), z = a > b ? x : y; return `Jadikan paket isi satu-satu: ${tulis(x)} + ${tulis(y)} = ${tulis(x + y)}. Ada ${n} paket: ${n} × ${tulis(x + y)} = ${tulis(n * (x + y))}. ${s ? `Sisanya ${s} × ${tulis(z)} = ${tulis(s * z)}. Jumlahnya ${tulis(a * x + b * y)}.` : 'Tidak ada sisa, jadi itu jawabannya.'}`; };
export const tetangga = (n) => `${n} × ${n} = ${n - 1} × ${n + 1} + 1 = ${n * n}`;
export const setengahDulu = (a, b) => (a % 2 ? setengahDulu(b, a) : `Setengahkan sisinya dulu, baru kalikan: ${a} ÷ 2 = ${a / 2}, lalu ${a / 2} × ${b} = ${a * b / 2}.`);
// Mencari x dari ax + b = d.
export const tebak10 = (a, b, d) => { const n = 10 * a + b, k = (d - n) / a; return `Tebak lalu betulkan. Coba 10: ${m(a)} × 10${b ? ' ' + tambah(b) : ''} = ${m(n)}, ${k ? `padahal harus ${m(d)}. Selisihnya ${m(d - n)}${a === 1 ? '' : `, dan ${m(d - n)} ÷ ${mk(a)} = ${m(k)}`}. Jadi 10 ${tambah(k)} = ${m(10 + k)}` : 'dan langsung pas'}.`; };

const bertanda = (n) => (n > 0 ? '+' + n : m(n));
const ujiX = (soal, a, b) => `Uji dengan angka, misalnya x = 10. Soalnya: ${soal} = ${a * 10 + b}. Bentuk barunya: ${a} × 10 ${tambah(b)} = ${a * 10 + b}. Sama, jadi benar.`;
const tripel = (a, b, c) => { const g = fpb(fpb(a, b), c), [x, y] = [a, b].sort((p, q) => p - q); return g > 1 ? `Kenali kembarannya: ${x / g}, ${y / g}, ${c / g} itu segitiga siku-siku yang sering muncul. Semua sisinya dikali ${g} jadi ${x}, ${y}, ${c}.` : `Hafalkan yang sering muncul: ${x}, ${y}, ${c} salah satunya. Yang lain 3, 4, 5 dan 5, 12, 13. Kelipatannya juga berlaku.`.replace(`Yang lain ${x}, ${y}, ${c} dan`, 'Yang lain 8, 15, 17 dan').replace(` dan ${x}, ${y}, ${c}. Kel`, ' dan 8, 15, 17. Kel'); };
function lawanArah(a, b) {
  const h = a + b, [x, y] = [Math.abs(a), Math.abs(b)];
  if (!a) return `Mulainya dari nol, jadi hasilnya perubahan itu sendiri: ${m(b)}.`;
  if (a * b > 0) return `Arahnya sama, jadi jaraknya dari nol tinggal dijumlah: ${x} + ${y} = ${x + y}. ${h > 0 ? 'Masih di atas nol' : 'Masih di bawah nol'}, jadi ${m(h)}.`;
  return `Satu plus dan satu minus saling menghapus. Ada ${a > 0 ? x : y} plus dan ${a > 0 ? y : x} minus. ${h ? `Yang tersisa ${Math.max(x, y)} − ${Math.min(x, y)} = ${Math.abs(h)} ${h > 0 ? 'plus' : 'minus'}, jadi ${m(h)}.` : 'Habis semua, jadi 0.'}`;
}
function lainPersen(p, T, tulis) {
  const x = (n) => tulis(T * n / 100);
  if (p > 50) return `Hitung sisanya: ${100 - p}% dari ${tulis(T)} = ${x(100 - p)}. Jadi ${tulis(T)} − ${x(100 - p)} = ${x(p)}.`;
  if (p === 50) return `Pakai 10%, yaitu ${x(10)}. Lima kalinya: 5 × ${x(10)} = ${x(50)}.`;
  if (p === 25) return `Setengah, lalu setengahnya lagi: ${tulis(T)} ÷ 2 = ${x(50)}, dan ${x(50)} ÷ 2 = ${x(25)}.`;
  if (p >= 40) return `Mundur dari setengah: 50%-nya ${x(50)}, ${50 - p}%-nya ${x(50 - p)}. Jadi ${x(50)} − ${x(50 - p)} = ${x(p)}.`;
  if ([5, 10, 20].includes(p)) return `${p}% itu 1/${100 / p}. Jadi tinggal dibagi: ${tulis(T)} ÷ ${100 / p} = ${x(p)}.`;
  return `Rakit dari potongan kecil: ${p - (p % 10)}%-nya ${x(p - (p % 10))}${p % 10 ? `, 5%-nya ${x(5)}. Jadi ${x(p - 5)} + ${x(5)} = ${x(p)}` : `, yaitu ${p / 10} × ${x(10)}`}.`;
}
// Jalan kedua untuk tiap bentuk urutan hitung. n = angka di soal, dari kiri.
const berulang = (a, b, sambung) => Array(Math.min(a, b)).fill(Math.max(a, b)).join(` ${sambung} `);
const balikBagi = (a, b) => `Balik baginya jadi kali: ${b} × ${a / b} = ${a}, jadi ${a} ÷ ${b} = ${a / b}.`;
const LAIN_URUT = {
  'n+n×n': (a, b, c) => `Tulis kalinya sebagai tambah berulang: ${a} + ${berulang(b, c, '+')} = ${a + b * c}. Makanya kali tidak boleh didahului.`,
  'n−n×n': (a, b, c) => `Tulis kalinya sebagai kurang berulang: ${a} − ${berulang(b, c, '−')} = ${a - b * c}. Makanya kali tidak boleh didahului.`,
  'n×n+n': (a, b, c) => `Tulis kalinya sebagai tambah berulang: ${berulang(a, b, '+')} + ${c} = ${a * b + c}.`,
  'n+n÷n': (a, b, c) => `Samakan semuanya jadi per ${c}: ${a} = ${a * c}/${c}. Lalu (${a * c} + ${b}) ÷ ${c} = ${a + b / c}.`,
  'n−n÷n': (a, b, c) => `Samakan semuanya jadi per ${c}: ${a} = ${a * c}/${c}. Lalu (${a * c} − ${b}) ÷ ${c} = ${a - b / c}.`,
  'n×n−n÷n': (a, b, c, d) => `${balikBagi(c, d)} Tulis kalinya sebagai tambah: ${berulang(a, b, '+')} = ${a * b}. Lalu ${a * b} − ${c / d} = ${a * b - c / d}.`,
  'n+n×n−n': (a, b, c, d) => `Tambah dan kurang boleh ditukar urutannya: ${b} × ${c} − ${d} = ${b * c - d} dulu, lalu ${b * c - d} + ${a} = ${a + b * c - d}.`,
  'n×n+n×n': (a, b, c, d) => paket(a, b, c, d, String),
  'n−n+n×n': (a, b, c, d) => `Tambah dan kurang boleh ditukar urutannya: ${a} + ${c * d} = ${a + c * d} dulu, lalu ${a + c * d} − ${b} = ${a - b + c * d}.`,
  'n÷n×n': (a, b, c) => `Kali dan bagi setara, jadi boleh dikali dulu: ${a} × ${c} = ${a * c}, lalu ${a * c} ÷ ${b} = ${a / b * c}.`,
  '(n+n)×n': (a, b, c) => `Bagikan kalinya ke dua-duanya: ${a} × ${c} = ${a * c} dan ${b} × ${c} = ${b * c}. Jumlahnya ${(a + b) * c}.`,
  'n×(n−n)': (a, b, c) => `Bagikan kalinya ke dua-duanya: ${a} × ${b} = ${a * b} dan ${a} × ${c} = ${a * c}. Selisihnya ${a * (b - c)}.`,
  '(n+n)÷n': (a, b, c) => (a % c ? balikBagi(a + b, c) : `Bagi satu-satu: ${a} ÷ ${c} = ${a / c} dan ${b} ÷ ${c} = ${b / c}. Jumlahnya ${(a + b) / c}.`),
  'n−(n+n)': (a, b, c) => `Mengurangi gabungan sama dengan mengurangi satu-satu: ${a} − ${b} − ${c} = ${a - b - c}.`,
  'n−(n−n)': (a, b, c) => `Kurangi ${b} dulu. Itu kebanyakan ${c}, jadi kembalikan: ${a} − ${b} + ${c} = ${a - b + c}.`,
  'n×(n−n)+n': (a, b, c, d) => `Bagikan kalinya: ${a} × ${b} − ${a} × ${c} = ${a * (b - c)}. Lalu ${a * (b - c)} + ${d} = ${a * (b - c) + d}.`,
  '(n−n)÷n+n×n': (a, b, c, d, e) => `${balikBagi(a - b, c)} Tulis kalinya sebagai tambah: ${(a - b) / c} + ${berulang(d, e, '+')} = ${(a - b) / c + d * e}.`,
  'n−(n+n)×n': (a, b, c, d) => `Bagikan kalinya, lalu kurangi satu-satu: ${a} − ${b * d} − ${c * d} = ${a - (b + c) * d}.`,
  '(n+n)×(n−n)': (a, b, c, d) => `Bagikan ${a + b} ke isi kurung kedua: ${a + b} × ${c} = ${(a + b) * c} dan ${a + b} × ${d} = ${(a + b) * d}. Selisihnya ${(a + b) * (c - d)}.`,
  'n×n−(n+n)': (a, b, c, d) => `Mengurangi gabungan sama dengan mengurangi satu-satu: ${a * b} − ${c} − ${d} = ${a * b - c - d}.`,
  'n²−n×n': (a, b, c) => `Kuadrat lewat tetangganya: ${tetangga(a)}. Lalu kurangi berulang: ${a * a} − ${berulang(b, c, '−')} = ${a * a - b * c}.`,
  '(n−n)²+n×n': (a, b, c, d) => `Kuadrat lewat tetangganya: ${tetangga(a - b)}. Lalu tambah berulang: ${(a - b) ** 2} + ${berulang(c, d, '+')} = ${(a - b) ** 2 + c * d}.`,
  'n²+n²': (a, b) => `Kuadrat lewat tetangganya: ${tetangga(a)}, dan ${tetangga(b)}. Jumlahnya ${a * a + b * b}.`,
  '(n+n)²−n': (a, b, c) => `Potong persegi ${a + b} × ${a + b} jadi empat: ${a * a} + ${a * b} + ${a * b} + ${b * b} = ${(a + b) ** 2}. Lalu ${(a + b) ** 2} − ${c} = ${(a + b) ** 2 - c}.`,
  'n×n²': (a, b) => `Kuadrat itu kali dua kali, dan urutan kali boleh ditukar: ${a} × ${b} = ${a * b}, lalu ${a * b} × ${b} = ${a * b * b}.`,
  '(n²−n)×n': (a, b, c) => `Bagikan kalinya ke dua-duanya: ${a * a} × ${c} = ${a * a * c} dan ${b} × ${c} = ${b * c}. Selisihnya ${(a * a - b) * c}.`,
};
const lainUrut = (t) => LAIN_URUT[t.map((x) => (typeof x === 'number' ? 'n' : x)).join('')](...t.filter((x) => typeof x === 'number'));

export const SOAL = {
  naikTurun: ({ a, b, v }) => ({
    ...[
      { tanya: `Suhu kulkas ${m(a)}°. Lalu ${naik(b)} ${Math.abs(b)}°.`, cari: 'Suhu sekarang' },
      { tanya: `Lift ada di lantai ${m(a)}. Lalu ${naik(b)} ${Math.abs(b)} lantai.`, cari: 'Lantai sekarang' },
      { tanya: `Skor gamemu ${m(a)}. Kamu ${b > 0 ? 'dapat' : 'kehilangan'} ${Math.abs(b)} poin.`, cari: 'Skor sekarang' },
      { tanya: `Saldo kantin ${m(a)} ribu. Kamu ${b > 0 ? 'mengisi' : 'jajan'} ${Math.abs(b)} ribu.`, cari: 'Saldo sekarang' },
      { tanya: `Katak di angka ${m(a)}. Dia lompat ${Math.abs(b)} langkah ke ${b > 0 ? 'kanan' : 'kiri'}.`, cari: 'Tempat katak sekarang' },
      { tanya: `Tinggi air sungai ${m(a)} cm dari garis normal. Lalu ${naik(b)} ${Math.abs(b)} cm.`, cari: 'Tinggi air sekarang' },
    ][v],
    arti: `Mulai dari ${m(a)} di garis, lalu geser ${Math.abs(b)} langkah ke ${b > 0 ? 'kanan karena bertambah' : 'kiri karena berkurang'}. Angka di kiri nol itu negatif, artinya di bawah nol.`,
    cara: [`Bertambah = geser ke kanan. Berkurang = geser ke kiri. Kamu perlu geser ke ${b > 0 ? 'kanan' : 'kiri'}.`, `${m(a)} ${tambah(b)} = ${m(a + b)}`],
    lain: lawanArah(a, b),
  }),
  mundur: ({ a, b, h, v }) => ({
    ...[
      { tanya: `Suhu kulkas ${naik(b)} ${Math.abs(b)}°. Sekarang ${m(h)}°.`, cari: 'Suhu sebelumnya' },
      { tanya: `Lift ${naik(b)} ${Math.abs(b)} lantai. Sekarang di lantai ${m(h)}.`, cari: 'Lantai sebelumnya' },
      { tanya: `Kamu ${b > 0 ? 'dapat' : 'kehilangan'} ${Math.abs(b)} poin. Skormu jadi ${m(h)}.`, cari: 'Skor sebelumnya' },
      { tanya: `Kamu ${b > 0 ? 'mengisi' : 'jajan'} ${Math.abs(b)} ribu. Saldo kantin jadi ${m(h)} ribu.`, cari: 'Saldo sebelumnya' },
      { tanya: `Katak lompat ${Math.abs(b)} langkah ke ${b > 0 ? 'kanan' : 'kiri'}. Sekarang di angka ${m(h)}.`, cari: 'Tempat awal katak' },
      { tanya: `Air sungai ${naik(b)} ${Math.abs(b)} cm. Sekarang ${m(h)} cm dari garis normal.`, cari: 'Tinggi air sebelumnya' },
    ][v],
    arti: `Yang ditanya keadaan sebelum berubah. Mulai dari ${m(h)}, lalu lakukan kebalikannya.`,
    cara: [`Tadi ${b > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(b)}. Kebalikannya: geser ${Math.abs(b)} ke ${b > 0 ? 'kiri' : 'kanan'}.`, `${m(h)} ${tambah(-b)} = ${m(a)}`],
    lain: `Andai mulainya dari 0, sekarang jadi ${m(b)}. Padahal sekarang ${m(h)}. Bedanya ${m(h)} − ${mk(b)} = ${m(a)}, jadi mulainya dari ${m(a)}.`,
  }),
  kurangNegatif: ({ a, b }) => ({
    tanya: `${m(a)} − (−${b})`, cari: 'Hasilnya', besar: true,
    arti: `Tanda − (−${b}) dibaca "utang ${b} dihapus". Kalau utangmu dihapus, uangmu jadi bertambah.`,
    cara: [`Mengurangi angka negatif sama dengan menambah: ${m(a)} − (−${b}) jadi ${m(a)} + ${b}.`, `${m(a)} + ${b} = ${m(a + b)}`],
    lain: `Lihat polanya: ${m(a)} − 1 = ${m(a - 1)}, ${m(a)} − 0 = ${m(a)}, ${m(a)} − (−1) = ${m(a + 1)}. Tiap pengurangnya turun 1, hasilnya naik 1. Sampai di −${b}, hasilnya sudah naik ${b}: ${m(a + b)}.`,
  }),
  tambahNegatif: ({ a, b }) => ({
    tanya: `${m(a)} + (−${b})`, cari: 'Hasilnya', besar: true,
    arti: `Tanda + (−${b}) dibaca "dapat utang ${b}". Kalau utangmu bertambah, uangmu jadi berkurang.`,
    cara: [`Menambah angka negatif sama dengan mengurangi: ${m(a)} + (−${b}) jadi ${m(a)} − ${b}.`, `${m(a)} − ${b} = ${m(a - b)}`],
    lain: lawanArah(a, -b),
  }),
  tandaTiga: ({ a, b, c }) => ({
    tanya: `${mk(a)} × ${mk(b)} × ${mk(c)}`, cari: 'Hasilnya', besar: true,
    arti: 'Kalikan dua angka pertama dulu, baru kalikan dengan angka ketiga. Hitung angkanya, lalu tentukan tandanya.',
    cara: ['Tanda sama, hasilnya positif. Tanda beda, hasilnya negatif.', `${mk(a)} × ${mk(b)} = ${m(a * b)}, lalu ${m(a * b)} × ${mk(c)} = ${m(a * b * c)}`],
    lain: ((n) => `Hitung tanda minusnya dulu: ada ${n}. Banyaknya genap jadi positif, ganjil jadi negatif. Lalu ${Math.abs(a)} × ${Math.abs(b)} × ${Math.abs(c)} = ${Math.abs(a * b * c)}, jadi ${m(a * b * c)}.`)([a, b, c].filter((n) => n < 0).length),
  }),
  isiKosong: ({ a, h }) => ({
    tanya: `${m(a)} + ? = ${m(h)}`, cari: 'Angka yang hilang', besar: true,
    arti: `Kamu ada di ${m(a)} dan mau sampai ke ${m(h)}. Ditambah berapa? Kalau harus turun, jawabannya negatif.`,
    cara: [`Cari jaraknya: ${m(h)} − (${m(a)}).`, `${m(h)} + ${-a} = ${m(h - a)}`],
    lain: h > 0 ? `Berhenti dulu di nol: dari ${m(a)} ke 0 tambah ${-a}, dari 0 ke ${h} tambah ${h}. ${-a} + ${h} = ${h - a}.` : h ? `Anggap utang. Tadinya utangmu ${-a}, sekarang ${-h}. Jadi utangnya ${h > a ? 'berkurang' : 'bertambah'} ${Math.abs(h - a)}, dan itu ditulis ${m(h - a)}.` : `Angka dan lawannya selalu habis jadi nol: ${m(a)} + ${-a} = 0.`,
  }),
  tigaCampur: ({ a, b, c }) => ({
    tanya: `${m(a)} + ${b} − ${c}`, cari: 'Hasilnya', besar: true,
    arti: `Mulai dari ${m(a)}. Naik ${b}, lalu turun ${c}. Berhenti di angka berapa?`,
    cara: [`Kerjakan dari kiri: ${m(a)} + ${b} = ${m(a + b)}.`, `${m(a + b)} − ${c} = ${m(a + b - c)}`],
    lain: b === c ? `Naik ${b} lalu turun ${c} itu saling habis. Jadi tetap di ${m(a)}.` : `Gabungkan naik turunnya dulu: ${b} − ${c} = ${m(b - c)}. Lalu ${m(a)} ${tambah(b - c)} = ${m(a + b - c)}.`,
  }),
  tanda: ({ a, op, b, h }) => ({
    tanya: `${mk(a)} ${op} ${mk(b)}`, cari: 'Hasilnya', besar: true,
    arti: `Hitung dulu ${Math.abs(a)} ${op} ${Math.abs(b)} seperti biasa. Setelah itu tentukan tandanya, positif atau negatif.`,
    cara: ['Tanda sama, hasilnya positif. Tanda beda, hasilnya negatif.', `${Math.abs(a)} ${op} ${Math.abs(b)} = ${Math.abs(h)}. Tandanya ${a * b > 0 ? 'sama, jadi positif' : 'beda, jadi negatif'}: ${m(h)}`],
    lain: op === '÷' ? `Uji pakai kali: ${mk(h)} × ${mk(b)} = ${m(a)}. Kalau baliknya cocok, tandanya sudah benar.` : `Mulai dari yang positif: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(h)}. Tiap satu tanda minus membalik arahnya di garis bilangan. Di sini dibalik ${a < 0 && b < 0 ? 'dua kali, jadi kembali ke' : 'sekali, jadi'} ${m(h)}.`,
  }),
  beda: ({ a, b, v }) => ({
    ...[
      { tanya: `Suhu di kota A ${a}°. Suhu di kota B ${m(b)}°.`, cari: 'Selisih suhunya', isi: [['', '°']] },
      { tanya: `Burung terbang ${a} m di atas laut. Ikan berenang di ${m(b)} m.`, cari: 'Jarak burung ke ikan', isi: [['', 'm']] },
      { tanya: `Skor tim A ${a}. Skor tim B ${m(b)}.`, cari: 'Selisih skornya' },
    ][v],
    arti: `Berapa jaraknya dari ${m(b)} sampai ${a}? Hitung lewat nol.`,
    cara: [`Dari ${m(b)} ke 0 ada ${-b}. Dari 0 ke ${a} ada ${a}.`, `${-b} + ${a} = ${a - b}`],
    lain: `Geser dua-duanya naik ${-b}: ${m(b)} jadi 0, dan ${a} jadi ${a - b}. Jaraknya tidak berubah, jadi langsung terbaca ${a - b}.`,
  }),
  duaKurang: ({ a, b }) => ({
    tanya: `${m(a)} − ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Kamu punya utang ${-a}, lalu berutang ${b} lagi. Berapa totalnya? Utang ditulis dengan tanda minus.`,
    cara: ['Dari angka negatif, dikurangi lagi. Jadinya makin jauh di bawah nol.', `${-a} + ${b} = ${-a + b}, jadi jawabannya ${m(a - b)}`],
    lain: ((k) => (k < 10 && k < b ? `Lewat puluhan: ${m(a)} − ${k} = ${m(a - k)}, lalu ${m(a - k)} − ${b - k} = ${m(a - b)}.` : `Pakai garis bilangan: mulai dari ${m(a)}, jalan ${b} langkah ke kiri, dan sampai di ${m(a - b)}.`))(10 - (-a % 10)),
  }),
  urutan: ({ t }) => ({
    tanya: tulisUrut(t), cari: 'Hasilnya', besar: true,
    arti: `Hitungan ini tidak selalu dari kiri. Ketuk tanda yang harus dihitung lebih dulu, lalu ulangi sampai tinggal satu angka.`,
    cara: ['Urutannya: isi kurung, pangkat, kali dan bagi, baru tambah dan kurang. Kalau setara, mulai dari kiri.', t.includes('(') ? 'Mulai dari yang ada di dalam kurung.' : t.includes('²') ? `Mulai dari pangkat dua. Contoh: ${t[t.indexOf('²') - 1]}² artinya ${t[t.indexOf('²') - 1]} × ${t[t.indexOf('²') - 1]}.` : 'Mulai dari kali atau bagi.'],
    lain: lainUrut(t),
  }),
  persen: ({ p, T }) => ({
    tanya: `${p}% dari ${rp(T)}`, cari: 'Berapa rupiah', besar: true,
    arti: `Persen artinya "dari setiap 100". Bayangkan ${rp(T)} dibagi jadi 100 bagian sama besar. Ambil ${p} bagian.`,
    cara: [awalPersen(p, rp(T), rp(T / 10)), `${rp(T)} × ${p} ÷ 100 = ${rp(T * p / 100)}`],
    lain: lainPersen(p, T, rp),
  }),
  persenIsi: ({ p, T, v }) => ({
    ...[
      { tanya: `Ada ${T} siswa. ${p}% ikut lomba.`, cari: 'Banyak siswa yang ikut' },
      { tanya: `Buku ${T} halaman sudah dibaca ${p}%.`, cari: 'Banyak halaman yang sudah dibaca' },
      { tanya: `Ada ${T} kursi. ${p}% sudah terisi.`, cari: 'Banyak kursi yang terisi' },
      { tanya: `Ada ${T} sate. ${p}% sudah terjual.`, cari: 'Banyak sate yang terjual' },
    ][v],
    arti: `Persen artinya "dari setiap 100". ${p}% dari ${T} itu sebagian dari ${T}. Geser sampai banyaknya pas.`,
    cara: [awalPersen(p, T, T / 10), `${T} × ${p} ÷ 100 = ${T * p / 100}`],
    lain: lainPersen(p, T, koma),
  }),
  berapaPersen: ({ p, T, S, v }) => ({
    ...[
      { tanya: `Uangmu Rp${T} ribu. Dipakai Rp${S} ribu.`, cari: 'Berapa persen yang dipakai' },
      { tanya: `Dari ${T} soal, kamu benar ${S}.`, cari: 'Berapa persen yang benar' },
      { tanya: `Dari ${T} porsi, sudah laku ${S}.`, cari: 'Berapa persen yang laku' },
    ][v], isi: [['', '%']],
    arti: `Kalau ${T} dianggap 100%, maka ${S} itu berapa persennya?`,
    cara: [`Bagi bagiannya dengan semuanya, lalu kali 100: ${S} ÷ ${T} × 100.`, `${S * 100} ÷ ${T} = ${p}, jadi ${p}%`],
    lain: `Pakai patokan 10%: 10% dari ${T} itu ${koma(T / 10)}. ${S} itu ${S} ÷ ${koma(T / 10)} = ${koma(p / 10)} kalinya, jadi ${p}%.`,
  }),
  diskon: ({ p, T, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(T)}. Ada diskon ${p}%.`, cari: 'Yang kamu bayar',
    arti: `Diskon ${p}% artinya harganya dipotong ${p} dari setiap 100. Geser sampai tersisa uang yang harus kamu bayar.`,
    cara: [`Dipotong ${p}%, berarti kamu membayar ${100 - p}%.`, `${rp(T)} × ${100 - p} ÷ 100 = ${rp(T * (100 - p) / 100)}`],
    lain: `Hitung potongannya dulu: ${p}% dari ${rp(T)} = ${rp(T * p / 100)}. Lalu ${rp(T)} − ${rp(T * p / 100)} = ${rp(T * (100 - p) / 100)}.`,
  }),
  naikPersen: ({ p, T, v }) => ({
    tanya: [`Harga tiket Rp${T} ribu naik ${p}%.`, `Uang jajan Rp${T} ribu ditambah ${p}%.`, `Ongkos travel Rp${T} ribu naik ${p}% saat libur.`][v], cari: ['Harga yang baru', 'Uang jajan yang baru', 'Ongkos yang baru'][v], isi: [['Rp', '.000']],
    arti: `Cari dulu ${p}% dari ${T} ribu. Setelah itu tambahkan ke ${T} ribu.`,
    cara: [`${p}% dari ${T} = ${T * p / 100}.`, `${T} + ${T * p / 100} = ${T * (100 + p) / 100}, jadi ${rp(T * (100 + p) * 10)}`],
    lain: `Sekali jalan: yang baru itu ${100 + p}% dari yang lama. ${T} × ${koma((100 + p) / 100)} = ${T * (100 + p) / 100}.`,
  }),
  bagiUang: ({ a, b, k, v }) => { const [x, y] = [['Sari', 'Budi'], ['Made', 'Ayu'], ['Ucok', 'Dewi'], ['Rani', 'Joko']][v]; return {
    tanya: `Uang Rp${(a + b) * k} ribu dibagi untuk ${x} dan ${y}, ${a} : ${b}.`, cari: `Bagian ${x}`, isi: [['Rp', '.000']],
    arti: `Uangnya dibagi jadi beberapa bagian sama besar. ${x} dapat ${a} bagian, ${y} dapat ${b} bagian.`,
    cara: [`Semuanya ${a} + ${b} = ${a + b} bagian. Satu bagian = ${(a + b) * k} ÷ ${a + b} = ${k} ribu.`, `${x}: ${a} × ${k} = ${a * k} ribu`],
    lain: `Lihat sebagai pecahan: ${x} dapat ${a}/${a + b} dari semuanya. ${(a + b) * k} × ${a}/${a + b} = ${a * k}.`,
  }; },
  skala: ({ k, n, v }) => ({
    tanya: v ? `Di peta, 1 cm berarti ${k} km. Jarak aslinya ${k * n} km.` : `Di peta, 1 cm berarti ${k} km. Jarak di peta ${n} cm.`, cari: v ? 'Jarak di peta' : 'Jarak aslinya', isi: [['', v ? 'cm' : 'km']],
    arti: `Peta itu gambar kecil dari tempat asli. Setiap 1 cm di gambar sama dengan ${k} km di tempat aslinya.`,
    cara: [v ? `Berapa kali ${k} km supaya jadi ${k * n} km?` : `Ada ${n} buah 1 cm, dan tiap 1 cm itu ${k} km.`, v ? `${k * n} ÷ ${k} = ${n} cm` : `${n} × ${k} = ${k * n} km`],
    lain: v ? loncat(k, k * n) : n > 5 ? `Pecah jadi 5 cm dulu: 5 × ${k} = ${5 * k} km. Sisanya ${n - 5} cm: ${n - 5} × ${k} = ${(n - 5) * k} km. Jumlahnya ${k * n} km.` : `Catat tiap 1 cm: ${deretan(n, (i) => k * (i + 1))}. Yang ke-${n} jawabannya.`,
  }),
  rasio: ({ a, b, k, v }) => { const [x, y] = CAMPURAN[v]; return {
    tanya: `${x[0].toUpperCase() + x.slice(1)} dan ${y} dicampur dengan perbandingan ${a} : ${b}. Semuanya jadi ${(a + b) * k} ${CAMPURAN[v][2]}.`, cari: `Banyak ${x}`,
    arti: `${a} : ${b} artinya setiap ${a} bagian ${x} ditemani ${b} bagian ${y}. Semua bagian sama besar.`,
    cara: [`Semuanya ada ${a} + ${b} = ${a + b} bagian. Satu bagian = ${(a + b) * k} ÷ ${a + b} = ${k} ${CAMPURAN[v][2]}.`, `Bagian ${x}: ${a} × ${k} = ${a * k} ${CAMPURAN[v][2]}`],
    lain: `Cari ${y} dulu: ${b} × ${k} = ${b * k}. Sisanya pasti ${x}: ${(a + b) * k} − ${b * k} = ${a * k}.`,
  }; },
  hargaAwal: ({ p, S, T, v }) => ({
    tanya: `Harga ${BARANG[v]} didiskon ${p}%. Sekarang jadi ${rp(S * 1000)}.`, cari: 'Harga sebelum diskon', isi: [['Rp', '.000']],
    arti: `${rp(S * 1000)} itu harga yang sudah dipotong. Cari harga aslinya sebelum dipotong ${p}%.`,
    cara: [`Yang dibayar itu ${100 - p}% dari harga awal. Jadi ${100 - p}% = ${rp(S * 1000)}.`, `${rp(S * 1000)} ÷ ${100 - p} × 100 = ${rp(T * 1000)}`],
    lain: p === 50 ? `Potongannya sama besar dengan yang dibayar. Jadi harga awalnya dua kali ${S}: ${S} + ${S} = ${T} ribu.` : ((g) => `Bandingkan yang dibayar dengan potongannya: ${100 - p}% : ${p}% = ${(100 - p) / g} : ${p / g}. Jadi potongannya ${S}${100 - p > g ? ` ÷ ${(100 - p) / g}` : ''}${p / g > 1 ? ` × ${p / g}` : ''} = ${T - S} ribu, dan ${S} + ${T - S} = ${T} ribu.`)(fpb(100, p)),
  }),
  untung: ({ p, T, S, v }) => ({
    tanya: `Beli ${['sepatu', 'mainan', 'jaket'][v]} Rp${T} ribu, dijual lagi Rp${S} ribu.`, cari: 'Untungnya berapa persen', isi: [['', '%']],
    arti: 'Untung itu harga jual dikurangi harga beli. Setelah itu bandingkan untungnya dengan harga beli.',
    cara: [`Untungnya ${S} − ${T} = ${S - T} ribu.`, `${S - T} ÷ ${T} × 100 = ${p}, jadi ${p}%`],
    lain: `Bagi langsung harga jual dengan harga beli: ${S} ÷ ${T} = ${koma(S / T)}. Lebihnya dari 1 itu ${koma(p / 100)}, atau ${p}%.`,
  }),
  suku: ({ s }) => ({
    tanya: 'Buat jadi sependek mungkin.', cari: 'Bentuk paling pendek',
    arti: 'Anggap x itu gelas, y itu piring, dan angka biasa itu uang. Gelas hanya bisa dijumlahkan dengan gelas. Ketuk dua yang sejenis untuk menggabungkannya.',
    cara: ['Yang ada x digabung dengan yang ada x. Angka biasa digabung dengan angka biasa. Perhatikan tanda minusnya.', 'Contoh: 3x + 2x = 5x. Sama seperti 3 gelas + 2 gelas = 5 gelas.'],
    lain: ((n) => `Cek dengan angka. Anggap x = 10${s.some((x) => x.v === 'y') ? ' dan y = 100' : ''}. Soalnya jadi ${s.map((x, i) => `${i ? (x.n < 0 ? '− ' : '+ ') : x.n < 0 ? '−' : ''}${Math.abs(n(x))}`).join(' ')} = ${m(s.reduce((a, x) => a + n(x), 0))}. Bentuk pendeknya harus menghasilkan angka yang sama.`)((x) => x.n * { x: 10, y: 100, '': 1 }[x.v]),
  }),
  gantiX: ({ a, b, x }) => ({
    tanya: `x = ${x}. Berapa ${tulisSisi(a, b)}?`, cari: `Nilai ${tulisSisi(a, b)}`,
    arti: `x cuma nama untuk sebuah angka. Di sini x itu ${x}. ${a}x artinya ${a} dikali x.`,
    cara: [`Ganti x dengan ${x}: ${a} × ${x} ${tambah(b)}.`, `${a * x} ${tambah(b)} = ${m(a * x + b)}`],
    lain: `Mulai dari x = 0: hasilnya ${m(b)}. Tiap x naik 1, hasilnya naik ${a}. Naik ${x} kali: ${m(b)} + ${x} × ${a} = ${m(a * x + b)}.`,
  }),
  gantiKurung: ({ a, b, x }) => ({
    tanya: `x = ${x}. Berapa ${a}(x ${tambah(b)})?`, cari: `Nilai ${a}(x ${tambah(b)})`,
    arti: `Di sini x itu ${x}. Hitung yang di dalam kurung dulu, lalu kalikan ${a}.`,
    cara: [`Isi kurungnya: ${x} ${tambah(b)} = ${x + b}.`, `${a} × ${x + b} = ${a * (x + b)}`],
    lain: `Buka kurungnya dulu: ${a} × ${x} = ${a * x}, dan ${a} × ${mk(b)} = ${m(a * b)}. Lalu ${a * x} ${tambah(a * b)} = ${a * (x + b)}.`,
  }),
  gantiKuadrat: ({ b, x }) => ({
    tanya: `x = ${x}. Berapa x² ${tambah(b)}?`, cari: `Nilai x² ${tambah(b)}`,
    arti: `x² artinya x dikali x. Di sini x itu ${x}, jadi hitung ${x} × ${x} dulu.`,
    cara: [`x² = ${x} × ${x} = ${x * x}.`, `${x * x} ${tambah(b)} = ${m(x * x + b)}`],
    lain: `Kuadrat lewat tetangganya: ${tetangga(x)}. Lalu ${x * x} ${tambah(b)} = ${m(x * x + b)}.`,
  }),
  gantiXY: ({ a, b, x, y }) => ({
    tanya: `x = ${x} dan y = ${y}. Berapa ${a}x + ${b}y?`, cari: `Nilai ${a}x + ${b}y`,
    arti: `Harga satu gelas (x) itu ${x}, harga satu piring (y) itu ${y}. Beli ${a} gelas dan ${b} piring, totalnya berapa?`,
    cara: [`${a} × ${x} = ${a * x} dan ${b} × ${y} = ${b * y}.`, `${a * x} + ${b * y} = ${a * x + b * y}`],
    lain: paket(a, x, b, y, String),
  }),
  kurung: ({ a, b }) => ({
    tanya: `${a}(x ${tambah(b)})`, cari: 'Bentuk tanpa kurung', besar: true, isi: [['', b < 0 ? 'x −' : 'x +'], ['', '']],
    arti: b < 0 ? `Ada ${a} kantong. Tiap kantong isinya 1 x, tapi kurang ${-b} permen. Kalau semua dibuka, ada berapa x dan kurang berapa permen?` : `Bayangkan ${a} kantong. Tiap kantong isinya 1 x dan ${b} permen. Semua kantong dibuka. Ada berapa x dan berapa permen?`,
    cara: [`Angka di depan kurung mengalikan semua yang ada di dalam: ${a} × x dan ${a} × ${Math.abs(b)}.`, tulisSisi(a, a * b)],
    lain: b > 0 ? `Gambar persegi panjang dengan tinggi ${a} dan lebar x + ${b}. Potong jadi dua: luasnya ${a}x dan ${a} × ${b} = ${a * b}.` : ujiX(`${a} × (10 − ${-b})`, a, a * b),
  }),
  kurungDalam: ({ a, k, b }) => ({
    tanya: `${a}(${k}x ${tambah(b)})`, cari: 'Bentuk tanpa kurung', besar: true, isi: [['', b < 0 ? 'x −' : 'x +'], ['', '']],
    arti: `Ada ${a} kantong yang isinya sama: ${k}x ${tambah(b)}. Buka semuanya, lalu hitung ada berapa x dan berapa angkanya.`,
    cara: [`Kalikan ${a} ke semua isi kurung: ${a} × ${k}x dan ${a} × ${Math.abs(b)}.`, tulisSisi(a * k, a * b)],
    lain: ujiX(`${a} × (${k * 10} ${tambah(b)})`, a * k, a * b),
  }),
  faktor: ({ a, b }) => ({
    tanya: `${a}x + ${a * b} = ${a}(x + ?)`, cari: 'Angka yang hilang', besar: true,
    arti: `Ini kebalikan membuka kurung. ${a}x dan ${a * b} dimasukkan lagi ke ${a} kantong yang isinya sama.`,
    cara: [`Berapa kali ${a} supaya jadi ${a * b}?`, `${a * b} ÷ ${a} = ${b}`],
    lain: `Uji dengan membuka kurungnya lagi: ${a}(x + ${b}) = ${a}x + ${a * b}. Kembali ke soal, jadi cocok.`,
  }),
  kurungKurang: ({ a, b, c }) => ({
    tanya: `${a}(x + ${b}) − ${c}x`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Buka dulu ${a} kantong yang isinya 1 x dan ${b} permen. Setelah itu ambil ${c} x. Sisanya apa?`,
    cara: [`Buka kurungnya: ${a}x + ${a * b} − ${c}x.`, `${a}x − ${c}x = ${a - c}x, jadi ${a - c}x + ${a * b}`],
    lain: `Ambil x dari ${c} kantong dulu. Yang masih punya x tinggal ${a} − ${c} = ${a - c} kantong, tapi permen di semua ${a} kantong masih ada: ${a} × ${b} = ${a * b}. Jadi ${kx(a - c)} + ${a * b}.`,
  }),
  kurungDua: ({ a, b, c, d }) => ({
    tanya: `${a}(x + ${b}) + ${c}(x + ${d})`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: 'Ada dua macam kantong. Buka semuanya, lalu kumpulkan x dengan x dan angka dengan angka.',
    cara: [`Buka semua kurungnya: ${a}x + ${a * b} + ${c}x + ${c * d}.`, `${a + c}x + ${a * b + c * d}`],
    lain: `Baca dua kali. Pertama x-nya saja: ${a} + ${c} = ${a + c}. Kedua angkanya saja: ${a} × ${b} + ${c} × ${d} = ${a * b + c * d}. Jadi ${a + c}x + ${a * b + c * d}.`,
  }),
  kurungTambah: ({ a, b, c }) => ({
    tanya: `${a}(x + ${b}) + ${c}x`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Buka dulu ${a} kantong yang isinya 1 x dan ${b} permen. Setelah itu tambah ${c} x lagi, lalu gabungkan semua x.`,
    cara: [`Buka kurungnya: ${a}x + ${a * b} + ${c}x.`, `${a}x + ${c}x = ${a + c}x, jadi ${a + c}x + ${a * b}`],
    lain: ujiX(`${a} × (10 + ${b}) + ${c} × 10`, a + c, a * b),
  }),
  persamaan: ({ a, b, c, d, x }) => ({
    tanya: 'Timbangan ini seimbang. Buat x sendirian.', cari: 'Nilai x',
    arti: `Kiri dan kanan sama berat. Apa pun yang kamu lakukan di kiri, lakukan juga di kanan supaya tetap seimbang. Berhenti saat tinggal satu x.`,
    cara: [c ? `x ada di dua sisi. Kurangi dua sisi dengan ${kx(c)} supaya x tinggal di kiri.` : b ? `Hilangkan dulu ${m(b)} di kiri. Lakukan kebalikannya: ${b > 0 ? 'kurangi' : 'tambah'} ${Math.abs(b)}.` : `Bagi dua sisi dengan ${a}.`,
      b || c ? `${c ? `Setelah itu ${b > 0 ? 'kurangi' : 'tambah'} dua sisi dengan ${Math.abs(b)}. ` : ''}${a - c > 1 ? `Sekarang tinggal ${a - c}x = ${d - b}. Bagi dua sisi dengan ${a - c}. ` : ''}x = ${x}` : `${d} ÷ ${a} = ${x}, jadi x = ${x}`],
    lain: c ? `Uji x = ${x} di dua sisi. Kiri: ${a} × ${x} ${tambah(b)} = ${a * x + b}. Kanan: ${c} × ${x} + ${d} = ${c * x + d}. Sama berat.` : tebak10(a, b, d),
  }),
  tebakAngka: ({ a, b, d, x }) => ({
    tanya: `Aku punya satu angka rahasia. ${[a > 1 && `Dikali ${a}`, b && `${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)}`].filter(Boolean).join(', lalu ').replace(/^d/, 'D')}. Hasilnya ${m(d)}.`, cari: 'Angka rahasianya, x',
    arti: `Angka rahasia itu diberi nama x. Kalimat tadi ditulis ${tulisSisi(a, b)} = ${m(d)}. Buat x sendirian untuk membukanya.`,
    cara: [b ? `Batalkan yang terakhir dulu: ${b > 0 ? 'kurangi' : 'tambah'} dua sisi dengan ${Math.abs(b)}.` : `Batalkan kalinya: bagi dua sisi dengan ${a}.`, `${a > 1 && b ? `${a}x = ${d - b}. Bagi dua sisi dengan ${a}. ` : ''}x = ${x}`],
    lain: tebak10(a, b, d),
  }),
  belanja: ({ a, b, d, x, v }) => { const [barang, lain] = BELANJA[v]; return {
    tanya: `Kamu beli ${a} ${barang}. ${lain} Rp${b} ribu. Total Rp${d} ribu.`, cari: `Harga satu ${barang}, x ribu`,
    arti: `x itu harga satu ${barang}. Harga ${a} ${barang} ditambah ${b} ribu sama dengan ${d} ribu. Makanya ditulis ${a}x + ${b} = ${d}.`,
    cara: [`Buang dulu yang bukan harga ${barang}: kurangi dua sisi dengan ${b}.`, `${a}x = ${d - b}. Bagi dua sisi dengan ${a}, jadi x = ${x}`],
    lain: `Harganya dalam ribuan. ${tebak10(a, b, d)}`,
  }; },
  titik: ({ x, y }) => ({
    tanya: `Taruh lampion di titik (${m(x)}, ${m(y)}).`, cari: 'Letak titiknya',
    arti: 'Angka pertama itu arah kanan atau kiri. Angka kedua itu arah atas atau bawah. Selalu mulai dari tengah, titik (0, 0).',
    cara: ['Angka pertama: plus ke kanan, minus ke kiri. Angka kedua: plus ke atas, minus ke bawah.', `Dari tengah, ${arah(x, 'kanan', 'kiri')}, lalu ${arah(y, 'atas', 'bawah')}.`],
    lain: `Jalan ke atas atau bawah dulu juga boleh: ${arah(y, 'atas', 'bawah')}, lalu ${arah(x, 'kanan', 'kiri')}. Sampainya sama.${x === y ? '' : ` Tapi angkanya jangan tertukar: (${m(x)}, ${m(y)}) beda dengan (${m(y)}, ${m(x)}).`}`,
  }),
  geserTitik: ({ x, y, dx, dy }) => ({
    tanya: `Bintang digeser ${arah(dx, 'kanan', 'kiri')}, lalu ${arah(dy, 'atas', 'bawah')}.`, cari: 'Tempat bintang yang baru',
    arti: 'Mulai dari bintang di gambar, bukan dari tengah. Hitung kotaknya satu-satu, lalu taruh lampion di tempat akhirnya.',
    cara: [`Bintangnya ada di (${m(x)}, ${m(y)}). Angka pertama berubah ${m(dx)}, angka kedua berubah ${m(dy)}.`, `Tempat barunya (${m(x + dx)}, ${m(y + dy)})`],
    lain: `Tukar urutan geserannya: ${arah(dy, 'atas', 'bawah')} dulu sampai (${m(x)}, ${m(y + dy)}), lalu ${arah(dx, 'kanan', 'kiri')} sampai (${m(x + dx)}, ${m(y + dy)}). Hasilnya tetap sama.`,
  }),
  cermin: ({ x, y, tegak }) => ({
    tanya: `Garis ${tegak ? 'tegak' : 'datar'} di tengah jadi cermin. Di mana bayangan bintangnya?`, cari: 'Letak bayangannya',
    arti: `Bayangan ada di seberang cermin dengan jarak yang sama. ${tegak ? 'Kiri jadi kanan, kanan jadi kiri.' : 'Atas jadi bawah, bawah jadi atas.'}`,
    cara: [`Jarak bintang ke cermin ${Math.abs(tegak ? x : y)} kotak. Bayangannya juga ${Math.abs(tegak ? x : y)} kotak, tapi di seberang.`, `(${m(x)}, ${m(y)}) jadi (${m(tegak ? -x : x)}, ${m(tegak ? y : -y)})`],
    lain: `Lipat kertasnya tepat di cermin: bintang dan bayangannya menempel. Jadi angka ${tegak ? 'kedua tetap, angka pertama' : 'pertama tetap, angka kedua'} berganti tanda.`,
  }),
  miringLewat: ({ m: g, c, x, y }) => ({
    tanya: `Buat garis dengan kemiringan ${m(g)} yang lewat bintang.`, cari: 'Kemiringan dan titik mulai',
    arti: `Kemiringan ${m(g)} artinya tiap maju 1 ke kanan, garisnya ${g > 0 ? 'naik' : 'turun'} ${Math.abs(g)}. Atur itu dulu, lalu geser titik mulainya sampai kena bintang.`,
    cara: [`Kemiringannya sudah diketahui: ${m(g)}. Bintangnya di (${m(x)}, ${m(y)}).`, `Titik mulai ${m(c)}: ${tulisGaris([g, c])}`],
    lain: `Hitung mundur dari bintang ke garis tegak di tengah: titik mulai = y − kemiringan × x. ${m(y)} − ${mk(g)} × ${mk(x)} = ${m(c)}.`,
  }),
  garis: ({ m: g, c, p, q }) => ({
    tanya: 'Atur garisnya supaya lewat dua bintang.', cari: 'Kemiringan dan titik mulai',
    arti: 'Kemiringan itu seberapa naik garisnya tiap maju 1 langkah ke kanan. Titik mulai itu tempat garis memotong garis tegak di tengah.',
    cara: [`Dari bintang kiri ke bintang kanan: maju ${q[0] - p[0]}, ${q[1] > p[1] ? 'naik' : 'turun'} ${Math.abs(q[1] - p[1])}. Jadi tiap maju 1, ${g > 0 ? 'naik' : 'turun'} ${Math.abs(g)}.`, `Kemiringan ${m(g)}, titik mulai ${m(c)}: ${tulisGaris([g, c])}`],
    lain: `Uji dengan bintang satunya. Masukkan x = ${m(q[0])} ke ${tulisGaris([g, c])}: ${m(g)} × ${mk(q[0])}${c ? ' ' + tambah(c) : ''} = ${m(q[1])}. Itu tepat tinggi bintangnya.`,
  }),
  tarif: ({ m: g, c, v }) => ({
    tanya: perubahan(v, c, Math.abs(g)), cari: 'Garis yang cocok',
    arti: `Ke kanan itu waktu, ke atas itu banyaknya. Di waktu 0 ada berapa? Lalu tiap maju 1, ${g > 0 ? 'naik' : 'turun'} berapa?`,
    cara: [`Titik mulai = banyaknya di waktu 0, yaitu ${c}.`, `Kemiringan = perubahan tiap maju 1, yaitu ${m(g)}. Jadi ${tulisGaris([g, c])}`],
    lain: `Dua titik sudah cukup untuk satu garis. Di waktu 0 ada di (0, ${c}). Di waktu 1 ada di (1, ${m(c + g)}). Pasang garis yang lewat keduanya.`,
  }),
  tarifHitung: ({ m: g, c, n, v }) => ({
    tanya: `${perubahan(v, c, Math.abs(g))} Berapa setelah ${n} ${v === 1 || v === 2 ? 'minggu' : 'jam'}?`, cari: ['Total bayarnya', 'Isi tabungannya', 'Tinggi tanamannya', 'Tinggi lilinnya', 'Sisa airnya', 'Sisa baterainya'][v], isi: [v < 2 ? ['Rp', '.000'] : ['', ['cm', 'cm', 'liter', '%'][v - 2]]],
    arti: `Mulainya ${c}. Setiap kali ${g > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(g)}, dan itu terjadi ${n} kali.`,
    cara: [`Perubahannya ${Math.abs(g)} × ${n} = ${Math.abs(g) * n}.`, `${c} ${tambah(g * n)} = ${c + g * n}`],
    lain: `Catat satu per satu dari awal: ${deretan(n + 1, (i) => c + g * i)}. Yang terakhir jawabannya.`,
  }),
  duaRumus: ({ m: g, c, n, d, x, y }) => ({
    tanya: `Cari titik yang cocok untuk dua rumus: ${tulisGaris([g, c])} dan ${tulisGaris([n, d])}`, cari: 'Satu titik (x, y)',
    arti: 'Tiap rumus punya banyak titik yang cocok. Cari satu titik yang cocok untuk keduanya. Tanda di bawah gambar memberi tahu rumus mana yang sudah cocok.',
    cara: [`Nilai y harus sama, jadi ${tulisSisi(g, c)} = ${tulisSisi(n, d)}. Cari x dari situ.`, `x = ${m(x)}, lalu y = ${m(y)}`],
    lain: c === d ? `Lihat x = 0 dulu: dua rumusnya sama-sama menghasilkan ${m(c)}. Jadi langsung ketemu di (0, ${m(c)}).` : `Lihat jarak dua garisnya. Di x = 0 jaraknya ${Math.abs(c - d)}. Tiap geser 1 ke ${x > 0 ? 'kanan' : 'kiri'}, jaraknya berkurang ${Math.abs(g - n)}. Habisnya setelah ${Math.abs(g - n) > 1 ? `${Math.abs(c - d)} ÷ ${Math.abs(g - n)} = ` : ''}${Math.abs(x)} langkah, jadi x = ${m(x)}.`,
  }),
  sudut: ({ a, b }) => ({
    tanya: `Dua sudut segitiga besarnya ${a}° dan ${b}°.`, cari: 'Sudut ketiga', isi: [['', '°']],
    arti: 'Semua segitiga punya tiga sudut. Kalau ketiganya dijumlahkan, hasilnya selalu 180°.',
    cara: [`Jumlahkan yang sudah ada: ${a} + ${b} = ${a + b}.`, `180 − ${a + b} = ${180 - a - b}`],
    lain: `Sobek ketiga pojoknya lalu jejerkan: jadi satu garis lurus, 180°. Ambil satu per satu: 180 − ${a} = ${180 - a}, lalu ${180 - a} − ${b} = ${180 - a - b}.`,
  }),
  sudutLurus: ({ a }) => ({
    tanya: `Garis lurus dibagi dua sudut. Salah satunya ${a}°.`, cari: 'Sudut yang satunya', isi: [['', '°']],
    arti: 'Sudut di sepanjang garis lurus kalau dijumlahkan selalu 180°, setengah putaran.',
    cara: ['Dua sudutnya berjumlah 180°.', `180 − ${a} = ${180 - a}`],
    lain: a === 90 ? 'Setengah dari garis lurus itu sudut siku-siku. Jadi dua-duanya 90°.' : `Mulai dari siku-siku, 90° dan 90°. Yang ini ${a > 90 ? 'lebih' : 'kurang'} ${Math.abs(a - 90)}, jadi yang satunya ${a > 90 ? 'kurang' : 'lebih'} ${Math.abs(a - 90)}: 90 ${tambah(90 - a)} = ${180 - a}.`,
  }),
  samaKaki: ({ p }) => ({
    tanya: `Segitiga ini kiri dan kanannya sama. Sudut atasnya ${p}°.`, cari: 'Sudut kiri bawah', isi: [['', '°']],
    arti: 'Karena kiri dan kanan sama, dua sudut di bawah juga sama besar. Jumlah ketiga sudut tetap 180°.',
    cara: [`Sisa untuk dua sudut bawah: 180 − ${p} = ${180 - p}.`, `${180 - p} ÷ 2 = ${(180 - p) / 2}`],
    lain: `Belah tegak lurus di tengah: jadi dua segitiga siku-siku. Sudut atasnya tinggal ${p / 2}°, jadi sudut bawahnya 90 − ${p / 2} = ${(180 - p) / 2}.`,
  }),
  segiempat: ({ a, b, c }) => ({
    tanya: `Tiga sudut segi empat: ${a}°, ${b}°, ${c}°.`, cari: 'Sudut keempat', isi: [['', '°']],
    arti: 'Segi empat bisa dipotong jadi dua segitiga. Jadi jumlah keempat sudutnya 180° + 180° = 360°.',
    cara: [`Jumlahkan yang sudah ada: ${a} + ${b} + ${c} = ${a + b + c}.`, `360 − ${a + b + c} = ${360 - a - b - c}`],
    lain: ((s) => `Bandingkan dengan persegi yang semua sudutnya 90°. Bedanya ${[a, b, c].map((n) => bertanda(n - 90)).join(', ')}, jumlahnya ${bertanda(s)}. Sudut keempat menutupnya: 90 ${tambah(-s)} = ${90 - s}.`)(a + b + c - 270),
  }),
  luasKotak: ({ A, B }) => ({
    tanya: `Di tiap sisi segitiga ini ada kotak yang menempel. Luas kotak di sisi tegak ${A}, di sisi datar ${B}.`, cari: 'Luas kotak di sisi miring',
    arti: 'Di segitiga siku-siku, luas dua kotak kecil kalau digabung pas sama dengan luas kotak di sisi miring.',
    cara: ['Luas kotak tegak + luas kotak datar = luas kotak miring.', `${A} + ${B} = ${A + B}`],
    lain: ((x, y) => `Taruh empat segitiga ini di dalam persegi bersisi ${x} + ${y} = ${x + y}. Luas persegi ${(x + y) ** 2}, empat segitiganya 2 × ${x} × ${y} = ${2 * x * y}. Sisanya kotak miring: ${(x + y) ** 2} − ${2 * x * y} = ${A + B}.`)(Math.sqrt(A), Math.sqrt(B)),
  }),
  luasKotakTegak: ({ C, B }) => ({
    tanya: `Di tiap sisi segitiga ini ada kotak yang menempel. Luas kotak di sisi miring ${C}, di sisi datar ${B}.`, cari: 'Luas kotak di sisi tegak',
    arti: 'Kotak di sisi miring itu gabungan dua kotak lainnya. Salah satunya sudah diketahui, jadi cari sisanya.',
    cara: ['Luas kotak miring − luas kotak datar = luas kotak tegak.', `${C} − ${B} = ${C - B}`],
    lain: `Tanya terbalik: ${B} ditambah berapa supaya jadi ${C}? ${B} + ${C - B} = ${C}.`,
  }),
  keliling: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Keliling segitiganya',
    arti: 'Keliling itu panjang ketiga sisi dijumlahkan, seperti berjalan mengitari pinggirnya. Cari dulu sisi miringnya.',
    cara: [`${a}² + ${b}² = ${c * c}, jadi sisi miringnya ${c}.`, `${a} + ${b} + ${c} = ${a + b + c}`],
    lain: ((g) => (g > 1 ? `Semua sisinya kelipatan ${g}, jadi kecilkan dulu: ${a / g}, ${b / g}, ${c / g}. Keliling kecilnya ${(a + b + c) / g}. Besarkan lagi: ${(a + b + c) / g} × ${g} = ${a + b + c}.` : `${tripel(a, b, c)} Jadi kelilingnya ${a + b + c}.`))(fpb(a, b)),
  }),
  luas: ({ a, b }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Luas segitiganya',
    arti: `Bayangkan persegi panjang ${a} × ${b}. Segitiga ini pas setengahnya.`,
    cara: [`Luas persegi panjangnya ${a} × ${b} = ${a * b}.`, `${a * b} ÷ 2 = ${a * b / 2}`],
    lain: setengahDulu(a, b),
  }),
  miringPelan: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Sisi miring, dua langkah', isi: [[`${a}² + ${b}² =`, ''], ['Miring =', '']],
    arti: `${phy} Kuadrat artinya dikali dirinya sendiri, misalnya ${a}² = ${a} × ${a}.`,
    cara: [`${a} × ${a} = ${a * a} dan ${b} × ${b} = ${b * b}. Jumlahkan.`, `Jumlahnya ${c * c}. Angka yang dikali dirinya sendiri jadi ${c * c} adalah ${c}.`],
    lain: `Gambar Zhao Shuang dari Tiongkok, abad ke-3: empat segitiga mengelilingi persegi kecil bersisi ${Math.abs(a - b)}. Luas semuanya 2 × ${a} × ${b} + ${Math.abs(a - b)}² = ${c * c}, dan ${c} × ${c} = ${c * c}.`,
  }),
  miring: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Panjang sisi miring', arti: phy,
    cara: [`${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}.`, `${c} × ${c} = ${c * c}, jadi sisi miringnya ${c}`],
    lain: tripel(a, b, c),
  }),
  tegak: ({ a, b, c }) => ({
    tanya: `Sisi miring ${c}, sisi datar ${b}.`, cari: 'Panjang sisi tegak', arti: `${phy} Kali ini sisi miringnya sudah diketahui, jadi kerjakan mundur dengan mengurangi.`,
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi sisi tegaknya ${a}`],
    lain: `Tanpa menghitung kuadrat besar: kalikan selisih dan jumlahnya. ${c} − ${b} = ${c - b}, ${c} + ${b} = ${c + b}. ${c - b} × ${c + b} = ${a * a}, yaitu ${a} × ${a}.`,
  }),
  ceritaTegak: ({ a, b, c, v }) => ({
    ...[
      { tanya: `Tangga ${c} dm bersandar. Kakinya ${b} dm dari tembok.`, cari: 'Tinggi ujung tangga', isi: [['', 'dm']] },
      { tanya: `Layangan tepat di atas pohon. Talinya ${c} m, pohonnya ${b} m darimu.`, cari: 'Tinggi layangan dari tanah', isi: [['', 'm']] },
      { tanya: `Perosotan panjangnya ${c} dm. Ujung bawahnya ${b} dm dari tiang.`, cari: 'Tinggi perosotan', isi: [['', 'dm']] },
    ][v],
    arti: `${['Tangga, lantai, dan tembok', 'Tali, tanah, dan garis tegak ke layangan', 'Perosotan, tanah, dan tiang'][v]} membentuk segitiga siku-siku. Yang dicari sisi tegaknya.`,
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi jawabannya ${a}`],
    lain: tripel(a, b, c),
  }),
  ceritaMiring: ({ a, b, c, v }) => ({
    ...[
      { tanya: `Kamu jalan ${b} m ke timur, lalu ${a} m ke utara.`, cari: 'Jarak lurus dari awal ke akhir', isi: [['', 'm']] },
      { tanya: `Layar lebarnya ${b} cm, tingginya ${a} cm.`, cari: 'Panjang garis miringnya', isi: [['', 'cm']] },
      { tanya: `Tiang ${a} m diikat tali ke tanah, ${b} m dari kakinya.`, cari: 'Panjang talinya', isi: [['', 'm']] },
    ][v],
    arti: `${['Dua jalan tadi dan jalan lurusnya', 'Lebar, tinggi, dan garis miring layar', 'Tiang, tanah, dan tali'][v]} membentuk segitiga siku-siku. Yang dicari sisi miringnya.`,
    cara: [`${b}² + ${a}² = ${b * b} + ${a * a} = ${c * c}.`, `${c} × ${c} = ${c * c}, jadi jawabannya ${c}`],
    lain: `Tebak dulu: pasti di antara ${Math.max(a, b)} dan ${a + b}. Coba ${c - 1} × ${c - 1} = ${(c - 1) ** 2}, masih kurang dari ${c * c}. Coba ${c + 1} × ${c + 1} = ${(c + 1) ** 2}, kelebihan. Jadi ${c}.`,
  }),
  hemat: ({ a, b, c, v }) => ({
    tanya: `${['Lapangan', 'Kebun', 'Taman'][v]} ${b} m × ${a} m. Kamu jalan miring dari pojok ke pojok.`, cari: 'Hemat berapa meter', isi: [['', 'm']],
    arti: 'Bandingkan dua jalan: menyusuri dua sisi pinggir, atau lurus lewat tengah. Selisihnya itu yang kamu hemat.',
    cara: [`Lewat pinggir ${b} + ${a} = ${a + b} m. Lewat tengah: ${b}² + ${a}² = ${c * c}, jadi ${c} m.`, `${a + b} − ${c} = ${a + b - c}`],
    lain: `Ada jalan pintasnya: 2 × ${b} × ${a} ÷ (${b} + ${a} + ${c}) = ${a + b - c}. Angka ini juga lebar lingkaran terbesar yang muat di segitiganya.`,
  }),
  peluang: ({ k, n }) => ({
    tanya: `Buat peluang kena merah jadi ${k}/${n}.`, cari: 'Banyak bagian merah',
    arti: `Roda diputar sekali. ${k}/${n} artinya ada ${k} bagian merah dari ${n} bagian yang sama besar.`,
    cara: ['Peluang = bagian merah dibagi semua bagian.', `Rodanya punya ${n} bagian, jadi warnai ${k}.`],
    lain: `Pikirkan yang putih: ${n} − ${k} = ${n - k} bagian tidak merah. Sisanya merah.`,
  }),
  bukanMerah: ({ k, n }) => ({
    tanya: `Buat peluang TIDAK kena merah jadi ${k}/${n}.`, cari: 'Banyak bagian merah',
    arti: `${k}/${n} itu bagian yang tetap putih. Sisanya yang kamu warnai merah.`,
    cara: [`Yang putih ${k} dari ${n} bagian.`, `${n} − ${k} = ${n - k}, jadi warnai ${n - k}.`],
    lain: `Peluang merah dan peluang tidak merah kalau dijumlah selalu 1. Jadi peluang merah 1 − ${k}/${n} = ${n - k}/${n}.`,
  }),
  pecahanSama: ({ p, q, n, m: g }) => ({
    tanya: `${p}/${q} = ?/${n}`, cari: 'Angka yang hilang', besar: true,
    arti: `Dua pecahan ini sama besar. Kue yang dipotong ${n}, harus diambil berapa potong supaya sama dengan ${p} dari ${q}?`,
    cara: [`${q} dikali ${g} jadi ${n}. Atasnya juga dikali ${g}.`, `${p} × ${g} = ${p * g}`],
    lain: `Kali silang: ${p} × ${n} = ${p * n}, lalu ${p * n} ÷ ${q} = ${p * g}.`,
  }),
  harapan: ({ p, q, n, m: g, v }) => ({
    ...[
      { tanya: `Peluang menang ${p}/${q}. Kamu main ${n} kali.`, cari: 'Kira-kira menang berapa kali' },
      { tanya: `Peluang hujan ${p}/${q} tiap hari. Dihitung selama ${n} hari.`, cari: 'Kira-kira berapa hari hujan' },
      { tanya: `Peluang bola masuk ${p}/${q}. Kamu menendang ${n} kali.`, cari: 'Kira-kira masuk berapa kali' },
    ][v],
    arti: v === 1 ? `${p}/${q} artinya dari setiap ${q} hari, kira-kira ${p} hari hujan. Kalau ${n} hari, berapa hari hujan?` : `${p}/${q} artinya dari setiap ${q} kali, kira-kira terjadi ${p} kali. Kalau ${n} kali, jadinya berapa?`,
    cara: [`${n} itu ada ${g} kelompok berisi ${q}.`, `${g} × ${p} = ${g * p}`],
    lain: `Hitung yang gagal: ${q - p}/${q} dari ${n} itu ${(q - p) * g}. Jadi ${n} − ${(q - p) * g} = ${p * g}.`.replace('yang gagal', v === 1 ? 'yang tidak hujan' : 'yang gagal'),
  }),
  peluangSama: ({ p, q, n, k, m: g }) => ({
    tanya: `Buat peluang kena merah jadi ${p}/${q}.`, cari: 'Banyak bagian merah',
    arti: `Rodanya punya ${n} bagian. Dari setiap ${q} bagian, ${p} harus merah.`,
    cara: [`${n} bagian itu ${g} kali ${q}. Jadi pembilangnya juga dikali ${g}.`, `${p}/${q} = ${k}/${n}, jadi warnai ${k}.`],
    lain: `Potong rodanya jadi ${q} irisan besar. Tiap irisan isinya ${n} ÷ ${q} = ${g} bagian. Warnai ${p} irisan: ${p} × ${g} = ${k}.`,
  }),
  peluangPersen: ({ p, n, k }) => ({
    tanya: `Buat peluang kena merah jadi ${p}%.`, cari: 'Banyak bagian merah',
    arti: `${p}% artinya kalau roda diputar 100 kali, kira-kira ${p} kali kena merah. Rodanya punya ${n} bagian.`,
    cara: [`Satu bagian = 100% ÷ ${n} = ${100 / n}%.`, `${p} ÷ ${100 / n} = ${k}, jadi warnai ${k}.`],
    lain: `Ubah persennya jadi pecahan: ${p}% = ${p}/100. Kalikan dengan semua bagian: ${n} × ${p} ÷ 100 = ${k}.`,
  }),
  rataRata: ({ x, m: g, z, v }) => ({
    tanya: `Tiga hari ${['terjual', 'kamu membaca', 'kamu berlari'][v]} ${x.join(', ')} ${['porsi', 'halaman', 'putaran'][v]}. Rata-rata 4 hari harus ${g}.`, cari: `Banyaknya di hari ke-4`,
    arti: `Rata-rata ${g} artinya: kalau semuanya dikumpulkan lalu dibagi rata ke 4 hari, tiap hari dapat ${g}.`,
    cara: [`Supaya rata-ratanya ${g}, totalnya harus 4 × ${g} = ${4 * g}.`, `${4 * g} − ${4 * g - z} = ${z}`],
    lain: ((s) => `Lihat selisihnya ke ${g}: ${x.map((n) => bertanda(n - g)).join(', ')}. Jumlahnya ${bertanda(s)}. Hari ke-4 menutupnya: ${g} ${tambah(-s)} = ${z}.`)(x.reduce((a, n) => a + n - g, 0)),
  }),
  median: ({ x }) => { const u = [...x].sort((a, b) => a - b); return {
    tanya: x.join(', '), cari: 'Mediannya', besar: true,
    arti: 'Median itu angka yang ada di tengah setelah semua diurutkan dari yang paling kecil.',
    cara: [`Urutkan dulu: ${u.join(', ')}.`, `Yang di tengah ${u[2]}`],
    lain: `Coret berpasangan, yang terkecil dengan yang terbesar: ${u[0]} dan ${u[4]}, lalu ${u[1]} dan ${u[3]}. Yang tersisa ${u[2]}.`,
  }; },
  rataHitung: ({ x }) => { const j = x.reduce((a, b) => a + b); return {
    tanya: x.join(', '), cari: 'Rata-ratanya', besar: true,
    arti: 'Kumpulkan semuanya, lalu bagi sama rata. Tiap bagian dapat berapa?',
    cara: [`Jumlahkan: ${x.join(' + ')} = ${j}.`, `Ada 4 angka: ${j} ÷ 4 = ${j / 4}`],
    lain: ((k) => `Pakai patokan yang terkecil, ${k}. Lebihnya ${x.map((n) => n - k).join(' + ')} = ${j - 4 * k}. Bagi rata: ${j - 4 * k} ÷ 4 = ${j / 4 - k}. Jadi ${k} + ${j / 4 - k} = ${j / 4}.`)(Math.min(...x)),
  }; },
  nilaiPerlu: ({ n, m: g, z, h }) => ({
    tanya: `Rata-rata ${n} ulanganmu ${g}. Setelah 1 ulangan lagi, kamu mau rata-ratanya jadi ${h}.`, cari: 'Nilai ulangan berikutnya',
    arti: `Dengan satu ulangan lagi, totalnya harus cukup supaya ${n + 1} ulangan rata-ratanya ${h}.`,
    cara: [`Total yang dibutuhkan: ${n + 1} × ${h} = ${(n + 1) * h}. Total sekarang: ${n} × ${g} = ${n * g}.`, `${(n + 1) * h} − ${n * g} = ${z}`],
    lain: `Tanpa menghitung total: nilai barunya harus ${h}, ditambah tambalan ${h - g} untuk tiap ulangan lama. ${h} + ${n} × ${h - g} = ${z}.`,
  }),
  rataGabung: ({ n, m: g, k, o }) => ({
    tanya: `${n} anak rata-rata punya ${g} kelereng. ${k} anak lain rata-rata punya ${o}.`, cari: 'Rata-rata semuanya',
    arti: `Kumpulkan semua kelereng dari ${n + k} anak, lalu bagi rata.`,
    cara: [`${n} × ${g} + ${k} × ${o} = ${n * g + k * o} kelereng.`, `${n * g + k * o} ÷ ${n + k} = ${(n * g + k * o) / (n + k)}`],
    lain: ((r) => `Mulai dari ${g}. Tiap anak di kelompok kedua beda ${bertanda(o - g)}, total ${k} × ${mk(o - g)} = ${m(k * (o - g))}. Bagi ke ${n + k} anak: ${m(k * (o - g))} ÷ ${n + k} = ${m(r - g)}. Jadi ${g} ${tambah(r - g)} = ${r}.`)((n * g + k * o) / (n + k)),
  }),
  rataBaru: ({ n, m: g, z, h }) => ({
    tanya: `Rata-rata ${n} ulanganmu ${g}. Ulangan berikutnya dapat ${z}.`, cari: `Rata-rata ${n + 1} ulangan`,
    arti: `Kumpulkan semua nilainya dulu, tambah nilai yang baru, lalu bagi rata ke ${n + 1} ulangan.`,
    cara: [`Total nilai lama: ${n} × ${g} = ${n * g}. Tambah ${z} jadi ${n * g + z}.`, `${n * g + z} ÷ ${n + 1} = ${h}`],
    lain: `Tanpa menghitung total: nilai barunya beda ${bertanda(z - g)} dari rata-rata lama. Bagi ke ${n + 1} ulangan: ${m(z - g)} ÷ ${n + 1} = ${m(h - g)}. Jadi ${g} ${tambah(h - g)} = ${h}.`,
  }),
};

export const R = {
  pilih: 'Mau latihan apa?',
  campur: 'Latihan campur', campurIsi: 'Topik diacak, soal yang pernah salah muncul lagi', campurKunci: 'Selesaikan 2 level dulu',
  harian: 'Latihan hari ini', harianTombol: (n) => `Latihan hari ini, ${n} soal`, harianBeres: 'Yang salah muncul lagi besok, yang lancar muncul makin jarang.', harianHari: (n) => `Latihan ${n} dari 7 hari terakhir`, harianSudah: 'Latihan hari ini sudah selesai',
  tepatDari: (a, b) => `${a} dari ${b} soal tepat sekali coba`, campurSisa: (n) => (n ? `${n} soal masih perlu diulang. Nanti muncul lagi di sini.` : 'Tidak ada soal yang perlu diulang.'),
  lanjutkan: (nama, n) => `Lanjutkan ${nama}, soal ${n}`,
  contoh: 'Contoh dulu', jawabannya: 'Jawabannya', cobaSendiri: 'Coba sendiri', caraLain: 'Cara lain',
  arti: 'Maksudnya apa?', tutupArti: 'Sudah paham', cari: 'Yang dicari:', cek: 'Cek', cara: 'Caranya', lanjut: 'Lanjut', hapus: 'Hapus angka', minus: 'Tanda minus', kurangi: 'Kurangi satu', tambahi: 'Tambah satu',
  benar: ['Pas', 'Benar', 'Mantap', 'Tepat'], beruntun: (n) => `${n} beruntun`, detik: (n) => `${n} detik`,
  soalKe: (a, b) => `Soal ${a} dari ${b}`, soal: 'Soal', nilai: 'Nilai', waktu: 'Waktu',
  lilinLatihan: (n, b) => `Nilaimu ${n}, ${b > 0 ? `naik ${b}` : b < 0 ? `turun ${-b}` : 'tetap'}`, lilinBagian: ['Awal', 'Tertinggi', 'Terendah', 'Akhir'],
  bacaLilin: 'Cara baca grafik lilin', bacaLilinIsi: 'Satu latihan jadi satu lilin. Tepat di percobaan pertama, nilaimu naik 1. Kalau tidak, turun 1. Badan lilin menunjukkan nilai awal dan akhir latihan. Garis tipisnya menunjukkan nilai tertinggi dan terendah. Lilin kosong berarti naik, lilin penuh berarti turun. Grafik harga saham dibaca dengan cara yang sama.',
  salah: { nilai: 'Belum pas. Lihat petunjuknya, lalu coba lagi.', kosong: 'Isi dulu jawabannya.', pilih: 'Pilih dulu salah satu.', urut: 'Yang itu belum boleh dihitung dulu.', hitung: 'Hitungannya belum pas.', suku: 'Dua itu tidak sejenis, jadi tidak bisa digabung.', jauh: 'Boleh saja, tapi x malah makin jauh dari sendirian. Coba yang lain.', pecahan: 'Ada yang tidak habis dibagi. Coba langkah lain dulu.' },
  habis: 'Ini caranya. Soal berikutnya pasti lebih gampang.',
  kemiringan: 'Kemiringan', titikMulai: 'Titik mulai', kananKiri: 'Kanan kiri (x)', atasBawah: 'Atas bawah (y)', geser: 'Geser jawabannya', merah: 'Bagian merah', hari4: 'Hari ke-4',
  cocok: 'cocok', belum: 'belum', ketukOp: 'Ketuk tanda yang dihitung lebih dulu', ketukSuku: 'Ketuk dua yang sejenis', dua: 'Lakukan ke dua sisi',
  jalur: 'Jalur hitung', jalurIsi: 'Isi kotaknya sampai garis akhir', jalurTanda: 'Mulai', jalurAkhir: 'Akhir',
  jalurSalah: ['Belum pas. Hitung lagi pelan-pelan.', 'Masih belum. Coba sekali lagi.'], jalurBocor: (t) => `Yang benar ${t}`,
  jalurHasil: (a, b) => `${a} dari ${b} kotak benar di percobaan pertama`, jalurLolos: 'Sampai garis akhir', jalurUlang: 'Sampai juga', jalurNaik: (n) => `Naik ke tingkat ${n}`, jalurTetap: 'Benar 8 dari 10 kotak untuk naik tingkat.',
  petunjuk: (n) => (n < 2 ? `Petunjuk ${n + 1} dari 3` : 'Lihat caranya'), olimSalah: 'Belum pas. Coba lagi, atau buka petunjuk.', olimHabis: 'Ini caranya. Baca pelan-pelan, lalu coba soal berikutnya.', olimHasil: (a, b) => `${a} dari ${b} soal selesai tanpa petunjuk`,
  selesai: ['Lumayan, terus latihan', 'Kerja bagus', 'Kamu jago'],
};
