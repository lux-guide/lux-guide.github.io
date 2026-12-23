// Onglet « Comprendre une commune » : le portrait de chaque commune écrit en
// phrases, et la recherche d'un endroit par ce que l'on veut y trouver.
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
  var KB = "cartes/communes_kb.js?v=5";
  var KB_ECOLES = "cartes/ecoles_kb.js?v=2";
  var KB_LIGNES = "lignes/lignes_kb.js?v=2";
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
    lignes_n: { nom: "Lignes de transport public", u: " lignes", h: "où passent le plus de lignes", b: "où passent le moins de lignes" }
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
  var toutes = false, nonCompris = [];
  var etat = neuf();

  function neuf() {
    return {
      commune: "Luxembourg", quartier: "", vue: "portrait", qInd: "loyer_appt",
      f: {
        loyer: { on: false, v: 0 }, prix: { on: false, v: 0 }, dist: { on: false, km: 10, lieu: "Luxembourg" },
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
      if (s.vue === "chercher" || s.vue === "portrait") etat.vue = s.vue;
      if (typeof s.qInd === "string") etat.qInd = s.qInd;
      Object.keys(etat.f).forEach(function (id) {
        var a = s.f && s.f[id];
        if (!a) return;
        etat.f[id].on = a.on === true;
        if (a.v > 0) etat.f[id].v = Number(a.v);
        if (a.km > 0) etat.f[id].km = Number(a.km);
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
    return '<span class="pt-fin">\u00a0<button type="button" class="pt-src" aria-expanded="false" aria-label="Source et année de ce chiffre" title="' + esc(src) +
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

  // La carte : chaque zone reçoit une classe (sel, oui, non, manque) et un
  // titre. Les hachures de « manque » sont un motif, pas une teinte : l'état
  // « on ne sait pas » se lit aussi sans la couleur.
  function carte(niv, classe, titre, legende, repere) {
    preparerTraces(niv);
    var c = niv.cadre, h = '<svg class="pt-carte" viewBox="-4 -4 ' + (c.l + 8) + " " + (c.h + 8).toFixed(0) + '" role="img" aria-label="' + esc(legende) + '">' +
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
    var src = "Horaires et arrêts des transports publics, GTFS national, data.public.lu, horaires du " + jour + ". Calcul du site : un arrêt est compté dans la zone dont le contour contient son point";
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
      (niv === C ? "de la commune" : "du quartier") + " (" + ordinal(plus + 1) + " rang sur " + connus + " pour cette part)";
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
          ordinal(proche) + " commune la plus proche sur " + s.n + ", " + motBande(C, "dist_cap", position(C, "dist_cap", d)) + "." +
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
        (p.note ? '<p class="pt-note">' + esc(p.note) + "</p>" : "") + "</section>";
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
        '<div class="pt-b-axe"' + (v === null ? "" : ' title="' + esc(rangTxt(niv, id, v)) + '"') + '><i class="pt-b-med"></i>' +
        (v === null ? "" : '<i class="pt-b-pt" style="left:' + (position(niv, id, v) * 100).toFixed(1) + '%"></i>') + "</div>" +
        '<div class="pt-b-bornes"><span>' + nombre(s.min, d.fmt, id) + "</span><span>médiane " + nombre(s.med, d.fmt, id) + "</span><span>" + nombre(s.max, d.fmt, id) + "</span></div></div>";
    });
    return h + "</div>";
  }

  // ---------- Le portrait ----------

  function semblables(nom) {
    var s = (window.TROUVER && window.TROUVER.semblables) ? window.TROUVER.semblables(nom, 5) : [];
    if (!s.length) return "";
    return '<section class="pt-para pt-sem"><h3>Les communes qui lui ressemblent</h3>' +
      "<p>Par les salaires, la densité, l'âge, les ménages et les prix, le même calcul que dans « Trouver ma commune ».</p>" +
      '<div class="pt-liens">' + s.map(function (x) {
        return '<button type="button" class="pt-lien" data-commune="' + esc(x.c.nom) + '"><b>' + esc(x.c.nom) + "</b><span>" + canton(x.c.canton) + "</span></button>";
      }).join("") + "</div></section>";
  }

  function vuePortrait() {
    var i = indexDe(C, etat.commune);
    if (i < 0) { etat.commune = "Luxembourg"; i = indexDe(C, "Luxembourg"); }
    var z = C.zones[i], noms = C.zones.map(function (c) { return c.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); });
    var h = '<div class="card pt-choix"><label for="pt-commune">Quelle commune ?</label>' +
      '<div class="pt-choix-l"><input type="text" id="pt-commune" list="pt-communes" autocomplete="off" spellcheck="false" value="' + esc(z.nom) +
      '" placeholder="Tapez les premières lettres"><datalist id="pt-communes">' + noms.map(function (n) { return '<option value="' + esc(n) + '">'; }).join("") +
      '</datalist><button type="button" class="btn petit" id="pt-voir">Lire le portrait</button></div>' +
      '<p class="aide-champ" id="pt-commune-aide">Les cent communes du pays : effacez le nom et tapez quelques lettres. Un clic sur la carte ouvre aussi une commune.</p></div>';

    h += '<div class="pt-grille"><article class="pt-texte" id="pt-texte"><header><h2>' + esc(z.nom) + '</h2><p class="pt-canton">' + canton(z.canton, true) +
      " · un portrait en phrases, écrit à partir des chiffres publiés</p></header>" + rendreParas(portraitCommune(i)) + semblables(z.nom) +
      '<section class="pt-para"><h3>Aller plus loin avec cette commune</h3><p class="pt-actions">' +
      '<button type="button" class="btn ghost petit" data-vers="trouver">La classer selon mes critères</button>' +
      '<button type="button" class="btn ghost petit" data-vers="budget">Mon budget dans cette commune</button>' +
      '<button type="button" class="btn ghost petit" data-vers="lignes">Ses bus, trams et trains</button>' +
      '<button type="button" class="btn ghost petit" data-vers="cartes">Tous ses chiffres sur la carte</button>' +
      '<button type="button" class="btn ghost petit" data-vers="carte">Comparer des adresses précises</button></p></section></article>';

    h += '<aside class="pt-cote"><div class="card pt-carte-bloc"><h3>' + esc(z.nom) + " dans le pays</h3>" +
      carte(C, function (j) { return j === i ? "sel" : ""; }, function (j) { return C.zones[j].nom; },
        "Carte du Luxembourg, la commune de " + z.nom + " mise en avant", z.c) +
      '<p class="pt-leg"><i class="pt-leg-sel"></i>' + esc(z.nom) + ", entourée d'un cercle</p></div>" +
      '<div class="card pt-profil-bloc"><h3>Son profil en onze chiffres</h3>' + bandeProfil(C, i, BANDE_PROFIL) +
      '<p class="pt-note"><i class="pt-leg-pt"></i>Le losange place la commune selon son rang, du chiffre le plus bas des communes, à gauche, au plus élevé, à droite. Le petit trait marque la médiane.</p></div></aside></div>';

    if (z.lau === LAU_CAPITALE && Q) h += vueQuartiers();
    return h;
  }

  // ---------- Les quartiers de la capitale ----------

  var Q_CLASSEMENTS = [["loyer_appt", "Loyer annoncé"], ["prix_appt_m2", "Appartement, prix au m²"], ["prix_maison_m2", "Maison, prix au m²"],
    ["pop", "Habitants"], ["age_median", "Âge médian"], ["part_moins15", "Moins de 15 ans"], ["pct_etr", "Résidents étrangers"]];

  function vueQuartiers() {
    if (!Q.inds[etat.qInd]) etat.qInd = "loyer_appt";
    var id = etat.qInd, d = def(Q, id), s = stat(Q, id), u = d.fmt === "pct" ? "" : ((DIRE[id] || {}).u || "");
    var qi = indexDe(Q, etat.quartier);
    var h = '<section class="pt-quartiers" id="pt-quartiers"><h2>Luxembourg-Ville, quartier par quartier</h2>' +
      '<p class="lead">La capitale compte ' + Q.zones.length + " quartiers qui ne se ressemblent pas. Voici la même lecture, avec ce qui est publié à cette échelle et rien de plus.</p>" +
      '<div class="notice small"><strong>Ce qui n\'est pas publié par quartier.</strong> Les salaires, le chômage, le nombre d\'élèves par classe, ' +
      "la taille des ménages, la part de maisons et la densité ne figurent dans la base qu'à l'échelle de la commune : pour ces chiffres, le portrait de Luxembourg ci-dessus vaut pour toute la ville. " +
      "Par quartier, la base contient les loyers et les prix annoncés (Observatoire de l'Habitat), et la population, les âges et les nationalités (comptage de la Ville).</div>";

    h += '<div class="pt-q-grille"><div class="card pt-q-rang"><h3>Les quartiers classés</h3><div class="pt-q-choix" role="group" aria-label="Chiffre du classement">';
    Q_CLASSEMENTS.forEach(function (c) {
      if (!Q.inds[c[0]]) return;
      h += '<button type="button" class="chip' + (c[0] === id ? " actif" : "") + '" aria-pressed="' + (c[0] === id) + '" data-qind="' + c[0] + '">' + esc(c[1]) + "</button>";
    });
    h += "</div>";
    var l = [], sans = [];
    Q.zones.forEach(function (z, j) { var v = val(Q, j, id); if (v === null) sans.push(z.nom); else l.push({ j: j, v: v }); });
    l.sort(function (a, b) { return b.v - a.v || Q.zones[a.j].nom.localeCompare(Q.zones[b.j].nom, "fr"); });
    h += '<ol class="pt-q-liste">';
    l.forEach(function (x) {
      var nom = Q.zones[x.j].nom;
      h += '<li><button type="button" class="pt-q-l' + (x.j === qi ? " on" : "") + '" data-quartier="' + esc(nom) + '" aria-pressed="' + (x.j === qi) + '">' +
        '<span class="pt-q-r">' + rang(Q, id, x.v) + '</span><span class="pt-q-n">' + esc(nom) + '</span><span class="pt-q-v">' + nombre(x.v, d.fmt, id) + u + "</span>" +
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
      h += '<article class="card pt-texte"><header><h2>' + esc(z.nom) + '</h2><p class="pt-canton">Quartier de Luxembourg-Ville</p></header>' +
        '<div class="pt-q-carte">' + carte(Q, function (j) { return j === qi ? "sel" : ""; }, function (j) { return Q.zones[j].nom; },
          "Carte des quartiers de Luxembourg-Ville, " + z.nom + " mis en avant") + "</div>" +
        rendreParas(portraitQuartier(qi)) + "</article>";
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
  var ORDRE = ["loyer", "prix", "dist", "gare", "tram", "ecole", "maisons", "classes", "calme", "dense", "enfants"];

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

  var VIDES = ("a au aux avec bien c ce cette chercher cherche dans de des du d en est et il j je l la le les lieu endroit commune communes " +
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

    var kmLu = null, motKm = "";
    prendre(new RegExp(" (?:a )?(?:moins de |max(?:imum)? )?" + NB + " ?(?:km|kilometres?) "), function (m) { kmLu = nb(m[1]); motKm = m.mot; });

    var lieux = LIEUX.concat(C.zones.map(function (z) { return [plat(z.nom), z.nom]; }));
    lieux.sort(function (a, b) { return b[0].length - a[0].length; });
    var lieu = null, motLieu = "";
    lieux.some(function (l) {
      return prendre(new RegExp(" (?:(?:tout )?pres |proche |a cote |autour |vers |a proximite )?(?:de la |du |de l |de |d |des |a |au )?" +
        l[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + " "), function (m) { lieu = l[1]; motLieu = m.mot; });
    });
    if (lieu || kmLu !== null) {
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
      if (p.lieu) f.lieu = p.lieu;
      if (id === "calme") etat.f.dense.on = false;
      if (id === "dense") etat.f.calme.on = false;
    });
    nonCompris = r.restes;
    return r;
  }

  var EXEMPLES = ["pas cher près du Kirchberg", "calme avec gare", "famille maison", "moins de 1 800 € de loyer à moins de 20 km de Luxembourg"];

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
    if (nonCompris.length) {
      h += '<p class="pt-note pt-non">Non compris, donc ignoré : ' + nonCompris.map(function (w) { return "« " + esc(w) + " »"; }).join(", ") +
        ". Aucun critère de la rangée ne correspond à ces mots.</p>";
    }
    return h + "</div>";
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
    var attente = (!transports && !echecLignes && (etat.f.gare.on || etat.f.tram.on)) || (!ecoles && !echecEcoles && etat.f.ecole.on);
    var h = resumeActifs() + '<div class="pt-res-haut"><div class="card pt-res-carte"><h2>' +
      (attente ? "Lecture des arrêts et des écoles…" : r.oui.length + " commune" + (r.oui.length > 1 ? "s correspondent" : " correspond")) + "</h2>" +
      '<p class="hint">' + r.non.length + " ne correspond" + (r.non.length > 1 ? "ent" : "") + " pas" +
      (r.manque.length ? ", et " + r.manque.length + " ne peu" + (r.manque.length > 1 ? "vent" : "t") + " pas être jugée" + (r.manque.length > 1 ? "s" : "") +
        " : un chiffre demandé n'y est pas publié. Elles ne sont pas comptées parmi les réponses." : ".") + "</p>" +
      carte(C, function (i) { return etats[i] || "non"; }, function (i) { return C.zones[i].nom + " : " + lib[etats[i] || "non"]; },
        "Carte du Luxembourg : les communes qui correspondent aux critères, celles qui ne correspondent pas, et celles où un chiffre manque") +
      '<ul class="pt-leg3"><li><i class="oui"></i>Correspond</li><li><i class="non"></i>Ne correspond pas</li><li><i class="manque"></i>Chiffre non publié</li></ul></div>';

    h += '<div class="pt-res-liste">';
    if (!r.oui.length && !attente) {
      h += '<div class="notice small">Aucune commune dont les chiffres sont publiés ne remplit tous ces critères à la fois. Retirez-en un, ou relevez un seuil.</div>';
    }
    var tri = r.oui.slice().sort(function (x, y) { return C.zones[x].nom.localeCompare(C.zones[y].nom, "fr"); });
    h += '<ol class="pt-liste">';
    tri.slice(0, toutes ? tri.length : MONTRES).forEach(function (i) {
      var z = C.zones[i];
      h += '<li><button type="button" class="pt-ligne" data-commune="' + esc(z.nom) + '"><span class="pt-l-nom"><b>' + esc(z.nom) + "</b><i>" + canton(z.canton, true) +
        '</i></span><span class="pt-chiffres">' + pastilles(a.slice(0, 3), i) + '</span><span class="pt-l-va" aria-hidden="true">Portrait</span></button></li>';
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
      "Les mots de comparaison suivent des bandes fixes : « parmi les communes où… » désigne " + BANDES[0].lire + " ou " + BANDES[4].lire +
      " ; « dans le quart des communes où… », la tranche " + BANDES[1].lire + ", ou " + BANDES[3].lire + " ; « dans la moyenne », " + BANDES[2].lire +
      ". « Au milieu du classement » désigne la médiane : la moitié des communes est au-dessus, l'autre au-dessous. " +
      "Les phrases qui énumèrent des écoles, des gares ou des nationalités n'ont pas de bande. " +
      "Le texte ne dit jamais qu'un lieu est agréable, sûr ou recherché : aucun chiffre de la base ne le mesure. Un chiffre absent est dit « non publié », il n'est jamais estimé. " +
      "Deux rues d'une même commune ne se ressemblent pas : ce portrait dit où regarder, pas où signer.</div>";
  }

  function corps() {
    var z = $("#pt-corps");
    if (!z) return;
    z.innerHTML = etat.vue === "chercher" ? vueChercher() : vuePortrait();
    var p = document.getElementById(PANEL);
    Array.prototype.forEach.call(p.querySelectorAll("[data-vue]"), function (b) {
      var on = b.dataset.vue === etat.vue;
      b.classList.toggle("actif", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function majResultats() {
    var r = $("#pt-res");
    if (r) r.innerHTML = resultats();
  }

  function ecrire() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    p.innerHTML =
      "<h1>Comprendre une commune</h1>" +
      '<p class="lead">Cent communes, et des noms qui ne disent rien à qui arrive. Ici chaque commune est racontée en quelques paragraphes, ' +
      "chaque phrase avec son chiffre, sa place parmi les cent et sa source. Et si vous ne savez pas laquelle regarder, dites ce que vous voulez y trouver.</p>" +
      '<div class="pt-vues" role="group" aria-label="Deux façons d\'entrer">' +
      '<button type="button" data-vue="portrait" aria-pressed="true">Le portrait d\'une commune</button>' +
      '<button type="button" data-vue="chercher" aria-pressed="false">Chercher par critères</button></div>' +
      '<div id="pt-corps"></div>' + lireNote() +
      '<p class="hint">Sources : ' + esc((kb.meta.sources || []).join(" · ")) + ". Base construite le " +
      esc(String(kb.meta.construit || "").split("-").reverse().join("/")) + ". Vos choix restent dans ce navigateur.</p>";
    corps();
  }

  // L'adresse suit la commune affichée : le portrait se partage par son lien.
  function poserAdresse() {
    var h = "#portrait/" + (etat.vue === "chercher" ? "chercher" : encodeURIComponent(etat.commune) +
      (etat.quartier && etat.commune === "Luxembourg" ? "/" + encodeURIComponent(etat.quartier) : ""));
    try { if (window.location.hash !== h) history.replaceState(null, "", h); } catch (e) { /* file:// */ }
  }

  function lireAdresse() {
    var h = (window.location.hash || "").replace(/^#/, "");
    if (h.indexOf("portrait/") !== 0 || !kb) return false;
    var parts = h.slice(9).split("/").map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (parts[0] === "chercher") { etat.vue = "chercher"; return true; }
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
    garder(); corps(); poserAdresse();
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
      if (t.dataset.vue) { etat.vue = t.dataset.vue; garder(); corps(); poserAdresse(); return; }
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
        garder(); corps(); poserAdresse(); viser("#pt-q-detail");
        return;
      }
      if (t.tagName.toLowerCase() === "path" && t.dataset.zone) {
        if (t.closest(".pt-quartiers")) { etat.quartier = t.dataset.zone; garder(); corps(); poserAdresse(); viser("#pt-q-detail"); }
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
      if (t.id === "pt-raz") { etat.f = neuf().f; nonCompris = []; toutes = false; garder(); corps(); return; }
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
      if (!t.dataset || !t.dataset.f || t.tagName !== "INPUT") return;
      var f = etat.f[t.dataset.f], v = Math.max(0, Number(t.value) || 0);
      f[t.dataset.cle] = v; f.on = v > 0; delete f.mot;
      // Le formulaire n'est pas redessiné pendant la frappe, pour garder le
      // curseur dans le champ : seuls le bouton du critère et le résultat suivent.
      var b = p.querySelector('[data-critere="' + t.dataset.f + '"]');
      if (b) { b.classList.toggle("actif", f.on); b.setAttribute("aria-pressed", f.on ? "true" : "false"); }
      toutes = false; garder(); majResultats();
    });
    window.addEventListener("hashchange", function () {
      if (lireAdresse()) { garder(); corps(); }
    });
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
      ".pt-vues{display:inline-grid;grid-template-columns:repeat(2,minmax(0,1fr));border:1px solid var(--border-fort);border-radius:12px;background:var(--surface);margin:0 0 24px;max-width:100%}",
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
      ".pt-q-l{display:grid;grid-template-columns:26px minmax(0,1fr) auto;grid-template-areas:\"r n v\" \"r b b\";gap:2px 10px;align-items:baseline;width:100%;min-height:44px;padding:7px 8px;border:0;border-top:1px solid var(--border);background:none;color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}",
      ".pt-q-l:hover{background:var(--surface-2)}.pt-q-l.on{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}",
      ".pt-q-r{grid-area:r;font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}.pt-q-n{grid-area:n;font-weight:550}",
      ".pt-q-v{grid-area:v;font-variant-numeric:tabular-nums;color:var(--text)}",
      ".pt-q-barre{grid-area:b;display:block;height:4px;border-radius:2px;background:var(--surface-2)}.pt-q-barre i{display:block;height:100%;border-radius:2px;background:var(--accent)}",
      ".pt-q-l.on .pt-q-barre{background:var(--surface)}",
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
      ".pt-lire{margin-top:36px}",
      ".pt-vues button:focus-visible,.pt-lien:focus-visible,.pt-q-l:focus-visible,.pt-ligne:focus-visible,.pt-pris:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
      "@media (max-width:980px){.pt-grille{grid-template-columns:1fr}.pt-cote{position:static;grid-template-columns:minmax(0,300px) minmax(0,1fr);order:-1}.pt-q-grille,.pt-res-haut{grid-template-columns:1fr}.pt-res-carte .pt-carte{max-width:320px;margin:0 auto}}",
      // Au téléphone la carte passe avant le texte, petite, et la bande de profil après : on lit d'abord où l'on est.
      "@media (max-width:680px){.pt-vues{display:grid}.pt-vues button{padding:8px 10px;font-size:14px}.pt-cote{display:contents}.pt-carte-bloc{order:-1}.pt-carte-bloc .pt-carte{max-width:230px;margin:0 auto}" +
        ".pt-texte header h2{font-size:36px}.pt-para p,.pt-phs,.pt-trois{font-size:15.5px}.pt-actions .btn{flex:1 1 100%;text-align:center}.pt-choix-l .btn{flex:1 1 100%}.pt-f input{width:92px}.pt-f select{flex:1 1 100%}.pt-l-va{display:none}}"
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
  }

  // Redessine sans faire perdre la saisie en cours ni la position de lecture.
  function rafraichir() {
    var p = document.getElementById(PANEL);
    if (!p || !$("#pt-corps")) return;
    var a = document.activeElement;
    if (a && p.contains(a) && (a.tagName === "INPUT" || a.tagName === "SELECT")) { majResultats(); return; }
    corps();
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
      ecrire();
      brancher();
      chargerAppoints();
    }, function () {
      p.innerHTML = "<h1>Comprendre une commune</h1><div class=\"notice\">La base des communes n'a pas pu être chargée. Rechargez la page.</div>";
    });
  }

  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    var obs = new MutationObserver(function () { if (!p.hidden) init(); });
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    if (!p.hidden) init();
  }

  // Pour les essais et pour les autres modules : lire une phrase libre sans
  // toucher à l'écran, et ouvrir un portrait.
  window.PORTRAIT = {
    ouvrir: function (nom) { if (kb) montrerCommune(nom); else window.location.hash = "#portrait/" + encodeURIComponent(nom); },
    comprendre: function (q) { return kb ? comprendre(q) : null; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
