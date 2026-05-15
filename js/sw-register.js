(function () {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      /* ignore — file:// or blocked */
    });
  });

  function updateOnline() {
    var el = document.getElementById("offlineHint");
    if (!el) return;
    el.hidden = navigator.onLine;
  }
  window.addEventListener("online", updateOnline);
  window.addEventListener("offline", updateOnline);
  updateOnline();
})();
