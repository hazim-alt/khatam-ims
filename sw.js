/* KHATAM IMS service worker — membolehkan "Install app". Sentiasa ambil versi terbaru dari rangkaian;
   salinan simpanan hanya dipakai bila tiada internet. Data database (Supabase) & Google Sheets TIDAK disimpan di sini. */
const CACHE = 'kims-shell-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // API luar: terus ke rangkaian
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{}); return res; })
    .catch(() => caches.match(req).then(r => r || caches.match('./'))));
});
