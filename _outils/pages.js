// Fabrique une page web par fiche (fiches/<id>.html), une par commune
// (communes/<nom>.html), leurs deux sommaires, sitemap.xml et robots.txt.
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
["app/fiches/vehicule.js", "app/kb.js", "app/guide.js"].forEach(function (f) { vm.runInContext(lire(f), ctx, { filename: f }); });
var KB = w.KB;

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
  Travail: ["#simulateur", "Simulateur", "Votre salaire net, à partir du brut."],
  Mobilite: ["#lignes", "Bus, tram et train", "Les arrêts d'où l'on rejoint le travail sans changement."],
  Famille: ["#jeux", "Où jouer avec les enfants", "Aires de jeux couvertes et parcs, filtrés par l'âge."]
};
var DEFAUT = ["#parcours", "Parcours d'installation", "Les démarches dans l'ordre, avec leurs délais."];

var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function page(f) { return f.id.replace(/_/g, "-") + ".html"; }
// « Signer un bail » seul ne dit pas de quel pays on parle, dans une liste de résultats.
function titreSeo(f) { return /Luxembourg/i.test(f.titre) ? f.titre : f.titre + " au Luxembourg"; }

function tete(o) {
  return '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n' +
    '<!-- Page fabriquée par _outils/pages.js : corriger la base, pas ce fichier. -->\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(o.titre) + "</title>\n" +
    '<meta name="description" content="' + esc(o.desc) + '">\n' +
    '<link rel="canonical" href="' + o.url + '">\n' +
    '<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">\n' +
    '<link rel="icon" href="../assets/favicon-32.png" type="image/png" sizes="32x32">\n' +
    '<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">\n' +
    '<meta name="theme-color" content="#fcfcfd" media="(prefers-color-scheme: light)">\n' +
    '<meta name="theme-color" content="#080a0f" media="(prefers-color-scheme: dark)">\n' +
    '<meta property="og:type" content="' + o.type + '">\n<meta property="og:site_name" content="Vivre au Luxembourg">\n' +
    '<meta property="og:locale" content="fr_FR">\n<meta property="og:title" content="' + esc(o.titre) + '">\n' +
    '<meta property="og:description" content="' + esc(o.desc) + '">\n<meta property="og:url" content="' + o.url + '">\n' +
    '<meta property="og:image" content="' + SITE + 'assets/partage.jpg">\n<meta property="og:image:width" content="1200">\n' +
    '<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="preload" href="../assets/polices/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="preload" href="../assets/polices/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="../' + v("app/styles.css") + '">\n<link rel="stylesheet" href="../' + v("app/entete.css") + '">\n' +
    '<link rel="stylesheet" href="../fiches/page.css?v=1">\n' +
    '<script type="application/ld+json">' + JSON.stringify(o.ld).replace(/</g, "\\u003c") + "</script>\n" +
    '<script src="../' + v("app/mesure.js") + '" defer></script>\n</head>\n<body>\n\n' +
    '<header class="top" id="entete" data-racine="../"></header>\n<script src="../' + v("app/entete.js") + '"></script>\n\n';
}
var PIED = '\n<footer class="fp-pied"><p>Guide indépendant, sans lien avec l\'État luxembourgeois. Seules les pages officielles citées en source font foi.</p>\n' +
  '<p><a href="../">Accueil</a> <a href="../fiches/">Toutes les fiches</a> <a href="../communes/">Toutes les communes</a> <a href="../#donnees">Données publiques</a> <a href="#" data-cookies>Cookies</a></p></footer>\n\n' +
  '<script src="../' + v("app/palette.js") + '"></script>\n</body>\n</html>\n';

function fil(etapes) {
  return { "@type": "BreadcrumbList", itemListElement: etapes.map(function (e, i) {
    return { "@type": "ListItem", position: i + 1, name: e[0], item: SITE + e[1] };
  }) };
}
function table(t) {
  function rang(l, balise) { return "<tr>" + l.map(function (c, i) { return "<" + balise + (i ? ' class="num"' : "") + ">" + esc(c) + "</" + balise + ">"; }).join("") + "</tr>"; }
  return "<h3>" + esc(t.titre) + '</h3>\n<div class="table-wrap"><table><thead>' + rang(t.colonnes, "th") + "</thead><tbody>\n" +
    t.lignes.map(function (l) { return rang(l, "td"); }).join("\n") + "\n</tbody></table></div>\n";
}

function fiche(f) {
  var url = SITE + "fiches/" + page(f), outil = OUTILS[f.cat] || DEFAUT, h = [];
  h.push('<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a> <span aria-hidden="true">/</span> <a href="./">Fiches</a> <span aria-hidden="true">/</span> <a href="./#' + f.cat.toLowerCase() + '">' + esc(cat(f.cat)) + "</a></nav>\n");
  h.push("<h1>" + esc(f.titre) + "</h1>\n" + '<div class="detail-corps">\n<article class="detail-texte">\n<p class="chapo">' + esc(f.resume) + "</p>\n");
  (f.corps || []).forEach(function (p) { h.push(p && p.h ? "<h2>" + esc(p.h) + "</h2>\n" : "<p>" + esc(p) + "</p>\n"); });
  (f.tableaux || []).forEach(function (t) { h.push(table(t)); });
  var qs = KB.faq.filter(function (q) { return q.fiche === f.id; });
  if (qs.length) {
    h.push("<h2>" + (qs.length > 1 ? "Questions fréquentes" : "Question fréquente") + "</h2>\n");
    qs.forEach(function (q) { h.push("<h3>" + esc(q.q) + "</h3>\n<p>" + esc(q.a) + "</p>\n"); });
  }
  h.push('</article>\n<aside class="detail-cote">\n<div class="bloc cle"><h2>À retenir</h2><ul>' +
    f.aRetenir.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>\n");
  h.push('<div class="bloc"><h2>Sources officielles</h2>' + f.sources.map(function (s) {
    return /^https:\/\//.test(s.u || "") ? '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a>" : "<span>" + esc(s.t) + "</span>";
  }).join("\n"));
  if (f.verifie) { var d = f.verifie.split("-"); h.push('<p class="hint">Relevé sur ces pages en ' + MOIS[Number(d[1]) - 1] + " " + d[0] + ".</p>"); }
  h.push('</div>\n<div class="bloc"><h2>Pour aller plus loin</h2><a href="../' + outil[0] + '"><b>' + esc(outil[1]) + '</b></a><p class="hint">' + esc(outil[2]) + "</p>" +
    '<a href="../#fiche/' + f.id + '">' + (f.guide ? "La version interactive de cette fiche, étape par étape" : "Cette fiche dans le guide") + "</a></div>\n");
  var theme = KB.fiches.filter(function (x) { return x.cat === f.cat; }), ici = theme.indexOf(f);
  h.push('<div class="bloc"><h2>À lire ensuite</h2>' + theme.slice(ici + 1).concat(theme.slice(0, ici)).slice(0, 5).map(function (x) {
    return '<a href="' + page(x) + '">' + esc(x.titre) + "</a>";
  }).join("\n") + "</div>\n</aside>\n</div>\n</main>\n");
  return { fichier: "fiches/" + page(f), corps: h.join(""), rendre: function (date) {
    return tete({ titre: titreSeo(f), desc: f.resume, url: url, type: "article", ld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Article", headline: titreSeo(f), description: f.resume, inLanguage: "fr", url: url, dateModified: date,
        citation: f.sources.map(function (s) { return s.u; }).filter(Boolean), publisher: { "@type": "Organization", name: "Vivre au Luxembourg", url: SITE } },
      fil([["Accueil", ""], ["Fiches", "fiches/"], [f.titre, "fiches/" + page(f)]])
    ] } }) + h.join("") + PIED;
  } };
}

function sommaire() {
  var cats = [], n = KB.fiches.length;
  KB.fiches.forEach(function (f) { if (cats.indexOf(f.cat) === -1) cats.push(f.cat); });
  var h = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a></nav>\n<h1>Toutes les fiches</h1>\n' +
    '<p class="lead">' + n + " fiches pour vivre au Luxembourg, rangées par thème. Chacune cite ses sources officielles.</p>\n" +
    cats.map(function (c) {
      return '<section id="' + c.toLowerCase() + '"><h2>' + esc(cat(c)) + '</h2>\n<ul class="fp-liste">\n' +
        KB.fiches.filter(function (f) { return f.cat === c; }).map(function (f) {
          return '<li><a href="' + page(f) + '">' + esc(f.titre) + "</a><p>" + esc(f.resume) + "</p></li>";
        }).join("\n") + "\n</ul></section>\n";
    }).join("") + "</main>\n";
  var titre = "Toutes les fiches pratiques · Vivre au Luxembourg", desc = n + " fiches pratiques pour vivre au Luxembourg : démarches, logement, impôts, travail, famille, santé et transports, avec leurs sources officielles.";
  return { fichier: "fiches/index.html", corps: h, rendre: function () {
    return tete({ titre: titre, desc: desc, url: SITE + "fiches/", type: "website", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Fiches", "fiches/"]])] } }) + h + PIED;
  } };
}

// ---------- Les communes ----------
var PORTRAITS = JSON.parse(lire("_outils/portraits.json"));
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
  h.push('<aside class="detail-cote">\n<div class="bloc"><h2>Aller plus loin</h2><a href="../#portrait/' + ancre + '">Voir la carte et comparer avec une autre commune</a><a href="../#trouver">La classer selon mon budget et mon travail</a><a href="../#carte">Comparer des adresses précises</a><a href="../fiches/recherche-logement.html">Trouver un logement</a><a href="../fiches/arrivee.html">Les huit premiers jours</a></div>\n');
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
function sommaireCommunes() {
  var cantons = [];
  PORTRAITS.communes.forEach(function (c) { if (cantons.indexOf(c.canton) < 0) cantons.push(c.canton); });
  cantons.sort(function (x, y) { return x.replace(/^Canton d(e |')/, "").localeCompare(y.replace(/^Canton d(e |')/, ""), "fr"); });
  var h = '<main id="contenu" class="fp">\n<nav class="fp-fil" aria-label="Fil d\'Ariane"><a href="../">Accueil</a></nav>\n<h1>Les cent communes du Luxembourg</h1>\n' +
    '<p class="lead">Habitants, loyers, écoles et trajets : un portrait par commune. Pour les classer selon votre budget et votre lieu de travail, passez par <a href="../#trouver">Trouver ma commune</a>.</p>\n' +
    cantons.map(function (k) {
      return "<section><h2>" + esc(k) + '</h2>\n<ul class="fp-liste">\n' + PORTRAITS.communes.filter(function (c) { return c.canton === k; }).map(function (c) {
        var d = reperes(c).map(function (r) { return r[2]; }).join(", ");
        return '<li><a href="' + fichierCommune(c.nom) + '">' + esc(c.nom) + "</a><p>" + esc(d.charAt(0).toUpperCase() + d.slice(1)) + ".</p></li>";
      }).join("\n") + "\n</ul></section>\n";
    }).join("") + "</main>\n";
  var titre = "Où vivre au Luxembourg : les cent communes, loyers et trajets", desc = "Les cent communes du Luxembourg, canton par canton : habitants, loyer moyen annoncé, prix au m² et temps de trajet jusqu'à la capitale, avec les sources.";
  return { fichier: "communes/index.html", corps: h, rendre: function () {
    return tete({ titre: titre, desc: desc, url: SITE + "communes/", type: "website", ld: { "@context": "https://schema.org", "@graph": [fil([["Accueil", ""], ["Communes", "communes/"]])] } }) + h + PIED;
  } };
}

// ---------- Écriture ----------
// La date d'une page ne bouge que si son texte bouge : annoncer du neuf à
// chaque passage apprendrait aux moteurs à ne plus croire la date.
var ancien = existant("sitemap.xml"), jour = new Date().toISOString().slice(0, 10), retard = [];
function dateDe(url) { var m = ancien.match(new RegExp("<loc>" + url.replace(/[.\/]/g, "\\$&") + "</loc><lastmod>([^<]+)")); return m && m[1]; }
function ecrire(f, s) {
  if (existant(f) === s) return;
  if (VERIFIER) { retard.push(f); return; }
  fs.mkdirSync(path.dirname(path.join(RACINE, f)), { recursive: true });
  fs.writeFileSync(path.join(RACINE, f), s);
}
var plan = [["", null], ["prevoyance/", null], ["immatriculation/", null]];
var pages = [sommaire()].concat(KB.fiches.map(fiche), [sommaireCommunes()], PORTRAITS.communes.map(commune));
pages.forEach(function (p) {
  var adr = p.fichier.replace(/index\.html$/, ""), meme = existant(p.fichier).indexOf(p.corps) !== -1;
  var date = (meme && dateDe(SITE + adr)) || jour;
  ecrire(p.fichier, p.rendre(date)); plan.push([adr, date]);
});
ecrire("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  plan.map(function (p) { return "<url><loc>" + SITE + p[0] + "</loc>" + (p[1] ? "<lastmod>" + p[1] + "</lastmod>" : "") + "</url>"; }).join("\n") + "\n</urlset>\n");
ecrire("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + SITE + "sitemap.xml\n");

// Une fiche retirée de la base laisse une page orpheline : on la signale, on ne l'efface pas.
var voulues = pages.map(function (p) { return p.fichier; }), enTrop = [];
["fiches", "communes"].forEach(function (d) {
  if (!fs.existsSync(path.join(RACINE, d))) return;
  fs.readdirSync(path.join(RACINE, d)).forEach(function (f) { if (/\.html$/.test(f) && voulues.indexOf(d + "/" + f) === -1) enTrop.push(d + "/" + f); });
});
if (enTrop.length) console.log("Pages à retirer, plus dans la base : " + enTrop.join(", "));
if (retard.length) { console.log("En retard sur la base, relancer node _outils/pages.js : " + retard.join(", ")); process.exit(1); }
console.log(pages.length + " pages, " + (VERIFIER ? "à jour." : "écrites."));
