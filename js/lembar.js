// Layar mode topik (Kantin, Angkringan, Warkop, Bursa, Olimpiade) dan Jalur Hitung. Aturannya di remaja.js dan jalur.js, kalimatnya di teks-remaja.js.
import './sd.js';
import './sma.js';
import './bursa.js';
import './olim.js';
import './teks-sd.js';
import './teks-sma.js';
import './teks-bursa.js';
import './teks-olim.js';
import { MODE, modeTopik, olimpiade } from './level.js';
import { bintangLevel, jumlah, SOAL_PER_TOPIK } from './aturan.js';
import { buatRemaja, soalSegar, susunCampur, sidik, awal, selesai, bolehHitung, hasilHitung, kerjakan, gabung, jarak, pilihanSisi, keduaSisi, SOAL_CAMPUR } from './remaja.js';
import { buatJalur } from './jalur.js';
import { SOAL, R, CAMPURAN, MODE_NAMA, TOPIK_NAMA, LEVEL_TOPIK, m, rp, tulisGaris, tulisSisi, tulisSuku, tulisUrut } from './teks-remaja.js';
import { TES, T, BAB, ucapan } from './teks.js';
import { tambahLilin } from './lilin.js';
import { hariIni, jadwalkan, susunHarian, catatHari } from './jadwal.js';
import { ikon, bintang, TEMPAT, hewan, grafikLilin } from './gambar.js';
import { bunyi, ubahIrama, bacakan } from './suara.js';

const $ = (s) => document.querySelector(s);
const seedBaru = () => Math.floor(Math.random() * 4294967296);
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
const kelas = (o) => Object.entries(o).filter(([, v]) => v).map(([k]) => k).join(' ');

let L = null; // lembar yang sedang dikerjakan
let mode = 'smp'; // mode topik yang terakhir dibuka: sd, smp, sma, bursa, atau olim
const polos = (html) => html.replace(/<[^>]+>/g, '');

/* ---------- Gambar tiap alat ---------- */

const teksX = (x, y, t, k = '') => `<text x="${x}" y="${y}" class="${k}">${t}</text>`;

function gambarGaris(s, [n]) {
  const lebar = s.maks - s.min, x = (i) => 16 + ((i - s.min) / lebar) * 308, tiap = lebar > 20 ? 5 : 2;
  const titik = Array.from({ length: lebar + 1 }, (_, i) => s.min + i);
  const a = x(s.asal), b = x(n), tinggi = Math.min(34, 10 + Math.abs(b - a) / 4);
  return `<svg class="mistar" viewBox="0 0 340 112" role="img" aria-label="Garis bilangan, sekarang di ${m(n)}">
    <path d="M6 72h328" class="garis"/>${titik.map((i) => `<path d="M${x(i)} ${i % tiap ? 67 : 62}V${i % tiap ? 77 : 82}" class="${i ? 'garis' : 'garis nol'}"/>${i % tiap ? '' : teksX(x(i), 100, m(i), i ? '' : 'tebal')}`).join('')}
    ${n !== s.asal ? `<path d="M${a} 60Q${(a + b) / 2} ${60 - tinggi * 1.6} ${b} 60" class="lompatan"/>${s.lompat ? teksX((a + b) / 2, 16, `${Math.abs(n - s.asal)} langkah`, 'kuning') : ''}` : ''}
    <circle cx="${a}" cy="72" r="7" class="asal"/><circle cx="${b}" cy="72" r="13" class="lampion"/>${teksX(b, 77, m(n), 'kecil')}</svg>`;
}

const isiBar = (s, n) => (s.rasio !== undefined ? `${n} ${CAMPURAN[s.rasio][2]}` : s.unit === '' ? n : rp(n));
const gambarBar = (s, [n]) => `<div class="batang-besar" style="--isi:${(n / s.total) * 100}%"><i></i>${s.garis ? Array.from({ length: s.garis - 1 }, (_, i) => `<u style="left:${((i + 1) / s.garis) * 100}%"></u>`).join('') : ''}</div>
  <div class="ujung"><span>${isiBar(s, 0)}</span><span>${isiBar(s, s.total)}</span></div><output>${s.rasio !== undefined ? `${CAMPURAN[s.rasio][0].replace(/^./, (h) => h.toUpperCase())} ${isiBar(s, n)}, ${CAMPURAN[s.rasio][1]} ${isiBar(s, s.total - n)}` : isiBar(s, n)}</output>`;

function gambarGrafik(s, nilai) {
  const X = (x) => 143 + x * 25, Y = (y) => 143 - y * 25;
  const kisi = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const [g, c] = nilai, garis = s.jenis === 'garis';
  const bintang = (s.bintang || []).map(([x, y]) => `<path transform="translate(${X(x) - 13} ${Y(y) - 13}) scale(1.08)" d="M12 2l3 6.600 7.200.700-5.400 4.800 1.600 7L12 17.300 5.600 21.100l1.600-7L1.800 9.300 9 8.600z" class="tujuan"/>`).join('');
  return `<svg class="grafik" viewBox="0 0 286 286" role="group" aria-label="Bidang koordinat"><clipPath id="kotak-grafik"><path d="M0 0h286v286H0z"/></clipPath>
    ${kisi.map((i) => `<path d="M${X(i)} 8V278M8 ${Y(i)}H278" class="${i ? 'kisi' : 'garis'}"/>${i ? teksX(X(i), 156, m(i), 'angka') + teksX(134, Y(i) + 4, m(i), 'angka') : ''}`).join('')}
    ${garis ? `<path clip-path="url(#kotak-grafik)" d="M${X(-6)} ${Y(-6 * g + c)}L${X(6)} ${Y(6 * g + c)}" class="lompatan"/><circle cx="${X(0)}" cy="${Y(c)}" r="6" class="lampion"/>${bintang}`
      : `<path d="M${X(0)} ${Y(0)}H${X(g)}V${Y(c)}" class="lompatan"/>${bintang}<circle cx="${X(g)}" cy="${Y(c)}" r="10" class="lampion"/>${kisi.flatMap((x) => kisi.map((y) => `<rect x="${X(x) - 12.5}" y="${Y(y) - 12.5}" width="25" height="25" fill="transparent" data-a="ketukTitik" data-i="${x},${y}"/>`)).join('')}`}</svg>
    <output>${garis ? (s.bintang.length ? tulisGaris(nilai) : '') : s.rumus ? s.rumus.map((q) => { const ok = q[0] * g + q[1] === c; return `<span class="${ok ? 'cocok' : ''}">${tulisGaris(q)}: ${ok ? R.cocok : R.belum}</span>`; }).join('') : `(${m(g)}, ${m(c)})`}</output>`;
}

function gambarRoda(s, [k]) {
  const p = (i) => { const a = (i / s.n) * 2 * Math.PI - Math.PI / 2; return `${(100 + 88 * Math.cos(a)).toFixed(1)} ${(100 + 88 * Math.sin(a)).toFixed(1)}`; };
  return `<svg class="roda" viewBox="0 0 200 200" role="img" aria-label="Roda putar, ${k} dari ${s.n} bagian merah">${Array.from({ length: s.n }, (_, i) => `<path d="M100 100L${p(i)}A88 88 0 0 1 ${p(i + 1)}Z" class="${i < k ? 'merah' : 'putih'}" data-a="ketukRoda" data-i="${i}"/>`).join('')}<circle cx="100" cy="100" r="12" class="poros"/><path d="M92 2h16l-8 18z" class="poros"/></svg>`;
}

function gambarData(s, [z]) {
  const isi = [...s.isi, z], h = (n) => (n / s.maks) * 150;
  return `<svg class="diagram" viewBox="0 0 320 190" role="img" aria-label="Diagram batang, hari ke-4 ${z} porsi">${isi.map((n, i) => `<rect x="${22 + i * 76}" y="${165 - h(n)}" width="52" height="${h(n)}" rx="4" class="${i === 3 ? 'merah' : 'biru'}"/>${teksX(48 + i * 76, 158 - h(n), n, 'tebal')}${teksX(48 + i * 76, 183, `Hari ${i + 1}`)}`).join('')}
    <path d="M8 165h304" class="garis"/><path d="M8 ${165 - h(s.rata)}h304" class="target"/>${teksX(296, 160 - h(s.rata), s.rata, 'kuning')}</svg>`;
}

// Gambar kecil di atas kotak jawaban: jam, pecahan, dan bangun.
function gambarBangun(g) {
  if (g.jenis === 'jam') {
    const di = (sudut, r) => `${(76 + r * Math.sin(sudut)).toFixed(1)} ${(76 - r * Math.cos(sudut)).toFixed(1)}`, putar = 2 * Math.PI, sj = ((g.j % 12) + g.m / 60) / 12 * putar, sm = g.m / 60 * putar;
    return `<svg class="jam-besar" viewBox="0 0 152 152" role="img" aria-label="Jam dengan jarum pendek ${g.m ? 'lewat sedikit dari' : 'pas di'} ${g.j} dan jarum panjang di ${g.m / 5 || 12}"><circle cx="76" cy="76" r="73" class="muka"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = di(((i + 1) / 12) * putar, 58).split(' '); return teksX(x, +y + 6, i + 1, 'angka-jam'); }).join('')}
      <path d="M76 76L${di(sj, 30)}" class="jarum pendek"/><path d="M76 76L${di(sm, 47)}" class="jarum"/><circle cx="76" cy="76" r="5" class="lampion"/></svg>`;
  }
  if (g.jenis === 'pecahan') return `<svg viewBox="0 0 320 90" role="img" aria-label="Batang dibagi sama besar, sebagian merah">${Array.from({ length: g.n }, (_, i) => `<rect x="${10 + i * 300 / g.n}" y="12" width="${300 / g.n}" height="66" class="${i < g.k ? 'merah' : 'putih'} sekat"/>`).join('')}</svg>`;
  if (g.jenis === 'persegi') {
    const sk = Math.min(210 / g.p, 100 / g.l), w = g.p * sk, h = g.l * sk, x = (320 - w) / 2;
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Persegi panjang, panjang ${g.p} cm, lebar ${g.tanya ? 'belum diketahui' : g.l + ' cm'}"><path d="M${x} ${118 - h}h${w}v${h}h${-w}z" class="bidang"/>${teksX(160, 142, g.p + ' cm', 'tebal')}${teksX(x - 30, 124 - h / 2, g.tanya ? '?' : g.l + ' cm', g.tanya ? 'kuning' : 'tebal')}</svg>`;
  }
  if (g.jenis === 'jajar') {
    const sk = Math.min(190 / g.a, 95 / g.t), w = g.a * sk, h = g.t * sk, x = (320 - w - 40) / 2;
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Jajar genjang, alas ${g.a} cm, tinggi ${g.t} cm"><path d="M${x} 118h${w}l40 ${-h}h${-w}z" class="bidang"/><path d="M${x + 40} ${118 - h}V118" class="target"/>${teksX(x + w / 2, 142, g.a + ' cm', 'tebal')}${teksX(x + 68, 124 - h / 2, g.t + ' cm', 'tebal')}</svg>`;
  }
  if (g.jenis === 'el') {
    const sk = Math.min(200 / g.p, 92 / g.l), w = g.p * sk, h = g.l * sk, a = g.a * sk, b = g.b * sk, x = (320 - w) / 2, y = 122 - h;
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Bentuk L dari persegi panjang ${g.p} kali ${g.l} cm, pojok kanan atasnya terpotong ${g.a} kali ${g.b} cm"><path d="M${x + w - a} ${y}h${a}v${b}" class="target"/><path d="M${x} ${y}h${w - a}v${b}h${a}v${h - b}h${-w}z" class="bidang"/>${teksX(160, 144, g.p + ' cm', 'tebal')}${teksX(x - 28, y + h / 2 + 6, g.l + ' cm', 'tebal')}${teksX(x + w - a / 2, y - 6, g.a + ' cm', 'kuning')}${teksX(x + w + 28, y + b / 2 + 6, g.b + ' cm', 'kuning')}</svg>`;
  }
  if (g.jenis === 'balok') {
    const n = [g.p, g.l, g.t], maks = Math.max(...n.map((v) => (v === '?' ? 0 : v))), u = (v) => 30 + (v === '?' ? 0.6 : v / maks) * 60, w = u(g.p) * 1.5, d = u(g.l) * 0.5, h = u(g.t) * 0.85, x = (320 - w - d) / 2, y = 124, kotak = (v) => (v === '?' ? '?' : v + ' cm');
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Balok ${n.map(kotak).join(', ')}"><path d="M${x} ${y}v${-h}l${d} ${-d}h${w}v${h}l${-d} ${d}z" class="bidang"/><path d="M${x} ${y - h}h${w}v${h}M${x + w} ${y - h}l${d} ${-d}" class="garis" fill="none"/>${teksX(x + w / 2, 146, kotak(g.p), 'tebal')}${teksX(x + w + d / 2 + 26, y - d / 2 + 10, kotak(g.l), 'tebal')}${teksX(x - 28, y - h / 2 + 6, kotak(g.t), g.t === '?' ? 'kuning' : 'tebal')}</svg>`;
  }
  return gambarSegitiga(g);
}

function gambarSegitiga(g) {
  if (g.jenis === 'sudut') {
    // Bentuknya mengikuti sudut aslinya, lalu dikecilkan supaya muat.
    const A = (g.a * Math.PI) / 180, B = (g.b * Math.PI) / 180, C = Math.PI - A - B;
    const px = (Math.sin(B) * Math.cos(A)) / Math.sin(C), py = (Math.sin(B) * Math.sin(A)) / Math.sin(C);
    const kiri = Math.min(0, px), sk = Math.min(230 / (Math.max(1, px) - kiri), 105 / py), x = (v) => 45 + (v - kiri) * sk;
    const P = [[x(0), 130], [x(1), 130], [x(px), 130 - py * sk]], pusat = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Segitiga dengan sudut ${g.label.filter(Boolean).join(', ')}"><path d="M${P.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z" class="bidang"/>${P.map(([a, b], i) => { const d = Math.hypot(a - pusat[0], b - pusat[1]); return teksX((a + ((a - pusat[0]) / d) * 17).toFixed(1), (b + ((b - pusat[1]) / d) * 15 + 6).toFixed(1), g.label[i], g.label[i] === '?' ? 'kuning' : 'tebal'); }).join('')}</svg>`;
  }
  if (g.jenis === 'lurus') {
    const w = Math.PI - (g.a * Math.PI) / 180, x = 160 + 105 * Math.cos(w), y = 125 - 105 * Math.sin(w), di = (s) => [160 + 55 * Math.cos(s), 125 - 45 * Math.sin(s)];
    return `<svg viewBox="0 0 320 152" role="img" aria-label="Garis lurus dibagi dua sudut"><path d="M25 125H295M160 125L${x.toFixed(1)} ${y.toFixed(1)}" class="garis"/>${teksX(...di((Math.PI + w) / 2), g.a + '°', 'tebal')}${teksX(...di(w / 2), '?', 'kuning')}</svg>`;
  }
  if (g.jenis === 'segiempat') return `<svg viewBox="0 0 320 152" role="img" aria-label="Segi empat"><path d="M70 130L95 28L215 18L255 130Z" class="bidang"/>${teksX(98, 122, g.a + '°', 'tebal')}${teksX(118, 52, g.b + '°', 'tebal')}${teksX(202, 46, g.c + '°', 'tebal')}${teksX(230, 122, '?', 'kuning')}</svg>`;
  const sk = Math.min(200 / g.b, 105 / g.a), w = g.b * sk, h = g.a * sk, x0 = (320 - w) / 2, tanya = (k) => { const x = g.label ? g.label['abc'.indexOf(k)] : g.cari === k ? '?' : g[k]; return [x, x === '?' ? 'kuning' : 'tebal']; };
  return `<svg viewBox="0 0 320 152" role="img" aria-label="Segitiga siku-siku"><path d="M${x0} 125V${125 - h}L${x0 + w} 125Z" class="bidang"/><path d="M${x0} 113h12v12" class="siku"/>${g.sudut ? `<path d="M${x0 + w - 30} 125A30 30 0 0 1 ${(x0 + w - 30 * w / Math.hypot(w, h)).toFixed(1)} ${(125 - 30 * h / Math.hypot(w, h)).toFixed(1)}" class="siku"/>${teksX(x0 + w + 14, 131, 'A', 'kuning')}` : ''}${teksX(x0 - 18, 130 - h / 2, ...tanya('a'))}${teksX(x0 + w / 2, 146, ...tanya('b'))}${teksX(x0 + w / 2 + 18, 118 - h / 2, ...tanya('c'))}</svg>`;
}

const gelas = '<svg class="gelas" viewBox="0 0 30 36" aria-hidden="true"><path d="M4 4h22l-3 29H7z" fill="#c9702b"/><path d="M4 4h22l-.8 8H4.800z" fill="#f4e3c8"/><path d="M19 0l-3 14" stroke="#d7263d" stroke-width="3"/></svg>';
const beban = (a, b) => `<div class="beban">${a > 0 && a <= 8 ? `<span class="gelas-x">${gelas.repeat(a)}</span>` : ''}${b ? `<b class="${b < 0 ? 'minus' : ''}">${m(b)}</b>` : ''}</div>`;
const gambarTimbangan = ({ a, b, c, d }) => `<div class="neraca"><div>${beban(a, b)}</div><div>${beban(c, d)}</div></div><p class="persamaan">${tulisSisi(a, b)} = ${tulisSisi(c, d)}</p>`;

const GAMBAR = {
  garis: gambarGaris, bar: gambarBar, grafik: gambarGrafik, roda: gambarRoda, data: gambarData,
  ketik: (s) => (s.gambar ? gambarBangun(s.gambar) : ''),
  pilih: () => '',
  timbang: (s, _, k) => gambarTimbangan(k.sisi),
  suku: (s, _, k) => `<p class="persamaan">${tulisSuku(k.suku)}</p>`,
  urut: (s, _, k) => `<div class="urut">${k.t.map((x, i) => ('+−×÷²'.includes(x) ? `<button data-a="ketukOp" data-i="${i}" id="op-${i}" class="${L.op === i ? 'aktif' : ''}" ${L.kunci ? 'disabled' : ''}>${x}</button>` : `<span>${typeof x === 'number' ? m(x) : x}</span>`)).join('')}</div>`,
};

/* ---------- Kendali tiap alat ---------- */

const geseran = (i, nama, min, maks, langkah, nilai, teks = nilai) => `<div class="geseran"><label for="geser-${i}">${nama}${L.soal.jenis === 'garis' ? `: <b id="nilai-${i}">${teks}</b>` : ''}</label><button class="bulat" data-a="geserSatu" data-i="${i},-1" id="kurangi-${i}" aria-label="${nama}: ${R.kurangi}">−</button>
  <input type="range" id="geser-${i}" data-i="${i}" min="${min}" max="${maks}" step="${langkah}" value="${nilai}" aria-valuetext="${teks}" ${L.kunci ? 'disabled' : ''}><button class="bulat" data-a="geserSatu" data-i="${i},1" id="tambahi-${i}" aria-label="${nama}: ${R.tambahi}">+</button></div>`;
const batasGeser = (s, i) => ({ garis: [s.min, s.maks, 1], bar: [0, s.total, s.langkah], roda: [0, s.n, 1], data: [0, s.maks, 1], grafik: s.jenis === 'garis' && !i ? [-3, 3, 1] : [-5, 5, 1] })[s.alat];
const namaGeser = (s) => ({ grafik: s.jenis === 'garis' ? [R.kemiringan, R.titikMulai] : [R.kananKiri, R.atasBawah], roda: [R.merah], data: [R.hari4] })[s.alat] || [R.geser];

const papanAngka = (minus) => `<div class="papan-angka">${['1', '2', '3', 'hapus', '4', '5', '6', minus ? '-' : '', '7', '8', '9', '0'].map((x) => (x ? `<button data-a="tekan" data-i="${x}" ${L.kunci ? 'disabled' : ''} ${x === 'hapus' ? `aria-label="${R.hapus}"` : x === '-' ? `aria-label="${R.minus}"` : ''}>${x === 'hapus' ? ikon('hapus') : x === '-' ? '−' : x}</button>` : '<i></i>')).join('')}</div>`;

function kendali(s, k, x) {
  if (s.alat === 'ketik') return `<div class="isian">${s.jawab.map((_, i) => { const [kiri, kanan] = x.isi?.[i] || ['', '']; return `<span>${kiri}<button data-a="pilihIsian" data-i="${i}" id="isian-${i}" class="${L.slot === i ? 'aktif' : ''}" aria-label="Jawaban ${i + 1}: ${k.nilai[i] || 'kosong'}">${k.nilai[i].replace('-', '−') || '?'}</button>${kanan}</span>`; }).join('')}</div>${L.lanjut ? '' : papanAngka(true)}`;
  if (s.alat === 'pilih') return `<div class="pilihan">${x.pilih.map((y, i) => (L.lanjut ? i === s.jawab[0] && `<button class="aktif" disabled>${y}</button>` : `<button data-a="pilihJawab" data-i="${i}" id="jawab-${i}" class="${k.nilai[0] === String(i) ? 'aktif' : ''}" aria-pressed="${k.nilai[0] === String(i)}">${tombolKunci(i + 1)}${y}</button>`)).filter(Boolean).join('')}</div>`;
  if (L.lanjut) return ''; // sudah selesai, tempatnya dipakai untuk cara lain
  if (s.alat === 'urut') return L.op === null || L.kunci ? `<p class="ajakan">${L.kunci ? '' : R.ketukOp}</p>` : `<div class="isian"><span>${m(k.t[L.op - 1])} ${k.t[L.op]} ${k.t[L.op] === '²' ? '' : m(k.t[L.op + 1])} =<button class="aktif" id="isian-0" data-a="pilihIsian" data-i="0">${L.ketik.replace('-', '−') || '?'}</button></span></div>${papanAngka(true)}`;
  if (s.alat === 'suku') return `<div class="keping">${k.suku.map((y, i) => `<button data-a="ketukSuku" data-i="${i}" id="suku-${i}" class="${kelas({ aktif: L.pilih === i, ['v-' + (y.v || 'n')]: 1 })}" aria-pressed="${L.pilih === i}" ${L.kunci ? 'disabled' : ''}>${y.n > 0 ? '+' : ''}${tulisSuku([y])}</button>`).join('')}</div><p class="ajakan">${L.kunci ? '' : R.ketukSuku}</p>`;
  if (s.alat === 'timbang') return `<p class="ajakan">${L.kunci ? '' : R.dua}</p><div class="langkah">${pilihanSisi(k.sisi).map((l, i) => `<button class="tombol" data-a="duaSisi" data-i="${i}" id="sisi-${i}" ${L.kunci ? 'disabled' : ''}>${l.op} ${l.x ? tulisSisi(l.n, 0) : l.n}</button>`).join('')}</div>`;
  return namaGeser(s).map((n, i) => geseran(i, n, ...batasGeser(s, i), k.nilai[i], s.alat === 'bar' ? isiBar(s, k.nilai[i]) : m(k.nilai[i]))).join('');
}

/* ---------- Jalur hitung ---------- */

const KOLOM_JALUR = 4;
const letak = (i) => { const b = Math.floor(i / KOLOM_JALUR), k = i % KOLOM_JALUR; return [44 + (b % 2 ? KOLOM_JALUR - 1 - k : k) * 88, 40 + b * 84 + (i % 2 ? 14 : 0)]; };
function gambarJalur({ nilai, langkah }) {
  const n = nilai.length, tinggi = 40 + Math.floor((n - 1) / KOLOM_JALUR) * 84 + 54;
  const panah = langkah.map(({ op, n: x }, i) => {
    const [a, b] = letak(i), [c, d] = letak(i + 1), p = Math.hypot(c - a, d - b), ux = (c - a) / p, uy = (d - b) / p, tegak = Math.abs(ux) < 0.5;
    return `<path d="M${a + ux * 27} ${b + uy * 27}L${c - ux * 30} ${d - uy * 30}" class="panah ${i < L.ke ? 'lewat' : ''}" marker-end="url(#ujung)"/>${teksX((a + c) / 2 + (tegak ? (a > 176 ? -24 : 24) : 0), (b + d) / 2 + (tegak ? 6 : -12), op + (x < 0 ? `(${m(x)})` : x), i === L.ke ? 'kuning' : 'operasi')}`;
  }).join('');
  return `<svg class="jalur" viewBox="0 0 352 ${tinggi}" role="img" aria-label="${R.jalur}, kotak ${Math.min(L.ke + 1, n - 1)} dari ${n - 1}"><defs><marker id="ujung" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" class="mata"/></marker></defs>${panah}
    ${nilai.map((x, i) => { const [a, b] = letak(i), akhir = i === n - 1, isi = i <= L.ke || akhir ? m(x) : i === L.ke + 1 ? L.ketik.replace('-', '−') || '?' : ''; return `<g class="kotak-jalur ${kelas({ ujung: !i || akhir, jadi: i && i <= L.ke, kini: i === L.ke + 1, meleset: L.meleset.has(i) })}"><rect x="${a - 25}" y="${b - 23}" width="50" height="46" rx="9"/>${teksX(a, b + 8, isi)}</g>`; }).join('')}</svg>`;
}

function halamanJalur() {
  const { nilai, langkah } = L.soal, tamat = L.ke === langkah.length, l = langkah[L.ke];
  return `${kepalaLembar(`<b class="tingkat">${R.jalur}, ${T.tingkat(L.tk).toLowerCase()}</b>`)}
    <div class="soal-jalur" id="alat-gambar">${gambarJalur(L.soal)}</div>
    <div class="alat"><p class="hitung-kini ${L.rasa}" id="kata">${L.pesan || (tamat ? R.jalurLolos : '')}</p><p class="persamaan">${tamat ? m(nilai.at(-1)) : `${m(nilai[L.ke])} ${l.op} ${l.n < 0 ? `(${m(l.n)})` : l.n} = <span class="ketikan">${L.ketik.replace('-', '−') || '?'}</span>`}</p>${papanAngka(L.bab === 'r')}
    <div class="aksi"><button class="tombol utama" id="cek" data-a="cek" ${L.kunci ? 'disabled' : ''}>${R.cek}${tombolKunci('Enter')}</button></div></div>`;
}

/* ---------- Layar ---------- */

const menit = (d) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;
const tombolKunci = (k) => `<kbd aria-hidden="true">${k}</kbd>`; // hanya tampil di perangkat dengan tetikus
// Jejak sesi: batang ke atas untuk soal yang tepat, ke bawah untuk yang salah. Soal dari versi lama tidak punya catatan.
function jejak(banyak) {
  const lama = L.ke - L.rekam.length;
  return `<div class="sesi"><span>${R.soalKe(L.ke + 1, banyak)}</span><div class="urutan" aria-hidden="true">${Array.from({ length: banyak }, (_, i) => `<i class="${i === L.ke ? 'kini' : i > L.ke ? '' : i < lama ? 'jadi' : L.rekam[i - lama][0] ? 'jadi naik' : 'jadi turun'}"></i>`).join('')}</div></div>${diOlim() ? '' : `<span class="waktu" id="waktu" role="timer" aria-label="${R.waktu}">${menit(L.detik)}</span>`}`;
}
const kepalaLembar = (tengah) => `<header class="kepala"><button class="bulat" id="balik" data-a="${L.balik}" data-i="${L.campur ? mode : L.bab ?? L.topik}" aria-label="${T.kembali}">${ikon('kembali')}</button>${tengah}${alat.tombolSuara()}</header>`;
let alat; // titipan dari main.js: { profil, simpan, buka, gambar, tombolSuara, kepala, deretBintang }

// Satu soal, dua jalan: muncul setelah soalnya selesai.
const caraLain = (x) => `<div class="cara lain" id="lain"><b>${R.caraLain}</b><p>${x.lain}</p></div>`;

function halamanLembar() {
  if (L.bab) return halamanJalur();
  if (L.contoh) return halamanContoh();
  const banyak = banyakSoal();
  const { soal: s, k } = L, x = SOAL[s.teks[0]](s.teks[1]);
  return `${kepalaLembar(jejak(banyak))}
    <section class="spanduk ${L.rasa}"><p class="tanya ${x.besar ? 'besar' : ''}">${x.tanya}</p><p class="cari">${R.cari} <b>${x.cari}</b></p>
      ${L.arti ? `<p class="arti">${x.arti}</p>` : ''}${L.coba && !L.beres ? `<div class="cara"><b>${R.cara}</b>${x.cara.slice(0, L.coba).map((y) => `<p>${y}</p>`).join('')}</div>` : ''}${L.lanjut ? caraLain(x) : ''}
      <div class="baris-soal"><button class="tanya-arti" id="arti" data-a="arti" aria-expanded="${L.arti}">${ikon('tanya')}${L.arti ? R.tutupArti : R.arti}</button><button class="bulat" id="baca" data-a="bacaRemaja" aria-label="${T.bacakan}">${ikon('baca')}</button></div></section>
    ${diOlim() ? '' : catatan(L.rekam, banyak)}
    <div class="alat"><div class="reaksi"><span class="teman ${L.rasa}">${hewan(alat.profil().hewan, L.rasa)}</span><p class="hitung-kini ${L.rasa}" id="kata">${L.pesan || ''}</p></div><div id="alat-gambar" class="jenis-${s.jenis}">${GAMBAR[s.alat](s, k.nilai, k)}</div><div class="kendali jenis-${s.jenis}">${kendali(s, k, x)}</div>
    <div class="aksi">${L.lanjut ? `<button class="tombol utama" id="lanjut" data-a="lanjutRemaja">${R.lanjut}${tombolKunci('Enter')}</button>` : s.jawab ? `${diOlim() ? `<button class="tombol" id="petunjuk" data-a="petunjuk">${R.petunjuk(L.coba)}</button>` : ''}<button class="tombol utama" id="cek" data-a="cek" ${L.kunci ? 'disabled' : ''}>${R.cek}${tombolKunci('Enter')}</button>` : `<button class="tombol" id="ulang" data-a="ulangRemaja" ${L.kunci ? 'disabled' : ''}>${ikon('ulang')}${T.ulang}</button>`}</div></div>`;
}

// Satu soal yang sudah dikerjakan sampai selesai, muncul sebelum level yang belum pernah dimainkan.
function halamanContoh() {
  const s = L.contoh, x = SOAL[s.teks[0]](s.teks[1]), langkah = [...x.cara];
  if (s.t) for (let t = s.t; t.length > 1;) { t = kerjakan(t, t.findIndex((_, i) => bolehHitung(t, i))); langkah.push('= ' + tulisUrut(t)); }
  if (s.suku) { let u = s.suku; for (let i = 0; i < u.length; i++) for (let j = u.length - 1; j > i; j--) u = gabung(u, i, j) || u; langkah.push('= ' + tulisSuku(u)); }
  return `${kepalaLembar(`<b class="tingkat">${LEVEL_TOPIK[L.topik][L.lv - 1]}</b>`)}
    <section class="spanduk contoh"><h2>${R.contoh}</h2><p class="tanya ${x.besar ? 'besar' : ''}">${s.t ? tulisUrut(s.t) : s.suku ? tulisSuku(s.suku) : s.teks[0] === 'persamaan' ? `${tulisSisi(s.a, s.b)} = ${tulisSisi(s.c, s.d)}` : x.tanya}</p><p class="cari">${R.cari} <b>${x.cari}</b></p>
      <p class="arti">${x.arti}</p><div class="cara"><b>${R.cara}</b>${langkah.map((y) => `<p>${y}</p>`).join('')}</div>${caraLain(x)}</section>
    <div class="alat">${s.gambar || s.alat === 'grafik' || s.alat === 'roda' ? `<p class="hitung-kini">${s.gambar ? '' : R.jawabannya}</p><div id="alat-gambar" class="jenis-${s.jenis}">${GAMBAR[s.alat](s, s.jawab, awal(s))}</div>` : ''}<div class="aksi"><button class="tombol utama" id="lanjut" data-a="cobaSendiri">${R.cobaSendiri}</button></div></div>`;
}

const jumlahBintang = (p, t) => LEVEL_TOPIK[t].reduce((a, _, i) => a + (p.remaja[`${t}-${i + 1}`] || 0), 0);
export const bintangMode = (p, md) => jumlah(MODE[md].map((t) => jumlahBintang(p, t)));
export const levelHarian = (p) => Object.keys(p.remaja).filter((id) => !olimpiade(id));
const levelSelesai = (p, md) => Object.keys(p.remaja).filter((id) => modeTopik(id.split('-')[0]) === md);
const ulangMode = (p, md) => p.ulangTopik.filter((x) => modeTopik(x.id.split('-')[0]) === md);
// Olimpiade: sedikit soal, tanpa jam, boleh salah berkali-kali. Yang dihitung cuma petunjuk yang dibuka.
const SOAL_OLIM = 3;
const diOlim = () => olimpiade(L.topik);
const banyakSoal = () => (L.campur ? SOAL_CAMPUR : diOlim() ? SOAL_OLIM : SOAL_PER_TOPIK);

// Catatan sesi seperti buku transaksi: satu kolom per soal. Soal yang belum dikerjakan dikosongkan.
function catatan(rekam, banyak) {
  const lama = L.ke - rekam.length, kolom = Array.from({ length: banyak }, (_, i) => rekam[i - lama] || null);
  const baris = (nama, isi) => `<tr><th scope="row">${nama}</th>${kolom.map((x, i) => `<td class="${!x ? '' : x[0] ? 'naik' : 'turun'}">${isi(x, i)}</td>`).join('')}</tr>`;
  return `<table class="catatan">${baris(R.soal, (_, i) => i + 1)}${baris(R.nilai, (x) => (x ? (x[0] ? '+1' : '−1') : ''))}${baris(R.waktu, (x) => (x ? menit(x[1]) : ''))}</table>`;
}

// Lima ruas, satu per level: terisi kalau levelnya sudah pernah selesai.
const ruasLevel = (p, t) => `<span class="ruas-level" aria-hidden="true">${LEVEL_TOPIK[t].map((_, i) => `<i class="${p.remaja[`${t}-${i + 1}`] ? 'jadi' : ''}"></i>`).join('')}</span>`;

const HALAMAN = {
  remaja() {
    const p = alat.profil(), tk = p.jalur.r?.tk || 1, siap = levelSelesai(p, mode).length > 1, baru = MODE[mode].find((t) => !jumlahBintang(p, t)), l = p.lanjutTopik, [lt, ll] = l ? l.id.split('-') : [];
    return `<div class="malam">${TEMPAT[mode](hewan(p.hewan, 'senang'))}<div class="atas"><button class="bulat" id="balik" data-a="keMenu" aria-label="${T.kembali}">${ikon('kembali')}</button>${alat.tombolSuara()}</div>
      <header><h1>${MODE_NAMA[mode][0]}</h1><p>${MODE_NAMA[mode][1]}</p></header>${l && MODE[mode].includes(lt) ? `<button class="tombol utama terus" data-a="mainTopik" data-i="${l.id}">${R.lanjutkan(LEVEL_TOPIK[lt][ll - 1], l.ke + 1)}</button>` : ''}</div>
      <nav class="daftar" aria-label="${R.pilih}">${MODE[mode].map((t) => `<button data-a="keTopik" data-i="${t}"><b>${TOPIK_NAMA[t][0]}</b><small>${TOPIK_NAMA[t][1]}</small>${t === baru ? `<span class="dapat sini">${T.mulaiSini}</span>` : `${ruasLevel(p, t)}<span class="dapat">${bintang(jumlahBintang(p, t) > 0)}${jumlahBintang(p, t)}</span>`}</button>`).join('')}
      ${mode === 'olim' ? '' : `<button class="jalur-masuk campur" data-a="mainCampur" ${siap ? '' : 'disabled'}>${ikon(siap ? 'ulang' : 'gembok')}<b>${R.campur}</b><small>${siap ? R.campurIsi : R.campurKunci}</small></button>`}
      ${mode === 'bursa' ? `<button class="jalur-masuk" data-a="keTes">${ikon('kilat')}<b>${TES.judul}</b><small>${TES.paket(80, 8)}</small></button>` : ''}
      ${mode === 'smp' ? `<button class="jalur-masuk" data-a="mainJalur" data-i="r">${ikon('jalur')}<b>${R.jalur}</b><small>${R.jalurIsi}</small><span class="dapat">${T.tingkat(tk)}</span></button>` : ''}</nav>`;
  },
  topik(hal) {
    const p = alat.profil(), t = hal.topik, baru = LEVEL_TOPIK[t].findIndex((_, i) => !p.remaja[`${t}-${i + 1}`]);
    return `${alat.kepala(TOPIK_NAMA[t][0], 'keRemaja')}<p class="sub">${TOPIK_NAMA[t][1]}</p><div class="level tangga">${LEVEL_TOPIK[t].map((n, i) => {
      const dapat = p.remaja[`${t}-${i + 1}`] || 0;
      return `<button data-a="mainTopik" data-i="${t}-${i + 1}"><b>${i + 1}</b><span>${n}</span>${i === baru ? `<em class="sini">${T.mulaiSini}</em>` : alat.deretBintang(dapat)}</button>`;
    }).join('')}</div>`;
  },
  lembar: halamanLembar,
  lembarSelesai(hal) {
    const kepala = `<header class="kepala"><button class="bulat" id="balik" data-a="${hal.balik}" data-i="${hal.campur ? mode : hal.bab ?? hal.topik}" aria-label="${T.kembali}">${ikon('kembali')}</button><b class="tingkat">${hal.bab ? R.jalur : hal.harian ? R.harian : hal.campur ? R.campur : LEVEL_TOPIK[hal.topik][hal.lv - 1]}</b>${alat.tombolSuara()}</header>`;
    const juara = (judul, isi) => `<div class="juara"><div>${hewan(alat.profil().hewan, 'senang')}</div><div><h1>${judul}</h1>${isi}</div></div>`;
    if (hal.bab) return `${kepala}<div class="hasil sempit">${juara(hal.naik ? R.jalurLolos : R.jalurUlang, `<p>${R.jalurHasil(hal.benar, hal.total)}</p><p>${hal.naik ? R.jalurNaik(hal.tk) : R.jalurTetap}</p>`)}
      <div class="tumpukan"><button class="tombol utama" data-a="mainJalur" data-i="${hal.bab}">${hal.naik ? T.levelBerikut : T.mainLagi}</button><button class="tombol" data-a="${hal.balik}" data-i="${hal.bab}">${hal.bab === 'r' ? MODE_NAMA.smp[0] : BAB[hal.bab - 1].nama}</button></div></div>`;
    const lagi = () => `${hal.lv < 5 ? `<button class="tombol utama" data-a="mainTopik" data-i="${hal.topik}-${hal.lv + 1}">${T.levelBerikut}</button>` : ''}<div class="baris"><button class="tombol" data-a="mainTopik" data-i="${hal.topik}-${hal.lv}">${T.mainLagi}</button><button class="tombol" data-a="keTopik" data-i="${hal.topik}">${T.keBab}</button></div>`;
    if (!hal.campur && olimpiade(hal.topik)) return `${kepala}<div class="hasil sempit">${juara(R.selesai[hal.dapat - 1], `<p>${R.olimHasil(hal.rekam.filter((x) => x[0]).length, SOAL_OLIM)}</p>${alat.deretBintang(hal.dapat)}`)}<div class="tumpukan">${lagi()}</div></div>`;
    const p = alat.profil(), akhir = p.lilin.at(-1);
    return `${kepala}<div class="hasil">${juara(R.selesai[hal.dapat - 1], `<p>${R.tepatDari(akhir[4], akhir[5])}</p>${hal.campur ? `<p>${hal.harian ? R.harianBeres : R.campurSisa(ulangMode(p, mode).length)}</p>` : alat.deretBintang(hal.dapat)}`)}
      <section class="grafik-hasil"><h2>${R.lilinLatihan(akhir[3], akhir[3] - akhir[0])}</h2>${grafikLilin(p.lilin.slice(-14))}<details><summary>${R.bacaLilin}</summary><p>${R.bacaLilinIsi}</p><dl>${R.lilinBagian.map((n, i) => `<div><dt>${n}</dt><dd>${akhir[i]}</dd></div>`).join('')}</dl></details></section>
      ${catatan(hal.rekam, hal.campur ? SOAL_CAMPUR : SOAL_PER_TOPIK)}
      <div class="tumpukan">${hal.harian ? `<button class="tombol utama" data-a="keMenu">${T.keMenu}</button><button class="tombol" data-a="mainHarian">${T.mainLagi}</button>` : hal.campur ? `<button class="tombol utama" data-a="mainCampur">${T.mainLagi}</button><button class="tombol" data-a="keRemaja" data-i="${mode}">${MODE_NAMA[mode][0]}</button>`
        : lagi()}</div></div>`;
  },
};

/* ---------- Jalannya soal ---------- */

const KOSONG = { detik: 0, rasa: 'biasa', pesan: '', kunci: false, coba: 0, arti: false, lanjut: false, beres: false, slot: 0, op: null, pilih: null, ketik: '' };

// Soal yang baru keluar per level, supaya main lagi pun tidak ketemu soal yang sama. shortcut: hilang saat halaman ditutup, simpan di profil kalau masih terasa berulang.
const RIWAYAT = {};
const riwayat = () => (RIWAYAT[`${L.topik}-${L.lv}`] ??= []);
function ambilSoal(seed) {
  if (L.campur) { const [topik, lv] = L.campur[L.ke].id.split('-'); ({ seed } = L.campur[L.ke]); Object.assign(L, { topik, lv: +lv }); }
  const s = seed === undefined ? soalSegar(L.topik, L.lv, riwayat(), seedBaru) : buatRemaja(L.topik, L.lv, seed);
  if (seed !== undefined) riwayat().push(sidik(s));
  Object.assign(L, KOSONG, { soal: s, k: awal(s) });
  if (L.campur) return;
  alat.profil().lanjutTopik = { id: `${L.topik}-${L.lv}`, seed: s.seed, ke: L.ke, salah: L.salah, rekam: L.rekam };
  alat.simpan();
}

// Soal yang butuh lebih dari satu kali salah disimpan, lalu dihapus begitu benar di percobaan pertama.
function catatUlang() {
  L.rekam = [...L.rekam, [L.coba ? 0 : 1, L.detik]];
  if (diOlim()) return;
  const p = alat.profil(), id = `${L.topik}-${L.lv}`, { seed } = L.soal;
  p.jadwal[id] = jadwalkan(p.jadwal[id], !L.coba, hariIni());
  const lain = p.ulangTopik.filter((x) => x.id !== id || x.seed !== seed);
  if (!L.coba) p.ulangTopik = lain; else if (L.coba > 1) p.ulangTopik = [...lain, { id, seed }].slice(-30);
  alat.simpan();
}

function soalBaru() {
  ambilSoal();
  const s = L.soal;
  alat.gambar();
  $('#siaran').textContent = polos(SOAL[s.teks[0]](s.teks[1]).tanya);
}

const segar = (kunci) => { if (kunci) $('#siaran').textContent = L.pesan; alat.gambar(); };

function benar() {
  L.runtun = L.coba ? 0 : L.runtun + 1;
  Object.assign(L, { kunci: true, beres: true, lanjut: true, rasa: 'senang', pesan: `${R.benar[Math.floor(Math.random() * R.benar.length)]}${diOlim() ? '' : `, ${R.detik(L.detik)}`}${L.runtun > 1 ? `, ${R.beruntun(L.runtun)}` : ''}`, op: null, pilih: null });
  bunyi('benar', L.runtun);
  ubahIrama(!L.coba);
  segar(true); // cara lainnya dibaca dulu, lanjutnya ditekan sendiri
  $('#lain').scrollIntoView({ block: 'nearest' });
}

function salah(pesan) {
  if (!diOlim()) { L.coba++; L.salah++; }
  L.runtun = 0;
  Object.assign(L, { rasa: 'bingung', pesan });
  bunyi('salah');
  ubahIrama(false);
  // Setelah tiga kali, jawabannya dibuka lengkap supaya tidak buntu.
  if (L.coba >= 3) Object.assign(L, { kunci: true, lanjut: true, pesan: R.habis, op: null, pilih: null });
  segar(true);
  $('#kata').classList.add('goyang');
}

function soalLanjut() {
  catatUlang();
  if (++L.ke < banyakSoal()) return soalBaru();
  const p = alat.profil(), id = `${L.topik}-${L.lv}`, dapat = bintangLevel(L.salah);
  if (!diOlim()) p.lilin = tambahLilin(p.lilin, L.rekam);
  if (L.harian) p.harian = catatHari(p.harian, hariIni());
  if (L.campur) { alat.simpan(); bunyi('menang'); return alat.buka('lembarSelesai', { campur: true, harian: L.harian, dapat, rekam: L.rekam, balik: L.balik }); }
  p.lanjutTopik = null;
  p.remaja[id] = Math.max(p.remaja[id] || 0, dapat);
  alat.simpan();
  bunyi('menang');
  alat.buka('lembarSelesai', { topik: L.topik, lv: L.lv, dapat, rekam: L.rekam, balik: L.balik });
}

const langkahJadi = () => (selesai(L.soal, L.k) ? benar() : (bunyi('naik', L.soal.alat === 'timbang' ? 6 - jarak(L.k.sisi) : 5), segar()));

async function cekJalur() {
  const { nilai, langkah } = L.soal, i = L.ke + 1;
  if (L.ketik === '' || L.ketik === '-') { L.pesan = R.salah.kosong; return segar(true); }
  const tepat = Number(L.ketik) === nilai[i];
  if (!tepat) L.meleset.add(i);
  if (!tepat && ++L.coba < 3) {
    Object.assign(L, { rasa: 'bingung', pesan: R.jalurSalah[L.coba - 1], ketik: '', runtun: 0 });
    bunyi('salah');
    ubahIrama(false);
    segar(true);
    return $('#kata').classList.add('goyang');
  }
  if (tepat && !L.coba) { L.runtun++; ubahIrama(true); }
  bunyi('naik', L.ke);
  Object.assign(L, { ke: i, ketik: '', coba: 0, rasa: tepat ? 'senang' : 'biasa', pesan: !tepat ? R.jalurBocor(m(nilai[i])) : L.runtun > 1 ? R.beruntun(L.runtun) : '' });
  if (i < langkah.length) return segar(!tepat);
  L.kunci = true;
  segar();
  const milik = L;
  await tunggu(1200);
  if (L !== milik || alat.hal() !== 'lembar') return;
  const p = alat.profil(), betul = langkah.length - L.meleset.size, naik = betul / langkah.length >= 0.8, tk = Math.min(99, L.tk + naik);
  p.jalur[L.bab] = { tk, rekor: Math.max(tk, p.jalur[L.bab]?.rekor || 1) };
  alat.simpan();
  bunyi('menang');
  alat.buka('lembarSelesai', { bab: L.bab, benar: betul, total: langkah.length, naik, tk, balik: L.balik });
}

function geser(i, n) {
  const [min, maks] = batasGeser(L.soal, i);
  L.k.nilai = L.k.nilai.map((x, j) => (j === i ? Math.max(min, Math.min(maks, n)) : x));
  L.pesan = '';
  L.rasa = 'biasa';
}

const AKSI = {
  keRemaja(md) { if (MODE[md]) mode = md; alat.buka('remaja'); },
  keTopik: (t) => alat.buka('topik', { topik: t }),
  mainTopik(id) {
    const [topik, lv] = id.split('-'), p = alat.profil(), l = p.lanjutTopik?.id === id ? p.lanjutTopik : { ke: 0, salah: 0, rekam: [] };
    mode = modeTopik(topik);
    L = { topik, lv: +lv, ke: l.ke, salah: l.salah, rekam: l.rekam || [], runtun: 0, balik: 'keTopik' };
    ambilSoal(l.seed);
    // Contohnya sejenis dengan soal pertama, tapi angkanya lain.
    if (!p.remaja[id] && !L.ke && !diOlim()) do L.contoh = buatRemaja(topik, +lv, seedBaru()); while (L.contoh.teks[0] !== L.soal.teks[0] || sidik(L.contoh).angka === sidik(L.soal).angka);
    alat.buka('lembar');
  },
  mainCampur() {
    const p = alat.profil();
    L = { campur: susunCampur(levelSelesai(p, mode), ulangMode(p, mode), seedBaru), ke: 0, salah: 0, rekam: [], runtun: 0, balik: 'keRemaja' };
    ambilSoal();
    alat.buka('lembar');
  },
  mainHarian() {
    const p = alat.profil();
    L = { campur: susunHarian(levelHarian(p), p.jadwal, p.ulangTopik, seedBaru), harian: true, ke: 0, salah: 0, rekam: [], runtun: 0, balik: 'keMenu' };
    ambilSoal();
    alat.buka('lembar');
  },
  petunjuk() {
    L.coba++;
    L.salah++;
    Object.assign(L, { pesan: '', rasa: 'biasa', ...(L.coba > 2 && { kunci: true, lanjut: true, pesan: R.olimHabis, k: { ...L.k, nilai: L.soal.jawab.map(String) } }) });
    bunyi('angkat');
    segar(L.coba > 2);
    $('.cara').scrollIntoView({ block: 'nearest' });
  },
  cobaSendiri() { L.contoh = null; alat.gambar(); scrollTo(0, 0); },
  mainJalur(bab) {
    const tk = alat.profil().jalur[bab]?.tk || 1;
    L = { bab, tk, ke: 0, runtun: 0, meleset: new Set(), balik: bab === 'r' ? 'keRemaja' : 'keBab', ...KOSONG, soal: buatJalur(bab, tk, seedBaru()) };
    alat.buka('lembar');
  },
  arti() { L.arti = !L.arti; alat.gambar(); },
  bacaRemaja() { const x = SOAL[L.soal.teks[0]](L.soal.teks[1]); bacakan(ucapan(`${x.tanya} ${R.cari} ${x.cari}. ${L.arti ? x.arti : ''} ${L.lanjut ? `${R.caraLain}. ${x.lain}` : ''}`)); },
  lanjutRemaja: soalLanjut,
  ulangRemaja() { Object.assign(L, { k: awal(L.soal), op: null, pilih: null, ketik: '', pesan: '', rasa: 'biasa' }); bunyi('angkat'); alat.gambar(); },
  pilihJawab(i) { if (!L.kunci) { L.k.nilai = [i]; Object.assign(L, { pesan: '', rasa: 'biasa' }); bunyi('taruh'); alat.gambar(); } },
  pilihIsian(i) { if (!L.kunci) { L.slot = +i; alat.gambar(); } },

  tekan(x) {
    if (L.kunci) return;
    const banyak = !L.bab && L.soal.alat === 'ketik';
    let t = banyak ? L.k.nilai[L.slot] : L.ketik;
    if (x === 'hapus') t = t.slice(0, -1);
    else if (x === '-') t = t.startsWith('-') ? t.slice(1) : '-' + t;
    else if (t.replace('-', '').length < 5) t = t.replace(/^(-?)0$/, '$1') + x;
    if (banyak) L.k.nilai = L.k.nilai.map((y, i) => (i === L.slot ? t : y)); else L.ketik = t;
    Object.assign(L, { pesan: '', rasa: 'biasa' });
    bunyi('taruh');
    alat.gambar();
    // Hitungan di Urutan hitung tidak punya tombol Cek sendiri: jawaban yang tepat langsung diterima.
    if (!L.bab && L.soal.alat === 'urut' && L.op !== null) {
      const h = String(hasilHitung(L.k.t, L.op));
      if (t === h) { L.k.t = kerjakan(L.k.t, L.op); Object.assign(L, { op: null, ketik: '' }); langkahJadi(); }
      else if (t.length >= h.length && t !== '-') { L.ketik = ''; salah(R.salah.hitung); }
    }
  },
  cek() {
    if (L.kunci) return;
    if (L.bab) return cekJalur();
    const { soal: s, k } = L, kosong = k.nilai.findIndex((x) => x === '' || x === '-');
    if (kosong >= 0) { L.slot = kosong; L.pesan = s.alat === 'pilih' ? R.salah.pilih : R.salah.kosong; return segar(true); }
    if (selesai(s, k)) return benar();
    if (s.alat === 'ketik') { L.slot = k.nilai.findIndex((x, i) => +x !== s.jawab[i]); k.nilai = k.nilai.map((x, i) => (+x === s.jawab[i] ? x : '')); }
    salah(diOlim() ? R.olimSalah : R.salah.nilai);
  },

  geserSatu(x) {
    if (L.kunci) return;
    const [i, arah] = x.split(',').map(Number);
    geser(i, L.k.nilai[i] + arah * batasGeser(L.soal, i)[2]);
    bunyi('taruh');
    alat.gambar();
  },
  ketukTitik(x) { if (!L.kunci) { L.k.nilai = x.split(',').map(Number); L.pesan = ''; L.rasa = 'biasa'; bunyi('taruh'); alat.gambar(); } },
  ketukRoda(i) { if (!L.kunci) { geser(0, L.k.nilai[0] === +i + 1 ? +i : +i + 1); bunyi('taruh'); alat.gambar(); } },

  ketukOp(i) {
    i = +i;
    if (L.kunci) return;
    if (!bolehHitung(L.k.t, i)) return salah(R.salah.urut);
    Object.assign(L, { pesan: '', rasa: 'biasa', ketik: '' });
    if (L.soal.isi) { L.op = i; bunyi('taruh'); return alat.gambar(); }
    L.k.t = kerjakan(L.k.t, i);
    langkahJadi();
  },
  ketukSuku(i) {
    i = +i;
    if (L.kunci) return;
    Object.assign(L, { pesan: '', rasa: 'biasa' });
    if (L.pilih === null || L.pilih === i) { L.pilih = L.pilih === i ? null : i; bunyi('taruh'); return alat.gambar(); }
    const baru = gabung(L.k.suku, L.pilih, i);
    L.pilih = null;
    if (!baru) return salah(R.salah.suku);
    L.k.suku = baru;
    langkahJadi();
  },
  duaSisi(i) {
    if (L.kunci) return;
    const lama = L.k.sisi, baru = keduaSisi(lama, pilihanSisi(lama)[i]);
    if (!baru) return salah(R.salah.pecahan);
    if (jarak(baru) >= jarak(lama)) return salah(R.salah.jauh);
    Object.assign(L, { pesan: '', rasa: 'biasa' });
    L.k.sisi = baru;
    langkahJadi();
  },
};

export function pasang(titipan) {
  alat = titipan;
  // Jam per soal hanya jalan saat soalnya terbuka dan belum selesai. Tab yang ditinggal tidak dihitung.
  setInterval(() => {
    const w = $('#waktu');
    if (!w || L.lanjut || document.hidden || L.detik >= 3600) return;
    w.textContent = menit(++L.detik);
  }, 1000);
  // Saat digeser hanya gambarnya yang diperbarui, supaya gagang geseran tidak terlepas dari jari.
  $('#layar').addEventListener('input', (e) => {
    if (e.target.type !== 'range' || L.kunci) return;
    geser(+e.target.dataset.i, +e.target.value);
    $('#alat-gambar').innerHTML = GAMBAR[L.soal.alat](L.soal, L.k.nilai, L.k);
    e.target.setAttribute('aria-valuetext', L.soal.alat === 'bar' ? isiBar(L.soal, L.k.nilai[0]) : m(+e.target.value));
    const angka = $('#nilai-' + e.target.dataset.i);
    if (angka) angka.textContent = m(+e.target.value);
    $('#kata').textContent = '';
  });
  // Warna layar mengikuti tempatnya. Jalur di bab anak tetap memakai warna malam.
  return { HALAMAN, AKSI, lagu: () => (L?.bab && L.bab !== 'r' ? 'warung' : mode === 'bursa' && !L?.bab ? 'bursa' : 'santai'), kelasMode: (nama) => (HALAMAN[nama] && nama !== 'lembarSelesai' ? 'm-' + (L?.bab && nama === 'lembar' ? 'smp' : mode) : '') };
}

// Papan tik: angka (juga nomor pilihan), minus, hapus, dan Enter untuk Cek.
export function tombolLembar(e) {
  const x = e.key === 'Backspace' ? 'hapus' : e.key;
  if (x === 'Enter' && document.activeElement?.tagName !== 'BUTTON') return $('#lanjut') || $('#cek');
  return /^([0-9-]|hapus)$/.test(x) ? $(`[data-a=tekan][data-i="${x}"]`) || $(`#jawab-${x - 1}`) : null;
}
// Jalur yang panjang: kotak yang sedang diisi selalu terlihat.
export function sorotJalur() { if (L?.bab) $('.kotak-jalur.kini')?.scrollIntoView({ block: 'center' }); }
