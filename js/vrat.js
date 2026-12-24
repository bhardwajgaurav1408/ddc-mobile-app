// Upcoming vrat and festival dates, calculated in the browser with the same Sun/Moon code as the Panchang.
// A rule is {t: tithi 0-29, m: Hindu month 0-11 or -1 for any, at: when the tithi must prevail, plus: extra days}.
// Dates can differ by a day from printed calendars because regions follow different rules. Check locally.
(function () {
  var IST = 19800000, DAY = 86400000;

  function tithiAt(p, ms) { return ms < p.tithiEnd ? p.tithi : (p.tithi + 1) % 30; }

  function checkTime(p, at) {
    var mid = Date.UTC(p.y, p.m - 1, p.d + 1, 0, 0) - IST; // civil midnight at the end of this day
    switch (at) {
      case "midday": return (p.sunrise + p.sunset) / 2;
      case "aparahna": return p.sunrise + (p.sunset - p.sunrise) * 0.65; // afternoon
      case "sunset": return p.sunset + 3600000;             // pradosh: just after sunset
      case "moonrise": return p.sunset + 10800000;          // about 3 hours after sunset
      case "midnight": return mid;
      default: return p.sunrise + 60000;                    // sunrise
    }
  }

  var memo = {};
  function dayInfo(ms) {
    var d = new Date(ms + IST), k = d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
    if (!memo[k]) memo[k] = window.Panchang.compute(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    return memo[k];
  }

  // Days (relative to t0) on which the rule's tithi prevails at time `at`, grouped into runs [{a, b}].
  function runsFor(rule, at, t0, days) {
    var hits = [], late = {};
    for (var i = -1; i <= days; i++) {
      var p = dayInfo(t0 + i * DAY), next = dayInfo(t0 + (i + 1) * DAY);
      var tt = checkTime(p, at);
      var monthOk = rule.m < 0 || (p.month === rule.m && !p.adhika);
      var hit = monthOk && tithiAt(p, tt) === rule.t;
      hits.push(hit);
      // the tithi began and ended between this day's check time and the next day's:
      // by day or at pradosh it belongs to this day; for moonrise-based vrats it belongs to the next day
      if (!hit && monthOk && tithiAt(p, tt) === (rule.t + 29) % 30 &&
          tithiAt(next, checkTime(next, at)) === (rule.t + 1) % 30) {
        if (at === "moonrise") late[hits.length] = true; else hits[hits.length - 1] = true;
      }
    }
    for (var q = 0; q < hits.length; q++) if (late[q]) hits[q] = true;
    var runs = [];
    for (var a = 0; a < hits.length; a++) {
      if (!hits[a]) continue;
      var b = a;
      while (b + 1 < hits.length && hits[b + 1]) b++;
      runs.push({ a: a - 1, b: b - 1, at: at }); // index 0 of hits is day -1
      a = b;
    }
    return runs;
  }

  // Returns [{ms, p, rule}] for the next `days` days starting at today (IST), sorted by date.
  function scan(rules, days, startMs) {
    var out = [];
    var base = startMs == null ? Date.now() : startMs;
    var t0 = Math.floor((base + IST) / DAY) * DAY - IST + 12 * 3600000; // today 12:00 IST
    rules.forEach(function (rule) {
      var runs = runsFor(rule, rule.at, t0, days);
      if (rule.alt) {
        // use the alternative check time only for occurrences the main check did not find
        runsFor(rule, rule.alt, t0, days).forEach(function (r) {
          var covered = runs.some(function (m) { return m.a <= r.b + 2 && m.b >= r.a - 2; });
          if (!covered) runs.push(r);
        });
      }
      runs.forEach(function (r) {
        var pick = r.a;
        if (rule.last) pick = r.b;
        else if (r.at === "sunset" || r.at === "moonrise") {
          // prefer the day on which the tithi is already running when the evening begins
          for (var k = r.a; k <= r.b; k++) {
            var pk = dayInfo(t0 + k * DAY);
            var start = r.at === "sunset" ? pk.sunset : pk.sunset + 7200000;
            if (tithiAt(pk, start) === rule.t) { pick = k; break; }
          }
        }
        var when = t0 + (pick + (rule.plus || 0)) * DAY;
        if (when >= t0) out.push({ ms: when, p: dayInfo(when), rule: rule });
      });
    });
    out.sort(function (a, b) { return a.ms - b.ms; });
    return out;
  }

  // ---------- Rendering ----------
  function L() { return window.LANG === "hi" ? 1 : 0; }
  function t(k, v) { return window.t ? window.t(k, v) : k; }

  function dateText(p) {
    var N = window.Panchang.names;
    return N.vara[p.weekday][L()] + ", " + p.d + " " + N.gmonth[p.m - 1][L()] + " " + p.y;
  }
  function hinduText(p, tithi) {
    var N = window.Panchang.names;
    var pak = tithi < 15 ? t("pan.shukla") : t("pan.krishna");
    return (p.adhika ? t("pan.adhik") + " " : "") + N.month[p.month][L()] + " " + pak + " " + window.Panchang.tithiName(tithi);
  }
  function inText(ms) {
    var todayIst = Math.floor((Date.now() + IST) / DAY), evIst = Math.floor((ms + IST) / DAY);
    var n = evIst - todayIst;
    if (n <= 0) return t("vrat.today");
    if (n === 1) return t("vrat.tomorrow");
    return t("vrat.in", { n: n });
  }

  function rowsFor(list, count) {
    var rules = [], meta = [];
    list.forEach(function (v) {
      v.rules.forEach(function (r) { var rr = {}; for (var k in r) rr[k] = r[k]; rr._v = v; rules.push(rr); });
    });
    return scan(rules, 400).slice(0, count);
  }

  function renderBox(box) {
    var data = window.VRATS || [];
    var slug = box.getAttribute("data-vrat");
    var all = box.getAttribute("data-all") === "1";
    var count = parseInt(box.getAttribute("data-count") || "6", 10);
    var list = all ? data : data.filter(function (v) { return v.slug === slug; });
    var ev = rowsFor(list, count);
    if (!ev.length) { box.innerHTML = "<p>" + esc(t("vrat.none")) + "</p>"; return; }
    var link = box.getAttribute("data-link") !== "0" && all;
    box.innerHTML = ev.map(function (e) {
      var v = e.rule._v, name = L() ? e.rule.hi : e.rule.en;
      var nm = link ? '<a href="' + v.slug + '.html">' + esc(name) + "</a>" : esc(name);
      return '<div class="vrow"><div class="vdate"><b>' + esc(dateText(e.p)) + "</b><span>" + esc(inText(e.ms)) +
        '</span></div><div class="vname"><b>' + nm + "</b><span>" + esc(hinduText(e.p, e.rule.t)) + "</span></div></div>";
    }).join("");
  }

  function renderAll() {
    if (!window.Panchang || !window.VRATS) return;
    var boxes = document.querySelectorAll(".vrat-dates");
    for (var i = 0; i < boxes.length; i++) renderBox(boxes[i]);
  }

  window.Vrat = { scan: scan, dayInfo: dayInfo, render: renderAll };
  document.addEventListener("DOMContentLoaded", renderAll);
  document.addEventListener("langchange", renderAll);
})();
