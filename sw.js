const CACHE_NAME = "sayc-bridge-suite-v9";
const PRECACHE_URLS = [
  "./",
  "./audrey_grant_planner.html",
  "./bergen_eval_trainer.html",
  "./bridge_bidding_traffic_lights.html",
  "./bridge_chat_lingo_guide.html",
  "./bridge_length_vs_shortness_points.html",
  "./bridge_negative_doubles_guide.html",
  "./bridge_nt_ladder_guide.html",
  "./bridge_opening_leads_guide.html",
  "./bridge_rebid_2d_vs_2nt_lesson.html",
  "./bridge_scoring_guide.html",
  "./bridge_traffic_lights_cheat_sheet.html",
  "./card_memory_trainer.html",
  "./competitive_bidding_trainer.html",
  "./declarer_play_trainer.html",
  "./defensive_signals_trainer.html",
  "./hcp_honour_trainer.html",
  "./index.html",
  "./negative_doubles_cheat_sheet.html",
  "./opening_lead_trainer.html",
  "./sayc_bidding_trainer.html",
  "./sayc_random_bidding_coach.html",
  "./t24826_bidding_trainer.html",
  "./t24902_bidding_trainer.html",
  "./traffic_light_exam.html",
  "./weak_spots_mastery_trainer.html",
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
