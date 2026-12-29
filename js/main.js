import { LEVEL, HIASAN, JUMLAH_BAB, BAB_AWAL, levelBab } from './level.js';
import { buatSoal, susunLevel, langkah, pindah, pecahkan, pilihanPecah, isiPiring, jumlah, bintangLevel, cariLevel, SOAL_PER_LEVEL } from './aturan.js';
import { baca, tulis, rapikan, profilBaru, saldo, totalBintang, babTamat, levelTerbuka } from './simpan.js';
import { T, BAB, NAMA_LEVEL, PESAN, BANTU, JAJAN, HEWAN, KELAS, TOKOH, WAKTU, HIASAN_NAMA, ucapan } from './teks.js';
import { hewan, jajan, ikon, bel, bintang, tangan, hiasanKecil, warung } from './gambar.js';
import { aturSuara, bunyi, bacakan, adaPembaca, diam } from './suara.js';
import { VERSI } from './versi.js';

const $ = (s) => document.querySelector(s);
const layar = $('#layar');

let tempat;
try { tempat = window.localStorage; } catch { tempat = { getItem() { throw new Error('diblokir'); }, setItem() { throw new Error('diblokir'); } }; }
let { data, masalah } = baca(tempat);
let hal = { nama: 'pemain' };
let main = null; // keadaan level yang sedang dimainkan
let sesi = 0; // naik setiap pindah layar, supaya jeda dari layar lama tidak jalan
let gagalSimpan = masalah === 'diblokir';

const profil = () => data.profil[data.aktif];
const seedBaru = () => Math.floor(Math.random() * 4294967296);
const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));

function simpan() {
  if (!tulis(tempat, data) && !gagalSimpan) {
    gagalSimpan = true;
    kabar(T.diblokir);
  }
}

function kabar(teks, tombol) {
  const k = $('#kabar');
  k.innerHTML = '';
  const p = document.createElement('p');
  p.textContent = teks;
  k.append(p);
  if (tombol) {
    const b = document.createElement('button');
    b.className = 'tombol utama';
    b.textContent = tombol.teks;
    b.onclick = tombol.aksi;
    k.append(b);
  }
  const x = document.createElement('button');
  x.className = 'tombol polos';
  x.textContent = T.tutup;
  x.onclick = () => (k.innerHTML = '');
  k.append(x);
}

function tanya(judul, isi, ya, aksi) {
  const d = $('#tanya');
  $('#tanya-judul').textContent = judul;
  $('#tanya-isi').textContent = isi;
  $('#tanya-ya').textContent = ya;
  $('#tanya-batal').textContent = T.batal;
  d.returnValue = '';
  d.onclose = () => d.returnValue === 'ya' && aksi();
  d.showModal();
}

/* ---------- Kerangka layar ---------- */

const tombolSuara = () => `<button class="bulat" id="suara" data-a="suara" aria-label="${data.suara ? T.suaraNyala : T.suaraMati}">${ikon(data.suara ? 'suara' : 'bisu')}</button>`;
const kepala = (judul, balik) => `<header class="kepala"><button class="bulat" id="balik" data-a="${balik}" aria-label="${T.kembali}">${ikon('kembali')}</button><h1>${judul}</h1>${tombolSuara()}</header>`;
const deretBintang = (n) => `<span class="deret" role="img" aria-label="${n} dari 3 bintang">${[1, 2, 3].map((i) => bintang(i <= n)).join('')}</span>`;

function gambar() {
  const fokus = document.activeElement?.id;
  layar.className = 'hal-' + hal.nama;
  layar.innerHTML = HALAMAN[hal.nama]();
  if (fokus) document.getElementById(fokus)?.focus({ preventScroll: true });
}

function buka(nama, isi = {}) {
  sesi++;
  diam();
  if (nama !== 'main') main = null;
  hal = { nama, ...isi };
  gambar();
  scrollTo(0, 0);
}

const HALAMAN = {
  pemain: () => `
    <div class="pemandangan">${warung(profil()?.hewan ?? 2, profil()?.hiasan, 'senang')}<h1 class="papan-nama">${T.judul}</h1></div>
    <section class="panel"><h2>${T.siapa}</h2><div class="tiga">
      ${data.profil.map((p, i) => p
        ? `<button class="kartu-hewan" data-a="pilihPemain" data-i="${i}">${hewan(p.hewan, 'senang')}<span>${HEWAN[p.hewan]}</span><small>${bintang()}${totalBintang(p)}</small></button>`
        : `<button class="kartu-hewan kosong" data-a="pemainBaru" data-i="${i}">${ikon('tambah')}<span>${T.baru}</span></button>`).join('')}
    </div></section>`,

  baru: () => hal.hewan === undefined
    ? `${kepala(T.pilihHewan, 'kePemain')}<div class="tiga pilih">${HEWAN.map((n, i) => `<button class="kartu-hewan" data-a="pilihHewan" data-i="${i}">${hewan(i)}<span>${n}</span></button>`).join('')}</div>`
    : `${kepala(T.pilihKelas, 'pemainBaru')}<div class="sapa">${hewan(hal.hewan, 'senang')}</div><div class="dua pilih">${KELAS.map((n, i) => `<button class="kelas k${i}" data-a="pilihKelas" data-i="${i}"><span class="tumpuk">${Array(i + 1).fill(jajan(i)).join('')}</span>${n}</button>`).join('')}</div>`,

  rumah() {
    const p = profil();
    return `<div class="pemandangan">${warung(p.hewan, p.hiasan, 'senang')}
        <div class="atas"><button class="bulat" data-a="kePemain" id="balik" aria-label="${T.ganti}">${ikon('kembali')}</button><span class="saldo">${bintang()}${totalBintang(p)}</span>${tombolSuara()}</div>
        <h1 class="sembunyi">${T.judul}</h1></div>
      <nav class="lapis" aria-label="Bab">${BAB.map((b, i) => {
        const n = levelBab(i + 1).reduce((a, l) => a + (p.bintang[l.id] || 0), 0);
        return `<button class="l${i + 1}" data-a="keBab" data-i="${i + 1}"><span class="nomor">${i + 1}</span><span class="nama"><b>${b.nama}</b><small>${b.isi}</small></span>${BAB_AWAL[p.kelas] === i + 1 && !n ? `<span class="sini">${T.mulaiSini}</span>` : `<span class="dapat">${bintang(n > 0)}${n}/24</span>`}</button>`;
      }).join('')}</nav>
      <div class="baris bawah"><button class="tombol" data-a="keHias">${ikon('kuas')}${T.hias}</button><button class="tombol polos" data-a="keOrtu">${ikon('orang')}${T.ortu}</button></div>`;
  },

  bab() {
    const p = profil(), n = hal.bab;
    const tamat = babTamat(p, n);
    return `${kepala(BAB[n - 1].nama, 'keRumah')}<p class="sub">${BAB[n - 1].isi}</p>
      <div class="level l${n}">${levelBab(n).map((l, i) => {
        const buka = levelTerbuka(p, l.id);
        return `<button data-a="mainLevel" data-i="${l.id}" ${buka ? '' : 'disabled'}><b>${i + 1}</b><span>${NAMA_LEVEL[l.id]}</span>${buka ? deretBintang(p.bintang[l.id] || 0) : ikon('gembok')}</button>`;
      }).join('')}</div>
      <button class="kilat" data-a="mainKilat" ${tamat ? '' : 'disabled'}>${ikon(tamat ? 'kilat' : 'gembok')}<span><b>${T.kilat}</b><small>${tamat ? T.kilatIsi : T.kilatKunci}</small></span>${p.kilat[n] ? `<em>${T.rekor(p.kilat[n])}</em>` : ''}</button>`;
  },

  main: halamanMain,

  selesai() {
    const p = profil();
    const i = LEVEL.findIndex((l) => l.id === hal.level);
    const berikut = LEVEL[i + 1];
    return `<div class="selesai"><div class="sorak">${hewan(p.hewan, 'senang')}</div><h1>${T.selesai[hal.dapat % 3]}</h1>
      <div class="besar">${deretBintang(hal.dapat)}</div><p>${NAMA_LEVEL[hal.level]}</p>
      <div class="tumpukan">${berikut ? `<button class="tombol utama" data-a="mainLevel" data-i="${berikut.id}">${T.levelBerikut}</button>` : ''}
      <button class="tombol" data-a="keHias">${ikon('kuas')}${T.hias}</button>
      <div class="baris"><button class="tombol polos" data-a="mainLevel" data-i="${hal.level}">${T.mainLagi}</button><button class="tombol polos" data-a="keBab" data-i="${hal.level[0]}">${T.keBab}</button></div></div></div>`;
  },

  kilatSelesai: () => `<div class="selesai"><div class="sorak">${hewan(profil().hewan, 'senang')}</div><h1>${hal.baru ? T.rekorBaru : T.kilatHabis}</h1>
      <p class="skor">${hal.skor}</p><p>${T.kilatHasil(hal.skor)}</p><p>${T.rekor(profil().kilat[hal.bab] || 0)}</p>
      <div class="tumpukan"><button class="tombol utama" data-a="mainKilat">${T.mainLagi}</button><button class="tombol polos" data-a="keBab" data-i="${hal.bab}">${T.keBab}</button></div></div>`,

  hias() {
    const p = profil(), uang = saldo(p);
    return `${kepala(T.hias, 'keRumah')}<div class="pemandangan kecil">${warung(p.hewan, p.hiasan, 'senang')}</div>
      <p class="sub saldo-besar">${bintang()}${T.hiasIsi(uang)}</p>
      <div class="toko">${HIASAN.map((h) => {
        const punya = p.hiasan.includes(h.id);
        return `<button data-a="beli" id="beli-${h.id}" data-i="${h.id}" class="${punya ? 'punya' : ''}" ${punya || uang < h.harga ? 'disabled' : ''}>${hiasanKecil(h.id)}<span>${HIASAN_NAMA[h.id]}</span><small>${punya ? T.terpasang : bintang() + h.harga}</small></button>`;
      }).join('')}</div>`;
  },

  ortu() {
    const p = profil();
    const sulit = {};
    for (const s of p.salah) sulit[s.lv] = (sulit[s.lv] || 0) + 1;
    const daftar = Object.entries(sulit).sort((a, b) => b[1] - a[1]);
    const maju = BAB.map((b, i) => {
      const lv = levelBab(i + 1), jadi = lv.filter((l) => p.bintang[l.id]).length;
      const c = p.catatan[i + 1];
      if (!jadi && !c) return '';
      return `<li><b>${b.nama}, ${b.isi.toLowerCase()}</b><span class="ukur"><i style="width:${(jadi / 8) * 100}%"></i></span><small>${T.ortuBab(jadi, jumlah(lv.map((l) => p.bintang[l.id] || 0)))}${c ? `<br>${T.ortuTepat(Math.round((c.benar / c.total) * 100))}` : ''}</small></li>`;
    }).join('');
    return `${kepala(T.ortu, 'keRumah')}<div class="ortu">
      <section><div class="siapa">${hewan(p.hewan)}<div><h2>${HEWAN[p.hewan]}</h2><p>${KELAS[p.kelas]}</p></div></div>${maju ? `<ul class="maju">${maju}</ul>` : `<p>${T.ortuKosong}</p>`}</section>
      <section><h2>${T.ortuSulit}</h2>${daftar.length ? `<ul>${daftar.map(([id, n]) => `<li>${NAMA_LEVEL[id]} (${n} soal)</li>`).join('')}</ul>` : `<p>${T.ortuSulitKosong}</p>`}</section>
      <section><h2>${T.ortuCadangan}</h2><p>${T.ortuCadanganIsi}</p><div class="baris"><button class="tombol" data-a="ekspor">${T.simpanFile}</button><label class="tombol polos" for="impor">${T.pulihkan}</label><input type="file" id="impor" class="sembunyi" accept=".json,application/json"></div></section>
      <section><h2>${T.yangBaruJudul}</h2><ul>${T.yangBaru.map((x) => `<li>${x}</li>`).join('')}</ul><p>${T.tentang(VERSI)}. ${T.privasi}</p>${adaPembaca() ? '' : `<p>${T.suaraTidakAda}</p>`}
      <button class="tombol bahaya" data-a="hapus">${T.hapus}</button></section></div>`;
  },
};

/* ---------- Layar main ---------- */

function mulaiLevel(id) {
  const p = profil();
  buka('main');
  main = { jenis: 'level', id, bab: cariLevel(id).bab, urutan: susunLevel(id, p.salah, seedBaru()), ke: 0, salah: 0, pandu: !!cariLevel(id).pandu && !p.bintang[id] };
  soalBaru();
}

function mulaiKilat(bab) {
  buka('main', { bab });
  main = { jenis: 'kilat', bab, ke: 0, skor: 0, sisa: 60000, terakhir: performance.now() };
  soalBaru();
  const milik = sesi;
  const detak = (kini) => {
    if (sesi !== milik) return;
    // Maksimal 250 ms per frame: tab yang ditinggal tidak menghabiskan waktu.
    main.sisa -= Math.min(250, kini - main.terakhir);
    main.terakhir = kini;
    if (main.sisa <= 0) return kilatHabis();
    const j = $('#jam');
    if (j) {
      j.style.setProperty('--sisa', main.sisa / 60000);
      j.firstElementChild.textContent = Math.ceil(main.sisa / 1000);
    }
    requestAnimationFrame(detak);
  };
  requestAnimationFrame(detak);
}

function kilatHabis() {
  const p = profil(), { bab, skor } = main;
  const baru = skor > (p.kilat[bab] || 0);
  if (baru) p.kilat[bab] = skor;
  simpan();
  bunyi('menang');
  buka('kilatSelesai', { bab, skor, baru });
}

function soalBaru() {
  let u;
  if (main.jenis === 'kilat') {
    const lv = levelBab(main.bab);
    u = { lv: lv[Math.floor(Math.random() * lv.length)].id, seed: seedBaru() };
  } else u = main.urutan[main.ke];
  main.asal = u;
  main.soal = buatSoal(u.lv, u.seed);
  Object.assign(main, { kotak: main.soal.kotak, mode: 'pindah', pilih: null, coba: 0, bantu: false, rasa: 'biasa', pesan: null, kunci: false, selesaiPeraga: false, anim: null });
  gambar();
  const teks = teksPesan();
  if (main.jenis === 'level') bacakan(ucapan(teks));
  $('#siaran').textContent = teks;
}

const teksPesan = () => PESAN[main.soal.pesan[0]](main.soal.pesan[1], JAJAN[main.soal.jajan]);

// Langkah berikutnya yang ditunjuk tangan. Null kalau tidak perlu dipandu.
function petunjuk() {
  if (!main.pandu || main.ke > 0 || main.kunci || main.jenis !== 'level') return null;
  const l = langkah(main.soal, main.kotak);
  if (!l) return 'ulang';
  if (!l.length) return 'sajikan';
  if (l[0].aksi === 'pindah') return main.mode === 'pecah' ? 'pecah' : 'kotak-' + l[0].i;
  if (main.pilih !== null) return 'bagi-' + Math.max(0, pilihanPecah(main.kotak[main.pilih].n).findIndex((x) => x[0] === l[0].bagi[0]));
  return main.mode === 'pecah' ? 'kotak-' + l[0].i : 'pecah';
}

function isiKotak(n, rupa, kue) {
  if (rupa === 'angka' || n > 10) return `<b>${n}</b>`;
  return `<span class="titik t${n > 4 ? 5 : n > 1 ? 2 : 1}">${Array(n).fill(kue).join('')}</span>${rupa === 'dua' ? `<b>${n}</b>` : ''}`;
}

function piring(s, kue) {
  const total = isiPiring(s.tetap, main.kotak);
  const nyala = main.kotak.map((k, i) => ({ ...k, i })).filter((k) => k.on);
  const kosong = !total;
  let isi = '';
  if (s.papan) {
    const sel = [...Array(s.tetap).fill('<i class="tetap">' + kue + '</i>'), ...nyala.flatMap((k) => Array(k.n).fill(`<i class="${main.anim === k.i ? 'baru' : ''} w${k.i % 2}">${kue}</i>`))];
    const banyak = Math.max(1, Math.ceil(Math.max(s.target > 10 || s.rumus.length > 2 && !s.ambil && s.target + 5 > 10 || jumlah(s.kotak.filter((k) => k.on).map((k) => k.n)) > 10 ? 11 : 1, total) / 10));
    isi = `<div class="papan" aria-hidden="true">${Array.from({ length: banyak }, (_, b) => `<div>${Array.from({ length: 10 }, (_, j) => `<span>${sel[b * 10 + j] || ''}</span>`).join('')}</div>`).join('')}</div>`;
  }
  if (!s.papan || s.ambil) {
    isi += `<div class="tumpuk-kotak">${s.tetap && !s.papan ? `<span class="kotak tetap"><b>${s.tetap}</b></span>` : ''}${nyala.map((k) => tombolKotak(k, k.i, s, kue)).join('')}${kosong && !s.papan ? '<span class="kotak lubang"></span>' : ''}</div>`;
  }
  const lihat = s.hitung || main.bantu;
  return `<div class="piring" role="group" aria-label="Piring${lihat ? `, isi ${total}` : ''}">${isi}${lihat ? `<output class="total ${main.anim !== null ? 'denyut' : ''}">${total}</output>` : ''}</div>`;
}

const tombolKotak = (k, i, s, kue) => `<button class="kotak w${i % 2} ${main.anim === i ? 'baru' : ''}" id="kotak-${i}" data-a="kotak" data-i="${i}" ${main.kunci || (main.mode === 'pecah' && k.n < 2) ? 'disabled' : ''} aria-label="Kotak isi ${k.n}">${isiKotak(k.n, s.rupa, kue)}</button>`;

function rak(s, kue) {
  if (main.pilih !== null) {
    const n = main.kotak[main.pilih].n;
    return `<div class="rak pilih-pecah"><p>${T.pecahJadi(n)}</p><div class="pasangan">${pilihanPecah(n).map(([a, b], i) => `<button id="bagi-${i}" data-a="bagi" data-i="${i}" aria-label="${a} dan ${b}"><span>${a}</span><span>${b}</span></button>`).join('')}</div></div>`;
  }
  const taruh = !s.papan || s.ambil; // kotak yang di piring sudah tampil sebagai tombol di piring
  return `<div class="rak ${s.kotak.length > 6 ? 'padat' : (s.bar || main.bantu) && s.kotak.length > 4 ? 'sebaris' : ''} ${main.mode === 'pecah' ? 'mode-pecah' : ''}">${main.mode === 'pecah' ? `<p>${T.pecahMana}</p>` : ''}${main.kotak.map((k, i) => !k.on
    ? tombolKotak(k, i, s, kue)
    : taruh ? '<span class="kotak lubang"></span>' : `<button class="kotak lubang" id="kotak-${i}" data-a="kotak" data-i="${i}" ${main.kunci || main.mode === 'pecah' ? 'disabled' : ''} aria-label="Kembalikan kotak isi ${k.n}">${ikon('ulang')}</button>`).join('')}</div>`;
}

function gambarBantu(g, kue) {
  if (!g) return '';
  if (g.jenis === 'tambah') return `<div class="jejer" aria-hidden="true"><span>${kue.repeat(g.a)}</span><b>+</b><span class="lain">${kue.repeat(g.b)}</span></div>`;
  if (g.jenis === 'kali') return `<div class="jejer" aria-hidden="true">${Array(g.n).fill(`<span class="wadah">${g.k > 5 ? `<b>${g.k}</b>` : kue.repeat(g.k)}</span>`).join('')}</div>`;
  return `<div class="jejer" aria-hidden="true"><span>${kue.repeat(g.t)}</span></div><div class="jejer" aria-hidden="true">${Array(g.n).fill('<span class="wadah"><b>?</b></span>').join('')}</div>`;
}

function balok(bar) {
  const lebar = (b) => jumlah(b.bagian.map((x) => x.n));
  const maks = Math.max(...bar.baris.map(lebar));
  const berakhir = bar.baris.some((b) => b.akhir !== undefined); // kolom kanan disamakan supaya panjang balok bisa dibandingkan
  return `<div class="bar">${bar.baris.map((b) => `<div class="bar-baris">${b.siapa !== undefined ? `<small>${TOKOH[b.siapa]}</small>` : b.waktu !== undefined ? `<small>${WAKTU[b.waktu]}</small>` : ''}<div class="bar-isi"><div class="ruas" style="width:${(lebar(b) / maks) * 100}%">${b.bagian.map((x, i) => `<span class="${x.tanya ? 'tanya' : 'r' + (x.terjual ? 2 : bar.baris.length > 1 || b.bagian.length === 2 ? i % 2 : 0)}" style="flex:${x.n} 1 0">${x.tanya ? '?' : x.n}</span>`).join('')}</div></div>${berakhir ? `<em>${b.akhir ?? ''}</em>` : ''}</div>`).join('')}${bar.total !== undefined ? `<div class="kurung"><span>${bar.total}</span></div>` : ''}</div>`;
}

const bond = ([t, a, b]) => `<svg class="bond" viewBox="0 0 150 84" role="img" aria-label="${t} adalah ${a} dan ${b}"><path d="M75 24L36 60M75 24l39 36" stroke="#5b2f1d" stroke-width="4"/>${[[75, 22, t, '#f5b82e'], [34, 60, a, '#fff'], [116, 60, b, '#fff']].map(([x, y, n, w]) => `<circle cx="${x}" cy="${y}" r="21" fill="${w}"/><text x="${x}" y="${y + 7}">${n}</text>`).join('')}</svg>`;

function halamanMain() {
  if (!main?.soal) return '';
  const s = main.soal, kue = jajan(s.jajan), kilat = main.jenis === 'kilat';
  const pendek = !['kelompok', 'kali', 'bagi', 'cerita'].includes(s.pesan[0]);
  const tunjuk = petunjuk();
  // Tangan penunjuk ditaruh lewat atribut supaya tombolnya tidak perlu tahu soal panduan.
  queueMicrotask(() => {
    const t = tunjuk && document.getElementById(tunjuk);
    if (t) { t.classList.add('ditunjuk'); t.insertAdjacentHTML('beforeend', tangan); }
  });
  return `<header class="kepala"><button class="bulat" id="balik" data-a="keBab" data-i="${main.bab}" aria-label="${T.kembali}">${ikon('kembali')}</button>
      ${kilat ? `<div class="jam" id="jam" style="--sisa:${main.sisa / 60000}"><b>${Math.ceil(main.sisa / 1000)}</b></div><b class="skor-kecil">${main.skor}</b>`
        : `<div class="urutan" role="img" aria-label="Pesanan ${main.ke + 1} dari ${SOAL_PER_LEVEL}">${Array.from({ length: SOAL_PER_LEVEL }, (_, i) => `<i class="${i < main.ke ? 'jadi' : i === main.ke ? 'kini' : ''}"></i>`).join('')}</div>`}${tombolSuara()}</header>
    <section class="pesanan ${main.rasa} ${s.bar ? 'cerita' : ''}"><div class="pembeli">${hewan(s.pembeli, main.rasa)}</div>
      <div class="balon">${main.pesan ? `<p class="kata">${main.pesan}</p>` : pendek && s.rumus ? `<p class="rumus">${s.rumus}${kue}</p>${s.ambil || s.pesan[0] !== 'mau' ? `<p class="kecil">${teksPesan()}</p>` : ''}` : `<p class="kata">${teksPesan()}</p>`}
      <button class="baca" id="baca" data-a="baca" aria-label="${T.bacakan}">${ikon('baca')}</button></div></section>
    ${s.bar ? balok(s.bar) : gambarBantu(s.gambar || (main.bantu ? s.gambarBantu : null), kue)}
    ${main.bantu ? `<aside class="bantuan">${s.bond ? bond(s.bond) : ''}<p>${BANTU[s.bantu[0]](s.bantu[1])}</p></aside>` : ''}
    <div class="meja">${piring(s, kue)}${rak(s, kue)}
    <div class="aksi">${main.selesaiPeraga ? `<button class="tombol utama" id="lanjut" data-a="lanjutPeraga">${T.lanjut}</button>` : `
      ${main.mode === 'pecah' ? `<button class="tombol polos" id="pecah" data-a="batalPecah">${T.batal}</button>` : `${s.pecah ? `<button class="tombol" id="pecah" data-a="modePecah" ${main.kunci ? 'disabled' : ''}>${ikon('pecah')}${T.pecah}</button>` : ''}
      <button class="bulat" id="ulang" data-a="ulang" ${main.kunci ? 'disabled' : ''} aria-label="${T.ulang}">${ikon('ulang')}</button>
      ${kilat ? `<button class="tombol polos" data-a="lewati" id="lewati" ${main.kunci ? 'disabled' : ''}>${T.lewati}</button>` : `<button class="tombol utama sajikan" id="sajikan" data-a="sajikan" ${main.kunci ? 'disabled' : ''}>${bel}${T.sajikan}</button>`}`}`}</div></div>`;
}

const pas = () => isiPiring(main.soal.tetap, main.kotak) === main.soal.target;

async function jawabBenar() {
  const milik = sesi;
  main.kunci = true;
  main.rasa = 'senang';
  main.pesan = T.benar[Math.floor(Math.random() * T.benar.length)];
  bunyi('benar');
  gambar();
  $('#siaran').textContent = main.pesan;
  if (main.jenis === 'kilat') {
    main.skor++;
    await tunggu(350);
    if (sesi === milik) soalBaru();
    return;
  }
  if (!main.peragaKe) catat(main.coba === 0);
  await tunggu(1100);
  if (sesi === milik) soalLanjut();
}

function catat(benar) {
  const p = profil(), { lv, seed } = main.asal;
  const c = (p.catatan[main.bab] ??= { total: 0, benar: 0 });
  c.total++;
  if (benar) {
    c.benar++;
    p.salah = p.salah.filter((x) => x.lv !== lv || x.seed !== seed);
  } else if (main.coba >= 2 && !p.salah.some((x) => x.lv === lv && x.seed === seed)) p.salah = [...p.salah, { lv, seed }].slice(-20);
  simpan();
}

function soalLanjut() {
  main.ke++;
  main.peragaKe = 0;
  if (main.ke < SOAL_PER_LEVEL) return soalBaru();
  const p = profil(), id = main.id, dapat = bintangLevel(main.salah);
  p.bintang[id] = Math.max(p.bintang[id] || 0, dapat);
  simpan();
  bunyi('menang');
  buka('selesai', { level: id, dapat });
}

async function jawabSalah() {
  const s = main.soal, lebih = isiPiring(s.tetap, main.kotak) > s.target;
  main.coba++;
  main.salah++;
  main.rasa = 'bingung';
  main.pesan = null;
  bunyi('salah');
  if (main.coba >= 3) return peragakan();
  if (main.coba === 2) main.bantu = true;
  gambar();
  const kata = lebih ? T.lebih : T.kurang;
  const p = document.createElement('p');
  p.className = 'kata koreksi';
  p.textContent = kata;
  $('.balon').prepend(p);
  $('.piring').classList.add('goyang');
  $('#siaran').textContent = kata;
  bacakan(ucapan(main.bantu ? kata + ' ' + BANTU[s.bantu[0]](s.bantu[1]) : kata));
}

async function peragakan() {
  const milik = sesi, s = main.soal;
  if (!main.peragaKe) catat(false);
  main.peragaKe = (main.peragaKe || 0) + 1;
  Object.assign(main, { kunci: true, bantu: true, kotak: s.kotak, mode: 'pindah', pilih: null, pesan: T.peraga, rasa: 'biasa' });
  gambar();
  bacakan(T.peraga + ' ' + ucapan(BANTU[s.bantu[0]](s.bantu[1])));
  for (const l of langkah(s)) {
    await tunggu(1000);
    if (sesi !== milik) return;
    main.kotak = l.aksi === 'pindah' ? pindah(main.kotak, l.i) : pecahkan(main.kotak, l.i, l.bagi);
    main.anim = l.i;
    bunyi(l.aksi === 'pindah' ? 'taruh' : 'pecah');
    gambar();
  }
  await tunggu(700);
  if (sesi !== milik) return;
  Object.assign(main, { selesaiPeraga: true, rasa: 'senang', anim: null, pesan: main.peragaKe > 1 ? T.peragaLanjut(s.target) : T.peragaSelesai(s.target) });
  gambar();
  $('#siaran').textContent = main.pesan;
  $('#lanjut').focus({ preventScroll: true });
}

/* ---------- Aksi tombol ---------- */

const AKSI = {
  suara() { data.suara = !data.suara; aturSuara(data.suara); simpan(); gambar(); bunyi('taruh'); },
  kePemain: () => buka('pemain'),
  pilihPemain(i) { data.aktif = +i; simpan(); buka('rumah'); },
  pemainBaru: (i) => buka('baru', { slot: i === undefined ? hal.slot : +i }),
  pilihHewan: (i) => buka('baru', { slot: hal.slot, hewan: +i }),
  pilihKelas(i) {
    data.aktif = hal.slot;
    data.profil[hal.slot] = profilBaru(hal.hewan, +i);
    simpan();
    navigator.storage?.persist?.().catch(() => {});
    mulaiLevel(BAB_AWAL[+i] + '-1');
  },
  keRumah: () => buka('rumah'),
  keBab: (i) => buka('bab', { bab: +i }),
  keHias: () => buka('hias'),
  keOrtu: () => buka('ortu'),
  mainLevel: (id) => mulaiLevel(id),
  mainKilat: () => mulaiKilat(hal.bab),
  baca: () => bacakan(ucapan(teksPesan())),

  kotak(i) {
    i = +i;
    if (main.kunci) return;
    if (main.mode === 'pecah') {
      if (pilihanPecah(main.kotak[i].n).length === 1) return bagi(i, 0);
      main.pilih = i;
      return gambar();
    }
    main.kotak = pindah(main.kotak, i);
    main.anim = i;
    main.pesan = null;
    main.rasa = 'biasa';
    bunyi(main.kotak[i].on ? 'taruh' : 'angkat');
    gambar();
    main.anim = null;
    $('#siaran').textContent = main.soal.hitung ? `Piring isi ${isiPiring(main.soal.tetap, main.kotak)}` : '';
    if (main.jenis === 'kilat' && pas()) jawabBenar();
  },
  modePecah() { main.mode = 'pecah'; main.pilih = null; gambar(); },
  batalPecah() { main.pilih === null ? (main.mode = 'pindah') : (main.pilih = null); gambar(); },
  bagi: (i) => bagi(main.pilih, +i),
  ulang() { if (main.kunci) return; Object.assign(main, { kotak: main.soal.kotak, mode: 'pindah', pilih: null }); bunyi('angkat'); gambar(); },
  lewati: () => !main.kunci && soalBaru(),
  sajikan() {
    if (main.kunci) return;
    if (pas()) return jawabBenar();
    if (main.kotak.every((k) => k.on === main.soal.ambil)) {
      main.pesan = main.soal.ambil ? T.ambilDulu : T.isiDulu;
      gambar();
      main.pesan = null;
      return;
    }
    jawabSalah();
  },
  lanjutPeraga() {
    if (main.peragaKe > 1) return soalLanjut();
    main.urutan[main.ke] = { lv: main.asal.lv, seed: seedBaru() };
    soalBaru();
  },

  beli(id) {
    const p = profil(), h = HIASAN.find((x) => x.id === id);
    if (p.hiasan.includes(id) || saldo(p) < h.harga) return;
    p.hiasan.push(id);
    simpan();
    bunyi('menang');
    gambar();
  },
  ekspor() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cadangan-warung-hitung.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
  hapus: () => tanya(T.hapusTanya, T.hapusIsi, T.hapusYa, () => { data.profil[data.aktif] = null; simpan(); buka('pemain'); }),
};

function bagi(i, pilihan) {
  const n = main.kotak[i].n;
  main.kotak = pecahkan(main.kotak, i, pilihanPecah(n)[pilihan]);
  Object.assign(main, { mode: 'pindah', pilih: null, pesan: null });
  bunyi('pecah');
  gambar();
}

layar.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) AKSI[b.dataset.a](b.dataset.i);
});

layar.addEventListener('change', async (e) => {
  if (e.target.id !== 'impor' || !e.target.files[0]) return;
  let baru = null;
  try { baru = rapikan(JSON.parse(await e.target.files[0].text())); } catch { /* bukan JSON */ }
  e.target.value = '';
  if (!baru?.profil.some(Boolean)) return kabar(T.pulihGagal);
  tanya(T.pulihTanya, T.pulihTanyaIsi, T.ganti2, () => {
    data = baru;
    aturSuara(data.suara);
    simpan();
    buka('pemain');
    kabar(T.pulihOk);
  });
});

// Papan tik: angka 1-9 memilih kotak, S menyajikan, P memecah, Esc kembali dari mode pecah.
addEventListener('keydown', (e) => {
  if (!main || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const k = e.key.toLowerCase();
  const id = k === 's' ? 'sajikan' : k === 'p' || (k === 'escape' && main.mode === 'pecah') ? 'pecah' : /^[1-9]$/.test(k) ? (main.pilih !== null ? 'bagi-' : 'kotak-') + (k - 1) : null;
  const b = id && document.getElementById(id);
  if (b) { e.preventDefault(); b.click(); }
});

document.addEventListener('visibilitychange', () => document.hidden && diam());

/* ---------- Versi baru dan mode offline ---------- */

function pasangOffline() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  let diminta = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => diminta && location.reload());
  const tawarkan = (sw) => kabar(T.versiBaru, { teks: T.perbarui, aksi: () => { diminta = true; sw.postMessage('pakai-versi-baru'); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    if (r.waiting && navigator.serviceWorker.controller) tawarkan(r.waiting);
    r.addEventListener('updatefound', () => {
      const sw = r.installing;
      sw.addEventListener('statechange', () => sw.state === 'installed' && navigator.serviceWorker.controller && tawarkan(sw));
    });
  }).catch(() => { /* tanpa offline pun game tetap jalan */ });
}

aturSuara(data.suara);
gambar();
if (masalah) kabar(T[masalah]);
else if (data.versi && data.versi !== VERSI) kabar(T.sudahBaru(VERSI));
if (data.versi !== VERSI && masalah !== 'diblokir') { data.versi = VERSI; if (data.profil.some(Boolean)) simpan(); }
pasangOffline();
