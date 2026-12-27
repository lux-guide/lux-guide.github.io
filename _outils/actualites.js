// Ce que les flux officiels ont publié et que personne n'a encore trié.
//
//   node _outils/actualites.js        liste les annonces nouvelles, avec leur adresse
//   node _outils/actualites.js --lu   les marque toutes comme triées
//
// Trier, c'est ouvrir l'annonce et décider : elle change quelque chose pour un
// habitant ou un frontalier, et on écrit son résumé dans actualites/nouvelles.json,
// ou elle ne change rien et on la laisse. Puis node _outils/pages.js, et --lu.
// Règles : lire le texte officiel avant d'écrire, ne jamais recopier un journal, ne
// jamais présenter un projet de loi comme une règle. Une nouvelle qui contredit une
// fiche corrige la fiche dans le même lot.
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var VUS = path.join(__dirname, "../actualites/vus.json"), JOUR = new Date().toISOString().slice(0, 10);
var FLUX = [["Gouvernement", "https://gouvernement.lu/fr/actualites/toutes_actualites.rss"], ["Guichet.lu", "https://guichet.public.lu/fr/citoyens/actualites.rss"]];
var vus = {}; try { vus = JSON.parse(fs.readFileSync(VUS, "utf8")); } catch (e) {}
function champ(s, n) { var m = new RegExp("<" + n + "[^>]*>([\\s\\S]*?)</" + n + ">").exec(s); return m ? m[1].replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&#39;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&amp;/g, "&").trim() : ""; }
var neufs = [], muets = 0, reste = FLUX.length;
FLUX.forEach(function (f) {
  cp.execFile("curl", ["-sSL", "--compressed", "-m", "25", f[1]], { maxBuffer: 2e7 }, function (e, out) {
    var items = String(out || "").match(/<item>[\s\S]*?<\/item>/g) || [];
    if (!items.length) { muets++; console.log("Flux muet : " + f[0]); }
    items.forEach(function (i) {
      var u = champ(i, "link"), d = new Date(champ(i, "pubDate"));
      if (!u || vus[u] || neufs.some(function (n) { return n[3] === u; })) return;
      neufs.push([isNaN(d) ? "?" : d.toISOString().slice(0, 10), f[0], champ(i, "title"), u]);
    });
    if (--reste) return;
    neufs.sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
    if (process.argv.indexOf("--lu") >= 0) {
      neufs.forEach(function (n) { vus[n[3]] = JOUR; });
      // Les flux ne gardent que quelques semaines : au-delà de 200 jours, on oublie.
      var limite = new Date(Date.now() - 200 * 864e5).toISOString().slice(0, 10), garde = {};
      Object.keys(vus).sort().forEach(function (u) { if (vus[u] >= limite) garde[u] = vus[u]; });
      fs.writeFileSync(VUS, JSON.stringify(garde, null, 1) + "\n");
      console.log(neufs.length + " annonces marquées triées.");
    } else { neufs.forEach(function (n) { console.log(n.join(" | ")); }); console.log(neufs.length + " annonces à trier."); }
    if (muets) process.exitCode = 1;
  });
});
