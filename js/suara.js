// Efek suara dari Web Audio, pembaca soal dari suara bawaan perangkat.
let ctx = null;
let nyala = true;

export function aturSuara(x) {
  nyala = x;
  if (!x) diam();
}

function nada(frek, mulai, lama, jenis = 'sine', keras = 0.16) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const t = ctx.currentTime + mulai;
  o.type = jenis;
  o.frequency.value = frek;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(keras, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + lama);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + lama);
}

const EFEK = {
  taruh: () => nada(520, 0, 0.12, 'triangle'),
  angkat: () => nada(360, 0, 0.12, 'triangle'),
  pecah: () => { nada(300, 0, 0.08, 'triangle'); nada(640, 0.06, 0.12, 'triangle'); },
  salah: () => { nada(260, 0, 0.18); nada(220, 0.14, 0.24); },
  benar: () => { nada(1320, 0, 0.5); nada(1980, 0.05, 0.6, 'sine', 0.08); },
  menang: () => [523, 659, 784, 1047].forEach((f, i) => nada(f, i * 0.12, 0.35, 'triangle')),
};

export function bunyi(nama) {
  if (!nyala) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    EFEK[nama]();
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
  speechSynthesis.speak(u);
}
export const diam = () => globalThis.speechSynthesis?.cancel();
globalThis.speechSynthesis?.getVoices(); // sebagian browser baru memuat daftar suara setelah dipanggil sekali
