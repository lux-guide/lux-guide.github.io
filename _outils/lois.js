// Les lois de la vie courante, article par article, pour la page lois/.
//
//   node _outils/lois.js            regarde si une version plus récente existe, et la prend
//   node _outils/lois.js bail       une seule loi
//
// Source : Legilux, le journal officiel, données ouvertes sous licence CC BY
// (https://data.public.lu, jeu « Legilux »). Son serveur rend chaque loi « à
// jour », découpée en articles, en XML. On prend la version applicable le jour
// où le script tourne : une version future attend son heure. Le texte n'est ni
// résumé ni corrigé ; on retire seulement les renvois aux lois modificatives et
// les métadonnées.
//
// Sortie : lois/textes/<id>.json et lois/textes/index.json. Après, lancer
// `node _outils/pages.js`, qui écrit la date de chaque texte dans la page.
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var DOS = path.join(__dirname, "..", "lois", "textes"), D = "http://data.legilux.public.lu/", JOUR = new Date().toISOString().slice(0, 10);

// Le Code de la sécurité sociale (loi/1925/12/17/n1) n'existe chez eux qu'en PDF :
// il manque ici, et la page le dit.
// id, adresse chez Legilux, nom courant, nom officiel, thème
var LOIS = [
  ["bail", "loi/2006/09/21/n1", "Bail d'habitation", "Loi modifiée du 21 septembre 2006 sur le bail à usage d'habitation", "Logement"],
  ["aides-logement", "loi/2023/08/07/a554", "Aides au logement", "Loi modifiée du 7 août 2023 relative aux aides individuelles au logement", "Logement"],
  ["logement-abordable", "loi/2023/08/07/a611", "Logement abordable", "Loi modifiée du 7 août 2023 relative au logement abordable", "Logement"],
  ["subvention-loyer", "loi/2022/07/22/a396", "Subvention de loyer", "Loi modifiée du 22 juillet 2022 relative à une subvention de loyer", "Logement"],
  ["copropriete", "loi/1975/05/16/n1", "Copropriété", "Loi modifiée du 16 mai 1975 portant statut de la copropriété des immeubles bâtis", "Logement"],
  ["travail", "loi/2006/07/31/n2", "Code du travail", "Code du travail", "Travail"],
  ["immigration", "loi/2008/08/29/n1", "Séjour et immigration", "Loi modifiée du 29 août 2008 sur la libre circulation des personnes et l'immigration", "Séjour"],
  ["nationalite", "loi/2017/03/08/a289", "Nationalité", "Loi modifiée du 8 mars 2017 sur la nationalité luxembourgeoise", "Séjour"],
  ["registre", "loi/2013/06/19/n3", "Déclaration d'arrivée, carte d'identité", "Loi modifiée du 19 juin 2013 relative à l'identification des personnes physiques", "Séjour"],
  ["revis", "loi/2018/07/28/a630", "Revis, revenu d'inclusion", "Loi modifiée du 28 juillet 2018 relative au revenu d'inclusion sociale", "Aides et santé"],
  ["etudes", "loi/2014/07/24/n1", "Aide aux études", "Loi modifiée du 24 juillet 2014 concernant l'aide financière de l'État pour études supérieures", "Famille et études"],
  ["jeunesse", "loi/2008/07/04/n1", "Garde d'enfants, chèque-service", "Loi modifiée du 4 juillet 2008 sur la jeunesse", "Famille et études"],
  ["partenariat", "loi/2004/07/09/n3", "Partenariat (Pacs)", "Loi modifiée du 9 juillet 2004 relative aux effets légaux de certains partenariats", "Famille et études"],
  ["civil", "loi/1804/03/21/n1", "Code civil", "Code civil", "Famille et études"],
  ["consommation", "loi/2011/04/08/n2", "Code de la consommation", "Code de la consommation", "Achats et contrats"],
  ["assurance", "loi/1997/07/27/n10", "Contrat d'assurance", "Loi modifiée du 27 juillet 1997 sur le contrat d'assurance", "Achats et contrats"]
];

function curl(args) { return cp.execFileSync("curl", ["-sS", "-f", "-m", "60", "--retry", "3", "--retry-all-errors"].concat(args), { maxBuffer: 1 << 27 }).toString("utf8"); }
function demander(q) {
  var x = curl(["-G", "https://data.legilux.public.lu/sparqlendpoint", "-H", "Accept: application/sparql-results+xml", "--data-urlencode", "query=PREFIX j: <" + D + "resource/ontology/jolux#> " + q]);
  return x.split("<result>").slice(1).map(function (r) { return (r.match(/<(uri|literal)[^>]*>[^<]*/g) || []).map(function (v) { return v.replace(/^[^>]*>/, ""); }); });
}
function derniere(eli) {
  // Le tri par date se fait ici : leur serveur ne type pas toutes les dates pareil,
  // et un filtre dans la question perdait cinq lois sans rien dire.
  return demander('SELECT ?d ?u WHERE { ?s j:isMemberOf <' + D + "eli/etat/leg/" + eli + '> ; a j:Consolidation ; j:dateApplicability ?d ; j:isRealizedBy ?e . ?e j:isEmbodiedBy ?m . ?m j:userFormat <' + D + 'resource/authority/user-format/xml> ; j:isExemplifiedBy ?u } ORDER BY DESC(?d) LIMIT 60').filter(function (r) { return r[0] <= JOUR; })[0];
}

function propre(s) {
  return s.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, function (_, n) { return String.fromCodePoint(+n); }).replace(/&#x([0-9a-f]+);/gi, function (_, n) { return String.fromCodePoint(parseInt(n, 16)); })
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ")
    // Les renvois du genre « (L. 23 décembre 2022) » disent qui a modifié le texte.
    .replace(/\(\s*(L|Règl|Arr|Rect)\. [^()]{4,60}\)\s*/g, "").replace(/ ([.,)])/g, "$1").replace(/\( /g, "(").replace(/([’']) (?=[a-zà-ü])/g, "$1").trim();
}
var NIVEAUX = { book: 1, livre: 1, part: 1, title: 1, chapter: 1, subchapter: 1, section: 1, subsection: 1, hcontainer: 1, paragraph: 1 };

function decouper(xml) {
  var corps = xml.slice(xml.indexOf("<body")), fin = corps.indexOf("</body>"); if (fin > 0) corps = corps.slice(0, fin);
  // Annexes et tableaux hors du corps ne servent pas à la recherche.
  corps = corps.replace(/<scl:(JOLUXWork|indexterms|JOLUXExpression)>[\s\S]*?<\/scl:\1>/g, "").replace(/<(noteRef|mod|ref)[^>]*\/>/g, "").replace(/<authorialNote[\s\S]*?<\/authorialNote>/g, "").replace(/<meta>[\s\S]*?<\/meta>/g, "");
  var pile = [], arts = [], re = /<article\b([^>]*)>([\s\S]*?)<\/article>|<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>/g, m;
  while ((m = re.exec(corps))) {
    if (m[2] !== undefined) {
      var id = (/\bid="([^"]*)"/.exec(m[1]) || [])[1] || "", c = m[2];
      var num = propre((/<num[^>]*>([\s\S]*?)<\/num>/.exec(c) || ["", ""])[1]), tete = propre((/<heading[^>]*>([\s\S]*?)<\/heading>/.exec(c) || ["", ""])[1]).replace(/\s*\((RGD|Loi|L\.|Décrété)[^)]*\)/g, "");
      c = c.replace(/<num[^>]*>[\s\S]*?<\/num>/, "").replace(/<heading[^>]*>[\s\S]*?<\/heading>/, "");
      // Un numéro de paragraphe, « (1) » ou « a) », reste collé à son texte.
      var t = c.replace(/<num[^>]*>([\s\S]*?)<\/num>/g, function (_, n) { return "\u0001" + n + " \u0002"; }).replace(/<(p|alinea|tr|heading|intro|wrap)\b[^>]*>/g, "\u0001").replace(/<\/(td|th)>/g, " | ");
      t = t.replace(/\u0002[\s\u0001]*(<[^>]+>[\s\u0001]*)*/g, "").split("\u0001").map(propre).map(function (x) { return x.replace(/( \|)+$/, ""); }).filter(function (x) { return /[a-zà-ü0-9]/i.test(x); }).join("\n");
      if (!t || /^\(?(abrogé|supprimé)/i.test(t) && t.length < 60) continue;
      arts.push([num.replace(/\s*[.–-]*\s*$/, "") || "Article", pile.filter(function (p) { return p.t; }).map(function (p) { return p.t; }).concat(tete ? [tete] : []).slice(-3).join(" › "), t, id]);
    } else if (NIVEAUX[m[4]]) {
      if (m[3]) pile.pop(); else if (!m[6]) pile.push({ t: "" });
    } else if (m[4] === "heading" && !m[3] && !m[6] && pile.length) {
      var f = corps.indexOf("</heading>", re.lastIndex);
      pile[pile.length - 1].t = propre(corps.slice(re.lastIndex, f)).replace(/\s*\((RGD|Loi|L\.|Décrété)[^)]*\)/g, "").replace(/^[\s–.-]+/, "");
      re.lastIndex = f + 10;
    }
  }
  return arts;
}

var index = {}; try { index = JSON.parse(fs.readFileSync(path.join(DOS, "index.json"), "utf8")); } catch (e) { /* premier passage */ }
var garde = {}, seul = process.argv[2], bilan = [0, 0, 0];
LOIS.forEach(function (l) {
  var vieux = index[l[0]], f = path.join(DOS, l[0] + ".json"), v;
  if (vieux) garde[l[0]] = vieux;
  if (seul && seul !== l[0] && seul !== "--tout") return;
  try { v = derniere(l[1]); if (!v) throw new Error("aucune version consolidée"); } catch (e) { bilan[2]++; console.log("  " + l[0] + " : injoignable, version gardée (" + String(e.message).split("\n")[0].slice(0, 80) + ")"); return; }
  if (vieux && vieux.date === v[0] && fs.existsSync(f) && !seul) { bilan[1]++; vieux.vu = JOUR; return; }
  try {
    var a = decouper(curl([v[1].replace("http:", "https:")]));
    if (a.length < 5) throw new Error("découpage vide");
    fs.writeFileSync(f, JSON.stringify(a));
    garde[l[0]] = { nom: l[2], titre: l[3], theme: l[4], date: v[0], lien: "https://legilux.public.lu/eli/etat/leg/" + l[1] + "/consolide/" + v[0].replace(/-/g, ""), articles: a.length, ko: Math.round(fs.statSync(f).size / 1024), vu: JOUR };
    bilan[0]++; console.log("  " + l[0] + " : version du " + v[0] + ", " + a.length + " articles");
  } catch (e) { bilan[2]++; console.log("  " + l[0] + " : échec, " + String(e.message).split("\n")[0].slice(0, 100)); }
});
var ordre = {}; LOIS.forEach(function (l) { if (garde[l[0]]) ordre[l[0]] = garde[l[0]]; });
fs.writeFileSync(path.join(DOS, "index.json"), JSON.stringify(ordre, null, 1) + "\n");
console.log(bilan[0] + " lois mises à jour, " + bilan[1] + " déjà à jour, " + bilan[2] + " en échec.");
