// Onglet « Données publiques » : tout ce que le site doit à des données
// publiées par d'autres, sur une seule page.
//
// Le site repose sur des dizaines de jeux de données et de services publics,
// et chacun n'était cité que sous l'outil qui s'en sert, en petit. Personne ne
// voyait l'ensemble, ni ne pouvait remonter d'un chiffre à celui qui le publie.
// Ici chaque jeu a sa ligne : ce qu'il contient, qui le produit, sous quelle
// licence, de quand il date, où le lire, et quel outil du site s'en sert.
//
// Module autonome, comme trouver.js et budget.js : il injecte son style, écrit
// son panneau au premier affichage et se réveille quand le panneau cesse
// d'être caché. Rien de ui.js, sauf la présence de "donnees" dans PANNEAUX.
//
// Trois règles tiennent ce fichier :
//   1. La licence est celle que le site écrit déjà quelque part (la base, le
//      crédit sous une carte, le README). Quand il n'en écrit aucune, la carte
//      dit « licence non relevée » : une licence devinée est pire qu'un blanc.
//   2. Un nombre se compte sur la donnée chargée (communes, indicateurs,
//      arrêts, lignes, fiches, sources, couches). Rien n'est recopié à la
//      main, sinon la page ment dès que la base change.
//   3. Les couches de risque ne sont pas recopiées non plus : elles sont lues
//      dans window.RISQUES.couches, avec leur producteur, leur licence, leur
//      millésime et leur page. Une couche ajoutée là-bas apparaît ici.
//
// Les bases lourdes (lignes, voisins frontaliers) ne servent ici qu'à compter.
// Elles sont chargées une à une après l'affichage, jamais avant, et pas du
// tout quand le navigateur demande d'économiser les données.

(function () {
  "use strict";

  var PANEL = "panel-donnees";
  // Les mêmes adresses, version comprise, que les modules qui lisent ces
  // bases : le navigateur ne les télécharge qu'une fois.
  var BASES = [
    ["COMMUNES", "cartes/communes_kb.js?v=6", false],
    ["ECOLES", "cartes/ecoles_kb.js?v=2", false],
    ["TRAFIC", "cartes/trafic_kb.js?v=1", false],
    ["CAMPUS", "cartes/campus_kb.js?v=1", true],
    ["EMPRISES", "cartes/emprises_kb.js?v=1", true],
    ["FRONTALIERS", "cartes/frontaliers_kb.js?v=1", true],
    ["LIGNES", "lignes/lignes_kb.js?v=3", true]
  ];
  // Le mois où les liens et les licences de la seconde partie ont été notés.
  var RELEVE = "décembre 2026";
  var NR = "licence non relevée";

  var THEMES = [
    ["terr", "Territoire et population"],
    ["log", "Logement et prix"],
    ["tra", "Transports"],
    ["ris", "Risques et environnement"],
    ["fis", "Fiscalité et social"],
    ["dem", "Démarches et pages officielles"],
    ["eco", "Enfants et écoles"],
    ["fond", "Cartes et fonds"],
    ["vois", "Voisins frontaliers"],
    ["photo", "Photographies"]
  ];

  // Les noms longs, écrits une fois.
  var ACT = "Administration du cadastre et de la topographie";
  var STATEC = "STATEC";
  var OBS = "Observatoire de l'Habitat";
  var VDL = "Ville de Luxembourg";
  var EUROSTAT = "Eurostat";
  var OSM = "OpenStreetMap, contributeurs";
  var MENJE = "Ministère de l'Éducation nationale, de l'Enfance et de la Jeunesse";
  var ACD = "Administration des contributions directes";
  var AEV = "Administration de l'environnement";
  var PCH = "Administration des ponts et chaussées";
  var PORTAIL = { t: "data.public.lu, le portail des données ouvertes", u: "https://data.public.lu/fr/" };

  var photos = null, demarre = false;
  var etat = { q: "", par: "", outil: "", vue: "tout" };

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function nb(n) { return Number(n).toLocaleString("fr-FR"); }
  function pl(n, un, plusieurs) { return nb(n) + " " + (n > 1 ? plusieurs : un); }
  // « 2026-09-20 » s'écrit « 20/09/2026 », comme les autres dates de la page.
  function jour(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : String(d || ""); }
  function normaliser(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  // ---------- Compter sur les bases chargées ----------

  // Nombre d'indicateurs d'une base dont la source écrite contient le motif.
  function indicateurs(liste, motif) {
    return (liste || []).filter(function (i) { return motif.test(i.source || ""); }).length;
  }
  // Nombre de communes où un indicateur porte un chiffre.
  function chiffrees(id) {
    var c = window.COMMUNES;
    if (!c) return null;
    return c.communes.filter(function (x) {
      var v = x.i ? x.i[id] : null;
      return v !== null && v !== undefined;
    }).length;
  }
  function domaine(u) {
    var m = /^https?:\/\/([^\/]+)/.exec(u || "");
    return m ? m[1].replace(/^www\./, "") : "";
  }
  // Les adresses citées par une liste d'objets à « sources », sans doublon.
  function adresses(liste) {
    var vu = {}, out = [];
    (liste || []).forEach(function (o) {
      (o.sources || []).forEach(function (s) {
        if (s && s.u && !vu[s.u]) { vu[s.u] = 1; out.push(s.u); }
      });
    });
    return out;
  }
  function parDomaine(urls) {
    var n = {};
    urls.forEach(function (u) { var d = domaine(u); if (d) n[d] = (n[d] || 0) + 1; });
    return Object.keys(n).map(function (d) { return [d, n[d]]; })
      .sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
  }
  function pagesFiches() { return window.KB && window.KB.fiches ? adresses(window.KB.fiches) : []; }
  function pagesAvantages() { return window.AVANTAGES && window.AVANTAGES.liste ? adresses(window.AVANTAGES.liste) : []; }

  // ---------- Le catalogue : ce que le site utilise ----------
  //
  // th : thème. par : producteurs. lic : licence telle que le site l'écrit.
  // date : millésime, texte ou fonction quand il se lit dans la base.
  // compte : ce que la base chargée contient, ou null tant qu'elle ne l'est pas.
  // outils : panneaux du site ; { page, nom } pour une rubrique à part.
  // detail : liste dépliable, [texte, adresse ou null].

  var CATALOGUE = [
    // ----- Territoire et population -----
    { id: "limites", th: "terr", nom: "Limites administratives des communes",
      quoi: "Le contour de chaque commune du pays : le dessin de toutes les cartes du site.",
      par: [ACT], lic: "CC0", lien: PORTAIL,
      date: function () { var c = window.COMMUNES; return c ? "base construite le " + jour(c.meta.construit) : null; },
      compte: function () { var c = window.COMMUNES; return c ? pl(c.communes.length, "commune", "communes") : null; },
      outils: ["cartes", "trouver"] },
    { id: "statec", th: "terr", nom: "Statistiques communales du STATEC",
      quoi: "Population, densité, naissances, décès, arrivées, départs, salaires, chômage, emploi, élèves et classes, commune par commune, avec des séries annuelles.",
      par: [STATEC], lic: NR, lien: { t: "lustat.statec.lu, le portail statistique", u: "https://lustat.statec.lu/" },
      date: "flux SDMX DF_C1600, DF_X020 à DF_X026 et DF_X046, de 2024 à 2026 selon l'indicateur",
      compte: function () {
        var c = window.COMMUNES;
        if (!c) return null;
        return pl(indicateurs(c.indicateurs, /^STATEC D/), "indicateur", "indicateurs") + ", " +
          pl(Object.keys(c.series || {}).length, "série annuelle", "séries annuelles");
      },
      outils: ["cartes", "trouver"] },
    { id: "recensement", th: "terr", nom: "Recensement de la population 2021",
      quoi: "L'âge des habitants, la taille des ménages, la part de maisons et de logements inoccupés, la part de résidents luxembourgeois et étrangers, dans chaque commune.",
      par: [STATEC], lic: NR, lien: { t: "lustat.statec.lu, le portail statistique", u: "https://lustat.statec.lu/" },
      date: "recensement de 2021",
      compte: function () { var c = window.COMMUNES; return c ? pl(indicateurs(c.indicateurs, /recensement 2021/), "indicateur", "indicateurs") : null; },
      outils: ["cartes", "trouver"] },
    { id: "nationalites", th: "terr", nom: "Nationalités par commune",
      quoi: "Le nombre d'habitants de chaque nationalité dans chaque commune, compté dans le registre national.",
      par: ["Registre national des personnes physiques"], lic: "CC0", lien: PORTAIL,
      date: function () { var c = window.COMMUNES; return c && c.nat_source ? c.nat_source.replace(/^.*?,\s*/, "") : null; },
      compte: function () { var c = window.COMMUNES; return c && c.nations ? pl(c.nations.length, "nationalité", "nationalités") : null; },
      outils: ["cartes"] },
    { id: "vdl_population", th: "terr", nom: "État de la population de la Ville de Luxembourg",
      quoi: "Une ligne par habitant inscrit, avec l'âge, le sexe, la nationalité et le quartier : de quoi décrire la capitale quartier par quartier.",
      par: [VDL], lic: NR, lien: PORTAIL,
      date: function () {
        var q = window.COMMUNES && window.COMMUNES.quartiers;
        var m = q && /au (\d+\S* \S+ \d{4})/.exec(q.nat_source || "");
        return m ? "situation au " + m[1] : null;
      },
      compte: function () {
        var q = window.COMMUNES && window.COMMUNES.quartiers;
        if (!q) return null;
        return pl(q.zones.length, "quartier", "quartiers") + ", " +
          pl(indicateurs(q.indicateurs, /Ville de Luxembourg/), "indicateur", "indicateurs");
      },
      outils: ["cartes"] },
    { id: "vdl_quartiers", th: "terr", nom: "Contours des quartiers de Luxembourg-Ville",
      quoi: "Le dessin des quartiers de la capitale, pour la regarder autrement que comme une seule commune.",
      par: [VDL], lic: "CC BY", lien: PORTAIL, date: null,
      compte: function () { var q = window.COMMUNES && window.COMMUNES.quartiers; return q ? pl(q.zones.length, "quartier", "quartiers") : null; },
      outils: ["cartes"] },
    { id: "inegalites", th: "terr", nom: "Inégalités de revenu, pour le pays entier",
      quoi: "Le coefficient de Gini des revenus disponibles et les rapports entre hauts et bas revenus, année par année. Ils n'existent pas à la commune.",
      par: [STATEC], lic: NR, lien: { t: "lustat.statec.lu, le portail statistique", u: "https://lustat.statec.lu/" },
      date: function () {
        var n = window.COMMUNES && window.COMMUNES.national;
        return n && n.annees && n.annees.length ? "enquête SILC, de " + n.annees[0] + " à " + n.annees[n.annees.length - 1] : "enquête SILC";
      },
      compte: function () { var n = window.COMMUNES && window.COMMUNES.national; return n && n.annees ? pl(n.annees.length, "année", "années") : null; },
      outils: ["cartes"] },

    // ----- Logement et prix -----
    { id: "annonces", th: "log", nom: "Prix et loyers annoncés par commune",
      quoi: "Le loyer et le prix demandés dans les annonces, pour un appartement ou une maison. Des prix annoncés, pas des prix signés.",
      par: [OBS], lic: "CC0", lien: PORTAIL, date: "annonces de 2025 et 2026",
      compte: function () {
        var c = window.COMMUNES, n = chiffrees("loyer_appt");
        if (!c) return null;
        return pl(indicateurs(c.indicateurs, /^Observatoire/), "indicateur", "indicateurs") +
          (n ? ", loyer publié pour " + n + " communes sur " + c.communes.length : "");
      },
      outils: ["budget", "trouver", "cartes"] },
    { id: "annonces_quartiers", th: "log", nom: "Prix et loyers annoncés par quartier de Luxembourg-Ville",
      quoi: "Les mêmes annonces, ramenées aux quartiers de la capitale.",
      par: [OBS], lic: NR, date: "annonces de 2025 et 2026",
      lien: { t: "data.public.lu, prix annoncés par quartier", u: "https://data.public.lu/fr/datasets/prix-annonces-des-logements-a-luxembourg-ville-par-quartier/" },
      liens: [{ t: "data.public.lu, loyers annoncés par quartier", u: "https://data.public.lu/fr/datasets/loyers-annonces-des-logements-a-luxembourg-ville-par-quartier/" }],
      compte: function () {
        var q = window.COMMUNES && window.COMMUNES.quartiers;
        return q ? pl(indicateurs(q.indicateurs, /^Observatoire/), "indicateur", "indicateurs") : null;
      },
      outils: ["cartes"] },
    { id: "contrats", th: "log", nom: "Conditions générales de quatre contrats d'assurance habitation",
      quoi: "Quatre contrats du marché luxembourgeois, lus en entier, pour dire sinistre par sinistre ce qui est payé. Les assureurs sont anonymisés.",
      par: ["Quatre assureurs du marché luxembourgeois"], lic: NR, lien: null, date: "éditions de 2017 à 2023",
      compte: function () {
        var m = window.MRH_KB, k = window.CONTRATS_KB, pages = 0;
        if (!m || !m.sources) return null;
        m.sources.forEach(function (s) { pages += s.pages || 0; });
        return pl(m.sources.length, "document", "documents") + ", " + nb(pages) + " pages" +
          (k && k.scenarios ? ", " + pl(k.scenarios.length, "sinistre étudié", "sinistres étudiés") : "");
      },
      outils: ["comparateur"] },

    // ----- Transports -----
    { id: "gtfs", th: "tra", nom: "Horaires des transports publics, fichier GTFS national",
      quoi: "Les arrêts, les lignes et les courses d'un seul jour : bus RGTR, AVL et TICE, tram, trains CFL. Les lignes scolaires réservées aux élèves n'y sont pas.",
      par: ["Transports publics du Luxembourg, fichier GTFS national"], lic: NR,
      lien: { t: "data.public.lu, horaires et arrêts des transports publics", u: "https://data.public.lu/fr/datasets/horaires-et-arrets-des-transport-publics-gtfs/" },
      liens: [{ t: "mobiliteit.lu, qui fait foi pour un horaire", u: "https://www.mobiliteit.lu/" }],
      date: function () { var l = window.LIGNES; return l ? "fichier " + l.meta.source + ", jour de référence " + String(l.meta.jour).split("-").reverse().join("/") : null; },
      compte: function () {
        var l = window.LIGNES;
        if (!l) return null;
        return pl(l.meta.n_stops, "arrêt", "arrêts") + ", " + pl(l.meta.n_routes, "ligne", "lignes") + ", " +
          pl(l.meta.n_courses, "course", "courses");
      },
      outils: ["lignes"] },
    { id: "comptages", th: "tra", nom: "Comptages de trafic",
      quoi: "Le nombre de véhicules que comptent, heure par heure, les postes permanents posés sur les routes de l'État et les autoroutes. Le site en tire la moyenne d'un jour ouvré, l'heure la plus chargée et la part d'utilitaires.",
      par: [PCH], lic: "CC0", lien: { t: "data.public.lu, comptages de trafic", u: "https://data.public.lu/fr/datasets/pch-comptage-trafic/" },
      date: function () { var t = window.TRAFIC; return t ? "année " + t.meta.annee : null; },
      compte: function () { var t = window.TRAFIC; return t ? pl(t.postes.length, "poste de comptage", "postes de comptage") : null; },
      outils: ["portrait", "carte"] },
    { id: "geocodeur", th: "tra", nom: "Géocodeur du géoportail national",
      quoi: "Le service de l'État qui transforme une adresse luxembourgeoise en un point sur la carte.",
      par: [ACT], lic: NR, lien: { t: "geoportail.lu", u: "https://www.geoportail.lu/fr/" }, date: "interrogé à la demande",
      outils: ["lignes", "jeux"] },

    // ----- Fiscalité et social -----
    { id: "bareme", th: "fis", nom: "Barème de l'impôt sur le revenu",
      quoi: "Les tranches officielles de l'impôt des personnes physiques, pour les classes 1, 1a et 2 : le calcul du salaire net en sort.",
      par: [ACD], lic: NR, lien: { t: "impotsdirects.public.lu, les barèmes", u: "https://impotsdirects.public.lu/fr/baremes.html" },
      date: "barème 2025, toujours en vigueur en 2026 ; pour 2027, tranches de la loi du 18 décembre 2026",
      compte: function () {
        var b = window.BAREME_2025, n = 0;
        if (!b) return null;
        Object.keys(b).forEach(function (k) { n += b[k].length; });
        return pl(Object.keys(b).length, "classe", "classes") + ", " + pl(n, "tranche", "tranches");
      },
      outils: ["simulateur", "budget"] },
    { id: "parametres", th: "fis", nom: "Paramètres sociaux",
      quoi: "Le salaire social minimum, le maximum cotisable et l'abattement de la contribution dépendance, d'où sortent les cotisations.",
      par: ["Inspection générale de la sécurité sociale"], lic: NR,
      lien: { t: "guichet.lu, les paramètres sociaux", u: "https://guichet.public.lu/fr/citoyens/outils/parametres-sociaux.html" },
      date: "valables au 1er juin 2026, indice 992,24 ; pour 2027, salaire social minimum de la loi du 18 décembre 2026",
      outils: ["simulateur", "budget"] },
    { id: "credits_impot", th: "fis", nom: "Crédits d'impôt portés sur la fiche de paie",
      quoi: "Les règles du crédit d'impôt pour salariés, du crédit CO2, du crédit salaire social minimum et du crédit monoparental.",
      par: [ACD], lic: NR,
      lien: { t: "impotsdirects.public.lu, crédits d'impôt à partir de 2026", u: "https://impotsdirects.public.lu/fr/az/c/credit-impot-salaries/cis2026.html" },
      date: "années d'imposition 2025 et 2026 ; pour 2027, lois des 18 novembre et 18 décembre 2026",
      outils: ["simulateur", "budget"] },
    { id: "achat", th: "fis", nom: "Frais et aides à l'achat d'un logement",
      quoi: "Droits d'enregistrement et de transcription, crédit d'impôt sur l'acte notarié, subvention d'intérêt, TVA du logement, garantie de l'État.",
      par: ["Administration de l'enregistrement, des domaines et de la TVA", "Guichet.lu", "Ministère du Logement"], lic: NR,
      lien: { t: "pfi.public.lu, le crédit d'impôt sur l'acte", u: "https://pfi.public.lu/fr/citoyen/enregistrement/credit-impot.html" },
      liens: [{ t: "guichet.lu, la subvention d'intérêt", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-interet/subvention-interet.html" }],
      date: "loi du 18 décembre 2026, communiqué du 16 juillet 2026",
      outils: ["simulateur"] },

    // ----- Démarches et pages officielles -----
    { id: "pages_fiches", th: "dem", nom: "Pages officielles citées par les fiches",
      quoi: "Chaque fiche renvoie à la page de l'administration qui fait foi. Ce sont elles, et non le site, qu'il faut croire avant une démarche.",
      par: ["Administrations luxembourgeoises"], lic: NR,
      lien: { t: "guichet.lu, le portail des démarches", u: "https://guichet.public.lu/fr/citoyens.html" },
      date: "relevé écrit sur chaque fiche",
      compte: function () {
        var u = pagesFiches();
        if (!u.length) return null;
        return pl(window.KB.fiches.length, "fiche", "fiches") + ", " + pl(u.length, "page citée", "pages citées") +
          " sur " + pl(parDomaine(u).length, "site", "sites");
      },
      detail: function () {
        return parDomaine(pagesFiches()).map(function (d) { return [d[0] + " : " + pl(d[1], "page", "pages"), "https://" + d[0] + "/"]; });
      },
      detailTitre: "Les sites cités, du plus cité au moins cité",
      outils: ["fiches", "parcours", "faq", "assistant"] },
    { id: "pages_avantages", th: "dem", nom: "Pages officielles des avantages et des aides",
      quoi: "Chaque avantage fiscal, chaque prime et chaque aide porte la page officielle qui en fixe le montant et les conditions.",
      par: ["Administrations luxembourgeoises"], lic: NR,
      lien: { t: "impotsdirects.public.lu", u: "https://impotsdirects.public.lu/fr.html" },
      date: "relevé écrit dans l'outil",
      compte: function () {
        var u = pagesAvantages();
        if (!u.length) return null;
        return pl(window.AVANTAGES.liste.length, "avantage", "avantages") + ", " + pl(u.length, "page citée", "pages citées") +
          " sur " + pl(parDomaine(u).length, "site", "sites");
      },
      outils: ["avantages", "budget"] },
    { id: "prevoyance", th: "dem", nom: "Plafonds de déduction de l'épargne et de la prévoyance",
      quoi: "Les plafonds de la prévoyance-vieillesse, de l'épargne-logement et des primes d'assurance, un par source, tous sur des sites de l'État.",
      par: [ACD, "Guichet.lu", "Gouvernement luxembourgeois"], lic: NR,
      lien: { t: "Circulaire L.I.R. 111bis/1 du 27 avril 2022", u: "https://impotsdirects.public.lu/dam-assets/fr/legislation/legi22/2022-04-27-lir-111bis-1-111ter-1-du-2742022.pdf" },
      date: "sources ouvertes le 3 septembre 2026",
      outils: [{ page: "prevoyance/", nom: "Épargne et retraite" }] },
    { id: "immatriculation", th: "dem", nom: "Règles d'immatriculation d'un véhicule",
      quoi: "Les étapes, les pièces et les délais pour immatriculer au Luxembourg un véhicule venu d'un autre pays.",
      par: ["Société nationale de circulation automobile", "Administration des douanes et accises", "Guichet.lu"], lic: NR,
      lien: { t: "snca.public.lu, véhicule immatriculé dans l'Union", u: "https://snca.public.lu/fr/vehicules/immatriculation/immatriculer-vehicule-occasion/vehicule-immatricule-eu.html" },
      date: "relevé écrit sur la page",
      outils: [{ page: "immatriculation/", nom: "Immatriculer un véhicule" }] },

    // ----- Enfants et écoles -----
    { id: "ecoles", th: "eco", nom: "Adresses des bâtiments scolaires",
      quoi: "Les écoles fondamentales, les lycées, les crèches et les maisons relais, chacun à son adresse.",
      par: [MENJE], lic: NR, lien: PORTAIL, date: "adresses arrêtées en 2021, dernière version publiée",
      compte: function () {
        var e = window.ECOLES, n = { ef: 0, ly: 0, autres: 0 };
        if (!e || !e.points) return null;
        e.points.forEach(function (p) { if (p.t === "ef") n.ef++; else if (p.t === "ly") n.ly++; else n.autres++; });
        return pl(n.ef, "école fondamentale", "écoles fondamentales") + ", " + pl(n.ly, "lycée", "lycées") + ", " +
          pl(n.autres, "structure d'accueil", "structures d'accueil");
      },
      outils: ["cartes", "carte"] },
    { id: "adresses", th: "eco", nom: "Adresses géoréférencées, BD-Adresses",
      quoi: "Le registre officiel des adresses du pays, avec leurs coordonnées. Il sert à placer chaque école dans sa commune et à son numéro.",
      par: [ACT], lic: "CC0", date: null,
      lien: { t: "data.public.lu, adresses géoréférencées", u: "https://data.public.lu/fr/datasets/adresses-georeferencees-bd-adresses/" },
      note: "Licence et lien notés en " + RELEVE + ", à relire à la source.",
      outils: ["cartes", "carte"] },
    { id: "offre_internationale", th: "eco", nom: "Offre scolaire internationale des lycées",
      quoi: "Quels lycées proposent un cursus international, européen ou britannique. Aucune donnée ouverte ne le dit : la liste est recopiée de deux pages officielles.",
      par: [MENJE, "Maison de l'orientation"], lic: NR,
      lien: { t: "men.public.lu, l'offre scolaire", u: "https://men.public.lu/fr/systeme-educatif/secondaire/offre-scolaire-organisation/offre-scolaire.html" },
      liens: [{ t: "maison-orientation.public.lu, lycées à offre internationale", u: "https://maison-orientation.public.lu/fr/etudes/portes-ouvertes-des-lycees-luxembourg/lycees-offre-internationale-luxembourg.html" }],
      date: "pages consultées le 20 septembre 2026",
      outils: ["cartes"] },
    { id: "osm_ecoles", th: "eco", nom: "Emprises des écoles et équipements autour",
      quoi: "Le terrain de chaque école, et ce qui l'entoure : halls sportifs, piscines, aires de jeux, bibliothèques. Dessiné par des bénévoles, donc inégal.",
      par: [OSM], lic: "ODbL", lien: { t: "openstreetmap.org", u: "https://www.openstreetmap.org/copyright" },
      date: function () { var e = window.EMPRISES; return e ? "extrait du " + jour(e.meta.construit) : null; },
      compte: function () {
        var e = window.EMPRISES, c = window.CAMPUS, sites = 0;
        if (!e || !c) return null;
        Object.keys(c.communes).forEach(function (k) { sites += c.communes[k].length; });
        return pl(e.zones.length, "emprise", "emprises") + ", " + pl(sites, "site scolaire", "sites scolaires");
      },
      outils: ["cartes"] },
    { id: "jeux", th: "eco", nom: "Lieux où jouer, relevés à la main",
      quoi: "Aires de jeux couvertes et parcs, avec leurs horaires et leurs tranches d'âge. Aucune source ouverte ne les publie : chaque ligne a été relevée une à une.",
      par: ["Annuaires et pages publiques des lieux"], lic: NR, lien: null,
      date: "relevé d'octobre 2026, la date exacte est sous la carte de l'outil",
      outils: ["jeux"] },

    // ----- Cartes et fonds -----
    { id: "topo", th: "fond", nom: "Carte topographique du géoportail",
      quoi: "Le fond de carte officiel, avec les rues, les noms de lieux et le relief.",
      par: [ACT], lic: NR, lien: { t: "geoportail.lu", u: "https://www.geoportail.lu/fr/" }, date: "tuiles servies à la demande",
      outils: ["lignes", "jeux"] },
    { id: "ortho", th: "fond", nom: "Photo aérienne et plan cadastral",
      quoi: "La dernière photo aérienne du pays et le plan des parcelles, pour voir qu'un campus scolaire occupe un îlot entier.",
      par: [ACT], lic: NR, lien: { t: "map.geoportail.lu", u: "https://map.geoportail.lu/" }, date: "dernière version en ligne",
      outils: ["cartes"] },
    { id: "esri", th: "fond", nom: "Fond gris clair",
      quoi: "Un fond de carte sobre, fait pour porter des aplats de couleur, et ses noms de lieux repassés par-dessus.",
      par: ["Esri"], lic: NR, lien: null, date: "tuiles servies à la demande",
      outils: ["cartes"] },
    { id: "osm_tuiles", th: "fond", nom: "Fond de carte OpenStreetMap",
      quoi: "La carte libre du monde, dessinée par ses contributeurs.",
      par: [OSM], lic: "ODbL", lien: { t: "openstreetmap.org", u: "https://www.openstreetmap.org/copyright" }, date: "tuiles servies à la demande",
      outils: ["carte", "cartes"] },
    { id: "overpass", th: "fond", nom: "Arrêts, commerces et santé autour d'une adresse",
      quoi: "Ce qui se trouve dans le rayon choisi autour d'un logement, lu dans OpenStreetMap par le service Overpass. L'exhaustivité n'est pas garantie.",
      par: [OSM], lic: "ODbL", lien: { t: "openstreetmap.org", u: "https://www.openstreetmap.org/copyright" }, date: "interrogé à la demande",
      outils: ["carte"] },
    { id: "nominatim", th: "fond", nom: "Recherche d'adresse Nominatim",
      quoi: "Le service d'OpenStreetMap qui place une adresse sur la carte et dit dans quelle commune elle se trouve.",
      par: [OSM], lic: "ODbL", lien: { t: "openstreetmap.org", u: "https://www.openstreetmap.org/copyright" }, date: "interrogé à la demande",
      outils: ["carte", "lignes"] },
    { id: "drapeaux", th: "fond", nom: "Drapeaux des pays",
      quoi: "Les petits drapeaux affichés à côté des nationalités.",
      par: ["flagcdn.com"], lic: NR, lien: null, date: "images servies à la demande",
      outils: ["cartes"] },

    // ----- Voisins frontaliers -----
    { id: "lau", th: "vois", nom: "Communes d'Europe, référentiel LAU",
      quoi: "Le contour, la population et la superficie des communes françaises, belges et allemandes proches du Luxembourg, mesurés de la même façon dans les trois pays.",
      par: [EUROSTAT + " GISCO"], lic: NR, mention: "limites © EuroGeographics",
      lien: { t: "ec.europa.eu/eurostat", u: "https://ec.europa.eu/eurostat/fr/" }, date: "référentiel 2021",
      compte: function () {
        var f = window.FRONTALIERS, n = {};
        if (!f) return null;
        f.zones.forEach(function (z) { var p = z.pays || z.p; if (p) n[p] = (n[p] || 0) + 1; });
        var detail = ["FR", "DE", "BE"].filter(function (p) { return n[p]; })
          .map(function (p) { return nb(n[p]) + " en " + (f.pays[p] || p); }).join(", ");
        return pl(f.zones.length, "commune", "communes") + " à moins de " + f.meta.rayon + " km de Luxembourg-Ville" +
          (detail ? " : " + detail : "");
      },
      outils: ["cartes"] },
    { id: "prix_pays", th: "vois", nom: "Indices de niveau des prix",
      quoi: "Ce qui coûte plus ou moins cher en France, en Belgique et en Allemagne qu'au Luxembourg, par famille de produits. Des moyennes de pays.",
      par: [EUROSTAT], lic: NR, lien: { t: "ec.europa.eu/eurostat", u: "https://ec.europa.eu/eurostat/fr/" },
      date: function () { var f = window.FRONTALIERS; return f && f.prix ? "table prc_ppp_ind, année " + f.prix.annee : "table prc_ppp_ind"; },
      compte: function () { var f = window.FRONTALIERS; return f && f.prix ? pl(f.prix.categories.length, "famille de produits", "familles de produits") : null; },
      outils: ["cartes"] },
    { id: "regions", th: "vois", nom: "Revenu, richesse produite et chômage par région",
      quoi: "Le revenu disponible par habitant, le produit intérieur brut et le taux de chômage des régions de la Grande Région, seules mesures comparables d'un pays à l'autre.",
      par: [EUROSTAT], lic: NR, lien: { t: "ec.europa.eu/eurostat", u: "https://ec.europa.eu/eurostat/fr/" },
      date: "tables nama_10r_2hhinc, nama_10r_2gdp et lfst_r_lfu3rt",
      compte: function () { var f = window.FRONTALIERS; return f && f.regions ? pl(f.regions.length, "région", "régions") : null; },
      outils: ["cartes"] },
    { id: "degurba", th: "vois", nom: "Degré d'urbanisation",
      quoi: "Ville, bourg ou campagne, calculé sur la densité par carreau d'un kilomètre et non sur le statut de la commune.",
      par: [EUROSTAT], lic: NR, lien: { t: "ec.europa.eu/eurostat", u: "https://ec.europa.eu/eurostat/fr/" }, date: "DEGURBA 2021",
      outils: ["cartes"] },
    { id: "igss_emploi", th: "vois", nom: "Emploi par commune de résidence",
      quoi: "Combien d'habitants de chaque commune voisine travaillent au Luxembourg.",
      par: ["Inspection générale de la sécurité sociale"], lic: "CC0", lien: PORTAIL,
      date: function () {
        var f = window.FRONTALIERS, s = "";
        if (!f) return null;
        f.indicateurs.forEach(function (i) { var m = /^IGSS.*?(\d{4})\.(\d{2})\.(\d{2})/.exec(i.source || ""); if (m && !s) s = m[3] + "/" + m[2] + "/" + m[1]; });
        return s ? "situation au " + s : null;
      },
      compte: function () { var f = window.FRONTALIERS; return f ? pl(indicateurs(f.indicateurs, /^IGSS/), "indicateur", "indicateurs") : null; },
      outils: ["cartes"] },
    { id: "insee", th: "vois", nom: "Communes françaises : revenus, population, équipements",
      quoi: "Le niveau de vie, la population et les équipements des communes françaises, tirés du dossier complet, de Filosofi, du recensement et de la base des équipements.",
      par: ["INSEE"], lic: "Licence ouverte", lien: { t: "insee.fr", u: "https://www.insee.fr/fr/accueil" }, date: null,
      compte: function () { var f = window.FRONTALIERS; return f ? pl(indicateurs(f.indicateurs, /^INSEE/), "indicateur", "indicateurs") : null; },
      outils: ["cartes"] },
    { id: "statbel", th: "vois", nom: "Communes belges : statistique fiscale des revenus",
      quoi: "Le revenu imposable par déclaration dans les communes belges.",
      par: ["Statbel"], lic: "CC BY 4.0", lien: { t: "statbel.fgov.be", u: "https://statbel.fgov.be/fr" }, date: null,
      outils: ["cartes"] },
    { id: "osrm", th: "vois", nom: "Temps et distance par la route",
      quoi: "Le trajet en voiture, à vitesse libre, du centre de chaque commune voisine au centre de la capitale. Il classe les communes, il ne prévoit pas une heure d'arrivée.",
      par: ["Service OSRM, sur le réseau d'OpenStreetMap"], lic: NR, lien: null,
      date: function () { var f = window.FRONTALIERS; return f ? "calculé pour la base du " + jour(f.meta.construit) : null; },
      compte: function () { var f = window.FRONTALIERS; return f ? pl(indicateurs(f.indicateurs, /OSRM/), "indicateur", "indicateurs") : null; },
      outils: ["cartes"] },

    // ----- Photographies -----
    { id: "photos", th: "photo", nom: "Photographies du Luxembourg",
      quoi: "Les images des thèmes, prises par des photographes qui les ont placées sous licence libre. Leur nom doit rester à côté de chaque réutilisation.",
      par: ["Wikimedia Commons, auteurs nommés"], lic: "CC BY-SA", lien: { t: "assets/CREDITS.json, le détail par photo", u: "assets/CREDITS.json" },
      date: null,
      compte: function () {
        if (!photos) return null;
        var a = {};
        photos.forEach(function (p) { a[p.auteur] = 1; });
        return pl(photos.length, "photo", "photos") + ", " + pl(Object.keys(a).length, "auteur", "auteurs");
      },
      detail: function () {
        return (photos || []).map(function (p) { return [p.auteur + ", " + p.licence, p.page]; });
      },
      detailTitre: "Auteur, licence et page d'origine de chaque photo",
      outils: ["accueil", "fiches"] }
  ];

  // Les couches officielles de la carte des logements, lues dans le module
  // qui les pose. Le nom d'une couche (« Grandes routes ») ne dit rien hors de
  // son groupe : le groupe est retrouvé par l'identifiant.
  var PREFIXES = [[/^crue|^pluies/, "Eau"], [/^bruit/, "Bruit"]];
  function couches() {
    var r = window.RISQUES && window.RISQUES.couches;
    if (!r) return [];
    return r.map(function (c) {
      var g = "";
      PREFIXES.forEach(function (p) { if (p[0].test(c.id)) g = p[1]; });
      return { id: "couche_" + c.id, th: "ris", couche: true,
        nom: (g ? g + " : " : "") + c.nom.charAt(0).toLowerCase() + c.nom.slice(1),
        quoi: [c.aide, c.plus].filter(Boolean).join(" "), par: [c.par], lic: c.licence || NR,
        date: c.annee ? "millésime " + c.annee : null,
        lien: c.page ? { t: domaine(c.page) + (/datasets/.test(c.page) ? ", la page du jeu" : ", la carte officielle"), u: c.page } : null,
        liens: c.page2 ? [{ t: domaine(c.page2[1]) + ", " + c.page2[0], u: c.page2[1] }] : null,
        outils: ["carte"] };
    });
  }

  function utilises() {
    var c = couches();
    return CATALOGUE.filter(function (j) { return j.th !== "ris"; }).concat(c).concat(CATALOGUE.filter(function (j) { return j.th === "ris"; }));
  }

  // ---------- Publiques, et pas encore dans le site ----------
  //
  // Des jeux ouverts qui aideraient à choisir un logement et que le site
  // n'exploite pas. Liens et licences notés en décembre 2026 : ces pages n'ont
  // pas pu être ouvertes depuis l'environnement de travail, la page le dit.

  function jeu(chemin) { return "https://data.public.lu/fr/datasets/" + chemin + "/"; }
  var A_VENIR = [
    { id: "bruit_nuit", nom: "Cartes stratégiques du bruit : les fichiers, carte de nuit comprise", par: [AEV], lic: "CC0",
      liens: [{ t: "Cartes stratégiques du bruit", u: jeu("environmental-noise-strategic-noise-maps") }],
      apport: "Lire le bruit de nuit à une adresse, et non la seule moyenne sur la journée que le site affiche aujourd'hui." },
    { id: "points_noirs", nom: "Points noirs du bruit", par: [], lic: NR,
      liens: [{ t: "Points noirs du bruit", u: jeu("environmental-noise-noise-hotspots") }],
      apport: "Repérer les secteurs que la cartographie du bruit désigne elle-même comme les plus exposés." },
    { id: "chantiers", nom: "Chantiers routiers en cours et à venir", par: [PCH], lic: "CC0",
      liens: [{ t: "Chantiers actuels", u: jeu("pch-les-chantiers-actuels") }, { t: "Futurs chantiers", u: jeu("pch-les-futurs-chantiers") }],
      apport: "Savoir si la rue ou la route du trajet quotidien sera en travaux dans les mois qui suivent l'emménagement." },
    { id: "trafic", nom: "Trafic en temps réel sur les autoroutes", par: ["CITA"], lic: "CC0",
      liens: [{ t: "Données de trafic en DATEX II", u: jeu("cita-donnees-trafic-en-datex-ii") }],
      apport: "Mesurer à quelles heures l'autoroute du trajet sature, au lieu de l'estimer." },
    { id: "lidar", nom: "LiDAR 2024 : le relief et les arbres", par: [ACT], lic: "CC0",
      liens: [{ t: "Relevé 3D du territoire", u: jeu("lidar-2024-releve-3d-du-territoire-luxembourgeois") }, { t: "Arbres", u: jeu("lidar-2024-arbres") }],
      apport: "Voir la pente d'un terrain et les arbres autour d'un logement : l'ombre, la vue, et le bas de pente où l'eau s'accumule." },
    { id: "occupation_sol", nom: "Occupation du sol 2018, 2021 et 2024", par: [], lic: "CC0",
      liens: [{ t: "Occupation du sol", u: jeu("lis-l-land-cover-2018-2021-2024") }],
      apport: "Mesurer la part de vert et de bâti autour d'une adresse, et ce qui a changé en six ans." },
    { id: "solaire", nom: "Potentiel solaire des toitures", par: [], lic: "Autre licence ouverte",
      liens: [{ t: "Potentiel solaire", u: jeu("potentiel-solaire-au-luxembourg") }],
      apport: "Estimer ce qu'un toit peut produire avant d'acheter une maison." },
    { id: "pag", nom: "Plans d'aménagement général des communes", par: [], lic: "CC0",
      liens: [{ t: "Géométries de tous les PAG en vigueur", u: jeu("pag-geometries-de-tous-les-pag-version-2011-en-vigueur") }],
      apport: "Lire dans quelle zone du plan communal se trouve un terrain, donc ce qui peut se construire à côté." },
    { id: "seveso", nom: "Établissements Seveso", par: [], lic: "CC0",
      liens: [{ t: "Installations Seveso", u: jeu("inspire-annex-iii-theme-production-and-industrial-facilities-seveso-iii-directive-seveso-installations") }],
      apport: "Savoir si un établissement industriel classé Seveso se trouve près d'une adresse." },
    { id: "zae", nom: "Zones d'activités économiques", par: [], lic: "CC0",
      liens: [{ t: "Plan directeur sectoriel, zones d'activités", u: jeu("plan-directeur-sectoriel-zones-dactivites-economiques") }],
      apport: "Repérer les zones d'activités près d'un logement : des emplois proches, et des camions." },
    { id: "eoliennes", nom: "Éoliennes", par: [], lic: "CC0",
      liens: [{ t: "Éoliennes", u: jeu("eoliennes") }],
      apport: "Situer les éoliennes par rapport à une maison à la campagne." },
    { id: "bornes", nom: "Bornes de recharge publiques Chargy", par: [], lic: "CC0",
      liens: [{ t: "Bornes de chargement publiques", u: jeu("bornes-de-chargement-publiques-pour-voitures-electriques") }],
      apport: "Trouver la borne la plus proche quand le logement n'a pas de garage où recharger." },
    { id: "secours", nom: "Centres d'incendie et de secours", par: [], lic: "CC0",
      liens: [{ t: "Emplacements des centres", u: jeu("emplacements-des-centres-dincendie-et-de-secours") }],
      apport: "Situer le centre d'incendie et de secours le plus proche d'une adresse." },
    { id: "air", nom: "Qualité de l'air, réseau de stations", par: [], lic: NR,
      liens: [{ t: "Réseau de capteurs", u: jeu("air-quality-sensor-network-for-luxembourg") }],
      apport: "Suivre l'air mesuré par la station la plus proche. Des stations, jamais une valeur à l'adresse." }
  ];

  var INTROUVABLES = [
    "une carte du radon",
    "une carte des îlots de chaleur",
    "les zones de stationnement résidentiel",
    "les secteurs scolaires, c'est-à-dire quelle rue dépend de quelle école",
    "la délinquance par quartier : nous n'avons trouvé que des chiffres nationaux, publiés par le STATEC"
  ];

  // ---------- Les outils du site ----------

  var NOMS = { accueil: "Accueil", assistant: "Poser une question" };
  function nomOutil(o) {
    if (typeof o !== "string") return o.nom;
    if (NOMS[o]) return NOMS[o];
    var fam = (window.Entete && window.Entete.familles) || [], n = "";
    fam.forEach(function (f) { (f.items || []).forEach(function (it) { if (it.panneau === o) n = it.nom; }); });
    return n || o;
  }
  function cleOutil(o) { return typeof o === "string" ? o : o.page; }
  function lienOutil(o) {
    var page = typeof o !== "string";
    return '<a class="dn-outil" href="' + esc(page ? o.page : "#" + o) + '"' + (page ? "" : ' data-outil="' + esc(o) + '"') + ">" + esc(nomOutil(o)) + "</a>";
  }

  // ---------- Filtrer ----------

  function texte(j) {
    // Le nom du thème compte aussi : « frontalier » ne figurait dans le texte
    // d'aucun jeu du thème « Voisins frontaliers », et la recherche rendait zéro.
    var th = THEMES.filter(function (t) { return t[0] === j.th; })[0];
    return normaliser([j.nom, th ? th[1] : "", j.quoi || j.apport || "", (j.par || []).join(" "), j.lic, j.mention || "",
      (j.outils || []).map(nomOutil).join(" "), typeof j.date === "string" ? j.date : ""].join(" "));
  }
  function retenu(j) {
    if (etat.par && (j.par || []).indexOf(etat.par) === -1) return false;
    if (etat.outil && (j.outils || []).map(cleOutil).indexOf(etat.outil) === -1) return false;
    var mots = normaliser(etat.q).split(" ").filter(Boolean), t = texte(j), i;
    for (i = 0; i < mots.length; i++) if (t.indexOf(mots[i]) === -1) return false;
    return true;
  }

  // ---------- Rendre ----------

  // Une couche peut écrire son absence de licence avec ses propres mots.
  function classeLicence(l) { return /non (relevée|précisée)/.test(l) ? "dn-lic nr" : "dn-lic"; }
  function valeur(v) { return typeof v === "function" ? v() : v; }
  function externe(l, cls) {
    var dehors = /^https:/.test(l.u);
    return '<a class="' + (cls || "dn-source") + '" href="' + esc(l.u) + '"' + (dehors ? ' target="_blank" rel="noopener"' : "") + ">" +
      esc(l.t) + (dehors ? '<span aria-hidden="true"> ↗</span><span class="dn-sr"> (nouvel onglet)</span>' : "") + "</a>";
  }

  function carte(j) {
    var date = valeur(j.date), compte = j.compte ? j.compte() : null, detail = j.detail ? j.detail() : null;
    var h = '<li class="dn-carte" data-jeu="' + esc(j.id) + '"><div class="dn-tete"><h3>' + esc(j.nom) + "</h3>" +
      '<span class="' + classeLicence(j.lic) + '">' + esc(j.lic) + "</span></div>" +
      '<p class="dn-quoi">' + esc(j.quoi) + "</p><dl>" +
      "<dt>Producteur</dt><dd>" + esc(j.par.join(", ")) + (j.mention ? " · " + esc(j.mention) : "") + "</dd>";
    if (date) h += "<dt>Millésime</dt><dd>" + esc(date) + "</dd>";
    if (compte) h += '<dt>Dans le site</dt><dd class="dn-compte">' + esc(compte) + "</dd>";
    else if (j.compte) h += '<dt>Dans le site</dt><dd class="dn-attente">comptage en cours…</dd>';
    h += "</dl>";
    if (j.note) h += '<p class="dn-note">' + esc(j.note) + "</p>";
    if (detail && detail.length) {
      h += '<details class="dn-detail"><summary>' + esc(j.detailTitre || "Le détail") + "</summary><ul>" +
        detail.map(function (d) { return "<li>" + (d[1] ? externe({ t: d[0], u: d[1] }, "dn-fin") : esc(d[0])) + "</li>"; }).join("") + "</ul></details>";
    }
    h += '<div class="dn-pied"><p class="dn-usage"><span>Utilisé dans</span> ' + j.outils.map(lienOutil).join(" ") + "</p>";
    var liens = (j.lien ? [j.lien] : []).concat(j.liens || []);
    h += liens.length ? '<p class="dn-liens">' + liens.map(function (l) { return externe(l); }).join("") + "</p>"
      : '<p class="dn-liens dn-sans">Pas de page de référence relevée</p>';
    return h + "</div></li>";
  }

  function carteAVenir(j) {
    return '<li class="dn-carte dn-avenir" data-jeu="' + esc(j.id) + '"><div class="dn-tete"><h3>' + esc(j.nom) + "</h3>" +
      '<span class="' + classeLicence(j.lic) + '">' + esc(j.lic) + "</span></div>" +
      '<p class="dn-quoi">' + esc(j.apport) + "</p><dl><dt>Producteur</dt><dd>" +
      (j.par.length ? esc(j.par.join(", ")) : '<span class="dn-attente">non relevé, à lire sur la page du jeu</span>') + "</dd></dl>" +
      '<div class="dn-pied"><p class="dn-usage"><span class="dn-pas">Pas encore utilisé</span></p>' +
      '<p class="dn-liens">' + j.liens.map(function (l) { return externe(l); }).join("") + "</p></div></li>";
  }

  function producteurs(liste) {
    var vu = {};
    liste.forEach(function (j) { (j.par || []).forEach(function (p) { vu[p] = 1; }); });
    return Object.keys(vu).sort(function (a, b) { return a.localeCompare(b, "fr"); });
  }

  function chiffres() {
    var u = utilises(), c = window.COMMUNES, r = window.RISQUES && window.RISQUES.couches;
    var pages = pagesFiches().concat(pagesAvantages()), vu = {}, n = 0;
    pages.forEach(function (p) { if (!vu[p]) { vu[p] = 1; n++; } });
    var t = [
      [u.length, "jeux de données et services utilisés"],
      [producteurs(u).length, "producteurs"],
      [c ? c.indicateurs.length : null, "indicateurs par commune"],
      [r ? r.length : null, "couches officielles sur la carte"],
      [n || null, "pages officielles citées"],
      [A_VENIR.length, "jeux publics pas encore utilisés"]
    ];
    return t.map(function (x) {
      return '<div class="dn-chiffre"><b>' + (x[0] === null ? "…" : nb(x[0])) + "</b><span>" + esc(x[1]) + "</span></div>";
    }).join("");
  }

  function rendreListe() {
    var z = $("#dn-liste"), bande = $("#dn-chiffres");
    if (!z) return;
    if (bande) bande.innerHTML = chiffres();
    var u = utilises().filter(retenu), v = A_VENIR.filter(retenu), h = "";
    var montreU = etat.vue !== "avenir", montreV = etat.vue !== "utilise";
    var total = (montreU ? u.length : 0) + (montreV ? v.length : 0);
    var bilan = $("#dn-bilan");
    if (bilan) {
      bilan.textContent = total ? pl(total, "jeu affiché", "jeux affichés") + (montreU && montreV ? " : " + u.length + " utilisés, " + v.length + " pas encore" : "")
        : "Aucun jeu ne correspond à ces filtres.";
    }
    if (montreU) {
      THEMES.forEach(function (t) {
        var l = u.filter(function (j) { return j.th === t[0]; });
        if (!l.length) return;
        h += '<section class="dn-theme" data-theme-jeux="' + t[0] + '"><h2>' + esc(t[1]) + ' <span class="dn-n">' + l.length + "</span></h2>" +
          '<ul class="dn-grille">' + l.map(carte).join("") + "</ul></section>";
      });
    }
    if (montreV && v.length) {
      h += '<section class="dn-theme dn-suite" id="dn-avenir"><h2>Publiques, et pas encore dans le site <span class="dn-n">' + v.length + "</span></h2>" +
        '<p class="dn-chapo">Des jeux ouverts qui aideraient à choisir un logement et que le site n\'exploite pas encore. ' +
        "Chacun dit ce qu'il apporterait. Liens et licences notés en " + RELEVE + ", sans avoir pu ouvrir les pages : ils sont à relire à la source.</p>" +
        '<ul class="dn-grille">' + v.map(carteAVenir).join("") + "</ul></section>";
    }
    if (montreV && !etat.q && !etat.par && !etat.outil) {
      h += '<section class="dn-theme dn-suite"><h2>Ce qui n\'existe pas en donnée ouverte, à notre connaissance</h2>' +
        '<p class="dn-chapo">Nous avons cherché ces sujets, parce qu\'ils comptent dans le choix d\'un logement, et nous n\'avons pas trouvé de jeu de données ouvert. ' +
        "Ce n'est pas une certitude : si vous en connaissez un, il a sa place ici.</p><ul class=\"dn-manques\">" +
        INTROUVABLES.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>";
    }
    if (!h) h = '<div class="notice">Aucun jeu ne correspond. Retirez un filtre, ou cherchez un mot plus court.</div>';
    z.innerHTML = h;
  }

  function ecrire() {
    var u = utilises(), p = document.getElementById(PANEL);
    var outils = [], vus = {};
    u.forEach(function (j) { j.outils.forEach(function (o) { var k = cleOutil(o); if (!vus[k]) { vus[k] = 1; outils.push([k, nomOutil(o)]); } }); });
    outils.sort(function (a, b) { return a[1].localeCompare(b[1], "fr"); });
    p.innerHTML =
      "<h1>Données publiques</h1>" +
      '<p class="lead">Tout ce que ce site sait vient de données publiées par d\'autres : administrations, instituts de statistique, cartographes bénévoles. ' +
      "Les voici ensemble, chacune avec son producteur, sa licence, son millésime, sa source et l'outil qui s'en sert.</p>" +
      '<div class="dn-chiffres" id="dn-chiffres"></div>' +
      '<div class="dn-barre">' +
      '<div class="dn-champ dn-cherche"><label for="dn-q">Chercher un jeu de données</label><input type="search" id="dn-q" placeholder="ex. loyers, bruit, Eurostat" autocomplete="off"></div>' +
      '<div class="dn-champ"><label for="dn-par">Producteur</label><select id="dn-par"><option value="">Tous les producteurs</option>' +
      producteurs(u.concat(A_VENIR)).map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + "</option>"; }).join("") + "</select></div>" +
      '<div class="dn-champ"><label for="dn-outil">Outil du site</label><select id="dn-outil"><option value="">Tous les outils</option>' +
      outils.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + "</option>"; }).join("") + "</select></div>" +
      '<div class="dn-champ"><span class="dn-etiq" id="dn-vue-nom">Afficher</span><div class="dn-vue" role="group" aria-labelledby="dn-vue-nom">' +
      [["tout", "Tout"], ["utilise", "Utilisés"], ["avenir", "Pas encore"]].map(function (x) {
        return '<button type="button" data-vue="' + x[0] + '" aria-pressed="' + (etat.vue === x[0]) + '">' + x[1] + "</button>";
      }).join("") + "</div></div></div>" +
      '<p class="dn-bilan" id="dn-bilan" role="status"></p>' +
      '<div id="dn-liste"></div>' +
      '<div class="notice small dn-methode"><strong>Comment lire cette page.</strong> La licence affichée est celle que le site a relevée en préparant ses bases. ' +
      "« Licence non relevée » ne veut pas dire que la donnée est fermée : seulement que nous ne l'avons pas notée, et que nous ne la devinons pas. " +
      "Les nombres sont comptés à l'instant sur les bases que votre navigateur vient de charger. Avant de réutiliser un jeu, lisez sa licence sur la page de son producteur : elle seule fait foi.</div>";
    rendreListe();
    brancher();
  }

  function brancher() {
    var q = $("#dn-q"), par = $("#dn-par"), outil = $("#dn-outil");
    q.addEventListener("input", function () { etat.q = q.value; rendreListe(); });
    par.addEventListener("change", function () { etat.par = par.value; rendreListe(); });
    outil.addEventListener("change", function () { etat.outil = outil.value; rendreListe(); });
    Array.prototype.forEach.call(document.querySelectorAll(".dn-vue button"), function (b) {
      b.addEventListener("click", function () {
        etat.vue = b.getAttribute("data-vue");
        Array.prototype.forEach.call(document.querySelectorAll(".dn-vue button"), function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        rendreListe();
      });
    });
  }

  // ---------- Charger de quoi compter ----------

  function econome() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return !!(c && c.saveData);
  }

  // Une base après l'autre : six téléchargements en même temps feraient
  // attendre la page pour des nombres. Une base qui manque laisse sa ligne
  // sans compte, elle n'arrête pas les suivantes.
  function compter(i) {
    if (i >= BASES.length) { lirePhotos(); return; }
    var b = BASES[i];
    // Entre deux bases, seule la bande des chiffres se remet à jour : refaire
    // toute la liste à chaque base reconstruisait sept fois plus de mille
    // nœuds, trois saccades de plus de 100 ms sur un téléphone. La liste
    // entière est refaite une seule fois, à la fin (lirePhotos).
    function suite() {
      var bande = document.getElementById("dn-chiffres");
      if (bande) bande.innerHTML = chiffres(); else rendreListe();
      // Laisser la main à l'écran avant d'analyser la base suivante.
      setTimeout(function () { compter(i + 1); }, 30);
    }
    if (window[b[0]]) { compter(i + 1); return; }
    if (b[2] && econome()) { compter(i + 1); return; }
    var s = document.createElement("script");
    s.src = b[1];
    s.onload = suite;
    s.onerror = function () { compter(i + 1); };
    document.head.appendChild(s);
  }

  function lirePhotos() {
    rendreListe();
    if (!window.fetch || location.protocol === "file:") return;
    fetch("assets/CREDITS.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (l) {
      if (Array.isArray(l)) { photos = l; rendreListe(); }
    }).catch(function () { /* la carte reste sans compte */ });
  }

  // ---------- Le style ----------

  function style() {
    if (document.getElementById("dn-style")) return;
    var s = document.createElement("style");
    s.id = "dn-style";
    s.textContent = [
      // Le vert d'une licence ouverte, adouci sur le fond du thème : --ok seul est fait pour du texte.
      "#panel-donnees{--dn-ok-fond:color-mix(in srgb,var(--ok) 11%,var(--surface));--dn-ok-bord:color-mix(in srgb,var(--ok) 30%,var(--surface))}",
      ".dn-chiffres{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1px;margin:0 0 28px;border:1px solid var(--border);border-radius:var(--r-m);background:var(--border);overflow:hidden;box-shadow:var(--ombre-s)}",
      ".dn-chiffre{background:var(--surface);padding:18px 16px 16px;min-width:0}",
      ".dn-chiffre b{display:block;font-family:var(--serif);font-weight:400;font-size:38px;line-height:1;color:var(--accent);font-variant-numeric:tabular-nums}",
      ".dn-chiffre span{display:block;margin-top:8px;font-size:12.5px;line-height:1.35;color:var(--text-2)}",
      ".dn-barre{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr) auto;gap:14px;align-items:end;padding:16px;border:1px solid var(--border);border-radius:var(--r-m);background:var(--surface-2)}",
      ".dn-champ{min-width:0}",
      ".dn-champ label,.dn-etiq{display:block;margin:0 0 6px;font-size:var(--micro);font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--muted)}",
      ".dn-champ input,.dn-champ select{width:100%;min-height:44px;margin:0}",
      ".dn-vue{display:flex;border:1px solid var(--border-fort);border-radius:12px;background:var(--surface);overflow:hidden}",
      ".dn-vue button{min-height:42px;padding:0 14px;border:0;border-left:1px solid var(--border-fort);background:none;color:var(--text-2);font:inherit;font-size:14px;white-space:nowrap;cursor:pointer}",
      ".dn-vue button:first-child{border-left:0}",
      ".dn-vue button:hover{background:var(--surface-2)}",
      ".dn-vue button[aria-pressed=true]{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:inset 0 0 0 1.5px var(--accent)}",
      ".dn-vue button:first-child[aria-pressed=true]{border-radius:11px 0 0 11px}.dn-vue button:last-child[aria-pressed=true]{border-radius:0 11px 11px 0}",
      ".dn-bilan{margin:14px 2px 0;font-size:13.5px;color:var(--muted)}",
      ".dn-theme{margin-top:34px}",
      ".dn-theme h2{display:flex;align-items:baseline;gap:10px;margin:0 0 14px;font-size:25px;line-height:1.2}",
      ".dn-n{font-family:var(--sans);font-size:12.5px;font-weight:600;line-height:1;padding:5px 9px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-variant-numeric:tabular-nums;transform:translateY(-3px)}",
      ".dn-suite{margin-top:52px;padding-top:34px;border-top:1px solid var(--border)}",
      ".dn-chapo{max-width:760px;margin:-4px 0 18px;font-size:15px;line-height:1.55;color:var(--text-2)}",
      ".dn-grille{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(318px,1fr));gap:14px}",
      ".dn-carte{display:flex;flex-direction:column;min-width:0;padding:18px 18px 14px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);box-shadow:var(--ombre-s);transition:border-color .15s,box-shadow .15s}",
      ".dn-carte:hover{border-color:var(--border-fort);box-shadow:var(--ombre-m)}",
      ".dn-avenir{border-style:dashed;border-color:var(--border-fort);background:none;box-shadow:none}",
      ".dn-avenir:hover{box-shadow:none}",
      ".dn-tete{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}",
      ".dn-tete h3{margin:0;min-width:0;font-family:var(--sans);font-size:16px;line-height:1.35;font-weight:650;overflow-wrap:anywhere}",
      ".dn-lic{flex:none;max-width:46%;padding:3px 9px;border-radius:999px;border:1px solid var(--dn-ok-bord);background:var(--dn-ok-fond);color:var(--ok);font-size:11.5px;font-weight:600;line-height:1.45;text-align:center}",
      ".dn-lic.nr{border-color:var(--border-fort);background:var(--surface-2);color:var(--muted);font-weight:500}",
      ".dn-quoi{margin:10px 0 12px;font-size:14px;line-height:1.5;color:var(--text-2)}",
      ".dn-carte dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 12px;margin:0 0 12px;font-size:13px;line-height:1.45}",
      ".dn-carte dt{color:var(--muted)}.dn-carte dd{margin:0;min-width:0;color:var(--text);overflow-wrap:anywhere}",
      ".dn-compte{font-weight:600;font-variant-numeric:tabular-nums}",
      ".dn-attente{color:var(--muted);font-style:italic}",
      ".dn-note{margin:0 0 12px;font-size:12.5px;line-height:1.45;color:var(--muted)}",
      ".dn-detail{margin:0 0 12px;font-size:13px}",
      ".dn-detail summary{cursor:pointer;color:var(--accent);min-height:28px;line-height:28px}",
      ".dn-detail ul{margin:6px 0 0;padding-left:18px;line-height:1.5}.dn-detail li{margin:3px 0;overflow-wrap:anywhere}",
      ".dn-pied{margin-top:auto;padding-top:12px;border-top:1px solid var(--border)}",
      ".dn-usage{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;font-size:12.5px;color:var(--muted)}",
      ".dn-usage>span:first-child{margin-right:2px}",
      // Une cible de doigt : 32 px de haut, et l'écart entre deux puces fait le reste.
      ".dn-outil{display:inline-flex;align-items:center;min-height:32px;padding:0 11px;border-radius:999px;border:1px solid var(--border-fort);background:var(--surface);color:var(--accent);font-size:13px;font-weight:500;text-decoration:none}",
      ".dn-outil:hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".dn-pas{display:inline-flex;align-items:center;min-height:26px;padding:0 10px;border-radius:999px;background:var(--warn-soft);color:var(--warn);font-size:12.5px;font-weight:600}",
      ".dn-liens{display:flex;flex-wrap:wrap;gap:2px 16px;margin:8px 0 0;font-size:13px;line-height:1.45}",
      ".dn-source{display:inline-block;padding:5px 0;overflow-wrap:anywhere}",
      ".dn-sans{color:var(--muted);padding:5px 0}",
      ".dn-manques{margin:0;padding-left:20px;max-width:760px;font-size:15px;line-height:1.6;color:var(--text-2)}",
      ".dn-manques li{margin:4px 0}",
      ".dn-methode{margin-top:40px}",
      ".dn-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}",
      "@media (max-width:1080px){.dn-chiffres{grid-template-columns:repeat(3,minmax(0,1fr))}.dn-barre{grid-template-columns:repeat(2,minmax(0,1fr))}.dn-cherche{grid-column:1/-1}}",
      "@media (max-width:640px){.dn-chiffres{grid-template-columns:repeat(2,minmax(0,1fr))}.dn-chiffre{padding:14px 13px 13px}.dn-chiffre b{font-size:31px}" +
        ".dn-barre{grid-template-columns:minmax(0,1fr);padding:14px}.dn-vue button{flex:1;padding:0 6px}" +
        ".dn-grille{grid-template-columns:minmax(0,1fr)}.dn-theme h2{font-size:22px}.dn-carte{padding:16px 15px 12px}.dn-lic{max-width:42%}}",
      "@media print{.dn-barre,.dn-bilan{display:none}.dn-carte{break-inside:avoid;box-shadow:none}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  // ---------- Démarrage ----------

  function init() {
    if (demarre) return;
    demarre = true;
    style();
    ecrire();
    compter(0);
  }

  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    var obs = new MutationObserver(function () { if (!p.hidden) init(); });
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    if (!p.hidden) init();
  }

  // Exposé pour les vérifications automatiques, et pour qui voudrait relire
  // le catalogue ailleurs que sur cette page.
  window.DONNEES = { utilises: utilises, aVenir: A_VENIR, introuvables: INTROUVABLES };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
