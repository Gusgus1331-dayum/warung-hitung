import test from 'node:test';
import assert from 'node:assert/strict';
import { buatLilin, tambahLilin, ringkas, nilaiKini, lilinSah, rekamSah, NILAI_AWAL, MAKS_LILIN } from '../js/lilin.js';
import { rapikan, profilBaru } from '../js/simpan.js';

test('satu latihan jadi satu lilin: awal, tertinggi, terendah, akhir', () => {
  assert.deepEqual(buatLilin(100, [[1, 5], [1, 7], [0, 20], [0, 9], [0, 4]]), [100, 102, 99, 99, 2, 5, 45]);
  assert.deepEqual(buatLilin(0, [[0, 1]]), [0, 0, 0, 0, 0, 1, 1]); // tidak pernah di bawah nol
});

test('lilin baru mulai dari akhir lilin sebelumnya, dan yang lama dibuang', () => {
  assert.equal(nilaiKini([]), NILAI_AWAL);
  let l = [];
  assert.equal(tambahLilin(l, []), l);
  for (let i = 0; i < 60; i++) { const lama = nilaiKini(l); l = tambahLilin(l, [[i % 3 ? 1 : 0, i]]); assert.equal(l.at(-1)[0], lama); assert.ok(lilinSah(l.at(-1))); }
  assert.equal(l.length, MAKS_LILIN);
});

test('ringkasan memakai 10 latihan terakhir', () => {
  assert.equal(ringkas([]), null);
  const l = [[100, 100, 90, 90, 0, 10, 1000], ...Array.from({ length: 10 }, () => [90, 95, 90, 95, 5, 5, 50])];
  assert.deepEqual(ringkas(l), { nilai: 95, beda: 5, tepat: 100, detik: 10 });
});

test('simpanan 3.0: lilin dan rekam yang rusak dibuang, simpanan lama tetap terbaca', () => {
  const buat = (x) => rapikan({ v: 1, profil: [{ hewan: 1, kelas: 4, ...x }] }).profil[0];
  assert.deepEqual(buat({}), profilBaru(1, 4));
  const baik = [100, 103, 99, 102, 3, 5, 60];
  assert.deepEqual(buat({ lilin: [baik, null, [1, 2], [100, 99, 98, 100, 1, 1, 1], ['<b>', 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 2, 1, 0]] }).lilin, [baik]);
  assert.deepEqual(buat({ lilin: 'x' }).lilin, []);
  assert.deepEqual(buat({ lanjutTopik: { id: 'persen-2', seed: 5, ke: 2, salah: 1, rekam: [[1, 4], [2, 4], [0, 9], [1, 1]] } }).lanjutTopik.rekam, [[1, 4], [0, 9]]);
  assert.ok(!rekamSah([1, 1.5]) && !rekamSah([1]) && rekamSah([0, 3600]));
});
