// Onglet « Comprendre une commune » : le portrait de chaque commune écrit en
// phrases, la recherche d'un endroit par ce que l'on veut y trouver, et deux
// ou trois communes mises côte à côte, ligne par ligne.
//
// Le site a quarante-huit chiffres par commune, mais un chiffre seul ne dit
// rien à qui arrive : 219 habitants au km², est-ce un village ou une ville ?
// Ici chaque chiffre est mis dans une phrase, avec sa place parmi les cent
// communes et sa source. Les phrases sont écrites par ce fichier, à partir de
// la base, jamais à la main : ce qui est affiché est ce qui est publié.
//
// Trois règles tiennent tout le module :
//   1. Les mots de comparaison (« parmi les communes où… », « dans le quart
//      des communes où… », « dans la moyenne ») viennent de bandes de rang
//      fixes, définies une fois dans BANDES et écrites sous le portrait.
//   2. Aucun jugement que le chiffre ne porte pas. Le texte dit « dense »,
//      jamais « animé » ; « loyer élevé », jamais « quartier recherché ».
//   3. Un chiffre absent se dit absent (« non publié pour cette commune »).
//      Rien n'est estimé, et dans la recherche une donnée manquante n'est
//      jamais comptée comme une réponse favorable.
//
// Module autonome, comme trouver.js et budget.js. Il lit cartes/communes_kb.js
// (communes et quartiers de la capitale), puis, à la demande, la base des
// écoles et celle des lignes pour dire ce qui se trouve dans la commune.

(function () {
  "use strict";

  var PANEL = "panel-portrait";
  var KB = "cartes/communes_kb.js?v=6";
  var KB_ECOLES = "cartes/ecoles_kb.js?v=2";
  var KB_LIGNES = "lignes/lignes_kb.js?v=3";
  var KB_TRAFIC = "cartes/trafic_kb.js?v=1";
  // Au-delà, une commune traversée par tout le réseau n'aurait plus un
  // paragraphe mais un relevé : les plus chargés, et le compte des autres.
  var POSTES_MONTRES = 4;
  var STOCKAGE = "luxguide.portrait.v1";
  var LAU_CAPITALE = "0304";
  var MONTRES = 12;

  // ---------- Les bandes de rang ----------
  //
  // La position p d'une commune va de 0 (le chiffre le plus bas) à 1 (le plus
  // élevé), d'après son rang ; les ex aequo partagent le rang moyen. Les mots
  // suivent ces seuils et eux seuls : c'est ce que dit la note « Comment
  // lire », construite depuis ce même tableau.
  var BANDES = [
    { id: "haut10", min: 0.9, lire: "les 10 % du haut du classement" },
    { id: "haut25", min: 0.75, lire: "entre les 10 % et les 25 % du haut" },
    { id: "milieu", min: 0.25, lire: "la moitié du milieu, entre les deux quarts" },
    { id: "bas25", min: 0.1, lire: "entre les 10 % et les 25 % du bas" },
    { id: "bas10", min: -1, lire: "les 10 % du bas du classement" }
  ];

  function bandeDe(p) {
    // Les bornes du bas sont incluses dans les bandes basses, comme celles du
    // haut le sont dans les bandes hautes : le découpage reste symétrique.
    if (p >= BANDES[0].min) return "haut10";
    if (p >= BANDES[1].min) return "haut25";
    if (p > BANDES[2].min) return "milieu";
    if (p > BANDES[3].min) return "bas25";
    return "bas10";
  }

  // Ce que veut dire « plus » et « moins » pour chaque chiffre, en clair. Les
  // tournures suivent « communes » ou « quartiers » sans s'accorder, pour
  // servir aux deux. u est l'unité écrite après le nombre.
  var DIRE = {
    pop: { nom: "Population", u: " habitants", h: "qui comptent le plus d'habitants", b: "qui comptent le moins d'habitants" },
    dens: { nom: "Densité", u: " habitants au km²", h: "où la densité est la plus forte", b: "où la densité est la plus faible" },
    pop_evol: { nom: "Croissance de la population en dix ans", h: "dont la population a le plus augmenté", b: "dont la population a le moins augmenté" },
    age_median: { nom: "Âge médian", u: " ans", h: "où l'âge médian est le plus élevé", b: "où l'âge médian est le plus bas" },
    part_moins15: { nom: "Part des moins de 15 ans", h: "où la part des moins de 15 ans est la plus élevée", b: "où la part des moins de 15 ans est la plus basse" },
    part_65plus: { nom: "Part des 65 ans et plus", h: "où la part des 65 ans et plus est la plus élevée", b: "où la part des 65 ans et plus est la plus basse" },
    pct_etr: { nom: "Part de résidents étrangers", h: "où la part d'étrangers est la plus élevée", b: "où la part d'étrangers est la plus basse" },
    pct_noneu: { nom: "Part de résidents d'un pays hors Union européenne", h: "où cette part est la plus élevée", b: "où cette part est la plus basse" },
    nb_nations: { nom: "Nationalités présentes", u: " nationalités", h: "où l'on compte le plus de nationalités", b: "où l'on compte le moins de nationalités" },
    loyer_appt: { nom: "Loyer annoncé d'un appartement", u: " € par mois", h: "où le loyer annoncé est le plus élevé", b: "où le loyer annoncé est le plus bas" },
    prix_appt_m2: { nom: "Prix annoncé d'un appartement", u: " € le m²", h: "où l'appartement est annoncé le plus cher au m²", b: "où l'appartement est annoncé le moins cher au m²" },
    prix_maison_m2: { nom: "Prix annoncé d'une maison", u: " € le m²", h: "où la maison est annoncée le plus cher au m²", b: "où la maison est annoncée le moins cher au m²" },
    part_maisons: { nom: "Part de maisons individuelles", h: "où la part de maisons est la plus élevée", b: "où la part de maisons est la plus basse" },
    part_vacants: { nom: "Part de logements inoccupés au recensement", h: "où cette part est la plus élevée", b: "où cette part est la plus basse" },
    taille_menage: { nom: "Taille des ménages", u: " personnes", h: "où les ménages sont les plus grands", b: "où les ménages sont les plus petits" },
    part_menage_1p: { nom: "Part des ménages d'une seule personne", h: "où la part de personnes seules est la plus élevée", b: "où la part de personnes seules est la plus basse" },
    sal_med: { nom: "Salaire médian des habitants", u: " € par mois", h: "où le salaire médian est le plus élevé", b: "où le salaire médian est le plus bas" },
    sal_ratio: { nom: "Écart entre hauts et bas salaires, le neuvième décile divisé par le premier", u: " fois", h: "où cet écart est le plus grand", b: "où cet écart est le plus petit" },
    chomage: { nom: "Taux de chômage", h: "où le taux de chômage est le plus élevé", b: "où le taux de chômage est le plus bas" },
    part_independants: { nom: "Part d'indépendants parmi les habitants qui travaillent", h: "où cette part est la plus élevée", b: "où cette part est la plus basse" },
    renouvellement: { nom: "Arrivées et départs de l'année, rapportés à la population", h: "où ce va-et-vient est le plus fort", b: "où ce va-et-vient est le plus faible" },
    natalite: { nom: "Naissances pour 1 000 habitants", h: "où ce taux est le plus élevé", b: "où ce taux est le plus bas" },
    eleves_classe: { nom: "Élèves par classe à l'école fondamentale", u: " élèves", h: "où les classes comptent le plus d'élèves", b: "où les classes comptent le moins d'élèves" },
    dist_cap: { nom: "Distance au centre de la capitale", u: " km", h: "les plus éloignées de la capitale", b: "les plus proches de la capitale" },
    arrets: { nom: "Arrêts de transport public", u: " arrêts", h: "qui comptent le plus d'arrêts", b: "qui comptent le moins d'arrêts" },
    lignes_n: { nom: "Lignes de transport public", u: " lignes", h: "où passent le plus de lignes", b: "où passent le moins de lignes" },
    tp_cap: { nom: "Trajet en transport public jusqu'au centre de la capitale", u: " min", h: "d'où le trajet vers la capitale est le plus long", b: "d'où le trajet vers la capitale est le plus court" }
  };

  // Les chiffres parmi lesquels on cherche « ce qui la distingue » : des
  // taux et des moyennes, pas des effectifs. Le nombre de ménages ou de
  // naissances ne ferait que redire la taille de la commune.
  var DISTINCTS = ["pop", "dens", "pop_evol", "age_median", "part_moins15", "part_65plus", "pct_etr", "pct_noneu",
    "sal_med", "sal_ratio", "chomage", "part_independants", "renouvellement", "natalite", "eleves_classe",
    "taille_menage", "part_menage_1p", "part_maisons", "part_vacants", "loyer_appt", "prix_appt_m2", "prix_maison_m2"];
  var DISTINCTS_Q = ["pop", "age_median", "part_moins15", "part_65plus", "pct_etr", "pct_noneu", "nb_nations",
    "loyer_appt", "prix_appt_m2", "prix_maison_m2"];

  // La bande de profil : une dizaine de chiffres, ceux que l'on regarde d'abord.
  var BANDE_PROFIL = [
    ["loyer_appt", "Loyer annoncé"], ["prix_appt_m2", "Appartement, prix au m²"], ["prix_maison_m2", "Maison, prix au m²"],
    ["sal_med", "Salaire médian"], ["chomage", "Chômage"], ["dens", "Densité"], ["age_median", "Âge médian"],
    ["part_moins15", "Moins de 15 ans"], ["pct_etr", "Résidents étrangers"], ["part_maisons", "Maisons individuelles"],
    ["eleves_classe", "Élèves par classe"]
  ];

  // Les lieux que l'on nomme sans nommer leur commune. La liste reprend ce
  // que dit déjà « Trouver ma commune », et les quartiers de la capitale s'y
  // ajoutent au chargement.
  var LIEUX = [
    ["kirchberg", "Luxembourg"], ["cloche d or", "Luxembourg"], ["luxembourg ville", "Luxembourg"],
    ["capitale", "Luxembourg"], ["belval", "Esch-sur-Alzette"]
  ];

  var kb = null, demarre = false, C = null, Q = null;
  var ecoles = null, transports = null, echecLignes = false, echecEcoles = false;
  var trafic = null, echecTrafic = false;
  var toutes = false, nonCompris = [];
  // Les communes cochées dans les résultats de la recherche, pour les comparer.
  var coches = [];
  // Les quartiers cochés dans le classement de la capitale, pour les comparer.
  var cochesQ = [];
  // Le niveau que lit la comparaison : les communes, ou les quartiers de la
  // capitale. Les phrases et les rangs suivent ce niveau et lui seul : une
  // comparaison de quartiers ne lit aucun chiffre de commune.
  var NC = null;
  // Les sources citées par la vue affichée, dans l'ordre où le texte les
  // rencontre : à l'impression, chaque « i » devient un numéro et la liste
  // est écrite en pied de page.
  var refs = [];
  var etat = neuf();

  function neuf() {
    return {
      commune: "Luxembourg", quartier: "", vue: "portrait", qInd: "loyer_appt", cmp: [], cmpq: [],
      f: {
        loyer: { on: false, v: 0 }, prix: { on: false, v: 0 }, dist: { on: false, km: 10, lieu: "Luxembourg" },
        tp: { on: false, min: 45, lieu: "Luxembourg" },
        gare: { on: false }, tram: { on: false }, ecole: { on: false }, maisons: { on: false },
        classes: { on: false, v: 15 }, dense: { on: false }, calme: { on: false }, enfants: { on: false }
      }
    };
  }

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function de(nom) { return (/^[AEIOUYÉ]/.test(nom) ? "d'" : "de ") + nom; }
  // « Canton de Wiltz », mais « canton d'Echternach ».
  function canton(c, maj) { return (maj ? "Canton d" : "canton d") + (/^[AEIOUYÉ]/.test(c) ? "'" : "e ") + esc(c); }
  // Sans accent, sans majuscule, sans trait d'union ni apostrophe : la forme
  // sous laquelle on compare ce qui est tapé à ce qui est dans la base.
  function plat(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/m²/g, "m2")
      .replace(/[\u00a0\u202f]/g, " ").replace(/['’\-\/.,;:!?()«»"]/g, " ").replace(/\s+/g, " ").trim();
  }

  function lire() {
    try {
      var s = JSON.parse(localStorage.getItem(STOCKAGE) || "null");
      if (!s) return;
      if (typeof s.commune === "string") etat.commune = s.commune;
      if (typeof s.quartier === "string") etat.quartier = s.quartier;
      if (s.vue === "chercher" || s.vue === "portrait" || s.vue === "comparer" || s.vue === "cmpq") etat.vue = s.vue;
      if (s.cmpq && s.cmpq.length) etat.cmpq = s.cmpq.filter(function (n) { return typeof n === "string"; }).slice(0, 3);
      if (s.cmp && s.cmp.length) etat.cmp = s.cmp.filter(function (n) { return typeof n === "string"; }).slice(0, 3);
      if (typeof s.qInd === "string") etat.qInd = s.qInd;
      Object.keys(etat.f).forEach(function (id) {
        var a = s.f && s.f[id];
        if (!a) return;
        etat.f[id].on = a.on === true;
        if (a.v > 0) etat.f[id].v = Number(a.v);
        if (a.km > 0) etat.f[id].km = Number(a.km);
        if (a.min > 0) etat.f[id].min = Number(a.min);
        if (typeof a.lieu === "string") etat.f[id].lieu = a.lieu;
        if (typeof a.mot === "string") etat.f[id].mot = a.mot;
      });
    } catch (e) { /* stockage indisponible ou abîmé : les réglages d'origine */ }
  }

  function garder() {
    try { localStorage.setItem(STOCKAGE, JSON.stringify(etat)); } catch (e) { /* navigation privée */ }
  }

  // ---------- Les nombres ----------

  // Deux décimales pour les deux chiffres dont toute l'échelle tient entre 2
  // et 8 : à une décimale, la moitié des communes auraient le même.
  var FINS = { taille_menage: 1, sal_ratio: 1 };

  function nombre(v, fmt, id) {
    if (fmt === "pct") return v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";
    if (fmt === "dec") return v.toLocaleString("fr-FR", { maximumFractionDigits: FINS[id] ? 2 : 1 });
    return Math.round(v).toLocaleString("fr-FR");
  }

  function km(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // ---------- Un niveau géographique : les communes, ou les quartiers ----------
  //
  // Les deux se lisent de la même façon : des zones, des indicateurs, et des
  // chiffres calculés par le site (extra) rangés à côté de ceux de la base.

  function niveau(zones, inds, series, mot, ce, total) {
    var n = { zones: zones, inds: {}, series: series || {}, mot: mot, ce: ce, total: total, extra: {}, cache: {}, traces: null };
    inds.forEach(function (d) { n.inds[d.id] = d; });
    return n;
  }

  function def(niv, id) {
    return (niv.extra[id] && niv.extra[id].d) || niv.inds[id] || { id: id, nom: id, fmt: "ent", source: "" };
  }

  function val(niv, i, id) {
    var x = niv.extra[id] ? niv.extra[id].v[i] : niv.zones[i].i[id];
    return (x === undefined || x === null || isNaN(x)) ? null : x;
  }

  function stat(niv, id) {
    if (niv.cache[id]) return niv.cache[id];
    var tri = [];
    niv.zones.forEach(function (z, i) { var v = val(niv, i, id); if (v !== null) tri.push(v); });
    tri.sort(function (a, b) { return a - b; });
    var n = tri.length, s = { tri: tri, n: n, min: n ? tri[0] : null, max: n ? tri[n - 1] : null, med: null };
    if (n) s.med = n % 2 ? tri[(n - 1) / 2] : (tri[n / 2 - 1] + tri[n / 2]) / 2;
    niv.cache[id] = s;
    return s;
  }

  // Le rang compte depuis le chiffre le plus élevé : 1 pour le plus grand.
  // Deux zones au même chiffre ont le même rang.
  function rang(niv, id, v) {
    var t = stat(niv, id).tri, plus = 0;
    for (var k = 0; k < t.length; k++) if (t[k] > v) plus++;
    return plus + 1;
  }

  function position(niv, id, v) {
    var t = stat(niv, id).tri, moins = 0, egal = 0;
    for (var k = 0; k < t.length; k++) { if (t[k] < v) moins++; else if (t[k] === v) egal++; }
    return t.length < 2 ? 0.5 : (moins + (egal - 1) / 2) / (t.length - 1);
  }

  function ordinal(r) { return r + (r === 1 ? "er" : "e"); }

  // Le sens du rang, écrit à côté de lui. Les mêmes mots que dans « Les
  // communes, chiffre par chiffre » (SENS_RANG de app/cartes.js).
  var SENS_RANG = "du plus élevé au plus bas";
  function phraseSens() { return '<p class="pt-sens">Tous les rangs vont ' + SENS_RANG + " : le 1er est le chiffre le plus grand, pas le « meilleur ».</p>"; }

  function rangTxt(niv, id, v) {
    var s = stat(niv, id);
    return ordinal(rang(niv, id, v)) + " rang sur " +
      (s.n < niv.total ? "les " + s.n + " " + niv.mot + " où il est publié" : s.n);
  }

  function motBande(niv, id, p) {
    var b = bandeDe(p), d = DIRE[id] || {};
    var h = d.h || "où ce chiffre est le plus élevé", bas = d.b || "où ce chiffre est le plus bas";
    if (b === "haut10") return "parmi les " + niv.mot + " " + h;
    if (b === "haut25") return "dans le quart des " + niv.mot + " " + h;
    if (b === "milieu") return "dans la moyenne des " + niv.mot;
    if (b === "bas25") return "dans le quart des " + niv.mot + " " + bas;
    return "parmi les " + niv.mot + " " + bas;
  }

  // La source telle que la base l'écrit, et l'année quand la source ne la
  // porte pas : c'est alors la dernière année de la série publiée.
  function sourceDe(niv, id) {
    var d = def(niv, id), s = d.source || "";
    if (!/(19|20)\d\d/.test(s) && niv.series[id] && niv.series[id].annees) {
      s += ", " + niv.series[id].annees[niv.series[id].annees.length - 1];
    }
    return s;
  }

  // La marque de source : un petit « i » au bout de la phrase, qui déplie la
  // source et l'année. Un bouton et non une infobulle, parce qu'un doigt ne
  // survole rien.
  function marque(src) {
    if (!src) return "";
    var n = refs.indexOf(src);
    if (n < 0) { refs.push(src); n = refs.length - 1; }
    return '<sup class="pt-ref" aria-hidden="true">' + (n + 1) + '</sup><span class="pt-fin">\u00a0<button type="button" class="pt-src" aria-expanded="false" aria-label="Source et année de ce chiffre" title="' + esc(src) +
      '"><i aria-hidden="true">i</i></button></span><span class="pt-src-txt" hidden> Source : ' + esc(src) + ".</span>";
  }

  // Une phrase : le texte avec son chiffre, le rang, la bande, la source. Sans
  // chiffre, la phrase dit que le chiffre n'est pas publié, ou disparaît si
  // « quoi » n'est pas donné.
  function phrase(niv, i, id, fn, quoi) {
    var v = val(niv, i, id), d = def(niv, id);
    if (v === null) {
      return quoi ? '<span class="pt-ph pt-absent">' + esc(cap(quoi)) + " : non publié pour " + niv.ce + "." + marque(sourceDe(niv, id)) + "</span>" : "";
    }
    return '<span class="pt-ph">' + fn("<b>" + nombre(v, d.fmt, id) + "</b>", v) + " : " + rangTxt(niv, id, v) + ", " +
      motBande(niv, id, position(niv, id, v)) + "." + marque(sourceDe(niv, id)) + "</span>";
  }

  // Une phrase qui énumère (des écoles, des gares) : un chiffre et une source,
  // pas de rang, parce qu'une liste ne se classe pas.
  function constat(html, src) { return '<span class="pt-ph">' + html + marque(src) + "</span>"; }

  // ---------- La géométrie ----------

  function decoder(s) {
    var pts = [], i = 0, lat = 0, lon = 0, b, sh, r;
    while (i < s.length) {
      sh = 0; r = 0;
      do { b = s.charCodeAt(i++) - 63; r |= (b & 0x1f) << sh; sh += 5; } while (b >= 0x20);
      lat += (r & 1) ? ~(r >> 1) : (r >> 1);
      sh = 0; r = 0;
      do { b = s.charCodeAt(i++) - 63; r |= (b & 0x1f) << sh; sh += 5; } while (b >= 0x20);
      lon += (r & 1) ? ~(r >> 1) : (r >> 1);
      pts.push([lat / 1e5, lon / 1e5]);
    }
    return pts;
  }

  function contours(niv) {
    if (niv.contours) return niv.contours;
    niv.contours = niv.zones.map(function (z) {
      var a = (z.g || []).map(decoder), b = [90, 180, -90, -180];
      a.forEach(function (pts) {
        pts.forEach(function (p) {
          if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1];
          if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1];
        });
      });
      return { anneaux: a, boite: b };
    });
    return niv.contours;
  }

  // Le point est-il dans le contour ? Règle pair-impair sur tous les anneaux,
  // ce qui traite du même geste une enclave et un trou.
  function dedans(ct, lat, lon) {
    var b = ct.boite;
    if (lat < b[0] || lat > b[2] || lon < b[1] || lon > b[3]) return false;
    var in_ = false;
    ct.anneaux.forEach(function (pts) {
      for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        var yi = pts[i][0], xi = pts[i][1], yj = pts[j][0], xj = pts[j][1];
        if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) in_ = !in_;
      }
    });
    return in_;
  }

  function zoneDe(niv, lat, lon) {
    var cts = contours(niv);
    for (var i = 0; i < cts.length; i++) if (dedans(cts[i], lat, lon)) return i;
    return -1;
  }

  function preparerTraces(niv) {
    if (niv.traces) return;
    var k = Math.cos(49.8 * Math.PI / 180), cts = contours(niv);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    cts.forEach(function (ct) {
      ct.anneaux.forEach(function (pts) {
        pts.forEach(function (p) {
          var x = p[1] * k, y = -p[0];
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        });
      });
    });
    var L = 300, ech = L / (maxX - minX);
    niv.cadre = { l: L, h: (maxY - minY) * ech, x: function (lon) { return (lon * k - minX) * ech; }, y: function (lat) { return (-lat - minY) * ech; } };
    niv.traces = cts.map(function (ct) {
      return ct.anneaux.map(function (pts) {
        return "M" + pts.map(function (p) {
          return ((p[1] * k - minX) * ech).toFixed(1) + " " + ((-p[0] - minY) * ech).toFixed(1);
        }).join("L") + "Z";
      }).join("");
    });
  }

  // Les communes gardées dans « Ma sélection » (app/selection.js, chargé
  // avant ce module ; s'il manquait, le portrait marche sans lui).
  function gardees() { return window.SELECTION ? window.SELECTION.liste() : []; }
  function boutonGarder(nom, compact) { return window.SELECTION ? window.SELECTION.bouton(nom, { compact: compact }) : ""; }

  // Sur une carte des communes, celles de la sélection : le contour repassé
  // en épais et un marque-page au centre. Ni l'un ni l'autre n'est une
  // teinte, la couleur dit déjà autre chose (choisie, correspond, manque).
  function gardesSvg() {
    preparerTraces(C);
    var h = "";
    gardees().forEach(function (nom) {
      var i = indexDe(C, nom);
      if (i < 0) return;
      var z = C.zones[i];
      h += '<path class="pt-garde" d="' + C.traces[i] + '"/><path class="pt-garde-m" transform="translate(' + C.cadre.x(z.c[1]).toFixed(1) + " " +
        C.cadre.y(z.c[0]).toFixed(1) + ')" d="M-3.5 -5h7v10l-3.5-2.8-3.5 2.8z"><title>' + esc(nom) + ", dans votre sélection</title></path>";
    });
    return h;
  }
  var MARQUE_GARDE = '<svg viewBox="-6 -7 12 14" width="12" height="14" aria-hidden="true"><path d="M-3.5 -5h7v10l-3.5-2.8-3.5 2.8z"/></svg>';
  function texteLegendeGarde() { return "Dans ma sélection : contour épais et marque-page"; }
  // La ligne de légende est toujours écrite, cachée tant que la sélection est
  // vide : elle se montre sur place quand on garde une première commune.
  function legendeGarde(balise) {
    var b = balise || "p";
    return "<" + b + ' class="pt-leg pt-leg-garde" data-leg-garde' + (gardees().length ? "" : " hidden") + ">" + MARQUE_GARDE + texteLegendeGarde() + "</" + b + ">";
  }

  // La carte : chaque zone reçoit une classe (sel, oui, non, manque) et un
  // titre. Les hachures de « manque » sont un motif, pas une teinte : l'état
  // « on ne sait pas » se lit aussi sans la couleur.
  function carte(niv, classe, titre, legende, repere) {
    preparerTraces(niv);
    var c = niv.cadre, h = '<svg class="pt-carte"' + (niv === C ? ' data-niv="c"' : "") + ' viewBox="-4 -4 ' + (c.l + 8) + " " + (c.h + 8).toFixed(0) + '" role="img" aria-label="' + esc(legende) + '">' +
      '<defs><pattern id="pt-hach" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="5" height="5" class="pt-hach-fond"/><line x1="0" y1="0" x2="0" y2="5" class="pt-hach-trait"/></pattern></defs>';
    var dessus = "";
    niv.zones.forEach(function (z, i) {
      var cl = classe(i), p = '<path d="' + niv.traces[i] + '" data-zone="' + esc(z.nom) + '" class="' + cl + '"><title>' + esc(titre(i)) + "</title></path>";
      // La zone choisie est dessinée en dernier : son trait épais passe
      // au-dessus de ses voisines au lieu d'être à moitié recouvert.
      if (cl === "sel") dessus += p; else h += p;
    });
    h += dessus;
    if (niv === C) h += '<g class="pt-gardes">' + gardesSvg() + "</g>";
    if (repere) {
      h += '<circle class="pt-repere" cx="' + c.x(repere[1]).toFixed(1) + '" cy="' + c.y(repere[0]).toFixed(1) + '" r="12"/>';
    }
    return h + "</svg>";
  }

  // ---------- Ce que le site calcule lui-même ----------

  function calculerDistances() {
    var cap_ = communeDe("Luxembourg");
    C.extra.dist_cap = {
      d: { id: "dist_cap", nom: "Distance au centre de la capitale", fmt: "ent",
           source: "Calcul du site : distance à vol d'oiseau entre les centres des communes, d'après les limites administratives de l'Administration du cadastre et de la topographie" },
      v: C.zones.map(function (z) { return (!cap_ || z === cap_) ? null : km(z.c, cap_.c); })
    };
  }

  // Le temps de trajet en transport public jusqu'au centre de la capitale,
  // rangé comme un chiffre de plus : il reçoit ainsi son rang, sa bande et sa
  // ligne de comparaison comme les autres. Il n'existe qu'une fois la base des
  // trajets lue (app/trajets.js), et pas pour la capitale elle-même.
  function trajetsLus() { return !!(window.TRAJET && window.TRAJET.pret()); }
  function calculerTrajets() {
    if (!trajetsLus() || C.extra.tp_cap) return;
    C.extra.tp_cap = {
      d: { id: "tp_cap", nom: "Trajet en transport public jusqu'au centre de la capitale", fmt: "ent", source: window.TRAJET.source() },
      v: C.zones.map(function (z) { var r = window.TRAJET.entre(z.nom, "Luxembourg"); return r && !r.place ? r.min : null; })
    };
    delete C.cache.tp_cap;
  }
  // Les lieux de travail lus dans le portrait. La base ne compte pas les
  // emplois par lieu de travail (elle compte les habitants qui ont un emploi) :
  // la liste est donc un choix du site, écrit sous le paragraphe, et non un
  // classement. Le centre de la capitale et le Kirchberg, Esch-sur-Alzette, et
  // pour le nord la plus rapide à joindre d'Ettelbruck et de Diekirch.
  function phrasesTrajets(nom) {
    var T = window.TRAJET, src = T.source(), ph = [];
    function une(r, vers, suite) {
      if (r === undefined || (r && r.place)) return;
      if (r === null) { ph.push('<span class="pt-ph pt-absent">' + cap(esc(T.phrase(null, vers))) + "." + marque(src) + "</span>"); return; }
      ph.push('<span class="pt-ph"><b>' + esc(T.duree(r.min)) + "</b> en transport public jusqu'à " + esc(vers) + ", " + esc(T.correspondances(r.corr)) + ", " +
        esc(T.frequence(r)) + (suite || "") + "." + marque(src) + "</span>");
    }
    var cap_ = T.entre(nom, "Luxembourg"), suite = "";
    if (cap_ && !cap_.place) {
      var s = stat(C, "tp_cap"), r = rangProche("tp_cap", cap_.min);
      suite = " : " + (r === 1 ? "1re" : r + "e") + " commune la plus rapide à joindre le centre de la capitale sur " + s.n + ", " + motBande(C, "tp_cap", position(C, "tp_cap", cap_.min));
    }
    une(cap_, "au centre de Luxembourg (arrêt " + (cap_ && cap_.a ? cap_.a.replace(/^Luxembourg, /, "") : "") + ")", suite);
    var k = T.versQuartier(nom, "Kirchberg");
    une(k, "au Kirchberg (arrêt " + (k && k.a ? k.a.replace(/^Kirchberg, /, "") : "") + ")");
    une(T.entre(nom, "Esch-sur-Alzette"), "Esch-sur-Alzette");
    var e = T.entre(nom, "Ettelbruck"), d = T.entre(nom, "Diekirch"), nord = null, ou = "";
    [[e, "Ettelbruck"], [d, "Diekirch"]].forEach(function (x) {
      if (x[0] && !x[0].place && (!nord || x[0].min < nord.min)) { nord = x[0]; ou = x[1]; }
    });
    if (nord) une(nord, ou, e && d && !e.place && !d.place ? ", la plus rapide à joindre d'Ettelbruck et de Diekirch" : "");
    else if (e === null && d === null) une(null, "Ettelbruck ou Diekirch");
    // Les phrases écrivent « jusqu'à au centre » : la préposition se contracte ici, une fois.
    return ph.map(function (h) { return h.replace(/jusqu'à au /g, "jusqu'au "); });
  }

  // Les arrêts et les lignes de chaque commune et de chaque quartier. Un
  // arrêt appartient à la zone dont le contour contient son point : c'est la
  // méthode, écrite sous le paragraphe. Une ligne passe dans une zone quand
  // l'un de ses arrêts s'y trouve. Le type vient du GTFS : 0 tram, 2 train.
  function calculerTransports() {
    var L = window.LIGNES;
    if (!L || transports) return;
    var S = L.stops, ids = Object.keys(S), zc = {}, zq = {}, rail = {}, tram = {};
    ids.forEach(function (id) {
      var s = S[id], i = zoneDe(C, s[1], s[2]);
      zc[id] = i;
      zq[id] = (i >= 0 && C.zones[i].lau === LAU_CAPITALE && Q) ? zoneDe(Q, s[1], s[2]) : -1;
    });
    function vide(n) { var a = []; for (var k = 0; k < n; k++) a.push({ arrets: 0, lignes: {}, gares: {}, nomsGare: {}, tram: 0 }); return a; }
    var parC = vide(C.zones.length), parQ = Q ? vide(Q.zones.length) : [];
    L.patterns.forEach(function (p) {
      var type = (L.routes[p[0]] || [3])[0];
      p[3].forEach(function (id) {
        if (type === 2) rail[id] = 1;
        if (type === 0) tram[id] = 1;
        if (zc[id] >= 0) parC[zc[id]].lignes[p[0]] = type;
        if (zq[id] >= 0) parQ[zq[id]].lignes[p[0]] = type;
      });
    });
    var gares = [];
    ids.forEach(function (id) {
      var s = S[id];
      [[zc[id], parC], [zq[id], parQ]].forEach(function (x) {
        if (x[0] < 0) return;
        var z = x[1][x[0]];
        z.arrets++;
        if (rail[id]) z.gares[s[0]] = 1;
        // Un arrêt nommé « Gare » ou « Gare routière » où aucun train ne
        // passe ce jour-là : la base ne dit pas si la ligne est interrompue
        // ou si la gare n'est que routière. On le garde pour le dire.
        else if (/(, gare$|gare routi)/i.test(s[0])) z.nomsGare[s[0]] = 1;
        if (tram[id]) z.tram++;
      });
      if (rail[id]) gares.push(s);
    });
    var jour = String(L.meta.jour || "").split("-").reverse().join("/");
    transports = { C: parC, Q: parQ, gares: gares, jour: jour };
    var src = "Horaires et arrêts des transports publics, GTFS national, data.public.lu, horaires du " + jour + ". Calcul du site : un arrêt est compté dans la zone dont le contour contient son point" +
      (L.meta.scolaires_ecartees ? " ; les lignes scolaires réservées aux élèves ne sont pas comptées" : "");
    [[C, parC], [Q, parQ]].forEach(function (x) {
      if (!x[0]) return;
      x[0].extra.arrets = { d: { id: "arrets", nom: "Arrêts de transport public", fmt: "ent", source: src }, v: x[1].map(function (z) { return z.arrets; }) };
      x[0].extra.lignes_n = { d: { id: "lignes_n", nom: "Lignes de transport public", fmt: "ent", source: src },
                              v: x[1].map(function (z) { return Object.keys(z.lignes).length; }) };
    });
  }

  // Les établissements de chaque quartier : la base des écoles les rattache à
  // leur commune, le quartier vient du point posé à l'adresse.
  function calculerEcolesQuartiers() {
    if (!ecoles || !Q || Q.ecoles) return;
    Q.ecoles = Q.zones.map(function () { return { ef: [], ly: [], sea: 0 }; });
    (ecoles.points || []).forEach(function (p) {
      if (p.k !== LAU_CAPITALE || !p.c) return;
      var i = zoneDe(Q, p.c[0], p.c[1]);
      if (i < 0) return;
      if (p.t === "sea") Q.ecoles[i].sea++; else if (Q.ecoles[i][p.t]) Q.ecoles[i][p.t].push(p.n);
    });
  }

  function communeDe(nom) {
    return kb.communes.filter(function (c) { return c.nom === nom; })[0] || null;
  }
  function indexDe(niv, nom) {
    for (var i = 0; i < niv.zones.length; i++) if (niv.zones[i].nom === nom) return i;
    return -1;
  }
  // Le nom tel qu'on le tape : sans accent, et un début suffit s'il ne
  // désigne qu'une commune.
  function trouverCommune(saisie) {
    var t = plat(saisie);
    if (!t) return null;
    var exact = kb.communes.filter(function (c) { return plat(c.nom) === t; })[0];
    if (exact) return exact;
    var debut = kb.communes.filter(function (c) { return plat(c.nom).indexOf(t) === 0; });
    return debut.length === 1 ? debut[0] : null;
  }

  // ---------- Les paragraphes ----------

  function nationalites(niv, i, src) {
    var z = niv.zones[i], n = z.n, tot = z.i.nat_tot;
    if (!n || !tot) return "";
    var noms = {};
    (kb.nations || []).forEach(function (x) { noms[x.c] = x.n; });
    // Hors Luxembourgeois, et hors les deux lignes qui ne sont pas des
    // nationalités : « apatride » et « indéterminée ».
    var l = Object.keys(n).filter(function (c) { return c !== "LUX" && c !== "XXA" && c !== "XXX" && noms[c] && n[c] > 0; })
      .sort(function (a, b) { return n[b] - n[a] || a.localeCompare(b); }).slice(0, 3);
    if (!l.length) return "";
    // « la française », mais « l'italienne ».
    function la(c) { var a = noms[c].toLowerCase(); return (/^[aeiouyéèêâîôû]|^haï/.test(a) ? "l'" : "la ") + esc(a); }
    var c0 = l[0], part = 100 * n[c0] / tot, plus = 0, connus = 0;
    niv.zones.forEach(function (y) {
      if (!y.n || !y.i.nat_tot) return;
      connus++;
      if (100 * (y.n[c0] || 0) / y.i.nat_tot > part) plus++;
    });
    var h = "Après la luxembourgeoise, la nationalité la plus présente est " + la(c0) + " : <b>" +
      nombre(n[c0], "ent") + "</b> inscrits, soit <b>" + nombre(part, "pct") + "</b> du registre " +
      (niv === C ? "de la commune" : "du quartier") + " (" + ordinal(plus + 1) + " rang sur " + connus + " pour cette part, " + SENS_RANG + ")";
    if (l.length > 1) {
      h += ". Viennent ensuite " + l.slice(1).map(function (c) { return la(c) + " (" + nombre(n[c], "ent") + ")"; }).join(" et ");
    }
    return constat(h + ".", src);
  }

  var RESERVE_ANNONCES = "Les loyers et les prix sont ceux des annonces, donc au-dessus des prix signés, et un loyer moyen dépend " +
    "aussi de la taille des logements proposés : là où l'on loue surtout des studios, il paraît bas.";

  function paraLogement(niv, i) {
    return { titre: "Ce que coûte un logement", ph: [
      phrase(niv, i, "loyer_appt", function (v) { return "Dans les annonces, un appartement s'y loue en moyenne " + v + " € par mois, hors charges"; },
        "le loyer moyen annoncé d'un appartement"),
      phrase(niv, i, "prix_appt_m2", function (v) { return "À la vente, un appartement est annoncé en moyenne à " + v + " € le m²"; },
        "le prix annoncé d'un appartement au m²"),
      phrase(niv, i, "prix_maison_m2", function (v) { return "Une maison est annoncée en moyenne à " + v + " € le m²"; },
        "le prix annoncé d'une maison au m²")
    ], note: RESERVE_ANNONCES + " Un chiffre n'est pas publié quand les annonces sont trop peu nombreuses pour faire une moyenne." };
  }

  function liste(noms, max) {
    var l = noms.slice(0, max).map(esc).join(", ");
    return l + (noms.length > max ? " et " + (noms.length - max) + " autre" + (noms.length - max > 1 ? "s" : "") : "");
  }
  function pl(n, un, des) { return "<b>" + n + "</b> " + (n > 1 ? des : un); }

  function phraseEcoles(ef, ly, sea, ou, src) {
    if (!ef.length && !ly.length && !sea) {
      return constat("La liste du ministère de l'Éducation nationale ne contient aucun établissement situé dans " + ou + ".", src);
    }
    var parts = [];
    parts.push(ef.length ? pl(ef.length, "école fondamentale", "écoles fondamentales") + (ef.length <= 3 ? " (" + liste(ef, 3) + ")" : "") : "aucune école fondamentale");
    if (ly.length) parts.push(pl(ly.length, "lycée", "lycées") + (ly.length <= 3 ? " (" + liste(ly, 3) + ")" : ""));
    if (sea) parts.push(pl(sea, "crèche ou maison relais", "crèches ou maisons relais"));
    var h = "La liste du ministère de l'Éducation nationale situe dans " + ou + " " +
      (parts.length > 1 ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1] : parts[0]) + ".";
    return constat(h, src);
  }

  function sourceEcoles() {
    return (ecoles.meta.sources || [])[0] + ". " + (ecoles.meta.vintage || "");
  }

  function paraTransports(niv, i, ou) {
    var p = { titre: "Se déplacer sans voiture", ph: [], note: "" };
    if (echecLignes) { p.ph.push('<span class="pt-ph pt-absent">La base des lignes n\'a pas pu être chargée : rechargez la page pour lire ce paragraphe.</span>'); return p; }
    if (!transports) { p.ph.push('<span class="pt-ph pt-absent">Lecture des arrêts et des lignes…</span>'); return p; }
    var t = (niv === C ? transports.C : transports.Q)[i], src = def(niv, "arrets").source;
    var z = niv.zones[i];
    if (!t.arrets) {
      p.ph.push(constat("Aucun arrêt de la base des horaires ne se trouve dans " + ou + ".", src));
    } else {
      p.ph.push(phrase(niv, i, "arrets", function (v) { return v + " arrêt" + (t.arrets > 1 ? "s" : "") + " de transport public se trouve" + (t.arrets > 1 ? "nt" : "") + " dans " + ou; }));
      p.ph.push(phrase(niv, i, "lignes_n", function (v) { return v + " ligne" + (Object.keys(t.lignes).length > 1 ? "s y passent" : " y passe"); }));
    }
    // Sans la virgule finale « , Gare » : dans une liste, elle se confondait
    // avec le séparateur.
    var g = Object.keys(t.gares).map(function (n) { return n.replace(/, Gare$/, ""); }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    if (g.length) {
      p.ph.push(constat("Le train s'arrête dans " + ou + ", à " + pl(g.length, "gare", "gares") + " : " + g.slice(0, 8).map(esc).join(" ; ") + ".", src));
    } else {
      var best = null, noms = Object.keys(t.nomsGare).sort();
      transports.gares.forEach(function (s) {
        var d = km(z.c, [s[1], s[2]]);
        if (!best || d < best.d) best = { d: d, nom: s[0].replace(/, Gare$/, "") };
      });
      var proche = best ? "La gare desservie la plus proche de son centre est " + esc(best.nom) + ", à <b>" +
        (best.d < 1 ? "moins de 1" : nombre(best.d, best.d < 10 ? "dec" : "ent")) + " km</b> à vol d'oiseau." : "";
      p.ph.push(constat("Aucun train ne s'arrête dans " + ou + " dans les horaires du " + transports.jour +
        (noms.length ? ", mais " + (noms.length > 1 ? "des arrêts y portent" : "un arrêt y porte") + " le nom d'une gare (" + noms.slice(0, 4).map(esc).join(" ; ") +
          ") : ces horaires ne disent pas si une ligne de train y est interrompue ce jour-là, ou si la gare n'est que routière. " : ". ") + proche, src));
    }
    if (t.tram) p.ph.push(constat("Le tram y compte " + pl(t.tram, "arrêt", "arrêts") + ".", src));
    else p.ph.push(constat("Le tram n'a aucun arrêt dans " + ou + ".", src));
    p.note = "Un arrêt est compté ici quand son point tombe à l'intérieur du contour " + (niv === C ? "de la commune" : "du quartier") + " ; chaque quai compte pour un arrêt. " +
      "Pour un trajet précis et sa durée, l'onglet « Bus, tram et train » part de l'adresse.";
    if (niv === C) {
      if (trajetsLus()) {
        p.ph = p.ph.concat(phrasesTrajets(z.nom));
        p.note2 = "Les destinations sont un choix du site : la base ne compte pas les emplois par lieu de travail, seulement les habitants qui ont un emploi. " + window.TRAJET.limites();
      } else if (window.TRAJET && window.TRAJET.echec()) {
        p.ph.push('<span class="pt-ph pt-absent">Les temps de trajet en transport public n\'ont pas pu être chargés : rechargez la page pour les lire.</span>');
      } else if (window.TRAJET) {
        p.ph.push('<span class="pt-ph pt-absent">Lecture des temps de trajet…</span>');
      }
    }
    return p;
  }

  // Les postes de comptage de la base, avec un nom pour chaque colonne : le
  // fichier les range en tableaux pour ne pas répéter quinze noms 260 fois.
  function lireTrafic() {
    var T = window.TRAFIC;
    if (!T || trafic) return;
    trafic = { meta: T.meta, parLau: {} };
    T.postes.forEach(function (l) {
      var p = {};
      T.meta.champs.forEach(function (c, k) { p[c] = l[k]; });
      if (p.lau) (trafic.parLau[p.lau] = trafic.parLau[p.lau] || []).push(p);
    });
    Object.keys(trafic.parLau).forEach(function (k) { trafic.parLau[k].sort(function (a, b) { return b.ouvre - a.ouvre; }); });
  }

  // « la N7 », « le CR102 », « l'A7 ».
  function route(r) { return (/^A/.test(r) ? "l'" : /^C/.test(r) ? "le " : "la ") + r; }
  // Une moyenne sur l'année n'est pas exacte à l'unité : on l'écrit à la
  // centaine, et à la dizaine sur les petites routes.
  function vehicules(v) { return nombre(v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10, "ent"); }

  function paraTrafic(i) {
    var p = { titre: "Le trafic sur les grandes routes", ph: [], note: "" };
    if (echecTrafic) { p.ph.push('<span class="pt-ph pt-absent">Les comptages de trafic n\'ont pas pu être chargés : rechargez la page pour lire ce paragraphe.</span>'); return p; }
    if (!trafic) { p.ph.push('<span class="pt-ph pt-absent">Lecture des comptages de trafic…</span>'); return p; }
    var l = trafic.parLau[C.zones[i].lau] || [], m = trafic.meta;
    if (!l.length) {
      p.ph.push('<span class="pt-ph pt-absent">Aucun poste de comptage permanent retenu dans cette commune : le trafic de ses routes n\'est pas connu ici, ce qui ne veut pas dire qu\'il est faible.' + marque(m.source) + "</span>");
      return p;
    }
    l.slice(0, POSTES_MONTRES).forEach(function (x) {
      var lieu_ = /^Tunnel /.test(x.lieu) ? "au tunnel " + x.lieu.slice(7) : "à " + x.lieu;
      p.ph.push(constat("Sur " + route(x.route) + " " + esc(lieu_) + ", entre " + esc(x.de) + " et " + esc(x.vers) + "\u00a0: <b>" + vehicules(x.ouvre) +
        "</b> véhicules par jour ouvré en " + m.annee + ", l'heure la plus chargée est de " + x.heure + "\u00a0h à " + (x.heure + 1) + "\u00a0h" +
        (x.utilitaires === null ? "" : ", <b>" + nombre(x.utilitaires, "dec") + "\u00a0%</b> d'utilitaires") +
        (x.jours < m.jours_plein ? " (mesuré sur " + x.jours + " jours seulement)" : "") + ".", m.source));
    });
    if (l.length > POSTES_MONTRES) {
      p.ph.push(constat("La commune compte " + pl(l.length, "poste", "postes") + " en tout : ce sont ici les " + POSTES_MONTRES + " plus chargés.", m.source));
    }
    p.note = "Les deux sens réunis, moyenne des jours ouvrés mesurés. Ces postes sont posés sur les routes de l'État : ils ne disent rien d'une rue de quartier, et un chantier ou une déviation change la moyenne d'une année. " +
      "« Utilitaires » est le mot du fichier, qui ne dit pas à partir de quel poids. Un poste placé sur la limite de deux communes n'est donné à aucune.";
    return p;
  }

  // Les trois chiffres les plus éloignés du milieu du classement. À égalité
  // de rang, celui dont la valeur s'écarte le plus de la médiane, mesurée en
  // écarts interquartiles, passe devant.
  function paraDistingue(niv, i, ids, titre) {
    var l = [];
    ids.forEach(function (id) {
      var v = val(niv, i, id);
      if (v === null) return;
      var s = stat(niv, id), p = position(niv, id, v);
      var q1 = s.tri[Math.floor((s.n - 1) * 0.25)], q3 = s.tri[Math.ceil((s.n - 1) * 0.75)];
      l.push({ id: id, v: v, p: p, e: Math.abs(p - 0.5), z: Math.abs(v - s.med) / ((q3 - q1) || 1) });
    });
    l.sort(function (a, b) { return b.e - a.e || b.z - a.z; });
    var ph = l.slice(0, 3).map(function (x) {
      var d = def(niv, x.id), dire = DIRE[x.id] || {}, s = stat(niv, x.id);
      var u = d.fmt === "pct" ? "" : (dire.u || "");
      return '<span class="pt-ph">' + esc(dire.nom || d.nom) + " : <b>" + nombre(x.v, d.fmt, x.id) + u + "</b>, contre " + nombre(s.med, d.fmt, x.id) +
        " au milieu du classement : " + rangTxt(niv, x.id, x.v) + ", " + motBande(niv, x.id, x.p) + "." + marque(sourceDe(niv, x.id)) + "</span>";
    });
    return { titre: titre, ph: ph, liste: true,
             note: "Les trois chiffres les plus éloignés du milieu du classement, parmi " + ids.length + " taux et moyennes." };
  }

  function portraitCommune(i) {
    var z = C.zones[i], P = [];
    P.push({ titre: "Combien de monde y vit", ph: [
      phrase(C, i, "pop", function (v) { return v + " personnes habitent la commune"; }, "la population"),
      phrase(C, i, "dens", function (v) { return "On y compte " + v + " habitants au km²"; }, "la densité"),
      phrase(C, i, "pop_evol", function (v, x) { return "La population a " + (x < 0 ? "baissé" : "augmenté") + " de " + v.replace("-", "") + " en dix ans"; })
    ] });
    P.push({ titre: "Les âges et les nationalités", ph: [
      phrase(C, i, "age_median", function (v) { return "La moitié des habitants a moins de " + v + " ans"; }, "l'âge médian"),
      phrase(C, i, "part_65plus", function (v) { return v + " des habitants ont 65 ans ou plus"; }),
      phrase(C, i, "pct_etr", function (v) { return v + " des habitants n'ont pas la nationalité luxembourgeoise"; }, "la part de résidents étrangers"),
      nationalites(C, i, kb.nat_source + ". Le registre compte plus de personnes que la population officielle : des ordres de grandeur")
    ] });
    P.push(paraLogement(C, i));
    P.push({ titre: "Maisons, immeubles et ménages", ph: [
      phrase(C, i, "part_maisons", function (v) { return v + " des logements sont des maisons individuelles, le reste est en immeubles collectifs"; },
        "la part de maisons individuelles"),
      phrase(C, i, "taille_menage", function (v) { return "Un ménage compte en moyenne " + v + " personnes"; }),
      phrase(C, i, "part_menage_1p", function (v) { return v + " des ménages sont des personnes seules"; })
    ] });
    P.push({ titre: "Le travail et les revenus", ph: [
      phrase(C, i, "sal_med", function (v) { return "La moitié des salariés qui habitent la commune gagne plus de " + v + " € par mois, avant impôt"; }, "le salaire médian"),
      phrase(C, i, "chomage", function (v) { return v + " des actifs qui y habitent sont au chômage"; }, "le taux de chômage"),
      (function () {
        var d = val(C, i, "dist_cap");
        if (d === null) return "";
        var s = stat(C, "dist_cap"), proche = 1;
        s.tri.forEach(function (x) { if (x < d) proche++; });
        return '<span class="pt-ph">Le centre de la commune est à <b>' + (d < 1 ? "moins de 1" : nombre(d, "ent")) + " km</b> du centre de Luxembourg-Ville, à vol d'oiseau : " +
          (proche === 1 ? "1re" : proche + "e") + " commune la plus proche sur " + s.n + ", " + motBande(C, "dist_cap", position(C, "dist_cap", d)) + "." +
          marque(sourceDe(C, "dist_cap")) + "</span>";
      })()
    ], note: "Le STATEC recommande la prudence sur le chômage par commune : les personnes sont rattachées par code postal, et certains codes couvrent plusieurs communes." });

    var ecole = { titre: "Les enfants et les écoles", ph: [
      phrase(C, i, "part_moins15", function (v) { return v + " des habitants ont moins de 15 ans"; }, "la part des moins de 15 ans"),
      phrase(C, i, "eleves_classe", function (v) {
        var e = val(C, i, "eleves"), c = val(C, i, "classes");
        return "À l'école fondamentale, une classe compte en moyenne " + v + " élèves" +
          (e !== null && c !== null ? " (<b>" + nombre(e, "ent") + "</b> élèves dans <b>" + nombre(c, "ent") + "</b> classes)" : "");
      }, "le nombre d'élèves par classe")
    ], note: "" };
    if (echecEcoles) ecole.ph.push('<span class="pt-ph pt-absent">La liste des écoles n\'a pas pu être chargée.</span>');
    else if (!ecoles) ecole.ph.push('<span class="pt-ph pt-absent">Lecture de la liste des écoles…</span>');
    else {
      var e = ecoles.communes[z.lau] || { ef: [], ly: [], sea: { tot: 0 } };
      ecole.ph.push(phraseEcoles((e.ef || []).map(function (x) { return x.n; }), (e.ly || []).map(function (x) { return x.n; }),
        (e.sea && e.sea.tot) || 0, "la commune", sourceEcoles()));
      ecole.note = "La liste du ministère date de 2021 et inscrit souvent une seule école par commune, même quand elle a plusieurs bâtiments.";
    }
    P.push(ecole);
    P.push(paraTransports(C, i, "la commune"));
    P.push(paraTrafic(i));
    P.push(paraDistingue(C, i, DISTINCTS, "Ce qui la distingue des autres communes"));
    return P;
  }

  function portraitQuartier(i) {
    var P = [], src = Q.inds.pop ? Q.inds.pop.source : "";
    P.push({ titre: "Qui y vit", ph: [
      phrase(Q, i, "pop", function (v) { return v + " personnes habitent le quartier"; }, "la population"),
      phrase(Q, i, "age_median", function (v) { return "La moitié des habitants a moins de " + v + " ans"; }),
      phrase(Q, i, "part_moins15", function (v) { return v + " des habitants ont moins de 15 ans"; }),
      phrase(Q, i, "part_65plus", function (v) { return v + " ont 65 ans ou plus"; }),
      phrase(Q, i, "pct_etr", function (v) { return v + " des habitants n'ont pas la nationalité luxembourgeoise"; }),
      phrase(Q, i, "nb_nations", function (v) { return "On y compte " + v + " nationalités"; }),
      nationalites(Q, i, kb.quartiers.nat_source || src)
    ] });
    var lg = paraLogement(Q, i);
    lg.ph = lg.ph.map(function (h) { return h.replace("pour cette commune", "pour ce quartier"); });
    P.push(lg);
    var autour = { titre: "Les écoles et les arrêts du quartier", ph: [], note: "" };
    if (ecoles && Q.ecoles) {
      var e = Q.ecoles[i];
      autour.ph.push(phraseEcoles(e.ef, e.ly, e.sea, "le quartier", sourceEcoles() + " Calcul du site : un établissement est compté dans le quartier dont le contour contient son adresse"));
    }
    var t = paraTransports(Q, i, "le quartier");
    autour.ph = autour.ph.concat(t.ph);
    autour.note = t.note;
    P.push(autour);
    P.push(paraDistingue(Q, i, DISTINCTS_Q, "Ce qui le distingue des autres quartiers"));
    return P;
  }

  function rendreParas(P) {
    return P.map(function (p) {
      var ph = p.ph.filter(function (x) { return x; });
      if (!ph.length) return "";
      return '<section class="pt-para"><h3>' + esc(p.titre) + "</h3>" +
        (p.liste ? '<ol class="pt-trois">' + ph.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>" : '<div class="pt-phs">' + ph.join("") + "</div>") +
        (p.note ? '<p class="pt-note">' + esc(p.note) + "</p>" : "") + (p.note2 ? '<p class="pt-note pt-limites">' + esc(p.note2) + "</p>" : "") + "</section>";
    }).join("");
  }

  // ---------- La bande de profil ----------
  //
  // Un trait par chiffre, du plus bas au plus élevé des communes. Le losange
  // est placé selon le rang, et non selon la valeur : la capitale est si loin
  // devant en densité que, à la valeur, les quatre-vingt-dix-neuf autres
  // tiendraient dans le premier dixième du trait. La médiane est donc au
  // milieu, et les trois bornes sont écrites en chiffres.
  function bandeProfil(niv, i, lignes) {
    var h = '<div class="pt-profil">';
    lignes.forEach(function (l) {
      var id = l[0];
      if (!niv.inds[id]) return;
      var v = val(niv, i, id), d = def(niv, id), s = stat(niv, id), u = d.fmt === "pct" ? "" : ((DIRE[id] || {}).u || "");
      h += '<div class="pt-b' + (v === null ? " vide" : "") + '"><div class="pt-b-tete"><span>' + esc(l[1]) + "</span><b>" +
        (v === null ? "non publié" : nombre(v, d.fmt, id) + u) + "</b></div>" +
        '<div class="pt-b-axe"' + (v === null ? "" : ' title="' + esc(rangTxt(niv, id, v) + ", " + SENS_RANG) + '"') + '><i class="pt-b-med"></i>' +
        (v === null ? "" : '<i class="pt-b-pt" style="left:' + (position(niv, id, v) * 100).toFixed(1) + '%"></i>') + "</div>" +
        '<div class="pt-b-bornes"><span>' + nombre(s.min, d.fmt, id) + "</span><span>médiane " + nombre(s.med, d.fmt, id) + "</span><span>" + nombre(s.max, d.fmt, id) + "</span></div></div>";
    });
    return h + "</div>";
  }

  // ---------- Le portrait ----------

  function semblables(nom) {
    var s = (window.TROUVER && window.TROUVER.semblables) ? window.TROUVER.semblables(nom, 5) : [];
    if (!s.length) return "";
    return '<section class="pt-para pt-sem pt-ecran"><h3>Les communes qui lui ressemblent</h3>' +
      "<p>Par les salaires, la densité, l'âge, les ménages et les prix, le même calcul que dans « Trouver ma commune ».</p>" +
      '<div class="pt-liens">' + s.map(function (x) {
        return '<button type="button" class="pt-lien" data-commune="' + esc(x.c.nom) + '"><b>' + esc(x.c.nom) + "</b><span>" + canton(x.c.canton) + "</span></button>";
      }).join("") + "</div></section>";
  }

  // « Comparer avec… » : un champ où taper le nom d'une commune, et les cinq
  // communes au profil proche, à un clic.
  function comparerAvec(nom) {
    var s = (window.TROUVER && window.TROUVER.semblables) ? window.TROUVER.semblables(nom, 5) : [];
    // Les communes gardées passent avant les voisines de profil : ce sont
    // celles que la personne a déjà retenues.
    var g = gardees().filter(function (n) { return n !== nom; });
    s = s.filter(function (x) { return g.indexOf(x.c.nom) < 0; });
    return '<section class="pt-para pt-cmp-avec pt-ecran" id="pt-cmp-avec"><h3>Comparer ' + esc(nom) + " avec une autre commune</h3>" +
      "<p>Les mêmes chiffres côte à côte, et pour chacun une phrase qui dit l'écart.</p>" +
      '<div class="pt-choix-l"><input type="text" id="pt-cmp-nom" list="pt-communes" autocomplete="off" spellcheck="false" aria-label="Commune à comparer avec ' + esc(nom) +
      '" aria-describedby="pt-cmp-aide" placeholder="Tapez les premières lettres"><button type="button" class="btn petit" id="pt-cmp-voir">Comparer</button></div>' +
      (g.length ? '<h4 class="pt-cmp-sel">Ma sélection</h4><div class="pt-liens">' + g.map(function (n) {
        return '<button type="button" class="pt-lien" data-comparer="' + esc(n) + '"><b>' + esc(n) + "</b><span>comparer avec " + esc(nom) + "</span></button>";
      }).join("") + "</div>" : "") +
      '<p class="aide-champ" id="pt-cmp-aide" role="status">' + (s.length ? "Ou, d'un clic, avec l'une des communes qui lui ressemblent :" : "Les cent communes du pays sont dans la liste.") + "</p>" +
      (s.length ? '<div class="pt-liens">' + s.map(function (x) {
        return '<button type="button" class="pt-lien" data-comparer="' + esc(x.c.nom) + '"><b>' + esc(x.c.nom) + "</b><span>comparer avec " + esc(nom) + "</span></button>";
      }).join("") + "</div>" : "") + "</section>";
  }

  function vuePortrait() {
    var i = indexDe(C, etat.commune);
    if (i < 0) { etat.commune = "Luxembourg"; i = indexDe(C, "Luxembourg"); }
    var z = C.zones[i];
    var h = '<div class="card pt-choix"><label for="pt-commune">Quelle commune ?</label>' +
      '<div class="pt-choix-l"><input type="text" id="pt-commune" list="pt-communes" autocomplete="off" spellcheck="false" value="' + esc(z.nom) +
      '" placeholder="Tapez les premières lettres">' + listeCommunes() + '<button type="button" class="btn petit" id="pt-voir">Lire le portrait</button></div>' +
      '<p class="aide-champ" id="pt-commune-aide">Les cent communes du pays : effacez le nom et tapez quelques lettres. Un clic sur la carte ouvre aussi une commune.</p></div>';

    h += '<div class="pt-grille"><article class="pt-texte" id="pt-texte"><header><h2>' + esc(z.nom) + '</h2><p class="pt-canton">' + canton(z.canton, true) +
      " · un portrait en phrases, écrit à partir des chiffres publiés</p>" +
      outils(boutonGarder(z.nom, false) + '<button type="button" class="btn ghost petit" id="pt-vers-cmp">Comparer avec…</button>') + "</header>" + phraseSens() +
      rendreParas(portraitCommune(i)) + semblables(z.nom) + comparerAvec(z.nom) +
      '<section class="pt-para pt-ecran"><h3>Aller plus loin avec cette commune</h3><p class="pt-actions">' +
      '<button type="button" class="btn ghost petit" data-vers="trouver">La classer selon mes critères</button>' +
      '<button type="button" class="btn ghost petit" data-vers="budget">Mon budget dans cette commune</button>' +
      '<button type="button" class="btn ghost petit" data-vers="lignes">Ses bus, trams et trains</button>' +
      '<button type="button" class="btn ghost petit" data-vers="cartes">Tous ses chiffres sur la carte</button>' +
      '<button type="button" class="btn ghost petit" data-vers="carte">Comparer des adresses précises</button></p></section></article>';

    h += '<aside class="pt-cote"><div class="card pt-carte-bloc"><h3>' + esc(z.nom) + " dans le pays</h3>" +
      carte(C, function (j) { return j === i ? "sel" : ""; }, function (j) { return C.zones[j].nom; },
        "Carte du Luxembourg, la commune de " + z.nom + " mise en avant", z.c) +
      '<p class="pt-leg"><i class="pt-leg-sel"></i>' + esc(z.nom) + ", entourée d'un cercle</p>" + legendeGarde() + "</div>" +
      '<div class="card pt-profil-bloc"><h3>Son profil en onze chiffres</h3>' + bandeProfil(C, i, BANDE_PROFIL) +
      '<p class="pt-note"><i class="pt-leg-pt"></i>Le losange place la commune selon son rang, du chiffre le plus bas des communes, à gauche, au plus élevé, à droite. Le petit trait marque la médiane.</p></div></aside></div>';

    if (z.lau === LAU_CAPITALE && Q) h += vueQuartiers();
    return h;
  }

  // ---------- La comparaison de deux ou trois communes ----------
  //
  // Les mêmes lignes que le portrait, rangées sous les mêmes titres, et pour
  // chaque ligne une phrase qui dit l'écart. Quatre règles, écrites aussi dans
  // la note « Comment lire » :
  //   1. L'écart est toujours donné dans l'unité du chiffre. Il se calcule sur
  //      les chiffres tels qu'ils sont affichés, pour que la soustraction que
  //      fait le lecteur tombe juste.
  //   2. Le pourcentage ne suit que là où il a un sens : un loyer, un prix, un
  //      salaire, un effectif, une densité. Entre deux parts de population,
  //      l'écart se dit en points.
  //   3. Sous un seuil fixé ici une fois, la phrase dit « à peu près le même ».
  //   4. Un chiffre absent d'un côté se dit absent : aucune comparaison n'est
  //      tirée d'un chiffre que la base n'a pas.
  // Et aucun mot de jugement : « plus élevé », « plus bas », « plus proche ».

  var SEUIL_PROCHE = { rel: 0.02, points: 0.5 };
  // À partir du double, « 3,6 fois le chiffre de… » se lit mieux que « 259 % de plus ».
  var FOIS_DES = 2;

  // Les titres sont ceux des paragraphes du portrait, dans le même ordre.
  var CMP_THEMES = [
    ["Combien de monde y vit", ["pop", "dens", "pop_evol"]],
    ["Les âges et les nationalités", ["age_median", "part_65plus", "pct_etr"]],
    ["Ce que coûte un logement", ["loyer_appt", "prix_appt_m2", "prix_maison_m2"], RESERVE_ANNONCES],
    ["Maisons, immeubles et ménages", ["part_maisons", "taille_menage", "part_menage_1p"]],
    ["Le travail et les revenus", ["sal_med", "chomage", "dist_cap"],
      "Le STATEC recommande la prudence sur le chômage par commune : les personnes sont rattachées par code postal, et certains codes couvrent plusieurs communes."],
    ["Les enfants et les écoles", ["part_moins15", "eleves_classe"]],
    ["Se déplacer sans voiture", ["arrets", "lignes_n", "tp_cap"],
      "Un arrêt est compté quand son point tombe à l'intérieur du contour de la commune ; chaque quai compte pour un arrêt."]
  ];

  // Pour chaque ligne : le sujet de la phrase, son genre (f), l'unité au
  // singulier et au pluriel, et pc quand un pourcentage a un sens. Les parts
  // (format « pct » de la base) n'ont ni unité ni pourcentage : des points.
  var EUR = [" €", " €"];
  var CMP = {
    pop: { s: "La population", f: 1, u: [" habitant", " habitants"], pc: 1 },
    dens: { s: "La densité", f: 1, u: [" habitant au km²", " habitants au km²"], pc: 1 },
    pop_evol: { s: "La croissance de la population en dix ans", f: 1 },
    age_median: { s: "L'âge médian", u: [" an", " ans"] },
    part_65plus: { s: "La part des 65 ans et plus", f: 1 },
    pct_etr: { s: "La part de résidents étrangers", f: 1 },
    nb_nations: { s: "Le nombre de nationalités présentes", u: [" nationalité", " nationalités"] },
    loyer_appt: { s: "Le loyer mensuel annoncé d'un appartement", u: EUR, pc: 1 },
    prix_appt_m2: { s: "Le prix annoncé d'un appartement au m²", u: EUR, pc: 1 },
    prix_maison_m2: { s: "Le prix annoncé d'une maison au m²", u: EUR, pc: 1 },
    part_maisons: { s: "La part de maisons individuelles", f: 1 },
    taille_menage: { s: "La taille moyenne des ménages", f: 1, u: [" personne", " personnes"] },
    part_menage_1p: { s: "La part des ménages d'une seule personne", f: 1 },
    sal_med: { s: "Le salaire mensuel médian des habitants", u: EUR, pc: 1 },
    chomage: { s: "Le taux de chômage" },
    dist_cap: { s: "La distance au centre de la capitale", f: 1, u: [" km", " km"], dist: 1 },
    part_moins15: { s: "La part des moins de 15 ans", f: 1 },
    eleves_classe: { s: "Le nombre d'élèves par classe à l'école fondamentale", u: [" élève", " élèves"] },
    arrets: { s: "Le nombre d'arrêts de transport public", u: [" arrêt", " arrêts"], pc: 1 },
    lignes_n: { s: "Le nombre de lignes de transport public", u: [" ligne", " lignes"], pc: 1 },
    // tp : un temps de trajet. « Plus court », « plus long », et sans objet pour la capitale.
    tp_cap: { s: "Le trajet en transport public jusqu'au centre de la capitale", u: [" min", " min"], tp: 1 }
  };

  // Deux communes portent un article dans leur nom : « au Lac de la
  // Haute-Sûre », « dans la Vallée de l'Ernz ». Toutes les autres prennent
  // « à » et « de », avec l'élision devant une voyelle.
  var ARTICLES = { "Lac de la Haute-Sûre": "le", "Vallée de l'Ernz": "la" };
  // Un quartier se nomme avec son mot devant : « dans le quartier Gare », et
  // non « à Gare », que personne ne dit.
  function lieu(nom, prep) {
    var art = ARTICLES[nom], n = esc(nom);
    if (NC === Q) return (prep === "a" ? "dans le" : (prep === "de" ? "du" : prep + " le")) + " quartier " + n;
    if (prep === "a") return art === "le" ? "au " + n : (art === "la" ? "dans la " + n : "à " + n);
    if (prep === "de") return art === "le" ? "du " + n : (art === "la" ? "de la " + n : esc(de(nom)));
    return prep + " " + (art ? art + " " : "") + n;
  }
  // « qu'à Mersch », « qu'au Lac… », mais « que dans la Vallée… ».
  function que(s) { return (/^[aàâeéiouy]/i.test(s) ? "qu'" : "que ") + s; }

  function precision(id) { var f = def(NC, id).fmt; return f === "pct" ? 1 : (f === "dec" ? (FINS[id] ? 2 : 1) : 0); }
  function arrondi(x, id) { var k = Math.pow(10, precision(id)); return Math.round(x * k) / k; }
  // « 1,5 personne », « 2 personnes » : le pluriel commence à deux.
  function unitePl(id, x) { var u = CMP[id].u || ["", ""]; return u[Math.abs(x) >= 2 ? 1 : 0]; }
  // court : entre parenthèses, une unité longue (« habitants au km² ») n'est
  // pas répétée, l'écart qui précède l'a déjà dite. « € », « ans » et « km » restent.
  function cmpVal(id, v, court) {
    var f = def(NC, id).fmt, u = f === "pct" ? "" : unitePl(id, v);
    return nombre(v, f, id) + (court && u.length > 4 ? "" : u);
  }
  function cmpEcart(id, e) {
    var f = def(NC, id).fmt;
    if (f === "pct") return nombre(e, "dec") + (e >= 2 ? " points" : " point");
    return nombre(e, f, id) + unitePl(id, e);
  }
  function ecartDe(id, a, b) { return arrondi(Math.abs(a - b), id); }
  // Sous le seuil : un demi-point entre deux parts, 2 % du plus petit des
  // deux chiffres pour tout le reste.
  function proche(id, a, b) {
    var e = ecartDe(id, a, b);
    if (e === 0) return true;
    if (def(NC, id).fmt === "pct") return e < SEUIL_PROCHE.points;
    var m = Math.min(Math.abs(a), Math.abs(b));
    return m > 0 && e / m < SEUIL_PROCHE.rel;
  }
  // Le pourcentage se rapporte à la commune qui suit « que » : c'est elle la référence.
  function suitePct(id, a, ref, nomRef) {
    if (!CMP[id].pc || !(a > 0) || !(ref > 0) || a === ref) return "";
    var r = a / ref;
    if (r >= FOIS_DES) return ", soit <b>" + (r >= 10 ? nombre(r, "ent") : nombre(r, "dec")) + " fois</b> le chiffre " + lieu(nomRef, "de");
    return ", soit <b>" + Math.round(100 * Math.abs(a - ref) / ref) + " %</b> de " + (a > ref ? "plus" : "moins");
  }

  function absents(id, noms) {
    if (CMP[id].dist || CMP[id].tp) return "sans objet pour Luxembourg, qui est la capitale";
    return (CMP[id].f ? "non publiée " : "non publié ") + noms.map(function (n) { return lieu(n, "pour"); }).join(" ni ");
  }

  // La phrase d'une ligne pour deux communes. A est la commune lue, B celle à
  // laquelle on la rapporte : l'ordre est celui que le lecteur a choisi.
  function dire2(id, A, B) {
    var c = CMP[id], e = ecartDe(id, A.v, B.v), va = cmpVal(id, A.v, true), vb = cmpVal(id, B.v, true);
    if (c.dist) {
      if (e === 0) return "Le centre de la capitale est à la même distance " + lieu(A.nom, "de") + " et " + lieu(B.nom, "de") + " : " + va + ", à vol d'oiseau.";
      if (proche(id, A.v, B.v)) {
        return "Le centre de la capitale est à peu près à la même distance " + lieu(A.nom, "de") + " (" + va + ") et " + lieu(B.nom, "de") + " (" + vb + "), à vol d'oiseau.";
      }
      return "Le centre de la capitale est " + (A.v < B.v ? "plus proche" : "plus éloigné") + " de <b>" + cmpEcart(id, e) + "</b> " + lieu(A.nom, "depuis") +
        " (" + va + ") " + que(lieu(B.nom, "depuis")) + " (" + vb + "), à vol d'oiseau.";
    }
    if (c.tp) {
      var matin = ", un matin de semaine, d'arrêt à arrêt.";
      if (e === 0) return c.s + " prend le même temps " + lieu(A.nom, "depuis") + " et " + lieu(B.nom, "depuis") + " : " + va + matin;
      return c.s + " est " + (A.v < B.v ? "plus court" : "plus long") + " de <b>" + cmpEcart(id, e) + "</b> " + lieu(A.nom, "depuis") +
        " (" + va + ") " + que(lieu(B.nom, "depuis")) + " (" + vb + ")" + matin;
    }
    var meme = c.f ? "la même" : "le même";
    if (e === 0) return c.s + " est " + meme + " " + lieu(A.nom, "a") + " et " + lieu(B.nom, "a") + " : " + cmpVal(id, A.v) + ".";
    if (proche(id, A.v, B.v)) {
      return c.s + " est à peu près " + meme + " " + lieu(A.nom, "a") + " (" + va + ") et " + lieu(B.nom, "a") + " (" + vb + ") : <b>" + cmpEcart(id, e) + "</b> d'écart.";
    }
    return c.s + " est " + (A.v > B.v ? (c.f ? "plus élevée" : "plus élevé") : (c.f ? "plus basse" : "plus bas")) + " de <b>" + cmpEcart(id, e) + "</b> " +
      lieu(A.nom, "a") + " (" + va + ") " + que(lieu(B.nom, "a")) + " (" + vb + ")" + suitePct(id, A.v, B.v, B.nom) + ".";
  }

  // Pour trois communes, la phrase les range, puis dit l'écart entre les deux bouts.
  function dire3(id, L) {
    var c = CMP[id], court = c.dist || c.tp, t = L.slice().sort(function (x, y) { return court ? x.v - y.v : y.v - x.v; });
    var haut = court ? t[2] : t[0], bas = court ? t[0] : t[2], e = ecartDe(id, haut.v, bas.v);
    // Pour des quartiers, le mot « quartier » n'est dit qu'une fois, en tête de l'énumération.
    function enum_(prep) {
      return t.map(function (x, k) { return (NC === Q && k ? esc(x.nom) : lieu(x.nom, prep)) + " (" + cmpVal(id, x.v, true) + ")"; });
    }
    var lesTrois = NC === Q ? "les trois quartiers" : "les trois communes";
    if (c.tp) {
      if (e === 0) return c.s + " prend le même temps depuis les trois communes : " + cmpVal(id, haut.v) + ", un matin de semaine, d'arrêt à arrêt.";
      return c.s + " est le plus court " + enum_("depuis").join(", puis ") + " : <b>" + cmpEcart(id, e) + "</b> d'écart entre la première et la dernière, un matin de semaine, d'arrêt à arrêt.";
    }
    if (c.dist) {
      if (proche(id, haut.v, bas.v)) return "Le centre de la capitale est à peu près à la même distance des trois communes : " + listeEt(L.map(function (x) { return esc(x.nom) + " (" + cmpVal(id, x.v) + ")"; })) + ", à vol d'oiseau.";
      return "Le centre de la capitale est le plus proche " + enum_("depuis").join(", puis ") + " : <b>" + cmpEcart(id, e) + "</b> d'écart entre la première et la dernière, à vol d'oiseau.";
    }
    if (e === 0) return c.s + " est " + (c.f ? "la même" : "le même") + " dans " + lesTrois + " : " + cmpVal(id, haut.v) + ".";
    if (proche(id, haut.v, bas.v)) {
      return c.s + " est à peu près " + (c.f ? "la même" : "le même") + " dans " + lesTrois + " : " +
        listeEt(L.map(function (x) { return esc(x.nom) + " (" + cmpVal(id, x.v) + ")"; })) + ".";
    }
    return c.s + " est " + (c.f ? "la plus élevée " : "le plus élevé ") + enum_("a").join(", puis ") + " : <b>" + cmpEcart(id, e) +
      "</b> d'écart entre " + (NC === Q ? "le premier et le dernier" : "la première et la dernière") + suitePct(id, haut.v, bas.v, bas.nom) + ".";
  }

  function listeEt(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " et " + l[l.length - 1] : (l[0] || ""); }

  // La phrase d'une ligne, quel que soit le nombre de communes et de chiffres
  // présents. compare vaut false quand la base ne permet aucune comparaison.
  function direLigne(id, L) {
    var la = L.filter(function (x) { return x.v !== null; }), sans = L.filter(function (x) { return x.v === null; }).map(function (x) { return x.nom; });
    var c = CMP[id];
    if (!la.length) {
      if (L.length > 2 && !c.dist && !c.tp) return { compare: false, html: c.s + " n'est " + (c.f ? "publiée" : "publié") + " pour " + (NC === Q ? "aucun des trois quartiers" : "aucune des trois communes") + "." };
      return { compare: false, html: c.s + " : " + absents(id, sans) + "." };
    }
    if (la.length === 1) {
      return { compare: false, html: c.s + " : " + absents(id, sans) + ", donc pas de comparaison. " + cap(lieu(la[0].nom, "a")) + " : " + cmpVal(id, la[0].v) + "." };
    }
    var h = la.length === 2 ? dire2(id, la[0], la[1]) : dire3(id, la);
    if (sans.length) h += " " + cap(absents(id, sans)) + ".";
    return { compare: true, html: h };
  }

  // Le rang écrit court, sous le chiffre. Pour la distance, on compte depuis
  // la plus proche : « 3e rang » d'une distance ne dirait rien à personne.
  function rangProche(id, v) { var r = 1; stat(C, id).tri.forEach(function (x) { if (x < v) r++; }); return r; }
  function rangCourt(id, v) {
    if (CMP[id].dist || CMP[id].tp) { var r = rangProche(id, v); return (r === 1 ? "1re" : r + "e") + (CMP[id].tp ? " plus rapide sur " : " plus proche sur ") + stat(C, id).n; }
    return ordinal(rang(NC, id, v)) + " rang sur " + stat(NC, id).n;
  }

  function lignesCmp(idx, themes) {
    var l = [];
    (themes || CMP_THEMES).forEach(function (t) {
      t[1].forEach(function (id) {
        // Les arrêts et les lignes n'existent qu'une fois la base des horaires lue.
        if ((id === "arrets" || id === "lignes_n") && !transports) return;
        // Le temps de trajet n'existe qu'une fois sa base lue, et pour les communes seulement.
        if (id === "tp_cap" && (NC !== C || !C.extra.tp_cap)) return;
        l.push({ id: id, theme: t[0], L: idx.map(function (i) {
          var v = val(NC, i, id);
          return { nom: NC.zones[i].nom, v: v === null ? null : arrondi(v, id) };
        }) });
      });
    });
    return l;
  }

  var MARQUES = ["a", "b", "c"], LETTRES = ["A", "B", "C"];

  function ligneCmp(x) {
    var id = x.id, d = def(NC, id), s = stat(NC, id), dire = DIRE[id] || {}, u = d.fmt === "pct" ? "" : (dire.u || "");
    // La distance et le trajet disent leur sens dans le rang même (« 3e plus proche »).
    var sens = CMP[id].dist || CMP[id].tp ? "" : ' <span class="pt-c-sens">rang ' + SENS_RANG + "</span>";
    var h = '<div class="pt-c-l" data-ligne="' + id + '"><h4>' + esc(dire.nom || d.nom) + sens + '</h4><ul class="pt-c-vals">';
    x.L.forEach(function (c, k) {
      h += '<li><i class="pt-c-pt ' + MARQUES[k] + '" aria-hidden="true"></i><span class="pt-c-nom">' + esc(c.nom) + "</span>" +
        (c.v === null ? '<span class="pt-c-v vide">' + (CMP[id].dist || CMP[id].tp ? "sans objet" : "non publié") + "</span>" :
          '<b class="pt-c-v">' + nombre(c.v, d.fmt, id) + u + '</b><span class="pt-c-rg">' + rangCourt(id, c.v) + "</span>") + "</li>";
    });
    h += "</ul>";
    // Ici les marques sont placées selon la valeur, entre le chiffre le plus
    // bas et le plus élevé des cent communes : c'est l'écart que l'on veut
    // voir, pas le rang. Les lettres sont décalées en hauteur pour que deux
    // chiffres voisins ne se recouvrent pas.
    if (s.n > 1 && s.max > s.min) {
      var pos = function (v) { return (100 * (v - s.min) / (s.max - s.min)).toFixed(1); };
      h += '<div class="pt-c-axe" aria-hidden="true"><i class="pt-b-med" style="left:' + pos(s.med) + '%"></i>';
      x.L.forEach(function (c, k) {
        if (c.v !== null) h += '<i class="pt-c-pt ' + MARQUES[k] + '" style="left:' + pos(Math.max(s.min, Math.min(s.max, c.v))) + '%"></i>';
      });
      h += '</div><div class="pt-b-bornes" aria-hidden="true"><span>' + nombre(s.min, d.fmt, id) + "</span><span>médiane " + nombre(s.med, d.fmt, id) +
        "</span><span>" + nombre(s.max, d.fmt, id) + "</span></div>";
    }
    var p = direLigne(id, x.L);
    return h + '<p class="pt-c-ph' + (p.compare ? "" : " pt-absent") + '">' + p.html + marque(sourceDe(NC, id)) + "</p></div>";
  }

  // Les trois lignes où les rangs s'écartent le plus. Seules comptent les
  // lignes où chaque commune comparée a un chiffre.
  function resumeCmp(lignes) {
    var l = [];
    lignes.forEach(function (x, ordre) {
      if (x.L.some(function (c) { return c.v === null; })) return;
      var r = x.L.map(function (c) { return CMP[x.id].dist || CMP[x.id].tp ? rangProche(x.id, c.v) : rang(NC, x.id, c.v); });
      l.push({ x: x, r: r, e: Math.max.apply(null, r) - Math.min.apply(null, r), ordre: ordre });
    });
    var n = l.length;
    l = l.filter(function (y) { return y.e > 0; }).sort(function (a, b) { return b.e - a.e || a.ordre - b.ordre; }).slice(0, 3);
    if (!l.length) return "";
    var trois = lignes[0].L.length > 2;
    var h = '<section class="pt-para pt-c-resume"><h3>Là où leurs rangs s\'écartent le plus</h3><ol class="pt-trois">';
    l.forEach(function (y) {
      var id = y.x.id, s = stat(NC, id), dist = CMP[id].dist;
      h += "<li>" + esc(dist ? "Proximité du centre de la capitale" : ((DIRE[id] || {}).nom || def(NC, id).nom)) + " : " +
        y.x.L.map(function (c, k) { return esc(c.nom) + " au " + ordinal(y.r[k]) + " rang"; }).join(", ") + ", " +
        (dist ? "sur " + s.n + " communes, la capitale mise à part" : (s.n < NC.total ? "sur les " + s.n + " " + NC.mot + " où ce chiffre est publié" : "sur " + s.n + " " + NC.mot)) +
        ", soit <b>" + y.e + " rang" + (y.e > 1 ? "s" : "") + "</b> d'écart" + (trois ? " entre les deux extrêmes" : "") + ".</li>";
    });
    return h + '</ol><p class="pt-note">Les ' + (l.length > 1 ? (l.length > 2 ? "trois" : "deux") + " lignes où les rangs sont les plus éloignés" : "seule ligne où les rangs diffèrent") + ", parmi les " + n +
      " lignes où un chiffre est publié pour " + (NC === Q ? "chacun. Le 1er rang est le chiffre le plus élevé, pas le « meilleur »." :
        "chacune. Le 1er rang est le chiffre le plus élevé, pas le « meilleur » ; pour la proximité, c'est la commune la plus proche.") + "</p></section>";
  }

  // La liste où l'on tape un nom. Les communes de la sélection viennent en
  // tête, étiquetées : une liste de saisie n'a pas de titres de groupe,
  // l'étiquette en tient lieu.
  function listeCommunes() {
    var noms = C.zones.map(function (c) { return c.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    var d = window.SELECTION ? window.SELECTION.dAbord(noms) : { choisies: [], autres: noms };
    return '<datalist id="pt-communes">' + d.choisies.map(function (n) { return '<option value="' + esc(n) + '" label="Ma sélection">Ma sélection</option>'; }).join("") +
      d.autres.map(function (n) { return '<option value="' + esc(n) + '">'; }).join("") + "</datalist>";
  }

  // Imprimer et copier le lien : les deux mêmes boutons sous un portrait et
  // sous une comparaison. La confirmation est écrite dans une zone annoncée
  // aux lecteurs d'écran, et le champ de secours ne se montre que si le
  // navigateur refuse l'accès au presse-papiers.
  function outils(avant) {
    return '<div class="pt-outils">' + (avant || "") +
      '<button type="button" class="btn ghost petit" data-outil="imprimer">Imprimer</button>' +
      '<button type="button" class="btn ghost petit" data-outil="copier">Copier le lien</button>' +
      '<span class="pt-copie" role="status" aria-live="polite"></span>' +
      '<input type="text" class="pt-lien-champ" readonly hidden aria-label="Lien de cette page, à copier"></div>';
  }

  function paireParDefaut() {
    var a = etat.commune, s = (window.TROUVER && window.TROUVER.semblables) ? window.TROUVER.semblables(a, 1) : [];
    return [a, s.length ? s[0].c.nom : (a === "Luxembourg" ? "Esch-sur-Alzette" : "Luxembourg")];
  }

  // Ne garde que des communes de la base, sans doublon, trois au plus.
  function nettoyerCmp(noms) {
    var l = [];
    (noms || []).forEach(function (n) { var c = communeDe(n); if (c && l.indexOf(c.nom) < 0 && l.length < 3) l.push(c.nom); });
    return l;
  }

  function vueComparer() {
    NC = C;
    etat.cmp = nettoyerCmp(etat.cmp);
    if (etat.cmp.length < 2) etat.cmp = nettoyerCmp(etat.cmp.concat(paireParDefaut()));
    var noms = etat.cmp, idx = noms.map(function (n) { return indexDe(C, n); });
    var h = '<div class="card pt-choix pt-c-choix"><h2>Les communes à comparer</h2><div class="pt-c-champs">';
    [0, 1, 2].forEach(function (k) {
      h += '<div class="pt-c-champ"><label for="pt-c-' + k + '"><i class="pt-c-pt ' + MARQUES[k] + '" aria-hidden="true"></i>Commune ' + LETTRES[k] + (k === 2 ? " (facultative)" : "") + "</label>" +
        '<input type="text" id="pt-c-' + k + '" data-slot="' + k + '" list="pt-communes" autocomplete="off" spellcheck="false" value="' + esc(noms[k] || "") +
        '" placeholder="' + (k === 2 ? "Une troisième commune" : "Tapez les premières lettres") + '">' +
        (k === 2 && noms[2] ? '<button type="button" class="chip" id="pt-c-retirer">Retirer la troisième</button>' : "") + "</div>";
    });
    h += "</div>" + listeCommunes() + '<p class="aide-champ" id="pt-c-aide" role="status">Effacez un nom et tapez quelques lettres pour en changer. Le chiffre de la commune A est lu par rapport à celui de la commune B.</p></div>';

    var lignes = lignesCmp(idx);
    h += '<div class="pt-grille"><article class="pt-texte pt-cmp" id="pt-texte"><header><h2 tabindex="-1" id="pt-c-titre">' + listeEt(noms.map(esc)) +
      '</h2><p class="pt-canton">' + listeEt(idx.map(function (i) { return C.zones[i].canton; }).filter(function (x, k, a) { return a.indexOf(x) === k; }).map(function (c, k) { return canton(c, k === 0); })) +
      " · " + (noms.length > 2 ? "trois" : "deux") + " communes côte à côte, ligne par ligne</p>" + outils() + "</header>" + resumeCmp(lignes);
    CMP_THEMES.forEach(function (t) {
      var l = lignes.filter(function (x) { return x.theme === t[0]; });
      h += '<section class="pt-para pt-c-theme"><h3>' + esc(t[0]) + "</h3>";
      if (!l.length) {
        h += '<p class="pt-absent">' + (echecLignes ? "La base des lignes n'a pas pu être chargée : rechargez la page pour lire ces lignes." : "Lecture des arrêts et des lignes…") + "</p></section>";
        return;
      }
      h += l.map(ligneCmp).join("") + (t[2] ? '<p class="pt-note">' + esc(t[2]) + "</p>" : "") +
        (t[1].indexOf("tp_cap") >= 0 && C.extra.tp_cap ? '<p class="pt-note pt-limites">' + esc(window.TRAJET.limites()) + "</p>" : "") + "</section>";
    });
    h += '<section class="pt-para pt-c-suite pt-ecran"><h3>Lire chaque commune en entier</h3><p class="pt-note">Les écoles, les gares et les nationalités ne se comparent pas en une ligne : elles sont dans le portrait de chaque commune.</p><div class="pt-liens">' +
      noms.map(function (n) { return '<button type="button" class="pt-lien" data-commune="' + esc(n) + '"><b>' + esc(n) + "</b><span>son portrait</span></button>"; }).join("") +
      "</div></section></article>";

    preparerTraces(C);
    var lettres = "";
    idx.forEach(function (i, k) {
      // La lettre est posée à côté du centre, pas dessus : une petite commune resterait cachée dessous.
      var z = C.zones[i], x = (C.cadre.x(z.c[1]) + 10).toFixed(1), y = (C.cadre.y(z.c[0]) - 10).toFixed(1);
      lettres += '<g class="pt-c-rep"><circle cx="' + x + '" cy="' + y + '" r="8"/><text x="' + x + '" y="' + y + '" dy="3.6" text-anchor="middle">' + LETTRES[k] + "</text></g>";
    });
    h += '<aside class="pt-cote"><div class="card pt-carte-bloc"><h3>Où elles sont dans le pays</h3>' +
      carte(C, function (j) { return idx.indexOf(j) >= 0 ? "sel" : ""; }, function (j) { return C.zones[j].nom; },
        "Carte du Luxembourg, les communes comparées mises en avant : " + noms.join(", ")).replace("</svg>", lettres + "</svg>") +
      '<ul class="pt-c-leg">' + noms.map(function (n, k) { return '<li><i class="pt-c-pt ' + MARQUES[k] + '" aria-hidden="true"></i><b>' + LETTRES[k] + "</b> " + esc(n) + "</li>"; }).join("") + "</ul>" + legendeGarde() +
      '<p class="pt-note">Sous chaque ligne, un trait va du chiffre le plus bas des cent communes, à gauche, au plus élevé, à droite. Chaque commune y est placée selon son chiffre, et le petit trait vertical marque la médiane.</p></div></aside></div>';
    return h;
  }

  // surPlace : un champ de la comparaison vient de changer. La page se réécrit
  // sans bouger, et c'est le champ qui reprend le focus.
  function comparer(noms, surPlace) {
    var l = nettoyerCmp(noms);
    if (l.length < 2) return false;
    etat.cmp = l; etat.vue = "comparer";
    montrerVue();
    // L'écran arrive sur le résultat, et non sur le chapeau et le formulaire
    // qui le précèdent. Le titre reçoit le focus : un lecteur d'écran annonce
    // la nouvelle page.
    if (!surPlace) window.HISTORIQUE.arriver($("#pt-c-titre"));
    return true;
  }

  // ---------- La comparaison de deux ou trois quartiers de la capitale ----------
  //
  // Les mêmes règles de phrase que pour les communes, sur les seuls chiffres
  // que la base publie par quartier : la population, les âges, les
  // nationalités, les loyers et les prix annoncés, et les arrêts que le site
  // compte dans chaque contour. Aucun chiffre de la commune n'y est repris :
  // un salaire médian « du quartier » serait celui de toute la ville.
  var CMPQ_THEMES = [
    ["Qui y vit", ["pop", "age_median", "part_moins15", "part_65plus", "pct_etr", "nb_nations"]],
    ["Ce que coûte un logement", ["loyer_appt", "prix_appt_m2", "prix_maison_m2"], RESERVE_ANNONCES],
    ["Les arrêts du quartier", ["arrets", "lignes_n"],
      "Un arrêt est compté quand son point tombe à l'intérieur du contour du quartier ; chaque quai compte pour un arrêt."]
  ];

  function nettoyerCmpQ(noms) {
    var l = [];
    if (!Q) return l;
    (noms || []).forEach(function (n) {
      var t = plat(n), z = Q.zones.filter(function (x) { return plat(x.nom) === t; })[0];
      if (z && l.indexOf(z.nom) < 0 && l.length < 3) l.push(z.nom);
    });
    return l;
  }

  function nomsQuartiers() {
    return Q.zones.map(function (z) { return z.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
  }

  function vueComparerQ() {
    if (!Q) { etat.vue = "portrait"; return vuePortrait(); }
    etat.cmpq = nettoyerCmpQ(etat.cmpq);
    // Sans paire : le quartier que l'on lisait, et le premier des autres.
    if (etat.cmpq.length < 2) etat.cmpq = nettoyerCmpQ(etat.cmpq.concat(etat.quartier ? [etat.quartier] : [], nomsQuartiers()));
    NC = Q;
    var noms = etat.cmpq, idx = noms.map(function (n) { return indexDe(Q, n); }), tous = nomsQuartiers();
    var h = '<div class="card pt-choix pt-c-choix"><h2>Les quartiers à comparer</h2><div class="pt-c-champs">';
    [0, 1, 2].forEach(function (k) {
      h += '<div class="pt-c-champ"><label for="pt-cq-' + k + '"><i class="pt-c-pt ' + MARQUES[k] + '" aria-hidden="true"></i>Quartier ' + LETTRES[k] + (k === 2 ? " (facultatif)" : "") + "</label>" +
        '<select id="pt-cq-' + k + '" data-qslot="' + k + '">' + (k === 2 ? '<option value="">Pas de troisième quartier</option>' : "");
      tous.forEach(function (n) {
        // Un quartier déjà pris dans un autre champ ne se choisit pas deux fois.
        var pris = noms.indexOf(n) >= 0 && noms[k] !== n;
        h += '<option value="' + esc(n) + '"' + (noms[k] === n ? " selected" : "") + (pris ? " disabled" : "") + ">" + esc(n) + "</option>";
      });
      h += "</select></div>";
    });
    h += '</div><p class="aide-champ" id="pt-c-aide">Le chiffre du quartier A est lu par rapport à celui du quartier B. ' +
      "Seuls les chiffres publiés par quartier sont comparés : les salaires, le chômage, les ménages et les classes n'existent qu'à l'échelle de la commune.</p>" +
      '<p class="pt-actions"><button type="button" class="chip" data-commune="Luxembourg">Revenir au portrait de Luxembourg et à ses quartiers</button></p></div>';

    var lignes = lignesCmp(idx, CMPQ_THEMES);
    h += '<div class="pt-grille"><article class="pt-texte pt-cmp" id="pt-texte"><header><h2 tabindex="-1" id="pt-c-titre">' + listeEt(noms.map(esc)) +
      '</h2><p class="pt-canton">Quartiers de Luxembourg-Ville · ' + (noms.length > 2 ? "trois" : "deux") + " quartiers côte à côte, ligne par ligne</p>" + outils() + "</header>" + resumeCmp(lignes);
    CMPQ_THEMES.forEach(function (t) {
      var l = lignes.filter(function (x) { return x.theme === t[0]; });
      h += '<section class="pt-para pt-c-theme"><h3>' + esc(t[0]) + "</h3>";
      if (!l.length) {
        h += '<p class="pt-absent">' + (echecLignes ? "La base des lignes n'a pas pu être chargée : rechargez la page pour lire ces lignes." : "Lecture des arrêts et des lignes…") + "</p></section>";
        return;
      }
      h += l.map(ligneCmp).join("") + (t[2] ? '<p class="pt-note">' + esc(t[2]) + "</p>" : "") + "</section>";
    });
    h += '<section class="pt-para pt-c-suite pt-ecran"><h3>Lire chaque quartier en entier</h3><p class="pt-note">Les écoles, les gares et les nationalités ne se comparent pas en une ligne : elles sont dans le portrait de chaque quartier.</p><div class="pt-liens">' +
      noms.map(function (n) { return '<button type="button" class="pt-lien" data-ouvrir-quartier="' + esc(n) + '"><b>' + esc(n) + "</b><span>son portrait</span></button>"; }).join("") +
      "</div></section></article>";

    preparerTraces(Q);
    var lettres = "";
    idx.forEach(function (i, k) {
      var z = Q.zones[i], x = (Q.cadre.x(z.c[1]) + 10).toFixed(1), y = (Q.cadre.y(z.c[0]) - 10).toFixed(1);
      lettres += '<g class="pt-c-rep"><circle cx="' + x + '" cy="' + y + '" r="8"/><text x="' + x + '" y="' + y + '" dy="3.6" text-anchor="middle">' + LETTRES[k] + "</text></g>";
    });
    h += '<aside class="pt-cote"><div class="card pt-carte-bloc"><h3>Où ils sont dans la ville</h3>' +
      carte(Q, function (j) { return idx.indexOf(j) >= 0 ? "sel" : ""; }, function (j) { return Q.zones[j].nom; },
        "Carte des quartiers de Luxembourg-Ville, les quartiers comparés mis en avant : " + noms.join(", ")).replace("</svg>", lettres + "</svg>") +
      '<ul class="pt-c-leg">' + noms.map(function (n, k) { return '<li><i class="pt-c-pt ' + MARQUES[k] + '" aria-hidden="true"></i><b>' + LETTRES[k] + "</b> " + esc(n) + "</li>"; }).join("") + "</ul>" +
      '<p class="pt-note">Sous chaque ligne, un trait va du chiffre le plus bas des ' + Q.zones.length + " quartiers, à gauche, au plus élevé, à droite. Chaque quartier y est placé selon son chiffre, et le petit trait vertical marque la médiane. " +
      "Un clic sur la carte ouvre le portrait d'un quartier.</p></div></aside></div>";
    NC = C;
    return h;
  }

  function comparerQ(noms, surPlace) {
    var l = nettoyerCmpQ(noms);
    if (l.length < 2) return false;
    etat.cmpq = l; etat.vue = "cmpq"; etat.commune = "Luxembourg";
    montrerVue();
    if (!surPlace) window.HISTORIQUE.arriver($("#pt-c-titre"));
    return true;
  }

  function ouvrirQuartier(nom) {
    etat.vue = "portrait"; etat.commune = "Luxembourg"; etat.quartier = nom;
    montrerVue(); viser("#pt-q-detail");
  }

  // Le pied de page de l'impression : les sources, numérotées dans l'ordre
  // où le texte les cite. À l'écran il reste caché, le « i » fait ce travail.
  function pied() {
    if (!refs.length) return "";
    return '<section class="pt-pied" aria-hidden="true"><h3>Sources</h3><ol>' + refs.map(function (r) { return "<li>" + esc(r.replace(/\.\s*$/, "")) + ".</li>"; }).join("") +
      '</ol><p>Vivre au Luxembourg, « Comprendre une commune ». Phrases écrites par le site à partir des chiffres publiés ; un chiffre absent est dit « non publié », jamais estimé.<br>' +
      esc(window.location.origin + window.location.pathname + adresse()) + "</p></section>";
  }

  // Le titre de l'onglet du navigateur suit ce qui est lu, pour qu'un lien
  // gardé en favori ou envoyé dise de quelle commune il s'agit. Il est rendu
  // tel quel dès que l'on quitte le panneau.
  var titreSite = null;
  function majTitre() {
    var p = document.getElementById(PANEL);
    if (!p || p.hidden || !kb) {
      if (titreSite !== null) { document.title = titreSite; titreSite = null; }
      return;
    }
    if (titreSite === null) titreSite = document.title;
    var t = "Chercher une commune par critères";
    if (etat.vue === "comparer") t = listeEt(etat.cmp) + " : comparaison";
    else if (etat.vue === "cmpq") t = listeEt(etat.cmpq) + " : comparaison de quartiers de Luxembourg";
    else if (etat.vue === "portrait") t = etat.quartier && etat.commune === "Luxembourg" ? etat.quartier + ", Luxembourg : portrait du quartier" : etat.commune + " : portrait de la commune";
    document.title = t + " · " + titreSite;
  }

  function copierLien(bouton) {
    poserAdresse();
    var boite = bouton.parentNode, zone = boite.querySelector(".pt-copie"), champ = boite.querySelector(".pt-lien-champ"), url = window.location.href;
    function dit(t) { zone.textContent = ""; setTimeout(function () { zone.textContent = t; }, 30); }
    // Sans presse-papiers (page non sécurisée, navigateur ancien, refus) : le
    // lien est écrit dans un champ et sélectionné, il reste à le copier.
    function secours() {
      var ok = false;
      champ.hidden = false; champ.value = url; champ.focus(); champ.select();
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      if (ok) { champ.hidden = true; bouton.focus(); dit("Lien copié."); }
      else dit("Le lien est sélectionné dans le champ : copiez-le avec Ctrl + C, ou par un appui long.");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { champ.hidden = true; dit("Lien copié."); }, secours);
    } else secours();
  }

  // ---------- Les quartiers de la capitale ----------

  var Q_CLASSEMENTS = [["loyer_appt", "Loyer annoncé"], ["prix_appt_m2", "Appartement, prix au m²"], ["prix_maison_m2", "Maison, prix au m²"],
    ["pop", "Habitants"], ["age_median", "Âge médian"], ["part_moins15", "Moins de 15 ans"], ["pct_etr", "Résidents étrangers"]];

  function vueQuartiers() {
    if (!Q.inds[etat.qInd]) etat.qInd = "loyer_appt";
    var id = etat.qInd, d = def(Q, id), s = stat(Q, id), u = d.fmt === "pct" ? "" : ((DIRE[id] || {}).u || "");
    var qi = indexDe(Q, etat.quartier);
    var h = '<section class="pt-quartiers' + (qi < 0 ? " pt-ecran" : "") + '" id="pt-quartiers"><h2>Luxembourg-Ville, quartier par quartier</h2>' +
      '<p class="lead">La capitale compte ' + Q.zones.length + " quartiers qui ne se ressemblent pas. Voici la même lecture, avec ce qui est publié à cette échelle et rien de plus.</p>" +
      '<div class="notice small"><strong>Ce qui n\'est pas publié par quartier.</strong> Les salaires, le chômage, le nombre d\'élèves par classe, ' +
      "la taille des ménages, la part de maisons et la densité ne figurent dans la base qu'à l'échelle de la commune : pour ces chiffres, le portrait de Luxembourg ci-dessus vaut pour toute la ville. " +
      "Par quartier, la base contient les loyers et les prix annoncés (Observatoire de l'Habitat), et la population, les âges et les nationalités (comptage de la Ville).</div>";

    h += '<div class="pt-q-grille"><div class="card pt-q-rang"><h3>Les quartiers classés, ' + SENS_RANG + '</h3><div class="pt-q-choix" role="group" aria-label="Chiffre du classement">';
    Q_CLASSEMENTS.forEach(function (c) {
      if (!Q.inds[c[0]]) return;
      h += '<button type="button" class="chip' + (c[0] === id ? " actif" : "") + '" aria-pressed="' + (c[0] === id) + '" data-qind="' + c[0] + '">' + esc(c[1]) + "</button>";
    });
    h += "</div>";
    var l = [], sans = [];
    Q.zones.forEach(function (z, j) { var v = val(Q, j, id); if (v === null) sans.push(z.nom); else l.push({ j: j, v: v }); });
    l.sort(function (a, b) { return b.v - a.v || Q.zones[a.j].nom.localeCompare(Q.zones[b.j].nom, "fr"); });
    cochesQ = nettoyerCmpQ(cochesQ);
    h += barreCochesQ() + '<ol class="pt-q-liste">';
    l.forEach(function (x) {
      var nom = Q.zones[x.j].nom, coche = cochesQ.indexOf(nom) >= 0;
      h += '<li><label class="pt-coche" title="Cocher ' + esc(nom) + ' pour le comparer"><input type="checkbox" data-coche-q="' + esc(nom) + '"' +
        (coche ? " checked" : (cochesQ.length >= 3 ? " disabled" : "")) + ' aria-label="Comparer ' + esc(nom) + '"></label>' +
        '<button type="button" class="pt-q-l' + (x.j === qi ? " on" : "") + '" data-quartier="' + esc(nom) + '" aria-pressed="' + (x.j === qi) + '">' +
        '<span class="pt-q-r">' + rang(Q, id, x.v) + '</span><span class="pt-q-n">' + esc(nom) + '</span><span class="pt-q-v">' + nombre(x.v, d.fmt, id) + u.replace(" par mois", "") + "</span>" +
        '<span class="pt-q-barre"><i style="width:' + Math.max(2, 100 * x.v / s.max).toFixed(1) + '%"></i></span></button></li>';
    });
    h += "</ol>";
    if (sans.length) {
      h += '<p class="pt-note">Non publié pour ' + sans.length + " quartier" + (sans.length > 1 ? "s" : "") + " : " + esc(sans.sort().join(", ")) + ".</p>";
    }
    h += '<p class="pt-note">Source : ' + esc(sourceDe(Q, id)) + ".</p></div>";

    h += '<div class="pt-q-detail" id="pt-q-detail">';
    if (qi < 0) {
      h += '<div class="card"><h3>Choisissez un quartier</h3><p>Un clic sur une ligne du classement ou sur la carte ouvre son portrait.</p>' +
        carte(Q, function () { return ""; }, function (j) { return Q.zones[j].nom; }, "Carte des quartiers de Luxembourg-Ville") + "</div>";
    } else {
      var z = Q.zones[qi];
      h += '<article class="card pt-texte"><header><h2>' + esc(z.nom) + '</h2><p class="pt-canton">Quartier de Luxembourg-Ville</p></header>' + phraseSens() +
        '<div class="pt-q-carte">' + carte(Q, function (j) { return j === qi ? "sel" : ""; }, function (j) { return Q.zones[j].nom; },
          "Carte des quartiers de Luxembourg-Ville, " + z.nom + " mis en avant") + "</div>" +
        rendreParas(portraitQuartier(qi)) +
        '<section class="pt-para pt-ecran" id="pt-q-cmp-avec"><h3>Comparer ' + esc(z.nom) + " avec un autre quartier</h3>" +
        "<p>Les chiffres publiés par quartier côte à côte, et pour chacun une phrase qui dit l'écart.</p>" +
        '<div class="pt-choix-l"><select id="pt-q-cmp" aria-label="Quartier à comparer avec ' + esc(z.nom) + '">' +
        nomsQuartiers().filter(function (n) { return n !== z.nom; }).map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") +
        '</select><button type="button" class="btn petit" id="pt-q-cmp-voir">Comparer</button></div></section></article>';
    }
    return h + "</div></div></section>";
  }

  // ---------- Chercher un endroit par ce que l'on veut ----------
  //
  // Chaque critère répond par oui, non, ou « on ne sait pas » (null) quand la
  // base n'a pas le chiffre. Une commune n'est retenue que si tous les
  // critères actifs répondent oui : un chiffre manquant ne vaut jamais oui.

  function mediane50(id) { return Math.round(stat(C, id).med / 50) * 50; }

  function unite(id, v) {
    var d = def(C, id);
    return nombre(v, d.fmt, id) + (d.fmt === "pct" ? "" : ((DIRE[id] || {}).u || ""));
  }

  var CRITERES = {
    loyer: {
      dire: function (f) { return "loyer annoncé sous " + nombre(f.v, "ent") + " € par mois"; },
      test: function (f, i) { var v = val(C, i, "loyer_appt"); return v === null ? null : v < f.v; },
      chiffre: function (f, i) { return ["Loyer annoncé", "loyer_appt"]; }
    },
    prix: {
      dire: function (f) { return "appartement annoncé sous " + nombre(f.v, "ent") + " € le m²"; },
      test: function (f, i) { var v = val(C, i, "prix_appt_m2"); return v === null ? null : v < f.v; },
      chiffre: function () { return ["Appartement", "prix_appt_m2"]; }
    },
    dist: {
      dire: function (f) { return "à moins de " + f.km + " km " + de(f.lieu) + ", à vol d'oiseau entre centres de communes"; },
      test: function (f, i) { var l = communeDe(f.lieu); return l ? km(C.zones[i].c, l.c) < f.km : null; },
      chiffre: function (f, i) {
        var l = communeDe(f.lieu), d = l ? km(C.zones[i].c, l.c) : null;
        return [d === null ? "" : (d < 1 ? "sur place" : Math.round(d) + " km " + de(f.lieu)), null];
      }
    },
    tp: {
      dire: function (f) { return "à moins de " + f.min + " min " + de(f.lieu) + " en transport public, un matin de semaine, d'arrêt à arrêt"; },
      // Base pas encore lue : on ne sait pas. Aucun trajet trouvé : on sait, et c'est non.
      test: function (f, i) {
        if (!trajetsLus()) return null;
        var r = window.TRAJET.entre(C.zones[i].nom, f.lieu);
        return r === undefined ? null : (r === null ? false : r.min < f.min);
      },
      chiffre: function (f, i) {
        if (!trajetsLus()) return ["", null];
        var r = window.TRAJET.entre(C.zones[i].nom, f.lieu);
        return [r === undefined ? "" : (r === null ? "aucun trajet trouvé" : (r.place ? "sur place" : window.TRAJET.duree(r.min) + " " + de(f.lieu) + " en transport public")), null];
      }
    },
    gare: {
      dire: function () { return "avec une gare où un train s'arrête" + (transports ? " dans les horaires du " + transports.jour : ""); },
      // Un arrêt nommé « Gare » sans train ce jour-là : on ne sait pas, et on
      // ne répond donc ni oui ni non.
      test: function (f, i) {
        if (!transports) return null;
        var t = transports.C[i];
        return Object.keys(t.gares).length > 0 ? true : (Object.keys(t.nomsGare).length ? null : false);
      },
      chiffre: function (f, i) { var g = transports ? Object.keys(transports.C[i].gares) : []; return [g.length ? "Gare : " + g[0] + (g.length > 1 ? " et " + (g.length - 1) + " de plus" : "") : "", null]; }
    },
    tram: {
      dire: function () { return "avec un arrêt de tram dans la commune"; },
      test: function (f, i) { return transports ? transports.C[i].tram > 0 : null; },
      chiffre: function (f, i) { return [transports ? transports.C[i].tram + " arrêts de tram" : "", null]; }
    },
    ecole: {
      dire: function () { return "avec une école fondamentale dans la liste du ministère"; },
      test: function (f, i) { if (!ecoles) return null; var e = ecoles.communes[C.zones[i].lau]; return !!(e && e.ef && e.ef.length); },
      chiffre: function (f, i) { var e = ecoles && ecoles.communes[C.zones[i].lau]; var n = e && e.ef ? e.ef.length : 0; return [n + " école" + (n > 1 ? "s" : "") + " fondamentale" + (n > 1 ? "s" : ""), null]; }
    },
    maisons: {
      dire: function () { return "plus de maisons que d'appartements (plus de 50 % de maisons individuelles)"; },
      test: function (f, i) { var v = val(C, i, "part_maisons"); return v === null ? null : v > 50; },
      chiffre: function () { return ["Maisons", "part_maisons"]; }
    },
    classes: {
      dire: function (f) { return "classes de moins de " + f.v + " élèves en moyenne"; },
      test: function (f, i) { var v = val(C, i, "eleves_classe"); return v === null ? null : v < f.v; },
      chiffre: function () { return ["Par classe", "eleves_classe"]; }
    },
    dense: {
      dire: function () { return "plus dense que la médiane (" + unite("dens", stat(C, "dens").med) + ")"; },
      test: function (f, i) { var v = val(C, i, "dens"); return v === null ? null : v > stat(C, "dens").med; },
      chiffre: function () { return ["Densité", "dens"]; }
    },
    calme: {
      dire: function () { return "moins dense que la médiane (" + unite("dens", stat(C, "dens").med) + ")"; },
      test: function (f, i) { var v = val(C, i, "dens"); return v === null ? null : v < stat(C, "dens").med; },
      chiffre: function () { return ["Densité", "dens"]; }
    },
    enfants: {
      dire: function () { return "part d'enfants élevée (dans le quart des communes où la part des moins de 15 ans est la plus élevée)"; },
      test: function (f, i) { var v = val(C, i, "part_moins15"); return v === null ? null : position(C, "part_moins15", v) >= BANDES[1].min; },
      chiffre: function () { return ["Moins de 15 ans", "part_moins15"]; }
    }
  };
  var ORDRE = ["loyer", "prix", "dist", "tp", "gare", "tram", "ecole", "maisons", "classes", "calme", "dense", "enfants"];

  function actifs() { return ORDRE.filter(function (id) { return etat.f[id].on; }); }

  function chercher() {
    var a = actifs(), oui = [], non = [], manque = [];
    C.zones.forEach(function (z, i) {
      var faux = false, inconnus = [];
      a.forEach(function (id) {
        var r = CRITERES[id].test(etat.f[id], i);
        if (r === false) faux = true; else if (r === null) inconnus.push(id);
      });
      if (faux) non.push(i); else if (inconnus.length) manque.push({ i: i, sans: inconnus }); else oui.push(i);
    });
    return { a: a, oui: oui, non: non, manque: manque };
  }

  function pastilles(a, i) {
    return a.map(function (id) {
      var c = CRITERES[id].chiffre(etat.f[id], i), t = c[0];
      if (c[1]) { var v = val(C, i, c[1]); t = c[0] + " : " + (v === null ? "non publié" : unite(c[1], v)); }
      return t ? "<em>" + esc(t) + "</em>" : "";
    }).join("");
  }

  // ---------- Le texte libre ----------
  //
  // Des règles de mots-clés, pas un modèle : chaque mot reconnu allume un
  // critère de la rangée, et la pastille affichée dit lequel. Ce qui n'est
  // pas reconnu est listé tel quel, pour que rien ne soit ignoré en silence.

  var VIDES = ("transport transports public publics bus a au aux avec bien c ce cette chercher cherche dans de des du d en est et il j je l la le les lieu endroit commune communes " +
    "ma mon mes moins ne nous on ou où par pas plus plutot pour pres proche proximite que qui quartier quartiers sans sous sur tres trop un une " +
    "veux veut voudrais vouloir vivre habiter trouver y loyer prix max maximum environ km euros euro eur mois coin " +
    "appartement appartements logement logements louer acheter location achat eleves eleve").split(" ");

  function comprendre(q) {
    // La phrase est mise à plat lettre par lettre, en gardant pour chaque
    // lettre sa place dans ce qui a été tapé : la pastille peut ainsi citer
    // les mots tels qu'ils ont été écrits, accents compris.
    var t = " ", place = [-1], pris = {}, restes;
    String(q).split("").forEach(function (c, k) {
      var n = plat(c === "²" ? "2" : c) || " ";
      n.split("").forEach(function (x) {
        if (x === " " && t.charAt(t.length - 1) === " ") return;
        t += x; place.push(k);
      });
    });
    if (t.charAt(t.length - 1) !== " ") { t += " "; place.push(-1); }
    function prendre(re, fn) {
      var m = re.exec(t);
      if (!m) return false;
      var a = m.index, b = m.index + m[0].length - 1;
      while (a < b && t.charAt(a) === " ") a++;
      while (b > a && t.charAt(b) === " ") b--;
      m.mot = String(q).slice(place[a], place[b] + 1);
      t = t.slice(0, m.index) + " " + new Array(m[0].length).join(" ") + t.slice(m.index + m[0].length);
      fn(m);
      return true;
    }
    function nb(s) { return Number(String(s).replace(/ /g, "")); }
    var NB = "(\\d{1,3}(?: \\d{3})+|\\d+)";

    prendre(/ classes? (?:de |a |sous |avec )*(?:moins de |max(?:imum)? )?(\d{1,2}) (?:eleves? )?/, function (m) {
      pris.classes = { v: Number(m[1]), mot: m.mot };
    }) || prendre(/ (petites? classes?|classes? peu chargees?|classes? peu nombreuses?) /, function (m) {
      pris.classes = { v: Math.round(stat(C, "eleves_classe").med), mot: m.mot };
    });

    var minLu = null, motMin = "";
    prendre(new RegExp(" (?:a )?(?:moins de |max(?:imum)? )?" + NB + " ?(?:min|mn|minutes?) "), function (m) { minLu = nb(m[1]); motMin = m.mot; });
    var kmLu = null, motKm = "";
    prendre(new RegExp(" (?:a )?(?:moins de |max(?:imum)? )?" + NB + " ?(?:km|kilometres?) "), function (m) { kmLu = nb(m[1]); motKm = m.mot; });

    var lieux = LIEUX.concat(C.zones.map(function (z) { return [plat(z.nom), z.nom]; }));
    lieux.sort(function (a, b) { return b[0].length - a[0].length; });
    var lieu = null, motLieu = "";
    lieux.some(function (l) {
      return prendre(new RegExp(" (?:(?:tout )?pres |proche |a cote |autour |vers |a proximite )?(?:de la |du |de l |de |d |des |a |au )?" +
        l[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + " "), function (m) { lieu = l[1]; motLieu = m.mot; });
    });
    // Des minutes désignent un trajet, des kilomètres une distance : le lieu
    // nommé va au critère dont l'unité a été écrite.
    if (minLu !== null) {
      pris.tp = { min: minLu, lieu: lieu || etat.f.tp.lieu || "Luxembourg", mot: (motMin + " " + motLieu).trim() };
    } else if (lieu || kmLu !== null) {
      pris.dist = { km: kmLu !== null ? kmLu : 10, lieu: lieu || etat.f.dist.lieu || "Luxembourg", mot: (motKm + " " + motLieu).trim() };
    }

    prendre(new RegExp(" " + NB + " ?(?:€|euros?|eur)? ?(?:le |au |par |du )?(?:m2|metres? carres?) "), function (m) {
      pris.prix = { v: nb(m[1]), mot: m.mot };
    });
    // Un montant sans « m² » : sous 3 000 c'est un loyer, au-dessus un prix
    // au m². Aucun loyer moyen de la base ne dépasse 2 200 €, aucun prix au
    // m² ne descend sous 5 600 €.
    prendre(new RegExp(" (?:loyer )?(?:de |a |sous |jusqu a |max(?:imum)? )*(?:moins de )?" + NB + " ?(?:€|euros?|eur)(?: de loyer| par mois)* "), function (m) {
      var v = nb(m[1]);
      if (v >= 3000) pris.prix = { v: v, mot: m.mot }; else pris.loyer = { v: v, mot: m.mot };
    }) || prendre(new RegExp(" loyer (?:de |a |sous |max(?:imum)? |moins de )*" + NB + " "), function (m) {
      pris.loyer = { v: nb(m[1]), mot: m.mot };
    });

    var MOTS = [
      [/ (pas (?:trop )?chere?s?|bon marche|abordables?|petit budget|economiques?|moins chere?s?|petit loyer) /, "loyer", function () { return { v: mediane50("loyer_appt") }; }],
      [/ (peu denses?|calmes?|tranquilles?|campagne|villages?|rurale?s?|au vert|nature|paisibles?) /, "calme"],
      [/ (animee?s?|en ville|villes?|urbaine?s?|denses?|vivante?s?|centre ville) /, "dense"],
      [/ (trams?|tramway) /, "tram"],
      [/ (gares?|trains?|cfl) /, "gare"],
      [/ (familles?|familiale?s?|enfants?) /, "enfants"],
      [/ (maisons?|jardins?|pavillons?) /, "maisons"],
      [/ (ecoles?|scolaires?) /, "ecole"]
    ];
    MOTS.forEach(function (r) {
      // Tant que la règle trouve : « maison avec jardin » dit deux fois la
      // même chose, et les deux mots sont cités dans la même pastille.
      var garde = 0, lire_ = function (m) {
        if (pris[r[1]]) { if (pris[r[1]].regle === r) pris[r[1]].mot += ", " + m.mot; return; }
        var x = r[2] ? r[2]() : {};
        x.mot = m.mot; x.regle = r;
        pris[r[1]] = x;
      };
      while (garde++ < 6 && prendre(r[0], lire_)) { /* la règle consomme ce qu'elle lit */ }
    });
    // Le calme et la ville lisent la même densité en sens inverse : le
    // premier écrit l'emporte.
    if (pris.calme && pris.dense) delete pris.dense;
    Object.keys(pris).forEach(function (id) { delete pris[id].regle; });

    restes = t.split(" ").filter(function (w) { return w.length > 1 && VIDES.indexOf(w) < 0 && !/^\d+$/.test(w); });
    return { pris: pris, restes: restes };
  }

  function appliquerTexte(q) {
    var r = comprendre(q);
    Object.keys(r.pris).forEach(function (id) {
      var p = r.pris[id], f = etat.f[id];
      f.on = true;
      f.mot = p.mot;
      if (p.v !== undefined) f.v = p.v;
      if (p.km !== undefined) f.km = p.km;
      if (p.min !== undefined) f.min = p.min;
      if (p.lieu) f.lieu = p.lieu;
      if (id === "calme") etat.f.dense.on = false;
      if (id === "dense") etat.f.calme.on = false;
    });
    nonCompris = r.restes;
    return r;
  }

  var EXEMPLES = ["pas cher près du Kirchberg", "calme avec gare", "famille maison", "moins de 1 800 € de loyer à moins de 20 km de Luxembourg", "à moins de 30 min d'Esch-sur-Alzette"];

  function champNb(id, cle, v, pas, lib) {
    return '<input type="number" inputmode="numeric" min="0" step="' + pas + '" data-f="' + id + '" data-cle="' + cle + '" value="' + (v || "") + '" aria-label="' + esc(lib) + '">';
  }

  function rangeeCriteres() {
    var f = etat.f, noms = C.zones.map(function (c) { return c.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    function b(id, lib) {
      return '<button type="button" class="chip pt-f-b' + (f[id].on ? " actif" : "") + '" aria-pressed="' + f[id].on + '" data-critere="' + id + '">' + esc(lib) + "</button>";
    }
    var h = '<div class="pt-criteres">';
    h += '<div class="pt-f">' + b("loyer", "Loyer annoncé sous") + champNb("loyer", "v", f.loyer.v || mediane50("loyer_appt"), 50, "Loyer maximum, en euros par mois") + "<span>€ par mois</span></div>";
    h += '<div class="pt-f">' + b("prix", "Appartement sous") + champNb("prix", "v", f.prix.v || Math.round(stat(C, "prix_appt_m2").med / 100) * 100, 100, "Prix maximum d'un appartement, en euros au m²") + "<span>€ le m²</span></div>";
    h += '<div class="pt-f">' + b("dist", "À moins de") + champNb("dist", "km", f.dist.km, 1, "Distance maximum, en kilomètres") + "<span>km de</span>" +
      '<select data-f="dist" data-cle="lieu" aria-label="Commune de travail">' + noms.map(function (n) {
        return '<option value="' + esc(n) + '"' + (n === f.dist.lieu ? " selected" : "") + ">" + esc(n) + "</option>";
      }).join("") + "</select></div>";
    h += '<div class="pt-f">' + b("tp", "À moins de") + champNb("tp", "min", f.tp.min, 5, "Temps de trajet maximum en transport public, en minutes") + "<span>min de</span>" +
      '<select data-f="tp" data-cle="lieu" aria-label="Commune à joindre en transport public">' + noms.map(function (n) {
        return '<option value="' + esc(n) + '"' + (n === f.tp.lieu ? " selected" : "") + ">" + esc(n) + "</option>";
      }).join("") + "</select><span>en transport public</span></div>";
    h += '<div class="pt-f">' + b("classes", "Classes de moins de") + champNb("classes", "v", f.classes.v, 1, "Nombre maximum d'élèves par classe") + "<span>élèves</span></div>";
    h += '<div class="pt-f pt-f-simples">' + b("gare", "Avec une gare") + b("tram", "Avec un arrêt de tram") + b("ecole", "Avec une école fondamentale") +
      b("maisons", "Plus de maisons que d'appartements") + b("calme", "Moins dense que la médiane") + b("dense", "Plus dense que la médiane") +
      b("enfants", "Part d'enfants élevée") + "</div>";
    return h + "</div>";
  }

  function resumeActifs() {
    var a = actifs();
    if (!a.length && !nonCompris.length) return "";
    var h = '<div class="pt-compris"><p class="pt-compris-t">Ce qui est pris en compte :</p><div class="pt-compris-l">';
    a.forEach(function (id) {
      var f = etat.f[id];
      h += '<button type="button" class="pt-pris" data-retirer="' + id + '" aria-label="Retirer le critère : ' + esc(CRITERES[id].dire(f)) + '">' +
        (f.mot ? "<i>« " + esc(f.mot) + " » compris comme</i> " : "") + "<b>" + esc(CRITERES[id].dire(f)) + '</b><span aria-hidden="true">×</span></button>';
    });
    h += "</div>";
    if (etat.f.calme.on && etat.f.calme.mot) {
      h += '<p class="pt-note">Le site n\'a pas de mesure du calme par commune : le mot est lu comme une faible densité. Le bruit se lit adresse par adresse, dans « Comparer des logements ».</p>';
    }
    if (etat.f.tp.on) {
      h += '<p class="pt-note pt-limites">' + (trajetsLus() ? esc(window.TRAJET.limites())
        : (window.TRAJET && window.TRAJET.echec() ? "Les temps de trajet en transport public n'ont pas pu être chargés : ce critère ne peut juger aucune commune. Rechargez la page."
          : "Lecture des temps de trajet…")) + "</p>";
    }
    if (nonCompris.length) {
      h += '<p class="pt-note pt-non">Non compris, donc ignoré : ' + nonCompris.map(function (w) { return "« " + esc(w) + " »"; }).join(", ") +
        ". Aucun critère de la rangée ne correspond à ces mots.</p>";
    }
    return h + "</div>";
  }

  // Deux ou trois communes cochées dans la liste ouvrent leur comparaison.
  // Le texte dit où l'on en est, et il est annoncé aux lecteurs d'écran.
  function texteCoches() {
    if (!coches.length) return "Cochez deux ou trois communes de la liste pour les comparer.";
    if (coches.length === 1) return "Cochée : " + coches[0] + ". Il en faut une deuxième pour comparer.";
    return "Cochées : " + listeEt(coches) + "." + (coches.length === 3 ? " Trois au plus." : "");
  }
  // Le même geste dans le classement des quartiers de la capitale.
  function texteCochesQ() {
    if (!cochesQ.length) return "Cochez deux ou trois quartiers du classement pour les comparer.";
    if (cochesQ.length === 1) return "Coché : " + cochesQ[0] + ". Il en faut un deuxième pour comparer.";
    return "Cochés : " + listeEt(cochesQ) + "." + (cochesQ.length === 3 ? " Trois au plus." : "");
  }
  function barreCochesQ() {
    return '<div class="pt-cmp-barre pt-q-cmp-barre"><p id="pt-q-cmp-etat" role="status">' + esc(texteCochesQ()) + '</p>' +
      '<button type="button" class="btn petit" id="pt-q-cmp-go"' + (cochesQ.length < 2 ? " disabled" : "") + ">Comparer</button>" +
      '<button type="button" class="chip" id="pt-q-cmp-vider"' + (cochesQ.length ? "" : " hidden") + ">Tout décocher</button></div>";
  }
  // Une case cochée ne redessine pas le classement : seuls le texte, le
  // bouton et les cases qui se ferment à trois changent, le focus reste.
  function majCochesQ() {
    var p = document.getElementById(PANEL), e = $("#pt-q-cmp-etat"), go = $("#pt-q-cmp-go"), v = $("#pt-q-cmp-vider");
    if (e) e.textContent = texteCochesQ();
    if (go) go.disabled = cochesQ.length < 2;
    if (v) v.hidden = !cochesQ.length;
    Array.prototype.forEach.call(p.querySelectorAll("[data-coche-q]"), function (x) {
      var on = cochesQ.indexOf(x.dataset.cocheQ) >= 0;
      x.checked = on; x.disabled = !on && cochesQ.length >= 3;
    });
  }

  function barreCoches() {
    return '<div class="pt-cmp-barre"><p id="pt-cmp-etat" role="status">' + esc(texteCoches()) + '</p>' +
      '<button type="button" class="btn petit" id="pt-cmp-go"' + (coches.length < 2 ? " disabled" : "") + ">Comparer</button>" +
      (coches.length ? '<button type="button" class="chip" id="pt-cmp-vider">Tout décocher</button>' : "") + "</div>";
  }

  function resultats() {
    var r = chercher(), a = r.a;
    if (!a.length) {
      return resumeActifs() + '<div class="notice">Choisissez au moins un critère, ou écrivez ce que vous cherchez : la carte et la liste se rempliront ici.</div>';
    }
    var etats = {};
    r.oui.forEach(function (i) { etats[i] = "oui"; });
    r.manque.forEach(function (m) { etats[m.i] = "manque"; });
    var lib = { oui: "correspond", manque: "ne peut pas être jugée, un chiffre n'est pas publié", non: "ne correspond pas" };
    var attente = (etat.f.tp.on && window.TRAJET && !trajetsLus() && !window.TRAJET.echec()) || (!transports && !echecLignes && (etat.f.gare.on || etat.f.tram.on)) || (!ecoles && !echecEcoles && etat.f.ecole.on);
    var h = resumeActifs() + '<div class="pt-res-haut"><div class="card pt-res-carte"><h2>' +
      (attente ? "Lecture des arrêts, des écoles et des trajets…" : r.oui.length + " commune" + (r.oui.length > 1 ? "s correspondent" : " correspond")) + "</h2>" +
      '<p class="hint">' + r.non.length + " ne correspond" + (r.non.length > 1 ? "ent" : "") + " pas" +
      (r.manque.length ? ", et " + r.manque.length + " ne peu" + (r.manque.length > 1 ? "vent" : "t") + " pas être jugée" + (r.manque.length > 1 ? "s" : "") +
        " : un chiffre demandé n'y est pas publié. Elles ne sont pas comptées parmi les réponses." : ".") + "</p>" +
      carte(C, function (i) { return etats[i] || "non"; }, function (i) { return C.zones[i].nom + " : " + lib[etats[i] || "non"]; },
        "Carte du Luxembourg : les communes qui correspondent aux critères, celles qui ne correspondent pas, et celles où un chiffre manque") +
      '<ul class="pt-leg3"><li><i class="oui"></i>Correspond</li><li><i class="non"></i>Ne correspond pas</li><li><i class="manque"></i>Chiffre non publié</li>' + legendeGarde("li") + "</ul></div>";

    h += '<div class="pt-res-liste">';
    if (!r.oui.length && !attente) {
      h += '<div class="notice small">Aucune commune dont les chiffres sont publiés ne remplit tous ces critères à la fois. Retirez-en un, ou relevez un seuil.</div>';
    }
    var tri = r.oui.slice().sort(function (x, y) { return C.zones[x].nom.localeCompare(C.zones[y].nom, "fr"); });
    if (tri.length > 1) h += barreCoches();
    h += '<ol class="pt-liste">';
    tri.slice(0, toutes ? tri.length : MONTRES).forEach(function (i) {
      var z = C.zones[i], coche = coches.indexOf(z.nom) >= 0;
      h += '<li>' + (tri.length > 1 ? '<label class="pt-coche" title="Cocher ' + esc(z.nom) + ' pour la comparer"><input type="checkbox" data-coche="' + esc(z.nom) + '"' +
        (coche ? " checked" : (coches.length >= 3 ? " disabled" : "")) + ' aria-label="Comparer ' + esc(z.nom) + '"></label>' : "") +
        '<button type="button" class="pt-ligne" data-commune="' + esc(z.nom) + '"><span class="pt-l-nom"><b>' + esc(z.nom) + "</b><i>" + canton(z.canton, true) +
        '</i></span><span class="pt-chiffres">' + pastilles(a.slice(0, 3), i) + '</span><span class="pt-l-va" aria-hidden="true">Portrait</span></button>' +
        boutonGarder(z.nom, true) + "</li>";
    });
    h += "</ol>";
    if (tri.length > MONTRES) {
      h += '<button type="button" class="chip" id="pt-plus">' + (toutes ? "Ne garder que les " + MONTRES + " premières" : "Voir les " + tri.length + " communes") + "</button>";
    }
    if (a.length > 3) h += '<p class="pt-note">Chaque ligne montre les chiffres des trois premiers critères ; les autres se lisent dans le portrait.</p>';
    if (r.manque.length) {
      h += '<details class="pt-sans"><summary>' + r.manque.length + " commune" + (r.manque.length > 1 ? "s" : "") + " sans chiffre publié pour un critère</summary><p>" +
        r.manque.map(function (m) { return C.zones[m.i].nom; }).sort(function (x, y) { return x.localeCompare(y, "fr"); }).map(esc).join(", ") +
        ". Elles remplissent peut-être vos critères, mais la base ne permet pas de le dire.</p></details>";
    }
    return h + "</div></div>";
  }

  function vueChercher() {
    return '<div class="card pt-form"><h2>Ce que vous voulez y trouver</h2>' +
      '<form id="pt-libre" class="pt-libre"><label for="pt-q">Dites-le avec vos mots</label><div class="pt-choix-l">' +
      '<input type="text" id="pt-q" autocomplete="off" placeholder="ex. calme, avec gare, moins de 1 800 € de loyer" enterkeyhint="search">' +
      '<button type="submit" class="btn petit">Comprendre</button></div></form>' +
      '<p class="pt-exemples">Essayez : ' + EXEMPLES.map(function (e) { return '<button type="button" class="chip" data-exemple="' + esc(e) + '">' + esc(e) + "</button>"; }).join("") + "</p>" +
      '<h3>Ou choisissez dans la rangée</h3><p class="aide-champ">Les critères se cumulent : une commune doit les remplir tous.</p>' + rangeeCriteres() +
      '<p class="pt-actions"><button type="button" class="chip" id="pt-raz">Tout retirer</button></p></div>' +
      '<div id="pt-res">' + resultats() + "</div>";
  }

  // ---------- Le rendu ----------

  function lireNote() {
    return '<div class="notice small pt-lire"><strong>Comment lire.</strong> Chaque phrase est écrite par le site à partir d\'un chiffre de la base, et le « i » qui la suit en donne la source et l\'année. ' +
      "Le rang compte depuis le chiffre le plus élevé : le 1er rang est le plus grand chiffre, pas le « meilleur ». Il se compte parmi les communes où le chiffre est publié, et deux communes au même chiffre ont le même rang. " +
      '<span class="pt-lire-bandes">Les mots de comparaison suivent des bandes fixes : « parmi les communes où… » désigne ' + BANDES[0].lire + " ou " + BANDES[4].lire +
      " ; « dans le quart des communes où… », la tranche " + BANDES[1].lire + ", ou " + BANDES[3].lire + " ; « dans la moyenne », " + BANDES[2].lire +
      ". « Au milieu du classement » désigne la médiane : la moitié des communes est au-dessus, l'autre au-dessous. " +
      "Les phrases qui énumèrent des écoles, des gares ou des nationalités n'ont pas de bande. </span>" +
      "Le texte ne dit jamais qu'un lieu est agréable, sûr ou recherché : aucun chiffre de la base ne le mesure. Un chiffre absent est dit « non publié », il n'est jamais estimé. " +
      "Deux rues d'une même commune ne se ressemblent pas : ce portrait dit où regarder, pas où signer. " +
      "<span class=\"pt-lire-cmp\"><strong>Dans une comparaison</strong>, chaque phrase lit la commune A par rapport à la commune B. L'écart est toujours donné dans l'unité du chiffre, et calculé sur les chiffres affichés. " +
      "Le pourcentage ne suit que pour un loyer, un prix, un salaire, un effectif ou une densité ; à partir du double, il s'écrit « " + FOIS_DES + " fois le chiffre de… ». Entre deux parts, l'écart se dit en points. " +
      "« À peu près le même » veut dire un écart de moins de " + nombre(SEUIL_PROCHE.points, "dec") + " point entre deux parts, ou de moins de " + Math.round(SEUIL_PROCHE.rel * 100) +
      " % du plus petit des deux chiffres pour le reste. Un chiffre absent d'un côté est dit « non publié », et la ligne ne compare rien. " +
      "Sur le trait d'une comparaison, les communes sont placées selon leur chiffre, et non selon leur rang comme dans la bande de profil.</span></div>";
  }

  function corps() {
    var z = $("#pt-corps");
    if (!z) return;
    refs = [];
    z.innerHTML = etat.vue === "chercher" ? vueChercher() : (etat.vue === "comparer" ? vueComparer() : (etat.vue === "cmpq" ? vueComparerQ() : vuePortrait()));
    if (etat.vue !== "chercher") z.insertAdjacentHTML("beforeend", pied());
    z.setAttribute("data-lu", adresse());
    majTitre();
    var p = document.getElementById(PANEL);
    // La vue affichée, lisible par la feuille d'impression : sur le papier,
    // « Comment lire » ne garde que ce qui vaut pour la page imprimée.
    p.setAttribute("data-affiche", etat.vue === "cmpq" ? "comparer" : etat.vue);
    Array.prototype.forEach.call(p.querySelectorAll("[data-vue]"), function (b) {
      var on = b.dataset.vue === etat.vue;
      b.classList.toggle("actif", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  // La sélection a changé, ici ou ailleurs : les cartes, leurs légendes, la
  // liste de saisie et « Comparer avec… » suivent sur place. Rien d'autre
  // n'est redessiné : une source dépliée reste dépliée, le focus reste où il est.
  function majSelection() {
    var p = document.getElementById(PANEL);
    if (!p || !kb || !$("#pt-corps")) return;
    var g = gardesSvg(), n = gardees().length;
    Array.prototype.forEach.call(p.querySelectorAll('svg.pt-carte[data-niv="c"] .pt-gardes'), function (x) { x.innerHTML = g; });
    Array.prototype.forEach.call(p.querySelectorAll("[data-leg-garde]"), function (x) { x.hidden = !n; });
    var d = document.getElementById("pt-communes");
    if (d) d.outerHTML = listeCommunes();
    var avec = document.getElementById("pt-cmp-avec"), a = document.activeElement;
    if (avec && etat.vue === "portrait" && !(a && avec.contains(a))) avec.outerHTML = comparerAvec(etat.commune);
  }

  function majResultats() {
    var r = $("#pt-res");
    if (r) r.innerHTML = resultats();
    // Le nombre de communes qui correspondent, dit apres la frappe ou le clic.
    if (r && window.annoncer) {
      var t = r.querySelector(".pt-res-carte h2");
      if (t) window.annoncer(t.textContent, document.getElementById(PANEL));
    }
  }

  function ecrire() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    p.innerHTML =
      "<h1>Comprendre une commune</h1>" +
      '<p class="lead">Une commune racontée en phrases : chaque chiffre avec sa place parmi les cent et sa source.</p>' +
      '<div data-sel-barre="portrait" hidden></div>' +
      '<div class="pt-vues" role="group" aria-label="Trois façons d\'entrer">' +
      '<button type="button" data-vue="portrait" aria-pressed="true">Le portrait d\'une commune</button>' +
      '<button type="button" data-vue="chercher" aria-pressed="false">Chercher par critères</button>' +
      '<button type="button" data-vue="comparer" aria-pressed="false">Comparer des communes</button></div>' +
      '<div id="pt-corps"></div>' + lireNote() +
      '<p class="hint">Sources : ' + esc((kb.meta.sources || []).join(" · ")) + ". Base construite le " +
      esc(String(kb.meta.construit || "").split("-").reverse().join("/")) + ". Vos choix restent dans ce navigateur.</p>";
    if (window.SELECTION) window.SELECTION.poser();
    corps();
  }

  // L'adresse suit la commune affichée : le portrait se partage par son lien.
  function adresse() {
    if (etat.vue === "comparer" && etat.cmp.length > 1) return "#portrait/comparer/" + etat.cmp.map(encodeURIComponent).join("/");
    if (etat.vue === "cmpq" && etat.cmpq.length > 1) return "#portrait/comparer-quartiers/" + etat.cmpq.map(encodeURIComponent).join("/");
    return "#portrait/" + (etat.vue === "chercher" ? "chercher" : encodeURIComponent(etat.commune) +
      (etat.quartier && etat.commune === "Luxembourg" ? "/" + encodeURIComponent(etat.quartier) : ""));
  }

  // geste vaut true quand le visiteur a choisi ce qui s'affiche : l'adresse
  // devient une entrée d'historique, et le bouton retour la retrouve. Remettre
  // un état en place ne fait que compléter l'entrée où l'on est.
  // Ni l'un ni l'autre ne déclenche « hashchange » : pas de boucle possible.
  function poserAdresse(geste) {
    var h = adresse();
    if (window.location.hash === h) return;
    if (geste) { window.HISTORIQUE.pousser(h); return; }
    try { history.replaceState(history.state, "", h); } catch (e) { /* file:// */ }
  }

  // L'onglet s'ouvre sous l'adresse « #portrait », sur la dernière lecture :
  // l'adresse la nomme aussitôt, sinon un retour ne saurait pas la retrouver.
  function completerAdresse() {
    if (kb && $("#pt-corps") && window.location.hash === "#portrait") poserAdresse();
  }

  // Une commune, un quartier ou une comparaison ouverts par un geste. L'entrée
  // est créée avant le dessin : le titre de l'onglet et la hauteur de la page
  // sont encore ceux de la lecture que l'on quitte.
  function montrerVue() {
    if (etat.vue === "comparer") {
      etat.cmp = nettoyerCmp(etat.cmp);
      if (etat.cmp.length < 2) etat.cmp = nettoyerCmp(etat.cmp.concat(paireParDefaut()));
    }
    garder(); poserAdresse(true); corps();
  }

  function lireAdresse() {
    var h = (window.location.hash || "").replace(/^#/, "");
    if (h.indexOf("portrait/") !== 0 || !kb) return false;
    var parts = h.slice(9).split("/").map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (parts[0] === "chercher") { etat.vue = "chercher"; return true; }
    if (parts[0] === "comparer-quartiers") {
      // #portrait/comparer-quartiers/A/B, avec un troisième quartier
      // facultatif. Un seul nom reconnu ouvre le portrait de ce quartier ;
      // aucun, celui de la capitale et de ses quartiers.
      var lq = nettoyerCmpQ(parts.slice(1));
      etat.commune = "Luxembourg";
      if (lq.length > 1) { etat.vue = "cmpq"; etat.cmpq = lq; return true; }
      etat.vue = "portrait"; etat.quartier = lq[0] || "";
      return true;
    }
    if (parts[0] === "comparer") {
      // #portrait/comparer/A/B, avec une troisième commune facultative. Un
      // nom inconnu est écarté ; s'il n'en reste qu'un, on ouvre son portrait.
      var l = nettoyerCmp(parts.slice(1).map(function (n) { var x = trouverCommune(n); return x ? x.nom : ""; }));
      if (l.length > 1) { etat.vue = "comparer"; etat.cmp = l; return true; }
      if (l.length === 1) { etat.vue = "portrait"; etat.commune = l[0]; etat.quartier = ""; return true; }
      if (parts.length < 2 || !parts[1]) { etat.vue = "comparer"; return true; }
      return false;
    }
    var c = trouverCommune(parts[0]);
    if (!c) return false;
    etat.vue = "portrait";
    etat.commune = c.nom;
    etat.quartier = "";
    if (parts[1] && Q && c.lau === LAU_CAPITALE) {
      var t = plat(parts[1]);
      Q.zones.forEach(function (z) { if (plat(z.nom) === t) etat.quartier = z.nom; });
    }
    return true;
  }

  function montrerCommune(nom, sansDefiler) {
    var c = communeDe(nom);
    if (!c) return;
    if (c.nom !== etat.commune) etat.quartier = "";
    etat.commune = c.nom; etat.vue = "portrait";
    montrerVue();
    if (!sansDefiler) {
      var p = document.getElementById(PANEL);
      if (p && p.scrollIntoView) p.scrollIntoView({ block: "start" });
    }
  }

  function aller(panneau) {
    var b = document.getElementById("tab-" + panneau);
    if (b) b.click(); else window.location.hash = "#" + panneau;
  }

  // Mon budget n'expose rien, mais son champ de commune écoute la saisie :
  // on y écrit le nom dès que le panneau est dessiné, comme le ferait la main.
  function versBudget(nom) {
    aller("budget");
    var essais = 0;
    (function attendre() {
      var c = document.getElementById("bg-commune");
      if (!c) { if (essais++ < 40) setTimeout(attendre, 100); return; }
      if (c.value === nom) return;
      c.value = nom;
      c.dispatchEvent(new Event("input", { bubbles: true }));
      c.dispatchEvent(new Event("change", { bubbles: true }));
    })();
  }

  function brancher() {
    var p = document.getElementById(PANEL);
    p.addEventListener("click", function (e) {
      var t = e.target.closest("button, path");
      if (!t || !p.contains(t)) return;
      if (t.classList.contains("pt-src")) {
        var txt = t.parentNode.nextElementSibling, ouvert = t.getAttribute("aria-expanded") === "true";
        t.setAttribute("aria-expanded", ouvert ? "false" : "true");
        if (txt) txt.hidden = ouvert;
        return;
      }
      if (t.dataset.vue) { etat.vue = t.dataset.vue; montrerVue(); return; }
      if (t.dataset.outil === "imprimer") { window.print(); return; }
      if (t.dataset.outil === "copier") { copierLien(t); return; }
      if (t.id === "pt-vers-cmp") {
        var champCmp = $("#pt-cmp-nom");
        viser("#pt-cmp-avec");
        if (champCmp) { try { champCmp.focus({ preventScroll: true }); } catch (err) { champCmp.focus(); } }
        return;
      }
      if (t.id === "pt-cmp-voir") { comparerSaisie(); return; }
      if (t.dataset.comparer) { comparer([etat.commune, t.dataset.comparer]); return; }
      if (t.id === "pt-c-retirer") { comparer(etat.cmp.slice(0, 2)); return; }
      if (t.id === "pt-cmp-go") { if (comparer(coches)) coches = []; return; }
      if (t.id === "pt-cmp-vider") { coches = []; majResultats(); return; }
      if (t.id === "pt-q-cmp-go") { if (comparerQ(cochesQ)) cochesQ = []; return; }
      if (t.id === "pt-q-cmp-vider") { cochesQ = []; majCochesQ(); var c0 = p.querySelector("[data-coche-q]"); if (c0) c0.focus(); return; }
      if (t.id === "pt-q-cmp-voir") { var sq = $("#pt-q-cmp"); if (sq && sq.value) comparerQ([etat.quartier, sq.value]); return; }
      if (t.dataset.ouvrirQuartier) { ouvrirQuartier(t.dataset.ouvrirQuartier); return; }
      if (t.id === "pt-voir") {
        var c = trouverCommune($("#pt-commune").value);
        if (c) montrerCommune(c.nom, true);
        else $("#pt-commune-aide").textContent = "Ce nom ne désigne pas une commune, ou en désigne plusieurs : choisissez dans la liste.";
        return;
      }
      if (t.dataset.commune) { montrerCommune(t.dataset.commune); return; }
      if (t.dataset.vers) {
        if (t.dataset.vers === "cartes" && window.CARTES && window.CARTES.montrer) window.CARTES.montrer(etat.commune);
        if (t.dataset.vers === "budget") versBudget(etat.commune); else aller(t.dataset.vers);
        return;
      }
      if (t.dataset.qind) { etat.qInd = t.dataset.qind; garder(); corps(); viser("#pt-quartiers .pt-q-rang"); return; }
      if (t.dataset.quartier) {
        etat.quartier = etat.quartier === t.dataset.quartier ? "" : t.dataset.quartier;
        montrerVue(); viser("#pt-q-detail");
        return;
      }
      if (t.tagName.toLowerCase() === "path" && t.dataset.zone) {
        if (etat.vue === "cmpq") ouvrirQuartier(t.dataset.zone);
        else if (t.closest(".pt-quartiers")) { etat.quartier = t.dataset.zone; montrerVue(); viser("#pt-q-detail"); }
        else montrerCommune(t.dataset.zone, etat.vue === "portrait");
        return;
      }
      if (t.dataset.critere) {
        var id = t.dataset.critere, f = etat.f[id];
        f.on = !f.on; delete f.mot;
        if (f.on && id === "loyer" && !f.v) f.v = mediane50("loyer_appt");
        if (f.on && id === "prix" && !f.v) f.v = Math.round(stat(C, "prix_appt_m2").med / 100) * 100;
        if (f.on && id === "calme") etat.f.dense.on = false;
        if (f.on && id === "dense") etat.f.calme.on = false;
        toutes = false; garder(); corps();
        var again = p.querySelector('[data-critere="' + id + '"]');
        if (again) again.focus();
        return;
      }
      if (t.dataset.retirer) { etat.f[t.dataset.retirer].on = false; delete etat.f[t.dataset.retirer].mot; garder(); corps(); return; }
      if (t.dataset.exemple) {
        // Un exemple remplace les critères en place : il montre ce que la
        // phrase donne à elle seule.
        var garde = etat.f.dist.lieu;
        etat.f = neuf().f; etat.f.dist.lieu = garde;
        appliquerTexte(t.dataset.exemple); toutes = false; garder(); corps();
        var q = $("#pt-q"); if (q) q.value = t.dataset.exemple;
        return;
      }
      if (t.id === "pt-raz") { etat.f = neuf().f; nonCompris = []; coches = []; toutes = false; garder(); corps(); return; }
      if (t.id === "pt-plus") { toutes = !toutes; majResultats(); return; }
    });
    p.addEventListener("submit", function (e) {
      if (e.target.id !== "pt-libre") return;
      e.preventDefault();
      var q = $("#pt-q").value;
      appliquerTexte(q); toutes = false; garder(); corps();
      var champ = $("#pt-q");
      if (champ) champ.value = q;
    });
    p.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "pt-commune") { var c = trouverCommune(t.value); if (c) montrerCommune(c.nom, true); return; }
      if (t.dataset && t.dataset.coche) {
        var k = coches.indexOf(t.dataset.coche);
        if (t.checked && k < 0 && coches.length < 3) coches.push(t.dataset.coche);
        else if (!t.checked && k >= 0) coches.splice(k, 1);
        // La liste est redessinée, et la case retrouve le focus : au clavier
        // on continue de cocher là où l'on était.
        var nomCoche = t.dataset.coche;
        majResultats();
        Array.prototype.forEach.call(p.querySelectorAll("[data-coche]"), function (x) { if (x.dataset.coche === nomCoche) x.focus(); });
        return;
      }
      if (t.dataset && t.dataset.cocheQ) {
        var kq = cochesQ.indexOf(t.dataset.cocheQ);
        if (t.checked && kq < 0 && cochesQ.length < 3) cochesQ.push(t.dataset.cocheQ);
        else if (!t.checked && kq >= 0) cochesQ.splice(kq, 1);
        majCochesQ();
        return;
      }
      if (t.dataset && t.dataset.qslot) {
        // Un des trois quartiers de la comparaison a changé : la page se
        // réécrit, et la liste retrouve le focus.
        var ks = Number(t.dataset.qslot), lq = etat.cmpq.slice();
        if (!t.value) lq = lq.slice(0, 2); else lq[Math.min(ks, lq.length)] = t.value;
        comparerQ(lq, true);
        var encore = document.getElementById("pt-cq-" + ks);
        if (encore) encore.focus();
        return;
      }
      if (t.dataset && t.dataset.slot) { changerSlot(t, true); return; }
      if (t.dataset && t.dataset.f && t.tagName === "SELECT") {
        etat.f[t.dataset.f][t.dataset.cle] = t.value; etat.f[t.dataset.f].on = true; delete etat.f[t.dataset.f].mot;
        garder(); corps();
      }
    });
    p.addEventListener("input", function (e) {
      var t = e.target;
      if (t.id === "pt-commune") {
        // Un nom complet choisi dans la liste ouvre le portrait sans autre geste.
        var c = kb.communes.filter(function (x) { return x.nom === t.value; })[0];
        if (c && c.nom !== etat.commune) montrerCommune(c.nom, true);
        return;
      }
      // Dans la comparaison aussi, un nom complet choisi dans la liste suffit.
      if (t.dataset && t.dataset.slot) { if (communeDe(t.value)) changerSlot(t, false); return; }
      if (!t.dataset || !t.dataset.f || t.tagName !== "INPUT") return;
      var f = etat.f[t.dataset.f], v = Math.max(0, Number(t.value) || 0);
      f[t.dataset.cle] = v; f.on = v > 0; delete f.mot;
      // Le formulaire n'est pas redessiné pendant la frappe, pour garder le
      // curseur dans le champ : seuls le bouton du critère et le résultat suivent.
      var b = p.querySelector('[data-critere="' + t.dataset.f + '"]');
      if (b) { b.classList.toggle("actif", f.on); b.setAttribute("aria-pressed", f.on ? "true" : "false"); }
      toutes = false; garder(); majResultats();
    });
    p.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      if (e.target.id === "pt-cmp-nom") { e.preventDefault(); comparerSaisie(); }
      else if (e.target.dataset && e.target.dataset.slot) { e.preventDefault(); changerSlot(e.target, true); }
    });
    window.addEventListener("hashchange", function () {
      completerAdresse();
      // L'adresse nomme déjà ce qui est dessiné (un retour depuis un autre
      // onglet) : rien à refaire, une source dépliée reste dépliée.
      var avant = adresse();
      if (!lireAdresse()) return;
      if (adresse() !== avant || $("#pt-corps").getAttribute("data-lu") !== avant) { garder(); corps(); }
      // Une comparaison ouverte par un lien : le titre reçoit le focus, comme
      // quand on la lance d'ici.
      var t = etat.vue === "comparer" || etat.vue === "cmpq" ? $("#pt-c-titre") : null;
      if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
      arriverComparaison();
    });
    if (window.SELECTION) window.SELECTION.surChangement(majSelection);
  }

  // « Comparer » dans la barre de la sélection, depuis n'importe quel onglet :
  // l'écran arrive sur le résultat. À la première ouverture, il attend que la
  // base soit lue ; si le visiteur a défilé entre-temps, on ne le déplace pas.
  var comparaisonDemandee = 0;
  function demanderComparaison(noms) {
    var h = "#portrait/comparer/" + noms.map(encodeURIComponent).join("/");
    comparaisonDemandee = Date.now();
    if (window.location.hash === h) arriverComparaison(); else window.location.hash = h;
  }
  function arriverComparaison() {
    var quand = comparaisonDemandee;
    comparaisonDemandee = 0;
    if (!quand || etat.vue !== "comparer" || document.getElementById(PANEL).hidden || window.HISTORIQUE.gesteDepuis(quand)) return;
    window.HISTORIQUE.arriver($("#pt-c-titre"));
  }

  // Depuis un portrait : le nom tapé dans « Comparer avec… ».
  function comparerSaisie() {
    var champ = $("#pt-cmp-nom"), aide = $("#pt-cmp-aide"), c = champ ? trouverCommune(champ.value) : null;
    if (c && c.nom !== etat.commune) { comparer([etat.commune, c.nom]); return; }
    if (aide) aide.textContent = c ? "C'est la commune du portrait : choisissez-en une autre." : "Ce nom ne désigne pas une commune, ou en désigne plusieurs : choisissez dans la liste.";
  }

  // Dans la comparaison : un des trois champs a changé. dire vaut false
  // pendant la frappe, pour ne pas reprocher un nom qui n'est pas fini.
  function changerSlot(champ, dire) {
    var k = Number(champ.dataset.slot), aide = $("#pt-c-aide"), c = trouverCommune(champ.value), l = etat.cmp.slice();
    if (!champ.value.trim() && k === 2) { if (l.length > 2) comparer(l.slice(0, 2), true); return; }
    if (c && c.nom === l[k]) return;
    if (!c || l.indexOf(c.nom) >= 0) {
      if (dire && aide) aide.textContent = c ? c.nom + " est déjà dans la comparaison." : "Ce nom ne désigne pas une commune, ou en désigne plusieurs : choisissez dans la liste.";
      return;
    }
    if (k > l.length) k = l.length;
    l[k] = c.nom;
    comparer(l, true);
    var again = document.getElementById("pt-c-" + k);
    if (again) again.focus();
  }

  function viser(sel) {
    var x = $(sel);
    if (x && x.scrollIntoView) x.scrollIntoView({ block: "nearest" });
  }

  function style() {
    if (document.getElementById("pt-style")) return;
    var s = document.createElement("style");
    s.id = "pt-style";
    s.textContent = [
      ".pt-vues{display:inline-grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--border-fort);border-radius:12px;background:var(--surface);margin:0 0 24px;max-width:100%}",
      ".pt-vues button{min-height:48px;padding:8px 18px;border:0;background:none;color:var(--text-2);font:inherit;font-size:14.5px;line-height:1.3;cursor:pointer;border-radius:11px}",
      ".pt-vues button:hover{background:var(--surface-2)}",
      ".pt-vues button.actif{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--accent)}",
      ".pt-choix{margin-bottom:24px}.pt-choix label,.pt-libre label{display:block;margin-bottom:8px}",
      ".pt-choix-l{display:flex;gap:10px;flex-wrap:wrap}.pt-choix-l input{flex:1 1 240px;min-width:0;min-height:44px}.pt-choix-l .btn{min-height:44px}",
      ".pt-grille{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,340px);gap:32px;align-items:start}",
      ".pt-texte{min-width:0;max-width:720px}",
      ".pt-texte header h2{margin:0;font-family:var(--serif);font-weight:400;font-size:44px;line-height:1.05}",
      ".pt-canton{margin:6px 0 0;font-size:14px;color:var(--muted)}",
      ".pt-para{margin-top:26px;padding-top:22px;border-top:1px solid var(--border)}",
      ".pt-para h3{margin:0 0 10px;font-size:18px;line-height:1.3}",
      ".pt-para p,.pt-phs{margin:0;font-size:16px;line-height:1.65;color:var(--text-2)}",
      // Une phrase par ligne : en pavé, on ne retrouvait plus le chiffre que l'on cherchait.
      ".pt-ph{display:block;margin:0 0 7px}",
      ".pt-ph b{color:var(--text);font-weight:650;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".pt-absent{color:var(--muted)}",
      ".pt-trois{margin:0;padding-left:22px;font-size:16px;line-height:1.7;color:var(--text-2)}.pt-trois li{margin:0 0 8px}",
      ".pt-para p.pt-note,.pt-note{margin:10px 0 0;font-size:13px;line-height:1.55;color:var(--muted)}",
      // La marque de source : 18 pixels à l'oeil, 44 au doigt. La marge négative rend à la ligne la place que prend la zone de toucher.
      // Le « i » ne passe jamais seul à la ligne : il reste collé au point final.
      ".pt-fin{white-space:nowrap}",
      ".pt-src{display:inline-block;vertical-align:middle;padding:13px;margin:-13px -9px -13px -11px;border:0;background:none;cursor:pointer;line-height:0;position:relative}",
      ".pt-src i{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;border:1.3px solid var(--border-fort);color:var(--muted);font:600 11px/1 var(--serif);font-style:italic}",
      ".pt-src:hover i,.pt-src[aria-expanded=true] i{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}",
      ".pt-src:focus-visible{outline:none}.pt-src:focus-visible i{outline:2px solid var(--accent);outline-offset:2px}",
      ".pt-src-txt{font-size:13px;line-height:1.5;color:var(--muted);background:var(--surface-2);border-radius:6px;padding:2px 7px;margin-left:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}",
      ".pt-liens{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}",
      ".pt-lien{display:inline-flex;flex-direction:column;align-items:flex-start;min-height:44px;padding:7px 14px;border:1px solid var(--border-fort);border-radius:12px;background:var(--surface);color:var(--text);font:inherit;font-size:14px;line-height:1.35;cursor:pointer;text-align:left}",
      ".pt-lien b{font-weight:600;color:var(--accent)}.pt-lien span{font-size:12px;color:var(--muted)}",
      ".pt-lien:hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".pt-actions{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.pt-actions .btn{min-height:44px;text-align:left}",
      ".pt-cote{display:grid;gap:18px;position:sticky;top:84px;min-width:0}",
      ".pt-cote h3,.pt-q-rang h3,.pt-form h3{margin:0 0 12px;font-size:15px}",
      ".pt-carte{display:block;width:100%;height:auto;max-height:420px}",
      ".pt-carte path{fill:var(--surface-2);stroke:var(--border-fort);stroke-width:.7;cursor:pointer;transition:opacity .15s}",
      ".pt-carte path:hover{opacity:.7}",
      ".pt-carte path.sel{fill:var(--accent);stroke:var(--text);stroke-width:1.6}",
      ".pt-carte path.oui{fill:var(--accent);stroke:var(--surface)}",
      ".pt-carte path.manque{fill:url(#pt-hach)}",
      ".pt-hach-fond{fill:var(--surface-2)}.pt-hach-trait{stroke:var(--muted);stroke-width:1.6}",
      ".pt-repere{fill:none;stroke:var(--text);stroke-width:1.6;pointer-events:none}",
      ".pt-carte path.pt-garde{fill:none;stroke:var(--text);stroke-width:2.2;stroke-linejoin:round;pointer-events:none}",
      ".pt-carte path.pt-garde-m{fill:var(--text);stroke:var(--surface);stroke-width:1.3;stroke-linejoin:round;pointer-events:none}",
      ".pt-leg-garde svg{flex:none;overflow:visible}.pt-leg-garde path{fill:var(--text);stroke:var(--surface);stroke-width:1.2}",
      ".pt-leg-garde[hidden]{display:none}.pt-leg3 li.pt-leg-garde{margin:0;font-size:inherit;color:inherit}",
      ".pt-cmp-sel{margin:14px 0 0;font-size:13px;font-weight:650;letter-spacing:0;color:var(--text)}.pt-cmp-sel+.pt-liens{margin-top:8px}",
      ".pt-liste .sel-garder{align-self:center}",
      ".pt-leg{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:12.5px;color:var(--muted)}",
      ".pt-leg-sel{flex:none;width:14px;height:14px;border-radius:3px;background:var(--accent);border:1.5px solid var(--text)}",
      ".pt-leg-pt{display:inline-block;width:9px;height:9px;margin:0 8px 0 2px;background:var(--accent);transform:rotate(45deg)}",
      ".pt-leg3{list-style:none;display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 0;padding:0;font-size:12.5px;color:var(--text-2)}",
      ".pt-leg3 li{display:flex;align-items:center;gap:7px}.pt-leg3 i{width:16px;height:16px;border-radius:3px;border:1px solid var(--border-fort)}",
      ".pt-leg3 i.oui{background:var(--accent)}.pt-leg3 i.non{background:var(--surface-2)}",
      ".pt-leg3 i.manque{background:repeating-linear-gradient(45deg,var(--surface-2) 0 2.5px,var(--muted) 2.5px 4px)}",
      // La bande de profil. Le nom et la valeur sont écrits : la position du losange redit le rang, elle ne le porte pas seule.
      ".pt-profil{display:grid;gap:15px}",
      ".pt-b-tete{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:13px;line-height:1.35;color:var(--text-2)}",
      ".pt-b-tete b{font-weight:650;color:var(--text);font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".pt-b.vide .pt-b-tete b{font-weight:400;color:var(--muted)}",
      ".pt-b-axe{position:relative;height:16px;margin:3px 6px 0}",
      ".pt-b-axe::before{content:\"\";position:absolute;left:-6px;right:-6px;top:7px;height:2px;border-radius:1px;background:var(--border-fort)}",
      ".pt-b.vide .pt-b-axe::before{background:repeating-linear-gradient(90deg,var(--border-fort) 0 4px,transparent 4px 8px)}",
      ".pt-b-med{position:absolute;left:50%;top:3px;width:2px;height:10px;margin-left:-1px;background:var(--muted)}",
      ".pt-b-pt{position:absolute;top:2px;width:12px;height:12px;margin-left:-6px;background:var(--accent);border:2px solid var(--surface);box-sizing:border-box;transform:rotate(45deg);box-shadow:0 0 0 1px var(--accent)}",
      ".pt-b-bornes{display:grid;grid-template-columns:1fr auto 1fr;font-size:11px;line-height:1.3;color:var(--muted);font-variant-numeric:tabular-nums}",
      ".pt-b-bornes span:last-child{text-align:right}",
      // Les quartiers.
      ".pt-quartiers{margin-top:48px;padding-top:36px;border-top:1px solid var(--border-fort)}",
      ".pt-quartiers>h2{margin:0 0 10px}.pt-quartiers .lead{margin-bottom:18px}",
      ".pt-q-grille{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:28px;align-items:start;margin-top:24px}",
      ".pt-q-choix{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.pt-q-choix .chip{min-height:40px}",
      ".pt-q-liste{list-style:none;margin:0;padding:0}",
      ".pt-q-l{display:grid;grid-template-columns:24px minmax(0,1fr) 56px auto;gap:2px 10px;align-items:baseline;width:100%;min-height:44px;padding:10px 6px;border:0;border-top:1px solid var(--border);background:none;color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}",
      ".pt-q-l:hover,.pt-q-l.on{background:var(--surface-2)}.pt-q-l.on .pt-q-n,.pt-q-l.on .pt-q-v{font-weight:680}",
      ".pt-q-r{font-size:12.5px;text-align:right;color:var(--muted);font-variant-numeric:tabular-nums}.pt-q-n{font-weight:500}",
      ".pt-q-v{order:1;min-width:4.6em;text-align:right;font-variant-numeric:tabular-nums;color:var(--text)}",
      // La barre a sa colonne, à côté du nombre : sous le nom, elle ressemblait à un soulignement.
      ".pt-q-barre{display:block;height:8px;align-self:center}.pt-q-barre i{display:block;height:100%;border-radius:0 2px 2px 0;background:color-mix(in srgb,var(--accent) 58%,var(--surface))}",
      // Le classement des quartiers : une case par ligne pour comparer, à gauche du bouton qui ouvre le portrait.
      ".pt-q-liste li{display:flex;align-items:stretch;min-width:0}.pt-q-liste .pt-q-l{flex:1 1 0;width:auto;min-width:0}",
      ".pt-q-liste .pt-coche{border:0;border-top:1px solid var(--border);border-radius:0;background:none}",
      ".pt-q-cmp-barre .chip[hidden]{display:none}",
      "#pt-q-cmp{flex:1 1 220px;min-width:0;min-height:44px}.pt-c-champ select{width:100%;min-height:44px}",
      "#pt-q-cmp-avec .pt-choix-l{margin-top:12px}",
      ".pt-q-detail .pt-texte{max-width:none}.pt-q-detail .pt-texte header h2{font-size:34px}",
      ".pt-q-carte{max-width:300px;margin:18px auto 0}.pt-q-detail .pt-carte{max-height:300px}",
      // La recherche.
      ".pt-form h2{margin:0 0 16px;font-size:21px}.pt-form h3{margin-top:26px;padding-top:22px;border-top:1px solid var(--border)}",
      ".pt-exemples{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:12px 0 0;font-size:13px;color:var(--muted)}.pt-exemples .chip{min-height:40px;text-align:left}",
      ".pt-criteres{display:grid;gap:10px;margin-top:14px}",
      ".pt-f{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:14px;color:var(--text-2)}",
      ".pt-f .chip{min-height:44px}.pt-f input{width:104px;min-height:44px}.pt-f select{min-height:44px;max-width:100%;width:auto;flex:0 1 230px}",
      ".pt-f-simples{margin-top:6px}",
      ".pt-compris{margin:22px 0 0}.pt-compris-t{margin:0 0 8px;font-size:13px;color:var(--muted)}",
      ".pt-compris-l{display:flex;flex-wrap:wrap;gap:8px}",
      ".pt-pris{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:4px 6px;min-height:44px;padding:8px 12px;border:1px solid var(--accent);border-radius:12px;background:var(--accent-soft);color:var(--text);font:inherit;font-size:13.5px;line-height:1.4;text-align:left;cursor:pointer}",
      ".pt-pris i{font-style:normal;color:var(--text-2)}.pt-pris b{font-weight:600}.pt-pris span{font-size:17px;line-height:1;color:var(--accent);margin-left:4px}",
      ".pt-pris:hover{background:var(--surface)}",
      ".pt-non{color:var(--warn)}",
      ".pt-res-haut{display:grid;grid-template-columns:minmax(0,360px) minmax(0,1fr);gap:28px;align-items:start;margin-top:22px}",
      ".pt-res-carte h2{margin:0 0 6px;font-size:26px;line-height:1.15}.pt-res-carte .hint{margin:0 0 12px;font-size:13.5px}",
      ".pt-res-liste{min-width:0}.pt-liste{list-style:none;margin:0;padding:0;display:grid;gap:8px}",
      ".pt-ligne{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;width:100%;min-height:56px;padding:11px 14px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);color:inherit;font:inherit;text-align:left;cursor:pointer}",
      ".pt-ligne:hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".pt-l-nom{flex:1 1 100%;min-width:0;line-height:1.35}.pt-l-nom b{display:block;font-size:15.5px;font-weight:650}.pt-l-nom i{font-style:normal;font-size:12.5px;color:var(--muted)}",
      ".pt-chiffres{display:flex;flex-wrap:wrap;gap:5px}",
      ".pt-chiffres em{font-style:normal;font-size:12.5px;line-height:1.5;padding:1px 9px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-2);font-variant-numeric:tabular-nums}",
      ".pt-l-va{font-size:12.5px;font-weight:600;color:var(--accent)}",
      "#pt-plus{margin-top:12px;min-height:44px}",
      ".pt-sans{margin-top:16px;font-size:13.5px;color:var(--text-2)}.pt-sans summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--accent)}.pt-sans p{margin:4px 0 0;line-height:1.6}",
      // Les outils d'un portrait ou d'une comparaison : comparer, imprimer, copier le lien.
      ".pt-outils{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0 0}.pt-outils .btn{min-height:44px}",
      ".pt-copie{font-size:13.5px;font-weight:600;color:var(--ok)}.pt-copie:empty{display:none}",
      ".pt-lien-champ{flex:1 1 100%;min-height:44px;font-size:13px}",
      // Le numéro de renvoi et le pied des sources n'existent que sur le papier.
      ".pt-ref,.pt-pied{display:none}",
      ".pt-cmp-avec .pt-choix-l{margin-top:12px}.pt-para p.aide-champ{margin:12px 0 0;font-size:13.5px;line-height:1.45;color:var(--muted)}",
      // Les cases à cocher de la recherche : 44 pixels au doigt, la case elle-même reste à sa taille.
      ".pt-cmp-barre{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px;padding:10px 14px;border:1px dashed var(--border-fort);border-radius:var(--r-s)}",
      ".pt-cmp-barre p{flex:1 1 220px;margin:0;font-size:13.5px;line-height:1.45;color:var(--text-2)}",
      ".pt-cmp-barre .btn,.pt-cmp-barre .chip{min-height:44px}",
      ".pt-cmp-barre .btn[disabled]{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}",
      ".pt-liste li{display:flex;align-items:stretch;gap:6px;min-width:0}.pt-liste .pt-ligne{flex:1 1 0;width:auto;min-width:0}",
      ".pt-coche{flex:none;display:grid;place-items:center;width:44px;min-height:44px;margin:0;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);cursor:pointer}",
      ".pt-coche:hover{border-color:var(--accent)}",
      ".pt-coche input{width:20px;height:20px;min-height:0;margin:0;padding:0;accent-color:var(--accent);cursor:pointer}.pt-coche input[disabled]{cursor:not-allowed}",
      // La comparaison. Une marque par commune, distinguée par sa forme autant que par sa teinte : losange, rond, carré creux.
      ".pt-c-choix h2{margin:0 0 14px;font-size:21px}",
      ".pt-c-champs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
      ".pt-c-champ label{display:flex;align-items:center;gap:8px;margin-bottom:8px}.pt-c-champ input{min-height:44px}.pt-c-champ .chip{margin-top:8px;min-height:44px}",
      ".pt-c-pt{flex:none;display:inline-block;width:12px;height:12px;box-sizing:border-box}",
      ".pt-c-pt.a{background:var(--accent);transform:rotate(45deg) scale(.86)}",
      ".pt-c-pt.b{background:var(--text);border-radius:50%}",
      ".pt-c-pt.c{background:var(--surface);border:3px solid var(--text)}",
      "#pt-c-titre:focus{outline:none}",
      ".pt-c-l{padding:16px 0;border-top:1px solid var(--border)}.pt-c-theme h3+.pt-c-l{border-top:0;padding-top:4px}",
      ".pt-c-l h4{margin:0 0 8px;font-size:15px;line-height:1.35;font-weight:650;color:var(--text)}",
      ".pt-c-sens{font-size:12.5px;font-weight:400;color:var(--muted);margin-left:6px}@media(max-width:640px){.pt-c-sens{display:block;margin:0}}.pt-sens{margin:16px 0 0;font-size:13px;line-height:1.55;color:var(--muted)}",
      ".pt-c-vals{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px 18px}",
      ".pt-c-vals li{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:\"m n\" \". v\" \". r\";column-gap:8px;align-items:center;font-size:14px;line-height:1.4;min-width:0}",
      ".pt-c-vals .pt-c-pt{grid-area:m}.pt-c-nom{grid-area:n;color:var(--text-2);overflow-wrap:anywhere}",
      ".pt-c-v{grid-area:v;font-size:17px;font-weight:650;font-variant-numeric:tabular-nums;color:var(--text)}",
      ".pt-c-v.vide{font-size:14px;font-weight:400;color:var(--muted)}",
      ".pt-c-rg{grid-area:r;font-size:12.5px;color:var(--muted)}",
      // Le trait commun : A au-dessus, B au-dessous, C sur le trait, pour que deux chiffres voisins restent lisibles.
      ".pt-c-axe{position:relative;height:30px;margin:10px 7px 0}",
      ".pt-c-axe::before{content:\"\";position:absolute;left:-7px;right:-7px;top:14px;height:2px;border-radius:1px;background:var(--border-fort)}",
      ".pt-c-axe .pt-b-med{top:10px}.pt-c-axe .pt-c-pt{position:absolute;margin-left:-6px}",
      ".pt-c-axe .pt-c-pt.a{top:0}.pt-c-axe .pt-c-pt.b{top:18px}.pt-c-axe .pt-c-pt.c{top:9px}",
      ".pt-para p.pt-c-ph{margin:10px 0 0;font-size:15.5px;line-height:1.6;color:var(--text-2)}.pt-para p.pt-c-ph.pt-absent{color:var(--muted)}",
      ".pt-c-ph b{color:var(--text);font-weight:650;white-space:nowrap}",
      ".pt-c-rep{pointer-events:none}.pt-c-rep circle{fill:var(--surface);stroke:var(--text);stroke-width:1.4}.pt-c-rep text{font:700 10px var(--sans);fill:var(--text)}",
      ".pt-c-leg{list-style:none;display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 0;padding:0;font-size:13px;color:var(--text-2)}.pt-c-leg li{display:flex;align-items:center;gap:7px}",
      ".pt-lire{margin-top:36px}",
      ".pt-vues button:focus-visible,.pt-lien:focus-visible,.pt-q-l:focus-visible,.pt-ligne:focus-visible,.pt-pris:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
      "@media (max-width:980px){.pt-grille{grid-template-columns:1fr}.pt-cote{position:static;grid-template-columns:minmax(0,300px) minmax(0,1fr);order:-1}.pt-q-grille,.pt-res-haut{grid-template-columns:1fr}.pt-res-carte .pt-carte{max-width:320px;margin:0 auto}}",
      // Au téléphone la carte passe avant le texte, petite, et la bande de profil après : on lit d'abord où l'on est.
      "@media (max-width:680px){.pt-vues{display:grid}.pt-vues button{padding:8px 10px;font-size:14px}.pt-cote{display:contents}.pt-carte-bloc{order:-1}.pt-carte-bloc .pt-carte{max-width:180px;margin:0 auto}" +
        ".pt-texte header h2{font-size:36px}.pt-para p,.pt-phs,.pt-trois{font-size:15.5px}.pt-actions .btn{flex:1 1 100%;text-align:center}.pt-choix-l .btn{flex:1 1 100%}.pt-f input{width:92px}.pt-f select{flex:1 1 100%}.pt-l-va{display:none}" +
        ".pt-c-champs{grid-template-columns:1fr}.pt-choix-l .btn,.pt-actions .btn{justify-content:center}" +
        // Deux colonnes égales : en largeur libre, quatre boutons de tailles différentes formaient un tas.
        ".pt-outils{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.pt-outils .btn,.pt-outils .sel-garder{width:100%;min-height:44px;margin:0;padding:8px 10px;justify-content:center;text-align:center;border-radius:12px;font-size:14px;line-height:1.25}.pt-outils .pt-copie,.pt-outils .pt-lien-champ{grid-column:1 / -1}}",
      // Au téléphone, une ligne de comparaison s'empile : le nom du chiffre, puis une ligne par commune, le trait, la phrase.
      "@media (max-width:560px){.pt-c-vals{grid-template-columns:1fr}.pt-c-vals li{grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:\"m n v\" \". r r\"}.pt-c-v{font-size:16px;text-align:right}}",
      // L'impression d'un portrait ou d'une comparaison : le texte seul, noir sur blanc quel que soit le thème,
      // sur deux colonnes, chaque « i » devenu un numéro, la carte et le profil gardés sous le texte, et les
      // sources en pied. Tout est réglé pour qu'un portrait tienne sur deux pages A4 et une comparaison sur
      // trois : le corps d'un portrait est à 9 points, les phrases d'une comparaison à 8,6, pas en dessous.
      // Les marges sont fixées ici, sur une page nommée : sans cela chaque navigateur met les siennes, et le
      // compte de pages ne vaut plus rien. La page nommée ne touche pas l'impression des autres onglets.
      "@page portrait{size:A4;margin:11mm 12mm 12mm}",
      "@media print{html.pt-imprime{--bg:#fff!important;--bg-alt:#fff!important;--surface:#fff!important;--surface-2:#ececec!important;--border:#bbb!important;--border-fort:#777!important;" +
        "--text:#000!important;--text-2:#000!important;--muted:#333!important;--accent:#000!important;--accent-soft:#ececec!important;--warn:#000!important;--ok:#000!important;background:#fff!important}" +
        "html.pt-imprime body{background:#fff!important;color:#000!important;padding-top:0!important;page:portrait}" +
        "html.pt-imprime main,html.pt-imprime #contenu{padding:0!important;margin:0!important;max-width:none!important}" +
        "html.pt-imprime header.top,html.pt-imprime footer,html.pt-imprime #widget,html.pt-imprime #widget-btn,html.pt-imprime .panel:not(#panel-portrait){display:none!important}" +
        "#panel-portrait{padding:0!important;margin:0!important;max-width:none!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
        "#panel-portrait>h1,#panel-portrait>.lead,#panel-portrait>.hint,#panel-portrait .pt-vues,#panel-portrait .pt-choix,#panel-portrait .pt-outils,#panel-portrait .pt-fin,#panel-portrait .pt-src-txt," +
        "#panel-portrait .pt-ecran,#panel-portrait .pt-q-rang,#panel-portrait .pt-quartiers>.notice,#panel-portrait .pt-quartiers>.lead{display:none!important}" +
        ".pt-ref{display:inline;font-size:.66em;line-height:0;vertical-align:super;margin-left:1px}" +
        // Les sources : trois colonnes serrées, une ligne ou deux par source.
        ".pt-pied{display:block;margin-top:9px;padding-top:6px;border-top:1px solid #000;font-size:6.8pt;line-height:1.3}.pt-pied h3{margin:0 0 3px;font-size:9pt}.pt-pied ol{margin:0;padding-left:16px;column-count:3;column-gap:7mm}.pt-pied li{break-inside:avoid;margin:0 0 1px}.pt-pied p{margin:5px 0 0;overflow-wrap:anywhere}" +
        ".pt-grille,.pt-q-detail{display:block;column-count:2;column-gap:8mm}.pt-texte{display:contents}" +
        ".pt-texte>header{column-span:all;margin:0 0 2.5mm}.pt-q-carte{display:none}.pt-canton{margin-top:2px;font-size:8.5pt}" +
        ".pt-cote{column-span:all;position:static;display:grid;grid-template-columns:36mm minmax(0,1fr);gap:7mm;align-items:start;margin:4mm 0 0;padding-top:3mm;border-top:1px solid #000;break-inside:avoid}" +
        ".pt-cote .card{box-shadow:none;border:0;padding:0;background:none}.pt-cote h3{font-size:9.5pt;margin:0 0 5px}.pt-cote .pt-carte{max-height:46mm}.pt-leg{font-size:7.5pt;margin-top:4px}" +
        ".pt-profil{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 14px}.pt-b-tete{font-size:7.5pt}.pt-b-tete b{white-space:normal;text-align:right}.pt-b-axe{height:14px;margin-top:1px}.pt-b-axe::before{top:6px}.pt-b-med{top:2px}.pt-b-pt{top:1px}" +
        // Dans une comparaison la carte n'est qu'un repère : elle suit le texte dans la colonne, sans barrer la page.
        ".pt-cmp~.pt-cote{column-span:none;display:block;margin-top:7px;padding-top:6px;border-top:1px solid #bbb}.pt-cmp~.pt-cote .pt-carte{max-height:40mm}.pt-c-leg{font-size:8pt;margin-top:5px}" +
        ".pt-texte header h2,.pt-q-detail .pt-texte header h2{font-size:21pt}.pt-para{margin-top:6px;padding-top:5px}.pt-texte>header+.pt-para{margin-top:0}.pt-para h3{font-size:10.5pt;margin-bottom:3px;break-after:avoid}" +
        ".pt-para p,.pt-phs,.pt-trois{font-size:9pt;line-height:1.4}.pt-para p.pt-c-ph{font-size:8.6pt;line-height:1.36}.pt-ph{margin-bottom:3px}.pt-trois{padding-left:16px}.pt-trois li{margin-bottom:3px}.pt-para p.pt-note,.pt-note{font-size:7.2pt;line-height:1.32;margin-top:3px}" +
        ".pt-para:not(.pt-c-theme),.pt-ph,.pt-trois li,.pt-c-l,.pt-b,.pt-carte-bloc,.pt-profil-bloc,.pt-lire{break-inside:avoid}" +
        ".pt-c-l{padding:5px 0}.pt-c-l h4{font-size:8.8pt;margin-bottom:2px;break-after:avoid}.pt-c-vals{grid-template-columns:1fr;gap:1px}.pt-c-vals li{font-size:8pt;line-height:1.3;grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-areas:\"m n r v\";column-gap:7px}" +
        ".pt-c-v{font-size:8.6pt;text-align:right;min-width:25mm}.pt-c-rg{font-size:7pt}.pt-c-pt{width:9px;height:9px}.pt-c-pt.c{border-width:2px}" +
        ".pt-c-axe{margin-top:2px;height:20px}.pt-c-axe::before{top:9px}.pt-c-axe .pt-b-med{top:5px;height:9px}.pt-c-axe .pt-c-pt{margin-left:-4.5px}.pt-c-axe .pt-c-pt.b{top:11px}.pt-c-axe .pt-c-pt.c{top:5px}.pt-b-bornes{font-size:6.8pt}.pt-para p.pt-c-ph{margin-top:3px}" +
        ".pt-quartiers{margin-top:10px;padding-top:7px}.pt-quartiers>h2{font-size:12pt;margin:0 0 4px}.pt-q-grille{display:block;margin-top:0}.pt-q-detail .card{box-shadow:none;border:0;padding:0;background:none}" +
        // « Comment lire » : sur le papier, seulement ce qui vaut pour la page imprimée.
        ".pt-lire{margin-top:8px;padding:5px 8px;font-size:6.8pt;line-height:1.32;box-shadow:none}" +
        "#panel-portrait[data-affiche=portrait] .pt-lire-cmp,#panel-portrait[data-affiche=comparer] .pt-lire-bandes{display:none}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function charger(src, pret, cb, echec) {
    if (pret()) { cb(); return; }
    var s = document.createElement("script");
    s.src = src;
    s.onload = cb;
    s.onerror = echec || function () {};
    document.head.appendChild(s);
  }

  // Les deux bases d'appoint arrivent après le premier affichage : le
  // portrait se lit tout de suite, les écoles et les arrêts s'y ajoutent.
  function chargerAppoints() {
    charger(KB_ECOLES, function () { return !!window.ECOLES; }, function () {
      ecoles = window.ECOLES || null;
      if (!ecoles) echecEcoles = true;
      calculerEcolesQuartiers(); rafraichir();
    }, function () { echecEcoles = true; rafraichir(); });
    charger(KB_LIGNES, function () { return !!window.LIGNES; }, function () {
      if (!window.LIGNES) echecLignes = true;
      // Le rattachement des 2 600 arrêts passe après le dessin en cours.
      setTimeout(function () { calculerTransports(); rafraichir(); }, 0);
    }, function () { echecLignes = true; rafraichir(); });
    charger(KB_TRAFIC, function () { return !!window.TRAFIC; }, function () {
      lireTrafic();
      if (!trafic) echecTrafic = true;
      rafraichir();
    }, function () { echecTrafic = true; rafraichir(); });
    // Les temps de trajet : demandés ici, à l'ouverture du portrait, jamais avant.
    if (window.TRAJET) window.TRAJET.charger(function () { calculerTrajets(); rafraichir(); });
  }

  // Redessine sans faire perdre la saisie en cours ni la position de lecture.
  function rafraichir() {
    var p = document.getElementById(PANEL);
    if (!p || !$("#pt-corps")) return;
    var a = document.activeElement;
    if (a && p.contains(a) && (a.tagName === "INPUT" || a.tagName === "SELECT")) {
      if (etat.vue === "chercher") { majResultats(); return; }
      // Portrait et comparaison : le texte est redessiné avec les arrêts et
      // les écoles, puis le champ retrouve ce qui y était tapé et le curseur.
      var id = a.id, v = a.value, d0 = a.selectionStart, d1 = a.selectionEnd;
      corps();
      var b = id ? document.getElementById(id) : null;
      if (b) { b.value = v; b.focus(); try { b.setSelectionRange(d0, d1); } catch (e) { /* champ sans sélection */ } }
      return;
    }
    // Le titre d'une comparaison qui vient de recevoir le focus le garde :
    // les arrêts arrivent une seconde après, et le redessin l'emportait.
    var surTitre = !!(a && a.id === "pt-c-titre");
    corps();
    var t = surTitre ? $("#pt-c-titre") : null;
    if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
  }

  function init() {
    if (demarre) return;
    demarre = true;
    style();
    var p = document.getElementById(PANEL);
    p.innerHTML = "<h1>Comprendre une commune</h1><p class=\"lead\">Chargement des communes…</p>";
    charger(KB, function () { return !!window.COMMUNES; }, function () {
      kb = window.COMMUNES;
      if (!kb) return;
      C = niveau(kb.communes, kb.indicateurs, kb.series, "communes", "cette commune", kb.communes.length);
      NC = C;
      if (kb.quartiers && kb.quartiers.zones && kb.quartiers.zones.length) {
        Q = niveau(kb.quartiers.zones, kb.quartiers.indicateurs, {}, "quartiers", "ce quartier", kb.quartiers.zones.length);
        // Les quartiers se nomment aussi dans la recherche. « Gare » et
        // « Cents » en sont écartés : ce sont d'abord des mots courants.
        Q.zones.forEach(function (z) {
          z.nom.split("/").forEach(function (n) {
            n = plat(n);
            if (n && n !== "gare" && n !== "cents") LIEUX.push([n, "Luxembourg"]);
          });
        });
      }
      calculerDistances();
      lire();
      lireAdresse();
      if (!communeDe(etat.commune)) etat.commune = "Luxembourg";
      if (!communeDe(etat.f.dist.lieu)) etat.f.dist.lieu = "Luxembourg";
      if (!communeDe(etat.f.tp.lieu)) etat.f.tp.lieu = "Luxembourg";
      etat.cmp = nettoyerCmp(etat.cmp);
      etat.cmpq = nettoyerCmpQ(etat.cmpq);
      if (etat.vue === "cmpq" && etat.cmpq.length < 2) etat.vue = "portrait";
      ecrire();
      brancher();
      completerAdresse();
      arriverComparaison();
      chargerAppoints();
    }, function () {
      p.innerHTML = "<h1>Comprendre une commune</h1><div class=\"notice\">La base des communes n'a pas pu être chargée. Rechargez la page.</div>";
    });
  }

  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    // La classe posée sur la page dit à la feuille d'impression que c'est ce
    // panneau que l'on imprime ; le titre de l'onglet suit le même signal.
    function suivre() {
      document.documentElement.classList.toggle("pt-imprime", !p.hidden);
      if (!p.hidden) { init(); completerAdresse(); }
      majTitre();
    }
    var obs = new MutationObserver(suivre);
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    suivre();
  }

  // Pour les essais et pour les autres modules : lire une phrase libre sans
  // toucher à l'écran, et ouvrir un portrait.
  window.PORTRAIT = {
    ouvrir: function (nom) { if (kb) montrerCommune(nom); else window.location.hash = "#portrait/" + encodeURIComponent(nom); },
    comparer: demanderComparaison,
    comprendre: function (q) { return kb ? comprendre(q) : null; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
