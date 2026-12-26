// "Myth or truth" card on the Today tab: one approved entry a day from the website's data/myths.json.
// Same rule as the website: only entries with "reviewed": true are shown. Saved copy used when offline.
(function () {
  var URL_ = "https://devotionalchants.in/data/myths.json";
  var STORE = "app_myths";
  var S = {
    en: { head: "Myth or truth", folk: "Folk belief", scr: "What scripture says", m: "Myth:", t: "Truth:", all: "See all myths →" },
    hi: { head: "मिथक या सच", folk: "लोक-मान्यता", scr: "शास्त्र क्या कहते हैं", m: "मान्यता:", t: "सच:", all: "सभी मिथक देखें →" }
  };
  var list = null;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function L() { return window.LANG === "hi" ? S.hi : S.en; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  function approved() { return (list || []).filter(function (m) { return m.reviewed === true; }); }

  function pickIndex(n) {
    var d = new Date();
    var day = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 0)) / 86400000);
    return (day + 14) % n;
  }

  function draw() {
    var box = document.getElementById("today-myth");
    var head = document.getElementById("today-myth-h");
    if (!box || !head) return;
    var items = approved();
    if (!items.length) { box.hidden = true; head.hidden = true; return; }
    var m = items[pickIndex(items.length)], hi = window.LANG === "hi", t = L();
    head.hidden = false; box.hidden = false;
    box.innerHTML = "";
    box.appendChild(el("p", "myth-kind", m.type === "scripture" ? t.scr : t.folk));
    box.appendChild(el("p", "myth-claim", t.m + " " + (hi ? m.myth.hi : m.myth.en)));
    box.appendChild(el("p", "myth-truth", t.t + " " + (hi ? m.truth.hi : m.truth.en)));
    box.appendChild(el("p", "myth-src", hi ? m.source.hi : m.source.en));
    var more = el("a", "myth-all", t.all);
    more.href = "https://devotionalchants.in/mythbusters.html";
    more.target = "_blank";
    more.rel = "noopener";
    box.appendChild(more);
    head.textContent = t.head;
  }

  function load() {
    try { var c = JSON.parse(store(STORE) || "null"); if (c && c.length) { list = c; draw(); } } catch (e) {}
    fetch(URL_, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { list = d; store(STORE, JSON.stringify(d)); draw(); })
      .catch(function () { /* keep the saved copy, or stay hidden */ });
  }

  document.addEventListener("langchange", draw);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load); else load();
})();
