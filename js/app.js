// Divine Devotional Chants app: tabs, jaap counter, mantra sheet, videos, install.
// Panchang and festival dates come from the website's own js (panchang.js, vrat.js).
(function () {
  "use strict";
  var SITE = "https://devotionalchants.in/";
  var VIDEOS_URL = SITE + "data/videos.json";
  var MANTRAS = window.MANTRAS || [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  window.esc = esc;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  // ---------- App strings (shared strings such as jaap.* and pan.* live in i18n.js) ----------
  var A = {
    en: {
      tagline: "Mantra · Jaap · Kirtan", "nav.today": "Today", "nav.jaap": "Jaap", "nav.mantras": "Mantras", "nav.watch": "Watch", "nav.more": "More",
      "today.mantra": "Today's Mantra", "today.next": "Coming up", "today.allfest": "Full festival calendar →",
      "g.morning": "🌅 Good morning. Start the day with a mantra.", "g.noon": "☀️ Namaste. Take a calm minute.", "g.eve": "🪔 Good evening. Time for sandhya.", "g.night": "🌙 Peaceful night. End the day with a chant.",
      "m.jaap": "📿 Start jaap", "m.listen": "▶ Listen", "m.share": "📤 Share", "m.page": "Read on website ↗", "m.meaning": "Meaning",
      search: "Search mantras…", "search.none": "No mantra found.",
      "vibe.on": "📳 Vibrate: on", "vibe.off": "📳 Vibrate: off", "wake.on": "☀️ Screen on: yes", "wake.off": "☀️ Screen on: no",
      "v.all": "All", "v.morning": "🌅 Morning Kirtan", "v.sleep": "🌙 Sleep & Calm", "v.empty": "No videos in this group yet.", "v.updated": "Updated from the channel · ", "v.fail": "Could not load videos. Check your internet and try again.", "v.watch": "Open on YouTube ↗",
      "install.h": "Install this app", "install.btn": "Install app", "install.ios": "On iPhone: tap the Share button in Safari, then “Add to Home Screen”.", "install.android": "Add it to your home screen for one-tap access, even offline.",
      "set.lang": "Language", "set.theme": "Theme", "theme.auto": "Auto", "theme.day": "Day", "theme.night": "Night",
      "more.fest": "Vrat & Festivals", "more.follow": "Follow us 🙏", "more.yt": "▶ Subscribe on YouTube", "more.site": "🌐 Open website",
      faith: "Shared in the spirit of faith and tradition. Not medical or professional advice.", copied: "Link copied", offline: "You are offline. Showing saved content."
    },
    hi: {
      tagline: "मंत्र · जाप · कीर्तन", "nav.today": "आज", "nav.jaap": "जाप", "nav.mantras": "मंत्र", "nav.watch": "देखें", "nav.more": "और",
      "today.mantra": "आज का मंत्र", "today.next": "आने वाले व्रत-त्योहार", "today.allfest": "पूरा कैलेंडर →",
      "g.morning": "🌅 सुप्रभात। दिन की शुरुआत मंत्र से कीजिए।", "g.noon": "☀️ नमस्ते। एक शांत पल अपने लिए निकालिए।", "g.eve": "🪔 शुभ संध्या। संध्या वंदन का समय।", "g.night": "🌙 शुभ रात्रि। दिन का अंत मंत्र के साथ।",
      "m.jaap": "📿 जाप शुरू करें", "m.listen": "▶ सुनें", "m.share": "📤 शेयर", "m.page": "वेबसाइट पर पढ़ें ↗", "m.meaning": "अर्थ",
      search: "मंत्र खोजें…", "search.none": "कोई मंत्र नहीं मिला।",
      "vibe.on": "📳 कंपन: चालू", "vibe.off": "📳 कंपन: बंद", "wake.on": "☀️ स्क्रीन चालू: हाँ", "wake.off": "☀️ स्क्रीन चालू: नहीं",
      "v.all": "सभी", "v.morning": "🌅 प्रभात कीर्तन", "v.sleep": "🌙 शांति और नींद", "v.empty": "इस समूह में अभी कोई वीडियो नहीं।", "v.updated": "चैनल से अपडेट · ", "v.fail": "वीडियो लोड नहीं हो सके। इंटरनेट जाँचिए।", "v.watch": "YouTube पर खोलें ↗",
      "install.h": "यह ऐप इंस्टॉल करें", "install.btn": "ऐप इंस्टॉल करें", "install.ios": "iPhone पर: Safari में Share बटन दबाइए, फिर “Add to Home Screen”।", "install.android": "होम स्क्रीन पर जोड़िए, एक टैप में खुलेगा, ऑफ़लाइन भी।",
      "set.lang": "भाषा", "set.theme": "थीम", "theme.auto": "ऑटो", "theme.day": "दिन", "theme.night": "रात",
      "more.fest": "व्रत और त्योहार", "more.follow": "हमसे जुड़िए 🙏", "more.yt": "▶ YouTube पर सब्सक्राइब करें", "more.site": "🌐 वेबसाइट खोलें",
      faith: "यह श्रद्धा और परंपरा की भावना से साझा किया गया है। चिकित्सा या पेशेवर सलाह नहीं।", copied: "लिंक कॉपी हुआ", offline: "आप ऑफ़लाइन हैं। सहेजी हुई सामग्री दिख रही है।"
    }
  };
  function a(k) { var d = A[window.LANG] || A.en; return d[k] != null ? d[k] : (A.en[k] != null ? A.en[k] : (window.t ? window.t(k) : k)); }
  function L() { return window.LANG === "hi" ? "hi" : "en"; }

  function applyStrings() {
    $$("[data-a]").forEach(function (el) { el.textContent = a(el.getAttribute("data-a")); });
    $$("[data-a-ph]").forEach(function (el) { el.setAttribute("placeholder", a(el.getAttribute("data-a-ph"))); });
    $$("#seg-lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.v === window.LANG); });
    $$("#seg-theme button").forEach(function (b) { b.classList.toggle("on", b.dataset.v === themeMode); });
    greet(); renderToday(); renderMantraList(); renderVideos(); jaapDraw(); installText();
    if (!sheet.hidden && sheetId) openSheet(sheetId, true);
  }

  var toastT;
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  // ---------- Theme ----------
  var themeMode = store("app_theme") || "auto";
  function applyTheme() {
    var dark = themeMode === "night" || (themeMode === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "night" : "day");
    $("#theme-color").setAttribute("content", dark ? "#130d17" : "#5a1a1a");
    $$("#seg-theme button").forEach(function (b) { b.classList.toggle("on", b.dataset.v === themeMode); });
  }
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  $("#seg-theme").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    themeMode = b.dataset.v; store("app_theme", themeMode); applyTheme();
  });
  $("#seg-lang").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (b) window.setLang(b.dataset.v);
  });

  // ---------- Tabs ----------
  var TABS = ["today", "jaap", "mantras", "watch", "more"];
  function showTab(name) {
    if (TABS.indexOf(name) < 0) name = "today";
    TABS.forEach(function (t) { $("#tab-" + t).hidden = t !== name; });
    $$("#tabbar button").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === name); });
    if (name === "watch") loadVideos();
    window.scrollTo(0, 0);
    if (location.hash.slice(1) !== name) history.replaceState(null, "", "#" + name);
  }
  $("#tabbar").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) showTab(b.dataset.tab); });
  document.addEventListener("click", function (e) { var g = e.target.closest("[data-goto]"); if (g) showTab(g.dataset.goto); });
  window.addEventListener("hashchange", function () { showTab(location.hash.slice(1)); });

  // ---------- Today ----------
  function greet() {
    var h = new Date().getHours();
    $("#greet").textContent = a(h < 5 ? "g.night" : h < 12 ? "g.morning" : h < 17 ? "g.noon" : h < 21 ? "g.eve" : "g.night");
  }
  function dayNumber() { var n = new Date(); return Math.floor(new Date(n.getFullYear(), n.getMonth(), n.getDate()) / 86400000); }
  function mantraById(id) { for (var i = 0; i < MANTRAS.length; i++) if (MANTRAS[i].id === id) return MANTRAS[i]; return null; }
  function mantraTitle(m) { return L() === "hi" ? m.hindi : m.name; }
  function meaning(m) { return L() === "hi" ? (m.meaning_hi || m.meaning) : m.meaning; }

  function mantraHTML(m, big) {
    return '<p class="m-name">' + esc(L() === "hi" ? m.name : m.hindi) + "</p>" +
      '<h3 class="m-deva" id="sheet-title">' + esc(m.deva) + "</h3>" +
      '<p class="m-roman">' + esc(m.roman) + "</p>" +
      '<p class="m-meaning"><b>' + esc(a("m.meaning")) + ":</b> " + esc(meaning(m)) + "</p>" +
      '<div id="m-player-' + esc(m.id) + '"></div>' +
      '<div class="m-actions">' +
        '<button class="btn gold" data-act="jaap" data-id="' + esc(m.id) + '" type="button">' + esc(a("m.jaap")) + "</button>" +
        (m.video ? '<button class="btn ghost" data-act="listen" data-id="' + esc(m.id) + '" type="button">' + esc(a("m.listen")) + "</button>" : "") +
        '<button class="btn ghost" data-act="share" data-id="' + esc(m.id) + '" type="button">' + esc(a("m.share")) + "</button>" +
        (m.page ? '<a class="btn ghost" target="_blank" rel="noopener" href="' + SITE + esc(m.page) + '.html">' + esc(a("m.page")) + "</a>" : "") +
      "</div>";
  }
  function renderToday() {
    if (!MANTRAS.length) return;
    var m = MANTRAS[dayNumber() % MANTRAS.length];
    $("#today-mantra").innerHTML = mantraHTML(m, true).replace(' id="sheet-title"', "");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var m = mantraById(b.dataset.id); if (!m) return;
    var act = b.dataset.act;
    if (act === "jaap") { jaap.mantra = m.id; jaapSave(); closeSheet(); jaapFillSelect(); jaapDraw(); showTab("jaap"); }
    if (act === "listen") {
      var box = document.getElementById("m-player-" + m.id) || b.closest("article,aside").querySelector('[id^="m-player-"]');
      if (box) box.innerHTML = '<div class="video">' + iframe(m.video) + "</div>";
    }
    if (act === "share") share("🙏 " + m.name + " | " + m.hindi + "\n" + (m.deva || "") + "\n\n" + SITE + (m.page ? m.page + ".html" : ""));
  });

  function iframe(id) {
    return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="YouTube video player"></iframe>';
  }
  function share(text) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); return; }
    if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { toast(a("copied")); }); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener");
  }

  // ---------- Mantras list + sheet ----------
  var sheet = $("#sheet"), sheetBg = $("#sheet-bg"), sheetId = null;
  function renderMantraList() {
    var q = ($("#search").value || "").trim().toLowerCase();
    var rows = MANTRAS.filter(function (m) {
      return !q || (m.name + " " + m.hindi + " " + m.roman + " " + m.deva).toLowerCase().indexOf(q) >= 0;
    });
    $("#mantra-list").innerHTML = rows.length ? rows.map(function (m) {
      return '<button class="item" type="button" data-open="' + esc(m.id) + '"><b>' + esc(mantraTitle(m)) + "</b><span>" + esc(L() === "hi" ? m.name : m.hindi) + "</span></button>";
    }).join("") : '<p class="empty">' + esc(a("search.none")) + "</p>";
  }
  $("#search").addEventListener("input", renderMantraList);
  document.addEventListener("click", function (e) { var o = e.target.closest("[data-open]"); if (o) openSheet(o.dataset.open); });
  function openSheet(id, keep) {
    var m = mantraById(id); if (!m) return;
    sheetId = id;
    $("#sheet-body").innerHTML = mantraHTML(m);
    sheet.hidden = false; sheetBg.hidden = false;
    if (!keep) sheet.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() { sheet.hidden = true; sheetBg.hidden = true; sheetId = null; $("#sheet-body").innerHTML = ""; document.body.style.overflow = ""; }
  $("#sheet-x").addEventListener("click", closeSheet);
  sheetBg.addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) closeSheet(); });

  // ---------- Jaap counter ----------
  var GOAL = 108, KEY = "jaap_v1", CIRC = 2 * Math.PI * 100;
  function todayKey() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function jaapLoad() {
    try {
      var s = JSON.parse(store(KEY) || "null");
      if (s) {
        if (s.date === todayKey()) { s.wake = !!s.wake; return s; }
        return { date: todayKey(), count: 0, rounds: 0, mantra: s.mantra, vibrate: s.vibrate !== false, wake: !!s.wake };
      }
    } catch (e) {}
    return { date: todayKey(), count: 0, rounds: 0, mantra: MANTRAS[0] ? MANTRAS[0].id : "", vibrate: true, wake: false };
  }
  var jaap = jaapLoad(), last = null, wakeLock = null;
  function jaapSave() { store(KEY, JSON.stringify(jaap)); }
  function jaapFillSelect() {
    var sel = $("#jaap-select");
    sel.innerHTML = MANTRAS.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(mantraTitle(m)) + "</option>"; }).join("");
    sel.value = jaap.mantra;
  }
  function jaapDraw() {
    var m = mantraById(jaap.mantra) || MANTRAS[0];
    if (!m) return;
    $("#jaap-select").value = m.id;
    // option labels follow the language
    $$("#jaap-select option").forEach(function (o) { var mm = mantraById(o.value); if (mm) o.textContent = mantraTitle(mm); });
    $("#jaap-line").textContent = m.deva.split("\n")[0];
    $("#count").textContent = jaap.count;
    $("#rounds").textContent = jaap.rounds;
    $("#total").textContent = jaap.rounds * GOAL + jaap.count;
    $("#ring-fg").style.strokeDashoffset = CIRC * (1 - jaap.count / GOAL);
    $("#vibe").textContent = a(jaap.vibrate ? "vibe.on" : "vibe.off");
    $("#wake").textContent = a(jaap.wake ? "wake.on" : "wake.off");
    $("#vibe").hidden = !(navigator.vibrate && /Android/i.test(navigator.userAgent));
    $("#wake").hidden = !("wakeLock" in navigator);
  }
  function buzz(p) { if (jaap.vibrate && navigator.vibrate) navigator.vibrate(p); }
  $("#tap").addEventListener("click", function () {
    last = { count: jaap.count, rounds: jaap.rounds };
    jaap.count++;
    var done = false;
    if (jaap.count >= GOAL) { jaap.count = 0; jaap.rounds++; done = true; }
    $("#mala-done").hidden = !done;
    buzz(done ? [120, 60, 220] : 18);
    jaapSave(); jaapDraw();
  });
  $("#undo").addEventListener("click", function () {
    if (!last) return; jaap.count = last.count; jaap.rounds = last.rounds; last = null;
    $("#mala-done").hidden = true; jaapSave(); jaapDraw();
  });
  $("#reset").addEventListener("click", function () {
    if (!confirm(window.t("jaap.confirm"))) return;
    jaap.count = 0; jaap.rounds = 0; last = null; $("#mala-done").hidden = true; jaapSave(); jaapDraw();
  });
  $("#jaap-select").addEventListener("change", function (e) { jaap.mantra = e.target.value; jaapSave(); jaapDraw(); });
  $("#vibe").addEventListener("click", function () { jaap.vibrate = !jaap.vibrate; jaapSave(); jaapDraw(); buzz(30); });
  $("#share-jaap").addEventListener("click", function () {
    var m = mantraById(jaap.mantra) || {};
    share(window.t("jaap.shareMsg", { mantra: mantraTitle(m), malas: jaap.rounds, total: jaap.rounds * GOAL + jaap.count, url: SITE }));
  });
  function wakeSet(on) {
    if (!("wakeLock" in navigator)) return;
    if (on) navigator.wakeLock.request("screen").then(function (l) { wakeLock = l; }).catch(function () {});
    else if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
  }
  $("#wake").addEventListener("click", function () { jaap.wake = !jaap.wake; jaapSave(); jaapDraw(); wakeSet(jaap.wake && !$("#tab-jaap").hidden); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && jaap.wake && !$("#tab-jaap").hidden) wakeSet(true); });
  $("#tabbar").addEventListener("click", function () { wakeSet(jaap.wake && !$("#tab-jaap").hidden); });

  // ---------- Videos ----------
  var videos = null, filter = "all", videosAt = "";
  var MORNING = /morning|prabhat|प्रभात|सुबह|जागो/i, SLEEP = /sleep|night|lullaby|calm|meditation|रात्रि|सो जा|नींद|ध्यान/i;
  function cat(v) { return MORNING.test(v.title) ? "morning" : SLEEP.test(v.title) ? "sleep" : "other"; }
  function loadVideos() {
    if (videos) return;
    try { var c = JSON.parse(store("app_videos") || "null"); if (c && c.items) { videos = c.items; videosAt = c.updated || ""; renderVideos(); } } catch (e) {}
    fetch(VIDEOS_URL, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      videos = d.items || []; videosAt = d.updated || "";
      store("app_videos", JSON.stringify({ items: videos, updated: videosAt }));
      renderVideos();
    }).catch(function () {
      if (!videos) { $("#video-grid").innerHTML = '<p class="empty">' + esc(a("v.fail")) + "</p>"; }
      else toast(a("offline"));
    });
  }
  function renderVideos() {
    var chips = ["all", "morning", "sleep"];
    $("#chips").innerHTML = chips.map(function (k) {
      return '<button type="button" class="chip' + (k === filter ? " on" : "") + '" data-filter="' + k + '">' + esc(a("v." + k)) + "</button>";
    }).join("");
    if (!videos) return;
    $("#videos-updated").textContent = videosAt ? a("v.updated") + videosAt.split(" ")[0] : "";
    var rows = videos.filter(function (v) { return filter === "all" || cat(v) === filter; });
    $("#video-grid").innerHTML = rows.length ? rows.map(function (v) {
      return '<div class="video"><button class="thumb" type="button" data-vid="' + esc(v.id) + '" aria-label="Play">' +
        '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg"><span class="play">▶</span></button>' +
        '<div class="vt"><b>' + esc(v.title) + "</b><small>" + esc(v.published || "") + ' · <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + '">' + esc(a("v.watch")) + "</a></small></div></div>";
    }).join("") : '<p class="empty">' + esc(a("v.empty")) + "</p>";
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-filter]"); if (c) { filter = c.dataset.filter; renderVideos(); return; }
    var t = e.target.closest("[data-vid]"); if (t) t.outerHTML = iframe(t.dataset.vid);
  });

  // ---------- Install ----------
  var deferred = null;
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function installText() {
    var card = $("#install-card");
    if (standalone) { card.hidden = true; return; }
    card.hidden = false;
    $("#install-p").textContent = a(isIOS ? "install.ios" : "install.android");
    $("#install-btn").hidden = !deferred;
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; installText(); });
  window.addEventListener("appinstalled", function () { deferred = null; standalone = true; installText(); });
  $("#install-btn").addEventListener("click", function () {
    if (!deferred) return; deferred.prompt(); deferred.userChoice.finally(function () { deferred = null; installText(); });
  });

  // ---------- Boot ----------
  document.addEventListener("langchange", applyStrings);
  window.addEventListener("offline", function () { toast(a("offline")); });
  applyTheme();
  jaapFillSelect();
  document.addEventListener("DOMContentLoaded", function () {}); // i18n.js and vrat.js also hook this
  function boot() { applyStrings(); showTab(location.hash.slice(1) || "today"); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 0); });
  else boot();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
