// Pembuat soal Bursa: peluang, risiko, dan strategi. Kalimatnya di teks-bursa.js. Uang dihitung dalam ribuan rupiah.
import { BUAT, campur, ketik, ulangi, fpb } from './remaja.js';

const pecah = (a, b) => { const g = fpb(a, b); return [a / g, b / g]; };
const pilih = (kunci, p, benar) => ({ alat: 'pilih', teks: [kunci, p], jawab: [benar] });
const puluh = (r, a = 1, b = 9) => r.int(a, b) * 10;
const banding = (a, b) => (a > b ? 0 : a < b ? 1 : 2);
const kombi = (n, k) => (k ? (kombi(n - 1, k - 1) * n) / k : 1);
// Banyaknya jalan pemain A menang kalau A kurang a angka, B kurang b angka, dan semua a + b − 1 ronde dimainkan.
const jalanMenang = (a, b) => { const n = a + b - 1; let j = 0; for (let k = a; k <= n; k++) j += kombi(n, k); return j; };
const caraDadu = (j, s) => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) n += j === 'pas' ? a + b === s : j === 'min' ? a + b >= s : a + b <= s; return n; };
const ulangDigit = (a, n) => { let x = 1; for (let i = 0; i < n; i++) x = (x * a) % 10; return x; };

Object.assign(BUAT, {
  jurus: [
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(12, 98), k: r.pilih([5, 25, 50]) }), (x) => x.a % 10 && (x.k !== 25 || x.a % 2 === 0)); return ketik('kaliLima', p, [p.a * p.k]); },
      (r) => { const p = { a: ulangi(() => r.int(12, 98), (x) => x % 10) }; return ketik('kaliSebelas', p, [p.a * 11]); },
    ),
    campur(
      (r) => { const p = { a: r.int(3, 40), B: r.pilih([100, 100, 200]), d: r.pilih([-2, -1, -1, 1, 2]) }; return ketik('kaliDekat', p, [p.a * (p.B + p.d)]); },
      (r) => { const B = r.pilih([1000, 10000]), p = { B, n: ulangi(() => r.int(B / 10, B - 1), (x) => x % 10) }; return ketik('kurangBulat', p, [p.B - p.n]); },
    ),
    campur(
      (r) => { const p = { a: r.int(1, 14) }; return ketik('kuadratLima', p, [(p.a * 10 + 5) ** 2]); },
      (r) => { const p = { m: puluh(r, 2, 10), d: r.int(1, 9) }; return ketik('kembarTengah', p, [p.m * p.m - p.d * p.d]); },
      (r) => { const p = ulangi(() => ({ a: r.int(15, 99), b: r.int(5, 80) }), (x) => x.a > x.b + 1 && (x.a + x.b) % 10 === 0 && x.a % 10); return ketik('selisihKuadrat', p, [p.a ** 2 - p.b ** 2]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ p: r.int(4, 96), T: r.pilih([25, 50, 20]) }), (x) => (x.p * x.T) % 100 === 0 && x.p % 10); return ketik('balikPersen', p, [p.p * p.T / 100]); },
      (r) => { const p = { p: r.pilih([15, 35, 45, 5]), T: r.int(2, 45) * 20 }; return ketik('persenPecah', p, [p.p * p.T / 100]); },
    ),
    campur(
      (r) => { const a = puluh(r, 2, 9), b = puluh(r, 2, 9), R = a * b, o = r.kocok([R / 2, R, R * 2]); return pilih('tebakKali', { a: a + r.pilih([-2, -1, 1, 2]), b: b + r.pilih([-2, -1, 1, 2]), A: a, B: b, o }, o.indexOf(R)); },
      (r) => { const p = ulangi(() => ({ n: r.int(2, 9) * 100, x: r.int(2, 12), h: r.pilih([20, 200, 300]), v: r.int(0, 2) }), (x) => x.n * x.x * x.h < 9e6); return ketik('fermi', p, [p.n * p.x * p.h / 1000]); },
    ),
  ],
  cerdik: [
    campur(
      (r) => { const p = { p: puluh(r), q: puluh(r) }; return ketik('hujan', p, [100 - (100 - p.p) * (100 - p.q) / 100]); },
      (r) => { const p = { k: r.int(2, 14), n: r.int(2, 3) }; return ketik('minimalSatu', p, [p.k ** p.n - (p.k - 1) ** p.n, p.k ** p.n]); },
    ),
    campur(
      (r) => { const j = r.pilih(['pas', 'min', 'maks']), s = j === 'pas' ? r.int(2, 12) : r.int(3, 11); return ketik('duaDadu', { j, s }, [caraDadu(j, s)]); },
      (r) => { const p = { p: puluh(r), q: puluh(r), v: r.int(0, 2) }; return ketik('duaSukses', p, [p.p * p.q / 100]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ s: r.pilih([10, 20, 40, 50, 100, 200]), k: r.pilih([70, 80, 90]), f: r.pilih([5, 10, 20, 30]), v: r.int(0, 1) }), (x) => ((1000 - x.s) * x.f) % 100 === 0); const a = p.s * p.k / 100; return ketik('tesPositif', p, [a, a + (1000 - p.s) * p.f / 100]); },
      (r) => { const p = ulangi(() => ({ N: r.int(6, 12) * 5, a: r.int(8, 40), b: r.int(6, 40), c: r.int(2, 30), v: r.int(0, 2) }), (x) => x.c < x.a && x.c < x.b && x.a !== x.b && x.a + x.b - x.c <= x.N && fpb(x.c, x.a) > 1); return ketik('bersyarat', p, pecah(p.c, p.a)); },
    ),
    campur(
      (r) => { const p = { p: puluh(r), q: puluh(r), v: r.int(0, 2) }; return ketik('tepatSatu', p, [(p.p * (100 - p.q) + p.q * (100 - p.p)) / 100]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(2, 9) }, n = p.a + p.b; return ketik('bedaWarna', p, pecah(2 * p.a * p.b, n * (n - 1))); },
    ),
    campur(
      ...[0, 1, 2].map(() => (r) => { const p = ulangi(() => { const a = r.int(1, 4), b = r.int(1, 4); return { a, b, T: r.int(1, 12) * 2 ** (a + b - 1) * 5 }; }, (x) => x.a !== x.b && x.a + x.b < 7); return ketik('bagiHadiah', p, [p.T * jalanMenang(p.a, p.b) / 2 ** (p.a + p.b - 1)]); }),
      (r) => { const p = { n: r.int(3, 20) }; return ketik('pintu', p, [p.n - 1, p.n]); },
    ),
  ],
  harapan: [
    (r) => { const p = ulangi(() => ({ p: puluh(r), a: r.int(2, 40) * 5, b: r.pilih([0, 0, 5, 10, 20]), v: r.int(0, 1) }), (x) => x.a > x.b && (x.p * x.a + (100 - x.p) * x.b) % 100 === 0); return ketik('rataMain', p, [(p.p * p.a + (100 - p.p) * p.b) / 100]); },
    (r) => { const p = ulangi(() => ({ p: puluh(r), a: r.int(2, 40) * 5, d: r.pilih([-1, 0, 1]) * r.int(2, 12) }), (x) => (x.p * x.a) % 100 === 0 && x.p * x.a / 100 + x.d >= 2 && x.p * x.a / 100 + x.d < x.a), e = p.p * p.a / 100, c = e + p.d; return pilih('ikutTidak', { p: p.p, a: p.a, c }, banding(e, c)); },
    campur(
      (r) => { const p = ulangi(() => { const q = puluh(r), y = r.int(4, 60) * 5; return { p: q, y, x: q * y / 100 + r.pilih([-1, 0, 1]) * r.int(1, 15) }; }, (x) => Number.isInteger(x.x) && x.x >= 2 && x.x < x.y); return pilih('pastiUndi', p, banding(p.x, p.p * p.y / 100)); },
      (r) => { const p = ulangi(() => ({ p: puluh(r), a: r.int(2, 40) * 5, q: puluh(r), b: r.int(2, 40) * 5 }), (x) => x.p > x.q && x.a < x.b && !((x.p * x.a) % 100) && !((x.q * x.b) % 100) && Math.abs(x.p * x.a - x.q * x.b) <= 1500 && (x.p * x.a === x.q * x.b || (Math.abs(x.p * x.a - x.q * x.b) >= 200 && !r.int(0, 3)))); return pilih('duaRoda', p, banding(p.p * p.a, p.q * p.b)); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(1, 40) * 5, b: r.int(1, 40) * 5 }), (x) => x.a !== x.b && (x.b * 100) % (x.a + x.b) === 0 && x.b * 100 / (x.a + x.b) > 4); return ketik('batasMenang', p, [p.b * 100 / (p.a + p.b)]); },
      (r) => { const p = { k: r.int(1, 30) * 2 }; return ketik('hargaDadu', p, [p.k * 7 / 2]); },
    ),
    campur(
      (r) => { const p = { n: r.int(2, 10) * 2 }; return ketik('lemparUlang', p, [p.n / 2]); },
      ...[0, 1, 2].map(() => (r) => { const p = ulangi(() => { const p = r.int(1, 10), L = r.int(5, 60) * 100; return { p, L, c: p * L / 100 + r.int(1, 15) * 5, v: r.int(0, 2) }; }, (x) => x.c < x.L / 3); return ketik('premi', p, [p.c - p.p * p.L / 100]); }),
    ),
  ],
  risiko: [
    campur(
      ...[0, 1].map(() => (r) => { const p = ulangi(() => ({ T: r.int(2, 50) * 100, p: r.pilih([10, 20, 30, 40, 50]), q: r.pilih([10, 20, 30, 40, 50]) }), (x) => (x.T * (100 - x.p) * (100 + x.q)) % 10000 === 0); return ketik('rugiUntung', p, [p.T * (100 - p.p) * (100 + p.q) / 10000]); }),
      (r) => { const p = { T: r.int(1, 20) * 100, p: r.pilih([20, 50, 60, 75, 80, 90]) }; return ketik('balikModal', p, [p.p * 100 / (100 - p.p)]); },
    ),
    campur(
      (r) => { const p = { T: r.int(1, 12) * 1000, r: r.pilih([2, 3, 4, 6, 8, 9, 12]), k: r.int(1, 3) }; return ketik('lipat72', p, [p.T * 2 ** p.k / 1000]); },
      (r) => { const p = { T: r.int(1, 12) * 1000, r: r.pilih([2, 3, 4, 6, 8, 9, 12]), k: r.int(1, 3) }; return ketik('kapan72', p, [p.k * 72 / p.r]); },
    ),
    campur(
      ...[0, 1].map(() => (r) => { const p = ulangi(() => { const h = r.int(4, 40) * 5; return { M: r.int(2, 40) * 500, r: r.pilih([1, 2, 5]), h, s: h - r.int(1, 8) }; }, (x) => (x.M * x.r / 100) % (x.h - x.s) === 0 && x.M * x.r / 100 / (x.h - x.s) * x.h <= x.M); return ketik('ukuranPosisi', p, [p.M * p.r / 100 / (p.h - p.s)]); }),
      (r) => { const d = r.int(2, 10), k = r.int(2, 6), h = r.int(6, 40) * 5; return ketik('rasioUntung', { h, s: h - d, t: h + d * k }, [k]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ w: puluh(r), x: r.int(5, 30), y: r.int(-10, 8) }), (x) => x.y && x.x !== x.y && (x.w * x.x + (100 - x.w) * x.y) % 100 === 0); return ketik('portofolio', p, [(p.w * p.x + (100 - p.w) * p.y) / 100]); },
      (r) => { const p = ulangi(() => ({ T: r.int(2, 40) * 500, n: r.pilih([4, 5, 10]), p: r.pilih([10, 20, 30]) }), (x) => (x.T / x.n * (x.n - 1) * (100 + x.p)) % 100 === 0); return ketik('sebar', p, [p.T / p.n * (p.n - 1) * (100 + p.p) / 100]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ T: r.int(2, 80) * 100, f: r.pilih([50, 20, 10]), k: r.int(2, 4) }), (x) => (x.T * (100 - x.f) ** x.k) % 100 ** x.k === 0); return ketik('runtunRugi', p, [Math.round(p.T * (100 - p.f) ** p.k / 100 ** p.k)]); },
      (r) => { const p = ulangi(() => ({ u: r.int(10, 90) * 10, n: r.int(5, 40), b: r.int(3, 20) }), (x) => Math.abs(x.u - x.n * x.b) <= 400 && x.u !== x.n * x.b); return ketik('biayaKecil', p, [p.u - p.n * p.b]); },
    ),
  ],
  akal: [
    (r) => { const a = r.int(3, 30), b = r.int(3, 30); return ketik('ayamKelinci', { h: a + b, k: 2 * a + 4 * b, v: r.int(0, 1) }, [a, b]); },
    campur(
      (r) => { const p = ulangi(() => { const x = r.int(2, 20), a = r.int(2, 6), b = r.int(1, 20), c = r.int(2, 5); return { a, b, c, d: (x * a + b) / c, x }; }, (y) => Number.isInteger(y.d) && y.a !== y.c); return ketik('pikirAngka', { a: p.a, b: p.b, c: p.c, d: p.d }, [p.x]); },
      (r) => { const b = r.int(1, 40), d = r.int(2, 20) * 10, v = r.int(0, 2); return ketik('raketBola', { S: 2 * b + d, d, v }, [b]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(2, 8) * 5, b: r.int(2, 8) * 5, t: r.int(1, 5), f: r.int(4, 12) * 10 }), (x) => x.f > x.a && x.f > x.b); return ketik('lalat', { D: (p.a + p.b) * p.t, a: p.a, b: p.b, f: p.f }, [p.f * p.t]); },
      (r) => { const p = { n: r.int(9, 250), v: r.int(0, 2) }; return ketik('turnamen', p, [p.n - 1]); },
    ),
    (r) => { const [m, n] = r.pilih([[3, 5], [3, 7], [4, 5], [4, 7], [5, 7], [5, 8], [4, 9], [5, 9], [3, 8]]), p = ulangi(() => ({ m, a: r.int(1, m - 1), n, b: r.int(1, n - 1) }), (x) => x.a !== x.b); let x = p.b; while (x % m !== p.a) x += n; return x > n ? ketik('sisaSunzi', p, [x]) : BUAT.akal[3](r); },
    campur(
      (r) => { const p = { k: r.int(2, 12), n: r.int(2, 5), v: r.int(0, 1) }; return ketik('lemariKaus', p, [p.k * (p.n - 1) + 1]); },
      (r) => { const p = { a: r.pilih([2, 3, 4, 7, 8, 9]), n: r.int(10, 99) }; return ketik('digitAkhir', p, [ulangDigit(p.a, p.n)]); },
    ),
  ],
  lawan: [
    (r) => { const p = ulangi(() => ({ n: r.int(8, 60), k: r.int(3, 9) }), (x) => x.n % (x.k + 1) && x.n > x.k + 1); return ketik('ambilBatu', p, [p.n % (p.k + 1)]); },
    campur(
      (r) => { const p = ulangi(() => { const N = r.pilih([20, 21, 25, 30, 31, 40, 50, 100]), k = r.int(2, 9); return { N, k, c: r.int(1, N - k - 2) }; }, (x) => (x.N - x.c) % (x.k + 1)); return ketik('balapan', p, [p.c + (p.N - p.c) % (p.k + 1)]); },
      (r) => { const p = ulangi(() => ({ n: r.int(8, 50), k: r.int(3, 9) }), (x) => (x.n - 1) % (x.k + 1) && x.n > x.k + 2); return ketik('batuTerakhir', p, [(p.n - 1) % (p.k + 1)]); },
    ),
    campur(
      (r) => { const b = r.int(2, 25), a = b + r.int(1, 25); return ketik('duaTumpuk', { a, b }, [a - b]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(3, 12) }; return ketik('potongCokelat', p, [p.a * p.b - 1]); },
    ),
    (r) => { const p = ulangi(() => { const m = r.int(2, 12), h = [m + r.int(1, 3), m + r.int(4, 7), m + r.int(8, 14)], a = r.int(6, 20) * 5, b = a - r.int(2, 12) * 5, c = b - r.int(2, 10) * 5; return { m, h, n: [a, b, c], v: r.int(0, 2) }; }, (x) => { const u = x.h.map((h, i) => (h - x.m) * x.n[i]).sort((a, b) => b - a); return x.n[2] >= 5 && u[0] >= u[1] * 1.08; }); const u = p.h.map((h, i) => (h - p.m) * p.n[i]); return pilih('hargaJual', p, u.indexOf(Math.max(...u))); },
    campur(
      (r) => { const p = ulangi(() => { const b = r.int(10, 90), n = r.int(3, 20); return { b, s: b + r.int(1, 8), n, m: r.int(1, n - 1), h: b + r.int(-8, 6) }; }, (x) => x.h !== x.b && x.h > 0); return ketik('pasangHarga', p, [p.m * p.s + (p.n - p.m) * p.h - p.n * p.b]); },
      (r) => { const p = ulangi(() => ({ A: r.int(4, 60), g: r.int(2, 15), n: r.int(4, 30), o: r.int(1, 30) * 5 }), (x) => Math.abs(x.g * x.n - x.o) <= 300 && x.g * x.n !== x.o); return ketik('bedaPasar', { A: p.A, B: p.A + p.g, n: p.n, o: p.o }, [p.g * p.n - p.o]); },
    ),
  ],
});
