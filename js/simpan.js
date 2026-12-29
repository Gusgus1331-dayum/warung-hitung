// Simpanan di localStorage. Data dari luar (rusak, diedit, diimpor) selalu dirapikan dulu.
import { LEVEL, HIASAN, JUMLAH_BAB } from './level.js';

const KUNCI = 'warung-hitung';
export const VERSI_DATA = 1;

// Kalau format berubah: naikkan VERSI_DATA, lalu isi NAIK[versiLama] = (data) => dataBaru.
const NAIK = {};

const bulat = (x, min, maks, bawaan) => (Number.isInteger(x) && x >= min && x <= maks ? x : bawaan);
const objek = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const idLevel = new Set(LEVEL.map((l) => l.id));

export const profilBaru = (hewan, kelas) => ({ hewan, kelas, bintang: {}, hiasan: [], kilat: {}, salah: [], catatan: {} });
export const dataBaru = () => ({ v: VERSI_DATA, versi: '', aktif: 0, suara: true, profil: [null, null, null] });

function rapikanProfil(p) {
  if (!p || typeof p !== 'object') return null;
  const hasil = profilBaru(bulat(p.hewan, 0, 5, 0), bulat(p.kelas, 0, 3, 0));
  for (const [id, b] of Object.entries(objek(p.bintang))) if (idLevel.has(id) && bulat(b, 1, 3, 0)) hasil.bintang[id] = b;
  hasil.hiasan = HIASAN.map((h) => h.id).filter((id) => Array.isArray(p.hiasan) && p.hiasan.includes(id));
  for (let b = 1; b <= JUMLAH_BAB; b++) {
    const rekor = bulat(objek(p.kilat)[b], 1, 999, 0);
    if (rekor) hasil.kilat[b] = rekor;
    const c = objek(objek(p.catatan)[b]);
    const total = bulat(c.total, 1, 1e6, 0);
    if (total) hasil.catatan[b] = { total, benar: bulat(c.benar, 0, total, 0) };
  }
  if (Array.isArray(p.salah)) {
    hasil.salah = p.salah.filter((s) => s && idLevel.has(s.lv) && bulat(s.seed, 0, 4294967295, -1) >= 0).slice(-20).map(({ lv, seed }) => ({ lv, seed }));
  }
  return hasil;
}

// Mengembalikan data yang aman dipakai, atau null kalau bukan simpanan Warung Hitung.
export function rapikan(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.profil) || !Number.isInteger(x.v) || x.v < 1 || x.v > VERSI_DATA) return null;
  while (x.v < VERSI_DATA) x = NAIK[x.v](x);
  const profil = [0, 1, 2].map((i) => rapikanProfil(x.profil[i]));
  return { v: VERSI_DATA, versi: typeof x.versi === 'string' ? x.versi.slice(0, 20) : '', aktif: bulat(x.aktif, 0, 2, 0), suara: x.suara !== false, profil };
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

export const totalBintang = (p) => Object.values(p.bintang).reduce((a, b) => a + b, 0);
export const saldo = (p) => Math.max(0, totalBintang(p) - HIASAN.filter((h) => p.hiasan.includes(h.id)).reduce((a, h) => a + h.harga, 0));
export const babTamat = (p, bab) => LEVEL.filter((l) => l.bab === bab).every((l) => p.bintang[l.id]);
export function levelTerbuka(p, id) {
  const [bab, nomor] = id.split('-').map(Number);
  return nomor === 1 || !!p.bintang[`${bab}-${nomor - 1}`];
}
