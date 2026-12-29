// Jalur hitung: angka awal, lalu rantai operasi. Tiap kotak diisi hasil langkah sebelumnya.
import { acakan } from './aturan.js';

const ATURAN = {
  1: { min: 0, maks: 10, tambah: 3 }, 2: { min: 0, maks: 10, tambah: 9 }, 3: { min: 0, maks: 20, tambah: 9 }, 4: { min: 0, maks: 100, tambah: 30 },
  5: { min: 1, maks: 100, tambah: 9, kali: [2, 3, 4, 5, 10] }, 6: { min: 1, maks: 100, tambah: 25, kali: [2, 3, 4, 5] }, 7: { min: 0, maks: 1000, tambah: 300 },
  r: { min: -60, maks: 60, tambah: 20, kali: [-4, -3, -2, 2, 3, 4, 5] },
};
export const hitung = (a, op, b) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': a / b })[op];
export const panjangJalur = (tk) => Math.min(16, 5 + tk);

export function buatJalur(jenis, tk, seed) {
  const r = acakan(seed), { min, maks, tambah, kali = [] } = ATURAN[jenis];
  const besar = Math.max(2, Math.min(tambah, Math.ceil(tambah * (0.4 + tk * 0.1)))); // angkanya ikut membesar
  const nilai = [r.int(Math.max(min, 1), Math.min(maks, 12))];
  const langkah = [];
  while (langkah.length < panjangJalur(tk)) {
    const kini = nilai.at(-1), calon = [];
    for (let n = 1; n <= besar; n++) calon.push(['+', n], ['−', n]);
    // Kali dan bagi diulang supaya kira-kira sesering tambah dan kurang.
    for (const n of kini ? kali : []) for (let i = 0; i < Math.ceil(besar / 4); i++) calon.push(['×', n], ['÷', n]);
    const sah = calon.filter(([op, n]) => {
      const h = hitung(kini, op, n);
      return Number.isInteger(h) && h >= min && h <= maks && h !== nilai.at(-2);
    });
    const [op, n] = r.pilih(sah);
    langkah.push({ op, n });
    nilai.push(hitung(kini, op, n));
  }
  return { nilai, langkah };
}
