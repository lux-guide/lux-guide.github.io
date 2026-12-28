// Les offres d'emploi des institutions européennes à Luxembourg.
//   node _outils/offres.js   lit la liste publique d'EU Careers et réécrit travail/offres.json
// Puis relancer node _outils/pages.js. On garde le titre, l'employeur, le contrat, la date limite et le lien,
// jamais le texte de l'annonce. Une offre dont la date est passée disparaît seule de la page.
// Les offres de l'État (GovJobs) sont protégées contre la lecture automatique : on n'y touche pas, on donne le lien.
// Des offres de l'ADEM, la page ne montre que les statistiques publiques (_outils/emploi.py).
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var BASE = "https://eu-careers.europa.eu", SORTIE = path.join(__dirname, "../travail/offres.json");
function lire(u) { return cp.execFileSync("curl", ["-sSL", "--fail", "--compressed", "-m", "40", "-A", "Mozilla/5.0 (compatible; guide public)", u], { encoding: "utf8", maxBuffer: 2e7 }); }
function net(s) { return s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }
var toutes = [], annonce = 0;
for (var p = 0; p < 30; p++) {
  if (p) cp.execFileSync("sleep", ["1"]);
  var h = lire(BASE + "/jobs_en" + (p ? "?page=" + p : ""));
  if (!p) annonce = +((h.match(/Jobs\s*\((\d+)\)/) || net(h).match(/Jobs\s*\((\d+)\)/) || [])[1] || 0);
  var blocs = h.split('<div class="eujmp-vacancy-result">').slice(1);
  if (!blocs.length) break;
  blocs.forEach(function (b) {
    var haut = (b.match(/top-meta">([\s\S]*?)<\/ul>/) || [])[1] || "", bas = (b.match(/bottom-meta">([\s\S]*?)<\/ul>/) || [])[1] || "";
    var li = bas.split("</li>").map(net).filter(Boolean), a = b.match(/<a href="([^"]+)"[^>]*vacancy-result__title">([\s\S]*?)<\/a>/), t = b.match(/<time datetime="([^"]+)"/);
    if (a) toutes.push({ t: net(a[2]), u: a[1].charAt(0) === "/" ? BASE + a[1] : a[1], e: net(haut.split("</li>")[0]), c: li[0] || "", g: li.length > 3 ? li[1] : "", lieu: li.filter(function (x) { return /, [A-Z]/.test(x); }).join(" "), fin: t ? t[1].slice(0, 10) : "" });
  });
}
// Une page changée de forme ne doit pas vider la liste en silence.
if (!toutes.length || (annonce && toutes.length < annonce * 0.9)) { console.error("Liste incomplète : " + toutes.length + " offres lues sur " + annonce + " annoncées. Rien n'est écrit."); process.exit(1); }
var vues = {}, ici = toutes.filter(function (o) { if (!/Luxembourg/.test(o.lieu) || vues[o.u]) return false; vues[o.u] = 1; delete o.lieu; return true; });
ici.sort(function (a, b) { return a.fin < b.fin ? -1 : a.fin > b.fin ? 1 : a.t < b.t ? -1 : 1; });
fs.writeFileSync(SORTIE, JSON.stringify({ le: new Date().toISOString().slice(0, 10), total: toutes.length, offres: ici }, null, 1) + "\n");
console.log(ici.length + " offres à Luxembourg, sur " + toutes.length + " lues.");
