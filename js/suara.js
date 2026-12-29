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
   Lima nada berjarak sama, mirip laras slendro. Lapisannya bertambah tiap jawaban benar:
   0 kocokan dan bas, 1 kendang, 2 saron, 3 saron bersahutan. Salah: musiknya redup sebentar dan turun dua lapis. */
const KERAS = 0.5;
const hz = (d) => 131 * 2 ** (d / 5);
const BAS = [0, 3, 2, 4];
const LAGU = [[0, , 2, , 3, , 2, , 4, , 3, , 2, , , ,], [3, , 4, , 5, , 4, , 3, , 2, , 3, , , ,], [2, , 3, , 4, , 2, , 0, , 2, , 3, , , ,], [4, , 5, , 7, , 5, , 4, , 3, , 2, , 0, ,]];
let irama = null;
let desis = null;
let musik = true;

function saron(d, mulai, keras, ke) { nada(hz(d), mulai, 0.7, 'sine', keras, ke); nada(hz(d) * 2.76, mulai, 0.18, 'sine', keras * 0.3, ke); }

function kocok(mulai, keras, ke) {
  if (!desis) { desis = ctx.createBuffer(1, 2000, ctx.sampleRate); const d = desis.getChannelData(0); for (let i = 0; i < 2000; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / 2000); }
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = desis;
  g.gain.value = keras;
  s.connect(g).connect(ke);
  s.start(ctx.currentTime + mulai);
}

function kendang(mulai, tinggi, ke) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + mulai;
  o.frequency.setValueAtTime(tinggi, t);
  o.frequency.exponentialRampToValueAtTime(tinggi / 2.6, t + 0.12);
  g.gain.setValueAtTime(0.34, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
  o.connect(g).connect(ke);
  o.start(t);
  o.stop(t + 0.21);
}

function ketukan({ langkah, tingkat, saring }, mulai) {
  const i = langkah % 16, bar = Math.floor(langkah / 16) % 4;
  if (i % 2 === 0) kocok(mulai, i % 4 ? 0.05 : 0.09, saring);
  if (i === 0 || i === 10) nada(hz(BAS[bar]) / 2, mulai, 0.5, 'triangle', 0.24, saring);
  if (tingkat >= 1 && [0, 6, 8, 14].includes(i)) kendang(mulai, i % 8 ? 260 : 150, saring);
  const n = LAGU[bar][i];
  if (tingkat >= 2 && n !== undefined) saron(5 + n, mulai, 0.09, saring);
  if (tingkat >= 3 && i % 2 && LAGU[bar][i - 1] !== undefined) saron(10 + LAGU[bar][i - 1], mulai, 0.05, saring);
}

export function aturMusik(x) { musik = x; if (!x) hentikanIrama(); }

export function mulaiIrama(tempo) {
  if (irama || !nyala || !musik) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const keras = ctx.createGain(), saring = ctx.createBiquadFilter();
    keras.gain.value = KERAS;
    saring.frequency.value = 9000;
    saring.connect(keras).connect(ctx.destination);
    irama = { keras, saring, langkah: 0, tingkat: 0, tempo, berikut: ctx.currentTime + 0.15 };
    // Nada dijadwalkan sedikit lebih awal lewat jam audio, jadi ketukannya tetap rata walau layar sedang sibuk.
    irama.jam = setInterval(() => {
      if (irama.berikut < ctx.currentTime) irama.berikut = ctx.currentTime + 0.05;
      while (irama.berikut < ctx.currentTime + 0.3) {
        ketukan(irama, irama.berikut - ctx.currentTime);
        irama.langkah++;
        irama.berikut += 15 / tempo;
      }
    }, 100);
  } catch { /* tanpa audio: game tetap jalan */ }
}

export function hentikanIrama() {
  if (!irama) return;
  clearInterval(irama.jam);
  const { keras } = irama;
  irama = null;
  keras.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
  setTimeout(() => keras.disconnect(), 600);
}

export function ubahIrama(benar) {
  if (!irama) return;
  irama.tingkat = benar ? Math.min(3, irama.tingkat + 1) : Math.max(0, irama.tingkat - 2);
  const f = irama.saring.frequency, t = ctx.currentTime;
  f.cancelScheduledValues(t);
  if (benar) f.setTargetAtTime(9000, t, 0.1);
  else { f.setTargetAtTime(380, t, 0.05); f.setTargetAtTime(9000, t + 0.9, 0.5); }
}
export const tingkatIrama = () => irama?.tingkat ?? null;
