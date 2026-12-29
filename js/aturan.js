// Aturan game murni: tanpa DOM, tanpa teks bahasa. Semua soal bisa dibuat ulang dari level + seed.
import { LEVEL, EKSTRA } from './level.js';

export const SOAL_PER_LEVEL = 6;
export const SOAL_PER_TOPIK = 5;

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
  if (n > 100) {
    const ratus = Math.floor(n / 100), sisa = n - ratus * 100 - s;
    const p = ratus > 1 ? r.int(1, ratus - 1) : 0;
    const besar = p ? [p * 100, (ratus - p) * 100] : [100];
    return r.kocok(lepas([...besar, ...(sisa ? [sisa] : []), ...(s ? [s] : []), ...pengecoh(r, 1, 1, 9, [sisa / 10]).map((x) => x * 10), ...pengecoh(r, 1, 1, 9, [s])]));
  }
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

const angka = (n) => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];

// Tambah kurang bersusun: kolom peti (100), kotak (10), satuan (1). p.tukar = berapa kali harus menukar.
function tukar(r, p, operasi) {
  for (let i = 0; i < 5000; i++) {
    const a = r.int(...p.a), b = r.int(...p.b);
    const target = operasi === '+' ? a + b : a - b;
    if (target < (p.min ?? 1) || target > (p.maks ?? 999)) continue;
    const A = angka(a), B = angka(b);
    let simpan = 0, kali = 0;
    for (const k of [2, 1, 0]) {
      simpan = operasi === '+' ? +(A[k] + B[k] + simpan >= 10) : +(A[k] - simpan < B[k]);
      kali += simpan;
    }
    if (kali !== p.tukar) continue;
    const hasil = angka(target);
    const mulai = hasil.findIndex((x) => x > 0);
    const isian = hasil.map((n, tempat) => ({ tempat, n })).slice(mulai).reverse();
    const k = [2, 1].find((x) => (operasi === '+' ? A[x] + B[x] >= 10 : A[x] < B[x]));
    return {
      cara: 'tukar', operasi, target, tetap: 0, kotak: [], blok: !p.polos, lebar: a > 99 || b > 99 || target > 99 ? 3 : 2,
      kol: operasi === '+' ? A.map((x, j) => x + B[j]) : A, ambilKol: operasi === '+' ? [0, 0, 0] : B, isian, ubin: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      pesan: [operasi === '+' ? 'tambah' : 'kurang', { a, b }], rumus: `${a} ${operasi === '+' ? '+' : '−'} ${b}`,
      bantu: [operasi === '+' ? 'tukarTambah' : 'tukarKurang', { k: k ?? 0, x: A[k ?? 2], y: B[k ?? 2], kosong: operasi === '-' && k === 2 && !A[1] }],
    };
  }
  throw new Error('Syarat level mustahil: ' + JSON.stringify(p));
}

// p.satu: kotak isi satu. Selain itu: satu kotak yang pas ditambah pengecoh, atau dirakit kalau lebih dari 10.
function kotakPas(r, p, n) {
  if (p.satu) return lepas(Array(Math.min(10, Math.max(5, n + 2))).fill(1));
  return n > 10 ? rakit(r, n) : r.kocok(lepas([n, ...pengecoh(r, 2, 1, Math.max(5, Math.min(10, n + 2)), [n])]));
}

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
    const butuh = r.int(1, 9 - p.kotak) * (p.kali || 1);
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
    const n = r.int(2, 5);
    return {
      target: n * k, tetap: 0, kotak: lepas(Array(n + 2).fill(k)), pesan: ['kelompok', { n, k }], rumus: `${n} × ${k}`,
      gambar: { jenis: 'kali', n, k }, bantu: ['kali', { n, k }],
    };
  },
  kali(r, p) {
    let k = r.pilih(p.tabel), n = r.int(2, 10);
    if (k <= 10 && r.int(0, 1)) [n, k] = [k, n]; // 2 × 7 dan 7 × 2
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
  ikatan(r, p) {
    const t = r.int(p.min, p.maks);
    const a = r.int(Math.max(1, t - 9), Math.min(9, t - 1));
    const nilai = { a, b: t - a, t };
    const kosong = p.gambar ? ['a', 'b', 't'] : [r.pilih(['a', 'b', 't'])];
    const isian = kosong.map((tempat) => ({ tempat, n: nilai[tempat] }));
    const perlu = [...new Set(isian.map((x) => x.n))];
    return {
      cara: 'ikatan', target: t, tetap: 0, kotak: [], nilai, isian,
      ubin: [...perlu, ...pengecoh(r, 5 - perlu.length, 1, Math.max(6, p.maks), perlu)].sort((x, y) => x - y),
      pesan: ['ikatan', { ...nilai, gambar: !!p.gambar, kosong: kosong[0] }], gambar: p.gambar ? { jenis: 'ikatan', a, b: t - a } : null,
      bantu: ['ikatan', { ...nilai, kosong: kosong[0], semua: kosong.length > 1 }],
    };
  },
  // Hitung gambar, lalu sajikan sebanyak itu.
  sebanyak(r, p) {
    const n = r.int(p.min, p.maks);
    return { target: n, tetap: 0, kotak: kotakPas(r, p, n), pesan: ['sebanyak', { n }], rumus: String(n), gambar: { jenis: 'hitung', n }, bantu: ['hitungSatu', { butuh: n }] };
  },
  // Lebih banyak atau lebih sedikit dari pesanan teman.
  beda(r, p) {
    const target = r.int(p.min, p.maks), b = r.int(...p.b), tambah = target - b < 1 || target + b > p.maks ? target - b >= 1 : !!r.int(0, 1);
    const a = tambah ? target - b : target + b;
    return {
      target, tetap: 0, kotak: kotakPas(r, p, target), pesan: ['beda', { a, b, tambah }], rumus: `${a} ${tambah ? '+' : '−'} ${b}`,
      gambar: a <= 10 ? { jenis: 'hitung', n: a } : null, bantu: [tambah ? 'tambah' : 'kurang', { a, b }],
    };
  },
  ganda(r, p) {
    const k = r.int(p.min, p.maks);
    return { target: 2 * k, tetap: 0, kotak: rakit(r, 2 * k), pesan: ['ganda', { k }], rumus: `${k} + ${k}`, gambar: { jenis: 'tambah', a: k, b: k }, bantu: ['tambah', { a: k, b: k }] };
  },
  tukarTambah: (r, p) => tukar(r, p, '+'),
  tukarKurang: (r, p) => tukar(r, p, '-'),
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
        const n = r.int(2, p.n || 5), k = r.int(2, 10);
        return buat(n * k, 'kali', { n, k }, { baris: [{ bagian: Array(n).fill(seg(k)) }], total: '?' }, 'kali');
      }
      case 'bagi': {
        const n = r.int(2, p.n || 5), k = r.int(2, 10);
        return buat(k, 'bagi', { n, t: n * k }, { baris: [{ bagian: Array(n).fill(seg(k, true)) }], total: n * k }, 'bagi');
      }
      case 'duaTambah': {
        const x = r.int(5, 30), d = r.int(2, 20);
        return buat(2 * x + d, 'duaTambah', { a: x, d }, { baris: [{ waktu: 0, bagian: [seg(x)] }, { waktu: 1, bagian: [seg(x), seg(d)] }], total: '?' }, 'duaTambah');
      }
      case 'duaSisa': {
        const n = r.int(2, p.n || 5), k = r.int(4, 10), c = r.int(2, n * k - 2);
        return buat(n * k - c, 'duaSisa', { n, k, c }, { baris: [{ bagian: Array(n).fill(seg(k)) }, { bagian: [{ n: c, terjual: true }, seg(n * k - c, true)] }] }, 'duaSisa');
      }
    }
  },
};

export function cariLevel(id) {
  return LEVEL.find((l) => l.id === id);
}

export const DASAR = {
  cara: 'kotak', pecah: false, ambil: false, gambar: null, gambarBantu: null, bond: null, bar: null, rumus: '', kol: null, isian: null, ubin: null, papan: false, hitung: false, rupa: 'angka',
};

export function buatSoal(idLevel, seed, cabai = 0) {
  const level = cariLevel(idLevel);
  const anak = +idLevel.split('-')[1] + cabai * 2;
  const sumber = anak > 8 ? { buat: EKSTRA[level.bab][anak - 9], rupa: 'angka', hitung: false } : cariLevel(`${level.bab}-${anak}`);
  const r = acakan(seed);
  const p = r.pilih(sumber.buat);
  const s = PEMBUAT[p.g](r, p);
  const jajan = r.int(0, 4), pembeli = r.int(0, 5);
  s.pesan[1].v = r.int(0, 11); // memilih kalimat di teks.js
  return {
    ...DASAR, ...s,
    level: idLevel, seed, cabai, jajan, pembeli,
    // rupa isi kotak: titik (benda), dua (gambar + angka), angka
    rupa: sumber.rupa || 'dua',
    papan: !s.cara && s.target <= 20 && jumlah(s.kotak.map((k) => k.n)) + s.tetap <= 40 && level.bab <= 3,
    hitung: sumber.hitung ?? true,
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

function langkahKotak(soal, kotakAwal) {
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

/* ---------- Empat cara menjawab: kotak, dua, ikatan, tukar ---------- */

export const keadaanAwal = (s) => ({ kotak: s.kotak, isian: s.isian ? s.isian.map(() => null) : [], kol: s.kol });
export const isiDi = (kotak, ke) => jumlah(kotak.filter((k) => k.on === ke).map((k) => k.n));

export function pas(s, k) {
  if (s.cara === 'kotak') return isiPiring(s.tetap, k.kotak) === s.target;
  if (s.cara === 'dua') return s.target.every((t, i) => isiDi(k.kotak, i + 1) === t);
  if (s.cara === 'tukar') return s.isian.every((x, i) => k.isian[i] === x.n);
  const v = { ...s.nilai };
  s.isian.forEach((x, i) => (v[x.tempat] = k.isian[i]));
  // Bagian boleh tertukar tempat: 5 dan 3 sama benarnya dengan 3 dan 5.
  return v.t === s.nilai.t && v.a + v.b === v.t && [v.a, v.b].includes(s.nilai.a);
}

export const belumDisentuh = (s, k) => (s.isian ? k.isian.some((x) => x === null) : s.cara === 'dua' ? k.kotak.every((x) => !x.on) : k.kotak.every((x) => x.on === s.ambil));

// Kolom tukar. Tambah: 10 di kolom i dikemas jadi 1 di kirinya. Kurang: 1 di kolom i dibuka jadi 10 di kanannya.
// Kalau kolom kotak kosong dan satuan kurang (401 − 108), peti dibuka dulu.
const kurangDiKanan = (s, kol, i) => kol[i + 1] < s.ambilKol[i + 1] || (i === 0 && kol[1] === 0 && kol[2] < s.ambilKol[2]);
export const bisaTukar = (s, kol, i) => s.blok && (s.operasi === '+' ? i > 0 && kol[i] >= 10 : i < 2 && kol[i] > 0 && kurangDiKanan(s, kol, i));
export const tukarKolom = (s, kol, i) => kol.map((x, j) => (s.operasi === '+' ? x - (j === i ? 10 : 0) + (j === i - 1 ? 1 : 0) : x - (j === i ? 1 : 0) + (j === i + 1 ? 10 : 0)));

export function jalankan(s, k, l) {
  switch (l.aksi) {
    case 'pindah': return { ...k, kotak: pindah(k.kotak, l.i) };
    case 'taruh': return { ...k, kotak: k.kotak.map((x, j) => (j === l.i ? { ...x, on: l.ke } : x)) };
    case 'pecah': return { ...k, kotak: pecahkan(k.kotak, l.i, l.bagi) };
    case 'isi': return { ...k, isian: k.isian.map((x, j) => (j === l.i ? l.n : x)) };
    case 'tukar': return { ...k, kol: tukarKolom(s, k.kol, l.i) };
  }
}

function langkahDua(s, kotak) {
  const cari = (kt) => {
    const tuju = [];
    const coba = (i, a, b) => {
      if (a < 0 || b < 0) return false;
      if (i === kt.length) return a === 0 && b === 0;
      for (const ke of [kt[i].on, 0, 1, 2]) {
        tuju[i] = ke;
        if (coba(i + 1, a - (ke === 1 ? kt[i].n : 0), b - (ke === 2 ? kt[i].n : 0))) return true;
      }
      return false;
    };
    return coba(0, ...s.target) ? tuju.flatMap((ke, i) => (ke !== kt[i].on ? [{ aksi: 'taruh', i, ke }] : [])) : null;
  };
  const langsung = cari(kotak);
  if (langsung || !s.pecah) return langsung;
  for (let i = 0; i < kotak.length; i++) for (const bagi of pilihanPecah(kotak[i].n)) {
    const l = cari(pecahkan(kotak, i, bagi));
    if (l) return [{ aksi: 'pecah', i, bagi }, ...l];
  }
  return null;
}

function langkahIsian(s, k) {
  const hasil = [];
  if (s.cara === 'tukar' && s.blok) {
    let kol = k.kol;
    for (let n = 0; n < 9; n++) {
      const i = [2, 1, 0].find((x) => bisaTukar(s, kol, x));
      if (i === undefined) break;
      hasil.push({ aksi: 'tukar', i });
      kol = tukarKolom(s, kol, i);
    }
  }
  s.isian.forEach((x, i) => k.isian[i] !== x.n && hasil.push({ aksi: 'isi', i, n: x.n }));
  return hasil;
}

// Langkah dari keadaan sekarang sampai pas. Dipakai tangan penunjuk, peragaan, dan tes.
export const langkah = (s, k = keadaanAwal(s)) => (s.cara === 'kotak' ? langkahKotak(s, k.kotak) : s.cara === 'dua' ? langkahDua(s, k.kotak) : langkahIsian(s, k));

/* ---------- Tingkat cabai ---------- */

export const ritmeBaru = { cabai: 0, runtun: 0, tempo: 0 };
// ms = waktu per langkah. "Cepat" dibandingkan dengan kebiasaan anak itu sendiri.
// shortcut: 2500, 4000, dan 1.25 masih tebakan, ubah setelah dicoba ke anak asli.
export function ritme({ cabai, runtun, tempo }, salah, ms) {
  if (salah) return { cabai: Math.max(0, cabai - (salah > 1 ? 1 : 0)), runtun: 0, tempo };
  const cepat = ms <= Math.max(2500, (tempo || 4000) * 1.25);
  const baru = { cabai, runtun: cepat ? runtun + 1 : 0, tempo: Math.round(tempo ? tempo * 0.8 + ms * 0.2 : ms) };
  return baru.runtun < 3 ? baru : { ...baru, cabai: Math.min(3, cabai + 1), runtun: 0 };
}

/* ---------- Pencegah soal kembar, dipakai semua mode ---------- */

// Memilih yang paling berbeda dari `lama` (urut dari yang terlama): angka soal dulu, lalu jawaban, lalu cerita.
// Kalau stok soalnya habis, yang dipilih soal yang paling lama tidak muncul.
export function pilihSegar(buat, sidik, lama, dekat = lama.slice(-5)) {
  const angka = lama.map((x) => x.angka);
  let terbaik = null, nilai = Infinity;
  for (let i = 0; i < 60 && nilai; i++) {
    const x = buat(), k = sidik(x), di = angka.lastIndexOf(k.angka);
    const n = (di < 0 ? 0 : 1000 + di) + 100 * dekat.some((y) => y.jawab === k.jawab) + 5 * dekat.filter((y) => y.cerita === k.cerita).length + 2 * (lama.at(-1)?.kunci === k.kunci);
    if (n < nilai) [terbaik, nilai] = [x, n];
  }
  lama.push(sidik(terbaik));
  if (lama.length > 40) lama.shift();
  return terbaik;
}

export function sidikSoal(s) {
  const [jenis, { v, tokoh, ...p }] = s.pesan, kunci = jenis + (p.jenis || '');
  return { angka: JSON.stringify([kunci, p, s.tetap, s.bond, s.timbang, s.mesin]), jawab: JSON.stringify(s.isian && s.cara === 'ikatan' ? s.isian.map((x) => x.n) : s.tetap ? s.target - s.tetap : s.target), kunci, cerita: kunci + (v % 3 || 0) };
}
// Seed yang soalnya segar untuk satu level (c = cabai).
export const seedSegar = (lv, lama, seedBaru, c = 0) => pilihSegar(() => seedBaru(), (seed) => sidikSoal(buatSoal(lv, seed, c)), lama);
const deret = (seed) => () => (seed = (seed + 7919) >>> 0);

// Tes lompat: soal dari paruh akhir bab, boleh salah sekali.
export function susunLompat(bab, seedAwal) {
  const lama = [], seed = deret(seedAwal);
  return [4, 5, 6, 7, 8, 8].map((n) => ({ lv: `${bab}-${n}`, seed: seedSegar(`${bab}-${n}`, lama, seed) }));
}
export const BATAS_LOMPAT = 1;

export const bintangLevel = (salah) => (salah <= 1 ? 3 : salah <= 4 ? 2 : 1);

// Satu level = 6 seed baru. Soal yang dulu salah diselipkan di urutan ketiga.
export function susunLevel(idLevel, ulangan, seedAwal, lama = []) {
  const bab = cariLevel(idLevel).bab, seed = deret(seedAwal);
  const ulang = ulangan.find((u) => cariLevel(u.lv)?.bab <= bab);
  if (ulang) lama.push(sidikSoal(buatSoal(ulang.lv, ulang.seed, ulang.c)));
  return Array.from({ length: SOAL_PER_LEVEL }, (_, i) => (ulang && i === 2 ? { ...ulang, ulang: true } : { lv: idLevel, seed: seedSegar(idLevel, lama, seed) }));
}
