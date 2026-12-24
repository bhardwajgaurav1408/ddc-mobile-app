// Daily Panchang, calculated in the browser from the positions of the Sun and Moon.
// No server, no API, no cost. Place: New Delhi (Delhi NCR). Times are Indian Standard Time.
// Method: Meeus-style low-precision Sun and Moon positions, Lahiri ayanamsa, Panchang at local sunrise.
// Expect agreement with printed Panchangs to within a few minutes. For rituals, check with your pandit.
(function () {
  var RAD = Math.PI / 180;
  var LAT = 28.6139, LON = 77.209; // New Delhi (Noida is within about a minute)
  var IST = 19800000;              // +05:30 in ms

  function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }
  function sin(d) { return Math.sin(d * RAD); }
  function cos(d) { return Math.cos(d * RAD); }
  function jdOf(ms) { return ms / 86400000 + 2440587.5; }
  function msOf(jd) { return (jd - 2440587.5) * 86400000; }

  // ---------- Sun and Moon ----------
  var DELTA_T = 69.3 / 86400; // TT minus UT, in days (about 69 seconds in 2026)

  function sunLon(jd) {
    jd += DELTA_T;
    var T = (jd - 2451545) / 36525;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) +
            (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    var om = 125.04 - 1934.136 * T;
    return norm(L0 + C - 0.00569 - 0.00478 * sin(om));
  }

  // [D, M, M', F, coefficient in millionths of a degree]
  var MOON = [
    [0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],
    [0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],
    [0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],
    [0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],
    [2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],
    [4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],
    [1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],
    [2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],
    [2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],
    [2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487]
  ];

  function moonLon(jd) {
    jd += DELTA_T;
    var T = (jd - 2451545) / 36525;
    var Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
    var D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
    var M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
    var Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
    var F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T;
    var E = 1 - 0.002516 * T - 0.0000074 * T * T;
    var s = 0;
    for (var i = 0; i < MOON.length; i++) {
      var r = MOON[i], c = r[4], am = Math.abs(r[1]);
      if (am === 1) c *= E; else if (am === 2) c *= E * E;
      s += c * sin(r[0] * D + r[1] * M + r[2] * Mp + r[3] * F);
    }
    s += 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(Lp - F) + 318 * sin(53.09 + 479264.29 * T);
    return norm(Lp + s / 1e6 - 0.00478 * sin(125.04 - 1934.136 * T)); // minus nutation, as for the Sun
  }

  // Lahiri (Chitrapaksha) ayanamsa
  function ayanamsa(jd) { return 23.85306 + 1.39694 * ((jd - 2451545) / 36525); }

  // ---------- Sunrise and sunset ----------
  function sunTimes(y, m, d) {
    var noonIst = Date.UTC(y, m - 1, d, 12) - IST;      // 12:00 IST as a UTC instant
    var jd = jdOf(noonIst);
    var T = (jd - 2451545) / 36525;
    var lam = sunLon(jd);
    var eps = 23.4393 - 0.013 * T;
    var dec = Math.asin(sin(eps) * sin(lam)) / RAD;
    var ra = norm(Math.atan2(cos(eps) * sin(lam), cos(lam)) / RAD);
    var L0 = norm(280.46646 + 36000.76983 * T);
    var eot = 4 * (((L0 - 0.0057183 - ra + 540) % 360) - 180);        // minutes
    var noonUT = 12 - LON / 15 - eot / 60;                            // hours
    var cosH = (sin(-0.833) - sin(LAT) * sin(dec)) / (cos(LAT) * cos(dec));
    var H = Math.acos(Math.max(-1, Math.min(1, cosH))) / RAD / 15;    // hours
    var base = Date.UTC(y, m - 1, d);
    return { rise: base + (noonUT - H) * 3600000, set: base + (noonUT + H) * 3600000 };
  }

  // ---------- Panchang elements ----------
  var STEP27 = 360 / 27;
  function dAngle(jd) { return norm(moonLon(jd) - sunLon(jd)); }
  function nakAngle(jd) { return norm(moonLon(jd) - ayanamsa(jd)); }
  function yogAngle(jd) { return norm(norm(sunLon(jd) - ayanamsa(jd)) + nakAngle(jd)); }

  // When does fn() next cross the next multiple of "step"? Returns a Julian day.
  function nextBoundary(jd0, fn, step) {
    var v0 = fn(jd0);
    var need = (Math.floor(v0 / step) + 1) * step - v0;
    function prog(j) { return norm(fn(j) - v0); }
    var hour = 1 / 24, a = jd0, b = jd0;
    for (var i = 1; i <= 72; i++) {
      b = jd0 + i * hour;
      if (prog(b) >= need && prog(b) < 180) break;
      a = b;
    }
    for (var k = 0; k < 40; k++) {
      var mid = (a + b) / 2;
      if (prog(mid) >= need && prog(mid) < 180) b = mid; else a = mid;
    }
    return (a + b) / 2;
  }

  function newMoonNear(jd) {
    for (var i = 0; i < 8; i++) {
      var dd = ((dAngle(jd) + 180) % 360) - 180;
      jd -= dd / 12.19;
    }
    return jd;
  }

  function sunRashi(jd) { return Math.floor(norm(sunLon(jd) - ayanamsa(jd)) / 30); }

  // y, m (1-12), d: a calendar date in India.
  function compute(y, m, d) {
    var st = sunTimes(y, m, d);
    var jd = jdOf(st.rise);
    var dA = dAngle(jd);
    var tithiIdx = Math.floor(dA / 12);
    var karIdx = Math.floor(dA / 6);
    var nakIdx = Math.floor(nakAngle(jd) / STEP27);
    var yogIdx = Math.floor(yogAngle(jd) / STEP27);

    // Hindu month (amanta from the new moon before today; shown purnimanta, as in North India)
    var nm1 = newMoonNear(jd - dA / 12.19);
    var nm2 = newMoonNear(nm1 + 29.53);
    var r1 = sunRashi(nm1), r2 = sunRashi(nm2);
    var amanta = (r1 + 1) % 12;                 // 0 = Chaitra
    var adhika = r1 === r2;
    var krishna = tithiIdx >= 15;
    // North India names the dark half after the next month, except inside an extra (Adhik) month.
    var month = (krishna && !adhika) ? (amanta + 1) % 12 : amanta;

    var vs = (m >= 5) ? y + 57 : (amanta >= 9 ? y + 56 : y + 57);

    var weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    var dayLen = st.set - st.rise;
    var rahuPart = [8, 2, 7, 5, 6, 4, 3][weekday];

    return {
      y: y, m: m, d: d, weekday: weekday,
      sunrise: st.rise, sunset: st.set,
      tithi: tithiIdx, tithiEnd: msOf(nextBoundary(jd, dAngle, 12)),
      nakshatra: nakIdx, nakEnd: msOf(nextBoundary(jd, nakAngle, STEP27)),
      yoga: yogIdx, yogaEnd: msOf(nextBoundary(jd, yogAngle, STEP27)),
      karana: karIdx, karanaEnd: msOf(nextBoundary(jd, dAngle, 6)),
      month: month, adhika: adhika, vikram: vs,
      rahu: [st.rise + (rahuPart - 1) * dayLen / 8, st.rise + rahuPart * dayLen / 8],
      abhijit: [st.rise + 7 * dayLen / 15, st.rise + 8 * dayLen / 15]
    };
  }

  // ---------- Names ----------
  var N = {
    tithi: [
      ["Pratipada", "प्रतिपदा"], ["Dwitiya", "द्वितीया"], ["Tritiya", "तृतीया"], ["Chaturthi", "चतुर्थी"],
      ["Panchami", "पंचमी"], ["Shashthi", "षष्ठी"], ["Saptami", "सप्तमी"], ["Ashtami", "अष्टमी"],
      ["Navami", "नवमी"], ["Dashami", "दशमी"], ["Ekadashi", "एकादशी"], ["Dwadashi", "द्वादशी"],
      ["Trayodashi", "त्रयोदशी"], ["Chaturdashi", "चतुर्दशी"]
    ],
    purnima: ["Purnima", "पूर्णिमा"], amavasya: ["Amavasya", "अमावस्या"],
    nak: [
      ["Ashwini", "अश्विनी"], ["Bharani", "भरणी"], ["Krittika", "कृत्तिका"], ["Rohini", "रोहिणी"],
      ["Mrigashira", "मृगशिरा"], ["Ardra", "आर्द्रा"], ["Punarvasu", "पुनर्वसु"], ["Pushya", "पुष्य"],
      ["Ashlesha", "आश्लेषा"], ["Magha", "मघा"], ["Purva Phalguni", "पूर्वा फाल्गुनी"],
      ["Uttara Phalguni", "उत्तरा फाल्गुनी"], ["Hasta", "हस्त"], ["Chitra", "चित्रा"], ["Swati", "स्वाति"],
      ["Vishakha", "विशाखा"], ["Anuradha", "अनुराधा"], ["Jyeshtha", "ज्येष्ठा"], ["Mula", "मूल"],
      ["Purva Ashadha", "पूर्वाषाढ़ा"], ["Uttara Ashadha", "उत्तराषाढ़ा"], ["Shravana", "श्रवण"],
      ["Dhanishta", "धनिष्ठा"], ["Shatabhisha", "शतभिषा"], ["Purva Bhadrapada", "पूर्वाभाद्रपद"],
      ["Uttara Bhadrapada", "उत्तराभाद्रपद"], ["Revati", "रेवती"]
    ],
    yoga: [
      ["Vishkambha", "विष्कुम्भ"], ["Priti", "प्रीति"], ["Ayushman", "आयुष्मान"], ["Saubhagya", "सौभाग्य"],
      ["Shobhana", "शोभन"], ["Atiganda", "अतिगण्ड"], ["Sukarma", "सुकर्मा"], ["Dhriti", "धृति"],
      ["Shula", "शूल"], ["Ganda", "गण्ड"], ["Vriddhi", "वृद्धि"], ["Dhruva", "ध्रुव"],
      ["Vyaghata", "व्याघात"], ["Harshana", "हर्षण"], ["Vajra", "वज्र"], ["Siddhi", "सिद्धि"],
      ["Vyatipata", "व्यतीपात"], ["Variyana", "वरीयान"], ["Parigha", "परिघ"], ["Shiva", "शिव"],
      ["Siddha", "सिद्ध"], ["Sadhya", "साध्य"], ["Shubha", "शुभ"], ["Shukla", "शुक्ल"],
      ["Brahma", "ब्रह्म"], ["Indra", "इन्द्र"], ["Vaidhriti", "वैधृति"]
    ],
    karana: [
      ["Bava", "बव"], ["Balava", "बालव"], ["Kaulava", "कौलव"], ["Taitila", "तैतिल"], ["Gara", "गर"],
      ["Vanija", "वणिज"], ["Vishti (Bhadra)", "विष्टि (भद्रा)"], ["Shakuni", "शकुनि"],
      ["Chatushpada", "चतुष्पाद"], ["Naga", "नाग"], ["Kimstughna", "किंस्तुघ्न"]
    ],
    month: [
      ["Chaitra", "चैत्र"], ["Vaishakha", "वैशाख"], ["Jyeshtha", "ज्येष्ठ"], ["Ashadha", "आषाढ़"],
      ["Shravana", "श्रावण"], ["Bhadrapada", "भाद्रपद"], ["Ashwin", "आश्विन"], ["Kartika", "कार्तिक"],
      ["Margashirsha", "मार्गशीर्ष"], ["Pausha", "पौष"], ["Magha", "माघ"], ["Phalguna", "फाल्गुन"]
    ],
    vara: [
      ["Sunday", "रविवार"], ["Monday", "सोमवार"], ["Tuesday", "मंगलवार"], ["Wednesday", "बुधवार"],
      ["Thursday", "गुरुवार"], ["Friday", "शुक्रवार"], ["Saturday", "शनिवार"]
    ],
    gmonth: [
      ["January", "जनवरी"], ["February", "फ़रवरी"], ["March", "मार्च"], ["April", "अप्रैल"],
      ["May", "मई"], ["June", "जून"], ["July", "जुलाई"], ["August", "अगस्त"],
      ["September", "सितंबर"], ["October", "अक्टूबर"], ["November", "नवंबर"], ["December", "दिसंबर"]
    ]
  };

  function L() { return window.LANG === "hi" ? 1 : 0; }
  function nm(pair) { return pair[L()]; }

  function tithiName(idx) {
    var n = idx % 15;                     // 0..14
    if (n === 14) return nm(idx < 15 ? N.purnima : N.amavasya);
    return nm(N.tithi[n]);
  }

  function karanaName(k) {
    if (k === 0) return nm(N.karana[10]);
    if (k >= 57) return nm(N.karana[7 + (k - 57)]);
    return nm(N.karana[(k - 1) % 7]);
  }

  // ---------- Formatting ----------
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clock(ms) {
    var d = new Date(ms + IST), h = d.getUTCHours(), mi = d.getUTCMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    return h + ":" + pad(mi) + " " + ap;
  }
  function dayOf(ms) { var d = new Date(ms + IST); return d.getUTCDate(); }
  function till(ms, p) {
    var txt = clock(ms);
    if (dayOf(ms) !== p.d) {
      var d = new Date(ms + IST);
      txt += ", " + d.getUTCDate() + " " + nm(N.gmonth[d.getUTCMonth()]).slice(0, 3);
    }
    return window.t("pan.till", { time: txt });
  }

  function istToday() {
    var d = new Date(Date.now() + IST);
    return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
  }

  // ---------- Page ----------
  var cache = null;
  function today() {
    var t = istToday();
    if (!cache || cache.d !== t[2] || cache.m !== t[1]) cache = compute(t[0], t[1], t[2]);
    return cache;
  }

  function dateText(p) {
    return nm(N.vara[p.weekday]) + ", " + p.d + " " + nm(N.gmonth[p.m - 1]) + " " + p.y;
  }

  function hinduDate(p) {
    var pak = p.tithi < 15 ? window.t("pan.shukla") : window.t("pan.krishna");
    return (p.adhika ? window.t("pan.adhik") + " " : "") + nm(N.month[p.month]) + " " + pak + " " + tithiName(p.tithi);
  }

  function item(icon, label, value, sub) {
    return '<div class="pitem"><span class="plabel">' + icon + " " + esc(label) + "</span>" +
      '<b class="pvalue">' + esc(value) + "</b>" +
      (sub ? '<span class="psub">' + esc(sub) + "</span>" : "") + "</div>";
  }

  function range(a) { return clock(a[0]) + " – " + clock(a[1]); }

  function render() {
    var pill = document.getElementById("date-pill");
    var box = document.getElementById("panchang-box");
    if (!pill && !box) return;
    var p;
    try { p = today(); } catch (e) { return; }

    if (pill) {
      pill.innerHTML = "📅 " + esc(dateText(p)) + " · " + esc(hinduDate(p));
    }
    if (!box) return;

    var t = window.t;
    box.innerHTML =
      '<div class="pan-head"><b>' + esc(dateText(p)) + "</b>" +
        "<span>" + esc(hinduDate(p)) + " · " + esc(t("pan.vikram", { y: p.vikram })) + "</span></div>" +
      '<div class="pgrid">' +
        item("🌙", t("pan.tithi"), tithiName(p.tithi), till(p.tithiEnd, p)) +
        item("⭐", t("pan.nakshatra"), nm(N.nak[p.nakshatra]), till(p.nakEnd, p)) +
        item("🔆", t("pan.yoga"), nm(N.yoga[p.yoga]), till(p.yogaEnd, p)) +
        item("🕉️", t("pan.karana"), karanaName(p.karana), till(p.karanaEnd, p)) +
        item("🌅", t("pan.sunrise"), clock(p.sunrise)) +
        item("🌇", t("pan.sunset"), clock(p.sunset)) +
        item("⚠️", t("pan.rahu"), range(p.rahu)) +
        item("✨", t("pan.abhijit"), range(p.abhijit)) +
      "</div>" +
      '<p class="pnote">' + esc(t("pan.note")) + "</p>";
  }

  window.Panchang = { compute: compute, sunLon: sunLon, moonLon: moonLon, names: N, tithiName: tithiName, karanaName: karanaName };

  document.addEventListener("DOMContentLoaded", render);
  document.addEventListener("langchange", render);
})();
