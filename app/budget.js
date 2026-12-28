// Onglet « Mon budget au Luxembourg » : du salaire brut à ce qui reste en fin
// de mois, dans une commune donnée.
//
// La question que pose vraiment quelqu'un qui arrive : « avec ce brut, dans
// cette commune, que me reste-t-il ? ». Le site y répondait en trois onglets,
// le simulateur pour le net, les communes pour le loyer, les avantages pour
// le reste, et l'addition restait à faire de tête. Ici elle est faite, sur un
// seul écran, et chaque ligne dit d'où elle vient.
//
// Module autonome, comme trouver.js : style injecté, panneau écrit au premier
// affichage, réglages gardés dans ce navigateur.
//
// Trois règles, qui sont celles du site :
//   1. Le net n'est pas recalculé ici. Il sort de window.SIM (simulateur.js),
//      par les mêmes fonctions calcul() et menage() que l'onglet Simulateur,
//      avec les mêmes options : les deux écrans donnent donc le même chiffre.
//   2. Le loyer proposé est le loyer moyen annoncé de la commune
//      (cartes/communes_kb.js, indicateur loyer_appt), publié pour 34 communes
//      sur 100. Quand il manque, le panneau le dit et demande un loyer : rien
//      n'est interpolé depuis les communes voisines.
//   3. Les autres lignes partent vides. Seules deux valeurs sont préremplies,
//      parce que le site les publie déjà avec leur source (app/avantages.js) :
//      les transports publics, gratuits, et l'allocation familiale de base par
//      enfant. Une estimation sans source vaut moins qu'un champ vide.

(function () {
  "use strict";

  var PANEL = "panel-budget";
  var KB = "cartes/communes_kb.js?v=6";
  var STOCKAGE = "luxguide.budget.v1";
  var TITRE = "Mon budget au Luxembourg";

  // Les lignes du mois. Aucune n'a de montant d'origine, sauf « prerempli »,
  // qui nomme la carte d'app/avantages.js d'où vient le chiffre.
  var LIGNES = [
    { id: "charges", nom: "Charges du logement", aide: "Le loyer annoncé s'entend hors charges" },
    { id: "energie", nom: "Électricité, gaz, chauffage" },
    { id: "alimentation", nom: "Alimentation et courses" },
    { id: "transports", nom: "Transports publics", prerempli: "transports" },
    { id: "voiture", nom: "Voiture", aide: "Crédit ou leasing, assurance, carburant, entretien" },
    { id: "telecom", nom: "Téléphone et internet" },
    { id: "assurances", nom: "Assurances", aide: "Habitation, responsabilité civile, complémentaire santé" },
    { id: "garde", nom: "Garde d'enfants", aide: "Crèche, maison relais, cantine : ce qui reste à votre charge" },
    { id: "loisirs", nom: "Loisirs, sorties, vacances" },
    { id: "autres", nom: "Autres dépenses, épargne" }
  ];

  var CLASSES = [["classe1", "Classe 1"], ["classe1a", "Classe 1a"], ["classe2", "Classe 2"]];

  var kb = null, demarre = false;
  var etat = origine();

  function origine() {
    return { brut1: "", brut2: "", classe: "classe1", mois: 12, mono: false,
             commune: "Luxembourg", logement: "louer", loyer: "",
             enfants: 0, revenus: "", lignes: {}, comparer: [null, null, null] };
  }

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  // « Canton de Capellen », mais « Canton d'Esch-sur-Alzette », comme dans le portrait.
  function canton(c) { return "Canton d" + (/^[AEIOUYÉ]/.test(c) ? "'" : "e ") + c; }

  // Un montant saisi : vide et zéro ne sont pas la même chose, « vide » veut
  // dire « pas encore renseigné » et n'ajoute aucune ligne au résultat.
  function saisi(v) { return v !== "" && v !== null && v !== undefined && !isNaN(Number(v)) && Number(v) >= 0; }
  function nombre(v) { return saisi(v) ? Number(v) : 0; }

  // Le même format que eur() dans ui.js : les deux onglets doivent écrire le
  // même net, au caractère près.
  function eur(n) {
    return Number(n).toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " €";
  }
  function pct(x) { return (x * 100).toFixed(1).replace(".", ",") + " %"; }

  // Un budget enregistré, relu champ par champ : ce qui n'a pas la forme
  // attendue est laissé à sa valeur d'origine. Sert à l'ouverture du panneau
  // et à calculer(), pour que Mon dossier parte du même état que l'outil.
  function depuis(s) {
    var e = origine();
    if (!s) return e;
    try {
      ["brut1", "brut2", "loyer", "revenus"].forEach(function (k) { if (saisi(s[k])) e[k] = String(s[k]); });
      if (CLASSES.some(function (c) { return c[0] === s.classe; })) e.classe = s.classe;
      if (s.mois === 13) e.mois = 13;
      e.mono = !!s.mono;
      if (typeof s.commune === "string") e.commune = s.commune;
      if (s.logement === "loge") e.logement = "loge";
      if (s.enfants > 0) e.enfants = Math.min(12, Math.floor(Number(s.enfants)) || 0);
      LIGNES.forEach(function (l) { if (s.lignes && saisi(s.lignes[l.id])) e.lignes[l.id] = String(s.lignes[l.id]); });
      if (s.comparer && s.comparer.length === 3) {
        e.comparer = s.comparer.map(function (n) { return typeof n === "string" ? n : null; });
      }
    } catch (err) { /* valeur abîmée : ce qui a été lu avant elle est gardé */ }
    return e;
  }

  function lire() {
    try {
      var s = JSON.parse(localStorage.getItem(STOCKAGE) || "null");
      if (!s) return;
      etat = depuis(s);
    } catch (e) { /* stockage indisponible ou abîmé : un budget vierge */ }
  }

  function garder() {
    try { localStorage.setItem(STOCKAGE, JSON.stringify(etat)); } catch (e) { /* navigation privée */ }
  }

  // ---------- Les données du site ----------

  function communeDe(nom) {
    return kb.communes.filter(function (c) { return c.nom === nom; })[0] || null;
  }

  // Sans accent ni majuscule, pour retrouver « Kaerjeng » ou « esch ».
  function plat(s) {
    var t = String(s).toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return t.replace(/[^a-z0-9]+/g, " ").replace(/^ | $/g, "");
  }

  function trouverCommune(texte) {
    var t = plat(texte);
    if (!t) return null;
    return kb.communes.filter(function (c) { return plat(c.nom) === t; })[0] || null;
  }

  function loyerPublie(c) {
    var v = c && c.i ? c.i.loyer_appt : null;
    return v === undefined || v === null ? null : v;
  }

  // « 35 communes sur 100 », compté dans la base et non écrit en dur : le
  // chiffre suit la prochaine publication de l'Observatoire.
  function publiees() {
    return kb.communes.filter(function (c) { return loyerPublie(c) !== null; }).length + " communes sur " + kb.communes.length;
  }

  function indicateurLoyer() {
    return kb.indicateurs.filter(function (i) { return i.id === "loyer_appt"; })[0] || { source: "Observatoire de l'Habitat, loyers annoncés" };
  }

  // Une carte d'app/avantages.js, avec son montant et sa source. Si la carte
  // disparaît ou change de forme, la valeur n'est plus préremplie : mieux vaut
  // un champ vide qu'un chiffre dont la source s'est perdue.
  function avantage(id) {
    var liste = window.AVANTAGES && window.AVANTAGES.liste;
    if (!liste) return null;
    return liste.filter(function (a) { return a.id === id; })[0] || null;
  }

  // Quand la carte a un montant par année (parAnnee), c'est celui de l'année
  // choisie dans le simulateur : le net et l'allocation parlent de la même.
  function chiffreDe(a) {
    var an = window.SIM && window.SIM.annee ? window.SIM.annee() : null;
    return a && a.parAnnee && a.parAnnee[an] ? a.parAnnee[an] : a ? a.chiffre : null;
  }

  function montantDe(a) {
    if (!a || !a.chiffre) return null;
    var m = String(chiffreDe(a)).replace(/\s/g, "").match(/^(\d+(?:,\d+)?)€$/);
    return m ? Number(m[1].replace(",", ".")) : null;
  }

  function sourceDe(a) {
    return a && a.sources && a.sources[0] ? a.sources[0] : null;
  }

  // La valeur d'une ligne : ce que la personne a saisi, sinon le chiffre
  // prérempli, sinon rien.
  function valeurLigne(l) {
    if (saisi(etat.lignes[l.id])) return { v: Number(etat.lignes[l.id]), source: null };
    if (l.prerempli && etat.lignes[l.id] === undefined) {
      var a = avantage(l.prerempli), m = montantDe(a);
      if (m !== null) return { v: m, source: a };
    }
    return null;
  }

  // ---------- Le calcul ----------

  // Le net vient du moteur du simulateur, appelé comme le fait ui.js dans
  // majSimulateur() : calcul() pour une paie, menage() pour deux. Aucun taux
  // n'est écrit dans ce fichier.
  function salaires() {
    var S = window.SIM;
    if (!S) return null;
    var mois = etat.mois === 13 ? 13 : 12;
    var b1 = nombre(etat.brut1) * mois, b2 = nombre(etat.brut2) * mois;
    if (!(b1 > 0) && !(b2 > 0)) return null;
    if (b1 > 0 && b2 > 0) {
      var m = S.menage({ brut1: b1, brut2: b2, classe: etat.classe, mois: mois, impatrie1: false, forfaits: true });
      return {
        deux: true, mois: mois, brut: m.brutMenage / mois,
        cotisations: m.cotisations / mois,
        impot: (m.retenueTotale - m.credits) / mois,
        net: m.netMensuelRetenue,
        // Ce que la déclaration commune recalcule : positif, un solde à payer
        // l'année suivante. Ramené au mois, pour le mettre en face du reste.
        soldeMois: m.solde / 12, tauxFixe: m.tauxFixeSecondaire
      };
    }
    var r = S.calcul({ brut: b1 > 0 ? b1 : b2, classe: etat.classe, mois: mois,
                       impatrie: false, forfaits: true, monoparental: !!etat.mono });
    return {
      deux: false, mois: mois, brut: r.brut / mois,
      cotisations: (r.cotisations + r.dependance) / mois,
      impot: (r.impotTotal - r.credits) / mois,
      net: r.netMensuel, soldeMois: 0
    };
  }

  // Le loyer retenu, et d'où il vient : « saisi », « annonce » (la moyenne de
  // la commune) ou « manque » (ni l'un ni l'autre).
  function logement() {
    var c = communeDe(etat.commune), pub = loyerPublie(c);
    if (saisi(etat.loyer)) return { v: Number(etat.loyer), origine: "saisi", publie: pub };
    if (etat.logement === "loge") return { v: 0, origine: "vide", publie: pub };
    if (pub !== null) return { v: pub, origine: "annonce", publie: pub };
    return { v: 0, origine: "manque", publie: null };
  }

  function allocations() {
    var a = avantage("allocations"), m = montantDe(a);
    if (m === null || !(etat.enfants > 0)) return null;
    return { v: m * etat.enfants, unite: m, source: a };
  }

  // Tout le budget, pour un loyer donné : la bande de comparaison rappelle
  // cette fonction avec le loyer d'une autre commune, rien d'autre ne change.
  function budget(sal, loyer) {
    var revenus = [], depenses = [];
    var al = allocations();
    if (al) revenus.push({ cle: "allocations", nom: "Allocations familiales, " + etat.enfants + (etat.enfants > 1 ? " enfants" : " enfant"), v: al.v, source: al.source, note: "montant officiel de base" });
    if (nombre(etat.revenus) > 0) revenus.push({ cle: "revenus", nom: "Autres revenus nets", v: nombre(etat.revenus), note: "votre saisie" });
    LIGNES.forEach(function (l) {
      var x = valeurLigne(l);
      if (x && x.v > 0) depenses.push({ cle: l.id, nom: l.nom, v: x.v, note: "votre saisie" });
    });
    var reste = sal.net;
    revenus.forEach(function (r) { reste += r.v; });
    reste -= loyer;
    depenses.forEach(function (d) { reste -= d.v; });
    return { revenus: revenus, depenses: depenses, reste: reste };
  }

  // Le budget de l'état en cours, d'un seul tenant : le panneau l'affiche, et
  // calculer() le remet à Mon dossier. null sans salaire : il n'y a alors
  // rien à calculer.
  function assembler() {
    var sal = salaires();
    if (!sal) return null;
    var lg = logement();
    return { sal: sal, lg: lg, b: budget(sal, lg.v) };
  }

  // Le même calcul, pour un budget enregistré (ou pour celui du panneau si
  // rien n'est passé), rendu en clair : c'est ce que lit Mon dossier, qui ne
  // refait donc plus l'addition de son côté. null tant que le moteur du
  // simulateur ou la base des communes ne sont pas là : mieux vaut ne rien
  // rendre qu'un chiffre sans loyer.
  function calculer(s) {
    if (!window.SIM || !window.COMMUNES) return null;
    var gardeEtat = etat, gardeKb = kb, r = null;
    try {
      kb = window.COMMUNES;
      if (s !== undefined) {
        etat = depuis(s);
        // Comme à l'ouverture du panneau : une commune inconnue de la base
        // redevient Luxembourg.
        if (!communeDe(etat.commune)) etat.commune = "Luxembourg";
      }
      var a = assembler(), somme = 0, alloc = 0;
      r = { commune: etat.commune, enfants: etat.enfants, salaire: !!a, annee: window.SIM.annee() };
      if (a) {
        a.b.depenses.forEach(function (d) { somme += d.v; });
        a.b.revenus.forEach(function (x) { if (x.cle === "allocations") alloc = x.v; });
        r.deux = a.sal.deux; r.mois = a.sal.mois; r.brut = a.sal.brut;
        r.cotisations = a.sal.cotisations; r.impot = a.sal.impot; r.soldeMois = a.sal.soldeMois;
        r.net = a.sal.net;
        r.allocations = alloc;
        r.revenus = a.b.revenus.map(function (x) { return { cle: x.cle, nom: x.nom, v: x.v }; });
        r.loyer = a.lg.v; r.origineLoyer = a.lg.origine; r.loyerPublie = a.lg.publie;
        r.postes = a.b.depenses.map(function (d) { return { cle: d.cle, nom: d.nom, v: d.v }; });
        r.depenses = somme;
        r.reste = a.b.reste;
      }
    } catch (e) { r = null; }
    etat = gardeEtat; kb = gardeKb;
    return r;
  }

  // Les communes gardées dans « Ma sélection » (app/selection.js, chargé
  // avant ce module ; s'il manquait, le budget marche sans lui).
  function gardees() { return window.SELECTION ? window.SELECTION.liste() : []; }
  // Celles de la sélection que l'on peut chiffrer ici : un loyer publié, et
  // pas la commune du budget elle-même.
  function gardeesPubliees() {
    return gardees().filter(function (n) { var c = communeDe(n); return c && n !== etat.commune && loyerPublie(c) !== null; });
  }

  // Les communes de comparaison. D'abord celles que la personne a gardées
  // dans sa sélection, puis les voisines de profil que calcule « Trouver ma
  // commune ». Dans les deux cas, seules celles dont le loyer est publié :
  // comparer à une commune sans chiffre ne montrerait rien.
  function comparees() {
    var auto = [], sel = gardeesPubliees();
    if (window.TROUVER && window.TROUVER.semblables) {
      auto = window.TROUVER.semblables(etat.commune, 99).filter(function (s) { return loyerPublie(s.c) !== null; })
        .map(function (s) { return s.c.nom; });
    }
    auto = sel.concat(auto.filter(function (n) { return sel.indexOf(n) < 0; }));
    var prises = {}, k = 0;
    prises[etat.commune] = 1;
    etat.comparer.forEach(function (n) { if (n) prises[n] = 1; });
    return etat.comparer.map(function (n) {
      if (n && communeDe(n)) return { nom: n, auto: false };
      while (k < auto.length && prises[auto[k]]) k++;
      if (k < auto.length) { prises[auto[k]] = 1; return { nom: auto[k], auto: true, gardee: sel.indexOf(auto[k]) >= 0 }; }
      return { nom: null, auto: false };
    });
  }

  // ---------- Le graphique : une cascade du brut au reste à vivre ----------

  // Chaque étape est une barre posée là où la précédente s'arrête. Le libellé
  // et le montant sont écrits sur chaque ligne, avec leur signe : la couleur
  // aide à regrouper, elle ne porte aucune information à elle seule.
  function cascade(sal, lg, b) {
    var pas = [], c = 0;
    function total(cle, nom, v, note) { pas.push({ cle: cle, type: "total", nom: nom, v: v, de: Math.min(0, v), a: Math.max(0, v), note: note }); c = v; }
    function moins(cle, type, nom, v, note, source) { pas.push({ cle: cle, type: type, signe: "-", nom: nom, v: v, de: c - v, a: c, note: note, source: source }); c -= v; }
    function plus(cle, nom, v, note, source) { pas.push({ cle: cle, type: "plus", signe: "+", nom: nom, v: v, de: c, a: c + v, note: note, source: source }); c += v; }

    total("brut", sal.deux ? "Salaires bruts du ménage" : "Salaire brut", sal.brut, "votre saisie");
    moins("cotisations", "retenue", "Cotisations sociales", sal.cotisations, "calculé");
    // Pour un salaire modeste, les crédits d'impôt dépassent l'impôt : la
    // ligne devient un plus, comme sur la fiche de paie.
    if (sal.impot >= 0) moins("impot", "retenue", "Impôt retenu, crédits d'impôt déduits", sal.impot, "calculé");
    else plus("impot", "Crédits d'impôt, au-delà de l'impôt", -sal.impot, "calculé");
    total("net", sal.deux ? "Net du ménage, sur les paies" : "Net sur la paie", sal.net, "calculé");
    b.revenus.forEach(function (r) { plus(r.cle, r.nom, r.v, r.note, r.source); });
    if (lg.origine === "annonce") moins("loyer", "loyer", "Loyer moyen annoncé à " + etat.commune, lg.v, "moyenne d'annonces");
    else if (lg.origine === "saisi") moins("loyer", "loyer", etat.logement === "loge" ? "Loyer ou mensualité" : "Loyer", lg.v, "votre saisie");
    b.depenses.forEach(function (d) { moins(d.cle, "depense", d.nom, d.v, d.note); });
    total("reste", lg.origine === "manque" ? "Reste avant loyer" : "Reste à vivre", b.reste, "");

    var lo = 0, hi = 0;
    pas.forEach(function (p) { lo = Math.min(lo, p.de, p.a); hi = Math.max(hi, p.de, p.a); });
    var etendue = (hi - lo) || 1;

    var h = '<div class="bg-cascade" role="list" aria-label="Du salaire brut au reste à vivre, par mois">';
    pas.forEach(function (p) {
      var g = (Math.min(p.de, p.a) - lo) / etendue * 100, l = Math.abs(p.a - p.de) / etendue * 100;
      var neg = p.type === "total" && p.v < 0;
      h += '<div role="listitem" class="bg-pas bg-' + p.type + (p.cle === "reste" ? " bg-final" : "") + (neg ? " bg-neg" : "") +
        '" data-cle="' + p.cle + '" data-v="' + p.v.toFixed(2) + '">' +
        '<span class="bg-lib">' + esc(p.nom) + (p.note ? ' <i class="bg-etq">' + esc(p.note) + "</i>" : "") + "</span>" +
        '<b class="bg-mt">' + (p.signe ? p.signe + " " : "") + eur(p.type === "total" ? p.v : Math.abs(p.v)) + "</b>" +
        '<span class="bg-piste" aria-hidden="true"><i style="left:' + g.toFixed(2) + "%;width:" + Math.max(l, 0.6).toFixed(2) + '%"></i></span>' +
        "</div>";
    });
    return h + "</div>";
  }

  // ---------- Le résultat ----------

  function jauge(part) {
    // L'échelle va jusqu'à 60 % : au-delà la barre est pleine, le chiffre
    // écrit à côté reste exact.
    var l = Math.min(100, part / 0.6 * 100), tiers = (1 / 3) / 0.6 * 100;
    return '<div class="bg-jauge" aria-hidden="true"><i style="width:' + l.toFixed(1) + '%"></i>' +
      '<span class="bg-tiers" style="left:' + tiers.toFixed(2) + '%"><em>un tiers</em></span></div>';
  }

  function blocLoyer(sal, lg) {
    if (!(lg.v > 0) || !(sal.net > 0)) return "";
    var part = lg.v / sal.net, dessus = part > 1 / 3;
    var h = '<div class="bg-ratio' + (dessus ? " dessus" : "") + '" data-part="' + part.toFixed(4) + '">' +
      '<p class="bg-ratio-tete"><b>' + pct(part) + "</b> de votre net part dans le " +
      (etat.logement === "loge" ? "logement" : "loyer") + "</p>" + jauge(part) +
      '<p class="bg-ratio-texte">' + (dessus ? "Au-dessus du tiers. " : "Sous le tiers. ") +
      "Les bailleurs demandent souvent un loyer sous le tiers du revenu net : avec ce net, cela fait " +
      "<b>" + eur(sal.net / 3) + "</b> au plus.";
    // Le seuil du quart est celui de la carte « Subvention de loyer », lue
    // dans app/avantages.js avec sa source : il n'est pas réécrit ici.
    var sub = avantage("subvention-loyer"), src = sourceDe(sub);
    if (sub && etat.logement === "louer" && part > 0.25) {
      h += " Votre loyer dépasse le quart de votre net : la " +
        '<button type="button" class="bg-lien" data-aller="avantages">subvention de loyer</button> existe pour ce cas, ' +
        esc(sub.chiffre) + " " + esc(sub.sous) + ", sous conditions de revenu" +
        (src ? ' (<a href="' + esc(src.u) + '" target="_blank" rel="noopener">' + esc(src.t) + "</a>)" : "") + ".";
    }
    return h + "</p></div>";
  }

  function blocComparer(sal, lg, b) {
    var liste = comparees(), noms = kb.communes.map(function (c) { return c.nom; }).sort(function (a, z) { return a.localeCompare(z, "fr"); });
    // Dans chaque liste, « Ma sélection » d'abord, sous son titre.
    var ordre = window.SELECTION ? window.SELECTION.dAbord(noms, etat.commune) : { choisies: [], autres: noms.filter(function (n) { return n !== etat.commune; }) };
    var nSel = gardeesPubliees().length;
    var h = '<div class="bg-comp"><h3>Le même budget ailleurs</h3>' +
      '<p class="hint">Seul le loyer change : le loyer moyen annoncé de chaque commune remplace ' +
      (lg.origine === "saisi" ? "le vôtre" : lg.origine === "annonce" ? "celui de " + esc(etat.commune) : "le loyer manquant") +
      (nSel ? ". Proposées d'abord, " + (nSel > 1 ? "les communes de votre sélection" : "la commune de votre sélection") + " dont le loyer est publié" +
          (nSel < 3 ? ", puis les communes au profil le plus proche de " + esc(etat.commune) : "")
        : ". Proposées d'abord, les communes au profil le plus proche de " + esc(etat.commune) + " dont le loyer est publié") +
      '. Changez-les à volonté.</p><div class="bg-comp-grille">';
    liste.forEach(function (x, n) {
      var c = x.nom ? communeDe(x.nom) : null, pub = loyerPublie(c);
      h += '<div class="bg-comp-carte" data-comp-nom="' + esc(x.nom || "") + '">' +
        '<label class="bg-sr" for="bg-comp-' + n + '">Commune de comparaison ' + (n + 1) + "</label>" +
        '<select id="bg-comp-' + n + '" data-comp="' + n + '"><option value="">' + (x.nom ? "Proposition du site" : "Choisir une commune") + "</option>";
      var option = function (nom) {
        var p = loyerPublie(communeDe(nom));
        return '<option value="' + esc(nom) + '"' + (nom === x.nom ? " selected" : "") + ">" + esc(nom) +
          (p === null ? " (loyer non publié)" : "") + "</option>";
      };
      if (ordre.choisies.length) {
        h += '<optgroup label="Ma sélection">' + ordre.choisies.map(option).join("") + '</optgroup><optgroup label="Les autres communes">' +
          ordre.autres.map(option).join("") + "</optgroup>";
      } else h += ordre.autres.map(option).join("");
      h += "</select>";
      if (!c) {
        h += '<p class="bg-comp-vide">Choisissez une commune pour la comparer.</p>';
      } else if (pub === null) {
        h += '<p class="bg-comp-vide">Pas de loyer publié pour ' + esc(c.nom) + " : rien à comparer, et rien n'est estimé à la place.</p>";
      } else {
        var autre = budget(sal, pub), ecart = autre.reste - b.reste;
        h += '<dl><div><dt>Loyer moyen annoncé</dt><dd data-comp-loyer="' + pub + '">' + eur(pub) + "</dd></div>" +
          "<div><dt>Reste à vivre</dt><dd class=\"bg-comp-reste\" data-comp-reste=\"" + autre.reste.toFixed(2) + '">' + eur(autre.reste) + "</dd></div></dl>";
        if (lg.origine !== "manque") {
          h += '<p class="bg-ecart ' + (ecart > 0.5 ? "mieux" : ecart < -0.5 ? "moins" : "") + '">' +
            (Math.abs(ecart) <= 0.5 ? "Le même reste, à l'euro près"
              : eur(Math.abs(ecart)) + (ecart > 0 ? " de plus par mois" : " de moins par mois")) + "</p>";
        }
        if (x.auto) h += '<p class="bg-comp-note">' + (x.gardee ? "Dans votre sélection" : "Profil proche de " + esc(etat.commune)) + "</p>";
      }
      h += "</div>";
    });
    return h + "</div></div>";
  }

  // Les avantages qui touchent ce budget, avec le chiffre et la source de
  // leur carte. Rien n'est ajouté au calcul : ce sont des pistes à vérifier.
  function blocAvantages() {
    var ids = [];
    if (etat.logement === "louer") ids.push("subvention-loyer", "garantie-locative");
    if (etat.enfants > 0 || etat.mono || nombre(etat.lignes.garde) > 0) ids.push("allocations", "cheque-service");
    if (etat.mono) ids.push("cim");
    ids.push("transports", "vie-chere");
    var cartes = ids.map(avantage).filter(function (a) { return !!a; });
    if (!cartes.length) return "";
    var h = '<div class="bg-avantages"><h3>Ce qui peut alléger ce budget</h3><ul>';
    cartes.forEach(function (a) {
      var src = sourceDe(a);
      h += "<li><b>" + esc(a.titre) + "</b><span>" + esc(a.chiffre) + " " + esc(a.sous) + "</span>" +
        (src ? '<a href="' + esc(src.u) + '" target="_blank" rel="noopener">' + esc(src.t) + "</a>" : "") + "</li>";
    });
    return h + '</ul><p class="bg-actions"><button type="button" class="btn ghost petit" data-aller="avantages">Tous les avantages, et s\'il faut les demander</button></p></div>';
  }

  // Ce que la page imprimée doit dire à la place des champs : les saisies,
  // en clair. Caché à l'écran.
  function recapitulatif(lg) {
    var l = [["Commune", etat.commune || "non choisie"],
      ["Salaire brut mensuel", saisi(etat.brut1) ? eur(etat.brut1) + ", sur " + etat.mois + " mois" : "non renseigné"]];
    if (nombre(etat.brut2) > 0) l.push(["Salaire brut du conjoint", eur(etat.brut2)]);
    l.push(["Classe d'impôt", CLASSES.filter(function (c) { return c[0] === etat.classe; })[0][1] + (etat.mono ? ", crédit d'impôt monoparental" : "")]);
    l.push(["Logement", (etat.logement === "loge" ? "Déjà logé" : "Location d'un appartement") + ", " +
      (lg.origine === "annonce" ? "loyer moyen annoncé " + eur(lg.v) : lg.origine === "saisi" ? "montant saisi " + eur(lg.v) : "loyer non renseigné")]);
    return '<dl class="bg-imprime">' + l.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
  }

  // Avant toute saisie, un budget d'exemple montre ce que l'écran va donner.
  // Il passe par le même calcul, il est étiqueté sur son propre cadre, et rien
  // n'en entre dans l'état : personne ne doit le prendre pour le sien.
  var BRUT_EXEMPLE = 5000;
  function exemple() {
    var c = communeDe(etat.commune), r = calculer({ brut1: String(BRUT_EXEMPLE), commune: loyerPublie(c) === null ? "Luxembourg" : etat.commune });
    if (!r || !r.salaire || r.origineLoyer !== "annonce") return "";
    var l = [["brut", "Salaire brut inventé", r.brut, 0, r.brut, ""],
      ["retenue", "Cotisations et impôt", r.brut - r.net, r.net, r.brut, "- "],
      ["net", "Net sur la paie", r.net, 0, r.net, ""],
      ["loyer", "Loyer moyen annoncé à " + r.commune, r.loyer, r.net - r.loyer, r.net, "- "],
      ["reste", "Reste avant les autres dépenses", r.net - r.loyer, 0, r.net - r.loyer, ""]];
    return '<div class="bg-exemple"><p class="bg-exemple-tete"><b>Exemple</b> Ce n\'est pas votre budget : un salaire inventé, une seule paie, classe 1, règles de ' + r.annee + ".</p><dl>" +
      l.map(function (x) {
        var g = Math.max(0, x[3]) / r.brut * 100, w = Math.max(0.6, (x[4] - Math.max(0, x[3])) / r.brut * 100);
        return '<div class="ex-' + x[0] + '"><dt>' + esc(x[1]) + "</dt><dd>" + x[5] + eur(x[2]) + '<i aria-hidden="true"><span style="left:' + g.toFixed(1) + "%;width:" + w.toFixed(1) + '%"></span></i></dd></div>';
      }).join("") + "</dl></div>";
  }

  function resultat() {
    var z = $("#bg-resultat"), f = $("#bg-flottant");
    if (!z) return;
    var tout = assembler(), sal = tout ? tout.sal : null;
    if (!sal) {
      z.innerHTML = '<div class="card bg-vide"><h2>Ce qui reste en fin de mois</h2>' +
        "<p>Saisissez votre salaire brut mensuel : votre résultat remplace l'exemple ci-dessous.</p>" +
        exemple() + '<p class="bg-actions"><button type="button" class="btn petit" id="bg-saisir">Saisir mon salaire</button></p></div>';
      if (f) f.hidden = true;
      return;
    }
    var lg = tout.lg, b = tout.b, manque = lg.origine === "manque";
    // Le bloc de resultat n'est plus une zone vivante, il etait relu en entier
    // a chaque chiffre tape : seul le reste du mois est annonce.
    if (window.annoncer) window.annoncer((manque ? "Reste avant loyer : " : "Reste à vivre : ") + eur(b.reste) + " par mois, avec les règles de " + window.SIM.annee(), document.getElementById(PANEL));
    var h = '<div class="card bg-bilan">' + recapitulatif(lg);
    h += '<p class="bg-sur">' + (manque ? "Reste avant loyer, par mois" : "Reste à vivre, par mois") + "</p>" +
      '<p class="bg-grand' + (b.reste < 0 ? " neg" : "") + '" id="bg-reste" data-v="' + b.reste.toFixed(2) + '">' + eur(b.reste) + "</p>";
    h += '<p class="bg-phrase">' +
      (b.reste < 0 ? "<b>Il manque " + eur(-b.reste) + " par mois.</b> " : "") +
      "Sur un net de <b id=\"bg-net\" data-v=\"" + sal.net.toFixed(2) + '">' + eur(sal.net) + "</b> par mois" +
      (sal.mois === 13 ? ", hors treizième mois" : "") + ", pour un brut de " + eur(sal.brut) + ". " +
      (manque ? "Le loyer n'est pas compté : " + esc(etat.commune) + " n'a pas de loyer moyen publié, et vous n'en avez pas saisi."
        : lg.origine === "annonce" ? "Le loyer est le loyer moyen annoncé à " + esc(etat.commune) + ", pas le vôtre : saisissez-le dès que vous le connaissez."
        : "") + " " + window.SIM.mentionAnnee() + ".</p>";
    if (!b.depenses.length) {
      h += '<p class="bg-alerte">Aucune dépense du mois n\'est encore saisie : ce reste doit encore payer les courses, l\'énergie, les assurances et tout le reste. Remplissez les lignes pour le voir fondre à sa vraie taille.</p>';
    }
    h += cascade(sal, lg, b);
    h += '<p class="bg-cles" aria-hidden="true"><span class="k-total">Totaux</span><span class="k-retenue">Retenues sur la paie</span>' +
      '<span class="k-loyer">Loyer</span><span class="k-depense">Vos dépenses</span><span class="k-plus">Ce qui s\'ajoute</span></p>';
    if (sal.mois === 13) {
      h += '<p class="bg-note">Le treizième mois, ' + eur(sal.net) + " net une fois par an, n'est pas dans ce budget mensuel.</p>";
    }
    if (sal.deux && Math.abs(sal.soldeMois) >= 1) {
      h += '<p class="bg-note" id="bg-solde" data-v="' + sal.soldeMois.toFixed(2) + '"><b>Deux salaires imposés ensemble.</b> Les paies retiennent ' +
        (sal.soldeMois > 0 ? "moins" : "plus") + " que l'impôt réellement dû : la déclaration commune " +
        (sal.soldeMois > 0 ? "réclamera" : "rendra") + " environ " + eur(Math.abs(sal.soldeMois) * 12) + " l'année suivante, soit " +
        eur(Math.abs(sal.soldeMois)) + " par mois " + (sal.soldeMois > 0 ? "à mettre de côté" : "en plus") + ". Reste à vivre une fois cet écart réglé : <b>" +
        eur(b.reste - sal.soldeMois) + "</b>.</p>";
    }
    h += blocLoyer(sal, lg);
    h += '<p class="bg-actions">' +
      '<button type="button" class="btn ghost petit" id="bg-vers-sim">Détail du calcul du net</button>' +
      '<button type="button" class="btn ghost petit" data-aller="trouver">Trouver ma commune</button>' +
      '<button type="button" class="btn ghost petit" id="bg-imprimer">Imprimer ce budget</button></p>';
    h += "</div>";
    h += '<div class="card">' + blocComparer(sal, lg, b) + "</div>";
    var av = blocAvantages();
    if (av) h += '<div class="card">' + av + "</div>";
    z.innerHTML = h;
    if (f) {
      f.hidden = false;
      f.innerHTML = "<span>" + (manque ? "Reste avant loyer" : "Reste à vivre") + '</span><b class="' + (b.reste < 0 ? "neg" : "") + '">' + eur(b.reste) +
        '</b><button type="button" class="bg-voir" id="bg-voir" aria-label="Voir le détail du budget">Détail</button>';
    }
  }

  // ---------- Le formulaire ----------

  function champ(id, lib, valeur, extra) {
    return '<div><label for="' + id + '">' + lib + '</label><input type="number" inputmode="decimal" id="' + id + '" min="0" step="' +
      (extra && extra.pas || 50) + '" value="' + esc(valeur) + '"' + (extra && extra.vide ? ' placeholder="' + esc(extra.vide) + '"' : "") +
      (extra && extra.aide ? ' aria-describedby="' + id + '-aide"' : "") + ">" +
      (extra && extra.aide ? '<p class="aide-champ" id="' + id + '-aide">' + extra.aide + "</p>" : "") + "</div>";
  }

  // ---------- Ce que le simulateur a déjà ----------

  // Le salaire que la personne a tapé dans le simulateur, ramené au mois. Lu
  // dans ses champs, comme versSimulateur() y écrit. Le brut d'origine n'est
  // le salaire de personne : tant qu'il n'a pas changé, il n'y a rien à
  // proposer. C'est le test que fait aussi la carte de Mon dossier.
  function saisieSimulateur() {
    var b = document.getElementById("s-brut"), b2 = document.getElementById("s-brut2"),
        cl = document.getElementById("s-classe"), m = document.getElementById("s-mois"), mono = document.getElementById("s-monoparental");
    if (!b || !cl || !m || b.value === b.defaultValue || !(nombre(b.value) > 0)) return null;
    var mois = Number(m.value) === 13 ? 13 : 12;
    // Au centime : c'est ce qui rend, une fois remultiplié, le même brut annuel.
    function auMois(v) { return Math.round(nombre(v) / mois * 100) / 100; }
    function coche(id) { var e = document.getElementById(id); return !!(e && e.checked); }
    return { an1: nombre(b.value), an2: b2 ? nombre(b2.value) : 0,
             brut1: auMois(b.value), brut2: b2 && nombre(b2.value) > 0 ? auMois(b2.value) : 0,
             classe: cl.value, mois: mois, mono: !!(mono && mono.checked),
             // Deux options du simulateur que ce budget n'a pas : le net y sera
             // différent, autant le dire avant.
             impatrie: coche("s-impatrie"), sansForfaits: !coche("s-forfaits") };
  }

  // Une ligne et un bouton, seulement quand il n'y a aucun salaire ici. Rien
  // n'est écrit tant que la personne n'a pas cliqué.
  function reprise() {
    if (nombre(etat.brut1) > 0 || nombre(etat.brut2) > 0) return "";
    var s = saisieSimulateur();
    if (!s) return "";
    var cl = CLASSES.filter(function (c) { return c[0] === s.classe; })[0];
    return '<div class="bg-reprise"><p>Dans le simulateur, vous avez saisi <b>' + eur(s.an1) + " brut par an</b>, soit " + eur(s.brut1) + " par mois" +
      (s.brut2 ? ", et " + eur(s.an2) + " pour le conjoint" : "") + " (" + (cl ? cl[1].toLowerCase() + ", " : "") + s.mois + " mois)." +
      (s.impatrie || s.sansForfaits ? " Le net sera différent ici : ce budget compte toujours les forfaits, jamais le régime des impatriés." : "") +
      '</p><button type="button" class="btn ghost petit" id="bg-reprendre">Reprendre ce salaire ici</button></div>';
  }

  function majReprise() {
    var z = $("#bg-reprise");
    if (!z) return;
    var h = reprise();
    // Réécrite seulement si elle change : le bouton peut avoir le focus.
    if (z.getAttribute("data-dit") !== h) { z.innerHTML = h; z.setAttribute("data-dit", h); }
  }

  function reprendreSimulateur() {
    var s = saisieSimulateur();
    if (!s) return;
    etat.brut1 = String(s.brut1); etat.brut2 = s.brut2 ? String(s.brut2) : "";
    if (CLASSES.some(function (c) { return c[0] === s.classe; })) etat.classe = s.classe;
    etat.mois = s.mois; etat.mono = s.mono;
    garder(); redessinerFormulaire(); resultat();
    var b = $("#bg-brut1");
    if (b) b.focus();
  }

  // Le même brut, à l'année : le simulateur demande l'autre.
  function direAlAnnee(v) {
    var mois = etat.mois === 13 ? 13 : 12;
    return nombre(v) > 0 ? "Par mois. Soit " + eur(nombre(v) * mois) + " par an, sur " + mois + " mois." : "Le montant d'un mois.";
  }

  // Le texte sous le champ du loyer : il dépend de la commune et de ce qui est
  // saisi. Réécrit seul, sans toucher au champ, pour garder le curseur.
  function aideLoyer() {
    var c = communeDe(etat.commune), pub = loyerPublie(c), ind = indicateurLoyer();
    if (etat.logement === "loge") {
      return '<p class="aide-champ">Votre loyer réel, charges à part, ou votre mensualité de prêt. Laissez vide si le logement ne vous coûte rien.</p>';
    }
    if (pub === null) {
      return '<div class="bg-manque"><b>Pas de loyer publié pour ' + esc(etat.commune || "cette commune") + ".</b> " +
        "L'Observatoire de l'Habitat ne donne un loyer moyen que pour " + publiees() + ", celles où les annonces sont assez nombreuses. " +
        "Aucun chiffre n'est estimé à sa place : saisissez le loyer que vous visez. D'ici là, le résultat s'arrête avant le loyer.</div>";
    }
    if (saisi(etat.loyer)) {
      return '<p class="aide-champ">Votre loyer remplace la moyenne annoncée à ' + esc(etat.commune) + ", " + eur(pub) + ". " +
        '<button type="button" class="bg-lien" id="bg-loyer-raz">Revenir à la moyenne annoncée</button></p>';
    }
    return '<p class="aide-champ"><b>Sans saisie, le calcul prend ' + eur(pub) + "</b>, le loyer moyen annoncé d'un appartement à " + esc(etat.commune) +
      ", hors charges (" + esc(ind.source) + "). Ce sont des loyers d'annonces, donc au-dessus des loyers signés, et une moyenne dépend de la taille " +
      "des logements proposés : là où l'on loue surtout des studios, elle paraît basse.</p>";
  }

  function aideAllocations() {
    var al = allocations(), a = avantage("allocations"), m = montantDe(a), src = sourceDe(a);
    if (m === null) return "";
    return '<p class="aide-champ">' + (al ? "<b>+ " + eur(al.v) + " par mois</b> : " : "") +
      m.toLocaleString("fr-FR", { minimumFractionDigits: 2 }) + " € par enfant et par mois, montant de base de " + window.SIM.annee() + " sans les majorations d'âge" +
      (src ? ' (<a href="' + esc(src.u) + '" target="_blank" rel="noopener">' + esc(src.t) + "</a>, relevé le " + esc(a.verifie) + ")" : "") +
      ". Il se demande, il n'arrive pas tout seul.</p>";
  }

  function aideSalaire() {
    var deux = nombre(etat.brut1) > 0 && nombre(etat.brut2) > 0, t = window.SIM && window.SIM.tauxFicheAdditionnelle;
    if (!deux) return "";
    return '<p class="aide-champ bg-aide-large">Deux salaires imposés ensemble, calculés comme dans le simulateur, onglet « À deux salaires » : ' +
      "le plus élevé au barème, le second au taux fixe de sa fiche additionnelle" + (t && t[etat.classe] ? ", " + Math.round(t[etat.classe] * 100) + " % dans cette classe" : "") +
      ". Un couple non marié ne s'impose pas ensemble : laissez ce champ vide et portez le net de l'autre dans « Autres revenus nets ».</p>";
  }

  // La liste où l'on tape un nom de commune. Celles de la sélection viennent
  // en tête, étiquetées : une liste de saisie n'a pas de titres de groupe.
  function listeCommunes() {
    var noms = kb.communes.map(function (x) { return x.nom; }).sort(function (a, z) { return a.localeCompare(z, "fr"); });
    var d = window.SELECTION ? window.SELECTION.dAbord(noms) : { choisies: [], autres: noms };
    function loyer(n) { return loyerPublie(communeDe(n)) === null ? "loyer non publié" : "loyer publié"; }
    return '<datalist id="bg-communes">' +
      d.choisies.map(function (n) { return '<option value="' + esc(n) + '" label="Ma sélection, ' + loyer(n) + '">Ma sélection, ' + loyer(n) + "</option>"; }).join("") +
      d.autres.map(function (n) { return '<option value="' + esc(n) + '">' + loyer(n) + "</option>"; }).join("") + "</datalist>";
  }

  function formulaire() {
    var c = communeDe(etat.commune);
    var h = '<div class="card bg-form">';

    h += "<h2>Votre salaire</h2>";
    h += '<div id="bg-reprise">' + reprise() + "</div>";
    h += '<div class="bg-champs deux">' +
      champ("bg-brut1", "Brut mensuel, en euros", etat.brut1, { pas: 100, vide: "Votre brut", aide: direAlAnnee(etat.brut1) }) +
      champ("bg-brut2", "Brut mensuel du conjoint", etat.brut2, { pas: 100, vide: "Vide si une seule paie", aide: direAlAnnee(etat.brut2) }) +
      '<div><label for="bg-classe">Classe d\'impôt</label><select id="bg-classe">' +
      CLASSES.map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === etat.classe ? " selected" : "") + ">" + k[1] + "</option>"; }).join("") +
      '</select><p class="aide-champ">Un doute ? <button type="button" class="bg-lien" id="bg-vers-classe">Ma classe d\'impôt</button></p></div>' +
      '<div><label for="bg-mois">Payé sur</label><select id="bg-mois"><option value="12"' + (etat.mois === 12 ? " selected" : "") +
      '>12 mois</option><option value="13"' + (etat.mois === 13 ? " selected" : "") + ">13 mois</option></select></div></div>";
    h += '<label class="bg-coche" id="bg-mono-ligne"' + (nombre(etat.brut1) > 0 && nombre(etat.brut2) > 0 ? " hidden" : "") + '><input type="checkbox" id="bg-mono"' + (etat.mono ? " checked" : "") +
      "><span>Parent seul avec enfant à charge, crédit d'impôt monoparental</span></label>";
    h += '<div id="bg-aide-salaire">' + aideSalaire() + "</div>";

    h += "<h2>Votre logement</h2>";
    h += '<div><label for="bg-commune">Commune</label>' +
      '<input type="text" id="bg-commune" list="bg-communes" autocomplete="off" spellcheck="false" value="' + esc(etat.commune) + '" placeholder="Tapez les premières lettres">' +
      listeCommunes() +
      '<p class="aide-champ" id="bg-commune-aide">' + (c ? esc(canton(c.canton)) + ". " : "") + "Les cent communes du pays : effacez le nom et tapez quelques lettres pour chercher.</p></div>";
    h += '<div class="bg-segments" role="radiogroup" aria-label="Votre logement">' +
      [["louer", "Je loue un appartement"], ["loge", "Je suis déjà logé"]].map(function (x) {
        return '<button type="button" role="radio" aria-checked="' + (etat.logement === x[0]) + '" class="' + (etat.logement === x[0] ? "actif" : "") +
          '" data-logement="' + x[0] + '">' + x[1] + "</button>";
      }).join("") + "</div>";
    h += '<div class="bg-loyer"><label for="bg-loyer">' + (etat.logement === "loge" ? "Loyer ou mensualité de prêt, par mois" : "Votre loyer mensuel, hors charges") + "</label>" +
      '<input type="number" inputmode="decimal" id="bg-loyer" min="0" step="50" value="' + esc(etat.loyer) + '" placeholder="' +
      (etat.logement === "louer" && loyerPublie(c) !== null ? "Moyenne annoncée : " + Math.round(loyerPublie(c)).toLocaleString("fr-FR") : "Votre montant") + '">' +
      '<div id="bg-loyer-aide">' + aideLoyer() + "</div></div>";

    h += "<h2>Ce qui s'ajoute</h2>";
    h += '<div class="bg-champs deux">' +
      (montantDe(avantage("allocations")) !== null
        ? '<div><label for="bg-enfants">Enfants ouvrant droit aux allocations</label><input type="number" inputmode="numeric" id="bg-enfants" min="0" max="12" step="1" value="' +
          (etat.enfants || "") + '" placeholder="0"></div>' : "") +
      champ("bg-revenus", "Autres revenus nets, par mois", etat.revenus, { vide: "Vide si aucun" }) + "</div>" +
      '<div id="bg-aide-alloc">' + aideAllocations() + "</div>";

    h += "<h2>Vos dépenses du mois</h2>";
    h += '<p class="aide-champ bg-intro">Vos montants, pas les nôtres : les lignes partent vides, parce qu\'aucune moyenne officielle ne dit ce que <em>vous</em> dépensez. Une ligne vide ne compte pas.</p>';
    h += '<div class="bg-lignes">';
    LIGNES.forEach(function (l) {
      var x = valeurLigne(l), src = x && x.source ? sourceDe(x.source) : null;
      h += '<div class="bg-ligne"><label for="bg-l-' + l.id + '"><b>' + esc(l.nom) + "</b>" +
        (l.aide ? "<i>" + esc(l.aide) + "</i>" : "") +
        (x && x.source ? '<i class="bg-source" data-source="' + l.id + '">' + esc(x.source.chiffre + " : " + x.source.sous) +
          (src ? ', <a href="' + esc(src.u) + '" target="_blank" rel="noopener">' + esc(src.t) + "</a>" : "") + ", relevé le " + esc(x.source.verifie) + "</i>" : "") +
        "</label>" +
        '<span class="bg-euro"><input type="number" inputmode="decimal" id="bg-l-' + l.id + '" data-ligne="' + l.id + '" min="0" step="10" value="' +
        (x && x.source ? x.v : esc(etat.lignes[l.id] === undefined ? "" : etat.lignes[l.id])) + '" placeholder="0" aria-label="' + esc(l.nom) + ', en euros par mois"><em>€</em></span></div>';
    });
    h += "</div>";
    h += '<p class="bg-actions"><button type="button" class="chip" id="bg-raz">Tout effacer</button></p>';
    return h + "</div>";
  }

  function ecrire() {
    var p = document.getElementById(PANEL), ind = indicateurLoyer();
    if (!p) return;
    p.innerHTML =
      "<h1>" + TITRE + "</h1>" +
      '<p class="lead">Votre salaire brut, votre commune : voyez ce qui reste en fin de mois.</p>' +
      '<div data-annee="choix"></div>' +
      '<div data-sel-barre="budget" hidden></div>' +
      '<div class="bg-corps"><div class="bg-gauche"><div id="bg-form">' + formulaire() + "</div>" +
      '<div class="bg-flottant" id="bg-flottant" hidden></div></div><div id="bg-resultat"></div></div>' +
      '<div class="notice small bg-methode"><strong>D\'où vient chaque chiffre.</strong>' +
      "<ul><li><b>Calculé sur des barèmes officiels :</b> les cotisations, l'impôt et les crédits d'impôt, donc le net, avec le même calcul que le simulateur. " +
      "Barème de l'impôt et paramètres sociaux de l'année choisie en haut de page, forfaits pour frais et dépenses spéciales, sans le régime des impatriés. " +
      "C'est la retenue à la source sur ce salaire, un ordre de grandeur et non une fiche de paie.</li>" +
      "<li><b>Une moyenne d'annonces :</b> le loyer proposé, quand vous n'en saisissez pas. " + esc(ind.source) +
      ". Des loyers demandés, hors charges, au-dessus des loyers signés, et tirés vers le bas là où l'on loue surtout de petits logements. Publié pour " + publiees() + ", jamais estimé pour les autres.</li>" +
      "<li><b>Repris d'une source officielle :</b> les transports publics à 0 € et l'allocation familiale de base, tels que les donne la rubrique « Économies et avantages fiscaux », avec leur lien.</li>" +
      "<li><b>Votre saisie :</b> tout le reste. Aucune dépense courante n'est estimée à votre place.</li></ul></div>" +
      '<p class="hint">Sources des communes : ' + esc((kb.meta.sources || []).slice(1).join(" · ")) + ". Base construite le " +
      esc(String(kb.meta.construit || "").split("-").reverse().join("/")) + ". Vos montants restent dans ce navigateur, rien n'est envoyé.</p>";
    if (window.SELECTION) window.SELECTION.poser();
    if (window.ANNEE) window.ANNEE.poser(p);
    resultat();
  }

  function redessinerFormulaire() {
    var f = $("#bg-form");
    if (f) f.innerHTML = formulaire();
  }

  // Les textes qui suivent la saisie, sans redessiner les champs.
  function majAides() {
    var a = $("#bg-loyer-aide"); if (a) a.innerHTML = aideLoyer();
    var b = $("#bg-aide-alloc"); if (b) b.innerHTML = aideAllocations();
    var s = $("#bg-aide-salaire"); if (s) s.innerHTML = aideSalaire();
    ["brut1", "brut2"].forEach(function (k) { var z = $("#bg-" + k + "-aide"); if (z) z.textContent = direAlAnnee(etat[k]); });
    majReprise();
    var m = $("#bg-mono-ligne"); if (m) m.hidden = nombre(etat.brut1) > 0 && nombre(etat.brut2) > 0;
  }

  function aller(panneau) {
    var b = document.getElementById("tab-" + panneau);
    if (b) b.click(); else window.location.hash = "#" + panneau;
  }

  // Ouvre le simulateur sur les mêmes montants. Il n'existe pas d'état commun
  // aux deux onglets : on écrit dans ses champs, comme le ferait la personne,
  // et il recalcule et garde lui-même ce qu'il reçoit.
  function versSimulateur() {
    var mois = etat.mois === 13 ? 13 : 12;
    var valeurs = { "s-brut": Math.round(nombre(etat.brut1) * mois), "s-brut2": Math.round(nombre(etat.brut2) * mois),
                    "s-classe": etat.classe, "s-mois": String(mois) };
    var cases = { "s-impatrie": false, "s-forfaits": true, "s-monoparental": !!etat.mono };
    var dernier = null;
    Object.keys(valeurs).forEach(function (id) { var e = document.getElementById(id); if (e) { e.value = valeurs[id]; dernier = e; } });
    Object.keys(cases).forEach(function (id) { var e = document.getElementById(id); if (e) { e.checked = cases[id]; dernier = e; } });
    if (dernier) {
      var ev;
      try { ev = new Event("input", { bubbles: true }); } catch (err) { ev = document.createEvent("Event"); ev.initEvent("input", true, true); }
      dernier.dispatchEvent(ev);
    }
    aller("simulateur");
  }

  function brancher() {
    var p = document.getElementById(PANEL);
    p.addEventListener("click", function (e) {
      var t = e.target.closest("button");
      if (!t || !p.contains(t)) return;
      if (t.dataset.logement) {
        etat.logement = t.dataset.logement; garder(); redessinerFormulaire(); resultat();
        var again = p.querySelector('[data-logement="' + etat.logement + '"]');
        if (again) again.focus();
        return;
      }
      if (t.id === "bg-loyer-raz") {
        etat.loyer = ""; garder();
        var champLoyer = $("#bg-loyer"); if (champLoyer) champLoyer.value = "";
        majAides(); resultat(); return;
      }
      if (t.id === "bg-raz") {
        try { localStorage.removeItem(STOCKAGE); } catch (err) { /* rien à effacer */ }
        etat = origine(); redessinerFormulaire(); resultat(); return;
      }
      if (t.id === "bg-reprendre") { reprendreSimulateur(); return; }
      if (t.id === "bg-vers-sim") { versSimulateur(); return; }
      if (t.id === "bg-vers-classe") {
        aller("simulateur");
        var onglet = document.querySelector('#sim-tabs [data-sim="classe"]');
        if (onglet) onglet.click();
        return;
      }
      if (t.id === "bg-saisir") { var premier = $("#bg-brut1"); if (premier) premier.focus(); return; }
      if (t.id === "bg-imprimer") { window.print(); return; }
      if (t.id === "bg-voir") {
        var r = $("#bg-resultat");
        if (r && r.scrollIntoView) r.scrollIntoView({ block: "start", behavior: "smooth" });
        return;
      }
      if (t.dataset.aller) { aller(t.dataset.aller); return; }
    });

    p.addEventListener("input", function (e) {
      var t = e.target, v = t.value;
      if (t.id === "bg-brut1") etat.brut1 = v;
      else if (t.id === "bg-brut2") etat.brut2 = v;
      else if (t.id === "bg-loyer") etat.loyer = v;
      else if (t.id === "bg-revenus") etat.revenus = v;
      else if (t.id === "bg-enfants") etat.enfants = Math.max(0, Math.min(12, Math.floor(Number(v)) || 0));
      else if (t.dataset && t.dataset.ligne) {
        // Une ligne préremplie que l'on vide redevient « non renseignée », et
        // sa mention de source s'efface dès que le chiffre n'est plus celui
        // de la source.
        etat.lignes[t.dataset.ligne] = v;
        var src = p.querySelector('[data-source="' + t.dataset.ligne + '"]');
        if (src) src.hidden = true;
      } else if (t.id === "bg-commune") {
        // Le nom n'est retenu que s'il est celui d'une commune : pendant la
        // frappe, le budget reste sur la précédente.
        var c = trouverCommune(v);
        if (!c || c.nom === etat.commune) return;
        etat.commune = c.nom; etat.comparer = [null, null, null];
        var aide = $("#bg-commune-aide");
        if (aide) aide.textContent = canton(c.canton) + ". Les cent communes du pays : effacez le nom et tapez quelques lettres pour chercher.";
        var champLoyer = $("#bg-loyer");
        if (champLoyer) champLoyer.placeholder = etat.logement === "louer" && loyerPublie(c) !== null
          ? "Moyenne annoncée : " + Math.round(loyerPublie(c)).toLocaleString("fr-FR") : "Votre montant";
      } else return;
      garder(); majAides(); resultat();
    });

    p.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "bg-classe") etat.classe = t.value;
      else if (t.id === "bg-mois") etat.mois = Number(t.value) === 13 ? 13 : 12;
      else if (t.id === "bg-mono") etat.mono = t.checked;
      else if (t.dataset && t.dataset.comp !== undefined) etat.comparer[Number(t.dataset.comp)] = t.value || null;
      else if (t.id === "bg-commune") {
        // Un nom qui n'est pas une commune : on remet celui qui est retenu,
        // plutôt que de laisser à l'écran un texte que le calcul ignore.
        var c = trouverCommune(t.value);
        t.value = c ? c.nom : etat.commune;
        return;
      } else return;
      garder(); majAides(); resultat();
      if (t.dataset && t.dataset.comp !== undefined) {
        var again = document.getElementById("bg-comp-" + t.dataset.comp);
        if (again) again.focus();
      }
    });

    // La sélection a changé, ici ou dans un autre onglet : la liste de saisie
    // la met en tête, et « Le même budget ailleurs » la propose d'abord. Un
    // choix fait à la main dans une des trois listes n'est pas touché.
    if (window.SELECTION) window.SELECTION.surChangement(function () {
      var d = document.getElementById("bg-communes");
      if (d) d.outerHTML = listeCommunes();
      resultat();
    });

    // Le champ de la commune porte déjà un nom : sans sélection à l'entrée, la
    // liste ne proposerait que lui.
    p.addEventListener("focusin", function (e) {
      if (e.target.id === "bg-commune" && e.target.select) e.target.select();
    });
  }

  function style() {
    if (document.getElementById("bg-style")) return;
    var s = document.createElement("style");
    s.id = "bg-style";
    s.textContent = [
      // Les rôles de couleur de la cascade, tous pris dans les variables du thème : le sombre suit sans une règle de plus.
      "#panel-budget{--bg-total:var(--accent);--bg-brut:var(--muted);--bg-retenue:var(--accent-3);--bg-loyer:var(--accent-2);--bg-depense:color-mix(in srgb,var(--accent-2) 52%,var(--surface));--bg-plus:var(--ok)}",
      ".bg-corps{display:grid;grid-template-columns:minmax(0,470px) minmax(0,1fr);gap:28px;align-items:start}",
      ".bg-gauche{min-width:0}#bg-resultat{display:grid;gap:18px;min-width:0}",
      ".bg-form h2{font-size:21px;margin:0 0 14px}",
      ".bg-form h2:not(:first-child){margin-top:28px;padding-top:24px;border-top:1px solid var(--border)}",
      ".bg-champs{display:grid;gap:18px}.bg-champs.deux{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}",
      ".bg-form input[type=number],.bg-form input[type=text],.bg-form select{width:100%;min-height:44px}",
      ".bg-reprise{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:0 0 18px;padding:14px 16px;border:1px solid var(--border-fort);border-radius:12px;background:var(--accent-soft)}",
      ".bg-reprise p{flex:1 1 240px;margin:0;font-size:14px;line-height:1.5;color:var(--text-2)}.bg-reprise .btn{flex:none}",
      ".bg-coche{display:flex;align-items:center;gap:10px;min-height:44px;margin:12px 0 0;font-size:14px;line-height:1.4;cursor:pointer;text-transform:none;letter-spacing:0;color:var(--text-2);font-weight:400}",
      ".bg-coche input{width:18px;height:18px;flex:none;margin:0;padding:0;accent-color:var(--accent)}",
      ".bg-aide-large{margin-top:10px}",
      ".bg-lien{display:inline;padding:0;border:0;background:none;color:var(--accent);font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}",
      ".bg-segments{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin:18px 0;border:1px solid var(--border-fort);border-radius:12px;background:var(--surface)}",
      ".bg-segments button{min-height:50px;padding:8px 10px;border:0;background:none;color:var(--text-2);font:inherit;font-size:14px;line-height:1.3;cursor:pointer;border-radius:11px 0 0 11px}",
      ".bg-segments button+button{border-left:1px solid var(--border-fort);border-radius:0 11px 11px 0}",
      ".bg-segments button:hover{background:var(--surface-2)}",
      ".bg-segments button.actif{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--accent)}",
      ".bg-manque{margin:10px 0 0;padding:12px 14px;border:1px solid color-mix(in srgb,var(--warn) 40%,var(--border));border-left:3px solid var(--warn);border-radius:10px;background:var(--warn-soft);font-size:13.5px;line-height:1.5;color:var(--text-2)}",
      ".bg-manque b{color:var(--text)}",
      ".bg-intro{margin:0 0 6px}",
      ".bg-ligne{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-top:1px solid var(--border)}",
      ".bg-ligne label{flex:1;min-width:0;margin:0;text-transform:none;letter-spacing:0;font-weight:400;cursor:pointer}",
      ".bg-ligne label b{display:block;font-size:14.5px;line-height:1.35;font-weight:600;color:var(--text)}",
      ".bg-ligne label i{display:block;font-style:normal;font-size:12.5px;line-height:1.4;color:var(--muted);margin-top:2px}",
      ".bg-ligne label i.bg-source{color:var(--ok)}.bg-ligne label i.bg-source a{color:inherit}",
      ".bg-euro{position:relative;flex:none;width:132px}.bg-euro input{padding-right:30px;text-align:right;font-variant-numeric:tabular-nums}",
      ".bg-euro em{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-style:normal;color:var(--muted);pointer-events:none}",
      ".bg-actions{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}",
      ".bg-vide .bg-actions{margin-top:16px}",
      "#panel-budget .bg-actions .btn,#panel-budget .bg-actions .chip{min-height:44px}",
      // Le résultat.
      ".bg-vide h2{margin:0 0 8px;font-size:26px}.bg-vide p{margin:0;color:var(--muted)}",
      // L'exemple : cadre en pointillé et chiffres au corps du texte, pour ne jamais ressembler au vrai résultat.
      ".bg-exemple{margin-top:20px;padding:16px 18px 8px;border:1.5px dashed var(--border-fort);border-radius:var(--r-s);background:var(--surface-2)}",
      ".bg-vide .bg-exemple-tete{font-size:13.5px;line-height:1.5;color:var(--text-2)}.bg-exemple-tete b{display:inline-block;margin-right:6px;padding:2px 9px;border-radius:999px;background:var(--warn-soft);color:var(--warn);font-size:12px;font-weight:650;border:1px solid color-mix(in srgb,var(--warn) 34%,var(--border))}",
      ".bg-exemple dl{margin:8px 0 0}.bg-exemple dl div{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;padding:9px 0 21px;border-top:1px solid var(--border)}.bg-exemple dl div:first-child{border-top:0}",
      ".bg-exemple dt{font-size:14px;line-height:1.35;color:var(--text-2)}.bg-exemple dd{margin:0;font-size:14.5px;font-weight:600;color:var(--text-2);font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".bg-exemple dl i{position:absolute;left:0;right:0;bottom:9px;height:7px;border-radius:4px;background:var(--surface)}.bg-exemple dl i span{position:absolute;top:0;bottom:0;border-radius:4px;background:var(--bg-brut);opacity:.75}",
      ".bg-exemple .ex-retenue i span{background:var(--bg-retenue)}.bg-exemple .ex-net i span,.bg-exemple .ex-reste i span{background:var(--bg-total)}.bg-exemple .ex-loyer i span{background:var(--bg-loyer)}.bg-exemple .ex-reste dt,.bg-exemple .ex-reste dd{font-weight:600;color:var(--text)}",
      ".bg-sur{margin:0;font-size:var(--micro);text-transform:uppercase;letter-spacing:1px;font-weight:600;color:var(--muted)}",
      ".bg-grand{margin:6px 0 0;font-family:var(--serif);font-size:74px;line-height:1;color:var(--accent);font-variant-numeric:tabular-nums;letter-spacing:-.5px}",
      ".bg-grand.neg{color:var(--warn)}",
      ".bg-phrase{margin:14px 0 0;font-size:15px;line-height:1.55;color:var(--text-2);max-width:62ch}",
      ".bg-alerte{margin:14px 0 0;padding:11px 14px;border-radius:10px;background:var(--warn-soft);border:1px solid color-mix(in srgb,var(--warn) 34%,var(--border));font-size:13.5px;line-height:1.5;color:var(--text-2)}",
      ".bg-note{margin:12px 0 0;font-size:13.5px;line-height:1.55;color:var(--text-2)}",
      // La cascade : libellé, piste, montant. La piste a la même largeur sur toutes les lignes, sinon les barres ne se comparent plus.
      ".bg-cascade{display:grid;margin:24px 0 0;border-top:1px solid var(--border)}",
      ".bg-pas{display:grid;grid-template-columns:minmax(0,210px) minmax(0,1fr) 92px;align-items:center;gap:14px;padding:9px 0;border-bottom:1px solid var(--border);min-height:44px}",
      ".bg-lib{font-size:14px;line-height:1.35;color:var(--text-2);min-width:0}",
      ".bg-etq{display:block;font-style:normal;font-size:11.5px;line-height:1.3;color:var(--muted)}",
      ".bg-mt{grid-column:3;grid-row:1;text-align:right;font-size:14.5px;font-weight:600;color:var(--text);font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".bg-piste{grid-column:2;grid-row:1;position:relative;height:14px;border-radius:4px;background:var(--surface-2)}",
      ".bg-piste i{position:absolute;top:0;bottom:0;border-radius:4px;background:var(--bg-depense);min-width:3px}",
      ".bg-total .bg-piste i{background:var(--bg-total)}.bg-pas[data-cle=brut] .bg-piste i{background:var(--bg-brut)}",
      ".bg-retenue .bg-piste i{background:var(--bg-retenue)}.bg-loyer .bg-piste i{background:var(--bg-loyer)}.bg-plus .bg-piste i{background:var(--bg-plus)}",
      ".bg-total .bg-lib{font-weight:600;color:var(--text)}",
      ".bg-pas[data-cle=net]{background:color-mix(in srgb,var(--accent-soft) 55%,transparent)}",
      ".bg-final{border-bottom:0;padding-top:13px}.bg-final .bg-lib{font-size:15.5px}.bg-final .bg-mt{font-size:18px;color:var(--accent)}.bg-final .bg-piste{height:20px}",
      ".bg-neg .bg-piste i{background:var(--warn)}.bg-final.bg-neg .bg-mt{color:var(--warn)}",
      ".bg-cles{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 0;font-size:12px;line-height:1.5;color:var(--muted)}",
      ".bg-cles span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.bg-cles span::before{content:\"\";width:12px;height:12px;border-radius:3px;background:var(--bg-depense)}",
      ".bg-cles .k-total::before{background:var(--bg-total)}.bg-cles .k-retenue::before{background:var(--bg-retenue)}.bg-cles .k-loyer::before{background:var(--bg-loyer)}.bg-cles .k-plus::before{background:var(--bg-plus)}",
      // Le loyer face au tiers du net.
      ".bg-ratio{margin:24px 0 0;padding:18px 20px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface-2)}",
      ".bg-ratio-tete{margin:0;font-size:15px;color:var(--text-2)}.bg-ratio-tete b{font-family:var(--serif);font-size:30px;font-weight:400;line-height:1;color:var(--text);margin-right:4px;font-variant-numeric:tabular-nums}",
      ".bg-jauge{position:relative;height:12px;margin:14px 0 30px;border-radius:6px;background:var(--surface);border:1px solid var(--border-fort)}",
      ".bg-jauge i{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:var(--accent)}",
      ".bg-ratio.dessus .bg-jauge i{background:var(--warn)}",
      ".bg-tiers{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--text)}",
      ".bg-tiers em{position:absolute;top:calc(100% + 3px);left:50%;transform:translateX(-50%);font-style:normal;font-size:11.5px;line-height:1.2;color:var(--text-2);white-space:nowrap}",
      ".bg-ratio-texte{margin:0;font-size:13.5px;line-height:1.55;color:var(--text-2)}",
      // La comparaison.
      ".bg-comp h3,.bg-avantages h3{margin:0 0 6px;font-size:19px}.bg-comp .hint{margin:0 0 16px;font-size:13.5px}",
      ".bg-comp-grille{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
      ".bg-comp-carte{min-width:0;padding:14px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface-2)}",
      ".bg-comp-carte select{width:100%;min-height:44px;font-weight:600}",
      ".bg-comp-carte dl{margin:12px 0 0;display:grid;gap:8px}.bg-comp-carte dl div{display:flex;justify-content:space-between;align-items:baseline;gap:10px}",
      ".bg-comp-carte dt{font-size:12.5px;line-height:1.3;color:var(--muted)}.bg-comp-carte dd{margin:0;font-size:14.5px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".bg-comp-carte dd.bg-comp-reste{font-family:var(--serif);font-size:25px;font-weight:400;line-height:1}",
      ".bg-ecart{margin:10px 0 0;padding-top:10px;border-top:1px solid var(--border);font-size:13.5px;font-weight:600;color:var(--text-2)}",
      ".bg-ecart.mieux{color:var(--ok)}.bg-ecart.moins{color:var(--warn)}",
      ".bg-comp-vide{margin:12px 0 0;font-size:13px;line-height:1.5;color:var(--muted)}.bg-comp-note{margin:6px 0 0;font-size:12px;color:var(--muted)}",
      ".bg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
      ".bg-avantages ul{list-style:none;margin:12px 0 0;padding:0;display:grid}",
      ".bg-avantages li{padding:11px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:1.5;color:var(--text-2)}",
      ".bg-avantages li b{display:block;font-size:14.5px;color:var(--text)}.bg-avantages li span{display:block}.bg-avantages li a{font-size:12.5px}",
      ".bg-methode ul{margin:10px 0 0;padding-left:20px}.bg-methode li{margin:6px 0}.bg-methode{margin-top:30px}",
      ".bg-imprime{display:none}",
      // Sous 1100 pixels le résultat passe sous le formulaire : un bandeau garde le reste à vivre à l'écran pendant la saisie. Sa marge droite laisse la place du bouton de l'assistant, fixé dans le même coin.
      ".bg-flottant{display:none}",
      "@media (max-width:1100px){.bg-corps{grid-template-columns:1fr}" +
        ".bg-flottant:not([hidden]){display:flex;align-items:center;gap:10px;position:sticky;bottom:calc(var(--h-bas,0px) + env(safe-area-inset-bottom) + 10px);z-index:5;margin:14px 74px 0 0;padding:8px 8px 8px 16px;border:1px solid var(--border-fort);border-radius:14px;background:var(--surface);box-shadow:var(--ombre-m)}" +
        ".bg-flottant span{flex:1;min-width:0;font-size:13px;line-height:1.3;color:var(--muted)}.bg-flottant b{font-family:var(--serif);font-size:26px;font-weight:400;line-height:1;color:var(--accent);font-variant-numeric:tabular-nums;white-space:nowrap}.bg-flottant b.neg{color:var(--warn)}" +
        ".bg-voir{flex:none;min-height:44px;padding:0 14px;border:1px solid var(--border-fort);border-radius:10px;background:var(--surface-2);color:var(--text);font:inherit;font-size:13.5px;cursor:pointer}}",
      // Avec la barre de menu du bas (879 pixels et moins), le bouton rond de l'assistant n'existe plus : le bandeau reprend toute la largeur.
      "@media (max-width:879px){.bg-flottant:not([hidden]){margin-right:0}}",
      "@media (max-width:760px){.bg-comp-grille{grid-template-columns:1fr}}",
      // Au téléphone la piste passe sous le libellé et le montant : sur une seule rangée elle n'aurait plus que 60 pixels.
      "@media (max-width:640px){.bg-pas{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;padding:10px 0}.bg-mt{grid-column:2;grid-row:1}.bg-piste{grid-column:1 / -1;grid-row:2}" +
        ".bg-grand{font-size:58px}.bg-form,.bg-bilan{padding:20px 18px}.bg-actions .btn{flex:1 1 100%;justify-content:center;text-align:center}.bg-euro{width:116px}.bg-ratio{padding:16px}.bg-pas[data-cle=net]{margin:0 -8px;padding-left:8px;padding-right:8px}}",
      "@media (max-width:420px){.bg-champs.deux{grid-template-columns:1fr}}",
      ".bg-segments button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}",
      // À l'impression : le budget seul, les saisies écrites en clair, les couleurs de la cascade gardées.
      "@media print{body.bg-imprime-budget header.top,body.bg-imprime-budget footer,body.bg-imprime-budget #widget,body.bg-imprime-budget #widget-btn,body.bg-imprime-budget .panel:not(#panel-budget){display:none!important}" +
        "#panel-budget .bg-gauche,#panel-budget .bg-actions,#panel-budget .bg-flottant,#panel-budget .bg-comp-carte select,#panel-budget .bg-avantages a{display:none!important}" +
        "#panel-budget .bg-corps{display:block}#panel-budget .card{box-shadow:none;break-inside:avoid;margin-bottom:12px}" +
        "#panel-budget .bg-imprime{display:grid;gap:4px;margin:0 0 18px;padding:0 0 14px;border-bottom:1px solid #999;font-size:12.5px}#panel-budget .bg-imprime div{display:flex;gap:10px}#panel-budget .bg-imprime dt{flex:0 0 190px;color:#555}#panel-budget .bg-imprime dd{margin:0;font-weight:600}" +
        "#panel-budget .bg-comp-carte::before{content:attr(data-comp-nom);display:block;font-weight:700;font-size:14px}" +
        "#panel-budget .bg-piste i,#panel-budget .bg-jauge i,#panel-budget .bg-cles span::before{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
        "#panel-budget .bg-grand{font-size:52px}body.bg-imprime-budget{padding-top:0}}"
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
      if (p) p.innerHTML = "<h1>" + TITRE + "</h1><div class=\"notice\">La base des communes n'a pas pu être chargée. Rechargez la page.</div>";
    };
    document.head.appendChild(s);
  }

  // La base des communes pour qui veut calculer sans ouvrir le panneau : cb
  // reçoit true quand elle est là, false si elle n'a pas pu être chargée.
  function preparer(cb) {
    if (window.COMMUNES) { cb(true); return; }
    var s = document.createElement("script");
    s.src = KB;
    s.onload = function () { cb(!!window.COMMUNES); };
    s.onerror = function () { cb(false); };
    document.head.appendChild(s);
  }

  function init() {
    if (demarre) return;
    demarre = true;
    style();
    var p = document.getElementById(PANEL);
    p.innerHTML = "<h1>" + TITRE + "</h1><p class=\"lead\">Chargement des communes…</p>";
    charger(function () {
      kb = window.COMMUNES;
      if (!kb) return;
      lire();
      if (!communeDe(etat.commune)) etat.commune = "Luxembourg";
      ecrire();
      brancher();
    });
  }

  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    // La classe posée sur le corps dit à la feuille d'impression que c'est le
    // budget qui est à l'écran : les autres panneaux s'impriment comme avant.
    function suivre() {
      document.body.classList.toggle("bg-imprime-budget", !p.hidden);
      if (!p.hidden) init();
      // Le simulateur a pu recevoir un salaire depuis la dernière visite.
      if (!p.hidden && kb) majReprise();
    }
    var obs = new MutationObserver(suivre);
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    suivre();
  }

  // L'année des règles change, ici ou dans le simulateur : le net et
  // l'allocation préremplie bougent, les saisies restent.
  document.addEventListener("sim:annee", function () {
    if (!kb || !$("#bg-form")) return;
    redessinerFormulaire();
    resultat();
  });

  // Le calcul, pour les autres modules (Mon dossier). Rien d'autre ne sort.
  window.BUDGET = {
    calculer: calculer,
    preparer: preparer,
    pret: function () { return !!(window.SIM && window.COMMUNES); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
