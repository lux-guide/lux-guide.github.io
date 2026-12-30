#!/usr/bin/env node
// Changer l'adresse du site, le jour où un nom de domaine est choisi.
//   node _outils/domaine.js exemple.lu            montre ce qui changerait, n'écrit rien
//   node _outils/domaine.js exemple.lu --ecrire   change les adresses et écrit CNAME ; puis node _outils/pages.js
// Avant --ecrire : le domaine doit déjà pointer vers GitHub Pages, sinon le site ne s'ouvre plus.
// L'ancienne adresse github.io renvoie ensuite d'elle-même vers la nouvelle.
"use strict";
var fs = require("fs"), path = require("path"), git = require("child_process").execFileSync;
var RACINE = path.join(__dirname, ".."), pages = path.join(__dirname, "pages.js");
var neuf = process.argv[2] || "", ecrire = process.argv.indexOf("--ecrire") > 0;
if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(neuf)) { console.error("Donner un nom de domaine : node _outils/domaine.js exemple.lu"); process.exit(1); }
var vieux = (/SITE = "https:\/\/([^"/]+)\/"/.exec(fs.readFileSync(pages, "utf8")) || [])[1];
if (!vieux) { console.error("Adresse actuelle introuvable dans _outils/pages.js"); process.exit(1); }
if (vieux === neuf) { console.log("Le site est déjà à cette adresse."); process.exit(0); }
// L'identifiant des rendez-vous d'agenda (echeances.js) garde l'ancien nom : le changer créerait des doublons
// chez ceux qui importent à nouveau leurs échéances. Le nom du dépôt GitHub (lux-guide/…) ne change pas non plus.
var trouve = new RegExp("(^|[^@/\\w.-]|https://)" + vieux.replace(/\./g, "\\."), "g"), fichiers = 0, fois = 0;
git("git", ["ls-files", "-z"], { cwd: RACINE, maxBuffer: 1 << 26 }).toString().split("\0").forEach(function (f) {
  if (!/\.(html|js|json|xml|txt|md|yml)$/.test(f) || f === "_outils/domaine.js" || f === "app/mesure.js" || !fs.existsSync(path.join(RACINE, f))) return;
  var avant = fs.readFileSync(path.join(RACINE, f), "utf8"), n = 0;
  var apres = avant.replace(trouve, function (tout, debut) { n++; return debut + neuf; });
  if (!n) return;
  fichiers++; fois += n;
  if (ecrire) fs.writeFileSync(path.join(RACINE, f), apres);
});
if (ecrire) fs.writeFileSync(path.join(RACINE, "CNAME"), neuf + "\n");
console.log(fois + " adresses dans " + fichiers + " fichiers : " + vieux + " → " + neuf + (ecrire ? ". Lancer maintenant node _outils/pages.js." : ". Rien n'est écrit (ajouter --ecrire)."));
