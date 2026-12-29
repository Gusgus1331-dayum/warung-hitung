// Semua kalimat mode remaja. Tiap soal punya:
// tanya = soalnya, cari = yang dicari, arti = soal yang sama dengan bahasa sehari-hari, cara = petunjuk langkah demi langkah, isi = teks di kiri dan kanan kotak isian.
export const m = (n) => (n < 0 ? '−' + -n : String(n));
const mk = (n) => (n < 0 ? `(${m(n)})` : String(n));
const tambah = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
export const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
const kx = (n, x = 'x') => (n === 1 ? x : n === -1 ? '−' + x : m(n) + x);
export const tulisGaris = ([g, c]) => `y = ${g ? kx(g) : ''}${g ? (c ? ' ' + tambah(c) : '') : m(c)}`.replaceAll(' ', '\u00a0'); // tidak terpotong di ujung baris
export const tulisSisi = (a, b) => (a ? kx(a) + (b ? ' ' + tambah(b) : '') : m(b));
export const tulisSuku = (s) => s.map(({ v, n }, i) => { const t = v ? kx(Math.abs(n), v) : Math.abs(n); return i ? `${n < 0 ? '−' : '+'} ${t}` : (n < 0 ? '−' : '') + t; }).join(' ');
export const tulisUrut = (t) => t.map(m).join(' ').replaceAll('( ', '(').replaceAll(' )', ')').replaceAll(' ²', '²');

export const TOPIK_NAMA = {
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
  negatif: ['Naik dan turun', 'Lewat nol', 'Kurangi yang negatif', 'Kali dan bagi', 'Jarak dan gabungan'],
  urutan: ['Kali lebih dulu', 'Tiga operasi', 'Kurung dulu', 'Kurung dan campuran', 'Pangkat dua'],
  persen: ['Persen gampang', 'Persen apa saja', 'Harga setelah diskon', 'Bagi menurut rasio', 'Cari harga awal'],
  aljabar: ['Gabung yang sejenis', 'Ada x dan y', 'Ganti x dengan angka', 'Buka kurung', 'Buka lalu gabung'],
  persamaan: ['Satu langkah', 'Dua langkah', 'Ada yang dikurangi', 'x di dua sisi', 'Dari cerita'],
  grafik: ['Cari titik', 'Garis lewat 2 bintang', 'Garis naik dan turun', 'Garis dari cerita', 'Dua rumus, satu titik'],
  segitiga: ['Sudut ketiga', 'Pythagoras pelan-pelan', 'Sisi miring', 'Sisi tegak', 'Dari cerita'],
  data: ['Warnai peluang', 'Pecahan yang sama', 'Peluang dalam persen', 'Ratakan batang', 'Rata-rata baru'],
};

const phy = 'Di segitiga siku-siku: sisi tegak dikuadratkan, sisi datar dikuadratkan, lalu dijumlahkan. Hasilnya sama dengan sisi miring dikuadratkan.';
export const SOAL = {
  naikTurun: ({ a, b, v }) => ({
    tanya: v ? `Suhu kulkas ${m(a)}°. Lalu ${b > 0 ? 'naik' : 'turun'} ${Math.abs(b)}°.` : `Lift ada di lantai ${m(a)}. Lalu ${b > 0 ? 'naik' : 'turun'} ${Math.abs(b)} lantai.`,
    cari: v ? 'Suhu sekarang' : 'Lantai sekarang',
    arti: `Mulai dari ${m(a)} di garis, lalu geser ${Math.abs(b)} langkah ke ${b > 0 ? 'kanan karena naik' : 'kiri karena turun'}. Angka di kiri nol itu negatif, artinya di bawah nol.`,
    cara: [`Naik = geser ke kanan. Turun = geser ke kiri. Kamu perlu geser ke ${b > 0 ? 'kanan' : 'kiri'}.`, `${m(a)} ${tambah(b)} = ${m(a + b)}`],
  }),
  kurangNegatif: ({ a, b }) => ({
    tanya: `${m(a)} − (−${b})`, cari: 'Hasilnya', besar: true,
    arti: `Tanda − (−${b}) dibaca "utang ${b} dihapus". Kalau utangmu dihapus, uangmu jadi bertambah.`,
    cara: [`Mengurangi angka negatif sama dengan menambah: ${m(a)} − (−${b}) jadi ${m(a)} + ${b}.`, `${m(a)} + ${b} = ${m(a + b)}`],
  }),
  tanda: ({ a, op, b, h }) => ({
    tanya: `${mk(a)} ${op} ${mk(b)}`, cari: 'Hasilnya', besar: true,
    arti: `Hitung dulu ${Math.abs(a)} ${op} ${Math.abs(b)} seperti biasa. Setelah itu tentukan tandanya, positif atau negatif.`,
    cara: ['Tanda sama, hasilnya positif. Tanda beda, hasilnya negatif.', `${Math.abs(a)} ${op} ${Math.abs(b)} = ${Math.abs(h)}. Tandanya ${a * b > 0 ? 'sama, jadi positif' : 'beda, jadi negatif'}: ${m(h)}`],
  }),
  beda: ({ a, b }) => ({
    tanya: `Siang ${a}°. Malam ${m(b)}°.`, cari: 'Selisih suhunya', isi: [['', '°']],
    arti: `Berapa derajat jaraknya dari ${m(b)} sampai ${a}? Hitung jaraknya lewat nol.`,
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
    cara: ['Urutannya: isi kurung, pangkat, kali dan bagi, baru tambah dan kurang. Kalau setara, mulai dari kiri.', t.includes('(') ? 'Mulai dari yang ada di dalam kurung.' : t.includes('²') ? `Mulai dari pangkat dua. Contoh: ${t[0]}² artinya ${t[0]} × ${t[0]}.` : 'Mulai dari kali atau bagi.'],
  }),
  persen: ({ p, T }) => ({
    tanya: `${p}% dari ${rp(T)}`, cari: 'Berapa rupiah', besar: true,
    arti: `Persen artinya "dari setiap 100". Bayangkan ${rp(T)} dibagi jadi 100 bagian sama besar. Ambil ${p} bagian.`,
    cara: [p % 25 ? `Cari 10% dulu: ${rp(T)} dibagi 10 = ${rp(T / 10)}.` : `${p}% itu sama dengan ${p === 50 ? 'setengah' : p === 25 ? 'seperempat' : 'tiga perempat'}.`, `${rp(T)} × ${p} ÷ 100 = ${rp(T * p / 100)}`],
  }),
  diskon: ({ p, T }) => ({
    tanya: `Harga jaket ${rp(T)}. Ada diskon ${p}%.`, cari: 'Yang kamu bayar',
    arti: `Diskon ${p}% artinya harganya dipotong ${p} dari setiap 100. Geser sampai tersisa uang yang harus kamu bayar.`,
    cara: [`Dipotong ${p}%, berarti kamu membayar ${100 - p}%.`, `${rp(T)} × ${100 - p} ÷ 100 = ${rp(T * (100 - p) / 100)}`],
  }),
  rasio: ({ a, b, k }) => ({
    tanya: `Susu dan teh dicampur ${a} : ${b}. Totalnya ${(a + b) * k} ml.`, cari: 'Banyak susunya',
    arti: `${a} : ${b} artinya setiap ${a} bagian susu ditemani ${b} bagian teh. Semua bagian sama besar.`,
    cara: [`Semuanya ada ${a} + ${b} = ${a + b} bagian. Satu bagian = ${(a + b) * k} ÷ ${a + b} = ${k} ml.`, `Susu ${a} bagian: ${a} × ${k} = ${a * k} ml`],
  }),
  hargaAwal: ({ p, S, T }) => ({
    tanya: `Setelah diskon ${p}%, harga sepatu jadi ${rp(S * 1000)}.`, cari: 'Harga sebelum diskon', isi: [['Rp', '.000']],
    arti: `${rp(S * 1000)} itu harga yang sudah dipotong. Cari harga aslinya sebelum dipotong ${p}%.`,
    cara: [`Yang dibayar itu ${100 - p}% dari harga awal. Jadi ${100 - p}% = ${rp(S * 1000)}.`, `${rp(S * 1000)} ÷ ${100 - p} × 100 = ${rp(T * 1000)}`],
  }),
  suku: () => ({
    tanya: 'Buat jadi sependek mungkin.', cari: 'Bentuk paling pendek',
    arti: 'Anggap x itu gelas, y itu piring, dan angka biasa itu uang. Gelas hanya bisa dijumlahkan dengan gelas. Ketuk dua yang sejenis untuk menggabungkannya.',
    cara: ['Yang ada x digabung dengan yang ada x. Angka biasa digabung dengan angka biasa. Perhatikan tanda minusnya.', 'Contoh: 3x + 2x = 5x. Sama seperti 3 gelas + 2 gelas = 5 gelas.'],
  }),
  gantiX: ({ a, b, x }) => ({
    tanya: `x = ${x}. Berapa ${tulisSisi(a, b)}?`, cari: `Nilai ${tulisSisi(a, b)}`,
    arti: `x cuma nama untuk sebuah angka. Di sini x itu ${x}. ${a}x artinya ${a} dikali x.`,
    cara: [`Ganti x dengan ${x}: ${a} × ${x} ${tambah(b)}.`, `${a * x} ${tambah(b)} = ${a * x + b}`],
  }),
  kurung: ({ a, b }) => ({
    tanya: `${a}(x + ${b})`, cari: 'Bentuk tanpa kurung', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Bayangkan ${a} kantong. Tiap kantong isinya 1 x dan ${b} permen. Semua kantong dibuka. Ada berapa x dan berapa permen?`,
    cara: [`Angka di depan kurung mengalikan semua yang ada di dalam: ${a} × x dan ${a} × ${b}.`, `${a}x + ${a * b}`],
  }),
  kurungTambah: ({ a, b, c }) => ({
    tanya: `${a}(x + ${b}) + ${c}x`, cari: 'Bentuk paling pendek', besar: true, isi: [['', 'x +'], ['', '']],
    arti: `Buka dulu ${a} kantong yang isinya 1 x dan ${b} permen. Setelah itu tambah ${c} x lagi, lalu gabungkan semua x.`,
    cara: [`Buka kurungnya: ${a}x + ${a * b} + ${c}x.`, `${a}x + ${c}x = ${a + c}x, jadi ${a + c}x + ${a * b}`],
  }),
  persamaan: ({ a, b, c, d, x }) => ({
    tanya: 'Timbangan ini seimbang. Buat x sendirian.', cari: 'Nilai x',
    arti: `Kiri dan kanan sama berat. Apa pun yang kamu lakukan di kiri, lakukan juga di kanan supaya tetap seimbang. Berhenti saat tinggal satu x.`,
    cara: [c ? `x ada di dua sisi. Kurangi dua sisi dengan ${kx(c)} supaya x tinggal di kiri.` : b ? `Hilangkan dulu ${m(b)} di kiri. Lakukan kebalikannya: ${b > 0 ? 'kurangi' : 'tambah'} ${Math.abs(b)}.` : `Bagi dua sisi dengan ${a}.`, `${a - c > 1 ? `Setelah itu tinggal ${a - c}x = ${d - b}. Bagi dua sisi dengan ${a - c}. ` : ''}x = ${x}`],
  }),
  ongkir: ({ a, b, d, x }) => ({
    tanya: `Kamu pesan ${a} es teh. Ongkir Rp${b} ribu. Total Rp${d} ribu.`, cari: 'Harga satu es teh, x ribu',
    arti: `x itu harga satu es teh. ${a} es teh ditambah ongkir ${b} sama dengan ${d}. Makanya ditulis ${a}x + ${b} = ${d}.`,
    cara: [`Buang dulu ongkirnya: kurangi dua sisi dengan ${b}.`, `${a}x = ${d - b}. Bagi dua sisi dengan ${a}, jadi x = ${x}`],
  }),
  titik: ({ x, y }) => ({
    tanya: `Taruh lampion di titik (${m(x)}, ${m(y)}).`, cari: 'Letak titiknya',
    arti: `Angka pertama itu arah kanan atau kiri. Angka kedua itu arah atas atau bawah. Selalu mulai dari tengah, titik (0, 0).`,
    cara: ['Angka pertama: plus ke kanan, minus ke kiri. Angka kedua: plus ke atas, minus ke bawah.', `Dari tengah, ${Math.abs(x)} ke ${x > 0 ? 'kanan' : 'kiri'}, lalu ${Math.abs(y)} ke ${y > 0 ? 'atas' : 'bawah'}.`],
  }),
  garis: ({ m: g, c, p, q }) => ({
    tanya: 'Atur garisnya supaya lewat dua bintang.', cari: 'Kemiringan dan titik mulai',
    arti: 'Kemiringan itu seberapa naik garisnya tiap maju 1 langkah ke kanan. Titik mulai itu tempat garis memotong garis tegak di tengah.',
    cara: [`Dari bintang kiri ke bintang kanan: maju ${q[0] - p[0]}, ${q[1] > p[1] ? 'naik' : 'turun'} ${Math.abs(q[1] - p[1])}. Jadi tiap maju 1, ${g > 0 ? 'naik' : 'turun'} ${Math.abs(g)}.`, `Kemiringan ${m(g)}, titik mulai ${m(c)}: ${tulisGaris([g, c])}`],
  }),
  tarif: ({ m: g, c }) => ({
    tanya: `Sewa sepeda: ${c ? `bayar Rp${c} ribu di awal, lalu` : 'tanpa bayar awal,'} Rp${g} ribu tiap jam.`, cari: 'Garis biayanya',
    arti: 'Ke kanan itu jam, ke atas itu biaya. Di jam 0 kamu sudah bayar berapa? Lalu tiap 1 jam, biayanya naik berapa?',
    cara: [`Titik mulai = biaya di jam 0, yaitu ${c}.`, `Kemiringan = tambahan tiap jam, yaitu ${g}. Jadi ${tulisGaris([g, c])}`],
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
    tanya: `Sisi miring ${c}, sisi datar ${b}.`, cari: 'Panjang sisi tegak', arti: `${phy} Kali ini sisi miringnya sudah tahu, jadi kerjakan mundur dengan mengurangi.`,
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi sisi tegaknya ${a}`],
  }),
  tangga: ({ a, b, c }) => ({
    tanya: `Tangga ${c} dm bersandar. Kakinya ${b} dm dari tembok.`, cari: 'Tinggi ujung tangga', isi: [['', 'dm']],
    arti: 'Tangga, lantai, dan tembok membentuk segitiga siku-siku. Tangganya jadi sisi miring. (1 dm = 10 cm)',
    cara: [`${c}² − ${b}² = ${c * c} − ${b * b} = ${a * a}.`, `${a} × ${a} = ${a * a}, jadi tingginya ${a} dm`],
  }),
  pintas: ({ a, b, c }) => ({
    tanya: `Kamu jalan ${b} m ke timur, lalu ${a} m ke utara.`, cari: 'Jarak lurus dari awal ke akhir', isi: [['', 'm']],
    arti: 'Kalau ada jalan pintas yang lurus dari tempat mulai ke tempat akhir, berapa panjangnya? Jalan pintas itu sisi miring segitiga.',
    cara: [`${b}² + ${a}² = ${b * b} + ${a * a} = ${c * c}.`, `${c} × ${c} = ${c * c}, jadi jaraknya ${c} m`],
  }),
  peluang: ({ k, n }) => ({
    tanya: `Buat peluang kena merah jadi ${k}/${n}.`, cari: 'Banyak bagian merah',
    arti: `Roda diputar sekali. ${k}/${n} artinya ada ${k} bagian merah dari ${n} bagian yang sama besar.`,
    cara: ['Peluang = bagian merah dibagi semua bagian.', `Rodanya punya ${n} bagian, jadi warnai ${k}.`],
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
  rataRata: ({ x, m: g, z }) => ({
    tanya: `Tiga hari terjual ${x.join(', ')} porsi. Rata-rata 4 hari harus ${g}.`, cari: 'Porsi di hari ke-4',
    arti: `Rata-rata ${g} artinya: kalau semua porsi dikumpulkan lalu dibagi rata ke 4 hari, tiap hari dapat ${g}.`,
    cara: [`Supaya rata-ratanya ${g}, totalnya harus 4 × ${g} = ${4 * g}.`, `${4 * g} − ${4 * g - z} = ${z}`],
  }),
  rataBaru: ({ n, m: g, z, h }) => ({
    tanya: `Rata-rata ${n} ulanganmu ${g}. Ulangan berikutnya dapat ${z}.`, cari: `Rata-rata ${n + 1} ulangan`,
    arti: `Kumpulkan semua nilainya dulu, tambah nilai yang baru, lalu bagi rata ke ${n + 1} ulangan.`,
    cara: [`Total nilai lama: ${n} × ${g} = ${n * g}. Tambah ${z} jadi ${n * g + z}.`, `${n * g + z} ÷ ${n + 1} = ${h}`],
  }),
};

export const R = {
  judul: 'Angkringan', isi: 'SMP, kelas 7 sampai 9', pilih: 'Mau latihan apa?',
  arti: 'Maksudnya apa?', tutupArti: 'Sudah paham', cari: 'Yang dicari:', cek: 'Cek', cara: 'Caranya', lanjut: 'Lanjut', hapus: 'Hapus angka', minus: 'Tanda minus', kurangi: 'Kurangi satu', tambahi: 'Tambah satu',
  benar: ['Pas!', 'Benar!', 'Mantap!', 'Tepat!'], beruntun: (n) => `${n} beruntun`,
  salah: { nilai: 'Belum pas. Lihat petunjuknya, lalu coba lagi.', kosong: 'Isi dulu jawabannya.', urut: 'Yang itu belum boleh dihitung dulu.', hitung: 'Hitungannya belum pas.', suku: 'Dua itu tidak sejenis, jadi tidak bisa digabung.', jauh: 'Boleh saja, tapi x malah makin jauh dari sendirian. Coba yang lain.', pecahan: 'Ada yang tidak habis dibagi. Coba langkah lain dulu.' },
  habis: 'Ini caranya. Soal berikutnya pasti lebih gampang.',
  kemiringan: 'Kemiringan', titikMulai: 'Titik mulai', kananKiri: 'Kanan kiri (x)', atasBawah: 'Atas bawah (y)', geser: 'Geser jawabannya', merah: 'Bagian merah', hari4: 'Hari ke-4',
  cocok: 'cocok', belum: 'belum', ketukOp: 'Ketuk tanda yang dihitung lebih dulu', ketukSuku: 'Ketuk dua yang sejenis', dua: 'Lakukan ke dua sisi',
  jalur: 'Jalur hitung', jalurIsi: 'Isi kotaknya sampai garis akhir', jalurTanda: 'Mulai', jalurAkhir: 'Akhir',
  jalurSalah: ['Belum pas. Hitung lagi pelan-pelan.', 'Masih belum. Sekali lagi!'], jalurBocor: (t) => `Yang benar ${t}. Lanjut!`,
  jalurHasil: (a, b) => `${a} dari ${b} kotak benar di percobaan pertama`, jalurLolos: 'Sampai garis akhir!', jalurUlang: 'Sampai juga!', jalurNaik: (n) => `Naik ke tingkat ${n}`, jalurTetap: 'Benar 8 dari 10 kotak untuk naik tingkat.',
  selesai: ['Lumayan, terus latihan!', 'Kerja bagus!', 'Kamu jago!'],
};
