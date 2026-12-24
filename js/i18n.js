// Language switch (English / हिन्दी). The choice is saved on this device only.
// Static text: put data-i18n="key" (plain text) or data-i18n-html="key" (text with links) on an element.
// Scripts: use window.t("key") and listen for the "langchange" event to redraw.
(function () {
  var DICT = {
    en: {
      "nav.home": "Home", "nav.jaap": "Jaap Counter", "nav.mantras": "Mantras",
      "theme.day": "☀️ Day", "theme.night": "🌙 Night", "theme.auto": "🌗 Auto", "wx.rise": "Sunrise", "wx.set": "Sunset", "wx.city": "New Delhi", "wx.now": "now",
      "lang.btn": "हिन्दी", "lang.title": "भाषा बदलें: हिन्दी",

      "hero.h1": "One mantra a day, peace for the mind",
      "hero.p": "Daily mantra, a simple jaap counter, mantra meanings, and soulful kirtan. Take a calm minute for yourself.",
      "hero.btn1": "Today's mantra 🌅", "hero.btn2": "Start jaap 📿",

      "pan.h": "Today's Panchang", "pan.sub": "For New Delhi (Delhi NCR) · Indian Standard Time",
      "pan.till": "till {time}", "pan.shukla": "Shukla Paksha", "pan.krishna": "Krishna Paksha", "pan.adhik": "Adhik",
      "pan.vikram": "Vikram Samvat {y}",
      "pan.tithi": "Tithi", "pan.nakshatra": "Nakshatra", "pan.yoga": "Yoga", "pan.karana": "Karana",
      "pan.sunrise": "Sunrise", "pan.sunset": "Sunset", "pan.rahu": "Rahu Kaal", "pan.abhijit": "Abhijit Muhurat",
      "pan.note": "Calculated for New Delhi at sunrise. Times can differ by a few minutes from printed Panchangs. For pujas and muhurat, please confirm with your pandit.",

      "today.h": "Today's Mantra", "today.sub": "A new one each day. Press play, close your eyes, and listen.",
      "today.loading": "Loading today's mantra…", "today.label": "Today's mantra",
      "today.text": "Take a quiet minute. Sit comfortably, breathe slowly, and listen or chant along.",
      "today.count": "📿 Count your jaap", "today.yt": "Open on YouTube ↗",
      "today.none": "No videos yet. Check back soon.",
      "today.fail": "Videos could not load. Please visit our <a href=\"{url}\">YouTube channel</a>.",

      "explore.h": "Explore", "explore.sub": "Simple tools and pages for your daily practice.",
      "tile.jaap": "Jaap Counter", "tile.jaap.p": "Tap to count 108. Rounds are saved on your phone.",
      "tile.mantras": "Mantras & Meanings", "tile.mantras.p": "Devanagari text, Roman reading and a simple meaning.",
      "tile.sleep": "Sleep & Calm", "tile.sleep.p": "Night prayers and soft mantras for rest.",
      "tile.morning": "Morning Kirtan", "tile.morning.p": "Start your day with bhajans and mantra mala.",

      "latest.h": "Latest Videos", "latest.updated": "Updated automatically from the channel · ",
      "chip.all": "All", "chip.morning": "🌅 Morning Kirtan", "chip.sleep": "🌙 Sleep & Calm",
      "chip.aria": "Filter videos", "video.empty": "No videos in this group yet. New ones appear here automatically.",
      "video.watch": "Watch on YouTube ↗", "video.play": "Play: {title}",

      "signup.h": "New mantra straight to your inbox 📬",
      "signup.sub": "A short note when a new video or mantra goes live. No spam. Leave anytime.",
      "signup.email": "Email address", "signup.ph": "your@email.com", "signup.btn": "Notify me 🔔",
      "signup.consent": "I agree to receive emails from Divine Devotional Chants. Read the <a href=\"privacy.html\">privacy page</a>.",
      "signup.bad": "Please enter a valid email address.",
      "signup.noconsent": "Please tick the box to agree to receive emails.",
      "signup.soon": "Signup is opening soon. Please check back shortly.",
      "signup.ok": "Thank you! You are on the list. 🙏",
      "signup.err": "Sorry, something went wrong. Please try again in a moment.",

      "join.h": "Join the family 🙏", "join.p": "Subscribe on YouTube for new bhajans, mantras and kirtan every week, and follow us on social media.",
      "stat.m": "25+ mantras", "stat.m.s": "with meanings", "stat.p": "Daily Panchang", "stat.p.s": "for New Delhi", "stat.j": "Free jaap counter", "stat.j.s": "108-bead mala", "stat.k": "Weekly kirtan", "stat.k.s": "on YouTube",
      "join.btn": "▶ Subscribe on YouTube",
      "sub.btn": "▶ Subscribe", "share.wa": "Share on WhatsApp", "share.any": "📤 Share", "cta2.h": "Found this useful? 🙏", "cta2.p": "Share it with family and friends, and subscribe on YouTube for a new mantra or kirtan every week.", "cta.h": "Enjoyed this chant? 🙏", "cta.p": "Hear it sung, and get a new mantra or kirtan every week. Subscribe on our YouTube channel — it is free.",

      "foot.yt": "YouTube channel", "foot.privacy": "Privacy", "foot.about": "About", "foot.contact": "Contact", "foot.fest": "Vrat & Festivals",
      "vrat.today": "Today", "vrat.tomorrow": "Tomorrow", "vrat.in": "in {n} days", "vrat.home.h": "Coming up: vrat and festivals", "vrat.all": "Full vrat and festival calendar →", "vrat.none": "No date found in the next year.", "vrat.view": "Read the guide →",
      "foot.note": "Shared in the spirit of faith and tradition. Not medical or professional advice.",

      "jaap.h": "Jaap Counter 📿", "jaap.sub": "Tap the circle once for each repetition. 108 taps make one mala.",
      "jaap.choose": "Choose your mantra", "jaap.of": "of 108", "jaap.malas": "Malas today", "jaap.total": "Total today",
      "jaap.undo": "↩ Undo", "jaap.reset": "Reset today", "jaap.vibe.on": "📳 Vibrate: on", "jaap.vibe.off": "📳 Vibrate: off",
      "jaap.note": "Your count is saved only on this device. Nothing is sent anywhere.",
      "jaap.confirm": "Reset today's count to zero?", "jaap.tap": "Tap to count one repetition",
      "jaap.share": "📿 Share my jaap on WhatsApp", "jaap.shareAny": "📤 Share my jaap", "jaap.done": "🙏 Mala complete! Share it with someone who would enjoy it.",
      "jaap.shareMsg": "🙏 Today I chanted {mantra}: {malas} mala(s), {total} jaap in all. Join me: {url}",

      "mantras.h": "Mantras & Meanings 🕉️", "mantras.sub": "Read, understand and chant along.",
      "mantras.note": "The meanings here are short and simple. For deeper understanding or the correct way to chant, please learn from a teacher or elder.",
      "mantras.meaning": "Meaning:", "mantras.chant": "📿 Chant with counter", "mantras.listen": "▶ Listen on YouTube", "mantras.page": "Full page →",

      "priv.h": "Privacy", "priv.updated": "Last updated: 24 December 2026",
      "priv.collect.h": "What we collect",
      "priv.collect.p": "<strong>Email address, only if you choose to sign up.</strong> We ask for nothing else: no name, phone number or location.",
      "priv.why.h": "Why we collect it",
      "priv.why.p": "To send you a short note when a new video or mantra is published. We do not sell or share your email address, and we do not use it for anything else.",
      "priv.where.h": "Where it is stored",
      "priv.where.p": "Your email address is stored in a Google Form and Google Sheet owned by this channel, so it is handled under Google's own privacy and security terms.",
      "priv.choices.h": "Your choices",
      "priv.choices.p": "You can ask us at any time to delete your email address or to stop sending emails. Email us at <a href=\"mailto:contact@devotionalchants.in\">contact@devotionalchants.in</a> or use the comments on our <a href=\"https://www.youtube.com/@DivinedevotionalChants\" target=\"_blank\" rel=\"noopener\">YouTube channel</a> and we will remove you promptly.",
      "priv.jaap.h": "Jaap counter and settings",
      "priv.jaap.p": "Your jaap count, chosen mantra, day or night theme and language are saved only inside your own browser on your own device. They are never sent to us.",
      "priv.videos.h": "Videos",
      "priv.videos.p": "Videos play from YouTube only after you press play, using YouTube's privacy-enhanced player. YouTube's own privacy policy applies to videos you play.",
      "priv.host.h": "Hosting",
      "priv.host.p": "This site is hosted on GitHub Pages. GitHub may keep standard server logs, such as IP addresses, under its own privacy statement. We also use Cloudflare Web Analytics to count page views. It sets no cookies and does not track individual visitors. The home page also asks Open-Meteo, a free weather service, for the current temperature of New Delhi. That request comes from your browser and carries no personal details beyond what any web request includes, such as your IP address. We also use Google AdSense to show ads. Google and its partners may use cookies or similar technology to show ads and measure them. You can manage this in your Google ad settings (adssettings.google.com) or in your browser.",
      "priv.changes.h": "Changes",
      "priv.changes.p": "If this page changes, the date above will change too."
    },

    hi: {
      "nav.home": "होम", "nav.jaap": "जाप काउंटर", "nav.mantras": "मंत्र",
      "theme.day": "☀️ दिन", "theme.night": "🌙 रात", "theme.auto": "🌗 ऑटो", "wx.rise": "सूर्योदय", "wx.set": "सूर्यास्त", "wx.city": "नई दिल्ली", "wx.now": "अभी",
      "lang.btn": "English", "lang.title": "Change language: English",

      "hero.h1": "हर दिन एक मंत्र, मन को शांति",
      "hero.p": "रोज़ का मंत्र, सरल जाप काउंटर, मंत्रों के अर्थ और मधुर कीर्तन। अपने लिए एक शांत पल निकालिए।",
      "hero.btn1": "आज का मंत्र 🌅", "hero.btn2": "जाप शुरू करें 📿",

      "pan.h": "आज का पंचांग", "pan.sub": "नई दिल्ली (दिल्ली-एनसीआर) के लिए · भारतीय मानक समय",
      "pan.till": "{time} तक", "pan.shukla": "शुक्ल पक्ष", "pan.krishna": "कृष्ण पक्ष", "pan.adhik": "अधिक",
      "pan.vikram": "विक्रम संवत {y}",
      "pan.tithi": "तिथि", "pan.nakshatra": "नक्षत्र", "pan.yoga": "योग", "pan.karana": "करण",
      "pan.sunrise": "सूर्योदय", "pan.sunset": "सूर्यास्त", "pan.rahu": "राहु काल", "pan.abhijit": "अभिजित मुहूर्त",
      "pan.note": "नई दिल्ली के लिए सूर्योदय के समय की गणना। छपे हुए पंचांगों से कुछ मिनट का अंतर हो सकता है। पूजा और मुहूर्त के लिए अपने पंडित जी से पुष्टि कर लें।",

      "today.h": "आज का मंत्र", "today.sub": "रोज़ एक नया। प्ले दबाइए, आँखें बंद कीजिए और सुनिए।",
      "today.loading": "आज का मंत्र आ रहा है…", "today.label": "आज का मंत्र",
      "today.text": "एक शांत पल निकालिए। आराम से बैठिए, धीरे-धीरे साँस लीजिए और सुनिए या साथ में जपिए।",
      "today.count": "📿 अपना जाप गिनें", "today.yt": "यूट्यूब पर खोलें ↗",
      "today.none": "अभी कोई वीडियो नहीं है। जल्द ही फिर देखिए।",
      "today.fail": "वीडियो लोड नहीं हो सके। कृपया हमारा <a href=\"{url}\">यूट्यूब चैनल</a> देखें।",

      "explore.h": "देखिए", "explore.sub": "आपकी रोज़ की साधना के लिए सरल साधन और पन्ने।",
      "tile.jaap": "जाप काउंटर", "tile.jaap.p": "108 गिनने के लिए टैप कीजिए। माला आपके फ़ोन में सुरक्षित रहती है।",
      "tile.mantras": "मंत्र और अर्थ", "tile.mantras.p": "देवनागरी पाठ, रोमन उच्चारण और सरल अर्थ।",
      "tile.sleep": "शांति और नींद", "tile.sleep.p": "रात की प्रार्थनाएँ और विश्राम के लिए कोमल मंत्र।",
      "tile.morning": "प्रभात कीर्तन", "tile.morning.p": "भजनों और मंत्र माला के साथ दिन की शुरुआत कीजिए।",

      "latest.h": "नए वीडियो", "latest.updated": "चैनल से अपने-आप अपडेट · ",
      "chip.all": "सभी", "chip.morning": "🌅 प्रभात कीर्तन", "chip.sleep": "🌙 शांति और नींद",
      "chip.aria": "वीडियो छाँटिए", "video.empty": "इस समूह में अभी कोई वीडियो नहीं है। नए वीडियो यहाँ अपने-आप आ जाएँगे।",
      "video.watch": "यूट्यूब पर देखें ↗", "video.play": "चलाएँ: {title}",

      "signup.h": "नया मंत्र सीधे आपके इनबॉक्स में 📬",
      "signup.sub": "नया वीडियो या मंत्र आने पर एक छोटा संदेश। कोई स्पैम नहीं। जब चाहें छोड़ सकते हैं।",
      "signup.email": "ईमेल पता", "signup.ph": "aapka@email.com", "signup.btn": "मुझे सूचित करें 🔔",
      "signup.consent": "मैं Divine Devotional Chants से ईमेल पाने के लिए सहमत हूँ। <a href=\"privacy.html\">गोपनीयता पन्ना</a> पढ़ें।",
      "signup.bad": "कृपया सही ईमेल पता लिखिए।",
      "signup.noconsent": "ईमेल पाने की सहमति के लिए बॉक्स पर टिक कीजिए।",
      "signup.soon": "साइन-अप जल्द शुरू होगा। कृपया थोड़ी देर बाद देखिए।",
      "signup.ok": "धन्यवाद! आप सूची में जुड़ गए हैं। 🙏",
      "signup.err": "क्षमा कीजिए, कुछ गड़बड़ हो गई। कृपया थोड़ी देर बाद फिर कोशिश कीजिए।",

      "join.h": "परिवार से जुड़िए 🙏",
      "stat.m": "25+ मंत्र", "stat.m.s": "अर्थ सहित", "stat.p": "रोज़ का पंचांग", "stat.p.s": "नई दिल्ली के लिए", "stat.j": "मुफ़्त जाप काउंटर", "stat.j.s": "108 मनकों की माला", "stat.k": "साप्ताहिक कीर्तन", "stat.k.s": "यूट्यूब पर", "join.p": "हर हफ़्ते नए भजन, मंत्र और कीर्तन के लिए यूट्यूब पर सब्सक्राइब कीजिए।",
      "join.btn": "▶ यूट्यूब पर सब्सक्राइब करें",
      "sub.btn": "▶ सब्सक्राइब", "share.wa": "व्हाट्सऐप पर शेयर करें", "share.any": "📤 शेयर करें", "cta2.h": "यह पेज काम का लगा? 🙏", "cta2.p": "इसे परिवार और दोस्तों को भेजिए, और हर हफ़्ते नए मंत्र या कीर्तन के लिए YouTube पर सब्सक्राइब कीजिए।", "cta.h": "यह जाप अच्छा लगा? 🙏", "cta.p": "इसे सुनिए, और हर हफ़्ते नया मंत्र या कीर्तन पाइए। हमारे यूट्यूब चैनल को सब्सक्राइब कीजिए — यह मुफ़्त है।",

      "foot.yt": "यूट्यूब चैनल", "foot.privacy": "गोपनीयता", "foot.about": "हमारे बारे में", "foot.contact": "संपर्क", "foot.fest": "व्रत और त्योहार",
      "vrat.today": "आज", "vrat.tomorrow": "कल", "vrat.in": "{n} दिन में", "vrat.home.h": "आगे आने वाले: व्रत और त्योहार", "vrat.all": "पूरा व्रत और त्योहार कैलेंडर →", "vrat.none": "अगले एक साल में कोई तिथि नहीं मिली।", "vrat.view": "विधि पढ़िए →",
      "foot.note": "श्रद्धा और परंपरा की भावना से साझा किया गया। यह चिकित्सा या पेशेवर सलाह नहीं है।",

      "jaap.h": "जाप काउंटर 📿", "jaap.sub": "हर जाप पर गोले को एक बार टैप कीजिए। 108 टैप से एक माला पूरी होती है।",
      "jaap.choose": "अपना मंत्र चुनिए", "jaap.of": "108 में से", "jaap.malas": "आज की मालाएँ", "jaap.total": "आज कुल जाप",
      "jaap.undo": "↩ पीछे", "jaap.reset": "आज का शून्य करें", "jaap.vibe.on": "📳 कंपन: चालू", "jaap.vibe.off": "📳 कंपन: बंद",
      "jaap.note": "आपकी गिनती सिर्फ़ इसी डिवाइस में सुरक्षित रहती है। कहीं भेजी नहीं जाती।",
      "jaap.confirm": "क्या आज की गिनती शून्य कर दें?", "jaap.tap": "एक जाप गिनने के लिए टैप करें",
      "jaap.share": "📿 मेरा जाप व्हाट्सऐप पर शेयर करें", "jaap.shareAny": "📤 मेरा जाप शेयर करें", "jaap.done": "🙏 माला पूरी हुई! किसी अपने के साथ शेयर कीजिए।",
      "jaap.shareMsg": "🙏 आज मैंने {mantra} का जाप किया: {malas} माला, कुल {total} जाप। आप भी जपिए: {url}",

      "mantras.h": "मंत्र और अर्थ 🕉️", "mantras.sub": "पढ़िए, समझिए और साथ में जपिए।",
      "mantras.note": "यहाँ दिए अर्थ संक्षिप्त और सरल हैं। गहरी समझ या सही उच्चारण के लिए कृपया किसी गुरु या बड़े से सीखिए।",
      "mantras.meaning": "अर्थ:", "mantras.chant": "📿 काउंटर के साथ जपें", "mantras.listen": "▶ यूट्यूब पर सुनें", "mantras.page": "पूरा पन्ना →",

      "priv.h": "गोपनीयता", "priv.updated": "अंतिम अपडेट: 24 दिसंबर 2026",
      "priv.collect.h": "हम क्या लेते हैं",
      "priv.collect.p": "<strong>सिर्फ़ ईमेल पता, और वह भी तभी जब आप खुद साइन-अप करें।</strong> इसके अलावा हम कुछ नहीं माँगते: न नाम, न फ़ोन नंबर, न स्थान।",
      "priv.why.h": "क्यों लेते हैं",
      "priv.why.p": "नया वीडियो या मंत्र आने पर आपको एक छोटा संदेश भेजने के लिए। हम आपका ईमेल पता न बेचते हैं, न किसी को देते हैं और न किसी और काम में लेते हैं।",
      "priv.where.h": "कहाँ रखा जाता है",
      "priv.where.p": "आपका ईमेल पता इस चैनल के Google Form और Google Sheet में रखा जाता है, इसलिए उस पर Google की अपनी गोपनीयता और सुरक्षा शर्तें लागू होती हैं।",
      "priv.choices.h": "आपके अधिकार",
      "priv.choices.p": "आप कभी भी कह सकते हैं कि आपका ईमेल पता हटा दिया जाए या ईमेल भेजना बंद किया जाए। <a href=\"mailto:contact@devotionalchants.in\">contact@devotionalchants.in</a> पर ईमेल कीजिए या हमारे <a href=\"https://www.youtube.com/@DivinedevotionalChants\" target=\"_blank\" rel=\"noopener\">यूट्यूब चैनल</a> पर कमेंट कीजिए, हम आपको तुरंत हटा देंगे।",
      "priv.jaap.h": "जाप काउंटर और सेटिंग",
      "priv.jaap.p": "आपकी जाप गिनती, चुना हुआ मंत्र, दिन या रात की थीम और भाषा सिर्फ़ आपके अपने डिवाइस के ब्राउज़र में रहती हैं। ये हमें कभी नहीं भेजी जातीं।",
      "priv.videos.h": "वीडियो",
      "priv.videos.p": "वीडियो आपके प्ले दबाने के बाद ही यूट्यूब के प्राइवेसी-एन्हांस्ड प्लेयर से चलते हैं। आप जो वीडियो चलाते हैं उस पर यूट्यूब की अपनी गोपनीयता नीति लागू होती है।",
      "priv.host.h": "होस्टिंग",
      "priv.host.p": "यह साइट GitHub Pages पर चलती है। GitHub अपने गोपनीयता कथन के अनुसार सामान्य सर्वर लॉग, जैसे आईपी पते, रख सकता है। हम पन्नों के व्यू गिनने के लिए Cloudflare Web Analytics भी इस्तेमाल करते हैं। यह कोई कुकी नहीं लगाता और अलग-अलग पाठकों को ट्रैक नहीं करता। होम पेज नई दिल्ली का मौजूदा तापमान दिखाने के लिए एक मुफ़्त मौसम सेवा Open-Meteo से भी पूछता है। यह अनुरोध आपके ब्राउज़र से जाता है और इसमें आपका कोई निजी विवरण नहीं होता, सिवाय उसके जो हर वेब अनुरोध के साथ जाता है, जैसे आईपी पता। हम विज्ञापन दिखाने के लिए Google AdSense का भी इस्तेमाल करते हैं। Google और उसके साझेदार विज्ञापन दिखाने और मापने के लिए कुकी या ऐसी ही तकनीक इस्तेमाल कर सकते हैं। आप इसे अपनी Google विज्ञापन सेटिंग (adssettings.google.com) या अपने ब्राउज़र में नियंत्रित कर सकते हैं।",
      "priv.changes.h": "बदलाव",
      "priv.changes.p": "इस पन्ने में कोई बदलाव होगा तो ऊपर की तारीख भी बदल जाएगी।"
    }
  };

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved;
  if (lang !== "en" && lang !== "hi") {
    // First visit: Hindi for Hindi or Indian-English browsers, English for everyone else.
    lang = /^(hi|en-IN)/i.test(navigator.language || "") ? "hi" : "en";
  }
  window.LANG = lang;

  window.t = function (key, vars) {
    var s = DICT[window.LANG] && DICT[window.LANG][key];
    if (s == null) s = DICT.en[key];
    if (s == null) return key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };

  window.pick = function (en, hi) { return window.LANG === "hi" ? hi : en; };

  function apply() {
    document.documentElement.lang = window.LANG;
    var i, els;
    els = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < els.length; i++) els[i].textContent = window.t(els[i].getAttribute("data-i18n"));
    els = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < els.length; i++) els[i].innerHTML = window.t(els[i].getAttribute("data-i18n-html"));
    els = document.querySelectorAll("[data-i18n-ph]");
    for (i = 0; i < els.length; i++) els[i].setAttribute("placeholder", window.t(els[i].getAttribute("data-i18n-ph")));
    els = document.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < els.length; i++) els[i].setAttribute("aria-label", window.t(els[i].getAttribute("data-i18n-aria")));
    var btn = document.getElementById("lang-btn");
    if (btn) { btn.textContent = window.t("lang.btn"); btn.title = window.t("lang.title"); }
  }

  window.setLang = function (l) {
    if (l !== "en" && l !== "hi") return;
    window.LANG = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent("langchange"));
  };

  // Runs when the page is ready. Other scripts also listen to DOMContentLoaded and may
  // rely on the text being in place, so this file is loaded first.
  document.addEventListener("DOMContentLoaded", function () {
    apply();
    var btn = document.getElementById("lang-btn");
    if (btn) btn.addEventListener("click", function () { window.setLang(window.LANG === "hi" ? "en" : "hi"); });
  });
})();
