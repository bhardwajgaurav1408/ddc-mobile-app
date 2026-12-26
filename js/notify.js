// Daily 8 AM verse notification. No card on screen: the first tap anywhere in the app asks once for permission.
(function () {
  var cfg = window.DDC_CONFIG || {};
  if (!cfg.ONESIGNAL_APP_ID || !("Notification" in window)) return;
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  // iPhone only allows notifications for apps added to the Home Screen.
  if (isIOS && !standalone) return;

  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function (OneSignal) {
    await OneSignal.init({ appId: cfg.ONESIGNAL_APP_ID, serviceWorkerPath: "sw.js", serviceWorkerParam: { scope: "/" } });
    if (OneSignal.User.PushSubscription.optedIn) return;
    document.addEventListener("click", async function () {
      var result = await OneSignal.Notifications.requestPermission();
      if (result !== false) await OneSignal.User.PushSubscription.optIn();
    }, { once: true });
  });
})();
