// Simpanan di localStorage. Data dari luar (rusak, diedit, diimpor) selalu dirapikan dulu.
import { LEVEL, HIASAN, JUMLAH_BAB, JENIUS, TOPIK_ID, JALUR } from './level.js';
import { SOAL_PER_LEVEL, SOAL_PER_TOPIK } from './aturan.js';
import { MAKS_LILIN, lilinSah, rekamSah } from './lilin.js';
import { MAKS_TES, tesSah } from './tes.js';
import { MAKS_HARIAN } from './jadwal.js';

const KUNCI = 'warung-hitung';
export const VERSI_DATA = 1;

// Kalau format berubah: naikkan VERSI_DATA, lalu isi NAIK[versiLama] = (data) => dataBaru.
const NAIK = {};

const bulat = (x, min, maks, bawaan) => (Number.isInteger(x) && x >= min && x <= maks ? x : bawaan);
const objek = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const idLevel = new Set(LEVEL.map((l) => l.id));

export const profilBaru = (hewan, kelas) => ({ hewan, kelas, bintang: {}, hiasan: [], kilat: {}, salah: [], catatan: {}, ritme: {}, jenius: {}, lanjut: null, remaja: {}, jalur: {}, ulangTopik: [], lanjutTopik: null, lilin: [], tes: [], jadwal: {}, harian: [] });
export const dataBaru = () => ({ v: VERSI_DATA, versi: '', aktif: 0, suara: true, musik: true, profil: [null, null, null] });

const topikSah = (s) => s && typeof s.id === 'string' && /^[a-z]+-[1-5]$/.test(s.id) && TOPIK_ID.includes(s.id.slice(0, -2)) && bulat(s.seed, 0, 4294967295, -1) >= 0;
const soalSah = (s) => s && idLevel.has(s.lv) && bulat(s.seed, 0, 4294967295, -1) >= 0;
const rapikanSoal = ({ lv, seed, c, ulang }) => ({ lv, seed, ...(bulat(c, 1, 3, 0) && { c }), ...(ulang === true && { ulang }) });

function rapikanProfil(p) {
  if (!p || typeof p !== 'object') return null;
  const hasil = profilBaru(bulat(p.hewan, 0, 5, 0), bulat(p.kelas, 0, 6, 0));
  for (const [id, b] of Object.entries(objek(p.bintang))) if (idLevel.has(id) && bulat(b, 1, 3, 0)) hasil.bintang[id] = b;
  hasil.hiasan = HIASAN.map((h) => h.id).filter((id) => Array.isArray(p.hiasan) && p.hiasan.includes(id));
  for (let b = 1; b <= JUMLAH_BAB; b++) {
    const rekor = bulat(objek(p.kilat)[b], 1, 999, 0);
    if (rekor) hasil.kilat[b] = rekor;
    const c = objek(objek(p.catatan)[b]);
    const total = bulat(c.total, 1, 1e6, 0);
    const r = objek(objek(p.ritme)[b]);
    if (Object.keys(r).length) hasil.ritme[b] = { cabai: bulat(r.cabai, 0, 3, 0), runtun: bulat(r.runtun, 0, 2, 0), tempo: bulat(r.tempo, 0, 600000, 0) };
    if (total) hasil.catatan[b] = { total, benar: bulat(c.benar, 0, total, 0) };
  }
  if (Array.isArray(p.salah)) {
    hasil.salah = p.salah.filter(soalSah).slice(-20).map(rapikanSoal).map(({ ulang, ...s }) => s);
  }
  for (const [bidang, kunci] of [['jenius', JENIUS], ['jalur', JALUR]]) for (const g of kunci) {
    const j = objek(objek(p[bidang])[g]);
    const rekor = bulat(j.rekor, 1, 999, 0);
    if (rekor) hasil[bidang][g] = { tk: bulat(j.tk, 1, rekor, 1), rekor };
  }
  for (const t of TOPIK_ID) for (let lv = 1; lv <= 5; lv++) {
    const b = bulat(objek(p.remaja)[`${t}-${lv}`], 1, 3, 0);
    if (b) hasil.remaja[`${t}-${lv}`] = b;
    const j = objek(p.jadwal)[`${t}-${lv}`];
    if (Array.isArray(j) && bulat(j[0], 0, 5, -1) >= 0 && bulat(j[1], 0, 1e6, -1) >= 0) hasil.jadwal[`${t}-${lv}`] = [j[0], j[1]];
  }
  if (Array.isArray(p.ulangTopik)) hasil.ulangTopik = p.ulangTopik.filter(topikSah).slice(-30).map(({ id, seed }) => ({ id, seed }));
  const lt = objek(p.lanjutTopik);
  if (topikSah(lt)) {
    const ke = bulat(lt.ke, 0, SOAL_PER_TOPIK - 1, 0);
    hasil.lanjutTopik = { id: lt.id, seed: lt.seed, ke, salah: bulat(lt.salah, 0, 999, 0), rekam: Array.isArray(lt.rekam) ? lt.rekam.filter(rekamSah).slice(0, ke) : [] };
  }
  if (Array.isArray(p.lilin)) hasil.lilin = p.lilin.filter(lilinSah).slice(-MAKS_LILIN);
  if (Array.isArray(p.tes)) hasil.tes = p.tes.filter(tesSah).slice(-MAKS_TES);
  if (Array.isArray(p.harian)) hasil.harian = p.harian.filter((n) => bulat(n, 1, 1e6, 0)).slice(-MAKS_HARIAN);
  const l = objek(p.lanjut);
  if (idLevel.has(l.id) && Array.isArray(l.urutan) && l.urutan.length === SOAL_PER_LEVEL && l.urutan.every(soalSah)) {
    hasil.lanjut = { id: l.id, urutan: l.urutan.map(rapikanSoal), ke: bulat(l.ke, 0, SOAL_PER_LEVEL - 1, 0), salah: bulat(l.salah, 0, 999, 0) };
  }
  return hasil;
}

// Mengembalikan data yang aman dipakai, atau null kalau bukan simpanan Warung Hitung.
export function rapikan(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.profil) || !Number.isInteger(x.v) || x.v < 1 || x.v > VERSI_DATA) return null;
  while (x.v < VERSI_DATA) x = NAIK[x.v](x);
  const profil = [0, 1, 2].map((i) => rapikanProfil(x.profil[i]));
  return { v: VERSI_DATA, versi: typeof x.versi === 'string' ? x.versi.slice(0, 20) : '', aktif: bulat(x.aktif, 0, 2, 0), suara: x.suara !== false, musik: x.musik !== false, profil };
}

export function baca(tempat) {
  let mentah;
  try {
    mentah = tempat.getItem(KUNCI);
  } catch {
    return { data: dataBaru(), masalah: 'diblokir' };
  }
  if (!mentah) return { data: dataBaru(), masalah: null };
  let data = null;
  try { data = rapikan(JSON.parse(mentah)); } catch { /* JSON rusak, ditangani di bawah */ }
  if (data) return { data, masalah: null };
  try { tempat.setItem(KUNCI + '-rusak', mentah); } catch { /* cadangan gagal, game tetap jalan */ }
  return { data: dataBaru(), masalah: 'rusak' };
}

export function tulis(tempat, data) {
  try {
    tempat.setItem(KUNCI, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export const totalBintang = (p) => [...Object.values(p.bintang), ...Object.values(p.remaja)].reduce((a, b) => a + b, 0);
export const saldo = (p) => Math.max(0, totalBintang(p) - HIASAN.filter((h) => p.hiasan.includes(h.id)).reduce((a, h) => a + h.harga, 0));
export const babTamat = (p, bab) => LEVEL.filter((l) => l.bab === bab).every((l) => p.bintang[l.id]);
export function levelTerbuka(p, id) {
  const [bab, nomor] = id.split('-').map(Number);
  return nomor === 1 || !!p.bintang[`${bab}-${nomor - 1}`];
}
