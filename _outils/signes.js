// Les mots qui trahissent une langue, tirés des fiches traduites, pour app/langues.js.
//
// « Kindergeld Grenzgänger » n'a aucun petit mot : sans son vocabulaire, le guide de l'accueil
// la lisait en français. On garde les mots des titres et des questions de chaque langue qui
// n'existent ni dans les textes français du site, ni dans une autre langue.
//   node _outils/signes.js        après avoir ajouté des questions traduites, puis pages.js
"use strict";
var fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
var LANGUES = ["en", "pt", "de", "it", "es"], MIN = 2;
function lire(f) { return fs.readFileSync(path.join(R, f), "utf8"); }
function mots(t) { return String(t || "").toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean); }
var FR = new Set();
// Les lois et les communes comptent aussi : un mot français rare ne doit pas passer pour étranger.
["app/kb.js", "app/fiches/vehicule.js", "app/chat.js", "app/avantages.js", "app/donnees.js", "_outils/questions.js", "actualites/nouvelles.json", "index.html"]
  .concat(fs.readdirSync(path.join(R, "lois/textes")).map(function (f) { return "lois/textes/" + f; })).forEach(function (f) { mots(lire(f)).forEach(function (m) { FR.add(m); }); });
var code = lire("app/langues.js"), ici = {};
LANGUES.forEach(function (l) {
  var vus = {};
  JSON.parse(lire(l + "/guide.json")).forEach(function (f) {
    var textes = [f.t, f.m].concat(f.q.map(function (x) { return x[0]; }));
    Object.keys(f.a || {}).forEach(function (i) { textes = textes.concat(f.a[i]); });
    textes.forEach(function (t) { new Set(mots(t)).forEach(function (m) { vus[m] = (vus[m] || 0) + 1; }); });
  });
  ici[l] = vus;
});
var debut = "  // Appris des fiches par _outils/signes.js : ne pas modifier à la main.\n  var APPRIS = {\n", fin = "\n  };\n", i = code.indexOf(debut);
if (i < 0) throw new Error("app/langues.js : le bloc APPRIS a disparu");
// Ce que PETITS et SIGNES disent déjà ne s'écrit pas deux fois.
function deja(nom, l) { var s = code.slice(code.indexOf("var " + nom + " = {")); return new Set(s.match(new RegExp("\\n    " + l + ': "([^"]*)"'))[1].split(" ")); }
var bloc = LANGUES.map(function (l) {
  var dits = deja("PETITS", l), signes = deja("SIGNES", l);
  var liste = Object.keys(ici[l]).filter(function (m) {
    return m.length > 3 && !/\d/.test(m) && ici[l][m] >= MIN && !FR.has(m) && !dits.has(m) && !signes.has(m) && !LANGUES.some(function (x) { return x !== l && ici[x][m]; });
  }).sort();
  console.log(l + " : " + liste.length + " mots");
  return "    " + l + ': "' + liste.join(" ") + '"';
}).join(",\n");
var a = i + debut.length, b = code.indexOf(fin, a - 1);
fs.writeFileSync(path.join(R, "app/langues.js"), code.slice(0, a) + bloc + code.slice(b));
