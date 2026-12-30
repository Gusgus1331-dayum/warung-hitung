// Semua gambar dibuat dari kode SVG, gaya potongan kertas: bidang membulat, dan sisi kanan bawahnya sedikit lebih gelap.
const lapis = (d, gelap, terang) => `<path d="${d}" fill="${gelap}"/><path d="${d}" fill="${terang}" transform="translate(1 1.500) scale(.96)"/>`;
// Mata besar dengan dua kilau. Saat bingung, matanya melirik ke atas dan alisnya miring.
const mata = (x1, x2, y, rasa, r = 5.5, alis = '#2b1a12') => {
  const [dx, dy] = rasa === 'bingung' ? [1.5, -2] : [0, 0], satu = (x) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="${r}" ry="${r * 1.15}" fill="#22140e"/><circle cx="${x + dx - r * 0.3}" cy="${y + dy - r * 0.42}" r="${r * 0.36}" fill="#fff"/><circle cx="${x + dx + r * 0.36}" cy="${y + dy + r * 0.4}" r="${r * 0.18}" fill="#fff"/>`;
  const garis = (d) => `<path d="${d}" fill="none" stroke="${alis}" stroke-width="2.600" stroke-linecap="round"/>`, a = y - r * 1.15 - 4;
  return `<g class="kedip">${satu(x1)}${satu(x2)}</g>${rasa === 'bingung' ? garis(`M${x1 - 5} ${a + 1}l9-4M${x2 - 4} ${a - 1}l9 3`) : rasa === 'senang' ? garis(`M${x1 - 3.5} ${a - 2}q3.500-2.500 7 0M${x2 - 3.5} ${a - 2}q3.500-2.500 7 0`) : ''}`;
};
const mulut = (x, y, rasa, w = 8) => rasa === 'senang'
  ? `<path d="M${x - w} ${y - 2}q${w} 3 ${w * 2} 0 0 ${w * 1.4}-${w} ${w * 1.4}T${x - w} ${y - 2}z" fill="#7a1f2e"/><path d="M${x - w * 0.55} ${y + w * 0.75}q${w * 0.55}-${w * 0.6} ${w * 1.1} 0-${w * 0.5} ${w * 0.5}-${w * 1.1} 0z" fill="#f28a97"/>`
  : `<path d="M${rasa === 'bingung' ? `${x - w * 0.5} ${y + 2}q${w * 0.4}-4 ${w} -1` : `${x - w * 0.7} ${y}q${w * 0.7} ${w * 0.7} ${w * 1.4} 0`}" fill="none" stroke="#2b1a12" stroke-width="2.600" stroke-linecap="round"/>`;
const pipi = (x1, x2, y, warna = '#ef7f86') => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="3.500" fill="${warna}" opacity=".75"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="3.500" fill="${warna}" opacity=".75"/>`;
const badan = (gelap, terang, baju, kerah) => `${lapis('M12 128q0-42 38-43 38 1 38 43z', gelap, terang)}<path d="M22 120q0-22 12-31 16 13 32 0 12 9 12 31z" fill="${baju}"/><path d="M34 89q16 13 32 0l3 4q-19 15-38 0z" fill="${kerah}"/>`;

const HEWAN = [
  // Anoa: tanduk bergaris, poni, moncong lebar, syal.
  (m) => `${badan('#573423', '#6f4632', '#f2b233', '#c97f14')}
    <path d="M35 33Q22 24 21 4q0-3 3 0 6 14 21 23zM65 33q13-9 14-29 0-3-3 0-6 14-21 23z" fill="#3a2a24"/><path d="M23 14l6-3M26 21l7-4M77 14l-6-3M74 21l-7-4" stroke="#7d6558" stroke-width="2" stroke-linecap="round"/>
    <path d="M27 43Q14 34 4 41q-1 12 12 15 9 1 13-4zM73 43q13-9 23-2 1 12-12 15-9 1-13-4z" fill="#6b412c"/><path d="M23 46q-8-4-14-1 2 6 8 7 5 0 8-3zM77 46q8-4 14-1-2 6-8 7-5 0-8-3z" fill="#e09a8c"/>
    ${lapis('M50 22q27 0 27 28 0 14-5 25-5 13-22 13T28 75q-5-11-5-25 0-28 27-28z', '#5f3a28', '#80523a')}
    <path d="M33 30q3-12 18-13 17 0 17 14-7-5-11-3 1 4-1 8-6-7-11-7-7 0-12 1z" fill="#3a2a24"/>
    <path d="M50 60q21 0 21 14 0 13-21 13T29 74q0-14 21-14z" fill="#e8c2a2"/><ellipse cx="42" cy="68" rx="3.200" ry="2.200" fill="#7b4c38"/><ellipse cx="58" cy="68" rx="3.200" ry="2.200" fill="#7b4c38"/>
    ${mata(38, 62, 50, m, 5.5, '#2f1c13')}${mulut(50, 75, m, 7)}`,
  // Komodo: sisik di kepala, rahang terang, lidah bercabang.
  (m) => `${badan('#5d7440', '#7d9553', '#e4576f', '#a93249')}
    <path d="M27 38q-7-5-6-13 8 0 11 5-1-9 5-14 6 4 7 10 1-9 6-13 5 4 6 13 1-6 7-10 6 5 5 14 3-5 11-5 1 8-6 13z" fill="#4c6334"/>
    ${lapis('M50 25q26 0 28 22 8 8 8 18 0 22-36 22T14 65q0-10 8-18 2-22 28-22z', '#6b8347', '#93ad62')}
    <path d="M16 64q34 14 68 0 2 21-34 21T16 64z" fill="#e6e8b4"/><path d="M30 32h.1M70 32h.1M24 58h.1M76 58h.1M50 34h.1M43 38h.1M57 38h.1" stroke="#5d7440" stroke-width="4" stroke-linecap="round"/>
    <circle cx="34" cy="48" r="10.500" fill="#fbf8df"/><circle cx="66" cy="48" r="10.500" fill="#fbf8df"/>${mata(35, 65, 48.500, m, 5.5, '#3b4d27')}
    <circle cx="45" cy="61" r="1.700" fill="#4c6334"/><circle cx="55" cy="61" r="1.700" fill="#4c6334"/>${pipi(24, 76, 63, '#e4576f')}
    ${m === 'biasa' ? '<path d="M56 73q3 5 1 9m0 0l-4 4m4-4l4 3" stroke="#e4576f" stroke-width="2.800" fill="none" stroke-linecap="round"/>' : ''}${mulut(50, 71, m, 11)}`,
  // Orangutan: rambut lebat berombak, bantalan pipi, wajah terang.
  (m) => `${badan('#a94713', '#cc6124', '#1f9a8a', '#0f6b60')}
    ${lapis('M50 12q8-9 15-9-1 5-3 8 9 1 14 8-4 1-7 2 12 9 12 30 0 22-9 30-6 6-22 6t-22-6q-9-8-9-30 0-21 12-30-3-1-7-2 5-7 14-8-2-3-3-8 7 0 15 9z', '#b24c16', '#dd7430')}
    ${lapis('M35 42Q16 34 12 54q-2 20 12 26 8 3 14-2zM65 42q19-8 23 12 2 20-12 26-8 3-14-2z', '#7d4430', '#a2614a')}
    <path d="M50 42q5-8 12-8 11 1 11 17 0 20-9 28-5 6-14 6t-14-6q-9-8-9-28 0-16 11-17 7 0 12 8z" fill="#f0c19c"/>
    <path d="M50 60q16 0 16 12 0 13-16 13T34 72q0-12 16-12z" fill="#fbdcc0"/><path d="M50 14q-3 10-11 15 7 0 11-5 4 5 11 5-8-5-11-15z" fill="#b24c16"/>
    <circle cx="47" cy="64" r="1.600" fill="#8f5138"/><circle cx="53" cy="64" r="1.600" fill="#8f5138"/>${mata(39, 61, 51, m, 5.5, '#8f4420')}${pipi(34, 66, 61)}${mulut(50, 72, m, 8)}`,
  // Jalak Bali: jambul panjang, topeng biru, sayap berujung hitam.
  (m) => `${badan('#c9d6dc', '#f7faf9', '#f2b233', '#c97f14')}<path d="M12 120q0-18 8-26 4 12 2 26zM88 120q0-18-8-26-4 12-2 26z" fill="#2a3942"/>
    <path d="M44 30Q22 26 10 6q18 0 28 10Q34 6 36-2q14 6 18 16 4-10 14-13 1 14-8 28z" fill="#c9d6dc"/><path d="M46 28Q27 21 18 9q15 3 25 13Q38 9 39 3q10 7 13 19 4-8 11-13-1 11-8 20z" fill="#f7faf9"/>
    ${lapis('M50 24q31 0 31 32 0 30-31 30T19 56q0-32 31-32z', '#c9d6dc', '#fbfdfc')}
    <path d="M20 47q9-11 21-6 8 5 7 12-6 13-18 11-11-4-10-17zM80 47q-9-11-21-6-8 5-7 12 6 13 18 11 11-4 10-17z" fill="#2181c9"/><path d="M24 48q7-7 15-4-9 0-15 4zM76 48q-7-7-15-4 9 0 15 4z" fill="#7cc0ee"/>
    <circle cx="35" cy="53" r="8" fill="#fff"/><circle cx="65" cy="53" r="8" fill="#fff"/>${mata(35.500, 64.500, 53, m, 5, '#1a5f96')}${pipi(27, 73, 69)}
    ${m === 'senang' ? '<path d="M42 71q8 5 16 0-2 12-8 12t-8-12z" fill="#7a1f2e"/><path d="M39 65q11-11 22 0-3 8-11 8t-11-8z" fill="#f0a526"/><path d="M42 80q8 7 16 0-3 5-8 5t-8-5z" fill="#d18512"/>' : m === 'bingung' ? '<path d="M40 66q10-9 20 0-2 6-9 9-8-2-11-9z" fill="#f0a526"/><path d="M40 66q10 5 20 0" stroke="#b86f0a" stroke-width="2" fill="none"/>' : '<path d="M39 66q11-11 22 0-3 11-11 15-8-4-11-15z" fill="#f0a526"/><path d="M39 66q11 6 22 0" stroke="#b86f0a" stroke-width="2" fill="none"/>'}`,
  // Tarsius: telinga lebar, mata raksasa.
  (m) => `${badan('#8d5f3a', '#b07d50', '#8a5bc0', '#5e3a8c')}
    ${lapis('M34 42Q9 40 5 14q1-6 8-4 20 4 31 22zM66 42q25-2 29-28-1-6-8-4-20 4-31 22z', '#8d5f3a', '#b98457')}<path d="M31 36Q15 32 12 17q14 3 23 15zM69 36q16-4 19-19-14 3-23 15z" fill="#f0b3a0"/>
    ${lapis('M50 24q33 0 34 32-1 31-34 31T16 56q1-32 34-32z', '#94653d', '#c39163')}<path d="M50 24q-2 9 0 17 2-8 0-17zM42 26q1 7 5 12 0-8-5-12zM58 26q-1 7-5 12 0-8 5-12z" fill="#94653d"/>
    <path d="M50 62q22 1 27 9-8 15-27 15T23 71q5-8 27-9z" fill="#f3ddbd"/>
    <circle cx="33" cy="53" r="16" fill="#8a4f1f"/><circle cx="67" cy="53" r="16" fill="#8a4f1f"/><circle cx="33" cy="53" r="13.500" fill="#fbc540"/><circle cx="67" cy="53" r="13.500" fill="#fbc540"/><path d="M20 50a13.500 13.500 0 0 1 26 0q-13-7-26 0zM54 50a13.500 13.500 0 0 1 26 0q-13-7-26 0z" fill="#e59f1c"/>
    ${mata(33.500, 66.500, 53.500, m === 'senang' ? 'biasa' : m, 8.5, '#6b411f')}<path d="M46 66q4-3 8 0-1 4-4 4t-4-4z" fill="#5a3420"/>${mulut(50, 74, m, 6)}`,
  // Penyu: tempurung seperti ransel, corak di kepala.
  (m) => `${lapis('M3 128Q3 66 50 66t47 62z', '#7a4a20', '#a86d34')}<path d="M8 104q8-3 12 2l-2 14H4zM92 104q-8-3-12 2l2 14h14zM24 82q8 2 10 8l-8 10q-8-2-10-6zM76 82q-8 2-10 8l8 10q8-2 10-6z" fill="#cf9550"/>
    <path d="M24 120q0-28 26-30 26 2 26 30z" fill="#4e9e66"/><path d="M31 120q0-21 19-23 19 2 19 23z" fill="#f3e2ae"/><path d="M34 108h32M35 116h30" stroke="#dcc587" stroke-width="2.500"/>
    ${lapis('M50 16q31 0 31 34 0 36-31 36T19 50q0-34 31-34z', '#438d5a', '#6cbd80')}
    <path d="M50 18q9 1 12 6-3 8-12 8t-12-8q3-5 12-6zM33 26q4 1 4 6-3 5-8 5-1-6 4-11zM67 26q-4 1-4 6 3 5 8 5 1-6-4-11zM22 46q4 3 3 8l-4 3q-2-6 1-11zM78 46q-4 3-3 8l4 3q2-6-1-11z" fill="#3f8a57"/>
    <circle cx="37" cy="51" r="9.500" fill="#fdfbe8"/><circle cx="63" cy="51" r="9.500" fill="#fdfbe8"/>${mata(37.500, 62.500, 51.500, m, 6, '#2b6440')}${pipi(28, 72, 66, '#ff8f93')}<path d="M47 63h.1M53 63h.1" stroke="#2b6440" stroke-width="2.600" stroke-linecap="round"/>${mulut(50, 71, m, 9)}
    <path d="M27 87q23 13 46 0l2 6q-25 14-50 0z" fill="#ee6a4c"/><path d="M62 95l10 15-9 1-6-13z" fill="#cf4c30"/>`,
];
export const hewan = (i, rasa = 'biasa') => `<svg class="hewan" viewBox="0 0 100 120" aria-hidden="true">${HEWAN[i](rasa)}</svg>`;

const JAJAN = [
  '<circle cx="20" cy="20" r="16" fill="#4f9e45"/><path d="M11 14l3 3M20 9v4M28 14l-3 2M12 25l4-1M21 21l3 3M27 26l3-2M19 30l1-3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  '<circle cx="20" cy="20" r="16" fill="#d58a2b"/><g fill="#fbe7b8"><ellipse cx="13" cy="15" rx="2.4" ry="1.5"/><ellipse cx="21" cy="11" rx="2.4" ry="1.5"/><ellipse cx="28" cy="17" rx="2.4" ry="1.5"/><ellipse cx="18" cy="21" rx="2.4" ry="1.5"/><ellipse cx="12" cy="26" rx="2.4" ry="1.5"/><ellipse cx="26" cy="26" rx="2.4" ry="1.5"/><ellipse cx="19" cy="31" rx="2.4" ry="1.5"/></g>',
  '<path d="M4 22q0-15 16-15t16 15q0 11-16 11T4 22z" fill="#d63b5c"/><path d="M20 12l7 8-7 8-7-8zM9 17l3 4-3 4M31 17l-3 4 3 4" fill="none" stroke="#ffc3cf" stroke-width="2.4" stroke-linejoin="round"/>',
  '<circle cx="20" cy="20" r="16" fill="#c97a1c"/><circle cx="20" cy="20" r="12.5" fill="#f8cf55"/><circle cx="20" cy="20" r="4" fill="#5b2f1d"/>',
  '<path d="M7 20h26l-4 15H11z" fill="#e8607f"/><path d="M4 20q0-7 7-7 2-8 9-8t9 8q7 0 7 7 0 4-5 4H9q-5 0-5-4z" fill="#fff3f5"/><path d="M12 14l4 5 4-10 4 10 4-5" fill="none" stroke="#e8607f" stroke-width="2.6" stroke-linejoin="round"/>',
];
export const jajan = (i) => `<svg class="jajan" viewBox="0 0 40 40" aria-hidden="true">${JAJAN[i]}</svg>`;

// Satuan, kotak isi 10, dan peti isi 100 untuk bab Tukar 10.
const BLOK = [
  '<rect x="2" y="6" width="36" height="30" rx="3" fill="#7a3d1c"/><path d="M2 16h36M2 26h36" stroke="#a4572a" stroke-width="3"/><path d="M14 11h12" stroke="#ffe6a8" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M4 14h32l-3 20H7z" fill="#f5b82e"/><rect x="2" y="8" width="36" height="8" rx="2" fill="#c98b12"/><path d="M20 8v26" stroke="#c22f51" stroke-width="5"/>',
];
export const blok = (i, kue) => (i === 2 ? jajan(kue) : `<svg class="jajan" viewBox="0 0 40 40" aria-hidden="true">${BLOK[i]}</svg>`);
export const cabai = '<svg class="cabai" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6q6 1 5 6-2 9-17 10 9-4 9-11 0-4 3-5z" fill="#d6202f"/><path d="M12.500 7.500Q15 4 20 7q-1-4 1-6-4 0-5 3-3 0-3.500 3.500z" fill="#2f8a4e"/></svg>';

const IKON = {
  kembali: '<path d="M15 5l-7 7 7 7"/>',
  suara: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
  bisu: '<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',
  baca: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9.5h8M8 12.5h5"/>',
  pecah: '<path d="M12 3v18M9 7H4v10h5M15 7h5v10h-5"/>',
  ulang: '<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4.5h4.5"/>',
  gembok: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  kilat: '<path d="M13 3L6 13.5h5L10 21l8-11h-5.5z" fill="currentColor"/>',
  kuas: '<path d="M4 20c4 0 6-1 6-4a2.6 2.6 0 0 0-5 0c0 2 0 3-1 4zM10 14L19 4l1.500 1.500L12 16"/>',
  orang: '<circle cx="9" cy="7" r="3.500"/><path d="M3 20c0-5 2.500-7 6-7s6 2 6 7M16.500 13.500c3 0 4.500 2 4.500 6.500"/><circle cx="17" cy="9" r="2.200"/>',
  tambah: '<path d="M12 5v14M5 12h14"/>',
  tanya: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.600 2.400c-.8.400-1.100.9-1.100 1.800M12 16.800v.1"/>',
  hapus: '<path d="M9 5h12v14H9l-6-7zM12.500 9.500l5 5M17.500 9.500l-5 5"/>',
  jalur: '<path d="M3 5h6v5H3zM15 14h6v5h-6zM9 7.500h7a2 2 0 0 1 2 2V13"/>',
  nada: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
  tanpaNada: '<path d="M9 18V6l10-2v12M3 3l18 18"/>',
  lompat: '<path d="M4 19V9M4 19h6M8 14c2-7 8-9 12-4M20 4v6h-6"/>',
};
export const ikon = (n) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${IKON[n]}</svg>`;
export const bel = '<svg class="bel" viewBox="0 0 64 48" aria-hidden="true"><path d="M8 36a24 24 0 0 1 48 0z" fill="#f5b82e"/><path d="M18 32a15 15 0 0 1 12-12" stroke="#fff3c9" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="28" y="5" width="8" height="9" rx="3" fill="#8f5e0b"/><rect x="4" y="36" width="56" height="8" rx="4" fill="#5b2f1d"/></svg>';
export const bintang = (nyala = true) => `<svg class="bintang ${nyala ? '' : 'padam'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.600 7.200.8-5.400 4.900 1.500 7.100L12 17.800l-6.300 3.600 1.500-7.100L1.800 9.400 9 8.600z"/></svg>`;
export const tangan = '<svg class="tangan" viewBox="0 0 48 56" aria-hidden="true"><path d="M17 5a5 5 0 0 1 10 0v19l12 4q6 2 5 9l-2 11q-1 7-8 7H23q-5 0-8-5L4 35q-3-5 2-7 4-1 7 3l4 5z" fill="#fff" stroke="#5b2f1d" stroke-width="3" stroke-linejoin="round"/></svg>';

// Hiasan digambar di pemandangan warung 360x230.
const HIASAN = {
  toples: '<g transform="translate(236 128)"><rect x="3" y="0" width="20" height="6" rx="2" fill="#d63b5c"/><rect y="6" width="26" height="26" rx="5" fill="#e9f7f4"/><circle cx="8" cy="25" r="4.500" fill="#f5b82e"/><circle cx="17" cy="26" r="4.500" fill="#f8cf55"/><circle cx="13" cy="18" r="4.500" fill="#f5b82e"/></g>',
  pandan: '<g transform="translate(10 150)"><path d="M18 40Q-2 26 0 4q12 10 18 30Q14 10 20-8q8 16 3 42Q26 12 40 4q0 24-18 36z" fill="#2f8a4e"/><path d="M8 38h26l-4 26H12z" fill="#c65a1e"/></g>',
  bendera: '<g><path d="M20 62Q180 88 340 62" fill="none" stroke="#5b2f1d" stroke-width="2"/><path d="M40 65l20 3-12 18z" fill="#d63b5c"/><path d="M80 70l20 2-11 18z" fill="#f5b82e"/><path d="M120 73l20 1-10 18z" fill="#1c7fc4"/><path d="M160 74.500h20l-10 18z" fill="#fff"/><path d="M200 74.500l20-1-9 18z" fill="#d63b5c"/><path d="M240 73l20-2-8 18z" fill="#f5b82e"/><path d="M280 69l20-3-7 18z" fill="#1c7fc4"/></g>',
  kucing: '<g transform="translate(288 184)"><path d="M34 26q14-2 10-16" fill="none" stroke="#e08a2e" stroke-width="6" stroke-linecap="round"/><path d="M4 32q0-20 18-20t18 20z" fill="#e08a2e"/><circle cx="13" cy="12" r="11" fill="#eb9b42"/><path d="M3 8L3-4l9 6zM23 8V-4l-9 6z" fill="#eb9b42"/><path d="M8 12q2 2 4 0M15 12q2 2 4 0" stroke="#2b1a12" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M26 14l2 8M32 16l1 8" stroke="#b96716" stroke-width="3" stroke-linecap="round"/></g>',
  lampu: '<g><path d="M104 56v20M256 56v20" stroke="#5b2f1d" stroke-width="3"/><path d="M92 90q0-15 12-15t12 15zM244 90q0-15 12-15t12 15z" fill="#d63b5c"/><circle cx="104" cy="92" r="6" fill="#fff0a8"/><circle cx="256" cy="92" r="6" fill="#fff0a8"/></g>',
  bangku: '<g transform="translate(64 196)"><path d="M10 6h7l-3 24H7zM57 6h7l3 24h-7z" fill="#5b2f1d"/><rect width="74" height="10" rx="3" fill="#b06a34"/></g>',
  layangan: '<g transform="translate(306 4)"><path d="M20 0l18 20-18 24L2 20z" fill="#e8607f"/><path d="M20 0l18 20H2z" fill="#f5b82e"/><path d="M20 44q-10 8 0 15t-3 14" fill="none" stroke="#fff" stroke-width="2.500"/></g>',
  radio: '<g transform="translate(80 132)"><path d="M30 0l10-14" stroke="#2b1a12" stroke-width="2"/><rect width="42" height="28" rx="4" fill="#1c7fc4"/><circle cx="13" cy="15" r="8" fill="#0e4f7d"/><circle cx="13" cy="15" r="3" fill="#8fc7ea"/><rect x="25" y="7" width="13" height="6" fill="#fff0a8"/><circle cx="28" cy="20" r="2.500" fill="#fff"/><circle cx="35" cy="20" r="2.500" fill="#fff"/></g>',
  lukisan: '<g transform="translate(66 92)"><rect width="48" height="33" fill="#8f5e0b"/><rect x="4" y="4" width="40" height="25" fill="#8fd0e8"/><circle cx="24" cy="13" r="5" fill="#f5b82e"/><path d="M4 26L15 10l9 12 8-13 12 17v3H4z" fill="#2f8a4e"/></g>',
  payung: '<g transform="translate(2 74)"><path d="M29 10v70" stroke="#5b2f1d" stroke-width="4"/><path d="M0 28Q6 2 29 2t29 26q-7-6-14 0-8-6-15 0-7-6-15 0-7-6-14 0z" fill="#f5b82e"/><path d="M14 28Q16 6 29 2q13 4 15 26-8-6-15 0-7-6-15 0z" fill="#d63b5c"/></g>',
  sangkar: '<g transform="translate(278 88)"><path d="M17-20V0" stroke="#5b2f1d" stroke-width="2"/><path d="M0 40V18Q0 0 17 0t17 18v22z" fill="#fff" opacity=".45"/><path d="M0 40V18Q0 0 17 0t17 18v22zM9 40V5M17 40V0M25 40V5" fill="none" stroke="#8f5e0b" stroke-width="2"/><circle cx="17" cy="25" r="7" fill="#f8cf55"/><path d="M23 24l6 2-6 2z" fill="#c65a1e"/></g>',
  sepeda: '<g transform="translate(150 186)" fill="none" stroke-width="3" stroke-linecap="round"><circle cx="14" cy="24" r="13" stroke="#2b1a12"/><circle cx="64" cy="24" r="13" stroke="#2b1a12"/><path d="M14 24L26 6h28l10 18M26 6l12 18 16-18M14 24h24M54 6l-3-8h8M20 2h11" stroke="#0e6b5c"/></g>',
};
export const hiasanKecil = (id) => {
  const kotak = { toples: '230 122 38 44', pandan: '4 136 52 84', bendera: '30 52 280 50', kucing: '282 172 56 50', lampu: '84 50 40 52', bangku: '58 188 88 44', layangan: '302 0 46 82', radio: '74 112 54 54', lukisan: '62 88 56 41', payung: '-2 70 66 90', sangkar: '272 64 48 70', sepeda: '142 176 96 54' }[id];
  return `<svg viewBox="${kotak}" aria-hidden="true">${HIASAN[id]}</svg>`;
};

export function warung(penjaga, punya = [], rasa = 'biasa') {
  const h = (id) => (punya.includes(id) ? HIASAN[id] : '');
  const garis = Array.from({ length: 10 }, (_, i) => `<path d="M${20 + i * 32} 28h32v24a16 14 0 0 1-32 0z" fill="${i % 2 ? '#fff' : '#d63b5c'}"/>`).join('');
  return `<svg class="warung" viewBox="0 0 360 230" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Warung">
    <rect x="-300" y="-200" width="960" height="430" fill="#7cc7c0"/><path d="M-300 176Q-120 120 30 164t190-26 440 40v60h-960z" fill="#4da77f"/>
    <rect x="-300" y="204" width="960" height="40" fill="#c98b52"/>
    ${h('layangan')}
    <rect x="40" y="36" width="280" height="170" fill="#ffe08a"/><path d="M40 60h280M40 84h280M40 108h280M40 132h280" stroke="#f3cb62" stroke-width="2"/>
    ${h('lukisan')}${h('bendera')}${h('lampu')}
    <svg x="134" y="58" width="92" height="110" viewBox="0 0 100 120">${HEWAN[penjaga](rasa)}</svg>
    <rect x="40" y="160" width="280" height="46" fill="#a4572a"/><rect x="32" y="154" width="296" height="12" rx="3" fill="#7a3d1c"/>
    <path d="M64 206v-32h50v32M124 206v-32h50v32M184 206v-32h50v32M244 206v-32h50v32" fill="#bb6c3a"/>
    <g transform="translate(126 136)"><path d="M0 14h54l-6 7H6z" fill="#fff"/>${[4, 18, 32].map((x, i) => `<svg x="${x}" y="0" width="17" height="17" viewBox="0 0 40 40">${JAJAN[i]}</svg>`).join('')}</g>
    ${h('radio')}${h('toples')}
    <rect x="12" y="20" width="336" height="10" rx="3" fill="#7a3d1c"/>${garis}
    ${h('sangkar')}${h('payung')}${h('pandan')}${h('bangku')}${h('sepeda')}${h('kucing')}
  </svg>`;
}

// Angkringan: gerobak malam dengan lampu teplok dan ceret.
const penjagaDi = (penjaga, x, y) => `<svg x="${x}" y="${y}" width="68" height="78" viewBox="0 0 100 120">${penjaga.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
const angkringan = (penjaga) => `<svg class="gerobak" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Angkringan malam">
  <rect x="-400" y="-200" width="1160" height="400" fill="#1d2a55"/><circle cx="306" cy="34" r="15" fill="#ffe9ae"/><circle cx="299" cy="30" r="13" fill="#1d2a55"/>
  <path d="M-400 120l60-16 50 10 70-34 60 26 80-40 70 34 60-20 90 32 70-38 60 24 80-30 90 40 70-22 90 24v60h-1160z" fill="#16204a"/>
  <rect x="-400" y="148" width="1160" height="40" fill="#3b3350"/><ellipse cx="180" cy="152" rx="170" ry="12" fill="#5b4a4e"/>
  <path d="M74 44v104M286 44v104" stroke="#8b4a22" stroke-width="6"/><path d="M58 46l22-30h200l22 30z" fill="#e07a1f"/><path d="M58 46h244v9q-10 9-20 0-10 9-20 0-11 9-21 0-10 9-20 0-10 9-21 0-10 9-20 0-10 9-20 0-11 9-21 0-10 9-20 0-10 9-20 0-10 9-21 0-10 9-20 0z" fill="#c25e12"/>
  ${penjagaDi(penjaga, 146, 50)}
  <circle cx="110" cy="74" r="26" fill="#ffd36b" opacity=".25"/><path d="M110 55v8M103 66h14l3 14a10 10 0 0 1-20 0z" stroke="#7a3d1c" stroke-width="2" fill="#ffd36b"/>
  <circle cx="250" cy="74" r="26" fill="#ffd36b" opacity=".25"/><path d="M250 55v8M243 66h14l3 14a10 10 0 0 1-20 0z" stroke="#7a3d1c" stroke-width="2" fill="#ffd36b"/>
  <rect x="66" y="112" width="228" height="34" rx="3" fill="#a4572a"/><rect x="60" y="106" width="240" height="9" rx="3" fill="#7a3d1c"/>
  <path d="M84 106q-2-18 12-18t12 18zM108 98l9-7" fill="#b9c3cc" stroke="#7d8a96" stroke-width="2"/><path d="M92 88a5 5 0 0 1 8 0" fill="none" stroke="#7d8a96" stroke-width="2.500"/>
  <path d="M244 106l3-9h8l3 9zM262 106l3-9h8l3 9z" fill="#4c9a55"/><circle cx="104" cy="148" r="13" fill="none" stroke="#2a1a14" stroke-width="4"/><circle cx="256" cy="148" r="13" fill="none" stroke="#2a1a14" stroke-width="4"/>
</svg>`;

// Kantin sekolah: siang, dengan papan tulis menu dan bendera di halaman.
const kantin = (penjaga) => `<svg class="gerobak" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Kantin sekolah">
  <rect x="-400" y="-200" width="1160" height="400" fill="#a9def0"/><circle cx="34" cy="34" r="16" fill="#ffd24a"/><path d="M-400 104q200-40 400-6t380-14 380 20v60h-1160z" fill="#6bbf7b"/>
  <rect x="-400" y="148" width="1160" height="40" fill="#d9b382"/><path d="M336 148V44" stroke="#e9eef0" stroke-width="4"/><path d="M337 46h32v9h-32z" fill="#d7263d"/><path d="M337 55h32v9h-32z" fill="#fff"/>
  <rect x="62" y="30" width="236" height="118" fill="#fff4d6"/><path d="M52 32l16-22h224l16 22z" fill="#1c7fc4"/><path d="M52 32h256v8H52z" fill="#125a8f"/>
  <rect x="76" y="52" width="58" height="44" rx="2" fill="#14463f" stroke="#a4572a" stroke-width="4"/><path d="M84 63h22M84 73h30M84 83h18M118 62h8M120 73h6M112 83h14" stroke="#e9f7f4" stroke-width="3" stroke-linecap="round"/>
  <rect x="228" y="54" width="56" height="5" fill="#a4572a"/><path d="M234 54V38h13v16zM252 54V42h12v12zM268 54V36h12v18z" fill="#f5b82e"/><path d="M234 38h13v4h-13zM252 42h12v4h-12zM268 36h12v4h-12z" fill="#c22f51"/>
  ${penjagaDi(penjaga, 146, 40)}
  <rect x="68" y="106" width="224" height="42" fill="#2f8a4e"/><path d="M68 120h224M124 106v42M180 106v42M236 106v42" stroke="#1d6b45" stroke-width="2"/><rect x="60" y="98" width="240" height="9" rx="3" fill="#7a3d1c"/>
  <path d="M82 98q0-14 16-14t16 14z" fill="#fff"/><path d="M88 86q10-9 20 0z" fill="#f5b82e"/><path d="M244 98l-3-20h16l-3 20zM264 98l-3-20h16l-3 20z" fill="#e8607f"/><path d="M252 78l5-10M272 78l5-10" stroke="#fff" stroke-width="2.500"/>
</svg>`;

// Warkop: sore di dalam ruangan, jendela senja, lampu gantung, dan ceret kopi.
const warkop = (penjaga) => `<svg class="gerobak" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Warkop sore">
  <rect x="-400" y="-200" width="1160" height="400" fill="#5a3527"/><path d="M-400 60h1160M-400 100h1160" stroke="#4a2a1e" stroke-width="3"/>
  <rect x="52" y="22" width="256" height="82" fill="#f08a3c"/><circle cx="110" cy="84" r="24" fill="#ffd36b"/><path d="M52 104V82l24-10 20 12 30-22 26 16 34-24 30 20 28-12 34 18 30-10v34z" fill="#8a3f3a"/><path d="M52 22h256v82H52zM138 22v82M222 22v82" fill="none" stroke="#33211b" stroke-width="6"/>
  <path d="M94-60V26M266-60V26" stroke="#1f120d" stroke-width="3"/><path d="M78 42q0-18 16-18t16 18zM250 42q0-18 16-18t16 18z" fill="#2a9d8f"/><circle cx="94" cy="44" r="7" fill="#fff0a8"/><circle cx="266" cy="44" r="7" fill="#fff0a8"/>
  ${penjagaDi(penjaga, 146, 44)}
  <rect x="-400" y="112" width="1160" height="60" fill="#8a4a24"/><rect x="-400" y="104" width="1160" height="10" fill="#33211b"/><path d="M20 126h70v22H20zM110 126h140v22H110zM270 126h70v22h-70z" fill="#a85f30"/>
  <path d="M66 104V74h30v30z" fill="#c9d1d6"/><path d="M60 68h42v8H60z" fill="#7d8a96"/><path d="M96 82h12v8" fill="none" stroke="#7d8a96" stroke-width="4"/><circle cx="81" cy="88" r="6" fill="#d7263d"/>
  <path d="M236 104l-3-15h24l-3 15zM268 104l-3-15h24l-3 15z" fill="#fff"/><path d="M257 92h7v6h-8M289 92h7v6h-8" fill="none" stroke="#fff" stroke-width="3"/><path d="M233 89h24v3h-24zM265 89h24v3h-24z" fill="#5b2f1d"/><path d="M242 84q-5-6 0-11t0-10M274 84q-5-6 0-11t0-10" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".8"/>
</svg>`;
const bursa = (penjaga) => `<svg class="gerobak" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Bursa, dengan papan harga">
  <rect x="-400" y="-200" width="1160" height="400" fill="#22485a"/><path d="M-400 108V70h40V44h34v34h30V56h44v52M430 108V62h36V40h30v38h40V52h34v56" fill="#1a3543"/>
  <rect x="18" y="14" width="112" height="78" rx="6" fill="#0d181f"/><path d="M28 72h92M28 52h92M28 32h92" stroke="#22485a" stroke-width="2"/>
  ${[[34, 58, 16, 1], [48, 48, 18, 1], [62, 54, 14, 0], [76, 40, 20, 1], [90, 46, 13, 0], [104, 26, 22, 1]].map(([x, y, t, n]) => `<path d="M${x + 5} ${y - 6}v${t + 12}" stroke="${n ? '#57c785' : '#ff8fa0'}" stroke-width="2"/><rect x="${x}" y="${y}" width="10" height="${t}" fill="${n ? '#57c785' : '#ff8fa0'}"/>`).join('')}
  <rect x="230" y="14" width="112" height="78" rx="6" fill="#0d181f"/><path d="M240 80h92" stroke="#fff" stroke-width="2"/><path d="M242 80c22 0 26-52 44-52s22 52 44 52z" fill="#ffc94a"/><path d="M286 28v52" stroke="#0d181f" stroke-width="3" stroke-dasharray="5 4"/>
  ${penjagaDi(penjaga, 146, 44)}
  <rect x="-400" y="112" width="1160" height="60" fill="#a4643a"/><rect x="-400" y="104" width="1160" height="10" fill="#0d181f"/><path d="M20 126h70v22H20zM110 126h140v22H110zM270 126h70v22h-70z" fill="#8a5230"/>
  <path d="M58 86h20l5 18H53z" fill="#fff"/><path d="M262 88l14-6 14 6v14l-14 4-14-4z" fill="#fff"/><path d="M262 88l14 5 14-5M276 93v13" fill="none" stroke="#0d181f" stroke-width="1.500"/><circle cx="269" cy="98" r="2" fill="#0d181f"/><circle cx="283" cy="98" r="2" fill="#0d181f"/>
</svg>`;
// Olimpiade: kelas sepi di sore hari, papan tulis penuh coretan, piala di meja.
const olim = (penjaga) => `<svg class="gerobak" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ruang lomba, dengan papan tulis dan piala">
  <rect x="-400" y="-200" width="1160" height="400" fill="#d9a066"/><path d="M-400 86h1160v90h-1160z" fill="#b87a45"/><path d="M-400 84h1160" stroke="#8a5230" stroke-width="4"/>
  <rect x="24" y="12" width="312" height="80" rx="3" fill="#1d4d43" stroke="#6e3f22" stroke-width="6"/>
  <path d="M100 70V26l42 44z" fill="none" stroke="#e9f7f4" stroke-width="2.500" stroke-linejoin="round"/><path d="M100 61h9v9M100 70l20-22" fill="none" stroke="#ffd36b" stroke-width="2"/>
  <circle cx="284" cy="52" r="26" fill="none" stroke="#e9f7f4" stroke-width="2.500"/><path d="M284 26l24.700 18-9.400 29h-30.600l-9.400-29zM284 26l15.300 47-40-29h49.400l-40 29z" fill="none" stroke="#ffd36b" stroke-width="1.800" stroke-linejoin="round"/>
  ${penjagaDi(penjaga, 146, 44)}
  <rect x="-400" y="112" width="1160" height="60" fill="#8a5230"/><rect x="-400" y="104" width="1160" height="10" fill="#5b3420"/><path d="M20 126h70v22H20zM110 126h140v22H110zM270 126h70v22h-70z" fill="#a4643a"/>
  <path d="M60 104h28v-6H60zM70 98h8V88h-8zM58 62h32c0 18-4 28-16 28S58 80 58 62z" fill="#f5b942"/><path d="M58 66h-8c0 12 4 16 11 17M90 66h8c0 12-4 16-11 17" fill="none" stroke="#f5b942" stroke-width="3.500"/>
  <path d="M256 104l5-14h38l5 14z" fill="#fff"/><path d="M266 95h20M264 99h26" stroke="#8ba0ab" stroke-width="1.500"/><path d="M300 102l16-14 4 4-15 13-6 1z" fill="#d7263d"/>
</svg>`;
export const TEMPAT = { sd: kantin, smp: angkringan, sma: warkop, bursa, olim };

// Grafik lilin dari nilai pemain. Lilin kosong = naik, lilin penuh = turun, jadi tidak hanya dibedakan lewat warna.
export function grafikLilin(lilin, w = 340, h = 150) {
  const isi = lilin.length ? lilin : [[100, 100, 100, 100]];
  const atas = Math.max(...isi.map((x) => x[1])) + 1, bawah = Math.min(...isi.map((x) => x[2])) - 1;
  const Y = (n) => +(12 + ((atas - n) / (atas - bawah)) * (h - 24)).toFixed(1), kanan = w - 38, tiap = kanan / Math.max(isi.length, 8), lebar = Math.min(20, tiap * 0.72);
  const lompat = [1, 2, 5, 10, 20, 50].find((n) => (atas - bawah) / n <= 5) || 100, garis = [], kini = isi.at(-1)[3];
  for (let n = Math.ceil(bawah / lompat) * lompat; n <= atas; n += lompat) garis.push(n);
  const batang = lilin.map(([o, t, r, c], i) => {
    const x = +((i + 0.5) * tiap).toFixed(1), a = Y(Math.max(o, c)), b = Y(Math.min(o, c)), tinggi = Math.max(2, b - a), kiri = +(x - lebar / 2).toFixed(1);
    return `<g class="${c > o ? 'naik' : c < o ? 'turun' : 'tetap'}"><path d="M${x} ${Y(t)}V${a}M${x} ${a + tinggi}V${Y(r)}"/><rect x="${kiri}" y="${a}" width="${+lebar.toFixed(1)}" height="${+tinggi.toFixed(1)}"/></g>`;
  }).join('');
  return `<svg class="grafik-lilin" viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik nilai, sekarang ${kini}">
    ${garis.map((n) => `<path d="M0 ${Y(n)}H${kanan}" class="garis-harga"/>${Math.abs(Y(n) - Y(kini)) > 13 ? `<text x="${kanan + 6}" y="${Y(n) + 4}">${n}</text>` : ''}`).join('')}
    <path d="M0 ${Y(kini)}H${kanan}" class="harga-kini"/>${batang}<rect x="${kanan}" y="${Y(kini) - 9}" width="38" height="18" rx="3" class="label-kini"/><text x="${kanan + 6}" y="${Y(kini) + 4}" class="teks-kini">${kini}</text></svg>`;
}

// Meja trader: hewan pemain memakai jaket lantai bursa, monitornya menampilkan nilai pemain yang sebenarnya.
const JAKET = ['#e0a526', '#c8415f', '#1f9583', '#2f6fc0', '#8a4fa3', '#d2622a'];
export const mejaTrader = (i, lilin) => `<svg class="meja-trader" viewBox="0 0 400 250" role="img" aria-label="Meja kerja dengan monitor berisi grafik nilaimu">
  <rect x="16" y="34" width="96" height="78" rx="6" fill="#0a1319"/><rect x="21" y="39" width="86" height="68" rx="2" fill="#1b3340"/><path d="M27 98c14 0 18-46 37-46s23 46 37 46z" fill="#f5b942"/><path d="M64 52v46" stroke="#1b3340" stroke-width="2" stroke-dasharray="4 4"/><path d="M25 98h78" stroke="#9db0bc" stroke-width="1.500"/><path d="M58 112h12v90H58z" fill="#0a1319"/>
  <rect x="124" y="10" width="268" height="154" rx="8" fill="#0a1319"/><rect x="131" y="17" width="254" height="140" rx="3" fill="#16262f"/><svg x="135" y="19" width="246" height="136" viewBox="0 0 246 136">${grafikLilin(lilin.slice(-18), 246, 136)}</svg>
  <path d="M246 164h24v34h-24z" fill="#0a1319"/><path d="M222 196h72v8h-72z" fill="#0a1319"/>
  <svg x="10" y="84" width="104" height="125" viewBox="0 0 100 120">${HEWAN[i]('senang')}<path d="M13 120q0-28 25-33l12 22-2 11zM87 120q0-28-25-33l-12 22 2 11z" fill="${JAKET[i]}"/><path d="M38 87l12 22 12-22-5 1-7 9-7-9z" fill="#fff"/><path d="M47 98h6l2 22h-10z" fill="#13222c"/><rect x="64" y="101" width="15" height="11" rx="1.500" fill="#fff"/><path d="M67 105h9M67 108.500h6" stroke="#13222c" stroke-width="1.500"/></svg>
  <rect y="204" width="400" height="12" rx="2" fill="#b8743f"/><rect x="8" y="216" width="384" height="34" fill="#8a5230"/><path d="M28 224h92v26H28zM280 224h92v26h-92z" fill="#74431f"/><path d="M66 234h16M318 234h16" stroke="#d9a15f" stroke-width="3" stroke-linecap="round"/>
  <path d="M136 204l7-18h62l7 18z" fill="#2c4654"/><path d="M147 190h9l-2 5h-9zM160 190h9l-1 5h-9zM173 190h9v5h-9z" fill="#9db0bc"/><path d="M144 197h10l-2 4h-10zM158 197h9l-1 4h-9z" fill="#4cc2a0"/><path d="M171 197h9v4h-9zM185 190h13l4 11h-17z" fill="#f5b942"/>
  <path d="M306 204h54l-5-7h-44z" fill="#fff"/>${[308, 323, 338].map((x, j) => `<svg x="${x}" y="180" width="19" height="19" viewBox="0 0 40 40">${JAJAN[j]}</svg>`).join('')}
</svg>`;
