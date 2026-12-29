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
  // La page d'aide aux victimes de violences n'est jamais mesurée, même après un accord,
  // dans aucune langue : _outils/pages.js refuse une traduction absente de cette liste.
  if (/\/(violences|violence-help|violencia|violencia-ayuda|gewalt-hilfe|violenza)\.html$/.test(location.pathname)) return;
  var MOTS = {
    fr: ["Ce site utilise des cookies.", "Détails", "Refuser", "Accepter", "Si vous acceptez, Google Analytics compte les visites. Ce que vous remplissez, comme votre salaire ou votre commune, reste sur votre appareil dans tous les cas, pour ne pas avoir à le saisir de nouveau. Vous pouvez l'effacer dans les réglages, « Mes données »."],
    en: ["This site uses cookies.", "Details", "Decline", "Accept", "If you accept, Google Analytics counts visits. What you enter, such as your salary or your commune, is kept on your device either way, so you do not have to fill it in again. You can erase it in the settings, under “Mes données”."],
    pt: ["Este site usa cookies.", "Detalhes", "Recusar", "Aceitar", "Se aceitar, o Google Analytics conta as visitas. O que preenche, como o seu salário ou o seu município, fica sempre no seu aparelho, para não ter de o escrever outra vez. Pode apagá-lo nas definições, em « Mes données »."],
    de: ["Diese Website verwendet Cookies.", "Details", "Ablehnen", "Annehmen", "Wenn Sie annehmen, zählt Google Analytics die Besuche. Was Sie eingeben, etwa Ihr Gehalt oder Ihre Gemeinde, bleibt in jedem Fall auf Ihrem Gerät, damit Sie es nicht noch einmal eingeben müssen. Löschen können Sie es in den Einstellungen unter « Mes données »."],
    it: ["Questo sito usa i cookie.", "Dettagli", "Rifiuta", "Accetta", "Se accetta, Google Analytics conta le visite. Quello che inserisce, come lo stipendio o il comune, resta in ogni caso sul Suo dispositivo, per non doverlo scrivere di nuovo. Può cancellarlo nelle impostazioni, in « Mes données »."],
    es: ["Este sitio usa cookies.", "Detalles", "Rechazar", "Aceptar", "Si acepta, Google Analytics cuenta las visitas. Lo que usted escribe, como su salario o su municipio, se queda siempre en su dispositivo, para no tener que escribirlo otra vez. Puede borrarlo en los ajustes, en « Mes données »."]
  };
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
    // Sans ce qui suit le « # » : une question posée au site ne part pas avec la visite.
    gtag("config", ID, { anonymize_ip: true, page_location: location.href.split("#")[0] });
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
        // Une bande fine : une ligne sur ordinateur, deux sur téléphone. Elle ne doit rien cacher d'utile.
        ".mesure{position:fixed;z-index:58;left:0;right:0;bottom:calc(var(--h-bas,0px) + env(safe-area-inset-bottom));display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:0 18px;" +
        "padding:5px 16px;background:var(--surface,#fff);color:var(--text-2,#3a4452);border-top:1px solid var(--border,#e6eaef);font:13.5px/1.35 var(--sans,system-ui,sans-serif)}" +
        ".mesure p{margin:0;color:inherit;font-size:inherit;line-height:inherit}" +
        ".mesure div{display:flex;flex:none}" +
        "#mesure-plus{flex:1 0 100%;max-width:62em;padding:0 0 8px}#mesure-plus[hidden]{display:none}" +
        ".mesure .plus{padding:0 4px;font-weight:500}" +
        ".mesure button{min-height:44px;padding:0 10px;border:0;background:none;color:var(--accent,#0a4fa8);font:600 13.5px var(--sans,system-ui,sans-serif);cursor:pointer;text-decoration:underline;text-underline-offset:3px}" +
        ".mesure button:hover{color:var(--text,#0b0f16)}" +
        "@media (max-width:600px){.mesure{justify-content:space-between;padding:3px 6px 3px 14px;font-size:13px}.mesure button{padding:0 8px;font-size:13px}.mesure p:first-child{flex:1 1 0}.mesure .plus{min-height:24px;padding:0}#mesure-plus{padding-right:8px}}" +
        "@media print{.mesure{display:none}}";
      document.head.appendChild(st);
    }
    bandeau = document.createElement("section");
    bandeau.className = "mesure";
    var M = MOTS[document.documentElement.lang] || MOTS.fr;
    bandeau.setAttribute("aria-label", "Cookies");
    bandeau.innerHTML = "<p>" + M[0] + ' <button type="button" class="plus" aria-expanded="false" aria-controls="mesure-plus">' + M[1] + "</button></p>" +
      '<div><button type="button" data-c="non">' + M[2] + '</button><button type="button" data-c="oui">' + M[3] + '</button></div>' +
      // Le détail dit à qui vont les cookies de visite, et ce qui ne dépend pas de la réponse.
      '<p id="mesure-plus" hidden>' + M[4] + "</p>";
    bandeau.addEventListener("click", function (e) { var c = e.target.getAttribute("data-c"); if (c) choisir(c);
      if (e.target.className === "plus") {
        var d = document.getElementById("mesure-plus"); d.hidden = !d.hidden;
        e.target.setAttribute("aria-expanded", String(!d.hidden));
      }
    });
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
