// Fabrique une page web par fiche (fiches/<id>.html), une par commune
// (communes/<nom>.html), leurs deux sommaires, deux tableaux (salaire-net/ et
// communes/loyers-et-trajets.html), les fiches en anglais (en/), sitemap.xml et robots.txt.
//
// Pourquoi : dans le guide, une fiche s'ouvre derrière un # (/#fiche/bail). Un
// moteur de recherche ignore ce qui suit le # et ne voyait donc qu'une seule
// page pour tout le site. Ici chaque fiche a son adresse et son texte est dans
// le HTML, lisible sans script.
//
// Les fiches viennent de app/kb.js, les communes de _outils/portraits.json (relevé
// par _outils/portraits.js) : ne jamais corriger une page fabriquée à la main.
//
//   node _outils/pages.js              écrit les fichiers
//   node _outils/pages.js --empreintes donne celles du français, pour les traductions
//   node _outils/pages.js --verifier   n'écrit rien, échoue si une page est en retard
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");
var RACINE = path.join(__dirname, ".."), SITE = "https://lux-guide.github.io/";
var VERIFIER = process.argv.indexOf("--verifier") !== -1;

function lire(f) { return fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^\ufeff/, ""); }
function existant(f) { try { return lire(f); } catch (e) { return ""; } }

// ---------- La base, chargée comme dans le navigateur ----------
var w = {}; w.window = w;
var ctx = vm.createContext({ window: w, document: { getElementById: function () { return null; }, addEventListener: function () {} } });
["app/fiches/vehicule.js", "app/kb.js", "app/guide.js", "app/bareme.js", "app/simulateur.js", "app/avantages.js",
  "app/lettres.js", "app/echeances.js", "app/loyer.js", "prevoyance/app/prevoyance.js", "cartes/communes_kb.js", "cartes/trajets_kb.js", "app/trajets.js"].forEach(function (f) { vm.runInContext(lire(f), ctx, { filename: f }); });
var KB = w.KB;

// ---------- Les traductions ----------
// TRAD[langue][fiche]. L'anglais traduit toutes les questions d'une fiche ; les autres
// langues sont des résumés : le corps en entier, et les questions qui comptent le plus.
var LG = require("./langues.js"), MOTS_LANGUES = require("./mots_langues.js"), TRAD = {}, LANGUES = ["en", "pt", "de", "it", "es"];
LANGUES.forEach(function (l) { TRAD[l] = require("./traductions_" + l + ".js"); });
var EN = TRAD.en, EMPREINTES = "_outils/empreintes_langues.json", RELUES = JSON.parse(lire(EMPREINTES));
function court(x) { return require("crypto").createHash("sha1").update(JSON.stringify(x)).digest("hex").slice(0, 12); }
function ficheDe(id) { return KB.fiches.filter(function (f) { return f.id === id; })[0]; }
function questionsDe(id) { return KB.faq.filter(function (q) { return q.fiche === id; }); }
// L'empreinte du français : ce qui se lit, plus l'adresse des sources.
function empreinte(f) {
  return court([f.titre, f.resume, f.corps, f.tableaux || [], f.aRetenir, questionsDe(f.id).map(function (q) { return [q.q, q.a]; }), f.sources.map(function (s) { return s.u; })]);
}
// Hors anglais, une empreinte pour le corps et une par question : ajouter une question
// en français ne périme rien, corriger un montant périme la réponse qui le cite.
function empreintesResume(l, id) {
  var f = ficheDe(id), o = { corps: court([f.titre, f.resume, f.corps, f.tableaux || [], f.aRetenir]) }, qs = questionsDe(id);
  TRAD[l][id].faq.forEach(function (t) {
    var q = qs.filter(function (x) { return x.q === t[0]; })[0];
    if (!q) throw new Error(l + "/" + id + " : question absente du français : " + t[0]);
    o[t[0]] = court(q.a);
  });
  return o;
}
if (process.argv.indexOf("--empreintes") !== -1) {
  Object.keys(EN).forEach(function (id) { console.log(id + " " + empreinte(ficheDe(id))); });
  process.exit(0);
}
// node _outils/pages.js --relu pt arrivee : le portugais de la fiche a été relu sur le français.
if (process.argv.indexOf("--relu") !== -1) {
  var k = process.argv.indexOf("--relu"), la = process.argv[k + 1], ids = process.argv.slice(k + 2);
  if (!TRAD[la] || la === "en" || !ids.length) throw new Error("Usage : --relu <pt|de|it|es> <fiche> [<fiche>...]");
  RELUES[la] = RELUES[la] || {};
  ids.forEach(function (id) { RELUES[la][id] = empreintesResume(la, id); });
  fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n");
  console.log("Relu en " + la + " : " + ids.join(", "));
  process.exit(0);
}
// Un chiffre du français qui manque à la traduction est une faute, quelle que soit la langue.
function nombres(x) { return (JSON.stringify(x).match(/\d+(?:[ .,\u00a0\u202f]\d+)*/g) || []).map(function (n) { return n.replace(/\D/g, ""); }); }
function memesNombres(ou, fr, tr) {
  var n = nombres(tr), m = nombres(fr).filter(function (x) { return n.indexOf(x) < 0; });
  if (m.length) throw new Error(ou + " : chiffres absents de la traduction : " + m.join(", "));
}
// Les adresses d'une fiche dans toutes ses langues, pour hreflang et le menu des langues.
function versions(id) {
  var o = { fr: "fiches/" + page(ficheDe(id)) };
  LANGUES.forEach(function (l) { if (TRAD[l][id]) o[l] = l + "/" + TRAD[l][id].fichier + ".html"; });
  return Object.keys(o).length > 1 ? o : null;
}
var OUTILS_LANGUES = require("./outils_langues.js"), LETTRES_LANGUES = require("./lettres_langues.js"), ECHEANCES_LANGUES = require("./echeances_langues.js"), LOYER_LANGUES = require("./loyer_langues.js"), FRONTALIERS_LANGUES = require("./frontaliers_langues.js"), FRONTALIERS = require("./frontaliers.js"), ACTE_LANGUES = require("./acte_langues.js"), EPARGNE_LANGUES = require("./epargne_langues.js"), ASSURANCE_VIE = require("./assurance_vie.js"), VIE_LANGUES = require("./assurance_vie_langues.js");
LANGUES.forEach(function (l) { OUTILS_LANGUES[l].lettres = LETTRES_LANGUES[l].ui; OUTILS_LANGUES[l].echeances = ECHEANCES_LANGUES[l].ui; OUTILS_LANGUES[l].loyer = LOYER_LANGUES[l].ui; OUTILS_LANGUES[l].frontaliers = FRONTALIERS_LANGUES[l].ui; OUTILS_LANGUES[l].acte = ACTE_LANGUES.ui[l]; OUTILS_LANGUES[l].epargne = EPARGNE_LANGUES[l].ui; OUTILS_LANGUES[l].vie = VIE_LANGUES[l].ui; });
// Les lettres ont une empreinte à elles seules : ce qui se lit autour, et la lettre à trous.
function empreinteLettres() { return court(w.LETTRES.liste.map(function (x) { return [x.titre, x.court, x.quand, x.a, x.regles, x.envoi, x.champs, w.LETTRES.papier(x, {}), String(x.delai)]; })); }
function empreinteEcheances() { return court([w.ECHEANCES.evenements, w.ECHEANCES.regles.map(function (r) { return [r.id, r.e, r.si, String(r.t), r.quand, r.n, String(r.d || r.an)]; })]); }
if (process.argv.indexOf("--relu-echeances") !== -1) {
  RELUES.echeances = empreinteEcheances(); fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n");
  console.log("Échéances relues dans les autres langues."); process.exit(0);
}
function empreinteLoyer() { return court([LOYER_FR, w.LOYER.phrases]); }
function empreinteFrontaliers() { return court([FRONTALIERS.PAYS, FRONTALIERS.SECTIONS]); }
if (process.argv.indexOf("--relu-frontaliers") !== -1) {
  RELUES.frontaliers = empreinteFrontaliers(); fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n");
  console.log("Page des frontaliers relue dans les autres langues."); process.exit(0);
}
if (process.argv.indexOf("--relu-lettres") !== -1) {
  RELUES.lettres = empreinteLettres(); fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n");
  console.log("Lettres relues dans les autres langues."); process.exit(0);
}
function versionsOutil(quoi) {
  var o = { fr: { salaire: "salaire-net/", communes: "communes/loyers-et-trajets.html", questions: "questions/", lettres: "lettres/", echeances: "echeances/", loyer: "loyer-maximal/", frontaliers: "frontaliers/", acte: "immatriculation/", epargne: "prevoyance/", vie: "assurance-vie/", plan: "plan/" }[quoi] };
  LANGUES.forEach(function (l) { o[l] = l + "/" + OUTILS_LANGUES[l][quoi].fichier + ".html"; });
  return o;
}
var SOMMAIRES = { fr: "" }; LANGUES.forEach(function (l) { SOMMAIRES[l] = l + "/"; });

// Les versions des fichiers partagés sont celles de l'accueil, lues et non recopiées.
var accueil = lire("index.html");
function v(f) {
  var m = accueil.match(new RegExp(f.replace(/[.]/g, "\\.") + "\\?v=\\d+"));
  if (!m) throw new Error("Version introuvable dans index.html : " + f);
  return m[0];
}

var CATS = { Sante: "Santé", Impots: "Impôts", Mobilite: "Mobilité" };
function cat(c) { return CATS[c] || c; }
// L'outil du guide qui prolonge la lecture, par thème.
var OUTILS = {
  Logement: ["#trouver", "Trouver ma commune", "Votre budget, votre travail, vos critères : les cent communes classées."],
  Impots: ["#simulateur", "Simulateur", "Votre salaire net et votre classe d'impôt."],
  Finances: ["#budget", "Mon budget", "Du salaire brut au reste à vivre, dans la commune de votre choix."],
  Travail: ["travail/", "Trouver du travail", "Les métiers qui recrutent, les concours européens, les emplois de l'État."],
  Mobilite: ["#lignes", "Bus, tram et train", "Les arrêts d'où l'on rejoint le travail sans changement."],
  Famille: ["#jeux", "Où jouer avec les enfants", "Aires de jeux couvertes et parcs, filtrés par l'âge."]
};
var DEFAUT = ["#parcours", "Parcours d'installation", "Les démarches dans l'ordre, avec leurs délais."];

var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function page(f) { return f.id.replace(/_/g, "-") + ".html"; }
// « Signer un bail » seul ne dit pas de quel pays on parle, dans une liste de résultats.
function titreSeo(f) { return /Luxembourg/i.test(f.titre) ? f.titre : f.titre + " au Luxembourg"; }

// L'adresse d'une question sur sa page : « Qu'est-ce que le PACS ? » donne « qu-est-ce-que-le-pacs ».
// Au-delà de cinq, les questions se replient : la fiche du contrat de travail en
// compte plus de vingt, soit dix-huit écrans de téléphone tout ouvert. L'ancre est sur la réponse et
// non sur le titre : le navigateur ouvre alors le repli tout seul, sans script.
var REPLI = 5;
// Une longue fiche range ses questions par thème (_outils/groupes.js), avec un sommaire en tête.
// « cles » : les mêmes questions en français, car le thème se lit sur elles.
function questionsPage(faq, id_, l, cles) {
  // La page d'aide en cas de violences ne cache jamais rien.
  var plie = faq.length > REPLI && id_ !== "violences", R = GROUPES.ranger(id_, cles, l);
  if (R) {
    var th = COULEUR[ficheDe(id_).cat];
    return '<nav class="fp-sommaire ' + th + '" aria-label="' + (l === "fr" ? "Questions par thème" : LG[l].questions[1]) + '">' + R.map(function (r) {
      return '<a href="#q-' + ancre(r.nom) + '"><span class="ico-c">' + ICONES.icone(r.ic, "../") + "</span><span>" + esc(r.nom) + "</span><small>" + r.n.length + "</small></a>";
    }).join("") + "</nav>\n" + R.map(function (r) {
      return '<section class="fp-groupe ' + th + '" aria-labelledby="q-' + ancre(r.nom) + '">\n<h3 id="q-' + ancre(r.nom) + '"><span class="ico-c">' + ICONES.icone(r.ic, "../") + "</span>" + esc(r.nom) + "</h3>\n" +
        questionsListe(r.n.map(function (i) { return faq[i]; }), plie).replace(/<(\/?)h3/g, "<$1h4") + "</section>\n";
    }).join("");
  }
  return questionsListe(faq, plie);
}
function questionsListe(faq, plie) {
  return faq.map(function (q) {
    var id = ' id="' + ancre(q[0]) + '"', titre = esc(q[0]);
    return plie ? '<details class="fp-q"><summary><h3>' + titre + "</h3></summary><p" + id + ">" + appels(q[1]) + "</p></details>\n"
      : "<h3" + id + ">" + titre + "</h3>\n<p>" + appels(q[1]) + "</p>\n";
  }).join("");
}
// En haut d'une fiche qui a beaucoup de questions, dire qu'elles existent : sur téléphone, elles
// commencent après cinq à dix écrans de texte. « L'essentiel » et les sources sont à côté sur ordinateur.
function raccourcis(n, questions, cle, sources) {
  return n <= REPLI ? "" : '<p class="fp-aller"><a href="#questions">' + n + " " + questions.charAt(0).toLowerCase() + questions.slice(1) + '</a> <a class="fp-tel" href="#essentiel">' + cle + '</a> <a class="fp-tel" href="#sources">' + sources + "</a></p>\n";
}
// Les premières sources restent visibles, les autres se replient : jusqu'à quarante liens sinon.
function replierSources(liens, plus) {
  var n = liens.length - REPLI;
  return n < 3 ? liens.join("\n") : liens.slice(0, REPLI).join("\n") + '\n<details class="fp-plus"><summary>' + plus(n) + "</summary>" + liens.slice(REPLI).join("\n") + "</details>";
}
function ancre(q) { return q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

// La grandeur de la carte d'accueil dont parle une page. app/mesure.js en tient le compte sur
// l'appareil, après un « Accepter », et la carte penche vers ce qu'on lit (app/accueil.js).
var MESURE_DE = {};
[["loyer", "bail recherche_logement loyer loyer-maximal probleme_logement logement_abordable demenager emmenagement"], ["prix_maison_m2", "achat acte interets assurance_habitation"],
  ["sal_med", "salaire salaire-net emploi travail contrat_travail impots_classes declaration_impot deductions conseil_fiscal chomage independant impatries epargne"], ["trajet", "transport vehicule permis frontalier frontaliers communes assurance_auto"],
  ["part_moins15", "garde allocations conge_parental"], ["eleves_classe", "ecole ecoles etudes"], ["pct_etr", "arrivee nationalite langues titre_sejour vote"], ["part_maisons", "choisir_commune lire_adresse energie"]
].forEach(function (x) { x[1].split(" ").forEach(function (k) { MESURE_DE[k] = x[0]; }); });
function sujetDe(o) {
  var m = MESURE_DE[o.sujet || (o.url.match(/([^\/]+)\/$/) || [])[1]];
  return m ? ' data-sujet="' + m + '"' : "";
}
function tete(o) {
  return '<!doctype html>\n<html lang="' + (o.la || "fr") + '">\n<head>\n<meta charset="utf-8">\n' +
    '<!-- Page fabriquée par _outils/pages.js : corriger la base, pas ce fichier. -->\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(o.titre) + "</title>\n" +
    '<meta name="description" content="' + esc(o.desc) + '">\n' +
    '<link rel="canonical" href="' + o.url + '">\n' +
    // Les langues d'une même fiche se désignent toutes les unes les autres.
    (o.langues ? Object.keys(o.langues).map(function (l) { return '<link rel="alternate" hreflang="' + l + '" href="' + SITE + o.langues[l] + '">\n'; }).join("") : "") +
    '<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">\n' +
    '<link rel="icon" href="../assets/favicon-32.png" type="image/png" sizes="32x32">\n' +
    '<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">\n' +
    '<meta name="theme-color" content="#fcfcfd" media="(prefers-color-scheme: light)">\n' +
    '<meta name="theme-color" content="#080a0f" media="(prefers-color-scheme: dark)">\n' +
    '<meta property="og:type" content="' + o.type + '">\n<meta property="og:site_name" content="Vivre au Luxembourg">\n' +
    '<meta property="og:locale" content="' + (o.la ? LG[o.la].locale : "fr_FR") + '">\n<meta property="og:title" content="' + esc(o.titre) + '">\n' +
    '<meta property="og:description" content="' + esc(o.desc) + '">\n<meta property="og:url" content="' + o.url + '">\n' +
    '<meta property="og:image" content="' + SITE + 'assets/partage.jpg">\n<meta property="og:image:width" content="1200">\n' +
    '<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="preload" href="../assets/polices/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="preload" href="../assets/polices/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="../' + v("app/styles.css") + '">\n<link rel="stylesheet" href="../' + v("app/entete.css") + '">\n' +
    '<link rel="stylesheet" href="../fiches/page.css?v=16">\n' + (o.tableau ? '<link rel="stylesheet" href="../app/tableau.css?v=2">\n<script src="../app/tableau.js?v=1" defer></script>\n' : "") + (o.css ? '<link rel="stylesheet" href="' + o.css + '">\n' : "") +
    '<script type="application/ld+json">' + JSON.stringify(o.ld).replace(/</g, "\\u003c") + "</script>\n" +
    '<script src="../' + v("app/mesure.js") + '" defer' + sujetDe(o) + '></script>\n</head>\n<body>\n\n' +
    (o.la ? enteteTrad(o.la, o.langues) : '<header class="top" id="entete" data-racine="../"></header>\n<script src="../' + v("app/entete.js") + '"></script>\n\n');
}
var PIED = '\n<footer class="fp-pied"><p>Guide indépendant, sans lien avec l\'État luxembourgeois. Seules les pages officielles citées en source font foi.</p>\n' +
  '<p><a href="../">Accueil</a> <a href="../questions/">Questions</a> <a href="../travail/">Travail</a> <a href="../restaurants/">Restaurants</a> <a href="../ecoles/">Écoles</a> <a href="../fiches/">Toutes les fiches</a> <a href="../communes/">Toutes les communes</a> <a href="../salaire-net/">Du brut au net</a> <a href="../lettres/">Lettres prêtes</a> <a href="../echeances/">Mes échéances</a> <a href="../loyer-maximal/">Loyer maximal</a> <a href="../lois/">Les lois</a> <a href="../frontaliers/">Frontaliers</a> <a href="../assurance-vie/">Assurance vie</a> <a href="../actualites/">Ce qui change</a> <a href="../#donnees">Données publiques</a> <a href="#" data-cookies>Cookies</a></p></footer>\n\n' +
  '<script src="../' + v("app/palette.js") + '"></script>\n</body>\n</html>\n';

function fil(etapes) {
  return { "@type": "BreadcrumbList", itemListElement: etapes.map(function (e, i) {
    return { "@type": "ListItem", position: i + 1, name: e[0], item: SITE + e[1] };
  }) };
}
function table(t) {
  function rang(l, balise) { return "<tr>" + l.map(function (c, i) { return "<" + balise + (i ? ' class="num"' : "") + ">" + (c && c.h ? c.h : esc(c)) + "</" + balise + ">"; }).join("") + "</tr>"; }
  return "<h3>" + esc(t.titre) + '</h3>\n<div class="table-wrap' + (t.colonnes.length <= 4 ? " tient" : "") + '"><table><thead>' + rang(t.colonnes, "th") + "</thead><tbody>\n" +
    t.lignes.map(function (l) { return rang(l, "td"); }).join("\n") + "\n</tbody></table></div>\n";
}

// Un numéro de téléphone se touche du doigt : en urgence, personne ne recopie un numéro. On n'écrit
// que dans le texte, jamais dans une balise, et un montant comme « 112 euros » n'est pas un numéro.
var TEL = /(?<![\d+.,\/-]|\d[ \u00a0])(11[23]|116[ \u00a0](?:111|000)|8002[ \u00a0]\d\d[ \u00a0]?\d\d|247[- \u00a0]\d{5}|6[0-9]1[ \u00a0]\d{3}[ \u00a0]\d{3}|\d\d(?:[ \u00a0]\d\d){2,3}(?:[ \u00a0]\d(?![ \u00a0]?\d))?)(?![\d]|[ \u00a0.,\/-]\d|[ \u00a0]?(?:€|%|m²|km|euros?|communes?|habitants?|questions?|jours?|days|Tage))/g;
function tels(h) {
  return h.split(/(<a [^>]*>.*?<\/a>|<[^>]+>)/).map(function (m, i) {
    return i % 2 ? m : m.replace(TEL, function (n) { var c = n.replace(/\D/g, ""); return '<a href="tel:' + (c.length === 3 || /^116/.test(c) ? c : "+352" + c) + '">' + n.replace(/ /g, "\u00a0") + "</a>"; });
  }).join("");
}
function appels(p) { return tels(esc(p)); }
// Le texte d'une fiche, avec ses schémas (_outils/schemas.js) sous le sous-titre qu'ils expliquent.
var LISIBLE = require("./lisible.js");
function corpsFiche(id, l, corps, rendu) {
  var S = LISIBLE.SCHEMAS[id] || [], n = 0, poses = 0;
  function poser() { return S.filter(function (x) { return x.h === n; }).map(function (x) {
    if (l !== "fr") memesNombres(l + "/" + id + " (schéma)", LISIBLE.textes(x, "fr"), LISIBLE.textes(x, l));
    poses++; return LISIBLE.schema(x, l);
  }).join(""); }
  var h = corps.map(function (p, i) {
    if (p && p.h) { n++; return "<h2>" + esc(p.h) + "</h2>\n" + poser(); }
    return rendu(p) + (i === 0 ? poser() : "");
  }).join("");
  if (poses !== S.length) throw new Error("Schéma sans place : " + l + "/" + id);
  return h + (id === "banque" ? offresBanques(l) : "") + tableauFiche(id, l);
}
// Les offres ponctuelles des banques (_outils/offres_banques.js) : début, fin, et le compte à rebours.
// Le jour se lit dans le navigateur : une offre finie disparaît sans attendre une mise en ligne.
var OFFRES_B = require("./offres_banques.js");
(function () {
  var j = new Date().toISOString().slice(0, 10);
  OFFRES_B.offres.forEach(function (o) { if (o.fin && o.fin < j) console.log("Offre finie, à enlever de _outils/offres_banques.js : " + o.fr[0] + ", " + o.fin); });
  if (new Date(j) - new Date(OFFRES_B.vu) > 7 * 864e5) console.log("Offres des banques lues le " + OFFRES_B.vu + " : repasser sur leurs sites (_outils/offres_banques.js)");
})();
function offresBanques(l) {
  var X = OFFRES_B.mots[l], L = LG[l], O = OFFRES_B.offres;
  function dite(d) { var p = d.split("-"); return l === "fr" ? dateDite(d) : L.date(+p[2], L.mois[p[1] - 1], p[0]); }
  if (!O.length) return "";
  if (l !== "fr") O.forEach(function (o) { memesNombres(l + "/banque (offres)", o.fr, o[l]); });
  // Plus aucune offre en cours : le titre part avec la dernière.
  var fin = O.every(function (o) { return o.fin; }) ? O.map(function (o) { return o.fin; }).sort().pop() : "";
  return '<section class="of"' + (fin ? ' data-fin="' + fin + '"' : "") + " data-dans='" + esc(JSON.stringify(X.dans)).replace(/'/g, "&#39;") + "' data-reste='" + esc(JSON.stringify(X.reste)).replace(/'/g, "&#39;") + "'><h2 id=\"offres\">" + esc(X.titre) + "</h2>\n<ul>" + O.map(function (o) {
    var t = o[l];
    return "<li" + (o.fin ? (o.debut ? ' data-debut="' + o.debut + '"' : "") + ' data-fin="' + o.fin + '"' : "") + "><small>" + esc(t[0]) + "</small><b>" + esc(insecable(t[1])) + "</b><p>" + esc(insecable(t[2])) + "</p>" +
      (o.fin ? "<dl>" + (o.debut ? "<div><dt>" + X.debut + "</dt><dd>" + esc(dite(o.debut)) + "</dd></div>" : "") + "<div><dt>" + X.fin + "</dt><dd>" + esc(dite(o.fin)) + "</dd></div></dl><em hidden></em>" : '<p class="of-sans">' + esc(X.sans) + "</p>") +
      '<a href="' + o.lien + '" hreflang="fr" rel="noopener">' + esc(X.lien) + "</a></li>";
  }).join("\n") + '</ul>\n<p class="hint">' + esc(X.intro.replace("{vu}", dite(OFFRES_B.vu))) + "</p></section>\n" + PASSE + COMPTE;
}
var COMPTE = '<script>(function(){var d=new Date(),a=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()),s=document.querySelector(".of"),D=JSON.parse(s.getAttribute("data-dans")),R=JSON.parse(s.getAttribute("data-reste"));function n(x){return Math.round((Date.parse(x)-a)/864e5)}[].forEach.call(s.querySelectorAll("li[data-fin]"),function(e){var i=n(e.getAttribute("data-debut")),f=n(e.getAttribute("data-fin")),m=e.querySelector("em");if(f<0)return;m.textContent=(i>1?D[1].replace("#",i):i===1?D[0]:f>1?R[2].replace("#",f):R[f]);m.className=i>0?"of-tot":"";m.hidden=false})})()</script>\n';
// Le tableau comparatif d'une fiche (_outils/tableaux.js), quand elle en a un.
var TABLEAUX = require("./tableaux.js");
function tableauFiche(id, l) {
  var X = TABLEAUX[id], T = X && X[l];
  if (!X) return "";
  function mots(t) { return [t.titre, t.note].concat([].concat.apply([], t.cols), [].concat.apply([], t.lignes.map(function (r) { return [r[0]].concat(r[1].map(function (c) { return c.rien || (c.v ? c.v + " " + c.t : c); })); }))); }
  if (l !== "fr") memesNombres(l + "/" + id + " (tableau)", mots(X.fr), mots(T));
  var tel = X.tel ? '<a href="tel:+352' + X.tel.replace(/ /g, "") + '">' + X.tel.replace(/ /g, "\u00a0") + "</a>" : "";
  return "<h2>" + esc(T.titre) + "</h2>\n" + comparatif({ cle: "fiche-" + id, comparer: T.comparer, cols: T.cols.map(function (c, i) { return { nom: esc(c[0]), sous: X.liens ? '<a href="' + X.liens[i] + '" rel="noopener">' + esc(c[1]) + "</a>" : "<span>" + esc(c[1]) + "</span>" }; }),
    lignes: T.lignes.map(function (r, i) { return { nom: esc(r[0]), ic: X.ic[i], cases: r[1].map(function (c) {
      if (c.rien) return { rien: 1, h: esc(c.rien) };
      if (c.v) return { brut: 1, h: '<b class="tc-v">' + esc(insecable(c.v)) + "</b>" + esc(c.t) };
      return { h: insecable(esc(c)).replace("{tel}", tel) };
    }) }; }) }) + '<p class="hint">' + esc(T.note) + "</p>\n";
}
function fiche(f) {
  var url = SITE + "fiches/" + page(f), outil = OUTILS[f.cat] || DEFAUT, h = [];
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Fiches</a> <span aria-hidden="true">/</span> <a href="./#' + f.cat.toLowerCase() + '">' + esc(cat(f.cat)) + "</a></nav>\n");
  h.push("<h1>" + esc(f.titre) + "</h1>\n" + '<div class="detail-corps">\n<article class="detail-texte">\n<p class="chapo">' + esc(f.resume) + "</p>\n");
  var qs = KB.faq.filter(function (q) { return q.fiche === f.id; });
  h.push(raccourcis(qs.length, "Questions fréquentes", "À retenir", "Sources officielles"));
  // Sur la fiche des violences, un numéro d'urgence s'appelle d'un doigt (même règle dans app/ui.js).
  var clair = LISIBLE.lisible(f.id, "fr", function (id) { var x = KB.fiches.filter(function (y) { return y.id === id; })[0]; return x && page(x); });
  function para(p) { return f.id === "violences" ? appels(p) : tels(clair(esc(p))); }
  h.push(corpsFiche(f.id, "fr", f.corps || [], function (p) { return "<p>" + para(p) + "</p>\n"; }));
  (f.tableaux || []).forEach(function (t) { h.push(table(t)); });
  h.push(autour(f.id, "fr"));
  if (qs.length) {
    h.push('<h2 id="questions">' + (qs.length > 1 ? "Questions fréquentes" : "Question fréquente") + "</h2>\n");
    h.push(questionsPage(qs.map(function (q) { return [q.q, q.a]; }), f.id, "fr", qs.map(function (q) { return q.q; })));
  }
  h.push('</article>\n<aside class="detail-cote">\n<div class="bloc cle" id="essentiel"><h2>À retenir</h2><ul>' +
    f.aRetenir.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>\n");
  h.push('<div class="bloc" id="sources"><h2>Sources officielles</h2>' + replierSources(f.sources.map(function (s) {
    return /^https:\/\//.test(s.u || "") ? '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a>" : "<span>" + esc(s.t) + "</span>";
  }), function (n) { return "Voir les " + n + " autres sources"; }));
  // Chaque source porte déjà sa date : la mention générale vieillissait à côté.
  if (f.verifie && !f.sources.some(function (s) { return /page lue le/.test(s.t); })) { var d = f.verifie.split("-"); h.push('<p class="hint">Relevé sur ces pages en ' + MOIS[Number(d[1]) - 1] + " " + d[0] + ".</p>"); }
  h.push('</div>\n<div class="bloc"><h2>Pour aller plus loin</h2><a href="../' + outil[0] + '"><b>' + esc(outil[1]) + '</b></a><p class="hint">' + esc(outil[2]) + "</p>" +
    '<a href="../#fiche/' + f.id + '">' + (f.guide ? "La version interactive de cette fiche, étape par étape" : "Cette fiche dans le guide") + "</a></div>\n");
  if (f.pages) h.push('<div class="bloc"><h2>Sur ce site</h2>' + f.pages.map(function (p) { return '<a href="../' + p[0] + '">' + esc(p[1]) + "</a>"; }).join("\n") + "</div>\n");
  var L = w.LETTRES.liste.filter(function (l) { return l.fiche[0] === f.id; });
  if (L.length) h.push('<div class="bloc"><h2>Lettres prêtes</h2>' + L.map(function (l) { return '<a href="../lettres/#' + l.id + '">' + esc(l.titre) + "</a>"; }).join("\n") + "</div>\n");
  h.push("</aside>\n</div>\n</main>\n");
  return { fichier: "fiches/" + page(f), corps: h.join(""), rendre: function (date) {
    return tete({ sujet: f.id, tableau: !!TABLEAUX[f.id], titre: titreSeo(f), desc: f.resume, url: url, type: "article", langues: versions(f.id), ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Article", headline: titreSeo(f), description: f.resume, inLanguage: "fr", url: url, dateModified: date,
        citation: f.sources.map(function (s) { return s.u; }).filter(Boolean), publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } },
      fil([["Accueil", ""], ["Fiches", "fiches/"], [f.titre, "fiches/" + page(f)]])
    ] } }) + h.join("") + PIED;
  } };
}

var ICONES = require("./icones.js"), GROUPES = require("./groupes.js");
// La couleur d'un thème est celle de sa famille dans le menu (app/entete.css).
var COULEUR = { Administratif: "th-demarches", Sante: "th-vivre", Logement: "th-logement", Travail: "th-travail", Quotidien: "th-vivre", Impots: "th-argent", Famille: "th-vivre", Finances: "th-argent", Mobilite: "th-demarches" };
function sommaire() {
  var cats = [], n = KB.fiches.length;
  KB.fiches.forEach(function (f) { if (cats.indexOf(f.cat) === -1) cats.push(f.cat); });
  var h = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a></nav>\n<h1>Toutes les fiches</h1>\n' +
    '<p class="lead">' + n + " fiches pour vivre au Luxembourg, rangées par thème. Chacune cite ses sources officielles.</p>\n" +
    cats.map(function (c) {
      return '<section id="' + c.toLowerCase() + '"><h2>' + esc(cat(c)) + '</h2>\n<ul class="fp-liste">\n' +
        KB.fiches.filter(function (f) { return f.cat === c; }).map(function (f) {
          return '<li class="' + COULEUR[f.cat] + '"><span class="ico-c">' + ICONES.icone(ICONES.FICHES[f.id], "../") + '</span><a href="' + page(f) + '">' + esc(f.titre) + "</a><p>" + esc(f.resume) + "</p></li>";
        }).join("\n") + "\n</ul></section>\n";
    }).join("") + "</main>\n";
  var titre = "Toutes les fiches pratiques · Vivre au Luxembourg", desc = n + " fiches pratiques pour vivre au Luxembourg : démarches, logement, impôts, travail, famille, santé et transports, avec leurs sources officielles.";
  return { fichier: "fiches/index.html", corps: h, rendre: function () {
    return tete({ titre: titre, desc: desc, url: SITE + "fiches/", type: "website", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Fiches", "fiches/"]])] } }) + h + PIED;
  } };
}

// ---------- Les communes ----------
var PORTRAITS = JSON.parse(lire("_outils/portraits.json")), LOCALITES = JSON.parse(lire("_outils/localites.json"));
var LIENS_LONGS = 240; // au-delà, une note de méthode se replie
function fichierCommune(nom) {
  return nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".html";
}
// Les deux seules communes à article, comme dans app/portrait.js.
function a(nom) { return nom === "Lac de la Haute-Sûre" ? "au " + nom : (nom === "Vallée de l'Ernz" ? "dans la " + nom : "à " + (nom === "Luxembourg" ? "Luxembourg-Ville" : nom)); }
// Les phrases relevées ne gardent que <b> : ici, le texte nu.
function nu(h) { return h.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "\u00a0").replace(/&amp;/g, "&"); }
// Les chiffres de tête sont repris des phrases, jamais recalculés. Absent : pas de tuile.
var REPERES = [
  [/^<b>([^<]+)<\/b> personnes habitent la commune/, "habitants", function (x) { return x + " habitants"; }],
  [/un appartement s'y loue en moyenne <b>([^<]+)<\/b>(\s€)?\spar mois/, "loyer moyen annoncé d'un appartement, par mois", function (x) { return "loyer moyen annoncé de " + x + " pour un appartement"; }, "\u00a0€"],
  [/une? appartement est annoncé en moyenne à <b>([^<]+)<\/b>(\s€)?\sle m²/, "prix annoncé d'un appartement, le m²", function (x) { return "appartement annoncé à " + x + " le m²"; }, "\u00a0€"],
  [/^<b>([^<]+)<\/b> en transport public jusqu'au centre de Luxembourg/, "en transport public jusqu'au centre de Luxembourg", function (x) { return x + " en transport public jusqu'au centre de la capitale"; }]
];
function reperes(c) {
  var out = [];
  REPERES.forEach(function (r) { c.paras.some(function (s) { return s.ph.some(function (x) {
    var m = x[0].match(r[0]); if (!m) return false;
    var v = nu(m[1]) + (r[3] && m[1].indexOf("€") < 0 ? r[3] : ""); out.push([v, r[1], r[2](v)]); return true;
  }); }); });
  return out;
}
function commune(c) {
  var fich = fichierCommune(c.nom), url = SITE + "communes/" + fich, R = reperes(c), refs = [], h = [];
  var titre = "Vivre " + a(c.nom) + " : loyers, écoles, transports";
  var desc = c.nom + ", " + c.canton.replace(/^C/, "c") + " : " + R.map(function (r) { return r[2]; }).join(", ") + ". Écoles, prix, revenus et trajets, avec les sources.";
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Communes</a></nav>\n<h1>Vivre ' + esc(a(c.nom)) + '</h1>\n<p class="lead">' + esc(c.canton) + ". Un portrait écrit à partir des chiffres publiés, chacun avec sa source.</p>\n");
  h.push('<dl class="fp-reperes">' + R.map(function (r) { return "<div><dt>" + esc(r[1]) + "</dt><dd>" + esc(r[0]) + "</dd></div>"; }).join("") + "</dl>\n");
  h.push('<div class="detail-corps">\n<article class="detail-texte fp-portrait">\n<p class="hint">Les rangs vont du plus élevé au plus bas : le 1er est le chiffre le plus grand, pas le « meilleur ».</p>\n');
  // Les villages, ou les quartiers de la capitale : c'est sous ce nom-là que les annonces les donnent.
  var lieux = LOCALITES.lieux[c.nom];
  if (lieux.length) h.push("<p><b>" + (c.nom === "Luxembourg" ? "Ses quartiers" : "Dans la commune") + " :</b> " + esc(lieux.join(", ")) + '. <a href="https://data.public.lu/fr/datasets/registre-national-des-localites-et-des-rues/" target="_blank" rel="noopener">Registre national des localités</a>, ' + dateDite(LOCALITES.date) + ".</p>\n");
  c.paras.forEach(function (s) {
    h.push("<h2>" + esc(s.titre) + "</h2>\n");
    s.ph.forEach(function (x) {
      var n = x[1]; if (n >= 0 && refs.indexOf(n) < 0) refs.push(n);
      h.push("<p>" + x[0] + (n >= 0 ? '<sup><a href="#s' + (refs.indexOf(n) + 1) + '" aria-label="Source ' + (refs.indexOf(n) + 1) + '">' + (refs.indexOf(n) + 1) + "</a></sup>" : "") + "</p>\n");
    });
    s.notes.forEach(function (n) {
      var t = esc(PORTRAITS.textes[n]);
      h.push(t.length > LIENS_LONGS ? "<details><summary>Comment ces chiffres sont faits</summary><p>" + t + "</p></details>\n" : '<p class="hint">' + t + "</p>\n");
    });
  });
  h.push('<h2>Sources</h2>\n<ol class="fp-sources">' + refs.map(function (n, i) { return '<li id="s' + (i + 1) + '">' + esc(PORTRAITS.textes[n]) + "</li>"; }).join("\n") + "</ol>\n</article>\n");
  var ancre = encodeURIComponent(c.nom), voisines = PORTRAITS.communes.filter(function (x) { return x.canton === c.canton && x !== c; });
  function liens(l) { return l.map(function (n) { return '<a href="' + fichierCommune(n) + '">' + esc(n) + "</a>"; }).join("\n"); }
  h.push('<aside class="detail-cote">\n<div class="bloc"><h2>Aller plus loin</h2><a href="../#portrait/' + ancre + '">Voir la carte et comparer avec une autre commune</a><a href="../#trouver">La classer selon mon budget et mon travail</a><a href="loyers-et-trajets.html">Les cent communes en un tableau</a><a href="../#carte">Comparer des adresses précises</a><a href="../fiches/recherche-logement.html">Trouver un logement</a><a href="../fiches/arrivee.html">Les huit premiers jours</a></div>\n');
  if (c.proches.length) h.push('<div class="bloc"><h2>Les communes qui lui ressemblent</h2>' + liens(c.proches) + '<p class="hint">Par les salaires, la densité, l\'âge, les ménages et les prix.</p></div>\n');
  if (voisines.length) h.push('<div class="bloc"><h2>' + esc(c.canton) + "</h2>" + liens(voisines.map(function (x) { return x.nom; })) + "</div>\n");
  h.push("</aside>\n</div>\n</main>\n");
  var corps = h.join("");
  return { fichier: "communes/" + fich, corps: corps, rendre: function (date) {
    return tete({ titre: titre, desc: desc, url: url, type: "article", ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Article", headline: titre, description: desc, inLanguage: "fr", url: url, dateModified: date,
        about: { "@type": "Place", name: c.nom + ", Luxembourg" }, publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } },
      fil([["Accueil", ""], ["Communes", "communes/"], [c.nom, "communes/" + fich]])
    ] } }) + corps + PIED;
  } };
}
// Les colonnes de la liste des communes : le repère, son titre court, et si le téléphone s'en passe.
var COLONNES = [
  [REPERES[3][1], "Trajet"], [REPERES[1][1], "Loyer"], [REPERES[2][1], "Prix au m²"], [REPERES[0][1], "Habitants", true]
];
function sommaireCommunes() {
  var cantons = [];
  PORTRAITS.communes.forEach(function (c) { if (cantons.indexOf(c.canton) < 0) cantons.push(c.canton); });
  cantons.sort(function (x, y) { return x.replace(/^Canton d(e |')/, "").localeCompare(y.replace(/^Canton d(e |')/, ""), "fr"); });
  var h = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a></nav>\n<h1>Les cent communes du Luxembourg</h1>\n' +
    '<p class="lead">Habitants, loyers, écoles et trajets : un portrait par commune. Pour les classer selon votre budget et votre lieu de travail, passez par <a href="../#trouver">Trouver ma commune</a>. Pour les comparer d\'un coup d\'œil, ouvrez <a href="loyers-et-trajets.html">le tableau des loyers et des trajets</a>.</p>\n' +
    // Sans script, le champ ne servirait à rien : communes/chercher.js le montre.
    '<form id="com-cherche" class="com-cherche" role="search" hidden><label for="com-q">Commune, village ou quartier</label><input id="com-q" name="q" type="search" autocomplete="off" placeholder="Bereldange, Belair, Wiltz…"></form>\n<p id="com-dit" class="hint" role="status"></p>\n' +
    '<p class="hint com-legende">Trajet en transport public jusqu\'au centre de la capitale. Loyer moyen annoncé d\'un appartement, par mois. Prix annoncé d\'un appartement.</p>\n' +
    cantons.map(function (k) {
      return "<section><h2>" + esc(k) + '</h2>\n<table class="com-t"><thead><tr><th scope="col">Commune</th>' + COLONNES.map(function (x) { return '<th scope="col"' + (x[2] ? ' class="com-l"' : "") + ">" + x[1] + "</th>"; }).join("") + "</tr></thead><tbody>\n" + PORTRAITS.communes.filter(function (c) { return c.canton === k; }).map(function (c) {
        var R = reperes(c);
        return '<tr data-l="' + esc(LOCALITES.lieux[c.nom].concat(LOCALITES.autres[c.nom] || []).join("|")) + '"><th scope="row"><a href="' + fichierCommune(c.nom) + '">' + esc(c.nom) + "</a></th>" + COLONNES.map(function (x) {
          var r = R.filter(function (y) { return y[1] === x[0]; })[0];
          // Une donnée absente se dit, elle ne laisse pas une case vide.
          return "<td" + (x[2] ? ' class="com-l"' : "") + ">" + (r ? esc(r[0]) : c.nom === "Luxembourg" && /trajet|transport/.test(x[0]) ? "sur place" : '<span class="com-vide">non publié</span>') + "</td>";
        }).join("") + "</tr>";
      }).join("\n") + "\n</tbody></table></section>\n";
    }).join("") + '</main>\n<script src="chercher.js?v=1" defer></script>\n';
  var titre = "Où vivre au Luxembourg : les cent communes, loyers et trajets", desc = "Les cent communes du Luxembourg, canton par canton : habitants, loyer moyen annoncé, prix au m² et temps de trajet jusqu'à la capitale, avec les sources.";
  return { fichier: "communes/index.html", corps: h, rendre: function () {
    return tete({ titre: titre, desc: desc, url: SITE + "communes/", type: "website", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Communes", "communes/"]])] } }) + h + PIED;
  } };
}

// ---------- Les deux tableaux ----------
function eur(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€"; }
function lien(u, t) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + "</a>"; }
function graphe(titre, desc, url, date, chemin) {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: titre, description: desc, inLanguage: "fr", url: url, dateModified: date, publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } }, fil(chemin)] };
}

// Du brut au net : les chiffres sortent du simulateur, jamais recopiés. Les
// années qu'il connaît y passent toutes, la plus récente d'abord.
var BRUTS = []; for (var bn = 3000; bn < 6000; bn += 250) BRUTS.push(bn); for (; bn <= 12000; bn += 500) BRUTS.push(bn);
function loisSalaire() {
  return w.AVANTAGES.liste.filter(function (a) { return a.id === "cis"; })[0].sources.concat(KB.fiches.filter(function (f) { return f.id === "cout_vie"; })[0].sources).filter(function (s, i, l) {
    return /legilux/.test(s.u) && !/tabac|soldes|consommation/.test(s.t) && l.map(function (x) { return x.u; }).indexOf(s.u) === i; });
}
// Ce qu'il reste d'un brut, en part : un petit chiffre gris à côté du net.
function part(n, brut, l) { return ' <span class="part">' + Math.round(n / brut * 100) + (l === "en" ? "%" : "\u00a0%") + "</span>"; }
// La barre du brut au net, au-dessus du détail. app/net.js la fait bouger avec les réponses.
var BARRE_NET = { fr: ["Net", "Cotisations", "Impôt"], en: ["Net", "Contributions", "Tax"], pt: ["Líquido", "Contribuições", "Imposto"], de: ["Netto", "Beiträge", "Steuer"], it: ["Netto", "Contributi", "Imposta"], es: ["Neto", "Cotizaciones", "Impuesto"] };
function barreNet(x, l) {
  var b = x.brut, v = [x.netMensuel * 12 / b, (x.cotisations + x.dependance) / b, (x.impotTotal - x.credits) / b];
  function pc(p) { return Math.round(p * 100) + (l === "en" ? "%" : "\u00a0%"); }
  return '<div class="net-barre" id="net-barre" aria-hidden="true"><div>' + v.map(function (p, i) { return '<i class="n' + i + '" style="--p:' + (p * 100).toFixed(1) + '"></i>'; }).join("") + "</div><p>" + v.map(function (p, i) { return '<span class="n' + i + '">' + BARRE_NET[l][i] + "<b>" + pc(p) + "</b></span>"; }).join("") + "</p></div>\n";
}
function salaires() {
  var S = w.SIM, annees = S.annees().slice().reverse(), url = SITE + "salaire-net/", h = [];
  function net(brut, classe) { return S.calcul({ brut: brut * 12, classe: classe, mois: 12, forfaits: true }).netMensuel; }
  function tableau(an) {
    S.choisirAnnee(an);
    return table({ titre: "Net par mois, règles de " + an, colonnes: ["Brut par mois", "Classe 1", "Classe 1a", "Classe 2"],
      lignes: BRUTS.map(function (b) { return [eur(b)].concat(["classe1", "classe1a", "classe2"].map(function (c) { return { h: eur(net(b, c)) + part(net(b, c), b, "fr") }; })); }) }).replace("<h3>", "<h2>").replace("</h3>", "</h2>");
  }
  var tables = annees.map(tableau), an = annees[0];
  S.choisirAnnee(an);
  var x = S.calcul({ brut: 60000, classe: "classe1", mois: 12, forfaits: true }), manque = S.nonPublie(), net5 = eur(x.netMensuel);
  // Chaque ligne est arrondie : la somme peut différer d'un euro, on le dit.
  var detail = table({ titre: "D'où vient ce net : 5\u00a0000\u00a0€ brut, classe 1, en " + an, colonnes: ["Par mois", ""], lignes: [
    ["Salaire brut", eur(5000)], ["Cotisations maladie et pension", "- " + eur(x.cotisations / 12)], ["Assurance dépendance", "- " + eur(x.dependance / 12)],
    ["Impôt, fonds pour l'emploi compris", "- " + eur(x.impotTotal / 12)], ["Crédits d'impôt", "+ " + eur(x.credits / 12)], ["Net", net5]
  ] }).replace(/^<h3>.*<\/h3>\n/, "").replace('class="table-wrap', 'id="net-detail" aria-live="polite" class="table-wrap');
  var titre = "Du brut au net au Luxembourg : le tableau " + an, desc = "Combien reste-t-il d'un salaire brut au Luxembourg en " + an + " ? Le net mensuel de 3\u00a0000 à 12\u00a0000\u00a0€ brut, en classe 1, 1a et 2. En classe 1, 5\u00a0000\u00a0€ brut donnent environ " + net5 + " net.";
  var loi = loisSalaire();
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="../#simulateur">Simulateur</a></nav>\n<h1>Du brut au net</h1>\n<div class="detail-corps">\n<article class="detail-texte">\n');
  h.push('<p class="chapo">Avec les règles de ' + an + ", 5\u00a0000\u00a0€ brut par mois donnent environ <b>" + net5 + " net</b> à une personne en classe 1. Voici les autres salaires, par classe d'impôt.</p>\n");
  h.push('<h2 id="calcul">Votre salaire</h2>\n<form id="net-form" class="fp-net" data-an="' + an + '" hidden><label>Brut par mois, en euros<input name="brut" type="number" inputmode="numeric" min="0" step="50" value="5000"></label><label>Classe d\'impôt<select name="classe"><option value="classe1">Classe 1</option><option value="classe1a">Classe 1a</option><option value="classe2">Classe 2</option></select></label><label>Mois payés par an<select name="mois"><option>12</option><option>13</option><option>14</option></select></label></form>\n' + barreNet(x, "fr"));
  h.push(detail + '<p class="hint">Chaque ligne est arrondie à l\'euro, la somme peut donc s\'écarter d\'un euro.</p>\n');
  h.push(tables[0]);
  h.push('<p class="hint">Classe 2 : le couple est imposé ensemble et ce salaire est son seul revenu. Avec deux salaires, l\'impôt est plus élevé : le <a href="../#simulateur">simulateur</a> fait le calcul à deux.</p>\n');
  tables.slice(1).forEach(function (t) { h.push(t); });
  h.push("<h2>Ce que ces chiffres supposent</h2>\n<ul><li>Un salaire payé sur 12 mois, sans prime ni avantage en nature.</li><li>Un salarié du secteur privé, sans crédit d'impôt monoparental.</li><li>Les deux forfaits de base : 540\u00a0€ de frais d'obtention et 480\u00a0€ de dépenses spéciales par an.</li>" + (S.params().cissmMoisS2 ? "<li>Pour les salaires les plus bas, une moyenne sur l'année : un crédit d'impôt change en cours d'année " + an + ".</li>" : "") + "</ul>\n");
  h.push("<p>C'est une estimation, elle ne remplace ni une fiche de paie ni un calcul de l'administration." + (manque ? " " + esc(manque) : "") + "</p>\n");
  h.push('</article>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Votre cas exact</h2><a href="../#simulateur"><b>Ouvrir le simulateur</b></a><p class="hint">Deux salaires, treizième mois, régime des impatriés, parent seul.</p><a href="../#budget"><b>Mon budget</b></a><p class="hint">Ce qui reste après le loyer, dans la commune de votre choix.</p></div>\n');
  h.push('<div class="bloc"><h2>Sources officielles</h2>' + lien("https://impotsdirects.public.lu/fr/baremes.html", "Administration des contributions directes, barèmes") + "\n" + loi.map(function (s) { return lien(s.u, s.t); }).join("\n") + "</div>\n");
  h.push('<div class="bloc"><h2>À lire ensuite</h2><a href="../fiches/impots-classes.html">Classes d\'impôt</a><a href="../fiches/deductions.html">Ce qui réduit votre impôt</a><a href="../fiches/cout-vie.html">Salaire, coût de la vie et indexation</a><a href="../communes/loyers-et-trajets.html">Loyers et trajets des cent communes</a></div>\n</aside>\n</div>\n</main>\n');
  h.push('<script src="../' + v("app/bareme.js") + '"></script>\n<script src="../' + v("app/simulateur.js") + '"></script>\n<script src="../app/net.js?v=2"></script>\n');
  var corps = h.join("");
  return { fichier: "salaire-net/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: titre, desc: desc, url: url, type: "article", langues: versionsOutil("salaire"), ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Du brut au net", "salaire-net/"]]) }) + corps + PIED;
  } };
}

// Les cent communes côte à côte. Lisible sans script ; communes/tri.js ajoute le tri.
function rangsCommunes() {
  var C = w.COMMUNES, T = w.TRAJET;
  function min(r) { return r && !r.place ? r.min : null; }
  var l = C.communes.map(function (c) {
    var cap = T.entre(c.nom, "Luxembourg");
    return { nom: c.nom, canton: c.canton, sur: cap && cap.place, v: [c.i.loyer_appt, c.i.prix_appt_m2, c.i.prix_maison_m2, min(cap), min(T.versQuartier(c.nom, "Kirchberg"))] };
  });
  // La capitale en tête, puis de la plus proche à la plus lointaine.
  return l.sort(function (x, y) { return (x.sur ? -1 : x.v[3] === null ? 999 : x.v[3]) - (y.sur ? -1 : y.v[3] === null ? 999 : y.v[3]) || x.nom.localeCompare(y.nom, "fr"); });
}
// L'ordre des colonnes à l'écran : le trajet suit le loyer, sinon le téléphone le cache à droite.
var ORDRE_COMMUNES = [0, 3, 1, 2, 4];
// Les réponses au-dessus du tableau des communes, dans les six langues.
var FILTRE_FR = { titre: "Trouver des communes dans votre budget", loyer: "Loyer maximum, en euros", vers: "Trajet vers", lieux: ["La capitale", "Le Kirchberg"], min: "Trajet maximum", tous: "Sans limite", n: "Communes trouvées : #.", sans: "Sans chiffre publié, donc non montrées : #." };
var CHERCHER = { fr: "Nom de la commune", en: "Name of the commune", pt: "Nome da comuna", de: "Name der Gemeinde", it: "Nome del comune", es: "Nombre del municipio" };
var EPINGLER = { fr: "Garder # en haut pour comparer", en: "Keep # at the top to compare", pt: "Manter # em cima para comparar", de: "# oben behalten zum Vergleichen", it: "Tenere # in alto per confrontare", es: "Mantener # arriba para comparar" };
function filtreCommunes(F, l) {
  return '<form id="com-filtre" class="fp-net" data-n="' + F.n + '" data-sans="' + F.sans + '" hidden aria-label="' + esc(F.titre) + '"><label>' + CHERCHER[l] + '<input name="nom" type="search" autocomplete="off" placeholder="Mamer"></label><label>' + F.loyer + '<input name="loyer" type="number" inputmode="numeric" min="0" step="50" placeholder="1500"></label><label>' + F.vers + '<select name="vers"><option value="2">' + F.lieux[0] + '</option><option value="5">' + F.lieux[1] + '</option></select></label><label>' + F.min + '<select name="min"><option value="0">' + F.tous + "</option>" + [20, 30, 45, 60, 90].map(function (n) { return '<option value="' + n + '">' + n + " min</option>"; }).join("") + '</select></label></form>\n<p id="com-dit" class="hint" role="status"></p>\n';
}
function tableauCommunes() {
  var C = w.COMMUNES, T = w.TRAJET, url = SITE + "communes/loyers-et-trajets.html";
  var COLS = [["Loyer", "Loyer annoncé d'un appartement, par mois"], ["Appartement, le m²", "Prix annoncé d'un appartement, le m²"], ["Maison, le m²", "Prix annoncé d'une maison, le m²"], ["Vers la capitale", "Transport public jusqu'au centre de Luxembourg"], ["Vers le Kirchberg", "Transport public jusqu'au Kirchberg"]];
  var l = rangsCommunes();
  var publies = l.filter(function (x) { return x.v[0] != null; }).length;
  function cel(x, i) {
    var n = x.v[i];
    if (i === 3 && x.sur) return '<td class="num" data-v="0">sur place</td>';
    if (n == null) return '<td class="num vide">' + (i < 3 ? "non publié" : "non trouvé") + "</td>";
    return '<td class="num" data-v="' + n + '">' + (i < 3 ? eur(n) : T.duree(n)) + "</td>";
  }
  var h = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Communes</a></nav>\n<h1>Loyers et trajets des cent communes</h1>\n' +
    '<p class="lead">Ce que coûte un logement, et le temps pour rejoindre la capitale en transport public. Touchez un titre de colonne pour trier.</p>\n' +
    filtreCommunes(FILTRE_FR, "fr") +
    '<div class="table-wrap fp-large" tabindex="0" role="region" aria-label="Tableau des cent communes"><table id="tab-communes" data-epingler="' + EPINGLER.fr + '"><thead><tr><th>Commune</th>' +
    ORDRE_COMMUNES.map(function (i) { var c = COLS[i]; return '<th class="num" title="' + esc(c[1]) + '">' + esc(c[0]) + "</th>"; }).join("") + "</tr></thead><tbody>\n" +
    l.map(function (x) { return '<tr><th scope="row"><a href="' + fichierCommune(x.nom) + '">' + esc(x.nom) + "</a></th>" + ORDRE_COMMUNES.map(function (i) { return cel(x, i); }).join("") + "</tr>"; }).join("\n") +
    "\n</tbody></table></div>\n<h2>Comment lire ce tableau</h2>\n<ul><li>Les loyers et les prix sont ceux des annonces, pas des contrats signés. Le loyer est celui d'un appartement, hors charges, toutes tailles confondues : une commune où l'on loue surtout des studios paraît moins chère.</li><li>Le loyer n'est publié que pour " + publies + " communes sur 100. Ailleurs il y a trop peu d'annonces, et le tableau l'écrit au lieu d'estimer.</li><li>" + "Les trajets sont calculés d'arrêt à arrêt, un matin de semaine, d'après les horaires officiels. La marche depuis chez vous s'ajoute.</li></ul>\n" +
    '<p class="hint">Sources : ' + ["loyer_appt", "prix_appt_m2", "prix_maison_m2"].map(function (id) { return esc(C.indicateurs.filter(function (i) { return i.id === id; })[0].source); }).join(" ; ") + ". " + esc(T.source()) + "</p>\n" +
    '<p><a href="../#trouver"><b>Classer les communes selon mon budget et mon travail</b></a></p>\n</main>\n<script src="tri.js?v=3"></script>\n<script src="../app/filtre.js?v=2"></script>\n';
  var titre = "Loyers et trajets des cent communes du Luxembourg", desc = "Loyer annoncé, prix au m² et temps de transport public jusqu'à la capitale et au Kirchberg, pour les cent communes du Luxembourg, dans un tableau à trier.";
  return { fichier: "communes/loyers-et-trajets.html", corps: h, rendre: function (date) {
    return tete({ titre: titre, desc: desc, url: url, type: "article", langues: versionsOutil("communes"), ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Communes", "communes/"], ["Loyers et trajets", "communes/loyers-et-trajets.html"]]) }) + h + PIED;
  } };
}

// ---------- La page des sources ----------
// Tirée de sources/registre.json, que _outils/sources.js tient à jour : quelles
// pages officielles le site cite, quand elles ont été ouvertes, et ce qui a bougé.
function dateDite(d) { var p = d.split("-"); return (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[p[1] - 1] + " " + p[0]; }
function pageSources() {
  var R = JSON.parse(fs.readFileSync(path.join(RACINE, "sources/registre.json"), "utf8"));
  var H = fs.readFileSync(path.join(RACINE, "sources/historique.jsonl"), "utf8").trim().split("\n").map(JSON.parse);
  var U = Object.keys(R.pages).filter(function (u) { return R.pages[u].ou.length && R.pages[u].titre; }), sites = {};
  U.forEach(function (u) { var h = u.split("/")[2].replace(/^www\./, ""); (sites[h] = sites[h] || []).push(u); });
  var noms = Object.keys(sites).sort(function (a, b) { return sites[b].length - sites[a].length || (a < b ? -1 : 1); });
  function usages(p) {
    return p.ou.map(function (o) {
      var id = o.split("/")[1], f;
      if (/^fiche\//.test(o)) { f = KB.fiches.filter(function (x) { return x.id === id; })[0]; return f && '<a href="../fiches/' + page(f) + '">' + esc(f.titre) + "</a>"; }
      if (/^avantages\//.test(o)) { f = w.AVANTAGES && w.AVANTAGES.liste.filter(function (x) { return x.id === id; })[0]; return '<a href="../#avantages/' + id + '">' + esc(f ? f.titre : "Économies et avantages") + "</a>"; }
      return null;
    }).filter(Boolean).filter(function (x, i, t) { return t.indexOf(x) === i; }).join(", ");
  }
  var bouge = H.filter(function (e) { return (e.type === "changée" || e.type === "ne répond plus" || e.type === "relue") && R.pages[e.u]; }).slice(-30).reverse();
  var titre = "Les sources du guide", desc = "Les pages officielles que cite Vivre au Luxembourg, classées par site, avec la date de la dernière vérification.";
  var corps = '<main id="contenu" class="fp">\n' + '<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <span>Sources</span></nav>\n' +
    "<h1>" + titre + '</h1>\n<p class="lead">' + U.length + " pages citées, presque toutes de l'administration luxembourgeoise. Un programme les ouvre chaque jour : quand le texte d'une page change, les fiches qui s'en servent sont à relire. Dernier passage le " + dateDite(R.passage) + ".</p>\n" +
    (bouge.length ? "<h2>Ce qui a bougé</h2>\n<ul class=\"src-liste\">\n" + bouge.map(function (e) { return "<li><b>" + dateDite(e.le) + "</b> : " + (e.type === "relue" ? "relue" : e.type) + ', <a href="' + esc(e.u) + '">' + esc(R.pages[e.u].titre || e.u) + "</a></li>"; }).join("\n") + "\n</ul>\n" : "") +
    noms.map(function (h) {
      return "<h2>" + esc(h) + "</h2>\n<ul class=\"src-liste\">\n" + sites[h].map(function (u) {
        var p = R.pages[u], etat = p.code === 200 ? "ouverte le " + dateDite(p.vueLe) : p.casseeLe ? "ne répond plus depuis le " + dateDite(p.casseeLe) : p.code === -1 ? "hors de portée du programme, à ouvrir soi-même" : "pas de réponse au dernier passage", us = usages(p);
        return '<li><a href="' + esc(u) + '">' + esc(p.titre) + "</a><p>" + etat + (p.modifiee ? ", mise à jour par le site le " + dateDite(p.modifiee) : "") + (p.aRelire ? ", <b>a changé, à relire</b>" : "") + (us ? ". Sert à : " + us : "") + ".</p></li>";
      }).join("\n") + "\n</ul>\n";
    }).join("") + "</main>\n";
  return { fichier: "sources/index.html", corps: corps, rendre: function () {
    return tete({ titre: titre + " : pages officielles vérifiées chaque jour", desc: desc, url: SITE + "sources/", type: "website", ld: { "@context": "https://schema.org", "@graph": [fil([["Sources", "sources/"]])] } }) + corps + PIED;
  } };
}

// ---------- Les fiches traduites ----------
// Une barre à elles : celle du site est en français, ses menus aussi. Le thème
// choisi dans le guide s'applique ici comme ailleurs.
// Un dessin et non un emoji : Windows affiche les drapeaux emoji en deux lettres.
// Le nom de la langue reste écrit à côté, le drapeau est donc muet pour un lecteur d'écran.
function drapeau(l) { return '<img class="drapeau" src="../assets/drapeaux/' + l + '.svg" alt="" width="20" height="15">'; }
// Les familles du menu, avec les noms des guides et des outils traduits (MENU, langues.js). Une
// fiche absente d'une langue disparaît de son menu, sans lien mort. ici : la page que l'on lit.
function famillesTrad(l, ici) {
  var T = TRAD[l], O = OUTILS_LANGUES[l];
  return '<div class="en-familles" id="en-familles">' + LG.MENU.map(function (m, i) {
    var dedans = false, liens = m.slice(1).map(function (c) {
      var o = c.indexOf("outil:") === 0 && O[c.slice(6)], f = o ? { fichier: o.fichier, titre: c === "outil:questions" ? o.court : o.h1 } : T[c];
      if (!f) return "";
      var la = ici === l + "/" + f.fichier + ".html"; if (la) dedans = true;
      return '<a href="' + f.fichier + '.html"' + (la ? ' aria-current="page"' : "") + ">" + ICONES.icone(o ? ICONES.OUTILS[c.slice(6)] : ICONES.FICHES[c], "../").replace(/^/, '<span class="ico-c">') + "</span><b>" + esc(f.titre) + "</b></a>";
    }).join("");
    if (!LG[l].familles[i]) throw new Error(l + " : famille du menu sans nom, " + m[0]);
    return '<details class="en-f th-' + m[0] + '"><summary' + (dedans ? ' class="actif"' : "") + ">" + esc(LG[l].familles[i]) + '<span class="chev" aria-hidden="true"></span></summary><div class="menu"><div class="mn-vue" aria-hidden="true"><img src="../assets/menu/' + (m[0] === "aide" ? "informer" : m[0]) + '.jpg" alt="" loading="lazy" width="560" height="315"><span>' + esc(LG[l].familles[i]) + "</span><em>" + esc(LG[l].dits[i]) + '</em></div><div class="mn-items">' + liens + "</div></div></details>";
  }).join("") + "</div>";
}
function enteteTrad(l, langues) {
  var L = LG[l];
  return '<header class="top"><div class="top-in"><a class="brand" href="./" aria-label="' + esc(L.accueilAria) + '">' +
  '<span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.6 8.4 13.4 13.4 8.4 15.6 10.6 10.6z" fill="currentColor"/></svg></span>' +
  '<span class="brand-lock"><span class="brand-txt">' + L.marque[0] + '</span> <span class="brand-desc">' + L.marque[1] + "</span></span></a>" +
  '<nav class="en-nav" aria-label="' + L.menu + '"><button type="button" class="en-menu" aria-expanded="false" aria-controls="en-familles" hidden>Menu</button>' + famillesTrad(l, langues && langues[l]) + '<details class="langues"><summary aria-label="' + L.choix + " : " + LG.NOMS[l] + '">' + drapeau(l) + l.toUpperCase() + "</summary><div>" +
  Object.keys(SOMMAIRES).filter(function (x) { return x !== l; }).map(function (x) { return '<a href="../' + (langues[x] || SOMMAIRES[x]) + '" lang="' + x + '" hreflang="' + x + '">' + drapeau(x) + LG.NOMS[x] + "</a>"; }).join("") + "</div></details></nav></div></header>\n" +
  '<script>try{var t=localStorage.getItem("luxguide.theme.v1");if(t==="clair"||t==="sombre")document.documentElement.setAttribute("data-theme",t==="clair"?"light":"dark")}catch(e){}' +
  "</script>\n<script src=\"../app/menu.js?v=1\" defer></script>\n\n";
}
// Les langues ne sont proposées qu'une fois, par le bouton de l'en-tête : on ne change pas de
// langue à chaque page. Ne pas remettre de rangée de langues dans le fil ni dans le pied.
function piedTrad(l) {
  return '\n<footer class="fp-pied"><p>' + LG[l].pied + '</p>\n<p><a href="./">' + LG[l].piedToutes + '</a> <a href="' + OUTILS_LANGUES[l].questions.fichier + '.html">' + OUTILS_LANGUES[l].questions.court + "</a> " +
    ' <a href="#" data-cookies>Cookies</a></p></footer>\n</body>\n</html>\n';
}
function lue(t, l) {
  var m = t.match(/lue? le (\d+) (\S+) (\d{4})\)/), L = LG[l];
  return m ? L.lue + " " + L.date(m[1], L.mois[MOIS.indexOf(m[2])], m[3]) : "";
}
// La langue d'une page officielle, d'après son adresse. Dans le doute, on ne dit rien.
function langueSource(u) {
  if (/\/en[\/.]/.test(u)) return "en";
  if (/\/de[\/.]|\.de\//.test(u)) return "de";
  return /\/fr[\/.]|\.fr\/|\/\/([\w-]+\.)*(public|gouvernement|etat|chd)\.lu\//.test(u) ? "fr" : "";
}
// Les outils du site sont en français, mais ce sont surtout des chiffres et des cartes.
var OUTILS_TRAD = ["../salaire-net/", "../communes/loyers-et-trajets.html", "../#trouver", "../#cartes"];
// Les outils qui existent dans la langue d'abord ; les autres s'ouvrent en français, on le dit.
function outilsDe(l) {
  var O = OUTILS_LANGUES[l], x = OUTILS_TRAD.map(function (u, i) {
    var n = LG[l].liens[i], o = [O.salaire, O.communes][i];
    return { quoi: ["salaire", "communes"][i] || (/immat/.test(u) ? "voiture" : /pr[eé]voy/.test(u) ? "epargne" : "carte"), u: o ? o.fichier + ".html" : u, la: o ? "" : ' hreflang="fr"', t: n[0] + (o ? "" : " (" + LG[l].source.fr + ")"), d: n[1] };
  });
  return x.slice(0, 2).concat(["lettres", "echeances", "loyer", "frontaliers", "epargne", "vie", "acte", "plan"].map(function (q) { return { quoi: q, u: O[q].fichier + ".html", la: "", t: O[q].h1, d: O[q].court }; }), x.slice(2));
}
// À côté d'une fiche, les noms suffisent : les descriptions sont sur le sommaire.
function outilsTrad(l) { return "<h2>" + LG[l].outils + "</h2>" + outilsDe(l).map(function (o) { return '<a href="' + o.u + '"' + o.la + ">" + o.t + "</a>"; }).join("\n"); }
// ---------- Les deux tableaux, dans les autres langues ----------
function eurL(l, n) { var s = String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, l === "en" ? "," : l === "pt" ? "\u00a0" : "."); return l === "en" ? "€" + s : s + "\u00a0€"; }
function pageOutil(l, quoi, titre, desc, corps, css) {
  var fich = l + "/" + OUTILS_LANGUES[l][quoi].fichier + ".html", url = SITE + fich;
  return { fichier: fich, corps: corps, rendre: function (date) {
    return tete({ la: l, sujet: quoi, titre: titre, desc: desc, url: url, type: "article", css: css, tableau: quoi === "vie", langues: versionsOutil(quoi), ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Article", headline: titre, description: desc, inLanguage: l, url: url, dateModified: date, publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } },
      fil([[LG[l].index.ariane, l + "/"], [OUTILS_LANGUES[l][quoi].h1, fich]])] } }) + corps + piedTrad(l);
  } };
}
function debutOutil(l, h1, fr) {
  return '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="' + LG[l].fil + '"><a href="./">' + LG[l].toutes + "</a></nav>\n<h1>" + esc(h1) + "</h1>\n";
}
function salaireTrad(l) {
  var S = w.SIM, X = OUTILS_LANGUES[l].salaire, L = LG[l], annees = S.annees().slice().reverse(), an = annees[0], h = [], CL = ["classe1", "classe1a", "classe2"];
  function calc(brut, classe) { return S.calcul({ brut: brut * 12, classe: classe, mois: 12, forfaits: true }); }
  function e(n) { return eurL(l, n); }
  var tables = annees.map(function (a) {
    S.choisirAnnee(a);
    return table({ titre: X.tableau(a), colonnes: [X.colonne].concat(X.classes), lignes: BRUTS.map(function (b) { return [e(b)].concat(CL.map(function (c) { var n = calc(b, c).netMensuel; return { h: e(n) + part(n, b, l) }; })); }) }).replace("<h3>", "<h2>").replace("</h3>", "</h2>");
  });
  S.choisirAnnee(an);
  var x = calc(5000, "classe1"), net5 = e(x.netMensuel), reserve = S.nonPublie();
  if (reserve && reserve !== OUTILS_LANGUES.RESERVE) throw new Error("La réserve du simulateur a changé : relire nonPublie dans _outils/outils_langues.js, puis RESERVE = " + JSON.stringify(reserve));
  h.push(debutOutil(l, X.h1, "../salaire-net/") + '<div class="detail-corps">\n<article class="detail-texte">\n<p class="chapo">' + X.chapo(an, net5) + "</p>\n<h2>" + X.calcul(an) + "</h2>\n");
  // Sans script, le formulaire ne servirait à rien : app/net.js le montre.
  h.push('<form id="net-form" class="fp-net" data-an="' + an + '" hidden><label>' + X.brut + '<input name="brut" type="number" inputmode="numeric" min="0" step="50" value="5000"></label><label>' + X.classe + '<select name="classe">' +
    X.classes.map(function (c, i) { return '<option value="' + CL[i] + '">' + c + "</option>"; }).join("") + "</select></label><label>" + X.mois + '<select name="mois"><option>12</option><option>13</option><option>14</option></select></label></form>\n');
  var montants = ["", "- ", "- ", "- ", "+ ", ""], vals = [5000, x.cotisations / 12, x.dependance / 12, x.impotTotal / 12, x.credits / 12, x.netMensuel];
  h.push(barreNet(x, l) + '<div class="table-wrap tient" id="net-detail" aria-live="polite"><table><thead><tr><th>' + X.par + '</th><th class="num">€</th></tr></thead><tbody>\n' + X.lignes.map(function (t, i) { return "<tr" + (i === 5 ? ' class="total"' : "") + "><td>" + esc(t) + '</td><td class="num">' + montants[i] + e(vals[i]) + "</td></tr>"; }).join("\n") + "\n</tbody></table></div>\n");
  h.push('<p class="hint">' + X.arrondi + '</p>\n<p><a href="' + TRAD[l].impots_classes.fichier + '.html"><b>' + X.classeAide + "</b></a></p>\n");
  h.push(tables[0] + '<p class="hint">' + X.deux + "</p>\n" + tables.slice(1).join(""));
  h.push("<h2>" + X.suppose + "</h2>\n<ul>" + X.hypotheses.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>\n<p>" + X.estimation + (reserve ? " " + X.nonPublie : "") + "</p>\n");
  var src = [{ t: "Administration des contributions directes, barèmes", u: "https://impotsdirects.public.lu/fr/baremes.html" }].concat(loisSalaire());
  if (X.sources && X.sources.length !== src.length) throw new Error(l + "/salaire : " + src.length + " sources attendues");
  h.push('</article>\n<aside class="detail-cote">\n<div class="bloc"><h2>' + L.sources + "</h2>" + src.map(function (s, i) {
    return lien(s.u, (X.sources ? X.sources[i] : s.t.replace(/ \([^()]*lue? le [^)]*\)$/, "")) + " (" + [L.source.fr, lue(s.t, l)].filter(Boolean).join(", ") + ")").replace("<a ", '<a hreflang="fr" '); }).join("\n") + "</div>\n");
  h.push('<div class="bloc"><h2>' + L.suite + "</h2>" + ["impots_classes", "deductions", "conseil_fiscal", "contrat_travail"].filter(function (id) { return TRAD[l][id]; }).map(function (id) { return '<a href="' + TRAD[l][id].fichier + '.html">' + esc(TRAD[l][id].titre) + "</a>"; }).join("\n") + "</div>\n</aside>\n</div>\n</main>\n");
  h.push('<script src="../' + v("app/bareme.js") + '"></script>\n<script src="../' + v("app/simulateur.js") + '"></script>\n<script src="../app/net.js?v=2"></script>\n');
  return pageOutil(l, "salaire", X.titre(an), X.desc(an, net5), h.join(""));
}
function communesTrad(l) {
  var X = OUTILS_LANGUES[l].communes, lieu = TRAD[l].choisir_commune || TRAD[l].recherche_logement, rangs = rangsCommunes(), publies = rangs.filter(function (x) { return x.v[0] != null; }).length;
  var s = w.TRAJET.source(), m = s.match(/(gtfs-[\d-]+\.zip).*?(\d\d)\/(\d\d)\/(\d{4})/);
  if (!m) throw new Error("Source des trajets illisible : " + s);
  var h = debutOutil(l, X.h1, "../communes/loyers-et-trajets.html") + '<p class="lead">' + X.chapo + "</p>\n" +
    filtreCommunes(X.filtre, l) +
    '<div class="table-wrap fp-large" tabindex="0" role="region" aria-label="' + X.region + '"><table id="tab-communes" data-epingler="' + EPINGLER[l] + '"><thead><tr>' + "<th>" + X.cols[0] + "</th>" + ORDRE_COMMUNES.map(function (i) { return '<th class="num">' + X.cols[i + 1] + "</th>"; }).join("") + "</tr></thead><tbody>\n" +
    rangs.map(function (x) { return '<tr><th scope="row"><a href="../communes/' + fichierCommune(x.nom) + '" hreflang="fr">' + esc(x.nom) + "</a></th>" + ORDRE_COMMUNES.map(function (i) {
      var n = x.v[i];
      if (i === 3 && x.sur) return '<td class="num" data-v="0">' + X.place + "</td>";
      return n == null ? '<td class="num vide">' + X.non[i < 3 ? 0 : 1] + "</td>" : '<td class="num" data-v="' + n + '">' + (i < 3 ? eurL(l, n) : w.TRAJET.duree(n)) + "</td>";
    }).join("") + "</tr>"; }).join("\n") +
    "\n</tbody></table></div>\n<h2>" + X.lire + "</h2>\n<ul>" + X.notes(publies).map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ul>\n<p class="hint">' + X.source(m[1], LG[l].date(+m[2], LG[l].mois[+m[3] - 1], m[4])) + "</p>\n" +
    '<p><a href="' + lieu.fichier + '.html"><b>' + esc(lieu.titre) + "</b></a></p>\n</main>\n" + '<script src="../communes/tri.js?v=3"></script>\n' + '<script src="../app/filtre.js?v=2"></script>\n';
  return pageOutil(l, "communes", X.titre, X.desc, h);
}
// Les questions des fiches traduites. En tête, la première traduite de chaque thème des forums.
function questionsTrad(l) {
  var X = OUTILS_LANGUES[l].questions, L = LG[l], T = TRAD[l], par = {}, themes = [], n = 0, h = [];
  Object.keys(T).forEach(function (id) {
    var t = T[id], qs = questionsDe(id);
    if (themes.indexOf(t.theme) < 0) themes.push(t.theme);
    t.faq.forEach(function (x, i) { var q = l === "en" ? [qs[i].q, x[0], x[1]] : x; n++; par[q[0]] = { q: q[1], a: q[2], id: id, theme: t.theme }; });
  });
  var tete1 = [];
  require("./forums.js").THEMES.forEach(function (th) { var q = th.questions.concat(th.plus || []).filter(function (q) { return par[q] && tete1.indexOf(q) < 0; })[0]; if (q) tete1.push(q); });
  function une(k) { var x = par[k]; return '<details class="qu-plus" id="' + ancre(x.q) + '"><summary>' + esc(x.q) + "</summary><p>" + appels(x.a) + '</p><p class="qu-suite"><a href="' + T[x.id].fichier + '.html">' + X.guide + ": " + esc(T[x.id].titre) + "</a></p></details>"; }
  h.push(debutOutil(l, X.h1, "../questions/") + '<p class="lead">' + X.chapo(n) + "</p>\n" + boiteDemande(l) +
    '<nav class="fp-themes" aria-label="' + X.court + '">' + themes.map(function (th, i) { return '<a href="#t' + (i + 1) + '">' + esc(th) + "</a>"; }).join("") + "</nav>\n" +
    '<div class="qu-page">\n<section><h2>' + X.top + '</h2>\n<p class="hint">' + X.topChapo + "</p>\n" + tete1.map(une).join("\n") + "</section>\n");
  themes.forEach(function (th, i) {
    var ks = Object.keys(par).filter(function (k) { return par[k].theme === th && tete1.indexOf(k) < 0; });
    h.push('<section id="t' + (i + 1) + '"><h2>' + esc(th) + "</h2>\n" + ks.map(une).join("\n") + "</section>\n");
  });
  h.push("</div>\n</main>\n" + '<script src="../' + v("app/langues.js") + '" defer></script>\n');
  return pageOutil(l, "questions", X.titre(n), X.desc(n), h.join(""), "../questions/questions.css?v=3");
}
var perimees = [];
function ficheTrad(l, id) {
  var L = LG[l], T = TRAD[l], t = T[id], f = ficheDe(id), qs = questionsDe(id), ou = l + "/" + id;
  if (!f) throw new Error("Traduction sans fiche : " + ou);
  if (t.aRetenir.length !== f.aRetenir.length) throw new Error("Traduction incomplète : " + ou);
  var faq = t.faq;
  if (l === "en") {
    if (t.empreinte !== empreinte(f)) perimees.push(ou);
    if (t.faq.length !== qs.length || t.sources.length !== f.sources.length) throw new Error("Traduction incomplète : " + ou);
  } else {
    var e = empreintesResume(l, id), r = (RELUES[l] || {})[id] || {};
    Object.keys(e).forEach(function (k) { if (e[k] !== r[k]) perimees.push(ou + (k === "corps" ? "" : " « " + k + " »")); });
    memesNombres(ou, [f.resume, f.corps, f.aRetenir], [t.resume, t.corps, t.aRetenir]);
    t.faq.forEach(function (x) { memesNombres(ou + " « " + x[0] + " »", qs.filter(function (q) { return q.q === x[0]; })[0].a, x[2]); });
    faq = t.faq.map(function (x) { return [x[1], x[2]]; });
  }
  var fich = l + "/" + t.fichier + ".html", url = SITE + fich, h = [];
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="' + L.fil + '"><a href="./">' + L.toutes + '</a> <span aria-hidden="true">/</span> <span>' + esc(t.theme) + '</span></nav>\n');
  h.push("<h1>" + esc(t.titre) + '</h1>\n<div class="detail-corps">\n<article class="detail-texte">\n<p class="chapo">' + esc(t.resume) + "</p>\n" + raccourcis(faq.length, L.questions[1], L.cle, L.sources));
  var clair = LISIBLE.lisible(id, l, function (x) { return T[x] && T[x].fichier + ".html"; });
  h.push(corpsFiche(id, l, t.corps, function (p) { return p.l ? "<ul>" + p.l.map(function (x) { return "<li>" + tels(clair(esc(x))) + "</li>"; }).join("\n") + "</ul>\n" : "<p>" + (id === "violences" ? appels(p) : tels(clair(esc(p)))) + "</p>\n"; }));
  // Les tableaux d'une fiche : mêmes chiffres que le français, sinon la page ne s'écrit pas.
  if ((t.tableaux || []).length !== (f.tableaux || []).length) throw new Error("Traduction incomplète, tableaux : " + ou);
  (t.tableaux || []).forEach(function (x, i) {
    var v = f.tableaux[i];
    if (x.lignes.length !== v.lignes.length) throw new Error("Traduction incomplète, tableaux : " + ou);
    x.lignes.forEach(function (r, j) { memesNombres(ou + " « " + r[0] + " »", v.lignes[j], r); });
    h.push(table(x));
  });
  h.push(autour(id, l));
  h.push('<h2 id="questions">' + L.questions[faq.length > 1 ? 1 : 0] + "</h2>\n" + questionsPage(faq, id, l, l === "en" ? qs.map(function (q) { return q.q; }) : t.faq.map(function (x) { return x[0]; })));
  h.push('</article>\n<aside class="detail-cote">\n<div class="bloc cle" id="essentiel"><h2>' + L.cle + "</h2><ul>" + t.aRetenir.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>\n");
  // Le nom d'une source reste en français hors anglais : c'est celui de la page qu'on va lire.
  h.push('<div class="bloc" id="sources"><h2>' + L.sources + '</h2><p class="hint">' + L.resume + "</p>" + replierSources(f.sources.map(function (s, i) {
    var la = langueSource(s.u), dits = [la && L.source[la], lue(s.t, l)].filter(Boolean).join(", ");
    return lien(s.u, (t.sources ? t.sources[i] : s.t.replace(/ \((?:page|texte|document)?[^()]*lue? le [^)]*\)$/, "")) + (dits ? " (" + dits + ")" : "")).replace("<a ", "<a " + (la ? 'hreflang="' + la + '" ' : ""));
  }), L.autresSources) + "</div>\n");
  var lt = w.LETTRES.liste.filter(function (x) { return x.fiche[0] === id; }), XL = LETTRES_LANGUES[l];
  if (lt.length) h.push('<div class="bloc"><h2>' + XL.ui.h1 + "</h2>" + lt.map(function (x) { return '<a href="' + XL.ui.fichier + ".html#" + x.id + '">' + esc(XL.l[x.id].t) + "</a>"; }).join("\n") + "</div>\n");
  h.push('<div class="bloc">' + outilsTrad(l) + "</div>\n</aside>\n</div>\n</main>\n");
  var corps = h.join("");
  return { fichier: fich, corps: corps, rendre: function (date) {
    return tete({ la: l, sujet: id, tableau: !!TABLEAUX[id], titre: t.seo, desc: t.resume, url: url, type: "article", langues: versions(id), ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Article", headline: t.seo, description: t.resume, inLanguage: l, url: url, dateModified: date, citation: f.sources.map(function (s) { return s.u; }), publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } },
      fil([[L.index.ariane, l + "/"], [t.titre, fich]])] } }) + corps + piedTrad(l);
  } };
}
function boiteDemande(l) {
  var L = LG[l];
  return '<form id="demande" class="fp-demande"><label for="q">' + L.demande[0] + '</label><div><input id="q" type="text" autocomplete="off" maxlength="200" placeholder="' + esc(L.demande[1]) + '"><button type="submit">' + L.demande[2] + '</button></div></form>\n<div id="reponse" class="fp-reponse" role="status"></div>\n';
}
// L'accueil d'une langue : la carte du pays, huit situations, les nouvelles (accueil_langues.js).
var ACCUEIL = require("./accueil_langues.js"), CARTE = {};
new Function("window", lire("app/carte_accueil.js"))(CARTE); CARTE = CARTE.CARTE_ACCUEIL;
function carteTrad(l) {
  var X = ACCUEIL[l].carte, j = CARTE.sources.trajet.match(/(\d\d)\/(\d\d)\/(\d{4})/), M = {}, a = CARTE.sources.loyer.match(/\d{4}-\d{2}/);
  if (!j || !a) throw new Error("app/carte_accueil.js : date des horaires ou année des loyers introuvable");
  Object.keys(X).forEach(function (k) { if (typeof X[k] === "string") M[k] = X[k]; });
  M.source = X.source(LG[l].date(+j[1], LG[l].mois[j[2] - 1], j[3])); 
  M.m = {}; Object.keys(X.m).forEach(function (id) { M.m[id] = [X.m[id][0], X.m[id][1], (X.m[id][2] || M.source).replace("#", a[0])]; });
  ["source", "note", "titre", "vers", "loyer", "mois"].forEach(function (k) { delete M[k]; });
  M.base = "../"; M.sep = l === "en" ? "," : l === "pt" ? "\u00a0" : "."; M.avant = l === "en"; delete M.table;
  return '<div class="acc-carte"><figure class="carte-acc" id="carte-accueil"></figure><p class="acc-portes"><a href="' + OUTILS_LANGUES[l].communes.fichier + '.html">' + X.table + "</a></p></div>\n<script>window.CARTE_MOTS=" + JSON.stringify(M).replace(/</g, "\\u003c") + '</script>\n<script src="../' + v("app/carte_accueil.js") + '" defer></script>\n<script src="../' + v("app/accueil.js") + '" defer></script>\n';
}
function situationsTrad(l) {
  var X = ACCUEIL[l].situations, T = TRAD[l], O = OUTILS_LANGUES[l];
  return '<section class="acc-debut"><h2>' + X.titre + '</h2>\n<div>' + ACCUEIL.SITUATIONS.map(function (s) {
    if (!X[s[0]]) throw new Error(l + "/accueil : situation sans phrase, " + s[0]);
    var i = ACCUEIL.ICONES[s[0]];
    return '<div class="' + i[1] + '"><h3><span class="ico-c">' + ICONES.icone(i[0], "../") + "</span>" + X[s[0]] + "</h3><ul>" + s.slice(1).map(function (c) {
      var o = c.indexOf("outil:") === 0 && O[c.slice(6)], f = o ? { fichier: o.fichier, titre: o.h1 } : T[c];
      return f ? '<li><a href="' + f.fichier + '.html">' + esc(f.titre) + "</a></li>" : "";
    }).join("") + "</ul></div>";
  }).join("\n") + '</div><p class="acc-portes acc-plan"><a href="' + O.plan.fichier + '.html">' + esc(O.plan.court) + "</a></p></section>\n";
}
function nouvellesTrad(l) {
  var X = ACCUEIL[l].nouvelles, L = LG[l], T = TRAD[l];
  function dite(d) { var p = d.split("-"); return L.date(+p[2], L.mois[p[1] - 1], p[0]); }
  var n = nouvellesUne().filter(function (n) { if (!X[n.id]) console.log(l + "/accueil : nouvelle à traduire dans _outils/accueil_langues.js, " + n.id); return X[n.id]; });
  if (!n.length) return "";
  return '<section class="acc-nouvelles"><h2>' + X.titre + "</h2>\n<ul>" + n.map(function (n) {
    var t = X[n.id], f = T[n.fiche]; memesNombres(l + "/accueil, " + n.id, [n.titre, n.resume], t);
    return "<li" + (n.fin ? ' data-fin="' + n.fin + '"' : "") + '><a href="' + (f ? f.fichier + '.html"' : esc(n.source[1]) + '" hreflang="fr" rel="noopener"') + "><small>" + (n.fin ? X.jusqu + " " + dite(n.fin) : dite(n.date)) + "</small><b>" + esc(t[0]) + "</b><span>" + esc(t[1]) + "</span><em>" + (f ? esc(f.titre) : X.source) + "</em></a></li>";
  }).join("\n") + "</ul>\n" + PASSE + "</section>\n";
}
function sommaireTrad(l) {
  var L = LG[l], I = L.index, T = TRAD[l], ids = Object.keys(T), themes = [];
  ids.forEach(function (id) { if (themes.indexOf(T[id].theme) < 0) themes.push(T[id].theme); });
  var h = '<main id="contenu" class="fp">\n<div class="acc-langue"><div>\n<h1>' + I.h1 + '</h1>\n<p class="lead">' + I.chapo(ids.length) + "</p>\n" +
    boiteDemande(l) +
    // Une cinquantaine de fiches : sans ces liens, il faut tout faire défiler sur un téléphone.
    '<nav class="fp-themes" aria-label="' + esc(L.toutes) + '">' + '<a href="#t0">' + I.outils + '</a><a href="' + OUTILS_LANGUES[l].questions.fichier + '.html">' + OUTILS_LANGUES[l].questions.court + "</a>" + themes.map(function (th, i) { return '<a href="#t' + (i + 1) + '">' + esc(th) + "</a>"; }).join("") + "</nav>\n" +
    "</div>\n" + carteTrad(l) + "</div>\n" + situationsTrad(l) + nouvellesTrad(l) +
    // Les outils d'abord : ce sont eux qui donnent une réponse à soi.
    '<section id="t0"><h2>' + I.outils + '</h2>\n<p class="lead">' + I.outilsChapo + '</p>\n<ul class="fp-liste">\n' +
    outilsDe(l).map(function (o) { return '<li class="th-argent"><span class="ico-c">' + ICONES.icone(ICONES.OUTILS[o.quoi], "../") + '</span><a href="' + o.u + '"' + o.la + ">" + o.t + "</a><p>" + o.d + ".</p></li>"; }).join("\n") + "\n</ul></section>\n" +
    // Repliés sur un téléphone, où la liste entière faisait quinze écrans ; ouverts dès qu'il y a la
    // place. Le petit script est écrit juste après la liste : rien ne bouge à l'affichage.
    themes.map(function (th, i) { var d = ids.filter(function (id) { return T[id].theme === th; }); return '<details class="fp-q fp-theme" id="t' + (i + 1) + '"><summary><h2>' + esc(th) + " <small>" + d.length + '</small></h2></summary>\n<ul class="fp-liste">\n' + d.map(function (id) {
      return '<li class="' + COULEUR[KB.fiches.filter(function (f) { return f.id === id; })[0].cat] + '"><span class="ico-c">' + ICONES.icone(ICONES.FICHES[id], "../") + '</span><a href="' + T[id].fichier + '.html">' + esc(T[id].titre) + "</a><p>" + esc(T[id].resume) + "</p></li>"; }).join("\n") + "\n</ul></details>\n"; }).join("") +
    '<script>(function(){var t=[].slice.call(document.querySelectorAll(".fp-theme"));if(innerWidth>700)t.forEach(function(d){d.open=true});function v(){var d=document.getElementById(location.hash.slice(1));if(d&&t.indexOf(d)>=0){d.open=true;d.scrollIntoView()}}v();addEventListener("hashchange",v);[].forEach.call(document.querySelectorAll(".fp-themes a"),function(a){a.addEventListener("click",function(){var h=(a.getAttribute("href")||"").split("#")[1],d=h&&document.getElementById(h);if(d&&t.indexOf(d)>=0)d.open=true})})})()</script>\n' +
    "</main>\n" + '<script src="../' + v("app/langues.js") + '" defer></script>\n';
  return { fichier: l + "/index.html", corps: h, rendre: function () {
    return tete({ la: l, titre: I.titre(ids.length), desc: I.desc(ids.length), url: SITE + l + "/", type: "website", css: "../app/accueil.css?v=12", langues: SOMMAIRES, ld: { "@context": "https://schema.org", "@graph": [fil([[I.ariane, l + "/"]])] } }) + h + piedTrad(l);
  } };
}

// app/langues.js charge le calcul du salaire à la demande : les versions suivent celles de l'accueil.
["bareme", "simulateur", "carte_accueil"].forEach(function (f) { var x = new RegExp("app/" + f + "\\.js\\?v=\\d+"), a = lire("index.html").match(x)[0]; if (lire("app/langues.js").indexOf(a) < 0) throw new Error("app/langues.js : mettre " + a); });
// Ce que app/langues.js lit pour répondre dans la langue : les fiches traduites, sans habillage.
function outilsGuide(l) {
  var S = w.SIM, O = OUTILS_LANGUES[l], an = S.annees().slice(-1)[0]; S.choisirAnnee(an);
  var r = O.salaire.chapo(an, eurL(l, S.calcul({ brut: 60000, classe: "classe1", mois: 12, forfaits: true }).netMensuel)).replace(/<[^>]+>/g, "");
  return [["salaire", r, O.salaire.hypotheses], ["communes", O.communes.chapo, O.communes.notes(rangsCommunes().filter(function (x) { return x.v[0] != null; }).length)]].map(function (x) {
    var o = O[x[0]]; return { f: o.fichier, t: o.h1, m: o.mots, r: x[1], k: x[2], c: [], q: [[o.question, x[1]]] };
  }).concat([{ f: O.lettres.fichier, t: O.lettres.h1, m: O.lettres.mots, r: O.lettres.chapo, k: w.LETTRES.liste.map(function (x) { return LETTRES_LANGUES[l].l[x.id].t; }), c: [], q: [[O.lettres.question, O.lettres.chapo]] },
    { f: O.echeances.fichier, t: O.echeances.h1, m: O.echeances.mots, r: O.echeances.chapo, k: ["commune", "voiture", "conge", "declarer", "chomage"].map(function (i) { var r = ECHEANCES_LANGUES[l].r[i]; return r[0] + ": " + r[1]; }), c: [], q: [[O.echeances.question, O.echeances.chapo]] },
    { f: O.loyer.fichier, t: O.loyer.h1, m: O.loyer.mots, r: O.loyer.chapo, k: LOYER_LANGUES[l].x.regles.slice(0, 1).concat(LOYER_LANGUES[l].x.exemple).map(function (t) { return t.replace(/<[^>]+>/g, ""); }), c: [], q: [[O.loyer.question, O.loyer.chapo]] },
    { f: O.frontaliers.fichier, t: O.frontaliers.h1, m: O.frontaliers.mots, r: FRONTALIERS_LANGUES[l].s.essentiel[1][1].replace(/<[^>]+>/g, ""), k: [FRONTALIERS_LANGUES[l].s.teletravail[1]], c: [], q: [[O.frontaliers.question, FRONTALIERS_LANGUES[l].s.essentiel[1][1].replace(/<[^>]+>/g, "")]] },
    { f: O.acte.fichier, t: O.acte.h1, m: O.acte.mots, r: O.acte.chapo, k: O.acte.p.slice(0, 2), c: [], q: [[O.acte.question, O.acte.chapo]] },
    { f: O.epargne.fichier, t: O.epargne.h1, m: O.epargne.mots, r: O.epargne.chapo, k: [O.epargne.desc], c: [], q: [[O.epargne.question, O.epargne.desc]].concat(EPARGNE_LANGUES[l].qr) },
    { f: O.vie.fichier, t: O.vie.h1, m: O.vie.mots, r: O.vie.chapo, k: VIE_LANGUES[l].d.slice(0, 2), c: [], q: [[O.vie.question, O.vie.chapo]] }]);
}
function guideTrad(l) {
  var T = TRAD[l], A = require("./autres_mots.js")[l], servies = 0;
  var G = Object.keys(T).map(function (id) {
    var t = T[id], m = MOTS_LANGUES[id];
    if (!(m && m[l])) throw new Error("Mots de recherche absents pour " + l + "/" + id + " : les ajouter dans _outils/mots_langues.js");
    return { f: t.fichier, t: t.titre, m: m[l], r: t.resume, k: t.aRetenir, c: t.corps.map(function (p) { return p.h || (p.l ? p.l.join(" ") : p); }), q: t.faq.map(function (x) { return l === "en" ? x : [x[1], x[2]]; }) };
  });
  // Les autres façons de dire une question, rangées par le numéro de la question.
  G.forEach(function (f) { f.q.forEach(function (x, i) { if (A[x[0]]) { (f.a = f.a || {})[i] = A[x[0]]; servies++; } }); });
  // Deux questions traduites avec les mêmes mots trahissent une réponse écrite deux fois en français.
  var vues = {};
  G.forEach(function (f) { f.q.forEach(function (x) { if (vues[x[0]]) throw new Error("Question en double, " + l + " : « " + x[0] + " » dans " + vues[x[0]] + " et " + f.f); vues[x[0]] = f.f; }); });
  if (servies !== Object.keys(A).length) throw new Error("_outils/autres_mots.js, " + l + " : question inconnue ou en double : " + Object.keys(A).filter(function (q) { return !G.some(function (f) { return f.q.some(function (x) { return x[0] === q; }); }); }).join(" | "));
  return G.concat(outilsGuide(l));
}
// L'aide aux victimes de violences n'est jamais mesurée : la liste est dans app/mesure.js.
LANGUES.forEach(function (l) { if (lire("app/mesure.js").indexOf(TRAD[l].violences.fichier) < 0) throw new Error(l + "/violences : ajouter « " + TRAD[l].violences.fichier + " » à la liste de app/mesure.js."); });

// ---------- Les lettres ----------
// Une icône par lettre, dans la couleur de sa famille : on la reconnaît avant de lire.
var LETTRES_ICONES = { "resilier-abonnement": "calendrier", "conge-bail": "cle", "depart-accord": "contrat", "quitter-colocation": "carton", garantie: "euro", "hausse-loyer": "hausse", "contester-loyer": "balance", "salaire-impaye": "portefeuille",
  demission: "sortie", "motifs-licenciement": "question", "certificat-travail": "dossier", "conge-parental": "bebe", "contester-facture": "eclair", "resilier-assurance": "parapluie" };
function choixLettre(x, t, c) {
  var th = { Logement: "logement", Travail: "travail", Quotidien: "vivre" }[x.groupe];
  if (!LETTRES_ICONES[x.id]) throw new Error("Lettre sans icône : " + x.id);
  return '<li><a class="th-' + th + '" href="#' + x.id + '"><span class="ico-c">' + ICONES.icone(LETTRES_ICONES[x.id], "../") + "</span><b>" + esc(t) + "</b><span>" + esc(c) + "</span></a></li>";
}
// Les modèles à trous, écrits dans la page ; app/lettres.js y pose les formulaires.
function pageLettres() {
  var L = w.LETTRES, titre = "Lettres prêtes à envoyer", h = [];
  var desc = L.liste.length + " modèles de lettres pour le Luxembourg : congé du bail, garantie locative, loyer, démission, congé parental, facture. Le délai est calculé, la source est citée.";
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Lettres</nav>\n<h1>' + titre + '</h1>\n<p class="chapo">Choisissez la situation, remplissez quelques champs : la lettre s\'écrit, avec la date limite pour l\'envoyer.</p>\n<nav class="lt-choix" aria-label="Choisir une lettre">');
  ["Logement", "Travail", "Quotidien"].forEach(function (g) {
    h.push("<div><h2>" + g + "</h2><ul>" + L.liste.filter(function (l) { return l.groupe === g; }).map(function (l) { return choixLettre(l, l.titre, l.court); }).join("") + "</ul></div>");
  });
  h.push('</nav>\n<div id="lettres">');
  L.liste.forEach(function (l) {
    h.push('<section class="lt" id="' + l.id + '"><h2 tabindex="-1">' + esc(l.titre) + "</h2><p>" + esc(l.quand) + '</p>\n<div class="lt-grille"><div class="lt-form"></div>\n<article class="lt-papier" aria-label="La lettre">' + L.papier(l, {}) + '</article>\n<div class="lt-regles"><h3>À savoir</h3><ul>' +
      l.regles.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul><h3>Comment l'envoyer</h3><p>" + esc(l.envoi) + '</p><p class="lt-sources">' + l.sources.map(function (s) { return lien(s.u, s.t); }).join("\n") + '<a href="../fiches/' + l.fiche[0].replace(/_/g, "-") + '.html">La fiche : ' + esc(l.fiche[1]) + "</a></p></div></div></section>\n");
  });
  h.push('</div>\n<p class="hint" style="margin-top:34px">Ce sont des modèles, pas un conseil juridique. En cas de litige, relisez votre contrat et demandez conseil avant d\'envoyer.</p>\n</main>\n<script src="../app/lettres.js?v=5"></script>\n');
  var corps = h.join("");
  return { fichier: "lettres/index.html", corps: corps, rendre: function () {
    return tete({ titre: "Lettres types au Luxembourg : bail, garantie, démission", desc: desc, url: SITE + "lettres/", type: "website", css: "lettres.css?v=2", langues: versionsOutil("lettres"), ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Lettres", "lettres/"]])] } }) + corps + PIED;
  } };
}

// La même page dans une autre langue : tout s'y lit dans la langue, sauf la lettre.
function lettresTrad(l) {
  var L = w.LETTRES, X = LETTRES_LANGUES[l], U = X.ui, h = [], G = ["Logement", "Travail", "Quotidien"];
  if (U.desc.indexOf(L.liste.length + " ") !== 0) throw new Error(l + "/lettres : la description doit annoncer " + L.liste.length + " lettres.");
  if (RELUES.lettres !== empreinteLettres()) perimees.push(l + "/lettres (puis --relu-lettres)");
  h.push(debutOutil(l, U.h1, "../lettres/") + '<p class="chapo">' + U.chapo + '</p>\n<nav class="lt-choix" aria-label="' + esc(U.choisir) + '">');
  G.forEach(function (g, i) {
    h.push("<div><h2>" + U.groupes[i] + "</h2><ul>" + L.liste.filter(function (x) { return x.groupe === g; }).map(function (x) { return choixLettre(x, X.l[x.id].t, X.l[x.id].c); }).join("") + "</ul></div>");
  });
  h.push('</nav>\n<div id="lettres">');
  L.liste.forEach(function (x) {
    var t = X.l[x.id], f = TRAD[l][x.fiche[0]], ou = l + "/lettres/" + x.id;
    if (!t || t.r.length !== x.regles.length) throw new Error("Lettre incomplète : " + ou);
    x.champs.forEach(function (c) { var m = t.ch[c[0]] || U[c[0]]; if (!m || (c[2] === "choix" && m.length !== c[3].length + 1)) throw new Error(ou + " : libellé absent, " + c[0]); });
    if (!x.delai !== !t.dl) throw new Error(ou + " : phrases du délai");
    memesNombres(ou, [x.quand, x.regles, x.envoi], [t.q, t.r, t.e]);
    h.push('<section class="lt" id="' + x.id + '"><h2 tabindex="-1">' + esc(t.t) + "</h2><p>" + esc(t.q) + '</p>\n<div class="lt-grille"><div class="lt-form"></div>\n<article class="lt-papier" lang="fr" aria-label="' + esc(U.lettre) + '">' + L.papier(x, {}) + '</article>\n<div class="lt-regles"><h3>' + U.dit + "</h3><p>" + esc(t.d) + "</p><h3>" + U.savoir + "</h3><ul>" +
      t.r.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul><h3>" + U.envoyer + "</h3><p>" + esc(t.e) + '</p><p class="lt-sources">' + x.sources.map(function (s) { return lien(s.u, s.t.replace(/ \([^()]*lue? le [^)]*\)$/, "") + " (" + [LG[l].source.fr, lue(s.t, l)].filter(Boolean).join(", ") + ")").replace("<a ", '<a hreflang="fr" '); }).join("\n") +
      '<a href="' + f.fichier + '.html">' + U.guide + ": " + esc(f.titre) + "</a></p></div></div></section>\n");
  });
  var mots = { ui: {}, l: {} };
  ["qui", "nom", "adresse", "ville", "dest", "destAdresse", "copier", "imprimer", "word", "garde", "copiee", "telecharge", "echec", "reste", "logement", "envoi"].forEach(function (k) { mots.ui[k] = U[k]; });
  L.liste.forEach(function (x) { var t = X.l[x.id]; mots.l[x.id] = { a: t.a, ch: t.ch, dl: t.dl }; });
  h.push('</div>\n<p class="hint" style="margin-top:34px">' + U.avis + '</p>\n</main>\n<script type="application/json" id="lettres-l">' + JSON.stringify(mots).replace(/</g, "\\u003c") + '</script>\n<script src="../app/lettres.js?v=5"></script>\n');
  return pageOutil(l, "lettres", U.titre, U.desc, h.join(""), "../lettres/lettres.css?v=2");
}

// ---------- Ce qui change ----------
// actualites/nouvelles.json : nos résumés de textes officiels. `etat` dit où en est
// une loi, `fin` le dernier jour où la nouvelle sert, `une` la met sur l'accueil.
// La page se ferme toute seule sur une nouvelle périmée : un petit script lit
// data-fin, pour que rien ne dépende du jour où ce fichier a été lancé.
var NOUVELLES = JSON.parse(lire("actualites/nouvelles.json")).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
var PASSE = '<script>(function(){var d=new Date(),j=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);[].forEach.call(document.querySelectorAll("[data-fin]"),function(e){if(e.getAttribute("data-fin")<j)e.hidden=true})})()</script>';
var PRESSE = [
  ["En français", [["L'essentiel", "https://www.lessentiel.lu/fr"], ["Virgule", "https://www.virgule.lu/"], ["Le Quotidien", "https://lequotidien.lu/"], ["Paperjam, pour l'économie", "https://paperjam.lu/"]]],
  ["En anglais", [["RTL Today", "https://today.rtl.lu/"], ["Luxembourg Times", "https://www.luxtimes.lu/"], ["Delano", "https://delano.lu/"]]],
  ["En allemand, luxembourgeois, portugais", [["Luxemburger Wort", "https://www.wort.lu/"], ["Tageblatt", "https://www.tageblatt.lu/"], ["RTL Lëtzebuerg", "https://www.rtl.lu/"], ["Contacto", "https://www.contacto.lu/"]]]
];
function pageActualites() {
  var titre = "Ce qui change au Luxembourg", h = [], themes = [], mois = "";
  var desc = "Les nouvelles qui changent quelque chose pour un habitant du Luxembourg : lois votées, aides, impôts, logement. Deux phrases, ce que ça change pour vous, et la source officielle.";
  NOUVELLES.forEach(function (n) { if (themes.indexOf(n.theme) < 0) themes.push(n.theme); });
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Ce qui change</nav>\n<h1>' + titre + '</h1>\n<p class="chapo">Nous lisons les annonces du gouvernement, de Guichet.lu et de la Chambre des députés, et gardons ce qui compte pour un habitant ou un frontalier.</p>\n' +
    '<div class="chips nv-filtre" role="group" aria-label="Filtrer par thème" hidden><button type="button" class="chip actif" aria-pressed="true" data-t="">Tout</button>' + themes.map(function (t) { return '<button type="button" class="chip" aria-pressed="false" data-t="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + '</div>\n<div class="detail-corps">\n<div class="nv-liste">');
  NOUVELLES.forEach(function (n) {
    var m = n.date.slice(0, 7), f = n.fiche && KB.fiches.filter(function (x) { return x.id === n.fiche; })[0];
    if (n.fiche && !f) throw new Error("Nouvelle " + n.id + " : fiche inconnue " + n.fiche);
    if (m !== mois) { if (mois) h.push("</section>"); mois = m; h.push('<section class="nv-mois"><h2>' + MOIS[m.slice(5) - 1].replace(/^./, function (c) { return c.toUpperCase(); }) + " " + m.slice(0, 4) + "</h2>"); }
    h.push('<article class="nv" id="' + n.id + '" data-t="' + esc(n.theme) + '"><p class="nv-tete"><time datetime="' + n.date + '">' + dateDite(n.date) + "</time> <span>" + esc(n.theme) + "</span>" + (n.etat ? ' <b class="nv-etat' + (n.etat === "En projet" ? " projet" : "") + '">' + esc(n.etat) + "</b>" : "") + (n.fin ? ' <b class="nv-etat projet">Jusqu\'au ' + dateDite(n.fin) + "</b>" : "") +
      "</p><h3>" + esc(n.titre) + "</h3><p>" + esc(n.resume) + '</p><p class="nv-vous"><b>Pour vous.</b> ' + esc(n.change) + '</p><p class="nv-liens">' + lien(n.source[1], "Source : " + n.source[0]) + (f ? '<a href="../fiches/' + page(f) + '">' + esc(f.titre) + "</a>" : "") + "</p></article>");
  });
  h.push('</section></div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Notre règle</h2><ul><li>Un texte officiel lu pour chaque nouvelle.</li><li>Un projet de loi n\'est jamais présenté comme une règle.</li><li>Aucune opinion : le vote et ce qu\'il change.</li></ul></div>\n<div class="bloc"><h2>Suivre la politique</h2>' +
    lien("https://www.chd.lu/fr", "Chambre des députés, séances et votes") + lien("https://gouvernement.lu/fr/actualites.html", "Gouvernement, tous les communiqués") + lien("https://legilux.public.lu/", "Legilux, les lois publiées") + '<p class="hint"><a href="flux.xml">Recevoir nos résumés par flux RSS</a></p></div>\n<div class="bloc"><h2>Les journaux du pays</h2>' +
    PRESSE.map(function (g) { return '<p class="hint">' + g[0] + "</p>" + g[1].map(function (j) { return lien(j[1], j[0]); }).join(""); }).join("") + "</div>\n</aside>\n</div>\n</main>\n" +
    '<script>(function(){var f=document.querySelector(".nv-filtre");f.hidden=false;f.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var t=b.getAttribute("data-t");[].forEach.call(f.children,function(x){var o=x===b;x.classList.toggle("actif",o);x.setAttribute("aria-pressed",o)});[].forEach.call(document.querySelectorAll(".nv"),function(n){n.hidden=!!t&&n.getAttribute("data-t")!==t});[].forEach.call(document.querySelectorAll(".nv-mois"),function(m){m.hidden=!m.querySelector(".nv:not([hidden])")})})})()</script>\n');
  var corps = h.join("");
  return { fichier: "actualites/index.html", corps: corps, rendre: function () {
    return tete({ titre: titre + " : les actualités utiles, résumées", desc: desc, url: SITE + "actualites/", type: "website", css: "actualites.css?v=1", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Ce qui change", "actualites/"]])] } }) + corps + PIED;
  } };
}
function flux() {
  function x(t) { return esc(t).replace(/\u00a0/g, " "); }
  return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Ce qui change au Luxembourg</title><link>' + SITE + 'actualites/</link><description>Les nouvelles utiles, résumées, avec leur source officielle.</description><language>fr</language>\n' +
    NOUVELLES.slice(0, 30).map(function (n) { var u = SITE + "actualites/#" + n.id; return "<item><title>" + x(n.titre) + "</title><link>" + u + '</link><guid isPermaLink="true">' + u + "</guid><pubDate>" + new Date(n.date + "T08:00:00Z").toUTCString() + "</pubDate><description>" + x(n.resume + " " + n.change) + "</description></item>"; }).join("\n") + "\n</channel></rss>\n";
}
function nouvellesUne() { return NOUVELLES.filter(function (n) { return n.une; }).sort(function (a, b) { return (b.fin ? 1 : 0) - (a.fin ? 1 : 0); }).slice(0, 3); }
function blocAccueil() {
  // Trois lignes, plus une de réserve si l'une d'elles expire.
  return '<!-- nouvelles : écrit par _outils/pages.js depuis actualites/nouvelles.json -->\n    <section class="acc-nouvelles" aria-labelledby="nouvelles-titre">\n      <h2 id="nouvelles-titre">Ce qui change en ce moment</h2>\n      <ul>' +
    nouvellesUne().map(function (n) { return "<li" + (n.fin ? ' data-fin="' + n.fin + '"' : "") + '><a href="actualites/#' + n.id + '"><small>' + (n.fin ? "Jusqu'au " + dateDite(n.fin) : dateDite(n.date)) + ", " + esc(n.theme.toLowerCase()) + "</small><b>" + esc(n.titre) + "</b></a></li>"; }).join("") +
    '</ul>\n      <p class="acc-portes"><a href="actualites/">Toutes les nouvelles utiles</a></p>\n      ' + PASSE + "\n    </section>\n    <!-- /nouvelles -->";
}

// ---------- Mes échéances ----------
// Le catalogue vit dans app/echeances.js. Sans script, la page donne tous les délais.
var VERSEMENTS = require("./versements.js");
function pageEcheances() {
  var E = w.ECHEANCES, titre = "Mes échéances", h = [];
  var desc = "Arrivée, bail, naissance, permis, voiture, emploi : donnez vos dates, la page calcule les délais à ne pas manquer au Luxembourg et les met dans votre agenda.";
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Mes échéances</nav>\n<h1>' + titre + '</h1>\n<p class="chapo">Donnez les dates qui vous concernent : la page calcule ce qu\'il faut faire, et jusqu\'à quand.</p>\n' + VERSEMENTS.saut("fr", esc) +
    '<div id="ec" hidden><form aria-label="Vos dates"></form><div class="ec-barre" role="status" hidden><b></b><button type="button">Voir la liste</button></div><section class="ec-res" aria-label="Vos échéances"></section></div>\n' + VERSEMENTS.versements("fr", esc, function (id) { return "../fiches/" + page(ficheDe(id)); }) + '<div class="ec-regles"><h2>Tous les délais</h2>');
  E.evenements.concat([["", "Pour tous"]]).forEach(function (e) {
    h.push("<h3>" + esc(e[1]) + "</h3><ul>" + E.regles.filter(function (r) { return r.e === e[0]; }).map(function (r) {
      return "<li><b>" + esc(typeof r.t === "function" ? r.t(null) : r.t) + " :</b> " + esc(r.quand.charAt(0).toLowerCase() + r.quand.slice(1)) + ". " + lien(r.s[1], r.s[0]) + "</li>";
    }).join("") + "</ul>");
  });
  h.push('<p class="hint">Pages lues le 27 décembre 2026. Les dates calculées sont une aide : en cas de doute, l\'administration fait foi.</p></div>\n</main>\n<script src="../app/echeances.js?v=4"></script>\n');
  var corps = h.join("");
  return { fichier: "echeances/index.html", corps: corps, rendre: function () {
    return tete({ titre: "Mes échéances au Luxembourg : tous les délais à respecter", desc: desc, url: SITE + "echeances/", type: "website", css: "echeances.css?v=2", langues: versionsOutil("echeances"), ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Mes échéances", "echeances/"]])] } }) + corps + PIED;
  } };
}

// Les mêmes délais dans une autre langue, avec les mots de _outils/echeances_langues.js.
function echeancesTrad(l) {
  var E = w.ECHEANCES, X = ECHEANCES_LANGUES[l], U = X.ui, XL = LETTRES_LANGUES[l], h = [], fr = LG[l].source.fr, mots = { ui: {}, ev: X.ev, r: X.r, lettres: {}, fiches: {} };
  if (RELUES.echeances !== empreinteEcheances()) perimees.push(l + "/echeances (puis --relu-echeances)");
  E.evenements.forEach(function (e) {
    var m = X.ev[e[0]], o = e[2] || [];
    if (!m || m.length !== o.length + 1 || o.some(function (x, i) { return x[2] && m[i + 1].length !== x[2].length + 1; })) throw new Error(l + "/echeances : questions de " + e[0]);
  });
  h.push(debutOutil(l, U.h1, "../echeances/") + '<p class="chapo">' + U.chapo + '</p>\n' + VERSEMENTS.saut(l, esc) + '<div id="ec" hidden><form aria-label="' + esc(U.vos) + '"></form><div class="ec-barre" role="status" hidden><b></b><button type="button">' + U.voir + '</button></div><section class="ec-res" aria-label="' + esc(U.vosEch) + '"></section></div>\n' + VERSEMENTS.versements(l, esc, function (id) { return TRAD[l][id].fichier + ".html"; }) + '<div class="ec-regles"><h2>' + U.tous + "</h2>");
  E.evenements.map(function (e) { return e[0]; }).concat("").forEach(function (e) {
    h.push("<h3>" + esc(e ? X.ev[e][0] : U.pour) + "</h3><ul>" + E.regles.filter(function (r) { return r.e === e; }).map(function (r) {
      var m = X.r[r.id], f = TRAD[l][r.f[0]];
      if (!m || m.length !== 3 || !f) throw new Error(l + "/echeances : " + r.id);
      memesNombres(l + "/echeances/" + r.id, [r.quand, r.n], [m[1], m[2]]);
      mots.fiches[r.f[0]] = [f.fichier + ".html", f.titre];
      if (r.l) mots.lettres[r.l[0]] = [XL.ui.fichier + ".html#" + r.l[0], XL.l[r.l[0]].t];
      return "<li><b>" + esc(typeof m[0] === "string" ? m[0] : m[0][0]) + ":</b> " + esc(l === "de" ? m[1] : m[1].charAt(0).toLowerCase() + m[1].slice(1)) + ". " + lien(r.s[1], r.s[0] + " (" + fr + ")").replace("<a ", '<a hreflang="fr" ') + "</li>";
    }).join("") + "</ul>");
  });
  Object.keys(U).forEach(function (k) { if (["fichier", "h1", "titre", "desc", "chapo", "court", "question", "mots", "tous", "pour", "avis", "vos", "vosEch", "voir"].indexOf(k) === -1) mots.ui[k] = U[k]; });
  h.push('<p class="hint">' + U.avis + '</p></div>\n</main>\n<script type="application/json" id="ec-l">' + JSON.stringify(mots).replace(/</g, "\\u003c") + '</script>\n<script src="../app/echeances.js?v=4"></script>\n');
  return pageOutil(l, "echeances", U.titre, U.desc, h.join(""), "../echeances/echeances.css?v=2");
}

// ---------- Le loyer maximal ----------
// Le calcul est dans app/loyer.js. Sans script, la page donne la règle et un exemple.
// Le texte sous le calcul : à part, pour que les autres langues se comparent à lui.
var LOYER_FR = {
  regles: ["Le loyer d'une année ne dépasse pas <b>5 % du capital investi</b> : le prix du logement et du terrain, plus les travaux d'amélioration.",
    "Ce capital est <b>réévalué</b> avec un tableau officiel, pour suivre l'inflation.",
    "Il <b>baisse de 2 % tous les deux ans</b> quand le logement a plus de quinze ans, sauf pour le terrain et sauf si le propriétaire prouve des frais d'entretien.",
    "Pour un logement acheté, le prix écrit dans l'acte et les frais servent de départ, à la date de l'achat.",
    "Les <b>meubles</b> se paient à part : au plus 1,5 % par mois du total des factures de moins de dix ans.",
    "En colocation, la somme des loyers respecte le même plafond."],
  exemple: "Une maison construite en 1970 pour 50 000 euros, sans travaux depuis. Avec le coefficient 5,95, elle vaut 297 500 euros. L'usure retire 40 % hors terrain, soit 95 200 euros. Il reste 202 300 euros : le loyer ne peut pas dépasser 843 euros par mois.",
  inconnu: "C'est le cas de la plupart des locataires. Demandez-le : la preuve du capital investi est à la charge du propriétaire. S'il n'a pas les pièces et que vous n'êtes pas d'accord, un expert assermenté peut évaluer le logement, et la commission des loyers peut trancher.",
  hors: "Ces règles ne valent pas pour une résidence secondaire, une chambre d'hôtel, ni pour un logement locatif abordable, qui a son propre calcul. Ce résultat est une estimation, pas un avis juridique."
};
function texteLoyer(U, x) {
  return '<div class="lm-texte"><h2>' + U.regle + "</h2><ul>" + x.regles.map(function (r) { return "<li>" + r + "</li>"; }).join("") + "</ul><h2>" + U.exemple + "</h2><p>" + x.exemple + "</p><h2>" + U.inconnu + "</h2><p>" + x.inconnu + "</p><p>" + x.hors + "</p>";
}
function pageLoyer() {
  var titre = "Mon loyer dépasse-t-il le plafond légal ?", L = "https://logement.public.lu/";
  var desc = "Au Luxembourg, un loyer ne peut pas dépasser 5 % du capital investi par an. Calculez le plafond de votre logement et sachez comment contester.";
  function champ(nom, texte, aide, ex) {
    return '<label>' + texte + (aide ? " <small>" + aide + "</small>" : "") + '<input name="' + nom + '" inputmode="decimal" autocomplete="off"' + (ex ? ' placeholder="' + ex + '"' : "") + "></label>";
  }
  var corps = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Loyer maximal</nav>\n<h1>' + titre + '</h1>\n<p class="chapo">La loi limite le loyer à 5 % par an de ce que le propriétaire a investi. Peu de locataires le savent, et peu le vérifient.</p>\n' +
    '<div id="lm" hidden><form aria-label="Votre logement">' +
    champ("loyer", "Votre loyer par mois", "Sans les charges ni les meubles. En colocation, le total payé par tous.", "ex. 1 800") +
    champ("prix", "Prix payé par le propriétaire", "Achat ou construction, terrain et frais compris.", "ex. 450 000") +
    '<div class="duo">' + champ("construction", "Année de construction", "", "ex. 1998") + champ("achat", "Année d'achat", "", "si différente") + "</div>" +
    "<details><summary>Travaux, terrain, meubles</summary>" + champ("terrain", "Prix du terrain", "Vide : compté à 20 % du prix, comme la loi le permet.") +
    '<div class="duo">' + champ("travaux", "Travaux d'amélioration", "") + champ("travauxAn", "Année", "") + champ("entretien", "Entretien et réparations", "") + champ("entretienAn", "Année", "") +
    champ("supplement", "Supplément meubles payé par mois", "") + champ("meubles", "Factures des meubles", "De moins de dix ans.") + "</div></details>" +
    '<p class="hint">Vos montants restent sur cet appareil, sans compte à créer. <button type="button" class="lm-vider">Tout effacer</button></p></form><section class="lm-res" aria-label="Résultat" aria-live="polite"></section></div>\n' +
    texteLoyer({ regle: "La règle, en clair", exemple: "Un exemple", inconnu: "Quand on ne connaît pas le prix" }, LOYER_FR) +
    '<h2>Sources</h2><p>' + [[L + "fr/locataire/bail-loyer.html", "Ministère du Logement, bail à loyer et calculatrice officielle"], [L + "dam-assets/documents/legislation/lois/bl-loi-modifiee-du-21-09-2006.pdf", "Loi modifiée du 21 septembre 2006, article 3"], [L + "dam-assets/documents/publications/bail/Brochure-capital-investi-Calcul-du-plafond-legal-du-loyer.pdf", "Brochure, comment déterminer le capital investi"]].map(function (s) { return lien(s[0], s[1]); }).join("<br>") + '</p><p class="hint">Pages lues le 27 décembre 2026.</p>' +
    '<p><a href="../fiches/bail.html">Fiche : louer un logement</a></p></div>\n</main>\n<script src="../app/loyer.js?v=2"></script>\n';
  return { fichier: "loyer-maximal/index.html", corps: corps, rendre: function () {
    return tete({ titre: "Loyer maximal au Luxembourg : calculer le plafond légal de 5 %", desc: desc, url: SITE + "loyer-maximal/", type: "website", css: "loyer.css?v=2", langues: versionsOutil("loyer"), ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Loyer maximal", "loyer-maximal/"]])] } }) + corps + PIED;
  } };
}

function loyerTrad(l) {
  var X = LOYER_LANGUES[l], U = X.ui, C = X.ch, x = X.x, G = "https://logement.public.lu/", fr = LG[l].source.fr, f = TRAD[l].bail;
  if (process.argv.indexOf("--relu-loyer") !== -1) { RELUES.loyer = empreinteLoyer(); fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n"); }
  if (RELUES.loyer !== empreinteLoyer()) perimees.push(l + "/loyer (puis --relu-loyer)");
  if (Object.keys(w.LOYER.phrases).join() !== Object.keys(X.T).join() || x.regles.length !== LOYER_FR.regles.length) throw new Error(l + "/loyer : phrases manquantes ou en désordre");
  ["regles", "exemple", "inconnu", "hors"].forEach(function (k) { memesNombres(l + "/loyer/" + k, [].concat(LOYER_FR[k]), [].concat(x[k])); });
  function champ(k, ex) {
    var c = C[k], p = c[2] || (ex && U.ex + " " + (/^\d{4}$/.test(ex) || l === "pt" ? ex : ex.replace(" ", l === "en" ? "," : ".")));
    return "<label>" + c[0] + (c[1] ? " <small>" + c[1] + "</small>" : "") + '<input name="' + k + '" inputmode="decimal" autocomplete="off"' + (p ? ' placeholder="' + p + '"' : "") + "></label>";
  }
  var corps = debutOutil(l, U.h1, "../loyer-maximal/") + '<p class="chapo">' + U.chapo + '</p>\n<div id="lm" hidden><form aria-label="' + esc(U.votre) + '">' + champ("loyer", "1 800") + champ("prix", "450 000") +
    '<div class="duo">' + champ("construction", "1998") + champ("achat") + "</div><details><summary>" + U.details + "</summary>" + champ("terrain") + '<div class="duo">' + ["travaux", "travauxAn", "entretien", "entretienAn", "supplement", "meubles"].map(function (k) { return champ(k); }).join("") + "</div></details>" +
    '<p class="hint">' + U.garde + ' <button type="button" class="lm-vider">' + U.effacer + '</button></p></form><section class="lm-res" aria-label="' + esc(U.resultat) + '" aria-live="polite"></section></div>\n' + texteLoyer(U, x) +
    "<h2>" + U.sources + "</h2><p>" + [[G + "fr/locataire/bail-loyer.html", "Ministère du Logement, bail à loyer et calculatrice officielle"], [G + "dam-assets/documents/legislation/lois/bl-loi-modifiee-du-21-09-2006.pdf", "Loi modifiée du 21 septembre 2006, article 3"], [G + "dam-assets/documents/publications/bail/Brochure-capital-investi-Calcul-du-plafond-legal-du-loyer.pdf", "Brochure, comment déterminer le capital investi"]].map(function (s) { return lien(s[0], s[1] + " (" + fr + ")").replace("<a ", '<a hreflang="fr" '); }).join("<br>") +
    '</p><p><a href="' + f.fichier + '.html">' + U.guide + ": " + esc(f.titre) + '</a></p></div>\n</main>\n<script type="application/json" id="lm-l">' + JSON.stringify({ T: X.T, lettre: LETTRES_LANGUES[l].ui.fichier + ".html#contester-loyer" }).replace(/</g, "\\u003c") + '</script>\n<script src="../app/loyer.js?v=2"></script>\n';
  return pageOutil(l, "loyer", U.titre, U.desc, corps, "../loyer-maximal/loyer.css?v=2");
}

// ---------- Les lois ----------
// Les textes viennent de _outils/lois.js, la recherche est dans app/lois.js.
// Sans script, la page donne la liste des lois et leur lien officiel.
function pageLois() {
  var I = JSON.parse(fs.readFileSync(path.join(RACINE, "lois/textes/index.json"), "utf8")), themes = [];
  Object.keys(I).forEach(function (k) { if (themes.indexOf(I[k].theme) < 0) themes.push(I[k].theme); });
  var total = Object.keys(I).reduce(function (n, k) { return n + I[k].articles; }, 0), n = Object.keys(I).length;
  function jour(d) { var x = d.split("-"); return (+x[2] === 1 ? "1er" : +x[2]) + " " + ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][x[1] - 1] + " " + x[0]; }
  var desc = "Cherchez dans les lois du Luxembourg avec vos mots : bail, travail, séjour, nationalité, consommation. Le texte officiel, article par article, avec son lien.";
  var corps = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Chercher dans les lois</nav>\n<h1>Ce que dit la loi</h1>\n<p class="chapo">Écrivez votre question avec vos mots. Vous obtenez les articles eux-mêmes, en version à jour, sans résumé ni interprétation. <a href="comparer.html">Comparer avec la France et la Belgique</a> · <a href="conventions.html">Les conventions collectives par secteur</a></p>\n' +
    '<div id="lois" hidden><form role="search"><input type="search" aria-label="Votre recherche" placeholder="Ex. rendre la garantie locative" autocomplete="off" enterkeyhint="search"><select aria-label="Dans quelles lois"><option value="">Toutes les lois</option>' +
    themes.map(function (t) { var l = Object.keys(I).filter(function (k) { return I[k].theme === t; }); return '<optgroup label="' + esc(t) + '">' + (l.length > 1 ? '<option value="' + esc(t) + '">Tout : ' + esc(t.toLowerCase()) + "</option>" : "") + l.map(function (k) { return '<option value="' + k + '">' + esc(I[k].nom) + "</option>"; }).join("") + "</optgroup>"; }).join("") +
    '</select><button type="submit" class="btn">Chercher</button></form>' +
    '<p class="lo-ex">Par exemple : <button type="button" data-ex>augmentation du loyer</button><button type="button" data-ex>préavis de licenciement</button><button type="button" data-ex>congé parental</button><button type="button" data-ex>délai de rétractation</button></p>' +
    '<p class="lo-etat" role="status"></p><section class="lo-res" aria-label="Articles trouvés"></section></div>\n' +
    '<div class="lo-liste"><h2>' + n + " lois, " + total.toLocaleString("fr-FR") + " articles</h2>" + themes.map(function (t) {
      return "<h3>" + esc(t) + "</h3><ul>" + Object.keys(I).filter(function (k) { return I[k].theme === t; }).map(function (k) { return "<li>" + lien(I[k].lien, I[k].titre) + " <span>" + I[k].articles + " articles, version du " + jour(I[k].date) + "</span></li>"; }).join("") + "</ul>";
    }).join("") +
    '<h3>À savoir</h3><p>Une loi se lit rarement seule : un règlement, une convention collective ou un juge peuvent la préciser. Pour un cas réel, demandez conseil. Ces textes ont une valeur d\'information : seul le Journal officiel fait foi. Le Code de la sécurité sociale et la loi sur l\'impôt n\'y sont pas encore.</p><p class="hint">Textes : ' + lien("https://data.public.lu/fr/datasets/legilux-journal-officiel-du-grand-duche-de-luxembourg-1/", "Legilux, Journal officiel du Grand-Duché de Luxembourg") + ", données ouvertes sous licence CC BY. Votre recherche se fait dans votre navigateur et n'est envoyée nulle part.</p></div>\n</main>\n<script src=\"../app/lois.js?v=2\"></script>\n";
  return { fichier: "lois/index.html", corps: corps, rendre: function () {
    return tete({ titre: "Chercher dans les lois du Luxembourg : bail, travail, séjour", desc: desc, url: SITE + "lois/", type: "website", css: "lois.css?v=6", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Chercher dans les lois", "lois/"]])] } }) + corps + PIED;
  } };
}

// ---------- Les lois comparées ----------
// Le contenu et ses sources sont dans _outils/comparaison.js.
function pageComparaison() {
  var C = require("./comparaison.js"), PAYS = ["Luxembourg", "France", "Belgique"];
  var DRAPEAUX = ['<path fill="#ea141d" d="M0 0h26v6H0z"/><path fill="#fff" d="M0 6h26v6H0z"/><path fill="#00a1de" d="M0 12h26v6H0z"/>', '<path fill="#000091" d="M0 0h9v18H0z"/><path fill="#fff" d="M9 0h8v18H9z"/><path fill="#e1000f" d="M17 0h9v18h-9z"/>', '<path fill="#1c1c1c" d="M0 0h9v18H0z"/><path fill="#fdda24" d="M9 0h8v18H9z"/><path fill="#ef3340" d="M17 0h9v18h-9z"/>'];
  var desc = "Durée du travail, congés, jours fériés, préavis, salaire minimum, garantie locative, nationalité : ce que dit la loi au Luxembourg, en France et en Belgique, avec les textes officiels.";
  var corps = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Ce que dit la loi</a> <span aria-hidden="true">/</span> Comparer</nav>\n<h1>Luxembourg, France, Belgique : qui dit quoi ?</h1>\n<p class="chapo">La même question, trois lois. Pour qui vient de l\'autre côté de la frontière, ou hésite à la traverser.</p>\n' +
    C.groupes.map(function (g, k) {
      return '<section class="lc"><h2>' + g[0] + "</h2>" + comparatif({ cle: "pays", comparer: "Comparer", cols: PAYS.map(function (p, i) { return { nom: p, pays: DRAPEAUX[i] }; }),
        lignes: g[1].map(function (l) {
          return { nom: esc(l[0]), cases: PAYS.map(function (p, i) {
            var c = l[i + 1];
            return { brut: true, rien: !c, h: (c ? '<b class="tc-v">' + esc(c[0]) + "</b> " + esc(c[1]) + "<br>" + (/^http/.test(c[2]) ? lien(c[2], "Source") : '<a href="' + (c[2][0] === "#" ? "./" : "") + c[2] + '">' + (c[2][0] === "#" ? "Lire l'article" : "Voir la fiche") + "</a>") : "Pas encore vérifié." + (C.aLire[g[0]] ? " " + lien(C.aLire[g[0]][1], C.aLire[g[0]][0]) : "")) };
          }) };
        }) }) + "</section>";
    }).join("\n") +
    '<div class="lo-liste"><h2>À lire avec prudence</h2><p>Ce tableau donne la règle générale. Une convention collective, un contrat ou une situation particulière peuvent la changer, souvent en mieux pour vous. En Belgique, le bail dépend de la région : ces textes restent à vérifier. Le lien mène à la page officielle.</p><p class="hint">Textes lus le ' + C.lu + ' sur Legilux, Service-Public.gouv.fr, le Code du travail numérique français et le SPF Emploi belge.</p><p><a href="conventions.html">Les conventions collectives, secteur par secteur</a><br><a href="./">Chercher dans les lois du Luxembourg</a><br><a href="../frontaliers/">Le guide des frontaliers</a></p></div>\n</main>\n';
  return { fichier: "lois/comparer.html", corps: corps, rendre: function () {
    return tete({ titre: "Travail et logement : Luxembourg, France et Belgique comparés", desc: desc, url: SITE + "lois/comparer.html", type: "article", tableau: true, css: "lois.css?v=6", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Ce que dit la loi", "lois/"], ["Comparer", "lois/comparer.html"]])] } }) + corps + PIED;
  } };
}

// ---------- Les conventions collectives ----------
// Le contenu et sa méthode sont dans _outils/conventions.js. Même mise en page que
// la comparaison des lois : une ligne par secteur, trois cases.
function pageConventions() {
  var C = require("./conventions.js"), COL = ["Congé par an", "Prime de fin d'année", "Bon à savoir"], n = C.secteurs.length;
  // Une convention dont le dernier jour est passé change seule de tableau, à la
  // première fabrication qui suit.
  var jour = new Date().toISOString().slice(0, 10), alpha = C.secteurs.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); });
  var enCours = alpha.filter(function (s) { return s.fin >= jour; }), passees = alpha.filter(function (s) { return s.fin < jour; });
  var desc = "Conventions collectives au Luxembourg : banque, assurance, bâtiment, hôpitaux, nettoyage, soins... Jours de congé et 13e mois par secteur, avec le texte officiel.";
  var corps = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Ce que dit la loi</a> <span aria-hidden="true">/</span> Conventions collectives</nav>\n<h1>Conventions collectives, secteur par secteur</h1>\n<p class="chapo">La loi donne un minimum : 26 jours de congé, aucun 13e mois obligatoire. Dans ' + n + ' secteurs, une convention s\'impose à tous les employeurs, et souvent elle donne plus.</p>\n' +
    [["Les conventions en cours", "", enCours], ["La date est passée", "<p>Nous n\'avons pas trouvé de règlement plus récent au Journal officiel. La convention peut rester appliquée en attendant la suivante : demandez à votre employeur ou à la délégation du personnel.</p>", passees]].filter(function (g) { return g[2].length; }).map(function (g) { return '<section class="lc"><h2>' + g[0] + "</h2>" + g[1] + '<div class="lc-tete" aria-hidden="true"><span></span><div>' + COL.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</div></div>" +
    g[2].map(function (s) {
      return '<div class="lc-l"><div class="lc-nom"><h3>' + esc(s.nom) + "</h3><p>" + esc(s.dates) + "<br>" + lien(s.u, "Texte officiel") + "</p></div><dl>" + s.cases.map(function (c, i) {
        return "<div" + (i ? "" : ' class="lu"') + "><dt>" + COL[i] + "</dt><dd><b>" + esc(c[0]) + "</b> <span>" + esc(c[1]) + "</span></dd></div>";
      }).join("") + "</dl></div>";
    }).join("") + "</section>\n"; }).join("") +
    '<div class="lo-liste"><h2>Est-ce que ça me concerne ?</h2><p>Oui, si votre employeur travaille dans l\'un de ces secteurs : la convention vaut pour lui, qu\'il l\'ait signée ou non. Vous n\'avez pas besoin d\'être syndiqué. Les cadres supérieurs en sont en général exclus.</p><p>Votre secteur n\'est pas là ? Votre entreprise peut avoir sa propre convention. Demandez à la délégation du personnel ou au service du personnel.</p>' +
    '<h2 id="salaires">Quel salaire de départ ?</h2><p>Certaines conventions fixent un minimum plus haut que celui de la loi. Voici les montants bruts par mois, à temps plein. Vous pouvez demander plus. Si le salaire minimum légal dépasse un de ces montants, c\'est lui qui compte. <a href="../fiches/changements-2027.html">Voir le salaire minimum</a></p><ul>' + C.salaires.postes.map(function (x, i, tous) {
      // Un secteur = une ligne, même quand plusieurs métiers y sont donnés.
      if (i && tous[i - 1][0] === x[0]) return "";
      return "<li><b>" + esc(x[0]) + '</b> <span class="lc-m">' + tous.filter(function (y) { return y[0] === x[0]; }).map(function (y) {
        var m = y[2].map(function (v) { return Math.round(v * C.salaires.indice / y[3] * (y[4] ? 173 : 1)).toString().replace(/(\d)(\d{3})$/, "$1\u00a0$2"); });
        return esc(y[1]) + "\u00a0: " + (m.length > 1 ? "de " + m[0] + " à " + m[1] : m[0]) + "\u00a0€";
      }).join("<br>") + "</span></li>";
    }).join("") + '</ul><p class="hint">Calculé ici : le montant du texte, porté à l\'indice en vigueur depuis ' + C.salaires.depuis + ' (' + String(C.salaires.indice).replace(".", ",") + '). Les salaires à l\'heure sont comptés sur 173 heures par mois. Dans les soins et les hôpitaux, c\'est le salaire sans ancienneté. ' + lien(C.salaires.source, "Voir l'indice") + " · " + lien(C.accords[1][1], "Voir l'accord 2026 des hôpitaux") + "</p>" +
    '<h2 id="nuit">Une heure de nuit, combien en plus ?</h2><p>Une convention collective doit prévoir au moins 15 % de plus pour le travail de nuit. Voici le taux de chaque secteur, de 22 h à 6 h sauf mention contraire. Dans les hôtels, cafés et restaurants, la loi elle-même ajoute 25 % entre 1 h et 6 h. <a href="./#travail/art_l_162-12">Lire l\'article sur les conventions</a> · <a href="./#travail/art_l_212-8">Lire l\'article sur l\'hôtellerie</a></p><ul>' + C.nuit.map(function (x) { return "<li><b>" + esc(x[0]) + "</b> <span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ul>" +
    '<h2>Et la complémentaire santé ?</h2><p>Dans ces ' + n + ' textes, nous n\'avons trouvé aucune obligation pour l\'employeur de payer une assurance santé complémentaire à tous. Certaines entreprises en offrent une : regardez votre contrat ou demandez. <a href="../fiches/assurance-sante.html">Comprendre la complémentaire santé</a></p>' +
    '<h2>Les autres conventions trouvées</h2><p>Elles sont aussi au Journal officiel. Le texte complet est ancien ou éparpillé en plusieurs avenants : nous ne les avons pas résumées.</p><ul>' + C.autres.map(function (a) { return "<li>" + lien(a[2], a[0]) + " <span>" + esc(a[1]) + "</span></li>"; }).join("") + "</ul>" +
    '<h2>À lire avec prudence</h2><p>C\'est un résumé : les textes prévoient des conditions et des exceptions. Vérifiez avant de vous en servir.</p><p class="hint">Règlements et annexes lus le ' + C.lu + ' sur Legilux, Journal officiel du Grand-Duché de Luxembourg.</p><p><a href="../fiches/conges.html">Congés et jours fériés : la règle générale</a><br><a href="comparer.html">Comparer avec la France et la Belgique</a></p></div>\n</main>\n';
  return { fichier: "lois/conventions.html", corps: corps, rendre: function () {
    return tete({ titre: "Conventions collectives au Luxembourg : congés et 13e mois", desc: desc, url: SITE + "lois/conventions.html", type: "article", css: "lois.css?v=6", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Ce que dit la loi", "lois/"], ["Conventions collectives", "lois/conventions.html"]])] } }) + corps + PIED;
  } };
}

// ---------- L'assurance vie ----------
// Le texte et les chiffres sont dans _outils/assurance_vie.js, les autres langues dans
// _outils/assurance_vie_langues.js. Les montants ne se coupent pas en fin de ligne.
function insecable(x) { return x.replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0").replace(/ ([€%?:])/g, "\u00a0$1"); }
// Les besoins, les quatre tableaux et les questions à poser. note : ce qui suit le nom d'un lien vers une page en français.
// Le dessin de chaque question, dans l'ordre des colonnes de _outils/assurance_vie.js.
var VIE_ICONES = { retraite: ["part", "valise", "piece", "depart"], epargne: ["part", "valise", "retour", "depart"], deces: ["famille", "plus", "retour"] };
// Le tableau comparatif du site (app/tableau.css, app/tableau.js) : une colonne par chose comparée.
// o.cols : { nom, sous, pays } ; o.lignes : { nom, ic, cases: [{ h, rien }] }, h déjà en HTML.
function comparatif(o) {
  return '<div class="tc-boite"><table class="tc" data-cle="' + o.cle + '" data-comparer="' + esc(o.comparer) + '"><colgroup><col class="tc-q">' + o.cols.map(function () { return "<col>"; }).join("") + "</colgroup><thead><tr><td>" + (o.coin || "") + "</td>" +
    o.cols.map(function (c) { return '<th scope="col">' + (c.pays ? '<svg class="tc-pays" viewBox="0 0 26 18" aria-hidden="true">' + c.pays + "</svg>" : "") + "<b>" + c.nom + "</b>" + (c.sous || "") + "</th>"; }).join("") + "</tr></thead><tbody>\n" +
    o.lignes.map(function (l) {
      if (l.cases.length !== o.cols.length) throw new Error("Tableau " + o.cle + " : une case manque, " + l.nom);
      return '<tr><th scope="row">' + (l.ic ? LISIBLE.icone(l.ic) : "") + l.nom + "</th>" + l.cases.map(function (c) { return "<td" + (c.rien ? ' class="tc-rien"' : "") + ">" + (c.brut ? c.h : LISIBLE.gras(c.h)) + "</td>"; }).join("") + "</tr>";
    }).join("\n") + "</tbody></table></div>";
}
function texteVie(A, mots, calc, note) {
  var n = insecable, pages = A.pages.map(function (x) { return lien(x[1], x[0]); }).join(", ") + note;
  function p(x) { return "<p>" + n(x).replace("{calc}", calc).replace("{pages}", pages) + "</p>"; }
  return '<ul class="av-besoins">' + A.besoins.map(function (b) { return '<li><a href="' + b[2] + '"><b>' + b[0] + "</b><span>" + b[1] + "</span></a></li>"; }).join("") + "</ul>\n" +
    A.sections.map(function (s, z) {
      return '<section id="' + s.id + '"><h2>' + s.titre + "</h2>" + s.avant.map(p).join("") + comparatif({ cle: "vie-" + s.id, comparer: mots.comparer, coin: s.premier,
        // Les âges sont des lignes de barème : ils restent en lignes. Les assureurs passent en colonnes.
        cols: s.premier ? s.cols.map(function (c) { return { nom: n(c) }; }) : s.lignes.map(function (l) { return { nom: l[0], sous: l[2] ? lien(l[2], l[1]) : "" }; }),
        lignes: s.premier ? s.lignes.map(function (l) { return { nom: l[0], cases: l[3].map(function (c) { return { h: n(c) }; }) }; }) :
          s.cols.map(function (c, i) { return { nom: n(c), ic: VIE_ICONES[s.id][i], cases: s.lignes.map(function (l, k) {
            if (l[3].length !== s.cols.length) throw new Error("assurance-vie, " + s.id + " : une case manque pour " + l[0]);
            return { h: n(l[3][i]), rien: /^Non (publi|pr\u00e9cis)/.test(ASSURANCE_VIE.sections[z].lignes[k][3][i]) };
          }) }; }) }) + (s.apres || []).map(p).join("") + "</section>";
    }).join("\n") +
    '\n<section id="demander"><h2>' + mots.demander + "</h2><ul>" + A.demander.map(function (q) { return "<li>" + n(q) + "</li>"; }).join("") + "</ul><p>" + mots.devis + "</p></section>\n" +
    '<section id="frontaliers"><h2>' + mots.frontalier + "</h2>" + p(A.frontaliers);
}
function pageAssuranceVie() {
  var A = ASSURANCE_VIE, titre = "Assurance vie : quel contrat pour quel besoin ?";
  var desc = "Comparer les assurances vie pour résidents au Luxembourg : retraite, épargne, décès, prêt. AXA, Baloise, Foyer et Lalux : garanties, frais publiés, impôt.";
  var corps = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Assurance vie</nav>\n<h1>' + insecable(titre) + '</h1>\n<p class="chapo">Le même mot désigne quatre contrats très différents. Partez de votre besoin, puis comparez les quatre assureurs dont nous avons lu les pages.</p>\n<div class="detail-corps">\n<div class="detail-texte av">\n' +
    texteVie(A, { comparer: "Comparer", demander: "Avant de signer, demandez", devis: "Demandez un devis à deux assureurs au moins. Un courtier peut aussi le faire pour vous.", frontalier: "Si vous êtes frontalier" }, "../prevoyance/#simulateur", "") +
    '<p><a href="../frontaliers/">Le guide des frontaliers</a></p></section>\n</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Pour aller plus loin</h2><a href="../prevoyance/">Épargne et retraite : le calcul</a><a href="../fiches/deductions.html">Ce qui réduit votre impôt</a><a href="../fiches/achat.html">Acheter un logement</a></div>\n<div class="bloc"><h2>Sources</h2>' +
    A.sources.map(function (s) { return lien(s[1], s[0]); }).join("\n") + '<p class="hint">Pages lues le ' + A.lu + ". Les assureurs sont classés par ordre alphabétique. D'autres vendent aussi au Luxembourg : nous ne les avons pas tous lus. Ce n'est pas un conseil personnel.</p></div>\n</aside>\n</div>\n</main>\n";
  return { fichier: "assurance-vie/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Assurance vie au Luxembourg : comparer les contrats", desc: desc, url: SITE + "assurance-vie/", type: "article", css: "assurance-vie.css?v=2", tableau: true, langues: versionsOutil("vie"), ld: graphe(titre, desc, SITE + "assurance-vie/", date, [["Accueil", ""], ["Assurance vie", "assurance-vie/"]]) }) + corps + PIED;
  } };
}
function vieTrad(l) {
  var F = ASSURANCE_VIE, X = VIE_LANGUES[l], O = OUTILS_LANGUES[l], fr = " (" + LG[l].source.fr + ")", e = court([F.besoins, F.sections, F.demander, F.frontaliers]);
  if (process.argv.indexOf("--relu-vie") !== -1) { RELUES.vie = e; fs.writeFileSync(path.join(RACINE, EMPREINTES), JSON.stringify(RELUES, null, 1) + "\n"); }
  if (RELUES.vie !== e) perimees.push(l + "/assurance vie (puis --relu-vie)");
  var A = { pages: F.pages, demander: X.d, frontaliers: X.f, besoins: F.besoins.map(function (b, i) { return X.b[i].concat(b[2]); }), sections: F.sections.map(function (s) {
    var x = X.s[s.id], ou = l + "/assurance-vie/" + s.id;
    if (x.l.length !== s.lignes.length || x.avant.length !== s.avant.length || (x.apres || []).length !== (s.apres || []).length) throw new Error(ou + " : une ligne ou un paragraphe manque");
    memesNombres(ou, s.avant.concat(s.apres || []), x.avant.concat(x.apres || []));
    return { id: s.id, titre: x.titre, avant: x.avant, apres: x.apres, cols: x.cols, premier: x.premier, lignes: s.lignes.map(function (f, i) {
      memesNombres(ou + "/" + f[0], f[3], x.l[i]);
      return [x.rang ? x.rang[i] : f[0], f[1], f[2], x.l[i]];
    }) };
  }) };
  memesNombres(l + "/assurance-vie/demander", F.demander, X.d);
  var corps = debutOutil(l, X.ui.h1, "../assurance-vie/") + '<p class="chapo">' + X.ui.chapo + '</p>\n<div class="detail-corps">\n<div class="detail-texte av">\n' + texteVie(A, X.t, O.epargne.fichier + ".html", fr) +
    '<p><a href="' + O.frontaliers.fichier + '.html">' + X.t.guide + '</a></p></section>\n</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>' + X.t.plus + '</h2><a href="' + O.epargne.fichier + '.html">' + esc(O.epargne.h1) + "</a>" + ["deductions", "achat"].map(function (i) { return '<a href="' + TRAD[l][i].fichier + '.html">' + esc(TRAD[l][i].titre) + "</a>"; }).join("") + '</div>\n<div class="bloc"><h2>' + X.t.sources + "</h2>" +
    F.sources.map(function (s) { return lien(s[1], s[0] + fr).replace("<a ", '<a hreflang="fr" '); }).join("\n") + '<p class="hint">' + X.t.hint + "</p></div>\n</aside>\n</div>\n</main>\n";
  return pageOutil(l, "vie", X.ui.titre, X.ui.desc, corps, "../assurance-vie/assurance-vie.css?v=2");
}

// ---------- Les frontaliers ----------
// Le texte est dans _outils/frontaliers.js. Les trois pays sont écrits à la suite ;
// app/frontaliers.js n'en montre qu'un et pose le calcul du télétravail.
function pageFrontaliers() {
  var F = FRONTALIERS, h = [], titre = "Frontaliers : travailler au Luxembourg";
  var desc = "Le guide des frontaliers de France, de Belgique et d'Allemagne : impôt, télétravail (34 jours et 50 %), soins, allocations familiales, chômage et transports, avec les sources officielles.";
  function nom(p) { return p[1].replace("J'habite ", ""); }
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Frontaliers</nav>\n<h1>' + titre + '</h1>\n<p class="chapo">Près d\'un salarié sur deux habite en France, en Belgique ou en Allemagne. Voici ce qui se règle au Luxembourg, et ce qui se règle chez vous.</p>\n' +
    '<div class="chips fr-pays" role="group" aria-label="Votre pays" hidden>' + F.PAYS.map(function (p) { return '<button type="button" class="chip" value="' + p[0] + '" aria-pressed="false">' + p[1] + "</button>"; }).join("") + '</div>\n<div class="detail-corps">\n<div class="detail-texte fr-page">');
  F.SECTIONS.forEach(function (s) {
    h.push('<section id="' + s.id + '"><h2>' + s.titre + "</h2>");
    s.corps.forEach(function (c) {
      if (typeof c === "string") h.push("<p>" + c + "</p>");
      else if (Array.isArray(c)) h.push("<ul>" + c.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>");
      else h.push(F.PAYS.map(function (p) { return '<div data-pays="' + p[0] + '"><h3>Si vous habitez ' + nom(p) + "</h3><p>" + c[p[0]] + "</p></div>"; }).join(""));
    });
    if (s.calcul) h.push('<form id="fr-calcul" hidden><h3>Où en êtes-vous ?</h3><div class="fr-champs"><label>Télétravail par semaine<select name="tele">' + [0.5, 1, 1.5, 2, 2.5, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + (n === 1 ? " selected" : "") + ">" + String(n).replace(".", ",") + (n >= 2 ? " jours" : " jour") + "</option>"; }).join("") +
      '</select></label><label>Jours travaillés par semaine<select name="jours">' + [3, 4, 5, 6].map(function (n) { return "<option" + (n === 5 ? " selected" : "") + ">" + n + "</option>"; }).join("") + '</select></label><label>Semaines travaillées par an<input type="number" name="semaines" min="1" max="52" value="44" inputmode="numeric"></label><label>Autres jours hors du Luxembourg par an<input type="number" name="autres" min="0" max="250" value="0" inputmode="numeric"></label></div><div class="fr-res" role="status"></div></form>');
    if (s.liens) h.push("<p>" + s.liens.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + "</a>"; }).join(" &nbsp; ") + "</p>");
    h.push("</section>");
  });
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Vos outils</h2><a href="../#avantages"><b>À quoi ai-je droit</b></a><p class="hint">Choisissez «\u00a0De l\'autre côté de la frontière\u00a0».</p><a href="../#simulateur">Du brut au net</a><a href="../lois/comparer.html">Les lois comparées : Luxembourg, France, Belgique</a><a href="../lettres/">Lettres prêtes à envoyer</a><a href="../actualites/">Ce qui change en ce moment</a></div>\n<div class="bloc"><h2>Sources officielles</h2>' +
    F.SOURCES.map(function (s) { return lien(s[1], s[0]); }).join("\n") + '<p class="hint">Pages lues le 27 décembre 2026. Pour les règles de votre pays, sa propre administration fait foi.</p></div>\n</aside>\n</div>\n</main>\n<script src="../app/frontaliers.js?v=2"></script>\n');
  var corps = h.join("");
  return { fichier: "frontaliers/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Frontaliers au Luxembourg : impôt, télétravail, santé, allocations", desc: desc, url: SITE + "frontaliers/", type: "article", css: "frontaliers.css?v=2", langues: versionsOutil("frontaliers"), ld: graphe(titre, desc, SITE + "frontaliers/", date, [["Accueil", ""], ["Frontaliers", "frontaliers/"]]) }) + corps + PIED;
  } };
}

function frontaliersTrad(l) {
  var F = FRONTALIERS, X = FRONTALIERS_LANGUES[l], U = X.ui, T = X.T, O = OUTILS_LANGUES[l], XL = LETTRES_LANGUES[l], cles = F.PAYS.map(function (p) { return p[0]; });
  if (RELUES.frontaliers !== empreinteFrontaliers()) perimees.push(l + "/frontaliers (puis --relu-frontaliers)");
  function forme(c) { return typeof c === "string" ? "p" : Array.isArray(c) ? "ul" + c.length : Object.keys(c).sort().join(); }
  function vers(a) { var f = TRAD[l][a]; return '<a href="' + f.fichier + '.html">' + esc(f.titre) + "</a>"; }
  function outil(q) { return '<a href="' + O[q].fichier + '.html">' + esc(O[q].h1) + "</a>"; }
  // Les liens du français mènent ici à la même page dans la langue.
  function cible(u) {
    var m;
    if (u === "../#simulateur") return outil("salaire");
    if (u === "../#cartes") return outil("communes");
    if ((m = /^\.\.\/#fiche\/(\w+)$/.exec(u) || /^\.\.\/fiches\/([\w-]+)\.html$/.exec(u))) return vers(m[1].replace(/-/g, "_"));
    if ((m = /^\.\.\/lettres\/#(.+)$/.exec(u))) return '<a href="' + XL.ui.fichier + ".html#" + m[1] + '">' + esc(XL.l[m[1]].t) + "</a>";
    throw new Error(l + "/frontaliers : lien sans équivalent, " + u);
  }
  function choix(n, de, dit) { return '<select name="' + n + '">' + de.map(dit).join("") + "</select>"; }
  var h = [debutOutil(l, U.h1, "../frontaliers/") + '<p class="chapo">' + U.chapo + '</p>\n<div class="chips fr-pays" role="group" aria-label="' + esc(U.votre) + '" hidden>' + F.PAYS.map(function (p, i) { return '<button type="button" class="chip" value="' + p[0] + '" aria-pressed="false">' + X.pays[i] + "</button>"; }).join("") + '</div>\n<div class="detail-corps">\n<div class="detail-texte fr-page">'];
  F.SECTIONS.forEach(function (s) {
    var t = X.s[s.id], corps = t && t.slice(1);
    if (!t || corps.map(forme).join("|") !== s.corps.map(forme).join("|")) throw new Error(l + "/frontaliers : section " + s.id);
    h.push('<section id="' + s.id + '"><h2>' + t[0] + "</h2>");
    corps.forEach(function (c, i) {
      var f = s.corps[i];
      if (typeof c === "string") { memesNombres(l + "/frontaliers/" + s.id, [f], [c]); h.push("<p>" + c + "</p>"); }
      else if (Array.isArray(c)) { memesNombres(l + "/frontaliers/" + s.id, f, c); h.push("<ul>" + c.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"); }
      else h.push(cles.map(function (p, j) { memesNombres(l + "/frontaliers/" + s.id + "/" + p, [f[p]], [c[p]]); return '<div data-pays="' + p + '"><h3>' + X.si[j] + "</h3><p>" + c[p] + "</p></div>"; }).join(""));
    });
    if (s.calcul) h.push('<form id="fr-calcul" hidden><h3>' + T.ou + '</h3><div class="fr-champs"><label>' + T.tele + choix("tele", [0.5, 1, 1.5, 2, 2.5, 3, 4, 5], function (n) { return '<option value="' + n + '"' + (n === 1 ? " selected" : "") + ">" + (n === 1 ? T.jour : T.jours).replace("{0}", l === "en" ? n : String(n).replace(".", ",")) + "</option>"; }) +
      "</label><label>" + T.travail + choix("jours", [3, 4, 5, 6], function (n) { return "<option" + (n === 5 ? " selected" : "") + ">" + n + "</option>"; }) + "</label><label>" + T.semaines + '<input type="number" name="semaines" min="1" max="52" value="44" inputmode="numeric"></label><label>' + T.autres + '<input type="number" name="autres" min="0" max="250" value="0" inputmode="numeric"></label></div><div class="fr-res" role="status"></div></form>');
    if (s.liens) h.push("<p>" + s.liens.map(function (x) { return cible(x[0]); }).join(" &nbsp; ") + "</p>");
    h.push("</section>");
  });
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>' + U.outils + "</h2>" + [vers("frontalier"), outil("salaire"), outil("lettres"), outil("echeances")].join("") + '</div>\n<div class="bloc"><h2>' + U.sources + "</h2>" + F.SOURCES.map(function (s) { return lien(s[1], s[0]).replace("<a ", '<a hreflang="fr" '); }).join("\n") + '<p class="hint">' + U.avis + '</p></div>\n</aside>\n</div>\n</main>\n<script type="application/json" id="fr-l">' + JSON.stringify(T).replace(/</g, "\\u003c") + '</script>\n<script src="../app/frontaliers.js?v=2"></script>\n');
  return pageOutil(l, "frontaliers", U.titre, U.desc, h.join(""), "../frontaliers/frontaliers.css?v=2");
}

// ---------- L'acte de vente en deux langues ----------
// La feuille française est lue dans immatriculation/index.html ; chaque phrase reçoit sa
// traduction dessous. Les champs gardent leurs noms : ce qui est tapé suit d'une langue à l'autre.
function acteTrad(l) {
  var U = ACTE_LANGUES.ui[l], n = ACTE_LANGUES.colonne(l), servi = {}, source = lire("immatriculation/index.html"), f = TRAD[l].vehicule;
  if (source.indexOf('hreflang="' + l + '" href="' + SITE + l + "/" + U.fichier + '.html"') === -1) throw new Error("immatriculation/index.html : lien hreflang vers " + l + "/" + U.fichier);
  var feuille = source.match(/<section class="feuille" id="feuille-acte"[\s\S]*?<\/section>/)[0].replace(/\s*<!--[\s\S]*?-->/g, "").replace(/\s*<p class="f-sur">.*?<\/p>/, "");
  feuille = feuille.replace(/(<(?:h2|h3|label|span|li|p)\b[^>]*>)([^<\s][^<]*)(?=<)/g, function (_, balise, t) {
    var x = ACTE_LANGUES.m.filter(function (m) { return m[0] === t; })[0];
    if (!x) throw new Error("Acte de vente sans traduction : " + t);
    servi[t] = 1; memesNombres(l + "/acte", [t], [x[n]]);
    return balise + t + ' <span class="dl" lang="' + l + '">' + x[n] + "</span>";
  });
  if (Object.keys(servi).length !== ACTE_LANGUES.m.length) throw new Error("Acte de vente : traductions qui ne servent plus.");
  var corps = debutOutil(l, U.h1, "../immatriculation/").replace('class="fp"', 'class="fp doc"') + '<div class="doc-outils"><p class="chapo">' + U.chapo + '</p><div class="doc-actions"><button type="button" class="btn" id="imprimer">' + U.imprimer + '</button><button type="button" class="btn ghost" id="vider">' + U.vider + '</button></div><p class="doc-note">' + U.garde + "</p></div>\n" +
    feuille.replace('class="feuille"', 'class="feuille deux" lang="fr"') + '\n<div class="doc-aide"><h2>' + U.pourquoi + "</h2>" + U.p.map(function (x) { return "<p>" + x + "</p>"; }).join("") + '<p><a href="' + f.fichier + '.html">' + U.guide + ": " + esc(f.titre) + '</a></p></div>\n</main>\n<script src="../immatriculation/page.js?v=1"></script>\n';
  return pageOutil(l, "acte", U.titre, U.desc, corps, "../immatriculation/document.css?v=2");
}

// ---------- Épargne et retraite, dans les autres langues ----------
// Une page à part : la française (prevoyance/) est une application, celle-ci tient en un
// calcul et trois paragraphes. Les plafonds sont écrits dans le texte : si la table change,
// on s'arrête ici pour relire les cinq langues, puis on corrige EPARGNE_TABLE.
var EPARGNE_TABLE = "4500,3200,65,10,60,75|4500,672,672,1344,1200,6000";
function epargneTrad(l) {
  var X = EPARGNE_LANGUES[l], U = X.ui, R = EPARGNE_LANGUES.en, P = w.PREVOYANCE.table, p = P.prevoyance, fr = LG[l].source.fr, f = TRAD[l].conseil_fiscal;
  var table = [p.plafond, p.plafondPrecedent, p.ageMaxSouscription, p.dureeMinimaleAns, p.sortieMin, p.sortieMax].join() + "|" + P.leviers.map(function (x) { return x.plafond; }).join();
  if (table !== EPARGNE_TABLE) throw new Error("Les plafonds de prevoyance/app/prevoyance.js ont changé : relire _outils/epargne_langues.js, puis EPARGNE_TABLE = " + table);
  if (lire("prevoyance/index.html").indexOf('hreflang="' + l + '" href="' + SITE + l + "/" + U.fichier + '.html"') === -1) throw new Error("prevoyance/index.html : lien hreflang vers " + l + "/" + U.fichier);
  ["T", "ch", "ui"].forEach(function (k) { if (Object.keys(X[k]).join() !== Object.keys(R[k]).join()) throw new Error(l + "/epargne : " + k + " incomplet"); });
  function plat(o) { return JSON.stringify([o.ui.desc, o.T, o.x, o.qr]).match(/"(?:[^"\\]|\\.)*"/g).map(function (t) { return JSON.parse(t); }); }
  memesNombres(l + "/epargne", plat(R), plat(X));
  function champ(k, dedans) { var c = X.ch[k]; return "<label>" + c[0] + (c[1] ? " <small>" + c[1] + "</small>" : "") + dedans + "</label>"; }
  function choix(k, o) { return champ(k, '<select name="' + k + '">' + o.map(function (t, i) { return '<option value="' + i + '">' + t + "</option>"; }).join("") + "</select>"); }
  var corps = debutOutil(l, U.h1, "../prevoyance/") + '<p class="chapo">' + U.chapo + '</p>\n<div id="lm" hidden><form aria-label="' + esc(U.votre) + '">' +
    champ("age", '<input name="age" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="' + U.ex + ' 34">') + champ("verse", '<input name="verse" inputmode="decimal" autocomplete="off" placeholder="' + eurL(l, p.plafond) + '">') +
    choix("couple", [U.non, U.oui]) + choix("enfants", [0, 1, 2, 3, 4]) + choix("pret", [U.non, U.oui]) +
    '<p class="hint">' + U.garde + ' <button type="button" class="lm-vider">' + U.effacer + '</button></p></form><section class="lm-res" aria-label="' + esc(U.resultat) + '" aria-live="polite"></section></div>\n<div class="lm-texte">' +
    X.x.map(function (s) { return "<h2>" + s[0] + "</h2>" + s[1].map(function (t) { return "<p>" + t + "</p>"; }).join(""); }).join("\n") +
    "\n<h2>" + U.questions + "</h2>" + X.qr.map(function (q) { return "<h3>" + q[0] + "</h3><p>" + q[1] + "</p>"; }).join("\n") +
    "\n<h2>" + U.sources + "</h2><p>" + P.sources.map(function (s) { return lien(s.u, s.t + " (" + fr + ")").replace("<a ", '<a hreflang="fr" '); }).join("<br>") +
    '</p><p><a href="' + f.fichier + '.html">' + U.guide + ": " + esc(f.titre) + '</a></p></div>\n</main>\n<script type="application/json" id="lm-l">' + JSON.stringify(X.T).replace(/</g, "\\u003c") + '</script>\n<script src="../prevoyance/app/prevoyance.js?v=8"></script>\n<script src="../app/epargne.js?v=1"></script>\n';
  return pageOutil(l, "epargne", U.titre, U.desc, corps, "../loyer-maximal/loyer.css?v=2");
}

// ---------- Les tableaux de chiffres ----------
// La barre a sa propre colonne, à côté du nombre qu'elle montre : sous le nom, elle ressemblait à un soulignement.
// « avant » pose un petit trait de repère, comme l'année d'avant. Les styles sont dans questions/questions.css.
function barreStat(n, max, avant) {
  function part(x) { return Math.round(1000 * x / max) / 10; }
  return '<span class="st-b" style="--v:' + part(n) + (avant === undefined ? "" : ";--p:" + part(avant)) + '"></span>';
}
function legendeStat(barre, trait) {
  return '<caption><span class="st-cle st-cle-b"></span>' + barre + (trait ? '<span class="st-cle st-cle-t"></span><span>' + trait + "</span>" : "") + "</caption>";
}

// ---------- Les questions que les gens posent ----------
// Les nombres et le classement sont dans _outils/forums.js ; les réponses, dans app/kb.js.
function pageQuestions() {
  var Q = require("./forums.js"), h = [], titre = "Vivre au Luxembourg : vos questions, nos réponses", url = SITE + "questions/";
  var total = Q.THEMES.reduce(function (n, t) { return n + t.fr + t.en; }, 0), n = 0, max = Q.THEMES[0].fr + Q.THEMES[0].en;
  Q.THEMES.forEach(function (t) { n += t.questions.length + (t.plus || []).length; });
  var desc = "Travail, visa, diplômes, logement, école, salaire : les " + n + " questions les plus typiques sur la vie au Luxembourg, avec une réponse courte et sa source officielle.";
  function nb(x) { return String(x).replace(/\B(?=(\d{3})+$)/g, "\u202f"); }
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Questions</nav>\n<h1>' + titre + '</h1>\n' +
    '<p class="chapo">' + n + " questions que l'on se pose avant de venir, ou une fois sur place. Chaque réponse tient en quelques lignes et mène à la fiche, avec ses sources officielles.</p>\n" +
    '<p><a class="btn" href="../#faq">Chercher une autre question</a></p>\n<div class="detail-corps">\n<div class="detail-texte qu-page">\n');
  h.push('<section id="chiffres"><h2>Ce que les gens demandent le plus</h2>\n<p>Sur les forums Luxembourg d\'Expat.com, près d\'un sujet sur deux parle de travail, de visa ou de métiers de la santé.</p>\n' +
    '<table class="st st-q"><caption><span class="st-cle st-cle-b"></span>Nombre de sujets sur ce thème, parmi ' + total + ' sujets classés</caption><thead><tr><th scope="col">Thème</th><th scope="col" class="st-v">Sujets, part du total</th><th scope="col" class="st-n">Vues</th></tr></thead><tbody>\n' +
    Q.THEMES.map(function (t) {
      var s = t.fr + t.en;
      return '<tr><th scope="row"><a href="#' + t.id + '">' + esc(t.nom) + '</a></th><td class="st-v">' + barreStat(s, max) + "<b>" + s + '</b> <span class="st-s">' + Math.round(100 * s / total) + '\u00a0%</span></td><td class="st-n">' + nb(t.vues) + "</td></tr>";
    }).join("\n") + "\n</tbody></table>\n" +
    '<details><summary>Comment ce compte est fait</summary><p>Le 28 décembre 2026, nous avons lu les titres des ' + Q.LUS + ' sujets de deux forums, <a href="' + Q.FORUMS[0][1] + '" rel="noopener">en français</a> et <a href="' + Q.FORUMS[1][1] + '" rel="noopener">en anglais</a>, dont les plus vieux ont plus de quinze ans. ' + total + " ont une question reconnaissable et sont rangés ici, chacun dans un seul thème. Les " + (Q.LUS - total) + " autres sont des présentations, des annonces ou des titres trop vagues.</p>" +
    "<p>Ce compte a des limites. C'est un seul site, surtout fréquenté par des gens qui veulent venir : les frontaliers et les habitants installés y écrivent peu. D'autres grands forums refusent la lecture automatique, nous l'avons respecté. Les vues sont celles que le forum affiche, arrondies, et quelques vieux sujets en concentrent beaucoup. Nous ne reprenons aucun message.</p></details></section>\n");
  Q.THEMES.forEach(function (t) {
    h.push('<section id="' + t.id + '"><h2>' + esc(t.nom) + "</h2>\n");
    t.questions.forEach(function (q) {
      var x = KB.faq.filter(function (y) { return y.q === q; })[0];
      if (!x) throw new Error("Question absente de app/kb.js : " + q);
      var f = KB.fiches.filter(function (y) { return y.id === x.fiche; })[0], s = f.sources.filter(function (y) { return y.u; }).length;
      // La première de chaque thème reste ouverte : elle montre à quoi ressemble une réponse.
      h.push('<details class="qu-plus"' + (q === t.questions[0] ? " open" : "") + "><summary><h3>" + esc(q) + '</h3></summary><p id="' + ancre(q) + '">' + appels(x.a) + '</p><p class="qu-suite"><a href="../fiches/' + page(f) + '">' + esc(f.titre) + "</a>, avec " + (s > 1 ? "ses " + s + " sources officielles" : "sa source officielle") + "</p></details>\n");
    });
    if (t.plus) h.push(t.plus.map(function (q) {
      var x = KB.faq.filter(function (y) { return y.q === q; })[0];
      if (!x) throw new Error("Question absente de app/kb.js : " + q);
      var f = KB.fiches.filter(function (y) { return y.id === x.fiche; })[0];
      return '<details class="qu-plus"><summary><h3>' + esc(q) + '</h3></summary><p id="' + ancre(q) + '">' + appels(x.a) + '</p><p class="qu-suite"><a href="../fiches/' + page(f) + '">' + esc(f.titre) + "</a>, avec ses sources officielles</p></details>\n";
    }).join(""));
    if (t.documents) h.push('<div class="qu-docs"><h3>Documents et outils utiles</h3>\n<ul>' + t.documents.map(function (d) { return '<li><a href="' + esc(d[1]) + '" rel="noopener">' + esc(d[0]) + "</a><span>" + esc(d[2]) + "</span></li>"; }).join("\n") + "</ul></div>\n");
    h.push('<p class="hint">Sur le forum : ' + t.exemples.map(function (e) { return '<a href="' + esc(e[1]) + '" rel="noopener">' + esc(e[0]) + "</a>"; }).join(", ") + ".</p></section>\n");
  });
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Par thème</h2>' + Q.THEMES.map(function (t) { return '<a href="#' + t.id + '">' + esc(t.nom) + "</a>"; }).join("\n") + '</div>\n<div class="bloc"><h2>Pour aller plus loin</h2><a href="../fiches/">Toutes les fiches</a><a href="../salaire-net/">Du brut au net</a><a href="../communes/">Toutes les communes</a><a href="../frontaliers/">Le guide des frontaliers</a><a href="../sources/">Nos sources officielles</a></div>\n</aside>\n</div>\n</main>\n');
  var corps = h.join("");
  return { fichier: "questions/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Vivre et travailler au Luxembourg : " + n + " questions, réponses sourcées", desc: desc, url: url, type: "article", css: "questions.css?v=3", langues: versionsOutil("questions"), ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Questions", "questions/"]]) }) + corps + PIED;
  } };
}

// ---------- Trouver du travail ----------
// Le texte est dans _outils/travail.js ; les nombres, dans travail/metiers.json ; les annonces, dans travail/offres.json.
function pageTravail() {
  var T = require("./travail.js"), M = JSON.parse(lire("travail/metiers.json")), O = JSON.parse(lire("travail/offres.json")), h = [], url = SITE + "travail/", titre = "Trouver du travail au Luxembourg";
  function nb(x) { return String(x).replace(/\B(?=(\d{3})+$)/g, "\u202f"); }
  function finMois(m) { return m + "-" + new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(); }
  function evol(a, b) { if (b < 20) return "sans comparaison"; var e = Math.round(100 * (a - b) / b); return (e > 0 ? "+" : e < 0 ? "\u2212" : "") + Math.abs(e) + "\u00a0%"; }
  var mois = MOIS[+M.fin.slice(5, 7) - 1] + " " + M.fin.slice(0, 4), desc = "Quels métiers recrutent au Luxembourg, les concours européens de 2027 et leurs dates, travailler pour l'État sans être luxembourgeois, et où trouver les offres.";
  // Les domaines où l'on voit le mieux le rapport entre postes et candidats : au moins 50 postes libres.
  var dom = Object.keys(M.domaines).map(function (k) { var d = M.domaines[k]; return { n: d[0], l: d[1], p: d[2], r: d[2] / d[1] }; }).filter(function (d) { return d.l >= 50; }).sort(function (a, b) { return a.r - b.r; });
  var DITS = { "Equipements de production, équipements collectifs": "Équipements de production, équipements collectifs", "Formation initiale et continue": "Enseignement et formation", "Services de santé": "Santé", "Second oeuvre": "Second œuvre du bâtiment", "Production culinaire": "Cuisine", "Travaux et gros oeuvre": "Gros œuvre du bâtiment", "Systèmes d'information et de télécommunication": "Informatique et télécoms" };
  // L'année d'avant peut dépasser celle-ci : l'échelle tient compte des deux.
  function plafond(liste) { return Math.max.apply(null, liste.map(function (x) { return Math.max(x[1], x[2]); })); }
  function lignes(liste, max) { return liste.map(function (x) { return '<tr><th scope="row">' + esc(x[0]) + (x[3] ? ' <span class="st-tag">en pénurie</span>' : "") + '</th><td class="st-v">' + barreStat(x[1], max, x[2]) + "<b>" + nb(x[1]) + '</b></td><td class="st-n">' + evol(x[1], x[2]) + "</td></tr>"; }).join("\n"); }
  function postes(nom, liste, max, rang) {
    return '<table class="st' + (rang === undefined ? "" : " st-rang") + '"' + (rang ? ' style="--st-de:' + rang + '"' : "") + ">" + legendeStat("Postes déclarés en douze mois", "Les douze mois d'avant") + '<thead><tr><th scope="col">' + nom + '</th><th scope="col" class="st-v">Postes en un an</th><th scope="col" class="st-n">Évolution</th></tr></thead><tbody>\n' + lignes(liste, max) + "\n</tbody></table>\n";
  }
  var vingt = M.metiers.slice(0, 20).map(function (m) { return [m.n, m.a, m.b, m.p]; }), familles = M.familles.slice(0, 11).map(function (f) { return [T.FAMILLES[f[0]] || f[1], f[2], f[3]]; });
  // Postes et inscrits dans un seul tableau : « 3 inscrits pour 10 postes » se compare d'une ligne à l'autre.
  var pire = dom[dom.length - 1].r;
  function groupe(titre, liste) { return '<tbody><tr class="st-g"><th colspan="4" scope="rowgroup">' + titre + "</th></tr>\n" + liste.map(function (d) {
    return '<tr><th scope="row">' + esc(DITS[d.n] || d.n) + '</th><td class="st-n">' + nb(d.l) + '</td><td class="st-n">' + nb(d.p) + '</td><td class="st-v">' + barreStat(d.r, pire, 1) + "<b>" + Math.round(10 * d.r) + "</b></td></tr>"; }).join("\n") + "\n</tbody>"; }

  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Travail</nav>\n<h1>' + titre + '</h1>\n' +
    '<p class="chapo">En un an, les employeurs ont déclaré ' + nb(M.an) + " postes à l'ADEM, le service de l'emploi. Voici les métiers qui recrutent, les concours européens et les emplois de l'État.</p>\n<nav class=\"fp-themes tr-aller\" aria-label=\"Sur cette page\"><a href=\"#metier\">Mon métier</a><a href=\"#secteurs\">Les secteurs</a><a href=\"#offres\">Les offres</a><a href=\"#europe\">L'Europe</a><a href=\"#etat\">L'État</a><a href=\"#diplome\">Mon diplôme</a><a href=\"#questions\">Questions</a></nav>\n<div class=\"detail-corps\">\n<div class=\"detail-texte qu-page tr-page\">\n");
  h.push('<section id="metier"><h2>Votre métier est-il recherché ?</h2>\n<form id="tr-cherche" role="search" hidden><label for="tr-q">Écrivez votre métier</label><input id="tr-q" type="search" autocomplete="off" placeholder="Comptable, infirmier, chauffeur…"><div id="tr-res" role="status"></div></form>\n' +
    '<h3>Les dix métiers les plus demandés</h3>\n' + postes("Métier", vingt.slice(0, 10), plafond(vingt), 0) +
    "<details><summary>Les dix suivants</summary>" + postes("Métier", vingt.slice(10), plafond(vingt), 10) + "</details>\n" +
    "<p>« En pénurie » veut dire que l'ADEM a inscrit ce métier sur sa liste officielle de 2026. Pour ces métiers, un employeur recrute plus vite quelqu'un qui vient d'un pays hors de l'Union.</p>\n" +
    '<details><summary>Comment ces nombres sont faits</summary><p>Ce sont les postes déclarés à l\'ADEM pendant les douze mois finissant en ' + mois + ", comparés aux douze mois d'avant. Un métier porte le nom que lui donne l'ADEM. Tous les postes ne lui sont pas déclarés, même si la loi le demande. Les métiers à moins de cinq postes par an n'apparaissent pas. Les données sont publiques et changent chaque mois.</p></details></section>\n");
  h.push('<section id="secteurs"><h2>Les secteurs</h2>\n' + postes("Secteur", familles, plafond(familles)) +
    "<p>Quatre postes sur dix sont dans la ville de Luxembourg.</p>\n<h3>Combien de candidats par poste</h3>\n" +
    '<table class="st st-d">' + legendeStat("Inscrits à l'ADEM pour 10 postes libres", "Autant d'inscrits que de postes") + '<thead><tr><th scope="col">Domaine</th><th scope="col" class="st-n">Postes libres</th><th scope="col" class="st-n">Inscrits</th><th scope="col" class="st-v">Inscrits pour 10 postes</th></tr></thead>\n' +
    groupe("Là où il manque des candidats", dom.slice(0, 7).filter(function (d) { return d.r < 1; })) + "\n" + groupe("Là où la concurrence est forte", dom.slice(-7)) + "</table>\n" +
    "<p>Les postes libres et les inscrits à l'ADEM sont comptés fin " + mois + ". Les inscrits comptés habitent le Luxembourg : les frontaliers, eux aussi candidats, n'y sont pas.</p>\n" +
    "<details><summary>Les quinze plus gros employeurs</summary><table class=\"st st-rang\"><thead><tr><th scope=\"col\">Employeur</th><th scope=\"col\" class=\"st-n\">Personnes</th></tr></thead><tbody>" + T.PATRONS.map(function (p) { return '<tr><th scope="row">' + esc(p[0]) + '</th><td class="st-n"><b>' + p[1].replace(" ", "\u202f") + "</b></td></tr>"; }).join("") + "</tbody></table><p>Au 1er janvier 2026, selon le STATEC. Beaucoup publient leurs offres sur leur propre site.</p></details></section>\n");
  h.push("<section id=\"offres\"><h2>Où trouver les offres</h2>\n<ul class=\"fp-liste\">" + T.OU.map(function (o) { return "<li>" + lien(o[2], o[0]) + "<p>" + esc(o[1]) + "</p></li>"; }).join("") + "</ul>\n<p>Les annonces de l'ADEM et de l'État se lisent sur leurs propres sites : nous ne les recopions pas. Celles des institutions européennes sont plus bas.</p></section>\n");
  h.push('<section id="europe"><h2>Travailler pour l\'Europe à Luxembourg</h2>\n<p>Plus de 14 000 personnes travaillent dans les institutions européennes du pays, surtout au Kirchberg. Il faut être citoyen de l\'Union et connaître deux de ses langues officielles. Trois portes existent.</p>\n<ol class="tr-portes"><li><b>Le concours, pour devenir fonctionnaire.</b> Vous réussissez les épreuves en ligne, puis votre nom entre sur une liste de réserve. Les institutions y choisissent ensuite leurs recrues : réussir ne donne pas tout de suite un poste.</li><li><b>L\'inscription permanente, pour un contrat.</b> Elle est ouverte toute l\'année. Les contrats durent en général six ans au plus. Si une institution retient votre profil, vous passez des tests de raisonnement. Prochaines dates de test : 20 janvier et 31 mars 2027. <a href="https://selection.eu-careers.europa.eu/en/contract-staff-selection-procedures-always-open-registration" target="_blank" rel="noopener">S\'inscrire</a></li><li><b>L\'offre directe.</b> Une institution publie un poste et vous y répondez. Celles de Luxembourg sont listées plus bas.</li></ol>\n' +
    '<h3 id="concours">Les concours de 2027</h3>\n<div data-groupe>' + T.OUVERTS.map(function (o) { return '<p class="tr-ouvert" data-fin="' + o.fin + '"><b>Ouvert jusqu\'au ' + dateDite(o.fin) + ", midi.</b> " + esc(o.t) + ". " + esc(o.d) + " " + lien(o.u, "Voir le concours") + "</p>"; }).join("") + "</div>\n" +
    '<table class="st st-c"><thead><tr><th scope="col">Ouverture</th><th scope="col">Concours</th><th scope="col">Niveau</th></tr></thead><tbody>\n' + T.CALENDRIER.map(function (c) { return '<tr data-fin="' + finMois(c[0]) + '"><td class="st-mois">' + MOIS[+c[0].slice(5) - 1] + '</td><th scope="row">' + esc(c[1]) + '</th><td class="st-note">' + esc(c[2]) + "</td></tr>"; }).join("\n") + "\n</tbody></table>\n" +
    "<p>Ces dates sont des prévisions : l'office européen de recrutement, EPSO, les confirme plus tard. Il n'annonce pas de nouveau concours ouvert à tous les jeunes diplômés (AD 5) en 2027. Celui de 2026 a reçu plus de 75 000 candidats à sa première épreuve : comptez aussi sur les deux autres portes. " + lien("https://selection.eu-careers.europa.eu/en/upcoming-selection-procedures", "Recevoir l'alerte d'EPSO") + "</p>\n" +
    '<h3 id="annonces">Les offres ouvertes à Luxembourg</h3>\n<ul class="tr-offres">' + O.offres.map(function (o) { var loin = o.fin > String(+O.le.slice(0, 4) + 1) + O.le.slice(4); return "<li" + (o.fin ? ' data-fin="' + o.fin + '"' : "") + "><a href=\"" + esc(o.u) + '" target="_blank" rel="noopener" lang="en">' + esc(o.t) + "</a><span>" + esc(T.EMPLOYEURS[o.e] || o.e) + ", " + esc((T.CONTRATS[o.c] || o.c).toLowerCase()) + (o.g ? ", " + esc(o.g.replace(/^(\S+ \d+) - \1$/, "$1").replace(" - ", " à ")) : "") + (loin ? ", appel permanent" : o.fin ? ", jusqu'au " + dateDite(o.fin) : "") + "</span></li>"; }).join("\n") + "</ul>\n<p>Relevé du " + dateDite(O.le) + " sur EU Careers, où les " + O.total + " offres européennes sont publiées en anglais. Une offre disparaît d'ici quand sa date est passée.</p>\n" +
    "<details><summary>Les " + T.INSTITUTIONS.length + " institutions présentes à Luxembourg</summary>\n<ul class=\"fp-liste\">" + T.INSTITUTIONS.map(function (i) { return "<li>" + lien(i[2], i[0]) + "<p>" + esc(i[1]) + "</p></li>"; }).join("") + "</ul></details></section>\n");
  h.push("<section id=\"etat\"><h2>Travailler pour l'État luxembourgeois</h2>\n<p><b>Il ne faut pas toujours être luxembourgeois.</b> La plupart des postes sont ouverts aux citoyens de l'Union et de la Suisse, où qu'ils habitent. Sont réservés aux Luxembourgeois les postes de la police, de l'armée, de la magistrature et, en principe, des ministères. Certains postes, surtout dans l'enseignement, acceptent des personnes d'autres pays.</p>\n" +
    "<p><b>Le vrai filtre, ce sont les langues.</b> Fonctionnaires et employés de l'État doivent connaître le luxembourgeois, le français et l'allemand. Depuis le 15 septembre 2026, il faut un niveau B2 dans l'une, au choix, et B1 dans les deux autres. Un diplôme obtenu en français ou en allemand, ou un certificat de langue, dispense de l'épreuve. Pour un poste de salarié de l'État, chaque offre fixe ses propres langues.</p>\n" +
    "<h3>Comment cela se passe</h3>\n<ol class=\"tr-portes\"><li><b>Choisir une offre</b> sur GovJobs, puis postuler sur MyGuichet.</li><li><b>Passer l'épreuve d'aptitude générale</b>, en français ou en allemand : logique, organisation, mises en situation. Il y a des créneaux tous les jours ouvrables. Il faut une moyenne de 5 sur 9, et la réussite vaut un an. Après deux échecs, il faut attendre douze mois.</li><li><b>Passer l'épreuve du service</b> qui recrute : test, entretien ou cas pratique.</li><li><b>Prouver ses langues</b>, seulement si vous êtes retenu.</li></ol>\n<p>L'épreuve d'aptitude est obligatoire pour devenir fonctionnaire. Sans elle, on peut parfois être pris comme employé de l'État, sous contrat. " + lien("https://govjobs.public.lu/fr/postuler/postes-ouverts.html", "Voir les postes de l'État") + "</p></section>\n");
  h.push("<section id=\"diplome\"><h2>Selon votre diplôme</h2>\n<div class=\"table-wrap\"><table><thead><tr><th>Vous avez</th><th>État luxembourgeois</th><th>Institutions européennes</th></tr></thead><tbody>\n" + T.DIPLOMES.map(function (d) { return "<tr><td><b>" + esc(d[0]) + "</b></td><td>" + esc(d[1]) + "</td><td>" + esc(d[2]) + "</td></tr>"; }).join("\n") + "\n</tbody></table></div>\n<p>Dans le privé, aucune règle générale : l'annonce fixe le diplôme. Quelques métiers exigent une autorisation, comme la <a href=\"../fiches/metiers-sante.html\">santé</a>. Un diplôme étranger se fait d'abord <a href=\"../fiches/emploi.html\">reconnaître</a>.</p></section>\n");
  h.push("<section id=\"questions\"><h2>Les questions qui reviennent</h2>\n" + T.QUESTIONS.map(function (q) { var x = KB.faq.filter(function (y) { return y.q === q; })[0]; if (!x) throw new Error("Question absente de app/kb.js : " + q); return '<details class="fp-q"><summary><h3>' + esc(q) + '</h3></summary><p id="' + ancre(q) + '">' + appels(x.a) + "</p></details>\n"; }).join("") + "</section>\n");
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Sur cette page</h2><a href="#metier">Votre métier est-il recherché</a><a href="#secteurs">Les secteurs</a><a href="#offres">Où trouver les offres</a><a href="#europe">Travailler pour l\'Europe</a><a href="#concours">Les concours de 2027</a><a href="#etat">Travailler pour l\'État</a><a href="#diplome">Selon votre diplôme</a></div>\n<div class="bloc"><h2>Avant de signer</h2><a href="../salaire-net/">Le salaire net</a><a href="../fiches/contrat-travail.html">Le contrat de travail</a><a href="../lois/conventions.html">Les conventions collectives</a><a href="../fiches/titre-sejour.html">Venir d\'un pays hors de l\'Union</a><a href="../frontaliers/">Habiter de l\'autre côté</a></div>\n<div class="bloc"><h2>Sources officielles</h2>' + T.SOURCES.map(function (s) { return lien(s[1], s[0]); }).join("\n") + '<p class="hint">Pages lues le 28 décembre 2026.</p></div>\n</aside>\n</div>\n</main>\n' + PASSE + '\n<script src="../app/travail.js?v=1" defer></script>\n');
  var corps = h.join("");
  return { fichier: "travail/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Trouver du travail au Luxembourg : métiers, concours européens 2027, État", desc: desc, url: url, type: "article", css: "travail.css?v=2", ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Travail", "travail/"]]) }) + corps + PIED;
  } };
}

// ---------- Où manger ----------
// ---------- La page écoles/ : quel lycée pour mon enfant ----------
// La grille du ministère (_outils/ecoles.py), lycée par lycée. Des faits publics seulement : ni note, ni « on dit que ».
function pageEcoles() {
  var R = JSON.parse(lire("ecoles/lycees.json")), h = [], url = SITE + "ecoles/", titre = "Choisir un lycée au Luxembourg", LANGUE = { de: "allemand", fr: "français", en: "anglais" };
  var desc = R.lycees.length + " lycées à comparer : langue des cours, classe d'accueil, baccalauréat européen ou international, internat, sport. Avec les dates d'inscription de 2027.";
  var GRILLE = R.source, CAL = "https://men.public.lu/dam-assets/fr/fondamental/passage-enseignement-secondaire/calendrier-c4-2.pdf", OFFRE = "https://men.public.lu/fr/systeme-educatif/secondaire/offre-scolaire-organisation/offre-scolaire.html", INTER = "https://men.public.lu/fr/grands-dossiers/systeme-educatif/offre-internationale/fr.html";
  function a(u, n) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + n + "</a>"; }
  function carte(l) {
    var par = {}, cle = [];
    l.c.forEach(function (c) {
      var L = R.lignes[c[0]], t = (L.r ? L.r.split(" ") : []);
      (par[L.l] = par[L.l] || []).push(L.n + (c[1] ? " (site de " + c[1] + ")" : ""));
      cle.push([L.l, L.v].concat(t).join(" "));
    });
    return '<article data-r="' + (l.r === "Privé" ? "prive" : "public " + l.r.toLowerCase()) + (l.i && l.s !== "NOSL" ? " internat" : "") + '" data-c="' + cle.join("|") + '"><h3>' + esc(l.n) + " <small>" + esc(l.v) + (l.r === "Privé" ? ", privé" : "") + "</small></h3><ul>" +
      ["de", "fr", "en"].filter(function (k) { return par[k]; }).map(function (k) { return "<li><b>En " + LANGUE[k] + "</b> : " + par[k].map(esc).join(", ") + "</li>"; }).join("") + "</ul>" +
      (l.i ? "<p>" + (l.i === "oui" ? "Internat" : l.s === "NOSL" ? "Pas d'internat, mais un " + esc(l.i) : "Internat " + esc(l.i)) + "</p>" : "") + "</article>";
  }
  var GROUPES = [["langue", "Langue", [["de", "Allemand"], ["fr", "Français"], ["en", "Anglais"]]], ["voie", "Études", [["classique", "Classique"], ["generale", "Générale"], ["preparation", "Préparation"], ["europeen", "Bac européen"], ["bi", "Bac international"], ["cambridge", "Britannique"]]], ["aide", "Votre enfant", [["arrivee", "Arrive au pays"], ["allemand", "Aide en allemand"], ["francais", "Aide en français"], ["sport", "Sport"], ["musique", "Musique"], ["art", "Art"], ["internat", "Internat"]]], ["lieu", "Où", [["centre", "Centre"], ["nord", "Nord"], ["sud", "Sud"], ["est", "Est"], ["prive", "Privé"]]]];
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Écoles</nav>\n<h1>' + titre + '</h1>\n' +
    '<p class="chapo">Tous les lycées ne donnent pas les cours dans la même langue. Commencez par là, puis visitez.</p>\n<div class="detail-corps">\n<div class="detail-texte qu-page re-page">');
  h.push('<section id="lycees"><h2>Quel lycée propose quoi, à ' + "l'entrée en 7ᵉ</h2>\n<p>La 7ᵉ est la première année, vers douze ans. Voici les classes annoncées par le ministère pour la rentrée " + R.rentree.slice(0, 4) + ". La grille de la rentrée suivante paraît au printemps. Une classe n'ouvre que s'il y a assez d'inscrits.</p>\n" +
    '<form id="ec-choix" hidden><div class="re-criteres">' + GROUPES.map(function (g) { return '<div role="group" aria-label="' + g[1] + '" data-g="' + g[0] + '"><span>' + g[1] + "</span>" + g[2].map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false">' + c[1] + "</button>"; }).join("") + "</div>"; }).join("") + '</div><p id="ec-compte" aria-live="polite"></p></form>\n<div id="ec-liste">' + R.lycees.map(carte).join("\n") + "</div></section>");
  h.push('<section id="voies"><h2>Comprendre les noms</h2>\n<ul><li><b>Classique</b> : études générales, en vue de l\'université. Les cours sont en allemand en 7ᵉ, sauf les mathématiques et le français.</li><li><b>Générale</b> : mène aussi aux études supérieures, ou à un métier.</li><li><b>Préparation</b> : l\'élève avance à son rythme, par modules.</li><li><b>Classe d\'accueil</b> : pour un élève de 12 à 15 ans qui arrive et parle peu les langues de l\'école. Il apprend le français ou l\'allemand de façon intensive.</li><li><b>Bac européen</b> : six écoles publiques et gratuites, avec des sections en français, en allemand et en anglais.</li><li><b>Bac international</b> : dans quatre lycées publics, en français ou en anglais.</li></ul>\n<p>Votre enfant vient d\'arriver ? Prenez d\'abord rendez-vous avec le Service de l\'intégration et de l\'accueil scolaires. <a href="../fiches/ecole.html">Comment faire</a></p></section>');
  h.push('<section id="dates"><h2>Les dates pour la rentrée 2027</h2>\n<ul><li><b>À partir de janvier</b> : portes ouvertes. Les dates sont sur ' + a("https://maison-orientation.public.lu/fr/etudes/portes-ouvertes-des-lycees-luxembourg.html", "le site de la Maison de l'orientation") + '.</li><li><b>Du 1er au 15 mars</b> : demande en ligne dans les écoles européennes publiques, sur le site de chaque école.</li><li><b>Du 18 au 21 avril</b> : Schoulfoire, la foire des écoles, à Luxexpo.</li><li><b>Du 19 au 25 mai</b> : entretien avec l\'enseignant et décision d\'orientation.</li><li><b>Du 7 au 25 juin</b> : inscription au lycée, avec la décision d\'orientation.</li></ul>\n<p>Ces dates sont pour les enfants du cycle 4.2 de l\'école luxembourgeoise.</p></section>');
  h.push('<section id="visite"><h2>Que demander pendant la visite</h2>\n<ul><li>Dans quelle langue sont les cours en 7ᵉ, et est-ce que cela change plus tard ?</li><li>Que se passe-t-il si mon enfant a du mal en allemand ou en français ?</li><li>Combien d\'élèves y a-t-il par classe ?</li><li>Y a-t-il une aide aux devoirs, et jusqu\'à quelle heure ?</li><li>Que fait l\'école en cas de harcèlement ? Qui faut-il appeler ?</li><li>À quelle heure faut-il partir de chez nous, avec quel bus ou quel train ?</li><li>Quels diplômes peut-on préparer ici jusqu\'au bout ?</li></ul>\n<p>Posez aussi la question aux élèves qui font visiter : ils répondent franchement.</p></section>');
  h.push('<section id="primaire"><h2>Et pour les plus petits ?</h2>\n<p>À l\'école fondamentale publique, on ne choisit pas : c\'est la commune qui inscrit, dans l\'école du quartier. <a href="../communes/">Trouver votre commune</a></p>\n<p>Des écoles suivent un autre programme dès le primaire.</p>\n<ul><li><b>Publiques et gratuites</b> : les six écoles européennes publiques, à Differdange et Esch, Junglinster, Clervaux, Mondorf-les-Bains, Mersch et Luxembourg. L\'école Michel Lucius suit le programme britannique.</li><li><b>Privées</b> : Vauban, Charlemagne, Notre-Dame Sainte-Sophie, Les Poussins et Mini Collège en français ; International School of Luxembourg et St George\'s en anglais ; Maria Montessori en français et en allemand ; OTR International School en français et en anglais ; Scuola Materna Cattolica Internazionale en italien, en anglais et en français.</li><li><b>Les deux Écoles européennes</b> accueillent surtout les enfants du personnel européen. Les autres paient, et entrent s\'il reste de la place.</li></ul></section>');
  h.push('<section id="avis"><h2>Et les avis des parents ?</h2>\n<p>Nous n\'en publions pas sur une école précise : un avis décrit une classe, une année, un enseignant. Pour en lire, cherchez le nom de l\'école sur Google Maps. Mieux encore, demandez à l\'association des parents de l\'école, ou à des voisins dont les enfants y vont.</p></section>');
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Sur cette page</h2><a href="#lycees">Comparer les lycées</a><a href="#voies">Comprendre les noms</a><a href="#dates">Les dates de 2027</a><a href="#visite">Que demander pendant la visite</a><a href="#primaire">Pour les plus petits</a></div>\n<div class="bloc"><h2>Sources</h2>' + a(GRILLE, "Ministère de l'Éducation, offre scolaire " + R.rentree + " (PDF)") + a(CAL, "Ministère de l'Éducation, calendrier 2026/2027 (PDF)") + a(OFFRE, "Ministère de l'Éducation, offre scolaire du secondaire") + a(INTER, "Ministère de l'Éducation, offre internationale") + '<p class="hint">Pages lues le 28 décembre 2026.</p></div>\n</aside>\n</div>\n</main>\n<script src="../app/ecoles.js?v=1" defer></script>\n');
  var corps = h.join("\n");
  return { fichier: "ecoles/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Quel lycée choisir au Luxembourg : langue, classe d'accueil, inscription 2027", desc: desc, url: url, type: "article", css: "../restaurants/restaurants.css?v=4", ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Écoles", "ecoles/"]]) }) + corps + PIED;
  } };
}

// Un plat et des critères qui se combinent. La liste vient de _outils/restaurants.py (Luxembourg for Tourism, CC BY, et OpenStreetMap, ODbL).
// Aucun avis ni aucune note n'est copié : les sites d'avis ne le permettent pas, la page y mène.
function pageRestaurants() {
  var R = JSON.parse(lire("restaurants/restaurants.json")), L = R.restaurants, h = [], url = SITE + "restaurants/", titre = "Trouver un restaurant selon vos critères";
  function nb(x) { return String(x).replace(/\B(?=(\d{3})+$)/g, "\u202f"); }
  var desc = nb(L.length) + " adresses au Luxembourg à chercher par plat et par critère : avec les enfants, pour un anniversaire, un repas d'affaires, en terrasse, le dimanche.";
  function avec(e) { return L.filter(function (r) { return r.e.indexOf(e) !== -1; }); }
  function dateFr(d) { return +d.slice(8) + " " + MOIS[+d.slice(5, 7) - 1] + " " + d.slice(0, 4); }
  function lieu(r) { return r.v && r.v !== r.c ? r.v : r.c; }
  function liste(l) { return '<ul class="re-liste">' + l.map(function (r) { return "<li>" + (r.s ? '<a href="' + esc(r.s) + '" target="_blank" rel="noopener">' + esc(r.n) + "</a>" : "<b>" + esc(r.n) + "</b>") + "<span>" + esc(lieu(r)) + "</span>" + (r.k ? "<span>jusqu'à " + r.k + " personnes</span>" : "") + "</li>"; }).join("") + "</ul>"; }
  var communes = []; L.forEach(function (r) { if (communes.indexOf(r.c) === -1) communes.push(r.c); }); communes.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  var GROUPES = [["Pour qui", [["enfants", "Enfants"], ["fete", "Anniversaire"], ["affaires", "Repas d'affaires"]]], ["Ambiance", [["convivial", "Convivial"], ["gastronomique", "Gastronomique"], ["terrasse", "Terrasse"], ["vue", "Belle vue"]]], ["Pratique", [["dimanche", "Ouvert le dimanche"], ["fauteuil", "Accès en fauteuil"], ["emporter", "À emporter"]]], ["Régime", [["vegetarien", "Végétarien"], ["halal", "Halal"], ["gluten", "Sans gluten"]]]];
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> Restaurants</nav>\n<h1>' + titre + '</h1>\n' +
    '<p class="chapo">Un plat précis, avec les enfants, pour vingt personnes, le dimanche : écrivez-le comme vous le diriez, ou touchez les boutons.</p>\n<div class="detail-corps">\n<div class="detail-texte qu-page re-page">');
  h.push('<section id="plat"><form id="re-cherche" role="search" hidden><div class="re-champs"><label>Que cherchez-vous ?<input id="re-q" type="search" autocomplete="off" placeholder="Sushis avec les enfants, le dimanche"></label><label>Où ?<select id="re-ou"><option value="">Tout le pays</option>' +
    communes.map(function (v) { return "<option>" + esc(v) + "</option>"; }).join("") + "</select></label></div>\n" +
    '<div class="re-criteres">' + GROUPES.map(function (g) { return '<div role="group" aria-label="' + g[0] + '"><span>' + g[0] + "</span>" + g[1].map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false">' + c[1] + "</button>"; }).join("") + "</div>"; }).join("") + "</div>\n" +
    '<p class="hint">Exemples : ' + ["bolognaise avec les enfants à Esch", "anniversaire pour 40 personnes", "repas d'affaires avec terrasse"].map(function (x) { return '<button type="button" class="re-ex" data-q="' + x + '">' + x + "</button>"; }).join(" ") + '</p>\n<div id="re-res" aria-live="polite"></div></form></section>');
  h.push('<section id="enfants"><h2>Où les enfants peuvent jouer sur place</h2>\n<p>Ces adresses disent elles-mêmes avoir une aire ou un coin de jeux. Appelez avant : certains jeux sont dehors. Avec le bouton « Enfants », la recherche ajoute celles qui ont une aire de jeux publique à moins de 100 mètres.</p>\n' + liste(avec("Aire ou coin de jeux")) + '\n<p><a href="../#jeux">Toutes les aires de jeux couvertes et les parcs</a></p></section>');
  h.push('<section id="fetes"><h2>Pour un anniversaire ou un groupe</h2>\n<p>Ces adresses disent combien de personnes elles peuvent recevoir. Réservez tôt et demandez un menu de groupe par écrit, avec le prix.</p>\n' + liste(L.filter(function (r) { return r.k >= 50; }).sort(function (a, b) { return b.k - a.k; })) + "</section>");
  h.push('<section id="avis"><h2>Bien lire les avis</h2>\n<ul><li><b>Cherchez le plat dans les avis</b>, pas la note. Un restaurant de sushis peut rater ses sushis et réussir ses brochettes.</li><li><b>Comparez deux sites.</b> Une très bonne note sur un seul site, avec peu d\'avis, ne prouve pas grand-chose.</li><li><b>Lisez les plus récents.</b> Un cuisinier qui part change tout.</li><li><b>Regardez les photos des clients</b> plus que celles du restaurant.</li><li><b>Lisez les avis moyens.</b> Ils expliquent souvent mieux que les très bons et les très mauvais.</li></ul></section>');
  h.push('<section id="liste"><h2>D\'où vient cette liste</h2>\n<p>De deux bases publiques : celle de Luxembourg for Tourism, du ' + dateFr(R.date) + ", et OpenStreetMap, lue le " + dateFr(R.osm) + ". Ensemble, " + nb(L.length) + " restaurants, cafés et restaurants rapides. Les textes sont écrits par les restaurants : ce sont des présentations, pas des avis.</p>\n<p>Il manque des informations : le prix et le nombre de places sont rarement publiés. « Non indiqué » ne veut pas dire non. Nous n'affichons pas de note, car Google et Tripadvisor interdisent de copier les leurs. Vérifiez les horaires avant de partir.</p>\n<p>Une erreur, une adresse fermée ? Corrigez-la sur <a href=\"https://www.openstreetmap.org/\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a> : notre liste la reprendra.</p></section>");
  h.push('</div>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>Sur cette page</h2><a href="#plat">Chercher</a><a href="#enfants">Où les enfants peuvent jouer</a><a href="#fetes">Anniversaire ou groupe</a><a href="#avis">Bien lire les avis</a><a href="#liste">D\'où vient cette liste</a></div>\n<div class="bloc"><h2>Sources</h2><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© les contributeurs d\'OpenStreetMap, licence ODbL</a><a href="https://data.public.lu/fr/datasets/base-de-donnees-nationale-des-attractions-touristiques-national-database-of-tourism-attractions/" target="_blank" rel="noopener">Luxembourg for Tourism, licence CC BY</a><a href="restaurants.json">La liste réunie, licence ODbL</a></div>\n</aside>\n</div>\n</main>\n<script src="../app/restaurants.js?v=2" defer></script>\n');
  var corps = h.join("\n");
  return { fichier: "restaurants/index.html", corps: corps, rendre: function (date) {
    return tete({ titre: "Restaurants au Luxembourg : par plat, avec enfants, anniversaire, groupe", desc: desc, url: url, type: "article", css: "restaurants.css?v=4", ld: graphe(titre, desc, url, date, [["Accueil", ""], ["Restaurants", "restaurants/"]]) }) + corps + PIED;
  } };
}

// ---------- Le graphe du guide (_outils/graphe.js) ----------
var GRAPHE = require("./graphe.js"), RESEAU = GRAPHE.construire(KB);
LANGUES.forEach(function (l) { OUTILS_LANGUES[l].plan = GRAPHE.MOTS[l]; });
// Le nom court d'une fiche, pour une étiquette : « Violences : se protéger » devient « Violences ».
function nomCourt(t) { t = t.split(/ ?: /)[0]; return t.length > 32 ? t.split(", ")[0] : t; }
// Une fiche dans une langue : rien si elle n'y est pas traduite.
function noeud(id, l) {
  var f = ficheDe(id), t = l === "fr" ? f : TRAD[l][id];
  return t && { id: id, t: (GRAPHE.COURTS[id] || {})[l] || nomCourt(t.titre), long: t.titre, u: l === "fr" ? page(f) : t.fichier + ".html", ic: ICONES.FICHES[id], th: COULEUR[f.cat] };
}
function planDe(l) { return l === "fr" ? "../plan/" : GRAPHE.MOTS[l].fichier + ".html"; }
// Le bloc de chaque fiche : ce qui se fait avant, où l'on est, ce qui suit, puis le reste.
function autour(id, l) {
  // Pour une victime de violences, la page va droit à l'aide : rien ne s'y ajoute.
  if (id === "violences") return "";
  var M = GRAPHE.MOTS[l], A = RESEAU.autour(id), moi = noeud(id, l), rangs = "";
  function ici(ids) { return ids.map(function (x) { return noeud(x, l); }).filter(Boolean); }
  function carte(n) { return '<a class="gr-n ' + n.th + '" href="' + n.u + '"><span class="ico-c">' + ICONES.icone(n.ic, "../") + "</span><b>" + esc(n.t) + "</b></a>"; }
  function col(ids, t, cl) { ids = ici(ids); return ids.length ? '<div class="gr-col ' + cl + '"><div class="gr-l"><span class="gr-t">' + esc(t) + "</span>" + ids.map(carte).join("") + "</div></div>" : ""; }
  function rang(t, cl, liens) { if (liens.length) rangs += '<div class="gr-r t-' + cl + '"><dt>' + esc(t) + "</dt><dd>" + liens.join("") + "</dd></div>"; }
  function puce(n) { return '<a href="' + n.u + '">' + esc(n.t) + "</a>"; }
  var avant = col(A.avant[1], M.t.avant[1], "gr-av"), apres = col(A.avant[0], M.t.avant[0], "gr-ap");
  var ailleurs = RESEAU.delais(id), page = function (q) { return l === "fr" ? "../" + versionsOutil(q).fr : OUTILS_LANGUES[l][q].fichier + ".html"; };
  ailleurs.forEach(function (d) { if (!w.ECHEANCES.regles.some(function (r) { return r.id === d; })) throw new Error("Délai inconnu : " + d); });
  // Les délais viennent en premier : c'est ce qu'on perd à lire trop tard.
  var delais = w.ECHEANCES.regles.filter(function (r) { return r.f[0] === id || ailleurs.indexOf(r.id) >= 0; }).map(function (r) {
    var x = l === "fr" ? [typeof r.t === "function" ? r.t() : r.t, r.quand] : ECHEANCES_LANGUES[l].r[r.id];
    return '<span class="gr-d"><b>' + esc([].concat(x[0])[0]) + "</b> " + esc(x[1]) + "</span>";
  });
  rang(M.t.delai[0], "delai", delais);
  ["ouvre", "change", "mal", "aussi"].forEach(function (t) { [0, 1].forEach(function (s) { rang(M.t[t][s], t, ici(A[t][s]).map(puce)); }); });
  rang(M.t.lettre[0], "lettre", RESEAU.lettres(id).map(function (q) {
    var x = w.LETTRES.liste.filter(function (y) { return y.id === q; })[0];
    if (!x) throw new Error("Lettre inconnue : " + q);
    return x.fiche[0] === id ? "" : '<a href="' + page("lettres") + "#" + q + '">' + esc(l === "fr" ? x.titre : LETTRES_LANGUES[l].l[q].t) + "</a>";
  }).filter(Boolean));
  var O = l === "fr" ? versionsOutil : null;
  var outils = RESEAU.outils(id);
  if (delais.length && outils.indexOf("echeances") < 0) outils.push("echeances");
  rang(M.t.outil[0], "outil", outils.map(function (q) {
    return '<a href="' + (O ? "../" + O(q).fr : OUTILS_LANGUES[l][q].fichier + ".html") + '">' + esc(O ? OUTILS_NOMS[q] : OUTILS_LANGUES[l][q].h1) + "</a>";
  }));
  if (l === "fr") rang(M.t.loi[0], "loi", RESEAU.lois(id).map(function (q) { var x = w.LOIS_NOMS[q]; if (!x) throw new Error("Loi inconnue : " + q); return '<a href="../lois/#texte=' + q + '">' + esc(x) + "</a>"; }));
  rang(M.t.org[0], "org", RESEAU.org[id].map(function (o) {
    o = GRAPHE.ORGANISMES.filter(function (x) { return x[0] === o; })[0];
    return "<span>" + (o[3].indexOf("http") ? "<b>" + esc(o[0] === "commune" && l !== "fr" ? "Commune" : o[1]) + "</b>" : '<a href="' + o[3] + '" target="_blank" rel="noopener">' + esc(o[1]) + "</a>") + " " + esc(o[4][l]) + "</span>";
  }));
  return '<section class="gr"><h2>' + esc(M.titre) + "</h2>\n" + (avant || apres ? '<div class="gr-fil">' + avant + '<div class="gr-ici ' + moi.th + '"><span class="ico-c">' + ICONES.icone(moi.ic, "../") + "</span><b>" + esc(moi.t) + "</b><span>" + esc(M.ici) + "</span></div>" + apres + "</div>\n" : "") +
    (rangs ? '<dl class="gr-plus">' + rangs + "</dl>\n" : "") + '<p class="gr-plan"><a href="' + planDe(l) + "#" + id + '">' + ICONES.icone("reseau", "../") + esc(M.plan) + "</a></p></section>\n";
}
// Les noms français des outils et des lois, là où le bloc les cite.
var OUTILS_NOMS = { salaire: "Salaire net", communes: "Loyers et trajets", loyer: "Loyer maximal", echeances: "Mes échéances", frontaliers: "Frontaliers : votre pays", epargne: "Épargne et retraite", vie: "Assurance vie", acte: "Dossier d'immatriculation" };
w.LOIS_NOMS = { bail: "Bail à loyer", travail: "Code du travail", nationalite: "Nationalité", civil: "Code civil", partenariat: "Partenariat", immigration: "Immigration", etudes: "Aide pour études", assurance: "Contrat d'assurance", "logement-abordable": "Logement abordable", revis: "REVIS", "subvention-loyer": "Subvention de loyer", consommation: "Code de la consommation", copropriete: "Copropriété" };

// La page « Plan du guide » : les moments de la vie, puis tous les sujets et leurs liens, tracés
// par plan/plan.js. Sans script, il reste des listes de liens dans le bon ordre.
function pagePlan(l) {
  var M = GRAPHE.MOTS[l], fr = l === "fr", racine = fr ? "../fiches/" : "", themes = [], N = {};
  function une(id) { var n = noeud(id, l); if (n) n.u = racine + n.u; return n; }
  (fr ? KB.fiches.map(function (f) { return f.id; }) : Object.keys(TRAD[l])).forEach(function (id) {
    var n = une(id), t = fr ? cat(ficheDe(id).cat) : TRAD[l][id].theme, r = themes.filter(function (x) { return x[0] === t; })[0];
    if (!r) themes.push(r = [t, []]);
    N[id] = n; r[1].push(n);
  });
  var liens = RESEAU.liens.filter(function (x) { return N[x[0]] && N[x[2]]; });
  var h = fr ? '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="../fiches/">Fiches</a></nav>\n<h1>' + esc(M.h1) + "</h1>\n" : debutOutil(l, M.h1);
  h += '<p class="chapo">' + esc(M.chapo) + '</p>\n<h2 id="moments">' + esc(M.moments) + '</h2>\n<div class="pl-moments">' + GRAPHE.MOMENTS.map(function (m) {
    return '<details class="pl-m th-' + m[2] + '" data-m="' + m[0] + '"><summary><span class="ico-c">' + ICONES.icone(m[1], "../") + "</span><b>" + esc(m[4][l]) + "</b></summary><ol>" + m[3].split(" ").map(une).filter(Boolean).map(function (n) { return '<li><a href="' + n.u + '">' + esc(n.t) + "</a></li>"; }).join("") + "</ol></details>";
  }).join("") + '</div>\n<section class="pl-scene" id="pl-scene" aria-live="polite" hidden></section>\n<h2 id="carte">' + esc(M.carte) + '</h2>\n<div class="pl-tableau" id="pl-tableau">' + themes.map(function (t) {
    return '<section><h3>' + esc(t[0]) + "</h3>" + t[1].map(function (n) { return '<a class="pl-n" data-id="' + n.id + '" href="' + n.u + '">' + ICONES.icone(n.ic, "../") + "<span>" + esc(n.t) + "</span></a>"; }).join("") + "</section>";
  }).join("") + '</div>\n<p class="hint pl-note">' + esc(M.texte.replace("#n", Object.keys(N).length).replace("#l", liens.length)) + "</p>\n</main>\n";
  h += "<script>window.PLAN = " + JSON.stringify({ n: Object.keys(N).reduce(function (o, id) { o[id] = [N[id].t, N[id].u, N[id].ic, RESEAU.org[id].map(function (x) { return x === "commune" && !fr ? "Commune" : GRAPHE.ORGANISMES.filter(function (y) { return y[0] === x; })[0][1]; })]; return o; }, {}), l: liens, t: GRAPHE.TYPES, m: { t: M.t, ouvrir: M.ouvrir, tout: M.tout, ordre: M.ordre } }).replace(/</g, "\\u003c") + ";</script>\n" + '<script src="../plan/plan.js?v=1"></script>\n';
  if (!fr) return pageOutil(l, "plan", M.seo, M.chapo, h, "../plan/plan.css?v=1");
  return { fichier: "plan/index.html", corps: h, rendre: function (date) {
    return tete({ titre: M.seo, desc: M.chapo, url: SITE + "plan/", type: "website", css: "plan.css?v=1", langues: versionsOutil("plan"), ld: graphe(M.h1, M.chapo, SITE + "plan/", date, [["Accueil", ""], [M.h1, "plan/"]]) }) + h + PIED;
  } };
}
// Le même graphe, pour qui veut le lire par programme.
function grapheJson() {
  var L = ["fr"].concat(LANGUES);
  return JSON.stringify({
    nom: "Vivre au Luxembourg : graphe des démarches", site: SITE, licence: "Libre de citation avec un lien vers la page. Seules les pages officielles citées par chaque fiche font foi.",
    types: GRAPHE.TYPES.reduce(function (o, t) { o[t] = L.reduce(function (p, l) { p[l] = GRAPHE.MOTS[l].legende[t]; return p; }, {}); return o; }, {}),
    fiches: KB.fiches.map(function (f) { return { id: f.id, theme: cat(f.cat), titre: L.reduce(function (o, l) { var n = noeud(f.id, l); if (n) o[l] = n.long; return o; }, {}), page: L.reduce(function (o, l) { var n = noeud(f.id, l); if (n) o[l] = SITE + (l === "fr" ? "fiches/" : l + "/") + n.u; return o; }, {}), organismes: RESEAU.org[f.id] }; }),
    organismes: GRAPHE.ORGANISMES.map(function (o) { return { id: o[0], nom: o[1], site: /^http/.test(o[3]) ? o[3] : undefined, role: o[4] }; }),
    moments: GRAPHE.MOMENTS.map(function (m) { return { id: m[0], nom: m[4], fiches: m[3].split(" ") }; }),
    liens: RESEAU.liens.map(function (x) { return { de: x[0], type: x[1], vers: x[2] }; })
  }, null, 1) + "\n";
}

// ---------- Le plan du site pour les assistants (llms.txt) ----------
// Google dit ne pas s'en servir ; d'autres outils peuvent le lire. Il ne coûte rien, et il suit la base.
function llms() {
  var cats = [];
  KB.fiches.forEach(function (f) { if (cats.indexOf(f.cat) === -1) cats.push(f.cat); });
  function l(nom, adr, desc) { return "- [" + nom + "](" + SITE + adr + ")" + (desc ? ": " + desc : ""); }
  return "# Vivre au Luxembourg\n\n> Guide indépendant et gratuit pour les nouveaux arrivants, les habitants et les frontaliers du Luxembourg. Chaque fiche cite les pages officielles lues, avec leur date. Seules ces pages officielles font foi.\n\n" +
    "## L'essentiel\n\n" + [l("Plan du guide", "plan/", "toutes les fiches et les liens entre elles : ce qui se fait avant, ce qui suit, ce que cela change"), l("Le même plan, en données", "graphe.json", "fiches, organismes, moments de la vie et liens typés, titres en six langues"), l("Questions fréquentes", "questions/", "réponses courtes, classées par ce que les gens demandent sur les forums"), l("Trouver du travail", "travail/", "métiers qui recrutent, concours européens de 2027, emplois de l'État"), l("Choisir un lycée", "ecoles/", "39 lycées comparés : langue des cours, classe d'accueil, bac européen ou international, internat, dates d'inscription"), l("Trouver un restaurant", "restaurants/", "par plat et par critère : enfants, anniversaire, repas d'affaires, terrasse, dimanche"), l("Du brut au net", "salaire-net/", "salaires nets par classe d'impôt"), l("Loyers et trajets par commune", "communes/loyers-et-trajets.html"), l("Frontaliers", "frontaliers/", "impôt, télétravail, soins et allocations pour la France, la Belgique et l'Allemagne"), l("Assurance vie", "assurance-vie/", "quatre assureurs comparés par besoin : retraite, épargne, décès, prêt"), l("Lois comparées", "lois/comparer.html", "Luxembourg, France, Belgique"), l("Conventions collectives", "lois/conventions.html"), l("Ce qui change", "actualites/"), l("Sources officielles", "sources/"), l("Guides in English", "en/"), l("Guias em português", "pt/"), l("Ratgeber auf Deutsch", "de/"), l("Guide in italiano", "it/")].join("\n") + "\n\n" +
    cats.map(function (c) { return "## " + cat(c) + "\n\n" + KB.fiches.filter(function (f) { return f.cat === c; }).map(function (f) { return l(titreSeo(f), "fiches/" + page(f), f.resume); }).join("\n"); }).join("\n\n") + "\n";
}

// ---------- Écriture ----------
// La date d'une page ne bouge que si son texte bouge : annoncer du neuf à
// chaque passage apprendrait aux moteurs à ne plus croire la date.
var ancien = existant("sitemap.xml"), jour = new Date().toISOString().slice(0, 10), retard = [];
function dateDe(url) { var m = ancien.match(new RegExp("<loc>" + url.replace(/[.\/]/g, "\\$&") + "</loc><lastmod>([^<]+)")); return m && m[1]; }
// « question ? » et « prix : 12 » ne se coupent jamais avant le signe : sur un téléphone, il tombait
// seul au début de la ligne suivante. En français seulement, et dans le texte seulement.
function insecables(f, s) {
  if (!/\.html$/.test(f)) return s;
  var francais = LANGUES.indexOf(f.split("/")[0]) < 0;
  return s.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<textarea[\s\S]*?<\/textarea>|<pre[\s\S]*?<\/pre>|<title>[\s\S]*?<\/title>|<[^>]+>)/).map(function (x) {
    if (x[0] === "<") return x;
    // « 25 % » et « 2 884 » ne se coupent pas en fin de ligne, dans aucune langue.
    x = x.replace(/(\d) (?=[%€])/g, "$1\u00a0");
    x = x.replace(/(?<!\d)(\d{1,3}) (?=\d{3}(?!\d))/g, "$1\u00a0");
    return francais ? x.replace(/« /g, "«\u00a0").replace(/ (?=[:;?!»])/g, "\u00a0") : x;
  }).join("");
}
function ecrire(f, s) {
  s = insecables(f, s);
  if (existant(f) === s) return;
  if (VERIFIER) { retard.push(f); return; }
  fs.mkdirSync(path.dirname(path.join(RACINE, f)), { recursive: true });
  fs.writeFileSync(path.join(RACINE, f), s);
}
var plan = [["", null], ["prevoyance/", null], ["immatriculation/", null]];
var pages = [sommaire()].concat(KB.fiches.map(fiche), [salaires(), sommaireCommunes(), tableauCommunes()], PORTRAITS.communes.map(commune), [pageLettres(), pageEcheances(), pageLoyer(), pageLois(), pageComparaison(), pageConventions(), pageActualites(), pageFrontaliers(), pageAssuranceVie(), pageQuestions(), pageTravail(), pageRestaurants(), pageEcoles(), pageSources(), pagePlan("fr")], [].concat.apply([], LANGUES.map(function (l) { return [sommaireTrad(l), questionsTrad(l), salaireTrad(l), communesTrad(l), lettresTrad(l), echeancesTrad(l), loyerTrad(l), frontaliersTrad(l), acteTrad(l), epargneTrad(l), vieTrad(l), pagePlan(l)].concat(Object.keys(TRAD[l]).map(function (id) { return ficheTrad(l, id); })); })));
pages.forEach(function (p) {
  var adr = p.fichier.replace(/index\.html$/, ""), meme = existant(p.fichier).replace(/\u00a0/g, " ").indexOf(p.corps.replace(/\u00a0/g, " ")) !== -1;
  var date = (meme && dateDe(SITE + adr)) || jour;
  ecrire(p.fichier, p.rendre(date)); plan.push([adr, date]);
});
ecrire("actualites/flux.xml", flux());
LANGUES.forEach(function (l) { ecrire(l + "/guide.json", JSON.stringify(guideTrad(l)) + "\n"); });
// L'accueil garde sa marque d'ordre d'octets : lire() l'enlève, on la remet.
ecrireAccueil();
function ecrireAccueil() {
  var brut = fs.readFileSync(path.join(RACINE, "index.html"), "utf8");
  var neuf = brut.replace(/<!-- nouvelles :[\s\S]*?<!-- \/nouvelles -->/, function () { return blocAccueil(); });
  if (neuf === brut) return;
  if (VERIFIER) retard.push("index.html"); else fs.writeFileSync(path.join(RACINE, "index.html"), neuf);
}
ecrire("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  plan.map(function (p) { return "<url><loc>" + SITE + p[0] + "</loc>" + (p[1] ? "<lastmod>" + p[1] + "</lastmod>" : "") + "</url>"; }).join("\n") + "\n</urlset>\n");
ecrire("llms.txt", llms());
ecrire("graphe.json", grapheJson());
// Pour la recherche de l'accueil : par fiche, celles d'avant et celles d'après, trois au plus.
ecrire("app/avant.js", "// Fabriqué par _outils/pages.js depuis _outils/graphe.js.\nwindow.AVANT = " + JSON.stringify(KB.fiches.reduce(function (o, f) {
  var a = RESEAU.autour(f.id).avant; if (a[0].length + a[1].length) o[f.id] = [a[1].slice(0, 3), a[0].slice(0, 3)]; return o;
}, {})) + ";\n");
// Les mêmes schémas pour le guide interactif de l'accueil (app/ui.js) : chargés à la première
// fiche ouverte, eux et leur style, repris de fiches/page.css pour n'être écrits qu'une fois.
ecrire("app/schemas.js", "// Fabriqué par _outils/pages.js : ne pas modifier ici, mais dans _outils/schemas.js.\nwindow.SCHEMAS = " + JSON.stringify(Object.keys(LISIBLE.SCHEMAS).reduce(function (o, id) {
  o[id] = LISIBLE.SCHEMAS[id].map(function (x) { return [x.h, LISIBLE.schema(x, "fr")]; }); return o;
}, {}), null, 0).replace(/\],"/g, '],\n"') + ";\n");
var STYLE_SCH = lire("fiches/page.css").match(/\/\* -+ Les schémas [\s\S]*?@media print \{ \.sch \{[^\n]*\n/);
if (!STYLE_SCH) throw new Error("Le style des schémas n'est plus dans fiches/page.css.");
ecrire("app/schemas.css", "/* Repris de fiches/page.css par _outils/pages.js. */\n" + STYLE_SCH[0]);
ecrire("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");

// Une fiche retirée de la base laisse une page orpheline : on la signale, on ne l'efface pas.
var voulues = pages.map(function (p) { return p.fichier; }), enTrop = [];
["fiches", "communes"].concat(LANGUES).forEach(function (d) {
  if (!fs.existsSync(path.join(RACINE, d))) return;
  fs.readdirSync(path.join(RACINE, d)).forEach(function (f) { if (/\.html$/.test(f) && voulues.indexOf(d + "/" + f) === -1) enTrop.push(d + "/" + f); });
});
if (enTrop.length) console.log("Pages à retirer, plus dans la base : " + enTrop.join(", "));
if (retard.length) { console.log("En retard sur la base, relancer node _outils/pages.js : " + retard.join(", ")); process.exit(1); }
if (perimees.length) {
  console.log("Traductions à relire, le français a changé (_outils/traductions_<langue>.js, puis --relu) : " + perimees.join(", "));
  process.exit(1);
}
console.log(pages.length + " pages, " + (VERIFIER ? "à jour." : "écrites."));
