// Aturan game murni: tanpa DOM, tanpa teks bahasa. Semua soal bisa dibuat ulang dari level + seed.
import { LEVEL } from './level.js';

export const SOAL_PER_LEVEL = 6;

export function acakan(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min, max) => min + Math.floor(f() * (max - min + 1));
  const pilih = (arr) => arr[int(0, arr.length - 1)];
  const kocok = (arr) => {
    const x = [...arr];
    for (let i = x.length - 1; i > 0; i--) {
      const j = int(0, i);
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  };
  return { int, pilih, kocok };
}

export const jumlah = (arr) => arr.reduce((a, b) => a + b, 0);
const satuan = (n) => n % 10;
const lepas = (arr) => arr.map((n) => ({ n, on: false }));

function pengecoh(r, banyak, min, max, larang) {
  const kolam = [];
  for (let n = min; n <= max; n++) if (!larang.includes(n)) kolam.push(n);
  return r.kocok(kolam).slice(0, banyak);
}

// Kotak untuk merakit sebuah jumlah: puluhan dan satuan, plus pengecoh.
export function rakit(r, n) {
  if (n === 10) return r.kocok(lepas([r.int(6, 9)].flatMap((a) => [a, 10 - a, ...pengecoh(r, 2, 1, 5, [10 - a])])));
  if (n < 10) {
    const a = n > 1 ? r.int(1, n - 1) : 1;
    const bagian = n > 1 ? [a, n - a] : [1];
    return r.kocok(lepas([...bagian, ...pengecoh(r, 4 - bagian.length, 1, 9, [...bagian, n])]));
  }
  const s = satuan(n);
  const puluh = (n - s) / 10;
  const p = puluh > 2 ? r.int(1, puluh - 1) : 0;
  const besar = p ? [p * 10, (puluh - p) * 10] : Array(puluh).fill(10);
  const kecil = s ? [s] : [];
  return r.kocok(lepas([...besar, ...kecil, ...(puluh > 1 && p ? [10] : []), ...pengecoh(r, 2, 1, 9, [s])]));
}

function pasanganAngka(r, p, operasi) {
  // Coba acak sampai cocok dengan syarat level. Tes memastikan setiap level selalu ketemu.
  for (let i = 0; i < 2000; i++) {
    const a = r.int(...p.a) * (p.kali || 1);
    const b = r.int(...p.b) * (p.kali || 1);
    const hasil = operasi === '+' ? a + b : a - b;
    const lewat = operasi === '+' ? satuan(a) + satuan(b) >= 10 : satuan(a) < satuan(b);
    if (hasil < (p.min ?? 1) || hasil > p.maks) continue;
    if (p.lewat !== undefined && p.lewat !== lewat) continue;
    return [a, b, hasil];
  }
  throw new Error('Syarat level mustahil: ' + JSON.stringify(p));
}

const bondPuluhan = (n) => (n > 10 && satuan(n) ? [n, n - satuan(n), satuan(n)] : null);

const PEMBUAT = {
  satuan(r, p) {
    const target = r.int(p.min, p.maks);
    const tetap = p.tetap ? r.int(1, target - 1) : 0;
    const butuh = target - tetap;
    const banyak = Math.min(10 - tetap, Math.max(5, butuh + 2));
    return { target, tetap, kotak: lepas(Array(banyak).fill(1)), pesan: ['mau', { n: target }], rumus: String(target), bantu: ['hitungSatu', { butuh }] };
  },
  pas(r, p) {
    const target = r.int(p.min, p.maks);
    const tetap = p.kosong ? 0 : r.int(1, target - 1);
    const butuh = target - tetap;
    return {
      target, tetap,
      kotak: r.kocok(lepas([butuh, ...pengecoh(r, 2, 1, Math.max(5, p.maks - 1), [butuh])])),
      pesan: ['mau', { n: target }], rumus: String(target),
      bond: tetap ? [target, tetap, butuh] : null,
      bantu: tetap ? ['pasangan', { a: tetap, b: butuh, t: target }] : ['hitungSatu', { butuh }],
    };
  },
  dua(r, p) {
    const target = r.int(p.min, p.maks);
    const a = r.int(1, Math.floor(target / 2));
    const b = target - a;
    return {
      target, tetap: 0,
      kotak: r.kocok(lepas([a, b, ...pengecoh(r, 2, 1, 9, [a, b, target])])),
      pesan: ['mau', { n: target }], rumus: String(target), bond: [target, b, a],
      bantu: ['pasangan', { a: b, b: a, t: target }],
    };
  },
  belah(r, p) {
    // Semua kotak lebih besar dari yang dibutuhkan, jadi harus dipecah dulu.
    const target = p.target;
    const butuh = r.int(1, 5) * (p.kali || 1);
    const kali = p.kali || 1;
    const maks = Math.min(9, butuh / kali + 4);
    const kotak = pengecoh(r, p.kotak, butuh / kali + 1, maks, []).map((n) => n * kali);
    return {
      target, tetap: target - butuh, kotak: lepas(kotak), pecah: true,
      pesan: ['mau', { n: target }], rumus: String(target), bond: [target, target - butuh, butuh],
      bantu: ['butuhLagi', { butuh, t: target }],
    };
  },
  bangun(r, p) {
    const target = r.int(p.min, p.maks);
    return { target, tetap: 0, kotak: rakit(r, target), pesan: ['mau', { n: target }], rumus: String(target), bond: bondPuluhan(target), bantu: ['rakit', { n: target }] };
  },
  genap(r, p) {
    const butuh = r.int(1, 9) * 10 - (r.int(0, 1) ? 5 : 0);
    const target = p.target;
    return {
      target, tetap: target - butuh, kotak: rakit(r, butuh), pesan: ['mau', { n: target }], rumus: String(target),
      bond: [target, target - butuh, butuh], bantu: ['pasangan', { a: target - butuh, b: butuh, t: target }],
    };
  },
  tambah(r, p) {
    const [a, b, target] = pasanganAngka(r, p, '+');
    const kurang10 = 10 - satuan(a);
    const lewat = satuan(a) + satuan(b) >= 10 && b < 10 && b > kurang10;
    return {
      target, tetap: 0, kotak: rakit(r, target), pesan: ['tambah', { a, b }], rumus: `${a} + ${b}`,
      gambar: p.gambar ? { jenis: 'tambah', a, b } : null,
      bond: lewat ? [b, kurang10, b - kurang10] : [target, a, b],
      bantu: lewat ? ['lewatTambah', { a, b, c: kurang10, sisa: b - kurang10, puluh: a + kurang10 }] : ['tambah', { a, b }],
    };
  },
  kurang(r, p) {
    const [a, b, target] = pasanganAngka(r, p, '-');
    const s = satuan(a);
    const lewat = b < 10 && b > s && s > 0;
    return {
      target, tetap: 0, kotak: rakit(r, target), pesan: ['kurang', { a, b }], rumus: `${a} − ${b}`,
      bond: lewat ? [b, s, b - s] : null,
      bantu: lewat ? ['lewatKurang', { a, b, s, sisa: b - s, puluh: a - s }] : ['kurang', { a, b }],
    };
  },
  ambil(r, p) {
    const [a, b, target] = pasanganAngka(r, p, '-');
    const isi = a > 10 ? [10, a - 10] : [a];
    return {
      target, tetap: 0, kotak: isi.map((n) => ({ n, on: true })), pecah: true, ambil: true,
      pesan: ['ambil', { a, b }], rumus: `${a} − ${b}`, bond: [a, b, target], bantu: ['ambil', { a, b }],
    };
  },
  kelompok(r, p) {
    const k = r.pilih(p.tabel);
    const n = r.int(2, k === 10 ? 3 : 4);
    return {
      target: n * k, tetap: 0, kotak: lepas(Array(n + 2).fill(k)), pesan: ['kelompok', { n, k }], rumus: `${n} × ${k}`,
      gambar: { jenis: 'kali', n, k }, bantu: ['kali', { n, k }],
    };
  },
  kali(r, p) {
    const k = r.pilih(p.tabel);
    const n = r.int(2, 10);
    return {
      target: n * k, tetap: 0, kotak: rakit(r, n * k), pesan: ['kali', { n, k }], rumus: `${n} × ${k}`,
      bantu: ['kali', { n, k }], gambarBantu: { jenis: 'kali', n, k },
    };
  },
  bagi(r, p) {
    const n = r.pilih(p.tabel);
    const k = r.int(2, p.maks || 10);
    return {
      target: k, tetap: 0, kotak: rakit(r, k), pesan: ['bagi', { t: n * k, n }], rumus: `${n * k} ÷ ${n}`,
      gambar: p.gambar ? { jenis: 'bagi', t: n * k, n } : null, bantu: ['bagi', { t: n * k, n }],
    };
  },
  cerita(r, p) {
    const m = p.maks;
    const tokoh = r.kocok([0, 1, 2, 3, 4, 5]).slice(0, 2);
    const buat = (target, jenis, isi, bar, bantu) => ({
      target, tetap: 0, kotak: rakit(r, target), pesan: ['cerita', { jenis, tokoh, ...isi }], bar, bantu: [bantu, isi],
    });
    const seg = (n, tanya = false) => ({ n, tanya });
    const a = r.int(6, Math.floor(m / 2));
    const b = r.int(5, Math.floor(m / 2));
    switch (p.jenis) {
      case 'gabung': return buat(a + b, 'gabung', { a, b }, { baris: [{ bagian: [seg(a), seg(b)] }], total: '?' }, 'ceritaTambah');
      case 'bagian': return buat(b, 'bagian', { a, t: a + b }, { baris: [{ bagian: [seg(a), seg(b, true)] }], total: a + b }, 'ceritaKurang');
      case 'lebih': return buat(a + b, 'lebih', { a, b }, { baris: [{ siapa: tokoh[0], bagian: [seg(a)] }, { siapa: tokoh[1], bagian: [seg(a), seg(b)], akhir: '?' }] }, 'ceritaTambah');
      case 'selisih': return buat(b, 'selisih', { a, t: a + b }, { baris: [{ siapa: tokoh[0], bagian: [seg(a)] }, { siapa: tokoh[1], bagian: [seg(a), seg(b, true)], akhir: a + b }] }, 'ceritaKurang');
      case 'kali': {
        const n = r.int(2, 5), k = r.int(2, 10);
        return buat(n * k, 'kali', { n, k }, { baris: [{ bagian: Array(n).fill(seg(k)) }], total: '?' }, 'kali');
      }
      case 'bagi': {
        const n = r.int(2, 5), k = r.int(2, 10);
        return buat(k, 'bagi', { n, t: n * k }, { baris: [{ bagian: Array(n).fill(seg(k, true)) }], total: n * k }, 'bagi');
      }
      case 'duaTambah': {
        const x = r.int(5, 30), d = r.int(2, 20);
        return buat(2 * x + d, 'duaTambah', { a: x, d }, { baris: [{ waktu: 0, bagian: [seg(x)] }, { waktu: 1, bagian: [seg(x), seg(d)] }], total: '?' }, 'duaTambah');
      }
      case 'duaSisa': {
        const n = r.int(2, 5), k = r.int(4, 10), c = r.int(2, n * k - 2);
        return buat(n * k - c, 'duaSisa', { n, k, c }, { baris: [{ bagian: Array(n).fill(seg(k)) }, { bagian: [{ n: c, terjual: true }, seg(n * k - c, true)] }] }, 'duaSisa');
      }
    }
  },
};

export function cariLevel(id) {
  return LEVEL.find((l) => l.id === id);
}

export function buatSoal(idLevel, seed) {
  const level = cariLevel(idLevel);
  const r = acakan(seed);
  const p = r.pilih(level.buat);
  const s = PEMBUAT[p.g](r, p);
  return {
    pecah: false, ambil: false, gambar: null, gambarBantu: null, bond: null, bar: null, rumus: '',
    ...s,
    level: idLevel, seed,
    jajan: r.int(0, 4), pembeli: r.int(0, 5),
    // rupa isi kotak: titik (benda), dua (gambar + angka), angka
    rupa: p.rupa || level.rupa || 'dua',
    papan: s.target <= 20 && jumlah(s.kotak.map((k) => k.n)) + s.tetap <= 40 && level.bab <= 3,
    hitung: p.hitung ?? level.hitung ?? true,
  };
}

export const isiPiring = (tetap, kotak) => tetap + jumlah(kotak.filter((k) => k.on).map((k) => k.n));

export const pindah = (kotak, i) => kotak.map((k, j) => (j === i ? { ...k, on: !k.on } : k));

export function pilihanPecah(n) {
  if (n < 2) return [];
  if (n > 10 && n % 10) return [[n - (n % 10), n % 10]];
  const satu = n > 10 ? 10 : 1;
  const hasil = [];
  for (let a = satu; a <= n / 2; a += satu) hasil.push([a, n - a]);
  return hasil;
}

export const pecahkan = (kotak, i, [a, b]) => kotak.flatMap((k, j) => (j === i ? [{ n: a, on: k.on }, { n: b, on: k.on }] : [k]));

// Cari langkah dari keadaan sekarang sampai pas. Dipakai untuk tangan penunjuk, peragaan, dan tes.
export function langkah(soal, kotakAwal = soal.kotak) {
  let kotak = kotakAwal;
  const hasil = [];
  const butuh = soal.target - soal.tetap;
  for (let putaran = 0; putaran < 12; putaran++) {
    let terbaik = null, palingSedikit = Infinity;
    for (let bit = 0; bit < 1 << kotak.length; bit++) {
      let total = 0, gerak = 0;
      kotak.forEach((k, i) => {
        const on = !!(bit & (1 << i));
        if (on) total += k.n;
        if (on !== k.on) gerak++;
      });
      if (total === butuh && gerak < palingSedikit) [terbaik, palingSedikit] = [bit, gerak];
    }
    if (terbaik !== null) {
      kotak.forEach((k, i) => { if (!!(terbaik & (1 << i)) !== k.on) hasil.push({ aksi: 'pindah', i }); });
      return hasil;
    }
    if (!soal.pecah) return null;
    // Isi sebanyak mungkin, lalu pecah kotak terkecil yang masih kebesaran.
    let sisa = butuh;
    const urut = kotak.map((k, i) => ({ n: k.n, i })).sort((x, y) => y.n - x.n);
    const besar = [];
    for (const k of urut) k.n <= sisa ? (sisa -= k.n) : besar.push(k);
    if (!besar.length) return null;
    const { n, i } = besar.at(-1);
    const pilihan = pilihanPecah(n);
    const bagi = pilihan.find((x) => x.includes(sisa)) || pilihan[0];
    hasil.push({ aksi: 'pecah', i, bagi });
    kotak = pecahkan(kotak, i, bagi);
  }
  return null;
}

export const bintangLevel = (salah) => (salah <= 1 ? 3 : salah <= 4 ? 2 : 1);

// Satu level = 6 seed baru. Soal yang dulu salah diselipkan di urutan ketiga.
export function susunLevel(idLevel, ulangan, seedAwal) {
  const bab = cariLevel(idLevel).bab;
  const urutan = [];
  const pernah = new Set();
  let seed = seedAwal >>> 0;
  for (let coba = 0; urutan.length < SOAL_PER_LEVEL; coba++) {
    seed = (seed + 7919) >>> 0;
    const s = buatSoal(idLevel, seed);
    const sidik = JSON.stringify([s.pesan, s.tetap]);
    if (pernah.has(sidik) && coba < 60) continue;
    pernah.add(sidik);
    urutan.push({ lv: idLevel, seed });
  }
  const lama = ulangan.find((u) => cariLevel(u.lv)?.bab <= bab);
  if (lama) urutan[2] = { ...lama, ulang: true };
  return urutan;
}
