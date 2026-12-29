import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { LEVEL, JUMLAH_BAB, levelBab, HIASAN } from '../js/level.js';
import { buatSoal, langkah, pindah, pecahkan, pilihanPecah, isiPiring, susunLevel, bintangLevel, SOAL_PER_LEVEL } from '../js/aturan.js';
import { NAMA_LEVEL, PESAN, BANTU, JAJAN, HIASAN_NAMA } from '../js/teks.js';
import { rapikan, baca, tulis, dataBaru, profilBaru, saldo, levelTerbuka, babTamat } from '../js/simpan.js';
import { VERSI } from '../js/versi.js';

const ULANG = 1000;

test('48 level, semua punya nama', () => {
  assert.equal(LEVEL.length, 48);
  for (let b = 1; b <= JUMLAH_BAB; b++) assert.equal(levelBab(b).length, 8);
  for (const l of LEVEL) assert.ok(NAMA_LEVEL[l.id], l.id);
});

// Hitung jawaban langsung dari angka di pesan, terpisah dari pembuat soal.
function jawabanBebas([jenis, p]) {
  const c = {
    gabung: () => p.a + p.b, bagian: () => p.t - p.a, lebih: () => p.a + p.b, selisih: () => p.t - p.a,
    kali: () => p.n * p.k, bagi: () => p.t / p.n, duaTambah: () => p.a + (p.a + p.d), duaSisa: () => p.n * p.k - p.c,
  };
  return { mau: () => p.n, tambah: () => p.a + p.b, kurang: () => p.a - p.b, ambil: () => p.a - p.b, kelompok: () => p.n * p.k, kali: () => p.n * p.k, bagi: () => p.t / p.n, cerita: () => c[p.jenis]() }[jenis]();
}

for (const l of LEVEL) {
  test(`level ${l.id}: ${ULANG} soal benar dan bisa diselesaikan`, () => {
    for (let seed = 1; seed <= ULANG; seed++) {
      const s = buatSoal(l.id, seed * 7919);
      const info = `${l.id} seed ${seed * 7919}`;
      assert.equal(s.target, jawabanBebas(s.pesan), info);
      assert.ok(Number.isInteger(s.target) && s.target >= 1 && s.target <= 100, info + ' target ' + s.target);
      assert.ok(s.tetap >= 0 && s.tetap < s.target, info);
      assert.notEqual(isiPiring(s.tetap, s.kotak), s.target, info + ' sudah selesai sejak awal');
      assert.ok(s.kotak.length <= 10, info);
      for (const k of s.kotak) assert.ok(Number.isInteger(k.n) && k.n > 0, info);
      const jalan = langkah(s);
      assert.ok(jalan, info + ' tidak bisa diselesaikan');
      let k = s.kotak;
      for (const x of jalan) k = x.aksi === 'pindah' ? pindah(k, x.i) : pecahkan(k, x.i, x.bagi);
      assert.equal(isiPiring(s.tetap, k), s.target, info);
      if (s.bond) assert.equal(s.bond[0], s.bond[1] + s.bond[2], info);
      for (const teks of [PESAN[s.pesan[0]](s.pesan[1], JAJAN[s.jajan]), BANTU[s.bantu[0]](s.bantu[1])]) assert.doesNotMatch(teks, /undefined|NaN/, info);
    }
  });
}

test('soal pecah memang harus dipecah', () => {
  for (let seed = 0; seed < 500; seed++) assert.ok(langkah(buatSoal('2-6', seed)).some((x) => x.aksi === 'pecah'));
});

test('pilihan pecah selalu berjumlah sama', () => {
  for (let n = 2; n <= 100; n++) {
    assert.ok(pilihanPecah(n).length);
    for (const [a, b] of pilihanPecah(n)) assert.ok(a + b === n && a > 0 && b > 0);
  }
});

test('soal yang salah diselipkan lagi, bab yang lebih tinggi tidak', () => {
  const u = susunLevel('2-3', [{ lv: '5-1', seed: 1 }, { lv: '2-1', seed: 9 }], 5);
  assert.equal(u.length, SOAL_PER_LEVEL);
  assert.deepEqual(u[2], { lv: '2-1', seed: 9, ulang: true });
});

test('bintang selalu 1 sampai 3', () => assert.deepEqual([0, 1, 2, 4, 5, 99].map(bintangLevel), [3, 3, 2, 2, 1, 1]));

const tempat = (isi = {}) => ({ isi, getItem: (k) => isi[k] ?? null, setItem(k, v) { isi[k] = v; } });

test('simpanan pulang pergi utuh', () => {
  const d = dataBaru();
  d.profil[1] = { ...profilBaru(3, 2), bintang: { '1-1': 3 }, hiasan: ['toples'], kilat: { 1: 7 }, salah: [{ lv: '2-1', seed: 4 }], catatan: { 1: { total: 6, benar: 5 } } };
  const t = tempat();
  assert.ok(tulis(t, d));
  assert.deepEqual(baca(t), { data: d, masalah: null });
  assert.equal(saldo(d.profil[1]), 0);
});

test('simpanan rusak tidak mematikan game dan disimpan salinannya', () => {
  for (const isi of ['{', 'null', '[]', '{"v":99,"profil":[]}', '{"v":1}']) {
    const t = tempat({ 'warung-hitung': isi });
    assert.equal(baca(t).masalah, 'rusak');
    assert.equal(t.isi['warung-hitung-rusak'], isi);
  }
  assert.equal(baca({ getItem() { throw new Error(); } }).masalah, 'diblokir');
});

test('simpanan yang diutak-atik dibersihkan', () => {
  const d = rapikan({ v: 1, aktif: 9, profil: [{ hewan: '<img>', kelas: -1, bintang: { '1-1': 99, x: 3, '1-2': 2 }, hiasan: ['<b>', 'kucing'], salah: [{ lv: 'x', seed: 1 }, null], catatan: { 1: { total: 2, benar: 9 } } }] });
  assert.equal(d.aktif, 0);
  assert.deepEqual(d.profil, [{ ...profilBaru(0, 0), bintang: { '1-2': 2 }, hiasan: ['kucing'], catatan: { 1: { total: 2, benar: 0 } } }, null, null]);
});

test('level terbuka berurutan', () => {
  const p = profilBaru(0, 0);
  assert.ok(levelTerbuka(p, '6-1'));
  assert.ok(!levelTerbuka(p, '1-2'));
  for (const l of levelBab(1)) p.bintang[l.id] = 1;
  assert.ok(babTamat(p, 1) && !babTamat(p, 2));
});

test('semua hiasan punya nama dan terbeli dengan bintang yang ada', () => {
  assert.ok(HIASAN.every((h) => HIASAN_NAMA[h.id]));
  assert.ok(HIASAN.reduce((a, h) => a + h.harga, 0) <= 48 * 3);
});

test('nomor versi sama di semua tempat, file offline lengkap', () => {
  const buka = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  assert.equal(JSON.parse(buka('package.json')).version, VERSI);
  assert.ok(buka('CHANGELOG.md').includes(`## [${VERSI}]`));
  const sw = buka('sw.js');
  assert.ok(sw.includes(`const VERSI = '${VERSI}'`));
  for (const [, f] of sw.matchAll(/^ {2}'(.+)',$/gm)) if (f !== './') assert.ok(existsSync(new URL('../' + f, import.meta.url)), f);
});
