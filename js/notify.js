// Morning verse: the Today tab's button asks for permission and subscribes this phone through OneSignal.
(function () {
  var cfg = window.DDC_CONFIG || {};
  var card = document.getElementById("morning-card");
  var btn = document.getElementById("morning-btn");
  var msg = document.getElementById("morning-msg");
  if (!card || !btn || !msg) return;

  var T = {
    en: { h: "🌅 Morning verse", p: "Get one Gita verse every morning at 8 AM, with its meaning.",
      on: "Morning verse is on. Thank you!", off: "Turn on morning verse", denied: "Notifications are blocked. Allow them in your phone settings.",
      ios: "On iPhone, first tap Share → Add to Home Screen, open the app from your home screen, then tap this button.",
      soon: "Morning verse will be available soon.", unsupported: "This browser cannot send notifications. Try Chrome on Android." },
    hi: { h: "🌅 सुबह का श्लोक", p: "हर सुबह 8 बजे गीता का एक श्लोक, उसके अर्थ के साथ।",
      on: "सुबह का श्लोक चालू है। धन्यवाद!", off: "सुबह का श्लोक चालू करें", denied: "सूचनाएँ बंद हैं। फ़ोन की सेटिंग में अनुमति दीजिए।",
      ios: "iPhone पर: पहले Share → Add to Home Screen दबाइए, फिर होम स्क्रीन से ऐप खोलकर यह बटन दबाइए।",
      soon: "सुबह का श्लोक जल्द उपलब्ध होगा।", unsupported: "यह ब्राउज़र सूचनाएँ नहीं भेज सकता। Android पर Chrome आज़माइए।" }
  };
  function L() { return window.LANG === "hi" ? "hi" : "en"; }
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  var state = "soon", os = null;

  function paint(note) {
    var s = T[L()];
    card.querySelector("h2").textContent = s.h;
    card.querySelector("p").textContent = s.p;
    btn.textContent = state === "on" ? s.on : s.off;
    btn.disabled = state === "on" || state === "soon";
    msg.textContent = note || (state === "soon" ? s.soon : "");
  }

  if (!cfg.ONESIGNAL_APP_ID || !("Notification" in window)) {
    state = "soon";
    if (!("Notification" in window)) msg.textContent = T[L()].unsupported;
    paint(msg.textContent || null);
  } else {
    state = "off";
    paint();
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    OneSignalDeferred.push(async function (OneSignal) {
      os = OneSignal;
      await OneSignal.init({ appId: cfg.ONESIGNAL_APP_ID, serviceWorkerPath: "sw.js", serviceWorkerParam: { scope: "/" } });
      if (OneSignal.User.PushSubscription.optedIn) { state = "on"; paint(); }
    });
  }

  btn.addEventListener("click", async function () {
    if (!os) return;
    if (isIOS && !standalone) { paint(T[L()].ios); return; }
    var result = await os.Notifications.requestPermission();
    if (Notification.permission === "denied") { paint(T[L()].denied); return; }
    if (result !== false) { await os.User.PushSubscription.optIn(); state = "on"; paint(); }
  });
  document.addEventListener("langchange", function () { paint(); });
})();
