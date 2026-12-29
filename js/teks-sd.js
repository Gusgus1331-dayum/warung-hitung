// Kalimat soal kelas 4 sampai 6. Bentuknya sama dengan teks-remaja.js.
import { SOAL, BARANG, m, rp } from './teks-remaja.js';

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

Object.assign(SOAL, {
  kali: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Ada ${a} piring. Tiap piring berisi ${b} kue. Berapa kue semuanya?`,
    cara: [b > 5 && b < 10 ? `Pecah jadi yang gampang: ${a} × 5 = ${a * 5}, lalu ${a} × ${b - 5} = ${a * (b - 5)}.` : b >= 10 ? `Pecah jadi yang gampang: ${a} × 10 = ${a * 10}${b > 10 ? `, lalu ${a} × ${b - 10} = ${a * (b - 10)}` : ''}.` : `Pecah jadi yang gampang: ${a} × ${b - 1} = ${a * (b - 1)}, lalu tambah ${a} sekali lagi.`, `${a} × ${b} = ${a * b}`],
  }),
  bagi: ({ a, b }) => ({
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} kue dibagi rata ke ${b} piring. Tiap piring dapat berapa?`,
    cara: [`Balik jadi kali: ${b} dikali berapa supaya ${a}?`, `${b} × ${a / b} = ${a}, jadi ${a} ÷ ${b} = ${a / b}`],
  }),
  kaliKosong: ({ a, h }) => ({
    tanya: `${a} × ? = ${h}`, cari: 'Angka yang hilang', besar: true,
    arti: `${a} piring dengan isi yang sama. Kuenya ada ${h}. Tiap piring isinya berapa?`,
    cara: [`Balik jadi bagi: ${h} ÷ ${a}.`, `${a} × ${h / a} = ${h}, jadi yang hilang ${h / a}`],
  }),
  kaliNol: ({ a, m: x, b, n }) => ({
    tanya: `${a * x} × ${b * n}`, cari: 'Hasilnya', besar: true,
    arti: 'Hitung dulu angka depannya, seolah nolnya tidak ada. Nolnya dikembalikan di akhir.',
    cara: [`${a} × ${b} = ${a * b}. Nol yang disimpan ada ${String(x * n).length - 1}.`, `${a * b} dikali ${x * n} = ${a * b * x * n}`],
  }),
  bagiNol: ({ a, b }) => ({
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: 'Coret satu nol di dua-duanya. Hasil baginya tetap sama.',
    cara: [`Coret satu nol: ${a} ÷ ${b} jadi ${a / 10} ÷ ${b / 10}.`, `${a / 10} ÷ ${b / 10} = ${a / b}`],
  }),
  kaliBelah: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} itu ${a - (a % 10)} dan ${a % 10}. Kalikan satu per satu, lalu jumlahkan.`,
    cara: [`${a - (a % 10)} × ${b} = ${(a - (a % 10)) * b}. Lalu ${a % 10} × ${b} = ${(a % 10) * b}.`, `${(a - (a % 10)) * b} + ${(a % 10) * b} = ${a * b}`],
  }),
  kaliDua: ({ a, b }) => ({
    tanya: `${a} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${b} itu ${b - (b % 10)} dan ${b % 10}. Kalikan ${a} dengan dua-duanya, lalu jumlahkan.`,
    cara: [`${a} × ${b - (b % 10)} = ${a * (b - (b % 10))}. Lalu ${a} × ${b % 10} = ${a * (b % 10)}.`, `${a * (b - (b % 10))} + ${a * (b % 10)} = ${a * b}`],
  }),
  bagiBesar: ({ a, b }) => { const h = a / b, z = h - (h % 10); return {
    tanya: `${a} ÷ ${b}`, cari: 'Hasilnya', besar: true,
    arti: `${a} kelereng dibagi rata ke ${b} anak. Tiap anak dapat berapa?`,
    cara: [`Ambil bagian besarnya dulu: ${b} × ${z} = ${b * z}. Sisanya ${a - b * z}.`, `${a - b * z} ÷ ${b} = ${h % 10}, jadi hasilnya ${z} + ${h % 10} = ${h}`],
  }; },
  bagiSisa: ({ a, b }) => { const h = Math.floor(a / b); return {
    tanya: `${a} permen dibagi rata ke ${b} anak.`, cari: 'Tiap anak dapat berapa, dan sisanya', isi: [['dapat', ''], ['sisa', '']],
    arti: `Bagikan sebanyak mungkin asal semua anak dapat sama. Sisanya pasti kurang dari ${b}.`,
    cara: [`Cari hasil kali ${b} yang paling dekat dengan ${a}, tapi tidak lebih.`, `${b} × ${h} = ${b * h}. Sisanya ${a} − ${b * h} = ${a % b}`],
  }; },
  kemasan: ({ n, k, v }) => { const h = Math.floor(n / k); return {
    tanya: [`Ada ${n} telur. Satu kotak muat ${k} telur.`, `Ada ${n} siswa mau naik perahu. Satu perahu muat ${k} orang.`, `Ada ${n} buku. Satu rak muat ${k} buku.`, `Ada ${n} tamu. Satu meja untuk ${k} orang.`][v], cari: `Paling sedikit butuh berapa ${['kotak', 'perahu', 'rak', 'meja'][v]}`,
    arti: `Semuanya harus kebagian tempat. Kalau ada sisa sedikit pun, tetap butuh satu ${['kotak', 'perahu', 'rak', 'meja'][v]} lagi.`,
    cara: [`${n} ÷ ${k} = ${h}, sisa ${n % k}.`, `Sisa ${n % k} juga butuh tempat, jadi ${h} + 1 = ${h + 1}`],
  }; },
  kpk: ({ a, b }) => ({
    tanya: `KPK dari ${a} dan ${b}`, cari: 'KPK-nya', besar: true,
    arti: `KPK itu angka terkecil yang ada di tabel kali ${a} dan juga di tabel kali ${b}.`,
    cara: [`Tulis kelipatan ${b}: ${[1, 2, 3].map((i) => b * i).join(', ')}, dan seterusnya. Berhenti di yang habis dibagi ${a}.`, KPK(a, b)],
  }),
  lampu: ({ a, b }) => ({
    tanya: `Lampu merah menyala tiap ${a} detik, lampu biru tiap ${b} detik. Barusan keduanya menyala bareng.`, cari: 'Berapa detik lagi menyala bareng',
    arti: `Cari angka terkecil yang habis dibagi ${a} dan juga habis dibagi ${b}. Itu namanya KPK.`,
    cara: [`Tulis kelipatan ${b}: ${[1, 2, 3].map((i) => b * i).join(', ')}, dan seterusnya. Berhenti di yang habis dibagi ${a}.`, KPK(a, b)],
  }),
  fpb: ({ a, b }) => ({
    tanya: `FPB dari ${a} dan ${b}`, cari: 'FPB-nya', besar: true,
    arti: `FPB itu angka terbesar yang bisa membagi habis ${a} dan juga ${b}.`,
    cara: [`Yang bisa membagi habis ${a}: ${faktor(a).join(', ')}.`, `Yang terbesar dan juga membagi habis ${b} adalah ${FPB(a, b)}`],
  }),
  bingkisan: ({ a, b }) => ({
    tanya: `Ada ${a} pensil dan ${b} buku. Semua dibuat jadi bingkisan yang isinya sama persis.`, cari: 'Paling banyak jadi berapa bingkisan',
    arti: `Banyaknya bingkisan harus bisa membagi habis ${a} pensil dan juga ${b} buku. Cari yang terbesar. Itu namanya FPB.`,
    cara: [`Yang bisa membagi habis ${a}: ${faktor(a).join(', ')}.`, `Yang terbesar dan juga membagi habis ${b} adalah ${FPB(a, b)}`],
  }),

  warnai: ({ p, q }) => ({
    tanya: `Warnai ${p}/${q} dari roda ini.`, cari: 'Banyak bagian yang diwarnai',
    arti: `Angka bawah, ${q}, artinya roda dibagi ${q} bagian sama besar. Angka atas, ${p}, artinya ambil ${p} bagian.`,
    cara: ['Angka bawah = semua bagian. Angka atas = bagian yang diambil.', `Rodanya ada ${q} bagian. Warnai ${p}`],
  }),
  bacaPecahan: ({ k, n }) => ({
    tanya: 'Berapa bagian yang merah?', cari: 'Pecahannya, sesuai gambar', isi: [['', '/'], ['', '']],
    arti: 'Kotak pertama untuk banyaknya bagian merah. Kotak kedua untuk banyaknya semua bagian.',
    cara: ['Hitung semua bagiannya dulu. Itu angka bawah.', `Yang merah ${k}, semuanya ${n}. Jadi ${k}/${n}`],
  }),
  sisaPizza: ({ k, n, v }) => ({
    tanya: [`Pizza dipotong ${n} sama besar. Sudah dimakan ${k} potong.`, `Cokelat dibagi ${n} kotak sama besar. Sudah diambil ${k} kotak.`, `Pagar punya ${n} papan sama besar. Sudah dicat ${k} papan.`][v], cari: `${['Pizza yang tersisa', 'Cokelat yang tersisa', 'Pagar yang belum dicat'][v]}`, isi: [['', `/${n}`]],
    arti: `Semuanya ${n}/${n}, artinya utuh. Diambil ${k}/${n}.`,
    cara: [`Yang utuh itu ${n}/${n}. Kurangi ${k}/${n}.`, `${n} − ${k} = ${n - k}, jadi ${n - k}/${n}`],
  }),
  senilai: ({ p, q, m: x }) => ({
    tanya: `${p}/${q} = ?/${q * x}`, cari: 'Angka atasnya', besar: true,
    arti: `Kue yang sama dipotong lebih kecil-kecil. Potongannya jadi lebih banyak, tapi kuenya tetap sama.`,
    cara: [`Dari ${q} ke ${q * x} dikali ${x}. Angka atasnya juga dikali ${x}.`, `${p} × ${x} = ${p * x}`],
  }),
  sederhana: ({ a, b }) => { const g = FPB(a, b); return {
    tanya: `${a}/${b}`, cari: 'Pecahan paling sederhana', besar: true, isi: [['', '/'], ['', '']],
    arti: 'Bagi atas dan bawah dengan angka yang sama, sampai tidak bisa dibagi lagi.',
    cara: [`${a} dan ${b} sama-sama bisa dibagi ${g}.`, `${a} ÷ ${g} = ${a / g} dan ${b} ÷ ${g} = ${b / g}. Jadi ${a / g}/${b / g}`],
  }; },
  samakan: ({ p, q, s, t, k }) => ({
    tanya: `Samakan angka bawah ${p}/${q} dan ${s}/${t}.`, cari: `Keduanya jadi per ${k}`, isi: [[`${p}/${q} =`, `/${k}`], [`${s}/${t} =`, `/${k}`]],
    arti: `Kalau angka bawahnya sama, dua pecahan gampang dibandingkan. ${k} dipilih karena habis dibagi ${q} dan ${t}.`,
    cara: [`Dari ${q} ke ${k} dikali ${k / q}. Dari ${t} ke ${k} dikali ${k / t}.`, `${SAMA(p, q, k)}, dan ${SAMA(s, t, k)}`],
  }),
  tambahPecahan: ({ p, q, s, t, k }) => ({
    tanya: `${p}/${q} + ${s}/${t}`, cari: `Hasilnya, per ${k}`, besar: true, isi: [['', `/${k}`]],
    arti: `Potongannya beda besar, jadi belum bisa langsung ditambah. Ubah dulu semuanya jadi per ${k}.`,
    cara: [`${SAMA(p, q, k)}. ${SAMA(s, t, k)}.`, `${p * k / q} + ${s * k / t} = ${p * k / q + s * k / t}, jadi ${p * k / q + s * k / t}/${k}`],
  }),
  kurangPecahan: ({ p, q, s, t, k }) => ({
    tanya: `${p}/${q} − ${s}/${t}`, cari: `Hasilnya, per ${k}`, besar: true, isi: [['', `/${k}`]],
    arti: `Potongannya beda besar, jadi belum bisa langsung dikurangi. Ubah dulu semuanya jadi per ${k}.`,
    cara: [`${SAMA(p, q, k)}. ${SAMA(s, t, k)}.`, `${p * k / q} − ${s * k / t} = ${p * k / q - s * k / t}, jadi ${p * k / q - s * k / t}/${k}`],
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
  }),
  kaliPecahan: ({ p, q, s, t }) => { const g = FPB(p * s, q * t); return {
    tanya: `${p}/${q} × ${s}/${t}`, cari: 'Hasilnya, paling sederhana', besar: true, isi: [['', '/'], ['', '']],
    arti: `Artinya ${p}/${q} dari ${s}/${t}. Atas dikali atas, bawah dikali bawah.`,
    cara: [`${p} × ${s} = ${p * s}. ${q} × ${t} = ${q * t}. Jadi ${p * s}/${q * t}.`, g > 1 ? `Bagi atas dan bawah dengan ${g}: ${p * s / g}/${q * t / g}` : `${p * s}/${q * t} sudah paling sederhana`],
  }; },
  campuran: ({ a, p, q }) => ({
    tanya: `${a} utuh dan ${p}/${q} = ?/${q}`, cari: 'Angka atasnya', besar: true,
    arti: `Semua dipotong jadi per ${q}. Satu yang utuh jadi ${q} potong.`,
    cara: [`${a} yang utuh jadi ${a} × ${q} = ${a * q} potong.`, `Tambah ${p} potong: ${a * q} + ${p} = ${a * q + p}`],
  }),
  bungkus: ({ n, q, v }) => ({
    tanya: [`${n} kg gula dibungkus. Tiap bungkus 1/${q} kg.`, `${n} liter susu dituang ke gelas. Tiap gelas 1/${q} liter.`, `${n} meter pita dipotong. Tiap potong 1/${q} meter.`][v], cari: `Banyaknya ${['bungkus', 'gelas', 'potongan'][v]}`,
    arti: `Ini soal ${n} ÷ 1/${q}. Satu ${['kg', 'liter', 'meter'][v]} saja sudah jadi ${q} ${['bungkus', 'gelas', 'potong'][v]}.`,
    cara: [`1 ${['kg', 'liter', 'meter'][v]} jadi ${q}.`, `${n} × ${q} = ${n * q}`],
  }),

  perSepuluh: ({ n, d }) => ({
    tanya: `${des(n, d)} = ?/${d}`, cari: 'Angka atasnya', besar: true,
    arti: d === 10 ? 'Satu angka di belakang koma artinya persepuluh.' : 'Dua angka di belakang koma artinya perseratus.',
    cara: [d === 10 ? 'Satu angka di belakang koma, jadi per 10. Hilangkan komanya.' : 'Dua angka di belakang koma, jadi per 100. Hilangkan komanya.', `${des(n, d)} = ${n}/${d}`],
  }),
  desimalHitung: ({ a, b, op }) => { const h = op === '+' ? a + b : a - b; return {
    tanya: `${des(a, 10)} ${op} ${des(b, 10)}`, cari: 'Hasilnya', besar: true, isi: [['', ','], ['', '']],
    arti: 'Kotak pertama untuk angka di depan koma, kotak kedua untuk angka di belakang koma. Kalau hasilnya bulat, isi 0 di belakang.',
    cara: [`Anggap dulu tidak ada koma: ${a} ${op} ${b} = ${h}.`, `Kembalikan komanya: ${Math.floor(h / 10)},${h % 10}`],
  }; },
  ubahSatuan: ({ n, u }) => { const [besar, kecil, x] = SATUAN[u]; return {
    tanya: `${des(n, 10)} ${besar}`, cari: `Berapa ${kecil}`, besar: true, isi: [['', kecil]],
    arti: `1 ${besar} sama dengan ${x} ${kecil}. Jadi ${des(n, 10)} ${besar} itu ${des(n, 10)} kali ${x}.`,
    cara: [`0,1 ${besar} = ${x / 10} ${kecil}.`, `${des(n, 10)} itu ${n} kali 0,1. Jadi ${n} × ${x / 10} = ${n * x / 10}`],
  }; },
  pisahSatuan: ({ a, b, u }) => { const [besar, kecil] = SATUAN[u], n = a * 1000 + b; return {
    tanya: `${n.toLocaleString('id-ID')} ${kecil}`, cari: `Berapa ${besar} dan sisanya`, besar: true, isi: [['', besar], ['', kecil]],
    arti: `Tiap 1.000 ${kecil} ditukar jadi 1 ${besar}. Sisanya tetap ${kecil}.`,
    cara: [`Ada ${a} kali 1.000 di dalamnya, jadi ${a} ${besar}.`, `Sisanya ${n} − ${a * 1000} = ${b} ${kecil}`],
  }; },
  desimalPersen: ({ n }) => ({
    tanya: `${des(n, 100)}`, cari: 'Berapa persen', besar: true, isi: [['', '%']],
    arti: 'Persen artinya "dari setiap 100". Ubah dulu angkanya jadi per 100.',
    cara: [`Kalikan dengan 100, atau geser komanya dua langkah ke kanan.`, `${des(n, 100)} × 100 = ${n}, jadi ${n}%`],
  }),
  pecahanPersen: ({ p, q }) => ({
    tanya: `${p}/${q}`, cari: 'Berapa persen', besar: true, isi: [['', '%']],
    arti: 'Persen artinya "dari setiap 100". Buat angka bawahnya jadi 100.',
    cara: [`Dari ${q} ke 100 dikali ${100 / q}. Angka atasnya juga.`, `${p} × ${100 / q} = ${p * 100 / q}, jadi ${p * 100 / q}%`],
  }),
  kaliDesimal: ({ a, b }) => ({
    tanya: `${des(a, 10)} × ${b}`, cari: 'Hasilnya', besar: true,
    arti: `Ambil ${des(a, 10)} sebanyak ${b} kali. Hasilnya angka bulat.`,
    cara: [`Anggap dulu tidak ada koma: ${a} × ${b} = ${a * b}.`, `Tadi komanya satu angka, jadi dibagi 10: ${a * b / 10}`],
  }),
  hargaKilo: ({ a, h, v }) => ({
    tanya: `Kamu beli ${des(a, 10)} kg ${['jeruk', 'ayam', 'beras merah', 'mangga'][v]}. Harga sekilo Rp${h} ribu.`, cari: 'Yang dibayar', isi: [['Rp', 'ribu']],
    arti: `Kalau 1 kg harganya Rp${h} ribu, ${des(a, 10)} kg berarti ${des(a, 10)} × ${h} ribu.`,
    cara: [`Anggap dulu tidak ada koma: ${a} × ${h} = ${a * h}.`, `Tadi komanya satu angka, jadi dibagi 10: ${a * h / 10} ribu`],
  }),

  bacaJam: ({ j, m: x }) => ({
    tanya: 'Jam berapa ini?', cari: 'Jam dan menitnya', isi: [['jam', ''], ['lewat', 'menit']],
    arti: 'Jarum pendek menunjuk jam. Jarum panjang menunjuk menit. Tiap angka di jam itu 5 menit.',
    cara: [`Jarum panjang di angka ${x / 5 || 12}. ${x ? `Menitnya ${x / 5} × 5 = ${x}.` : 'Artinya pas, 0 menit.'}`, `Jarum pendek ${x ? 'baru lewat' : 'pas di'} angka ${j}. Jadi jam ${j} lewat ${x} menit`],
  }),
  menitLagi: ({ j, m: x }) => ({
    tanya: `Berapa menit lagi jam ${(j % 12) + 1} pas?`, cari: 'Berapa menit lagi', isi: [['', 'menit']],
    arti: 'Satu jam itu 60 menit. Lihat jarum panjang sudah sampai menit berapa, lalu hitung sisanya sampai 60.',
    cara: [`Jarum panjang di angka ${x / 5}, jadi sudah lewat ${x} menit.`, `60 − ${x} = ${60 - x}`],
  }),
  berapaLama: (p) => ({
    tanya: `${ACARA[p.v][0]} mulai pukul ${pukul(p.j, p.m)} dan selesai pukul ${pukul(p.J, p.M)}.`.replace('Kereta mulai', 'Kereta berangkat').replace(/(Kereta.*) selesai/, '$1 tiba'), cari: `${ACARA[p.v][1]} itu berapa menit`, isi: [['', 'menit']],
    arti: 'Hitung dari jam mulai ke jam selesai. Berhenti dulu di jam bulat supaya gampang.',
    cara: [lewatJam(p), `Semuanya ${p.n} menit${p.n > 60 ? `, atau ${lamanya(p.n)}` : ''}`],
  }),
  selesaiJam: (p) => ({
    tanya: `${ACARA[p.v][0]} ${p.v === 2 ? 'berangkat' : 'mulai'} pukul ${pukul(p.j, p.m)}. Lamanya ${lamanya(p.n)}.`, cari: `${p.v === 2 ? 'Tibanya' : 'Selesainya'} pukul berapa`, isi: [['jam', ''], ['lewat', 'menit']],
    arti: `Maju ${lamanya(p.n)} dari pukul ${pukul(p.j, p.m)}. Kalau menitnya sampai 60, jamnya tambah 1.`,
    cara: [p.n >= 60 ? `Maju jamnya dulu: jadi pukul ${pukul(p.j + Math.floor(p.n / 60), p.m)}. Lalu maju ${p.n % 60} menit.` : `Tambah menitnya: ${p.m} + ${p.n} = ${p.m + p.n} menit.`, `Sampai di pukul ${pukul(p.J, p.M)}, yaitu jam ${p.J} lewat ${p.M} menit`],
  }),
  mulaiJam: (p) => ({
    tanya: `${ACARA[p.v][0]} ${p.v === 2 ? 'tiba' : 'selesai'} pukul ${pukul(p.J, p.M)}. Lamanya ${lamanya(p.n)}.`, cari: `${p.v === 2 ? 'Berangkatnya' : 'Mulainya'} pukul berapa`, isi: [['jam', ''], ['lewat', 'menit']],
    arti: `Mundur ${lamanya(p.n)} dari pukul ${pukul(p.J, p.M)}. Kalau menitnya tidak cukup, pinjam 1 jam jadi 60 menit.`,
    cara: [p.n >= 60 ? `Mundur jamnya dulu: jadi pukul ${pukul(p.J - Math.floor(p.n / 60), p.M)}. Lalu mundur ${p.n % 60} menit.` : `Mundur ${p.n} menit dari pukul ${pukul(p.J, p.M)}.`, `Sampai di pukul ${pukul(p.j, p.m)}, yaitu jam ${p.j} lewat ${p.m} menit`],
  }),
  jamKeMenit: ({ j, m: x }) => ({
    tanya: `${j} jam ${x} menit`, cari: 'Berapa menit semuanya', besar: true, isi: [['', 'menit']],
    arti: 'Satu jam itu 60 menit. Ubah jamnya jadi menit, lalu tambah menit sisanya.',
    cara: [`${j} × 60 = ${j * 60} menit.`, `${j * 60} + ${x} = ${j * 60 + x}`],
  }),
  menitKeJam: ({ n }) => ({
    tanya: `${n} menit`, cari: 'Berapa jam dan berapa menit', besar: true, isi: [['', 'jam'], ['', 'menit']],
    arti: 'Tiap 60 menit ditukar jadi 1 jam. Sisanya tetap menit.',
    cara: [`Ada berapa kali 60 di dalam ${n}? Ada ${Math.floor(n / 60)}.`, `Sisanya ${n} − ${Math.floor(n / 60) * 60} = ${n % 60} menit`],
  }),
  mingguKeHari: ({ a, b }) => ({
    tanya: `${a} minggu ${b} hari`, cari: 'Berapa hari semuanya', besar: true, isi: [['', 'hari']],
    arti: 'Satu minggu itu 7 hari.',
    cara: [`${a} × 7 = ${a * 7} hari.`, `${a * 7} + ${b} = ${a * 7 + b}`],
  }),
  jarakTempuh: ({ k, t, v }) => ({
    tanya: `${NAIK[v]} jalan ${k} km tiap jam, selama ${t} jam.`, cari: 'Jarak yang ditempuh', isi: [['', 'km']],
    arti: `Tiap jam nambah ${k} km. Setelah ${t} jam sudah sejauh apa?`,
    cara: ['Jarak = kecepatan × waktu.', `${k} × ${t} = ${k * t} km`],
  }),
  lamaJalan: ({ k, s, v }) => ({
    tanya: `${NAIK[v]} mau menempuh ${s} km. Tiap jam bisa ${k} km.`, cari: 'Lama perjalanannya', isi: [['', 'jam']],
    arti: `Tiap jam dapat ${k} km. Butuh berapa jam supaya sampai ${s} km?`,
    cara: ['Waktu = jarak ÷ kecepatan.', `${s} ÷ ${k} = ${s / k} jam`],
  }),
  kecepatan: ({ t, s, v }) => ({
    tanya: `${NAIK[v]} menempuh ${s} km dalam ${t} jam.`, cari: 'Kecepatan rata-ratanya', isi: [['', 'km/jam']],
    arti: `${s} km dibagi rata ke ${t} jam. Tiap jam dapat berapa km?`,
    cara: ['Kecepatan = jarak ÷ waktu.', `${s} ÷ ${t} = ${s / t} km/jam`],
  }),

  luasPersegi: ({ p, l }) => ({
    tanya: 'Berapa luas persegi panjang ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: `Luas itu banyaknya ubin 1 cm × 1 cm yang menutupi semuanya. Ada ${l} baris, tiap baris ${p} ubin.`,
    cara: ['Luas = panjang × lebar.', `${p} × ${l} = ${p * l}`],
  }),
  kelilingPersegi: ({ p, l }) => ({
    tanya: 'Semut berjalan di tepi persegi panjang ini, satu putaran penuh.', cari: 'Kelilingnya', isi: [['', 'cm']],
    arti: 'Keliling itu jumlah keempat sisinya. Sisi yang berhadapan sama panjang.',
    cara: [`Panjang + lebar = ${p} + ${l} = ${p + l}. Itu baru setengah putaran.`, `2 × ${p + l} = ${2 * (p + l)}`],
  }),
  sisiDariLuas: ({ p, L }) => ({
    tanya: `Luas persegi panjang ini ${L} cm².`, cari: 'Lebarnya', isi: [['', 'cm']],
    arti: `Luas = panjang × lebar. ${p} dikali berapa supaya jadi ${L}?`,
    cara: ['Balik jadi bagi: luas ÷ panjang.', `${L} ÷ ${p} = ${L / p}`],
  }),
  sisiDariKeliling: ({ p, K }) => ({
    tanya: `Keliling persegi panjang ini ${K} cm.`, cari: 'Lebarnya', isi: [['', 'cm']],
    arti: 'Setengah keliling itu satu panjang ditambah satu lebar.',
    cara: [`Setengah keliling: ${K} ÷ 2 = ${K / 2}.`, `${K / 2} − ${p} = ${K / 2 - p}`],
  }),
  luasSegitiga: ({ a, b }) => ({
    tanya: 'Berapa luas segitiga ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Segitiga siku-siku itu setengah dari persegi panjang.',
    cara: [`Persegi panjang utuhnya: ${b} × ${a} = ${a * b}.`, `Setengahnya: ${a * b} ÷ 2 = ${a * b / 2}`],
  }),
  luasJajar: ({ a, t }) => ({
    tanya: 'Berapa luas jajar genjang ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Potong ujung yang miring, pindahkan ke sisi satunya. Bentuknya jadi persegi panjang.',
    cara: ['Luas = alas × tinggi. Tingginya garis putus-putus, bukan sisi miringnya.', `${a} × ${t} = ${a * t}`],
  }),
  luasL: ({ p, l, a, b }) => ({
    tanya: 'Berapa luas bentuk L ini?', cari: 'Luasnya', isi: [['', 'cm²']],
    arti: 'Bayangkan persegi panjang utuh yang pojoknya dipotong.',
    cara: [`Utuhnya ${p} × ${l} = ${p * l}. Pojok yang hilang ${a} × ${b} = ${a * b}.`, `${p * l} − ${a * b} = ${p * l - a * b}`],
  }),
  kelilingL: ({ p, l }) => ({
    tanya: 'Berapa keliling bentuk L ini?', cari: 'Kelilingnya', isi: [['', 'cm']],
    arti: 'Jumlahkan semua sisi luarnya. Coba geser dua sisi di pojok yang terpotong keluar. Bentuknya jadi persegi panjang.',
    cara: ['Kelilingnya sama dengan persegi panjang utuhnya, karena sisi pojoknya cuma bergeser.', `2 × (${p} + ${l}) = ${2 * (p + l)}`],
  }),
  volume: ({ p, l, t }) => ({
    tanya: 'Berapa isi balok ini?', cari: 'Volumenya', isi: [['', 'cm³']],
    arti: `Volume itu banyaknya kubus kecil yang muat. Satu lapis ada ${p} × ${l}, dan tingginya ${t} lapis.`,
    cara: [`Satu lapis: ${p} × ${l} = ${p * l}.`, `${t} lapis: ${p * l} × ${t} = ${p * l * t}`],
  }),
  tinggiBalok: ({ p, l, V }) => ({
    tanya: `Isi balok ini ${V} cm³.`, cari: 'Tingginya', isi: [['', 'cm']],
    arti: `Satu lapis isinya ${p} × ${l}. Berapa lapis supaya jadi ${V}?`,
    cara: [`Satu lapis: ${p} × ${l} = ${p * l}.`, `${V} ÷ ${p * l} = ${V / p / l}`],
  }),
  akuarium: ({ p, l, t }) => ({
    tanya: 'Akuarium ini diisi air sampai penuh.', cari: 'Berapa liter airnya', isi: [['', 'liter']],
    arti: '1 liter itu 1.000 cm³. Atau ubah dulu semua sisinya jadi dm: 10 cm = 1 dm, dan 1 dm³ = 1 liter.',
    cara: [`Dalam dm: ${p / 10}, ${l / 10}, dan ${t / 10}.`, `${p / 10} × ${l / 10} × ${t / 10} = ${p * l * t / 1000} liter`],
  }),

  kembalian: ({ B, h, v }) => ({
    tanya: `Kamu beli ${JAJANAN[v]} ${rp(h)}. Bayar pakai uang ${rp(B)}.`, cari: 'Kembaliannya', isi: [['Rp', '']],
    arti: `Dari ${rp(h)}, tambah berapa supaya jadi ${rp(B)}?`,
    cara: [h % 1000 ? `Naik dulu ke ribuan: ${rp(h)} tambah ${rp(500)} jadi ${rp(h + 500)}. Lalu naik ke ${rp(B)}.` : `Hitung ribuannya saja: ${B / 1000} − ${h / 1000}.`, `${rp(B)} − ${rp(h)} = ${rp(B - h)}`],
  }),
  uangKurang: ({ a, h, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(h)}. Uangmu baru ${rp(a)}.`, cari: 'Kurangnya', isi: [['Rp', '']],
    arti: `Dari ${rp(a)}, tambah berapa lagi supaya sampai ${rp(h)}?`,
    cara: ['Kurangi harganya dengan uangmu.', `${rp(h)} − ${rp(a)} = ${rp(h - a)}`],
  }),
  totalBelanja: ({ a, x, b, y, v }) => ({
    tanya: `Kamu beli ${a} ${JAJANAN[v]} @ ${rp(x)} dan ${b} ${JAJANAN[v + 2]} @ ${rp(y)}.`, cari: 'Total belanjanya', isi: [['Rp', '']],
    arti: 'Tanda @ artinya harga satu barang. Hitung tiap barang dulu, lalu jumlahkan.',
    cara: [`${a} × ${rp(x)} = ${rp(a * x)}. ${b} × ${rp(y)} = ${rp(b * y)}.`, `${rp(a * x)} + ${rp(b * y)} = ${rp(a * x + b * y)}`],
  }),
  hargaSatuan: ({ n, T, v }) => ({
    tanya: `${n} ${JAJANAN[v]} harganya ${rp(T)}.`, cari: 'Harga satu', isi: [['Rp', '']],
    arti: `${rp(T)} dibagi rata untuk ${n} barang.`,
    cara: [`Bagi totalnya dengan ${n}.`, `${rp(T)} ÷ ${n} = ${rp(T / n)}`],
  }),
  hargaLain: ({ n, T, k, v }) => ({
    tanya: `${n} ${JAJANAN[v]} harganya ${rp(T)}.`, cari: `Harga ${k} ${JAJANAN[v]}`, isi: [['Rp', '']],
    arti: 'Cari harga satu dulu. Setelah itu gampang untuk berapa pun.',
    cara: [`Harga satu: ${rp(T)} ÷ ${n} = ${rp(T / n)}.`, `${k} × ${rp(T / n)} = ${rp(k * T / n)}`],
  }),
  untungTotal: ({ n, b, j, v }) => ({
    tanya: `Kamu jual ${n} ${['gelang', 'stiker', 'keripik', 'es lilin'][v]}. Modal satu ${rp(b)}, dijual ${rp(j)}.`, cari: 'Untung semuanya', isi: [['Rp', '']],
    arti: 'Untung itu harga jual dikurangi modal. Hitung untung satu dulu, lalu kalikan.',
    cara: [`Untung satu: ${rp(j)} − ${rp(b)} = ${rp(j - b)}.`, `${n} × ${rp(j - b)} = ${rp(n * (j - b))}`],
  }),
  hargaDiskon: ({ T, p, v }) => ({
    tanya: `Harga ${BARANG[v]} ${rp(T)}, diskon ${p}%.`, cari: 'Yang dibayar', isi: [['Rp', '']],
    arti: `Diskon ${p}% artinya potong ${p} dari setiap 100. Cari potongannya dulu.`,
    cara: [`Potongannya: ${{ 10: `${rp(T)} ÷ 10`, 20: `${rp(T)} ÷ 5`, 25: `${rp(T)} ÷ 4`, 50: `${rp(T)} ÷ 2` }[p]} = ${rp(T * p / 100)}.`, `${rp(T)} − ${rp(T * p / 100)} = ${rp(T * (100 - p) / 100)}`],
  }),
  nabung: ({ T, a, s, v }) => { const k = T - a, n = Math.ceil(k / s); return {
    tanya: `Harga ${['sepatu', 'bola', 'tas', 'raket'][v]} ${rp(T)}. ${a ? `Tabunganmu ${rp(a)}.` : 'Tabunganmu masih kosong.'} Tiap minggu kamu menabung ${rp(s)}.`, cari: 'Paling cepat berapa minggu cukup', isi: [['', 'minggu']],
    arti: 'Hitung kurangnya dulu, lalu bagi dengan tabungan per minggu. Kalau ada sisa, tambah satu minggu.',
    cara: [`Kurangnya ${rp(T)} − ${rp(a)} = ${rp(k)}.`, k % s ? `${n - 1} minggu baru ${rp((n - 1) * s)}, belum cukup. Jadi ${n} minggu` : `${rp(k)} ÷ ${rp(s)} = ${n} minggu`],
  }; },
});

function FPB(a, b) { return b ? FPB(b, a % b) : a; }
function KPK(a, b) { const h = (a * b) / FPB(a, b); return `${h} = ${a} × ${h / a} = ${b} × ${h / b}. Itu yang pertama ketemu, jadi ${m(h)}`; }
function faktor(n) { return Array.from({ length: n }, (_, i) => i + 1).filter((i) => n % i === 0); }
