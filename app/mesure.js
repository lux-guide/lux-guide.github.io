// Google Analytics 4 (propriété « lux-guide.github.io » du compte Blogs), et la question posée avant.
// Une page neuve ajoute la ligne <script src="app/mesure.js" defer> (ou ../app/) avant </head>.
// L'identifiant est ici, et seulement ici ; vide, rien ne se charge et rien n'est demandé.
//
// Rien ne part vers Google avant un « Accepter ». Les deux boutons ont le même poids, et le refus
// est retenu comme l'accord : un an, puis la question revient. Un lien portant data-cookies la
// repose à tout moment, pour qu'on puisse changer d'avis aussi simplement qu'on a répondu.
(function () {
  var ID = "G-6Y9F82HR5N", CLE = "luxguide.mesure.v1", AN = 365 * 864e5;
  if (!ID || location.protocol === "file:") return;
  var charge = false, bandeau = null, retour = null;

  function lire() {
    try {
      var v = JSON.parse(localStorage.getItem(CLE));
      return v && Date.now() - v.le < AN ? v.choix : null;
    } catch (e) { return null; }
  }
  function mesurer() {
    window["ga-disable-" + ID] = false;
    if (charge) return;
    charge = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", ID, { anonymize_ip: true });
  }
  // Un refus après un accord arrête la mesure et retire les cookies déjà posés.
  function arreter() {
    window["ga-disable-" + ID] = true;
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (!/^_ga/.test(n)) return;
      ["", ";domain=" + location.hostname, ";domain=." + location.hostname].forEach(function (d) {
        document.cookie = n + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/" + d;
      });
    });
  }
  function choisir(c) {
    try { localStorage.setItem(CLE, JSON.stringify({ choix: c, le: Date.now() })); } catch (e) { /* la question reviendra */ }
    if (c === "oui") mesurer(); else arreter();
    bandeau.remove(); bandeau = null;
    if (retour && retour.focus) retour.focus();
    retour = null;
  }
  function demander() {
    if (bandeau) return;
    if (!document.getElementById("mesure-style")) {
      var st = document.createElement("style");
      st.id = "mesure-style";
      st.textContent =
        ".mesure{position:fixed;z-index:58;left:16px;bottom:calc(var(--h-bas,0px) + env(safe-area-inset-bottom) + 14px);width:min(430px,calc(100vw - 32px));box-sizing:border-box;" +
        "padding:16px 18px;border-radius:15px;background:var(--surface,#fff);color:var(--text,#0b0f16);border:1px solid var(--border-fort,#cfd6e0);box-shadow:0 14px 38px rgba(11,15,22,.17);font:14.5px/1.5 var(--sans,system-ui,sans-serif)}" +
        ".mesure p{margin:0 0 12px;color:inherit;font-size:inherit}" +
        ".mesure div{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
        ".mesure button{min-height:44px;border-radius:11px;border:1.5px solid var(--accent,#0a4fa8);background:var(--surface,#fff);color:var(--accent,#0a4fa8);font:600 14.5px var(--sans,system-ui,sans-serif);cursor:pointer}" +
        ".mesure button:hover{background:var(--accent-soft,#eaf1fb)}" +
        "@media print{.mesure{display:none}}";
      document.head.appendChild(st);
    }
    bandeau = document.createElement("section");
    bandeau.className = "mesure";
    bandeau.setAttribute("aria-label", "Cookies");
    bandeau.innerHTML = "<p>Acceptez-vous les cookies de Google Analytics ? Ils servent seulement à compter les visites. Le site marche pareil si vous refusez.</p>" +
      '<div><button type="button" data-c="non">Refuser</button><button type="button" data-c="oui">Accepter</button></div>';
    bandeau.addEventListener("click", function (e) { var c = e.target.getAttribute("data-c"); if (c) choisir(c); });
    document.body.appendChild(bandeau);
  }

  document.addEventListener("click", function (e) {
    var l = e.target.closest && e.target.closest("[data-cookies]");
    if (!l) return;
    e.preventDefault(); retour = l; demander();
    if (bandeau) bandeau.querySelector("button").focus();
  });

  var choix = lire();
  if (choix === "oui") mesurer();
  else if (choix !== "non") demander();
})();
