// Kalimat soal SMA dan dewasa muda. Bentuknya sama dengan teks-remaja.js. Uang dalam ribuan: 2.500 berarti Rp2.500.000.
import { SOAL, BARANG, m, mk, kx, tambah, pk, rp, tulisSisi } from './teks-remaja.js';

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
const fpb = (a, b) => (b ? fpb(b, a % b) : a);
const ringkas = (a, b) => { const g = fpb(a, b); return g > 1 ? `Bagi atas dan bawah dengan ${g}: ${a / g}/${b / g}` : `${a}/${b} sudah paling sederhana`; };
const PECAH = [['', '/'], ['', '']];

Object.assign(SOAL, {
  bungaBulan: ({ T, p, n }) => ({
    tanya: `Kamu menabung ${rb(T)} di bank. Bunganya ${p}% setahun. Kamu simpan ${n} bulan.`, cari: 'Bunga yang didapat', isi: uang,
    arti: `${p}% itu untuk setahun penuh, yaitu 12 bulan. Kamu cuma menyimpan ${n} bulan, jadi ambil ${n}/12-nya.`,
    cara: [`Bunga setahun: ${p}% × ${rb(T)} = ${rb(T * p / 100)}.`, `${rb(T * p / 100)} × ${n} ÷ 12 = ${isiUang(T * p * n / 1200)}`],
  }),
  bungaTahun: ({ T, p, n }) => ({
    tanya: `Kamu menabung ${rb(T)} dengan bunga ${p}% setahun. Bunganya selalu dihitung dari uang awal. Kamu simpan ${n} tahun.`, cari: 'Uangmu di akhir', isi: uang,
    arti: 'Ini bunga sederhana: tiap tahun dapat bunga yang sama besar. Jangan lupa tambah uang awalnya.',
    cara: [`Bunga setahun ${rb(T * p / 100)}. Selama ${n} tahun: ${rb(T * p * n / 100)}.`, `${rb(T)} + ${rb(T * p * n / 100)} = ${isiUang(T + T * p * n / 100)}`],
  }),
  cicilan: ({ n, c, h, v }) => ({
    tanya: `${['HP', 'Laptop', 'Kamera', 'Sepeda'][v]} harga tunai ${rb(h)}. Kalau dicicil, ${rb(c)} per bulan selama ${n} bulan.`, cari: 'Berapa lebih mahal kalau dicicil', isi: uang,
    arti: 'Hitung semua uang yang keluar kalau dicicil, lalu bandingkan dengan harga tunainya.',
    cara: [`Total cicilan: ${n} × ${rb(c)} = ${rb(n * c)}.`, `${rb(n * c)} − ${rb(h)} = ${isiUang(n * c - h)}`],
  }),
  paylater: ({ h, b, n }) => ({
    tanya: `Kamu belanja ${rb(h)} pakai paylater selama ${n} bulan. Biayanya ${b}% dari belanjaan tiap bulan.`, cari: 'Total biaya tambahannya', isi: uang,
    arti: `Tiap bulan kamu bayar biaya ${b}% dari ${rb(h)}, sebanyak ${n} kali. ${b}% kelihatannya kecil, tapi dibayar berulang.`,
    cara: [`Biaya sebulan: ${b}% × ${rb(h)} = ${rb(h * b / 100)}.`, `${n} × ${rb(h * b / 100)} = ${isiUang(h * b * n / 100)}`],
  }),
  mahalPersen: ({ h, n, c }) => ({
    tanya: `Harga tunai ${rb(h)}. Dicicil ${n} bulan, tiap bulan ${rb(c)}.`, cari: 'Berapa persen lebih mahal kalau dicicil', isi: [['', '%']],
    arti: 'Cari selisihnya dulu. Lalu selisih itu berapa persen dari harga tunai?',
    cara: [`Total cicilan ${rb(n * c)}. Selisihnya ${rb(n * c - h)}.`, `${rb(n * c - h)} ÷ ${rb(h)} × 100 = ${Math.round((n * c - h) / h * 100)}%`],
  }),
  diskonGanda: ({ T, p, q, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rb(T)}. Diskon ${p}% + ${q}%.`, cari: 'Yang dibayar', isi: uang,
    arti: `Diskon kedua dihitung dari harga yang sudah dipotong, bukan dari harga awal. Jadi tidak sama dengan diskon ${p + q}%.`,
    cara: [`Setelah diskon ${p}%: ${rb(T * (100 - p) / 100)}.`, `Dipotong ${q}% lagi: ${isiUang(T * (100 - p) * (100 - q) / 10000)}`],
  }),
  diskonSetara: ({ p, q }) => ({
    tanya: `Diskon ${p}% + ${q}%`, cari: 'Sama dengan satu diskon berapa persen', besar: true, isi: [['', '%']],
    arti: 'Bayangkan harga barangnya Rp100. Potong dua kali, lalu lihat totalnya turun berapa.',
    cara: [`Dari 100 jadi ${100 - p}. Potong ${q}% lagi: jadi ${(100 - p) * (100 - q) / 100}.`, `100 − ${(100 - p) * (100 - q) / 100} = ${p + q - p * q / 100}, jadi ${p + q - p * q / 100}%`],
  }),
  patungan: ({ T, n }) => ({
    tanya: `Kamu dan teman-teman makan bareng, total ${rb(T)}, belum termasuk pajak 10%. Dibagi rata ${n} orang.`, cari: 'Bayar per orang', isi: uang,
    arti: 'Tambah pajaknya dulu ke total, baru dibagi rata.',
    cara: [`Pajaknya 10% × ${rb(T)} = ${rb(T / 10)}. Totalnya ${rb(T * 11 / 10)}.`, `${rb(T * 11 / 10)} ÷ ${n} = ${isiUang(T * 11 / 10 / n)}`],
  }),
  anggaran: ({ G, b }) => ({
    tanya: `Gajimu ${rb(G)}. Kamu pakai aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan.`, cari: `Jatah ${{ 50: 'kebutuhan', 30: 'keinginan', 20: 'tabungan' }[b]}`, isi: uang,
    arti: `Gajinya dibagi tiga pos. Yang ditanya cuma pos ${{ 50: 'kebutuhan', 30: 'keinginan', 20: 'tabungan' }[b]}, yaitu ${b}%.`,
    cara: [`10% dari ${rb(G)} itu ${rb(G / 10)}.`, `${b}% berarti ${b / 10} kalinya: ${isiUang(G * b / 100)}`],
  }),
  lembur: ({ G, j, n }) => ({
    tanya: `Gaji pokokmu ${rb(G)}. Uang lembur ${rb(j)} per jam. Bulan ini kamu lembur ${n} jam.`, cari: 'Gaji bulan ini', isi: uang,
    arti: 'Hitung uang lemburnya dulu, lalu tambah gaji pokok.',
    cara: [`Lembur: ${n} × ${rb(j)} = ${rb(n * j)}.`, `${rb(G)} + ${rb(n * j)} = ${isiUang(G + n * j)}`],
  }),
  sisaGaji: ({ G, k, m: x }) => ({
    tanya: `Gajimu ${rb(G)}. Kos ${rb(k)} sebulan. Makan dan transpor ${rb(x)} sehari, selama 30 hari.`, cari: 'Sisa uangmu', isi: uang,
    arti: 'Ubah pengeluaran harian jadi sebulan dulu, baru kurangi semuanya dari gaji.',
    cara: [`Makan dan transpor: 30 × ${rb(x)} = ${rb(30 * x)}.`, `${rb(G)} − ${rb(k)} − ${rb(30 * x)} = ${isiUang(G - k - 30 * x)}`],
  }),
  majemuk: ({ T, p, n, v }) => ({
    tanya: [`Modal usahamu ${rb(T)}. Tiap tahun tumbuh ${p}% dari modal terakhir.`, `Biaya kursus ${rb(T)}. Tiap tahun naik ${p}% dari harga terakhir.`][v], cari: `${['Modalmu', 'Biayanya'][v]} setelah ${n} tahun`, isi: uang,
    arti: `Tahun kedua, ${p}%-nya dihitung dari angka yang sudah naik. Makanya naiknya makin besar.`,
    cara: [`Tahun ke-1: ${rb(T)} + ${p}% = ${rb(T * (100 + p) / 100)}. Ulangi dari angka baru itu.`, `Setelah ${n} tahun: ${isiUang(Math.round(T * (100 + p) ** n / 100 ** n))}`],
  }),
  susut: ({ T, p, n, v }) => ({
    tanya: `Harga ${['motor', 'laptop'][v]} ${rb(T)}. Tiap tahun turun ${p}% dari harga terakhir.`, cari: `Harganya setelah ${n} tahun`, isi: uang,
    arti: `Tahun kedua, ${p}%-nya dihitung dari harga yang sudah turun. Makanya turunnya makin kecil.`,
    cara: [`Tahun ke-1: ${rb(T)} − ${p}% = ${rb(T * (100 - p) / 100)}. Ulangi dari angka baru itu.`, `Setelah ${n} tahun: ${isiUang(Math.round(T * (100 - p) ** n / 100 ** n))}`],
  }),

  nilaiKuadrat: ({ a, b, c, x }) => ({
    tanya: `f(x) = ${kuadrat(a, b, c)}`, cari: `f(${m(x)})`, besar: true,
    arti: `f(x) itu seperti mesin. Masukkan ${m(x)}, semua x di rumusnya diganti ${m(x)}, lalu hitung.`,
    cara: [`Ganti x: ${a > 1 ? a + ' × ' : ''}${mk(x)}² ${tambah(b)} × ${mk(x)} ${tambah(c)}.`, `${m(a * x * x)} ${tambah(b * x)} ${tambah(c)} = ${m(a * x * x + b * x + c)}`],
  }),
  cariMasukan: ({ a, b, h }) => ({
    tanya: rumus(a, b) + utuh(`, f(x) = ${m(h)}`), cari: 'Nilai x', besar: true,
    arti: `Hasil mesinnya ${m(h)}. Angka berapa yang tadi dimasukkan?`,
    cara: [`${tulisSisi(a, b)} = ${m(h)}, jadi ${kx(a)} = ${m(h - b)}.`, `x = ${m(h - b)}${a === 1 ? '' : ` ÷ ${mk(a)} = ${m((h - b) / a)}`}`],
  }),
  komposisi: ({ a, b, c, d, x }) => ({
    tanya: `${rumus(a, b)}, ${rumus(c, d, 'g')}`, cari: `f(g(${x}))`, besar: true,
    arti: `Dua mesin disambung. Masukkan ${x} ke g dulu, hasilnya baru dimasukkan ke f.`,
    cara: [`g(${x}) = ${c} × ${x} ${tambah(d)} = ${m(c * x + d)}.`, `f(${m(c * x + d)}) = ${a} × ${mk(c * x + d)} ${tambah(b)} = ${m(a * (c * x + d) + b)}`],
  }),
  rumusKomposisi: ({ a, b, c, d }) => ({
    tanya: `${rumus(a, b)}, ${rumus(c, d, 'g')}`, cari: 'Rumus f(g(x))', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Ganti x di rumus f dengan seluruh g(x), yaitu ${tulisSisi(c, d)}. Lalu buka kurungnya.`,
    cara: [`f(g(x)) = ${a}(${tulisSisi(c, d)}) + ${b}.`, `= ${a * c}x + ${a * d} + ${b} = ${a * c}x + ${a * d + b}`],
  }),
  invers: ({ a, b, h }) => ({
    tanya: `f(x) = ${tulisSisi(a, b)}`, cari: `${pk('f', -1)}(${m(h)})`, besar: true,
    arti: `${pk('f', -1)} itu mesin yang dijalankan mundur. Hasilnya ${m(h)}, angka asalnya berapa?`,
    cara: [`Lakukan kebalikannya dari belakang: ${b > 0 ? 'kurangi' : 'tambah'} ${Math.abs(b)}, lalu bagi ${a}.`, `(${m(h)} ${tambah(-b)}) ÷ ${a} = ${m((h - b) / a)}`],
  }),
  akarKuadrat: ({ b, c }) => akar(b, c, `${kuadrat(1, b, c)} = 0`),
  akarFaktor: ({ b, c, p, q }) => ({ ...akar(b, c, `(x ${tambah(-p)})(x ${tambah(-q)}) = 0`), arti: 'Kalau dua angka dikali hasilnya 0, pasti salah satunya 0. Jadi cari x yang membuat tiap kurung jadi 0.', cara: ['Buat tiap kurung jadi 0. Tandanya berbalik.', `x = ${m(p)} atau x = ${m(q)}`] }),
  puncak: ({ b, c }) => { const h = -b / 2, k = c - h * h; return {
    tanya: `y = ${kuadrat(1, b, c)}`, cari: 'Titik paling bawahnya', besar: true, isi: [['x =', ''], ['y =', '']],
    arti: 'Grafiknya berbentuk mangkuk. Cari letak dasarnya: x-nya di mana, dan y-nya berapa.',
    cara: [`x = −b ÷ 2a. Di sini b = ${m(b)} dan a = 1, jadi x = ${m(h)}.`, `Masukkan x = ${m(h)}: ${h * h} ${tambah(b * h)} ${tambah(c)} = ${m(k)}, jadi y = ${m(k)}`],
  }; },
  puncakBola: ({ b, c }) => { const h = b / 2; return {
    tanya: `Bola dilempar. Tingginya setelah t detik: h = −t² + ${b}t + ${c} meter.`, cari: 'Kapan paling tinggi, dan setinggi apa', isi: [['detik', ''], ['tinggi', 'm']],
    arti: 'Bolanya naik lalu turun. Titik tertingginya ada di puncak lengkungan.',
    cara: [`t = −b ÷ 2a = −${b} ÷ (−2) = ${h}.`, `Masukkan t = ${h}: −${h * h} + ${b * h} + ${c} = ${h * h + c} meter`],
  }; },
  diskriminan: ({ a, b, c }) => { const D = b * b - 4 * a * c; return {
    tanya: `${kuadrat(a, b, c)} = 0`, cari: 'Diskriminan (D)', besar: true,
    arti: 'D memberi tahu banyaknya jawaban x. D positif: ada dua. D nol: ada satu. D negatif: tidak ada. Rumusnya D = b² − 4ac.',
    cara: [`a = ${a}, b = ${m(b)}, c = ${m(c)}. Jadi D = ${mk(b)}² − 4 × ${a} × ${mk(c)}.`, `${b * b} ${tambah(-4 * a * c)} = ${m(D)}`],
  }; },
  jumlahAkar: ({ a, b, c }) => ({
    tanya: `${kuadrat(a, b, c)} = 0`, cari: 'Jumlah dan hasil kali kedua akarnya', besar: true, isi: [['jumlah', ''], ['kali', '']],
    arti: 'Akar itu nilai x yang membuat persamaannya benar. Jumlah dan hasil kalinya bisa dicari tanpa mencari akarnya.',
    cara: [`Jumlah = −b ÷ a. Hasil kali = c ÷ a. Di sini a = ${a}, b = ${m(b)}, c = ${m(c)}.`, `Jumlah = ${m(-b)} ÷ ${a} = ${m(-b / a)}. Hasil kali = ${m(c)} ÷ ${a} = ${m(c / a)}`],
  }),

  pangkatKali: ({ a, m: x, n }) => ({
    tanya: `${pk(a, x)} × ${pk(a, n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `${pk(a, x)} artinya ${a} dikali sebanyak ${x} kali. Dikali lagi dengan ${n} buah ${a}. Totalnya ada berapa ${a}?`,
    cara: ['Angkanya sama dan dikali: pangkatnya dijumlah.', `${x} + ${n} = ${x + n}`],
  }),
  pangkatBagi: ({ a, m: x, n }) => ({
    tanya: `${pk(a, x)} ÷ ${pk(a, n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `Ada ${x} buah ${a} dikalikan. Dibagi ${n} buah ${a}, jadi yang tersisa lebih sedikit.`,
    cara: ['Angkanya sama dan dibagi: pangkatnya dikurangi.', `${x} − ${n} = ${x - n}`],
  }),
  pangkatPangkat: ({ a, m: x, n }) => ({
    tanya: `(${pk(a, x)})${pk('', n)} = ${a}<sup>?</sup>`, cari: 'Pangkatnya', besar: true,
    arti: `${pk(a, x)} diulang ${n} kali. Tiap ulangan ada ${x} buah ${a}.`,
    cara: ['Pangkat dipangkatkan lagi: pangkatnya dikali.', `${x} × ${n} = ${x * n}`],
  }),
  nilaiPangkat: ({ a, n }) => ({
    tanya: pk(a, n), cari: 'Hasilnya', besar: true,
    arti: `${a} dikali ${a} terus, sampai ada ${n} buah ${a}.`,
    cara: [`${kali(a, n)}. Kerjakan dua-dua dari kiri.`, `${pk(a, n - 1)} = ${a ** (n - 1)}, lalu ${a ** (n - 1)} × ${a} = ${a ** n}`],
  }),
  pangkatNegatif: ({ a, n }) => ({
    tanya: `${pk(a, -n)} = 1/?`, cari: 'Angka bawahnya', besar: true,
    arti: 'Pangkat negatif bukan berarti hasilnya negatif. Artinya dibalik: 1 dibagi angka itu.',
    cara: [`${pk(a, -n)} = 1/${n === 1 ? a : pk(a, n)}.`, `${n === 1 ? `Jadi 1/${a}` : `${pk(a, n)} = ${a ** n}, jadi 1/${a ** n}`}`],
  }),
  pangkatTambah: ({ a, n, b }) => ({
    tanya: `${pk(a, n)} + ${pk(b, 2)}`, cari: 'Hasilnya', besar: true,
    arti: 'Hitung tiap pangkat dulu. Pangkatnya tidak boleh dijumlah karena ini tambah, bukan kali.',
    cara: [`${pk(a, n)} = ${a ** n}. ${pk(b, 2)} = ${b * b}.`, `${a ** n} + ${b * b} = ${a ** n + b * b}`],
  }),
  akarSederhana: ({ n }) => { const a = Array.from({ length: 9 }, (_, i) => 10 - i).find((i) => n % (i * i) === 0), b = n / a / a; return {
    tanya: `√${n}`, cari: 'Bentuk paling sederhana', besar: true, isi: [['', '√'], ['', '']],
    arti: 'Cari angka kuadrat paling besar (4, 9, 16, 25, dan seterusnya) yang bisa membagi habis angka di dalam akar.',
    cara: [`${n} = ${a * a} × ${b}, dan ${a * a} itu ${a}².`, `√${a * a} keluar jadi ${a}. Jadi ${a}√${b}`],
  }; },
  akarKali: ({ a, b }) => ({
    tanya: `√${a} × √${b}`, cari: 'Hasilnya', besar: true,
    arti: 'Dua akar yang dikali boleh digabung jadi satu akar.',
    cara: [`√${a} × √${b} = √${a * b}.`, `${Math.round(Math.sqrt(a * b))} × ${Math.round(Math.sqrt(a * b))} = ${a * b}, jadi ${Math.round(Math.sqrt(a * b))}`],
  }),
  akarTambah: ({ a, b, c }) => ({
    tanya: `${a}√${c} ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}√${c}`, cari: 'Hasilnya', besar: true, isi: [['', `√${c}`]],
    arti: `Anggap √${c} itu nama barang. ${a} barang ${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)} barang.`,
    cara: ['Akarnya sama, jadi cukup hitung angka di depannya.', `${a} ${tambah(b)} = ${a + b}, jadi ${a + b === 1 ? '' : a + b}√${c}`],
  }),
  log: ({ a, n }) => ({
    tanya: log(a, a ** n), cari: 'Hasilnya', besar: true,
    arti: `Dibaca: ${a} dipangkatkan berapa supaya jadi ${a ** n}?`,
    cara: [`Coba satu-satu: ${a}, ${pk(a, 2)} = ${a * a}, ${pk(a, 3)} = ${a ** 3}, dan seterusnya.`, `${n === 1 ? a : pk(a, n)} = ${a ** n}, jadi pangkatnya ${n}`],
  }),
  logBalik: ({ a, n }) => ({
    tanya: `${log(a, 'x')} = ${n}`, cari: 'Nilai x', besar: true,
    arti: `Dibaca: ${a} dipangkatkan ${n} hasilnya x.`,
    cara: [`Balik jadi pangkat: x = ${pk(a, n)}.`, `${kali(a, n)} = ${a ** n}`],
  }),
  logTambah: ({ a, m: x, n }) => ({
    tanya: `${log(a, a ** x)} + ${log(a, a ** n)}`, cari: 'Hasilnya', besar: true,
    arti: `Tiap log ditanya sendiri: ${a} dipangkatkan berapa? Lalu dijumlah.`,
    cara: [`${log(a, a ** x)} = ${x}. ${log(a, a ** n)} = ${n}.`, `${x} + ${n} = ${x + n}`],
  }),
  persamaanPangkat: ({ a, n, b }) => ({
    tanya: `${a}<sup>x ${tambah(b)}</sup> = ${a ** n}`, cari: 'Nilai x', besar: true,
    arti: `Ubah ${a ** n} jadi ${a} pangkat sesuatu. Kalau angka bawahnya sama, pangkatnya juga harus sama.`,
    cara: [`${a ** n} = ${pk(a, n)}, jadi x ${tambah(b)} = ${n}.`, `x = ${n} ${tambah(-b)} = ${m(n - b)}`],
  }),
  persamaanLog: ({ a, n, b }) => ({
    tanya: `${log(a, `(x ${tambah(b)})`)} = ${n}`, cari: 'Nilai x', besar: true,
    arti: `Dibaca: ${a} dipangkatkan ${n} hasilnya x ${tambah(b)}.`,
    cara: [`Balik jadi pangkat: x ${tambah(b)} = ${pk(a, n)} = ${a ** n}.`, `x = ${a ** n} ${tambah(-b)} = ${m(a ** n - b)}`],
  }),

  lanjutBeda: ({ a, b }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => m(a + i * b)).join(', ')}, ?, ?`, cari: 'Dua angka berikutnya', besar: true, isi: [['', ','], ['', '']],
    arti: 'Lihat dari satu angka ke angka berikutnya: ditambah atau dikurangi berapa? Selalu sama.',
    cara: [`Tiap langkah ${b > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(b)}. Itu namanya beda.`, `${m(a + 3 * b)} ${tambah(b)} = ${m(a + 4 * b)}, lalu ${m(a + 4 * b)} ${tambah(b)} = ${m(a + 5 * b)}`],
  }),
  lanjutRasio: ({ a, k }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => a * k ** i).join(', ')}, ?`, cari: 'Angka berikutnya', besar: true,
    arti: 'Naiknya makin cepat, jadi bukan ditambah. Coba lihat dikali berapa.',
    cara: [`Tiap langkah dikali ${k}. Itu namanya rasio.`, `${a * k ** 3} × ${k} = ${a * k ** 4}`],
  }),
  sukuKe: ({ a, b, n }) => ({
    tanya: `${[0, 1, 2, 3].map((i) => m(a + i * b)).join(', ')}, ...`, cari: `Suku ke-${n}`, besar: true,
    arti: `Tidak perlu ditulis satu-satu. Dari suku ke-1 ke suku ke-${n} ada ${n - 1} langkah.`,
    cara: [`Bedanya ${m(b)}. Ada ${n - 1} langkah: ${n - 1} × ${mk(b)} = ${m((n - 1) * b)}.`, `Mulai dari ${a}: ${a} ${tambah((n - 1) * b)} = ${m(a + (n - 1) * b)}`],
  }),
  cariBeda: ({ m: x, n, x: p, y: q }) => ({
    tanya: `Barisan yang selalu naik sama banyak. Suku ke-${x} adalah ${p}. Suku ke-${n} adalah ${q}.`, cari: 'Bedanya',
    arti: `Dari suku ke-${x} ke suku ke-${n} naik berapa, dan dalam berapa langkah?`,
    cara: [`Naiknya ${q} − ${p} = ${q - p}, dalam ${n - x} langkah.`, `${q - p} ÷ ${n - x} = ${(q - p) / (n - x)}`],
  }),
  jumlahSuku: ({ a, b, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a + i * b).join(' + ')} + ... sampai ${n} suku`, cari: 'Jumlahnya',
    arti: 'Pasangkan yang pertama dengan yang terakhir. Tiap pasangan jumlahnya sama.',
    cara: [`Suku terakhir: ${a} + ${n - 1} × ${b} = ${a + (n - 1) * b}.`, `Jumlah = ${n} × (${a} + ${a + (n - 1) * b}) ÷ 2 = ${n * (2 * a + (n - 1) * b) / 2}`],
  }),
  kursi: ({ a, b, n }) => ({
    tanya: `Baris pertama bioskop ada ${a} kursi. Tiap baris ke belakang tambah ${b} kursi. Ada ${n} baris.`, cari: 'Banyak kursi semuanya',
    arti: 'Pasangkan baris paling depan dengan paling belakang. Tiap pasangan jumlah kursinya sama.',
    cara: [`Baris terakhir: ${a} + ${n - 1} × ${b} = ${a + (n - 1) * b} kursi.`, `${n} × (${a} + ${a + (n - 1) * b}) ÷ 2 = ${n * (2 * a + (n - 1) * b) / 2}`],
  }),
  sukuRasio: ({ a, k, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a * k ** i).join(', ')}, ...`, cari: `Suku ke-${n}`, besar: true,
    arti: `Tiap langkah dikali angka yang sama. Dari suku ke-1 ke suku ke-${n} ada ${n - 1} langkah.`,
    cara: [`Rasionya ${k}. Dikali ${k} sebanyak ${n - 1} kali: ${pk(k, n - 1)} = ${k ** (n - 1)}.`, `${a} × ${k ** (n - 1)} = ${a * k ** (n - 1)}`],
  }),
  jumlahRasio: ({ a, k, n }) => ({
    tanya: `${[0, 1, 2].map((i) => a * k ** i).join(' + ')} + ... sampai ${n} suku`, cari: 'Jumlahnya',
    arti: `Tiap suku dikali ${k}. Ada rumus singkatnya: a × (rⁿ − 1) ÷ (r − 1). Di sini a = ${a} dan r = ${k}.`.replace('rⁿ', 'r<sup>n</sup>'),
    cara: [`${pk(k, n)} = ${k ** n}. Kurangi 1 jadi ${k ** n - 1}.`, `${a} × ${k ** n - 1} ÷ ${k - 1} = ${a * (k ** n - 1) / (k - 1)}`],
  }),
  bakteri: ({ a, k, t, n }) => ({
    tanya: `Ada ${a} bakteri. Tiap ${t} menit jumlahnya jadi ${k} kali lipat.`, cari: `Banyaknya setelah ${t * n} menit`,
    arti: `Dalam ${t * n} menit, berapa kali jumlahnya berlipat?`,
    cara: [`${t * n} ÷ ${t} = ${n} kali berlipat. ${pk(k, n)} = ${k ** n}.`, `${a} × ${k ** n} = ${a * k ** n}`],
  }),
  nabungNaik: ({ a, b, n }) => ({
    tanya: `Bulan pertama kamu menabung ${rb(a)}. Tiap bulan berikutnya tambah ${rb(b)} dari bulan sebelumnya.`, cari: `Total tabungan setelah ${n} bulan`, isi: uang,
    arti: 'Setoranmu makin besar tiap bulan. Pasangkan bulan pertama dengan bulan terakhir.',
    cara: [`Setoran bulan ke-${n}: ${rb(a)} + ${n - 1} × ${rb(b)} = ${rb(a + (n - 1) * b)}.`, `${n} × (${rb(a)} + ${rb(a + (n - 1) * b)}) ÷ 2 = ${isiUang(n * (2 * a + (n - 1) * b) / 2)}`],
  }),
  takHingga: ({ a, q }) => ({
    tanya: `${a} + ${a}/${q} + ${a}/${q * q} + ... terus tanpa henti`, cari: 'Jumlahnya mendekati berapa',
    arti: `Tiap suku cuma 1/${q} dari yang sebelumnya. Tambahannya makin kecil, jadi jumlahnya berhenti di satu angka.`,
    cara: [`Rumusnya a ÷ (1 − r). Di sini a = ${a} dan r = 1/${q}, jadi 1 − r = ${q - 1}/${q}.`, `${a} × ${q} ÷ ${q - 1} = ${a * q / (q - 1)}`],
  }),

  perbandingan: ({ a, b, c, f }) => { const [x, y] = [[a, c], [b, c], [a, b]][f]; return {
    tanya: `Lihat sudut A di gambar.`, cari: `${FUNGSI[f]} A, paling sederhana`, isi: PECAH,
    arti: `${FUNGSI[f]} itu ${SISI[f][0]} dibagi ${SISI[f][1]}. Sisi depan ada di seberang sudut A. Sisi samping menempel di sudut A. Sisi miring yang paling panjang.`,
    cara: [`${SISI[f][0].replace('s', 'S')} = ${x}. ${SISI[f][1].replace('s', 'S')} = ${y}. Jadi ${x}/${y}.`, ringkas(x, y)],
  }; },
  sudutIstimewa: ({ j, s }) => ({
    ...[
      { tanya: `Sudut A = 30°. Sisi miringnya ${s} cm.`, cari: 'Sisi depan sudut A', cara: ['sin 30° = 1/2, artinya sisi depan itu setengah sisi miring.', `${s} ÷ 2 = ${s / 2}`] },
      { tanya: `Sudut A = 60°. Sisi miringnya ${s} cm.`, cari: 'Sisi samping sudut A', cara: ['cos 60° = 1/2, artinya sisi samping itu setengah sisi miring.', `${s} ÷ 2 = ${s / 2}`] },
      { tanya: `Sudut A = 45°. Sisi sampingnya ${s} cm.`, cari: 'Sisi depan sudut A', cara: ['tan 45° = 1, artinya sisi depan dan sisi samping sama panjang.', `Jadi sisi depannya juga ${s}`] },
      { tanya: `Sudut A = 30°. Sisi depannya ${s} cm.`, cari: 'Sisi miringnya', cara: ['sin 30° = 1/2, artinya sisi miring itu dua kali sisi depan.', `2 × ${s} = ${2 * s}`] },
    ][j], isi: [['', 'cm']],
    arti: 'Sudut 30°, 45°, dan 60° punya nilai yang enak: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.',
  }),
  cariSisiTrig: ({ x, y, f, s }) => ({
    tanya: `${FUNGSI[f]} A = ${x}/${y}. ${SISI[f][1].replace('s', 'S')}nya ${s} cm.`, cari: SISI[f][0].replace('s', 'S'), isi: [['', 'cm']],
    arti: `${FUNGSI[f]} A = ${x}/${y} artinya: kalau ${SISI[f][1]} dibagi jadi ${y} bagian, ${SISI[f][0]} sepanjang ${x} bagian.`,
    cara: [`Satu bagian: ${s} ÷ ${y} = ${s / y} cm.`, `${x} × ${s / y} = ${x * s / y}`],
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
  }),
  luasSinus: ({ a, b }) => ({
    tanya: `Segitiga punya dua sisi ${a} cm dan ${b} cm. Sudut di antara keduanya 30°.`, cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Tinggi segitiganya tidak diketahui, tapi bisa pakai sudutnya. Luas = 1/2 × sisi × sisi × sin sudut.',
    cara: [`sin 30° = 1/2, jadi luas = 1/2 × ${a} × ${b} × 1/2.`, `${a * b} ÷ 4 = ${a * b / 4}`],
  }),
  cosinus: ({ a, b }) => { const c2 = a * a + b * b - a * b; return {
    tanya: `Segitiga punya dua sisi ${a} cm dan ${b} cm. Sudut di antara keduanya 60°.`, cari: 'Sisi di depan sudut 60°', isi: [['', 'cm']],
    arti: 'Mirip Pythagoras, tapi dikurangi sedikit karena sudutnya bukan 90°. Rumusnya c² = a² + b² − 2ab cos C.',
    cara: [`cos 60° = 1/2, jadi c² = ${a * a} + ${b * b} − ${a * b} = ${c2}.`, `√${c2} = ${Math.round(Math.sqrt(c2))}`],
  }; },
  menara: ({ s, t, v }) => ({
    tanya: `Kamu berdiri ${s} m dari ${['menara', 'pohon', 'gedung'][v]}. Puncaknya terlihat dengan sudut naik 45°. Tinggi matamu ${t} m.`, cari: `Tinggi ${['menaranya', 'pohonnya', 'gedungnya'][v]}`, isi: [['', 'm']],
    arti: 'Garis pandangmu mulai dari mata, bukan dari tanah. Cari dulu tinggi dari mata ke puncak.',
    cara: [`tan 45° = 1, jadi dari mata ke puncak sama dengan jaraknya: ${s} m.`, `Tambah tinggi mata: ${s} + ${t} = ${s + t}`],
  }),

  caraKali: ({ a, b, c, v }) => { const [x, y, z] = [['baju', 'celana', 'sepatu'], ['makanan', 'minuman', 'camilan'], ['warna', 'ukuran', 'gambar']][v]; return {
    tanya: `Ada ${a} ${x}, ${b} ${y}, dan ${c} ${z}. Kamu pilih satu dari masing-masing.`, cari: 'Banyaknya pilihan paket',
    arti: `Tiap ${x} bisa dipasangkan dengan semua ${y}. Tiap pasangan itu bisa ditambah semua ${z}.`,
    cara: [`${a} ${x} × ${b} ${y} = ${a * b} pasangan.`, `${a * b} × ${c} = ${a * b * c}`],
  }; },
  jalanDua: ({ a, b, c, d }) => ({
    tanya: `Dari rumah ke kampus bisa lewat pasar atau lewat taman. Lewat pasar: ${a} jalan, lalu ${b} jalan. Lewat taman: ${c} jalan, lalu ${d} jalan.`, cari: 'Banyaknya rute',
    arti: 'Jalan yang bersambung dikalikan. Pilihan yang terpisah (pasar atau taman) dijumlahkan.',
    cara: [`Lewat pasar ${a} × ${b} = ${a * b}. Lewat taman ${c} × ${d} = ${c * d}.`, `${a * b} + ${c * d} = ${a * b + c * d}`],
  }),
  permutasi: ({ n, k, v }) => ({
    tanya: `${[`Ada ${n} pelari. Dicari juara 1${k > 2 ? ', 2, dan 3' : ' dan 2'}.`, `Ada ${n} calon. Dipilih ketua${k > 2 ? ', wakil, dan sekretaris' : ' dan wakil'}.`, `Ada ${n} lagu. Kamu putar ${k} lagu berbeda berurutan.`][v]}`, cari: 'Banyaknya susunan',
    arti: 'Urutannya penting. Ditukar posisinya, hasilnya jadi beda. Yang sudah dipilih tidak bisa dipilih lagi.',
    cara: [`Pilihan pertama ada ${n}, berikutnya ${n - 1}${k > 2 ? `, lalu ${n - 2}` : ''}.`, `${turun(n, k)} = ${fak(n) / fak(n - k)}`],
  }),
  pengurus: ({ a, b }) => ({
    tanya: `Ada ${a} putra dan ${b} putri. Ketua dipilih dari putra. Sekretaris dan bendahara dari putri, dua orang berbeda.`, cari: 'Banyaknya susunan pengurus',
    arti: 'Isi jabatannya satu per satu, lalu kalikan banyaknya pilihan.',
    cara: [`Ketua: ${a} pilihan. Sekretaris: ${b} pilihan. Bendahara: tinggal ${b - 1}.`, `${a} × ${b} × ${b - 1} = ${a * b * (b - 1)}`],
  }),
  sandi: ({ n, k }) => ({
    tanya: `Kunci koper punya ${k} roda. Tiap roda berisi angka 1 sampai ${n}. Angkanya boleh sama.`, cari: 'Banyaknya kode',
    arti: `Tiap roda bebas dipilih, selalu ada ${n} pilihan.`,
    cara: [`${kali(n, k)}, karena ada ${k} roda.`, `${n < 2 ? 1 : pk(n, k)} = ${n ** k}`],
  }),
  kombinasi: ({ n, k, v }) => ({
    tanya: [`Dari ${n} siswa dipilih ${k} orang untuk ikut lomba.`, `Dari ${n} rasa es krim kamu ambil ${k} rasa berbeda.`, `Dari ${n} buku kamu pinjam ${k} buku.`][v], cari: 'Banyaknya pilihan',
    arti: 'Urutannya tidak penting. A dan B sama saja dengan B dan A, jadi jangan dihitung dua kali.',
    cara: [`Kalau urutan dihitung: ${turun(n, k)} = ${fak(n) / fak(n - k)}.`, `Tiap kelompok terhitung ${fak(k)} kali: ${fak(n) / fak(n - k)} ÷ ${fak(k)} = ${kombi(n, k)}`],
  }),
  timCampur: ({ a, m: x, b, n }) => ({
    tanya: `Ada ${a} putra dan ${b} putri. Tim berisi ${x} putra dan ${n} putri.`, cari: 'Banyaknya tim yang mungkin',
    arti: 'Hitung pilihan putra dan pilihan putri sendiri-sendiri. Urutan di dalam tim tidak penting.',
    cara: [`Putra: ${x === 1 ? a : `${a} × ${a - 1} ÷ 2 = ${kombi(a, 2)}`}. Putri: ${b} × ${b - 1} ÷ 2 = ${kombi(b, 2)}.`, `${kombi(a, x)} × ${kombi(b, n)} = ${kombi(a, x) * kombi(b, n)}`],
  }),
  jabatTangan: ({ n }) => ({
    tanya: `Ada ${n} orang. Semuanya saling berjabat tangan satu kali.`, cari: 'Banyaknya jabat tangan',
    arti: `Tiap orang berjabat dengan ${n - 1} orang lain. Tapi satu jabat tangan dilakukan berdua, jadi jangan dihitung dua kali.`,
    cara: [`${n} × ${n - 1} = ${n * (n - 1)}, tapi semuanya terhitung dua kali.`, `${n * (n - 1)} ÷ 2 = ${n * (n - 1) / 2}`],
  }),
  peluangBola: ({ a, b }) => ({
    tanya: `Kantong berisi ${a} bola merah dan ${b} bola biru. Kamu ambil satu tanpa melihat.`, cari: 'Peluang dapat merah, paling sederhana', isi: PECAH,
    arti: 'Peluang itu yang diinginkan dibagi semua kemungkinan.',
    cara: [`Merah ${a}, semuanya ${a + b}. Jadi ${a}/${a + b}.`, ringkas(a, a + b)],
  }),
  peluangDuaBola: ({ a, b }) => { const n = a + b; return {
    tanya: `Kantong berisi ${a} bola merah dan ${b} bola biru. Kamu ambil dua, satu per satu, tidak dikembalikan.`, cari: 'Peluang dua-duanya merah, paling sederhana', isi: PECAH,
    arti: 'Setelah satu merah terambil, sisa merah dan sisa semua bola berkurang satu. Dua kejadian berurutan: peluangnya dikali.',
    cara: [`Pertama ${a}/${n}, kedua ${a - 1}/${n - 1}. Dikali jadi ${a * (a - 1)}/${n * (n - 1)}.`, ringkas(a * (a - 1), n * (n - 1))],
  }; },
  kuartil: ({ x }) => { const u = [...x].sort((a, b) => a - b); return {
    tanya: x.join(', '), cari: 'Kuartil bawah (Q1) dan kuartil atas (Q3)', besar: true, isi: [['Q1', ''], ['Q3', '']],
    arti: 'Urutkan dulu. Median membelah data jadi dua. Q1 itu tengahnya belahan kiri, Q3 tengahnya belahan kanan.',
    cara: [`Urutkan: ${u.join(', ')}. Mediannya ${u[3]}, jangan ikut dihitung di belahannya.`, `Belahan kiri ${u.slice(0, 3).join(', ')}: Q1 = ${u[1]}. Belahan kanan ${u.slice(4).join(', ')}: Q3 = ${u[5]}`],
  }; },
  rataTabel: ({ x, f }) => { const t = x.reduce((s, n, i) => s + n * f[i], 0), n = f[0] + f[1] + f[2]; return {
    tanya: x.map((y, i) => `Nilai ${y}: ${f[i]} anak`).join('. ') + '.', cari: 'Rata-rata nilainya',
    arti: `Bukan cuma merata-ratakan ${x.join(', ')}, karena banyak anaknya beda-beda. Kumpulkan semua nilai dari ${n} anak dulu.`,
    cara: [`Total nilai: ${x.map((y, i) => `${y} × ${f[i]}`).join(' + ')} = ${t}.`, `${t} ÷ ${n} anak = ${t / n}`],
  }; },
  ragam: ({ x }) => { const g = x.reduce((a, b) => a + b) / 4, k = x.map((y) => (y - g) ** 2), t = k.reduce((a, b) => a + b); return {
    tanya: x.join(', '), cari: 'Ragamnya (varians)', besar: true,
    arti: 'Ragam mengukur seberapa menyebar datanya. Cari jarak tiap angka ke rata-rata, kuadratkan, lalu rata-ratakan.',
    cara: [`Rata-ratanya ${g}. Kuadrat jaraknya: ${k.join(', ')}.`, `(${k.join(' + ')}) ÷ 4 = ${t / 4}`],
  }; },
});

function akar(b, c, tanya) {
  const D = Math.sqrt(b * b - 4 * c), p = (-b - D) / 2, q = (-b + D) / 2;
  return {
    tanya, cari: 'Dua nilai x, yang kecil dulu', besar: true, isi: [['x =', ''], ['x =', '']],
    arti: `Cari dua angka yang kalau dikali jadi ${m(c)} dan kalau dijumlah jadi ${m(b)}. Lalu tandanya dibalik.`,
    cara: [`Dua angkanya ${m(-q)} dan ${m(-p)}: dikali ${m(c)}, dijumlah ${m(b)}. Jadi (x ${tambah(-q)})(x ${tambah(-p)}) = 0.`, `Buat tiap kurung jadi 0: x = ${m(p)} atau x = ${m(q)}`],
  };
}
