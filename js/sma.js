// Pembuat soal SMA dan dewasa muda. Kalimatnya di teks-sma.js. Uang dihitung dalam ribuan rupiah.
import { BUAT, campur, ketik, ulangi, tidakNol, fpb, siku } from './remaja.js';

const pangkatMaks = (r, maks, n = 3) => ulangi(() => ({ a: r.int(2, 10), n: r.int(n, 9) }), (x) => x.a ** x.n <= maks);
const fak = (n) => (n < 2 ? 1 : n * fak(n - 1));
const kombi = (n, r) => fak(n) / fak(r) / fak(n - r);
const pecah = (a, b) => { const g = fpb(a, b); return [a / g, b / g]; };
// Segitiga dengan sudut 60 derajat dan ketiga sisi bulat.
const ENAM60 = [[3, 8, 7], [5, 8, 7], [7, 15, 13], [8, 15, 13], [5, 21, 19], [16, 21, 19]];
const gambarSudut = (p, label) => ({ jenis: 'siku', a: p.a, b: p.b, c: p.c, label, sudut: true });

Object.assign(BUAT, {
  keuangan: [
    campur(
      (r) => { const p = ulangi(() => ({ T: r.int(1, 24) * 500, p: r.int(2, 6), n: r.int(2, 11) }), (x) => (x.T * x.p * x.n) % 1200 === 0); return ketik('bungaBulan', p, [p.T * p.p * p.n / 1200]); },
      (r) => { const p = { T: r.int(1, 24) * 500, p: r.int(2, 6), n: r.int(2, 5) }; return ketik('bungaTahun', p, [p.T + p.T * p.p * p.n / 100]); },
    ),
    campur(
      (r) => { const p = ulangi(() => { const n = r.pilih([3, 6, 12]), c = r.int(4, 60) * 10, l = r.int(3, 30) * 10; return { n, c, h: n * c - l, v: r.int(0, 3) }; }, (x) => x.h >= 200 && x.n * x.c < x.h * 1.5); return ketik('cicilan', p, [p.n * p.c - p.h]); },
      (r) => { const p = ulangi(() => ({ h: r.int(4, 60) * 50, b: r.int(2, 5), n: r.pilih([2, 3, 6, 12]) }), (x) => (x.h * x.b) % 100 === 0); return ketik('paylater', p, [p.h * p.b * p.n / 100]); },
      (r) => { const p = ulangi(() => { const h = r.int(2, 30) * 100, p = r.int(2, 12) * 5, n = r.pilih([3, 6, 10, 12]); return { h, n, c: h * (100 + p) / 100 / n, P: p }; }, (x) => Number.isInteger(x.c)); return ketik('mahalPersen', { h: p.h, n: p.n, c: p.c }, [p.P]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ T: r.int(4, 80) * 10, p: r.pilih([20, 30, 40, 50, 60]), q: r.pilih([5, 10, 20, 25, 30]), v: r.int(0, 3) }), (x) => (x.T * (100 - x.p) * (100 - x.q)) % 10000 === 0); return ketik('diskonGanda', p, [p.T * (100 - p.p) * (100 - p.q) / 10000]); },
      (r) => { const p = ulangi(() => ({ p: r.int(2, 14) * 5, q: r.int(1, 10) * 5 }), (x) => (x.p * x.q) % 100 === 0); return ketik('diskonSetara', p, [p.p + p.q - p.p * p.q / 100]); },
      (r) => { const p = ulangi(() => ({ T: r.int(5, 60) * 10, n: r.int(2, 8) }), (x) => (x.T * 11) % (x.n * 10) === 0); return ketik('patungan', p, [p.T * 11 / 10 / p.n]); },
    ),
    campur(
      (r) => { const p = { G: r.int(4, 30) * 500, b: r.pilih([50, 30, 20]) }; return ketik('anggaran', p, [p.G * p.b / 100]); },
      (r) => { const p = { G: r.int(5, 20) * 500, j: r.int(4, 16) * 5, n: r.int(3, 20) }; return ketik('lembur', p, [p.G + p.j * p.n]); },
      (r) => { const p = ulangi(() => ({ G: r.int(5, 16) * 500, k: r.int(10, 40) * 50, m: r.int(6, 14) * 5 }), (x) => x.G - x.k - 30 * x.m >= 100); return ketik('sisaGaji', p, [p.G - p.k - 30 * p.m]); },
    ),
    (r) => { const p = ulangi(() => ({ T: r.int(1, 60) * 100, p: r.pilih([5, 10, 20]), n: r.pilih([2, 2, 3]), t: r.pilih([1, 1, -1]), v: r.int(0, 1) }), (x) => (x.T * (100 + x.t * x.p) ** x.n) % 100 ** x.n === 0); return ketik(p.t > 0 ? 'majemuk' : 'susut', { T: p.T, p: p.p, n: p.n, v: p.v }, [Math.round(p.T * (100 + p.t * p.p) ** p.n / 100 ** p.n)]); },
  ],
  fungsi: [
    campur(
      (r) => { const p = { a: r.int(1, 4), b: tidakNol(r, -9, 9), c: tidakNol(r, -12, 12), x: tidakNol(r, -4, 6) }; return ketik('nilaiKuadrat', p, [p.a * p.x * p.x + p.b * p.x + p.c]); },
      (r) => { const a = tidakNol(r, -7, 9), b = tidakNol(r, -15, 15), x = r.int(2, 12); return ketik('cariMasukan', { a, b, h: a * x + b }, [x]); },
    ),
    campur(
      (r) => { const p = { a: r.int(2, 6), b: tidakNol(r, -9, 9), c: r.int(2, 5), d: tidakNol(r, -8, 8), x: r.int(1, 8) }; return ketik('komposisi', p, [p.a * (p.c * p.x + p.d) + p.b]); },
      (r) => { const p = { a: r.int(2, 7), b: r.int(1, 9), c: r.int(2, 7), d: r.int(1, 9) }; return ketik('rumusKomposisi', p, [p.a * p.c, p.a * p.d + p.b]); },
      (r) => { const a = r.int(2, 9), b = tidakNol(r, -12, 12), x = r.int(2, 12); return ketik('invers', { a, b, h: a * x + b }, [x]); },
    ),
    campur(...[0, 0, 1].map((k) => (r) => { const p = ulangi(() => ({ p: tidakNol(r, -10, 9), q: tidakNol(r, -9, 10) }), (x) => x.p < x.q && x.p !== -x.q); return ketik(k ? 'akarFaktor' : 'akarKuadrat', { b: -(p.p + p.q), c: p.p * p.q, ...(k && { p: p.p, q: p.q }) }, [p.p, p.q]); })),
    campur(
      (r) => { const h = tidakNol(r, -8, 8), k = tidakNol(r, -15, 15); return ketik('puncak', { b: -2 * h, c: h * h + k }, [h, k]); },
      (r) => { const h = r.int(1, 8), k = r.int(1, 20); return ketik('puncakBola', { b: 2 * h, c: k }, [h, h * h + k]); },
    ),
    campur(
      (r) => { const p = { a: r.int(1, 4), b: tidakNol(r, -9, 9), c: tidakNol(r, -8, 8) }; return ketik('diskriminan', p, [p.b * p.b - 4 * p.a * p.c]); },
      (r) => { const a = r.int(1, 5), s = tidakNol(r, -9, 9), k = tidakNol(r, -12, Math.min(12, Math.ceil(s * s / 4) - 1)); return ketik('jumlahAkar', { a, b: -a * s, c: a * k }, [s, k]); },
    ),
  ],
  pangkat: [
    campur(
      (r) => { const p = { a: r.int(2, 9), m: r.int(2, 9), n: r.int(2, 9) }; return ketik('pangkatKali', p, [p.m + p.n]); },
      (r) => { const p = { a: r.int(2, 9), m: r.int(5, 14), n: r.int(2, 4) }; return ketik('pangkatBagi', p, [p.m - p.n]); },
      (r) => { const p = { a: r.int(2, 9), m: r.int(2, 6), n: r.int(2, 6) }; return ketik('pangkatPangkat', p, [p.m * p.n]); },
    ),
    campur(
      (r) => { const p = pangkatMaks(r, 10000); return ketik('nilaiPangkat', p, [p.a ** p.n]); },
      (r) => { const p = pangkatMaks(r, 1000, 1); return ketik('pangkatNegatif', p, [p.a ** p.n]); },
      (r) => { const p = pangkatMaks(r, 300, 2), b = r.int(2, 9); return ketik('pangkatTambah', { ...p, b }, [p.a ** p.n + b * b]); },
    ),
    campur(
      (r) => { const a = r.int(2, 9), b = r.pilih([2, 3, 5, 6, 7, 10, 11]); return ketik('akarSederhana', { n: a * a * b }, [a, b]); },
      (r) => { const p = ulangi(() => { const b = r.pilih([2, 3, 5, 6, 7]), x = r.int(1, 5), y = r.int(1, 5); return { a: b * x * x, b: b * y * y }; }, (x) => x.a < x.b); return ketik('akarKali', p, [Math.round(Math.sqrt(p.a * p.b))]); },
      (r) => { const p = ulangi(() => ({ a: r.int(3, 12), b: tidakNol(r, -8, 9), c: r.pilih([2, 3, 5, 6, 7]) }), (x) => x.a + x.b > 1); return ketik('akarTambah', p, [p.a + p.b]); },
    ),
    campur(
      (r) => { const p = pangkatMaks(r, 10000, 1); return ketik('log', p, [p.n]); },
      (r) => { const p = pangkatMaks(r, 3000, 2); return ketik('logBalik', p, [p.a ** p.n]); },
      (r) => { const a = r.pilih([2, 2, 3, 5, 10]), m = r.int(1, a === 2 ? 7 : 3), n = r.int(1, a === 2 ? 7 : 3); return ketik('logTambah', { a, m, n }, [m + n]); },
    ),
    campur(
      (r) => { const p = pangkatMaks(r, 1100, 2), b = ulangi(() => tidakNol(r, -5, 6), (x) => p.n - x > 0); return ketik('persamaanPangkat', { ...p, b }, [p.n - b]); },
      (r) => { const p = pangkatMaks(r, 1100, 2), b = tidakNol(r, -9, 12); return ketik('persamaanLog', { ...p, b }, [p.a ** p.n - b]); },
    ),
  ],
  barisan: [
    campur(
      (r) => { const a = r.int(-10, 30), b = tidakNol(r, -9, 12); return ketik('lanjutBeda', { a, b }, [a + 4 * b, a + 5 * b]); },
      (r) => { const a = r.int(1, 9), k = r.int(2, 4); return ketik('lanjutRasio', { a, k }, [a * k ** 4]); },
    ),
    campur(
      (r) => { const p = { a: r.int(1, 20), b: tidakNol(r, -5, 12), n: r.int(10, 50) }; return ketik('sukuKe', p, [p.a + (p.n - 1) * p.b]); },
      (r) => { const a = r.int(1, 20), b = r.int(2, 12), m = r.int(2, 5), n = m + r.int(2, 6); return ketik('cariBeda', { m, n, x: a + (m - 1) * b, y: a + (n - 1) * b }, [b]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(1, 15), b: r.int(1, 8), n: r.int(8, 30) }), (x) => x.n % 2 === 0 || x.b % 2 === 0); return ketik('jumlahSuku', p, [p.n * (2 * p.a + (p.n - 1) * p.b) / 2]); },
      (r) => { const p = { a: r.int(8, 20), b: r.int(1, 4) * 2, n: r.int(6, 20) }; return ketik('kursi', p, [p.n * (2 * p.a + (p.n - 1) * p.b) / 2]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(1, 9), k: r.int(2, 5), n: r.int(4, 9) }), (x) => x.a * x.k ** (x.n - 1) < 9000); return ketik('sukuRasio', p, [p.a * p.k ** (p.n - 1)]); },
      (r) => { const p = ulangi(() => ({ a: r.int(1, 9), k: r.int(2, 4), n: r.int(4, 8) }), (x) => x.a * x.k ** x.n < 9000); return ketik('jumlahRasio', p, [p.a * (p.k ** p.n - 1) / (p.k - 1)]); },
    ),
    campur(
      (r) => { const p = { a: r.int(1, 9) * 10, k: r.int(2, 3), t: r.pilih([10, 15, 20, 30]), n: r.int(3, 6) }; return ketik('bakteri', p, [p.a * p.k ** p.n]); },
      (r) => { const p = { a: r.int(2, 20) * 5, b: r.int(1, 6) * 5, n: r.pilih([6, 8, 10, 12]) }; return ketik('nabungNaik', p, [p.n * (2 * p.a + (p.n - 1) * p.b) / 2]); },
      (r) => { const q = r.int(2, 5), a = (q - 1) * r.int(2, 20); return ketik('takHingga', { a, q }, [a * q / (q - 1)]); },
    ),
  ],
  trigono: [
    (r) => { const p = siku(r, 65), f = r.int(0, 2); return ketik('perbandingan', { ...p, f }, pecah(...[[p.a, p.c], [p.b, p.c], [p.a, p.b]][f]), gambarSudut(p, [p.a, p.b, p.c])); },
    (r) => { const j = r.int(0, 3), s = r.int(3, 40), p = { j, s: j < 2 ? s * 2 : s }; return ketik('sudutIstimewa', p, [[s, s, s, s * 2][j]], gambarSudut([{ a: 3, b: 5.2, c: 6 }, { a: 5.2, b: 3, c: 6 }, { a: 4, b: 4, c: 5.66 }, { a: 3, b: 5.2, c: 6 }][j], [['?', '', p.s], ['', '?', p.s], ['?', p.s, ''], [p.s, '', '?']][j])); },
    (r) => { const q = ulangi(() => siku(r, 41), (x) => fpb(x.a, x.b) === 1), k = r.int(2, 9), f = r.int(0, 2), [x, y] = [[q.a, q.c], [q.b, q.c], [q.a, q.b]][f]; return ketik('cariSisiTrig', { x, y, f, s: y * k }, [x * k], gambarSudut(q, [['?', '', y * k], ['', '?', y * k], ['?', y * k, '']][f])); },
    (r) => { const k = r.int(0, 5), s = r.int(5, 85); return ketik('kuadran', { k, s: [180 - s, 180 - s, 180 + s, 180 + s, 360 - s, 90 - s][k] }, [s]); },
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(4, 30), b: r.int(4, 30) }), (x) => (x.a * x.b) % 4 === 0); return ketik('luasSinus', p, [p.a * p.b / 4]); },
      (r) => { const [a, b, c] = r.pilih(ENAM60), k = r.int(1, 5); return ketik('cosinus', { a: a * k, b: b * k }, [c * k]); },
      (r) => { const p = { s: r.int(4, 60), t: r.pilih([1, 2]), v: r.int(0, 2) }; return ketik('menara', p, [p.s + p.t]); },
    ),
  ],
  statistik: [
    campur(
      (r) => { const p = { a: r.int(2, 9), b: r.int(2, 9), c: r.int(2, 5), v: r.int(0, 2) }; return ketik('caraKali', p, [p.a * p.b * p.c]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(2, 9), c: r.int(2, 9), d: r.int(2, 9) }; return ketik('jalanDua', p, [p.a * p.b + p.c * p.d]); },
    ),
    campur(
      (r) => { const p = { n: r.int(4, 20), k: r.int(2, 3), v: r.int(0, 2) }; return ketik('permutasi', p, [fak(p.n) / fak(p.n - p.k)]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(3, 9) }; return ketik('pengurus', p, [p.a * p.b * (p.b - 1)]); },
      (r) => { const n = r.int(4, 9), k = r.int(2, 4); return ketik('sandi', { n, k }, [n ** k]); },
    ),
    campur(
      (r) => { const p = { n: r.int(4, 20), k: r.int(2, 3), v: r.int(0, 2) }; return ketik('kombinasi', p, [kombi(p.n, p.k)]); },
      (r) => { const p = { a: r.int(3, 7), m: r.int(1, 2), b: r.int(3, 7), n: 2 }; return ketik('timCampur', p, [kombi(p.a, p.m) * kombi(p.b, p.n)]); },
      (r) => { const n = r.int(5, 24); return ketik('jabatTangan', { n }, [n * (n - 1) / 2]); },
    ),
    campur(
      (r) => { const p = { a: r.int(1, 12), b: r.int(1, 12) }; return ketik('peluangBola', p, pecah(p.a, p.a + p.b)); },
      (r) => { const p = { a: r.int(2, 8), b: r.int(1, 7) }, n = p.a + p.b; return ketik('peluangDuaBola', p, pecah(p.a * (p.a - 1), n * (n - 1))); },
    ),
    campur(
      (r) => { const x = ulangi(() => Array.from({ length: 7 }, () => r.int(1, 30)), (q) => new Set(q).size === 7), u = [...x].sort((a, b) => a - b); return ketik('kuartil', { x }, [u[1], u[5]]); },
      (r) => { const rata = ({ x, f }) => x.reduce((s, n, i) => s + n * f[i], 0) / (f[0] + f[1] + f[2]), p = ulangi(() => { const a = r.int(8, 17) * 5; return { x: [a, a + 5, a + 10], f: [r.int(1, 9), r.int(1, 9), r.int(1, 9)] }; }, (q) => Number.isInteger(rata(q)) && q.f[0] !== q.f[2]); return ketik('rataTabel', p, [rata(p)]); },
      (r) => { const g = r.int(10, 40), a = r.int(2, 6), b = ulangi(() => r.int(1, 8), (x) => x !== a && (x - a) % 2 === 0), x = r.kocok([g - a, g + a, g - b, g + b]); return ketik('ragam', { x }, [(a * a + b * b) / 2]); },
    ),
  ],
});
