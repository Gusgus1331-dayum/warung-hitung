// Pembuat soal Olimpiade. Kalimatnya di teks-olim.js.
import { BUAT, campur, ketik, ulangi, fpb, siku } from './remaja.js';

export const kombi = (n, k) => (k ? (kombi(n - 1, k - 1) * n) / k : 1);
export const faktorial = (n) => (n > 1 ? n * faktorial(n - 1) : 1);
export function prima(n) { const f = []; for (let p = 2; n > 1; p++) for (; n % p === 0; n /= p) { if (f.at(-1)?.[0] === p) f.at(-1)[1]++; else f.push([p, 1]); } return f; }
export const putaran = (a, m) => { const s = [a % m]; while (s.at(-1) !== 1) s.push((s.at(-1) * a) % m); return s; }; // sisa a¹, a², ... sampai kembali ke 1
const jumlahKuadrat = (n) => (n * (n + 1) * (2 * n + 1)) / 6;
const segitiga = (n) => (n * (n + 1)) / 2;
const tangga = (n) => { let [a, b] = [1, 1]; while (--n) [a, b] = [b, a + b]; return b; };

// Tiap level: jenis barunya, dan sesekali jenis dari level sebelumnya supaya tidak hafal satu cara.
const bertumpuk = (...level) => level.map((f, i) => (i ? campur(f, f, f, level[i - 1]) : f));

Object.assign(BUAT, {
  sifat: bertumpuk(
    (r) => { const p = { n: ulangi(() => r.int(24, 720), (x) => prima(x).length > 1 && prima(x).at(-1)[0] < 14) }; return ketik('banyakFaktor', p, [prima(p.n).reduce((a, [, k]) => a * (k + 1), 1)]); },
    (r) => { const p = { n: r.int(12, 260) }; return ketik('nolBelakang', p, [[5, 25, 125].reduce((a, x) => a + Math.floor(p.n / x), 0)]); },
    (r) => { const p = ulangi(() => ({ a: r.int(2, 9), n: r.int(20, 99), m: r.pilih([5, 7, 9, 10, 11, 13]) }), (x) => fpb(x.a, x.m) === 1 && putaran(x.a, x.m).length > 2), s = putaran(p.a, p.m); return ketik('sisaPangkat', p, [s[(p.n - 1) % s.length]]); },
    (r) => { const p = { n: ulangi(() => r.int(101, 989), (x) => Math.floor(x / 100) + (x % 100) < 90) }; return ketik('duaDigit', p, [99 - Math.floor(p.n / 100) - (p.n % 100)]); },
    (r) => { const p = { p: ulangi(() => r.int(11, 499), (x) => prima(x)[0][0] === x) }; return ketik('bedaKuadrat', p, [(p.p + 1) / 2, (p.p - 1) / 2]); },
  ),
  cacah: bertumpuk(
    campur(
      (r) => { const p = { n: r.int(3, 20) }; return ketik('persegiPapan', p, [jumlahKuadrat(p.n)]); },
      (r) => { const p = ulangi(() => ({ a: r.int(2, 9), b: r.int(2, 9) }), (x) => x.a !== x.b); return ketik('panjangPapan', p, [segitiga(p.a) * segitiga(p.b)]); },
    ),
    campur(
      (r) => { const p = { a: r.int(2, 6), b: r.int(2, 5) }; return ketik('jalanKotak', p, [kombi(p.a + p.b, p.b)]); },
      (r) => { const p = ulangi(() => ({ a: r.int(3, 6), b: r.int(3, 6), c: r.int(1, 5), d: r.int(1, 5) }), (x) => x.c < x.a && x.d < x.b); return ketik('jalanMampir', p, [kombi(p.c + p.d, p.d) * kombi(p.a - p.c + p.b - p.d, p.b - p.d)]); },
    ),
    (r) => { const p = ulangi(() => { const a = r.int(2, 6), b = r.int(3, 11); return { a, b, n: a * b * r.int(4, 30) }; }, (x) => x.a < x.b && fpb(x.a, x.b) === 1 && x.n <= 1000); return ketik('bukanKelipatan', p, [p.n - p.n / p.a - p.n / p.b + p.n / p.a / p.b]); },
    campur(
      (r) => { const p = ulangi(() => ({ n: r.int(4, 8), k: r.int(2, 4), v: r.int(0, 2) }), (x) => x.k < x.n - 1); return ketik('selaluDekat', p, [faktorial(p.n - p.k + 1) * faktorial(p.k)]); },
      (r) => { const p = { n: r.int(4, 8), v: r.int(0, 2) }; return ketik('tidakDekat', p, [faktorial(p.n) - 2 * faktorial(p.n - 1)]); },
    ),
    campur(
      (r) => { const p = { n: r.int(5, 18) }; return ketik('naikTangga', p, [tangga(p.n)]); },
      (r) => { const p = { n: r.int(6, 16), k: r.int(3, 4) }; return ketik('bagiPermen', p, [kombi(p.n - 1, p.k - 1)]); },
    ),
  ),
  bentuk: bertumpuk(
    (r) => { const n = r.pilih([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90]), p = { n, e: 360 / n }; return r.int(0, 1) ? ketik('sudutSegi', p, [180 - p.e]) : ketik('segiSudut', p, [n]); },
    (r) => { const p = { n: r.int(5, 40) }; return r.int(0, 1) ? ketik('diagonal', p, [(p.n * (p.n - 3)) / 2]) : ketik('dariDiagonal', { ...p, d: (p.n * (p.n - 3)) / 2 }, [p.n]); },
    (r) => { const p = ulangi(() => ({ j: r.int(1, 12), m: r.int(0, 5) * 10 }), (x) => (x.j * 30 - x.m * 5.5) % 180), x = Math.abs((p.j % 12) * 30 - p.m * 5.5); return ketik('sudutJam', p, [Math.min(x, 360 - x)], { jenis: 'jam', ...p }); },
    (r) => { const p = { n: r.int(3, 12), j: r.int(0, 3) }, k = p.n - 2; return ketik('kubusCat', p, [[k ** 3, 6 * k * k, 12 * k, p.n ** 3 - k ** 3][p.j]]); },
    campur(
      (r) => { const { a, b, c } = siku(r, 30); return ketik('tinggiSiku', { a: a * c, b: b * c, c: c * c }, [a * b]); },
      (r) => { const { a, b, c } = siku(r, 65); return ketik('lingkaranDalam', { a, b, c }, [(a + b - c) / 2]); },
    ),
  ),
  strategi: bertumpuk(
    campur(
      (r) => { const p = ulangi(() => ({ h: r.int(8, 60), u: r.int(3, 9), d: r.int(1, 6) }), (x) => x.d < x.u && x.h > 2 * x.u); return ketik('siputSumur', p, [Math.ceil((p.h - p.u) / (p.u - p.d)) + 1]); },
      (r) => { const k = r.pilih([3, 5, 7, 9]), t = r.int(k, 80); return ketik('beruntun', { k, s: k * t }, [t + (k - 1) / 2]); },
    ),
    (r) => { const p = { n: r.int(12, 2000) }; return ketik('seribuPintu', p, [Math.floor(Math.sqrt(p.n))]); },
    campur(
      (r) => { const p = { n: r.int(4, 243) }; let k = 0; while (3 ** k < p.n) k++; return ketik('koinRingan', p, [k]); },
      (r) => { const p = { k: r.int(2, 7) }; return ketik('koinSebanyak', p, [3 ** p.k]); },
    ),
    (r) => { const [a, b, c, d] = ulangi(() => [r.int(1, 4), r.int(2, 9), r.int(5, 14), r.int(8, 20)], (x) => x.every((y, i) => !i || y > x[i - 1])); return ketik('jembatan', { a, b, c, d }, [Math.min(a + 3 * b + d, 2 * a + b + c + d)]); },
    campur(
      (r) => { const p = { n: r.int(8, 500) }; let t = 1; while (segitiga(t) < p.n) t++; return ketik('duaTelur', p, [t]); },
      (r) => { const p = { t: r.int(4, 30) }; return ketik('telurSetinggi', p, [segitiga(p.t)]); },
    ),
  ),
});
