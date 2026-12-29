// Kalimat soal SMA dan dewasa muda. Bentuknya sama dengan teks-remaja.js. Uang dalam ribuan: 2.500 berarti Rp2.500.000.
import { SOAL, BARANG, m, mk, kx, tambah, pk, rp, tulisSisi, fpb, koma, deretan, tetangga, tebak10 } from './teks-remaja.js';

const rb = (n) => rp(n * 1000);
const uang = [['Rp', 'ribu']];
const isiUang = (n) => `${rb(n)}. Isi ${n} ribu`;
const FUNGSI = ['sin', 'cos', 'tan'];
const SISI = [['sisi depan', 'sisi miring'], ['sisi samping', 'sisi miring'], ['sisi depan', 'sisi samping']];
const kuadrat = (a, b, c) => `${kx(a)}² ${b ? tambah(b).replace(/(\d+)/, (_, n) => (n === '1' ? 'x' : n + 'x')) + ' ' : ''}${c ? tambah(c) : ''}`.trim();
const utuh = (s) => s.replaceAll(' ', '\u00a0').replace(',\u00a0', ', '); // rumus tidak terpotong di ujung baris
const rumus = (a, b, f = 'f') => utuh(`${f}(x) = ${tulisSisi(a, b)}`);
const log = (a, x) => `<sup>${a}</sup>log ${x}`;
const kali = (a, n) => Array(n).fill(a).join(' × ');
const turun = (n, k) => Array.from({ length: k }, (_, i) => n - i).join(' × ');
const fak = (n) => (n < 2 ? 1 : n * fak(n - 1));
const kombi = (n, k) => fak(n) / fak(k) / fak(n - k);
const ringkas = (a, b) => { const g = fpb(a, b); return g > 1 ? `Bagi atas dan bawah dengan ${g}: ${a / g}/${b / g}` : `${a}/${b} sudah paling sederhana`; };
const PECAH = [['', '/'], ['', '']];

// Pembantu untuk `lain`, jalan kedua ke jawaban yang sama.
const belah = (a, n) => { if (n === 2) return `Lewat tetangganya: ${tetangga(a)}.`; const k = Math.floor(n / 2), t = (i) => (i === 1 ? a : pk(a, i)); return `Belah pangkatnya jadi dua: ${t(k)} × ${t(n - k)}, yaitu ${a ** k} × ${a ** (n - k)} = ${a ** n}.`; };
const prima = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return [i, ...prima(n / i)]; return [n]; };
const akarBulat = (n) => { let i = Math.floor(Math.sqrt(n)); while (n % (i * i)) i--; return i; };

Object.assign(SOAL, {
  bungaBulan: ({ T, p, n }) => ({
    tanya: `Kamu menabung ${rb(T)} di bank. Bunganya ${p}% setahun. Kamu simpan ${n} bulan.`, cari: 'Bunga yang didapat', isi: uang,
    arti: `${p}% itu untuk setahun penuh, yaitu 12 bulan. Kamu cuma menyimpan ${n} bulan, jadi ambil ${n}/12-nya.`,
    cara: [`Bunga setahun: ${p}% × ${rb(T)} = ${rb(T * p / 100)}.`, `${rb(T * p / 100)} × ${n} ÷ 12 = ${isiUang(T * p * n / 1200)}`],
    lain: ((B, g) => (g > 1 ? `${n} bulan itu ${n / g}/${12 / g} tahun. Jadi ambil ${n / g}/${12 / g} dari bunga setahun: ${rb(B)} ÷ ${12 / g}${n > g ? ` × ${n / g}` : ''} = ${rb(B * n / 12)}.` : `Cari bunga sebulan dulu: ${rb(B)} ÷ 12 = ${rb(B / 12)}. Lalu ${n} × ${rb(B / 12)} = ${rb(B * n / 12)}.`))(T * p / 100, fpb(12, n)),
  }),
  bungaTahun: ({ T, p, n }) => ({
    tanya: `Kamu menabung ${rb(T)} dengan bunga ${p}% setahun. Bunganya selalu dihitung dari uang awal. Kamu simpan ${n} tahun.`, cari: 'Uangmu di akhir', isi: uang,
    arti: 'Ini bunga sederhana: tiap tahun dapat bunga yang sama besar. Jangan lupa tambah uang awalnya.',
    cara: [`Bunga setahun ${rb(T * p / 100)}. Selama ${n} tahun: ${rb(T * p * n / 100)}.`, `${rb(T)} + ${rb(T * p * n / 100)} = ${isiUang(T + T * p * n / 100)}`],
    lain: `Kumpulkan persennya: ${n} × ${p}% = ${n * p}%. Uangmu jadi ${100 + n * p}% dari awal: ${rb(T)} × ${koma((100 + n * p) / 100)} = ${rb(T + T * p * n / 100)}.`,
  }),
  cicilan: ({ n, c, h, v }) => ({
    tanya: `${['HP', 'Laptop', 'Kamera', 'Sepeda'][v]} harga tunai ${rb(h)}. Kalau dicicil, ${rb(c)} per bulan selama ${n} bulan.`, cari: 'Berapa lebih mahal kalau dicicil', isi: uang,
    arti: 'Hitung semua uang yang keluar kalau dicicil, lalu bandingkan dengan harga tunainya.',
    cara: [`Total cicilan: ${n} × ${rb(c)} = ${rb(n * c)}.`, `${rb(n * c)} − ${rb(h)} = ${isiUang(n * c - h)}`],
    lain: ((k) => (h % c ? `Lihat kapan harga tunainya tertutup. ${k} cicilan baru ${rb(k * c)}, masih kurang ${rb(h - k * c)}. Sisa ${n - k} cicilan nilainya ${rb((n - k) * c)}. Lebihnya ${rb((n - k) * c)} − ${rb(h - k * c)} = ${rb(n * c - h)}.` : `Harga tunainya sudah tertutup setelah ${k} cicilan: ${k} × ${rb(c)} = ${rb(h)}. Sisa ${n - k} cicilan itu semuanya tambahan: ${rb(n * c - h)}.`))(Math.floor(h / c)),
  }),
  paylater: ({ h, b, n }) => ({
    tanya: `Kamu belanja ${rb(h)} pakai paylater selama ${n} bulan. Biayanya ${b}% dari belanjaan tiap bulan.`, cari: 'Total biaya tambahannya', isi: uang,
    arti: `Tiap bulan kamu bayar biaya ${b}% dari ${rb(h)}, sebanyak ${n} kali. ${b}% kelihatannya kecil, tapi dibayar berulang.`,
    cara: [`Biaya sebulan: ${b}% × ${rb(h)} = ${rb(h * b / 100)}.`, `${n} × ${rb(h * b / 100)} = ${isiUang(h * b * n / 100)}`],
    lain: `Kumpulkan persennya dulu: ${n} × ${b}% = ${n * b}%. Baru terasa besarnya. ${n * b}% × ${rb(h)} = ${rb(h * b * n / 100)}.`,
  }),
  mahalPersen: ({ h, n, c }) => ({
    tanya: `Harga tunai ${rb(h)}. Dicicil ${n} bulan, tiap bulan ${rb(c)}.`, cari: 'Berapa persen lebih mahal kalau dicicil', isi: [['', '%']],
    arti: 'Cari selisihnya dulu. Lalu selisih itu berapa persen dari harga tunai?',
    cara: [`Total cicilan ${rb(n * c)}. Selisihnya ${rb(n * c - h)}.`, `${rb(n * c - h)} ÷ ${rb(h)} × 100 = ${Math.round((n * c - h) / h * 100)}%`],
    lain: `Bagi langsung: ${rb(n * c)} ÷ ${rb(h)} = ${koma(n * c / h)}. Lebihnya dari 1 itu ${koma(Math.round((n * c / h - 1) * 100) / 100)}, atau ${Math.round((n * c - h) / h * 100)}%.`,
  }),
  diskonGanda: ({ T, p, q, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rb(T)}. Diskon ${p}% + ${q}%.`, cari: 'Yang dibayar', isi: uang,
    arti: `Diskon kedua dihitung dari harga yang sudah dipotong, bukan dari harga awal. Jadi tidak sama dengan diskon ${p + q}%.`,
    cara: [`Setelah diskon ${p}%: ${rb(T * (100 - p) / 100)}.`, `Dipotong ${q}% lagi: ${isiUang(T * (100 - p) * (100 - q) / 10000)}`],
    lain: `Kalikan sisanya: bayar ${100 - p}% lalu ${100 - q}%. ${koma((100 - p) / 100)} × ${koma((100 - q) / 100)} = ${koma((100 - p) * (100 - q) / 10000)}. Lalu ${rb(T)} × ${koma((100 - p) * (100 - q) / 10000)} = ${rb(T * (100 - p) * (100 - q) / 10000)}. Urutan diskonnya boleh dibalik.`,
  }),
  diskonSetara: ({ p, q }) => ({
    tanya: `Diskon ${p}% + ${q}%`, cari: 'Sama dengan satu diskon berapa persen', besar: true, isi: [['', '%']],
    arti: 'Bayangkan harga barangnya Rp100. Potong dua kali, lalu lihat totalnya turun berapa.',
    cara: [`Dari 100 jadi ${100 - p}. Potong ${q}% lagi: jadi ${(100 - p) * (100 - q) / 100}.`, `100 − ${(100 - p) * (100 - q) / 100} = ${p + q - p * q / 100}, jadi ${p + q - p * q / 100}%`],
    lain: `Jumlahkan, lalu buang yang terhitung dua kali: ${p}% dari ${q} itu ${p * q / 100}. Jadi ${p} + ${q} − ${p * q / 100} = ${p + q - p * q / 100}, jadi ${p + q - p * q / 100}%.`,
  }),
  patungan: ({ T, n }) => ({
    tanya: `Kamu dan teman-teman makan bareng, total ${rb(T)}, belum termasuk pajak 10%. Dibagi rata ${n} orang.`, cari: 'Bayar per orang', isi: uang,
    arti: 'Tambah pajaknya dulu ke total, baru dibagi rata.',
    cara: [`Pajaknya 10% × ${rb(T)} = ${rb(T / 10)}. Totalnya ${rb(T * 11 / 10)}.`, `${rb(T * 11 / 10)} ÷ ${n} = ${isiUang(T * 11 / 10 / n)}`],
    lain: `Bagi dulu, pajaknya belakangan: ${rb(T)} ÷ ${n} = ${rb(T / n)}. Tambah pajak 10%, ${rb(T / n / 10)}, jadi ${rb(T * 11 / 10 / n)}.`,
  }),
  anggaran: ({ G, b }) => ({
    tanya: `Gajimu ${rb(G)}. Kamu pakai aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan.`, cari: `Jatah ${{ 50: 'kebutuhan', 30: 'keinginan', 20: 'tabungan' }[b]}`, isi: uang,
    arti: `Gajinya dibagi tiga pos. Yang ditanya cuma pos ${{ 50: 'kebutuhan', 30: 'keinginan', 20: 'tabungan' }[b]}, yaitu ${b}%.`,
    cara: [`10% dari ${rb(G)} itu ${rb(G / 10)}.`, `${b}% berarti ${b / 10} kalinya: ${isiUang(G * b / 100)}`],
    lain: { 50: `50% itu setengah: ${rb(G)} ÷ 2 = ${rb(G / 2)}.`, 30: `Ambil setengah gaji, lalu sisihkan tabungannya: ${rb(G / 2)} − ${rb(G / 5)} = ${rb(G * 3 / 10)}.`, 20: `20% itu seperlima: ${rb(G)} ÷ 5 = ${rb(G / 5)}.` }[b],
  }),
  lembur: ({ G, j, n }) => ({
    tanya: `Gaji pokokmu ${rb(G)}. Uang lembur ${rb(j)} per jam. Bulan ini kamu lembur ${n} jam.`, cari: 'Gaji bulan ini', isi: uang,
    arti: 'Hitung uang lemburnya dulu, lalu tambah gaji pokok.',
    cara: [`Lembur: ${n} × ${rb(j)} = ${rb(n * j)}.`, `${rb(G)} + ${rb(n * j)} = ${isiUang(G + n * j)}`],
    lain: ((r) => `Pakai patokan ${r} jam: ${r} × ${rb(j)} = ${rb(r * j)}. ${r > n ? `Kelebihan ${r - n} jam, jadi ${rb(r * j)} − ${rb((r - n) * j)} = ${rb(n * j)}. ` : ''}Lalu ${rb(n * j)} + ${rb(G)} = ${rb(G + n * j)}.`)(n > 10 ? 20 : n > 5 ? 10 : 5),
  }),
  sisaGaji: ({ G, k, m: x }) => ({
    tanya: `Gajimu ${rb(G)}. Kos ${rb(k)} sebulan. Makan dan transpor ${rb(x)} sehari, selama 30 hari.`, cari: 'Sisa uangmu', isi: uang,
    arti: 'Ubah pengeluaran harian jadi sebulan dulu, baru kurangi semuanya dari gaji.',
    cara: [`Makan dan transpor: 30 × ${rb(x)} = ${rb(30 * x)}.`, `${rb(G)} − ${rb(k)} − ${rb(30 * x)} = ${isiUang(G - k - 30 * x)}`],
    lain: ((s) => `Bayar kos dulu, sisa ${rb(s)}. Lalu catat tiap 10 hari, keluar ${rb(10 * x)}: ${[1, 2, 3].map((i) => rb(s - 10 * i * x)).join(', ')}. Yang terakhir sisa di akhir bulan.`)(G - k),
  }),
  majemuk: ({ T, p, n, v }) => ({
    tanya: [`Modal usahamu ${rb(T)}. Tiap tahun tumbuh ${p}% dari modal terakhir.`, `Biaya kursus ${rb(T)}. Tiap tahun naik ${p}% dari harga terakhir.`][v], cari: `${['Modalmu', 'Biayanya'][v]} setelah ${n} tahun`, isi: uang,
    arti: `Tahun kedua, ${p}%-nya dihitung dari angka yang sudah naik. Makanya naiknya makin besar.`,
    cara: [`Tahun ke-1: ${rb(T)} + ${p}% = ${rb(T * (100 + p) / 100)}. Ulangi dari angka baru itu.`, `Setelah ${n} tahun: ${isiUang(Math.round(T * (100 + p) ** n / 100 ** n))}`],
    lain: `Naik ${p}% itu sama dengan dikali ${koma(1 + p / 100)}. Jadi ${rb(T)}${` × ${koma(1 + p / 100)}`.repeat(n)} = ${rb(Math.round(T * (100 + p) ** n / 100 ** n))}. Kalau cuma dijumlah ${n * p}%, hasilnya ${rb(T * (100 + n * p) / 100)}. Lebihnya datang dari persen di atas persen.`,
  }),
  susut: ({ T, p, n, v }) => ({
    tanya: `Harga ${['motor', 'laptop'][v]} ${rb(T)}. Tiap tahun turun ${p}% dari harga terakhir.`, cari: `Harganya setelah ${n} tahun`, isi: uang,
    arti: `Tahun kedua, ${p}%-nya dihitung dari harga yang sudah turun. Makanya turunnya makin kecil.`,
    cara: [`Tahun ke-1: ${rb(T)} − ${p}% = ${rb(T * (100 - p) / 100)}. Ulangi dari angka baru itu.`, `Setelah ${n} tahun: ${isiUang(Math.round(T * (100 - p) ** n / 100 ** n))}`],
    lain: `Turun ${p}% itu sama dengan dikali ${koma(1 - p / 100)}. Jadi ${rb(T)}${` × ${koma(1 - p / 100)}`.repeat(n)} = ${rb(Math.round(T * (100 - p) ** n / 100 ** n))}. Kalau dijumlah ${n * p}%, hasilnya ${rb(T * (100 - n * p) / 100)}, terlalu rendah.`,
  }),

  nilaiKuadrat: ({ a, b, c, x }) => ({
    tanya: `f(x) = ${kuadrat(a, b, c)}`, cari: `f(${m(x)})`, besar: true,
    arti: `f(x) itu seperti mesin. Masukkan ${m(x)}, semua x di rumusnya diganti ${m(x)}, lalu hitung.`,
    cara: [`Ganti x: ${a > 1 ? a + ' × ' : ''}${mk(x)}² ${tambah(b)} × ${mk(x)} ${tambah(c)}.`, `${m(a * x * x)} ${tambah(b * x)} ${tambah(c)} = ${m(a * x * x + b * x + c)}`],
    lain: `Tanpa menghitung kuadrat, kerjakan bertahap: ${a} × ${mk(x)} ${tambah(b)} = ${m(a * x + b)}. Kalikan x lagi: ${mk(a * x + b)} × ${mk(x)} = ${m((a * x + b) * x)}. Terakhir ${m((a * x + b) * x)} ${tambah(c)} = ${m(a * x * x + b * x + c)}. Di Tiongkok namanya cara Qin Jiushao.`,
  }),
  cariMasukan: ({ a, b, h }) => ({
    tanya: rumus(a, b) + utuh(`, f(x) = ${m(h)}`), cari: 'Nilai x', besar: true,
    arti: `Hasil mesinnya ${m(h)}. Angka berapa yang tadi dimasukkan?`,
    cara: [`${tulisSisi(a, b)} = ${m(h)}, jadi ${kx(a)} = ${m(h - b)}.`, `x = ${m(h - b)}${a === 1 ? '' : ` ÷ ${mk(a)} = ${m((h - b) / a)}`}`],
    lain: tebak10(a, b, h),
  }),
  komposisi: ({ a, b, c, d, x }) => ({
    tanya: `${rumus(a, b)}, ${rumus(c, d, 'g')}`, cari: `f(g(${x}))`, besar: true,
    arti: `Dua mesin disambung. Masukkan ${x} ke g dulu, hasilnya baru dimasukkan ke f.`,
    cara: [`g(${x}) = ${c} × ${x} ${tambah(d)} = ${m(c * x + d)}.`, `f(${m(c * x + d)}) = ${a} × ${mk(c * x + d)} ${tambah(b)} = ${m(a * (c * x + d) + b)}`],
    lain: `Gabungkan rumusnya dulu: f(g(x)) = ${tulisSisi(a * c, a * d + b)}. Baru masukkan ${x}: ${a * c} × ${x}${a * d + b ? ' ' + tambah(a * d + b) : ''} = ${m(a * (c * x + d) + b)}.`,
  }),
  rumusKomposisi: ({ a, b, c, d }) => ({
    tanya: `${rumus(a, b)}, ${rumus(c, d, 'g')}`, cari: 'Rumus f(g(x))', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Ganti x di rumus f dengan seluruh g(x), yaitu ${tulisSisi(c, d)}. Lalu buka kurungnya.`,
    cara: [`f(g(x)) = ${a}(${tulisSisi(c, d)}) + ${b}.`, `= ${a * c}x + ${a * d} + ${b} = ${a * c}x + ${a * d + b}`],
    lain: `Pancing dengan dua angka. x = 0 menghasilkan ${a} × ${d} + ${b} = ${a * d + b}, itu angka belakangnya. x = 1 menghasilkan ${a} × ${c + d} + ${b} = ${a * (c + d) + b}. Naiknya ${a * (c + d) + b} − ${a * d + b} = ${a * c}, itu angka depan x.`,
  }),
  invers: ({ a, b, h }) => ({
    tanya: `f(x) = ${tulisSisi(a, b)}`, cari: `${pk('f', -1)}(${m(h)})`, besar: true,
    arti: `${pk('f', -1)} itu mesin yang dijalankan mundur. Hasilnya ${m(h)}, angka asalnya berapa?`,
    cara: [`Lakukan kebalikannya dari belakang: ${b > 0 ? 'kurangi' : 'tambah'} ${Math.abs(b)}, lalu bagi ${a}.`, `(${m(h)} ${tambah(-b)}) ÷ ${a} = ${m((h - b) / a)}`],
    lain: tebak10(a, b, h),
  }),
  akarKuadrat: ({ b, c }) => akar(b, c, `${kuadrat(1, b, c)} = 0`),
  akarFaktor: ({ b, c, p, q }) => ({ ...akar(b, c, `(x ${tambah(-p)})(x ${tambah(-q)}) = 0`), arti: 'Kalau dua angka dikali hasilnya 0, pasti salah satunya 0. Jadi cari x yang membuat tiap kurung jadi 0.', cara: ['Buat tiap kurung jadi 0. Tandanya berbalik.', `x = ${m(p)} atau x = ${m(q)}`], lain: `Uji satu-satu. x = ${m(p)}: kurung pertama jadi 0, dan 0 × ${mk(p - q)} = 0. x = ${m(q)}: kurung kedua jadi 0, dan ${q - p} × 0 = 0. Dua-duanya cocok.` }),
  puncak: ({ b, c }) => { const h = -b / 2, k = c - h * h; return {
    tanya: `y = ${kuadrat(1, b, c)}`, cari: 'Letak titik paling bawah grafiknya', besar: true, isi: [['x =', ''], ['y =', '']],
    arti: 'Grafiknya berbentuk mangkuk. Cari letak dasarnya: x-nya di mana, dan y-nya berapa.',
    cara: [`x = −b ÷ 2a. Di sini b = ${m(b)} dan a = 1, jadi x = ${m(h)}.`, `Masukkan x = ${m(h)}: ${h * h} ${tambah(b * h)} ${tambah(c)} = ${m(k)}, jadi y = ${m(k)}`],
    lain: `Bentuk jadi kuadrat: y = (x ${tambah(-h)})² ${tambah(k)}. Kuadrat paling kecil nilainya 0, yaitu saat x = ${m(h)}. Di situ y = ${m(k)}.`,
  }; },
  puncakBola: ({ b, c }) => { const h = b / 2; return {
    tanya: `Bola dilempar. Tingginya setelah t detik: h = −t² + ${b}t + ${c} meter.`, cari: 'Kapan paling tinggi, dan setinggi apa', isi: [['detik', ''], ['tinggi', 'm']],
    arti: 'Bolanya naik lalu turun. Titik tertingginya ada di puncak lengkungan.',
    cara: [`t = −b ÷ 2a = −${b} ÷ (−2) = ${h}.`, `Masukkan t = ${h}: −${h * h} + ${b * h} + ${c} = ${h * h + c} meter`],
    lain: `Pakai simetri. Tingginya ${c} m di detik 0, dan ${c} m lagi di detik ${b}. Puncaknya tepat di tengah: ${b} ÷ 2 = ${h}. Dari situ tingginya naik ${h} × ${h} = ${h * h} m, jadi ${c} + ${h * h} = ${h * h + c}.`,
  }; },
  diskriminan: ({ a, b, c }) => { const D = b * b - 4 * a * c; return {
    tanya: `${kuadrat(a, b, c)} = 0`, cari: 'Nilai D (diskriminan)', besar: true,
    arti: 'D memberi tahu banyaknya jawaban x. D positif: ada dua. D nol: ada satu. D negatif: tidak ada. Rumusnya D = b² − 4ac.',
    cara: [`a = ${a}, b = ${m(b)}, c = ${m(c)}. Jadi D = ${mk(b)}² − 4 × ${a} × ${mk(c)}.`, `${b * b} ${tambah(-4 * a * c)} = ${m(D)}`],
    lain: c < 0 ? `a dan c beda tanda, jadi −4ac pasti menambah: ${b * b} + 4 × ${a} × ${-c} = ${D}. Artinya selalu ada dua jawaban x, tanpa perlu dicari.` : `Bandingkan dua angka saja: b² = ${b * b} dan 4ac = ${4 * a * c}. ${D ? `Yang ${D > 0 ? 'pertama' : 'kedua'} lebih besar ${Math.abs(D)}, jadi D = ${m(D)} dan ${D > 0 ? 'ada dua jawaban x' : 'tidak ada jawaban x'}.` : 'Sama besar, jadi D = 0 dan jawaban x cuma satu.'}`,
  }; },
  jumlahAkar: ({ a, b, c }) => ({
    tanya: `${kuadrat(a, b, c)} = 0`, cari: 'Dua nilai x-nya kalau dijumlah, dan kalau dikali', besar: true, isi: [['jumlah', ''], ['kali', '']],
    arti: 'Akar itu nilai x yang membuat persamaannya benar. Jumlah dan hasil kalinya bisa dicari tanpa mencari akarnya.',
    cara: [`Jumlah = −b ÷ a. Hasil kali = c ÷ a. Di sini a = ${a}, b = ${m(b)}, c = ${m(c)}.`, `Jumlah = ${m(-b)} ÷ ${a} = ${m(-b / a)}. Hasil kali = ${m(c)} ÷ ${a} = ${m(c / a)}`],
    lain: `${a > 1 ? `Bagi semuanya dengan ${a}: ${kuadrat(1, b / a, c / a)} = 0. ` : ''}Bentuknya selalu x² − (jumlah)x + (hasil kali). Jadi langsung terbaca: jumlah ${m(-b / a)}, hasil kali ${m(c / a)}.`,
  }),

  pangkatKali: ({ a, m: x, n }) => ({
    tanya: `${pk(a, x)} × ${pk(a, n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `${pk(a, x)} artinya ${a} dikali sebanyak ${x} kali. Dikali lagi dengan ${n} buah ${a}. Totalnya ada berapa ${a}?`,
    cara: ['Angkanya sama dan dikali: pangkatnya dijumlah.', `${x} + ${n} = ${x + n}`],
    lain: `Lupa aturannya? Coba angka kecil: 2² × 2³ = 4 × 8 = 32, dan 32 itu 2 pangkat 5. Berarti pangkatnya dijumlah, bukan dikali. Di soal ini juga: ${x} + ${n} = ${x + n}.`,
  }),
  pangkatBagi: ({ a, m: x, n }) => ({
    tanya: `${pk(a, x)} ÷ ${pk(a, n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `Ada ${x} buah ${a} dikalikan. Dibagi ${n} buah ${a}, jadi yang tersisa lebih sedikit.`,
    cara: ['Angkanya sama dan dibagi: pangkatnya dikurangi.', `${x} − ${n} = ${x - n}`],
    lain: `Balik jadi kali: ${pk(a, n)} × ${a}<sup>?</sup> = ${pk(a, x)}. Kalau dikali pangkatnya dijumlah, jadi ${n} + ${x - n} = ${x}.`,
  }),
  pangkatPangkat: ({ a, m: x, n }) => ({
    tanya: `(${pk(a, x)})${pk('', n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `${pk(a, x)} diulang ${n} kali. Tiap ulangan ada ${x} buah ${a}.`,
    cara: ['Pangkat dipangkatkan lagi: pangkatnya dikali.', `${x} × ${n} = ${x * n}`],
    lain: `Tulis panjang: ${kali(pk(a, x), n)}. Pangkatnya dijumlah: ${Array(n).fill(x).join(' + ')} = ${x * n}.`,
  }),
  nilaiPangkat: ({ a, n }) => ({
    tanya: pk(a, n), cari: 'Hasilnya', besar: true,
    arti: `${a} dikali ${a} terus, sampai ada ${n} buah ${a}.`,
    cara: [`${kali(a, n)}. Kerjakan dua-dua dari kiri.`, `${pk(a, n - 1)} = ${a ** (n - 1)}, lalu ${a ** (n - 1)} × ${a} = ${a ** n}`],
    lain: belah(a, n),
  }),
  pangkatNegatif: ({ a, n }) => ({
    tanya: `${pk(a, -n)} = 1/?`, cari: 'Angka bawahnya', besar: true,
    arti: 'Pangkat negatif bukan berarti hasilnya negatif. Artinya dibalik: 1 dibagi angka itu.',
    cara: [`${pk(a, -n)} = 1/${n === 1 ? a : pk(a, n)}.`, `${n === 1 ? `Jadi 1/${a}` : `${pk(a, n)} = ${a ** n}, jadi 1/${a ** n}`}`],
    lain: `Turun tangga: tiap pangkat turun 1, hasilnya dibagi ${a}. ${a}<sup>1</sup> = ${a}, ${a}<sup>0</sup> = 1, ${pk(a, -1)} = 1/${a}${n > 1 ? `. Turun terus sampai ${pk(a, -n)} = 1/${a ** n}` : ''}.`,
  }),
  pangkatTambah: ({ a, n, b }) => ({
    tanya: `${pk(a, n)} + ${pk(b, 2)}`, cari: 'Hasilnya', besar: true,
    arti: 'Hitung tiap pangkat dulu. Pangkatnya tidak boleh dijumlah karena ini tambah, bukan kali.',
    cara: [`${pk(a, n)} = ${a ** n}. ${pk(b, 2)} = ${b * b}.`, `${a ** n} + ${b * b} = ${a ** n + b * b}`],
    lain: `Kuadrat kecil lewat tetangganya: ${tetangga(b)}. Lalu ${b * b} + ${a ** n} = ${a ** n + b * b}.`,
  }),
  akarSederhana: ({ n }) => { const a = Array.from({ length: 9 }, (_, i) => 10 - i).find((i) => n % (i * i) === 0), b = n / a / a; return {
    tanya: `√${n}`, cari: 'Bentuk paling sederhana', besar: true, isi: [['', '√'], ['', '']],
    arti: 'Cari angka kuadrat paling besar (4, 9, 16, 25, dan seterusnya) yang bisa membagi habis angka di dalam akar.',
    cara: [`${n} = ${a * a} × ${b}, dan ${a * a} itu ${a}².`, `√${a * a} keluar jadi ${a}. Jadi ${a}√${b}`],
    lain: `Pecah sampai angka prima: ${n} = ${prima(n).join(' × ')}. Tiap pasangan kembar keluar sebagai satu angka, jadi ${prima(a).join(' × ')}${prima(a).length > 1 ? ` = ${a}` : ''} di luar. Sisanya ${b} tetap di dalam.`,
  }; },
  akarKali: ({ a, b }) => ({
    tanya: `√${a} × √${b}`, cari: 'Hasilnya', besar: true,
    arti: 'Dua akar yang dikali boleh digabung jadi satu akar.',
    cara: [`√${a} × √${b} = √${a * b}.`, `${Math.round(Math.sqrt(a * b))} × ${Math.round(Math.sqrt(a * b))} = ${a * b}, jadi ${Math.round(Math.sqrt(a * b))}`],
    lain: ((x, y, s) => `Kecilkan dulu masing-masing: √${a} = ${x > 1 ? x : ''}√${s} dan √${b} = ${y > 1 ? y : ''}√${s}. Lalu ${x} × ${y} × ${s} = ${x * y * s}, karena √${s} × √${s} = ${s}.`)(akarBulat(a), akarBulat(b), a / akarBulat(a) ** 2),
  }),
  akarTambah: ({ a, b, c }) => ({
    tanya: `${a}√${c} ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}√${c}`, cari: 'Hasilnya', besar: true, isi: [['', `√${c}`]],
    arti: `Anggap √${c} itu nama barang. ${a} barang ${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)} barang.`,
    cara: ['Akarnya sama, jadi cukup hitung angka di depannya.', `${a} ${tambah(b)} = ${a + b}, jadi ${a + b === 1 ? '' : a + b}√${c}`],
    lain: `Uji dengan akar yang gampang, √4 = 2: ${a} × 2 ${tambah(b)} × 2 = ${2 * (a + b)}, sama dengan ${a + b} × 2. Jadi yang dihitung cuma angka depannya. Angka di dalam akar tidak ikut dijumlah.`,
  }),
  log: ({ a, n }) => ({
    tanya: log(a, a ** n), cari: 'Hasilnya', besar: true,
    arti: `Dibaca: ${a} dipangkatkan berapa supaya jadi ${a ** n}?`,
    cara: [`Coba satu-satu: ${a}, ${pk(a, 2)} = ${a * a}, ${pk(a, 3)} = ${a ** 3}, dan seterusnya.`, `${n === 1 ? a : pk(a, n)} = ${a ** n}, jadi pangkatnya ${n}`],
    lain: `Bagi terus dengan ${a} sampai jadi 1: ${deretan(n + 1, (i) => a ** (n - i))}. Butuh ${n} kali bagi, jadi ${n}.`,
  }),
  logBalik: ({ a, n }) => ({
    tanya: `${log(a, 'x')} = ${n}`, cari: 'Nilai x', besar: true,
    arti: `Dibaca: ${a} dipangkatkan ${n} hasilnya x.`,
    cara: [`Balik jadi pangkat: x = ${pk(a, n)}.`, `${kali(a, n)} = ${a ** n}`],
    lain: `Naik tangga dari log yang gampang: ${deretan(n + 1, (i) => i).split(', ').map((i) => `${log(a, a ** i)} = ${i}`).join(', ')}.`,
  }),
  logTambah: ({ a, m: x, n }) => ({
    tanya: `${log(a, a ** x)} + ${log(a, a ** n)}`, cari: 'Hasilnya', besar: true,
    arti: `Tiap log ditanya sendiri: ${a} dipangkatkan berapa? Lalu dijumlah.`,
    cara: [`${log(a, a ** x)} = ${x}. ${log(a, a ** n)} = ${n}.`, `${x} + ${n} = ${x + n}`],
    lain: `Gabungkan jadi satu log: yang dijumlah lognya, isinya dikali. ${a ** x} × ${a ** n} = ${a ** (x + n)}, dan ${a ** (x + n)} itu ${pk(a, x + n)}.`,
  }),
  persamaanPangkat: ({ a, n, b }) => ({
    tanya: `${a}<sup>x ${tambah(b)}</sup> = ${a ** n}`, cari: 'Nilai x', besar: true,
    arti: `Ubah ${a ** n} jadi ${a} pangkat sesuatu. Kalau angka bawahnya sama, pangkatnya juga harus sama.`,
    cara: [`${a ** n} = ${pk(a, n)}, jadi x ${tambah(b)} = ${n}.`, `x = ${n} ${tambah(-b)} = ${m(n - b)}`],
    lain: b > 0 ? `Pecah pangkatnya: ${a}<sup>x</sup> × ${a ** b} = ${a ** n}. Jadi ${a}<sup>x</sup> = ${a ** n} ÷ ${a ** b} = ${a ** (n - b)}, yaitu ${pk(a, n - b)}.` : `Pecah pangkatnya: ${a}<sup>x</sup> ÷ ${a ** -b} = ${a ** n}. Jadi ${a}<sup>x</sup> = ${a ** n} × ${a ** -b} = ${a ** (n - b)}, yaitu ${pk(a, n - b)}.`,
  }),
  persamaanLog: ({ a, n, b }) => ({
    tanya: `${log(a, `(x ${tambah(b)})`)} = ${n}`, cari: 'Nilai x', besar: true,
    arti: `Dibaca: ${a} dipangkatkan ${n} hasilnya x ${tambah(b)}.`,
    cara: [`Balik jadi pangkat: x ${tambah(b)} = ${pk(a, n)} = ${a ** n}.`, `x = ${a ** n} ${tambah(-b)} = ${m(a ** n - b)}`],
    lain: `Uji jawabannya: ${m(a ** n - b)} ${tambah(b)} = ${a ** n}, dan ${log(a, a ** n)} = ${n}. Isi log juga harus lebih dari 0, dan ${a ** n} memenuhi.`,
  }),

  lanjutBeda: ({ a, b }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => m(a + i * b)).join(', ')}, ?, ?`, cari: 'Dua angka berikutnya', besar: true, isi: [['', ','], ['', '']],
    arti: 'Lihat dari satu angka ke angka berikutnya: ditambah atau dikurangi berapa? Selalu sama.',
    cara: [`Tiap langkah ${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)}. Itu namanya beda.`, `${m(a + 3 * b)} ${tambah(b)} = ${m(a + 4 * b)}, lalu ${m(a + 4 * b)} ${tambah(b)} = ${m(a + 5 * b)}`],
    lain: `Lompat dua langkah sekaligus, ${b > 0 ? 'tambah' : 'kurang'} ${Math.abs(2 * b)}: ${m(a + 2 * b)} ${tambah(2 * b)} = ${m(a + 4 * b)}, dan ${m(a + 3 * b)} ${tambah(2 * b)} = ${m(a + 5 * b)}.`,
  }),
  lanjutRasio: ({ a, k }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => a * k ** i).join(', ')}, ?`, cari: 'Angka berikutnya', besar: true,
    arti: 'Naiknya makin cepat, jadi bukan ditambah. Coba lihat dikali berapa.',
    cara: [`Tiap langkah dikali ${k}. Itu namanya rasio.`, `${a * k ** 3} × ${k} = ${a * k ** 4}`],
    lain: `Lompat dua langkah sekaligus: dikali ${k} × ${k} = ${k * k}. Dari angka ketiga: ${a * k * k} × ${k * k} = ${a * k ** 4}.`,
  }),
  sukuKe: ({ a, b, n }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => m(a + i * b)).join(', ')}, ...`, cari: `Angka di urutan ke-${n}`, besar: true,
    arti: `Tidak perlu ditulis satu-satu. Dari urutan ke-1 sampai urutan ke-${n} ada ${n - 1} langkah. Angka di urutan ke-${n} biasa disebut suku ke-${n}.`,
    cara: [`Bedanya ${m(b)}. Ada ${n - 1} langkah: ${n - 1} × ${mk(b)} = ${m((n - 1) * b)}.`, `Mulai dari ${a}: ${a} ${tambah((n - 1) * b)} = ${m(a + (n - 1) * b)}`],
    lain: `Mundur satu ke "urutan ke-0": ${a} ${tambah(-b)} = ${m(a - b)}. Dari situ tepat ${n} langkah: ${m(a - b)} + ${n} × ${mk(b)} = ${m(a + (n - 1) * b)}.`,
  }),
  cariBeda: ({ m: x, n, x: p, y: q }) => ({
    tanya: `Ada deretan angka yang selalu naik sama banyak. Angka ke-${x} itu ${p}, angka ke-${n} itu ${q}.`, cari: 'Naiknya berapa tiap langkah',
    arti: `Dari angka ke-${x} ke angka ke-${n} naik berapa? Butuh berapa langkah? Kenaikan tiap langkah biasa disebut beda.`,
    cara: [`Naiknya ${q} − ${p} = ${q - p}, dalam ${n - x} langkah.`, `${q - p} ÷ ${n - x} = ${(q - p) / (n - x)}`],
    lain: ((b) => `Tebak lalu betulkan. Coba beda 1: dari ${p} cuma sampai ${p} + ${n - x} = ${p + n - x}. Masih kurang ${q - p - n + x}, dan ${q - p - n + x} ÷ ${n - x} = ${b - 1}. Jadi 1 + ${b - 1} = ${b}.`)((q - p) / (n - x)),
  }),
  jumlahSuku: ({ a, b, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a + i * b).join(' + ')} + ... sampai ${n} angka`, cari: 'Jumlah semuanya',
    arti: 'Pasangkan yang pertama dengan yang terakhir. Tiap pasangan jumlahnya sama.',
    cara: [`Suku terakhir: ${a} + ${n - 1} × ${b} = ${a + (n - 1) * b}.`, `Jumlah = ${n} × (${a} + ${a + (n - 1) * b}) ÷ 2 = ${n * (2 * a + (n - 1) * b) / 2}`],
    lain: `Pisahkan yang tetap dan yang bertambah. Yang tetap: ${n} × ${a} = ${n * a}. Yang bertambah: ${b} × (1 + 2 + ... + ${n - 1}), yaitu ${b} × ${n * (n - 1) / 2} = ${b * n * (n - 1) / 2}. Jumlahnya ${n * a + b * n * (n - 1) / 2}.`,
  }),
  kursi: ({ a, b, n }) => ({
    tanya: `Baris pertama bioskop ada ${a} kursi. Tiap baris ke belakang tambah ${b} kursi. Ada ${n} baris.`, cari: 'Banyak kursi semuanya',
    arti: 'Pasangkan baris paling depan dengan paling belakang. Tiap pasangan jumlah kursinya sama.',
    cara: [`Baris terakhir: ${a} + ${n - 1} × ${b} = ${a + (n - 1) * b} kursi.`, `${n} × (${a} + ${a + (n - 1) * b}) ÷ 2 = ${n * (2 * a + (n - 1) * b) / 2}`],
    lain: `Cari rata-rata isi barisnya, tepat di tengah antara baris depan dan baris belakang: ${a} + ${n - 1} × ${b / 2} = ${a + (n - 1) * b / 2} kursi. Kalikan ${n} baris: ${n} × ${a + (n - 1) * b / 2} = ${n * (2 * a + (n - 1) * b) / 2}.`,
  }),
  sukuRasio: ({ a, k, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a * k ** i).join(', ')}, ...`, cari: `Angka di urutan ke-${n}`, besar: true,
    arti: `Tiap langkah dikali angka yang sama. Dari urutan ke-1 sampai urutan ke-${n} ada ${n - 1} langkah.`,
    cara: [`Rasionya ${k}. Dikali ${k} sebanyak ${n - 1} kali: ${pk(k, n - 1)} = ${k ** (n - 1)}.`, `${a} × ${k ** (n - 1)} = ${a * k ** (n - 1)}`],
    lain: `Mulai dari angka ke-3 yang sudah tertulis, ${a * k * k}. Tinggal ${n - 3} langkah lagi: ${deretan(n - 2, (i) => a * k ** (i + 2))}. Yang terakhir jawabannya.`,
  }),
  jumlahRasio: ({ a, k, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a * k ** i).join(' + ')} + ... sampai ${n} angka`, cari: 'Jumlah semuanya',
    arti: `Tiap suku dikali ${k}. Ada rumus singkatnya: a × (rⁿ − 1) ÷ (r − 1). Di sini a = ${a} dan r = ${k}.`.replace('rⁿ', 'r<sup>n</sup>'),
    cara: [`${pk(k, n)} = ${k ** n}. Kurangi 1 jadi ${k ** n - 1}.`, `${a} × ${k ** n - 1} ÷ ${k - 1} = ${a * (k ** n - 1) / (k - 1)}`],
    lain: `Kalikan semua suku dengan ${k}, lalu kurangi dengan yang asli. Hampir semuanya habis, tersisa ${a * k ** n} − ${a} = ${a * k ** n - a}. ${k > 2 ? `Itu ${k - 1} kali jumlahnya, jadi ${a * k ** n - a} ÷ ${k - 1} = ${a * (k ** n - 1) / (k - 1)}` : 'Itulah jumlahnya'}.`,
  }),
  bakteri: ({ a, k, t, n }) => ({
    tanya: `Ada ${a} bakteri. Tiap ${t} menit jumlahnya jadi ${k} kali lipat.`, cari: `Banyaknya setelah ${t * n} menit`,
    arti: `Dalam ${t * n} menit, berapa kali jumlahnya berlipat?`,
    cara: [`${t * n} ÷ ${t} = ${n} kali berlipat. ${pk(k, n)} = ${k ** n}.`, `${a} × ${k ** n} = ${a * k ** n}`],
    lain: `Catat tiap ${t} menit: ${deretan(n + 1, (i) => a * k ** i)}. Yang terakhir jawabannya.`,
  }),
  nabungNaik: ({ a, b, n }) => ({
    tanya: `Bulan pertama kamu menabung ${rb(a)}. Tiap bulan berikutnya tambah ${rb(b)} dari bulan sebelumnya.`, cari: `Total tabungan setelah ${n} bulan`, isi: uang,
    arti: 'Setoranmu makin besar tiap bulan. Pasangkan bulan pertama dengan bulan terakhir.',
    cara: [`Setoran bulan ke-${n}: ${rb(a)} + ${n - 1} × ${rb(b)} = ${rb(a + (n - 1) * b)}.`, `${n} × (${rb(a)} + ${rb(a + (n - 1) * b)}) ÷ 2 = ${isiUang(n * (2 * a + (n - 1) * b) / 2)}`],
    lain: `Pisahkan setoran tetap dan tambahannya. Tetap: ${n} × ${rb(a)} = ${rb(n * a)}. Tambahan: ${n * (n - 1) / 2} × ${rb(b)} = ${rb(b * n * (n - 1) / 2)}, karena 1 + 2 + ... + ${n - 1} itu ${n * (n - 1) / 2}. Jumlahnya ${rb(n * (2 * a + (n - 1) * b) / 2)}.`,
  }),
  takHingga: ({ a, q }) => ({
    tanya: `${a} + ${a}/${q} + ${a}/${q * q} + ... terus tanpa henti`, cari: 'Jumlahnya mendekati berapa',
    arti: `Tiap suku cuma 1/${q} dari yang sebelumnya. Tambahannya makin kecil, jadi jumlahnya berhenti di satu angka.`,
    cara: [`Rumusnya a ÷ (1 − r). Di sini a = ${a} dan r = 1/${q}, jadi 1 − r = ${q - 1}/${q}.`, `${a} × ${q} ÷ ${q - 1} = ${a * q / (q - 1)}`],
    lain: `Sebut jumlahnya S. Kalau ${a} yang pertama dibuang, sisanya sama persis dengan S yang dibagi ${q}. Jadi ${a} itu ${q - 1}/${q} dari S, dan S = ${a}${q > 2 ? ` ÷ ${q - 1}` : ''} × ${q} = ${a * q / (q - 1)}.`,
  }),

  perbandingan: ({ a, b, c, f }) => { const [x, y] = [[a, c], [b, c], [a, b]][f]; return {
    tanya: `Lihat sudut A di gambar.`, cari: `${FUNGSI[f]} A, paling sederhana`, isi: PECAH,
    arti: `${FUNGSI[f]} itu ${SISI[f][0]} dibagi ${SISI[f][1]}. Sisi depan ada di seberang sudut A. Sisi samping menempel di sudut A. Sisi miring yang paling panjang.`,
    cara: [`${SISI[f][0].replace('s', 'S')} = ${x}. ${SISI[f][1].replace('s', 'S')} = ${y}. Jadi ${x}/${y}.`, ringkas(x, y)],
    lain: ((g) => (g > 1 ? `Kecilkan segitiganya dulu: semua sisi dibagi ${g} jadi ${a / g}, ${b / g}, ${c / g}. Sudutnya tidak berubah, jadi langsung ${x / g}/${y / g}.` : `Lihat dari sudut lancip satunya: sisi depan dan sampingnya bertukar. Jadi ${['sin A sama dengan cos', 'cos A sama dengan sin', 'tan A kebalikan dari tan'][f]} sudut itu${f === 2 ? `, yaitu kebalikan dari ${b}/${a}, jadi ${a}/${b}` : `, yaitu ${x}/${y}`}.`))(fpb(fpb(a, b), c)),
  }; },
  sudutIstimewa: ({ j, s }) => ({
    ...[
      { tanya: `Sudut A = 30°. Sisi miringnya ${s} cm.`, cari: 'Sisi depan sudut A', cara: ['sin 30° = 1/2, artinya sisi depan itu setengah sisi miring.', `${s} ÷ 2 = ${s / 2}`] },
      { tanya: `Sudut A = 60°. Sisi miringnya ${s} cm.`, cari: 'Sisi samping sudut A', cara: ['cos 60° = 1/2, artinya sisi samping itu setengah sisi miring.', `${s} ÷ 2 = ${s / 2}`] },
      { tanya: `Sudut A = 45°. Sisi sampingnya ${s} cm.`, cari: 'Sisi depan sudut A', cara: ['tan 45° = 1, artinya sisi depan dan sisi samping sama panjang.', `Jadi sisi depannya juga ${s}`] },
      { tanya: `Sudut A = 30°. Sisi depannya ${s} cm.`, cari: 'Sisi miringnya', cara: ['sin 30° = 1/2, artinya sisi miring itu dua kali sisi depan.', `2 × ${s} = ${2 * s}`] },
    ][j], isi: [['', 'cm']],
    arti: 'Sudut 30°, 45°, dan 60° punya nilai yang enak: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.',
    lain: [`Cerminkan segitiganya. Dua segitiga kembar jadi segitiga sama sisi dengan sisi ${s} cm. Sisi depannya cuma setengah: ${s} ÷ 2 = ${s / 2}.`, `Belah segitiga sama sisi ${s} cm tepat di tengah. Sudut bawahnya tetap 60°, dan alasnya tinggal ${s} ÷ 2 = ${s / 2}.`, `Belah persegi lewat garis miringnya. Sudutnya jadi 45°, dan dua sisinya tetap sama panjang: ${s}.`, `Cerminkan segitiganya. Sisi depannya jadi ${s} + ${s} = ${2 * s}, dan bentuknya segitiga sama sisi. Jadi sisi miringnya juga ${2 * s}.`][j],
  }),
  cariSisiTrig: ({ x, y, f, s }) => ({
    tanya: `${FUNGSI[f]} A = ${x}/${y}. ${SISI[f][1].replace('s', 'S')}nya ${s} cm.`, cari: SISI[f][0].replace('s', 'S'), isi: [['', 'cm']],
    arti: `${FUNGSI[f]} A = ${x}/${y} artinya: kalau ${SISI[f][1]} dibagi jadi ${y} bagian, ${SISI[f][0]} sepanjang ${x} bagian.`,
    cara: [`Satu bagian: ${s} ÷ ${y} = ${s / y} cm.`, `${x} × ${s / y} = ${x * s / y}`],
    lain: `Kali silang: ${x} × ${s} = ${x * s}, lalu ${x * s} ÷ ${y} = ${x * s / y}.`,
  }),
  kuadran: ({ k, s }) => ({
    ...[
      { tanya: `sin ${s}° = sin ?°`, cara: ['Antara 90° dan 180°: sin sudutnya sama dengan sin (180° − sudut).', `180 − ${s} = ${180 - s}`] },
      { tanya: `cos ${s}° = −cos ?°`, cara: ['Antara 90° dan 180°: cos bernilai negatif. Sudutnya 180° − sudut.', `180 − ${s} = ${180 - s}`] },
      { tanya: `sin ${s}° = −sin ?°`, cara: ['Antara 180° dan 270°: sin bernilai negatif. Sudutnya sudut − 180°.', `${s} − 180 = ${s - 180}`] },
      { tanya: `tan ${s}° = tan ?°`, cara: ['Antara 180° dan 270°: tan bernilai positif. Sudutnya sudut − 180°.', `${s} − 180 = ${s - 180}`] },
      { tanya: `cos ${s}° = cos ?°`, cara: ['Antara 270° dan 360°: cos bernilai positif. Sudutnya 360° − sudut.', `360 − ${s} = ${360 - s}`] },
      { tanya: `sin ${s}° = cos ?°`, cara: ['sin dan cos saling melengkapi. Kedua sudutnya berjumlah 90°.', `90 − ${s} = ${90 - s}`] },
    ][k], cari: 'Sudutnya, antara 0° dan 90°', besar: true, isi: [['', '°']],
    arti: 'Bayangkan jarum yang berputar di lingkaran. Cari sudut kecil yang tinggi atau jarak mendatarnya sama.',
    lain: k === 5 ? `Gambar segitiga siku-siku dengan sudut ${s}°. Sudut lancip satunya ${90 - s}°. Sisi depan yang satu adalah sisi samping yang lain, jadi sin dan cos bertukar.` : `Lihat jarumnya: jaraknya ke garis mendatar cuma ${k === 4 ? 360 - s : Math.abs(180 - s)}°. ${['Jarumnya di atas, jadi sin tetap positif.', 'Jarumnya di kiri, jadi cos negatif.', 'Jarumnya di bawah, jadi sin negatif.', 'Jarumnya di kiri bawah. Minus dibagi minus jadi plus, jadi tan positif.', 'Jarumnya di kanan, jadi cos tetap positif.'][k]}`,
  }),
  luasSinus: ({ a, b }) => ({
    tanya: `Segitiga punya dua sisi ${a} cm dan ${b} cm. Sudut di antara keduanya 30°.`, cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Tinggi segitiganya tidak diketahui, tapi bisa pakai sudutnya. Luas = 1/2 × sisi × sisi × sin sudut.',
    cara: [`sin 30° = 1/2, jadi luas = 1/2 × ${a} × ${b} × 1/2.`, `${a * b} ÷ 4 = ${a * b / 4}`],
    lain: `Cari tingginya. Sisi ${b} cm yang miring 30° tingginya setengahnya, ${koma(b / 2)} cm. Luas = alas × tinggi ÷ 2: ${a} × ${koma(b / 2)} ÷ 2 = ${a * b / 4}.`,
  }),
  cosinus: ({ a, b }) => { const c2 = a * a + b * b - a * b; return {
    tanya: `Segitiga punya dua sisi ${a} cm dan ${b} cm. Sudut di antara keduanya 60°.`, cari: 'Sisi di depan sudut 60°', isi: [['', 'cm']],
    arti: 'Mirip Pythagoras, tapi dikurangi sedikit karena sudutnya bukan 90°. Rumusnya c² = a² + b² − 2ab cos C.',
    cara: [`cos 60° = 1/2, jadi c² = ${a * a} + ${b * b} − ${a * b} = ${c2}.`, `√${c2} = ${Math.round(Math.sqrt(c2))}`],
    lain: `Khusus 60° ada bentuk singkatnya: kuadrat selisih ditambah hasil kali. ${Math.abs(a - b)}² + ${a} × ${b} = ${c2}, dan ${Math.round(Math.sqrt(c2))} × ${Math.round(Math.sqrt(c2))} = ${c2}.`,
  }; },
  menara: ({ s, t, v }) => ({
    tanya: `Kamu berdiri ${s} m dari ${['menara', 'pohon', 'gedung'][v]}. Untuk melihat puncaknya, kamu mendongak 45°. Matamu ${t} m dari tanah.`, cari: `Tinggi ${['menaranya', 'pohonnya', 'gedungnya'][v]}`, isi: [['', 'm']],
    arti: 'Garis pandangmu mulai dari mata, bukan dari tanah. Cari dulu tinggi dari mata ke puncak.',
    cara: [`tan 45° = 1, jadi dari mata ke puncak sama dengan jaraknya: ${s} m.`, `Tambah tinggi mata: ${s} + ${t} = ${s + t}`],
    lain: `Teruskan garis pandangmu ke belakang sampai menyentuh tanah, yaitu ${t} m di belakangmu. Dari titik itu jaraknya ${s} + ${t} = ${s + t} m, dan sudut 45° berarti tingginya sama.`,
  }),

  caraKali: ({ a, b, c, v }) => { const [x, y, z] = [['baju', 'celana', 'sepatu'], ['makanan', 'minuman', 'camilan'], ['warna', 'ukuran', 'gambar']][v]; return {
    tanya: `Ada ${a} ${x}, ${b} ${y}, dan ${c} ${z}. Kamu pilih satu dari masing-masing.`, cari: 'Banyaknya pilihan paket',
    arti: `Tiap ${x} bisa dipasangkan dengan semua ${y}. Tiap pasangan itu bisa ditambah semua ${z}.`,
    cara: [`${a} ${x} × ${b} ${y} = ${a * b} pasangan.`, `${a * b} × ${c} = ${a * b * c}`],
    lain: `Mulai dari belakang: ${b} ${y} × ${c} ${z} jadi ${b * c} pasangan. Lalu ${b * c} × ${a} = ${a * b * c}. Urutan memilihnya tidak mengubah hasil.`,
  }; },
  jalanDua: ({ a, b, c, d }) => ({
    tanya: `Dari rumah ke kampus bisa lewat pasar atau lewat taman. Lewat pasar: ${a} jalan, lalu ${b} jalan. Lewat taman: ${c} jalan, lalu ${d} jalan.`, cari: 'Banyaknya rute',
    arti: 'Jalan yang bersambung dikalikan. Pilihan yang terpisah (pasar atau taman) dijumlahkan.',
    cara: [`Lewat pasar ${a} × ${b} = ${a * b}. Lewat taman ${c} × ${d} = ${c * d}.`, `${a * b} + ${c * d} = ${a * b + c * d}`],
    lain: `Lewat jebakannya: (${a} + ${c}) × (${b} + ${d}) = ${(a + c) * (b + d)}. Itu kebanyakan, karena ikut menghitung rute yang pindah dari pasar ke taman atau sebaliknya: ${a} × ${d} + ${c} × ${b} = ${a * d + c * b}. Buang: ${(a + c) * (b + d)} − ${a * d + c * b} = ${a * b + c * d}.`,
  }),
  permutasi: ({ n, k, v }) => ({
    tanya: `${[`Ada ${n} pelari. Dicari juara 1${k > 2 ? ', 2, dan 3' : ' dan 2'}.`, `Ada ${n} calon. Dipilih ketua${k > 2 ? ', wakil, dan sekretaris' : ' dan wakil'}.`, `Ada ${n} lagu. Kamu putar ${k} lagu berbeda berurutan.`][v]}`, cari: 'Banyaknya susunan',
    arti: 'Urutannya penting. Ditukar posisinya, hasilnya jadi beda. Yang sudah dipilih tidak bisa dipilih lagi.',
    cara: [`Pilihan pertama ada ${n}, berikutnya ${n - 1}${k > 2 ? `, lalu ${n - 2}` : ''}.`, `${turun(n, k)} = ${fak(n) / fak(n - k)}`],
    lain: `Pilih dulu tanpa urutan: ada ${kombi(n, k)} kelompok. Tiap kelompok bisa disusun ${fak(k)} cara. ${kombi(n, k)} × ${fak(k)} = ${fak(n) / fak(n - k)}.`,
  }),
  pengurus: ({ a, b }) => ({
    tanya: `Ada ${a} putra dan ${b} putri. Ketua dipilih dari putra. Sekretaris dan bendahara dari putri, dua orang berbeda.`, cari: 'Banyaknya susunan pengurus',
    arti: 'Isi jabatannya satu per satu, lalu kalikan banyaknya pilihan.',
    cara: [`Ketua: ${a} pilihan. Sekretaris: ${b} pilihan. Bendahara: tinggal ${b - 1}.`, `${a} × ${b} × ${b - 1} = ${a * b * (b - 1)}`],
    lain: `Pilih dua putri dulu tanpa jabatan: ${b} × ${b - 1} ÷ 2 = ${b * (b - 1) / 2} pasang. Tiap pasang bisa bertukar jabatan, jadi ${b * (b - 1)}. Kalikan ketuanya: ${b * (b - 1)} × ${a} = ${a * b * (b - 1)}.`,
  }),
  sandi: ({ n, k }) => ({
    tanya: `Kode koper terdiri dari ${k} angka. Tiap angka dari 1 sampai ${n}, dan boleh kembar.`, cari: 'Ada berapa kode yang bisa dibuat',
    arti: `Tiap roda bebas dipilih, selalu ada ${n} pilihan.`,
    cara: [`${kali(n, k)}, karena ada ${k} roda.`, `${n < 2 ? 1 : pk(n, k)} = ${n ** k}`],
    lain: `Tambah rodanya satu per satu: ${deretan(k, (i) => n ** (i + 1))}. Tiap roda baru mengalikan banyaknya kode dengan ${n}.`,
  }),
  kombinasi: ({ n, k, v }) => ({
    tanya: [`Dari ${n} siswa dipilih ${k} orang untuk ikut lomba.`, `Dari ${n} rasa es krim kamu ambil ${k} rasa berbeda.`, `Dari ${n} buku kamu pinjam ${k} buku.`][v], cari: 'Banyaknya pilihan',
    arti: 'Urutannya tidak penting. A dan B sama saja dengan B dan A, jadi jangan dihitung dua kali.',
    cara: [`Kalau urutan dihitung: ${turun(n, k)} = ${fak(n) / fak(n - k)}.`, `Tiap kelompok terhitung ${fak(k)} kali: ${fak(n) / fak(n - k)} ÷ ${fak(k)} = ${kombi(n, k)}`],
    lain: `Tandai satu pilihan, sebut A. Yang memakai A: ${kombi(n - 1, k - 1)}. Yang tidak memakai A: ${kombi(n - 1, k)}. ${kombi(n - 1, k - 1)} + ${kombi(n - 1, k)} = ${kombi(n, k)}.`,
  }),
  timCampur: ({ a, m: x, b, n }) => ({
    tanya: `Ada ${a} putra dan ${b} putri. Kamu mau bikin tim isi ${x} putra dan ${n} putri.`, cari: 'Ada berapa tim yang bisa dibuat',
    arti: 'Hitung pilihan putra dan pilihan putri sendiri-sendiri. Urutan di dalam tim tidak penting.',
    cara: [`Putra: ${x === 1 ? a : `${a} × ${a - 1} ÷ 2 = ${kombi(a, 2)}`}. Putri: ${b} × ${b - 1} ÷ 2 = ${kombi(b, 2)}.`, `${kombi(a, x)} × ${kombi(b, n)} = ${kombi(a, x) * kombi(b, n)}`],
    lain: `Pasangan putri bisa didaftar berurutan: ${deretan(b - 1, (i) => b - 1 - i, ' + ')} = ${kombi(b, 2)}. Tiap pasangan bertemu ${kombi(a, x)} pilihan putra: ${kombi(b, 2)} × ${kombi(a, x)} = ${kombi(a, x) * kombi(b, n)}.`,
  }),
  jabatTangan: ({ n }) => ({
    tanya: `Ada ${n} orang. Tiap orang bersalaman sekali dengan semua orang lain.`, cari: 'Ada berapa kali salaman',
    arti: `Tiap orang berjabat dengan ${n - 1} orang lain. Tapi satu jabat tangan dilakukan berdua, jadi jangan dihitung dua kali.`,
    cara: [`${n} × ${n - 1} = ${n * (n - 1)}, tapi semuanya terhitung dua kali.`, `${n * (n - 1)} ÷ 2 = ${n * (n - 1) / 2}`],
    lain: `Bayangkan mereka datang satu per satu. Orang ke-2 berjabat 1 kali, orang ke-3 berjabat 2 kali, sampai orang ke-${n} berjabat ${n - 1} kali. Jumlahkan 1 sampai ${n - 1}: ${n * (n - 1) / 2}.`,
  }),
  peluangBola: ({ a, b }) => ({
    tanya: `Kantong berisi ${a} bola merah dan ${b} bola biru. Kamu ambil satu tanpa melihat.`, cari: 'Peluang dapat merah, paling sederhana', isi: PECAH,
    arti: 'Peluang itu yang diinginkan dibagi semua kemungkinan.',
    cara: [`Merah ${a}, semuanya ${a + b}. Jadi ${a}/${a + b}.`, ringkas(a, a + b)],
    lain: `Hitung kebalikannya: peluang biru ${b}/${a + b}. Jadi peluang merah 1 − ${b}/${a + b} = ${a}/${a + b}${fpb(a, b) > 1 ? `, disederhanakan jadi ${a / fpb(a, b)}/${(a + b) / fpb(a, b)}` : ''}.`,
  }),
  peluangDuaBola: ({ a, b }) => { const n = a + b; return {
    tanya: `Kantong berisi ${a} bola merah dan ${b} bola biru. Kamu ambil satu, lalu ambil satu lagi. Bola pertama tidak dimasukkan lagi.`, cari: 'Peluang dua-duanya merah, paling sederhana', isi: PECAH,
    arti: 'Setelah satu merah terambil, sisa merah dan sisa semua bola berkurang satu. Dua kejadian berurutan: peluangnya dikali.',
    cara: [`Pertama ${a}/${n}, kedua ${a - 1}/${n - 1}. Dikali jadi ${a * (a - 1)}/${n * (n - 1)}.`, ringkas(a * (a - 1), n * (n - 1))],
    lain: ((x, y) => `Hitung pasangannya, tanpa urutan. Pasangan merah: ${a} × ${a - 1} ÷ 2 = ${x}. Semua pasangan: ${n} × ${n - 1} ÷ 2 = ${y}. Jadi ${x}/${y}${fpb(x, y) > 1 ? ` = ${x / fpb(x, y)}/${y / fpb(x, y)}` : ''}.`)(a * (a - 1) / 2, n * (n - 1) / 2),
  }; },
  kuartil: ({ x }) => { const u = [...x].sort((a, b) => a - b); return {
    tanya: x.join(', '), cari: 'Kuartil bawah (Q1) dan kuartil atas (Q3)', besar: true, isi: [['Q1', ''], ['Q3', '']],
    arti: 'Urutkan dulu. Median membelah data jadi dua. Q1 itu tengahnya belahan kiri, Q3 tengahnya belahan kanan.',
    cara: [`Urutkan: ${u.join(', ')}. Mediannya ${u[3]}, jangan ikut dihitung di belahannya.`, `Belahan kiri ${u.slice(0, 3).join(', ')}: Q1 = ${u[1]}. Belahan kanan ${u.slice(4).join(', ')}: Q3 = ${u[5]}`],
    lain: `Pakai nomor urut. Ada 7 angka: (7 + 1) ÷ 4 = 2, jadi Q1 urutan ke-2 dan Q3 urutan ke-2 dari belakang. Setelah diurutkan itu ${u[1]} dan ${u[5]}.`,
  }; },
  rataTabel: ({ x, f }) => { const t = x.reduce((s, n, i) => s + n * f[i], 0), n = f[0] + f[1] + f[2]; return {
    tanya: x.map((y, i) => `Nilai ${y}: ${f[i]} anak`).join('. ') + '.', cari: 'Rata-rata nilainya',
    arti: `Bukan cuma merata-ratakan ${x.join(', ')}, karena banyak anaknya beda-beda. Kumpulkan semua nilai dari ${n} anak dulu.`,
    cara: [`Total nilai: ${x.map((y, i) => `${y} × ${f[i]}`).join(' + ')} = ${t}.`, `${t} ÷ ${n} anak = ${t / n}`],
    lain: ((s) => `Pakai patokan ${x[1]}. ${f[0]} anak kurang 5 dan ${f[2]} anak lebih 5, jadi selisihnya 5 × ${mk(f[2] - f[0])} = ${m(s)}. Bagi ${n} anak: ${m(s)} ÷ ${n} = ${m(s / n)}. Jadi ${x[1]} ${tambah(s / n)} = ${t / n}.`)(5 * (f[2] - f[0])),
  }; },
  ragam: ({ x }) => { const g = x.reduce((a, b) => a + b) / 4, k = x.map((y) => (y - g) ** 2), t = k.reduce((a, b) => a + b); return {
    tanya: x.join(', '), cari: 'Seberapa menyebar datanya (ragam)', besar: true,
    arti: 'Ragam mengukur seberapa menyebar datanya. Cari jarak tiap angka ke rata-rata, kuadratkan, lalu rata-ratakan.',
    cara: [`Rata-ratanya ${g}. Kuadrat jaraknya: ${k.join(', ')}.`, `(${k.join(' + ')}) ÷ 4 = ${t / 4}`],
    lain: ((q) => `Rata-rata dari kuadrat, dikurangi kuadrat dari rata-rata. (${x.map((y) => y * y).join(' + ')}) ÷ 4 = ${koma(q)}. Lalu ${koma(q)} − ${g * g} = ${t / 4}.`)(x.reduce((a, y) => a + y * y, 0) / 4),
  }; },
});

function akar(b, c, tanya) {
  const D = Math.sqrt(b * b - 4 * c), p = (-b - D) / 2, q = (-b + D) / 2;
  return {
    tanya, cari: 'Dua nilai x, yang kecil dulu', besar: true, isi: [['x =', ''], ['x =', '']],
    arti: `Cari dua angka yang kalau dikali jadi ${m(c)} dan kalau dijumlah jadi ${m(b)}. Lalu tandanya dibalik.`,
    cara: [`Dua angkanya ${m(-q)} dan ${m(-p)}: dikali ${m(c)}, dijumlah ${m(b)}. Jadi (x ${tambah(-q)})(x ${tambah(-p)}) = 0.`, `Buat tiap kurung jadi 0: x = ${m(p)} atau x = ${m(q)}`],
    lain: `Cara Profesor Po-Shen Loh: dua jawabannya sama jauh dari titik tengah, ${m(-b)} ÷ 2 = ${koma(-b / 2)}. Kuadrat jaraknya ${koma(b * b / 4)} ${tambah(-c)} = ${koma(D * D / 4)}, jadi jaraknya ${koma(D / 2)}. Mundur dan maju dari tengah: ${m(p)} dan ${m(q)}.`,
  };
}
