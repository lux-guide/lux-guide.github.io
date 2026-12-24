// Temps de trajet en transport public entre communes : la lecture de
// cartes/trajets_kb.js, partagée par « Trouver ma commune » et « Comprendre
// une commune ».
//
// Pourquoi un module à part : les deux outils posent la même question (combien
// de minutes de A à B), écrivent la même phrase et doivent dire les mêmes
// limites. Écrites deux fois, elles auraient fini par diverger.
//
// La base pèse 80 Ko et ne sert qu'à ces deux outils : elle n'est demandée
// qu'au premier appel de charger(), jamais à l'ouverture du site.
//
// Les temps viennent de _outils/trajets.js, qui les calcule une fois depuis
// les horaires officiels. Rien n'est estimé ici : une paire sans trajet dans
// la base est dite sans trajet.

(function () {
  "use strict";

  var KB = "cartes/trajets_kb.js?v=2";
  var etat = "non", attente = [], rang = null;

  function base() { return window.TRAJETS || null; }

  // cb(true) quand la base est lue, cb(false) si elle n'a pas pu l'être.
  function charger(cb) {
    if (base()) { etat = "oui"; cb(true); return; }
    if (etat === "echec") { cb(false); return; }
    attente.push(cb);
    if (etat === "encours") return;
    etat = "encours";
    var s = document.createElement("script");
    s.src = KB;
    function fin() {
      etat = base() ? "oui" : "echec";
      var l = attente; attente = [];
      l.forEach(function (f) { f(etat === "oui"); });
    }
    s.onload = fin; s.onerror = fin;
    document.head.appendChild(s);
  }

  function indice(nom) {
    var T = base();
    if (!T) return -1;
    if (!rang) { rang = {}; T.communes.forEach(function (n, i) { rang[n] = i; }); }
    return rang[nom] === undefined ? -1 : rang[nom];
  }

  // De la commune a à la commune b. undefined : base absente ou nom inconnu.
  // null : aucun trajet trouvé. { place: true } : la même commune.
  function entre(a, b) {
    var T = base(), i = indice(a), j = indice(b);
    if (!T || i < 0 || j < 0) return undefined;
    if (i === j) return { place: true, min: 0, corr: 0, n: 0 };
    var t = T.t[i][j];
    if (t < 0) return null;
    return { min: t, corr: T.c[i][j], n: T.n[i][j], de: T.poles[i], a: T.poles[j] };
  }

  // De la commune a à un quartier de la capitale (Kirchberg, Gare, Gasperich).
  function versQuartier(a, q) {
    var T = base(), i = indice(a), z = T && T.quartiers && T.quartiers[q];
    if (!z || i < 0) return undefined;
    if (z.t[i] < 0) return null;
    return { min: z.t[i], corr: z.c[i], n: z.n[i], de: T.poles[i], a: z.pole };
  }

  // Toutes les destinations de la base : les cent communes, et les quartiers
  // de la capitale où l'on travaille sans être près de son arrêt principal.
  // La liste est lue dans la base : un quartier ajouté par _outils/trajets.js
  // apparaît ici sans rien toucher.
  function quartiers() { var T = base(); return T && T.quartiers ? Object.keys(T.quartiers) : []; }

  // De la commune a à une destination, commune ou quartier. Mêmes réponses
  // qu'entre() : undefined, null, ou le trajet.
  function jusqua(a, dest) {
    return quartiers().indexOf(dest) >= 0 ? versQuartier(a, dest) : entre(a, dest);
  }

  // « jusqu'à Mersch », mais « jusqu'au Kirchberg » et « jusqu'à la gare de
  // Luxembourg » : « Gare » seul ne dirait pas laquelle.
  function vers(dest) {
    if (dest === "Kirchberg") return "jusqu'au Kirchberg";
    if (dest === "Gare") return "jusqu'à la gare de Luxembourg";
    return "jusqu'à " + dest;
  }

  function heure(s) {
    var h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60);
    return h + " h" + (m ? " " + (m < 10 ? "0" : "") + m : "");
  }
  function fenetre() {
    var T = base();
    return T ? "entre " + heure(T.meta.fenetre[0]) + " et " + heure(T.meta.fenetre[1]) : "";
  }
  function duree(min) {
    if (min < 60) return min + " min";
    var m = min % 60;
    return Math.floor(min / 60) + " h" + (m ? " " + (m < 10 ? "0" : "") + m : "");
  }
  function correspondances(c) {
    return c === 0 ? "sans correspondance" : c + " correspondance" + (c > 1 ? "s" : "");
  }
  // La fréquence : les départs distincts qui mettent au plus dix minutes de
  // plus que le meilleur. L'intervalle est rapporté à la plage où l'on peut
  // encore partir (un trajet d'une heure doit partir avant 7 h 30), sinon il
  // paraîtrait plus serré qu'il ne l'est.
  function frequence(r) {
    var T = base();
    if (!T || !r || r.place) return "";
    if (r.n <= 1) return "un seul départ " + fenetre();
    var plage = (T.meta.fenetre[1] - T.meta.fenetre[0]) / 60 - r.min;
    var pas = Math.max(1, Math.round(plage / r.n));
    if (pas > 12) pas = Math.round(pas / 5) * 5;
    return "un départ toutes les " + pas + " min environ " + fenetre() + " (" + r.n + " départs comptés)";
  }
  // « 34 min en transport public jusqu'à Luxembourg, 1 correspondance, un
  // départ toutes les 15 min environ entre 6 h et 8 h 30 »
  function phrase(r, dest) {
    if (r === undefined) return "";
    if (r === null) return "aucun trajet en transport public trouvé " + vers(dest) + " " + fenetre();
    if (r.place) return "sur place";
    return duree(r.min) + " en transport public " + vers(dest) + ", " + correspondances(r.corr) + ", " + frequence(r);
  }

  function date(iso) { return String(iso || "").split("-").reverse().join("/"); }

  // La source, telle qu'elle s'écrit derrière un chiffre.
  function source() {
    var T = base();
    if (!T) return "";
    return "Calcul du site (_outils/trajets.js) d'après les horaires des transports publics, GTFS national, data.public.lu, fichier " +
      T.meta.source + ", horaires du " + T.meta.jour_semaine + " " + date(T.meta.jour) + ", départ à partir de " + heure(T.meta.fenetre[0]) +
      ", arrivée au plus tard à " + heure(T.meta.fenetre[1]);
  }

  // Les limites, dites partout où un temps est affiché. Texte simple, sans
  // balise : chaque outil l'habille à sa façon.
  function limites() {
    var T = base();
    if (!T) return "";
    var m = T.meta, r = m.regles, t = "";
    t += "Temps calculés par le site depuis les horaires officiels" +
      (m.periode ? " de la période du " + date(m.periode[0]) + " au " + date(m.periode[1]) : "") +
      ", pour un seul jour, le seul que contient la base du site : le " + m.jour_semaine + " " + date(m.jour) + ", un matin de semaine, départ à partir de " +
      heure(m.fenetre[0]) + " et arrivée au plus tard à " + heure(m.fenetre[1]) + ". ";
    t += "Le trajet va du lieu le mieux desservi de la commune de départ à celui de la commune d'arrivée (l'arrêt autour duquel passent le plus de véhicules dans la journée), avec jusqu'à " +
      r.rayon_bout_m + " m de marche à chaque bout, comptée à " + r.marche_m_min + " m par minute à vol d'oiseau : ce n'est pas un temps de porte à porte, et une adresse loin de cet arrêt met plus longtemps. ";
    t += (r.courses_max - 1) + " correspondances au plus, " + Math.round(r.marge_corr_s / 60) + " minutes de battement à chacune, " + r.rayon_corr_m +
      " m de marche au plus entre deux véhicules. Ni retard, ni bouchon, ni correspondance manquée. ";
    if (m.trains_au_nord_de_49_9 === false || m.trains_a_l_est_de_6_2 === false) {
      t += "Dans les horaires de ce jour-là, aucun train ne roule " +
        (m.trains_au_nord_de_49_9 === false ? "au nord d'Ettelbruck" : "") +
        (m.trains_au_nord_de_49_9 === false && m.trains_a_l_est_de_6_2 === false ? " ni " : "") +
        (m.trains_a_l_est_de_6_2 === false ? "à l'est de la capitale, vers Wasserbillig" : "") +
        " : des bus y roulent à la place, et les temps de ces régions en dépendent. ";
    }
    if (m.scolaires_ecartees) t += "Les " + m.scolaires_ecartees + " lignes scolaires réservées aux élèves ne sont pas comptées. ";
    t += m.tolerance ? "Les heures de passage employées sont celles du fichier officiel, à " + (m.tolerance > 60 ? Math.ceil(m.tolerance / 60) + " minutes" : "une minute") + " près. "
      : "La base range les courses d'une ligne par suite d'arrêts, avec un seul jeu de temps de parcours par suite : une heure de passage peut s'écarter un peu de l'horaire officiel. ";
    t += "« Aucun trajet trouvé » veut dire aucun trajet dans cette fenêtre et sous ces règles (" + m.paires_sans + " paires de communes sur " +
      (m.paires_avec + m.paires_sans) + "), pas l'absence de toute liaison : ce temps-là n'est jamais estimé. ";
    t += "Les transports publics sont gratuits dans tout le pays, sans titre de transport (fiche « Transports publics gratuits » du guide, source mobiliteit.lu). Pour un trajet précis, mobiliteit.lu fait foi.";
    return t;
  }

  window.TRAJET = {
    charger: charger,
    pret: function () { return !!base(); },
    echec: function () { return etat === "echec"; },
    entre: entre, versQuartier: versQuartier,
    quartiers: quartiers, jusqua: jusqua, vers: vers,
    phrase: phrase, frequence: frequence, duree: duree, correspondances: correspondances,
    fenetre: fenetre, source: source, limites: limites
  };
})();
