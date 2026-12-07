const CACHE_NAME = "sayc-bridge-suite-v2";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./audrey_grant_planner.html",
  "./opening_lead_trainer.html",
  "./declarer_play_trainer.html",
  "./competitive_bidding_trainer.html",
  "./bergen_eval_trainer.html",
  "./sayc_random_bidding_coach.html",
  "./traffic_light_exam.html",
  "./card_memory_trainer.html",
  "./bridge_scoring_guide.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
