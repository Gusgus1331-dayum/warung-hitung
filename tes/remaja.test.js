import test from 'node:test';
import assert from 'node:assert/strict';
import '../js/sd.js';
import '../js/sma.js';
import '../js/bursa.js';
import '../js/olim.js';
import '../js/teks-sd.js';
import '../js/teks-sma.js';
import '../js/teks-bursa.js';
import '../js/teks-olim.js';
import { BUAT, buatRemaja, soalSegar, susunCampur, SOAL_CAMPUR, sidik, awal, selesai, bolehHitung, kerjakan, gabung, jarak, pilihanSisi, keduaSisi } from '../js/remaja.js';
import { buatJalur, panjangJalur } from '../js/jalur.js';
import { SOAL, TOPIK_NAMA, LEVEL_TOPIK, R, tulisUrut } from '../js/teks-remaja.js';
import { JALUR, TOPIK_ID, olimpiade } from '../js/level.js';

// Jawaban dihitung ulang dari angka di soal, terpisah dari pembuatnya.
const akar = (n) => Math.sqrt(n);
const rata = (x) => x.reduce((a, b) => a + b) / x.length;
const fpb = (a, b) => (b ? fpb(b, a % b) : a);
const ringkas = (a, b) => [a / fpb(a, b), b / fpb(a, b)];
const cariX = (cocok) => Array.from({ length: 41 }, (_, i) => i - 20).filter(cocok);
const pilihan = (n, k) => (k === 0 ? 1 : (pilihan(n - 1, k - 1) * n) / k);
const jejak = (n, k) => (k === 0 ? 1 : n * jejak(n - 1, k - 1));
const deret = (n, f) => Array.from({ length: n }, (_, i) => f(i)).reduce((a, b) => a + b);
const sinus = (d) => Math.sin((d * Math.PI) / 180), cosinus = (d) => Math.cos((d * Math.PI) / 180);
// Bursa dihitung dengan mendaftar atau memainkan semua kemungkinan.
const terbesar = (x) => { const i = x.indexOf(Math.max(...x)); assert.equal(x.filter((y) => y === x[i]).length, 1); return i; };
const lebih = (a, b) => (Math.abs(a - b) < 1e-9 ? 2 : a > b ? 0 : 1);
// Semua langkah menang di permainan ambil batu, dicari dari keadaan paling kecil. akhir = nilai saat batunya habis.
const langkahMenang = (n, k, akhir) => { const w = [akhir]; for (let i = 1; i <= n; i++) w[i] = Array.from({ length: Math.min(i, k) }, (_, j) => w[i - j - 1]).some((x) => !x); return Array.from({ length: Math.min(n, k) }, (_, j) => j + 1).filter((x) => !w[n - x]); };
const duaTumpukMenang = []; // [a][b] = yang mendapat giliran menang
for (let a = 0; a <= 50; a++) { duaTumpukMenang[a] = []; for (let b = 0; b <= 50; b++) duaTumpukMenang[a][b] = duaTumpukMenang.slice(0, a).some((w) => !w[b]) || duaTumpukMenang[a].some((w) => !w); }
const cariBulat = (maks, cocok) => Array.from({ length: maks }, (_, i) => i + 1).filter(cocok);
// Olimpiade: semua dihitung ulang dengan mendaftar, menjalankan ceritanya, atau mencoba semua strategi. Hasilnya diingat supaya tidak diulang.
const ingat = (f) => { const h = new Map(); return ({ v, ...p }) => { const k = JSON.stringify(p); if (!h.has(k)) h.set(k, f(p)); return h.get(k); }; };
const susunan = (n) => (n ? susunan(n - 1).flatMap((s) => Array.from({ length: n }, (_, i) => [...s.slice(0, i), n - 1, ...s.slice(i)])) : [[]]);
const rute = (a, b) => (a && b ? rute(a - 1, b) + rute(a, b - 1) : 1);
const perPapan = (a, b, sah) => deret(a, (x) => deret(b, (y) => deret(a - x, (w) => deret(b - y, (h) => +sah(w, h)))));
const timbangan = [0, 0]; for (let n = 2; n <= 2200; n++) { let t = Infinity; for (let k = 1; 2 * k <= n; k++) t = Math.min(t, 1 + Math.max(timbangan[k], timbangan[n - 2 * k])); timbangan[n] = t; }
const telur = [0]; for (let n = 1; n <= 520; n++) telur[n] = 1 + Math.min(...Array.from({ length: n }, (_, k) => Math.max(k, telur[n - k - 1])));
const seberang = ingat(({ a, b, c, d }) => {
  const w = [a, b, c, d], jauh = { '15,0': 0 }, sudah = new Set(); // bit = yang masih di sisi awal, lalu letak senternya
  for (;;) {
    const kini = Object.keys(jauh).filter((k) => !sudah.has(k)).reduce((x, y) => (jauh[y] < jauh[x] ? y : x)), [sisi, sen] = kini.split(',').map(Number);
    if (!sisi) return [jauh[kini]];
    sudah.add(kini);
    const di = [0, 1, 2, 3].filter((i) => ((sisi >> i) & 1) !== sen);
    for (const i of di) for (const j of di) { const k = `${sisi ^ (1 << i) ^ (i === j ? 0 : 1 << j)},${1 - sen}`, t = jauh[kini] + Math.max(w[i], w[j]); if (!(jauh[k] <= t)) jauh[k] = t; }
  }
});
const HITUNG = {
  banyakFaktor: ({ n }) => [cariBulat(n, (x) => n % x === 0).length], nolBelakang: ingat(({ n }) => { let f = 1n; for (let i = 2n; i <= n; i++) f *= i; return [String(f).match(/0*$/)[0].length]; }), sisaPangkat: (p) => [Number(BigInt(p.a) ** BigInt(p.n) % BigInt(p.m))],
  duaDigit: ({ n }) => Array.from({ length: 100 }, (_, z) => z).filter((z) => (n * 100 + z) % 99 === 0), bedaKuadrat: ingat(({ p }) => { const h = cariBulat(p, (y) => Number.isInteger(akar(p + y * y))); assert.equal(h.length, 1); return [akar(p + h[0] ** 2), h[0]]; }),
  persegiPapan: ingat(({ n }) => [perPapan(n, n, (w, h) => w === h)]), panjangPapan: ingat(({ a, b }) => [perPapan(a, b, () => true)]), jalanKotak: ingat(({ a, b }) => [rute(a, b)]), jalanMampir: (p) => [rute(p.c, p.d) * rute(p.a - p.c, p.b - p.d)],
  bukanKelipatan: ({ a, b, n }) => [cariBulat(n, (x) => x % a && x % b).length], selaluDekat: ingat(({ n, k }) => [susunan(n).filter((s) => { const t = s.flatMap((x, i) => (x < k ? [i] : [])); return t.at(-1) - t[0] === k - 1; }).length]), tidakDekat: ingat(({ n }) => [susunan(n).filter((s) => Math.abs(s.indexOf(0) - s.indexOf(1)) > 1).length]),
  naikTangga: ingat(({ n }) => { const f = (x) => (x < 2 ? 1 : f(x - 1) + f(x - 2)); return [f(n)]; }), bagiPermen: ingat(({ n, k }) => { const f = (x, y) => (y === 1 ? +(x > 0) : deret(x, (i) => (i ? f(x - i, y - 1) : 0))); return [f(n, k)]; }),
  sudutSegi: ({ n }) => { const t = (i) => [cosinus((360 * i) / n), sinus((360 * i) / n)], [a, b, c] = [0, 1, 2].map(t), u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; return [Math.round((Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180e6) / Math.PI) / 1e6]; }, segiSudut: ({ e }) => cariBulat(200, (n) => Math.abs(((n - 2) * 180) / n - (180 - e)) < 1e-9),
  diagonal: ({ n }) => [deret(n, (i) => deret(n, (j) => +(j > i + 1 && !(i === 0 && j === n - 1))))], dariDiagonal: ({ d }) => cariBulat(100, (n) => n > 3 && HITUNG.diagonal({ n })[0] === d), sudutJam: ({ j, m }) => { const t = (j % 12) * 60 + m, x = Math.abs(t / 2 - (t * 6) % 360); return [Math.min(x, 360 - x)]; },
  kubusCat: ingat(({ n, j }) => { const h = [0, 0, 0, 0], tepi = (i) => (i === 0) + (i === n - 1); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) h[tepi(a) + tepi(b) + tepi(c)]++; return [j === 3 ? h[1] + h[2] + h[3] : h[j]]; }), tinggiSiku: ({ a, c }) => [akar(a * a - (a * a / c) ** 2)], lingkaranDalam: ({ a, b, c }) => [(a * b) / (a + b + c)],
  siputSumur: ({ h, u, d }) => { let x = 0, n = 1; while ((x += u) < h) { x -= d; n++; } return [n]; }, beruntun: ({ k, s }) => cariBulat(s, (x) => deret(k, (i) => x - i) === s), seribuPintu: ingat(({ n }) => { const p = Array(n + 1).fill(false); for (let i = 1; i <= n; i++) for (let j = i; j <= n; j += i) p[j] = !p[j]; return [p.filter(Boolean).length]; }),
  koinRingan: ({ n }) => [timbangan[n]], koinSebanyak: ({ k }) => [timbangan.findLastIndex((t) => t <= k)], jembatan: seberang, duaTelur: ({ n }) => [telur[n]], telurSetinggi: ({ t }) => [telur.findLastIndex((x) => x <= t)],
  kaliLima: (p) => [p.a * p.k], kaliSebelas: (p) => [p.a * 11], kaliDekat: (p) => [p.a * (p.B + p.d)], kurangBulat: (p) => [p.B - p.n], kuadratLima: (p) => [(p.a * 10 + 5) ** 2], kembarTengah: (p) => [(p.m - p.d) * (p.m + p.d)], selisihKuadrat: (p) => [(p.a - p.b) * (p.a + p.b)], balikPersen: (p) => [(p.T / 100) * p.p], persenPecah: (p) => [(p.T / 100) * p.p],
  tebakKali: (p) => [terbesar(p.o.map((x) => -Math.abs(Math.log(x / (p.a * p.b)))))], fermi: (p) => [(p.n * p.x * p.h) / 1000],
  hujan: (p) => [p.p + p.q - (p.p * p.q) / 100], minimalSatu: ({ k, n }) => { let m = 0; for (let i = 0; i < k ** n; i++) m += Array.from({ length: n }, (_, j) => Math.floor(i / k ** j) % k).includes(0); return ringkas(m, k ** n); }, duaDadu: ({ j, s }) => { let n = 0; for (let i = 0; i < 36; i++) { const t = (i % 6) + Math.floor(i / 6) + 2; n += { pas: t === s, min: t >= s, maks: t <= s }[j]; } return [n]; }, duaSukses: (p) => [(p.p / 100) * p.q],
  tesPositif: (p) => { const a = (p.s / 100) * p.k; return [a, a + ((1000 - p.s) / 100) * p.f]; }, bersyarat: (p) => ringkas(p.c, p.a), tepatSatu: (p) => [p.p + p.q - (2 * p.p * p.q) / 100],
  bedaWarna: ({ a, b }) => { let x = 0, n = 0; for (let i = 0; i < a + b; i++) for (let j = 0; j < i; j++) { n++; x += i < a !== j < a; } return ringkas(x, n); },
  bagiHadiah: ({ a, b, T }) => { const f = (x, y) => (!x ? 1 : !y ? 0 : (f(x - 1, y) + f(x, y - 1)) / 2); return [T * f(a, b)]; }, pintu: ({ n }) => { let m = 0; for (let hadiah = 0; hadiah < n; hadiah++) { const sisa = hadiah || 1; m += sisa === hadiah; } return ringkas(m, n); },
  rataMain: (p) => [rata(Array.from({ length: 10 }, (_, i) => (i < p.p / 10 ? p.a : p.b)))], ikutTidak: (p) => [lebih((p.p * p.a) / 100, p.c)], pastiUndi: (p) => [lebih(p.x, (p.p * p.y) / 100)], duaRoda: (p) => [lebih((p.p * p.a) / 100, (p.q * p.b) / 100)],
  batasMenang: (p) => cariBulat(99, (x) => x * p.a === (100 - x) * p.b), hargaDadu: (p) => [rata([1, 2, 3, 4, 5, 6].map((x) => x * p.k))],
  lemparUlang: ({ n }) => [terbesar(Array.from({ length: n + 1 }, (_, b) => rata(Array.from({ length: n }, (_, i) => (i < b ? (n + 1) / 2 : i + 1)))))], premi: (p) => [p.c - (p.L / 100) * p.p],
  rugiUntung: (p) => { const s = p.T - (p.T / 100) * p.p; return [s + (s / 100) * p.q]; }, balikModal: (p) => [(p.T / (p.T - (p.T / 100) * p.p) - 1) * 100], lipat72: (p) => [(p.T / 1000) * 2 ** p.k], kapan72: (p) => [(72 / p.r) * p.k],
  ukuranPosisi: (p) => { const n = ((p.M / 100) * p.r) / (p.h - p.s); assert.ok(n >= 1 && n * p.h <= p.M); return [n]; }, rasioUntung: (p) => [(p.t - p.h) / (p.h - p.s)], portofolio: (p) => [(p.w / 100) * p.x + (1 - p.w / 100) * p.y], sebar: (p) => { const a = p.T / p.n; return [deret(p.n - 1, () => a + (a / 100) * p.p)]; },
  runtunRugi: (p) => { let x = p.T; for (let i = 0; i < p.k; i++) x -= (x / 100) * p.f; return [x]; }, biayaKecil: (p) => [p.u - deret(p.n, () => p.b)],
  ayamKelinci: (p) => { const a = cariBulat(p.h, (x) => 2 * x + 4 * (p.h - x) === p.k); return [...a, p.h - a[0]]; }, pikirAngka: (p) => cariBulat(200, (x) => (x * p.a + p.b) / p.c === p.d), raketBola: (p) => cariBulat(p.S, (x) => x + x + p.d === p.S), lalat: (p) => [(p.D / (p.a + p.b)) * p.f],
  turnamen: ({ n }) => { let t = 0; while (n > 1) { t += Math.floor(n / 2); n = Math.ceil(n / 2); } return [t]; }, sisaSunzi: (p) => cariBulat(p.m * p.n, (x) => x % p.m === p.a && x % p.n === p.b), lemariKaus: (p) => { const isi = Array(p.k).fill(0); let n = 1; for (let i; (i = isi.findIndex((x) => x < p.n - 1)) >= 0; n++) isi[i]++; return [n]; }, digitAkhir: (p) => [Number(BigInt(p.a) ** BigInt(p.n) % 10n)],
  ambilBatu: (p) => langkahMenang(p.n, p.k, false), batuTerakhir: (p) => langkahMenang(p.n, p.k, true), balapan: (p) => langkahMenang(p.N - p.c, p.k, false).map((x) => p.c + x),
  duaTumpuk: (p) => cariBulat(p.a, (x) => !duaTumpukMenang[p.a - x][p.b]), potongCokelat: ({ a, b }) => { const f = (x, y) => (x * y === 1 ? 0 : x > 1 ? 1 + f(1, y) + f(x - 1, y) : 1 + f(1, y - 1)); return [f(a, b)]; }, hargaJual: (p) => [terbesar(p.h.map((h, i) => h * p.n[i] - p.m * p.n[i]))],
  pasangHarga: (p) => [p.m * p.s + (p.n - p.m) * p.h - p.n * p.b], bedaPasar: (p) => [p.n * p.B - p.n * p.A - p.o],
  kali: (p) => [p.a * p.b], bagi: (p) => [p.a / p.b], kaliKosong: (p) => [p.h / p.a], kaliNol: (p) => [p.a * p.m * (p.b * p.n)], bagiNol: (p) => [p.a / p.b], kaliBelah: (p) => [p.a * p.b], kaliDua: (p) => [p.a * p.b], bagiBesar: (p) => [p.a / p.b], bagiSisa: (p) => [(p.a - (p.a % p.b)) / p.b, p.a % p.b], kemasan: (p) => [(p.n - (p.n % p.k)) / p.k + 1],
  kpk: ({ a, b }) => { let n = b; while (n % a) n += b; return [n]; }, lampu: (p) => HITUNG.kpk(p), fpb: ({ a, b }) => { let n = a; while (a % n || b % n) n--; return [n]; }, bingkisan: (p) => HITUNG.fpb(p),
  warnai: (p) => [p.p], bacaPecahan: (p) => [p.k, p.n], sisaPizza: (p) => [p.n - p.k], senilai: (p) => [(p.p / p.q) * (p.q * p.m)], sederhana: (p) => ringkas(p.a, p.b), samakan: (p) => [(p.p / p.q) * p.k, (p.s / p.t) * p.k], tambahPecahan: (p) => [(p.p / p.q + p.s / p.t) * p.k], kurangPecahan: (p) => [(p.p / p.q - p.s / p.t) * p.k], bagian: (p) => [(p.p / p.q) * p.T], kaliPecahan: (p) => ringkas(p.p * p.s, p.q * p.t), campuran: (p) => [(p.a + p.p / p.q) * p.q], bungkus: (p) => [p.n / (1 / p.q)],
  perSepuluh: (p) => [p.n], desimalHitung: (p) => { const h = Math.round((p.op === '+' ? p.a / 10 + p.b / 10 : p.a / 10 - p.b / 10) * 10); return [(h - (h % 10)) / 10, h % 10]; }, ubahSatuan: (p) => [(p.n / 10) * [1000, 1000, 100, 1000, 10][p.u]], pisahSatuan: (p) => [p.a, p.b], desimalPersen: (p) => [p.n], pecahanPersen: (p) => [(p.p / p.q) * 100], kaliDesimal: (p) => [(p.a / 10) * p.b], hargaKilo: (p) => [(p.a / 10) * p.h],
  bacaJam: (p) => [p.j, p.m], menitLagi: (p) => [60 - p.m], berapaLama: (p) => [p.J * 60 + p.M - p.j * 60 - p.m], selesaiJam: (p) => { const t = p.j * 60 + p.m + p.n; return [(t - (t % 60)) / 60, t % 60]; }, mulaiJam: (p) => { const t = p.J * 60 + p.M - p.n; return [(t - (t % 60)) / 60, t % 60]; }, jamKeMenit: (p) => [p.j * 60 + p.m], menitKeJam: (p) => [(p.n - (p.n % 60)) / 60, p.n % 60], mingguKeHari: (p) => [p.a * 7 + p.b], jarakTempuh: (p) => [p.k * p.t], lamaJalan: (p) => [p.s / p.k], kecepatan: (p) => [p.s / p.t],
  luasPersegi: (p) => [p.p * p.l], kelilingPersegi: (p) => [p.p + p.l + p.p + p.l], sisiDariLuas: (p) => [p.L / p.p], sisiDariKeliling: (p) => [(p.K - 2 * p.p) / 2], luasSegitiga: (p) => [(p.a * p.b) / 2], luasJajar: (p) => [p.a * p.t], luasL: (p) => [p.p * (p.l - p.b) + (p.p - p.a) * p.b], kelilingL: (p) => [p.p + p.l + (p.p - p.a) + p.b + p.a + (p.l - p.b)], volume: (p) => [p.p * p.l * p.t], tinggiBalok: (p) => [p.V / (p.p * p.l)], akuarium: (p) => [(p.p * p.l * p.t) / 1000],
  kembalian: (p) => [p.B - p.h], uangKurang: (p) => [p.h - p.a], totalBelanja: (p) => [p.a * p.x + p.b * p.y], hargaSatuan: (p) => [p.T / p.n], hargaLain: (p) => [(p.T / p.n) * p.k], untungTotal: (p) => [p.n * p.j - p.n * p.b], hargaDiskon: (p) => [p.T - (p.T / 100) * p.p], nabung: (p) => { let n = 0; while (p.a + n * p.s < p.T) n++; return [n]; },
  bungaBulan: (p) => [((p.T * p.p) / 100 / 12) * p.n], bungaTahun: (p) => [p.T + ((p.T * p.p) / 100) * p.n], cicilan: (p) => [p.n * p.c - p.h], paylater: (p) => [((p.h * p.b) / 100) * p.n], mahalPersen: (p) => [((p.n * p.c) / p.h - 1) * 100], diskonGanda: (p) => { const x = p.T - (p.T * p.p) / 100; return [x - (x * p.q) / 100]; }, diskonSetara: (p) => [100 - (100 - p.p) * (1 - p.q / 100)], patungan: (p) => [(p.T + p.T / 10) / p.n], anggaran: (p) => [(p.G / 100) * p.b], lembur: (p) => [p.G + p.n * p.j], sisaGaji: (p) => [p.G - p.k - p.m * 30], majemuk: (p) => { let t = p.T; for (let i = 0; i < p.n; i++) t += (t * p.p) / 100; return [t]; }, susut: (p) => { let t = p.T; for (let i = 0; i < p.n; i++) t -= (t * p.p) / 100; return [t]; },
  nilaiKuadrat: (p) => [p.a * p.x ** 2 + p.b * p.x + p.c], cariMasukan: (p) => cariX((x) => p.a * x + p.b === p.h), komposisi: (p) => [p.a * (p.c * p.x + p.d) + p.b], rumusKomposisi: (p) => { const f = (x) => p.a * (p.c * x + p.d) + p.b; return [f(1) - f(0), f(0)]; }, invers: (p) => cariX((x) => p.a * x + p.b === p.h), akarKuadrat: (p) => cariX((x) => x * x + p.b * x + p.c === 0), akarFaktor: (p) => cariX((x) => x * x + p.b * x + p.c === 0 && (x - p.p) * (x - p.q) === 0), puncak: (p) => { const f = (x) => x * x + p.b * x + p.c, x = cariX((n) => f(n) < f(n + 1) && f(n) < f(n - 1))[0]; return [x, f(x)]; }, puncakBola: (p) => { const f = (x) => -x * x + p.b * x + p.c, x = cariX((n) => f(n) > f(n + 1) && f(n) > f(n - 1))[0]; return [x, f(x)]; }, diskriminan: (p) => [p.b ** 2 - 4 * p.a * p.c], jumlahAkar: (p) => [-p.b / p.a, p.c / p.a],
  pangkatKali: (p) => [Math.log(p.a ** p.m * p.a ** p.n) / Math.log(p.a)], pangkatBagi: (p) => [Math.log(p.a ** p.m / p.a ** p.n) / Math.log(p.a)], pangkatPangkat: (p) => [Math.log((p.a ** p.m) ** p.n) / Math.log(p.a)], nilaiPangkat: (p) => [p.a ** p.n], pangkatNegatif: (p) => [1 / p.a ** -p.n], pangkatTambah: (p) => [p.a ** p.n + p.b ** 2], akarSederhana: ({ n }) => { let a = 10; while (n % (a * a)) a--; return [a, n / a / a]; }, akarKali: (p) => [akar(p.a) * akar(p.b)], akarTambah: (p) => [(p.a * akar(p.c) + p.b * akar(p.c)) / akar(p.c)], log: (p) => [Math.log(p.a ** p.n) / Math.log(p.a)], logBalik: (p) => [p.a ** p.n], logTambah: (p) => [Math.log(p.a ** p.m * p.a ** p.n) / Math.log(p.a)], persamaanPangkat: (p) => cariX((x) => Math.abs(p.a ** (x + p.b) - p.a ** p.n) < 1e-9), persamaanLog: (p) => [p.a ** p.n - p.b],
  lanjutBeda: (p) => [p.a + p.b * 4, p.a + p.b * 5], lanjutRasio: (p) => [p.a * p.k * p.k * p.k * p.k], sukuKe: (p) => [deret(p.n, (i) => (i ? p.b : p.a))], cariBeda: (p) => [(p.y - p.x) / (p.n - p.m)], jumlahSuku: (p) => [deret(p.n, (i) => p.a + i * p.b)], kursi: (p) => [deret(p.n, (i) => p.a + i * p.b)], sukuRasio: (p) => [p.a * p.k ** (p.n - 1)], jumlahRasio: (p) => [deret(p.n, (i) => p.a * p.k ** i)], bakteri: (p) => [p.a * p.k ** p.n], nabungNaik: (p) => [deret(p.n, (i) => p.a + i * p.b)], takHingga: (p) => [Math.round(deret(200, (i) => p.a / p.q ** i) * 1e6) / 1e6],
  perbandingan: (p) => ringkas(...[[p.a, akar(p.a ** 2 + p.b ** 2)], [p.b, akar(p.a ** 2 + p.b ** 2)], [p.a, p.b]][p.f]), sudutIstimewa: ({ j, s }) => [[s * sinus(30), s * cosinus(60), s * (sinus(45) / cosinus(45)), s / sinus(30)][j]], cariSisiTrig: (p) => [(p.x / p.y) * p.s], kuadran: ({ k, s }) => Array.from({ length: 89 }, (_, i) => i + 1).filter((x) => Math.abs([sinus(s) - sinus(x), cosinus(s) + cosinus(x), sinus(s) + sinus(x), sinus(s) / cosinus(s) - sinus(x) / cosinus(x), cosinus(s) - cosinus(x), sinus(s) - cosinus(x)][k]) < 1e-9), luasSinus: (p) => [0.5 * p.a * p.b * sinus(30)], cosinus: (p) => [akar(p.a ** 2 + p.b ** 2 - 2 * p.a * p.b * cosinus(60))], menara: (p) => [p.s * (sinus(45) / cosinus(45)) + p.t],
  caraKali: (p) => [p.a * p.b * p.c], jalanDua: (p) => [p.a * p.b + p.c * p.d], permutasi: (p) => [jejak(p.n, p.k)], pengurus: (p) => [p.a * jejak(p.b, 2)], sandi: (p) => [p.n ** p.k], kombinasi: (p) => [pilihan(p.n, p.k)], timCampur: (p) => [pilihan(p.a, p.m) * pilihan(p.b, p.n)], jabatTangan: (p) => [deret(p.n, (i) => i)], peluangBola: (p) => ringkas(p.a, p.a + p.b), peluangDuaBola: ({ a, b }) => { let n = 0, k = 0; for (let i = 0; i < a + b; i++) for (let j = 0; j < a + b; j++) if (i !== j) { k++; if (i < a && j < a) n++; } return ringkas(n, k); }, kuartil: ({ x }) => [1, 5].map((i) => x.find((y) => x.filter((z) => z < y).length === i)), rataTabel: ({ x, f }) => [rata(x.flatMap((n, i) => Array(f[i]).fill(n)))], ragam: ({ x }) => [rata(x.map((n) => (n - rata(x)) ** 2))],
  naikTurun: (p) => [p.a + p.b], mundur: (p) => [p.h - p.b], kurangNegatif: (p) => [p.a - -p.b], tambahNegatif: (p) => [p.a + -p.b], tanda: (p) => [p.op === '×' ? p.a * p.b : p.a / p.b], tandaTiga: (p) => [p.a * p.b * p.c], beda: (p) => [p.a - p.b], duaKurang: (p) => [p.a - p.b], isiKosong: (p) => [p.h - p.a], tigaCampur: (p) => [p.a + p.b - p.c],
  persen: (p) => [(p.T / 100) * p.p], persenIsi: (p) => [(p.T / 100) * p.p], berapaPersen: (p) => [(p.S / p.T) * 100], diskon: (p) => [p.T - (p.T / 100) * p.p], naikPersen: (p) => [p.T + (p.T / 100) * p.p], rasio: (p) => [((p.a + p.b) * p.k * p.a) / (p.a + p.b)], bagiUang: (p) => [((p.a + p.b) * p.k * p.a) / (p.a + p.b)], skala: (p) => [p.v ? (p.k * p.n) / p.k : p.n * p.k], hargaAwal: (p) => [(p.S / (100 - p.p)) * 100], untung: (p) => [((p.S - p.T) / p.T) * 100],
  gantiX: (p) => [p.a * p.x + p.b], gantiKurung: (p) => [p.a * (p.x + p.b)], gantiKuadrat: (p) => [p.x ** 2 + p.b], gantiXY: (p) => [p.a * p.x + p.b * p.y], faktor: (p) => [(p.a * p.b) / p.a],
  kurung: (p) => [p.a, Math.abs(p.a * p.b)], kurungDalam: (p) => [p.a * p.k, Math.abs(p.a * p.b)], kurungTambah: (p) => [p.a + p.c, p.a * p.b], kurungKurang: (p) => [p.a - p.c, p.a * p.b], kurungDua: (p) => [p.a + p.c, p.a * p.b + p.c * p.d],
  titik: (p) => [p.x, p.y], geserTitik: (p) => [p.x + p.dx, p.y + p.dy], cermin: (p) => (p.tegak ? [-p.x, p.y] : [p.x, -p.y]), garis: ({ p, q }) => { const g = (q[1] - p[1]) / (q[0] - p[0]); return [g, p[1] - g * p[0]]; }, miringLewat: (p) => [p.m, p.y - p.m * p.x], tarif: (p) => [p.m, p.c], tarifHitung: (p) => [p.c + p.m * p.n],
  duaRumus: (p) => { const x = (p.d - p.c) / (p.m - p.n); return [x, p.m * x + p.c]; },
  sudut: (p) => [180 - p.a - p.b], sudutLurus: (p) => [180 - p.a], samaKaki: (p) => [(180 - p.p) / 2], segiempat: (p) => [360 - p.a - p.b - p.c], miringPelan: (p) => [p.a ** 2 + p.b ** 2, akar(p.a ** 2 + p.b ** 2)], luasKotak: (p) => [p.A + p.B], luasKotakTegak: (p) => [p.C - p.B], miring: (p) => [akar(p.a ** 2 + p.b ** 2)], keliling: (p) => [p.a + p.b + akar(p.a ** 2 + p.b ** 2)], luas: (p) => [(p.a * p.b) / 2], tegak: (p) => [akar(p.c ** 2 - p.b ** 2)], ceritaTegak: (p) => [akar(p.c ** 2 - p.b ** 2)], ceritaMiring: (p) => [akar(p.a ** 2 + p.b ** 2)], hemat: (p) => [p.a + p.b - akar(p.a ** 2 + p.b ** 2)],
  peluang: (p) => [p.k], bukanMerah: (p) => [p.n - p.k], peluangSama: (p) => [(p.n * p.p) / p.q], pecahanSama: (p) => [(p.n * p.p) / p.q], peluangPersen: (p) => [(p.n * p.p) / 100], harapan: (p) => [(p.n * p.p) / p.q], rataRata: (p) => [p.m * 4 - rata(p.x) * 3], median: (p) => [p.x.find((y) => p.x.filter((z) => z < y).length <= 2 && p.x.filter((z) => z > y).length <= 2)], rataHitung: (p) => [rata(p.x)],
  rataBaru: (p) => [(p.n * p.m + p.z) / (p.n + 1)], nilaiPerlu: (p) => [(p.n + 1) * p.h - p.n * p.m], rataGabung: (p) => [(p.n * p.m + p.k * p.o) / (p.n + p.k)],
};

// Setiap "hitungan = hasil" di dalam kalimat dihitung ulang. Yang memuat huruf (x, km, jam) dilewati.
export function cekHitungan(teks, di) {
  const rapi = teks.replaceAll('\u00a0', ' ').replace(/<sup>−?\d+<\/sup>/g, (x) => '^' + x.slice(5, -6)).replaceAll('Rp', '').replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.')
    .replaceAll('²', '^2').replaceAll('−', '-').replaceAll('×', '*').replaceAll('÷', '/').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/(\d*)√(\d+)/g, (_, a, b) => `(${a || 1}*${Math.sqrt(b)})`).replace(/√/g, 'V')
    .replace(/(\d\)?) (?:dari|kali dapat|lembar \* rugi) (?=\d)/g, '$1 * ');
  let n = 0;
  for (const { 0: x, index: i } of rapi.matchAll(/(?:(?:\d+(?:\.\d+)?|[-+*/()^=])\s*)+/g)) {
    const sisi = x.split('=').map((y) => y.trim());
    if (/(log|bagi|kali|:)\s$/.test(rapi.slice(0, i)) || sisi.length < 2 || sisi.some((y) => !y) || /^([+*/^)]|- )/.test(sisi[0]) || /[a-z>]/i.test(rapi[i - 1] ?? '') || /^[a-z<]/i.test(rapi.slice(i + x.length)) && !/\s$/.test(x) || /[-+*/^(]$/.test(sisi.at(-1))) continue;
    const h = sisi.map((y) => Function(`return ${y.replaceAll('^', '**')}`)());
    assert.ok(h.every((y) => Math.abs(y - h[0]) < 1e-6), `${di}\n${x} -> ${h}`);
    n++;
  }
  return n;
}

for (const t of TOPIK_ID) test(`remaja ${t}: 5 level, 2.000 soal per level benar dan bisa diselesaikan`, () => {
  assert.ok(TOPIK_NAMA[t] && LEVEL_TOPIK[t].length === 5);
  for (let lv = 1; lv <= 5; lv++) for (let seed = 0; seed < 2000; seed++) {
    const s = buatRemaja(t, lv, seed * 7919), k = awal(s), [kunci, p] = s.teks, di = `${t}-${lv} seed ${seed}`;
    const x = SOAL[kunci](p), kata = JSON.stringify(x);
    assert.ok(x.tanya && x.cari && x.arti && x.cara.length === (olimpiade(t) ? 3 : 2) && !/undefined|NaN|null|Infinity|\d[.,]\d{4}/.test(kata), di + kata);
    assert.ok(x.lain && !x.cara.includes(x.lain), di + kunci); cekHitungan(x.lain, `${di} ${kunci}: ${x.lain}`); if (olimpiade(t)) for (const y of [x.arti, ...x.cara]) cekHitungan(y, `${di} ${kunci}: ${y}`);
    assert.ok(!selesai(s, k), di + ' sudah selesai di awal');
    if (s.jawab) {
      assert.equal(HITUNG[kunci](p).length, s.jawab.length, di + kunci); assert.ok(s.alat !== 'ketik' || s.jawab.every((n) => Math.abs(n) < 100000), di + s.jawab);
      HITUNG[kunci](p).forEach((h, i) => assert.ok(Math.abs(h - s.jawab[i]) < 1e-9 && Number.isInteger(s.jawab[i]), `${di} ${s.jawab} vs ${h}`));
      if (s.alat === 'garis') assert.ok(s.jawab[0] >= s.min && s.jawab[0] <= s.maks, di);
      if (s.alat === 'bar') assert.ok(s.jawab[0] % s.langkah === 0 && s.jawab[0] <= s.total && Number.isInteger(s.langkah), di);
      if (s.jenis === 'titik') assert.ok(s.jawab.every((n) => Math.abs(n) <= 5), di);
      if (s.jenis === 'garis') assert.ok(Math.abs(s.jawab[0]) <= 3 && Math.abs(s.jawab[1]) <= 5 && s.jawab.some(Boolean), di);
      if (s.alat === 'pilih') assert.ok(x.pilih.length === 3 && new Set(x.pilih).size === 3 && x.pilih[s.jawab[0]], di);
      if (x.isi) assert.equal(x.isi.length, s.jawab.length);
      assert.ok(selesai(s, { nilai: s.jawab.map(String) }));
    } else if (s.alat === 'urut') {
      const benar = Function('return ' + tulisUrut(s.t).replaceAll('−', '-').replaceAll('×', '*').replaceAll('÷', '/').replaceAll('²', '**2'))();
      // Semua urutan yang diperbolehkan harus berakhir di jawaban yang sama.
      const jelajah = (tk) => { if (tk.length === 1) return assert.equal(tk[0], benar, di); const sah = tk.flatMap((_, i) => (bolehHitung(tk, i) ? [i] : [])); assert.ok(sah.length, di + tk); for (const i of sah) { const b = kerjakan(tk, i); assert.ok(b.every((y) => typeof y !== 'number' || Number.isInteger(y)), di); jelajah(b); } };
      jelajah(s.t);
    } else if (s.alat === 'suku') {
      let u = k.suku;
      while (!selesai(s, { suku: u })) { const i = u.findIndex((a, j) => u.some((b, l) => l > j && a.v === b.v)); u = gabung(u, i, u.findIndex((b, l) => l > i && b.v === u[i].v)); }
      const nilai = (q) => q.reduce((a, { v, n }) => a + n * ({ x: 101, y: 7, '': 1 })[v], 0);
      assert.equal(nilai(u), nilai(s.suku)); assert.equal(gabung([{ v: 'x', n: 1 }, { v: '', n: 1 }], 0, 1), null);
    } else {
      assert.equal(p.a * p.x + p.b, p.c * p.x + p.d, di);
      // Setiap langkah yang mendekat harus tetap bisa sampai ke x yang benar.
      const jelajah = (q) => { if (!jarak(q)) return assert.equal(q.d, p.x, di); const l = pilihanSisi(q).map((y) => keduaSisi(q, y)).filter((y) => y && jarak(y) < jarak(q)); assert.ok(l.length, di + JSON.stringify(q)); l.forEach(jelajah); };
      jelajah(k.sisi);
    }
  }
});

test('jalur hitung: 8 jenis, 30 tingkat, selalu bulat dan di dalam batas', () => {
  for (const j of JALUR) for (let tk = 1; tk <= 30; tk++) for (let seed = 0; seed < 60; seed++) {
    const { nilai, langkah } = buatJalur(j, tk, seed);
    assert.equal(langkah.length, panjangJalur(tk));
    langkah.forEach(({ op, n }, i) => {
      const a = nilai[i], h = { '+': a + n, '−': a - n, '×': a * n, '÷': a / n }[op];
      assert.equal(h, nilai[i + 1]); assert.ok(Number.isInteger(h) && (j === 'r' ? Math.abs(h) <= 60 : h >= 0 && h <= 1000));
    });
  }
  assert.deepEqual([...TOPIK_ID].sort(), Object.keys(BUAT).sort()); assert.ok(R.jalur);
});

test('soal remaja tidak kembar: 20 sesi berturut-turut per level, dan stok tiap level minimal 100', () => {
  let n = 1;
  const seed = () => (n = (n + 2654435769) >>> 0);
  for (const t of TOPIK_ID) for (let lv = 1; lv <= 5; lv++) {
    const jauh = olimpiade(t) ? 12 : 40, stok = olimpiade(t) ? 30 : 100; // olimpiade: 3 soal sekali main
    const lama = [], semua = new Set();
    for (let i = 0; i < 100; i++) {
      const k = sidik(soalSegar(t, lv, lama.slice(-jauh), seed));
      assert.ok(!lama.slice(-jauh).some((x) => x.angka === k.angka), `${t}-${lv} soal kembar ${k.angka}`);
      assert.ok(!lama.slice(olimpiade(t) ? -2 : -4).some((x) => x.jawab === k.jawab), `${t}-${lv} jawaban kembar ${k.jawab}`);
      lama.push(k);
    }
    for (let i = 0; i < 4000; i++) semua.add(sidik(buatRemaja(t, lv, i * 7919)).angka);
    assert.ok(semua.size >= stok, `${t}-${lv} hanya ${semua.size} soal`);
  }
});

test('latihan campur: 8 soal, yang pernah salah ikut, topik yang sama tidak berurutan', () => {
  let n = 1;
  const seed = () => (n = (n + 2654435769) >>> 0), t = (x) => x.id.split('-')[0];
  for (let i = 0; i < 500; i++) {
    const ulang = [{ id: 'uang-1', seed: i }, { id: 'waktu-2', seed: i }], u = susunCampur(['pecahan-1', 'pecahan-2', 'uang-1', 'waktu-1'], ulang, seed);
    assert.equal(u.length, SOAL_CAMPUR); assert.equal(u.filter((x) => x.seed === i).length, 2);
    assert.ok(u.every((x, j) => !j || t(x) !== t(u[j - 1])), u.map((x) => x.id).join());
    assert.ok(u.some((x) => t(x) === 'pecahan'));
    const dua = susunCampur(['kalibagi-3', 'uang-1'], ulang.slice(0, 1), seed); assert.ok(dua.every((x, j) => !j || t(x) !== t(dua[j - 1])), dua.map((x) => x.id).join());
    assert.equal(susunCampur(['uang-1', 'uang-2'], Array(30).fill(ulang[0]), seed).length, SOAL_CAMPUR);
  }
});
