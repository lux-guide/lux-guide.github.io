// Onglet « Trouver ma commune » : les cent communes classées selon ce qui
// compte pour la personne qui cherche.
//
// L'onglet « Les communes, chiffre par chiffre » répond à « combien vaut cet
// indicateur ici ». Il ne répond pas à la question que l'on se pose vraiment
// avant de chercher un logement : « avec mon budget, mon lieu de travail et ce
// que je veux autour de moi, où dois-je regarder ». Ici on donne un poids à
// chaque critère, et le classement suit.
//
// Module autonome, comme jeux.js, lignes.js et cartes.js. Il ne lit que
// cartes/communes_kb.js, déjà publié pour la carte : aucune donnée de plus,
// aucun appel réseau. La carte est dessinée en SVG depuis les contours de la
// base, elle s'affiche donc aussi hors ligne.
//
// La méthode est volontairement simple, et écrite sous le résultat :
//   1. Chaque critère range les communes de 0 à 100 par leur rang, pas par
//      leur valeur. Luxembourg-Ville est six fois plus dense que la commune
//      suivante : par la valeur, elle écraserait tout le reste de l'échelle.
//   2. La note est la moyenne des critères retenus, pondérée par leur poids.
//   3. Une commune sans chiffre pour un critère y reçoit 50, le milieu, et la
//      ligne le dit. Lui donner 0 l'éliminerait pour un manque de la source,
//      l'ignorer l'avantagerait.
// Le lieu de travail se mesure en minutes de transport public un matin de
// semaine (cartes/trajets_kb.js, lu par app/trajets.js, demandé à l'ouverture
// de cet onglet seulement). La distance à vol d'oiseau entre centres de
// communes reste affichée à côté, et reprend le classement si la base des
// trajets n'a pas pu être lue : la page le dit alors.
// Un couple a souvent deux lieux de travail : le second est facultatif, et
// c'est alors le plus long des deux trajets qui classe et qui filtre. Une
// moyenne aurait mis en tête une commune à dix minutes de l'un et à une heure
// et demie de l'autre.

(function () {
  "use strict";

  var PANEL = "panel-trouver";
  var KB = "cartes/communes_kb.js?v=5";
  var STOCKAGE = "luxguide.trouver.v1";
  // Six classes de couleur. Les teintes vivent dans la feuille de style, en
  // variables --tr-r0 à --tr-r5 : en thème sombre la rampe s'inverse, la
  // commune la mieux notée reste celle qui ressort du fond.
  var CLASSES = 6;
  var MONTRES = 10;

  // Ce que l'on cherche fixe l'indicateur de coût et celui du budget. Quand la
  // source ne publie pas le premier pour une commune (trop peu d'annonces), le
  // rang vient du suivant, et la ligne le dit.
  var PROJETS = {
    louer: { nom: "Louer un appartement", cout: ["loyer_appt", "prix_appt_m2", "prix_maison_m2"], budget: "loyer_appt",
             question: "Loyer maximum, par mois", pas: 50, exemple: "ex. 1 900" },
    appt: { nom: "Acheter un appartement", cout: ["prix_appt_m2", "prix_maison_m2"], budget: "prix_appt",
            question: "Prix maximum", pas: 10000, exemple: "ex. 650 000" },
    maison: { nom: "Acheter une maison", cout: ["prix_maison_m2", "prix_appt_m2"], budget: "prix_maison",
              question: "Prix maximum", pas: 10000, exemple: "ex. 950 000" }
  };

  // sens : 1 quand plus grand est mieux, -1 quand plus petit est mieux.
  var CRITERES = [
    { id: "cout", nom: "Un logement moins cher", aide: "Le rang de la commune dans les loyers ou les prix annoncés" },
    { id: "travail", nom: "Près de mon lieu de travail", aide: "Minutes en transport public, un matin de semaine" },
    { id: "classes", nom: "Des classes peu chargées", ind: "eleves_classe", sens: -1, aide: "Élèves par classe à l'école fondamentale" },
    { id: "enfants", nom: "Beaucoup de familles avec enfants", ind: "part_moins15", sens: 1, aide: "Part des moins de 15 ans" },
    { id: "calme", nom: "Au calme, peu dense", ind: "dens", sens: -1, aide: "Habitants au km²" },
    { id: "ville", nom: "En ville, dense et animé", ind: "dens", sens: 1, aide: "Habitants au km²" },
    { id: "international", nom: "Un voisinage international", ind: "pct_etr", sens: 1, aide: "Part de résidents étrangers" },
    { id: "maisons", nom: "Des maisons plutôt que des immeubles", ind: "part_maisons", sens: 1, aide: "Part de maisons individuelles" },
    { id: "emploi", nom: "Peu de chômage", ind: "chomage", sens: -1, aide: "Taux de chômage des résidents" }
  ];
  var POIDS = ["Sans importance", "Un plus", "Important", "Essentiel"];

  // Les indicateurs qui disent à quoi ressemble une commune, pour proposer
  // ses voisines de profil. La densité passe au logarithme, sinon la capitale
  // ne ressemble à personne.
  var PROFIL = ["sal_med", "dens", "pct_etr", "age_median", "part_maisons", "taille_menage", "prix_maison_m2"];

  var kb = null, demarre = false, ouverte = null, toutes = false;
  // Le dernier classement calculé : la carte se redessine seule quand la
  // sélection de communes change, sans refaire la liste ni déplacer le focus.
  var dernier = null;
  // tmax : « à moins de X minutes de mon lieu de travail », 0 pour sans limite.
  // teinte : ce que la carte colore, la note ou le temps de trajet.
  var TMAX = [30, 45, 60];
  // travail2 : le second lieu, vide quand il n'y en a qu'un. Une sauvegarde
  // d'avant lui n'a pas ce champ, elle se relit donc telle quelle.
  var etat = { projet: "louer", budget: 0, ecarter: true, travail: "Luxembourg", travail2: "", tmax: 0, teinte: "note",
               poids: { cout: 3, travail: 2, classes: 0, enfants: 0, calme: 0, ville: 0, international: 0, maisons: 0, emploi: 0 } };

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function lire() {
    try {
      var s = JSON.parse(localStorage.getItem(STOCKAGE) || "null");
      if (!s) return;
      if (PROJETS[s.projet]) etat.projet = s.projet;
      if (s.budget > 0) etat.budget = Number(s.budget);
      etat.ecarter = s.ecarter !== false;
      if (typeof s.travail === "string") etat.travail = s.travail;
      if (typeof s.travail2 === "string") etat.travail2 = s.travail2;
      if (TMAX.indexOf(s.tmax) >= 0) etat.tmax = s.tmax;
      if (s.teinte === "temps") etat.teinte = "temps";
      CRITERES.forEach(function (c) {
        var p = s.poids && s.poids[c.id];
        if (p === 0 || p === 1 || p === 2 || p === 3) etat.poids[c.id] = p;
      });
    } catch (e) { /* stockage indisponible ou abîmé : les réglages d'origine */ }
  }

  function garder() {
    try { localStorage.setItem(STOCKAGE, JSON.stringify(etat)); } catch (e) { /* navigation privée */ }
  }

  // ---------- Les nombres ----------

  function nf(v, fmt) {
    if (v === undefined || v === null) return "pas de chiffre";
    if (fmt === "eur") return Math.round(v).toLocaleString("fr-FR") + " €";
    if (fmt === "pct") return v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";
    if (fmt === "dec") return v.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
    return Math.round(v).toLocaleString("fr-FR");
  }

  function indicateur(id) {
    return kb.indicateurs.filter(function (i) { return i.id === id; })[0] || { id: id, nom: id, fmt: "ent", unite: "" };
  }

  function km(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // Le rang de chaque valeur, ramené de 0 à 100. Les ex aequo partagent le
  // rang moyen : deux communes au même chiffre ont la même note.
  function rangs(valeurs, sens) {
    var connus = [];
    valeurs.forEach(function (v, i) { if (v !== null && v !== undefined && !isNaN(v)) connus.push([v, i]); });
    connus.sort(function (a, b) { return a[0] - b[0]; });
    var notes = valeurs.map(function () { return null; });
    var n = connus.length;
    if (!n) return notes;
    var i = 0;
    while (i < n) {
      var j = i;
      while (j + 1 < n && connus[j + 1][0] === connus[i][0]) j++;
      var milieu = (i + j) / 2;
      var note = n === 1 ? 100 : 100 * milieu / (n - 1);
      if (sens < 0) note = 100 - note;
      for (var k = i; k <= j; k++) notes[connus[k][1]] = note;
      i = j + 1;
    }
    return notes;
  }

  function communeDe(nom) {
    return kb.communes.filter(function (c) { return c.nom === nom; })[0] || null;
  }

  // ---------- Les lieux de travail ----------

  // Une commune, ou l'un des quartiers de la capitale que la base des trajets
  // connaît comme destination. Le centre d'un quartier vient de la base des
  // communes : il place le point sur la carte et mesure la distance.
  function lieuDe(nom) {
    if (!nom) return null;
    var c = communeDe(nom);
    if (c) return { nom: nom, c: c.c, quartier: false };
    var z = ((kb.quartiers && kb.quartiers.zones) || []).filter(function (q) { return q.nom === nom; })[0];
    // Les vingt-quatre quartiers ont un contour, trois seulement des trajets.
    // Tant que la base des trajets n'est pas lue, le choix enregistré est gardé.
    if (!z || (trajetsLus() && window.TRAJET.quartiers().indexOf(nom) < 0)) return null;
    return { nom: nom, c: z.c, quartier: true };
  }
  function lieux() { return [lieuDe(etat.travail), lieuDe(etat.travail2)].filter(Boolean); }

  // « Gare » seul ne dirait pas laquelle, et la Cloche d'Or se cherche sous ce nom.
  function nomLieu(nom) { return nom === "Gare" ? "Gare de Luxembourg" : nom; }
  function duLieu(nom) {
    if (nom === "Kirchberg") return "du Kirchberg";
    if (nom === "Gare") return "de la gare de Luxembourg";
    return (/^[AEIOUYÉ]/.test(nom) ? "d'" : "de ") + nom;
  }
  function nomsLieux(ls) { return ls.map(function (l) { return nomLieu(l.nom); }).join(" et "); }
  // « du Kirchberg », ou « de l'un de vos deux lieux de travail ».
  function deLieux(ls) { return ls.length > 1 ? "de l'un de vos deux lieux de travail" : duLieu(ls[0].nom); }

  // D'une commune à un ou deux lieux de travail. par : le trajet vers chacun ;
  // k : le rang du plus long ; sans : les lieux que rien n'atteint à l'heure.
  // Un trajet qui manque suffit à ranger la commune parmi les « sans trajet » :
  // donner la durée de l'autre ferait croire que les deux se font.
  function trajetLePlusLong(nom, ls) {
    var par = ls.map(function (l) { return window.TRAJET.jusqua(nom, l.nom); }), k = 0, sans = [], inconnu = false;
    par.forEach(function (r, n) {
      if (r === undefined) inconnu = true;
      else if (r === null) sans.push(n);
      else if (par[k] && r.min > par[k].min) k = n;
    });
    return { par: par, k: k, sans: sans, place: ls.length === 1 && !!par[0] && !!par[0].place,
             egaux: ls.length > 1 && !inconnu && !sans.length && par[0].min === par[1].min,
             min: inconnu ? null : (sans.length ? SANS_TRAJET : par[k].min) };
  }

  // ---------- Le calcul ----------

  // Pour chaque critère : la note de 0 à 100 de chaque commune, la valeur lue
  // et l'indicateur d'où elle vient.
  function mesures() {
    var cs = kb.communes, projet = PROJETS[etat.projet], ls = lieux();
    var m = {};
    CRITERES.forEach(function (cr) {
      var ligne = { notes: [], valeurs: [], inds: [] };
      if (cr.id === "cout") {
        var parInd = {};
        projet.cout.forEach(function (id) {
          parInd[id] = rangs(cs.map(function (c) { return c.i[id]; }), -1);
        });
        cs.forEach(function (c, i) {
          var pris = null;
          projet.cout.some(function (id) {
            if (c.i[id] !== null && c.i[id] !== undefined) { pris = id; return true; }
            return false;
          });
          ligne.inds.push(pris);
          ligne.valeurs.push(pris ? c.i[pris] : null);
          ligne.notes.push(pris ? parInd[pris][i] : null);
        });
      } else if (cr.id === "travail") {
        // La distance à vol d'oiseau, vers chaque lieu, puis la plus grande.
        ligne.km = cs.map(function (c) { return ls.map(function (l) { return km(c.c, l.c); }); });
        if (ls.length && trajetsLus()) {
          // Les minutes de trajet. Une commune sans trajet trouvé n'est pas
          // une commune sans chiffre : on sait qu'aucun trajet n'arrive à
          // l'heure. Elle est donc rangée après toutes les autres, pas au milieu.
          ligne.trajets = cs.map(function (c) { return trajetLePlusLong(c.nom, ls); });
          ligne.valeurs = ligne.trajets.map(function (r) { return r.min; });
          ligne.notes = rangs(ligne.valeurs, -1);
          ligne.inds = ligne.trajets.map(function (r) { return r.sans.length ? "sans" : "min"; });
        } else {
          // Repli : la base des trajets n'a pas pu être lue.
          ligne.valeurs = ligne.km.map(function (d) { return d.length ? Math.max.apply(null, d) : null; });
          ligne.notes = rangs(ligne.valeurs, -1);
          ligne.inds = cs.map(function () { return "km"; });
        }
      } else {
        var v = cs.map(function (c) { var x = c.i[cr.ind]; return x === undefined ? null : x; });
        ligne.valeurs = v;
        ligne.notes = rangs(v, cr.sens);
        ligne.inds = cs.map(function () { return cr.ind; });
      }
      m[cr.id] = ligne;
    });
    return m;
  }

  // Les temps de trajet sont-ils lus ? Sinon tout l'onglet revient au vol d'oiseau.
  function trajetsLus() { return !!(window.TRAJET && window.TRAJET.pret()); }
  // Rang d'une commune sans trajet : derrière le trajet le plus long possible.
  var SANS_TRAJET = 9999;
  function filtreTemps() { return etat.tmax > 0 && trajetsLus() && lieux().length > 0; }

  function classement() {
    var m = mesures(), projet = PROJETS[etat.projet], filtre = filtreTemps();
    var actifs = CRITERES.filter(function (cr) {
      if (cr.id === "travail" && !lieux().length) return false;
      return etat.poids[cr.id] > 0;
    });
    var total = actifs.reduce(function (s, cr) { return s + etat.poids[cr.id]; }, 0);
    var lignes = kb.communes.map(function (c, i) {
      var somme = 0, manques = [];
      actifs.forEach(function (cr) {
        var n = m[cr.id].notes[i];
        if (n === null) { n = 50; manques.push(cr.id); }
        somme += n * etat.poids[cr.id];
      });
      var cout = c.i[projet.budget];
      return {
        c: c, i: i, note: total ? somme / total : null, manques: manques,
        budget: cout === undefined ? null : cout,
        hors: !!(etat.budget > 0 && cout !== undefined && cout !== null && cout > etat.budget),
        // Trop loin en minutes, ou sans trajet : le filtre ne garde que ce qu'il sait.
        loin: !!(filtre && !(m.travail.valeurs[i] !== null && m.travail.valeurs[i] <= etat.tmax))
      };
    });
    lignes.sort(function (a, b) { return (b.note || 0) - (a.note || 0) || a.c.nom.localeCompare(b.c.nom, "fr"); });
    return { m: m, actifs: actifs, lignes: lignes };
  }

  // Les communes dont le profil est le plus proche, sur des indicateurs centrés
  // et réduits. Il en faut au moins cinq en commun pour parler de ressemblance.
  // « combien » et l'exposition sur window servent à l'onglet Mon budget, qui
  // compare le même budget dans les communes voisines de profil. Il peut
  // appeler avant que cet onglet ait été ouvert : la base est alors déjà sur
  // window, chargée par lui.
  function semblables(nom, combien) {
    if (!kb) kb = window.COMMUNES;
    if (!kb) return [];
    var stats = PROFIL.map(function (id) {
      var v = kb.communes.map(function (c) {
        var x = c.i[id];
        if (x === undefined || x === null) return null;
        return id === "dens" ? Math.log(x) : x;
      });
      var connus = v.filter(function (x) { return x !== null; });
      var moy = connus.reduce(function (s, x) { return s + x; }, 0) / (connus.length || 1);
      var et = Math.sqrt(connus.reduce(function (s, x) { return s + (x - moy) * (x - moy); }, 0) / (connus.length || 1)) || 1;
      return v.map(function (x) { return x === null ? null : (x - moy) / et; });
    });
    var moi = kb.communes.map(function (c) { return c.nom; }).indexOf(nom);
    if (moi < 0) return [];
    var res = [];
    kb.communes.forEach(function (c, j) {
      if (j === moi) return;
      var s = 0, n = 0;
      stats.forEach(function (z) {
        if (z[moi] === null || z[j] === null) return;
        s += (z[moi] - z[j]) * (z[moi] - z[j]); n++;
      });
      if (n >= 5) res.push({ c: c, ecart: s / n });
    });
    res.sort(function (a, b) { return a.ecart - b.ecart; });
    return res.slice(0, combien || 5);
  }
  window.TROUVER = { semblables: semblables };

  // ---------- La carte, en SVG ----------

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

  var traces = null, cadre = null;
  function preparerTraces() {
    if (traces) return;
    var k = Math.cos(49.8 * Math.PI / 180);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    var brut = kb.communes.map(function (c) {
      return (c.g || []).map(function (anneau) {
        return decoder(anneau).map(function (p) {
          var x = p[1] * k, y = -p[0];
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
          return [x, y];
        });
      });
    });
    var L = 400, ech = L / (maxX - minX), H = (maxY - minY) * ech;
    cadre = { l: L, h: H, x: function (lon) { return (lon * k - minX) * ech; }, y: function (lat) { return (-lat - minY) * ech; } };
    traces = brut.map(function (anneaux) {
      return anneaux.map(function (pts) {
        return "M" + pts.map(function (p) {
          return ((p[0] - minX) * ech).toFixed(1) + " " + ((p[1] - minY) * ech).toFixed(1);
        }).join("L") + "Z";
      }).join("");
    });
  }

  // Les communes gardées dans « Ma sélection » (app/selection.js). Le module
  // est chargé avant celui-ci ; s'il manquait, l'onglet marche sans lui.
  function gardees() { return window.SELECTION ? window.SELECTION.liste() : []; }
  function boutonGarder(nom, compact) { return window.SELECTION ? window.SELECTION.bouton(nom, { compact: compact }) : ""; }

  function teinte(note) {
    if (note === null) return "var(--surface-2)";
    return "var(--tr-r" + Math.min(CLASSES - 1, Math.floor(note / (100 / CLASSES))) + ")";
  }

  // La carte par temps de trajet : cinq classes de quinze minutes en quinze
  // minutes, comme des isochrones. La classe se lit aussi sans la couleur :
  // dans la légende, en toutes lettres avec son effectif, dans l'infobulle de
  // chaque commune, et par des hachures là où aucun trajet n'est trouvé.
  var CLASSES_TEMPS = [
    { max: 15, nom: "15 min ou moins", r: 5 }, { max: 30, nom: "16 à 30 min", r: 4 }, { max: 45, nom: "31 à 45 min", r: 3 },
    { max: 60, nom: "46 à 60 min", r: 2 }, { max: SANS_TRAJET - 1, nom: "plus d'une heure", r: 0 }
  ];
  function classeTemps(v) {
    if (v === null || v === undefined || v >= SANS_TRAJET) return -1;
    for (var k = 0; k < CLASSES_TEMPS.length; k++) if (v <= CLASSES_TEMPS[k].max) return k;
    return -1;
  }
  function parTemps(res) { return etat.teinte === "temps" && trajetsLus() && lieux().length > 0 && !!res.m.travail.trajets; }
  // « jusqu'au Kirchberg », ou « jusqu'au plus lointain de Kirchberg et Mersch ».
  function jusquaLieux(ls) {
    return ls.length > 1 ? "jusqu'au plus lointain de vos deux lieux de travail, " + nomsLieux(ls) : window.TRAJET.vers(ls[0].nom);
  }
  // Ce qui suit une durée quand il y a deux lieux : lequel est le plus loin.
  function auPlusLoin(r, ls) {
    if (ls.length < 2) return "";
    return r.egaux ? "vers les deux" : window.TRAJET.vers(ls[r.k].nom);
  }
  function sansVers(r, ls) {
    return ls.length < 2 ? "" : " " + r.sans.map(function (n) { return window.TRAJET.vers(ls[n].nom); }).join(" ni ");
  }

  function carte(res) {
    preparerTraces();
    var ls = lieux();
    var temps = parTemps(res);
    var h = '<svg class="tr-carte" viewBox="-4 -4 ' + (cadre.l + 8) + " " + (cadre.h + 8).toFixed(0) +
      '" role="img" aria-label="' + (temps ? "Carte des communes, colorées selon le temps de trajet en transport public " + esc(jusquaLieux(ls))
        : "Carte des communes, colorées selon leur note") + '">' +
      '<defs><pattern id="tr-hach" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="5" height="5" class="tr-hach-fond"/><line x1="0" y1="0" x2="0" y2="5" class="tr-hach-trait"/></pattern></defs>';
    res.lignes.forEach(function (l) {
      var gris = (l.hors && etat.ecarter) || l.loin, fond = gris ? "var(--surface-2)" : teinte(l.note), dit = "";
      if (temps) {
        // Par temps de trajet, la carte montre tout le pays : le budget et le
        // filtre n'y grisent rien, sinon l'isochrone aurait des trous.
        var v = res.m.travail.valeurs[l.i], k = classeTemps(v), r = res.m.travail.trajets[l.i];
        gris = false;
        fond = r.place ? "var(--tr-r5)" : (k < 0 ? "url(#tr-hach)" : "var(--tr-r" + CLASSES_TEMPS[k].r + ")");
        dit = r.place ? ", lieu de travail" : (k < 0 ? ", aucun trajet trouvé" + sansVers(r, ls) : ", " + window.TRAJET.duree(v) + " en transport public" +
          (ls.length > 1 ? " " + auPlusLoin(r, ls) : "") + ", classe " + CLASSES_TEMPS[k].nom);
      } else {
        dit = (l.note === null ? "" : ", note " + Math.round(l.note)) + (l.hors && etat.ecarter ? ", au-dessus du budget" : "") + (l.loin ? ", au-delà du temps de trajet choisi" : "");
      }
      h += '<path d="' + traces[l.i] + '" data-nom="' + esc(l.c.nom) + '" class="' +
        (ouverte === l.c.nom ? "on" : "") + (gris ? " hors" : "") + '" fill="' + fond + '">' +
        "<title>" + esc(l.c.nom) + esc(dit) + "</title></path>";
    });
    // Les communes de la sélection : leur contour est repassé par-dessus, plus
    // épais, et un marque-page est posé en leur centre. Le trait et la marque
    // le disent, pas une teinte : la couleur porte déjà la note.
    var sel = gardees();
    res.lignes.forEach(function (l) {
      if (sel.indexOf(l.c.nom) < 0) return;
      h += '<path class="tr-garde" d="' + traces[l.i] + '"/><path class="tr-garde-m" transform="translate(' + cadre.x(l.c.c[1]).toFixed(1) + " " +
        cadre.y(l.c.c[0]).toFixed(1) + ')" d="M-4 -5.5h8v11l-4-3.1-4 3.1z"><title>' + esc(l.c.nom) + ", dans votre sélection</title></path>";
    });
    if (etat.poids.travail > 0 || temps) ls.forEach(function (lieu) {
      h += '<circle class="tr-lieu" cx="' + cadre.x(lieu.c[1]).toFixed(1) + '" cy="' + cadre.y(lieu.c[0]).toFixed(1) +
        '" r="5"><title>Lieu de travail : ' + esc(nomLieu(lieu.nom)) + "</title></circle>";
    });
    return h + "</svg>";
  }

  // La clé de lecture de la carte : la rampe, et la pastille du lieu de
  // travail, qui sans cela reste un point rose que rien n'explique.
  // Le choix de ce que la carte colore. Deux boutons, pas une case : les deux
  // lectures ont un nom, et l'on voit laquelle est en place.
  function choixTeinte() {
    if (!lieux().length || !trajetsLus()) return "";
    var temps = etat.teinte === "temps";
    return '<div class="tr-teinte" role="group" aria-label="Ce que la carte colore">' +
      '<button type="button" data-teinte="note" aria-pressed="' + !temps + '" class="' + (temps ? "" : "actif") + '">La note</button>' +
      '<button type="button" data-teinte="temps" aria-pressed="' + temps + '" class="' + (temps ? "actif" : "") + '">Le temps de trajet</button></div>';
  }

  function cles() {
    var ls = lieux(), h = '<div class="tr-cles">' + choixTeinte();
    if (dernier && parTemps(dernier)) {
      // La légende des temps est une liste lue par tous : chaque classe en
      // toutes lettres, avec le nombre de communes qu'elle contient.
      var n = CLASSES_TEMPS.map(function () { return 0; }), sans = 0;
      dernier.m.travail.trajets.forEach(function (r, i) {
        if (r.place) return;
        var k = classeTemps(dernier.m.travail.valeurs[i]);
        if (k < 0) sans++; else n[k]++;
      });
      h += '<p class="tr-leg-titre">Temps en transport public ' + esc(jusquaLieux(ls)) + ", un matin de semaine</p><ul class=\"tr-leg-temps\">";
      CLASSES_TEMPS.forEach(function (c, k) {
        h += '<li><i style="background:var(--tr-r' + c.r + ')"></i>' + c.nom + " <span>" + n[k] + " commune" + (n[k] > 1 ? "s" : "") + "</span></li>";
      });
      h += '<li><i class="tr-leg-hach"></i>Aucun trajet trouvé <span>' + sans + " commune" + (sans > 1 ? "s" : "") + "</span></li></ul>";
    } else {
      h += '<div class="tr-legende" aria-hidden="true"><div class="tr-rampe">';
      for (var q = 0; q < CLASSES; q++) h += '<i style="background:var(--tr-r' + q + ')"></i>';
      h += "</div><div class=\"tr-bornes\"><span>Moins adaptée</span><span>Plus adaptée</span></div></div>";
    }
    if (ls.length && (etat.poids.travail > 0 || (dernier && parTemps(dernier)))) {
      h += '<p class="tr-cle-lieu"><i></i>' + (ls.length > 1 ? "Lieux" : "Lieu") + " de travail : " + esc(nomsLieux(ls)) + "</p>";
    }
    var sel = gardees();
    if (sel.length) {
      h += '<p class="tr-cle-lieu tr-cle-garde"><svg viewBox="-7 -8 14 16" width="14" height="16" aria-hidden="true"><path d="M-4 -5.5h8v11l-4-3.1-4 3.1z"/></svg>' +
        "Dans ma sélection : contour épais et marque-page (" + sel.length + ")</p>";
    }
    return h + "</div>";
  }

  // ---------- Le rendu ----------

  // « Canton de Capellen », mais « Canton d'Esch-sur-Alzette » : la même
  // élision que dans le portrait, qui l'écrivait déjà.
  function canton(c) { return "Canton d" + (/^[AEIOUYÉ]/.test(c) ? "'" : "e ") + esc(c); }

  function valeurLisible(cr, l, m) {
    var v = m[cr.id].valeurs[l.i], ind = m[cr.id].inds[l.i];
    if (v === null || v === undefined) return "pas de chiffre publié";
    if (cr.id === "travail") {
      var ls = lieux(), t = m.travail;
      if (ind === "sans") return "aucun trajet trouvé" + sansVers(t.trajets[l.i], ls);
      if (ind === "min" && ls.length > 1) return window.TRAJET.duree(v) + " au plus, " + auPlusLoin(t.trajets[l.i], ls);
      if (ind === "min") return v === 0 ? "sur place" : window.TRAJET.duree(v) + " en transport public";
      return v < 1 ? "sur place" : Math.round(v) + " km " + duLieu(ls[t.km[l.i].indexOf(v)].nom) + ", à vol d'oiseau";
    }
    var d = indicateur(ind);
    if (d.fmt === "eur") return Math.round(v).toLocaleString("fr-FR") + " " + (d.unite || "€");
    if (d.fmt === "pct") return nf(v, d.fmt);
    return nf(v, d.fmt) + " " + d.unite;
  }

  // La pastille d'une ligne repliée n'a pas l'intitulé du critère au-dessus
  // d'elle : « 13,4 élèves » ou, dans une recherche de location, « 6 928 €/m² »
  // ne disaient pas de quoi il s'agissait. Quelques mots le disent.
  function pastille(cr, l, m) {
    var t = valeurLisible(cr, l, m), ind = m[cr.id].inds[l.i], v = m[cr.id].valeurs[l.i];
    if (v === null || v === undefined) return t;
    if (cr.id === "classes") return t + " par classe";
    if (cr.id === "cout" && ind && ind !== PROJETS[etat.projet].cout[0]) {
      if (etat.projet === "louer") return t + " à l'achat";
      return t + (ind === "prix_maison_m2" ? ", maison" : ", appartement");
    }
    return t;
  }

  // La ligne dépliée du lieu de travail : la phrase entière, puis en second
  // la distance à vol d'oiseau et les deux arrêts entre lesquels le temps est
  // compté, pour que chacun puisse refaire le trajet ailleurs.
  // Avec deux lieux, chacun a sa phrase et ses arrêts, et le plus long est dit.
  function travailLisible(l, m) {
    var t = m.travail, ls = lieux();
    if (!t.trajets) return esc(valeurLisible(CRITERES[1], l, m)) + ' <span class="tr-note">Les temps de trajet n\'ont pas pu être chargés : distance entre centres' +
      (ls.some(function (x) { return x.quartier; }) ? "" : " de communes") + ".</span>";
    var r = t.trajets[l.i];
    var h = ls.map(function (lieu, n) {
      var x = window.TRAJET.phrase(r.par[n], lieu.nom), long = ls.length > 1 && !r.sans.length && !r.egaux && r.k === n;
      if (ls.length > 1 && r.par[n] && r.par[n].place) x += " : " + nomLieu(lieu.nom);
      return (ls.length > 1 ? '<span class="tr-trajet">' : "") + esc(x) + (long ? ". <b>Le plus long des deux.</b>" : "") + travailNote(r.par[n], t.km[l.i][n], lieu) + (ls.length > 1 ? "</span>" : "");
    }).join("");
    if (r.sans.length) h += ' <span class="tr-note">Classée après toutes les autres pour ce critère' +
      (ls.length > 1 && r.sans.length < 2 ? ", même si l'autre trajet existe" : "") + ".</span>";
    return h;
  }
  function travailNote(r, d, lieu) {
    if (r && r.place) return "";
    var h = (d < 1 ? "Moins de 1" : Math.round(d)) + " km à vol d'oiseau entre " + (lieu.quartier ? "le centre de la commune et celui du quartier." : "centres de communes.");
    if (r) h += " Compté de l'arrêt « " + r.de + " » à l'arrêt « " + r.a + " ».";
    return ' <span class="tr-note">' + esc(h) + "</span>";
  }

  function detail(l, res) {
    var h = '<div class="tr-detail">';
    h += '<table class="tr-table"><tbody>';
    var liste = res.actifs.concat(CRITERES.filter(function (cr) { return res.actifs.indexOf(cr) < 0 && cr.id !== "ville"; }));
    liste.forEach(function (cr) {
      if (cr.id === "travail" && !lieux().length) return;
      var n = res.m[cr.id].notes[l.i], actif = res.actifs.indexOf(cr) >= 0;
      var repli = cr.id === "cout" && res.m.cout.inds[l.i] && res.m.cout.inds[l.i] !== PROJETS[etat.projet].cout[0];
      h += "<tr" + (actif ? "" : ' class="eteint"') + "><th>" + esc(cr.nom) +
        (actif ? '<span class="tr-poids">' + POIDS[etat.poids[cr.id]].toLowerCase() + "</span>" : "") + "</th>" +
        "<td>" + (cr.id === "travail" ? travailLisible(l, res.m) : esc(valeurLisible(cr, l, res.m))) +
        (repli ? ' <span class="tr-note">' + esc(indicateur(res.m.cout.inds[l.i]).nom.toLowerCase()) + ", faute de " +
          esc(indicateur(PROJETS[etat.projet].cout[0]).nom.toLowerCase()) + " publié</span>" : "") + "</td>" +
        '<td class="tr-barre">' + (n === null ? '<span class="tr-note">milieu par défaut</span>'
          : '<span class="tr-jauge"><i style="width:' + Math.round(n) + '%"></i></span><b>' + Math.round(n) + "</b>") + "</td></tr>";
    });
    h += "</tbody></table>";
    var sem = semblables(l.c.nom);
    if (sem.length) {
      var id = PROJETS[etat.projet].cout[0], d = indicateur(id);
      // Les voisines de profil en pastilles : cinq liens dans une phrase
      // faisaient des cibles de 24 pixels de haut, trop peu pour un doigt.
      h += '<div class="tr-sem"><p><b>Les communes qui lui ressemblent</b>, par les salaires, la densité, l\'âge, les ménages et les prix :</p>' +
        '<div class="tr-sem-liste">' + sem.map(function (s) {
          var v = s.c.i[id];
          return '<button type="button" class="tr-lien" data-voir="' + esc(s.c.nom) + '"><b>' + esc(s.c.nom) + "</b>" +
            (v !== undefined && v !== null ? "<span>" + nf(v, d.fmt) + (d.fmt === "eur" && d.unite && d.unite !== "€" ? esc(d.unite.replace(/^€/, "")) : "") + "</span>" : "") + "</button>";
        }).join("") + "</div></div>";
    }
    h += '<p class="tr-actions">' + boutonGarder(l.c.nom, false) +
      '<button type="button" class="btn ghost petit" data-portrait="' + esc(l.c.nom) + '">Lire son portrait</button>' +
      '<button type="button" class="btn ghost petit" data-fiche="' + esc(l.c.nom) + '">Tous ses chiffres sur la carte</button>' +
      '<button type="button" class="btn ghost petit" data-aller="lignes">Les arrêts qui mènent au travail sans changement</button>' +
      '<button type="button" class="btn ghost petit" data-aller="carte">Comparer des adresses précises</button></p>';
    return h + "</div>";
  }

  function ligne(l, rang, res) {
    var ouvert = ouverte === l.c.nom;
    // Trois étages lisibles d'un coup d'oeil : le nom, puis le canton en
    // gris, puis les chiffres des critères retenus, chacun dans sa pastille.
    var chiffres = res.actifs.slice(0, 3).map(function (cr) { return "<em>" + esc(pastille(cr, l, res.m)) + "</em>"; }).join("");
    // Le bouton « Garder » est à côté du bouton qui déplie, pas dedans : un
    // bouton dans un bouton ne se lit ni au clavier ni au lecteur d'écran.
    var h = '<li class="tr-ligne' + (ouvert ? " on" : "") + '" data-nom="' + esc(l.c.nom) + '"><div class="tr-rangee">' +
      '<button type="button" class="tr-tete" aria-expanded="' + (ouvert ? "true" : "false") + '">' +
      '<span class="tr-rang">' + rang + "</span>" +
      '<span class="tr-nom"><b>' + esc(l.c.nom) + '</b><i class="tr-canton">' + canton(l.c.canton) + "</i>" +
      '<span class="tr-chiffres">' + chiffres + "</span>" +
      (l.manques.length ? '<i class="tr-manque">' + l.manques.length + " critère" + (l.manques.length > 1 ? "s" : "") + " sans chiffre, compté au milieu</i>" : "") +
      (l.hors ? '<i class="tr-manque">Au-dessus du budget : ' + esc(nf(l.budget, "eur")) + "</i>" : "") + "</span>" +
      '<span class="tr-score"><b>' + Math.round(l.note) + '</b><span class="tr-jauge"><i style="width:' + Math.round(l.note) + '%"></i></span></span>' +
      '<span class="tr-chevron" aria-hidden="true"></span>' +
      "</button>" + boutonGarder(l.c.nom, true) + "</div>" + (ouvert ? detail(l, res) : "") + "</li>";
    return h;
  }

  function resultat() {
    var z = $("#tr-resultat");
    if (!z) return;
    var res = classement();
    dernier = res;
    var f = $("#tr-flottant");
    if (f) f.hidden = true;
    if (!res.actifs.length) {
      z.innerHTML = '<div class="notice">Donnez au moins un poids à un critère : sans cela, les cent communes se valent.</div>';
      return;
    }
    var gardees = res.lignes.filter(function (l) { return !(l.hors && etat.ecarter) && !l.loin; });
    var loin = res.lignes.filter(function (l) { return l.loin; }).length;
    // Une commune trop chère et trop loin n'est comptée qu'une fois, au temps de trajet.
    var ecartees = res.lignes.length - gardees.length - loin;
    var ditLoin = loin ? loin + " à plus de " + etat.tmax + " min " + deLieux(lieux()) + " ou sans trajet trouvé" : "";
    var projet = PROJETS[etat.projet];
    var sansBudget = etat.budget > 0 ? gardees.filter(function (l) { return l.budget === null; }).length : 0;
    // Le classement se refait a chaque reglage : le lecteur d'ecran en recoit
    // le compte et la premiere commune, pas la liste.
    if (window.annoncer) window.annoncer(gardees.length
      ? gardees.length + (gardees.length > 1 ? " communes classées" : " commune classée") + ", en tête : " + gardees[0].c.nom + (ecartees ? ". " + ecartees + " écartée" + (ecartees > 1 ? "s" : "") + " par le budget" : "") +
        (loin ? ". " + ditLoin : "")
      : "Aucune commune ne passe" + (loin ? " : " + ditLoin : " sous ce budget"), document.getElementById(PANEL));

    // La carte et son titre dans un même cadre, la liste dessous sur toute la
    // largeur : côte à côte, la carte tombait à 280 pixels et les lignes se
    // coupaient en trois.
    var h = '<div class="tr-haut"><div class="card tr-carte-bloc"><div class="tr-carte-texte"><h2>' +
      (gardees.length ? "Où regarder d'abord" : "Aucune commune ne passe") + "</h2>";
    h += '<p class="hint">' + gardees.length + (gardees.length > 1 ? " communes classées" : " commune classée") +
      (ecartees ? ", " + ecartees + " écartée" + (ecartees > 1 ? "s" : "") + " par le budget" : "") +
      (loin ? ", " + ditLoin : "") + "." +
      (sansBudget ? " " + sansBudget + " n'ont pas de " + indicateur(projet.budget).nom.toLowerCase() +
        " publié : elles restent dans la liste, le budget ne peut pas les juger." : "") + "</p>";
    if (!gardees.length) {
      h += '<div class="notice small">' + (loin && !ecartees ? "Aucune commune n'est à moins de " + etat.tmax + " min " + (lieux().length > 1 ? "de vos deux lieux de travail" : esc(duLieu(etat.travail))) + " en transport public. Relevez la durée."
        : "Aucune commune dont le chiffre est publié ne tient sous ce budget" + (loin ? " et dans ce temps de trajet. Relevez l'un des deux" : ". Relevez-le") + ", ou décochez « écarter ».") + "</div>";
    }
    h += '</div><div class="tr-carte-fig">' + carte(res) + "</div>" + cles() + "</div>";
    if (gardees.length) h += '<p class="hint tr-mode">Touchez une commune pour voir sa note, critère par critère, avec le chiffre qui la porte.</p>';
    h += '<ol class="tr-liste">';
    gardees.slice(0, toutes ? gardees.length : MONTRES).forEach(function (l, i) { h += ligne(l, i + 1, res); });
    h += "</ol>";
    if (gardees.length > MONTRES) {
      h += '<button type="button" class="chip" id="tr-plus">' + (toutes ? "Ne garder que les " + MONTRES + " premières" : "Voir les " + gardees.length + " communes") + "</button>";
    }
    h += "</div>";
    z.innerHTML = h;
    // Au téléphone le classement est sous un long formulaire : un bandeau collé
    // en bas dit la première commune à chaque réglage, et y mène.
    if (f && gardees.length) {
      f.hidden = false;
      f.innerHTML = "<span>" + gardees.length + (gardees.length > 1 ? " communes, en tête" : " commune") + "</span><b>" + esc(gardees[0].c.nom) +
        '</b><button type="button" class="tr-voir" id="tr-voir">Voir</button>';
    }
  }

  // « À moins de X minutes de mon lieu de travail » : un filtre, à côté du
  // critère pondéré. Le critère classe, le filtre écarte. Chaque durée dit
  // d'avance combien de communes elle laisse.
  function filtreTmax() {
    var ls = lieux(), deux = ls.length > 1;
    if (!ls.length) return "";
    if (!trajetsLus()) {
      return '<p class="aide-champ tr-repli">Les temps de trajet en transport public n\'ont pas pu être chargés : le critère « ' + esc(CRITERES[1].nom) +
        " » se rabat sur la distance à vol d'oiseau entre centres" + (ls.some(function (x) { return x.quartier; }) ? "" : " de communes") + ". Rechargez la page pour les retrouver.</p>";
    }
    var temps = kb.communes.map(function (c) { return trajetLePlusLong(c.nom, ls); });
    function reste(x) { return temps.filter(function (r) { return r.min !== null && r.min <= x; }).length; }
    // Combien de fois chacun des deux lieux est le plus long : c'est lui qui
    // écarte, et c'est vers lui qu'il faut regarder pour en garder davantage.
    var long1 = temps.filter(function (r) { return r.min < SANS_TRAJET && r.min !== null && !r.egaux && r.k === 0; }).length;
    var long2 = temps.filter(function (r) { return r.min < SANS_TRAJET && r.min !== null && !r.egaux && r.k === 1; }).length;
    var h = '<div class="tr-tmax"><span class="tr-tmax-lib" id="tr-tmax-lib">Temps de trajet maximum ' + (deux ? "jusqu'à chacun des deux lieux" : esc(window.TRAJET.vers(ls[0].nom))) + ", en transport public</span>" +
      '<div class="tr-segments tr-seg4" role="radiogroup" aria-labelledby="tr-tmax-lib">' +
      '<button type="button" role="radio" aria-checked="' + (etat.tmax === 0) + '" class="' + (etat.tmax === 0 ? "actif" : "") + '" data-tmax="0">Sans limite</button>';
    TMAX.forEach(function (x) {
      h += '<button type="button" role="radio" aria-checked="' + (etat.tmax === x) + '" class="' + (etat.tmax === x ? "actif" : "") + '" data-tmax="' + x +
        '">' + x + ' min<span class="tr-tmax-n">' + reste(x) + (reste(x) > 1 ? " communes" : " commune") + "</span></button>";
    });
    var sans = temps.filter(function (r) { return r.sans.length; }).length;
    h += '</div><p class="aide-champ" id="tr-tmax-etat">' + (etat.tmax
      ? "À moins de " + etat.tmax + " min " + (deux ? "des deux lieux, " + esc(nomsLieux(ls)) : esc(duLieu(ls[0].nom))) + " : " + reste(etat.tmax) + " communes sur " + kb.communes.length +
        (deux || ls[0].quartier ? "" : ", " + esc(ls[0].nom) + " comprise") + ". Les autres sont écartées du classement."
      : "Aucune commune n'est écartée par le temps de trajet.") +
      (deux ? " Le plus long des deux trajets mène " + esc(window.TRAJET.vers(ls[0].nom).replace(/^jusqu'/, "")) + " depuis " + long1 + " communes, " + esc(window.TRAJET.vers(ls[1].nom).replace(/^jusqu'/, "")) + " depuis " + long2 + "." : "") +
      (sans ? " " + sans + " commune" + (sans > 1 ? "s n'ont" : " n'a") + " aucun trajet trouvé " + (deux ? "jusqu'à l'un au moins des deux lieux" : esc(window.TRAJET.vers(ls[0].nom))) + " " + window.TRAJET.fenetre() + "." : "") +
      " Un matin de semaine, d'arrêt à arrêt : la méthode et ses limites sont écrites sous le résultat.</p></div>";
    return h;
  }

  // Les destinations : les quartiers de la capitale d'abord, puis les cent
  // communes. sauf : le lieu déjà pris par l'autre liste.
  function optionsLieux(choisi, sauf) {
    function une(n) { return n === sauf ? "" : '<option value="' + esc(n) + '"' + (n === choisi ? " selected" : "") + ">" + esc(n === "Gasperich" ? "Gasperich, Cloche d'Or" : nomLieu(n)) + "</option>"; }
    // Base des trajets non lue : le quartier déjà choisi reste dans la liste.
    var q = trajetsLus() ? window.TRAJET.quartiers() : (choisi && !communeDe(choisi) ? [choisi] : []);
    return (q.length ? '<optgroup label="Quartiers de Luxembourg">' + q.map(une).join("") + "</optgroup>" : "") +
      '<optgroup label="Communes">' + kb.communes.map(function (c) { return c.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); }).map(une).join("") + "</optgroup>";
  }

  function formulaire() {
    var p = PROJETS[etat.projet];
    var h = '<div class="card tr-form">';
    h += '<h2>Ce que vous cherchez</h2><div class="tr-segments" role="radiogroup" aria-label="Projet">';
    Object.keys(PROJETS).forEach(function (id) {
      h += '<button type="button" role="radio" aria-checked="' + (etat.projet === id) + '" class="' + (etat.projet === id ? "actif" : "") +
        '" data-projet="' + id + '">' + esc(PROJETS[id].nom) + "</button>";
    });
    h += "</div>";
    // La case « écarter » suit le champ qu'elle commente : sous le texte
    // d'aide, on ne savait plus au-dessus de quoi. Sans budget elle ne fait
    // rien, elle s'efface donc d'autant.
    h += '<div class="tr-champs"><div><label for="tr-budget">' + esc(p.question) + ", en euros</label>" +
      '<input type="number" id="tr-budget" min="0" step="' + p.pas + '" placeholder="' + p.exemple + '" value="' + (etat.budget || "") + '">' +
      '<label class="tr-coche' + (etat.budget > 0 ? "" : " inactif") + '"><input type="checkbox" id="tr-ecarter"' + (etat.ecarter ? " checked" : "") +
      "><span>Écarter les communes au-dessus</span></label>" +
      '<p class="aide-champ">Facultatif. Comparé au ' + esc(indicateur(p.budget).nom.toLowerCase()) + " annoncé dans la commune." +
      (etat.projet === "louer" ? " Les bailleurs demandent souvent un loyer sous le tiers du revenu net." : "") + "</p></div>";
    h += '<div><label for="tr-travail">Lieu de travail</label><select id="tr-travail"><option value="">Pas de lieu fixe</option>' + optionsLieux(etat.travail, "") + "</select>" +
      '<p class="aide-champ">Une commune, ou un quartier de la capitale : la Cloche d\'Or est dans Gasperich. Belval est dans Esch-sur-Alzette et Sanem.</p>';
    h += '<div id="tr-second-zone">';
    if (etat.travail) {
      h += '<div class="tr-second"><label for="tr-travail2">Second lieu de travail</label><select id="tr-travail2"><option value="">Aucun</option>' + optionsLieux(etat.travail2, etat.travail) + "</select>" +
        '<p class="aide-champ">Facultatif, pour un couple par exemple. Le critère et la durée maximum comptent alors le plus long des deux trajets.</p></div>';
    }
    h += '</div><div id="tr-filtre">' + filtreTmax() + "</div></div></div>";

    h += "<h2>Ce qui compte pour vous</h2>";
    h += '<p class="aide-champ">Un poids par critère. Deux critères opposés, le calme et la ville, peuvent rester tous deux à zéro.</p>';
    // Ce que valent les points : sans cette ligne, le sens des boutons ne se
    // lisait que dans une infobulle, donc jamais au doigt.
    h += '<p class="tr-cle" aria-hidden="true">' + POIDS.map(function (lib, n) {
      return "<span><b>" + (n === 0 ? "0" : new Array(n + 1).join("●")) + "</b>" + lib + "</span>";
    }).join("") + "</p>";
    h += '<div class="tr-criteres" id="tr-criteres">';
    CRITERES.forEach(function (cr) {
      var bloque = cr.id === "travail" && !etat.travail;
      h += '<div class="tr-critere' + (bloque ? " bloque" : "") + (etat.poids[cr.id] > 0 ? " pris" : "") + '"><div class="tr-crit-nom"><b>' + esc(cr.nom) + "</b><i>" +
        esc(bloque ? "Choisissez d'abord un lieu de travail" : (cr.id === "travail" && !trajetsLus() ? "À vol d'oiseau, entre centres de communes : les temps de trajet n'ont pas pu être chargés"
          : (cr.id === "travail" && lieux().length > 1 ? "Le plus long des deux trajets, en minutes de transport public" : cr.aide))) + "</i></div>" +
        '<div class="tr-poids-choix" role="radiogroup" aria-label="' + esc(cr.nom) + '">';
      POIDS.forEach(function (lib, n) {
        var on = etat.poids[cr.id] === n;
        h += '<button type="button" role="radio" aria-checked="' + on + '" class="' + (on ? "actif" : "") + '" data-critere="' + cr.id +
          '" data-poids="' + n + '" title="' + lib + '"' + (bloque ? " disabled" : "") + ">" + (n === 0 ? "0" : new Array(n + 1).join("●")) +
          '<span class="tr-sr">' + lib + "</span></button>";
      });
      h += "</div></div>";
    });
    h += "</div>";
    h += '<p class="tr-actions"><button type="button" class="chip" id="tr-raz">Revenir aux réglages d\'origine</button></p>';
    h += "</div>";
    return h;
  }

  function ecrire() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    p.innerHTML =
      "<h1>Trouver ma commune</h1>" +
      '<p class="lead">Dites ce que vous cherchez et ce qui compte : les cent communes se classent de la plus adaptée à la moins adaptée.</p>' +
      '<div data-sel-barre="trouver" hidden></div>' +
      '<div class="tr-corps"><div class="tr-gauche"><div id="tr-form">' + formulaire() + '</div><div class="tr-flottant" id="tr-flottant" hidden></div></div><div id="tr-resultat"></div></div>' +
      '<div class="notice small tr-methode"><strong>Comment la note est calculée.</strong> Chaque critère range les communes ' +
      "de 0 à 100 selon leur rang, la mieux placée à 100. La note est la moyenne de vos critères, pondérée : « un plus » compte " +
      "une fois, « important » deux, « essentiel » trois. Une commune sans chiffre pour un critère y reçoit 50, et sa ligne le dit. " +
      (trajetsLus() ? "Le lieu de travail se compte en minutes de transport public ; avec deux lieux de travail, c'est le plus long des deux trajets qui compte. Une commune sans trajet trouvé, vers un seul des deux suffit, est rangée après toutes les autres pour ce critère, et la distance à vol d'oiseau entre centres de communes n'est donnée qu'en second. Les loyers et les prix"
        : "Les distances sont à vol d'oiseau entre centres de communes, les loyers et les prix") + " sont ceux des annonces, donc au-dessus " +
      "des prix signés, et un loyer moyen dépend aussi de la taille des logements proposés : là où l'on loue surtout des studios, il paraît bas. C'est un tri pour savoir où regarder, pas un verdict : deux rues d'une même commune ne se ressemblent pas.</div>" +
      (trajetsLus() ? '<div class="notice small tr-limites"><strong>Temps de trajet : méthode et limites.</strong> ' + esc(window.TRAJET.limites()) + "</div>" : "") +
      '<p class="hint">Sources : ' + esc((kb.meta.sources || []).slice(1).join(" · ")) + (trajetsLus() ? " · " + esc(window.TRAJET.source()) : "") + ". Base construite le " +
      esc(String(kb.meta.construit || "").split("-").reverse().join("/")) + ". Vos réglages restent dans ce navigateur.</p>";
    if (window.SELECTION) window.SELECTION.poser();
    resultat();
  }

  function redessinerFormulaire() {
    var f = $("#tr-form");
    if (f) f.innerHTML = formulaire();
  }

  // Un lieu de travail change : tout ce qui en dépend est refait, sauf la liste
  // elle-même. Au clavier, une lettre suffit à déclencher le changement ; la
  // liste remplacée perdait le focus et la suite du nom que l'on tapait.
  function redessinerAutour(liste) {
    var neuf = document.createElement("div");
    neuf.innerHTML = formulaire();
    ["tr-second-zone", "tr-filtre", "tr-criteres"].forEach(function (id) {
      var vieux = document.getElementById(id), n = neuf.querySelector("#" + id);
      if (vieux && n && !vieux.contains(liste)) vieux.innerHTML = n.innerHTML;
    });
  }

  function aller(panneau) {
    var b = document.getElementById("tab-" + panneau);
    if (b) b.click(); else window.location.hash = "#" + panneau;
  }

  function brancher() {
    var p = document.getElementById(PANEL);
    p.addEventListener("click", function (e) {
      var t = e.target.closest("button, path");
      if (!t || !p.contains(t)) return;
      if (t.dataset.projet) {
        etat.projet = t.dataset.projet; etat.budget = 0; garder(); redessinerFormulaire(); resultat(); return;
      }
      if (t.dataset.critere) {
        var id = t.dataset.critere, n = Number(t.dataset.poids);
        etat.poids[id] = n;
        // Le calme et la ville lisent la même densité en sens inverse : les
        // noter tous les deux reviendrait à ne noter ni l'un ni l'autre.
        if (n > 0 && id === "calme") etat.poids.ville = 0;
        if (n > 0 && id === "ville") etat.poids.calme = 0;
        garder(); redessinerFormulaire(); resultat();
        var again = p.querySelector('[data-critere="' + id + '"][data-poids="' + n + '"]');
        if (again) again.focus();
        return;
      }
      if (t.dataset.tmax !== undefined) {
        etat.tmax = Number(t.dataset.tmax) || 0; toutes = false; garder(); redessinerFormulaire(); resultat();
        var encore = p.querySelector('[data-tmax="' + etat.tmax + '"]');
        if (encore) encore.focus();
        // Ce que le filtre laisse, dit à voix haute : le focus est dans le formulaire, pas dans la liste.
        var dit = document.getElementById("tr-tmax-etat");
        if (dit && window.annoncer) window.annoncer(dit.textContent, p);
        return;
      }
      if (t.dataset.teinte) {
        etat.teinte = t.dataset.teinte === "temps" ? "temps" : "note"; garder();
        var fig0 = p.querySelector(".tr-carte-fig"), k0 = p.querySelector(".tr-cles");
        if (dernier && fig0) { fig0.innerHTML = carte(dernier); if (k0) k0.outerHTML = cles(); }
        var b0 = p.querySelector('[data-teinte="' + etat.teinte + '"]');
        if (b0) b0.focus();
        if (window.annoncer) window.annoncer(etat.teinte === "temps" ? "Carte colorée selon le temps de trajet " + jusquaLieux(lieux()) : "Carte colorée selon la note", p);
        return;
      }
      if (t.id === "tr-raz") {
        try { localStorage.removeItem(STOCKAGE); } catch (err) { /* rien à effacer */ }
        etat = { projet: "louer", budget: 0, ecarter: true, travail: "Luxembourg", travail2: "", tmax: 0, teinte: "note",
                 poids: { cout: 3, travail: 2, classes: 0, enfants: 0, calme: 0, ville: 0, international: 0, maisons: 0, emploi: 0 } };
        ouverte = null; toutes = false; redessinerFormulaire(); resultat(); return;
      }
      if (t.id === "tr-voir") {
        var rz = $("#tr-resultat");
        if (rz && rz.scrollIntoView) rz.scrollIntoView({ block: "start", behavior: "smooth" });
        return;
      }
      if (t.id === "tr-plus") { toutes = !toutes; resultat(); return; }
      if (t.dataset.aller) { aller(t.dataset.aller); return; }
      if (t.dataset.fiche) {
        if (window.CARTES && window.CARTES.montrer) window.CARTES.montrer(t.dataset.fiche);
        aller("cartes"); return;
      }
      if (t.dataset.portrait) { window.location.hash = "#portrait/" + encodeURIComponent(t.dataset.portrait); return; }
      if (t.dataset.voir) { montrer(t.dataset.voir); return; }
      if (t.tagName.toLowerCase() === "path" && t.dataset.nom) { montrer(t.dataset.nom); return; }
      var li = t.closest(".tr-ligne");
      if (li && t.classList.contains("tr-tete")) {
        ouverte = ouverte === li.dataset.nom ? null : li.dataset.nom;
        resultat();
        var b = p.querySelector('.tr-ligne[data-nom="' + (window.CSS && CSS.escape ? CSS.escape(li.dataset.nom) : li.dataset.nom) + '"] .tr-tete');
        if (b) b.focus();
      }
    });
    // La sélection a changé, ici ou dans un autre onglet : la carte et sa
    // légende suivent. Les boutons « Garder » se mettent à jour d'eux-mêmes.
    if (window.SELECTION) window.SELECTION.surChangement(function () {
      var fig = p.querySelector(".tr-carte-fig"), k = p.querySelector(".tr-cles");
      if (!dernier || !fig) return;
      fig.innerHTML = carte(dernier);
      if (k) k.outerHTML = cles();
    });
    p.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "tr-travail") {
        etat.travail = t.value;
        // Deux fois le même lieu n'en fait qu'un, et le second prend la place
        // du premier quand celui-ci est retiré.
        if (etat.travail === etat.travail2) etat.travail2 = "";
        if (!etat.travail && etat.travail2) { etat.travail = etat.travail2; etat.travail2 = ""; }
        if (!etat.travail) etat.poids.travail = 0;
      }
      if (t.id === "tr-travail2") etat.travail2 = t.value;
      if (t.id === "tr-travail" || t.id === "tr-travail2") {
        t.value = t.id === "tr-travail" ? etat.travail : etat.travail2;
        garder(); redessinerAutour(t); resultat();
      }
      if (t.id === "tr-ecarter") { etat.ecarter = t.checked; garder(); resultat(); }
    });
    p.addEventListener("input", function (e) {
      if (e.target.id !== "tr-budget") return;
      etat.budget = Math.max(0, Number(e.target.value) || 0);
      // Le formulaire n'est pas redessiné ici, pour garder le curseur dans le
      // champ : seule la case qui dépend du budget change d'état.
      var coche = p.querySelector(".tr-coche");
      if (coche) coche.classList.toggle("inactif", !(etat.budget > 0));
      garder(); resultat();
    });
  }

  // Ouvre une commune dans le classement, même si elle est au-delà des dix
  // premières, et l'amène à l'écran.
  function montrer(nom) {
    ouverte = nom; toutes = true; resultat();
    var li = document.querySelector('.tr-ligne.on');
    if (li && li.scrollIntoView) li.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function style() {
    if (document.getElementById("tr-style")) return;
    var s = document.createElement("style");
    s.id = "tr-style";
    s.textContent = [
      // La rampe de la carte et le texte posé sur l'accent, par thème. En sombre la rampe s'inverse : la meilleure commune est la plus claire, celle qui se détache du fond.
      ":root{--tr-r0:#cde2fb;--tr-r1:#9ec5f4;--tr-r2:#6da7ec;--tr-r3:#3987e5;--tr-r4:#256abf;--tr-r5:#104281;--tr-sur:#fff}",
      ":root[data-theme=dark]{--tr-r0:#1a2c47;--tr-r1:#1d3d69;--tr-r2:#22528f;--tr-r3:#2f6fc0;--tr-r4:#5c9cec;--tr-r5:#b4d4fa;--tr-sur:#06111f}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--tr-r0:#1a2c47;--tr-r1:#1d3d69;--tr-r2:#22528f;--tr-r3:#2f6fc0;--tr-r4:#5c9cec;--tr-r5:#b4d4fa;--tr-sur:#06111f}}",
      ".tr-corps{display:grid;grid-template-columns:minmax(0,480px) minmax(0,1fr);gap:28px;align-items:start}",
      ".tr-form h2{font-size:21px;margin:0 0 14px}",
      ".tr-form h2:not(:first-child){margin-top:28px;padding-top:24px;border-top:1px solid var(--border)}",
      ".tr-segments{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--border-fort);border-radius:12px;background:var(--surface)}",
      ".tr-segments button{min-height:54px;padding:8px 10px;border:0;border-left:1px solid var(--border-fort);background:none;color:var(--text-2);font:inherit;font-size:14px;line-height:1.3;cursor:pointer}",
      ".tr-segments button:first-child{border-left:0;border-radius:11px 0 0 11px}.tr-segments button:last-child{border-radius:0 11px 11px 0}",
      ".tr-segments button:hover{background:var(--surface-2)}",
      ".tr-segments button.actif{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--accent)}",
      ".tr-champs{display:grid;gap:20px;margin-top:20px}",
      ".tr-champs input[type=number],.tr-champs select{width:100%}",
      ".tr-coche{display:flex;align-items:center;gap:10px;min-height:40px;margin:6px 0 0;font-size:14px;line-height:1.4;cursor:pointer;text-transform:none;letter-spacing:0;color:var(--text-2);font-weight:400;transition:opacity .15s}",
      ".tr-coche input{width:18px;height:18px;flex:none;margin:0;padding:0;accent-color:var(--accent)}",
      ".tr-coche.inactif{opacity:.82}",
      ".tr-coche+.aide-champ{margin-top:2px}",
      ".tr-cle{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 10px;font-size:12px;line-height:1.5;color:var(--muted)}",
      ".tr-cle span{white-space:nowrap}.tr-cle b{display:inline-block;min-width:10px;margin-right:6px;font-size:9px;letter-spacing:1px;color:var(--text-2);vertical-align:1px}.tr-cle span:first-child b{font-size:12px;vertical-align:0}",
      ".tr-critere{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:11px 0;border-top:1px solid var(--border)}",
      ".tr-critere.bloque{opacity:.55}",
      ".tr-crit-nom{min-width:0}",
      ".tr-crit-nom b{display:block;font-size:14.5px;line-height:1.35;font-weight:600;color:var(--text-2)}.tr-critere.pris .tr-crit-nom b{color:var(--text)}",
      ".tr-crit-nom i{display:block;font-style:normal;font-size:12.5px;line-height:1.4;color:var(--muted);margin-top:2px}",
      ".tr-poids-choix{display:flex;flex:none;border:1px solid var(--border-fort);border-radius:10px;overflow:hidden}",
      ".tr-poids-choix button{min-width:38px;min-height:36px;padding:0 6px;border:0;border-left:1px solid var(--border);background:var(--surface);color:var(--muted);font:inherit;font-size:10px;letter-spacing:1px;cursor:pointer}",
      ".tr-poids-choix button:first-child{border-left:0;font-size:13px}",
      ".tr-poids-choix button:hover:not(:disabled):not(.actif){background:var(--surface-2);color:var(--text)}",
      ".tr-poids-choix button.actif{background:var(--accent);color:var(--tr-sur)}",
      // Un critère laissé à zéro n'est pas un choix à mettre en avant : sept pavés bleus « 0 » criaient plus fort que les deux critères retenus.
      ".tr-poids-choix button.actif[data-poids=\"0\"]{background:var(--surface-2);color:var(--text);font-weight:600}",
      ".tr-poids-choix button:disabled{cursor:not-allowed}",
      ".tr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
      ".tr-haut{display:grid;gap:14px;min-width:0}",
      ".tr-carte-bloc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,330px);grid-template-areas:\"texte carte\" \"cles carte\";grid-template-rows:auto 1fr;gap:20px 28px;margin-bottom:6px}",
      ".tr-carte-texte{grid-area:texte;min-width:0}.tr-carte-fig{grid-area:carte}.tr-cles{grid-area:cles;align-self:end;min-width:0}",
      ".tr-carte-texte h2{margin:0 0 8px;font-size:28px;line-height:1.15}",
      ".tr-carte-texte .hint{margin:0;font-size:13.5px}",
      ".tr-carte-texte .notice{margin:14px 0 0}",
      ".tr-carte{width:100%;height:auto;display:block}",
      ".tr-carte path{stroke:var(--surface);stroke-width:.8;cursor:pointer;transition:opacity .15s}",
      ".tr-carte path:hover{opacity:.75}.tr-carte path.on{stroke:var(--text);stroke-width:2.2}",
      ".tr-carte path.hors{stroke:var(--border-fort)}",
      ".tr-lieu{fill:#fff;stroke:#c2185b;stroke-width:3;pointer-events:none}",
      // Une commune de la sélection : le contour repassé en épais, doublé d'un liseré du fond pour se détacher des teintes foncées comme des claires.
      ".tr-carte path.tr-garde{fill:none;stroke:var(--text);stroke-width:2.4;stroke-linejoin:round;pointer-events:none;paint-order:stroke}",
      ".tr-carte path.tr-garde-m{fill:var(--text);stroke:var(--surface);stroke-width:1.4;stroke-linejoin:round;pointer-events:none}",
      ".tr-cle-garde svg{flex:none;overflow:visible}.tr-cle-garde path{fill:var(--text);stroke:var(--surface);stroke-width:1.2}",
      ".tr-tmax{margin-top:18px}.tr-tmax-lib{display:block;margin-bottom:8px;font-size:13px;font-weight:600;color:var(--text-2)}",
      ".tr-segments.tr-seg4{grid-template-columns:repeat(4,minmax(0,1fr))}.tr-tmax-n{display:block;font-size:11.5px;font-weight:400;color:var(--muted)}",
      ".tr-segments button.actif .tr-tmax-n{color:inherit}",
      ".tr-repli{color:var(--warn)}",
      ".tr-teinte{display:inline-flex;margin:0 0 14px;border:1px solid var(--border-fort);border-radius:10px;overflow:hidden}",
      ".tr-teinte button{min-height:44px;padding:0 14px;border:0;border-left:1px solid var(--border-fort);background:var(--surface);color:var(--text-2);font:inherit;font-size:13.5px;cursor:pointer}",
      ".tr-teinte button:first-child{border-left:0}.tr-teinte button:hover{background:var(--surface-2)}",
      ".tr-teinte button.actif{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--accent)}",
      ".tr-leg-titre{margin:0 0 8px;font-size:12.5px;line-height:1.4;font-weight:600;color:var(--text-2)}",
      ".tr-leg-temps{list-style:none;margin:0;padding:0;display:grid;gap:5px;font-size:12.5px;line-height:1.4;color:var(--text-2)}",
      ".tr-leg-temps li{display:flex;align-items:center;gap:8px}.tr-leg-temps i{flex:none;width:22px;height:13px;border-radius:3px;border:1px solid var(--border-fort)}",
      ".tr-leg-temps span{margin-left:auto;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}",
      // Les hachures : « aucun trajet trouvé » se lit sans la couleur.
      ".tr-hach-fond{fill:var(--surface-2)}.tr-hach-trait{stroke:var(--muted);stroke-width:1.6}",
      ".tr-leg-hach{background:repeating-linear-gradient(45deg,var(--surface-2) 0 3px,var(--muted) 3px 4.5px)}",
      ".tr-limites{margin-top:12px}",
      ".tr-rampe{display:flex;gap:3px}.tr-rampe i{flex:1;height:10px;border-radius:3px}",
      ".tr-bornes{display:flex;justify-content:space-between;gap:10px;margin-top:6px;font-size:12px;line-height:1.4;color:var(--muted)}",
      ".tr-cle-lieu{display:flex;align-items:center;gap:8px;margin:12px 0 0;font-size:12.5px;line-height:1.4;color:var(--muted)}",
      ".tr-cle-lieu i{flex:none;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid #c2185b}",
      ".tr-liste{list-style:none;margin:0;padding:0;display:grid;gap:8px}",
      ".tr-ligne{border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);overflow:hidden;transition:border-color .15s,box-shadow .15s}",
      ".tr-ligne:hover{border-color:var(--border-fort)}",
      ".tr-ligne.on{border-color:var(--accent);box-shadow:var(--ombre-m)}",
      ".tr-tete{display:flex;align-items:center;gap:14px;width:100%;padding:13px 16px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:64px}",
      ".tr-tete:hover{background:var(--surface-2)}",
      ".tr-rangee{display:flex;align-items:center;gap:4px;padding-right:14px}.tr-rangee .tr-tete{flex:1 1 0;width:auto;min-width:0}",
      ".tr-ligne.on .tr-rangee{background:var(--accent-soft)}.tr-ligne.on .tr-tete:hover{background:none}",
      ".tr-rang{flex:none;width:32px;height:32px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}",
      // Le podium se détache : les trois premières pastilles sont pleines.
      ".tr-ligne:nth-child(-n+3) .tr-rang{background:var(--accent);color:var(--tr-sur)}",
      ".tr-ligne.on .tr-rang{background:var(--accent);color:var(--tr-sur)}",
      ".tr-nom{flex:1;min-width:0;line-height:1.4}",
      ".tr-nom b{font-size:16px;font-weight:650;margin-right:9px}",
      ".tr-canton{font-style:normal;font-size:13px;color:var(--muted);white-space:nowrap}",
      ".tr-chiffres{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}",
      ".tr-chiffres em{font-style:normal;font-size:12.5px;line-height:1.5;padding:1px 9px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);color:var(--text-2);font-variant-numeric:tabular-nums}",
      ".tr-ligne.on .tr-chiffres em{background:var(--surface)}",
      ".tr-nom .tr-manque{display:block;font-style:normal;font-size:12.5px;color:var(--warn);margin-top:5px}",
      ".tr-score{flex:none;width:62px;text-align:right}.tr-score b{font-family:var(--serif);font-size:30px;line-height:1;font-weight:400;font-variant-numeric:tabular-nums}",
      ".tr-jauge{display:block;height:5px;border-radius:3px;background:var(--surface-2);overflow:hidden;margin-top:6px}",
      ".tr-ligne.on .tr-score .tr-jauge{background:var(--surface)}",
      ".tr-jauge i{display:block;height:100%;background:var(--accent);border-radius:3px}",
      ".tr-chevron{flex:none;width:9px;height:9px;margin:-5px 3px 0 0;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .2s}",
      ".tr-ligne.on .tr-chevron{transform:rotate(-135deg);margin-top:5px;border-color:var(--accent)}",
      ".tr-detail{padding:6px 16px 16px;border-top:1px solid var(--border)}",
      ".tr-table{width:100%;border-collapse:collapse;font-size:14px;margin:0}",
      // Les règles générales des tableaux (capitales, fond gris, filet bas) ne valent pas ici : l'en-tête de ligne est une phrase.
      ".tr-table th,.tr-table td{padding:10px 10px 10px 0;border:0;vertical-align:top;line-height:1.4;background:none}",
      ".tr-table th{width:46%;text-align:left;font-weight:500;text-transform:none;letter-spacing:0;font-size:14px;color:var(--text)}",
      ".tr-table td{color:var(--text-2);font-variant-numeric:tabular-nums}",
      ".tr-table tr+tr th,.tr-table tr+tr td{border-top:1px solid var(--border)}",
      ".tr-table tbody tr:hover{background:none}",
      ".tr-table tr.eteint th,.tr-table tr.eteint td{color:var(--muted)}.tr-table tr.eteint .tr-jauge i{background:var(--border-fort)}",
      ".tr-table td.tr-barre{width:128px;padding-right:0;white-space:nowrap;text-align:right}",
      ".tr-barre .tr-jauge{display:inline-block;width:76px;vertical-align:middle;margin:0 10px 0 0}",
      ".tr-barre b{display:inline-block;min-width:24px;text-align:right;color:var(--text)}.tr-table tr.eteint .tr-barre b{color:var(--muted);font-weight:500}",
      ".tr-poids{display:block;margin-top:2px;font-size:var(--micro);text-transform:uppercase;letter-spacing:.6px;color:var(--accent);font-weight:600}",
      ".tr-note{display:block;font-size:12.5px;color:var(--muted);white-space:normal}",
      ".tr-second{margin-top:16px}.tr-trajet{display:block}.tr-trajet+.tr-trajet{margin-top:10px;padding-top:10px;border-top:1px dashed var(--border)}",
      ".tr-sem{margin:6px 0 0;padding-top:14px;border-top:1px solid var(--border)}",
      ".tr-sem p{margin:0 0 10px;font-size:14px;line-height:1.5;color:var(--text-2)}",
      ".tr-sem-liste{display:flex;flex-wrap:wrap;gap:7px}",
      ".tr-lien{display:inline-flex;align-items:baseline;gap:7px;min-height:36px;padding:6px 13px;border:1px solid var(--border-fort);border-radius:999px;background:var(--surface);color:var(--text);font:inherit;font-size:13.5px;line-height:1.5;cursor:pointer;transition:border-color .15s,background .15s}",
      ".tr-lien b{font-weight:550;color:var(--accent)}.tr-lien span{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}",
      ".tr-lien:hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".tr-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0 0}",
      ".tr-actions .btn{text-align:left}",
      "#tr-plus{justify-self:start;margin-top:4px}",
      ".tr-methode{margin-top:30px}",
      ".tr-tete:focus-visible,.tr-lien:focus-visible,.tr-teinte button:focus-visible,.tr-segments button:focus-visible,.tr-poids-choix button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}",
      ".tr-gauche{min-width:0}.tr-mode{margin:18px 0 10px}",
      ".tr-flottant{display:none}.tr-voir:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
      "@media (max-width:1100px){.tr-corps{grid-template-columns:1fr}" +
        ".tr-flottant:not([hidden]){display:flex;align-items:center;gap:10px;position:sticky;bottom:calc(var(--h-bas,0px) + env(safe-area-inset-bottom) + 10px);z-index:5;margin:14px 74px 0 0;padding:8px 8px 8px 16px;border:1px solid var(--border-fort);border-radius:14px;background:var(--surface);box-shadow:var(--ombre-m)}" +
        ".tr-flottant span{flex:none;font-size:13px;line-height:1.3;color:var(--muted)}.tr-flottant b{flex:1;min-width:0;font-family:var(--serif);font-size:20px;font-weight:400;line-height:1.1;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
        ".tr-voir{flex:none;min-height:44px;padding:0 16px;border:1px solid var(--border-fort);border-radius:10px;background:var(--surface-2);color:var(--text);font:inherit;font-size:13.5px;cursor:pointer}}",
      "@media (max-width:879px){.tr-flottant:not([hidden]){margin-right:0}}",
      "@media (max-width:640px){.tr-carte-bloc{grid-template-columns:1fr;grid-template-areas:\"texte\" \"carte\" \"cles\";grid-template-rows:auto;padding:20px 18px}.tr-carte-fig{width:100%;max-width:290px;margin:0 auto}.tr-carte-texte h2{font-size:25px}.tr-table td.tr-barre{width:auto}.tr-barre .tr-jauge{display:none}.tr-table th{width:auto}.tr-tete{gap:11px;padding:13px 6px 13px 12px}.tr-rangee{padding-right:8px}.tr-score{width:46px}.tr-score b{font-size:27px}.tr-canton{display:block;white-space:normal}.tr-detail{padding:4px 12px 14px}.tr-actions .btn{flex:1 1 100%;text-align:center}}",
      // Au téléphone le libellé passe au-dessus et les quatre boutons prennent toute la largeur : côte à côte, le nom se coupait en quatre lignes.
      "@media (max-width:520px){.tr-critere{flex-direction:column;align-items:stretch;gap:9px;padding:13px 0}.tr-poids-choix button{flex:1;min-height:44px}.tr-form{padding:20px 18px}.tr-segments button{font-size:13.5px;padding:8px 6px}}",
      "@media (pointer:coarse){.tr-poids-choix button{min-width:44px;min-height:44px}.tr-lien{min-height:42px}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function charger(cb) {
    if (window.COMMUNES) { cb(); return; }
    var s = document.createElement("script");
    s.src = KB;
    s.onload = cb;
    s.onerror = function () {
      var p = document.getElementById(PANEL);
      if (p) p.innerHTML = "<h1>Trouver ma commune</h1><div class=\"notice\">La base des communes n'a pas pu être chargée. Rechargez la page.</div>";
    };
    document.head.appendChild(s);
  }

  function init() {
    if (demarre) return;
    demarre = true;
    style();
    var p = document.getElementById(PANEL);
    p.innerHTML = "<h1>Trouver ma commune</h1><p class=\"lead\">Chargement des communes…</p>";
    charger(function () {
      kb = window.COMMUNES;
      if (!kb) return;
      lire();
      // Les temps de trajet avant le premier dessin : écrits après, ils
      // auraient rebattu le classement sous les yeux du lecteur. Lus ou non,
      // l'onglet s'écrit ; sans eux il revient au vol d'oiseau et le dit.
      var suite = function () {
        // Vérifiés une fois les trajets lus : c'est leur base qui dit quels
        // quartiers sont des destinations.
        if (!lieuDe(etat.travail2) || etat.travail2 === etat.travail) etat.travail2 = "";
        if (!lieuDe(etat.travail)) { etat.travail = etat.travail2; etat.travail2 = ""; }
        ecrire(); brancher();
      };
      if (window.TRAJET) window.TRAJET.charger(suite); else suite();
    });
  }

  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    var obs = new MutationObserver(function () { if (!p.hidden) init(); });
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    if (!p.hidden) init();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
