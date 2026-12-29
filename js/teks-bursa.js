// Kalimat soal Bursa. Bentuknya sama dengan teks-remaja.js, ditambah `lain`: jalan kedua ke jawaban yang sama, muncul setelah soalnya selesai.
// `pilih` = tulisan di tombol untuk soal yang dijawab dengan memilih. Uang dalam ribuan: 2.500 berarti Rp2.500.000.
import { SOAL, m, mk, pk, rp, tambah } from './teks-remaja.js';

const rb = (n) => (n < 0 ? '−' : '') + rp(Math.abs(n) * 1000);
const uang = [['Rp', 'ribu']], persen = [['', '%']], PECAH = [['', '/'], ['', '']];
const isiUang = (n) => `${rb(n)}. Isi ${m(n)} ribu`;
const fpb = (a, b) => (b ? fpb(b, a % b) : a);
const ringkas = (a, b) => { const g = fpb(a, b); return g > 1 ? `${a}/${b} = ${a / g}/${b / g}` : `${a}/${b}, sudah paling sederhana`; };
const kombi = (n, k) => (k ? (kombi(n - 1, k - 1) * n) / k : 1);
const angka = (n) => n.toLocaleString('id-ID');
const des = (n) => String(n).replace('.', ',');
const LEBIH = (a, b, x, y) => (a > b ? x : a < b ? y : 'Rata-ratanya sama besar');

Object.assign(SOAL, {
  /* Hitung kilat */
  kaliLima: ({ a, k }) => { const [B, d] = { 5: [10, 2], 25: [100, 4], 50: [100, 2] }[k]; return {
    tanya: `${a} × ${k}`, besar: true, cari: 'Hasilnya, tanpa coret-coret',
    arti: `${k} itu sama dengan ${B} ÷ ${d}. Mengalikan dengan ${B} jauh lebih gampang.`,
    cara: [`${a} × ${B} = ${angka(a * B)}.`, `${angka(a * B)} ÷ ${d} = ${angka(a * k)}`],
    lain: a % 2 ? `Pecah angkanya: ${a - 1} × ${k} = ${angka((a - 1) * k)}, lalu tambah satu ${k} lagi jadi ${angka(a * k)}.` : `Bagi dua di kiri, kali dua di kanan: ${a} × ${k} = ${a / 2} × ${k * 2} = ${angka(a * k)}.`,
  }; },
  kaliSebelas: ({ a }) => { const p = Math.floor(a / 10), s = a % 10, j = p + s; return {
    tanya: `${a} × 11`, besar: true, cari: 'Hasilnya, tanpa coret-coret',
    arti: `11 itu 10 + 1. Jadi ${a} dikali 10, lalu ditambah ${a} sekali lagi.`,
    cara: [`${a} × 10 = ${a * 10}.`, `${a * 10} + ${a} = ${a * 11}`],
    lain: j < 10 ? `Renggangkan ${p} dan ${s}, lalu selipkan jumlahnya di tengah: ${p}, ${p} + ${s} = ${j}, ${s}. Langsung ${a * 11}.` : `Renggangkan ${p} dan ${s}. Jumlahnya ${j}, jadi tulis ${j - 10} di tengah dan simpan 1 untuk depannya: ${a * 11}.`,
  }; },
  kaliDekat: ({ a, B, d }) => ({
    tanya: `${a} × ${B + d}`, besar: true, cari: 'Hasilnya, tanpa coret-coret',
    arti: `${B + d} itu hampir ${B}. Hitung pakai ${B} dulu, lalu betulkan selisihnya.`,
    cara: [`${a} × ${B} = ${angka(a * B)}. Selisihnya ${a} × ${Math.abs(d)} = ${a * Math.abs(d)}.`, `${angka(a * B)} ${d < 0 ? '−' : '+'} ${a * Math.abs(d)} = ${angka(a * (B + d))}`],
    lain: `Bayangkan ${a} barang seharga ${B + d}. Anggap semuanya ${B}, lalu ${d < 0 ? 'minta kembalian' : 'bayar tambahan'} ${Math.abs(d)} per barang.`,
  }),
  kurangBulat: ({ B, n }) => { const N = String(n).padStart(String(B).length - 1, '0').split(''); return {
    tanya: `${angka(B)} − ${angka(n)}`, besar: true, cari: 'Hasilnya, tanpa meminjam',
    arti: `Kurangi satu dulu di dua-duanya: ${angka(B - 1)} − ${angka(n - 1)}. Selisihnya tetap, tapi tidak ada yang perlu dipinjam.`,
    cara: [`${angka(B)} jadi ${angka(B - 1)}, dan ${angka(n)} jadi ${angka(n - 1)}.`, `${angka(B - 1)} − ${angka(n - 1)} = ${angka(B - n)}`],
    lain: `Dari kiri, cari pasangan ke 9. Angka terakhir cari pasangan ke 10: ${N.map((x, i) => `${x} dengan ${(i === N.length - 1 ? 10 : 9) - x}`).join(', ')}.`,
  }; },
  kuadratLima: ({ a }) => { const n = a * 10 + 5; return {
    tanya: `${n} × ${n}`, besar: true, cari: 'Hasilnya, tanpa coret-coret',
    arti: `Geser 5 dari satu angka ke angka lainnya: ${n - 5} × ${n + 5}. Hasilnya kurang 25 dari yang dicari.`,
    cara: [`${n - 5} × ${n + 5} = ${angka((n - 5) * (n + 5))}.`, `${angka((n - 5) * (n + 5))} + 25 = ${angka(n * n)}`],
    lain: `Angka depannya ${a}. Kalikan dengan angka sesudahnya: ${a} × ${a + 1} = ${a * (a + 1)}. Tempel 25 di belakang: ${angka(n * n)}.`,
  }; },
  kembarTengah: ({ m: t, d }) => ({
    tanya: `${t - d} × ${t + d}`, besar: true, cari: 'Hasilnya, tanpa coret-coret',
    arti: `Dua angka ini sama jauh dari ${t}: yang satu kurang ${d}, yang satu lebih ${d}.`,
    cara: [`Kuadratkan tengahnya: ${t} × ${t} = ${angka(t * t)}. Lalu ${d} × ${d} = ${d * d}.`, `${angka(t * t)} − ${d * d} = ${angka(t * t - d * d)}`],
    lain: `Lihat sebagai gambar. Persegi ${t} × ${t}, potong ${d} dari tingginya, lalu tempel di sampingnya. Yang tidak tertutup cuma pojok ${d} × ${d}.`,
  }),
  selisihKuadrat: ({ a, b }) => ({
    tanya: `${a}² − ${b}²`, besar: true, cari: 'Hasilnya, tanpa menghitung kuadratnya',
    arti: `Selisih dua kuadrat selalu sama dengan (selisih) × (jumlah). Di sini jumlahnya bulat, jadi gampang.`,
    cara: [`Selisih: ${a} − ${b} = ${a - b}. Jumlah: ${a} + ${b} = ${a + b}.`, `${a - b} × ${a + b} = ${angka(a * a - b * b)}`],
    lain: `Persegi ${a} × ${a} dilubangi ${b} × ${b} di pojoknya. Sisanya bisa dipotong dan disusun jadi persegi panjang ${a + b} × ${a - b}.`,
  }),
  balikPersen: ({ p, T }) => ({
    tanya: `${p}% dari ${T}`, besar: true, cari: 'Hasilnya',
    arti: `Persen boleh dibalik: ${p}% dari ${T} sama dengan ${T}% dari ${p}. Yang mana lebih gampang?`,
    cara: [`Balik jadi ${T}% dari ${p}. ${T}% itu ${{ 25: 'seperempat', 50: 'setengah', 20: 'seperlima' }[T]}.`, `${p} ÷ ${100 / T} = ${p * T / 100}`],
    lain: `Kenapa boleh? Dua-duanya ${p} × ${T} ÷ 100. Urutan kali tidak mengubah hasil: ${angka(p * T)} ÷ 100 = ${p * T / 100}.`,
  }),
  persenPecah: ({ p, T }) => { const s = T / 10, n = (p - 5) / 10; return {
    tanya: `${p}% dari ${T}`, besar: true, cari: 'Hasilnya',
    arti: `Pecah ${p}% jadi potongan yang gampang: 10% dan 5%.`,
    cara: [`10% dari ${T} = ${s}. Setengahnya, 5% = ${s / 2}.`, n ? `${n} × ${s} + ${s / 2} = ${p * T / 100}` : `Jadi jawabannya ${s / 2}`],
    lain: p === 45 ? `45% itu setengah dikurangi 5%: ${T / 2} − ${s / 2} = ${p * T / 100}.` : `Cari 5% dulu: ${T} ÷ 20 = ${T / 20}. Lalu ${p}% itu ${p / 5} kalinya: ${p * T / 100}.`,
  }; },
  tebakKali: ({ a, b, A, B, o }) => ({
    tanya: `${a} × ${b}`, besar: true, cari: 'Paling dekat dengan yang mana? Jangan dihitung pas', pilih: o.map(angka),
    arti: 'Kadang yang dibutuhkan cuma kira-kira. Bulatkan dulu, baru kalikan.',
    cara: [`${a} hampir ${A}, dan ${b} hampir ${B}.`, `${A} × ${B} = ${angka(A * B)}`],
    lain: `Hitungan pasnya ${angka(a * b)}. Melesetnya cuma sekitar ${Math.max(1, Math.round(Math.abs(a * b / (A * B) - 1) * 100))}%. Menebak dulu bikin kamu sadar kalau hitunganmu salah jauh.`,
  }),
  fermi: ({ n, x, h, v }) => ({
    tanya: [`Sekolahmu punya sekitar ${n} siswa. Tiap siswa jajan kira-kira ${rb(x)} sehari. Hitung untuk ${h} hari sekolah.`, `Satu warung melayani sekitar ${n} pembeli sehari. Tiap orang belanja kira-kira ${rb(x)}. Warungnya buka ${h} hari.`, `Tempat parkir menampung ${n} motor sehari. Tiap motor bayar ${rb(x)}. Hitung untuk ${h} hari.`][v],
    cari: 'Total uangnya kira-kira', isi: [['Rp', 'juta']],
    arti: 'Pertanyaan besar jadi gampang kalau dipecah: uang sehari dulu, baru dikali harinya.',
    cara: [`Sehari: ${n} × ${rb(x)} = ${rb(n * x)}.`, `${h} hari: ${rb(n * x * h)}. Isi ${n * x * h / 1000} juta`],
    lain: `Hitung per orang dulu: ${rb(x)} × ${h} hari = ${rb(x * h)}. Lalu kali ${n} orang. Kalau dua jalan ketemu angka yang sama, kamu boleh lebih yakin.`,
  }),

  /* Peluang cerdik */
  hujan: ({ p, q }) => ({
    tanya: `Peluang hujan Sabtu ${p}%, Minggu ${q}%. Hujan di hari Sabtu tidak mengubah peluang hari Minggu.`, cari: 'Peluang ada hujan, minimal satu hari', isi: persen,
    arti: 'Menghitung "minimal sekali" itu ribet. Hitung kebalikannya: tidak hujan sama sekali.',
    cara: [`Kering dua hari: ${100 - p}% × ${100 - q}% = ${(100 - p) * (100 - q) / 100}%.`, `100% − ${(100 - p) * (100 - q) / 100}% = ${100 - (100 - p) * (100 - q) / 100}%`],
    lain: `Jumlahkan, lalu buang yang terhitung dua kali: ${p}% + ${q}% − ${p * q / 100}% = ${p + q - p * q / 100}%. Yang dibuang itu hari hujan dua-duanya.`,
  }),
  minimalSatu: ({ k, n }) => { const s = k ** n, g = (k - 1) ** n; return {
    tanya: `Satu dari ${k} kotak berisi hadiah. Kamu main ${n} kali, dan kotaknya diacak lagi tiap kali.`, cari: 'Peluang menang minimal sekali', isi: PECAH,
    arti: 'Cari peluang gagal terus, lalu kurangkan dari 1. Itu jalan pintas untuk semua soal "minimal satu".',
    cara: [`Gagal sekali: ${k - 1}/${k}. Gagal ${n} kali: ${g}/${s}.`, `1 − ${g}/${s} = ${s - g}/${s}`],
    lain: `Hitung menurut kapan menang pertama: ${Array.from({ length: n }, (_, i) => `main ke-${i + 1} ada ${(k - 1) ** i * k ** (n - 1 - i)}/${s}`).join(', ')}. Jumlahnya ${s - g}/${s}, bukan ${n}/${k}.`,
  }; },
  duaDadu: ({ j, s }) => { const c = Array.from({ length: 11 }, (_, i) => i + 2).filter((x) => (j === 'pas' ? x === s : j === 'min' ? x >= s : x <= s)), f = (x) => 6 - Math.abs(7 - x), t = c.reduce((a, x) => a + f(x), 0), L = Array.from({ length: 11 }, (_, i) => i + 2).filter((x) => !c.includes(x)); return {
    tanya: `Dua dadu dilempar. Jumlahnya ${{ pas: 'tepat', min: 'paling sedikit', maks: 'paling banyak' }[j]} ${s}.`, cari: 'Ada berapa pasangan dadu yang cocok, dari 36', isi: [['', 'dari 36']],
    arti: 'Dadu pertama 6 kemungkinan, dadu kedua 6. Semuanya ada 36 pasangan, dan peluang tiap pasangan sama besar.',
    cara: ['Jumlah 7 paling sering: 6 cara. Tiap menjauh satu dari 7, caranya berkurang satu.', c.length > 1 ? `${c.map(f).join(' + ')} = ${t}` : `${s} berjarak ${Math.abs(7 - s)} dari 7, jadi 6 − ${Math.abs(7 - s)} = ${t}`],
    lain: c.length > 5 ? `Hitung yang tidak masuk: ${L.length > 1 ? L.map(f).join(' + ') + ' = ' : 'cuma '}${36 - t}. Lalu 36 − ${36 - t} = ${t}. Pilih sisi yang lebih sedikit.` : s === 7 && c.length === 1 ? 'Apa pun angka dadu pertama, selalu ada tepat satu angka dadu kedua yang membuat jumlahnya 7. Jadi 6 cara.' : `Balik dadunya: angka atas dan bawah selalu berjumlah 7. Jadi jumlah ${c.length > 1 ? `${j === 'min' ? 'paling sedikit' : 'paling banyak'} ${s} sama seringnya dengan ${j === 'min' ? 'paling banyak' : 'paling sedikit'}` : `${s} sama seringnya dengan`} ${14 - s}.`,
  }; },
  duaSukses: ({ p, q, v }) => ({
    tanya: [`Peluang lemparanmu masuk ${p}%. Peluang lemparan temanmu masuk ${q}%.`, `Rencana jalan kalau dua langkah berhasil. Langkah pertama ${p}%, langkah kedua ${q}%.`, `Bus tepat waktu ${p}%. Kereta sambungannya tepat waktu ${q}%.`][v] + ' Yang satu tidak mengubah peluang yang lain.', cari: 'Peluang dua-duanya berhasil', isi: persen,
    arti: `Bayangkan 100 kali percobaan. ${p} kali yang pertama berhasil. Dari yang ${p} itu, ${q}% juga berhasil yang kedua.`,
    cara: [`Dua hal yang harus terjadi bersama: peluangnya dikali.`, `${p}% × ${q}% = ${angka(p * q)} ÷ 100 = ${p * q / 100}%`],
    lain: `Gambar persegi 10 × 10. Warnai ${p / 10} kolom dan ${q / 10} baris. Yang kena dua warna ${p / 10} × ${q / 10} = ${p * q / 100} kotak dari 100.`,
  }),
  tesPositif: ({ s, k, f, v }) => { const a = s * k / 100, b = (1000 - s) * f / 100, [jenis, tanda, h] = [['sakit', 'tesnya positif', 'orang'], ['penipuan', 'alarmnya bunyi', 'transaksi']][v]; return {
    tanya: `Dari 1.000 ${h}, ${s} ${v ? 'adalah penipuan' : 'sakit'}. ${v ? 'Alarm bunyi untuk' : 'Tes positif untuk'} ${k}% yang ${jenis}, tapi juga salah ${v ? 'bunyi untuk' : 'positif untuk'} ${f}% yang ${v ? 'wajar' : 'sehat'}.`, cari: `Yang benar ${jenis}, dari semua yang ${tanda}`, isi: [['', 'dari'], ['', '']],
    arti: `Jangan pakai persen. Hitung banyaknya ${v ? 'transaksi' : 'orang'} di tiap kelompok.`,
    cara: [`${v ? 'Penipuan' : 'Sakit'} dan ${tanda}: ${k}% × ${s} = ${a}. Salah tangkap: ${f}% × ${angka(1000 - s)} = ${b}.`, `Semua yang ${tanda}: ${a} + ${b} = ${a + b}. Jadi ${a} dari ${a + b}`],
    lain: `Bandingkan dua kelompoknya: ${a} benar lawan ${b} salah tangkap. ${a < b ? `Walau tesnya kelihatan jitu, kebanyakan salah tangkap, karena yang ${v ? 'wajar' : 'sehat'} jauh lebih banyak.` : `Yang benar lebih banyak, karena kasusnya memang sering.`} Ini inti rumus Bayes.`,
  }; },
  bersyarat: ({ N, a, b, c, v }) => { const [x, y] = [['basket', 'futsal'], ['kopi', 'teh'], ['komik', 'film']][v]; return {
    tanya: `Dari ${N} siswa, ${a} suka ${x}, ${b} suka ${y}, dan ${c} suka dua-duanya. Kamu bertemu satu siswa yang suka ${x}.`, cari: `Peluang dia juga suka ${y}, paling sederhana`, isi: PECAH,
    arti: `Kamu sudah tahu dia suka ${x}. Jadi yang dihitung cuma ${a} orang itu, bukan semua ${N} siswa.`,
    cara: [`Dari ${a} yang suka ${x}, ada ${c} yang juga suka ${y}.`, ringkas(c, a)],
    lain: `Lingkari kelompok "${x}" saja: ${a - c} cuma suka ${x}, ${c} suka dua-duanya. Yang di luar lingkaran tidak ikut dihitung. Info baru mengecilkan dunianya.`,
  }; },
  tepatSatu: ({ p, q, v }) => { const a = p * (100 - q) / 100, b = q * (100 - p) / 100; return {
    tanya: [`Peluang kamu lolos lomba ${p}%, temanmu ${q}%.`, `Mesin A rusak dengan peluang ${p}%, mesin B ${q}%.`, `Saham A naik dengan peluang ${p}%, saham B ${q}%.`][v] + ' Yang satu tidak mengubah peluang yang lain.', cari: `Peluang ${['lolos', 'rusak', 'naik'][v]} cuma salah satu`, isi: persen,
    arti: 'Ada dua cerita yang cocok: cuma yang pertama, atau cuma yang kedua.',
    cara: [`Cuma pertama: ${p}% × ${100 - q}% = ${a}%. Cuma kedua: ${q}% × ${100 - p}% = ${b}%.`, `${a}% + ${b}% = ${a + b}%`],
    lain: `Buang yang tidak cocok dari 100%: dua-duanya ${p * q / 100}% dan tidak ada ${(100 - p) * (100 - q) / 100}%. Sisanya ${a + b}%.`,
  }; },
  bedaWarna: ({ a, b }) => { const n = a + b, s = n * (n - 1); return {
    tanya: `Kantong berisi ${a} bola merah dan ${b} bola biru. Kamu ambil dua sekaligus.`, cari: 'Peluang warnanya beda, paling sederhana', isi: PECAH,
    arti: 'Merah lalu biru, atau biru lalu merah. Dua urutan itu sama-sama cocok.',
    cara: [`Merah lalu biru: ${a} × ${b} = ${a * b}. Biru lalu merah juga ${a * b}. Semua urutan: ${n} × ${n - 1} = ${s}.`, ringkas(2 * a * b, s)],
    lain: `Lewat pasangan tanpa urutan: ${a} × ${b} = ${a * b} pasangan beda warna, dari ${n} × ${n - 1} ÷ 2 = ${s / 2} pasangan. Hasilnya sama.`,
  }; },
  bagiHadiah: ({ a, b, T }) => { const n = a + b - 1, j = Array.from({ length: n - a + 1 }, (_, i) => kombi(n, a + i)), t = j.reduce((x, y) => x + y), s = 2 ** n; return {
    tanya: `Kamu dan lawanmu sama kuat, hadiahnya ${rb(T)}. Kamu butuh ${a} angka lagi untuk menang, lawanmu butuh ${b}. Tiba-tiba pertandingannya berhenti.`, cari: 'Bagianmu yang adil', isi: uang,
    arti: 'Jangan lihat skor yang sudah lewat. Lihat peluang menang kalau pertandingannya diteruskan. Teka-teki ini yang dibahas Pascal dan Fermat tahun 1654, awal ilmu peluang.',
    cara: [`Paling lama ${n} ronde lagi, jadi ada ${s} kemungkinan. Kamu menang kalau dapat ${a} atau lebih: ${j.length > 1 ? j.join(' + ') + ' = ' : ''}${t}.`, `${t}/${s} × ${rb(T)} = ${isiUang(T * t / s)}`],
    lain: `Mundur satu ronde: peluang menang dan kalah sama besar, jadi nilaimu sekarang rata-rata dari dua keadaan berikutnya. Ulangi mundur terus sampai akhir. Cara ini juga dipakai untuk menghitung harga opsi.`,
  }; },
  pintu: ({ n }) => ({
    tanya: `Ada ${n} pintu, satu berisi hadiah. Kamu pilih satu. Pembawa acara tahu isinya, lalu membuka ${n - 2} pintu lain yang kosong. Kamu boleh pindah ke pintu terakhir.`, cari: 'Peluang menang kalau pindah', isi: PECAH,
    arti: 'Pembawa acara tidak membuka asal-asalan. Dia sengaja menghindari hadiahnya, dan itu memberi info.',
    cara: [`Pilihan pertamamu benar cuma 1/${n}. Itu tidak berubah.`, `Sisanya pindah ke pintu terakhir: 1 − 1/${n} = ${n - 1}/${n}`],
    lain: `Bayangkan pintunya 1.000 dan 998 dibuka. Masih mau bertahan? Membesarkan angka sampai ekstrem sering membuat jawabannya kelihatan.`,
  }),

  /* Nilai harapan */
  rataMain: ({ p, a, b, v }) => { const e = (p * a + (100 - p) * b) / 100; return {
    tanya: [`Roda berputar. ${p}% dapat ${rb(a)}, sisanya ${b ? `dapat ${rb(b)}` : 'tidak dapat apa-apa'}.`, `Jualan payung. ${p}% hari hujan, untung ${rb(a)}. Hari lain ${b ? `untung ${rb(b)}` : 'tidak untung'}.`][v], cari: `Rata-rata dapat berapa tiap ${v ? 'hari' : 'putaran'}`, isi: uang,
    arti: `Bayangkan ${v ? '100 hari' : '100 putaran'}. ${p} kali dapat ${rb(a)}, ${100 - p} kali dapat ${rb(b)}. Rata-rata ini namanya nilai harapan.`,
    cara: [`${p}% × ${rb(a)} = ${rb(p * a / 100)}. ${100 - p}% × ${rb(b)} = ${rb((100 - p) * b / 100)}.`, `Jumlahnya ${isiUang(e)}`],
    lain: b ? `Yang ${rb(b)} pasti dapat. Tambahannya ${rb(a - b)} cuma ${p}% dari waktu: ${rb((a - b) * p / 100)}. Jadi ${rb(b)} + ${rb((a - b) * p / 100)} = ${rb(e)}.` : `Pakai 10 kali saja: ${p / 10} kali dapat ${rb(a)} = ${rb(p / 10 * a)}, lalu bagi 10 = ${rb(e)}.`,
  }; },
  ikutTidak: ({ p, a, c }) => { const e = p * a / 100; return {
    tanya: `Bayar ${rb(c)} untuk sekali main. Peluang ${p}% dapat ${rb(a)}, kalau tidak, uangnya hilang.`, cari: 'Kalau dimainkan sering, sebaiknya bagaimana', pilih: ['Ikut', 'Jangan', 'Impas saja'],
    arti: 'Jangan tergoda angka hadiahnya. Bandingkan rata-rata yang didapat dengan yang dibayar.',
    cara: [`Rata-rata dapat: ${p}% × ${rb(a)} = ${rb(e)}.`, e === c ? `Bayarnya juga ${rb(c)}. Impas` : `Bayarnya ${rb(c)}. Rata-rata ${e > c ? 'untung' : 'rugi'} ${rb(Math.abs(e - c))} tiap main. ${e > c ? 'Ikut' : 'Jangan'}`],
    lain: `Cari peluang yang membuatnya impas: ${rb(c)} dari ${rb(a)}, sekitar ${des(Math.round(c / a * 1000) / 10)}%. Peluangmu ${p}%, ${p * a > c * 100 ? 'lebih besar' : p * a < c * 100 ? 'lebih kecil' : 'pas sama'}. Lotre dan judi dibuat supaya kamu selalu di bawah garis impas.`,
  }; },
  pastiUndi: ({ p, y, x }) => { const e = p * y / 100; return {
    tanya: `A: pasti dapat ${rb(x)}. B: ${p}% dapat ${rb(y)}, sisanya nol.`, cari: 'Mana yang rata-ratanya lebih besar', pilih: ['A', 'B', 'Sama'],
    arti: 'Ubah B jadi satu angka: rata-rata yang didapat kalau diulang banyak kali.',
    cara: [`B: ${p}% × ${rb(y)} = ${rb(e)}.`, `A: ${rb(x)}. ${LEBIH(x, e, 'A lebih besar', 'B lebih besar')}`],
    lain: `Kalau diulang 10 kali: A dapat ${rb(x * 10)}, B kira-kira ${rb(e * 10)}. Tapi rata-rata bukan segalanya. Kalau cuma sekali dan uangnya penting, memilih yang pasti juga masuk akal.`,
  }; },
  duaRoda: ({ p, a, q, b }) => ({
    tanya: `A: ${p}% dapat ${rb(a)}. B: ${q}% dapat ${rb(b)}. Kalau gagal, dapat nol.`, cari: 'Mana yang rata-ratanya lebih besar', pilih: ['A', 'B', 'Sama'],
    arti: 'A lebih sering menang, B hadiahnya lebih besar. Kalikan peluang dengan hadiahnya supaya bisa dibandingkan.',
    cara: [`A: ${p}% × ${rb(a)} = ${rb(p * a / 100)}. B: ${q}% × ${rb(b)} = ${rb(q * b / 100)}.`, LEBIH(p * a, q * b, 'A lebih besar', 'B lebih besar')],
    lain: `Bandingkan kelipatannya. Peluang A ${des(Math.round(p / q * 100) / 100)} kali peluang B. Hadiah B ${des(Math.round(b / a * 100) / 100)} kali hadiah A. ${p * a === q * b ? 'Kelipatannya sama, jadi seimbang.' : 'Yang kelipatannya lebih besar yang menang.'}`,
  }),
  batasMenang: ({ a, b }) => { const x = b * 100 / (a + b); return {
    tanya: `Tiap tebakan benar untung ${rb(a)}, tiap tebakan salah rugi ${rb(b)}.`, cari: 'Harus benar berapa persen supaya tidak rugi', isi: persen,
    arti: 'Impas artinya semua keuntungan habis dipakai menutup kerugian. Tidak harus benar 50%.',
    cara: [`Peluang impas = rugi ÷ (untung + rugi) = ${b} ÷ ${a + b}.`, `${b} ÷ ${a + b} × 100 = ${x}%`],
    lain: `Cek dengan 100 tebakan: benar ${x} kali untung ${rb(x * a)}, salah ${100 - x} kali rugi ${rb((100 - x) * b)}. Pas. ${a > b ? 'Sering salah pun masih aman, asal untungnya lebih besar dari ruginya.' : 'Sering benar pun bisa rugi, kalau sekali salah ruginya besar.'}`,
  }; },
  hargaDadu: ({ k }) => ({
    tanya: `Lempar satu dadu. Hadiahnya ${rb(k)} dikali angka yang keluar.`, cari: 'Bayar berapa supaya adil, tidak untung dan tidak rugi', isi: uang,
    arti: 'Harga adil sama dengan rata-rata yang didapat. Cari rata-rata angka dadunya dulu.',
    cara: ['Rata-rata dadu: (1 + 2 + 3 + 4 + 5 + 6) ÷ 6 = 3,5.', `3,5 × ${rb(k)} = ${isiUang(k * 7 / 2)}`],
    lain: `Pasangkan ujungnya: 1 dan 6, 2 dan 5, 3 dan 4. Tiap pasang rata-ratanya 3,5, jadi semuanya pasti 3,5. Kalau harganya lebih mahal dari ${rb(k * 7 / 2)}, kamu yang rugi.`,
  }),
  lemparUlang: ({ n }) => ({
    tanya: `Dadu ${n} sisi, angkanya 1 sampai ${n}. Kamu dapat uang sebesar angkanya. Boleh lempar ulang sekali, tapi hasil kedua harus diterima.`, cari: 'Lempar ulang kalau angkanya paling besar berapa', isi: [['1 sampai', '']],
    arti: 'Lempar ulang cuma masuk akal kalau rata-rata lemparan baru lebih besar dari angka di tanganmu.',
    cara: [`Rata-rata lemparan baru: (1 + ${n}) ÷ 2 = ${des((n + 1) / 2)}.`, `Angka di bawah ${des((n + 1) / 2)} sebaiknya diulang, jadi 1 sampai ${n / 2}`],
    lain: `Hak untuk mengulang itu ada harganya. Tanpa ulang rata-ratanya ${des((n + 1) / 2)}, dengan ulang jadi ${des((n + 1) / 2 + n / 8)}. Di bursa, hak memilih seperti ini namanya opsi.`,
  }),
  premi: ({ p, L, c, v }) => ({
    tanya: `Asuransi ${['HP', 'motor', 'toko'][v]}: bayar ${rb(c)} setahun. Peluang rusak ${p}%, dan gantinya ${rb(L)}.`, cari: 'Rata-rata perusahaan untung berapa dari satu orang', isi: uang,
    arti: 'Perusahaan menerima bayaran dari semua orang, tapi cuma mengganti sebagian kecil.',
    cara: [`Rata-rata ganti rugi: ${p}% × ${rb(L)} = ${rb(p * L / 100)}.`, `${rb(c)} − ${rb(p * L / 100)} = ${isiUang(c - p * L / 100)}`],
    lain: `Hitung untuk 100 orang: terima ${rb(100 * c)}, ganti ${p} orang × ${rb(L)} = ${rb(p * L)}. Selisihnya dibagi 100. Rata-rata kamu rugi sedikit, tapi terhindar dari rugi besar yang tidak sanggup kamu tanggung.`,
  }),

  /* Risiko */
  rugiUntung: ({ T, p, q }) => { const s = T * (100 - p) / 100, h = s * (100 + q) / 100; return {
    tanya: `Modal ${rb(T)}. Tahun pertama rugi ${p}%, tahun kedua untung ${q}%.`, cari: 'Modalmu sekarang', isi: uang,
    arti: `Untung ${q}% dihitung dari modal yang sudah berkurang, bukan dari modal awal.`,
    cara: [`Setelah rugi: ${rb(T)} × ${100 - p}% = ${rb(s)}.`, `Setelah untung: ${rb(s)} × ${100 + q}% = ${isiUang(h)}`],
    lain: `Kalikan pengalinya dulu: ${des((100 - p) / 100)} × ${des((100 + q) / 100)} = ${des((100 - p) * (100 + q) / 10000)}. Baru kali modalnya. Urutannya boleh dibalik, hasilnya sama.`,
  }; },
  balikModal: ({ T, p }) => ({
    tanya: `Modal ${rb(T)} turun ${p}%.`, cari: 'Harus naik berapa persen supaya balik modal', isi: persen,
    arti: `Jawabannya bukan ${p}%. Naiknya dihitung dari sisa yang lebih kecil.`,
    cara: [`Sisanya ${rb(T * (100 - p) / 100)}. Yang harus dikejar ${rb(T * p / 100)}.`, `${rb(T * p / 100)} ÷ ${rb(T * (100 - p) / 100)} × 100 = ${p * 100 / (100 - p)}%`],
    lain: `Lupakan modalnya, pakai 100. Sisa ${100 - p}, kurang ${p}. Jadi ${p}/${100 - p}. Rugi 10% cukup naik sekitar 11%, rugi 50% harus naik 100%. Makanya investor paling takut rugi besar.`,
  }),
  lipat72: ({ T, r, k }) => { const t = 72 / r; return {
    tanya: `Uang ${rb(T)} tumbuh ${r}% setahun, dan hasilnya ikut tumbuh. Pakai aturan 72.`, cari: `Kira-kira jadi berapa setelah ${t * k} tahun`, isi: [['Rp', 'juta']],
    arti: 'Aturan 72: 72 dibagi persen per tahun = kira-kira berapa tahun supaya uangnya jadi dua kali lipat.',
    cara: [`72 ÷ ${r} = ${t} tahun untuk lipat dua. Dalam ${t * k} tahun ada ${k} kali lipat dua.`, `${rb(T)}${' × 2'.repeat(k)} = ${rb(T * 2 ** k)}. Isi ${T * 2 ** k / 1000} juta`],
    lain: `Cek kasarnya dengan bunga biasa: ${r}% × ${t * k} tahun = tambah ${r * t * k}%. Dengan bunga berbunga tambahnya ${(2 ** k - 1) * 100}%. Selisihnya datang dari waktu.`,
  }; },
  kapan72: ({ T, r, k }) => ({
    tanya: `Uang ${rb(T)} tumbuh ${r}% setahun, dan hasilnya ikut tumbuh. Pakai aturan 72.`, cari: `Kira-kira berapa tahun sampai jadi ${rb(T * 2 ** k)}`, isi: [['', 'tahun']],
    arti: 'Hitung berapa kali uangnya harus berlipat dua, lalu kalikan dengan lama satu kali lipat.',
    cara: [`${rb(T)} ke ${rb(T * 2 ** k)} itu ${k} kali lipat dua. Sekali lipat butuh 72 ÷ ${r} = ${72 / r} tahun.`, `${k} × ${72 / r} = ${k * 72 / r} tahun`],
    lain: `Lihat dari sisi biaya: harga barang yang naik ${r}% setahun juga berlipat dua dalam ${72 / r} tahun. Uang yang didiamkan pelan-pelan kehilangan nilainya.`,
  }),
  ukuranPosisi: ({ M, r, h, s }) => ({
    tanya: `Modalmu ${rb(M)}. Sekali beli, kamu cuma mau rugi paling banyak ${r}%. Harga saham ${rb(h)}, dan kamu jual kalau turun ke ${rb(s)}.`, cari: 'Paling banyak beli berapa lembar', isi: [['', 'lembar']],
    arti: 'Mulai dari pertanyaan "kalau salah, rugi berapa?", bukan "kalau benar, untung berapa?".',
    cara: [`Batas rugi: ${r}% × ${rb(M)} = ${rb(M * r / 100)}. Rugi tiap lembar: ${rb(h - s)}.`, `${rb(M * r / 100)} ÷ ${rb(h - s)} = ${M * r / 100 / (h - s)} lembar`],
    lain: `Hitung mundur: ${M * r / 100 / (h - s)} lembar × rugi ${rb(h - s)} = ${rb(M * r / 100)}, pas ${r}% modal. Salah 10 kali berturut-turut pun modalmu masih sekitar ${Math.round((1 - r / 100) ** 10 * 100)}%.`,
  }),
  rasioUntung: ({ h, s, t }) => ({
    tanya: `Beli di ${rb(h)}. Kalau turun ke ${rb(s)}, kamu jual supaya ruginya berhenti. Kalau naik ke ${rb(t)}, kamu jual dan ambil untungnya.`, cari: 'Untungnya berapa kali lipat dari ruginya', isi: [['', 'kali']],
    arti: 'Bandingkan jarak ke atas dengan jarak ke bawah.',
    cara: [`Ke bawah: ${rb(h - s)}. Ke atas: ${rb(t - h)}.`, `${t - h} ÷ ${h - s} = ${(t - h) / (h - s)}`],
    lain: `Sambungkan ke peluang. Dengan untung ${(t - h) / (h - s)} kali rugi, kamu impas walau cuma benar 1 dari ${(t - h) / (h - s) + 1} kali.`,
  }),
  portofolio: ({ w, x, y }) => ({
    tanya: `${w}% uangmu di usaha A, hasilnya ${m(x)}%. Sisanya di usaha B, hasilnya ${m(y)}%.`, cari: 'Hasil gabungannya', isi: persen,
    arti: 'Ini rata-rata yang tidak seimbang. Yang porsinya lebih besar lebih berpengaruh.',
    cara: [`Anggap uangnya 100. A: ${w} × ${x}% = ${des(w * x / 100)}. B: ${100 - w} × ${mk(y)}% = ${m((100 - w) * y / 100).replace('.', ',')}.`, `Jumlahnya ${m((w * x + (100 - w) * y) / 100)}%`],
    lain: `Mulai dari B: ${m(y)}%. Beda A dan B ${x - y}%. Yang pindah ke A ${w}%, jadi tambah ${w}% × ${x - y}% = ${des(w * (x - y) / 100)}%. Hasilnya ${m((w * x + (100 - w) * y) / 100)}%.`,
  }),
  sebar: ({ T, n, p }) => { const a = T / n, s = a * (n - 1); return {
    tanya: `${rb(T)} dibagi rata ke ${n} usaha. Satu bangkrut total, sisanya untung ${p}%.`, cari: 'Uangmu sekarang', isi: uang,
    arti: 'Inilah gunanya menyebar: satu gagal tidak menghabiskan semuanya.',
    cara: [`Tiap usaha ${rb(a)}. Yang selamat ${n - 1}, jadi ${rb(s)}.`, `${rb(s)} × ${100 + p}% = ${isiUang(s * (100 + p) / 100)}`],
    lain: `Pakai persen saja: hilang ${100 / n}%, tersisa ${100 - 100 / n}%, lalu kali ${des((100 + p) / 100)} = ${des(Math.round((100 - 100 / n) * (100 + p)) / 100)}% dari modal awal. Kalau semuanya di satu usaha yang bangkrut, sisanya nol.`,
  }; },
  runtunRugi: ({ T, f, k }) => { const s = [T]; for (let i = 0; i < k; i++) s.push(Math.round(s[i] * (100 - f)) / 100); return {
    tanya: `Modal ${rb(T)}. Tiap main kamu pasang ${f}% dari uang yang tersisa, dan kalah ${k} kali berturut-turut.`, cari: 'Sisa modalmu', isi: uang,
    arti: `Tiap kalah, yang tersisa ${100 - f}% dari sebelumnya.`,
    cara: [`${s.slice(0, -1).map(rb).join(', lalu ')}. Tiap langkah dikali ${100 - f}%.`, `Setelah kalah ke-${k}: ${isiUang(s[k])}`],
    lain: `Kalah ${k} kali berturut-turut di permainan 50:50 itu tidak langka: peluangnya 1/${2 ** k}. ${f === 50 ? `Bertaruh setengah modal menyisakan cuma ${des(100 / 2 ** k)}%. Dengan 10%, masih ada ${Math.round(0.9 ** k * 100)}%.` : `Karena taruhannya kecil, masih ada ${des(Math.round(((100 - f) / 100) ** k * 1000) / 10)}%. Kalau setengah modal tiap kali, sisanya cuma ${des(100 / 2 ** k)}%.`}`,
  }; },
  biayaKecil: ({ u, n, b }) => ({
    tanya: `Sebulan kamu untung ${rb(u)} dari ${n} kali jual beli, belum dipotong biaya. Biayanya ${rb(b)} tiap jual beli.`, cari: 'Untung setelah dipotong biaya. Kalau rugi, pakai tanda minus', isi: uang,
    arti: 'Biaya kecil yang diulang sering bisa memakan semua untungnya.',
    cara: [`Total biaya: ${n} × ${rb(b)} = ${rb(n * b)}.`, `${rb(u)} − ${rb(n * b)} = ${isiUang(u - n * b)}`],
    lain: `Cari titik impasnya: untung sebelum biaya, per jual beli, ${rb(u)} ÷ ${n}, kira-kira ${rp(Math.round(u * 1000 / n))}. Biayanya ${rb(b)}. ${u > n * b ? 'Untungnya masih lebih besar, tapi tipis kalau terlalu sering.' : 'Biayanya lebih besar, jadi makin sering makin rugi.'}`,
  }),

  /* Soal akal */
  ayamKelinci: ({ h, k, v }) => { const b = (k - 2 * h) / 2, a = h - b, [A, B, H, K] = [['ayam', 'kelinci', 'kepala', 'kaki'], ['motor', 'mobil', 'kendaraan', 'roda']][v]; return {
    tanya: v ? `Di parkiran ada motor dan mobil. Semuanya ${h} kendaraan dan ${k} roda.` : `Ayam dan kelinci dalam satu kandang. Ada ${h} kepala dan ${k} kaki.`, cari: `Banyaknya ${A} dan ${B}`, isi: [[A, ''], [B, '']],
    arti: v ? 'Motor rodanya 2, mobil rodanya 4. Coba anggap semuanya motor dulu.' : 'Ini soal dari buku Sunzi di Tiongkok, umurnya sekitar 1.500 tahun. Coba anggap semuanya ayam dulu.',
    cara: [`Kalau semuanya ${A}: ${h} × 2 = ${2 * h} ${K}. Kurang ${k - 2 * h} dari yang ada.`, `Tiap ${B} menambah 2 ${K}: ${k - 2 * h} ÷ 2 = ${b} ${B}. Sisanya ${h} − ${b} = ${a} ${A}`],
    lain: v ? `Suruh semua kendaraan memakai setengah rodanya: ${k} ÷ 2 = ${k / 2}. Tiap motor 1, tiap mobil 2. Kelebihannya dari ${h}, yaitu ${b}, pasti mobil.` : `Suruh semua hewan mengangkat setengah kakinya: tinggal ${k / 2} kaki. Tiap ayam 1, tiap kelinci 2. Kelebihannya dari ${h} kepala, yaitu ${b}, pasti kelinci.`,
  }; },
  pikirAngka: ({ a, b, c, d }) => ({
    tanya: `Aku memikirkan satu angka. Kukali ${a}, kutambah ${b}, lalu kubagi ${c}. Hasilnya ${d}.`, cari: 'Angka yang kupikirkan',
    arti: 'Putar filmnya mundur. Mulai dari hasil akhir, lalu lakukan kebalikannya.',
    cara: [`${d} × ${c} = ${d * c}. Lalu ${d * c} − ${b} = ${d * c - b}.`, `${d * c - b} ÷ ${a} = ${(d * c - b) / a}`],
    lain: ((x, k) => `Tebak dulu, lalu betulkan. Coba 10: 10 × ${a} + ${b} = ${10 * a + b}, ${k ? `padahal harus ${d * c}. ${k < 0 ? 'Kelebihan' : 'Kurang'} ${Math.abs(k * a)}, dan ${Math.abs(k * a)} ÷ ${a} = ${Math.abs(k)}. Jadi 10 ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${x}` : `dan ${d * c} memang yang dicari. Tebakannya langsung pas`}.`)((d * c - b) / a, (d * c - b) / a - 10),
  }),
  raketBola: ({ S, d, v }) => { const [x, y] = [['Raket', 'bola'], ['Tas', 'gantungan'], ['Buku', 'pensil']][v], b = (S - d) / 2; return {
    tanya: `${x} dan ${y} harganya ${rb(S)} semuanya. ${x} lebih mahal ${rb(d)} dari ${y}.`, cari: `Harga ${y}`, isi: uang,
    arti: `Hati-hati, banyak orang langsung menjawab ${rb(S - d)}. Coba cek jawabanmu ke dua kalimat di soal.`,
    cara: [`Buang selisihnya: ${rb(S)} − ${rb(d)} = ${rb(S - d)}. Sekarang dua-duanya seharga ${y}.`, `${rb(S - d)} ÷ 2 = ${isiUang(b)}`],
    lain: `Cek tebakan cepat: kalau ${y} ${rb(S - d)}, ${x.toLowerCase()} ${rb(S)}, totalnya sudah ${rb(2 * S - d)}. Kelebihan. Biasakan mengecek jawaban yang datang terlalu cepat.`,
  }; },
  lalat: ({ D, a, b, f }) => { const t = D / (a + b); return {
    tanya: `Dua sepeda berjarak ${D} km saling mendekat, ${a} dan ${b} km/jam. Seekor burung terbang bolak-balik di antaranya, ${f} km/jam, sampai mereka bertemu.`, cari: 'Jarak yang ditempuh burung', isi: [['', 'km']],
    arti: 'Jangan ikuti burungnya bolak-balik. Tanya yang lebih gampang: burungnya terbang berapa lama?',
    cara: [`Tiap jam jaraknya berkurang ${a} + ${b} = ${a + b} km. Bertemu setelah ${D} ÷ ${a + b} = ${t} jam.`, `${f} × ${t} = ${f * t} km`],
    lain: `Lewat perbandingan: dalam waktu yang sama, dua sepeda menempuh ${a + b} km dan burungnya ${f} km. Jadi jaraknya ${D} × ${f} ÷ ${a + b} = ${f * t} km, tanpa mencari waktunya.`,
  }; },
  turnamen: ({ n, v }) => ({
    tanya: `${n} ${['pemain catur', 'tim futsal', 'pemain bulu tangkis'][v]} ikut lomba. Sekali kalah langsung pulang, sampai tersisa satu juara.`, cari: 'Ada berapa pertandingan semuanya',
    arti: 'Jangan gambar bagannya. Tanya: tiap pertandingan menghasilkan apa?',
    cara: ['Tiap pertandingan memulangkan tepat satu peserta.', `Yang harus pulang ${n} − 1 = ${n - 1}, jadi ${n - 1} pertandingan`],
    lain: `Hitung per babak: ${Math.floor(n / 2)} pertandingan di babak pertama, tersisa ${Math.ceil(n / 2)}, dan seterusnya. Jumlahnya tetap ${n - 1}. Melihat yang kalah jauh lebih cepat daripada mengikuti yang menang.`,
  }),
  sisaSunzi: ({ m: x, a, n, b }) => { let t = b; const l = [t]; while (t % x !== a) l.push(t += n); let u = a; while (u % n !== b) u += x; return {
    tanya: `Sekumpulan barang dibagi isi ${x}, sisanya ${a}. Kalau dibagi isi ${n}, sisanya ${b}.`, cari: 'Paling sedikit ada berapa barang',
    arti: 'Teka-teki ini juga dari buku Sunzi di Tiongkok. Sekarang idenya dipakai di ilmu sandi komputer.',
    cara: [`Tulis angka yang sisa ${b} kalau dibagi ${n}: ${l.slice(0, 3).join(', ')}, dan seterusnya, tiap kali tambah ${n}.`, `Berhenti di yang dibagi ${x} sisa ${a}: ${t}`],
    lain: `Jawabannya berulang tiap ${x} × ${n} = ${x * n}. Jadi ${t}, ${t + x * n}, dan ${t + 2 * x * n} semuanya cocok. Kalau ada syarat ketiga, cukup cek daftar ini.`,
  }; },
  lemariKaus: ({ k, n, v }) => ({
    tanya: v ? `Permen dalam toples ada ${k} rasa, tercampur. Kamu ambil tanpa melihat.` : `Lemari gelap berisi kaus kaki ${k} warna, tercampur. Kamu ambil tanpa melihat.`, cari: `Paling sedikit ambil berapa supaya PASTI ada ${n} yang ${v ? 'rasanya' : 'warnanya'} sama`,
    arti: 'Bayangkan nasib paling sial. Berapa lama kamu bisa mengambil tanpa berhasil?',
    cara: [`Paling sial: tiap ${v ? 'rasa' : 'warna'} sudah ada ${n - 1}, jadi ${k} × ${n - 1} = ${k * (n - 1)}.`, `Satu lagi pasti berhasil: ${k * (n - 1)} + 1 = ${k * (n - 1) + 1}`],
    lain: `Lihat sebagai ${k} laci. Kalau barangnya lebih banyak dari ${k} × ${n - 1}, pasti ada laci yang isinya ${n}. Banyaknya barang di ${v ? 'toples' : 'lemari'} tidak penting.`,
  }),
  digitAkhir: ({ a, n }) => { const s = [a % 10]; while ((s.at(-1) * a) % 10 !== s[0]) s.push((s.at(-1) * a) % 10); const L = s.length, i = n % L || L; return {
    tanya: pk(a, n), besar: true, cari: 'Angka satuannya (angka paling belakang)',
    arti: 'Angkanya terlalu besar untuk dihitung. Tapi satuannya punya pola yang berulang.',
    cara: [`Satuan ${a}, ${pk(a, 2)}, ${pk(a, 3)}, dan seterusnya: ${s.join(', ')}, lalu berulang tiap ${L}.`, `${n} ÷ ${L} sisa ${n % L}, jadi ambil yang ke-${i}: ${s[i - 1]}`],
    lain: L === 2 ? `Lihat ganjil genapnya saja: pangkat ganjil berakhir ${s[0]}, pangkat genap berakhir ${s[1]}.` : `${pk(a, 4)} berakhir ${s[3]}, dan ${s[3]} dikali dirinya sendiri tetap berakhir ${s[3]}. Jadi semua kelipatan 4 di pangkat boleh dibuang.`,
  }; },

  /* Lawan */
  ambilBatu: ({ n, k }) => { const h = n % (k + 1); return {
    tanya: `Ada ${n} batu. Kamu dan lawan bergantian ambil 1 sampai ${k} batu. Yang ambil batu terakhir menang. Kamu duluan.`, cari: 'Ambil berapa supaya pasti menang', isi: [['', 'batu']],
    arti: `Mundur dari akhir. Kalau lawan menghadapi ${k + 1} batu, dia pasti kalah: berapa pun yang dia ambil, kamu ambil sisanya.`,
    cara: [`Buat lawan selalu menghadapi kelipatan ${k + 1}. ${n} ÷ ${k + 1} sisa ${h}.`, `Ambil ${h}, tersisa ${n - h}`],
    lain: `Coba versi kecil dulu: ${k + 1} batu kalah, ${2 * (k + 1)} batu kalah. Polanya langsung kelihatan. Setelah itu, kalau lawan ambil x, kamu ambil ${k + 1} − x.`,
  }; },
  balapan: ({ N, c, k }) => { const h = c + (N - c) % (k + 1); return {
    tanya: `Kamu dan lawan bergantian menyebut angka, tiap giliran naik 1 sampai ${k}. Yang sampai di ${N} duluan menang. Lawan baru menyebut ${c}.`, cari: 'Kamu harus sebut angka berapa',
    arti: `Kalau kamu menyebut ${N - k - 1}, lawan tidak bisa sampai ${N}, dan sesudahnya kamu pasti bisa.`,
    cara: [`Angka kunci dihitung mundur dari ${N}, tiap kali kurangi ${k + 1}: ${[1, 2, 3].map((i) => N - i * (k + 1)).filter((x) => x > 0).join(', ') || N}, dan seterusnya.`, `Angka kunci pertama di atas ${c} adalah ${h}`],
    lain: `Lihat sisa jaraknya: ${N} − ${c} = ${N - c}. Dibagi ${k + 1} sisa ${h - c}. Tambahkan sisa itu: ${c} + ${h - c} = ${h}. Ini permainan ambil batu yang menyamar.`,
  }; },
  batuTerakhir: ({ n, k }) => { const h = (n - 1) % (k + 1); return {
    tanya: `Ada ${n} batu. Kamu dan lawan bergantian ambil 1 sampai ${k} batu. Yang ambil batu terakhir KALAH. Kamu duluan.`, cari: 'Ambil berapa supaya pasti menang', isi: [['', 'batu']],
    arti: 'Tujuannya terbalik: tinggalkan tepat 1 batu untuk lawan.',
    cara: [`Sisihkan satu batu beracun. Sekarang berebut ${n - 1} batu seperti biasa: ${n - 1} ÷ ${k + 1} sisa ${h}.`, `Ambil ${h}, tersisa ${n - h}`],
    lain: `Tulis keadaan yang membuat lawan kalah: 1, ${k + 2}, ${2 * k + 3}, dan seterusnya, tiap kali tambah ${k + 1}. Yang terdekat di bawah ${n} adalah ${n - h}. Mengubah soal baru jadi soal lama itu jurus paling berguna.`,
  }; },
  duaTumpuk: ({ a, b }) => ({
    tanya: `Ada dua tumpuk batu, isinya ${a} dan ${b}. Tiap giliran, pilih satu tumpuk lalu ambil sesukamu. Yang ambil batu terakhir menang. Kamu duluan.`, cari: `Ambil berapa dari tumpukan ${a}`, isi: [['', 'batu']],
    arti: 'Buat dua tumpukannya kembar. Setelah itu tiru saja semua gerakan lawan.',
    cara: [`Supaya sama, tumpukan ${a} harus jadi ${b}.`, `${a} − ${b} = ${a - b}`],
    lain: `Coba dari yang paling kecil: 1 dan 1, yang jalan duluan kalah. 2 dan 2 juga kalah. Kembar selalu buruk untuk yang mendapat giliran, jadi berikan ke lawan.`,
  }),
  potongCokelat: ({ a, b }) => ({
    tanya: `Cokelat ${a} × ${b} kotak mau dipatahkan sampai lepas satu-satu. Tiap kali cuma boleh mematahkan satu potong.`, cari: 'Paling sedikit berapa kali patah',
    arti: 'Coba beberapa urutan. Kenapa hasilnya selalu sama?',
    cara: [`Tiap patahan menambah tepat satu keping. Awalnya 1, akhirnya ${a} × ${b} = ${a * b}.`, `${a * b} − 1 = ${a * b - 1}`],
    lain: `Per baris: ${a - 1} patahan untuk memisah ${a} baris, lalu tiap baris ${b - 1} patahan. ${a - 1} + ${a} × ${b - 1} = ${a * b - 1}. Semua strategi berakhir sama, jadi tidak perlu mencari yang terbaik.`,
  }),
  hargaJual: ({ m: d, h, n, v }) => { const u = h.map((x, i) => (x - d) * n[i]), i = u.indexOf(Math.max(...u)), o = h.map((x, j) => x * n[j]), q = o.indexOf(Math.max(...o)); return {
    tanya: `Modal satu ${['roti', 'jus', 'stiker'][v]} ${rb(d)}. ${h.map((x, j) => `Harga ${rb(x)} laku ${n[j]}`).join('. ')}.`, cari: 'Harga yang untungnya paling besar', pilih: h.map(rb),
    arti: 'Murah laku banyak, mahal untungnya besar. Yang dicari hasil kalinya: untung per barang × banyak yang laku.',
    cara: [`Untung per barang: ${h.map((x) => rb(x - d)).join(', ')}.`, `Totalnya: ${u.map(rb).join(', ')}. Paling besar di harga ${rb(h[i])}`],
    lain: q === i ? `Cek lewat selisih. Dari ${rb(h[0])} ke ${rb(h[1])}, pembeli hilang ${n[0] - n[1]}, tapi tiap sisa pembeli memberi ${rb(h[1] - h[0])} lebih. Untungnya ${u[1] > u[0] ? 'naik' : 'turun'}.` : `Jangan tertipu uang masuk. Harga ${rb(h[q])} uang masuknya paling besar, ${rb(o[q])}, tapi modalnya juga. Untung yang tersisa cuma ${rb(u[q])}.`,
  }; },
  pasangHarga: ({ b, s, n, m: j, h }) => { const a = j * (s - b), c = (n - j) * (h - b); return {
    tanya: `Kamu beli ${n} barang, satunya ${rb(b)}. Yang ${j} sudah laku ${rb(s)} per barang. Harga sisanya sekarang ${h > b ? '' : 'cuma '}${rb(h)} per barang.`, cari: 'Untung semuanya. Kalau rugi, pakai tanda minus', isi: uang,
    arti: 'Untung dari yang terjual, lalu tambah untung atau rugi dari barang yang masih di tangan.',
    cara: [`Terjual: ${j} × ${rb(s - b)} = ${rb(a)}. Sisa ${n - j} barang: ${n - j} × ${rb(h - b)} = ${rb(c)}.`, `${rb(a)} ${c < 0 ? '−' : '+'} ${rb(Math.abs(c))} = ${isiUang(a + c)}`],
    lain: `Lewat uang keluar dan masuk: keluar ${rb(n * b)}, masuk ${rb(j * s)}, barang sisa senilai ${rb((n - j) * h)}. ${h < b ? 'Risikonya ada di barang yang belum terjual, makanya perantara tidak suka menimbun.' : 'Kali ini barang sisanya naik, tapi itu nasib, bukan keahlian.'}`,
  }; },
  bedaPasar: ({ A, B, n, o }) => ({
    tanya: `Harga sekarung jagung di pasar A ${rb(A)}, di pasar B ${rb(B)}. Kamu beli ${n} karung di A, lalu jual di B. Ongkos angkut semuanya ${rb(o)}.`, cari: 'Untungnya. Kalau rugi, pakai tanda minus', isi: uang,
    arti: 'Beda harga di dua tempat itu peluang untung, asal ongkosnya tidak lebih besar.',
    cara: [`Selisih per karung ${rb(B - A)}. Untuk ${n} karung: ${rb(n * (B - A))}.`, `${rb(n * (B - A))} − ${rb(o)} = ${isiUang(n * (B - A) - o)}`],
    lain: `Cari batasnya: ongkos ${rb(o)} dibagi ${rb(B - A)} per karung, butuh paling sedikit ${Math.ceil(o / (B - A))} karung supaya tidak rugi. Di bursa ini namanya arbitrase, dan celahnya cepat hilang karena semua orang mencarinya.`,
  }),
});
