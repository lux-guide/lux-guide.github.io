// Accueil : la carte du pays, cent communes, chacune un lien vers sa page.
//
// Les contours et les chiffres viennent de app/carte_accueil.js, fabriqué par
// _outils/carte_accueil.js. Ce fichier-ci les dessine et répond au doigt, à la
// souris et à la recherche. Les deux sont chargés juste sous le premier écran,
// et non en fin de page : la carte est là avant les outils, plus lourds.
//
// Une seule donnée donne la teinte, le temps de trajet jusqu'à la capitale :
// deux données sur une même carte ne se lisent pas. Le loyer se dit au survol.

(function () {
  "use strict";

  var C = window.CARTE_ACCUEIL, zone = document.getElementById("carte-accueil");
  if (!C || !zone) return;
  // Les accueils des autres langues posent leurs mots dans la page
  // (_outils/accueil_langues.js) ; sans eux, la carte parle français.
  var M = window.CARTE_MOTS || {};
  function dire(k, fr) { return M[k] || fr; }

  // Le cadre du dessin, dans les unités du fichier (le pays fait 1000 de haut).
  // De la marge à gauche et à droite : les noms s'y écrivent, hors du pays.
  var X0 = -170, Y0 = -18, L = 1040, H = 1040;
  // Bornes hautes des classes, en minutes. La dernière prend tout le reste.
  var BORNES = [30, 45, 60, 75];
  // Quelques villes nommées sur la carte, pour s'y repérer sans rien survoler :
  // leur place dans la marge, et le côté où le texte s'appuie. « large » : pas
  // sur téléphone, où la place manque.
  var REPERES = [
    { nom: "Clervaux", x: 470, y: 92, cote: "d" },
    { nom: "Wiltz", x: -8, y: 222, cote: "g", large: true },
    { nom: "Vianden", x: 560, y: 262, cote: "d", large: true },
    { nom: "Ettelbruck", x: 44, y: 566, cote: "g" },
    { nom: "Echternach", x: 652, y: 424, cote: "d" },
    { nom: "Luxembourg", x: 640, y: 900, cote: "d" },
    { nom: "Esch-sur-Alzette", x: 122, y: 990, cote: "g" }
  ];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  function duree(m) {
    if (m < 60) return m + "\u00a0min";
    return Math.floor(m / 60) + "\u00a0h" + (m % 60 ? "\u00a0" + (m % 60 < 10 ? "0" : "") + (m % 60) : "");
  }
  function euros(n) { if (M.sep) { var s = String(n).replace(/\B(?=(\d{3})+$)/g, M.sep); return M.avant ? "€" + s : s + "\u00a0€"; } return String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function px(x) { return ((x - X0) / L * 100).toFixed(2) + "%"; }
  function py(y) { return ((y - Y0) / H * 100).toFixed(2) + "%"; }
  function sansAccent(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }

  var communes = C.communes.map(function (c) {
    return { nom: c[0], page: (M.base || "") + "communes/" + c[1] + ".html", min: c[2], loyer: c[3], x: c[4], y: c[5], d: c[6], cle: sansAccent(c[0]) };
  });
  function trouver(nom) { return communes.filter(function (c) { return c.nom === nom; })[0]; }
  function classe(c) {
    if (c.nom === "Luxembourg") return "cap";
    if (c.min === null) return "nul";
    for (var i = 0; i < BORNES.length; i++) if (c.min <= BORNES[i]) return "k" + i;
    return "k" + BORNES.length;
  }

  // ---------- Le dessin ----------
  // Les liens sont hors tabulation, et la carte cachée aux lecteurs d'écran :
  // cent arrêts pour traverser un dessin, ce n'est pas un service. Le lien
  // « Les cent communes », juste dessous, mène aux mêmes pages.
  function dessiner() {
    var g = C.degres, k = Math.cos(49.8 * Math.PI / 180), demi = Math.round(g.dy * k);
    var h = '<svg viewBox="' + [X0, Y0, L, H].join(" ") + '" aria-hidden="true" focusable="false">';
    // Le quadrillage : 6° et 6° 30' est, 50° et 49° 30' nord.
    h += '<path class="pays-grille" d="M' + g.x + " " + Y0 + "v" + H + "M" + (g.x + demi) + " " + Y0 + "v" + H +
      "M" + X0 + " " + g.y + "h" + L + "M" + X0 + " " + (g.y + g.dy) + "h" + L + '"/>';
    h += '<path class="pays-ombre" d="' + C.pays + '"/><g class="pays-communes">';
    communes.forEach(function (c, i) {
      // La carte se remplit depuis la capitale, dans l'ordre des temps de
      // trajet : le retard de chaque commune est sa distance en minutes.
      h += '<a href="' + c.page + '" tabindex="-1" data-i="' + i + '" style="--m:' + (c.min || 0) + '"><path class="' + classe(c) + '" d="' + c.d + '"/></a>';
    });
    h += '</g><path class="pays-pays" d="' + C.pays + '"/><path class="pays-trouve" d=""/><path class="pays-dessus" d=""/><g class="pays-traits">';
    REPERES.forEach(function (r) {
      var c = trouver(r.nom); if (!c) return;
      h += '<g' + (r.large ? ' class="pays-large"' : "") + '><path d="M' + c.x + " " + c.y + "L" + r.x + " " + r.y + '"/><circle cx="' + c.x + '" cy="' + c.y + '" r="7"' + (r.nom === "Luxembourg" ? ' class="cap"' : "") + "/></g>";
    });
    h += "</g></svg>";
    REPERES.forEach(function (r) {
      var c = trouver(r.nom); if (!c) return;
      h += '<span class="pays-nom ' + r.cote + (r.large ? " pays-large" : "") + '" aria-hidden="true" style="left:' + px(r.x) + ";top:" + py(r.y) + '"><b>' + esc(c.nom) + "</b>" +
        (r.nom === "Luxembourg" ? dire("capitale", "la capitale") : c.min === null ? "" : duree(c.min)) + "</span>";
    });
    h += '<span class="pays-degre" aria-hidden="true" style="left:' + px(g.x + demi) + ';top:0">6°\u00a030\u2032 E</span><span class="pays-degre n" aria-hidden="true" style="right:0;top:' + py(g.y) + '">50° N</span>';
    return '<div class="pays-scene">' + h + '<div class="pays-etiquette" hidden></div></div>';
  }

  function legende() {
    var s = C.sources || {}, j = String(s.trajet || "").match(/(\d\d)\/(\d\d)\/(\d{4})/);
    var h = '<figcaption class="pays-legende"><p class="pays-titre">' + dire("titre", "Temps de trajet vers la capitale, en transport public") + '</p><div class="pays-rampe" aria-hidden="true">';
    for (var i = 0; i <= BORNES.length; i++) h += '<span><i class="k' + i + '"></i>' + (i < BORNES.length ? "<em>" + duree(BORNES[i]) + "</em>" : "<em>" + dire("plus", "et plus") + "</em>") + "</span>";
    h += '</div><p class="pays-source">' + (M.source || 'Calcul du site d\'après les horaires officiels (data.public.lu)' +
      (j ? ", " + (+j[1]) + " " + MOIS[j[2] - 1] + " " + j[3] : "") + ", arrivée avant 8\u00a0h\u00a030.") + "</p></figcaption>";
    return h;
  }

  zone.innerHTML = dessiner() + legende();

  // ---------- L'étiquette ----------
  var scene = zone.querySelector(".pays-scene"), etiq = zone.querySelector(".pays-etiquette");
  var dessus = zone.querySelector(".pays-dessus"), trouve = zone.querySelector(".pays-trouve");
  var montree = null, doigt = false;
  var annees = (String((C.sources || {}).loyer || "").match(/\d{4}-\d{2}/) || [""])[0];

  function montrer(c, lien) {
    if (montree === c && etiq.classList.contains("lien") === !!lien) return;
    montree = c;
    dessus.setAttribute("d", c ? c.d : "");
    etiq.hidden = !c;
    if (!c) return;
    etiq.classList.toggle("lien", !!lien);
    etiq.innerHTML = "<b>" + esc(c.nom) + "</b><dl><div><dt>" + dire("vers", "Vers la capitale") + "</dt><dd>" +
      (c.nom === "Luxembourg" ? dire("ici", "vous y êtes") : c.min === null ? dire("absent", "non trouvé") : duree(c.min)) + "</dd></div><div><dt>" + dire("loyer", "Loyer annoncé") + "</dt><dd>" +
      (c.loyer === null ? dire("nonPublie", "non publié") : euros(c.loyer) + dire("mois", " par mois")) + "</dd></div></dl>" +
      // Le loyer ne se voit qu'ici : sa source s'écrit ici aussi.
      (c.loyer === null ? "" : "<p>" + (M.note || "Un appartement, annonces " + annees + ", Observatoire de l'Habitat") + "</p>") +
      (lien ? '<a href="' + c.page + '">' + dire("ouvrir", "Ouvrir la page de la commune") + "</a>" : "");
    // Au-dessus de la commune, ou dessous quand elle est en haut de la carte,
    // et toujours dans le cadre : au bord, l'étiquette sortait de l'écran.
    var l = scene.clientWidth, ech = l / L, x = (c.x - X0) * ech, y = (c.y - Y0) * ech, b = etiq.offsetWidth, t = etiq.offsetHeight;
    var haut = y - t - 26;
    if (haut < 0) haut = y + 30;
    etiq.style.transform = "translate(" + Math.round(Math.max(0, Math.min(l - b, x - b / 2))) + "px," + Math.round(haut) + "px)";
  }
  function communeDe(e) {
    var a = e.target.closest ? e.target.closest("a[data-i]") : null;
    return a ? communes[+a.getAttribute("data-i")] : null;
  }
  var dessin = scene.querySelector("svg");
  dessin.addEventListener("pointerover", function (e) { if (e.pointerType === "touch") return; montrer(communeDe(e)); });
  dessin.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") montrer(null); });
  // Sur le cadre et non sur le dessin : un SVG qui écoute le focus devient
  // lui-même un arrêt de tabulation dans Chrome.
  scene.addEventListener("focusin", function (e) { if (!doigt && dessin.contains(e.target)) montrer(communeDe(e)); });
  scene.addEventListener("focusout", function (e) { if (!doigt && dessin.contains(e.target)) montrer(null); });
  // Au doigt, une petite commune fait dix pixels : un premier appui la montre
  // et tend un vrai lien, au lieu d'ouvrir la page de sa voisine.
  document.addEventListener("pointerdown", function (e) {
    doigt = e.pointerType === "touch";
    if (doigt && montree && !scene.contains(e.target)) montrer(null);
  });
  dessin.addEventListener("click", function (e) {
    if (!doigt || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    montrer(communeDe(e), true);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && montree) montrer(null); });

  // ---------- La recherche ----------
  // Le nom d'une commune tapé dans la barre s'allume sur la carte. Trois
  // lettres au moins, sinon la moitié du pays répond.
  var champ = document.getElementById("q-accueil");
  function chercher() {
    var q = sansAccent(champ.value), l = q.length < 3 ? [] : communes.filter(function (c) { return (" " + c.cle).indexOf(" " + q) >= 0; });
    // « lux » désigne la capitale, « vie » aucune commune : pas plus de quatre.
    if (l.length > 4) l = [];
    trouve.setAttribute("d", l.map(function (c) { return c.d; }).join(""));
    zone.classList.toggle("cherche", l.length > 0);
  }
  if (champ) ["input", "change", "blur"].forEach(function (n) { champ.addEventListener(n, chercher); });
})();
