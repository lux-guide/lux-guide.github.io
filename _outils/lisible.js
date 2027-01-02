// Ce qui rend une fiche plus facile à lire : les schémas, les délais et les montants en gras,
// et un lien vers la fiche qui explique un mot. Tout est posé à la fabrication, rien à charger.
var SCHEMAS = require("./schemas.js"), DESSINS = require("./icones.js").D;
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

var TRACES = {
  tel: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
  lettre: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  valise: '<path d="M12 3 5 6v5c0 4.6 2.9 8 7 10 4.1-2 7-5.4 7-10V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  part: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M16 3.5A9 9 0 0 1 20.5 8H16z"/>',
  piece: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.6a4.6 4.6 0 1 0 0 6.8M7.5 11h5M7.5 13.4h5"/>',
  depart: '<path d="M6 21V4M6 5h11l-2.5 3.5L17 12H6"/>',
  retour: '<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="m8 5-4 4 4 4"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  famille: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="10" r="2.2"/><path d="M3 20c0-3.6 2.6-6 6-6s6 2.4 6 6M16.5 14.5c2.6 0 4.5 1.8 4.5 4.5"/>',
  maison: '<path d="m4 11 8-7 8 7"/><path d="M6 10v10h12V10M10 20v-6h4v6"/>'
};
function icone(n) {
  var trace = TRACES[n] || DESSINS[n];
  if (!trace) throw new Error("Icône inconnue : " + n);
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + trace + "</svg>";
}
// La virgule des décimales et la séparation des milliers, selon la langue.
function dire(v, l) {
  var p = String(v).split("."), m = l === "en" ? "," : l === "fr" || l === "pt" ? "\u00a0" : ".";
  return p[0].replace(/\B(?=(\d{3})+$)/g, m) + (p[1] ? (l === "en" ? "." : ",") + p[1] : "");
}
function schema(x, l) {
  var T = x[l], corps;
  if (!T) throw new Error("Schéma sans texte en " + l + " : " + x.fr.t);
  if (x.type === "barres") {
    var max = x.max || Math.max.apply(null, [].concat.apply([], x.v));
    corps = (T.s ? '<p class="sch-cle">' + T.s.map(function (s, i) { return '<span class="s' + i + '">' + esc(s) + "</span>"; }).join("") + "</p>" : "") + "<dl>" + T.i.map(function (t, i) {
      return "<div><dt>" + esc(t) + "</dt>" + x.v[i].map(function (v, k) {
        var u = T.u[v === 1 ? 0 : 1];
        return '<dd class="s' + k + '" style="--k:' + Math.round(v / max * 1000) / 1000 + '"><i></i><b>' + (l === "en" && u === "€" ? u + dire(v, l) : dire(v, l) + (l === "en" && u === "%" ? "" : "\u00a0") + esc(u)) + "</b>" + (T.s ? '<span class="sch-lu"> ' + esc(T.s[k]) + "</span>" : "") + "</dd>";
      }).join("") + "</div>";
    }).join("") + "</dl>";
  } else corps = "<ol>" + T.i.map(function (t, i) {
    return "<li" + (x.p ? ' style="--p:' + x.p[i] + '"' : "") + ">" + (x.ic ? '<span class="sch-ic">' + icone(x.ic[i]) + "</span>" : "") +
      '<span class="sch-q">' + esc(t[0]) + "</span><b>" + esc(t[1]) + "</b><span>" + esc(t[2]) + "</span></li>";
  }).join("") + "</ol>";
  return '<figure class="sch sch-' + x.type + '"><figcaption>' + esc(T.t) + "</figcaption>" + corps + (T.n ? '<p class="sch-note">' + esc(T.n) + "</p>" : "") + "</figure>\n";
}
// Les textes d'un schéma, pour comparer les chiffres d'une langue à l'autre.
function textes(x, l) { var T = x[l]; return [T.t].concat(T.s || [], [].concat.apply([], T.i.map(function (y) { return [].concat(y); })), T.n || []); }

// Un délai ou un montant se cherche des yeux : il passe en gras. Deux par paragraphe au plus,
// au-delà plus rien ne ressort.
var NOMBRES = "un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|douze|quinze|vingt|trente|two|three|four|five|seven|eight|nine|ten|twelve|fifteen|twenty|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|doze|quinze|vinte|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|fünfzehn|zwanzig|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|dodici|quindici|venti|dos|tres|cuatro|siete|ocho|nueve|diez|doce|quince|veinte";
var UNITES = "euros?|jours?|mois|semaines?|ans|heures|days?|months?|weeks?|years|hours|dias|meses|semanas|anos|horas|Tagen?|Monaten?|Wochen|Jahren?|Stunden|giorni|mesi|settimane|anni|ore|días|años";
var CLE = new RegExp("(?<![\\p{L}\\d.,-])(?:€\\d[\\d,.]*|(?:\\d[\\d.,\u00a0\u202f ]*|(?:" + NOMBRES + ")[ \u00a0])(?:[ \u00a0]?(?:€|%)|[ \u00a0]?(?:" + UNITES + ")(?!\\p{L})))", "gu");
function gras(h) { var n = 0; return h.replace(CLE, function (m) { return /^(un|une) /.test(m) || n >= 2 ? m : (n++, "<b>" + m + "</b>"); }); }

// Le mot qu'une autre fiche explique. Une fois par page, quatre liens au plus, et jamais vers soi.
var MOTS = {
  fr: [["matricule", "matricule"], ["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["garantie locative", "bail"], ["état des lieux", "demenager"], ["chèque-service", "garde"], ["congé parental", "conge_parental"], ["allocations familiales", "allocations"], ["classe d'impôt", "impots_classes"], ["déclaration d'impôt", "declaration_impot"], ["complémentaire santé", "assurance_sante"], ["frontaliers?", "frontalier"], ["indexation", "cout_vie"], ["titre de séjour", "titre_sejour"], ["tribunal du travail", "probleme_travail"], ["pension d'invalidité", "handicap"], ["congé de maternité", "conge_parental"], ["démission", "contrat_travail"]],
  en: [["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["parental leave", "conge_parental"], ["maternity leave", "conge_parental"], ["child benefit", "allocations"], ["tax class", "impots_classes"], ["tax return", "declaration_impot"], ["cross-border workers?", "frontalier"], ["residence permit", "titre_sejour"], ["disability pension", "handicap"], ["labour tribunal", "probleme_travail"]],
  pt: [["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["licença parental", "conge_parental"], ["licença de maternidade", "conge_parental"], ["abono de família", "allocations"], ["classe de imposto", "impots_classes"], ["declaração de impostos", "declaration_impot"], ["fronteiriços?", "frontalier"], ["título de residência", "titre_sejour"], ["pensão de invalidez", "handicap"]],
  de: [["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["Elternzeit", "conge_parental"], ["Mutterschutz", "conge_parental"], ["Kindergeld", "allocations"], ["Steuerklasse", "impots_classes"], ["Steuererklärung", "declaration_impot"], ["Grenzgänger", "frontalier"], ["Invalidenrente", "handicap"], ["Arbeitsgericht", "probleme_travail"]],
  it: [["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["congedo parentale", "conge_parental"], ["congedo di maternità", "conge_parental"], ["assegni familiari", "allocations"], ["classe d'imposta", "impots_classes"], ["dichiarazione dei redditi", "declaration_impot"], ["frontalier[ei]", "frontalier"], ["pensione d'invalidità", "handicap"], ["tribunale del lavoro", "probleme_travail"]],
  es: [["LuxTrust", "luxtrust"], ["MyGuichet", "luxtrust"], ["ADEM", "emploi"], ["permiso parental", "conge_parental"], ["permiso de maternidad", "conge_parental"], ["prestaciones familiares", "allocations"], ["clase de impuesto", "impots_classes"], ["declaración de la renta", "declaration_impot"], ["fronterizos?", "frontalier"], ["permiso de residencia", "titre_sejour"], ["pensión de invalidez", "handicap"], ["tribunal laboral", "probleme_travail"]]
};
// adresse(fiche) rend la page de cette fiche dans la langue, ou rien si elle n'y existe pas.
function lisible(id, l, adresse) {
  var vus = {}, n = 0, mots = MOTS[l].map(function (m) { return [new RegExp("(?<![\\p{L}-])" + esc(m[0]) + "(?![\\p{L}-])", "u"), m[1]]; });
  return function (h) {
    // Les liens se posent d'abord sous forme de marques : le gras ne doit pas entrer dans une adresse.
    var liens = [];
    mots.forEach(function (m) {
      if (n >= 4 || vus[m[1]] || m[1] === id || !adresse(m[1])) return;
      h = h.replace(m[0], function (x) { n++; vus[m[1]] = 1; liens.push('<a href="' + adresse(m[1]) + '">' + x + "</a>"); return "\u0001" + String.fromCharCode(0xe000 + liens.length - 1) + "\u0001"; });
    });
    return gras(h).replace(/\u0001(.)\u0001/g, function (_, c) { return liens[c.charCodeAt(0) - 0xe000]; });
  };
}
module.exports = { SCHEMAS: SCHEMAS, schema: schema, textes: textes, lisible: lisible, icone: icone, gras: gras };
