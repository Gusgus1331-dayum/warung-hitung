// Aturan mode topik (SD, SMP, SMA): pembuat soal SMP dan pemeriksa jawaban semua topik. Soal SD di sd.js, soal SMA di sma.js, soal Bursa di bursa.js.
// Tanpa DOM dan tanpa kalimat (kalimatnya di teks-remaja.js).
// `alat` menentukan cara menjawab. Alat bernilai (garis, bar, grafik, roda, data, ketik, pilih) dicek lewat `jawab`.
// Alat langkah (urut, suku, timbang) selesai kalau keadaannya sudah paling sederhana.
import { acakan, jumlah, pilihSegar } from './aturan.js';
import { hitung } from './jalur.js';

export const tidakNol = (r, a, b) => { let n; do n = r.int(a, b); while (!n); return n; };
export const ulangi = (buat, sah) => { let x; do x = buat(); while (!sah(x)); return x; };

/* ---------- Pembuat soal per topik, isi = [level 1..5] ----------
   Satu level mencampur beberapa jenis soal. `v` memilih ceritanya di teks-remaja.js. */

export const campur = (...f) => (r) => r.pilih(f)(r);
const garis = (kunci, p, jawab, batas, lompat, asal = p.a) => ({ alat: 'garis', teks: [kunci, p], min: -batas, maks: batas, asal, mulai: [asal], jawab: [jawab], lompat });
export const ketik = (kunci, p, jawab, gambar) => ({ alat: 'ketik', teks: [kunci, p], jawab, gambar });
export const kelipatan = (r, a, b, k) => r.int(a, b) * k;

// Segitiga siku-siku bersisi bulat dengan sisi miring sampai `maks`. Yang terlalu gepeng dibuang.
const TRIPEL = [];
for (let a = 3; a < 60; a++) for (let b = a + 1; b < a * 3.5; b++) { const c = Math.hypot(a, b); if (Number.isInteger(c) && c <= 65) TRIPEL.push([a, b, c]); }
export const siku = (r, maks) => { const [x, y, c] = r.pilih(TRIPEL.filter((t) => t[2] <= maks)); return r.int(0, 1) ? { a: x, b: y, c } : { a: y, b: x, c }; };

// Naik turun di garis bilangan. mundur = yang dicari angka awalnya.
const naikTurun = (sah, lompat) => (r) => { const p = ulangi(() => ({ a: r.int(-10, 10), b: tidakNol(r, -14, 14), v: r.int(0, 5) }), (x) => Math.abs(x.a + x.b) <= 10 && sah(x)); return garis('naikTurun', p, p.a + p.b, 10, lompat); };
const mundur = (sah) => (r) => { const p = ulangi(() => ({ a: r.int(-10, 10), b: tidakNol(r, -12, 12), v: r.int(0, 5) }), (x) => Math.abs(x.a + x.b) <= 10 && sah(x)); return garis('mundur', { ...p, h: p.a + p.b }, p.a, 10, false, p.a + p.b); };
const tandaAcak = (r, a, b) => r.int(a, b) * r.pilih([-1, 1]);

const urut = (isi, ...bentuk) => (r) => { const t = r.pilih(bentuk)(r); return { alat: 'urut', teks: ['urutan', { t }], t, isi }; };

export const bar = (kunci, p, total, jawab, x) => ({ alat: 'bar', teks: [kunci, p], total, langkah: total / 20, garis: 10, mulai: [0], jawab: [jawab], ...x });
const persen = (pilihan) => campur(
  (r) => { const p = { p: r.pilih(pilihan), T: kelipatan(r, 1, 20, 20) * 1000 }; return bar('persen', p, p.T, p.T * p.p / 100); },
  (r) => { const p = { p: r.pilih(pilihan), T: kelipatan(r, 1, 20, 20), v: r.int(0, 3) }; return bar('persenIsi', p, p.T, p.T * p.p / 100, { unit: '' }); },
  (r) => { const p = { p: r.pilih(pilihan), T: kelipatan(r, 1, 15, 20), v: r.int(0, 2) }; return ketik('berapaPersen', { ...p, S: p.T * p.p / 100 }, [p.p]); },
);
const rasio = (r) => ({ ...ulangi(() => ({ a: r.int(1, 7), b: r.int(1, 7) }), (x) => fpb(x.a, x.b) === 1 && x.a !== x.b), v: r.int(0, 3) });
export const fpb = (a, b) => (b ? fpb(b, a % b) : a);

const timbang = (kunci, p) => ({ alat: 'timbang', teks: [kunci, p], ...p });
const persamaan = (buat) => (r) => { const x = r.int(2, 15), p = buat(r, x); return timbang(!p.c && r.int(0, 2) === 0 ? 'tebakAngka' : 'persamaan', { c: 0, ...p, d: (p.a - (p.c || 0)) * x + p.b, x }); };

const titik = (kunci, p, jawab, x) => ({ alat: 'grafik', jenis: 'titik', teks: [kunci, p], mulai: [0, 0], jawab, ...x });
const bukanTengah = (x, y) => (x || y) && Math.abs(x) <= 5 && Math.abs(y) <= 5;
const lurus = (r, m, c) => {
  const x = r.kocok([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter((i) => Math.abs(m * i + c) <= 5)).slice(0, 2).sort((a, b) => a - b);
  const bintang = x.map((i) => [i, m * i + c]);
  return garisLurus('garis', { m, c, p: bintang[0], q: bintang[1] }, bintang);
};
const garisLurus = (kunci, p, bintang) => ({ alat: 'grafik', jenis: 'garis', teks: [kunci, p], mulai: [0, 0], jawab: [p.m, p.c], bintang });
const miringLewat = (besar) => (r) => { const p = ulangi(() => { const m = tidakNol(r, -besar, besar), c = r.int(-4, 4), x = tidakNol(r, -4, 4); return { m, c, x, y: m * x + c }; }, (q) => Math.abs(q.y) <= 5); return garisLurus('miringLewat', p, [[p.x, p.y]]); };

export const roda = (n, k, kunci, p) => ({ alat: 'roda', teks: [kunci, p], n, mulai: [0], jawab: [k] });
export const PECAHAN = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];

export const BUAT = {
  negatif: [
    campur(naikTurun((x) => Math.abs(x.b) <= 7, true), naikTurun((x) => Math.abs(x.b) <= 7, true), mundur((x) => Math.abs(x.b) <= 5)),
    campur(naikTurun((x) => x.a * (x.a + x.b) < 0, false), mundur((x) => x.a * (x.a + x.b) < 0)),
    campur(
      (r) => { const p = ulangi(() => ({ a: tidakNol(r, -13, 12), b: r.int(2, 12) }), (x) => x.a + x.b <= 15); return garis('kurangNegatif', p, p.a + p.b, 15, false); },
      (r) => { const p = ulangi(() => ({ a: tidakNol(r, -12, 13), b: r.int(2, 12) }), (x) => x.a - x.b >= -15); return garis('tambahNegatif', p, p.a - p.b, 15, false); },
    ),
    campur(
      (r) => { const a = tandaAcak(r, 2, 12), b = r.int(2, 9) * (a > 0 ? -1 : r.pilih([-1, 1])); return ketik('tanda', { a, op: '×', b, h: a * b }, [a * b]); },
      (r) => { const a = tandaAcak(r, 2, 12), b = r.int(2, 9) * (a > 0 ? -1 : r.pilih([-1, 1])); return ketik('tanda', { a: a * b, op: '÷', b, h: a }, [a]); },
      (r) => { const p = ulangi(() => ({ a: tandaAcak(r, 2, 5), b: tandaAcak(r, 2, 5), c: tandaAcak(r, 2, 4) }), (x) => Math.min(x.a, x.b, x.c) < 0); return ketik('tandaTiga', p, [p.a * p.b * p.c]); },
    ),
    campur(
      (r) => { const p = { a: r.int(4, 35), b: -r.int(2, 25), v: r.int(0, 2) }; return ketik('beda', p, [p.a - p.b]); },
      (r) => { const p = { a: -r.int(5, 40), b: r.int(5, 40) }; return ketik('duaKurang', p, [p.a - p.b]); },
      (r) => { const p = ulangi(() => ({ a: -r.int(2, 30), h: r.int(-25, 30) }), (x) => x.h !== x.a); return ketik('isiKosong', p, [p.h - p.a]); },
      (r) => { const p = { a: -r.int(3, 20), b: r.int(3, 25), c: r.int(3, 25) }; return ketik('tigaCampur', p, [p.a + p.b - p.c]); },
    ),
  ],
  urutan: [
    urut(false, (r) => [r.int(2, 30), '+', r.int(2, 9), '×', r.int(2, 9)], (r) => { const b = r.int(2, 9), c = r.int(2, 9); return [b * c + r.int(1, 30), '−', b, '×', c]; }, (r) => [r.int(2, 9), '×', r.int(2, 9), '+', r.int(2, 30)],
      (r) => { const c = r.int(2, 9); return [r.int(2, 30), '+', c * r.int(2, 9), '÷', c]; }, (r) => { const c = r.int(2, 9), h = r.int(2, 9); return [h + r.int(2, 30), '−', c * h, '÷', c]; }),
    urut(false, (r) => { const c = r.int(2, 5), d = r.int(1, 6); return [r.int(3, 9), '×', r.int(3, 9), '−', c * d, '÷', c]; }, (r) => [r.int(6, 20), '+', r.int(3, 9), '×', r.int(3, 6), '−', r.int(1, 9)], (r) => [r.int(2, 9), '×', r.int(2, 9), '+', r.int(2, 9), '×', r.int(2, 9)],
      (r) => { const b = r.int(2, 15); return [b + r.int(2, 20), '−', b, '+', r.int(2, 9), '×', r.int(2, 6)]; }, (r) => { const b = r.int(2, 8); return [b * r.int(2, 9), '÷', b, '×', r.int(2, 9)]; }),
    urut(true, (r) => ['(', r.int(3, 15), '+', r.int(2, 9), ')', '×', r.int(2, 6)], (r) => { const b = r.int(2, 9); return [r.int(2, 9), '×', '(', b + r.int(2, 9), '−', b, ')']; }, (r) => { const c = r.int(2, 9), h = r.int(3, 9), a = r.int(1, c * h - 1); return ['(', a, '+', c * h - a, ')', '÷', c]; },
      (r) => { const b = r.int(2, 15), c = r.int(2, 15); return [b + c + r.int(2, 30), '−', '(', b, '+', c, ')']; }, (r) => { const c = r.int(2, 9); return [r.int(20, 60), '−', '(', c + r.int(2, 9), '−', c, ')']; }),
    urut(true, (r) => { const c = r.int(2, 5); return [r.int(2, 9), '×', '(', c + r.int(2, 9), '−', c, ')', '+', r.int(2, 20)]; }, (r) => { const c = r.int(2, 6), d = r.int(2, 9); return ['(', r.int(2, 9) * c + d, '−', d, ')', '÷', c, '+', r.int(3, 9), '×', r.int(2, 6)]; },
      (r) => { const b = r.int(1, 6), c = r.int(1, 6), d = r.int(2, 6); return [(b + c) * d + r.int(2, 30), '−', '(', b, '+', c, ')', '×', d]; }, (r) => { const d = r.int(2, 9); return ['(', r.int(2, 9), '+', r.int(2, 9), ')', '×', '(', d + r.int(2, 6), '−', d, ')']; }, (r) => { const a = r.int(4, 9), b = r.int(4, 9), c = r.int(2, 7); return [a, '×', b, '−', '(', c, '+', r.int(2, 8), ')']; }),
    urut(true, (r) => { const a = r.int(5, 12), b = r.int(2, 5); return [a, '²', '−', b, '×', r.int(2, 5)]; }, (r) => { const b = r.int(2, 6); return ['(', b + r.int(2, 9), '−', b, ')', '²', '+', b, '×', r.int(2, 9)]; }, (r) => [r.int(2, 9), '²', '+', r.int(2, 9), '²'], (r) => ['(', r.int(1, 6), '+', r.int(1, 5), ')', '²', '−', r.int(1, 3)],
      (r) => [r.int(2, 6), '×', r.int(2, 7), '²'], (r) => { const a = r.int(3, 7); return ['(', a, '²', '−', r.int(1, a * a - 2), ')', '×', r.int(2, 4)]; }),
  ],
  persen: [
    persen([10, 20, 25, 50, 75]),
    persen([5, 15, 30, 35, 40, 45, 60, 65, 70, 80, 85, 90]),
    campur(
      (r) => { const p = { p: r.int(1, 14) * 5, T: kelipatan(r, 1, 20, 20) * 1000, v: r.int(0, 5) }; return bar('diskon', p, p.T, p.T * (100 - p.p) / 100, { mulai: [p.T] }); },
      (r) => { const p = { p: r.int(1, 10) * 5, T: kelipatan(r, 1, 20, 20), v: r.int(0, 2) }; return ketik('naikPersen', p, [p.T * (100 + p.p) / 100]); },
    ),
    campur(
      (r) => { const p = { ...rasio(r), k: r.int(3, 12) * 10 }; return bar('rasio', p, (p.a + p.b) * p.k, p.a * p.k, { langkah: 10, garis: 0, rasio: p.v }); },
      (r) => { const p = { ...rasio(r), k: r.int(2, 15) }; return ketik('bagiUang', p, [p.a * p.k]); },
      (r) => { const p = { k: r.pilih([2, 3, 4, 5, 10, 20, 25, 50]), n: r.int(3, 15), v: r.int(0, 1) }; return ketik('skala', p, [p.v ? p.n : p.k * p.n]); },
    ),
    campur(
      (r) => { const p = { p: r.pilih([10, 20, 25, 40, 50, 60, 75]), T: kelipatan(r, 1, 20, 20), v: r.int(0, 5) }; return ketik('hargaAwal', { ...p, S: p.T * (100 - p.p) / 100 }, [p.T]); },
      (r) => { const p = { p: r.int(1, 12) * 5, T: kelipatan(r, 1, 15, 20), v: r.int(0, 2) }; return ketik('untung', { ...p, S: p.T * (100 + p.p) / 100 }, [p.p]); },
    ),
  ],
  aljabar: [
    (r) => suku(r, [['x', r.int(1, 9)], ['x', r.int(1, 9)], ['', r.int(1, 12)], ['', r.int(1, 12)]]),
    (r) => suku(r, ulangi(() => [['x', r.int(3, 9)], ['x', -r.int(1, 7)], ['y', r.int(1, 6)], ['y', r.int(1, 6)], ['', r.int(1, 9)], ['', -r.int(1, 9)]], (t) => t[0][1] + t[1][1] && t[4][1] + t[5][1])),
    campur(
      (r) => { const p = { a: r.int(2, 9), b: tidakNol(r, -12, 12), x: r.int(2, 10) }; return ketik('gantiX', p, [p.a * p.x + p.b]); },
      (r) => { const p = ulangi(() => ({ a: r.int(2, 6), b: tidakNol(r, -7, 9), x: r.int(2, 10) }), (q) => q.x + q.b > 0); return ketik('gantiKurung', p, [p.a * (p.x + p.b)]); },
      (r) => { const p = { b: tidakNol(r, -9, 12), x: r.int(2, 10) }; return ketik('gantiKuadrat', p, [p.x * p.x + p.b]); },
      (r) => { const p = { a: r.int(2, 6), b: r.int(2, 6), x: r.int(2, 9), y: r.int(2, 9) }; return ketik('gantiXY', p, [p.a * p.x + p.b * p.y]); },
    ),
    campur(
      (r) => { const p = { a: r.int(2, 9), b: tidakNol(r, -9, 9) }; return ketik('kurung', p, [p.a, p.a * Math.abs(p.b)]); },
      (r) => { const p = { a: r.int(2, 7), k: r.int(2, 5), b: tidakNol(r, -9, 9) }; return ketik('kurungDalam', p, [p.a * p.k, p.a * Math.abs(p.b)]); },
      (r) => { const p = { a: r.int(2, 9), b: r.int(2, 12) }; return ketik('faktor', p, [p.b]); },
    ),
    campur(
      (r) => { const p = { a: r.int(2, 7), b: r.int(2, 9), c: r.int(2, 9) }; return ketik('kurungTambah', p, [p.a + p.c, p.a * p.b]); },
      (r) => { const a = r.int(4, 9), p = { a, b: r.int(2, 9), c: r.int(2, a - 2) }; return ketik('kurungKurang', p, [p.a - p.c, p.a * p.b]); },
      (r) => { const p = { a: r.int(2, 6), b: r.int(1, 7), c: r.int(2, 6), d: r.int(1, 7) }; return ketik('kurungDua', p, [p.a + p.c, p.a * p.b + p.c * p.d]); },
    ),
  ],
  persamaan: [
    campur(persamaan((r) => ({ a: 1, b: tidakNol(r, -14, 14) })), persamaan((r) => ({ a: r.int(2, 8), b: 0 }))),
    persamaan((r) => ({ a: r.int(2, 6), b: r.int(1, 20) })),
    persamaan((r) => ({ a: r.int(2, 7), b: -r.int(1, 12) })),
    persamaan((r) => { const c = r.int(1, 4); return { a: c + r.int(1, 4), b: r.int(1, 15), c }; }),
    (r) => { const p = { a: r.int(2, 7), b: r.int(2, 20), c: 0, x: r.int(3, 15), v: r.int(0, 5) }; return timbang('belanja', { ...p, d: p.a * p.x + p.b }); },
  ],
  grafik: [
    campur(
      (r) => { const p = ulangi(() => ({ x: r.int(-5, 5), y: r.int(-5, 5) }), (q) => q.x || q.y); return titik('titik', p, [p.x, p.y]); },
      (r) => { const p = ulangi(() => ({ x: r.int(-5, 5), y: r.int(-5, 5), dx: tidakNol(r, -6, 6), dy: tidakNol(r, -6, 6) }), (q) => bukanTengah(q.x + q.dx, q.y + q.dy)); return titik('geserTitik', p, [p.x + p.dx, p.y + p.dy], { bintang: [[p.x, p.y]] }); },
      (r) => { const p = { x: tidakNol(r, -5, 5), y: tidakNol(r, -5, 5), tegak: r.int(0, 1) }; return titik('cermin', p, p.tegak ? [-p.x, p.y] : [p.x, -p.y], { bintang: [[p.x, p.y]] }); },
    ),
    campur((r) => lurus(r, r.int(1, 2), r.int(-4, 4)), (r) => lurus(r, r.int(1, 3), r.int(-3, 3)), miringLewat(1)),
    campur((r) => lurus(r, tidakNol(r, -3, 3), r.int(-3, 3)), miringLewat(3)),
    campur(
      (r) => { const v = r.int(0, 5), p = v < 3 ? { m: r.int(1, 3), c: r.int(0, 4), v } : { m: -r.int(1, 3), c: r.int(2, 5), v }; return garisLurus('tarif', p, []); },
      (r) => { const v = r.int(0, 5), g = r.int(2, 9), n = r.int(2, 9), p = v < 3 ? { m: g, c: r.int(2, 20), n, v } : { m: -g, c: g * n + r.int(1, 20), n, v }; return ketik('tarifHitung', p, [p.m * n + p.c]); },
    ),
    (r) => {
      const p = ulangi(() => { const x = r.int(-4, 4), y = r.int(-4, 4), m = tidakNol(r, -2, 3), n = tidakNol(r, -3, 2); return { x, y, m, n, c: y - m * x, d: y - n * x }; }, (q) => q.m !== q.n && (q.x || q.y) && Math.abs(q.c) < 10 && Math.abs(q.d) < 10);
      return titik('duaRumus', p, [p.x, p.y], { rumus: [[p.m, p.c], [p.n, p.d]] });
    },
  ],
  segitiga: [
    campur(
      (r) => { const p = ulangi(() => ({ a: r.int(25, 110), b: r.int(25, 90) }), (x) => x.a + x.b <= 155); return ketik('sudut', p, [180 - p.a - p.b], { jenis: 'sudut', ...p, label: [p.a + '°', p.b + '°', '?'] }); },
      (r) => { const p = { a: r.int(20, 160) }; return ketik('sudutLurus', p, [180 - p.a], { jenis: 'lurus', ...p }); },
      (r) => { const p = { p: r.int(10, 65) * 2 }, a = (180 - p.p) / 2; return ketik('samaKaki', p, [a], { jenis: 'sudut', a, b: a, label: ['?', '', p.p + '°'] }); },
      (r) => { const p = ulangi(() => ({ a: r.int(60, 125), b: r.int(60, 125), c: r.int(60, 125) }), (x) => { const d = 360 - x.a - x.b - x.c; return d >= 50 && d <= 140; }); return ketik('segiempat', p, [360 - p.a - p.b - p.c], { jenis: 'segiempat', ...p }); },
    ),
    campur(
      (r) => { const p = siku(r, 30); return ketik('miringPelan', p, [p.a * p.a + p.b * p.b, p.c], { jenis: 'siku', ...p, cari: 'c' }); },
      (r) => { const a = r.int(2, 12), b = r.int(2, 12); return ketik('luasKotak', { A: a * a, B: b * b }, [a * a + b * b], { jenis: 'siku', a: 3, b: 4, c: 5, label: [a * a, b * b, '?'] }); },
    ),
    campur(
      (r) => { const p = siku(r, 52); return ketik('miring', p, [p.c], { jenis: 'siku', ...p, cari: 'c' }); },
      (r) => { const p = siku(r, 40); return ketik('keliling', p, [p.a + p.b + p.c], { jenis: 'siku', ...p, cari: 'c' }); },
      (r) => { const p = ulangi(() => ({ a: r.int(3, 16), b: r.int(3, 16) }), (x) => x.a * x.b % 2 === 0 && x.b < x.a * 4 && x.a < x.b * 3); return ketik('luas', p, [p.a * p.b / 2], { jenis: 'siku', ...p, c: '', label: [p.a, p.b, ''] }); },
    ),
    campur(
      (r) => { const p = siku(r, 52); return ketik('tegak', p, [p.a], { jenis: 'siku', ...p, cari: 'a' }); },
      (r) => { const a = r.int(2, 12), b = r.int(2, 12); return ketik('luasKotakTegak', { C: a * a + b * b, B: b * b }, [a * a], { jenis: 'siku', a: 3, b: 4, c: 5, label: ['?', b * b, a * a + b * b] }); },
    ),
    campur(
      (r) => { const p = ulangi(() => ({ ...siku(r, 65), v: r.int(0, 2) }), (x) => x.v === 1 || x.c >= 20); return ketik('ceritaTegak', p, [p.a], { jenis: 'siku', ...p, cari: 'a' }); },
      (r) => { const p = { ...siku(r, 65), v: r.int(0, 2) }; return ketik('ceritaMiring', p, [p.c], { jenis: 'siku', ...p, cari: 'c' }); },
      (r) => { const p = { ...siku(r, 65), v: r.int(0, 2) }; return ketik('hemat', p, [p.a + p.b - p.c], { jenis: 'siku', ...p, cari: 'c' }); },
    ),
  ],
  data: [
    campur((r) => { const n = r.int(4, 12), k = r.int(1, n - 1); return roda(n, k, 'peluang', { k, n }); }, (r) => { const n = r.int(4, 12), k = r.int(1, n - 1); return roda(n, n - k, 'bukanMerah', { k, n }); }),
    campur(
      (r) => { const [p, q] = r.pilih(PECAHAN), m = r.int(2, Math.floor(20 / q)); return roda(q * m, p * m, 'peluangSama', { p, q, m, n: q * m, k: p * m }); },
      (r) => { const [p, q] = r.pilih(PECAHAN), m = r.int(2, 12); return ketik('pecahanSama', { p, q, n: q * m, m }, [p * m]); },
    ),
    campur(
      (r) => { const n = r.pilih([4, 5, 10, 20]), k = r.int(1, n - 1); return roda(n, k, 'peluangPersen', { n, k, p: k * 100 / n }); },
      (r) => { const [p, q] = r.pilih(PECAHAN), m = r.int(3, 15); return ketik('harapan', { p, q, n: q * m, m, v: r.int(0, 2) }, [p * m]); },
    ),
    campur(
      (r) => { const p = ulangi(() => { const x = Array.from({ length: 3 }, () => r.int(2, 12)), m = r.int(4, 11); return { x, m, z: m * 4 - jumlah(x), v: r.int(0, 2) }; }, (q) => q.z >= 1 && q.z <= 15 && new Set(q.x).size > 1); return { alat: 'data', teks: ['rataRata', p], isi: p.x, rata: p.m, maks: 15, mulai: [0], jawab: [p.z] }; },
      (r) => { const p = { x: Array.from({ length: 5 }, () => r.int(1, 30)) }; return ketik('median', p, [[...p.x].sort((a, b) => a - b)[2]]); },
      (r) => { const p = ulangi(() => ({ x: Array.from({ length: 4 }, () => r.int(2, 20)) }), (q) => jumlah(q.x) % 4 === 0 && new Set(q.x).size > 1); return ketik('rataHitung', p, [jumlah(p.x) / 4]); },
    ),
    campur(
      (r) => { const p = ulangi(() => { const n = r.int(3, 6), m = r.int(50, 90), h = m + tidakNol(r, -5, 5); return { n, m, h, z: (n + 1) * h - n * m }; }, (q) => q.z >= 20 && q.z <= 100); return ketik('rataBaru', p, [p.h]); },
      (r) => { const p = ulangi(() => { const n = r.int(3, 6), m = r.int(50, 90), h = m + r.int(1, 5); return { n, m, h, z: (n + 1) * h - n * m }; }, (q) => q.z >= 20 && q.z <= 100); return ketik('nilaiPerlu', p, [p.z]); },
      (r) => { const p = ulangi(() => ({ n: r.int(2, 6), m: r.int(5, 20), k: r.int(2, 6), o: r.int(5, 20) }), (q) => q.m !== q.o && (q.n * q.m + q.k * q.o) % (q.n + q.k) === 0); return ketik('rataGabung', p, [(p.n * p.m + p.k * p.o) / (p.n + p.k)]); },
    ),
  ],
};

const suku = (r, isi) => { const s = r.kocok(isi).map(([v, n]) => ({ v, n })); return { alat: 'suku', teks: ['suku', { s }], suku: s }; };
export const buatRemaja = (topik, lv, seed) => ({ ...BUAT[topik][lv - 1](acakan(seed)), seed });

/* ---------- Pencegah soal kembar ---------- */

// Ringkasan satu soal: angkanya, jawabannya, dan ceritanya.
export function sidik(s) {
  const { v, ...p } = s.teks[1];
  const jawab = s.jawab ?? s.x ?? (s.t && s.t.join('')) ?? s.suku;
  return { angka: s.teks[0] + JSON.stringify(s.suku ?? p), jawab: s.alat === 'pilih' ? '' + s.seed : JSON.stringify(jawab), kunci: s.teks[0], cerita: s.teks[0] + (v ?? '') };
}
// Latihan campur: soal yang pernah salah lebih dulu, sisanya dari level yang sudah selesai. Topik yang sama tidak berurutan.
export const SOAL_CAMPUR = 8;
export function susunCampur(level, ulang, seedBaru) {
  const r = acakan(seedBaru()), isi = r.kocok(ulang).slice(0, 4), topik = (x) => x.id.split('-')[0];
  const seri = (id) => isi.reduce((n, x) => n + 10 * (topik(x) === topik({ id })) + (x.id === id), 0); // topik yang paling sedikit diisi dulu
  while (isi.length < SOAL_CAMPUR) isi.push({ id: r.kocok(level).reduce((a, b) => (seri(b) < seri(a) ? b : a)) });
  const urut = [];
  for (const sisa = r.kocok(isi); sisa.length;) {
    const banyak = (x) => sisa.filter((y) => topik(y) === topik(x)).length, boleh = sisa.filter((x) => !urut.length || topik(x) !== topik(urut.at(-1)));
    const x = (boleh.length ? boleh : sisa).reduce((a, b) => (banyak(b) > banyak(a) ? b : a)); // topik terbanyak dulu, supaya tidak menumpuk di akhir
    urut.push(...sisa.splice(sisa.indexOf(x), 1));
  }
  return urut;
}
export const soalSegar = (topik, lv, lama, seedBaru) => pilihSegar(() => buatRemaja(topik, lv, seedBaru()), sidik, lama);

/* ---------- Keadaan dan pemeriksa ---------- */

export const awal = (s) => ({ nilai: s.mulai ?? (s.jawab || []).map(() => ''), t: s.t, suku: s.suku, sisi: s.alat === 'timbang' ? { a: s.a, b: s.b, c: s.c, d: s.d } : null });

export function selesai(s, k) {
  if (s.alat === 'urut') return k.t.length === 1;
  if (s.alat === 'suku') return new Set(k.suku.map((x) => x.v)).size === k.suku.length;
  if (s.alat === 'timbang') return !jarak(k.sisi);
  return k.nilai.every((x, i) => x !== '' && Number(x) === s.jawab[i]);
}

// Urutan hitung. Pangkat dulu, lalu kali bagi, lalu tambah kurang. Yang setara dari kiri. Isi kurung dianggap terpisah.
const KUAT = { '+': 1, '−': 1, '×': 2, '÷': 2, '²': 3 };
export function bolehHitung(t, i) {
  if (typeof t[i - 1] !== 'number') return false;
  if (t[i] === '²') return true;
  return typeof t[i + 1] === 'number' && !(KUAT[t[i - 2]] >= KUAT[t[i]]) && !(KUAT[t[i + 2]] > KUAT[t[i]]);
}
export const hasilHitung = (t, i) => (t[i] === '²' ? t[i - 1] ** 2 : hitung(t[i - 1], t[i], t[i + 1]));
export function kerjakan(t, i) {
  const x = [...t];
  x.splice(i - 1, t[i] === '²' ? 2 : 3, hasilHitung(t, i));
  const b = x.findIndex((y, j) => y === '(' && x[j + 2] === ')');
  if (b >= 0) x.splice(b, 3, x[b + 1]);
  return x;
}

// Suku sejenis digabung. Yang jadi nol hilang.
export function gabung(suku, i, j) {
  if (suku[i].v !== suku[j].v) return null;
  const n = suku[i].n + suku[j].n;
  return suku.flatMap((x, k) => (k === i ? (n ? [{ v: x.v, n }] : []) : k === j ? [] : [x]));
}

// Timbangan ax + b = cx + d. jarak = banyak langkah tersisa sampai x sendirian.
export const jarak = ({ a, b, c }) => (c !== 0) + (b !== 0) + (a - c !== 1);
export function pilihanSisi({ a, b, c }) {
  const p = [];
  if (b) p.push({ op: b > 0 ? '−' : '+', n: Math.abs(b) }, { op: b > 0 ? '+' : '−', n: Math.abs(b) });
  if (c) p.push({ op: '−', n: c, x: true }, { op: '+', n: c, x: true });
  if (a > 1) p.push({ op: '÷', n: a }, { op: '−', n: a });
  return p.filter((l, i) => p.findIndex((m) => m.op === l.op && m.n === l.n && m.x === l.x) === i).sort((x, y) => (x.op + x.n + !!x.x < y.op + y.n + !!y.x ? -1 : 1));
}
// Dikerjakan ke dua sisi sekaligus. Null kalau ada yang jadi pecahan.
export function keduaSisi({ a, b, c, d }, { op, n, x }) {
  const s = op === '−' ? -n : n;
  const h = op === '÷' ? [a / n, b / n, c / n, d / n] : x ? [a + s, b, c + s, d] : [a, b + s, c, d + s];
  return h.every(Number.isInteger) ? { a: h[0], b: h[1], c: h[2], d: h[3] } : null;
}
