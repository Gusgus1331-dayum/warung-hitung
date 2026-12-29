import test from 'node:test';
import assert from 'node:assert/strict';
import { buatTes, nilaiTes, tesSah, rekorTes, PAKET_TES, JENIS_TES } from '../js/tes.js';
import { rapikan, profilBaru } from '../js/simpan.js';

// Penghitung sendiri, tidak memakai rumus pembuat soalnya. Hasilnya pecahan [atas, bawah] dari bilangan bulat besar.
const fpb = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a; };
const rapi = ([a, b]) => { const f = fpb(a, b < 0n ? -b : b) || 1n, t = b < 0n ? -1n : 1n; return `${(t * a) / f}/${(t * b) / f}`; };
function baca(t) {
  t = t.replaceAll('.', '').replace('−', '-');
  if (t.includes('/')) return t.split('/').map(BigInt);
  const [a, b = ''] = t.split(',');
  return [BigInt(a + b), 10n ** BigInt(b.length)];
}
const HITUNG = { '+': ([a, b], [c, d]) => [a * d + c * b, b * d], '−': ([a, b], [c, d]) => [a * d - c * b, b * d], '×': ([a, b], [c, d]) => [a * c, b * d], '÷': ([a, b], [c, d]) => [a * d, b * c] };
function benar(tanya, nilai) {
  const [kiri, kanan] = tanya.replace('?', nilai).split(' = '), [a, op, b] = kiri.split(' ');
  return rapi(HITUNG[op](baca(a), baca(b))) === rapi(baca(kanan ?? nilai));
}

test('simulasi tes: 28.000 soal benar, pilihannya empat, beda semua, dan cuma satu yang tepat', () => {
  for (let seed = 0; seed < 200; seed++) for (const [n] of PAKET_TES) {
    const soal = buatTes(n, seed * 7919 + 3);
    assert.equal(soal.length, n);
    assert.equal(new Set(soal.map((s) => s.tanya)).size, n);
    for (const s of soal) {
      const tepat = s.pilihan.filter((x) => benar(s.tanya, x));
      assert.deepEqual(tepat, [s.jawab], JSON.stringify(s));
      assert.equal(new Set(s.pilihan.map((x) => rapi(baca(x)))).size, 4, JSON.stringify(s));
    }
    assert.deepEqual([...new Set(soal.map((s) => s.jenis))].sort(), [...JENIS_TES].sort());
  }
});

test('simulasi tes: letak jawaban tersebar rata', () => {
  const letak = [0, 0, 0, 0];
  for (let seed = 0; seed < 50; seed++) for (const s of buatTes(80, seed)) letak[s.pilihan.indexOf(s.jawab)]++;
  for (const x of letak) assert.ok(x > 850 && x < 1150, String(letak));
});

test('nilai tes: benar +1, salah -1, dilewati 0', () => {
  const soal = buatTes(20, 5), tepat = (n) => soal[n].pilihan.indexOf(soal[n].jawab);
  const h = nilaiTes(soal, [[tepat(0), 4], [(tepat(1) + 1) % 4, 6], [null, 2], [tepat(3), 5]]);
  assert.deepEqual([h.benar, h.salah, h.skor, h.kosong], [2, 1, 1, 17]);
  assert.deepEqual(h.jejak, [[4, 1], [10, 0], [12, 0], [17, 1]]);
  assert.equal(Object.values(h.jenis).reduce((a, x) => a + x.soal, 0), 4);
});

test('simpanan 3.1: riwayat tes yang rusak dibuang, simpanan lama tetap terbaca', () => {
  const buat = (x) => rapikan({ v: 1, profil: [{ hewan: 1, kelas: 6, ...x }] }).profil[0];
  assert.deepEqual(buat({}), profilBaru(1, 6));
  assert.deepEqual(buat({ tes: [[80, 60, 5, 480], [80, 79, 2, 480], [30, 1, 1, 9], [20, 5, 5, 999], '<b>', null] }).tes, [[80, 60, 5, 480]]);
  assert.equal(buat({ tes: Array.from({ length: 50 }, () => [20, 10, 1, 100]) }).tes.length, 20);
  assert.equal(rekorTes([[20, 10, 4, 100], [20, 12, 1, 100], [80, 60, 0, 480]], 20), 11);
  assert.equal(rekorTes([], 80), null);
  assert.ok(!tesSah([20, 1.5, 0, 1]));
});
