// Kalimat soal Olimpiade. `cara` berisi tiga petunjuk yang dibuka satu-satu: idenya, langkahnya, lalu hitungannya.
import { SOAL, pk } from './teks-remaja.js';
import { kombi, faktorial, prima, putaran } from './olim.js';

const g = (n) => n.toLocaleString('id-ID');
const des = (n) => String(n).replace('.', ',');
const daftar = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const jumlah = (x) => x.reduce((a, b) => a + b, 0);
const kuadrat = (n) => pk(n, 2);
// Pilih k dari n, ditulis sebagai hitungan.
const pilihK = (n, k) => (k === 1 ? `${n}` : `${daftar(k, (i) => n - i).join(' × ')} ÷ ${k === 2 ? 2 : `(${daftar(k, (i) => k - i).slice(0, -1).join(' × ')})`} = ${g(kombi(n, k))}`);
const satuan = (x) => [['', x]];

Object.assign(SOAL, {
  /* Sifat bilangan */
  banyakFaktor: ({ n }) => { const f = prima(n), h = f.map(([, k]) => k + 1), j = h.reduce((a, b) => a * b), kecil = daftar(Math.floor(Math.sqrt(n)), (i) => i + 1).filter((x) => n % x === 0), bulat = kecil.at(-1) ** 2 === n; return {
    tanya: `Berapa banyak bilangan yang bisa membagi habis ${n}?`, cari: 'Banyaknya, termasuk 1 dan bilangan itu sendiri',
    arti: `Contohnya 6 bisa dibagi habis oleh 1, 2, 3, dan 6. Jadi 6 punya 4 pembagi. Sekarang untuk ${n}.`,
    cara: ['Jangan coba satu-satu. Urai dulu jadi perkalian bilangan prima.', `${n} = ${f.map(([p, k]) => (k > 1 ? pk(p, k) : p)).join(' × ')}. Tiap pembagi memilih sendiri mau pakai berapa banyak dari tiap primanya.`, `${f.map(([p, k]) => `Angka ${p} bisa dipakai 0 sampai ${k} kali, ${k + 1} pilihan`).join('. ')}. Kalikan: ${h.join(' × ')} = ${j}`],
    lain: `Pembagi selalu berpasangan, misalnya ${kecil[1]} × ${n / kecil[1]} = ${n}. Yang kecil dari tiap pasangan: ${kecil.join(', ')}. ${bulat ? `Ada ${kecil.length}, tapi ${kecil.at(-1)} berpasangan dengan dirinya sendiri. Jadi 2 × ${kecil.length} − 1 = ${j}.` : `Ada ${kecil.length} pasang, jadi 2 × ${kecil.length} = ${j}.`}`,
  }; },
  nolBelakang: ({ n }) => { const b = [5, 25, 125].map((x) => Math.floor(n / x)).filter(Boolean), j = jumlah(b); return {
    tanya: `1 × 2 × 3 × ... × ${n} dihitung sampai selesai. Hasilnya berakhir dengan deretan angka nol.`, cari: 'Banyaknya nol di ujung belakang',
    arti: 'Contohnya 1 × 2 × 3 × 4 × 5 × 6 = 720, punya satu nol di belakang.',
    cara: ['Satu nol muncul setiap ada 10, dan 10 itu 2 × 5. Angka 2 pasti lebih banyak, jadi cukup hitung ada berapa angka 5.', `Kelipatan 5 sampai ${n} ada ${b[0]}.${b[1] ? ` Kelipatan 25 menyimpan dua angka 5, jadi tambah ${b[1]} lagi.` : ''}${b[2] ? ` Kelipatan 125 menyimpan tiga, tambah ${b[2]} lagi.` : ''}`, b.length > 1 ? `${b.join(' + ')} = ${j}` : `Tidak ada kelipatan 25, jadi jawabannya ${j}`],
    lain: `Bagi 5 terus dan buang sisanya: ${n}${b.map((x) => ` jadi ${x}`).join(', lalu')}. ${b.length > 1 ? `Jumlahkan hasilnya: ${b.join(' + ')} = ${j}.` : `Berhenti di situ, jawabannya ${j}.`}`,
  }; },
  sisaPangkat: ({ a, n, m }) => { const s = putaran(a, m), o = s.length, ke = n % o || o; return {
    tanya: `${pk(a, n)} dibagi ${m}.`, cari: 'Sisanya', besar: true,
    arti: `${a} dikalikan dengan dirinya sendiri sampai ${n} kali, lalu dibagi ${m}. Angkanya raksasa, tapi yang ditanya cuma sisanya.`,
    cara: ['Tidak perlu tahu hasil pangkatnya. Naikkan pangkatnya satu-satu dan catat sisanya saja. Setelah itu sisanya pasti berulang.', `Kalikan sisa sebelumnya dengan ${a}, lalu bagi ${m} lagi. Urutannya ${s.join(', ')}, lalu kembali ke awal. Satu putaran ${o} langkah.`, `${n} dibagi ${o} sisanya ${n % o}. ${n % o ? `Jadi sama dengan urutan ke-${ke}` : `Jadi pas di ujung putaran, urutan ke-${ke}`}: ${s[ke - 1]}`],
    lain: `${pk(a, o)} bersisa 1, dan dikali 1 tidak mengubah apa-apa. Jadi tiap ${o} kali perkalian boleh dibuang. Di sini ada ${Math.floor(n / o)} rombongan seperti itu. ${n % o ? `Yang tersisa cuma ${pk(a, n % o)}, dan sisanya ${s[ke - 1]}.` : 'Tidak ada yang tersisa, jadi sisanya 1.'}`,
  }; },
  duaDigit: ({ n }) => { const a = Math.floor(n / 100), b = n % 100, s = a + b, z = 99 - s, dua = String(b).padStart(2, '0'); return {
    tanya: `Bilangan lima angka ${n}?? habis dibagi 99.`, cari: 'Dua angka terakhirnya',
    arti: `Tanda ?? diganti dua angka, supaya bilangannya bisa dibagi 99 tanpa sisa.`,
    cara: ['99 itu 100 kurang 1. Jadi tiap 100 dibagi 99 selalu sisa 1.', `Karena itu bilangannya boleh dipotong per dua angka lalu dijumlahkan: ${a}, ${dua}, dan ??. Jumlahnya harus 99.`, `${a} + ${b} = ${s}, dan 99 − ${s} = ${z}`],
    lain: `Hitung sisanya langsung: ${n}00 dibagi 99 sisanya ${s}. Supaya habis, tambah kekurangannya: 99 − ${s} = ${z}. Uji: ${n}${z} ÷ 99 = ${(n * 100 + z) / 99}.`,
  }; },
  bedaKuadrat: ({ p }) => { const x = (p + 1) / 2, y = (p - 1) / 2; return {
    tanya: `Dua bilangan bulat positif. Kuadratnya berselisih ${p}, dan ${p} bilangan prima.`, cari: 'Kedua bilangannya', isi: [['besar', ''], ['kecil', '']],
    arti: `Bilangan besar dikali dirinya sendiri, dikurangi bilangan kecil dikali dirinya sendiri, hasilnya ${p}.`,
    cara: ['Selisih dua kuadrat selalu bisa diurai: (besar + kecil) × (besar − kecil).', `${p} itu prima, jadi satu-satunya perkalian yang mungkin ${p} × 1. Artinya jumlahnya ${p} dan selisihnya 1.`, `Besar: (${p} + 1) ÷ 2 = ${x}. Kecil: ${x} − 1 = ${y}`],
    lain: `Lihat kuadrat yang bersebelahan: 16 − 9 = 7, sama dengan 4 + 3. 25 − 16 = 9, sama dengan 5 + 4. Selisihnya selalu jumlah kedua bilangannya. Jadi cari dua bilangan berurutan yang jumlahnya ${p}: ${x} + ${y} = ${p}.`,
  }; },

  /* Menghitung cara */
  persegiPapan: ({ n }) => { const k = daftar(n, (i) => (n - i) ** 2), j = jumlah(k); return {
    tanya: `Papan kotak-kotak ukuran ${n} × ${n}.`, cari: 'Banyaknya persegi, semua ukuran',
    arti: `Yang dihitung bukan cuma kotak kecil. Persegi 2 × 2, 3 × 3, sampai papan utuhnya juga ikut.`,
    cara: ['Hitung per ukuran. Persegi 1 × 1 dulu, lalu 2 × 2, dan seterusnya.', `Persegi 2 × 2 bisa digeser ke ${n - 1} tempat ke samping dan ${n - 1} tempat ke bawah, jadi ada ${n - 1} × ${n - 1}. Tiap ukuran naik satu, tempatnya berkurang satu.`, `${k.join(' + ')} = ${g(j)}`],
    lain: `Jumlah kuadrat 1 sampai ${n} punya jalan pintas: ${n} × ${n + 1} × ${2 * n + 1} ÷ 6 = ${g(j)}.`,
  }; },
  panjangPapan: ({ a, b }) => { const x = (a * (a + 1)) / 2, y = (b * (b + 1)) / 2; return {
    tanya: `Papan kotak-kotak, lebarnya ${a} kotak dan tingginya ${b} kotak.`, cari: 'Banyaknya persegi panjang, semua ukuran',
    arti: 'Semua kotak bersisi lurus dihitung: yang kecil, yang memanjang, sampai papan utuhnya. Persegi juga ikut.',
    cara: ['Sebuah persegi panjang ditentukan oleh dua garis tegak dan dua garis datar.', `Garis tegaknya ${a + 1}, pilih dua: ${x} cara. Garis datarnya ${b + 1}, pilih dua: ${y} cara.`, `${x} × ${y} = ${g(x * y)}`],
    lain: `Pisahkan lebar dan tinggi. Lebar 1 kotak punya ${a} tempat, tiap lebih lebar tempatnya berkurang satu: ${daftar(a, (i) => a - i).join(' + ')} = ${x}. Tingginya sama: ${daftar(b, (i) => b - i).join(' + ')} = ${y}. Lalu ${x} × ${y} = ${g(x * y)}.`,
  }; },
  jalanKotak: ({ a, b }) => { const n = a + b, k = Math.min(a, b), h = kombi(n, k); return {
    tanya: `Sekolahmu ${a} blok ke kanan dan ${b} blok ke atas dari rumah. Kamu cuma boleh jalan ke kanan atau ke atas.`, cari: 'Banyaknya rute yang berbeda',
    arti: `Tiap rute terdiri dari ${a} langkah ke kanan dan ${b} langkah ke atas. Yang beda cuma urutannya.`,
    cara: [`Semua rute sama panjang, ${n} langkah. Jadi soal ini sebenarnya soal memilih.`, `Dari ${n} langkah, pilih ${k} langkah yang ke ${b <= a ? 'atas' : 'kanan'}. Sisanya ikut sendiri.`, `${pilihK(n, k)}`],
    lain: `Tulis di tiap simpang ada berapa rute ke situ. Angkanya selalu jumlah dari simpang di kiri dan di bawahnya. Di sekolah: ${kombi(n - 1, b)} + ${kombi(n - 1, b - 1)} = ${h}.`,
  }; },
  jalanMampir: ({ a, b, c, d }) => { const x = kombi(c + d, d), y = kombi(a - c + b - d, b - d); return {
    tanya: `Sekolahmu ${a} blok ke kanan dan ${b} blok ke atas dari rumah. Kamu cuma boleh ke kanan atau ke atas, dan harus mampir ke warung yang ada ${c} blok ke kanan dan ${d} blok ke atas dari rumah.`, cari: 'Banyaknya rute yang berbeda',
    arti: 'Jalan dari rumah ke warung dulu, lalu dari warung ke sekolah.',
    cara: ['Potong perjalanannya di warung, lalu hitung dua bagian itu sendiri-sendiri.', `Rumah ke warung: ${c + d} langkah, ${x} rute. Warung ke sekolah: ${a - c} ke kanan dan ${b - d} ke atas, ${y} rute.`, `Tiap rute pertama bisa disambung ke semua rute kedua: ${x} × ${y} = ${g(x * y)}`],
    lain: `Bandingkan dengan tanpa mampir: ada ${kombi(a + b, b)} rute, dan ${kombi(a + b, b) - x * y} di antaranya tidak lewat warung. Sisanya ${kombi(a + b, b)} − ${kombi(a + b, b) - x * y} = ${x * y}.`,
  }; },
  bukanKelipatan: ({ a, b, n }) => { const x = n / a, y = n / b, z = n / a / b, h = n - x - y + z; return {
    tanya: `Bilangan dari 1 sampai ${n}. Kelipatan ${a} dicoret, kelipatan ${b} juga dicoret.`, cari: 'Banyaknya yang tidak tercoret',
    arti: `Yang tersisa tidak habis dibagi ${a} dan tidak habis dibagi ${b}.`,
    cara: ['Hitung yang dicoret, tapi hati-hati: ada yang tercoret dua kali.', `Kelipatan ${a} ada ${x}, kelipatan ${b} ada ${y}. Yang tercoret dua kali kelipatan ${a * b}, ada ${z}.`, `Tercoret: ${x} + ${y} − ${z} = ${x + y - z}. Tersisa: ${n} − ${x + y - z} = ${h}`],
    lain: `Lihat per ${a * b} bilangan, polanya selalu sama. Di tiap kelompok yang lolos ${a - 1} × ${b - 1} = ${(a - 1) * (b - 1)}. Ada ${z} kelompok, jadi ${z} × ${(a - 1) * (b - 1)} = ${h}.`,
  }; },
  selaluDekat: ({ n, k, v }) => { const s = n - k + 1, h = faktorial(s) * faktorial(k); return {
    tanya: `${n} orang ${['berfoto berjajar', 'duduk di satu bangku panjang', 'antre'][v]}. ${k} di antaranya bersahabat dan mau selalu bersebelahan.`, cari: 'Banyaknya susunan yang bisa',
    arti: `${k} sahabat itu harus menempel jadi satu rombongan. Di dalam rombongan mereka boleh bertukar tempat.`,
    cara: ['Ikat para sahabat jadi satu, lalu anggap mereka satu orang.', `Sekarang tinggal ${s} yang disusun: ${daftar(s, (i) => s - i).join(' × ')} = ${g(faktorial(s))} cara. Di dalam ikatannya ada ${daftar(k, (i) => k - i).join(' × ')} = ${faktorial(k)} cara.`, `${g(faktorial(s))} × ${faktorial(k)} = ${g(h)}`],
    lain: `Mulai dari tempatnya. Rombongan ${k} orang punya ${s} tempat untuk mulai. Isi rombongannya ${faktorial(k)} cara, dan ${n - k} orang lain mengisi sisanya ${g(faktorial(n - k))} cara. ${s} × ${faktorial(k)} × ${g(faktorial(n - k))} = ${g(h)}.`,
  }; },
  tidakDekat: ({ n, v }) => { const t = faktorial(n), d = 2 * faktorial(n - 1); return {
    tanya: `${n} orang ${['berfoto berjajar', 'duduk di satu bangku panjang', 'antre'][v]}. Dua di antaranya sedang bertengkar dan tidak mau bersebelahan.`, cari: 'Banyaknya susunan yang bisa',
    arti: 'Semua susunan boleh, asal dua orang itu tidak menempel.',
    cara: ['Menghitung yang "tidak bersebelahan" itu ribet. Hitung yang bersebelahan, lalu buang.', `Semua susunan: ${daftar(n, (i) => n - i).join(' × ')} = ${g(t)}. Yang bersebelahan: ikat jadi satu, ${g(faktorial(n - 1))} cara, lalu dikali 2 karena boleh bertukar.`, `${g(t)} − ${g(d)} = ${g(t - d)}`],
    lain: `Dudukkan ${n - 2} orang yang akur dulu: ${g(faktorial(n - 2))} cara. Ada ${n - 1} celah, termasuk dua ujungnya. Yang bertengkar masing-masing memilih celah yang beda: ${n - 1} × ${n - 2} = ${(n - 1) * (n - 2)}. Jadi ${g(faktorial(n - 2))} × ${(n - 1) * (n - 2)} = ${g(t - d)}.`,
  }; },
  naikTangga: ({ n }) => { const f = [1, 2]; while (f.length < n) f.push(f.at(-1) + f.at(-2)); const k = daftar(Math.floor(n / 2) + 1, (i) => kombi(n - i, i)); return {
    tanya: `Tangga dengan ${n} anak tangga. Sekali langkah kamu boleh naik 1 atau 2 anak tangga.`, cari: 'Banyaknya cara sampai di atas',
    arti: 'Untuk 3 anak tangga ada 3 cara: 1 + 1 + 1, 1 + 2, dan 2 + 1.',
    cara: ['Coba tangga yang pendek dulu dan cari polanya. 1 anak tangga: 1 cara. 2 anak tangga: 2 cara.', 'Lihat langkah terakhirnya. Kamu datang dari satu anak tangga di bawah, atau dari dua di bawah. Jadi banyak caranya jumlah dari dua angka sebelumnya.', `${f.map(g).join(', ')}. Yang ke-${n} jawabannya`],
    lain: `Kelompokkan menurut banyaknya langkah dua. Tanpa langkah dua 1 cara, dengan satu langkah dua ${n - 1} cara, dan seterusnya: ${k.join(' + ')} = ${g(f.at(-1))}.`,
  }; },
  bagiPermen: ({ n, k }) => { const h = kombi(n - 1, k - 1), u = daftar(n - k + 1, (i) => kombi(n - i - 2, k - 2)); return {
    tanya: `${n} permen yang sama dibagi ke ${k} anak. Tiap anak dapat paling sedikit 1.`, cari: 'Banyaknya cara membagi',
    arti: `Yang dibedakan cuma jumlah permen tiap anak. Contohnya anak pertama ${n - k + 1} dan yang lain masing-masing 1.`,
    cara: ['Jajarkan semua permennya, lalu bayangkan sekat di antara permen.', `Ada ${n - 1} celah di antara permen. Untuk membagi ke ${k} anak butuh ${k - 1} sekat, di celah yang berbeda.`, `Pilih ${k - 1} dari ${n - 1} celah: ${pilihK(n - 1, k - 1)}`],
    lain: `Urutkan menurut jatah anak pertama. Kalau dia dapat 1, sisanya bisa dibagi dengan ${u[0]} cara. Makin banyak jatahnya, makin sedikit caranya: ${u.length > 1 ? `${u.join(' + ')} = ${h}` : h}.`,
  }; },

  /* Bentuk */
  sudutSegi: ({ n, e }) => ({
    tanya: `Segi-${n} beraturan: semua sisinya sama panjang dan semua sudutnya sama besar.`, cari: 'Besar satu sudutnya', isi: satuan('°'),
    arti: 'Yang dicari sudut di bagian dalam, di salah satu pojoknya.',
    cara: ['Bayangkan kamu berjalan mengelilingi bentuk itu. Di tiap pojok kamu belok sedikit.', `Setelah satu keliling, total beloknya satu putaran penuh, 360°. Ada ${n} pojok, jadi tiap belok ${e}°.`, `Sudut dalam dan beloknya membentuk garis lurus: 180° − ${e}° = ${180 - e}°`],
    lain: `Dari satu pojok, potong bentuknya jadi ${n - 2} segitiga. Tiap segitiga 180°. Jadi ${n - 2} × 180 ÷ ${n} = ${180 - e}.`,
  }),
  segiSudut: ({ n, e }) => ({
    tanya: `Sebuah segi banyak beraturan. Tiap sudut dalamnya ${180 - e}°.`, cari: 'Banyaknya sisi',
    arti: 'Beraturan artinya semua sisi sama panjang dan semua sudut sama besar.',
    cara: ['Bayangkan kamu berjalan mengelilingi bentuk itu. Di tiap pojok kamu belok sedikit, dan total beloknya 360°.', `Sekali belok 180° − ${180 - e}° = ${e}°.`, `360 ÷ ${e} = ${n}`],
    lain: `Uji lewat segitiga: segi-${n} bisa dipotong jadi ${n - 2} segitiga, dan ${n - 2} × 180 ÷ ${n} = ${180 - e}. Cocok dengan sudutnya.`,
  }),
  diagonal: ({ n }) => ({
    tanya: `Segi-${n}. Tiap pojok dihubungkan ke semua pojok lain dengan garis lurus.`, cari: 'Banyaknya garis di dalam (diagonal)',
    arti: 'Sisi bentuknya sendiri tidak dihitung. Contohnya segi empat punya 2 diagonal.',
    cara: ['Berdiri di satu pojok. Ke pojok mana saja kamu bisa menarik diagonal?', `Tidak ke diri sendiri dan tidak ke dua tetangga. Jadi dari tiap pojok ada ${n} − 3 = ${n - 3} diagonal.`, `${n} × ${n - 3} = ${n * (n - 3)}, tapi tiap garis terhitung dari dua ujungnya. ${n * (n - 3)} ÷ 2 = ${(n * (n - 3)) / 2}`],
    lain: `Hitung semua garis antar pojok, seperti salaman: ${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2}. Buang ${n} sisinya: ${(n * (n - 1)) / 2} − ${n} = ${(n * (n - 3)) / 2}.`,
  }),
  dariDiagonal: ({ n, d }) => ({
    tanya: `Sebuah segi banyak punya ${d} diagonal.`, cari: 'Banyaknya sisi',
    arti: 'Diagonal itu garis yang menghubungkan dua pojok, tapi bukan sisi bentuknya. Segi empat punya 2 diagonal.',
    cara: ['Dari tiap pojok, diagonal bisa ditarik ke semua pojok kecuali dirinya dan dua tetangganya.', `Banyak sisi × (banyak sisi − 3) menghitung tiap diagonal dua kali. Jadi hasilnya 2 × ${d} = ${g(2 * d)}.`, `Cari dua bilangan yang berbeda 3 dan hasil kalinya ${g(2 * d)}: ${n} × ${n - 3}. Jadi sisinya ${n}`],
    lain: `Tebak lewat akar: bilangannya sedikit di atas akar dari ${g(2 * d)}, yaitu sekitar ${Math.floor(Math.sqrt(2 * d))}. Coba ${n}: ${n} × ${n - 3} ÷ 2 = ${d}. Tepat.`,
  }),
  sudutJam: ({ j, m }) => { const p = (j % 12) * 30, q = p + m / 2, x = Math.abs(q - m * 6), h = Math.min(x, 360 - x), kejar = p - 5.5 * m; return {
    tanya: `Jam menunjukkan pukul ${j}.${String(m).padStart(2, '0')}.`, cari: 'Sudut yang kecil di antara dua jarumnya', isi: satuan('°'),
    arti: 'Satu putaran penuh jam itu 360°. Ingat, jarum pendek juga bergerak pelan-pelan, tidak diam di angkanya.',
    cara: ['Hitung letak tiap jarum dari angka 12. Jarum panjang bergerak 6° tiap menit. Jarum pendek 30° tiap jam, atau setengah derajat tiap menit.', `Jarum panjang: ${m} × 6 = ${m * 6}°. Jarum pendek: ${p}${m ? ` + ${m / 2} = ${q}` : ''}°.`, `Selisihnya ${x}°${x > 180 ? `. Itu sisi yang besar, jadi 360 − ${x} = ${h}°` : ''}`],
    lain: m ? `Bayangkan kejar-kejaran. Pukul ${j} pas, jarum pendek di ${p}° dan jarum panjang di 0°. Tiap menit jarum panjang mengejar 5,5°, jadi dalam ${m} menit ${m} × 5,5 = ${des(m * 5.5)}. ${kejar > 0 ? `Jaraknya tinggal ${p} − ${des(m * 5.5)} = ${des(kejar)}` : `Dia sudah lewat sejauh ${des(m * 5.5)} − ${p} = ${des(-kejar)}`}${x > 180 ? `, dan sisi yang kecil 360 − ${x} = ${h}` : ''}.` : `Jam punya 12 ruas, tiap ruas 30°. Di antara dua jarumnya ada ${h / 30} ruas: ${h / 30} × 30 = ${h}.`,
  }; },
  kubusCat: ({ n, j }) => { const k = n - 2, isi = [k ** 3, 6 * k * k, 12 * k, 8], h = [isi[0], isi[1], isi[2], n ** 3 - k ** 3][j]; return {
    tanya: `Kubus besar dari ${n} × ${n} × ${n} kubus kecil. Bagian luarnya dicat, lalu dibongkar.`, cari: ['Kubus kecil yang tidak kena cat', 'Kubus kecil yang tepat satu sisinya kena cat', 'Kubus kecil yang tepat dua sisinya kena cat', 'Kubus kecil yang kena cat, berapa pun sisinya'][j],
    arti: 'Kubus di pojok kena cat di tiga sisi. Yang di pinggir kena dua, yang di tengah permukaan kena satu, dan yang di dalam tidak kena.',
    cara: [['Kupas lapisan luarnya. Yang tidak kena cat itu isi di dalamnya.', 'Yang kena satu sisi letaknya di tengah tiap muka, bukan di pinggirnya.', 'Yang kena dua sisi letaknya di sepanjang pinggir (rusuk), bukan di pojoknya.', 'Menghitung yang kena cat itu ribet. Hitung semuanya, lalu buang yang tidak kena.'][j],
      [`Tiap arah berkurang 2, jadi isinya ${k} × ${k} × ${k}.`, `Di tiap muka ada ${k} × ${k} = ${k * k}. Kubus punya 6 muka.`, `Di tiap rusuk ada ${n} − 2 = ${k}. Kubus punya 12 rusuk.`, `Semuanya ${n} × ${n} × ${n} = ${g(n ** 3)}. Yang tidak kena cat ${k} × ${k} × ${k} = ${g(k ** 3)}.`][j],
      [`${k} × ${k} × ${k} = ${g(h)}`, `6 × ${k * k} = ${h}`, `12 × ${k} = ${h}`, `${g(n ** 3)} − ${g(k ** 3)} = ${g(h)}`][j]],
    lain: `${j === 3 ? `Jumlahkan pojok, pinggir, dan tengah muka: 8 + ${isi[2]} + ${isi[1]} = ${g(h)}.` : `Cek dengan menjumlahkan semua jenis: pojok 8, pinggir ${isi[2]}, tengah muka ${isi[1]}, dalam ${g(isi[0])}. 8 + ${isi[2]} + ${isi[1]} + ${g(isi[0])} = ${g(n ** 3)}, sama dengan ${n} × ${n} × ${n}.`}`,
  }; },
  tinggiSiku: ({ a, b, c }) => { const t = (a * b) / c; return {
    tanya: `Segitiga siku-siku dengan sisi ${a}, ${b}, dan sisi miring ${c}. Dari pojok sikunya ditarik garis tegak lurus ke sisi miring.`, cari: 'Panjang garis itu',
    arti: 'Kalau segitiganya direbahkan di atas sisi miringnya, garis itu tingginya.',
    cara: ['Luas segitiga yang sama bisa dihitung dengan dua cara.', `Cara pertama: ${a} × ${b} ÷ 2. Cara kedua: ${c} × garis itu ÷ 2. Hasilnya harus sama.`, `${a} × ${b} = ${g(a * b)}, lalu ${g(a * b)} ÷ ${c} = ${t}`],
    lain: `Garis itu membuat segitiga kecil yang bentuknya sama dengan yang besar. Di segitiga besar, sisi ${b} dibanding sisi miring ${c}. Di yang kecil, garis itu dibanding ${a}. Jadi panjangnya ${b} ÷ ${c} × ${a} = ${t}.`,
  }; },
  lingkaranDalam: ({ a, b, c }) => { const r = (a + b - c) / 2, L = (a * b) / 2, s = (a + b + c) / 2; return {
    tanya: `Segitiga siku-siku dengan sisi ${a}, ${b}, dan sisi miring ${c}. Di dalamnya ada lingkaran yang menyentuh ketiga sisinya.`, cari: 'Jari-jari lingkarannya',
    arti: 'Jari-jari itu jarak dari pusat lingkaran ke salah satu sisi segitiga.',
    cara: ['Dari satu pojok, jarak ke dua titik sentuh yang terdekat selalu sama.', `Di pojok siku, jarak itu sama dengan jari-jarinya. Jadi sisi miringnya terdiri dari (${a} − jari-jari) dan (${b} − jari-jari).`, `Dua jari-jari = ${a} + ${b} − ${c} = ${2 * r}. Satu jari-jari ${r}`],
    lain: `Lewat luas: potong segitiganya jadi tiga dari pusat lingkaran. Tingginya sama, yaitu jari-jari. Luasnya ${a} × ${b} ÷ 2 = ${L}, setengah kelilingnya (${a} + ${b} + ${c}) ÷ 2 = ${s}. Jari-jarinya ${L} ÷ ${s} = ${r}.`,
  }; },

  /* Strategi */
  siputSumur: ({ h, u, d }) => { const s = u - d, k = Math.ceil((h - u) / s), z = k * s; return {
    tanya: `Siput ada di dasar sumur sedalam ${h} m. Tiap siang naik ${u} m, tiap malam melorot ${d} m.`, cari: 'Di hari ke berapa dia keluar', isi: [['hari ke-', '']],
    arti: 'Begitu sampai di atas dia keluar, jadi malam itu dia tidak melorot lagi.',
    cara: [`Jangan langsung bagi ${h} dengan ${s}. Hari terakhirnya beda sendiri.`, `Di hari terakhir dia naik ${u} m dan langsung keluar. Jadi sebelumnya dia harus sudah di ${h} − ${u} = ${h - u} m atau lebih.`, `Sehari semalam naik ${s} m. Setelah ${k} hari dia di ${z} m, cukup. Keluarnya di hari ke-${k + 1}`],
    lain: `Catat puncaknya tiap siang. Hari pertama ${u} m, lalu bertambah ${s} m tiap hari. Di hari ke-${k + 1}: ${u} + ${k} × ${s} = ${u + z} m, sudah ${u + z === h ? 'pas' : 'lebih dari'} ${h}. Di hari ke-${k} baru ${u + z - s} m.`,
  }; },
  beruntun: ({ k, s }) => { const t = s / k, a = (k - 1) / 2; return {
    tanya: `${k} bilangan berurutan, seperti 4, 5, 6. Jumlahnya ${s}.`, cari: 'Bilangan yang paling besar',
    arti: `Cari ${k} bilangan yang berjejer dan kalau dijumlahkan hasilnya ${s}.`,
    cara: ['Lihat yang di tengah. Yang kiri kurang sedikit, yang kanan lebih sedikit, dan semuanya saling menutup.', `Jadi yang di tengah sama dengan rata-ratanya: ${s} ÷ ${k} = ${t}.`, `Dari tengah ke ujung ada ${a} langkah: ${t} + ${a} = ${t + a}`],
    lain: `Mulai dari yang terkecil. Yang lain lebihnya ${daftar(k - 1, (i) => i + 1).join(' + ')} = ${(k * (k - 1)) / 2}. Sisanya ${s} − ${(k * (k - 1)) / 2} = ${s - (k * (k - 1)) / 2} dibagi ${k}, dapat ${t - a}. Yang terbesar ${t - a} + ${k - 1} = ${t + a}.`,
  }; },
  seribuPintu: ({ n }) => { const h = Math.floor(Math.sqrt(n)); return {
    tanya: `Ada ${g(n)} pintu, semuanya tertutup, dan ${g(n)} orang. Orang ke-1 mengubah semua pintu. Orang ke-2 mengubah pintu 2, 4, 6. Orang ke-3 mengubah pintu 3, 6, 9. Begitu terus sampai habis.`, cari: 'Banyaknya pintu yang akhirnya terbuka',
    arti: 'Mengubah artinya: yang tertutup jadi terbuka, yang terbuka jadi tertutup.',
    cara: ['Pilih satu pintu, misalnya nomor 12. Siapa saja yang mengubahnya?', 'Yang mengubah pintu 12 itu orang 1, 2, 3, 4, 6, 12, yaitu semua pembaginya. Pintu terbuka kalau diubah ganjil kali. Pembagi biasanya berpasangan, kecuali di bilangan kuadrat.', `Jadi yang terbuka pintu 1, 4, 9, 16, dan seterusnya. Kuadrat terbesar yang masih muat ${h} × ${h} = ${g(h * h)}. Ada ${h}`],
    lain: `Coba kecil dulu, 10 pintu. Hasil akhirnya yang terbuka cuma 1, 4, dan 9. Itu semua kuadrat, jadi banyaknya tinggal akar dari ${g(n)}, dibulatkan ke bawah. ${h} × ${h} = ${g(h * h)} masih muat, ${h + 1} × ${h + 1} = ${g((h + 1) ** 2)} sudah lewat.`,
  }; },
  koinRingan: ({ n }) => { let k = 0; while (3 ** k < n) k++; const p = daftar(k, (i) => 3 ** (i + 1)); return {
    tanya: `Ada ${n} koin yang kelihatannya sama, tapi satu lebih ringan. Kamu punya timbangan dua sisi, tanpa angka.`, cari: 'Paling sedikit berapa kali timbang supaya pasti ketemu',
    arti: 'Timbangannya cuma memberi tahu sisi mana yang lebih berat, atau sama berat.',
    cara: ['Satu kali timbang punya tiga hasil: kiri ringan, kanan ringan, atau sama. Jadi jangan bagi dua, bagi tiga.', 'Bagi jadi tiga kelompok yang hampir sama, lalu timbang dua di antaranya. Sekali timbang, sisa yang dicurigai tinggal sepertiga.', `Satu kali cukup untuk 3 koin. Tiap tambah satu kali, cukup untuk ${p.slice(1).join(', ')}. Untuk ${n} koin butuh ${k} kali`],
    lain: `Hitung kemungkinannya. Koin ringannya bisa yang mana saja dari ${n}. Tiap timbang membedakan 3 hasil, jadi ${k - 1} kali cuma bisa membedakan ${3 ** (k - 1)}. Itu kurang. ${k} kali bisa ${3 ** k}, cukup.`,
  }; },
  koinSebanyak: ({ k }) => ({
    tanya: `Di antara banyak koin yang sama, satu lebih ringan. Kamu cuma boleh memakai timbangan dua sisi ${k} kali.`, cari: 'Paling banyak berapa koin supaya pasti ketemu',
    arti: 'Timbangannya cuma memberi tahu sisi mana yang lebih berat, atau sama berat.',
    cara: ['Mulai dari satu kali timbang. Taruh 1 koin di kiri, 1 di kanan, dan 1 di luar. Jadi 1 kali cukup untuk 3 koin.', 'Untuk dua kali timbang, tiap kelompok boleh berisi 3. Tiga kelompok jadi 9. Setiap tambah satu kali, banyaknya dikali 3.', `${daftar(k, () => 3).join(' × ')} = ${g(3 ** k)}`],
    lain: `Mundur dari akhir. Sebelum timbangan terakhir boleh tersisa 3 yang dicurigai, sebelumnya lagi 9. Urutannya ${daftar(k, (i) => g(3 ** (i + 1))).join(', ')}.`,
  }),
  jembatan: ({ a, b, c, d }) => { const x = a + 3 * b + d, y = 2 * a + b + c + d, h = Math.min(x, y); return {
    tanya: `Empat orang menyeberang jembatan malam-malam, senternya cuma satu. Sekali jalan paling banyak dua orang, dan senternya harus dibawa. Mereka butuh ${a}, ${b}, ${c}, dan ${d} menit. Kalau berdua, ikut yang lambat.`, cari: 'Paling cepat berapa menit semuanya sampai', isi: satuan('menit'),
    arti: 'Setelah dua orang sampai, salah satu harus balik membawa senter untuk yang lain.',
    cara: ['Yang membuang waktu itu orang lambat dan perjalanan balik. Coba buat dua orang paling lambat jalan bersama.', `Rencana A: yang ${a} dan ${b} pergi dulu, ${a} balik. Lalu ${c} dan ${d} pergi, ${b} balik. Terakhir ${a} dan ${b}. Rencana B: yang ${a} mengantar orang lain satu-satu.`, `Rencana A: ${b} + ${a} + ${d} + ${b} + ${b} = ${x}. Rencana B: ${d} + ${a} + ${c} + ${a} + ${b} = ${y}. ${x === y ? 'Sama saja' : 'Pilih yang kecil'}: ${h}`],
    lain: `Bandingkan bedanya saja. Rencana A menghemat waktu orang ${c} menit, tapi yang ${b} jalan dua kali lebih banyak. Jadi bandingkan 2 × ${b} = ${2 * b} dengan ${a} + ${c} = ${a + c}. ${x < y ? 'Yang pertama lebih kecil, jadi Rencana A menang' : x > y ? 'Yang kedua lebih kecil, jadi diantar satu-satu malah lebih cepat' : 'Sama besar, jadi dua rencana itu seri'}.`,
  }; },
  duaTelur: ({ n }) => { let t = 1; while ((t * (t + 1)) / 2 < n) t++; const s = (t * (t + 1)) / 2; return {
    tanya: `Gedung ${n} lantai dan dua telur yang sama kuat. Kamu mau tahu lantai tertinggi yang telurnya masih selamat kalau dijatuhkan. Telur yang pecah tidak bisa dipakai lagi.`, cari: 'Dengan cara terbaik, paling banyak berapa kali jatuhkan',
    arti: 'Cari cara yang tetap cepat walau sedang sial. Kalau telur pertama pecah, telur kedua harus naik satu lantai demi satu lantai.',
    cara: ['Telur pertama untuk melompat jauh, telur kedua untuk memeriksa satu-satu di antara dua lompatan.', 'Supaya totalnya tetap, tiap lompatan harus satu lantai lebih pendek dari yang sebelumnya. Lompatan pertama sejauh jatah jatuhnya.', `Dengan ${t} kali, lantai yang terjangkau ${t} + ${t - 1} + ... + 1 = ${s}. Dengan ${t - 1} kali cuma ${s - t}. Untuk ${n} lantai butuh ${t}`],
    lain: `Kalau lompatannya selalu sama, misalnya tiap 3 lantai, yang di atas butuh lebih banyak percobaan. Lompatan yang makin pendek membuat semua kemungkinan sama buruknya. Hitungannya ${t} × ${t + 1} ÷ 2 = ${s}, cukup untuk ${n}.`,
  }; },
  telurSetinggi: ({ t }) => { const s = (t * (t + 1)) / 2; return {
    tanya: `Kamu punya dua telur dan boleh menjatuhkan paling banyak ${t} kali. Kamu mau tahu pasti lantai tertinggi yang telurnya masih selamat. Telur yang pecah tidak bisa dipakai lagi.`, cari: 'Paling tinggi gedungnya berapa lantai',
    arti: 'Kalau telur pertama pecah, telur kedua harus naik satu lantai demi satu lantai, dan jatahnya tidak boleh habis.',
    cara: [`Jatuhkan pertama di lantai ${t}. Kalau pecah, lantai di bawahnya bisa diperiksa satu-satu dengan sisa ${t - 1} kali.`, `Kalau selamat, jatahmu tinggal ${t - 1}. Jadi lompatan berikutnya cuma ${t - 1} lantai, lalu ${t - 2}, dan seterusnya.`, `${t} + ${t - 1} + ... + 1 = ${s}`],
    lain: `Pasangkan ujung ke ujung: ${t} + 1 = ${t + 1}, dan ${t - 1} + 2 juga ${t + 1}. Ada ${t} bilangan, jadi ${t} × ${t + 1} ÷ 2 = ${s}.`,
  }; },
});
