// Grafik nilai: satu latihan jadi satu lilin, seperti grafik harga saham. Nilai mulai dari 100, seperti indeks.
// Bentuk lilin: [awal, tertinggi, terendah, akhir, tepat, banyakSoal, detik].
export const NILAI_AWAL = 100;
export const MAKS_LILIN = 40;

export const nilaiKini = (lilin) => lilin.at(-1)?.[3] ?? NILAI_AWAL;

// rekam = [[tepat 1 atau 0, detik], ...]. Tepat di percobaan pertama naik 1, selain itu turun 1.
export function buatLilin(awal, rekam) {
  let kini = awal, atas = awal, bawah = awal;
  for (const [tepat] of rekam) {
    kini = Math.max(0, kini + (tepat ? 1 : -1));
    atas = Math.max(atas, kini);
    bawah = Math.min(bawah, kini);
  }
  return [awal, atas, bawah, kini, rekam.filter(([t]) => t).length, rekam.length, rekam.reduce((a, [, d]) => a + d, 0)];
}

export const tambahLilin = (lilin, rekam) => (rekam.length ? [...lilin, buatLilin(nilaiKini(lilin), rekam)].slice(-MAKS_LILIN) : lilin);

// Ringkasan 10 latihan terakhir: persen tepat dan detik per soal.
export function ringkas(lilin) {
  if (!lilin.length) return null;
  const [tepat, soal, detik] = [4, 5, 6].map((k) => lilin.slice(-10).reduce((a, x) => a + x[k], 0));
  return { nilai: nilaiKini(lilin), beda: lilin.at(-1)[3] - lilin.at(-1)[0], tepat: Math.round((tepat / soal) * 100), detik: Math.round(detik / soal) };
}

const angka = (x, maks) => Number.isInteger(x) && x >= 0 && x <= maks;
export const rekamSah = (r) => Array.isArray(r) && r.length === 2 && angka(r[0], 1) && angka(r[1], 3600);
export const lilinSah = (x) => Array.isArray(x) && x.length === 7 && x.every((n) => angka(n, 1e6)) && x[1] >= Math.max(x[0], x[3]) && x[2] <= Math.min(x[0], x[3]) && x[5] > 0 && x[4] <= x[5];
