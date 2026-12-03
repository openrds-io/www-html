/*
 * OpenRDS cookie consent banner.
 *
 * Include on every page:  <script src="cookies.js" defer></script>
 * Any element with a data-cookie-settings attribute reopens the banner.
 *
 * Analytics must only load after consent. Put the analytics snippet in
 * loadAnalytics() below; it runs once, and only when the visitor has accepted.
 * Other code can check window.OpenRDSConsent.get() ("accepted", "rejected" or
 * null) or listen for the "openrds:consent" event on window.
 */
(function () {
  var KEY = "openrds-consent";

  function loadAnalytics() {
    if (loadAnalytics.done) return;
    loadAnalytics.done = true;
    // Add the analytics snippet here. It must not run before consent.
  }

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      return v && (v.choice === "accepted" || v.choice === "rejected") ? v.choice : null;
    } catch (e) { return null; }
  }
  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, at: new Date().toISOString() })); } catch (e) {}
  }

  var css = "" +
    ".ck{position:fixed;z-index:1000;left:20px;bottom:20px;max-width:400px;background:#fff;color:#2E3446;" +
    "border:1px solid #E3E1DA;border-radius:16px;box-shadow:0 12px 32px rgba(11,19,44,.14);padding:20px;" +
    "font:14px/1.55 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
    "transform:translateY(16px);opacity:0;transition:opacity .25s,transform .25s}" +
    ".ck.in{transform:none;opacity:1}" +
    ".ck h2{display:flex;align-items:center;gap:10px;margin:0 0 6px;color:#0B132C;" +
    "font:400 20px/1.2 ui-serif,Georgia,'Times New Roman',serif}" +
    ".ck h2 span{display:flex;width:32px;height:32px;border-radius:9px;background:#E8F0FD;color:#0E62DF;" +
    "align-items:center;justify-content:center}" +
    ".ck p{margin:0 0 16px}.ck a{color:#0E62DF}" +
    ".ck .row{display:flex;gap:10px}" +
    ".ck button{flex:1;height:40px;border-radius:10px;cursor:pointer;font:600 14px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    ".ck .no{background:#fff;color:#0B132C;border:1px solid #C9C6BC}.ck .no:hover{background:#F6F5F1}" +
    ".ck .yes{background:#0B132C;color:#fff;border:1px solid #0B132C}.ck .yes:hover{background:#1C2747}" +
    ".ck button:focus-visible{outline:3px solid rgba(14,98,223,.35);outline-offset:2px}" +
    "@media (max-width:520px){.ck{left:12px;right:12px;bottom:12px;max-width:none}}" +
    "@media (prefers-reduced-motion:reduce){.ck{transition:none}}";

  var el;
  function show() {
    if (!document.getElementById("ck-style")) {
      var s = document.createElement("style"); s.id = "ck-style"; s.textContent = css; document.head.appendChild(s);
    }
    if (el) { el.remove(); }
    el = document.createElement("section");
    el.className = "ck";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Cookie preferences");
    el.innerHTML =
      '<h2><span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-4-4z"/>' +
      '<circle cx="9" cy="13" r="1"/><circle cx="14" cy="16" r="1"/></svg></span>Cookies, briefly</h2>' +
      '<p>We’d like to use analytics cookies to see how people find and use OpenRDS. They stay off unless you accept. ' +
      '<a href="privacy.html#cookies">Privacy Policy</a></p>' +
      '<div class="row"><button type="button" class="no">Reject</button><button type="button" class="yes">Accept</button></div>';
    document.body.appendChild(el);
    el.querySelector(".no").addEventListener("click", function () { decide("rejected"); });
    el.querySelector(".yes").addEventListener("click", function () { decide("accepted"); });
    void el.offsetWidth; // apply the start state so the fade-in runs
    el.classList.add("in");
  }
  function hide() {
    if (!el) return;
    var gone = el; el = null;
    gone.classList.remove("in");
    setTimeout(function () { gone.remove(); }, 250);
  }
  function decide(choice) {
    var before = read();
    write(choice);
    hide();
    window.dispatchEvent(new CustomEvent("openrds:consent", { detail: { choice: choice } }));
    if (choice === "accepted") loadAnalytics();
    // Analytics already running can't be unloaded cleanly; reload so it stops.
    else if (before === "accepted") location.reload();
  }

  window.OpenRDSConsent = { get: read, open: show };

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (t) { e.preventDefault(); show(); }
  });

  var choice = read();
  if (choice === "accepted") loadAnalytics();
  else if (choice === null) show();
})();
