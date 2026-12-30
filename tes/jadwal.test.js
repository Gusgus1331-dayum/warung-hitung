import test from 'node:test';
import assert from 'node:assert/strict';
import '../js/bursa.js';
import '../js/sma.js';
import { hariIni, jadwalkan, susunHarian, catatHari, tujuhHari } from '../js/jadwal.js';
import { SOAL_CAMPUR } from '../js/remaja.js';
import { rapikan, profilBaru } from '../js/simpan.js';

test('jadwal: lancar makin jarang, salah kembali besok, main dua kali sehari tidak dihitung dua kali', () => {
  let j, hari = 100; const jeda = [];
  for (let i = 0; i < 7; i++) { j = jadwalkan(j, true, hari); jeda.push(j[1] - hari); assert.deepEqual(jadwalkan(j, true, hari), j); hari = j[1]; }
  assert.deepEqual(jeda, [1, 2, 4, 8, 16, 32, 32]);
  assert.deepEqual(jadwalkan(j, false, hari), [0, hari + 1]);
});

test('latihan hari ini: yang paling lama menunggu keluar, yang baru lancar tidak', () => {
  let n = 1; const seed = () => (n = (n + 2654435769) >>> 0);
  const level = ['jurus', 'cerdik', 'harapan', 'risiko', 'akal', 'lawan'].flatMap((t) => [1, 2].map((l) => `${t}-${l}`)), jadwal = Object.fromEntries(level.map((id, i) => [id, [0, 200 + i]]));
  delete jadwal['lawan-2'];
  for (let i = 0; i < 200; i++) {
    const u = susunHarian(level, jadwal, [{ id: 'fungsi-1', seed: 5 }], seed);
    assert.equal(u.length, SOAL_CAMPUR);
    assert.ok(u.some((x) => x.id === 'lawan-2') && u.some((x) => x.seed === 5), JSON.stringify(u));
    assert.ok(!u.some((x) => x.id === 'akal-2' || x.id === 'lawan-1'));
  }
  assert.equal(susunHarian(['jurus-1', 'jurus-2'], {}, [], seed).length, SOAL_CAMPUR);
});

test('hari berganti tengah malam menurut jam perangkat', () => {
  assert.equal(hariIni(new Date(2026, 11, 30, 23, 59)) + 1, hariIni(new Date(2026, 11, 31, 0, 1)));
  assert.deepEqual(tujuhHari([90, 94, 100], 100), [false, false, false, false, false, false, true].map((x, i) => x || i === 0));
  assert.deepEqual(catatHari([99, 100], 100), [99, 100]);
});

test('simpanan 3.2: jadwal rusak dibuang, simpanan lama tetap terbaca', () => {
  const buat = (x) => rapikan({ v: 1, profil: [{ hewan: 1, kelas: 6, ...x }] }).profil[0];
  assert.deepEqual(buat({}), profilBaru(1, 6));
  const p = buat({ jadwal: { 'persen-1': [2, 20800], 'persen-9': [1, 5], 'persen-2': [9, 5], 'persen-3': 'x', __proto__: null }, harian: [20800, -1, '<b>', 20801] });
  assert.deepEqual(p.jadwal, { 'persen-1': [2, 20800] });
  assert.deepEqual(p.harian, [20800, 20801]);
});
