// オフラインでも開けるようにするサービスワーカー
const CACHE = 'kakeibo-v36';
const FILES = ['./', './index.html', './manifest.webmanifest', './pig.webp', './pig-sad.webp', './pig-empty.webp', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png', './apple-touch-icon-jelly.png', './icon-jelly-192.png', './icon-jelly-512.png', './manifest-jelly.webmanifest',
  './fx/coin-gold.webp', './jl/cat-bag.webp', './jl/cat-bills.webp', './jl/cat-bolt.webp', './jl/cat-bolt2.webp', './jl/cat-cafe.webp', './jl/cat-card.webp', './jl/cat-cardstar.webp', './jl/cat-cosme.webp', './jl/cat-food.webp', './jl/cat-game.webp', './jl/cat-gift.webp', './jl/cat-grad.webp', './jl/cat-home.webp', './jl/cat-hospital.webp', './jl/cat-moneybag.webp', './jl/cat-moneybag2.webp', './jl/cat-paw.webp', './jl/cat-phone.webp', './jl/cat-pie.webp', './jl/cat-pouch.webp', './jl/cat-shirt.webp', './jl/cat-train.webp', './jl/cat-train2.webp', './jl/cat-water.webp', './jl/coin.webp', './jl/flame.webp', './jl/nav-book.webp', './jl/nav-gear.webp', './jl/nav-home.webp', './jl/nav-plus.webp', './jl/nav-wallet.webp', './jl/pig-face.webp', './px/cat-bag.webp', './px/cat-bag2.webp', './px/cat-bills.webp', './px/cat-bolt.webp', './px/cat-brief.webp', './px/cat-cafe.webp', './px/cat-card.webp', './px/cat-chart.webp', './px/cat-chest.webp', './px/cat-coins.webp', './px/cat-cosme.webp', './px/cat-dog.webp', './px/cat-envelope.webp', './px/cat-food.webp', './px/cat-game.webp', './px/cat-gears.webp', './px/cat-gift.webp', './px/cat-gift2.webp', './px/cat-grad.webp', './px/cat-handbill.webp', './px/cat-home.webp', './px/cat-hospital.webp', './px/cat-moneybag.webp', './px/cat-paw.webp', './px/cat-phone.webp', './px/cat-pig.webp', './px/cat-pigdrop.webp', './px/cat-pill.webp', './px/cat-shirt.webp', './px/cat-subsc.webp', './px/cat-train.webp', './px/cat-water.webp', './px/cat-yen.webp', './px/coin-a.webp', './px/coin-b.webp', './px/coin-yen.webp', './px/flame.webp', './px/heart.webp', './px/move.webp', './px/nav-book.webp', './px/nav-cal.webp', './px/nav-gear.webp', './px/nav-home.webp', './px/nav-move.webp', './px/nav-pig.webp', './px/nav-plus.webp', './px/nav-wallet.webp', './px/note-a.webp', './px/note-b.webp', './px/pig-cheer.webp', './px/pig-coin.webp', './px/pig-jump.webp', './px/pig-line.webp', './px/pig-normal.webp', './px/pig-sideL.webp', './px/pig-sideR.webp', './px/pig-sleep.webp', './px/pig-smile.webp', './px/pig-wink.webp', './px/sp-big.webp', './px/sp-blue.webp', './px/sp-gold.webp', './px/sp-gold2.webp', './px/sp-purple.webp', './fx/coin-silver.webp', './fx/coin-star.webp', './fx/flame.webp', './fx/heart-blue.webp', './fx/heart-pink.webp', './fx/heart-purple.webp', './fx/sp-pink.webp', './fx/sp-purple.webp', './fx/sp-rainbow.webp', './fx/sp-white.webp', './fx/star-blue.webp', './fx/star-mint.webp', './fx/star-pink.webp', './fx/star-purple.webp', './fx/star-yellow.webp'];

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
