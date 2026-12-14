// Keeps the whole game on the phone, so it opens at once and plays with no signal. A new build has a new name,
// is fetched in the background and is used from the next opening.
const CACHE = 'luxury-solitaire-01473fe2632c';
const FILES = [
  './',
  'assets/brand/emblem.webp',
  'assets/brand/icon.png',
  'assets/brand/icon-192.png',
  'assets/brand/icon-512.png',
  'assets/brand/launcher.webp',
  'assets/brand/touch-icon.png',
  'assets/cards/approved/cardback.webp',
  'assets/cards/approved/cardback_crown.webp',
  'assets/cards/approved/royalgold/10C.webp',
  'assets/cards/approved/royalgold/10D.webp',
  'assets/cards/approved/royalgold/10H.webp',
  'assets/cards/approved/royalgold/10S.webp',
  'assets/cards/approved/royalgold/2C.webp',
  'assets/cards/approved/royalgold/2D.webp',
  'assets/cards/approved/royalgold/2H.webp',
  'assets/cards/approved/royalgold/2S.webp',
  'assets/cards/approved/royalgold/3C.webp',
  'assets/cards/approved/royalgold/3D.webp',
  'assets/cards/approved/royalgold/3H.webp',
  'assets/cards/approved/royalgold/3S.webp',
  'assets/cards/approved/royalgold/4C.webp',
  'assets/cards/approved/royalgold/4D.webp',
  'assets/cards/approved/royalgold/4H.webp',
  'assets/cards/approved/royalgold/4S.webp',
  'assets/cards/approved/royalgold/5C.webp',
  'assets/cards/approved/royalgold/5D.webp',
  'assets/cards/approved/royalgold/5H.webp',
  'assets/cards/approved/royalgold/5S.webp',
  'assets/cards/approved/royalgold/6C.webp',
  'assets/cards/approved/royalgold/6D.webp',
  'assets/cards/approved/royalgold/6H.webp',
  'assets/cards/approved/royalgold/6S.webp',
  'assets/cards/approved/royalgold/7C.webp',
  'assets/cards/approved/royalgold/7D.webp',
  'assets/cards/approved/royalgold/7H.webp',
  'assets/cards/approved/royalgold/7S.webp',
  'assets/cards/approved/royalgold/8C.webp',
  'assets/cards/approved/royalgold/8D.webp',
  'assets/cards/approved/royalgold/8H.webp',
  'assets/cards/approved/royalgold/8S.webp',
  'assets/cards/approved/royalgold/9C.webp',
  'assets/cards/approved/royalgold/9D.webp',
  'assets/cards/approved/royalgold/9H.webp',
  'assets/cards/approved/royalgold/9S.webp',
  'assets/cards/approved/royalgold/AC.webp',
  'assets/cards/approved/royalgold/AD.webp',
  'assets/cards/approved/royalgold/AH.webp',
  'assets/cards/approved/royalgold/AS.webp',
  'assets/cards/approved/royalgold/JC.webp',
  'assets/cards/approved/royalgold/JD.webp',
  'assets/cards/approved/royalgold/JH.webp',
  'assets/cards/approved/royalgold/JS.webp',
  'assets/cards/approved/royalgold/KC.webp',
  'assets/cards/approved/royalgold/KD.webp',
  'assets/cards/approved/royalgold/KH.webp',
  'assets/cards/approved/royalgold/KS.webp',
  'assets/cards/approved/royalgold/QC.webp',
  'assets/cards/approved/royalgold/QD.webp',
  'assets/cards/approved/royalgold/QH.webp',
  'assets/cards/approved/royalgold/QS.webp',
  'assets/sounds/cards/card-fan-2.wav',
  'assets/sounds/cards/card-place-1.wav',
  'assets/sounds/cards/card-place-2.wav',
  'assets/sounds/cards/card-place-3.wav',
  'assets/sounds/cards/card-place-4.wav',
  'assets/sounds/cards/card-shove-1.wav',
  'assets/sounds/cards/card-shove-2.wav',
  'assets/sounds/cards/card-shove-3.wav',
  'assets/sounds/cards/card-shove-4.wav',
  'assets/sounds/cards/card-shuffle.wav',
  'assets/sounds/cards/card-slide-1.wav',
  'assets/sounds/cards/card-slide-2.wav',
  'assets/sounds/cards/card-slide-3.wav',
  'assets/sounds/cards/card-slide-4.wav',
  'assets/sounds/cards/card-slide-5.wav',
  'assets/sounds/cards/card-slide-6.wav',
  'assets/sounds/cards/card-slide-7.wav',
  'assets/sounds/cards/card-slide-8.wav',
  'assets/sounds/cards/License.txt',
  'assets/table/mahogany_figured.webp',
  'game.html',
  'manifest.webmanifest',
  'src/engine/cards.js',
  'src/engine/game.js',
  'src/engine/scoring.js',
  'src/ui/app.js',
  'src/ui/assets.js',
  'src/ui/controls.js',
  'src/ui/coronation.js',
  'src/ui/geometry.js',
  'src/ui/input.js',
  'src/ui/pick.js',
  'src/ui/renderer.js',
  'src/ui/royalgold_faces.js',
  'src/ui/saved_game.js',
  'src/ui/sound.js',
  'src/ui/table_layout.js'
];
const LOCKED = new Set([
  'assets/brand/emblem.webp',
  'assets/brand/icon.png',
  'assets/brand/launcher.webp',
  'assets/cards/approved/cardback.webp',
  'assets/cards/approved/cardback_crown.webp',
  'assets/cards/approved/royalgold/10C.webp',
  'assets/cards/approved/royalgold/10D.webp',
  'assets/cards/approved/royalgold/10H.webp',
  'assets/cards/approved/royalgold/10S.webp',
  'assets/cards/approved/royalgold/2C.webp',
  'assets/cards/approved/royalgold/2D.webp',
  'assets/cards/approved/royalgold/2H.webp',
  'assets/cards/approved/royalgold/2S.webp',
  'assets/cards/approved/royalgold/3C.webp',
  'assets/cards/approved/royalgold/3D.webp',
  'assets/cards/approved/royalgold/3H.webp',
  'assets/cards/approved/royalgold/3S.webp',
  'assets/cards/approved/royalgold/4C.webp',
  'assets/cards/approved/royalgold/4D.webp',
  'assets/cards/approved/royalgold/4H.webp',
  'assets/cards/approved/royalgold/4S.webp',
  'assets/cards/approved/royalgold/5C.webp',
  'assets/cards/approved/royalgold/5D.webp',
  'assets/cards/approved/royalgold/5H.webp',
  'assets/cards/approved/royalgold/5S.webp',
  'assets/cards/approved/royalgold/6C.webp',
  'assets/cards/approved/royalgold/6D.webp',
  'assets/cards/approved/royalgold/6H.webp',
  'assets/cards/approved/royalgold/6S.webp',
  'assets/cards/approved/royalgold/7C.webp',
  'assets/cards/approved/royalgold/7D.webp',
  'assets/cards/approved/royalgold/7H.webp',
  'assets/cards/approved/royalgold/7S.webp',
  'assets/cards/approved/royalgold/8C.webp',
  'assets/cards/approved/royalgold/8D.webp',
  'assets/cards/approved/royalgold/8H.webp',
  'assets/cards/approved/royalgold/8S.webp',
  'assets/cards/approved/royalgold/9C.webp',
  'assets/cards/approved/royalgold/9D.webp',
  'assets/cards/approved/royalgold/9H.webp',
  'assets/cards/approved/royalgold/9S.webp',
  'assets/cards/approved/royalgold/AC.webp',
  'assets/cards/approved/royalgold/AD.webp',
  'assets/cards/approved/royalgold/AH.webp',
  'assets/cards/approved/royalgold/AS.webp',
  'assets/cards/approved/royalgold/JC.webp',
  'assets/cards/approved/royalgold/JD.webp',
  'assets/cards/approved/royalgold/JH.webp',
  'assets/cards/approved/royalgold/JS.webp',
  'assets/cards/approved/royalgold/KC.webp',
  'assets/cards/approved/royalgold/KD.webp',
  'assets/cards/approved/royalgold/KH.webp',
  'assets/cards/approved/royalgold/KS.webp',
  'assets/cards/approved/royalgold/QC.webp',
  'assets/cards/approved/royalgold/QD.webp',
  'assets/cards/approved/royalgold/QH.webp',
  'assets/cards/approved/royalgold/QS.webp',
  'assets/sounds/cards/card-fan-2.wav',
  'assets/sounds/cards/card-place-1.wav',
  'assets/sounds/cards/card-place-2.wav',
  'assets/sounds/cards/card-place-3.wav',
  'assets/sounds/cards/card-place-4.wav',
  'assets/sounds/cards/card-shove-1.wav',
  'assets/sounds/cards/card-shove-2.wav',
  'assets/sounds/cards/card-shove-3.wav',
  'assets/sounds/cards/card-shove-4.wav',
  'assets/sounds/cards/card-shuffle.wav',
  'assets/sounds/cards/card-slide-1.wav',
  'assets/sounds/cards/card-slide-2.wav',
  'assets/sounds/cards/card-slide-3.wav',
  'assets/sounds/cards/card-slide-4.wav',
  'assets/sounds/cards/card-slide-5.wav',
  'assets/sounds/cards/card-slide-6.wav',
  'assets/sounds/cards/card-slide-7.wav',
  'assets/sounds/cards/card-slide-8.wav',
  'assets/table/mahogany_figured.webp',
  'game.html',
  'src/engine/cards.js',
  'src/engine/game.js',
  'src/engine/scoring.js',
  'src/ui/app.js',
  'src/ui/assets.js',
  'src/ui/controls.js',
  'src/ui/coronation.js',
  'src/ui/geometry.js',
  'src/ui/input.js',
  'src/ui/pick.js',
  'src/ui/renderer.js',
  'src/ui/royalgold_faces.js',
  'src/ui/saved_game.js',
  'src/ui/sound.js',
  'src/ui/table_layout.js'
]);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', webp: 'image/webp', png: 'image/png', wav: 'audio/wav' };
self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE)
  .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(caches.keys()
  .then((names) => Promise.all(names.filter((name) => name.startsWith('luxury-solitaire-') && name !== CACHE).map((name) => caches.delete(name))))
  .then(() => self.clients.claim())));
const kept = (wanted) => caches.match(wanted, { cacheName: CACHE, ignoreSearch: true });
// the key the lock page left on this device, or null
const storedKey = () => new Promise((done) => {
  const request = indexedDB.open('luxury-solitaire-lock', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('keys');
  request.onerror = () => done(null);
  request.onsuccess = () => {
    const db = request.result, read = db.transaction('keys').objectStore('keys').get('key');
    read.onsuccess = () => { db.close(); done(read.result || null); };
    read.onerror = () => { db.close(); done(null); };
  };
});
// a scrambled file, unscrambled; null without the right key
async function unlock(path) {
  const key = await storedKey();
  if (!key) return null;
  const file = (await kept(path)) || (await fetch(path));
  if (!file.ok) return null;
  const data = await file.arrayBuffer();
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12));
    return new Response(plain, { headers: { 'Content-Type': TYPES[path.split('.').pop()] } });
  } catch { return null; }
}
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url), home = new URL('./', self.location);
  if (url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length);
  // opening the page: the game if this device has the key, the lock page if not
  if (event.request.mode === 'navigate') event.respondWith(unlock('game.html').then((page) => page || kept('./')));
  else if (LOCKED.has(path)) event.respondWith(unlock(path).then((file) => file || new Response('locked', { status: 403 })));
  else event.respondWith(kept(event.request).then((file) => file || fetch(event.request)));
});