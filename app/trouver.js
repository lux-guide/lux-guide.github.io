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
// Les distances sont à vol d'oiseau entre centres de communes : un ordre de
// grandeur, que l'onglet « Bus, tram et train » remplace par un vrai trajet.

(function () {
  "use strict";

  var PANEL = "panel-trouver";
  var KB = "cartes/communes_kb.js?v=5";
  var STOCKAGE = "luxguide.trouver.v1";
  var RAMPE = ["#cde2fb", "#9ec5f4", "#6da7ec", "#3987e5", "#256abf", "#104281"];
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
    { id: "travail", nom: "Près de mon lieu de travail", aide: "À vol d'oiseau, entre centres de communes" },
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
  var etat = { projet: "louer", budget: 0, ecarter: true, travail: "Luxembourg",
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

  // ---------- Le calcul ----------

  // Pour chaque critère : la note de 0 à 100 de chaque commune, la valeur lue
  // et l'indicateur d'où elle vient.
  function mesures() {
    var cs = kb.communes, projet = PROJETS[etat.projet], lieu = communeDe(etat.travail);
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
        var d = cs.map(function (c) { return lieu ? km(c.c, lieu.c) : null; });
        ligne.valeurs = d;
        ligne.notes = rangs(d, -1);
        ligne.inds = cs.map(function () { return "km"; });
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

  function classement() {
    var m = mesures(), projet = PROJETS[etat.projet];
    var actifs = CRITERES.filter(function (cr) {
      if (cr.id === "travail" && !communeDe(etat.travail)) return false;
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
        hors: !!(etat.budget > 0 && cout !== undefined && cout !== null && cout > etat.budget)
      };
    });
    lignes.sort(function (a, b) { return (b.note || 0) - (a.note || 0) || a.c.nom.localeCompare(b.c.nom, "fr"); });
    return { m: m, actifs: actifs, lignes: lignes };
  }

  // Les communes dont le profil est le plus proche, sur des indicateurs centrés
  // et réduits. Il en faut au moins cinq en commun pour parler de ressemblance.
  function semblables(nom) {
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
    return res.slice(0, 5);
  }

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

  function teinte(note) {
    if (note === null) return "var(--surface-2)";
    return RAMPE[Math.min(RAMPE.length - 1, Math.floor(note / (100 / RAMPE.length)))];
  }

  function carte(res) {
    preparerTraces();
    var lieu = communeDe(etat.travail);
    var h = '<svg class="tr-carte" viewBox="-4 -4 ' + (cadre.l + 8) + " " + (cadre.h + 8).toFixed(0) +
      '" role="img" aria-label="Carte des communes, colorées selon leur note">';
    res.lignes.forEach(function (l) {
      var gris = l.hors && etat.ecarter;
      h += '<path d="' + traces[l.i] + '" data-nom="' + esc(l.c.nom) + '" class="' +
        (ouverte === l.c.nom ? "on" : "") + (gris ? " hors" : "") + '" fill="' + (gris ? "var(--surface-2)" : teinte(l.note)) + '">' +
        "<title>" + esc(l.c.nom) + (l.note === null ? "" : ", note " + Math.round(l.note)) +
        (gris ? ", au-dessus du budget" : "") + "</title></path>";
    });
    if (lieu && etat.poids.travail > 0) {
      h += '<circle class="tr-lieu" cx="' + cadre.x(lieu.c[1]).toFixed(1) + '" cy="' + cadre.y(lieu.c[0]).toFixed(1) +
        '" r="5"><title>Lieu de travail : ' + esc(lieu.nom) + "</title></circle>";
    }
    h += "</svg>";
    h += '<div class="tr-legende" aria-hidden="true"><span>Moins adaptée</span>' +
      RAMPE.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + "<span>Plus adaptée</span></div>";
    return h;
  }

  // ---------- Le rendu ----------

  function valeurLisible(cr, l, m) {
    var v = m[cr.id].valeurs[l.i], ind = m[cr.id].inds[l.i];
    if (v === null || v === undefined) return "pas de chiffre publié";
    if (cr.id === "travail") return v < 1 ? "sur place" : Math.round(v) + " km de " + etat.travail;
    var d = indicateur(ind);
    if (d.fmt === "eur") return Math.round(v).toLocaleString("fr-FR") + " " + (d.unite || "€");
    if (d.fmt === "pct") return nf(v, d.fmt);
    return nf(v, d.fmt) + " " + d.unite;
  }

  function detail(l, res) {
    var h = '<div class="tr-detail">';
    h += '<table class="tr-table"><tbody>';
    var liste = res.actifs.concat(CRITERES.filter(function (cr) { return res.actifs.indexOf(cr) < 0 && cr.id !== "ville"; }));
    liste.forEach(function (cr) {
      if (cr.id === "travail" && !communeDe(etat.travail)) return;
      var n = res.m[cr.id].notes[l.i], actif = res.actifs.indexOf(cr) >= 0;
      var repli = cr.id === "cout" && res.m.cout.inds[l.i] && res.m.cout.inds[l.i] !== PROJETS[etat.projet].cout[0];
      h += "<tr" + (actif ? "" : ' class="eteint"') + "><th>" + esc(cr.nom) +
        (actif ? ' <span class="tr-poids">' + POIDS[etat.poids[cr.id]].toLowerCase() + "</span>" : "") + "</th>" +
        "<td>" + esc(valeurLisible(cr, l, res.m)) +
        (repli ? ' <span class="tr-note">' + esc(indicateur(res.m.cout.inds[l.i]).nom.toLowerCase()) + ", faute de " +
          esc(indicateur(PROJETS[etat.projet].cout[0]).nom.toLowerCase()) + " publié</span>" : "") + "</td>" +
        '<td class="tr-barre">' + (n === null ? '<span class="tr-note">milieu par défaut</span>'
          : '<span class="tr-jauge"><i style="width:' + Math.round(n) + '%"></i></span><b>' + Math.round(n) + "</b>") + "</td></tr>";
    });
    h += "</tbody></table>";
    var sem = semblables(l.c.nom);
    if (sem.length) {
      var id = PROJETS[etat.projet].cout[0], d = indicateur(id);
      h += '<p class="tr-sem"><b>Les communes qui lui ressemblent</b>, par les salaires, la densité, l\'âge, les ménages et les prix : ' +
        sem.map(function (s) {
          var v = s.c.i[id];
          return '<button type="button" class="tr-lien" data-voir="' + esc(s.c.nom) + '">' + esc(s.c.nom) + "</button>" +
            (v !== undefined && v !== null ? " (" + nf(v, d.fmt) + ")" : "");
        }).join(", ") + ".</p>";
    }
    h += '<p class="tr-actions">' +
      '<button type="button" class="btn ghost petit" data-fiche="' + esc(l.c.nom) + '">Tous ses chiffres sur la carte</button> ' +
      '<button type="button" class="btn ghost petit" data-aller="lignes">Les arrêts qui mènent au travail sans changement</button> ' +
      '<button type="button" class="btn ghost petit" data-aller="carte">Comparer des adresses précises</button></p>';
    return h + "</div>";
  }

  function ligne(l, rang, res) {
    var ouvert = ouverte === l.c.nom;
    var resume = res.actifs.slice(0, 3).map(function (cr) { return valeurLisible(cr, l, res.m); }).join(" · ");
    var h = '<li class="tr-ligne' + (ouvert ? " on" : "") + '" data-nom="' + esc(l.c.nom) + '">' +
      '<button type="button" class="tr-tete" aria-expanded="' + (ouvert ? "true" : "false") + '">' +
      '<span class="tr-rang">' + rang + "</span>" +
      '<span class="tr-nom"><b>' + esc(l.c.nom) + "</b><i>Canton de " + esc(l.c.canton) + " · " + esc(resume) + "</i>" +
      (l.manques.length ? '<i class="tr-manque">' + l.manques.length + " critère" + (l.manques.length > 1 ? "s" : "") + " sans chiffre, compté au milieu</i>" : "") +
      (l.hors ? '<i class="tr-manque">Au-dessus du budget : ' + esc(nf(l.budget, "eur")) + "</i>" : "") + "</span>" +
      '<span class="tr-score"><b>' + Math.round(l.note) + '</b><span class="tr-jauge"><i style="width:' + Math.round(l.note) + '%"></i></span></span>' +
      "</button>" + (ouvert ? detail(l, res) : "") + "</li>";
    return h;
  }

  function resultat() {
    var z = $("#tr-resultat");
    if (!z) return;
    var res = classement();
    if (!res.actifs.length) {
      z.innerHTML = '<div class="notice">Donnez au moins un poids à un critère : sans cela, les cent communes se valent.</div>';
      return;
    }
    var gardees = res.lignes.filter(function (l) { return !(l.hors && etat.ecarter); });
    var ecartees = res.lignes.length - gardees.length;
    var projet = PROJETS[etat.projet];
    var sansBudget = etat.budget > 0 ? gardees.filter(function (l) { return l.budget === null; }).length : 0;

    var h = '<div class="tr-haut"><div class="tr-carte-bloc">' + carte(res) + "</div>";
    h += '<div class="tr-liste-bloc"><h2>' + (gardees.length ? "Où regarder d'abord" : "Aucune commune ne passe") + "</h2>";
    h += '<p class="hint">' + gardees.length + " communes classées" +
      (ecartees ? ", " + ecartees + " écartée" + (ecartees > 1 ? "s" : "") + " par le budget" : "") + "." +
      (sansBudget ? " " + sansBudget + " n'ont pas de " + indicateur(projet.budget).nom.toLowerCase() +
        " publié : elles restent dans la liste, le budget ne peut pas les juger." : "") + "</p>";
    if (!gardees.length) {
      h += '<div class="notice small">Aucune commune dont le chiffre est publié ne tient sous ce budget. Relevez-le, ou décochez « écarter ».</div>';
    }
    h += '<ol class="tr-liste">';
    gardees.slice(0, toutes ? gardees.length : MONTRES).forEach(function (l, i) { h += ligne(l, i + 1, res); });
    h += "</ol>";
    if (gardees.length > MONTRES) {
      h += '<button type="button" class="chip" id="tr-plus">' + (toutes ? "Ne garder que les " + MONTRES + " premières" : "Voir les " + gardees.length + " communes") + "</button>";
    }
    h += "</div></div>";
    z.innerHTML = h;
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
    h += '<div class="tr-champs"><div><label for="tr-budget">' + esc(p.question) + ", en euros</label>" +
      '<input type="number" id="tr-budget" min="0" step="' + p.pas + '" placeholder="' + p.exemple + '" value="' + (etat.budget || "") + '">' +
      '<p class="aide-champ">Facultatif. Comparé au ' + esc(indicateur(p.budget).nom.toLowerCase()) + " annoncé dans la commune." +
      (etat.projet === "louer" ? " Les bailleurs demandent souvent un loyer sous le tiers du revenu net." : "") + "</p>" +
      '<label class="tr-coche"><input type="checkbox" id="tr-ecarter"' + (etat.ecarter ? " checked" : "") + "> Écarter les communes au-dessus</label></div>";
    h += '<div><label for="tr-travail">Lieu de travail</label><select id="tr-travail"><option value="">Pas de lieu fixe</option>';
    kb.communes.map(function (c) { return c.nom; }).sort(function (a, b) { return a.localeCompare(b, "fr"); }).forEach(function (n) {
      h += '<option value="' + esc(n) + '"' + (n === etat.travail ? " selected" : "") + ">" + esc(n) + "</option>";
    });
    h += '</select><p class="aide-champ">La commune où vous travaillez. Kirchberg, la Cloche d\'Or et la gare sont dans Luxembourg, Belval dans Esch-sur-Alzette et Sanem.</p></div></div>';

    h += "<h2>Ce qui compte pour vous</h2>";
    h += '<p class="aide-champ">Un poids par critère. Deux critères opposés, le calme et la ville, peuvent rester tous deux à zéro.</p>';
    CRITERES.forEach(function (cr) {
      var bloque = cr.id === "travail" && !etat.travail;
      h += '<div class="tr-critere' + (bloque ? " bloque" : "") + '"><div class="tr-crit-nom"><b>' + esc(cr.nom) + "</b><i>" +
        esc(bloque ? "Choisissez d'abord un lieu de travail" : cr.aide) + "</i></div>" +
        '<div class="tr-poids-choix" role="radiogroup" aria-label="' + esc(cr.nom) + '">';
      POIDS.forEach(function (lib, n) {
        var on = etat.poids[cr.id] === n;
        h += '<button type="button" role="radio" aria-checked="' + on + '" class="' + (on ? "actif" : "") + '" data-critere="' + cr.id +
          '" data-poids="' + n + '" title="' + lib + '"' + (bloque ? " disabled" : "") + ">" + (n === 0 ? "0" : new Array(n + 1).join("●")) +
          '<span class="tr-sr">' + lib + "</span></button>";
      });
      h += "</div></div>";
    });
    h += '<p class="tr-actions"><button type="button" class="chip" id="tr-raz">Revenir aux réglages d\'origine</button></p>';
    h += "</div>";
    return h;
  }

  function ecrire() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    p.innerHTML =
      "<h1>Trouver ma commune</h1>" +
      '<p class="lead">Cent communes, et personne ne les connaît toutes en arrivant. Dites ce que vous cherchez, ' +
      "où vous travaillez et ce qui compte pour vous : le pays se colore, et les communes se classent de la plus " +
      "adaptée à la moins adaptée. Chaque note se déplie, critère par critère, avec le chiffre qui la porte.</p>" +
      '<div class="tr-corps"><div id="tr-form">' + formulaire() + '</div><div id="tr-resultat"></div></div>' +
      '<div class="notice small tr-methode"><strong>Comment la note est calculée.</strong> Chaque critère range les communes ' +
      "de 0 à 100 selon leur rang, la mieux placée à 100. La note est la moyenne de vos critères, pondérée : « un plus » compte " +
      "une fois, « important » deux, « essentiel » trois. Une commune sans chiffre pour un critère y reçoit 50, et sa ligne le dit. " +
      "Les distances sont à vol d'oiseau entre centres de communes, les loyers et les prix sont ceux des annonces, donc au-dessus " +
      "des prix signés, et un loyer moyen dépend aussi de la taille des logements proposés : là où l'on loue surtout des studios, il paraît bas. C'est un tri pour savoir où regarder, pas un verdict : deux rues d'une même commune ne se ressemblent pas.</div>" +
      '<p class="hint">Sources : ' + esc((kb.meta.sources || []).slice(1).join(" · ")) + ". Base construite le " +
      esc(String(kb.meta.construit || "").split("-").reverse().join("/")) + ". Vos réglages restent dans ce navigateur.</p>";
    resultat();
  }

  function redessinerFormulaire() {
    var f = $("#tr-form");
    if (f) f.innerHTML = formulaire();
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
      if (t.id === "tr-raz") {
        try { localStorage.removeItem(STOCKAGE); } catch (err) { /* rien à effacer */ }
        etat = { projet: "louer", budget: 0, ecarter: true, travail: "Luxembourg",
                 poids: { cout: 3, travail: 2, classes: 0, enfants: 0, calme: 0, ville: 0, international: 0, maisons: 0, emploi: 0 } };
        ouverte = null; toutes = false; redessinerFormulaire(); resultat(); return;
      }
      if (t.id === "tr-plus") { toutes = !toutes; resultat(); return; }
      if (t.dataset.aller) { aller(t.dataset.aller); return; }
      if (t.dataset.fiche) {
        if (window.CARTES && window.CARTES.montrer) window.CARTES.montrer(t.dataset.fiche);
        aller("cartes"); return;
      }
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
    p.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "tr-travail") {
        etat.travail = t.value;
        if (!etat.travail) etat.poids.travail = 0;
        garder(); redessinerFormulaire(); resultat();
      }
      if (t.id === "tr-ecarter") { etat.ecarter = t.checked; garder(); resultat(); }
    });
    p.addEventListener("input", function (e) {
      if (e.target.id !== "tr-budget") return;
      etat.budget = Math.max(0, Number(e.target.value) || 0);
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
      ".tr-corps{display:grid;grid-template-columns:minmax(300px,380px) 1fr;gap:26px;align-items:start}",
      ".tr-form h2{font-size:21px;margin:0 0 12px}.tr-form h2:not(:first-child){margin-top:26px}",
      ".tr-segments{display:flex;flex-wrap:wrap;gap:6px}",
      ".tr-segments button{flex:1 1 auto;padding:9px 12px;border-radius:10px;border:1px solid var(--border-fort);background:var(--surface);color:var(--text-2);font:inherit;font-size:14px;cursor:pointer}",
      ".tr-segments button.actif{background:var(--accent-soft);border-color:var(--accent);color:var(--accent);font-weight:600}",
      ".tr-champs{display:grid;gap:16px;margin-top:16px}",
      ".tr-champs input[type=number],.tr-champs select{width:100%}",
      ".tr-coche{display:flex;align-items:center;justify-content:flex-start;gap:8px;font-size:14px;margin-top:8px;cursor:pointer;text-transform:none;letter-spacing:0;color:var(--text-2);font-weight:400}",
      ".tr-coche input{width:auto;flex:none;margin:0}",
      ".tr-critere{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--border)}",
      ".tr-critere.bloque{opacity:.55}",
      ".tr-crit-nom b{display:block;font-size:14.5px;font-weight:600}.tr-crit-nom i{display:block;font-style:normal;font-size:12.5px;color:var(--muted)}",
      ".tr-poids-choix{display:flex;flex:none;border:1px solid var(--border-fort);border-radius:10px;overflow:hidden}",
      ".tr-poids-choix button{min-width:38px;min-height:36px;padding:0 6px;border:0;border-left:1px solid var(--border);background:var(--surface);color:var(--muted);font:inherit;font-size:10px;letter-spacing:1px;cursor:pointer}",
      ".tr-poids-choix button:first-child{border-left:0;font-size:13px}",
      ".tr-poids-choix button.actif{background:var(--accent);color:#fff}",
      ":root[data-theme=dark] .tr-poids-choix button.actif{color:#06111f}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tr-poids-choix button.actif{color:#06111f}}",
      ".tr-poids-choix button:disabled{cursor:not-allowed}",
      ".tr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
      ".tr-haut{display:grid;grid-template-columns:minmax(200px,300px) 1fr;gap:24px;align-items:start}",
      ".tr-carte-bloc{position:sticky;top:86px}",
      ".tr-carte{width:100%;height:auto;display:block}",
      ".tr-carte path{stroke:var(--surface);stroke-width:.8;cursor:pointer;transition:opacity .15s}",
      ".tr-carte path:hover{opacity:.75}.tr-carte path.on{stroke:var(--text);stroke-width:2.2}",
      ".tr-carte path.hors{stroke:var(--border-fort)}",
      ".tr-lieu{fill:#fff;stroke:#c2185b;stroke-width:3;pointer-events:none}",
      ".tr-legende{display:flex;align-items:center;gap:3px;font-size:12px;color:var(--muted);margin-top:8px}",
      ".tr-legende i{flex:1;height:8px;border-radius:2px}.tr-legende span:first-child{margin-right:6px}.tr-legende span:last-child{margin-left:6px}",
      ".tr-liste-bloc h2{margin:0 0 4px;font-size:26px}",
      ".tr-liste{list-style:none;margin:14px 0;padding:0;display:grid;gap:8px}",
      ".tr-ligne{border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);overflow:hidden}",
      ".tr-ligne.on{border-color:var(--accent);box-shadow:var(--ombre-s)}",
      ".tr-tete{display:flex;align-items:center;gap:14px;width:100%;padding:12px 14px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:44px}",
      ".tr-tete:hover{background:var(--surface-2)}",
      ".tr-rang{flex:none;width:30px;height:30px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-size:13px;font-weight:700}",
      ".tr-nom{flex:1;min-width:0}.tr-nom b{display:block;font-size:15.5px}.tr-nom i{display:block;font-style:normal;font-size:13px;color:var(--muted)}",
      ".tr-nom .tr-manque{color:var(--warn)}",
      ".tr-score{flex:none;width:86px;text-align:right}.tr-score b{font-family:var(--serif);font-size:25px;line-height:1;font-weight:400}",
      ".tr-jauge{display:block;height:5px;border-radius:3px;background:var(--surface-2);overflow:hidden;margin-top:5px}",
      ".tr-jauge i{display:block;height:100%;background:var(--accent);border-radius:3px}",
      ".tr-detail{padding:4px 14px 14px;border-top:1px solid var(--border)}",
      ".tr-table{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0}",
      ".tr-table th{text-align:left;font-weight:500;padding:7px 8px 7px 0;vertical-align:top;text-transform:none;letter-spacing:0;font-size:14px;color:var(--text);background:none}",
      ".tr-table td{padding:7px 8px;vertical-align:top;color:var(--text-2)}",
      ".tr-table tr+tr th,.tr-table tr+tr td{border-top:1px solid var(--border)}",
      ".tr-table tr.eteint th,.tr-table tr.eteint td{color:var(--muted)}.tr-table tr.eteint .tr-jauge i{background:var(--border-fort)}",
      ".tr-barre{width:120px;white-space:nowrap}.tr-barre .tr-jauge{display:inline-block;width:70px;vertical-align:middle;margin:0 8px 0 0}",
      ".tr-poids{font-size:var(--micro);text-transform:uppercase;letter-spacing:.6px;color:var(--accent);font-weight:600;margin-left:4px;white-space:nowrap}",
      ".tr-note{display:block;font-size:12.5px;color:var(--muted)}",
      ".tr-sem{font-size:14px;color:var(--text-2);margin:12px 0}",
      ".tr-lien{background:none;border:0;padding:0;font:inherit;color:var(--accent);text-decoration:underline;cursor:pointer}",
      ".tr-actions{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}",
      ".tr-methode{margin-top:30px}",
      "@media (max-width:1000px){.tr-corps{grid-template-columns:1fr}}",
      "@media (max-width:640px){.tr-haut{grid-template-columns:1fr}.tr-carte-bloc{position:static;max-width:300px;margin:0 auto}.tr-barre{width:auto}.tr-barre .tr-jauge{display:none}.tr-score{width:56px}}",
      "@media (pointer:coarse){.tr-poids-choix button{min-width:44px;min-height:44px}}"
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
      if (etat.travail && !communeDe(etat.travail)) etat.travail = "";
      ecrire();
      brancher();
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
