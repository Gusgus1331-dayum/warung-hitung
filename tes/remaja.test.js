import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPIK, buatRemaja, awal, selesai, bolehHitung, kerjakan, gabung, jarak, pilihanSisi, keduaSisi } from '../js/remaja.js';
import { buatJalur, panjangJalur } from '../js/jalur.js';
import { SOAL, TOPIK_NAMA, LEVEL_TOPIK, R, tulisUrut } from '../js/teks-remaja.js';
import { JALUR, TOPIK_ID } from '../js/level.js';

// Jawaban dihitung ulang dari angka di soal, terpisah dari pembuatnya.
const akar = (n) => Math.sqrt(n);
const HITUNG = {
  naikTurun: (p) => [p.a + p.b], kurangNegatif: (p) => [p.a - -p.b], tanda: (p) => [p.op === '×' ? p.a * p.b : p.a / p.b], beda: (p) => [p.a - p.b], duaKurang: (p) => [p.a - p.b],
  persen: (p) => [(p.T / 100) * p.p], diskon: (p) => [p.T - (p.T / 100) * p.p], rasio: (p) => [((p.a + p.b) * p.k * p.a) / (p.a + p.b)], hargaAwal: (p) => [(p.S / (100 - p.p)) * 100],
  gantiX: (p) => [p.a * p.x + p.b], kurung: (p) => [p.a, p.a * p.b], kurungTambah: (p) => [p.a + p.c, p.a * p.b],
  titik: (p) => [p.x, p.y], garis: ({ p, q }) => { const g = (q[1] - p[1]) / (q[0] - p[0]); return [g, p[1] - g * p[0]]; }, tarif: (p) => [p.m, p.c],
  duaRumus: (p) => { const x = (p.d - p.c) / (p.m - p.n); return [x, p.m * x + p.c]; },
  sudut: (p) => [180 - p.a - p.b], miringPelan: (p) => [p.a ** 2 + p.b ** 2, akar(p.a ** 2 + p.b ** 2)], miring: (p) => [akar(p.a ** 2 + p.b ** 2)], tegak: (p) => [akar(p.c ** 2 - p.b ** 2)], tangga: (p) => [akar(p.c ** 2 - p.b ** 2)], pintas: (p) => [akar(p.a ** 2 + p.b ** 2)],
  peluang: (p) => [p.k], peluangSama: (p) => [(p.n * p.p) / p.q], peluangPersen: (p) => [(p.n * p.p) / 100], rataRata: (p) => [p.m * 4 - p.x.reduce((a, b) => a + b)], rataBaru: (p) => [(p.n * p.m + p.z) / (p.n + 1)],
};

for (const t of TOPIK) test(`remaja ${t}: 5 level, 2.000 soal per level benar dan bisa diselesaikan`, () => {
  assert.ok(TOPIK_NAMA[t] && LEVEL_TOPIK[t].length === 5);
  for (let lv = 1; lv <= 5; lv++) for (let seed = 0; seed < 2000; seed++) {
    const s = buatRemaja(t, lv, seed * 7919), k = awal(s), [kunci, p] = s.teks, di = `${t}-${lv} seed ${seed}`;
    const x = SOAL[kunci](p), kata = JSON.stringify(x);
    assert.ok(x.tanya && x.cari && x.arti && x.cara.length === 2 && !/undefined|NaN|null|\d\.\d{4}/.test(kata), di + kata);
    assert.ok(!selesai(s, k), di + ' sudah selesai di awal');
    if (s.jawab) {
      HITUNG[kunci](p).forEach((h, i) => assert.ok(Math.abs(h - s.jawab[i]) < 1e-9 && Number.isInteger(s.jawab[i]), `${di} ${s.jawab} vs ${h}`));
      if (s.alat === 'garis') assert.ok(s.jawab[0] >= s.min && s.jawab[0] <= s.maks, di);
      if (s.alat === 'bar') assert.ok(s.jawab[0] % s.langkah === 0 && s.jawab[0] <= s.total && Number.isInteger(s.langkah), di);
      if (s.jenis === 'titik') assert.ok(s.jawab.every((n) => Math.abs(n) <= 5), di);
      if (s.jenis === 'garis') assert.ok(s.jawab.every((n) => Math.abs(n) <= 3), di);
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
  assert.deepEqual(TOPIK_ID, TOPIK); assert.ok(R.jalur);
});
