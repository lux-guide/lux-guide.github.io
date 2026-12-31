// Accueil : la carte du pays, cent communes, chacune un lien vers sa page.
//
// Les contours et les chiffres viennent de app/carte_accueil.js, fabriqué par
// _outils/carte_accueil.js. Ce fichier-ci les dessine et répond au doigt, à la
// souris et à la recherche. Les deux sont chargés juste sous le premier écran,
// et non en fin de page : la carte est là avant les outils, plus lourds.
//
// Une seule grandeur donne la teinte à la fois : deux sur une même carte ne se lisent pas. La
// carte en connaît neuf. À chaque visite elle en montre une, tirée au sort ; les icônes dessous
// en choisissent une autre, et ce choix est gardé. Si le visiteur a accepté les cookies, le sort
// penche vers les thèmes qu'il lit (app/mesure.js en tient le compte, sur l'appareil seulement).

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
  // Les grandeurs. b : bornes hautes des classes, la dernière prend tout le reste ; elles coupent
  // les communes en cinq groupes proches, à des chiffres ronds. Pour le trajet, le foncé est le
  // plus court ; pour les autres, le foncé est le plus haut. pour : les lectures qui y mènent.
  var AN = String((C.sources || {}).loyer || "").match(/\d{4}-\d{2}/), J = String((C.sources || {}).trajet || "").match(/(\d\d)\/(\d\d)\/(\d{4})/);
  var HABITAT = "Observatoire de l'Habitat, annonces " + (AN ? AN[0] : "");
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var MESURES = [
    { id: "trajet", ic: "tram", b: [30, 45, 60, 75], u: "min", t: "Temps de trajet vers la capitale, en transport public", c: "Vers la capitale",
      s: "Calcul du site d'après les horaires officiels (data.public.lu)" + (J ? ", " + (+J[1]) + " " + MOIS[J[2] - 1] + " " + J[3] : "") + ", arrivée avant 8\u00a0h\u00a030." },
    { id: "loyer", ic: "cle", b: [1400, 1600, 1800, 2000], u: "eur", t: "Loyer annoncé d'un appartement, par mois", c: "Loyer annoncé", s: HABITAT + ". En gris : trop peu d'annonces." },
    { id: "prix_maison_m2", ic: "maison", b: [5000, 5500, 6000, 6600], u: "eur", t: "Prix annoncé d'une maison, le m²", c: "Maison, le m²", s: HABITAT + ". En gris : trop peu d'annonces." },
    { id: "sal_med", ic: "euro", b: [4400, 5000, 5300, 6000], u: "eur", t: "Salaire médian des habitants, brut par mois", c: "Salaire médian", s: "STATEC. La moitié des salariés qui habitent la commune gagne moins." },
    { id: "eleves_classe", ic: "ecole", b: [14.5, 15, 15.5, 16], u: "", t: "Élèves par classe à l'école fondamentale", c: "Élèves par classe", s: "STATEC, rentrée 2024. En gris : non publié." },
    { id: "part_moins15", ic: "bebe", b: [15.5, 16.5, 17.2, 18], u: "%", t: "Part des moins de 15 ans", c: "Moins de 15 ans", s: "STATEC, recensement 2021." },
    { id: "part_maisons", ic: "village", b: [50, 60, 70, 80], u: "%", t: "Part de maisons individuelles", c: "Maisons", s: "STATEC, recensement 2021. Le reste est en immeubles." },
    { id: "pct_etr", ic: "langues", b: [28, 33, 38, 45], u: "%", t: "Part des habitants d'une autre nationalité", c: "Autre nationalité", s: "STATEC, recensement 2021." },
    { id: "pop_evol", ic: "hausse", b: [12, 17, 22, 30], u: "%", t: "Croissance de la population en dix ans", c: "En dix ans", s: "STATEC, 2026 comparé à 2016." }
  ].filter(function (m) { return m.id === "trajet" || m.id === "loyer" || (C.mesures && C.mesures[m.id]); });
  MESURES.forEach(function (m) { var x = M.m && M.m[m.id]; if (x) { m.t = x[0]; m.c = x[1]; m.s = x[2]; } });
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

  function duree(m) {
    if (m < 60) return m + "\u00a0min";
    return Math.floor(m / 60) + "\u00a0h" + (m % 60 ? "\u00a0" + (m % 60 < 10 ? "0" : "") + (m % 60) : "");
  }
  function euros(n) { if (M.sep) { var s = String(n).replace(/\B(?=(\d{3})+$)/g, M.sep); return M.avant ? "€" + s : s + "\u00a0€"; } return String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function px(x) { return ((x - X0) / L * 100).toFixed(2) + "%"; }
  function py(y) { return ((y - Y0) / H * 100).toFixed(2) + "%"; }
  function sansAccent(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }

  // Une grandeur, écrite avec son unité et la virgule de la langue.
  function ecrit(m, v) {
    if (m.u === "min") return duree(v);
    if (m.u === "eur") return euros(v);
    return String(v).replace(".", M.avant ? "." : ",") + (m.u === "%" ? (M.avant ? "%" : "\u00a0%") : "");
  }

  var communes = C.communes.map(function (c, i) {
    return { i: i, nom: c[0], page: (M.base || "") + "communes/" + c[1] + ".html", min: c[2], loyer: c[3], x: c[4], y: c[5], d: c[6], cle: sansAccent(c[0]) };
  });
  function trouver(nom) { return communes.filter(function (c) { return c.nom === nom; })[0]; }
  var mesure = MESURES[0];
  function valeur(c, m) { return m.id === "trajet" ? c.min : m.id === "loyer" ? c.loyer : C.mesures[m.id][c.i]; }
  function classe(c) {
    if (mesure.id === "trajet" && c.nom === "Luxembourg") return "cap";
    var v = valeur(c, mesure), n = mesure.b.length;
    if (v === null) return "nul";
    for (var i = 0; i < n; i++) if (v <= mesure.b[i]) break;
    return "k" + (mesure.id === "trajet" ? i : n - i);
  }

  // ---------- La grandeur du jour ----------
  // Le choix du visiteur d'abord. Sinon le sort : chaque grandeur a une part, et trois de plus
  // pour chaque lecture qui s'y rapporte, jusqu'à dix-huit. On ne remontre pas la dernière.
  var GOUTS = "luxguide.gouts.v1", gouts = {};
  try { gouts = JSON.parse(localStorage.getItem(GOUTS)) || {}; } catch (e) { /* stockage indisponible */ }
  var lus = gouts.lus || {}, suivie = false;
  function garder() { try { localStorage.setItem(GOUTS, JSON.stringify(gouts)); } catch (e) { /* le choix vaut pour cette visite */ } }
  function tirer() {
    var parts = MESURES.map(function (m) { return m.id === gouts.vue ? 0 : 1 + Math.min(18, 3 * (lus[m.id] || 0)); });
    var x = Math.random() * parts.reduce(function (a, b) { return a + b; }, 0), i = 0;
    while (i < parts.length - 1 && (x -= parts[i]) >= 0) i++;
    suivie = parts[i] > 3;
    return MESURES[i];
  }
  function connue(id) { return MESURES.filter(function (m) { return m.id === id; })[0]; }
  mesure = connue(gouts.choisie) || tirer();
  gouts.vue = mesure.id; garder();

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
        "<i>" + repere(c) + "</i></span>";
    });
    h += '<span class="pays-degre" aria-hidden="true" style="left:' + px(g.x + demi) + ';top:0">6°\u00a030\u2032 E</span><span class="pays-degre n" aria-hidden="true" style="right:0;top:' + py(g.y) + '">50° N</span>';
    return '<div class="pays-scene">' + h + '<div class="pays-etiquette" hidden></div></div>';
  }

  function repere(c) {
    var v = valeur(c, mesure);
    return mesure.id === "trajet" && c.nom === "Luxembourg" ? dire("capitale", "la capitale") : v === null ? "" : ecrit(mesure, v);
  }
  function legende() {
    var n = mesure.b.length, h = '<p class="pays-titre">' + esc(mesure.t) + '</p><div class="pays-rampe" aria-hidden="true">';
    for (var i = 0; i <= n; i++) h += '<span><i class="k' + (mesure.id === "trajet" ? i : n - i) + '"></i><em>' + (i < n ? ecrit(mesure, mesure.b[i]) : dire("plus", "et plus")) + "</em></span>";
    return h + '</div><p class="pays-source">' + esc(mesure.s) + (suivie ? " " + dire("suivie", "Carte choisie d'après vos lectures sur le site, gardées sur cet appareil.") : "") + "</p>";
  }
  // Une icône par grandeur, la même que dans le menu, et un dé pour s'en remettre au sort.
  function icone(n) { return '<svg class="ico" aria-hidden="true"><use href="' + (M.base || "") + "assets/icones.svg?v=1#" + n + '"></use></svg>'; }
  function choix() {
    return '<div class="pays-choix" role="group" aria-label="' + esc(dire("choisir", "Changer de carte")) + '">' + MESURES.map(function (m) {
      return '<button type="button" data-m="' + m.id + '" title="' + esc(m.t) + '" aria-label="' + esc(m.t) + '" aria-pressed="' + (m === mesure) + '">' + icone(m.ic) + "</button>";
    }).join("") + '<button type="button" data-m="" class="sort" title="' + esc(dire("sort", "Une carte au hasard")) + '" aria-label="' + esc(dire("sort", "Une carte au hasard")) + '">' + icone("de") + "</button></div>";
  }

  zone.innerHTML = dessiner() + '<figcaption class="pays-legende"><div aria-live="polite" class="pays-dit">' + legende() + "</div>" + choix() + "</figcaption>";

  // Changer de grandeur : le dessin reste, les teintes glissent en partant de la capitale.
  function changer(m) {
    mesure = m;
    montrer(null);
    [].forEach.call(zone.querySelectorAll(".pays-communes path"), function (p, i) { p.setAttribute("class", classe(communes[i])); });
    var noms = zone.querySelectorAll(".pays-nom i"), k = 0;
    REPERES.forEach(function (r) { var c = trouver(r.nom); if (c) noms[k++].textContent = repere(c); });
    zone.querySelector(".pays-dit").innerHTML = legende();
    [].forEach.call(zone.querySelectorAll(".pays-choix button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === m.id)); });
    gouts.vue = m.id; garder();
  }
  zone.querySelector(".pays-choix").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var id = b.getAttribute("data-m");
    if (id) { gouts.choisie = id; suivie = false; changer(connue(id)); }
    else { delete gouts.choisie; changer(tirer()); }
  });
  // Quand les aperçus défilent (app/carrousel.js), la carte revient avec une autre grandeur, sauf
  // si le visiteur en a choisi une.
  zone.addEventListener("revient", function () { if (!gouts.choisie) changer(tirer()); });

  // ---------- L'étiquette ----------
  var scene = zone.querySelector(".pays-scene"), etiq = zone.querySelector(".pays-etiquette");
  var dessus = zone.querySelector(".pays-dessus"), trouve = zone.querySelector(".pays-trouve");
  var montree = null, doigt = false;

  function montrer(c, lien) {
    if (montree === c && etiq.classList.contains("lien") === !!lien) return;
    montree = c;
    dessus.setAttribute("d", c ? c.d : "");
    etiq.hidden = !c;
    if (!c) return;
    etiq.classList.toggle("lien", !!lien);
    // La grandeur montrée d'abord, puis le trajet et le loyer, que tout le monde demande.
    etiq.innerHTML = "<b>" + esc(c.nom) + "</b><dl>" + [mesure].concat(MESURES.filter(function (m) { return m !== mesure && (m.id === "trajet" || m.id === "loyer"); })).map(function (m) {
      var v = valeur(c, m);
      return "<div><dt>" + esc(m.c) + "</dt><dd>" + (m.id === "trajet" && c.nom === "Luxembourg" ? dire("ici", "vous y êtes") : v === null ? (m.id === "trajet" ? dire("absent", "non trouvé") : dire("nonPublie", "non publié")) : ecrit(m, v)) + "</dd></div>";
    }).join("") + "</dl>" +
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
