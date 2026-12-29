// Kalimat soal kelas 4 sampai 6. Bentuknya sama dengan teks-remaja.js.
import { SOAL, BARANG, m, rp, fpb as FPB, deretan, loncat, paket, setengahDulu } from './teks-remaja.js';

const des = (n, d) => String(n / d).replace('.', ',');
const pukul = (j, m) => `${String(j).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
const lamanya = (n) => [n >= 60 && `${Math.floor(n / 60)} jam`, n % 60 && `${n % 60} menit`].filter(Boolean).join(' ');
const JAJANAN = ['bakso', 'es jeruk', 'pisang goreng', 'tahu isi', 'mi goreng', 'jus mangga'];
const SATUAN = [['km', 'm', 1000], ['kg', 'gram', 1000], ['m', 'cm', 100], ['liter', 'ml', 1000], ['cm', 'mm', 10]];
const SAMA = (p, q, k) => `${p}/${q} jadi ${(p * k) / q}/${k}`;
const NAIK = ['Sepeda', 'Motor', 'Bus'];
// Lewat jam bulat dulu, supaya tidak perlu menghitung menit yang meloncat.
const lewatJam = ({ j, m: a, n, J, M }) => (a ? `Dari ${pukul(j, a)} ke ${pukul(j + 1, 0)} ada ${60 - a} menit.` : `Mulainya pas jam ${j}.`) + (n > 60 - a ? ` Dari ${pukul(a ? j + 1 : j, 0)} ke ${pukul(J, M)} ada ${lamanya(n - (a ? 60 - a : 0))}.` : '');
const ACARA = [['Film', 'Film'], ['Latihan futsal', 'Latihan'], ['Kereta', 'Perjalanan'], ['Pentas seni', 'Pentas']];

// Pembantu untuk `lain`, jalan kedua ke jawaban yang sama.
const lewat10 = (a, b) => `Lewat 10: ${a} × 10 = ${a * 10}. Kelebihan ${a} × ${10 - b} = ${a * (10 - b)}. Jadi ${a * 10} − ${a * (10 - b)} = ${a * b}.`;
const lainKali = (a, b) => {
  if (a > b) return lainKali(b, a);
  if (b === 11) return a < 10 ? `Satu angka dikali 11 selalu jadi kembar: ${a} × 11 = ${a * b}.` : `11 itu 10 tambah 1: ${a} × 10 = ${a * 10}, tambah ${a} jadi ${a * b}.`;
  return b > 9 ? `Setengahnya dulu, lalu gandakan: ${a} × ${b / 2} = ${a * b / 2}, dan ${a * b / 2} × 2 = ${a * b}.` : lewat10(a, b);
};
const lainKPK = (a, b) => { const g = FPB(a, b); return g > 1 ? `Lewat FPB: yang terbesar yang membagi habis dua-duanya ${g}. Jadi ${a} × ${b} ÷ ${g} = ${a * b / g}.` : `${a} dan ${b} tidak punya pembagi yang sama selain 1. Kalau begitu langsung dikali: ${a} × ${b} = ${a * b}.`; };
const lainFPB = (a, b) => { const l = [`${a} dan ${b}`]; while (a !== b) { [a, b] = [Math.min(a, b), Math.max(a, b)]; b -= a; l.push(`${a} dan ${b}`); } return `Kurangi terus yang besar dengan yang kecil: ${l.join(', ')}. Begitu sama, itulah FPB-nya: ${a}.`; };
const potongan = (p, q, k) => `1/${q}-nya ${k / q} potong${p > 1 ? `, jadi ${p}/${q}-nya ${p} × ${k / q} = ${p * k / q}` : ''}.`;
const susutPecahan = (a, b, g) => { const l = [`${a}/${b}`]; for (const n of [2, 3, 5]) while (g % n === 0) { a /= n; b /= n; g /= n; l.push(`bagi ${n} jadi ${a}/${b}`); } return l.join(', '); };
const silang = (p, q, s, t, k, op) => { const h = op === '+' ? p * t + s * q : p * t - s * q; return `Kali silang: ${p} × ${t} ${op} ${s} × ${q} = ${h}, dan bawahnya ${q} × ${t} = ${q * t}. Jadi ${h}/${q * t}${q * t > k ? `, lalu bagi ${q * t / k} jadi ${h * k / q / t}/${k}` : ''}.`; };

Object.assign(SOAL, {
  kali: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Ada ${a} piring. Tiap piring berisi ${b} kue. Berapa kue semuanya?`,
    cara: [b > 5 && b < 10 ? `Pecah jadi yang gampang: ${a} × 5 = ${a * 5}, lalu ${a} × ${b - 5} = ${a * (b - 5)}.` : b >= 10 ? `Pecah jadi yang gampang: ${a} × 10 = ${a * 10}${b > 10 ? `, lalu ${a} × ${b - 10} = ${a * (b - 10)}` : ''}.` : `Pecah jadi yang gampang: ${a} × ${b - 1} = ${a * (b - 1)}, lalu tambah ${a} sekali lagi.`, `${a} × ${b} = ${a * b}`],
    lain: lainKali(a, b),
  }),
  bagi: ({ a, b }) => ({
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} kue dibagi rata ke ${b} piring. Tiap piring dapat berapa?`,
    cara: [`Balik jadi kali: ${b} dikali berapa supaya ${a}?`, `${b} × ${a / b} = ${a}, jadi ${a} ÷ ${b} = ${a / b}`],
    lain: loncat(b, a),
  }),
  kaliKosong: ({ a, h }) => ({
    tanya: `${a} × ? = ${h}`, cari: 'Angka yang hilang', besar: true,
    arti: `${a} piring dengan isi yang sama. Kuenya ada ${h}. Tiap piring isinya berapa?`,
    cara: [`Balik jadi bagi: ${h} ÷ ${a}.`, `${a} × ${h / a} = ${h}, jadi yang hilang ${h / a}`],
    lain: loncat(a, h),
  }),
  kaliNol: ({ a, m: x, b, n }) => ({
    tanya: `${a * x} × ${b * n}`, cari: 'Hasilnya', besar: true,
    arti: 'Hitung dulu angka depannya, seolah nolnya tidak ada. Nolnya dikembalikan di akhir.',
    cara: [`${a} × ${b} = ${a * b}. Nol yang disimpan ada ${String(x * n).length - 1}.`, `${a * b} dikali ${x * n} = ${a * b * x * n}`],
    lain: `Kumpulkan semua nolnya di satu angka: ${a * x} × ${b * n} sama dengan ${a} × ${b * x * n} = ${a * b * x * n}.`,
  }),
  bagiNol: ({ a, b }) => ({
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: 'Coret satu nol di dua-duanya. Hasil baginya tetap sama.',
    cara: [`Coret satu nol: ${a} ÷ ${b} jadi ${a / 10} ÷ ${b / 10}.`, `${a / 10} ÷ ${b / 10} = ${a / b}`],
    lain: `Balik jadi kali: ${b} dikali berapa supaya ${a}? ${b} × ${a / b} = ${a}, jadi ${a / b}.`,
  }),
  kaliBelah: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} itu ${a - (a % 10)} dan ${a % 10}. Kalikan satu per satu, lalu jumlahkan.`,
    cara: [`${a - (a % 10)} × ${b} = ${(a - (a % 10)) * b}. Lalu ${a % 10} × ${b} = ${(a % 10) * b}.`, `${(a - (a % 10)) * b} + ${(a % 10) * b} = ${a * b}`],
    lain: ((u) => `Bulatkan ke atas: ${u} × ${b} = ${u * b}. Kelebihan ${u - a} × ${b} = ${(u - a) * b}. Jadi ${u * b} − ${(u - a) * b} = ${a * b}.`)(Math.ceil(a / 10) * 10),
  }),
  kaliDua: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${b} itu ${b - (b % 10)} dan ${b % 10}. Kalikan ${a} dengan dua-duanya, lalu jumlahkan.`,
    cara: [`${a} × ${b - (b % 10)} = ${a * (b - (b % 10))}. Lalu ${a} × ${b % 10} = ${a * (b % 10)}.`, `${a * (b - (b % 10))} + ${a * (b % 10)} = ${a * b}`],
    lain: ((p, q, r, s) => `Gambar persegi panjang, potong jadi empat: ${p} × ${r} = ${p * r}, ${p} × ${s} = ${p * s}, ${q} × ${r} = ${q * r}, ${q} × ${s} = ${q * s}. Jumlahnya ${a * b}.`)(a - (a % 10), a % 10, b - (b % 10), b % 10),
  }),
  bagiBesar: ({ a, b }) => { const h = a / b, z = h - (h % 10); return {
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} kelereng dibagi rata ke ${b} anak. Tiap anak dapat berapa?`,
    cara: [`Ambil bagian besarnya dulu: ${b} × ${z} = ${b * z}. Sisanya ${a - b * z}.`, `${a - b * z} ÷ ${b} = ${h % 10}, jadi hasilnya ${z} + ${h % 10} = ${h}`],
    lain: ((u) => `Lewat atas: ${b} × ${u} = ${b * u}. Kelebihan ${b * u - a}, itu ${u - h} kali ${b}. Jadi ${u} − ${u - h} = ${h}.`)(Math.ceil(h / 10) * 10),
  }; },
  bagiSisa: ({ a, b }) => { const h = Math.floor(a / b); return {
    tanya: `${a} permen dibagi rata ke ${b} anak.`, cari: 'Tiap anak dapat berapa, dan sisanya', isi: [['dapat', ''], ['sisa', '']],
    arti: `Bagikan sebanyak mungkin asal semua anak dapat sama. Sisanya pasti kurang dari ${b}.`,
    cara: [`Cari hasil kali ${b} yang paling dekat dengan ${a}, tapi tidak lebih.`, `${b} × ${h} = ${b * h}. Sisanya ${a} − ${b * h} = ${a % b}`],
    lain: `Lewati sedikit: ${b} × ${h + 1} = ${b * (h + 1)}, kelebihan ${b * (h + 1) - a}. Mundur satu kali jadi ${h}, dan sisanya ${b} − ${b * (h + 1) - a} = ${a % b}.`,
  }; },
  kemasan: ({ n, k, v }) => { const h = Math.floor(n / k); return {
    tanya: [`Ada ${n} telur. Satu kotak muat ${k} telur.`, `Ada ${n} siswa mau naik perahu. Satu perahu muat ${k} orang.`, `Ada ${n} buku. Satu rak muat ${k} buku.`, `Ada ${n} tamu. Satu meja untuk ${k} orang.`][v], cari: `Paling sedikit butuh berapa ${['kotak', 'perahu', 'rak', 'meja'][v]}`,
    arti: `Semuanya harus kebagian tempat. Kalau ada sisa sedikit pun, tetap butuh satu ${['kotak', 'perahu', 'rak', 'meja'][v]} lagi.`,
    cara: [`${n} ÷ ${k} = ${h}, sisa ${n % k}.`, `Sisa ${n % k} juga butuh tempat, jadi ${h} + 1 = ${h + 1}`],
    lain: `Coba langsung: ${h} ${['kotak', 'perahu', 'rak', 'meja'][v]} cuma muat ${h * k}, masih kurang ${n - h * k} tempat. ${h + 1} ${['kotak', 'perahu', 'rak', 'meja'][v]} muat ${(h + 1) * k}, cukup.`,
  }; },
  kpk: ({ a, b }) => ({
    tanya: `KPK dari ${a} dan ${b}`, cari: 'KPK-nya', besar: true,
    arti: `KPK itu angka terkecil yang ada di tabel kali ${a} dan juga di tabel kali ${b}.`,
    cara: [`Tulis kelipatan ${b}: ${[1, 2, 3].map((i) => b * i).join(', ')}, dan seterusnya. Berhenti di yang habis dibagi ${a}.`, KPK(a, b)],
    lain: lainKPK(a, b),
  }),
  lampu: ({ a, b }) => ({
    tanya: `Lampu merah menyala tiap ${a} detik, lampu biru tiap ${b} detik. Barusan keduanya menyala bareng.`, cari: 'Berapa detik lagi menyala bareng',
    arti: `Cari angka terkecil yang habis dibagi ${a} dan juga habis dibagi ${b}. Itu namanya KPK.`,
    cara: [`Tulis kelipatan ${b}: ${[1, 2, 3].map((i) => b * i).join(', ')}, dan seterusnya. Berhenti di yang habis dibagi ${a}.`, KPK(a, b)],
    lain: lainKPK(a, b),
  }),
  fpb: ({ a, b }) => ({
    tanya: `FPB dari ${a} dan ${b}`, cari: 'FPB-nya', besar: true,
    arti: `FPB itu angka terbesar yang bisa membagi habis ${a} dan juga ${b}.`,
    cara: [`Yang bisa membagi habis ${a}: ${faktor(a).join(', ')}.`, `Yang terbesar dan juga membagi habis ${b} adalah ${FPB(a, b)}`],
    lain: `${lainFPB(a, b)} Cara ini sudah ada di buku matematika Tiongkok kuno.`,
  }),
  bingkisan: ({ a, b }) => ({
    tanya: `Ada ${a} pensil dan ${b} buku. Mau dibagi ke beberapa bingkisan, isinya harus sama persis dan tidak ada sisa.`, cari: 'Paling banyak bisa jadi berapa bingkisan',
    arti: `Banyaknya bingkisan harus bisa membagi habis ${a} pensil dan juga ${b} buku. Cari yang terbesar. Itu namanya FPB.`,
    cara: [`Yang bisa membagi habis ${a}: ${faktor(a).join(', ')}.`, `Yang terbesar dan juga membagi habis ${b} adalah ${FPB(a, b)}`],
    lain: lainFPB(a, b),
  }),

  warnai: ({ p, q }) => ({
    tanya: `Warnai ${p}/${q} dari roda ini.`, cari: 'Banyak bagian yang diwarnai',
    arti: `Angka bawah, ${q}, artinya roda dibagi ${q} bagian sama besar. Angka atas, ${p}, artinya ambil ${p} bagian.`,
    cara: ['Angka bawah = semua bagian. Angka atas = bagian yang diambil.', `Rodanya ada ${q} bagian. Warnai ${p}`],
    lain: `Pikirkan yang tidak diwarnai: ${q} − ${p} = ${q - p} bagian tetap putih. Sisanya diwarnai.`,
  }),
  bacaPecahan: ({ k, n }) => ({
    tanya: 'Berapa bagian yang merah?', cari: 'Pecahannya, sesuai gambar', isi: [['', '/'], ['', '']],
    arti: 'Kotak pertama untuk banyaknya bagian merah. Kotak kedua untuk banyaknya semua bagian.',
    cara: ['Hitung semua bagiannya dulu. Itu angka bawah.', `Yang merah ${k}, semuanya ${n}. Jadi ${k}/${n}`],
    lain: `Hitung yang tidak merah: ${n - k}. Jadi yang merah ${n} − ${n - k} = ${k}, dari ${n} bagian.`,
  }),
  sisaPizza: ({ k, n, v }) => ({
    tanya: [`Pizza dipotong ${n} sama besar. Sudah dimakan ${k} potong.`, `Cokelat dibagi ${n} kotak sama besar. Sudah diambil ${k} kotak.`, `Pagar punya ${n} papan sama besar. Sudah dicat ${k} papan.`][v], cari: `${['Pizza yang tersisa', 'Cokelat yang tersisa', 'Pagar yang belum dicat'][v]}`, isi: [['', `/${n}`]],
    arti: `Pizza utuh itu ${n} potong dari ${n}, ditulis ${n}/${n}. Yang dimakan ${k} potong, jadi ${k}/${n}. Sisanya berapa per ${n}?`,
    cara: [`Yang utuh itu ${n}/${n}. Kurangi ${k}/${n}.`, `${n} − ${k} = ${n - k}, jadi ${n - k}/${n}`],
    lain: `Naik dari yang sudah diambil: ${k}/${n} perlu ditambah berapa supaya utuh? ${k} + ${n - k} = ${n}, jadi ${n - k}/${n}.`,
  }),
  senilai: ({ p, q, m: x }) => ({
    tanya: `${p}/${q} = ?/${q * x}`, cari: 'Angka atasnya', besar: true,
    arti: `Kue yang sama dipotong lebih kecil-kecil. Potongannya jadi lebih banyak, tapi kuenya tetap sama.`,
    cara: [`Dari ${q} ke ${q * x} dikali ${x}. Angka atasnya juga dikali ${x}.`, `${p} × ${x} = ${p * x}`],
    lain: `Kali silang: ${p} × ${q * x} = ${p * q * x}. Lalu ${p * q * x} ÷ ${q} = ${p * x}.`,
  }),
  sederhana: ({ a, b }) => { const g = FPB(a, b); return {
    tanya: `${a}/${b}`, cari: 'Pecahan paling sederhana', besar: true, isi: [['', '/'], ['', '']],
    arti: 'Bagi atas dan bawah dengan angka yang sama, sampai tidak bisa dibagi lagi.',
    cara: [`${a} dan ${b} sama-sama bisa dibagi ${g}.`, `${a} ÷ ${g} = ${a / g} dan ${b} ÷ ${g} = ${b / g}. Jadi ${a / g}/${b / g}`],
    lain: g === [2, 3, 5].find((n) => g % n === 0) ? `Bingung dibagi berapa? Lihat selisihnya: ${b} − ${a} = ${b - a}. Pembagi yang cocok pasti juga membagi habis ${b - a}. Di sini ${g}.` : `Pelan-pelan juga sampai: ${susutPecahan(a, b, g)}.`,
  }; },
  samakan: ({ p, q, s, t, k }) => ({
    tanya: `Ubah ${p}/${q} dan ${s}/${t} supaya angka bawahnya sama.`, cari: `Angka atasnya kalau dua-duanya jadi per ${k}`, isi: [[`${p}/${q} =`, `/${k}`], [`${s}/${t} =`, `/${k}`]],
    arti: `Kalau angka bawahnya sama, dua pecahan gampang dibandingkan. ${k} dipilih karena habis dibagi ${q} dan ${t}.`,
    cara: [`Dari ${q} ke ${k} dikali ${k / q}. Dari ${t} ke ${k} dikali ${k / t}.`, `${SAMA(p, q, k)}, dan ${SAMA(s, t, k)}`],
    lain: `Bayangkan kue ${k} potong. ${potongan(p, q, k)} ${potongan(s, t, k)}`,
  }),
  tambahPecahan: ({ p, q, s, t, k }) => ({
    tanya: `${p}/${q} + ${s}/${t}`, cari: `Hasilnya, per ${k}`, besar: true, isi: [['', `/${k}`]],
    arti: `Potongannya beda besar, jadi belum bisa langsung ditambah. Ubah dulu semuanya jadi per ${k}.`,
    cara: [`${SAMA(p, q, k)}. ${SAMA(s, t, k)}.`, `${p * k / q} + ${s * k / t} = ${p * k / q + s * k / t}, jadi ${p * k / q + s * k / t}/${k}`],
    lain: silang(p, q, s, t, k, '+'),
  }),
  kurangPecahan: ({ p, q, s, t, k }) => ({
    tanya: `${p}/${q} − ${s}/${t}`, cari: `Hasilnya, per ${k}`, besar: true, isi: [['', `/${k}`]],
    arti: `Potongannya beda besar, jadi belum bisa langsung dikurangi. Ubah dulu semuanya jadi per ${k}.`,
    cara: [`${SAMA(p, q, k)}. ${SAMA(s, t, k)}.`, `${p * k / q} − ${s * k / t} = ${p * k / q - s * k / t}, jadi ${p * k / q - s * k / t}/${k}`],
    lain: silang(p, q, s, t, k, '−'),
  }),
  bagian: ({ p, q, T, v }) => ({
    ...[
      { tanya: `Ada ${T} kue. ${p}/${q}-nya sudah terjual.`, cari: 'Banyak kue yang terjual' },
      { tanya: `Ada ${T} siswa. ${p}/${q}-nya bawa bekal.`, cari: 'Banyak siswa yang bawa bekal' },
      { tanya: `Ada ${T} kelereng. ${p}/${q}-nya berwarna merah.`, cari: 'Banyak kelereng merah' },
      { tanya: `Buku ${T} halaman. ${p}/${q}-nya sudah dibaca.`, cari: 'Banyak halaman yang sudah dibaca' },
    ][v],
    arti: `Bagi ${T} jadi ${q} bagian sama banyak, lalu ambil ${p} bagian. Garis di batang menunjukkan bagiannya.`,
    cara: [`Satu bagian: ${T} ÷ ${q} = ${T / q}.`, `Ambil ${p} bagian: ${p} × ${T / q} = ${p * T / q}`],
    lain: `Hitung yang tidak ikut: ${q - p}/${q} dari ${T} = ${(q - p) * T / q}. Jadi ${T} − ${(q - p) * T / q} = ${p * T / q}.`,
  }),
  kaliPecahan: ({ p, q, s, t }) => { const g = FPB(p * s, q * t); return {
    tanya: `${p}/${q} × ${s}/${t}`, cari: 'Hasilnya, paling sederhana', besar: true, isi: [['', '/'], ['', '']],
    arti: `Artinya ${p}/${q} dari ${s}/${t}. Atas dikali atas, bawah dikali bawah.`,
    cara: [`${p} × ${s} = ${p * s}. ${q} × ${t} = ${q * t}. Jadi ${p * s}/${q * t}.`, g > 1 ? `Bagi atas dan bawah dengan ${g}: ${p * s / g}/${q * t / g}` : `${p * s}/${q * t} sudah paling sederhana`],
    lain: ((c, d) => (g > 1 ? `Kecilkan dulu sebelum dikali: ${[c > 1 && `${p} dan ${t} sama-sama dibagi ${c}`, d > 1 && `${s} dan ${q} sama-sama dibagi ${d}`].filter(Boolean).join(', lalu ')}. Jadi ${p / c}/${q / d} × ${s / d}/${t / c} = ${p * s / g}/${q * t / g}.` : `Gambar persegi ${q} × ${t} kotak. Ambil ${p} kolom dan ${s} baris. Yang kena dua-duanya ${p} × ${s} = ${p * s}, dari ${q * t} kotak.`))(FPB(p, t), FPB(s, q)),
  }; },
  campuran: ({ a, p, q }) => ({
    tanya: `${a} utuh dan ${p}/${q} = ?/${q}`, cari: 'Angka atasnya', besar: true,
    arti: `Semua dipotong jadi per ${q}. Satu yang utuh jadi ${q} potong.`,
    cara: [`${a} yang utuh jadi ${a} × ${q} = ${a * q} potong.`, `Tambah ${p} potong: ${a * q} + ${p} = ${a * q + p}`],
    lain: `Bulatkan ke atas: ${a + 1} utuh itu ${a + 1} × ${q} = ${(a + 1) * q} potong. Kelebihan ${q - p}, jadi ${(a + 1) * q} − ${q - p} = ${a * q + p}.`,
  }),
  bungkus: ({ n, q, v }) => ({
    tanya: [`${n} kg gula dibungkus. Tiap bungkus 1/${q} kg.`, `${n} liter susu dituang ke gelas. Tiap gelas 1/${q} liter.`, `${n} meter pita dipotong. Tiap potong 1/${q} meter.`][v], cari: `Banyaknya ${['bungkus', 'gelas', 'potongan'][v]}`,
    arti: `Ini soal ${n} ÷ 1/${q}. Satu ${['kg', 'liter', 'meter'][v]} saja sudah jadi ${q} ${['bungkus', 'gelas', 'potong'][v]}.`,
    cara: [`1 ${['kg', 'liter', 'meter'][v]} jadi ${q}.`, `${n} × ${q} = ${n * q}`],
    lain: `Uji jawabannya: ${n * q} × 1/${q} = ${n * q}/${q} = ${n}. Pas. Dibagi dengan angka di bawah 1 memang hasilnya jadi lebih banyak.`,
  }),

  perSepuluh: ({ n, d }) => ({
    tanya: `${des(n, d)} = ?/${d}`, cari: 'Angka atasnya', besar: true,
    arti: d === 10 ? 'Satu angka di belakang koma artinya persepuluh.' : 'Dua angka di belakang koma artinya perseratus.',
    cara: [d === 10 ? 'Satu angka di belakang koma, jadi per 10. Hilangkan komanya.' : 'Dua angka di belakang koma, jadi per 100. Hilangkan komanya.', `${des(n, d)} = ${n}/${d}`],
    lain: n > d ? `Pisah yang utuh: ${Math.floor(n / d)} utuh itu ${Math.floor(n / d) * d}/${d}, ditambah ${n % d}/${d}. ${Math.floor(n / d) * d} + ${n % d} = ${n}.` : `Lihat dari 1 utuh, yaitu ${d}/${d}. ${des(n, d)} kurang ${des(d - n, d)} dari 1, jadi ${d} − ${d - n} = ${n}.`,
  }),
  desimalHitung: ({ a, b, op }) => { const h = op === '+' ? a + b : a - b; return {
    tanya: `${des(a, 10)} ${op} ${des(b, 10)}`, cari: 'Hasilnya', besar: true, isi: [['', ','], ['', '']],
    arti: 'Kotak pertama untuk angka di depan koma, kotak kedua untuk angka di belakang koma. Kalau hasilnya bulat, isi 0 di belakang.',
    cara: [`Anggap dulu tidak ada koma: ${a} ${op} ${b} = ${h}.`, `Kembalikan komanya: ${Math.floor(h / 10)},${h % 10}`],
    lain: ((c) => (op === '+' ? `Pisah depan dan belakang koma: ${Math.floor(a / 10)} + ${Math.floor(b / 10)} = ${Math.floor(a / 10) + Math.floor(b / 10)}, lalu ${des(a % 10, 10)} + ${des(b % 10, 10)} = ${des((a % 10) + (b % 10), 10)}. Gabungkan jadi ${des(h, 10)}.` : `Naik dari ${des(b, 10)}: ke ${c / 10} ada ${des(c - b, 10)}, lalu ke ${des(a, 10)} ada ${des(a - c, 10)}. ${des(c - b, 10)} + ${des(a - c, 10)} = ${des(h, 10)}.`))(Math.ceil(b / 10) * 10),
  }; },
  ubahSatuan: ({ n, u }) => { const [besar, kecil, x] = SATUAN[u]; return {
    tanya: `${des(n, 10)} ${besar}`, cari: `Berapa ${kecil}`, besar: true, isi: [['', kecil]],
    arti: `1 ${besar} sama dengan ${x} ${kecil}. Jadi ${des(n, 10)} ${besar} itu ${des(n, 10)} kali ${x}.`,
    cara: [`0,1 ${besar} = ${x / 10} ${kecil}.`, `${des(n, 10)} itu ${n} kali 0,1. Jadi ${n} × ${x / 10} = ${n * x / 10}`],
    lain: n > 10 ? `Pisah: ${Math.floor(n / 10)} ${besar} itu ${Math.floor(n / 10) * x} ${kecil}, dan ${des(n % 10, 10)} ${besar} itu ${(n % 10) * x / 10} ${kecil}. ${Math.floor(n / 10) * x} + ${(n % 10) * x / 10} = ${n * x / 10}.` : `Mundur dari 1 ${besar}: kurang ${des(10 - n, 10)} ${besar}, yaitu ${(10 - n) * x / 10} ${kecil}. ${x} − ${(10 - n) * x / 10} = ${n * x / 10}.`,
  }; },
  pisahSatuan: ({ a, b, u }) => { const [besar, kecil] = SATUAN[u], n = a * 1000 + b; return {
    tanya: `${n.toLocaleString('id-ID')} ${kecil}`, cari: `Berapa ${besar} dan sisanya`, besar: true, isi: [['', besar], ['', kecil]],
    arti: `Tiap 1.000 ${kecil} ditukar jadi 1 ${besar}. Sisanya tetap ${kecil}.`,
    cara: [`Ada ${a} kali 1.000 di dalamnya, jadi ${a} ${besar}.`, `Sisanya ${n} − ${a * 1000} = ${b} ${kecil}`],
    lain: `Tulis pakai koma: ${des(n, 1000)} ${besar}. Yang di depan koma ${a} ${besar}. Yang di belakang koma ${des(b, 1000)} ${besar}, yaitu ${b} ${kecil}.`,
  }; },
  desimalPersen: ({ n }) => ({
    tanya: `${des(n, 100)}`, cari: 'Berapa persen', besar: true, isi: [['', '%']],
    arti: 'Persen artinya "dari setiap 100". Ubah dulu angkanya jadi per 100.',
    cara: [`Kalikan dengan 100, atau geser komanya dua langkah ke kanan.`, `${des(n, 100)} × 100 = ${n}, jadi ${n}%`],
    lain: `Pakai patokan: 0,1 itu 10% dan 0,01 itu 1%. ${des(n, 100)} berisi ${[n >= 10 && `${Math.floor(n / 10)} kali 10%`, n % 10 && `${n % 10} kali 1%`].filter(Boolean).join(' dan ')}, jadi ${n}%.`,
  }),
  pecahanPersen: ({ p, q }) => ({
    tanya: `${p}/${q}`, cari: 'Berapa persen', besar: true, isi: [['', '%']],
    arti: 'Persen artinya "dari setiap 100". Buat angka bawahnya jadi 100.',
    cara: [`Dari ${q} ke 100 dikali ${100 / q}. Angka atasnya juga.`, `${p} × ${100 / q} = ${p * 100 / q}, jadi ${p * 100 / q}%`],
    lain: p * 2 > q ? `Lihat kurangnya: ${q - p}/${q} itu ${(q - p) * 100 / q}%. Jadi ${p}/${q} = 100% − ${(q - p) * 100 / q}% = ${p * 100 / q}%.` : `Kalikan 100 dulu, baru bagi: ${p * 100} ÷ ${q} = ${p * 100 / q}, jadi ${p * 100 / q}%.`,
  }),
  kaliDesimal: ({ a, b }) => ({
    tanya: `${des(a, 10)} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Ambil ${des(a, 10)} sebanyak ${b} kali. Hasilnya angka bulat.`,
    cara: [`Anggap dulu tidak ada koma: ${a} × ${b} = ${a * b}.`, `Tadi komanya satu angka, jadi dibagi 10: ${a * b / 10}`],
    lain: a > 10 ? `Pisah: ${Math.floor(a / 10)} × ${b} = ${Math.floor(a / 10) * b}, dan ${des(a % 10, 10)} × ${b} = ${des((a % 10) * b, 10)}. Jumlahnya ${a * b / 10}.` : `Pindahkan komanya: ${des(a, 10)} × ${b} sama dengan ${a} × ${des(b, 10)} = ${a * b / 10}.`,
  }),
  hargaKilo: ({ a, h, v }) => ({
    tanya: `Kamu beli ${des(a, 10)} kg ${['jeruk', 'ayam', 'beras merah', 'mangga'][v]}. Harga sekilo Rp${h} ribu.`, cari: 'Yang dibayar', isi: [['Rp', 'ribu']],
    arti: `Kalau 1 kg harganya Rp${h} ribu, ${des(a, 10)} kg berarti ${des(a, 10)} × ${h} ribu.`,
    cara: [`Anggap dulu tidak ada koma: ${a} × ${h} = ${a * h}.`, `Tadi komanya satu angka, jadi dibagi 10: ${a * h / 10} ribu`],
    lain: a > 10 ? `Pisah: ${Math.floor(a / 10)} kg = ${rp(Math.floor(a / 10) * h * 1000)}, dan ${des(a % 10, 10)} kg = ${rp((a % 10) * h * 100)}. Jumlahnya ${rp(a * h * 100)}.` : `Harga 0,1 kg itu ${rp(h * 100)}. Kamu beli ${a} kalinya: ${a} × ${rp(h * 100)} = ${rp(a * h * 100)}.`,
  }),

  bacaJam: ({ j, m: x }) => ({
    tanya: 'Jam berapa ini?', cari: 'Jam dan menitnya', isi: [['jam', ''], ['lewat', 'menit']],
    arti: 'Jarum pendek menunjuk jam. Jarum panjang menunjuk menit. Tiap angka di jam itu 5 menit.',
    cara: [`Jarum panjang di angka ${x / 5 || 12}. ${x ? `Menitnya ${x / 5} × 5 = ${x}.` : 'Artinya pas, 0 menit.'}`, `Jarum pendek ${x ? 'baru lewat' : 'pas di'} angka ${j}. Jadi jam ${j} lewat ${x} menit`],
    lain: x ? `Jarum panjang butuh ${60 - x} menit lagi ke angka 12, lalu jadi jam ${(j % 12) + 1}. Jadi sekarang jam ${j} lewat 60 − ${60 - x} = ${x} menit.` : `Jarum panjang tegak ke atas selalu berarti pas. Tinggal baca jarum pendeknya: ${j}.`,
  }),
  menitLagi: ({ j, m: x }) => ({
    tanya: `Berapa menit lagi jam ${(j % 12) + 1} pas?`, cari: 'Berapa menit lagi', isi: [['', 'menit']],
    arti: 'Satu jam itu 60 menit. Lihat jarum panjang sudah sampai menit berapa, lalu hitung sisanya sampai 60.',
    cara: [`Jarum panjang di angka ${x / 5}, jadi sudah lewat ${x} menit.`, `60 − ${x} = ${60 - x}`],
    lain: `Hitung loncatannya: dari angka ${x / 5} ke angka 12 ada ${12 - x / 5} loncatan, dan tiap loncatan 5 menit. ${12 - x / 5} × 5 = ${60 - x}.`,
  }),
  berapaLama: (p) => ({
    tanya: `${ACARA[p.v][0]} mulai pukul ${pukul(p.j, p.m)} dan selesai pukul ${pukul(p.J, p.M)}.`.replace('Kereta mulai', 'Kereta berangkat').replace(/(Kereta.*) selesai/, '$1 tiba'), cari: `${ACARA[p.v][1]} itu berapa menit`, isi: [['', 'menit']],
    arti: 'Hitung dari jam mulai ke jam selesai. Berhenti dulu di jam bulat supaya gampang.',
    cara: [lewatJam(p), `Semuanya ${p.n} menit${p.n > 60 ? `, atau ${lamanya(p.n)}` : ''}`],
    lain: p.J === p.j ? `Jamnya sama, jadi cukup kurangi menitnya: ${p.M} − ${p.m} = ${p.n}.` : `Loncat jamnya dulu: dari ${pukul(p.j, p.m)} ke ${pukul(p.J, p.m)} ada ${(p.J - p.j) * 60} menit. ${p.M === p.m ? 'Menitnya sama, jadi sudah pas.' : p.M > p.m ? `Selesainya ${p.M - p.m} menit setelah itu: ${(p.J - p.j) * 60} + ${p.M - p.m} = ${p.n}.` : `Selesainya ${p.m - p.M} menit sebelum itu: ${(p.J - p.j) * 60} − ${p.m - p.M} = ${p.n}.`}`,
  }),
  selesaiJam: (p) => ({
    tanya: `${ACARA[p.v][0]} ${p.v === 2 ? 'berangkat' : 'mulai'} pukul ${pukul(p.j, p.m)}. Lamanya ${lamanya(p.n)}.`, cari: `${p.v === 2 ? 'Tibanya' : 'Selesainya'} pukul berapa`, isi: [['jam', ''], ['lewat', 'menit']],
    arti: `Maju ${lamanya(p.n)} dari pukul ${pukul(p.j, p.m)}. Kalau menitnya sampai 60, jamnya tambah 1.`,
    cara: [p.n >= 60 ? `Maju jamnya dulu: jadi pukul ${pukul(p.j + Math.floor(p.n / 60), p.m)}. Lalu maju ${p.n % 60} menit.` : `Tambah menitnya: ${p.m} + ${p.n} = ${p.m + p.n} menit.`, `Sampai di pukul ${pukul(p.J, p.M)}, yaitu jam ${p.J} lewat ${p.M} menit`],
    lain: ((h, k) => (k ? `Lebihkan dulu: maju ${h} jam jadi pukul ${pukul(p.j + h, p.m)}. Itu kelebihan ${k} menit, jadi mundur ${k} menit ke ${pukul(p.J, p.M)}.` : `${lamanya(p.n)} itu jam bulat. Menitnya tidak berubah, tetap ${p.M}, dan jamnya ${p.j} + ${h} = ${p.J}.`))(Math.ceil(p.n / 60), Math.ceil(p.n / 60) * 60 - p.n),
  }),
  mulaiJam: (p) => ({
    tanya: `${ACARA[p.v][0]} ${p.v === 2 ? 'tiba' : 'selesai'} pukul ${pukul(p.J, p.M)}. Lamanya ${lamanya(p.n)}.`, cari: `${p.v === 2 ? 'Berangkatnya' : 'Mulainya'} pukul berapa`, isi: [['jam', ''], ['lewat', 'menit']],
    arti: `Mundur ${lamanya(p.n)} dari pukul ${pukul(p.J, p.M)}. Kalau menitnya tidak cukup, pinjam 1 jam jadi 60 menit.`,
    cara: [p.n >= 60 ? `Mundur jamnya dulu: jadi pukul ${pukul(p.J - Math.floor(p.n / 60), p.M)}. Lalu mundur ${p.n % 60} menit.` : `Mundur ${p.n} menit dari pukul ${pukul(p.J, p.M)}.`, `Sampai di pukul ${pukul(p.j, p.m)}, yaitu jam ${p.j} lewat ${p.m} menit`],
    lain: ((h, k) => (k ? `Lebihkan dulu: mundur ${h} jam jadi pukul ${pukul(p.J - h, p.M)}. Itu kelebihan ${k} menit, jadi maju ${k} menit ke ${pukul(p.j, p.m)}.` : `${lamanya(p.n)} itu jam bulat. Menitnya tidak berubah, tetap ${p.m}, dan jamnya ${p.J} − ${h} = ${p.j}.`))(Math.ceil(p.n / 60), Math.ceil(p.n / 60) * 60 - p.n),
  }),
  jamKeMenit: ({ j, m: x }) => ({
    tanya: `${j} jam ${x} menit`, cari: 'Berapa menit semuanya', besar: true, isi: [['', 'menit']],
    arti: 'Satu jam itu 60 menit. Ubah jamnya jadi menit, lalu tambah menit sisanya.',
    cara: [`${j} × 60 = ${j * 60} menit.`, `${j * 60} + ${x} = ${j * 60 + x}`],
    lain: `Bulatkan ke atas: ${j + 1} jam itu ${(j + 1) * 60} menit. Kelebihan ${60 - x}, jadi ${(j + 1) * 60} − ${60 - x} = ${j * 60 + x}.`,
  }),
  menitKeJam: ({ n }) => ({
    tanya: `${n} menit`, cari: 'Berapa jam dan berapa menit', besar: true, isi: [['', 'jam'], ['', 'menit']],
    arti: 'Tiap 60 menit ditukar jadi 1 jam. Sisanya tetap menit.',
    cara: [`Ada berapa kali 60 di dalam ${n}? Ada ${Math.floor(n / 60)}.`, `Sisanya ${n} − ${Math.floor(n / 60) * 60} = ${n % 60} menit`],
    lain: ((j) => `Lewat atas: ${j + 1} jam itu ${(j + 1) * 60} menit, kelebihan ${(j + 1) * 60 - n}. Jadi ${j} jam dan 60 − ${(j + 1) * 60 - n} = ${n % 60} menit.`)(Math.floor(n / 60)),
  }),
  mingguKeHari: ({ a, b }) => ({
    tanya: `${a} minggu ${b} hari`, cari: 'Berapa hari semuanya', besar: true, isi: [['', 'hari']],
    arti: 'Satu minggu itu 7 hari.',
    cara: [`${a} × 7 = ${a * 7} hari.`, `${a * 7} + ${b} = ${a * 7 + b}`],
    lain: `Bulatkan ke atas: ${a + 1} minggu itu ${(a + 1) * 7} hari. Kelebihan ${7 - b}, jadi ${(a + 1) * 7} − ${7 - b} = ${a * 7 + b}.`,
  }),
  jarakTempuh: ({ k, t, v }) => ({
    tanya: `${NAIK[v]} jalan ${k} km tiap jam, selama ${t} jam.`, cari: 'Jarak yang ditempuh', isi: [['', 'km']],
    arti: `Tiap jam nambah ${k} km. Setelah ${t} jam sudah sejauh apa?`,
    cara: ['Jarak = kecepatan × waktu.', `${k} × ${t} = ${k * t} km`],
    lain: `Catat jaraknya tiap jam: ${deretan(t, (i) => k * (i + 1))}. Yang ke-${t} jawabannya.`,
  }),
  lamaJalan: ({ k, s, v }) => ({
    tanya: `${NAIK[v]} mau pergi sejauh ${s} km. Dalam 1 jam dapat ${k} km.`, cari: 'Berapa jam sampainya', isi: [['', 'jam']],
    arti: `Tiap jam dapat ${k} km. Butuh berapa jam supaya sampai ${s} km?`,
    cara: ['Waktu = jarak ÷ kecepatan.', `${s} ÷ ${k} = ${s / k} jam`],
    lain: `Catat jaraknya tiap jam: ${deretan(s / k, (i) => k * (i + 1))}. Sampai ${s} km di jam ke-${s / k}.`,
  }),
  kecepatan: ({ t, s, v }) => ({
    tanya: `${NAIK[v]} jalan sejauh ${s} km selama ${t} jam.`, cari: 'Rata-rata berapa km tiap jam', isi: [['', 'km/jam']],
    arti: `${s} km dibagi rata ke ${t} jam. Tiap jam dapat berapa km?`,
    cara: ['Kecepatan = jarak ÷ waktu.', `${s} ÷ ${t} = ${s / t} km/jam`],
    lain: `Tebak lalu betulkan. Coba ${s / t - 5} km/jam: ${t} × ${s / t - 5} = ${s - 5 * t}, kurang ${5 * t} km. Bagi ke ${t} jam: ${5 * t} ÷ ${t} = 5. Jadi ${s / t - 5} + 5 = ${s / t}.`,
  }),

  luasPersegi: ({ p, l }) => ({
    tanya: 'Berapa luas persegi panjang ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: `Luas itu banyaknya ubin 1 cm × 1 cm yang menutupi semuanya. Ada ${l} baris, tiap baris ${p} ubin.`,
    cara: ['Luas = panjang × lebar.', `${p} × ${l} = ${p * l}`],
    lain: p > 5 ? ((c) => `Potong jadi dua: ${c} × ${l} = ${c * l} dan ${p - c} × ${l} = ${(p - c) * l}. Jumlahnya ${p * l}.`)(p > 10 ? 10 : 5) : `Jumlahkan baris demi baris: ${Array(l).fill(p).join(' + ')} = ${p * l}.`,
  }),
  kelilingPersegi: ({ p, l }) => ({
    tanya: 'Semut berjalan di tepi persegi panjang ini, satu putaran penuh.', cari: 'Kelilingnya', isi: [['', 'cm']],
    arti: 'Keliling itu jumlah keempat sisinya. Sisi yang berhadapan sama panjang.',
    cara: [`Panjang + lebar = ${p} + ${l} = ${p + l}. Itu baru setengah putaran.`, `2 × ${p + l} = ${2 * (p + l)}`],
    lain: `Kumpulkan sisi yang kembar: 2 × ${p} = ${2 * p} dan 2 × ${l} = ${2 * l}. ${2 * p} + ${2 * l} = ${2 * (p + l)}.`,
  }),
  sisiDariLuas: ({ p, L }) => ({
    tanya: `Luas persegi panjang ini ${L} cm².`, cari: 'Lebarnya', isi: [['', 'cm']],
    arti: `Luas = panjang × lebar. ${p} dikali berapa supaya jadi ${L}?`,
    cara: ['Balik jadi bagi: luas ÷ panjang.', `${L} ÷ ${p} = ${L / p}`],
    lain: `Isi ubinnya baris demi baris, satu baris ${p}. ${loncat(p, L)}`,
  }),
  sisiDariKeliling: ({ p, K }) => ({
    tanya: `Keliling persegi panjang ini ${K} cm.`, cari: 'Lebarnya', isi: [['', 'cm']],
    arti: 'Setengah keliling itu satu panjang ditambah satu lebar.',
    cara: [`Setengah keliling: ${K} ÷ 2 = ${K / 2}.`, `${K / 2} − ${p} = ${K / 2 - p}`],
    lain: `Buang dua sisi panjangnya dulu: ${K} − ${p} − ${p} = ${K - 2 * p}. Itu dua lebar, jadi satu lebar ${K - 2 * p} ÷ 2 = ${K / 2 - p}.`,
  }),
  luasSegitiga: ({ a, b }) => ({
    tanya: 'Berapa luas segitiga ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Segitiga siku-siku itu setengah dari persegi panjang.',
    cara: [`Persegi panjang utuhnya: ${b} × ${a} = ${a * b}.`, `Setengahnya: ${a * b} ÷ 2 = ${a * b / 2}`],
    lain: setengahDulu(b, a),
  }),
  luasJajar: ({ a, t }) => ({
    tanya: 'Berapa luas jajar genjang ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Potong ujung yang miring, pindahkan ke sisi satunya. Bentuknya jadi persegi panjang.',
    cara: ['Luas = alas × tinggi. Tingginya garis putus-putus, bukan sisi miringnya.', `${a} × ${t} = ${a * t}`],
    lain: `Bayangkan setumpuk kartu yang didorong sampai miring. Kartunya tidak bertambah atau berkurang, jadi luasnya tetap ${a} × ${t} = ${a * t}.`,
  }),
  luasL: ({ p, l, a, b }) => ({
    tanya: 'Berapa luas bentuk L ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Bayangkan persegi panjang utuh yang pojoknya dipotong.',
    cara: [`Utuhnya ${p} × ${l} = ${p * l}. Pojok yang hilang ${a} × ${b} = ${a * b}.`, `${p * l} − ${a * b} = ${p * l - a * b}`],
    lain: `Potong jadi dua persegi panjang: ${p} × ${l - b} = ${p * (l - b)} dan ${p - a} × ${b} = ${(p - a) * b}. Jumlahnya ${p * l - a * b}.`,
  }),
  kelilingL: ({ p, l, a, b }) => ({
    tanya: 'Berapa keliling bentuk L ini?', cari: 'Kelilingnya', isi: [['', 'cm']],
    arti: 'Jumlahkan semua sisi luarnya. Coba geser dua sisi di pojok yang terpotong keluar. Bentuknya jadi persegi panjang.',
    cara: ['Kelilingnya sama dengan persegi panjang utuhnya, karena sisi pojoknya cuma bergeser.', `2 × (${p} + ${l}) = ${2 * (p + l)}`],
    lain: `Jumlahkan keenam sisinya: ${p} + ${l} + ${p - a} + ${b} + ${a} + ${l - b} = ${2 * (p + l)}.`,
  }),
  volume: ({ p, l, t }) => ({
    tanya: 'Berapa isi balok ini?', cari: 'Volumenya', isi: [['', 'cm³']],
    arti: `Volume itu banyaknya kubus kecil yang muat. Satu lapis ada ${p} × ${l}, dan tingginya ${t} lapis.`,
    cara: [`Satu lapis: ${p} × ${l} = ${p * l}.`, `${t} lapis: ${p * l} × ${t} = ${p * l * t}`],
    lain: `Iris dari arah lain: satu irisan tegak ${p} × ${t} = ${p * t}, dan ada ${l} irisan. ${p * t} × ${l} = ${p * l * t}.`,
  }),
  tinggiBalok: ({ p, l, V }) => ({
    tanya: `Isi balok ini ${V} cm³.`, cari: 'Tingginya', isi: [['', 'cm']],
    arti: `Satu lapis isinya ${p} × ${l}. Berapa lapis supaya jadi ${V}?`,
    cara: [`Satu lapis: ${p} × ${l} = ${p * l}.`, `${V} ÷ ${p * l} = ${V / p / l}`],
    lain: `Bagi satu-satu: ${V} ÷ ${p} = ${V / p}, lalu ${V / p} ÷ ${l} = ${V / p / l}.`,
  }),
  akuarium: ({ p, l, t }) => ({
    tanya: 'Akuarium ini diisi air sampai penuh.', cari: 'Berapa liter airnya', isi: [['', 'liter']],
    arti: '1 liter itu 1.000 cm³. Atau ubah dulu semua sisinya jadi dm: 10 cm = 1 dm, dan 1 dm³ = 1 liter.',
    cara: [`Dalam dm: ${p / 10}, ${l / 10}, dan ${t / 10}.`, `${p / 10} × ${l / 10} × ${t / 10} = ${p * l * t / 1000} liter`],
    lain: `Tetap dalam cm: ${p} × ${l} × ${t} = ${(p * l * t).toLocaleString('id-ID')} cm³. Tiap 1.000 cm³ jadi 1 liter, jadi ${p * l * t / 1000} liter.`,
  }),

  kembalian: ({ B, h, v }) => ({
    tanya: `Kamu beli ${JAJANAN[v]} ${rp(h)}. Bayar pakai uang ${rp(B)}.`, cari: 'Kembaliannya', isi: [['Rp', '']],
    arti: `Dari ${rp(h)}, tambah berapa supaya jadi ${rp(B)}?`,
    cara: [h % 1000 ? `Naik dulu ke ribuan: ${rp(h)} tambah ${rp(500)} jadi ${rp(h + 500)}. Lalu naik ke ${rp(B)}.` : `Hitung ribuannya saja: ${B / 1000} − ${h / 1000}.`, `${rp(B)} − ${rp(h)} = ${rp(B - h)}`],
    lain: ((s) => ((u) => (u < B ? `Bulatkan harganya ke ${rp(u)}: ${rp(B)} − ${rp(u)} = ${rp(B - u)}. Harganya kelebihan ${rp(u - h)}, jadi ${rp(B - u)} + ${rp(u - h)} = ${rp(B - h)}.` : h % s ? `Kurangi bertahap: ${rp(B)} − ${rp(u - s)} = ${rp(B - u + s)}, lalu ${rp(B - u + s)} − ${rp(h - u + s)} = ${rp(B - h)}.` : `Cek dengan tambah: ${rp(h)} + ${rp(B - h)} = ${rp(B)}. Kasir juga menghitung begini.`))((Math.floor(h / s) + 1) * s))(B > 10000 ? 10000 : 5000),
  }),
  uangKurang: ({ a, h, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(h)}. Uangmu baru ${rp(a)}.`, cari: 'Kurangnya', isi: [['Rp', '']],
    arti: `Dari ${rp(a)}, tambah berapa lagi supaya sampai ${rp(h)}?`,
    cara: ['Kurangi harganya dengan uangmu.', `${rp(h)} − ${rp(a)} = ${rp(h - a)}`],
    lain: ((u) => (u < h ? `Naik lewat angka bulat: dari ${rp(a)} ke ${rp(u)} butuh ${rp(u - a)}, lalu ke ${rp(h)} butuh ${rp(h - u)}. ${rp(u - a)} + ${rp(h - u)} = ${rp(h - a)}.` : `Uji dengan tambah: ${rp(a)} + ${rp(h - a)} = ${rp(h)}. Pas.`))((Math.floor(a / 5000) + 1) * 5000),
  }),
  totalBelanja: ({ a, x, b, y, v }) => ({
    tanya: `Kamu beli ${a} ${JAJANAN[v]} @ ${rp(x)} dan ${b} ${JAJANAN[v + 2]} @ ${rp(y)}.`, cari: 'Total belanjanya', isi: [['Rp', '']],
    arti: 'Tanda @ artinya harga satu barang. Hitung tiap barang dulu, lalu jumlahkan.',
    cara: [`${a} × ${rp(x)} = ${rp(a * x)}. ${b} × ${rp(y)} = ${rp(b * y)}.`, `${rp(a * x)} + ${rp(b * y)} = ${rp(a * x + b * y)}`],
    lain: paket(a, x, b, y, rp),
  }),
  hargaSatuan: ({ n, T, v }) => ({
    tanya: `${n} ${JAJANAN[v]} harganya ${rp(T)}.`, cari: 'Harga satu', isi: [['Rp', '']],
    arti: `${rp(T)} dibagi rata untuk ${n} barang.`,
    cara: [`Bagi totalnya dengan ${n}.`, `${rp(T)} ÷ ${n} = ${rp(T / n)}`],
    lain: `Tebak lalu betulkan. Coba ${rp(T / n - 500)}: ${n} × ${rp(T / n - 500)} = ${rp(T - 500 * n)}, kurang ${rp(500 * n)}. Bagi ${n} jadi ${rp(500)}. Tambahkan: ${rp(T / n)}.`,
  }),
  hargaLain: ({ n, T, k, v }) => ({
    tanya: `${n} ${JAJANAN[v]} harganya ${rp(T)}.`, cari: `Harga ${k} ${JAJANAN[v]}`, isi: [['Rp', '']],
    arti: 'Cari harga satu dulu. Setelah itu gampang untuk berapa pun.',
    cara: [`Harga satu: ${rp(T)} ÷ ${n} = ${rp(T / n)}.`, `${k} × ${rp(T / n)} = ${rp(k * T / n)}`],
    lain: k % n ? `Kali dulu, baru bagi: ${rp(T)} × ${k} = ${rp(T * k)}, lalu ${rp(T * k)} ÷ ${n} = ${rp(k * T / n)}.` : `${k} itu ${k / n} kali ${n}. Jadi harganya juga ${k / n} kali: ${rp(T)} × ${k / n} = ${rp(k * T / n)}.`,
  }),
  untungTotal: ({ n, b, j, v }) => ({
    tanya: `Kamu jual ${n} ${['gelang', 'stiker', 'keripik', 'es lilin'][v]}. Modal satu ${rp(b)}, dijual ${rp(j)}.`, cari: 'Untung semuanya', isi: [['Rp', '']],
    arti: 'Untung itu harga jual dikurangi modal. Hitung untung satu dulu, lalu kalikan.',
    cara: [`Untung satu: ${rp(j)} − ${rp(b)} = ${rp(j - b)}.`, `${n} × ${rp(j - b)} = ${rp(n * (j - b))}`],
    lain: `Lihat semuanya sekaligus: uang masuk ${n} × ${rp(j)} = ${rp(n * j)}, modal ${n} × ${rp(b)} = ${rp(n * b)}. Selisihnya ${rp(n * (j - b))}.`,
  }),
  hargaDiskon: ({ T, p, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(T)}, diskon ${p}%.`, cari: 'Yang dibayar', isi: [['Rp', '']],
    arti: `Diskon ${p}% artinya potong ${p} dari setiap 100. Cari potongannya dulu.`,
    cara: [`Potongannya: ${{ 10: `${rp(T)} ÷ 10`, 20: `${rp(T)} ÷ 5`, 25: `${rp(T)} ÷ 4`, 50: `${rp(T)} ÷ 2` }[p]} = ${rp(T * p / 100)}.`, `${rp(T)} − ${rp(T * p / 100)} = ${rp(T * (100 - p) / 100)}`],
    lain: p === 50 ? `Bayar setengah artinya dua barang seharga satu: ${rp(T / 2)} + ${rp(T / 2)} = ${rp(T)}. Cocok.` : p === 25 ? `Yang dibayar 75%, yaitu tiga perempat: ${rp(T)} ÷ 4 × 3 = ${rp(T * 3 / 4)}.` : `Langsung cari yang dibayar, ${100 - p}%. 10%-nya ${rp(T / 10)}, jadi ${10 - p / 10} × ${rp(T / 10)} = ${rp(T * (100 - p) / 100)}.`,
  }),
  nabung: ({ T, a, s, v }) => { const k = T - a, n = Math.ceil(k / s); return {
    tanya: `Harga ${['sepatu', 'bola', 'tas', 'raket'][v]} ${rp(T)}. ${a ? `Tabunganmu ${rp(a)}.` : 'Tabunganmu masih kosong.'} Tiap minggu kamu menabung ${rp(s)}.`, cari: 'Paling cepat berapa minggu cukup', isi: [['', 'minggu']],
    arti: 'Hitung kurangnya dulu, lalu bagi dengan tabungan per minggu. Kalau ada sisa, tambah satu minggu.',
    cara: [`Kurangnya ${rp(T)} − ${rp(a)} = ${rp(k)}.`, k % s ? `${n - 1} minggu baru ${rp((n - 1) * s)}, belum cukup. Jadi ${n} minggu` : `${rp(k)} ÷ ${rp(s)} = ${n} minggu`],
    lain: `Uji dari jawabannya: setelah ${n - 1} minggu ada ${rp(a + (n - 1) * s)}, belum sampai ${rp(T)}. Setelah ${n} minggu ada ${rp(a + n * s)}, cukup.`,
  }; },
});

function KPK(a, b) { const h = (a * b) / FPB(a, b); return `${h} = ${a} × ${h / a} = ${b} × ${h / b}. Itu yang pertama ketemu, jadi ${m(h)}`; }
function faktor(n) { return Array.from({ length: n }, (_, i) => i + 1).filter((i) => n % i === 0); }
