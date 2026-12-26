// Morning verse: the Today tab's button asks for permission and subscribes this phone through OneSignal.
(function () {
  var cfg = window.DDC_CONFIG || {};
  var card = document.getElementById("morning-card");
  var btn = document.getElementById("morning-btn");
  var msg = document.getElementById("morning-msg");
  if (!card || !btn || !msg) return;

  var T = {
    en: { h: "🌅 Today's verse", p: "Get today's Gita verse every morning at 8 AM, as a notification.",
      on: "Notifications are on. Thank you!", off: "Turn on notifications", denied: "Notifications are blocked. Allow them in your phone settings.",
      ios: "On iPhone, first tap Share → Add to Home Screen, open the app from your home screen, then tap this button.",
      unsupported: "This browser cannot send notifications. Try Chrome on Android." },
    hi: { h: "🌅 आज का श्लोक", p: "हर सुबह 8 बजे गीता का आज का श्लोक, नोटिफिकेशन में।",
      on: "नोटिफिकेशन चालू है। धन्यवाद!", off: "नोटिफिकेशन चालू करें", denied: "नोटिफिकेशन बंद हैं। फ़ोन की सेटिंग में अनुमति दीजिए।",
      ios: "iPhone पर: पहले Share → Add to Home Screen दबाइए, फिर होम स्क्रीन से ऐप खोलकर यह बटन दबाइए।",
      unsupported: "यह ब्राउज़र नोटिफिकेशन नहीं भेज सकता। Android पर Chrome आज़माइए।" }
  };
  function L() { return window.LANG === "hi" ? "hi" : "en"; }
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  var state = "off", os = null;

  // Hidden until it can work: no card text on the page before the setup is done.
  function paint(note) {
    var s = T[L()];
    card.querySelector("h2").textContent = s.h;
    card.querySelector("#morning-p").textContent = s.p;
    btn.textContent = state === "on" ? s.on : s.off;
    btn.disabled = state === "on";
    msg.textContent = note || "";
  }

  if (cfg.ONESIGNAL_APP_ID && "Notification" in window) {
    card.hidden = false;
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
