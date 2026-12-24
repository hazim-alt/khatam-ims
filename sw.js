/* KHATAM IMS service worker — membolehkan "Install app". Sentiasa ambil versi terbaru dari rangkaian;
   salinan simpanan hanya dipakai bila tiada internet. Data database (Supabase) & Google Sheets TIDAK disimpan di sini. */
const CACHE = 'kims-shell-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // API luar: terus ke rangkaian
  /* halaman utama: sentiasa semak versi terbaru dengan pelayan (tak guna cache pelayar) */
  const net = req.mode === 'navigate' ? fetch(new Request(req, { cache: 'no-cache' })) : fetch(req);
  e.respondWith(net.then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{}); return res; })
    .catch(() => caches.match(req).then(r => r || caches.match('./'))));
});
