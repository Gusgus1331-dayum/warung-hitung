// Pembuat soal kelas 4 sampai 6. Kalimatnya di teks-sd.js.
import { BUAT, campur, ketik, roda, bar, ulangi, fpb, PECAHAN } from './remaja.js';

const kpk = (a, b) => (a * b) / fpb(a, b);
const bukanPuluhan = (r, a, b) => ulangi(() => r.int(a, b), (n) => n % 10);
const lima = (r, a, b) => r.int(a / 5, b / 5) * 5; // kelipatan lima, untuk menit
const ratus = (r, a, b) => r.int(a, b) * 500; // harga kelipatan Rp500
const pecahan = (r, maks = 9) => ulangi(() => ({ p: r.int(1, maks - 1), q: r.int(2, maks) }), (x) => x.p < x.q && fpb(x.p, x.q) === 1);
const duaPecahan = (r) => ulangi(() => { const a = pecahan(r, 8), b = pecahan(r, 8); return { p: a.p, q: a.q, s: b.p, t: b.q, k: kpk(a.q, b.q) }; }, (x) => x.q !== x.t && x.k <= 24);
const persegi = (r, a, b) => ulangi(() => ({ p: r.int(a + 1, b), l: r.int(a, b - 1) }), (x) => x.p > x.l && x.p < x.l * 3);
const jalan = (r) => { const v = r.int(0, 2); return { v, k: lima(r, [10, 30, 40][v], [20, 60, 80][v]), t: r.int(2, 6) }; }; // sepeda, motor, bus
const waktu = (r) => { const p = ulangi(() => ({ j: r.int(6, 19), m: lima(r, 0, 55), n: lima(r, 15, 170), v: r.int(0, 3) }), (x) => (x.m + x.n) % 60); const s = p.j * 60 + p.m + p.n; return { ...p, J: Math.floor(s / 60), M: s % 60 }; };

Object.assign(BUAT, {
  kalibagi: [
    campur(
      (r) => { const p = { a: r.int(6, 9), b: r.int(3, 12) }; return ketik('kali', r.int(0, 1) ? p : { a: p.b, b: p.a }, [p.a * p.b]); },
      (r) => { const b = r.int(6, 9), h = r.int(3, 12); return ketik('bagi', { a: b * h, b }, [h]); },
      (r) => { const a = r.int(6, 9), h = r.int(3, 12); return ketik('kaliKosong', { a, h: a * h }, [h]); },
    ),
    campur(
      (r) => { const p = { a: r.int(2, 9), m: r.pilih([10, 100]), b: r.int(2, 9), n: r.pilih([1, 10]) }; return ketik('kaliNol', p, [p.a * p.m * p.b * p.n]); },
      (r) => { const b = r.int(2, 9), h = r.int(2, 9), n = r.pilih([1, 10]); return ketik('bagiNol', { a: b * h * n * 10, b: b * 10 }, [h * n]); },
    ),
    campur(
      (r) => { const p = { a: bukanPuluhan(r, 12, 99), b: r.int(3, 9) }; return ketik('kaliBelah', p, [p.a * p.b]); },
      (r) => { const p = { a: bukanPuluhan(r, 12, 45), b: bukanPuluhan(r, 11, 29) }; return ketik('kaliDua', p, [p.a * p.b]); },
    ),
    campur(
      (r) => { const b = r.int(3, 9), h = bukanPuluhan(r, 12, 99); return ketik('bagiBesar', { a: b * h, b }, [h]); },
      (r) => { const b = r.int(3, 9), h = r.int(5, 30), s = r.int(1, b - 1); return ketik('bagiSisa', { a: b * h + s, b }, [h, s]); },
      (r) => { const p = ulangi(() => ({ n: r.int(20, 99), k: r.int(4, 12), v: r.int(0, 3) }), (x) => x.n % x.k); return ketik('kemasan', p, [Math.ceil(p.n / p.k)]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(3, 15), b: r.int(3, 15), c: r.int(0, 2) }), (x) => x.a < x.b && x.b % x.a && kpk(x.a, x.b) <= 90); return ketik(p.c ? 'lampu' : 'kpk', { a: p.a, b: p.b }, [kpk(p.a, p.b)]); },
      (r) => { const p = ulangi(() => { const g = r.int(3, 12); return { a: g * r.int(2, 6), b: g * r.int(2, 7) }; }, (x) => x.a < x.b && x.b % x.a && x.b <= 72); return ketik(r.int(0, 1) ? 'bingkisan' : 'fpb', p, [fpb(p.a, p.b)]); },
    ),
  ],
  pecahan: [
    campur(
      (r) => { const q = r.int(3, 10), p = r.int(1, q - 1); return roda(q, p, 'warnai', { p, q }); },
      (r) => { const n = r.int(3, 12), k = r.int(1, n - 1); return ketik('bacaPecahan', { k, n }, [k, n], { jenis: 'pecahan', k, n }); },
      (r) => { const n = r.int(4, 12), k = r.int(1, n - 1); return ketik('sisaPizza', { k, n, v: r.int(0, 2) }, [n - k]); },
    ),
    campur(
      (r) => { const p = pecahan(r), m = r.int(2, 6); return ketik('senilai', { ...p, m }, [p.p * m]); },
      (r) => { const { p, q } = pecahan(r), m = r.int(2, 6); return ketik('sederhana', { a: p * m, b: q * m }, [p, q]); },
    ),
    (r) => { const p = duaPecahan(r); return ketik('samakan', p, [p.p * p.k / p.q, p.s * p.k / p.t]); },
    campur(
      (r) => { const p = duaPecahan(r); return ketik('tambahPecahan', p, [p.p * p.k / p.q + p.s * p.k / p.t]); },
      (r) => { const p = ulangi(() => duaPecahan(r), (x) => x.p / x.q > x.s / x.t); return ketik('kurangPecahan', p, [p.p * p.k / p.q - p.s * p.k / p.t]); },
    ),
    campur(
      (r) => { const [p, q] = r.pilih(PECAHAN), m = r.int(3, 9), T = q * m; return bar('bagian', { p, q, T, v: r.int(0, 3) }, T, p * m, { unit: '', langkah: 1, garis: q }); },
      (r) => { const [p, q] = r.pilih(PECAHAN), [s, t] = r.pilih(PECAHAN), g = fpb(p * s, q * t); return ketik('kaliPecahan', { p, q, s, t }, [p * s / g, q * t / g]); },
      (r) => { const { p, q } = pecahan(r, 6), a = r.int(1, 9); return ketik('campuran', { a, p, q }, [a * q + p]); },
      (r) => { const p = { n: r.int(2, 9), q: r.int(2, 6), v: r.int(0, 2) }; return ketik('bungkus', p, [p.n * p.q]); },
    ),
  ],
  desimal: [
    campur((r) => { const n = bukanPuluhan(r, 1, 99); return ketik('perSepuluh', { n, d: 10 }, [n]); }, (r) => { const n = bukanPuluhan(r, 1, 199); return ketik('perSepuluh', { n, d: 100 }, [n]); }),
    (r) => { const p = ulangi(() => ({ a: bukanPuluhan(r, 5, 99), b: bukanPuluhan(r, 5, 99), op: r.pilih(['+', '−']) }), (x) => x.op === '+' || x.a > x.b + 9), h = p.op === '+' ? p.a + p.b : p.a - p.b; return ketik('desimalHitung', p, [Math.floor(h / 10), h % 10]); },
    campur(
      (r) => { const p = { n: bukanPuluhan(r, 5, 99), u: r.int(0, 4) }; return ketik('ubahSatuan', p, [p.n * [100, 100, 10, 100, 1][p.u]]); },
      (r) => { const p = { a: r.int(1, 9), b: r.int(1, 19) * 50, u: r.pilih([0, 1, 3]) }; return ketik('pisahSatuan', p, [p.a, p.b]); },
    ),
    campur(
      (r) => { const n = r.int(1, 99); return ketik('desimalPersen', { n }, [n]); },
      (r) => { const q = r.pilih([2, 4, 5, 10, 20, 25, 50]), p = r.int(1, q - 1); return ketik('pecahanPersen', { p, q }, [p * 100 / q]); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: bukanPuluhan(r, 2, 99), b: r.int(2, 40) }), (x) => (x.a * x.b) % 10 === 0); return ketik('kaliDesimal', p, [p.a * p.b / 10]); },
      (r) => { const p = ulangi(() => ({ a: bukanPuluhan(r, 5, 55), h: r.int(6, 40), v: r.int(0, 3) }), (x) => (x.a * x.h) % 10 === 0); return ketik('hargaKilo', p, [p.a * p.h / 10]); },
    ),
  ],
  waktu: [
    campur(
      (r) => { const p = { j: r.int(1, 12), m: lima(r, 0, 55) }; return ketik('bacaJam', p, [p.j, p.m], { jenis: 'jam', ...p }); },
      (r) => { const p = { j: r.int(1, 12), m: lima(r, 5, 55) }; return ketik('menitLagi', p, [60 - p.m], { jenis: 'jam', ...p }); },
    ),
    (r) => { const p = waktu(r); return ketik('berapaLama', p, [p.n]); },
    campur((r) => { const p = waktu(r); return ketik('selesaiJam', p, [p.J, p.M]); }, (r) => { const p = ulangi(() => waktu(r), (x) => x.m); return ketik('mulaiJam', p, [p.j, p.m]); }),
    campur(
      (r) => { const p = { j: r.int(1, 6), m: lima(r, 5, 55) }; return ketik('jamKeMenit', p, [p.j * 60 + p.m]); },
      (r) => { const j = r.int(1, 6), m = lima(r, 5, 55); return ketik('menitKeJam', { n: j * 60 + m }, [j, m]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(1, 6) }; return ketik('mingguKeHari', p, [p.a * 7 + p.b]); },
    ),
    campur(
      (r) => { const p = jalan(r); return ketik('jarakTempuh', p, [p.k * p.t]); },
      (r) => { const { k, t, v } = jalan(r); return ketik('lamaJalan', { k, s: k * t, v }, [t]); },
      (r) => { const { k, t, v } = jalan(r); return ketik('kecepatan', { t, s: k * t, v }, [k]); },
    ),
  ],
  bangun: [
    campur(
      (r) => { const p = persegi(r, 3, 15); return ketik('luasPersegi', p, [p.p * p.l], { jenis: 'persegi', ...p }); },
      (r) => { const p = persegi(r, 3, 25); return ketik('kelilingPersegi', p, [2 * (p.p + p.l)], { jenis: 'persegi', ...p }); },
    ),
    campur(
      (r) => { const { p, l } = persegi(r, 3, 15); return ketik('sisiDariLuas', { p, L: p * l }, [l], { jenis: 'persegi', p, l, tanya: true }); },
      (r) => { const { p, l } = persegi(r, 3, 25); return ketik('sisiDariKeliling', { p, K: 2 * (p + l) }, [l], { jenis: 'persegi', p, l, tanya: true }); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(3, 16), b: r.int(3, 16) }), (x) => x.a * x.b % 2 === 0 && x.b < x.a * 4 && x.a < x.b * 3); return ketik('luasSegitiga', p, [p.a * p.b / 2], { jenis: 'siku', ...p, label: [p.a, p.b, ''] }); },
      (r) => { const p = { a: r.int(5, 18), t: r.int(3, 12) }; return ketik('luasJajar', p, [p.a * p.t], { jenis: 'jajar', ...p }); },
    ),
    campur(...['luasL', 'kelilingL'].map((kunci) => (r) => { const { p, l } = ulangi(() => persegi(r, 5, 14), (x) => x.p < x.l * 2), a = r.int(2, p - 2), b = r.int(2, l - 2), q = { p, l, a, b }; return ketik(kunci, q, [kunci === 'luasL' ? p * l - a * b : 2 * (p + l)], { jenis: 'el', ...q }); })),
    campur(
      (r) => { const p = { ...persegi(r, 2, 10), t: r.int(2, 10) }; return ketik('volume', p, [p.p * p.l * p.t], { jenis: 'balok', ...p }); },
      (r) => { const { p, l } = persegi(r, 2, 10), t = r.int(2, 10); return ketik('tinggiBalok', { p, l, V: p * l * t }, [t], { jenis: 'balok', p, l, t: '?' }); },
      (r) => { const p = { p: r.int(4, 10) * 10, l: r.int(2, 5) * 10, t: r.int(2, 6) * 10 }; return ketik('akuarium', p, [p.p * p.l * p.t / 1000], { jenis: 'balok', ...p }); },
    ),
  ],
  uang: [
    campur(
      (r) => { const p = ulangi(() => ({ B: r.pilih([10, 20, 50, 100]) * 1000, h: ratus(r, 3, 195), v: r.int(0, 5) }), (x) => x.h < x.B && x.h > x.B / 5); return ketik('kembalian', p, [p.B - p.h]); },
      (r) => { const p = ulangi(() => ({ a: ratus(r, 4, 100), h: ratus(r, 10, 160), v: r.int(0, 5) }), (x) => x.h > x.a); return ketik('uangKurang', p, [p.h - p.a]); },
    ),
    (r) => { const p = { a: r.int(2, 6), x: ratus(r, 2, 16), b: r.int(1, 5), y: ratus(r, 3, 20), v: r.int(0, 3) }; return ketik('totalBelanja', p, [p.a * p.x + p.b * p.y]); },
    campur(
      (r) => { const n = r.int(2, 9), h = ratus(r, 2, 20); return ketik('hargaSatuan', { n, T: n * h, v: r.int(0, 5) }, [h]); },
      (r) => { const n = r.int(2, 6), h = ratus(r, 2, 16), k = ulangi(() => r.int(2, 9), (x) => x !== n); return ketik('hargaLain', { n, T: n * h, k, v: r.int(0, 5) }, [h * k]); },
    ),
    campur(
      (r) => { const b = ratus(r, 2, 30), u = ratus(r, 1, 8), n = r.int(2, 12); return ketik('untungTotal', { n, b, j: b + u, v: r.int(0, 3) }, [u * n]); },
      (r) => { const p = { T: r.int(2, 45) * 2000, p: r.pilih([10, 20, 25, 50]), v: r.int(0, 5) }; return ketik('hargaDiskon', p, [p.T * (100 - p.p) / 100]); },
    ),
    (r) => { const p = ulangi(() => ({ T: r.int(8, 60) * 5000, a: r.int(0, 10) * 5000, s: r.pilih([5, 10, 15, 20, 25]) * 1000, v: r.int(0, 3) }), (x) => { const n = (x.T - x.a) / x.s; return n > 2 && n <= 20; }); return ketik('nabung', p, [Math.ceil((p.T - p.a) / p.s)]); },
  ],
});
