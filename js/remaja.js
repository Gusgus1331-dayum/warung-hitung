// Aturan mode remaja: pembuat soal dan pemeriksa jawaban. Tanpa DOM dan tanpa kalimat (kalimatnya di teks-remaja.js).
// `alat` menentukan cara menjawab. Alat bernilai (garis, bar, grafik, roda, data, ketik) dicek lewat `jawab`.
// Alat langkah (urut, suku, timbang) selesai kalau keadaannya sudah paling sederhana.
import { acakan, jumlah } from './aturan.js';
import { hitung } from './jalur.js';

export const SOAL_PER_TOPIK = 5;
const tidakNol = (r, a, b) => { let n; do n = r.int(a, b); while (!n); return n; };
const ulangi = (buat, sah) => { let x; do x = buat(); while (!sah(x)); return x; };

/* ---------- Pembuat soal per topik, isi = [level 1..5] ---------- */

const garis = (kunci, p, jawab, batas, lompat) => ({ alat: 'garis', teks: [kunci, p], min: -batas, maks: batas, asal: p.a, mulai: [p.a], jawab: [jawab], lompat });
const ketik = (kunci, p, jawab, gambar) => ({ alat: 'ketik', teks: [kunci, p], jawab, gambar });
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]];
const siku = (r, n) => { const [x, y, c] = r.pilih(TRIPEL.slice(0, n)); return r.int(0, 1) ? { a: x, b: y, c } : { a: y, b: x, c }; };
const RIBU = [20, 40, 60, 80, 100, 120, 160, 200];

const BUAT = {
  negatif: [
    (r) => { const p = ulangi(() => ({ a: r.int(-6, 6), b: tidakNol(r, -6, 6), v: r.int(0, 1) }), (x) => Math.abs(x.a + x.b) <= 10); return garis('naikTurun', p, p.a + p.b, 10, true); },
    (r) => { const p = ulangi(() => ({ a: r.int(-9, 9), b: tidakNol(r, -14, 14), v: r.int(0, 1) }), (x) => x.a * (x.a + x.b) < 0 && Math.abs(x.a + x.b) <= 10); return garis('naikTurun', p, p.a + p.b, 10, false); },
    (r) => { const p = { a: tidakNol(r, -9, 6), b: r.int(2, 8) }; return garis('kurangNegatif', p, p.a + p.b, 15, false); },
    (r) => {
      const a = r.int(2, 9) * r.pilih([-1, 1]), b = r.int(2, 9) * (a > 0 ? -1 : r.pilih([-1, 1]));
      return r.int(0, 1) ? ketik('tanda', { a, op: '×', b, h: a * b }, [a * b]) : ketik('tanda', { a: a * b, op: '÷', b, h: a }, [a]);
    },
    (r) => {
      if (r.int(0, 1)) { const p = { a: r.int(4, 30), b: -r.int(2, 20) }; return ketik('beda', p, [p.a - p.b]); }
      const p = { a: -r.int(5, 40), b: r.int(5, 40) };
      return ketik('duaKurang', p, [p.a - p.b]);
    },
  ],
  urutan: [
    (r) => { const b = r.int(2, 6), c = r.int(2, 6); return r.int(0, 1) ? { t: [r.int(2, 20), '+', b, '×', c] } : { t: [b * c + r.int(1, 12), '−', b, '×', c] }; },
    (r) => { const a = r.int(3, 9), b = r.int(3, 6), c = r.int(2, 5), d = r.int(1, 4); return r.int(0, 1) ? { t: [a, '×', b, '−', c * d, '÷', c] } : { t: [r.int(6, 20), '+', a, '×', b, '−', r.int(1, 9)] }; },
    (r) => { const a = r.int(3, 12), b = r.int(2, 9), c = r.int(2, 5); return { isi: true, t: r.int(0, 1) ? ['(', a, '+', b, ')', '×', c] : [c, '×', '(', a + b, '−', b, ')'] }; },
    (r) => { const a = r.int(2, 6), b = r.int(6, 12), c = r.int(2, 5), d = r.int(2, 9); return { isi: true, t: r.int(0, 1) ? [a, '×', '(', b, '−', c, ')', '+', d] : ['(', a * c + d, '−', d, ')', '÷', c, '+', b, '×', 2] }; },
    (r) => { const a = r.int(5, 9), b = r.int(2, 4), c = r.int(2, 6); return { isi: true, t: r.int(0, 1) ? [a, '²', '−', b, '×', c] : ['(', a, '−', b, ')', '²', '+', b, '×', c] }; },
  ].map((f) => (r) => { const { t, isi = false } = f(r); return { alat: 'urut', teks: ['urutan', { t }], t, isi }; }),
  persen: [
    (r) => { const p = { p: r.pilih([10, 20, 25, 50, 75]), T: r.pilih(RIBU) * 1000 }; return { alat: 'bar', teks: ['persen', p], total: p.T, langkah: p.T / 20, garis: 4, mulai: [0], jawab: [p.T * p.p / 100] }; },
    (r) => { const p = { p: r.pilih([5, 15, 30, 35, 40, 45, 60, 65, 70, 80, 85, 90]), T: r.pilih(RIBU) * 1000 }; return { alat: 'bar', teks: ['persen', p], total: p.T, langkah: p.T / 20, garis: 10, mulai: [0], jawab: [p.T * p.p / 100] }; },
    (r) => { const p = { p: r.int(1, 10) * 5, T: r.pilih(RIBU) * 1000 }; return { alat: 'bar', teks: ['diskon', p], total: p.T, langkah: p.T / 20, garis: 10, mulai: [p.T], jawab: [p.T * (100 - p.p) / 100] }; },
    (r) => { const p = { ...ulangi(() => ({ a: r.int(1, 5), b: r.int(1, 5) }), (x) => x.a !== x.b && !(x.a % 2 === 0 && x.b % 2 === 0)), k: r.int(4, 12) * 10 }; return { alat: 'bar', teks: ['rasio', p], total: (p.a + p.b) * p.k, langkah: 10, garis: 0, ml: true, mulai: [0], jawab: [p.a * p.k] }; },
    (r) => { const p = { p: r.pilih([10, 20, 25, 50]), T: r.pilih(RIBU) }; return ketik('hargaAwal', { ...p, S: p.T * (100 - p.p) / 100 }, [p.T]); },
  ],
  aljabar: [
    (r) => suku(r, [['x', r.int(1, 6)], ['x', r.int(1, 6)], ['', r.int(1, 9)], ['', r.int(1, 9)]]),
    (r) => suku(r, ulangi(() => [['x', r.int(3, 9)], ['x', -r.int(1, 7)], ['y', r.int(1, 6)], ['y', r.int(1, 6)], ['', r.int(1, 9)], ['', -r.int(1, 9)]], (t) => t[0][1] + t[1][1] && t[4][1] + t[5][1])),
    (r) => { const p = { a: r.int(2, 9), b: tidakNol(r, -9, 9), x: r.int(2, 9) }; return ketik('gantiX', p, [p.a * p.x + p.b]); },
    (r) => { const p = { a: r.int(2, 9), b: r.int(2, 9) }; return ketik('kurung', p, [p.a, p.a * p.b]); },
    (r) => { const p = { a: r.int(2, 6), b: r.int(2, 9), c: r.int(2, 9) }; return ketik('kurungTambah', p, [p.a + p.c, p.a * p.b]); },
  ],
  persamaan: [
    (r) => { const x = r.int(2, 12), b = tidakNol(r, -9, 9); return timbang('persamaan', { a: 1, b, c: 0, d: x + b, x }); },
    (r) => { const x = r.int(2, 9), a = r.int(2, 5), b = r.int(1, 12); return timbang('persamaan', { a, b, c: 0, d: a * x + b, x }); },
    (r) => { const x = r.int(3, 9), a = r.int(2, 6), b = -r.int(1, 5); return timbang('persamaan', { a, b, c: 0, d: a * x + b, x }); },
    (r) => { const x = r.int(2, 9), c = r.int(1, 4), a = c + r.int(1, 4), b = r.int(1, 9); return timbang('persamaan', { a, b, c, d: (a - c) * x + b, x }); },
    (r) => { const x = r.int(3, 12), a = r.int(2, 6), b = r.int(2, 15); return timbang('ongkir', { a, b, c: 0, d: a * x + b, x }); },
  ],
  grafik: [
    (r) => { const p = { x: tidakNol(r, -5, 5), y: tidakNol(r, -5, 5) }; return { alat: 'grafik', jenis: 'titik', teks: ['titik', p], mulai: [0, 0], jawab: [p.x, p.y] }; },
    (r) => lurus(r, r.int(1, 2), r.int(-3, 3)),
    (r) => lurus(r, tidakNol(r, -3, 3), r.int(-3, 3)),
    (r) => { const p = { m: r.int(1, 2), c: r.int(0, 3) }; return { alat: 'grafik', jenis: 'garis', teks: ['tarif', p], mulai: [0, 0], jawab: [p.m, p.c], bintang: [] }; },
    (r) => {
      const p = ulangi(() => { const x = r.int(-4, 4), y = r.int(-4, 4), m = tidakNol(r, -2, 3), n = tidakNol(r, -3, 2); return { x, y, m, n, c: y - m * x, d: y - n * x }; }, (q) => q.m !== q.n && (q.x || q.y) && Math.abs(q.c) < 10 && Math.abs(q.d) < 10);
      return { alat: 'grafik', jenis: 'titik', teks: ['duaRumus', p], rumus: [[p.m, p.c], [p.n, p.d]], mulai: [0, 0], jawab: [p.x, p.y] };
    },
  ],
  segitiga: [
    (r) => { const p = ulangi(() => ({ a: r.int(5, 22) * 5, b: r.int(5, 18) * 5 }), (x) => x.a + x.b <= 155); return ketik('sudut', p, [180 - p.a - p.b], { jenis: 'sudut', ...p }); },
    (r) => { const p = siku(r, 5); return ketik('miringPelan', p, [p.a * p.a + p.b * p.b, p.c], { jenis: 'siku', ...p, cari: 'c' }); },
    (r) => { const p = siku(r, 8); return ketik('miring', p, [p.c], { jenis: 'siku', ...p, cari: 'c' }); },
    (r) => { const p = siku(r, 8); return ketik('tegak', p, [p.a], { jenis: 'siku', ...p, cari: 'a' }); },
    (r) => { const p = { ...siku(r, 6), v: r.int(0, 1) }; return ketik(p.v ? 'tangga' : 'pintas', p, [p.v ? p.a : p.c], { jenis: 'siku', ...p, cari: p.v ? 'a' : 'c' }); },
  ],
  data: [
    (r) => { const n = r.pilih([5, 6, 8, 10]), k = r.int(1, n - 1); return roda(n, k, 'peluang', { k, n }); },
    (r) => { const [p, q] = r.pilih([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]), m = r.int(2, q > 3 ? 2 : 4); return roda(q * m, p * m, 'peluangSama', { p, q, m, n: q * m, k: p * m }); },
    (r) => { const n = r.pilih([4, 5, 10]), k = r.int(1, n - 1); return roda(n, k, 'peluangPersen', { n, k, p: k * 100 / n }); },
    (r) => { const p = ulangi(() => { const x = Array.from({ length: 3 }, () => r.int(2, 10)), m = r.int(4, 9); return { x, m, z: m * 4 - jumlah(x) }; }, (q) => q.z >= 1 && q.z <= 15 && q.x.some((y) => y !== q.m)); return { alat: 'data', teks: ['rataRata', p], isi: p.x, rata: p.m, maks: 15, mulai: [0], jawab: [p.z] }; },
    (r) => { const n = r.int(3, 5), m = r.int(12, 17) * 5, d = tidakNol(r, -2, 3); const p = { n, m, z: m + (n + 1) * d, h: m + d }; return ketik('rataBaru', p, [p.h]); },
  ],
};
export const TOPIK = Object.keys(BUAT);

const suku = (r, isi) => ({ alat: 'suku', teks: ['suku', {}], suku: r.kocok(isi).map(([v, n]) => ({ v, n })) });
const timbang = (kunci, p) => ({ alat: 'timbang', teks: [kunci, p], ...p });
const roda = (n, k, kunci, p) => ({ alat: 'roda', teks: [kunci, p], n, mulai: [0], jawab: [k] });
function lurus(r, m, c) {
  const x = r.kocok([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter((i) => Math.abs(m * i + c) <= 5)).slice(0, 2).sort((a, b) => a - b);
  const bintang = x.map((i) => [i, m * i + c]);
  return { alat: 'grafik', jenis: 'garis', teks: ['garis', { m, c, p: bintang[0], q: bintang[1] }], mulai: [0, 0], jawab: [m, c], bintang };
}

export const buatRemaja = (topik, lv, seed) => BUAT[topik][lv - 1](acakan(seed));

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
