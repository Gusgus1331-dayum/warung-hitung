// Efek suara dari Web Audio, pembaca soal dari suara bawaan perangkat.
let ctx = null;
let nyala = true;

export function aturSuara(x) {
  nyala = x;
  if (!x) { diam(); hentikanIrama(); }
}

function nada(frek, mulai, lama, jenis = 'sine', keras = 0.16, ke = ctx.destination) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const t = ctx.currentTime + mulai;
  o.type = jenis;
  o.frequency.value = frek;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(keras, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + lama);
  o.connect(g).connect(ke);
  o.start(t);
  o.stop(t + lama);
}

const EFEK = {
  taruh: () => nada(520, 0, 0.12, 'triangle'),
  angkat: () => nada(360, 0, 0.12, 'triangle'),
  pecah: () => { nada(300, 0, 0.08, 'triangle'); nada(640, 0.06, 0.12, 'triangle'); },
  salah: () => { nada(260, 0, 0.18); nada(220, 0.14, 0.24); },
  // Nada benar naik mengikuti jawaban beruntun, dan selalu sejalan dengan musiknya.
  benar: (n = 1) => { const d = 10 + Math.min(n, 8); saron(d, 0, 0.13); saron(d + 2, 0.09, 0.13); saron(d + 5, 0.18, 0.11); },
  naik: (n = 0) => saron(5 + (n % 11), 0, 0.15),
  menang: () => [523, 659, 784, 1047].forEach((f, i) => nada(f, i * 0.12, 0.35, 'triangle')),
};

export function bunyi(nama, n) {
  if (!nyala) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    EFEK[nama](n);
  } catch { /* perangkat tanpa audio: game tetap jalan */ }
}

const suaraIndonesia = () => globalThis.speechSynthesis?.getVoices().find((v) => /^(id|in)([-_]|$)/i.test(v.lang));
export const adaPembaca = () => !!suaraIndonesia();

// Tanpa suara Indonesia lebih baik diam daripada dibaca dengan logat bahasa lain.
export function bacakan(teks) {
  const v = nyala && suaraIndonesia();
  if (!v) return;
  diam();
  const u = new SpeechSynthesisUtterance(teks);
  u.voice = v;
  u.lang = v.lang;
  u.rate = 0.9;
  // Musik mengecil selama soal dibacakan.
  u.onstart = () => irama?.keras.gain.setTargetAtTime(0.12, ctx.currentTime, 0.1);
  u.onend = u.onerror = () => irama?.keras.gain.setTargetAtTime(KERAS, ctx.currentTime, 0.3);
  speechSynthesis.speak(u);
}
export const diam = () => globalThis.speechSynthesis?.cancel();
globalThis.speechSynthesis?.getVoices(); // sebagian browser baru memuat daftar suara setelah dipanggil sekali

/* ---------- Irama latar ----------
   Lo-fi tanpa lirik: akor lembut, bas, ketukan yang sedikit terayun, dan saron sebagai melodi.
   Lapisannya bertambah tiap jawaban benar: 0 akor, bas, dan ketukan pelan. 1 ketukan penuh. 2 melodi. 3 melodi bersahutan.
   Salah: musiknya redup sebentar dan turun satu lapis. */
const KERAS = 0.5;
const TERANG = 6500; // nada paling tinggi dipotong sedikit, supaya enak didengar lama
const hz = (d) => { const o = Math.floor(d / 5); return 130.81 * 2 ** (o + [0, 2, 4, 7, 9][d - o * 5] / 12); }; // do re mi sol la: cocok dengan semua akor di bawah
const not = (n) => 440 * 2 ** ((n - 69) / 12);

// Akor per bar: [bas, ...nada], nomor MIDI. Lagu = 16 bar: bagian A dua kali, B, lalu A lagi.
const LAGU = {
  warung: { tempo: 100, ayun: 0.1, rasa: 'riang', a: [[36, 60, 64, 67, 69], [33, 60, 64, 67, 69], [41, 57, 60, 65, 69], [43, 59, 62, 67, 69]], b: [[41, 57, 60, 65, 69], [43, 59, 62, 67, 69], [40, 59, 62, 64, 67], [33, 57, 60, 64, 67]] },
  santai: { tempo: 80, ayun: 0.24, rasa: 'santai', a: [[41, 57, 60, 64, 67], [40, 55, 59, 62, 64], [38, 57, 60, 64, 65], [36, 55, 59, 62, 64]], b: [[33, 55, 60, 64, 67], [38, 57, 60, 64, 65], [41, 57, 60, 64, 69], [43, 57, 60, 62, 64]] },
  bursa: { tempo: 92, ayun: 0.14, rasa: 'melaju', a: [[33, 55, 60, 64, 71], [41, 57, 60, 64, 67], [36, 55, 59, 64, 67], [43, 57, 59, 62, 67]], b: [[38, 57, 60, 64, 65], [33, 55, 60, 64, 67], [41, 57, 60, 64, 67], [40, 55, 59, 62, 64]] },
};
const KETUK = {
  riang: { bas: [0, 6, 8, 14], kick: [0, 8, 10], akor: [2, 6, 10, 14] },
  santai: { bas: [0, 7, 10], kick: [0, 7, 10], akor: [0, 6] },
  melaju: { bas: [0, 3, 6, 8, 11, 14], kick: [0, 4, 8, 12], akor: [0, 3, 10] },
};
// Potongan melodi dua bar, nomor nada di do re mi sol la. Urutannya diacak supaya tidak terdengar mengulang.
const MELODI = [
  { 0: 7, 3: 8, 6: 9, 12: 8, 16: 7, 22: 5 }, { 2: 9, 4: 10, 8: 9, 14: 7, 18: 8, 24: 7 }, { 0: 5, 4: 7, 7: 8, 10: 7, 20: 6, 23: 5 },
  { 4: 10, 6: 9, 8: 8, 16: 9, 19: 8, 22: 7 }, { 0: 8, 8: 7, 11: 8, 14: 9, 24: 10 }, { 3: 7, 6: 7, 9: 8, 12: 9, 19: 7, 26: 5 },
];
let irama = null, desis = null, musik = true, langkahTerakhir = 0;
const goyang = (x) => x * (0.85 + Math.random() * 0.3); // kerasnya tidak persis sama tiap ketukan, seperti dimainkan orang

function saron(d, mulai, keras, ke) { nada(hz(d), mulai, 0.7, 'sine', keras, ke); nada(hz(d) * 2.76, mulai, 0.18, 'sine', keras * 0.3, ke); }

// Bunyi piano listrik: satu nada menggetarkan nada lainnya, dan getarannya cepat hilang.
function piano(frek, mulai, lama, keras, ke) {
  const o = ctx.createOscillator(), g = ctx.createGain(), getar = ctx.createOscillator(), dalam = ctx.createGain(), t = ctx.currentTime + mulai;
  o.frequency.value = getar.frequency.value = frek;
  dalam.gain.setValueAtTime(frek * 1.3, t);
  dalam.gain.exponentialRampToValueAtTime(frek * 0.05, t + 0.5);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(keras, t + 0.015);
  g.gain.setTargetAtTime(0, t + 0.05, lama / 3);
  getar.connect(dalam).connect(o.frequency);
  o.connect(g).connect(ke);
  for (const x of [o, getar]) { x.start(t); x.stop(t + lama + 0.1); }
}

function derau(mulai, jenis, frek, lama, keras, ke) {
  if (!desis) { desis = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate); const d = desis.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + mulai;
  s.buffer = desis;
  f.type = jenis;
  f.frequency.value = frek;
  g.gain.setValueAtTime(keras, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + lama);
  s.connect(f).connect(g).connect(ke);
  s.start(t, Math.random() * 0.2);
  s.stop(t + lama);
}

function kick(mulai, keras, ke) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + mulai;
  o.frequency.setValueAtTime(125, t);
  o.frequency.exponentialRampToValueAtTime(46, t + 0.1);
  g.gain.setValueAtTime(keras, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
  o.connect(g).connect(ke);
  o.start(t);
  o.stop(t + 0.27);
}
const snare = (mulai, keras, ke) => { derau(mulai, 'bandpass', 1900, 0.16, keras, ke); nada(190, mulai, 0.09, 'triangle', keras * 0.5, ke); };

function ketukan(x, mulai) {
  const { langkah, tingkat, saring, gema, lagu } = x, i = langkah % 16, bar = Math.floor(langkah / 16), k = KETUK[lagu.rasa];
  const [bas, ...akor] = (Math.floor(bar / 4) % 4 === 2 ? lagu.b : lagu.a)[bar % 4], ketuk = 15 / lagu.tempo;
  if (i % 2) mulai += lagu.ayun * ketuk;
  const isian = bar % 8 === 7 && i >= 12; // tiap 8 bar ada isian pendek sebagai tanda ganti bagian
  if (k.akor.includes(i)) akor.forEach((n, j) => piano(not(n), mulai + j * 0.012, i ? 0.7 : 1.6, goyang(i ? 0.075 : 0.105), saring));
  if (k.bas.includes(i)) nada(not(bas + (i === 14 || i === 11 ? 12 : i === 10 ? 7 : 0)), mulai, ketuk * 3.2, 'triangle', goyang(0.13), saring);
  if (k.kick.includes(i) && (tingkat || i % 8 === 0) && !isian) kick(mulai, goyang(0.27), saring);
  if (i % 2 === 0 || (tingkat > 1 && i % 8 === 7)) derau(mulai, 'highpass', 7500, i % 8 === 6 && tingkat > 1 ? 0.14 : 0.04, goyang(i % 4 ? 0.07 : 0.1), saring);
  if (tingkat && (i === 4 || i === 12)) snare(mulai, goyang(0.2), saring);
  if (isian && tingkat) snare(mulai, 0.05 + (i - 12) * 0.03, saring);
  if (tingkat < 2) return;
  if (langkah % 32 === 0 || !x.melodi) x.melodi = MELODI[Math.floor(Math.random() * MELODI.length)];
  const n = x.melodi[langkah % 32], balas = x.melodi[(langkah + 28) % 32];
  if (n !== undefined) saron(n + 3, mulai, goyang(0.13), gema);
  if (tingkat > 2 && balas !== undefined && i % 2 === 0) saron(balas + 8, mulai, goyang(0.06), gema);
}

export function aturMusik(x) { musik = x; if (!x) hentikanIrama(); }

export function mulaiIrama(nama) {
  if (!nyala || !musik || irama?.nama === nama) return;
  hentikanIrama();
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    // Bas sengaja pelan: speaker HP hampir tidak bisa membunyikannya, jadi musiknya bertumpu di piano dan melodi.
    // Penekan suara di ujung menjaga semua lapisan tetap rata, jadi tidak ada yang tiba-tiba kencang.
    const lagu = LAGU[nama], keras = ctx.createGain(), saring = ctx.createBiquadFilter(), rata = ctx.createDynamicsCompressor(), gema = ctx.createGain(), jeda = ctx.createDelay(1), ulang = ctx.createGain();
    keras.gain.value = KERAS;
    saring.frequency.value = TERANG;
    rata.threshold.value = -16;
    rata.ratio.value = 4;
    jeda.delayTime.value = 45 / lagu.tempo;
    ulang.gain.value = 0.32;
    gema.connect(saring).connect(rata).connect(keras).connect(ctx.destination);
    gema.connect(jeda).connect(ulang).connect(jeda);
    ulang.connect(saring);
    // Lanjut dari bar terakhir, supaya lagunya tidak selalu mulai dari depan tiap latihan.
    irama = { nama, lagu, keras, saring, gema, langkah: langkahTerakhir - (langkahTerakhir % 16), tingkat: 0, berikut: ctx.currentTime + 0.15 };
    // Nada dijadwalkan sedikit lebih awal lewat jam audio, jadi ketukannya tetap rata walau layar sedang sibuk.
    irama.jam = setInterval(() => {
      if (irama.berikut < ctx.currentTime) irama.berikut = ctx.currentTime + 0.05;
      while (irama.berikut < ctx.currentTime + 0.3) {
        ketukan(irama, irama.berikut - ctx.currentTime);
        irama.langkah++;
        irama.berikut += 15 / lagu.tempo;
      }
    }, 100);
  } catch { /* tanpa audio: game tetap jalan */ }
}

export function hentikanIrama() {
  if (!irama) return;
  clearInterval(irama.jam);
  langkahTerakhir = irama.langkah;
  const { keras } = irama;
  irama = null;
  keras.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
  setTimeout(() => keras.disconnect(), 600);
}

export function ubahIrama(benar) {
  if (!irama) return;
  irama.tingkat = benar ? Math.min(3, irama.tingkat + 1) : Math.max(0, irama.tingkat - 1);
  const f = irama.saring.frequency, t = ctx.currentTime;
  f.cancelScheduledValues(t);
  if (benar) f.setTargetAtTime(TERANG, t, 0.1);
  else { f.setTargetAtTime(380, t, 0.05); f.setTargetAtTime(TERANG, t + 0.9, 0.5); }
}
export const tingkatIrama = () => irama?.tingkat ?? null;
