import test from 'node:test';
import assert from 'node:assert/strict';
import { buatTes, nilaiTes, tesSah, rekorTes, PAKET_TES, JENIS_TES } from '../js/tes.js';
import { lanjutan } from '../js/tes-lain.js';
import { TES } from '../js/teks.js';
import { LEVEL_TOPIK } from '../js/teks-remaja.js';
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
  for (let seed = 0; seed < 200; seed++) for (const [n] of PAKET_TES.slice(0, 3)) {
    const soal = buatTes(n, seed * 7919 + 3);
    assert.equal(soal.length, n);
    assert.equal(new Set(soal.map((s) => s.tanya)).size, n);
    for (const s of soal) {
      const tepat = s.pilihan.filter((x) => benar(s.tanya, x));
      assert.deepEqual(tepat, [s.jawab], JSON.stringify(s));
      assert.equal(new Set(s.pilihan.map((x) => rapi(baca(x)))).size, 4, JSON.stringify(s));
    }
    assert.deepEqual([...new Set(soal.map((s) => s.jenis))].sort(), JENIS_TES.slice(0, 7).sort());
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

test('tes pola: 7.500 soal, satu jawaban saja yang cocok dengan aturan sederhana', () => {
  for (let seed = 0; seed < 500; seed++) {
    const soal = buatTes(15, seed * 7919 + 1);
    assert.equal(new Set(soal.map((s) => s.tanya)).size, 15);
    for (const s of soal) {
      const t = s.tanya.replaceAll('.', '').replaceAll('−', '-').split(', ').slice(0, -1).map(Number), di = JSON.stringify(s);
      assert.deepEqual(lanjutan(t).map(String), [s.jawab.replaceAll('.', '').replace('−', '-')], di);
      assert.equal(new Set(s.pilihan).size, 4, di); assert.ok(s.pilihan.includes(s.jawab) && s.cara && t.length >= 5, di);
    }
  }
  assert.deepEqual(lanjutan([2, 6, 12, 20, 30]), [42]); assert.deepEqual(lanjutan([1, 1, 2, 3, 5, 8]), [13]); assert.deepEqual(lanjutan([1, 4, 8, 11, 22, 25]), [50]);
});

// Setiap soal peluang dihitung ulang dari kalimatnya, dengan mendaftar semua kemungkinan.
const kali = (n, isi) => (n ? kali(n - 1, isi).flatMap((a) => isi.map((x) => [...a, x])) : [[]]);
const bagian = (semua, f) => semua.filter(f).length / semua.length;
function peluang(t) {
  const a = [...t.replaceAll('.000', '').matchAll(/\d+/g)].map((x) => +x[0]), pasang = (n) => kali(2, Array.from({ length: n }, (_, i) => i)).filter(([x, y]) => x !== y);
  if (t.includes('dadu')) return bagian(kali(2, [1, 2, 3, 4, 5, 6]), ([x, y]) => (t.includes('tepat') ? x + y === a[1] : t.includes('sedikit') ? x + y >= a[1] : x + y <= a[1]));
  if (t.includes('koin')) return bagian(kali(a[0], [0, 1]), (x) => { const n = x.filter(Boolean).length; return t.includes('tidak ada') ? !n : t.includes('sedikit') ? n >= a[1] : n === a[1]; });
  if (t.includes('bola')) return bagian(pasang(a[0] + a[1]), ([x, y]) => (t.includes('beda') ? x < a[0] !== y < a[0] : x < a[0] && y < a[0]));
  if (t.includes('Main')) return bagian(kali(a[2], Array.from({ length: a[1] }, (_, i) => i)), (x) => x.includes(0));
  if (t.includes('Menang dapat')) return (a[0] * a[1] - (100 - a[0]) * (a[2] || 0)) / 100;
  const urut = t.includes('juara'), n = urut ? a[0] : a[1], k = urut ? (t.includes('dan 3') ? 3 : 2) : a[0];
  return kali(k, Array.from({ length: n }, (_, i) => i)).filter((x) => (urut ? new Set(x).size === k : x.every((y, i) => !i || y > x[i - 1]))).length;
}
test('tes peluang: 6.000 soal cocok dengan hitungan daftar lengkap', () => {
  const nilai = (x) => { const [a, b = 1] = x.replaceAll('.', '').replace('−', '-').split('/'); return a / b; };
  for (let seed = 0; seed < 500; seed++) for (const s of buatTes(12, seed * 7919 + 1)) {
    const di = JSON.stringify(s);
    assert.ok(Math.abs(nilai(s.jawab) - peluang(s.tanya)) < 1e-9, di + peluang(s.tanya));
    assert.equal(new Set(s.pilihan.map(nilai)).size, 4, di); assert.ok(s.pilihan.includes(s.jawab) && s.cara, di);
  }
});

test('paket tes: tanda paket tidak kembar, semua jenis punya nama dan latihan yang ada', () => {
  assert.equal(new Set(PAKET_TES.map((x) => x[0])).size, PAKET_TES.length);
  for (const j of JENIS_TES) { const [t, l] = TES.latih[j][0].split('-'); assert.ok(TES.nama[j] && LEVEL_TOPIK[t][l - 1], j); }
  for (const [n] of PAKET_TES) for (const s of buatTes(n, 9)) assert.ok(JENIS_TES.includes(s.jenis), s.jenis);
});
