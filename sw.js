// Cache per versi: file lama tidak pernah tercampur dengan file baru.
const VERSI = '4.0.0';
const CACHE = 'warung-hitung-' + VERSI;
const FILE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/gaya.css',
  'css/remaja.css',
  'js/main.js',
  'js/aturan.js',
  'js/jenius.js',
  'js/jalur.js',
  'js/lilin.js',
  'js/jadwal.js',
  'js/tes.js',
  'js/tes-lain.js',
  'js/layar-tes.js',
  'js/remaja.js',
  'js/sd.js',
  'js/sma.js',
  'js/bursa.js',
  'js/olim.js',
  'js/lembar.js',
  'js/teks-remaja.js',
  'js/teks-sd.js',
  'js/teks-sma.js',
  'js/teks-bursa.js',
  'js/teks-olim.js',
  'js/level.js',
  'js/teks.js',
  'js/simpan.js',
  'js/gambar.js',
  'js/suara.js',
  'js/versi.js',
  'aset/barlow-semi-condensed-latin-500-normal.woff2',
  'aset/barlow-semi-condensed-latin-600-normal.woff2',
  'aset/baloo-2-latin-600-normal.woff2',
  'aset/baloo-2-latin-800-normal.woff2',
  'aset/ikon-192.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((k) => Promise.all(k.filter((n) => n.startsWith('warung-hitung-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('message', (e) => {
  if (e.data === 'pakai-versi-baru') self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
