import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { LEVEL, JUMLAH_BAB, levelBab, HIASAN, JENIUS } from '../js/level.js';
import { buatJenius } from '../js/jenius.js';
import { buatSoal, langkah, jalankan, keadaanAwal, pas, ritme, ritmeBaru, susunLompat, sidikSoal, pilihanPecah, susunLevel, bintangLevel, SOAL_PER_LEVEL } from '../js/aturan.js';
import { NAMA_LEVEL, PESAN, BANTU, JAJAN, HIASAN_NAMA } from '../js/teks.js';
import { rapikan, baca, tulis, dataBaru, profilBaru, saldo, levelTerbuka, babTamat } from '../js/simpan.js';
import { VERSI } from '../js/versi.js';

const ULANG = 1000;

test('56 level, semua punya nama', () => {
  assert.equal(LEVEL.length, 56);
  for (let b = 1; b <= JUMLAH_BAB; b++) assert.equal(levelBab(b).length, 8);
  for (const l of LEVEL) assert.ok(NAMA_LEVEL[l.id], l.id);
});

// Hitung jawaban langsung dari angka di pesan, terpisah dari pembuat soal.
function jawabanBebas([jenis, p]) {
  const c = {
    gabung: () => p.a + p.b, bagian: () => p.t - p.a, lebih: () => p.a + p.b, selisih: () => p.t - p.a,
    kali: () => p.n * p.k, bagi: () => p.t / p.n, duaTambah: () => p.a + (p.a + p.d), duaSisa: () => p.n * p.k - p.c,
  };
  return { sebanyak: () => p.n, beda: () => (p.tambah ? p.a + p.b : p.a - p.b), ganda: () => p.k * 2, mau: () => p.n, tambah: () => p.a + p.b, kurang: () => p.a - p.b, ambil: () => p.a - p.b, kelompok: () => p.n * p.k, kali: () => p.n * p.k, bagi: () => p.t / p.n, cerita: () => c[p.jenis](), ikatan: () => p.a + p.b, dua: () => [p.a, p.b] }[jenis]?.();
}

function periksa(s, info) {
  const jawab = jawabanBebas(s.pesan);
  if (jawab !== undefined) assert.deepEqual(s.target, jawab, info);
  for (const t of [s.target].flat()) assert.ok(Number.isInteger(t) && t >= 1 && t <= 1000, info + ' target ' + t);
  assert.ok(s.tetap >= 0 && s.kotak.length <= 10, info);
  assert.ok(!pas(s, keadaanAwal(s)), info + ' sudah selesai sejak awal');
  for (const k of s.kotak) assert.ok(Number.isInteger(k.n) && k.n > 0, info);
  for (const x of s.isian || []) assert.ok(s.ubin.includes(x.n), info + ' ubin kurang');
  const jalan = langkah(s);
  assert.ok(jalan, info + ' tidak bisa diselesaikan');
  let k = keadaanAwal(s);
  for (const x of jalan) k = jalankan(s, k, x);
  assert.ok(pas(s, k), info + ' langkahnya tidak sampai');
  if (s.kol && s.blok) for (const x of s.isian) assert.equal(k.kol[x.tempat] - s.ambilKol[x.tempat], x.n, info + ' blok tidak cocok');
  if (s.cara === 'tukar') assert.equal(+[...s.isian].reverse().map((x) => x.n).join(''), s.target, info);
  if (s.bond) assert.equal(s.bond[0], s.bond[1] + s.bond[2], info);
  for (const teks of [PESAN[s.pesan[0]](s.pesan[1], JAJAN[s.jajan], JAJAN[0]), BANTU[s.bantu[0]](s.bantu[1])]) assert.doesNotMatch(teks, /undefined|NaN/, info);
}

for (const l of LEVEL) {
  test(`level ${l.id}: ${ULANG} soal biasa dan 900 soal cabai benar`, () => {
    for (let c = 0; c <= 3; c++) for (let i = 1; i <= (c ? 300 : ULANG); i++) periksa(buatSoal(l.id, i * 7919, c), `${l.id} cabai ${c} seed ${i * 7919}`);
  });
}

for (const g of JENIUS) {
  test(`Dapur Jenius ${g}: 60 tingkat, 60 soal per tingkat`, () => {
    for (let tk = 1; tk <= 60; tk++) for (let i = 1; i <= 60; i++) {
      const s = buatJenius(g, tk, i * 7919), info = `${g} tingkat ${tk} seed ${i * 7919}`;
      periksa(s, info);
      if (g === 'timbangan') { const { b, c, jenis } = s.timbang; assert.equal(s.target, { '+': b + c, '−': b - c, '×': b * c }[jenis], info); }
      if (g === 'mesin') { const [[x1, y1], [x2, y2]] = s.mesin.contoh; assert.equal(s.target, y1 + ((y2 - y1) / (x2 - x1)) * (s.mesin.masuk - x1), info); }
    }
  });
}

test('soal warung tidak kembar dalam satu level, dan main lagi memakai soal lain selama stoknya ada', () => {
  for (const l of LEVEL) for (let i = 1; i <= 60; i++) {
    const lama = [], sesi = [1, 2].map((n) => susunLevel(l.id, [], i * n * 104729, lama).map((u) => sidikSoal(buatSoal(u.lv, u.seed)).angka));
    assert.equal(new Set(sesi[0]).size, SOAL_PER_LEVEL, l.id);
    const stok = new Set(Array.from({ length: 1500 }, (_, k) => sidikSoal(buatSoal(l.id, k * 7919)).angka)).size;
    if (i === 1 && stok >= 40) assert.equal(new Set(sesi.flat()).size, SOAL_PER_LEVEL * 2, l.id + ' sesi kedua');
  }
  for (let b = 1; b <= 7; b++) for (let i = 1; i <= 100; i++) assert.equal(new Set(susunLompat(b, i * 104729).map((u) => sidikSoal(buatSoal(u.lv, u.seed)).angka)).size, SOAL_PER_LEVEL);
});

test('ikatan bilangan: bagian boleh tertukar, jumlah tidak', () => {
  const s = { cara: 'ikatan', nilai: { a: 5, b: 3, t: 8 }, isian: [{ tempat: 'a', n: 5 }, { tempat: 'b', n: 3 }, { tempat: 't', n: 8 }] };
  assert.ok(pas(s, { isian: [5, 3, 8] }) && pas(s, { isian: [3, 5, 8] }));
  assert.ok(!pas(s, { isian: [8, 3, 5] }) && !pas(s, { isian: [4, 4, 8] }) && !pas(s, { isian: [5, 3, null] }));
});

test('cabai naik setelah tiga benar cepat, turun setelah salah dua kali', () => {
  let k = ritmeBaru;
  for (let i = 0; i < 3; i++) k = ritme(k, 0, 2000);
  assert.deepEqual([k.cabai, k.runtun], [1, 0]);
  for (let i = 0; i < 30; i++) k = ritme(k, 0, 2000);
  assert.equal(k.cabai, 3);
  assert.equal(ritme(k, 1, 2000).cabai, 3);
  assert.equal(ritme(k, 2, 2000).cabai, 2);
  assert.equal(ritme({ cabai: 0, runtun: 2, tempo: 4000 }, 0, 9000).cabai, 0);
  assert.equal(susunLompat(3, 1).length, SOAL_PER_LEVEL);
});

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

test('simpanan 1.0 terbaca utuh di versi ini', () => {
  const lama = { v: 1, versi: '1.0.0', aktif: 0, suara: true, profil: [{ hewan: 2, kelas: 1, bintang: { '2-1': 3 }, hiasan: ['toples'], kilat: { 1: 9 }, salah: [{ lv: '2-6', seed: 3 }], catatan: { 2: { total: 6, benar: 5 } } }, null, null] };
  const { data, masalah } = baca(tempat({ 'warung-hitung': JSON.stringify(lama) }));
  assert.equal(masalah, null);
  assert.deepEqual(data.profil[0], { ...profilBaru(2, 1), ...lama.profil[0] });
});

test('lanjutan level dan jenius: yang sah disimpan, yang diutak-atik dibuang', () => {
  const urutan = susunLevel('2-3', [], 5);
  const buat = (x) => rapikan({ v: 1, profil: [{ hewan: 1, kelas: 1, ...x }] }).profil[0];
  assert.deepEqual(buat({ lanjut: { id: '2-3', urutan, ke: 3, salah: 1 } }).lanjut, { id: '2-3', urutan, ke: 3, salah: 1 });
  assert.equal(buat({ lanjut: { id: '2-3', urutan: [...urutan.slice(1), { lv: '<b>', seed: 1 }], ke: 3 } }).lanjut, null);
  assert.deepEqual(buat({ kelas: 4, remaja: { 'negatif-1': 3, 'negatif-6': 3, 'data-5': 9, '<b>': 1 }, jalur: { r: { tk: 9, rekor: 4 }, 3: { tk: 2, rekor: 2 }, 8: { tk: 1, rekor: 1 } } }), { ...profilBaru(1, 4), remaja: { 'negatif-1': 3 }, jalur: { r: { tk: 1, rekor: 4 }, 3: { tk: 2, rekor: 2 } } });
  assert.deepEqual(buat({ jenius: { mesin: { tk: 5, rekor: 4 }, x: { tk: 1 } } }).jenius, { mesin: { tk: 1, rekor: 4 } });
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
  assert.ok(HIASAN.reduce((a, h) => a + h.harga, 0) <= 56 * 3);
});

test('nomor versi sama di semua tempat, file offline lengkap', () => {
  const buka = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  assert.equal(JSON.parse(buka('package.json')).version, VERSI);
  assert.ok(buka('CHANGELOG.md').includes(`## [${VERSI}]`));
  const sw = buka('sw.js');
  assert.ok(sw.includes(`const VERSI = '${VERSI}'`));
  for (const [, f] of sw.matchAll(/^ {2}'(.+)',$/gm)) if (f !== './') assert.ok(existsSync(new URL('../' + f, import.meta.url)), f);
});

test('simpanan 2.5: soal topik yang salah, level yang belum selesai, dan kelas baru dirapikan', () => {
  const buat = (x) => rapikan({ v: 1, profil: [{ hewan: 1, kelas: 6, ...x }] }).profil[0];
  assert.deepEqual(buat({ ulangTopik: [{ id: 'fungsi-3', seed: 7, x: 1 }, { id: 'fungsi-6', seed: 1 }, { id: '<b>-1', seed: 1 }, { id: 'uang-1', seed: -1 }, null], lanjutTopik: { id: 'pecahan-2', seed: 5, ke: 99, salah: 2 } }),
    { ...profilBaru(1, 6), ulangTopik: [{ id: 'fungsi-3', seed: 7 }], lanjutTopik: { id: 'pecahan-2', seed: 5, ke: 0, salah: 2, rekam: [] } });
  assert.equal(buat({ kelas: 7 }).kelas, 0); assert.equal(buat({ lanjutTopik: { id: 'constructor-1', seed: 1 } }).lanjutTopik, null);
  assert.equal(buat({ ulangTopik: Array.from({ length: 90 }, (_, seed) => ({ id: 'uang-1', seed })) }).ulangTopik.length, 30);
});
