// Soal simulasi tes pola angka dan tes peluang. Tiap soal membawa `cara` untuk dibaca setelah tesnya selesai. Tanpa DOM.
import { fpb } from './remaja.js';

const m = (n) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('id-ID');
const beda = (t) => t.slice(1).map((x, i) => x - t[i]);
const sama = (t) => t.every((x) => x === t[0]);

/* ---------- Pola angka ---------- */

// Semua aturan sederhana yang cocok dengan angka yang terlihat, dan lanjutannya menurut aturan itu.
// Soal hanya dipakai kalau semuanya sepakat, supaya tidak ada dua jawaban yang sama-sama masuk akal.
export function lanjutan(t) {
  const n = t.length, z = t.at(-1), d = beda(t), dd = beda(d), hasil = [];
  if (sama(d)) hasil.push(z + d[0]);
  if (sama(dd)) hasil.push(z + d.at(-1) + dd[0]);
  if (n > 4 && sama(beda(dd))) hasil.push(z + d.at(-1) + dd.at(-1) + beda(dd)[0]);
  if (t.every(Boolean) && t.every((x, i) => !i || x * t[0] === t[i - 1] * t[1])) hasil.push((z * t[1]) / t[0]);
  if (d[0] && d.every((x, i) => !i || x * d[0] === d[i - 1] * d[1])) hasil.push(z + (d.at(-1) * d[1]) / d[0]); // termasuk kali lalu tambah
  if (t.every((x, i) => i < 2 || x === t[i - 1] + t[i - 2])) hasil.push(z + t.at(-2));
  if (n > 5) {
    const seling = (a, sah, maju) => sah(a.filter((_, i) => i % 2 === 0)) && sah(a.filter((_, i) => i % 2)) && maju;
    if (seling(t, (a) => sama(beda(a)), true)) hasil.push(t.at(-2) + t.at(-2) - t.at(-4));
    if (seling(d, sama, true)) hasil.push(z + d.at(-2));
    // Bergantian tambah a lalu kali k.
    const k = t[2] / t[1], a = d[0];
    if (t.every((x, i) => !i || x === (i % 2 ? t[i - 1] + a : t[i - 1] * k))) hasil.push(n % 2 ? z + a : z * k);
  }
  return [...new Set(hasil)];
}

const BUAT_POLA = {
  tetap: (r, k) => { const a = r.int(2, 60), b = r.pilih([-13, -9, -8, -7, -6, 6, 7, 8, 9, 12, 13, 17]) * (k ? 1 : Math.sign(r.int(0, 2) - 0.5)); return [Array.from({ length: 5 }, (_, i) => a + i * b), `Selalu ${b > 0 ? 'naik' : 'turun'} ${Math.abs(b)}.`]; },
  naik: (r, k) => { const t = [r.int(1, 20)], b = r.int(1, 7), c = r.pilih(k ? [2, 3, 4, 5, -2, -3] : [1, 2, 3]); for (let i = 0; i < 4; i++) t.push(t[i] + b + i * c); return [t, `Selisihnya ${beda(t).map(m).join(', ')}, lalu ${m(b + 4 * c)}.`]; },
  kali: (r, k) => {
    const x = r.pilih([2, 3, ...(k ? [4, -2] : [2])]), c = r.int(0, 1) ? r.pilih([-1, 1, 2, 3]) : 0, t = [r.int(2, k ? 9 : 6)];
    for (let i = 0; i < 4; i++) t.push(t[i] * x + c);
    return [t, `Tiap angka dikali ${m(x)}${c ? `, lalu ${c > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(c)}` : ''}.`];
  },
  jumlah: (r) => { const t = [r.int(1, 9), r.int(2, 12)]; for (let i = 0; i < 4; i++) t.push(t[i] + t[i + 1]); return [t, 'Tiap angka itu jumlah dua angka sebelumnya.']; },
  seling: (r) => { const a = r.int(2, 30), b = r.int(2, 60), x = r.pilih([2, 3, 4, 5, 6, 7]), y = r.pilih([-5, -4, -3, -2, 8, 9, 10]); return [Array.from({ length: 6 }, (_, i) => (i % 2 ? b + ((i - 1) / 2) * y : a + (i / 2) * x)), `Ada dua deret yang bergantian. Yang satu naik ${x}, yang satu lagi ${y > 0 ? `naik ${y}` : `turun ${-y}`}.`]; },
  ganti: (r) => { const a = r.int(1, 6), k = r.int(2, 3), t = [r.int(1, 7)]; for (let i = 0; i < 5; i++) t.push(i % 2 ? t[i] * k : t[i] + a); return [t, `Bergantian: tambah ${a}, lalu kali ${k}.`]; },
};
const PORSI_POLA = ['tetap', 'naik', 'kali', 'naik', 'jumlah', 'seling', 'kali', 'ganti'];

function pilihDekat(r, n, dekat) {
  const sah = (x) => Number.isInteger(x) && x !== n;
  return [...new Set([n, ...r.kocok(dekat.filter(sah)).slice(0, 2), ...r.kocok([n + 1, n - 1, n + 2, n - 2, n + 10, n - 10, n + 3, n - 3])])].slice(0, 4).map(m);
}

export function soalPola(r, i, k) {
  const jenis = PORSI_POLA[i % PORSI_POLA.length], [t, cara] = BUAT_POLA[jenis](r, k), h = lanjutan(t);
  if (h.length !== 1 || Math.abs(h[0]) > 2000 || sama(t) || new Set(t).size < 4) return soalPola(r, i, k);
  const z = t.at(-1), d = z - t.at(-2);
  return { jenis: jenis === 'kali' ? 'kaliPola' : jenis, tanya: `${t.map(m).join(', ')}, ?`, jawab: m(h[0]), pilihan: pilihDekat(r, h[0], [z + d, z + t[1] - t[0], 2 * z, z + t.at(-2), t.at(-2)]), cara };
}

/* ---------- Peluang ---------- */

const pecah = (a, b) => { const g = fpb(a, b); return b === g ? `${a / g}` : `${a / g}/${b / g}`; };
const kombi = (n, k) => (k ? (kombi(n - 1, k - 1) * n) / k : 1);
// Pengecoh pecahan selalu di antara 0 dan 1.
function soalPecah(r, tanya, a, b, salah, cara) {
  const dekat = [[a + 1, b], [a - 1, b], [a + 2, b], [b - a, b], [a, b + 1], [a + 3, b]], sah = ([x, y]) => x > 0 && y > x;
  const pilihan = [...new Set([[a, b], ...salah.filter(sah), ...r.kocok(dekat.filter(sah))].map(([x, y]) => pecah(x, y)))].slice(0, 4);
  return pilihan.length === 4 && { tanya, jawab: pecah(a, b), pilihan, cara };
}
const KOIN = ['tidak ada', 'tepat 1', 'tepat 2', 'tepat 3', 'tepat 4'];
const BUAT_PELUANG = {
  dadu(r) {
    const s = r.int(3, 11), w = r.int(0, 2), f = (x) => 6 - Math.abs(7 - x), c = Array.from({ length: 11 }, (_, i) => i + 2).filter((x) => (w === 0 ? x === s : w === 1 ? x >= s : x <= s)), n = c.reduce((a, x) => a + f(x), 0);
    return soalPecah(r, `Lempar 2 dadu. Peluang jumlahnya ${['tepat', 'paling sedikit', 'paling banyak'][w]} ${s}`, n, 36, [[c.length, 11], [n + 1, 36]], `Ada 36 pasangan, yang cocok ${n}. Jadi ${n}/36.`);
  },
  koin(r) {
    const n = r.int(2, 4), k = r.int(0, n), min = k > 0 && k < n && r.int(0, 1), c = min ? Array.from({ length: n - k + 1 }, (_, i) => kombi(n, k + i)).reduce((a, x) => a + x) : kombi(n, k);
    return soalPecah(r, `Lempar ${n} koin. Peluang ${min ? `paling sedikit ${k}` : KOIN[k]} yang muncul gambar`, c, 2 ** n, [[k, n], [1, n + 1], [c, 2 ** n + 2]], `Ada ${2 ** n} kemungkinan, yang cocok ${c}. Jadi ${c}/${2 ** n}.`);
  },
  kantong(r) {
    const a = r.int(2, 6), b = r.int(2, 6), n = a + b, beda = r.int(0, 1), c = beda ? 2 * a * b : a * (a - 1), s = n * (n - 1);
    return soalPecah(r, `Ada ${a} bola merah dan ${b} biru. Ambil 2 sekaligus. Peluang ${beda ? 'warnanya beda' : 'dua-duanya merah'}`, c, s, [beda ? [a * b, s] : [a * a, n * n], [a, n], [2, n]], beda ? `Merah lalu biru ${a}/${n} × ${b}/${n - 1}, lalu dikali 2.` : `${a}/${n} × ${a - 1}/${n - 1}.`);
  },
  minimal(r) {
    const k = r.int(2, 6), n = r.int(2, k > 4 ? 2 : 3), s = k ** n, g = (k - 1) ** n;
    return soalPecah(r, `Peluang menang 1/${k} tiap main. Main ${n} kali. Peluang menang minimal sekali`, s - g, s, [[n, k], [g, s], [1, s]], `Kalah terus ${g}/${s}, jadi menang minimal sekali 1 − ${g}/${s}.`);
  },
  harapan(r) {
    const p = r.int(1, 9), a = r.int(2, 30), b = r.int(0, 2) ? r.int(1, 12) : 0, e = p * a - (10 - p) * b;
    if (e % 10 || !e) return null;
    return { tanya: `Peluang menang ${p * 10}%. Menang dapat Rp${a}.000, kalah ${b ? `bayar Rp${b}.000` : 'tidak dapat apa-apa'}. Rata-rata hasil tiap main, dalam ribuan`, jawab: m(e / 10), pilihan: pilihDekat(r, e / 10, [(p * a) / 10, a - b, -e / 10, (a - b) / 2]), cara: `${p * 10}% × ${a}${b ? ` − ${100 - p * 10}% × ${b}` : ''} = ${m(e / 10)} ribu.` };
  },
  cacah(r) {
    const n = r.int(4, 8), k = r.int(2, 3), urut = r.int(0, 1), c = kombi(n, k), u = c * (k === 2 ? 2 : 6), h = urut ? u : c;
    return { tanya: urut ? `${n} orang lomba. Banyaknya kemungkinan juara 1${k === 3 ? ', 2, dan 3' : ' dan 2'}` : `Pilih ${k} orang dari ${n} untuk satu tim. Banyaknya tim yang mungkin`, jawab: m(h), pilihan: pilihDekat(r, h, [urut ? c : u, n * k, n ** k]), cara: urut ? `${Array.from({ length: k }, (_, i) => n - i).join(' × ')} = ${u}.` : `${Array.from({ length: k }, (_, i) => n - i).join(' × ')} = ${u}, lalu dibagi ${u / c} karena urutannya tidak penting.` };
  },
};
const PORSI_PELUANG = ['dadu', 'koin', 'cacah', 'harapan', 'kantong', 'minimal'];
export function soalPeluang(r, i) {
  const jenis = PORSI_PELUANG[i % PORSI_PELUANG.length];
  let s;
  do s = BUAT_PELUANG[jenis](r); while (!s);
  return { jenis, ...s };
}
