// Semua kalimat mode remaja. Tiap soal punya:
// tanya = soalnya, cari = yang dicari, arti = soal yang sama dengan bahasa sehari-hari, cara = petunjuk langkah demi langkah, isi = teks di kiri dan kanan kotak isian.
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
};
export const TOPIK_NAMA = {
  kalibagi: ['Kali dan bagi', 'Tabel 6 sampai 9, KPK, FPB'],
  pecahan: ['Pecahan', 'Dari gambar sampai menghitung'],
  desimal: ['Desimal dan satuan', 'Angka di belakang koma'],
  waktu: ['Jam dan waktu', 'Baca jam dan kecepatan'],
  bangun: ['Luas dan keliling', 'Persegi, segitiga, balok'],
  uang: ['Uang dan belanja', 'Kembalian, harga, tabungan'],
  keuangan: ['Mengatur uang', 'Bunga, cicilan, paylater, gaji'],
  fungsi: ['Fungsi dan kuadrat', 'f(x), akar, titik puncak'],
  pangkat: ['Pangkat dan logaritma', 'Pangkat, akar, log'],
  barisan: ['Barisan dan deret', 'Pola, suku ke-n, jumlah'],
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
  kalibagi: ['Kali 6 sampai 9', 'Puluhan dan ratusan', 'Kali dua angka', 'Bagi dan sisa', 'KPK dan FPB'],
  pecahan: ['Kenal pecahan', 'Pecahan senilai', 'Samakan penyebut', 'Tambah dan kurang', 'Kali dan bagian'],
  desimal: ['Persepuluh, perseratus', 'Tambah dan kurang', 'Ubah satuan', 'Jadi persen', 'Kali desimal'],
  waktu: ['Baca jam', 'Berapa lama', 'Mulai dan selesai', 'Ubah satuan waktu', 'Jarak dan kecepatan'],
  bangun: ['Persegi panjang', 'Cari sisinya', 'Segitiga dan jajar genjang', 'Bentuk L', 'Isi balok'],
  uang: ['Kembalian', 'Total belanja', 'Harga satu barang', 'Untung dan diskon', 'Menabung'],
  keuangan: ['Bunga tabungan', 'Cicilan dan paylater', 'Diskon ganda dan pajak', 'Gaji dan anggaran', 'Bunga berbunga'],
  fungsi: ['Nilai fungsi', 'Fungsi di dalam fungsi', 'Akar kuadrat', 'Titik puncak', 'Diskriminan dan akar'],
  pangkat: ['Sifat pangkat', 'Nilai pangkat', 'Bentuk akar', 'Logaritma', 'Persamaan pangkat dan log'],
  barisan: ['Lanjutkan polanya', 'Suku ke-n', 'Jumlah deret', 'Barisan kali', 'Dari cerita'],
  trigono: ['Kenalan sin, cos, tan', 'Sudut istimewa', 'Cari panjang sisi', 'Sudut lebih dari 90°', 'Luas, cosinus, menara'],
  statistik: ['Berapa cara', 'Urutan penting', 'Urutan tidak penting', 'Peluang', 'Baca data'],
  jurus: ['Kali 5, 25, dan 11', 'Hampir bulat', 'Kuadrat dan tengahnya', 'Persen dibalik', 'Kira-kira saja'],
  cerdik: ['Paling tidak sekali', 'Dua dadu dan dua syarat', 'Ada info baru', 'Tepat satu', 'Bagi hadiah dan pintu'],
  harapan: ['Rata-rata main', 'Ikut atau jangan', 'Pasti atau untung-untungan', 'Titik impas', 'Lempar ulang dan asuransi'],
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
  }),
  kurangNegatif: ({ a, b }) => ({
    tanya: `${m(a)} − (−${b})`, cari: 'Hasilnya', besar: true,
    arti: `Tanda − (−${b}) dibaca "utang ${b} dihapus". Kalau utangmu dihapus, uangmu jadi bertambah.`,
    cara: [`Mengurangi angka negatif sama dengan menambah: ${m(a)} − (−${b}) jadi ${m(a)} + ${b}.`, `${m(a)} + ${b} = ${m(a + b)}`],
  }),
  tambahNegatif: ({ a, b }) => ({
    tanya: `${m(a)} + (−${b})`, cari: 'Hasilnya', besar: true,
    arti: `Tanda + (−${b}) dibaca "dapat utang ${b}". Kalau utangmu bertambah, uangmu jadi berkurang.`,
    cara: [`Menambah angka negatif sama dengan mengurangi: ${m(a)} + (−${b}) jadi ${m(a)} − ${b}.`, `${m(a)} − ${b} = ${m(a - b)}`],
  }),
  tandaTiga: ({ a, b, c }) => ({
    tanya: `${mk(a)} × ${mk(b)} × ${mk(c)}`, cari: 'Hasilnya', besar: true,
    arti: 'Kalikan dua angka pertama dulu, baru kalikan dengan angka ketiga. Hitung angkanya, lalu tentukan tandanya.',
    cara: ['Tanda sama, hasilnya positif. Tanda beda, hasilnya negatif.', `${mk(a)} × ${mk(b)} = ${m(a * b)}, lalu ${m(a * b)} × ${mk(c)} = ${m(a * b * c)}`],
  }),
  isiKosong: ({ a, h }) => ({
    tanya: `${m(a)} + ? = ${m(h)}`, cari: 'Angka yang hilang', besar: true,
    arti: `Kamu ada di ${m(a)} dan mau sampai ke ${m(h)}. Ditambah berapa? Kalau harus turun, jawabannya negatif.`,
    cara: [`Cari jaraknya: ${m(h)} − (${m(a)}).`, `${m(h)} + ${-a} = ${m(h - a)}`],
  }),
  tigaCampur: ({ a, b, c }) => ({
    tanya: `${m(a)} + ${b} − ${c}`, cari: 'Hasilnya', besar: true,
    arti: `Mulai dari ${m(a)}. Naik ${b}, lalu turun ${c}. Berhenti di angka berapa?`,
    cara: [`Kerjakan dari kiri: ${m(a)} + ${b} = ${m(a + b)}.`, `${m(a + b)} − ${c} = ${m(a + b - c)}`],
  }),
  tanda: ({ a, op, b, h }) => ({
    tanya: `${mk(a)} ${op} ${mk(b)}`, cari: 'Hasilnya', besar: true,
    arti: `Hitung dulu ${Math.abs(a)} ${op} ${Math.abs(b)} seperti biasa. Setelah itu tentukan tandanya, positif atau negatif.`,
    cara: ['Tanda sama, hasilnya positif. Tanda beda, hasilnya negatif.', `${Math.abs(a)} ${op} ${Math.abs(b)} = ${Math.abs(h)}. Tandanya ${a * b > 0 ? 'sama, jadi positif' : 'beda, jadi negatif'}: ${m(h)}`],
  }),
  beda: ({ a, b, v }) => ({
    ...[
      { tanya: `Suhu di kota A ${a}°. Suhu di kota B ${m(b)}°.`, cari: 'Selisih suhunya', isi: [['', '°']] },
      { tanya: `Burung terbang ${a} m di atas laut. Ikan berenang di ${m(b)} m.`, cari: 'Jarak burung ke ikan', isi: [['', 'm']] },
      { tanya: `Skor tim A ${a}. Skor tim B ${m(b)}.`, cari: 'Selisih skornya' },
    ][v],
    arti: `Berapa jaraknya dari ${m(b)} sampai ${a}? Hitung lewat nol.`,
    cara: [`Dari ${m(b)} ke 0 ada ${-b}. Dari 0 ke ${a} ada ${a}.`, `${-b} + ${a} = ${a - b}`],
  }),
  duaKurang: ({ a, b }) => ({
    tanya: `${m(a)} − ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Kamu punya utang ${-a}, lalu berutang ${b} lagi. Berapa totalnya? Utang ditulis dengan tanda minus.`,
    cara: ['Dari angka negatif, dikurangi lagi. Jadinya makin jauh di bawah nol.', `${-a} + ${b} = ${-a + b}, jadi jawabannya ${m(a - b)}`],
  }),
  urutan: ({ t }) => ({
    tanya: tulisUrut(t), cari: 'Hasilnya', besar: true,
    arti: `Hitungan ini tidak selalu dari kiri. Ketuk tanda yang harus dihitung lebih dulu, lalu ulangi sampai tinggal satu angka.`,
    cara: ['Urutannya: isi kurung, pangkat, kali dan bagi, baru tambah dan kurang. Kalau setara, mulai dari kiri.', t.includes('(') ? 'Mulai dari yang ada di dalam kurung.' : t.includes('²') ? `Mulai dari pangkat dua. Contoh: ${t[t.indexOf('²') - 1]}² artinya ${t[t.indexOf('²') - 1]} × ${t[t.indexOf('²') - 1]}.` : 'Mulai dari kali atau bagi.'],
  }),
  persen: ({ p, T }) => ({
    tanya: `${p}% dari ${rp(T)}`, cari: 'Berapa rupiah', besar: true,
    arti: `Persen artinya "dari setiap 100". Bayangkan ${rp(T)} dibagi jadi 100 bagian sama besar. Ambil ${p} bagian.`,
    cara: [awalPersen(p, rp(T), rp(T / 10)), `${rp(T)} × ${p} ÷ 100 = ${rp(T * p / 100)}`],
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
  }),
  berapaPersen: ({ p, T, S, v }) => ({
    ...[
      { tanya: `Uangmu Rp${T} ribu. Dipakai Rp${S} ribu.`, cari: 'Berapa persen yang dipakai' },
      { tanya: `Dari ${T} soal, kamu benar ${S}.`, cari: 'Berapa persen yang benar' },
      { tanya: `Dari ${T} porsi, sudah laku ${S}.`, cari: 'Berapa persen yang laku' },
    ][v], isi: [['', '%']],
    arti: `Kalau ${T} dianggap 100%, maka ${S} itu berapa persennya?`,
    cara: [`Bagi bagiannya dengan semuanya, lalu kali 100: ${S} ÷ ${T} × 100.`, `${S * 100} ÷ ${T} = ${p}, jadi ${p}%`],
  }),
  diskon: ({ p, T, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(T)}. Ada diskon ${p}%.`, cari: 'Yang kamu bayar',
    arti: `Diskon ${p}% artinya harganya dipotong ${p} dari setiap 100. Geser sampai tersisa uang yang harus kamu bayar.`,
    cara: [`Dipotong ${p}%, berarti kamu membayar ${100 - p}%.`, `${rp(T)} × ${100 - p} ÷ 100 = ${rp(T * (100 - p) / 100)}`],
  }),
  naikPersen: ({ p, T, v }) => ({
    tanya: [`Harga tiket Rp${T} ribu naik ${p}%.`, `Uang jajan Rp${T} ribu ditambah ${p}%.`, `Ongkos travel Rp${T} ribu naik ${p}% saat libur.`][v], cari: ['Harga yang baru', 'Uang jajan yang baru', 'Ongkos yang baru'][v], isi: [['Rp', '.000']],
    arti: `Cari dulu ${p}% dari ${T} ribu. Setelah itu tambahkan ke ${T} ribu.`,
    cara: [`${p}% dari ${T} = ${T * p / 100}.`, `${T} + ${T * p / 100} = ${T * (100 + p) / 100}, jadi ${rp(T * (100 + p) * 10)}`],
  }),
  bagiUang: ({ a, b, k, v }) => { const [x, y] = [['Sari', 'Budi'], ['Made', 'Ayu'], ['Ucok', 'Dewi'], ['Rani', 'Joko']][v]; return {
    tanya: `Uang Rp${(a + b) * k} ribu dibagi untuk ${x} dan ${y}, ${a} : ${b}.`, cari: `Bagian ${x}`, isi: [['Rp', '.000']],
    arti: `Uangnya dibagi jadi beberapa bagian sama besar. ${x} dapat ${a} bagian, ${y} dapat ${b} bagian.`,
    cara: [`Semuanya ${a} + ${b} = ${a + b} bagian. Satu bagian = ${(a + b) * k} ÷ ${a + b} = ${k} ribu.`, `${x}: ${a} × ${k} = ${a * k} ribu`],
  }; },
  skala: ({ k, n, v }) => ({
    tanya: v ? `Di peta, 1 cm berarti ${k} km. Jarak aslinya ${k * n} km.` : `Di peta, 1 cm berarti ${k} km. Jarak di peta ${n} cm.`, cari: v ? 'Jarak di peta' : 'Jarak aslinya', isi: [['', v ? 'cm' : 'km']],
    arti: `Peta itu gambar kecil dari tempat asli. Setiap 1 cm di gambar sama dengan ${k} km di tempat aslinya.`,
    cara: [v ? `Berapa kali ${k} km supaya jadi ${k * n} km?` : `Ada ${n} buah 1 cm, dan tiap 1 cm itu ${k} km.`, v ? `${k * n} ÷ ${k} = ${n} cm` : `${n} × ${k} = ${k * n} km`],
  }),
  rasio: ({ a, b, k, v }) => { const [x, y] = CAMPURAN[v]; return {
    tanya: `Campuran ${x} dan ${y} ${a} : ${b}. Totalnya ${(a + b) * k} ${CAMPURAN[v][2]}.`, cari: `Banyak ${x}`,
    arti: `${a} : ${b} artinya setiap ${a} bagian ${x} ditemani ${b} bagian ${y}. Semua bagian sama besar.`,
    cara: [`Semuanya ada ${a} + ${b} = ${a + b} bagian. Satu bagian = ${(a + b) * k} ÷ ${a + b} = ${k} ${CAMPURAN[v][2]}.`, `Bagian ${x}: ${a} × ${k} = ${a * k} ${CAMPURAN[v][2]}`],
  }; },
  hargaAwal: ({ p, S, T, v }) => ({
    tanya: `Setelah diskon ${p}%, harga ${BARANG[v]} jadi ${rp(S * 1000)}.`, cari: 'Harga sebelum diskon', isi: [['Rp', '.000']],
    arti: `${rp(S * 1000)} itu harga yang sudah dipotong. Cari harga aslinya sebelum dipotong ${p}%.`,
    cara: [`Yang dibayar itu ${100 - p}% dari harga awal. Jadi ${100 - p}% = ${rp(S * 1000)}.`, `${rp(S * 1000)} ÷ ${100 - p} × 100 = ${rp(T * 1000)}`],
  }),
  untung: ({ p, T, S, v }) => ({
    tanya: `Beli ${['sepatu', 'mainan', 'jaket'][v]} Rp${T} ribu, dijual lagi Rp${S} ribu.`, cari: 'Untungnya berapa persen', isi: [['', '%']],
    arti: 'Untung itu harga jual dikurangi harga beli. Setelah itu bandingkan untungnya dengan harga beli.',
    cara: [`Untungnya ${S} − ${T} = ${S - T} ribu.`, `${S - T} ÷ ${T} × 100 = ${p}, jadi ${p}%`],
  }),
  suku: () => ({
    tanya: 'Buat jadi sependek mungkin.', cari: 'Bentuk paling pendek',
    arti: 'Anggap x itu gelas, y itu piring, dan angka biasa itu uang. Gelas hanya bisa dijumlahkan dengan gelas. Ketuk dua yang sejenis untuk menggabungkannya.',
    cara: ['Yang ada x digabung dengan yang ada x. Angka biasa digabung dengan angka biasa. Perhatikan tanda minusnya.', 'Contoh: 3x + 2x = 5x. Sama seperti 3 gelas + 2 gelas = 5 gelas.'],
  }),
  gantiX: ({ a, b, x }) => ({
    tanya: `x = ${x}. Berapa ${tulisSisi(a, b)}?`, cari: `Nilai ${tulisSisi(a, b)}`,
    arti: `x cuma nama untuk sebuah angka. Di sini x itu ${x}. ${a}x artinya ${a} dikali x.`,
    cara: [`Ganti x dengan ${x}: ${a} × ${x} ${tambah(b)}.`, `${a * x} ${tambah(b)} = ${m(a * x + b)}`],
  }),
  gantiKurung: ({ a, b, x }) => ({
    tanya: `x = ${x}. Berapa ${a}(x ${tambah(b)})?`, cari: `Nilai ${a}(x ${tambah(b)})`,
    arti: `Di sini x itu ${x}. Hitung yang di dalam kurung dulu, lalu kalikan ${a}.`,
    cara: [`Isi kurungnya: ${x} ${tambah(b)} = ${x + b}.`, `${a} × ${x + b} = ${a * (x + b)}`],
  }),
  gantiKuadrat: ({ b, x }) => ({
    tanya: `x = ${x}. Berapa x² ${tambah(b)}?`, cari: `Nilai x² ${tambah(b)}`,
    arti: `x² artinya x dikali x. Di sini x itu ${x}, jadi hitung ${x} × ${x} dulu.`,
    cara: [`x² = ${x} × ${x} = ${x * x}.`, `${x * x} ${tambah(b)} = ${m(x * x + b)}`],
  }),
  gantiXY: ({ a, b, x, y }) => ({
    tanya: `x = ${x} dan y = ${y}. Berapa ${a}x + ${b}y?`, cari: `Nilai ${a}x + ${b}y`,
    arti: `Harga satu gelas (x) itu ${x}, harga satu piring (y) itu ${y}. Beli ${a} gelas dan ${b} piring, totalnya berapa?`,
    cara: [`${a} × ${x} = ${a * x} dan ${b} × ${y} = ${b * y}.`, `${a * x} + ${b * y} = ${a * x + b * y}`],
  }),
  kurung: ({ a, b }) => ({
    tanya: `${a}(x ${tambah(b)})`, cari: 'Bentuk tanpa kurung', besar: true, isi: [['', b < 0 ? 'x −' : 'x +'], ['', '']],
    arti: b < 0 ? `Ada ${a} kantong. Tiap kantong isinya 1 x, tapi kurang ${-b} permen. Kalau semua dibuka, ada berapa x dan kurang berapa permen?` : `Bayangkan ${a} kantong. Tiap kantong isinya 1 x dan ${b} permen. Semua kantong dibuka. Ada berapa x dan berapa permen?`,
    cara: [`Angka di depan kurung mengalikan semua yang ada di dalam: ${a} × x dan ${a} × ${Math.abs(b)}.`, tulisSisi(a, a * b)],
  }),
  kurungDalam: ({ a, k, b }) => ({
    tanya: `${a}(${k}x ${tambah(b)})`, cari: 'Bentuk tanpa kurung', besar: true, isi: [['', b < 0 ? 'x −' : 'x +'], ['', '']],
    arti: `Ada ${a} kantong yang isinya sama: ${k}x ${tambah(b)}. Buka semuanya, lalu hitung ada berapa x dan berapa angkanya.`,
    cara: [`Kalikan ${a} ke semua isi kurung: ${a} × ${k}x dan ${a} × ${Math.abs(b)}.`, tulisSisi(a * k, a * b)],
  }),
  faktor: ({ a, b }) => ({
    tanya: `${a}x + ${a * b} = ${a}(x + ?)`, cari: 'Angka yang hilang', besar: true,
    arti: `Ini kebalikan membuka kurung. ${a}x dan ${a * b} dimasukkan lagi ke ${a} kantong yang isinya sama.`,
    cara: [`Berapa kali ${a} supaya jadi ${a * b}?`, `${a * b} ÷ ${a} = ${b}`],
  }),
  kurungKurang: ({ a, b, c }) => ({
    tanya: `${a}(x + ${b}) − ${c}x`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Buka dulu ${a} kantong yang isinya 1 x dan ${b} permen. Setelah itu ambil ${c} x. Sisanya apa?`,
    cara: [`Buka kurungnya: ${a}x + ${a * b} − ${c}x.`, `${a}x − ${c}x = ${a - c}x, jadi ${a - c}x + ${a * b}`],
  }),
  kurungDua: ({ a, b, c, d }) => ({
    tanya: `${a}(x + ${b}) + ${c}(x + ${d})`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: 'Ada dua macam kantong. Buka semuanya, lalu kumpulkan x dengan x dan angka dengan angka.',
    cara: [`Buka semua kurungnya: ${a}x + ${a * b} + ${c}x + ${c * d}.`, `${a + c}x + ${a * b + c * d}`],
  }),
  kurungTambah: ({ a, b, c }) => ({
    tanya: `${a}(x + ${b}) + ${c}x`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Buka dulu ${a} kantong yang isinya 1 x dan ${b} permen. Setelah itu tambah ${c} x lagi, lalu gabungkan semua x.`,
    cara: [`Buka kurungnya: ${a}x + ${a * b} + ${c}x.`, `${a}x + ${c}x = ${a + c}x, jadi ${a + c}x + ${a * b}`],
  }),
  persamaan: ({ a, b, c, d, x }) => ({
    tanya: 'Timbangan ini seimbang. Buat x sendirian.', cari: 'Nilai x',
    arti: `Kiri dan kanan sama berat. Apa pun yang kamu lakukan di kiri, lakukan juga di kanan supaya tetap seimbang. Berhenti saat tinggal satu x.`,
    cara: [c ? `x ada di dua sisi. Kurangi dua sisi dengan ${kx(c)} supaya x tinggal di kiri.` : b ? `Hilangkan dulu ${m(b)} di kiri. Lakukan kebalikannya: ${b > 0 ? 'kurangi' : 'tambah'} ${Math.abs(b)}.` : `Bagi dua sisi dengan ${a}.`,
      b || c ? `${c ? `Setelah itu ${b > 0 ? 'kurangi' : 'tambah'} dua sisi dengan ${Math.abs(b)}. ` : ''}${a - c > 1 ? `Sekarang tinggal ${a - c}x = ${d - b}. Bagi dua sisi dengan ${a - c}. ` : ''}x = ${x}` : `${d} ÷ ${a} = ${x}, jadi x = ${x}`],
  }),
  tebakAngka: ({ a, b, d, x }) => ({
    tanya: `Aku punya satu angka rahasia. ${[a > 1 && `Dikali ${a}`, b && `${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)}`].filter(Boolean).join(', lalu ').replace(/^d/, 'D')}. Hasilnya ${m(d)}.`, cari: 'Angka rahasianya, x',
    arti: `Angka rahasia itu diberi nama x. Kalimat tadi ditulis ${tulisSisi(a, b)} = ${m(d)}. Buat x sendirian untuk membukanya.`,
    cara: [b ? `Batalkan yang terakhir dulu: ${b > 0 ? 'kurangi' : 'tambah'} dua sisi dengan ${Math.abs(b)}.` : `Batalkan kalinya: bagi dua sisi dengan ${a}.`, `${a > 1 && b ? `${a}x = ${d - b}. Bagi dua sisi dengan ${a}. ` : ''}x = ${x}`],
  }),
  belanja: ({ a, b, d, x, v }) => { const [barang, lain] = BELANJA[v]; return {
    tanya: `Kamu beli ${a} ${barang}. ${lain} Rp${b} ribu. Total Rp${d} ribu.`, cari: `Harga satu ${barang}, x ribu`,
    arti: `x itu harga satu ${barang}. Harga ${a} ${barang} ditambah ${b} ribu sama dengan ${d} ribu. Makanya ditulis ${a}x + ${b} = ${d}.`,
    cara: [`Buang dulu yang bukan harga ${barang}: kurangi dua sisi dengan ${b}.`, `${a}x = ${d - b}. Bagi dua sisi dengan ${a}, jadi x = ${x}`],
  }; },
  titik: ({ x, y }) => ({
    tanya: `Taruh lampion di titik (${m(x)}, ${m(y)}).`, cari: 'Letak titiknya',
    arti: 'Angka pertama itu arah kanan atau kiri. Angka kedua itu arah atas atau bawah. Selalu mulai dari tengah, titik (0, 0).',
    cara: ['Angka pertama: plus ke kanan, minus ke kiri. Angka kedua: plus ke atas, minus ke bawah.', `Dari tengah, ${arah(x, 'kanan', 'kiri')}, lalu ${arah(y, 'atas', 'bawah')}.`],
  }),
  geserTitik: ({ x, y, dx, dy }) => ({
    tanya: `Bintang digeser ${arah(dx, 'kanan', 'kiri')}, lalu ${arah(dy, 'atas', 'bawah')}.`, cari: 'Tempat bintang yang baru',
    arti: 'Mulai dari bintang di gambar, bukan dari tengah. Hitung kotaknya satu-satu, lalu taruh lampion di tempat akhirnya.',
    cara: [`Bintangnya ada di (${m(x)}, ${m(y)}). Angka pertama berubah ${m(dx)}, angka kedua berubah ${m(dy)}.`, `Tempat barunya (${m(x + dx)}, ${m(y + dy)})`],
  }),
  cermin: ({ x, y, tegak }) => ({
    tanya: `Garis ${tegak ? 'tegak' : 'datar'} di tengah jadi cermin. Di mana bayangan bintangnya?`, cari: 'Letak bayangannya',
    arti: `Bayangan ada di seberang cermin dengan jarak yang sama. ${tegak ? 'Kiri jadi kanan, kanan jadi kiri.' : 'Atas jadi bawah, bawah jadi atas.'}`,
    cara: [`Jarak bintang ke cermin ${Math.abs(tegak ? x : y)} kotak. Bayangannya juga ${Math.abs(tegak ? x : y)} kotak, tapi di seberang.`, `(${m(x)}, ${m(y)}) jadi (${m(tegak ? -x : x)}, ${m(tegak ? y : -y)})`],
  }),
  miringLewat: ({ m: g, c, x, y }) => ({
    tanya: `Buat garis dengan kemiringan ${m(g)} yang lewat bintang.`, cari: 'Kemiringan dan titik mulai',
    arti: `Kemiringan ${m(g)} artinya tiap maju 1 ke kanan, garisnya ${g > 0 ? 'naik' : 'turun'} ${Math.abs(g)}. Atur itu dulu, lalu geser titik mulainya sampai kena bintang.`,
    cara: [`Kemiringannya sudah diketahui: ${m(g)}. Bintangnya di (${m(x)}, ${m(y)}).`, `Titik mulai ${m(c)}: ${tulisGaris([g, c])}`],
  }),
  garis: ({ m: g, c, p, q }) => ({
    tanya: 'Atur garisnya supaya lewat dua bintang.', cari: 'Kemiringan dan titik mulai',
    arti: 'Kemiringan itu seberapa naik garisnya tiap maju 1 langkah ke kanan. Titik mulai itu tempat garis memotong garis tegak di tengah.',
    cara: [`Dari bintang kiri ke bintang kanan: maju ${q[0] - p[0]}, ${q[1] > p[1] ? 'naik' : 'turun'} ${Math.abs(q[1] - p[1])}. Jadi tiap maju 1, ${g > 0 ? 'naik' : 'turun'} ${Math.abs(g)}.`, `Kemiringan ${m(g)}, titik mulai ${m(c)}: ${tulisGaris([g, c])}`],
  }),
  tarif: ({ m: g, c, v }) => ({
    tanya: perubahan(v, c, Math.abs(g)), cari: 'Garis yang cocok',
    arti: `Ke kanan itu waktu, ke atas itu banyaknya. Di waktu 0 ada berapa? Lalu tiap maju 1, ${g > 0 ? 'naik' : 'turun'} berapa?`,
    cara: [`Titik mulai = banyaknya di waktu 0, yaitu ${c}.`, `Kemiringan = perubahan tiap maju 1, yaitu ${m(g)}. Jadi ${tulisGaris([g, c])}`],
  }),
  tarifHitung: ({ m: g, c, n, v }) => ({
    tanya: `${perubahan(v, c, Math.abs(g))} Berapa setelah ${n} ${v === 1 || v === 2 ? 'minggu' : 'jam'}?`, cari: ['Total bayarnya', 'Isi tabungannya', 'Tinggi tanamannya', 'Tinggi lilinnya', 'Sisa airnya', 'Sisa baterainya'][v], isi: [v < 2 ? ['Rp', '.000'] : ['', ['cm', 'cm', 'liter', '%'][v - 2]]],
    arti: `Mulainya ${c}. Setiap kali ${g > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(g)}, dan itu terjadi ${n} kali.`,
    cara: [`Perubahannya ${Math.abs(g)} × ${n} = ${Math.abs(g) * n}.`, `${c} ${tambah(g * n)} = ${c + g * n}`],
  }),
  duaRumus: ({ m: g, c, n, d, x, y }) => ({
    tanya: `Cari titik yang cocok untuk dua rumus: ${tulisGaris([g, c])} dan ${tulisGaris([n, d])}`, cari: 'Satu titik (x, y)',
    arti: 'Tiap rumus punya banyak titik yang cocok. Cari satu titik yang cocok untuk keduanya. Tanda di bawah gambar memberi tahu rumus mana yang sudah cocok.',
    cara: [`Nilai y harus sama, jadi ${tulisSisi(g, c)} = ${tulisSisi(n, d)}. Cari x dari situ.`, `x = ${m(x)}, lalu y = ${m(y)}`],
  }),
  sudut: ({ a, b }) => ({
    tanya: `Dua sudut segitiga besarnya ${a}° dan ${b}°.`, cari: 'Sudut ketiga', isi: [['', '°']],
    arti: 'Semua segitiga punya tiga sudut. Kalau ketiganya dijumlahkan, hasilnya selalu 180°.',
    cara: [`Jumlahkan yang sudah ada: ${a} + ${b} = ${a + b}.`, `180 − ${a + b} = ${180 - a - b}`],
  }),
  sudutLurus: ({ a }) => ({
    tanya: `Garis lurus dibagi dua sudut. Salah satunya ${a}°.`, cari: 'Sudut yang satunya', isi: [['', '°']],
    arti: 'Sudut di sepanjang garis lurus kalau dijumlahkan selalu 180°, setengah putaran.',
    cara: ['Dua sudutnya berjumlah 180°.', `180 − ${a} = ${180 - a}`],
  }),
  samaKaki: ({ p }) => ({
    tanya: `Segitiga ini kiri dan kanannya sama. Sudut atasnya ${p}°.`, cari: 'Sudut kiri bawah', isi: [['', '°']],
    arti: 'Karena kiri dan kanan sama, dua sudut di bawah juga sama besar. Jumlah ketiga sudut tetap 180°.',
    cara: [`Sisa untuk dua sudut bawah: 180 − ${p} = ${180 - p}.`, `${180 - p} ÷ 2 = ${(180 - p) / 2}`],
  }),
  segiempat: ({ a, b, c }) => ({
    tanya: `Tiga sudut segi empat: ${a}°, ${b}°, ${c}°.`, cari: 'Sudut keempat', isi: [['', '°']],
    arti: 'Segi empat bisa dipotong jadi dua segitiga. Jadi jumlah keempat sudutnya 180° + 180° = 360°.',
    cara: [`Jumlahkan yang sudah ada: ${a} + ${b} + ${c} = ${a + b + c}.`, `360 − ${a + b + c} = ${360 - a - b - c}`],
  }),
  luasKotak: ({ A, B }) => ({
    tanya: `Dari tiap sisi dibuat kotak. Luas kotak tegak ${A}, kotak datar ${B}.`, cari: 'Luas kotak di sisi miring',
    arti: 'Di segitiga siku-siku, luas dua kotak kecil kalau digabung pas sama dengan luas kotak di sisi miring.',
    cara: ['Luas kotak tegak + luas kotak datar = luas kotak miring.', `${A} + ${B} = ${A + B}`],
  }),
  luasKotakTegak: ({ C, B }) => ({
    tanya: `Dari tiap sisi dibuat kotak. Luas kotak miring ${C}, kotak datar ${B}.`, cari: 'Luas kotak di sisi tegak',
    arti: 'Kotak di sisi miring itu gabungan dua kotak lainnya. Salah satunya sudah diketahui, jadi cari sisanya.',
    cara: ['Luas kotak miring − luas kotak datar = luas kotak tegak.', `${C} − ${B} = ${C - B}`],
  }),
  keliling: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Keliling segitiganya',
    arti: 'Keliling itu panjang ketiga sisi dijumlahkan, seperti berjalan mengitari pinggirnya. Cari dulu sisi miringnya.',
    cara: [`${a}² + ${b}² = ${c * c}, jadi sisi miringnya ${c}.`, `${a} + ${b} + ${c} = ${a + b + c}`],
  }),
  luas: ({ a, b }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Luas segitiganya',
    arti: `Bayangkan persegi panjang ${a} × ${b}. Segitiga ini pas setengahnya.`,
    cara: [`Luas persegi panjangnya ${a} × ${b} = ${a * b}.`, `${a * b} ÷ 2 = ${a * b / 2}`],
  }),
  miringPelan: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Sisi miring, dua langkah', isi: [[`${a}² + ${b}² =`, ''], ['Miring =', '']],
    arti: `${phy} Kuadrat artinya dikali dirinya sendiri, misalnya ${a}² = ${a} × ${a}.`,
    cara: [`${a} × ${a} = ${a * a} dan ${b} × ${b} = ${b * b}. Jumlahkan.`, `Jumlahnya ${c * c}. Angka yang dikali dirinya sendiri jadi ${c * c} adalah ${c}.`],
  }),
  miring: ({ a, b, c }) => ({
    tanya: `Sisi tegak ${a}, sisi datar ${b}.`, cari: 'Panjang sisi miring', arti: phy,
    cara: [`${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}.`, `${c} × ${c} = ${c * c}, jadi sisi miringnya ${c}`],
  }),
  tegak: ({ a, b, c }) => ({
    tanya: `Sisi miring ${c}, sisi datar ${b}.`, cari: 'Panjang sisi tegak', arti: `${phy} Kali ini sisi miringnya sudah diketahui, jadi kerjakan mundur dengan mengurangi.`,
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi sisi tegaknya ${a}`],
  }),
  ceritaTegak: ({ a, b, c, v }) => ({
    ...[
      { tanya: `Tangga ${c} dm bersandar. Kakinya ${b} dm dari tembok.`, cari: 'Tinggi ujung tangga', isi: [['', 'dm']] },
      { tanya: `Layangan tepat di atas pohon. Talinya ${c} m, pohonnya ${b} m darimu.`, cari: 'Tinggi layangan dari tanah', isi: [['', 'm']] },
      { tanya: `Perosotan panjangnya ${c} dm. Ujung bawahnya ${b} dm dari tiang.`, cari: 'Tinggi perosotan', isi: [['', 'dm']] },
    ][v],
    arti: `${['Tangga, lantai, dan tembok', 'Tali, tanah, dan garis tegak ke layangan', 'Perosotan, tanah, dan tiang'][v]} membentuk segitiga siku-siku. Yang dicari sisi tegaknya.`,
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi jawabannya ${a}`],
  }),
  ceritaMiring: ({ a, b, c, v }) => ({
    ...[
      { tanya: `Kamu jalan ${b} m ke timur, lalu ${a} m ke utara.`, cari: 'Jarak lurus dari awal ke akhir', isi: [['', 'm']] },
      { tanya: `Layar lebarnya ${b} cm, tingginya ${a} cm.`, cari: 'Panjang garis miringnya', isi: [['', 'cm']] },
      { tanya: `Tiang ${a} m diikat tali ke tanah, ${b} m dari kakinya.`, cari: 'Panjang talinya', isi: [['', 'm']] },
    ][v],
    arti: `${['Dua jalan tadi dan jalan lurusnya', 'Lebar, tinggi, dan garis miring layar', 'Tiang, tanah, dan tali'][v]} membentuk segitiga siku-siku. Yang dicari sisi miringnya.`,
    cara: [`${b}² + ${a}² = ${b * b} + ${a * a} = ${c * c}.`, `${c} × ${c} = ${c * c}, jadi jawabannya ${c}`],
  }),
  hemat: ({ a, b, c, v }) => ({
    tanya: `${['Lapangan', 'Kebun', 'Taman'][v]} ${b} m × ${a} m. Kamu jalan miring dari pojok ke pojok.`, cari: 'Hemat berapa meter', isi: [['', 'm']],
    arti: 'Bandingkan dua jalan: menyusuri dua sisi pinggir, atau lurus lewat tengah. Selisihnya itu yang kamu hemat.',
    cara: [`Lewat pinggir ${b} + ${a} = ${a + b} m. Lewat tengah: ${b}² + ${a}² = ${c * c}, jadi ${c} m.`, `${a + b} − ${c} = ${a + b - c}`],
  }),
  peluang: ({ k, n }) => ({
    tanya: `Buat peluang kena merah jadi ${k}/${n}.`, cari: 'Banyak bagian merah',
    arti: `Roda diputar sekali. ${k}/${n} artinya ada ${k} bagian merah dari ${n} bagian yang sama besar.`,
    cara: ['Peluang = bagian merah dibagi semua bagian.', `Rodanya punya ${n} bagian, jadi warnai ${k}.`],
  }),
  bukanMerah: ({ k, n }) => ({
    tanya: `Buat peluang TIDAK kena merah jadi ${k}/${n}.`, cari: 'Banyak bagian merah',
    arti: `${k}/${n} itu bagian yang tetap putih. Sisanya yang kamu warnai merah.`,
    cara: [`Yang putih ${k} dari ${n} bagian.`, `${n} − ${k} = ${n - k}, jadi warnai ${n - k}.`],
  }),
  pecahanSama: ({ p, q, n, m: g }) => ({
    tanya: `${p}/${q} = ?/${n}`, cari: 'Angka yang hilang', besar: true,
    arti: `Dua pecahan ini sama besar. Kue yang dipotong ${n}, harus diambil berapa potong supaya sama dengan ${p} dari ${q}?`,
    cara: [`${q} dikali ${g} jadi ${n}. Atasnya juga dikali ${g}.`, `${p} × ${g} = ${p * g}`],
  }),
  harapan: ({ p, q, n, m: g, v }) => ({
    ...[
      { tanya: `Peluang menang ${p}/${q}. Kamu main ${n} kali.`, cari: 'Kira-kira menang berapa kali' },
      { tanya: `Peluang hujan ${p}/${q} tiap hari. Dihitung selama ${n} hari.`, cari: 'Kira-kira berapa hari hujan' },
      { tanya: `Peluang bola masuk ${p}/${q}. Kamu menendang ${n} kali.`, cari: 'Kira-kira masuk berapa kali' },
    ][v],
    arti: v === 1 ? `${p}/${q} artinya dari setiap ${q} hari, kira-kira ${p} hari hujan. Kalau ${n} hari, berapa hari hujan?` : `${p}/${q} artinya dari setiap ${q} kali, kira-kira terjadi ${p} kali. Kalau ${n} kali, jadinya berapa?`,
    cara: [`${n} itu ada ${g} kelompok berisi ${q}.`, `${g} × ${p} = ${g * p}`],
  }),
  peluangSama: ({ p, q, n, k, m: g }) => ({
    tanya: `Buat peluang kena merah jadi ${p}/${q}.`, cari: 'Banyak bagian merah',
    arti: `Rodanya punya ${n} bagian. Dari setiap ${q} bagian, ${p} harus merah.`,
    cara: [`${n} bagian itu ${g} kali ${q}. Jadi pembilangnya juga dikali ${g}.`, `${p}/${q} = ${k}/${n}, jadi warnai ${k}.`],
  }),
  peluangPersen: ({ p, n, k }) => ({
    tanya: `Buat peluang kena merah jadi ${p}%.`, cari: 'Banyak bagian merah',
    arti: `${p}% artinya kalau roda diputar 100 kali, kira-kira ${p} kali kena merah. Rodanya punya ${n} bagian.`,
    cara: [`Satu bagian = 100% ÷ ${n} = ${100 / n}%.`, `${p} ÷ ${100 / n} = ${k}, jadi warnai ${k}.`],
  }),
  rataRata: ({ x, m: g, z, v }) => ({
    tanya: `Tiga hari ${['terjual', 'kamu membaca', 'kamu berlari'][v]} ${x.join(', ')} ${['porsi', 'halaman', 'putaran'][v]}. Rata-rata 4 hari harus ${g}.`, cari: `Banyaknya di hari ke-4`,
    arti: `Rata-rata ${g} artinya: kalau semuanya dikumpulkan lalu dibagi rata ke 4 hari, tiap hari dapat ${g}.`,
    cara: [`Supaya rata-ratanya ${g}, totalnya harus 4 × ${g} = ${4 * g}.`, `${4 * g} − ${4 * g - z} = ${z}`],
  }),
  median: ({ x }) => { const u = [...x].sort((a, b) => a - b); return {
    tanya: x.join(', '), cari: 'Mediannya', besar: true,
    arti: 'Median itu angka yang ada di tengah setelah semua diurutkan dari yang paling kecil.',
    cara: [`Urutkan dulu: ${u.join(', ')}.`, `Yang di tengah ${u[2]}`],
  }; },
  rataHitung: ({ x }) => { const j = x.reduce((a, b) => a + b); return {
    tanya: x.join(', '), cari: 'Rata-ratanya', besar: true,
    arti: 'Kumpulkan semuanya, lalu bagi sama rata. Tiap bagian dapat berapa?',
    cara: [`Jumlahkan: ${x.join(' + ')} = ${j}.`, `Ada 4 angka: ${j} ÷ 4 = ${j / 4}`],
  }; },
  nilaiPerlu: ({ n, m: g, z, h }) => ({
    tanya: `Rata-rata ${n} ulanganmu ${g}. Setelah 1 ulangan lagi, kamu mau rata-ratanya jadi ${h}.`, cari: 'Nilai ulangan berikutnya',
    arti: `Dengan satu ulangan lagi, totalnya harus cukup supaya ${n + 1} ulangan rata-ratanya ${h}.`,
    cara: [`Total yang dibutuhkan: ${n + 1} × ${h} = ${(n + 1) * h}. Total sekarang: ${n} × ${g} = ${n * g}.`, `${(n + 1) * h} − ${n * g} = ${z}`],
  }),
  rataGabung: ({ n, m: g, k, o }) => ({
    tanya: `${n} anak rata-rata punya ${g} kelereng. ${k} anak lain rata-rata punya ${o}.`, cari: 'Rata-rata semuanya',
    arti: `Kumpulkan semua kelereng dari ${n + k} anak, lalu bagi rata.`,
    cara: [`${n} × ${g} + ${k} × ${o} = ${n * g + k * o} kelereng.`, `${n * g + k * o} ÷ ${n + k} = ${(n * g + k * o) / (n + k)}`],
  }),
  rataBaru: ({ n, m: g, z, h }) => ({
    tanya: `Rata-rata ${n} ulanganmu ${g}. Ulangan berikutnya dapat ${z}.`, cari: `Rata-rata ${n + 1} ulangan`,
    arti: `Kumpulkan semua nilainya dulu, tambah nilai yang baru, lalu bagi rata ke ${n + 1} ulangan.`,
    cara: [`Total nilai lama: ${n} × ${g} = ${n * g}. Tambah ${z} jadi ${n * g + z}.`, `${n * g + z} ÷ ${n + 1} = ${h}`],
  }),
};

export const R = {
  pilih: 'Mau latihan apa?',
  campur: 'Latihan campur', campurIsi: 'Topik diacak, soal yang pernah salah muncul lagi', campurKunci: 'Selesaikan 2 level dulu',
  campurHasil: (a, b) => `${a} dari ${b} soal benar di percobaan pertama`, campurSisa: (n) => (n ? `${n} soal masih perlu diulang. Nanti muncul lagi di sini.` : 'Tidak ada soal yang perlu diulang.'),
  lanjutkan: (nama, n) => `Lanjutkan ${nama}, soal ${n}`,
  contoh: 'Contoh dulu', jawabannya: 'Jawabannya', cobaSendiri: 'Coba sendiri', caraLain: 'Cara lain',
  arti: 'Maksudnya apa?', tutupArti: 'Sudah paham', cari: 'Yang dicari:', cek: 'Cek', cara: 'Caranya', lanjut: 'Lanjut', hapus: 'Hapus angka', minus: 'Tanda minus', kurangi: 'Kurangi satu', tambahi: 'Tambah satu',
  benar: ['Pas!', 'Benar!', 'Mantap!', 'Tepat!'], beruntun: (n) => `${n} beruntun`,
  salah: { nilai: 'Belum pas. Lihat petunjuknya, lalu coba lagi.', kosong: 'Isi dulu jawabannya.', pilih: 'Pilih dulu salah satu.', urut: 'Yang itu belum boleh dihitung dulu.', hitung: 'Hitungannya belum pas.', suku: 'Dua itu tidak sejenis, jadi tidak bisa digabung.', jauh: 'Boleh saja, tapi x malah makin jauh dari sendirian. Coba yang lain.', pecahan: 'Ada yang tidak habis dibagi. Coba langkah lain dulu.' },
  habis: 'Ini caranya. Soal berikutnya pasti lebih gampang.',
  kemiringan: 'Kemiringan', titikMulai: 'Titik mulai', kananKiri: 'Kanan kiri (x)', atasBawah: 'Atas bawah (y)', geser: 'Geser jawabannya', merah: 'Bagian merah', hari4: 'Hari ke-4',
  cocok: 'cocok', belum: 'belum', ketukOp: 'Ketuk tanda yang dihitung lebih dulu', ketukSuku: 'Ketuk dua yang sejenis', dua: 'Lakukan ke dua sisi',
  jalur: 'Jalur hitung', jalurIsi: 'Isi kotaknya sampai garis akhir', jalurTanda: 'Mulai', jalurAkhir: 'Akhir',
  jalurSalah: ['Belum pas. Hitung lagi pelan-pelan.', 'Masih belum. Sekali lagi!'], jalurBocor: (t) => `Yang benar ${t}. Lanjut!`,
  jalurHasil: (a, b) => `${a} dari ${b} kotak benar di percobaan pertama`, jalurLolos: 'Sampai garis akhir!', jalurUlang: 'Sampai juga!', jalurNaik: (n) => `Naik ke tingkat ${n}`, jalurTetap: 'Benar 8 dari 10 kotak untuk naik tingkat.',
  selesai: ['Lumayan, terus latihan!', 'Kerja bagus!', 'Kamu jago!'],
};
