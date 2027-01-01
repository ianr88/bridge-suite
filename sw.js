const CACHE_NAME = "sayc-bridge-suite-v25";
const PRECACHE_URLS = [
  "./",
  "./audrey_grant_planner.html",
  "./bergen_eval_trainer.html",
  "./bidding_mastery_v2_trainer.html",
  "./bridge_bidding_traffic_lights.html",
  "./bridge_chat_lingo_guide.html",
  "./bridge_delaying_trumps_lesson.html",
  "./bridge_four_suit_transfers_stayman_guide.html",
  "./bridge_length_vs_shortness_points.html",
  "./bridge_mistake_playbook_guide.html",
  "./bridge_negative_doubles_guide.html",
  "./bridge_nt_ladder_guide.html",
  "./bridge_opening_leads_guide.html",
  "./bridge_rebid_2d_vs_2nt_lesson.html",
  "./bridge_scoring_guide.html",
  "./bridge_traffic_lights_cheat_sheet.html",
  "./bridge_trump_control_lesson.html",
  "./card_memory_trainer.html",
  "./card_play_simulator.html",
  "./card_play_simulator_v2.html",
  "./competitive_bidding_trainer.html",
  "./declarer_play_trainer.html",
  "./defensive_patience_trainer.html",
  "./defensive_signals_trainer.html",
  "./hcp_honour_trainer.html",
  "./index.html",
  "./negative_doubles_cheat_sheet.html",
  "./opening_lead_trainer.html",
  "./played_card_recall_gym.html",
  "./sayc_bidding_trainer.html",
  "./sayc_random_bidding_coach.html",
  "./study_plan_tracker.html",
  "./t24826_bidding_trainer.html",
  "./t24902_bidding_trainer.html",
  "./traffic_light_exam.html",
  "./trump_control_practice_studio.html",
  "./weak_spots_mastery_trainer.html",
  "./zero_board_buster_trainer.html",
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
  const req = event.request;
  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html") || req.url.endsWith(".html");
  if (isHTML) {
    // Network-First for HTML so fresh GitHub Pages updates appear immediately, falling back to cache offline
    event.respondWith(
      fetch(req).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return resp;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(c => c || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(req).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
