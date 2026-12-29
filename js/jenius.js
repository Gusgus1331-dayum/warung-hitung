// Dapur Jenius: tiga permainan yang makin sulit tanpa batas level. tk = tingkat, mulai dari 1.
import { acakan, rakit, pilihanPecah, DASAR } from './aturan.js';

const lepas = (arr) => arr.map((n) => ({ n, on: 0 }));

const PERMAINAN = {
  // Kiri: a + kotak pemain. Kanan: sebuah hitungan.
  timbangan(r, tk) {
    const maks = Math.min(900, 10 + tk * tk * 2);
    const jenis = r.pilih(tk < 4 ? ['+'] : tk < 7 ? ['+', '−'] : ['+', '−', '×']);
    let b, c, target;
    if (jenis === '×') [b, c] = [r.int(2, Math.min(9, tk)), r.int(3, 10)], target = b * c;
    else if (jenis === '+') target = r.int(Math.ceil(maks / 2), maks), b = r.int(1, target - 1), c = target - b;
    else target = r.int(Math.ceil(maks / 4), Math.ceil(maks / 2)), c = r.int(1, Math.ceil(maks / 2)), b = target + c;
    const a = r.int(1, target - 1);
    return {
      target, tetap: a, kotak: rakit(r, target - a), timbang: { a, b, c, jenis, miring: tk < 6 },
      pesan: ['timbangan', {}], bantu: ['timbangan', { a, b, c, jenis, t: target, butuh: target - a }],
    };
  },
  // Dua pesanan dari kotak yang sama. Mulai tingkat 3 satu kotak gabungan harus dipecah.
  dua(r, tk) {
    const maks = Math.min(90, 7 + tk * 3);
    const banyak = tk < 6 ? 2 : 3;
    const potong = () => {
      const n = r.int(Math.max(banyak + 2, Math.floor(maks / 2)), maks);
      const bagian = [];
      let sisa = n;
      for (let i = banyak; i > 1; i--) {
        const x = r.int(1, Math.min(sisa - i + 1, Math.ceil((sisa / i) * 1.5)));
        bagian.push(x);
        sisa -= x;
      }
      return [...bagian, sisa];
    };
    const kiri = potong(), kanan = potong();
    let kotak = [...kiri, ...kanan];
    let pecah = false;
    if (tk >= 3) {
      const [x, y] = [Math.min(...kiri), Math.min(...kanan)];
      if (pilihanPecah(x + y).some((p) => p.includes(x) && p.includes(y))) {
        kotak = kotak.toSpliced(kotak.indexOf(x), 1);
        kotak = kotak.toSpliced(kotak.lastIndexOf(y), 1);
        kotak.push(x + y);
        pecah = true;
      }
    }
    if (tk >= 5) kotak.push(r.int(1, 9));
    const jumlah = (k) => k.reduce((a, b) => a + b, 0);
    return {
      cara: 'dua', target: [jumlah(kiri), jumlah(kanan)], tetap: 0, kotak: r.kocok(lepas(kotak)), pecah,
      pesan: ['dua', { a: jumlah(kiri), b: jumlah(kanan) }], bantu: ['dua', { a: jumlah(kiri), bagian: kiri.join(' + '), pecah }],
    };
  },
  // Tebak aturan mesin dari dua contoh.
  mesin(r, tk) {
    const jenis = r.pilih(tk < 3 ? ['+'] : tk < 5 ? ['+', '−'] : tk < 8 ? ['−', '×'] : ['×', '×+']);
    const k = jenis[0] === '×' ? r.int(2, Math.min(12, tk < 8 ? 5 : tk)) : 1;
    const n = jenis === '+' ? r.int(1, 4 + tk * 2) : jenis === '−' ? r.int(1, 3 + tk) : jenis === '×+' ? r.int(1, Math.min(20, tk)) : 0;
    const dasar = jenis === '−' ? n : 0;
    const [x1, x2, x3] = r.kocok(Array.from({ length: 9 }, (_, i) => i + 2 + dasar)).slice(0, 3);
    const f = (x) => (jenis === '−' ? x - n : x * k + n);
    return {
      target: f(x3), tetap: 0, kotak: rakit(r, f(x3)), mesin: { contoh: [[x1, f(x1)], [x2, f(x2)]].sort((p, q) => p[0] - q[0]), masuk: x3 },
      pesan: ['mesin', { x: x3 }], bantu: ['mesin', { jenis, k, n }],
    };
  },
};

export function buatJenius(permainan, tk, seed) {
  const r = acakan(seed);
  return { ...DASAR, ...PERMAINAN[permainan](r, tk), permainan, tk, seed, jajan: r.int(0, 4), pembeli: r.int(0, 5) };
}
