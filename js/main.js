import { LEVEL, HIASAN, BAB_AWAL, JENIUS, MODE, TOPIK_ID, URUT_KELAS, MODE_KELAS, levelBab } from './level.js';
import { buatSoal, pilihSegar, sidikSoal, seedSegar, susunLevel, susunLompat, BATAS_LOMPAT, langkah, jalankan, keadaanAwal, pas, belumDisentuh, isiDi, bisaTukar, tukarKolom, ritme, ritmeBaru, pindah, pecahkan, pilihanPecah, isiPiring, jumlah, bintangLevel, cariLevel, SOAL_PER_LEVEL } from './aturan.js';
import { buatJenius } from './jenius.js';
import { baca, tulis, rapikan, profilBaru, saldo, totalBintang, babTamat, levelTerbuka } from './simpan.js';
import { TES, T, BAB, NAMA_LEVEL, PESAN, BANTU, JAJAN, HEWAN, KELAS, TOKOH, WAKTU, HIASAN_NAMA, KOLOM, JENIUS_NAMA, ucapan } from './teks.js';
import { pasangTes, tombolTes } from './layar-tes.js';
import { pasang, bintangMode, levelHarian, tombolLembar, sorotJalur } from './lembar.js';
import { R, MODE_NAMA, TOPIK_NAMA, LEVEL_TOPIK } from './teks-remaja.js';
import { ringkas } from './lilin.js';
import { hariIni, tujuhHari } from './jadwal.js';
import { SOAL_CAMPUR } from './remaja.js';
import { hewan, jajan, ikon, bel, bintang, tangan, hiasanKecil, warung, mejaTrader, TEMPAT, blok, cabai } from './gambar.js';
import { aturSuara, aturMusik, mulaiIrama, hentikanIrama, ubahIrama, bunyi, bacakan, adaPembaca, diam } from './suara.js';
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

// Kunci ringan supaya anak kecil tidak menghapus progres tanpa sengaja. Bukan pengaman rahasia.
function gerbang() {
  const a = 12 + Math.floor(Math.random() * 7), b = 6 + Math.floor(Math.random() * 4);
  tanya(T.gerbang, T.gerbangIsi(a, b), T.gerbangBuka, () => (+$('#tanya-isian').value === a * b ? buka('ortu') : kabar(T.gerbangSalah)), true);
}

function tanya(judul, isi, ya, aksi, isian = false) {
  const d = $('#tanya');
  $('#tanya-isian').hidden = !isian;
  $('#tanya-isian').value = '';
  $('#tanya-ya').className = isian ? 'tombol utama' : 'tombol bahaya';
  $('#tanya-judul').textContent = judul;
  $('#tanya-isi').textContent = isi;
  $('#tanya-ya').textContent = ya;
  $('#tanya-batal').textContent = T.batal;
  d.returnValue = '';
  d.onclose = () => d.returnValue === 'ya' && aksi();
  d.showModal();
  if (isian) $('#tanya-isian').focus();
}

/* ---------- Kerangka layar ---------- */

const tombolSuara = () => `<button class="bulat" id="suara" data-a="suara" aria-label="${data.suara ? T.suaraNyala : T.suaraMati}">${ikon(data.suara ? 'suara' : 'bisu')}</button>`;
const kepala = (judul, balik) => `<header class="kepala"><button class="bulat" id="balik" data-a="${balik}" aria-label="${T.kembali}">${ikon('kembali')}</button><h1>${judul}</h1>${tombolSuara()}</header>`;
const tombolBalik = (aksi, i) => `<button class="bulat pojok" id="balik" data-a="${aksi}" data-i="${i}" aria-label="${T.kembali}">${ikon('kembali')}</button>`;
const deretBintang = (n) => `<span class="deret" role="img" aria-label="${n} dari 3 bintang">${[1, 2, 3].map((i) => bintang(i <= n)).join('')}</span>`;

// Halaman anak TK sampai kelas 3 tetap memakai warna warung. Sisanya memakai tampilan meja trader.
const ANAK = new Set(['rumah', 'bab', 'hias', 'jenius', 'main', 'selesai', 'kilatSelesai', 'lompatSelesai']);
// Latihan berikutnya: yang belum selesai, atau level pertama yang belum pernah dimainkan di tempat sesuai kelasnya.
function saran(p) {
  const l = p.lanjutTopik, md = MODE_KELAS[p.kelas];
  if (!md) return ['keRumah', '', T.bukaWarung];
  if (l) return ['mainTopik', l.id, R.lanjutkan(LEVEL_TOPIK[l.id.split('-')[0]][l.id.split('-')[1] - 1], l.ke + 1)];
  for (const t of MODE[md]) for (let lv = 1; lv <= 5; lv++) if (!p.remaja[`${t}-${lv}`]) return ['mainTopik', `${t}-${lv}`, T.mulai(LEVEL_TOPIK[t][lv - 1])];
  return ['keRemaja', 'bursa', T.mulai(MODE_NAMA.bursa[0])];
}

// Hari yang kosong tidak dihukum: tidak ada angka yang kembali ke nol.
function hariHari(p) {
  const h = tujuhHari(p.harian, hariIni());
  return `<p class="hari-hari"><span class="ruas-level" aria-hidden="true">${h.map((x) => `<i class="${x ? 'jadi' : ''}"></i>`).join('')}</span>${h[6] ? `${R.harianSudah}. ` : ''}${R.harianHari(h.filter(Boolean).length)}</p>`;
}

function gambar() {
  const fokus = document.activeElement?.id;
  layar.className = `hal-${hal.nama} ${lembar.kelasMode(hal.nama)} ${ANAK.has(hal.nama) ? 'anak' : 'trader'}`;
  layar.innerHTML = HALAMAN[hal.nama](hal);
  if (fokus) document.getElementById(fokus)?.focus({ preventScroll: true });
  if (hal.nama === 'lembar') sorotJalur();
}

// Kedalaman layar menentukan jejak riwayat browser, supaya tombol kembali HP mundur satu layar.
const DALAM = { pemain: 0, baru: 1, menu: 1, rumah: 2, remaja: 2, ortu: 2, tesMulai: 2, tes: 4, tesSelesai: 4, bab: 3, topik: 3, hias: 3, jenius: 3, main: 4, lembar: 4, selesai: 4, kilatSelesai: 4, lompatSelesai: 4, lembarSelesai: 4 };
function mundur() {
  if (!DALAM[hal.nama]) return history.back();
  document.getElementById('balik')?.click();
  if ($('#tanya').open) history.pushState(null, ''); // layarnya belum pindah, masih bertanya
}
addEventListener('popstate', () => ($('#tanya').open ? ($('#tanya').close(), history.pushState(null, '')) : mundur()));

// Halaman hasil ikut memakai musiknya, jadi lagunya tidak putus di antara dua latihan.
const LAGU_LAYAR = { main: () => 'warung', selesai: () => 'warung', lembar: () => lembar.lagu(), lembarSelesai: () => lembar.lagu() };
const iramaLayar = () => (LAGU_LAYAR[hal.nama] ? mulaiIrama(LAGU_LAYAR[hal.nama]()) : hentikanIrama());

function buka(nama, isi = {}) {
  try { for (let i = DALAM[hal.nama]; i < DALAM[nama]; i++) history.pushState(null, ''); } catch { /* riwayat dibatasi: tombol kembali di layar tetap jalan */ }
  // Pemberitahuan biasa hilang saat pindah layar. Yang bertombol, atau yang tertahan selama main, tetap ada.
  if (hal.nama !== 'main' && !$('#kabar .utama')) $('#kabar').innerHTML = '';
  sesi++;
  diam();
  if (nama !== 'main') main = null;
  hal = { nama, ...isi };
  iramaLayar();
  gambar();
  scrollTo(0, 0);
}

const HALAMAN = {
  pemain: () => `
    <section class="sampul"><h1>${T.judul}</h1><p>${T.slogan}</p>${mejaTrader(profil()?.hewan ?? 2, profil()?.lilin ?? [])}</section>
    <section class="panel"><h2>${T.siapa}</h2><div class="tiga">
      ${data.profil.map((p, i) => p
        ? `<button class="kartu-hewan" data-a="pilihPemain" data-i="${i}">${hewan(p.hewan, 'senang')}<span>${HEWAN[p.hewan]}</span><small>${bintang()}${totalBintang(p)}</small></button>`
        : `<button class="kartu-hewan kosong" data-a="pemainBaru" data-i="${i}">${ikon('tambah')}<span>${T.baru}</span></button>`).join('')}
    </div></section>`,

  baru: () => hal.hewan === undefined
    ? `${kepala(T.pilihHewan, 'kePemain')}<div class="tiga pilih">${HEWAN.map((n, i) => `<button class="kartu-hewan" data-a="pilihHewan" data-i="${i}">${hewan(i)}<span>${n}</span></button>`).join('')}</div>`
    : `${kepala(T.pilihKelas, 'pemainBaru')}<div class="pilih kelas-kelas">${URUT_KELAS.map((k) => `<button class="kelas" data-a="pilihKelas" data-i="${k}"><b>${KELAS[k]}</b><small>${MODE_KELAS[k] ? MODE_NAMA[MODE_KELAS[k]][0] : T.modeAnak}</small></button>`).join('')}</div>`,

  menu() {
    const p = profil(), anak = Object.values(p.bintang).reduce((a, b) => a + b, 0), r = ringkas(p.lilin), [aksi, id, teks] = saran(p);
    const harian = MODE_KELAS[p.kelas] && levelHarian(p).length > 1 && !p.harian.includes(hariIni());
    const pintu = [['keRumah', '', T.modeAnak, T.modeAnakIsi, anak, warung(p.hewan, p.hiasan, 'senang')],
      ...Object.keys(MODE).map((md) => ['keRemaja', md, ...MODE_NAMA[md], bintangMode(p, md), TEMPAT[md](hewan(p.hewan, 'senang'))])]
      .map(([a, i, nama, isi, n, foto]) => `<button class="pintu" data-a="${a}" data-i="${i}"><i>${foto}</i><span><b>${nama}</b><small>${isi}</small></span><em>${bintang(n > 0)}${n}</em></button>`);
    const utama = 1 + Object.keys(MODE).indexOf(MODE_KELAS[p.kelas]); // tempat sesuai kelasnya di paling atas
    return `${kepala(T.mejaKu(HEWAN[p.hewan]), 'kePemain')}
      <section class="meja-kerja">${mejaTrader(p.hewan, p.lilin)}
        ${r ? `<dl class="angka-angka"><div><dt>${T.nilai}</dt><dd>${r.nilai}</dd><dd>${T.beda(r.beda)}</dd></div><div><dt>${T.tepat}</dt><dd>${r.tepat}%</dd><dd>${T.tepatDari}</dd></div><div><dt>${T.perSoal}</dt><dd>${T.detik(r.detik)}</dd><dd>${T.tepatDari}</dd></div></dl>` : `<p class="belum-ada">${T.lilinKosong}</p>`}
        ${harian ? `<button class="tombol utama" id="harian" data-a="mainHarian">${R.harianTombol(SOAL_CAMPUR)}</button>` : ''}${p.harian.length ? hariHari(p) : ''}
        <button class="tombol${harian ? '' : ' utama'}" id="saran" data-a="${aksi}" data-i="${id}">${teks}</button>${MODE_KELAS[p.kelas] ? `<button class="tombol" data-a="keTes">${TES.judul}</button>` : ''}</section>
      <section class="pintu-pintu"><h2>${T.tempatLatihan}</h2>${[pintu[utama], ...pintu.filter((_, i) => i !== utama)].join('')}</section>
      <footer><div class="baris"><button class="tombol" data-a="musik" id="musik" aria-pressed="${data.musik}">${ikon(data.musik ? 'nada' : 'tanpaNada')}${data.musik ? T.musikNyala : T.musikMati}</button><button class="tombol" data-a="keOrtu">${ikon('orang')}${T.ortu}</button></div>
      <details class="kabar-baru"><summary>${T.yangBaruJudul} di versi ${VERSI}</summary><ul>${T.yangBaru.map((x) => `<li>${x}</li>`).join('')}</ul></details></footer>`;
  },

  rumah() {
    const p = profil();
    return `<div class="pemandangan">${warung(p.hewan, p.hiasan, 'senang')}
        <div class="atas"><button class="bulat" data-a="keMenu" id="balik" aria-label="${T.keMenu}">${ikon('kembali')}</button><span class="saldo">${bintang()}${totalBintang(p)}</span>${tombolSuara()}</div>
        <h1 class="sembunyi">${T.judul}</h1></div>
      ${p.lanjut ? `<button class="tombol utama terusan" data-a="mainLevel" data-i="${p.lanjut.id}">${T.lanjutkan(NAMA_LEVEL[p.lanjut.id], p.lanjut.ke + 1)}</button>` : ''}
      <nav class="lapis" aria-label="Bab">${BAB.map((b, i) => {
        const n = levelBab(i + 1).reduce((a, l) => a + (p.bintang[l.id] || 0), 0);
        return `<button class="l${i + 1}" data-a="keBab" data-i="${i + 1}"><span class="nomor">${i + 1}</span><span class="nama"><b>${b.nama}</b><small>${b.isi}</small></span>${BAB_AWAL[p.kelas] === i + 1 && !n ? `<span class="sini">${T.mulaiSini}</span>` : `<span class="dapat">${bintang(n > 0)}${n}/24</span>`}</button>`;
      }).join('')}<button class="l8" data-a="keJenius"><span class="nomor">${ikon('kilat')}</span><span class="nama"><b>${T.jenius}</b><small>${T.jeniusIsi}</small></span></button></nav>
      <div class="baris bawah"><button class="tombol" data-a="keHias">${ikon('kuas')}${T.hias}</button></div>`;
  },

  bab() {
    const p = profil(), n = hal.bab;
    const tamat = babTamat(p, n);
    return `${kepala(BAB[n - 1].nama, 'keRumah')}<p class="sub">${BAB[n - 1].isi}</p>
      <div class="level l${n}">${levelBab(n).map((l, i) => {
        const buka = levelTerbuka(p, l.id);
        return `<button data-a="mainLevel" data-i="${l.id}" ${buka ? '' : 'disabled'}><b>${i + 1}</b><span>${NAMA_LEVEL[l.id]}</span>${buka ? deretBintang(p.bintang[l.id] || 0) : ikon('gembok')}</button>`;
      }).join('')}</div>
      <button class="kilat jalur-masuk" data-a="mainJalur" data-i="${n}">${ikon('jalur')}<span><b>${R.jalur}</b><small>${R.jalurIsi}</small></span><em>${T.tingkat(p.jalur[n]?.tk || 1)}</em></button>
      ${tamat ? '' : `<button class="kilat lompat" data-a="mainLompat">${ikon('lompat')}<span><b>${T.lompat}</b><small>${T.lompatIsi}</small></span></button>`}
      <button class="kilat" data-a="mainKilat" ${tamat ? '' : 'disabled'}>${ikon(tamat ? 'kilat' : 'gembok')}<span><b>${T.kilat}</b><small>${tamat ? T.kilatIsi : T.kilatKunci}</small></span>${p.kilat[n] ? `<em>${T.rekor(p.kilat[n])}</em>` : ''}</button>`;
  },

  jenius: () => `${kepala(T.jenius, 'keRumah')}<p class="sub">${T.jeniusIsi}</p><div class="dapur">${JENIUS.map((g) => {
    const j = profil().jenius[g];
    return `<button data-a="mainJenius" data-i="${g}"><span class="lambang">${LAMBANG[g]}</span><span class="nama"><b>${JENIUS_NAMA[g][0]}</b><small>${JENIUS_NAMA[g][1]}</small></span><em>${T.tingkat(j?.tk || 1)}${j ? `<small>${T.tertinggi(j.rekor)}</small>` : ''}</em></button>`;
  }).join('')}</div>`,

  lompatSelesai: () => `<div class="selesai">${tombolBalik('keBab', hal.bab)}<div class="sorak">${hewan(profil().hewan, hal.lolos ? 'senang' : 'biasa')}</div><h1>${hal.lolos ? T.lompatLolos : T.lompatGagal}</h1><p>${hal.lolos ? T.lompatLolosIsi : T.lompatGagalIsi}</p>
      <div class="tumpukan"><button class="tombol utama" data-a="keBab" data-i="${hal.bab}">${T.keBab}</button></div></div>`,

  main: halamanMain,

  selesai() {
    const p = profil();
    const i = LEVEL.findIndex((l) => l.id === hal.level);
    const berikut = LEVEL[i + 1];
    return `<div class="selesai">${tombolBalik('keBab', hal.level[0])}<div class="sorak">${hewan(p.hewan, 'senang')}</div><h1>${T.selesai[hal.dapat % 3]}</h1>
      <div class="besar">${deretBintang(hal.dapat)}</div><p>${NAMA_LEVEL[hal.level]}</p>${hal.cabai ? `<p class="dapat-cabai">${cabai}${T.cabaiDapat(hal.cabai)}</p>` : ''}
      <div class="tumpukan">${berikut ? `<button class="tombol utama" data-a="mainLevel" data-i="${berikut.id}">${T.levelBerikut}</button>` : ''}
      <button class="tombol" data-a="keHias">${ikon('kuas')}${T.hias}</button>
      <div class="baris"><button class="tombol polos" data-a="mainLevel" data-i="${hal.level}">${T.mainLagi}</button><button class="tombol polos" data-a="keBab" data-i="${hal.level[0]}">${T.keBab}</button></div></div></div>`;
  },

  kilatSelesai: () => `<div class="selesai">${tombolBalik('keBab', hal.bab)}<div class="sorak">${hewan(profil().hewan, 'senang')}</div><h1>${hal.baru ? T.rekorBaru : T.kilatHabis}</h1>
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
    for (const id of [...p.salah.map((s) => s.lv), ...p.ulangTopik.map((s) => s.id)]) sulit[id] = (sulit[id] || 0) + 1;
    const daftar = Object.entries(sulit).sort((a, b) => b[1] - a[1]);
    const maju = BAB.map((b, i) => {
      const lv = levelBab(i + 1), jadi = lv.filter((l) => p.bintang[l.id]).length;
      const c = p.catatan[i + 1];
      if (!jadi && !c) return '';
      return `<li><b>${b.nama}, ${b.isi.toLowerCase()}</b><span class="ukur"><i style="width:${(jadi / 8) * 100}%"></i></span><small>${T.ortuBab(jadi, jumlah(lv.map((l) => p.bintang[l.id] || 0)))}${c ? `<br>${T.ortuTepat(Math.round((c.benar / c.total) * 100))}` : ''}</small></li>`;
    }).join('');
    const remaja = TOPIK_ID.map((t) => [t, [1, 2, 3, 4, 5].map((i) => p.remaja[`${t}-${i}`] || 0)]).filter(([, b]) => jumlah(b))
      .map(([t, b]) => `<li><b>${TOPIK_NAMA[t][0]}</b><span class="ukur"><i style="width:${b.filter(Boolean).length * 20}%"></i></span><small>${b.filter(Boolean).length} dari 5 level, ${jumlah(b)} dari 15 bintang</small></li>`).join('');
    return `${kepala(T.ortu, 'keMenu')}<div class="ortu">
      <section><div class="siapa">${hewan(p.hewan)}<div><h2>${HEWAN[p.hewan]}</h2><label for="ganti-kelas">${T.kelasnya}</label> <select id="ganti-kelas">${URUT_KELAS.map((k) => `<option value="${k}" ${k === p.kelas ? 'selected' : ''}>${KELAS[k]}</option>`).join('')}</select></div></div>${maju || remaja ? `<ul class="maju">${maju}${remaja}</ul>` : `<p>${T.ortuKosong}</p>`}</section>
      <section><h2>${T.ortuSulit}</h2>${daftar.length ? `<ul>${daftar.map(([id, n]) => `<li>${namaLatihan(id)} (${n} soal)</li>`).join('')}</ul>` : `<p>${T.ortuSulitKosong}</p>`}</section>
      <section><h2>${T.ortuCadangan}</h2><p>${T.ortuCadanganIsi}</p><div class="baris"><button class="tombol" data-a="ekspor">${T.simpanFile}</button><label class="tombol polos" for="impor">${T.pulihkan}</label><input type="file" id="impor" class="sembunyi" accept=".json,application/json"></div></section>
      <section><h2>${T.yangBaruJudul}</h2><ul>${T.yangBaru.map((x) => `<li>${x}</li>`).join('')}</ul><p>${T.tentang(VERSI)}. ${T.privasi}</p>${adaPembaca() ? '' : `<p>${T.suaraTidakAda}</p>`}
      <button class="tombol bahaya" data-a="hapus">${T.hapus}</button></section></div>`;
  },
};

const namaLatihan = (id) => { const [t, lv] = id.split('-'); return NAMA_LEVEL[id] || `${TOPIK_NAMA[t][0]}: ${LEVEL_TOPIK[t][lv - 1]}`; };

/* ---------- Layar main ---------- */

// Soal yang baru keluar, supaya main lagi pun tidak ketemu soal yang sama. Hilang saat halaman ditutup.
const RIWAYAT = {};
const riwayat = (id) => (RIWAYAT[`${data.aktif}/${id}`] ??= []);

function mulaiLevel(id) {
  const p = profil();
  const l = p.lanjut?.id === id ? p.lanjut : { id, urutan: susunLevel(id, p.salah, seedBaru(), riwayat(id)), ke: 0, salah: 0 };
  buka('main');
  main = { jenis: 'level', id, bab: cariLevel(id).bab, urutan: [...l.urutan], ke: l.ke, salah: l.salah, cabaiDapat: 0, dipandu: new Set() };
  soalBaru();
}

function mulaiLompat(bab) {
  buka('main', { bab });
  main = { jenis: 'lompat', bab, urutan: susunLompat(bab, seedBaru()), ke: 0, salah: 0 };
  soalBaru();
}

function mulaiJenius(permainan) {
  buka('main');
  main = { jenis: 'jenius', permainan, tk: profil().jenius[permainan]?.tk || 1, runtun: 0, dipandu: new Set() };
  soalBaru();
}

// Soal cabai menyusul kemampuan anak. Soal pertama di level baru dan soal ulangan tetap apa adanya.
function pasangCabai() {
  const p = profil(), u = main.urutan[main.ke];
  const c = p.ritme[main.bab]?.cabai || 0;
  if (c && !u.c && !u.ulang && (main.ke > 0 || p.bintang[main.id])) main.urutan[main.ke] = { ...u, c, seed: seedSegar(u.lv, riwayat(main.id), seedBaru, c) };
  p.lanjut = { id: main.id, urutan: main.urutan, ke: main.ke, salah: main.salah };
  simpan();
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
    u = pilihSegar(() => ({ lv: lv[Math.floor(Math.random() * lv.length)].id, seed: seedBaru() }), (x) => sidikSoal(buatSoal(x.lv, x.seed)), riwayat('kilat' + main.bab));
  } else if (main.jenis !== 'jenius') {
    if (main.jenis === 'level') pasangCabai();
    u = main.urutan[main.ke];
  }
  main.asal = u;
  main.soal = u ? buatSoal(u.lv, u.seed, u.c) : pilihSegar(() => buatJenius(main.permainan, main.tk, seedBaru()), sidikSoal, riwayat(main.permainan));
  main.pandu = perluPandu();
  main.wajar = langkah(main.soal).length + 1;
  Object.assign(main, keadaanAwal(main.soal), { mulai: performance.now(), slot: 0, aktif: 1, mode: 'pindah', pilih: null, coba: 0, bantu: false, rasa: 'biasa', pesan: null, kunci: false, selesaiPeraga: false, anim: null });
  gambar();
  const teks = teksPesan();
  if (main.jenis === 'level' || main.jenis === 'jenius') bacakan(ucapan(teks));
  $('#siaran').textContent = teks;
}

const teksPesan = () => PESAN[main.soal.pesan[0]](main.soal.pesan[1], JAJAN[main.soal.jajan], JAJAN[(main.soal.jajan + 1) % JAJAN.length]);
const teksTarget = () => (main.soal.cara === 'ikatan' && main.soal.isian.length === 1 ? main.soal.isian[0].n : [main.soal.target].flat().join(' dan '));

const LEVEL_PECAH = LEVEL.filter((l) => l.buat.some((b) => b.g === 'belah' || b.g === 'ambil')).map((l) => l.id);
// Tangan penunjuk muncul sekali untuk tiap cara main yang belum pernah dilewati anak ini.
function perluPandu() {
  const p = profil(), s = main.soal;
  if (!main.dipandu) return false;
  const jenis = s.permainan || (s.pecah ? 'pecah' : s.cara + (s.operasi || ''));
  if (main.dipandu.has(jenis)) return false;
  main.dipandu.add(jenis);
  if (main.jenis === 'jenius') return !p.jenius[main.permainan];
  if (p.bintang[main.id]) return false;
  return s.pecah ? !LEVEL_PECAH.some((id) => p.bintang[id]) : !!cariLevel(main.id).pandu || s.cara === 'ikatan';
}

// Langkah berikutnya yang ditunjuk tangan. Null kalau tidak perlu dipandu.
function petunjuk() {
  if (!main.pandu || main.kunci) return null;
  const l = langkah(main.soal, main);
  if (!l) return 'ulang';
  if (!l.length) return 'sajikan';
  if (l[0].aksi === 'tukar') return 'tukar-' + l[0].i;
  if (l[0].aksi === 'isi') return main.slot === l[0].i ? 'ubin-' + main.soal.ubin.indexOf(l[0].n) : 'slot-' + l[0].i;
  if (l[0].aksi === 'taruh') return main.mode === 'pecah' ? 'pecah' : main.kotak[l[0].i].on || main.aktif === l[0].ke ? 'kotak-' + l[0].i : 'piring-' + l[0].ke;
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
  const taruh = s.cara === 'dua' || !s.papan || s.ambil; // kotak yang di piring sudah tampil sebagai tombol di piring
  return `<div class="rak ${s.kotak.length > 6 && s.cara === 'kotak' ? 'padat' : (s.bar || main.bantu) && s.kotak.length > 4 && s.kotak.length < 7 ? 'sebaris' : ''} ${main.mode === 'pecah' ? 'mode-pecah' : ''}">${main.mode === 'pecah' ? `<p>${T.pecahMana}</p>` : ''}${main.kotak.map((k, i) => !k.on
    ? tombolKotak(k, i, s, kue)
    : taruh ? '<span class="kotak lubang"></span>' : `<button class="kotak lubang" id="kotak-${i}" data-a="kotak" data-i="${i}" ${main.kunci || main.mode === 'pecah' ? 'disabled' : ''} aria-label="Kembalikan kotak isi ${k.n}">${ikon('ulang')}</button>`).join('')}</div>`;
}

function gambarBantu(g, kue) {
  if (!g) return '';
  if (g.jenis === 'hitung') return `<div class="jejer hitung" role="img" aria-label="${g.n}"><span>${kue.repeat(g.n)}</span></div>`;
  if (g.jenis === 'ikatan') return `<div class="jejer kelompok" role="img" aria-label="${g.a} dan ${g.b}"><span>${kue.repeat(g.a)}</span><span>${jajan((main.soal.jajan + 1) % JAJAN.length).repeat(g.b)}</span></div>`;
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

const LAMBANG = {
  timbangan: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8v32M14 42h20M6 16l36-4" stroke="#5b2f1d" stroke-width="4" stroke-linecap="round"/><path d="M0 28h14l-2 6H2zM34 24h14l-2 6H36z" fill="#c22f51"/><path d="M7 16v12M41 12v12" stroke="#5b2f1d" stroke-width="2"/></svg>',
  dua: '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="13" cy="32" rx="12" ry="7" fill="#fff"/><ellipse cx="36" cy="32" rx="12" ry="7" fill="#fff"/><circle cx="13" cy="24" r="8" fill="#4f9e45"/><circle cx="36" cy="24" r="8" fill="#d63b5c"/></svg>',
  mesin: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 4h20l-6 12h-8z" fill="#5b2f1d"/><rect x="4" y="16" width="36" height="26" rx="5" fill="#1c7fc4"/><circle cx="17" cy="28" r="7" fill="#fff"/><path d="M17 28l4-4" stroke="#c22f51" stroke-width="3" stroke-linecap="round"/><path d="M32 34h14v8H32z" fill="#0e4f7d"/></svg>',
};

function gambarTimbang(s) {
  const { a, b, c, jenis, miring } = s.timbang;
  const kiri = isiPiring(s.tetap, main.kotak), seimbang = kiri === s.target;
  const m = !miring && !main.bantu && !seimbang ? 0 : Math.max(-7, Math.min(7, (s.target - kiri) * 0.9 || 0));
  const isi = main.kotak.filter((k) => k.on).map((k) => k.n);
  return `<div class="timbang" style="--m:${m}deg" role="img" aria-label="Kiri ${[a, ...isi].join(' + ')}, kanan ${b} ${jenis} ${c}"><div class="lengan"><span>${[a, ...(isi.length ? isi : ['?'])].join(' + ')}</span><span>${b} ${jenis} ${c}</span></div><i></i></div>`;
}

const gambarMesin = ({ contoh, masuk }) => `<div class="mesin"><table><tr><th>${T.masuk}</th><th></th><th>${T.keluar}</th></tr>${[...contoh, [masuk, '?']].map(([x, y], i) => `<tr class="${i === 2 ? 'soal' : ''}"><td>${x}</td>${i ? '' : `<td rowspan="3">${LAMBANG.mesin}</td>`}<td>${y}</td></tr>`).join('')}</table></div>`;

const duaPiring = (s, kue) => `<div class="dua-piring">${[1, 2].map((ke) => {
  const isi = isiDi(main.kotak, ke), aktif = main.aktif === ke;
  return `<div class="piring ${aktif ? 'aktif' : ''}"><button class="judul-piring" id="piring-${ke}" data-a="piring" data-i="${ke}" aria-pressed="${aktif}">${jajan((s.jajan + ke - 1) % JAJAN.length)}<b>${s.target[ke - 1]}</b><span>${T.piringKe[ke - 1]}</span></button><div class="tumpuk-kotak">${main.kotak.map((k, i) => (k.on === ke ? tombolKotak(k, i, s, kue) : '')).join('')}</div>${s.tk < 5 || main.bantu ? `<output>${isi}</output>` : ''}</div>`;
}).join('')}</div>`;

const tombolSlot = (i, kelas = '') => `<button class="slot ${kelas} ${main.slot === i ? 'aktif' : ''}" id="slot-${i}" data-a="slot" data-i="${i}" ${main.kunci ? 'disabled' : ''} aria-label="Isian ${i + 1}: ${main.isian[i] ?? T.kosong}">${main.isian[i] ?? ''}</button>`;
const rakUbin = (s) => `<div class="rak ubin n${s.ubin.length}">${s.ubin.map((n, i) => `<button class="kotak w${i % 2}" id="ubin-${i}" data-a="ubin" data-i="${i}" ${main.kunci ? 'disabled' : ''}><b>${n}</b></button>`).join('')}</div>`;

function papanIkatan(s) {
  const di = (t) => s.isian.findIndex((x) => x.tempat === t);
  const bulat = (t) => (di(t) < 0 ? `<span class="slot diberi s-${t}">${s.nilai[t]}</span>` : tombolSlot(di(t), 's-' + t));
  const kata = (t) => (di(t) < 0 ? s.nilai[t] : main.isian[di(t)] ?? '<i></i>');
  return `<div class="ikatan"><svg viewBox="0 0 200 130" aria-hidden="true"><path d="M50 32l100 33M50 98l100-33" stroke="#5b2f1d" stroke-width="5"/></svg>${bulat('a')}${bulat('b')}${bulat('t')}</div><p class="kalimat">${kata('a')} + ${kata('b')} = ${kata('t')}</p>`;
}

function papanTukar(s) {
  return `<div class="kolom-tukar k${s.lebar}">${[0, 1, 2].slice(3 - s.lebar).map((i) => {
    const n = main.kol[i], ambil = s.ambilKol[i], bisa = bisaTukar(s, main.kol, i), di = s.isian.findIndex((x) => x.tempat === i);
    // Tambah: yang bisa dikemas ditandai. Kurang: yang diambil dicoret.
    return `<div class="kolom"><h2>${KOLOM[i]}</h2>${s.blok ? `<div class="blok" role="img" aria-label="${n}${ambil ? `, diambil ${ambil}` : ''}">${Array.from({ length: n }, (_, j) => `<span class="${s.operasi === '+' ? (n >= 10 && i && j < 10 ? 'kemas' : '') : j >= n - ambil ? 'coret' : ''}">${blok(i, s.jajan)}</span>`).join('')}</div>
      ${bisa ? `<button class="tombol" id="tukar-${i}" data-a="tukar" data-i="${i}" ${main.kunci ? 'disabled' : ''}>${s.operasi === '+' ? T.kemas : T.buka}</button>` : `<p class="hitungan">${n}${s.operasi === '-' ? ` − ${ambil}` : ''}</p>`}` : ''}${di < 0 ? '' : tombolSlot(di)}</div>`;
  }).join('')}</div>`;
}

const papanMain = (s, kue) => (s.cara === 'ikatan' ? `<div class="piring polosan">${papanIkatan(s)}</div>${rakUbin(s)}`
  : s.cara === 'tukar' ? `<div class="piring polosan">${papanTukar(s)}</div>${rakUbin(s)}`
  : (s.cara === 'dua' ? duaPiring(s, kue) : piring(s, kue)) + rak(s, kue));

function halamanMain() {
  if (!main?.soal) return '';
  const s = main.soal, kue = jajan(s.jajan), kilat = main.jenis === 'kilat';
  const pendek = ['mau', 'tambah', 'kurang', 'ambil'].includes(s.pesan[0]);
  // Tangan penunjuk ditaruh lewat atribut supaya tombolnya tidak perlu tahu soal panduan.
  queueMicrotask(() => {
    const tunjuk = main && petunjuk();
    const t = tunjuk && document.getElementById(tunjuk);
    if (t) { t.classList.add('ditunjuk'); t.insertAdjacentHTML('beforeend', tangan); }
  });
  return `<header class="kepala"><button class="bulat" id="balik" data-a="${main.permainan ? 'keJenius' : 'keBab'}" data-i="${main.bab}" aria-label="${T.kembali}">${ikon('kembali')}</button>
      ${main.permainan ? `<b class="tingkat">${T.tingkat(main.tk)}</b>` : kilat ? `<div class="jam" id="jam" style="--sisa:${main.sisa / 60000}"><b>${Math.ceil(main.sisa / 1000)}</b></div><b class="skor-kecil">${main.skor}</b>`
        : `<div class="urutan" role="img" aria-label="Pesanan ${main.ke + 1} dari ${SOAL_PER_LEVEL}">${Array.from({ length: SOAL_PER_LEVEL }, (_, i) => `<i class="${i < main.ke ? 'jadi' : i === main.ke ? 'kini' : ''}"></i>`).join('')}</div>`}${tombolSuara()}</header>
    <div class="kiri"><section class="pesanan ${main.rasa} ${s.bar ? 'cerita' : ''}"><div class="pembeli">${hewan(s.pembeli, main.rasa)}</div>
      <div class="balon">${s.cabai ? `<span class="pedas" role="img" aria-label="${T.cabai(s.cabai)}">${cabai.repeat(s.cabai)}</span>` : ''}${main.pesan ? `<p class="kata">${main.pesan}</p>` : pendek && s.rumus ? `<p class="rumus ${s.rumus.length > 7 ? 'panjang' : ''}">${s.rumus}${kue}</p>${s.ambil || (s.pesan[0] !== 'mau' && s.cara !== 'tukar') ? `<p class="kecil">${teksPesan()}</p>` : ''}` : `<p class="kata">${teksPesan()}</p>`}
      <button class="baca" id="baca" data-a="baca" aria-label="${T.bacakan}">${ikon('baca')}</button></div></section>
    ${s.timbang ? gambarTimbang(s) : s.mesin ? gambarMesin(s.mesin) : s.bar ? balok(s.bar) : gambarBantu(s.gambar || (main.bantu ? s.gambarBantu : null), kue)}
    ${main.bantu ? `<aside class="bantuan">${s.bond ? bond(s.bond) : ''}<p>${BANTU[s.bantu[0]](s.bantu[1])}</p></aside>` : ''}</div>
    <div class="meja cara-${s.cara}">${papanMain(s, kue)}
    <div class="aksi">${main.selesaiPeraga ? `<button class="tombol utama" id="lanjut" data-a="lanjutPeraga">${T.lanjut}</button>` : `
      ${main.mode === 'pecah' ? `<button class="tombol polos" id="pecah" data-a="batalPecah">${T.batal}</button>` : `${s.pecah ? `<button class="tombol" id="pecah" data-a="modePecah" ${main.kunci ? 'disabled' : ''}>${ikon('pecah')}${T.pecah}</button>` : ''}
      <button class="bulat" id="ulang" data-a="ulang" ${main.kunci ? 'disabled' : ''} aria-label="${T.ulang}">${ikon('ulang')}</button>
      ${kilat ? `<button class="tombol polos" data-a="lewati" id="lewati" ${main.kunci ? 'disabled' : ''}>${T.lewati}</button>` : `<button class="tombol utama sajikan" id="sajikan" data-a="sajikan" ${main.kunci ? 'disabled' : ''}>${bel}${T.sajikan}</button>`}`}`}</div></div>`;
}

async function jawabBenar() {
  const milik = sesi;
  main.kunci = true;
  main.rasa = 'senang';
  main.pesan = T.benar[Math.floor(Math.random() * T.benar.length)];
  bunyi('benar', main.jenis === 'kilat' ? main.skor : main.ke);
  if (!main.coba) ubahIrama(true);
  gambar();
  $('#siaran').textContent = main.pesan;
  if (main.jenis === 'kilat') {
    main.skor++;
    await tunggu(350);
    if (sesi === milik) soalBaru();
    return;
  }
  if (main.permainan) {
    main.runtun = main.coba ? 0 : main.runtun + 1;
    if (main.runtun === 2) {
      main.runtun = 0;
      main.tk = Math.min(999, main.tk + 1);
      main.pesan = T.naik;
      gambar();
    }
    catatJenius();
  } else if (!main.peragaKe) catat(main.coba === 0);
  await tunggu(1100);
  if (sesi === milik) soalLanjut();
}

function catatJenius() {
  const j = profil().jenius;
  j[main.permainan] = { tk: main.tk, rekor: Math.max(main.tk, j[main.permainan]?.rekor || 1) };
  simpan();
}

function catat(benar) {
  if (main.jenis !== 'level') return;
  const c0 = main.asal.c || 0;
  if (!main.asal.ulang) {
    const ms = Math.min(600000, (performance.now() - main.mulai) / main.wajar);
    profil().ritme[main.bab] = ritme(profil().ritme[main.bab] || ritmeBaru, main.coba, ms);
  }
  if (benar && c0) main.cabaiDapat++;
  const p = profil(), { lv, seed, c: pedas } = main.asal;
  const c = (p.catatan[main.bab] ??= { total: 0, benar: 0 });
  c.total++;
  if (benar) {
    c.benar++;
    p.salah = p.salah.filter((x) => x.lv !== lv || x.seed !== seed);
  } else if (main.coba >= 2 && !p.salah.some((x) => x.lv === lv && x.seed === seed)) p.salah = [...p.salah, { lv, seed, ...(pedas && { c: pedas }) }].slice(-20);
  simpan();
}

function soalLanjut() {
  main.peragaKe = 0;
  if (main.permainan) return soalBaru();
  main.ke++;
  if (main.ke < SOAL_PER_LEVEL) return soalBaru();
  if (main.jenis === 'lompat') return lompatHabis(true);
  const p = profil(), id = main.id, dapat = bintangLevel(main.salah);
  p.bintang[id] = Math.max(p.bintang[id] || 0, dapat);
  p.lanjut = null;
  simpan();
  bunyi('menang');
  buka('selesai', { level: id, dapat, cabai: main.cabaiDapat });
}

function lompatHabis(lolos) {
  const p = profil(), { bab } = main;
  if (lolos) for (const l of levelBab(bab)) p.bintang[l.id] ||= 2;
  if (lolos && p.lanjut?.id[0] === String(bab)) p.lanjut = null;
  simpan();
  bunyi(lolos ? 'menang' : 'salah');
  buka('lompatSelesai', { bab, lolos });
}

// Kalimat koreksi sesuai cara menjawab.
function koreksi(s) {
  if (s.isian) return T.belumPas;
  if (s.cara === 'dua') {
    const i = s.target.findIndex((t, j) => isiDi(main.kotak, j + 1) !== t);
    return `${T.piringKe[i]} ${isiDi(main.kotak, i + 1) > s.target[i] ? T.masihLebih : T.masihKurang}`;
  }
  return isiPiring(s.tetap, main.kotak) > s.target ? T.lebih : T.kurang;
}

async function jawabSalah() {
  const s = main.soal, kata = koreksi(s);
  main.coba++;
  if (!main.asal?.c) main.salah++; // soal cabai tidak mengurangi bintang
  if (main.jenis === 'lompat' && main.salah > BATAS_LOMPAT) return lompatHabis(false);
  main.rasa = 'bingung';
  main.pesan = null;
  bunyi('salah');
  ubahIrama(false);
  if (main.coba >= 3) return peragakan();
  if (main.coba === 2) main.bantu = true;
  gambar();
  const p = document.createElement('p');
  p.className = 'kata koreksi';
  p.textContent = kata;
  $('.balon').prepend(p);
  $('.meja > :first-child').classList.add('goyang');
  $('#siaran').textContent = kata;
  bacakan(ucapan(main.bantu ? kata + ' ' + BANTU[s.bantu[0]](s.bantu[1]) : kata));
}

async function peragakan() {
  const milik = sesi, s = main.soal;
  if (main.permainan) {
    main.runtun = 0;
    main.tk = Math.max(1, main.tk - 1);
    catatJenius();
  } else if (!main.peragaKe) catat(false);
  main.peragaKe = (main.peragaKe || 0) + 1;
  Object.assign(main, keadaanAwal(s), { kunci: true, bantu: true, slot: -1, mode: 'pindah', pilih: null, pesan: T.peraga, rasa: 'biasa' });
  gambar();
  bacakan(T.peraga + ' ' + ucapan(BANTU[s.bantu[0]](s.bantu[1])));
  for (const l of langkah(s)) {
    await tunggu(1000);
    if (sesi !== milik) return;
    Object.assign(main, jalankan(s, { kotak: main.kotak, isian: main.isian, kol: main.kol }, l));
    main.anim = l.i;
    bunyi(l.aksi === 'pecah' || l.aksi === 'tukar' ? 'pecah' : 'taruh');
    gambar();
  }
  await tunggu(700);
  if (sesi !== milik) return;
  Object.assign(main, { selesaiPeraga: true, rasa: 'senang', anim: null, pesan: main.peragaKe > 1 ? T.peragaLanjut(teksTarget()) : T.peragaSelesai(teksTarget()) });
  gambar();
  $('#siaran').textContent = main.pesan;
  $('#lanjut').focus({ preventScroll: true });
}

/* ---------- Aksi tombol ---------- */

const AKSI = {
  suara() { data.suara = !data.suara; aturSuara(data.suara); simpan(); gambar(); bunyi('taruh'); iramaLayar(); },
  musik() { data.musik = !data.musik; aturMusik(data.musik); simpan(); gambar(); },
  keMenu: () => buka('menu'),
  kePemain: () => buka('pemain'),
  pilihPemain(i) { data.aktif = +i; simpan(); buka('menu'); },
  pemainBaru: (i) => buka('baru', { slot: i === undefined ? hal.slot : +i }),
  pilihHewan: (i) => buka('baru', { slot: hal.slot, hewan: +i }),
  pilihKelas(i) {
    data.aktif = hal.slot;
    data.profil[hal.slot] = profilBaru(hal.hewan, +i);
    simpan();
    navigator.storage?.persist?.().catch(() => {});
    if (MODE_KELAS[i]) AKSI.keRemaja(MODE_KELAS[i]);
    else mulaiLevel(BAB_AWAL[+i] + '-1');
  },
  keRumah: () => buka('rumah'),
  keBab: (i) => buka('bab', { bab: +i }),
  keHias: () => buka('hias'),
  keOrtu: () => gerbang(),
  keJenius: () => buka('jenius'),
  mainJenius: (g) => mulaiJenius(g),
  mainLompat: () => mulaiLompat(hal.bab),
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
    if (main.soal.cara === 'dua') main.kotak = main.kotak.map((k, j) => (j === i ? { ...k, on: k.on ? 0 : main.aktif } : k));
    else main.kotak = pindah(main.kotak, i);
    main.anim = i;
    main.pesan = null;
    main.rasa = 'biasa';
    bunyi(main.kotak[i].on ? 'taruh' : 'angkat');
    gambar();
    main.anim = null;
    $('#siaran').textContent = main.soal.hitung && main.soal.cara === 'kotak' ? `Piring isi ${isiPiring(main.soal.tetap, main.kotak)}` : '';
    if (main.jenis === 'kilat' && pas(main.soal, main)) jawabBenar();
  },
  piring(i) { if (!main.kunci) { main.aktif = +i; gambar(); } },
  slot(i) { if (!main.kunci) { main.slot = +i; main.isian = main.isian.map((x, j) => (j === +i ? null : x)); gambar(); } },
  ubin(i) {
    if (main.kunci) return;
    const kosong = (x) => x === null;
    if (main.slot < 0) main.slot = main.isian.findIndex(kosong);
    if (main.slot < 0) return;
    main.isian = main.isian.map((x, j) => (j === main.slot ? main.soal.ubin[i] : x));
    main.slot = main.isian.findIndex(kosong);
    main.pesan = null;
    main.rasa = 'biasa';
    bunyi('taruh');
    const penuh = main.slot < 0;
    if (main.jenis === 'kilat' && penuh) {
      if (pas(main.soal, main)) return jawabBenar();
      bunyi('salah');
      Object.assign(main, { isian: main.isian.map(() => null), slot: 0 });
    }
    gambar();
  },
  tukar(i) {
    if (main.kunci || !bisaTukar(main.soal, main.kol, +i)) return;
    main.kol = tukarKolom(main.soal, main.kol, +i);
    bunyi('pecah');
    gambar();
  },
  modePecah() { main.mode = 'pecah'; main.pilih = null; gambar(); },
  batalPecah() { main.pilih === null ? (main.mode = 'pindah') : (main.pilih = null); gambar(); },
  bagi: (i) => bagi(main.pilih, +i),
  ulang() { if (main.kunci) return; Object.assign(main, keadaanAwal(main.soal), { mode: 'pindah', pilih: null, slot: 0 }); bunyi('angkat'); gambar(); },
  lewati: () => !main.kunci && soalBaru(),
  sajikan() {
    if (main.kunci) return;
    if (pas(main.soal, main)) return jawabBenar();
    if (belumDisentuh(main.soal, main)) {
      main.pesan = main.soal.isian ? T.isiSemua : main.soal.ambil ? T.ambilDulu : T.isiDulu;
      gambar();
      main.pesan = null;
      return;
    }
    jawabSalah();
  },
  lanjutPeraga() {
    if (main.permainan || main.peragaKe > 1) return soalLanjut();
    main.urutan[main.ke] = { ...main.asal, seed: seedSegar(main.asal.lv, [...riwayat(main.id), sidikSoal(main.soal)], seedBaru, main.asal.c) };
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
  if (e.target.id === 'ganti-kelas') { profil().kelas = +e.target.value; return simpan(); }
  if (e.target.id !== 'impor' || !e.target.files[0]) return;
  let baru = null;
  try { baru = rapikan(JSON.parse(await e.target.files[0].text())); } catch { /* bukan JSON */ }
  e.target.value = '';
  if (!baru?.profil.some(Boolean)) return kabar(T.pulihGagal);
  tanya(T.pulihTanya, T.pulihTanyaIsi, T.ganti2, () => {
    data = baru;
    aturSuara(data.suara);
    aturMusik(data.musik);
    simpan();
    buka('pemain');
    kabar(T.pulihOk);
  });
});

// Papan tik: angka 1-9 memilih kotak, S menyajikan, P memecah, Esc kembali dari mode pecah.
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || $('#tanya').open) return;
  if (hal.nama === 'tes') { const b = tombolTes(e); if (b) { e.preventDefault(); b.click(); } }
  if (hal.nama === 'lembar') { const b = tombolLembar(e); if (b) { e.preventDefault(); b.click(); } }
  if (!main) return;
  const k = e.key.toLowerCase();
  const id = k === 's' ? 'sajikan' : k === 'p' || (k === 'escape' && main.mode === 'pecah') ? 'pecah' : /^[0-9]$/.test(k) ? (main.pilih !== null ? 'bagi-' + (k - 1) : main.soal.ubin ? 'ubin-' + main.soal.ubin.indexOf(+k) : 'kotak-' + (k - 1)) : null;
  const b = id && document.getElementById(id);
  if (b) { e.preventDefault(); b.click(); }
});

let pergi = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hentikanIrama(); else iramaLayar();
  if (document.hidden) { diam(); pergi = performance.now(); }
  else if (main) main.mulai += performance.now() - pergi; // waktu saat ditinggal tidak dihitung lambat
});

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

const lembar = pasang({ profil, simpan, buka, gambar, tombolSuara, kepala, deretBintang, hal: () => hal.nama });
Object.assign(HALAMAN, lembar.HALAMAN);
Object.assign(AKSI, lembar.AKSI);
const tes = pasangTes({ profil, simpan, buka, gambar, tombolSuara, kepala, tanya, seedBaru, hal: () => hal.nama });
Object.assign(HALAMAN, tes.HALAMAN);
Object.assign(AKSI, tes.AKSI);
aturSuara(data.suara);
aturMusik(data.musik);
gambar();
if (masalah) kabar(T[masalah]);
else if (data.versi && data.versi !== VERSI) kabar(T.sudahBaru(VERSI));
if (data.versi !== VERSI && masalah !== 'diblokir') { data.versi = VERSI; if (data.profil.some(Boolean)) simpan(); }
pasangOffline();
