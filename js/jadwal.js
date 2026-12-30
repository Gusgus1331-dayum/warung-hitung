// Jadwal mengulang. Level yang lancar muncul makin jarang, yang salah kembali besok. Tanpa DOM.
// jadwal = { 'persen-1': [lancar 0..5, hari berikutnya] }. Hari dihitung sejak 1970 menurut jam perangkat.
import { SOAL_CAMPUR, susunCampur } from './remaja.js';

const JEDA = [1, 2, 4, 8, 16, 32];
export const hariIni = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);

// Naik hanya kalau memang sudah waktunya, jadi mengulang berkali-kali di hari yang sama tidak menghabiskan jadwalnya.
export function jadwalkan(lama, tepat, hari) {
  if (!tepat) return [0, hari + 1];
  if (lama && lama[1] > hari) return lama;
  const n = lama ? Math.min(lama[0] + 1, JEDA.length - 1) : 0;
  return [n, hari + JEDA[n]];
}

// Soal yang pernah salah lebih dulu, lalu level yang paling lama menunggu. Level dari versi lama belum punya jadwal, jadi ikut duluan.
export function susunHarian(level, jadwal, ulang, seedBaru) {
  const urut = [...level].sort((a, b) => (jadwal[a]?.[1] ?? 0) - (jadwal[b]?.[1] ?? 0));
  return susunCampur(urut.slice(0, SOAL_CAMPUR - Math.min(4, ulang.length)), ulang, seedBaru);
}

export const MAKS_HARIAN = 30;
export const catatHari = (harian, hari) => (harian.includes(hari) ? harian : [...harian, hari].slice(-MAKS_HARIAN));
// Tujuh hari terakhir, yang paling kanan hari ini.
export const tujuhHari = (harian, hari) => Array.from({ length: 7 }, (_, i) => harian.includes(hari - 6 + i));
