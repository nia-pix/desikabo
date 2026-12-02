// オフラインでも開けるようにするサービスワーカー
const CACHE = 'kakeibo-v27';
const FILES = ['./', './index.html', './manifest.webmanifest', './pig.webp', './pig-sad.webp', './pig-empty.webp', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png',
  './fx/coin-gold.webp', './px/cat-cafe.webp', './px/cat-card.webp', './px/cat-food.webp', './px/cat-home.webp', './px/coin-a.webp', './px/coin-b.webp', './px/flame.webp', './px/heart.webp', './px/nav-book.webp', './px/nav-cal.webp', './px/nav-gear.webp', './px/nav-home.webp', './px/nav-move.webp', './px/nav-pig.webp', './px/nav-plus.webp', './px/nav-wallet.webp', './px/note-a.webp', './px/note-b.webp', './px/pig-cheer.webp', './px/pig-coin.webp', './px/pig-jump.webp', './px/pig-line.webp', './px/pig-normal.webp', './px/pig-sideL.webp', './px/pig-sideR.webp', './px/pig-sleep.webp', './px/pig-smile.webp', './px/pig-wink.webp', './px/sp-big.webp', './px/sp-blue.webp', './px/sp-gold.webp', './px/sp-gold2.webp', './px/sp-purple.webp', './fx/coin-silver.webp', './fx/coin-star.webp', './fx/flame.webp', './fx/heart-blue.webp', './fx/heart-pink.webp', './fx/heart-purple.webp', './fx/sp-pink.webp', './fx/sp-purple.webp', './fx/sp-rainbow.webp', './fx/sp-white.webp', './fx/star-blue.webp', './fx/star-mint.webp', './fx/star-pink.webp', './fx/star-purple.webp', './fx/star-yellow.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ネット優先・つながらない時はキャッシュ（アプリ更新がすぐ反映されるように）
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && (res.type === 'basic' || res.type === 'cors')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
