// Simulasi tes hitung: soal pendek berpilihan ganda yang dikejar waktu. Tanpa DOM.
// Angka disimpan sebagai bilangan bulat dan banyaknya angka di belakang koma, supaya tidak ada galat pecahan biner.
import { acakan } from './aturan.js';
import { soalPola, soalPeluang } from './tes-lain.js';

// [banyak soal, detik, macam tes]. Banyak soal harus beda tiap paket, karena itu tanda paketnya di simpanan.
export const PAKET_TES = [[20, 120, 'hitung'], [40, 240, 'hitung'], [80, 480, 'hitung'], [15, 300, 'pola'], [12, 360, 'peluang']];
const JENIS_HITUNG = ['tambah', 'kurang', 'kali', 'bagi', 'desimal', 'pecahan', 'kosong'];
export const JENIS_TES = [...JENIS_HITUNG, 'tetap', 'naik', 'kaliPola', 'jumlah', 'seling', 'ganti', 'dadu', 'koin', 'cacah', 'harapan', 'kantong', 'minimal'];
export const MAKS_TES = 20;
const PORSI = ['tambah', 'kali', 'kurang', 'bagi', 'desimal', 'kali', 'tambah', 'kosong', 'kurang', 'pecahan'];

const tulis = (n, d = 0) => {
  const [bulat, koma = ''] = (Math.abs(n) / 10 ** d).toFixed(d).split('.'), sisa = koma.replace(/0+$/, '');
  return (n < 0 ? '−' : '') + bulat.replace(/\B(?=(\d{3})+$)/g, '.') + (sisa && ',' + sisa);
};
const fpb = (a, b) => (b ? fpb(b, a % b) : a);
const pecahan = (p, q) => { const f = fpb(p, q); return q === f ? `${p / f}` : `${p / f}/${q / f}`; };

// Pengecoh: sebagian angka satuannya sama dengan jawaban, jadi menebak dari angka belakang saja tidak cukup.
function pilihAngka(r, n, d, dekat) {
  const sah = (x) => x !== n && x !== 0 && Math.sign(x) === Math.sign(n || 1);
  const sama = r.kocok([n + 10, n - 10, n + 20, n - 20, n + 100, n - 100].filter(sah)), lain = r.kocok([...dekat, n + 1, n - 1, n + 2, n - 2].filter(sah));
  return [...new Set([n, ...sama.slice(0, 1), ...lain, ...sama.slice(1)])].slice(0, 4).map((x) => tulis(x, d));
}
const soalAngka = (r, tanya, n, d = 0, dekat = []) => ({ tanya, jawab: tulis(n, d), pilihan: pilihAngka(r, n, d, dekat) });

// k = 0, 1, 2: makin ke belakang makin sulit.
const BUAT = {
  tambah(r, k) { const a = r.int(...[[12, 89], [105, 489], [180, 890]][k]), b = r.int(...[[12, 89], [15, 99], [120, 690]][k]); return soalAngka(r, `${tulis(a)} + ${tulis(b)}`, a + b); },
  kurang(r, k) { const b = r.int(...[[11, 49], [18, 99], [105, 690]][k]), n = r.int(...[[12, 50], [35, 380], [-90, 280]][k]) || 7; return soalAngka(r, `${tulis(n + b)} − ${tulis(b)}`, n); },
  kali(r, k) { const a = r.int(...[[3, 9], [4, 9], [12, 25]][k]), b = r.int(...[[11, 19], [21, 98], [11, 39]][k]); return soalAngka(r, `${a} × ${b}`, a * b, 0, [a * b + a, a * b - a, a * b + b, a * b - b]); },
  bagi(r, k) { const b = r.int(...[[3, 9], [4, 9], [11, 25]][k]), n = r.int(...[[6, 15], [13, 58], [12, 48]][k]); return soalAngka(r, `${tulis(n * b)} ÷ ${b}`, n); },
  desimal(r, k) {
    const a = r.int(12, 98), b = r.int(12, 98);
    if (k === 0 || r.int(0, 2) === 0) return r.int(0, 1) ? soalAngka(r, `${tulis(a, 1)} + ${tulis(b, 1)}`, a + b, 1) : soalAngka(r, `${tulis(a + b, 1)} − ${tulis(b, 1)}`, a, 1);
    const c = r.int(2, 9), e = r.int(12, k === 1 ? 40 : 95);
    return r.int(0, 1) ? soalAngka(r, `0,${c} × ${e}`, c * e, 1, [c * e * 10, c * e + c]) : soalAngka(r, `${tulis(c * e, 1)} ÷ 0,${c}`, e, 0, [e * 10]);
  },
  pecahan(r, k) {
    const PENYEBUT = [2, 3, 4, 5, 6, 8, 10], b = r.pilih(PENYEBUT), d = r.pilih(PENYEBUT.filter((x) => x !== b)), a = r.int(1, b - 1), c = r.int(1, d - 1);
    if (fpb(a, b) > 1 || fpb(c, d) > 1) return BUAT.pecahan(r, k);
    const op = k === 2 && r.int(0, 1) ? '×' : a * d > c * b && r.int(0, 1) ? '−' : '+', p = op === '×' ? a * c : op === '+' ? a * d + c * b : a * d - c * b, q = b * d;
    // Pengecoh pertama kesalahan yang paling umum: atas dengan atas, bawah dengan bawah.
    const salah = [[op === '−' ? Math.abs(a - c) || 1 : a + c, op === '−' ? Math.abs(b - d) : b + d], ...r.kocok([[p + b, q], [p + d, q], [Math.abs(p - b) || 1, q], [p, q + b], [p + 1, q], [p + 2, q]])];
    const pilihan = [...new Set([[p, q], ...salah].map(([x, y]) => pecahan(x, y)))].slice(0, 4);
    return pilihan.length < 4 ? BUAT.pecahan(r, k) : { tanya: `${a}/${b} ${op} ${c}/${d}`, jawab: pecahan(p, q), pilihan };
  },
  kosong(r, k) {
    const n = r.int(...[[6, 30], [15, 95], [25, 240]][k]), b = r.int(...[[11, 40], [18, 99], [105, 480]][k]), c = r.int(3, k ? 12 : 6), v = r.int(0, 2);
    return v === 0 ? soalAngka(r, `? + ${tulis(b)} = ${tulis(n + b)}`, n) : v === 1 ? soalAngka(r, `? − ${tulis(b)} = ${tulis(n)}`, n + b) : soalAngka(r, `${c} × ? = ${tulis(c * n)}`, n);
  },
};

export function buatTes(banyak, seed) {
  const r = acakan(seed), sudah = new Set(), hasil = [], macam = PAKET_TES.find((x) => x[0] === banyak)[2];
  for (let i = 0; i < banyak; i++) {
    const jenis = PORSI[i % PORSI.length], k = Math.floor((i / banyak) * 3);
    let s;
    do s = macam === 'pola' ? soalPola(r, i, k) : macam === 'peluang' ? soalPeluang(r, i) : BUAT[jenis](r, k); while (sudah.has(s.tanya));
    sudah.add(s.tanya);
    hasil.push({ jenis, ...s, pilihan: r.kocok(s.pilihan) });
  }
  // Jenisnya diacak per 10 soal, jadi tidak bisa ditebak tapi sulitnya tetap naik pelan-pelan.
  return Array.from({ length: Math.ceil(banyak / 10) }, (_, i) => r.kocok(hasil.slice(i * 10, i * 10 + 10))).flat();
}

// jawab = [[nomor pilihan, atau null kalau dilewati, detik], ...]. Benar +1, salah −1, dilewati atau belum dikerjakan 0.
export function nilaiTes(soal, jawab) {
  const jenis = {}, jejak = [];
  let benar = 0, salah = 0;
  jawab.forEach(([i, detik], n) => {
    const s = soal[n], j = (jenis[s.jenis] ??= { benar: 0, soal: 0, detik: 0 }), tepat = i !== null && s.pilihan[i] === s.jawab;
    if (tepat) benar++; else if (i !== null) salah++;
    j.soal++; j.detik += detik; j.benar += tepat;
    jejak.push([(jejak.at(-1)?.[0] || 0) + detik, benar - salah]);
  });
  return { benar, salah, skor: benar - salah, kosong: soal.length - benar - salah, jenis, jejak };
}

// Hasil yang disimpan: [banyak soal, benar, salah, detik].
export const tesSah = (x) => Array.isArray(x) && x.length === 4 && x.every((n) => Number.isInteger(n) && n >= 0) && PAKET_TES.some(([n, d]) => n === x[0] && x[3] <= d) && x[1] + x[2] <= x[0];
export const rekorTes = (tes, banyak) => tes.filter((x) => x[0] === banyak).reduce((a, x) => (a === null ? x[1] - x[2] : Math.max(a, x[1] - x[2])), null);
