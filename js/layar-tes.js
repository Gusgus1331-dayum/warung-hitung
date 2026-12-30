// Layar simulasi tes: pilih paket, soal yang dikejar waktu, dan hasilnya. Aturan dan soalnya di tes.js.
import { buatTes, nilaiTes, rekorTes, PAKET_TES, JENIS_TES } from './tes.js';
import { TES as K } from './teks.js';
import { hewan, ikon } from './gambar.js';
import { bunyi } from './suara.js';

const $ = (q) => document.querySelector(q);
const jam = (d) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;
const tanda = (n) => (n < 0 ? '−' + -n : String(n));
let U = null; // tes yang sedang jalan: { soal, jawab, waktu, mulai, sejak }

export function pasangTes({ profil, simpan, buka, gambar, tombolSuara, kepala, tanya, hal, seedBaru }) {
  const lewat = () => (Date.now() - U.mulai) / 1000;

  const HALAMAN = {
    tesMulai() {
      const p = profil();
      return `${kepala(K.judul, 'keMenu')}<div class="tes-mulai"><p>${K.isi}</p><ul>${K.aturan.map((x) => `<li>${x}</li>`).join('')}</ul>
        ${Object.keys(K.macam).map((mc) => `<section class="paket"><h2>${K.macam[mc]}</h2>${PAKET_TES.map(([n, d, x], i) => { if (x !== mc) return ''; const r = rekorTes(p.tes, n); return `<button data-a="mainTes" data-i="${i}"><b>${K.paket(n, d / 60)}</b><small>${K.paketIsi[i]}</small><span>${r === null ? '' : K.rekor(tanda(r))}</span></button>`; }).join('')}</section>`).join('')}
        <p class="catatan-kecil">${K.asal}</p></div>`;
    },
    tes() {
      const ke = U.jawab.length, s = U.soal[ke], n = U.soal.length;
      return `<header class="kepala"><button class="bulat" id="balik" data-a="tinggalkanTes" aria-label="${K.berhenti}">${ikon('kembali')}</button><b class="tingkat">${K.soalKe(ke + 1, n)}</b><span class="waktu" id="sisa" role="timer" aria-label="${K.sisaWaktu}">${jam(Math.max(0, Math.ceil(U.waktu - lewat())))}</span></header>
        <div class="laju"><span>${K.soal}</span><i><u style="width:${(ke / n) * 100}%"></u></i><span>${K.waktu}</span><i><u id="laju-waktu" style="width:${Math.min(100, (lewat() / U.waktu) * 100)}%"></u></i></div>
        <section class="spanduk"><p class="tanya ${s.tanya.length < 16 ? 'besar' : s.cara && s.tanya.includes('?') ? 'deret-pola' : 'kalimat'}">${s.tanya}</p></section>
        <div class="jawaban-tes">${s.pilihan.map((x, i) => `<button id="tes-${i}" data-a="jawabTes" data-i="${i}"><kbd aria-hidden="true">${i + 1}</kbd>${x}</button>`).join('')}</div>
        <button class="tombol" id="tes-lewati" data-a="jawabTes" data-i="lewati">${K.lewati}</button>`;
    },
    tesSelesai({ soal, jawab, waktu, pakai, baru }) {
      const h = nilaiTes(soal, jawab), n = soal.length, i = PAKET_TES.findIndex((x) => x[0] === n);
      // Yang paling sering meleset. Kalau sama, yang paling lama.
      const lemah = JENIS_TES.filter((j) => h.jenis[j]).sort((a, b) => h.jenis[a].benar / h.jenis[a].soal - h.jenis[b].benar / h.jenis[b].soal || h.jenis[b].detik / h.jenis[b].soal - h.jenis[a].detik / h.jenis[a].soal)[0];
      const keliru = jawab.map(([x], j) => [soal[j], x]).filter(([s, x]) => x !== null && s.pilihan[x] !== s.jawab);
      const bawah = Math.min(0, ...h.jejak.map((x) => x[1])), X = (d) => (d / waktu) * 340, Y = (s) => 8 + ((n - s) / (n - bawah)) * 124;
      return `<header class="kepala"><button class="bulat" id="balik" data-a="keTes" aria-label="${K.kembali}">${ikon('kembali')}</button><b class="tingkat">${K.judul}</b>${tombolSuara()}</header>
        <div class="hasil"><div class="juara"><div>${hewan(profil().hewan, h.skor > n / 3 ? 'senang' : 'biasa')}</div><div><h1>${K.skor(tanda(h.skor))}</h1><p>${K.rincian(h.benar, h.salah, h.kosong)}</p>${baru ? `<p class="baru">${K.rekorBaru}</p>` : ''}</div></div>
        <section class="grafik-hasil"><h2>${K.jejak}</h2><svg class="jejak-tes" viewBox="0 0 340 140" role="img" aria-label="${K.jejakIsi(jam(Math.round(pakai)))}"><path d="M0 ${Y(0)}H340" class="garis-harga"/><path d="M0 ${Y(0)}L340 ${Y(n)}" class="harga-kini"/><path d="M0 ${Y(0)}${h.jejak.map(([d, s]) => `H${X(d).toFixed(1)}V${Y(s).toFixed(1)}`).join('')}" class="garis-skor"/></svg><p>${K.jejakIsi(jam(Math.round(pakai)))}</p></section>
        <table class="per-jenis"><thead><tr><th scope="col">${K.jenis}</th><th scope="col">${K.benar}</th><th scope="col">${K.perSoal}</th></tr></thead><tbody>${JENIS_TES.filter((j) => h.jenis[j]).map((j) => { const x = h.jenis[j]; return `<tr><th scope="row">${K.nama[j]}</th><td>${x.benar}/${x.soal}</td><td>${K.detik((x.detik / x.soal).toFixed(1).replace('.', ','))}</td></tr>`; }).join('')}</tbody></table>
        <div class="tumpukan"><button class="tombol utama" data-a="mainTes" data-i="${i}">${K.lagi}</button>${lemah ? `<button class="tombol" data-a="mainTopik" data-i="${K.latih[lemah][0]}">${K.latih[lemah][1]}</button>` : ''}
          ${keliru.length ? `<details class="keliru"><summary>${K.keliru(keliru.length)}</summary><ul>${keliru.map(([s, x]) => `<li><b>${s.tanya.includes('?') ? s.tanya.replace('?', `<u>${s.jawab}</u>`) : `${s.tanya} = <u>${s.jawab}</u>`}</b> ${K.jawabanmu(s.pilihan[x])}${s.cara ? `<br>${s.cara}` : ''}</li>`).join('')}</ul></details>` : ''}</div></div>`;
    },
  };

  function selesai() {
    if (!U) return;
    const { soal, jawab, waktu } = U, pakai = Math.min(waktu, lewat()), h = nilaiTes(soal, jawab), p = profil(), lama = rekorTes(p.tes, soal.length);
    U = null;
    if ($('#tanya').open) $('#tanya').close();
    if (jawab.length) { p.tes = [...p.tes, [soal.length, h.benar, h.salah, Math.floor(pakai)]].slice(-20); simpan(); }
    bunyi('menang');
    buka('tesSelesai', { soal, jawab, waktu, pakai, baru: lama !== null && h.skor > lama });
  }

  // Waktunya dihitung dari jam, bukan dari detak, jadi tetap benar walau tab sempat ditinggal. Seperti tes asli, waktunya jalan terus.
  setInterval(() => {
    if (!U || hal() !== 'tes') return;
    if (lewat() >= U.waktu) return selesai();
    $('#sisa').textContent = jam(Math.ceil(U.waktu - lewat()));
    $('#sisa').classList.toggle('mepet', U.waktu - lewat() <= 30);
    $('#laju-waktu').style.width = `${(lewat() / U.waktu) * 100}%`;
  }, 250);

  const AKSI = {
    keTes() { U = null; buka('tesMulai'); },
    mainTes(i) {
      const [n, waktu] = PAKET_TES[i], kini = Date.now();
      U = { soal: buatTes(n, seedBaru()), jawab: [], waktu, mulai: kini, sejak: kini };
      buka('tes');
    },
    jawabTes(i) {
      const kini = Date.now();
      if (kini - U.sejak < 200) return; // ketukan ganda tidak boleh menjawab soal berikutnya
      if (lewat() >= U.waktu) return selesai();
      U.jawab.push([i === 'lewati' ? null : +i, (kini - U.sejak) / 1000]);
      U.sejak = kini;
      if (U.jawab.length === U.soal.length) return selesai();
      bunyi('taruh');
      document.activeElement?.blur();
      gambar();
      $('#siaran').textContent = U.soal[U.jawab.length].tanya;
    },
    tinggalkanTes: () => tanya(K.berhentiTanya, K.berhentiIsi, K.berhenti, AKSI.keTes),
  };
  return { HALAMAN, AKSI };
}

export const tombolTes = (e) => (/^[1-4]$/.test(e.key) ? $(`#tes-${e.key - 1}`) : e.key === '0' ? $('#tes-lewati') : null);
