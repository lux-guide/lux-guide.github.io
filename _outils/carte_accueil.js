// Fabrique app/carte_accueil.js : la carte des cent communes montrée par l'accueil.
//
// Pourquoi un fichier à part : cartes/communes_kb.js pèse 470 Ko, avec quarante-huit
// indicateurs et des contours faits pour une carte que l'on agrandit. L'accueil ne
// montre qu'une silhouette et trois faits par commune : une trentaine de Ko suffisent.
//
//   node _outils/carte_accueil.js              écrit le fichier
//   node _outils/carte_accueil.js --verifier   n'écrit rien, échoue s'il est en retard
//
// À relancer quand cartes/communes_kb.js ou _outils/portraits.json change, puis
// monter le ?v= de app/carte_accueil.js dans index.html.
//
// Les contours. Dans la base, chaque commune a été simplifiée seule : deux voisines
// ne partagent pas exactement la même frontière, et les simplifier encore ouvrirait
// des trous entre elles. Ici, on recoud d'abord (les points voisins sont confondus,
// et chaque côté reçoit les points que ses voisines y posent), puis on découpe les
// contours en tronçons entre deux carrefours. Un tronçon partagé est simplifié une
// seule fois et resservi aux deux communes : aucun trou n'est possible.
//
// Les chiffres (trajet, loyer) sont repris des phrases de _outils/portraits.json,
// jamais recalculés. Absent de la phrase : null, et l'accueil l'écrit « non publié ».
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");
var RACINE = path.join(__dirname, ".."), SORTIE = path.join(RACINE, "app/carte_accueil.js");
var HAUTEUR = 1000;   // hauteur du pays en unités du dessin : une unité vaut 82 m
var COUDRE = 1.1;     // deux points plus proches que cela n'en font qu'un
var TOLERANCE = 1.7;  // écart admis entre la frontière et son dessin, soit un pixel à 600 px de haut

function lire(f) { return fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^\ufeff/, ""); }
var w = {}; vm.runInNewContext(lire("cartes/communes_kb.js"), { window: w });
var ZONES = w.COMMUNES.communes, PORTRAITS = JSON.parse(lire("_outils/portraits.json"));
var MESURES = ["prix_maison_m2", "sal_med", "pop_evol", "pct_etr", "part_moins15", "part_maisons", "eleves_classe"];
var LOCALITES = require("./localites.json");

// ---------- Les contours ----------
// Même décodage que decoder() dans app/portrait.js.
function decoder(s) {
  var pts = [], i = 0, lat = 0, lon = 0;
  function lu() { var sh = 0, r = 0, b; do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); return (r & 1) ? ~(r >> 1) : (r >> 1); }
  while (i < s.length) { lat += lu(); lon += lu(); pts.push([lat / 1e5, lon / 1e5]); }
  return pts;
}
var K = Math.cos(49.8 * Math.PI / 180), minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
var brut = ZONES.map(function (z) { return z.g.map(decoder); });
brut.forEach(function (as) { as.forEach(function (a) { a.forEach(function (p) {
  minX = Math.min(minX, p[1] * K); maxX = Math.max(maxX, p[1] * K); minY = Math.min(minY, -p[0]); maxY = Math.max(maxY, -p[0]);
}); }); });
var ECH = HAUTEUR / (maxY - minY);
function projeter(lat, lon) { return [(lon * K - minX) * ECH, (-lat - minY) * ECH]; }

// 1. Recoudre : chaque point rejoint le premier point déjà posé à moins de COUDRE.
var S = [], grille = {};
function cases(x, y, r, fn) { for (var i = Math.floor((x - r) / 8); i <= Math.floor((x + r) / 8); i++) for (var j = Math.floor((y - r) / 8); j <= Math.floor((y + r) / 8); j++) (grille[i + "," + j] || []).forEach(fn); }
function sommet(x, y) {
  var m = -1, dm = COUDRE;
  cases(x, y, COUDRE, function (k) { var d = Math.hypot(S[k][0] - x, S[k][1] - y); if (d < dm) { dm = d; m = k; } });
  if (m >= 0) return m;
  var c = Math.floor(x / 8) + "," + Math.floor(y / 8);
  (grille[c] = grille[c] || []).push(S.length);
  return S.push([x, y]) - 1;
}
function nettoyer(a) { // points répétés et allers-retours
  for (var ok = false; !ok && a.length > 2;) {
    ok = true;
    for (var i = 0; i < a.length && a.length > 2; i++) {
      var n = a.length;
      if (a[i] === a[(i + 1) % n]) { a.splice(i, 1); ok = false; break; }
      if (a[i] === a[(i + 2) % n]) { var j = (i + 1) % n; a.splice(j, 1); ok = false; break; }
    }
  }
  return a;
}
var anneaux = [];
brut.forEach(function (as, z) { as.forEach(function (a) { anneaux.push({ z: z, a: nettoyer(a.map(function (p) { var q = projeter(p[0], p[1]); return sommet(q[0], q[1]); })) }); }); });
// 2. Un côté reçoit les sommets des voisines qui tombent dessus. Trois passages :
// le premier déplace un peu les côtés, les suivants rattrapent ce qui a bougé.
for (var tour = 0; tour < 3; tour++) anneaux.forEach(function (A) {
  var out = [];
  A.a.forEach(function (p, i) {
    var q = A.a[(i + 1) % A.a.length], P = S[p], Q = S[q], dx = Q[0] - P[0], dy = Q[1] - P[1], L = dx * dx + dy * dy, sur = {};
    out.push(p);
    cases((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, Math.max(Math.abs(dx), Math.abs(dy)) / 2 + COUDRE, function (k) {
      if (k === p || k === q) return;
      var t = ((S[k][0] - P[0]) * dx + (S[k][1] - P[1]) * dy) / L;
      if (t > 0 && t < 1 && Math.hypot(P[0] + t * dx - S[k][0], P[1] + t * dy - S[k][1]) < COUDRE) sur[k] = t;
    });
    Object.keys(sur).sort(function (x, y) { return sur[x] - sur[y]; }).forEach(function (k) { out.push(+k); });
  });
  A.a = nettoyer(out);
});
// 3. Les carrefours : là où ne se croisent pas exactement deux côtés.
var voisins = {};
function cote(a, b) { return a < b ? a + "|" + b : b + "|" + a; }
anneaux.forEach(function (A) { A.a.forEach(function (p, i) {
  var q = A.a[(i + 1) % A.a.length];
  (voisins[p] = voisins[p] || {})[q] = 1; (voisins[q] = voisins[q] || {})[p] = 1;
}); });
function carrefour(p) { return Object.keys(voisins[p]).length !== 2; }
// 4. Chaque tronçon simplifié une fois (Douglas et Peucker), toujours dans le même sens.
function alleger(t) {
  var a = S[t[0]], b = S[t[t.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dm = 0, m = 0;
  for (var i = 1; i < t.length - 1; i++) {
    var p = S[t[i]], d = L ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L : Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (d > dm) { dm = d; m = i; }
  }
  return dm <= TOLERANCE ? [t[0], t[t.length - 1]] : alleger(t.slice(0, m + 1)).slice(0, -1).concat(alleger(t.slice(m)));
}
var faits = {};
function troncon(t) {
  var inv = t[0] > t[t.length - 1] || (t[0] === t[t.length - 1] && t[1] > t[t.length - 2]);
  if (inv) t = t.slice().reverse();
  var cle = t[0] + "|" + t[1] + "|" + t[t.length - 1], r = faits[cle] = faits[cle] || alleger(t);
  return inv ? r.slice().reverse() : r;
}
function simplifier(a) {
  var d = a.findIndex(carrefour);
  if (d < 0) d = a.indexOf(Math.min.apply(null, a));
  a = a.slice(d).concat(a.slice(0, d), a[d]);
  var out = [], t = [a[0]];
  for (var i = 1; i < a.length; i++) { t.push(a[i]); if (carrefour(a[i]) || i === a.length - 1) { out = out.concat(troncon(t).slice(0, -1)); t = [a[i]]; } }
  return out;
}
// Coordonnées entières et relatives : la moitié du poids d'un tracé absolu.
function trace(pts) {
  var x = 0, y = 0, d = "", n = 0;
  pts.forEach(function (k) {
    var px = Math.round(S[k][0]), py = Math.round(S[k][1]), dx = px - x, dy = py - y;
    if (n && !dx && !dy) return;
    d += (n === 0 ? "M" : n === 1 ? "l" : dx < 0 ? "" : " ") + dx + (dy < 0 ? "" : " ") + dy;
    x = px; y = py; n++;
  });
  return d + "z";
}
var simples = anneaux.map(function (A) { return { z: A.z, a: simplifier(A.a) }; }).filter(function (A) { return A.a.length > 2; });

// 5. Le contour du pays : les côtés qui n'appartiennent qu'à une commune. S'il
// sort autre chose qu'un grand contour, c'est qu'un trou s'est ouvert : on s'arrête.
var suite = {}, compte = {};
function chaque(fn) { simples.forEach(function (A) { A.a.forEach(function (p, i) { fn(p, A.a[(i + 1) % A.a.length]); }); }); }
chaque(function (p, q) { compte[cote(p, q)] = (compte[cote(p, q)] || 0) + 1; });
chaque(function (p, q) { if (compte[cote(p, q)] === 1) { (suite[p] = suite[p] || []).push(q); (suite[q] = suite[q] || []).push(p); } });
function aire(a) { var s = 0; a.forEach(function (p, i) { var q = a[(i + 1) % a.length]; s += S[p][0] * S[q][1] - S[q][0] * S[p][1]; }); return Math.abs(s / 2); }
var bords = [];
// À un carrefour du bord, une boucle se referme sur elle-même : on la détache.
Object.keys(suite).forEach(function (d) {
  while (suite[d].length) {
    var a = [+d], p = +d;
    while (suite[p].length) {
      var q = suite[p].pop(); suite[q].splice(suite[q].indexOf(p), 1);
      var deja = a.indexOf(q);
      if (deja >= 0) { bords.push(a.slice(deja)); a = a.slice(0, deja); }
      a.push(q); p = q;
    }
  }
});
bords.sort(function (a, b) { return aire(b) - aire(a); });
var pire = bords[1] ? aire(bords[1]) : 0;
if (pire > 6) throw new Error("Un trou de " + pire.toFixed(1) + " unités carrées s'est ouvert entre des communes : revoir COUDRE.");

// ---------- Les chiffres ----------
function fichierCommune(nom) { return nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-"); } // comme dans pages.js
var TRAJET = /^<b>([^<]+)<\/b> en transport public jusqu'au centre de Luxembourg/, LOYER = /un appartement s'y loue en moyenne <b>([^<]+)<\/b>/;
var sources = { trajet: null, loyer: null };
function relever(c, re, quoi) {
  var v = null;
  c.paras.forEach(function (s) { s.ph.forEach(function (x) { var m = x[0].match(re); if (m && v === null) { v = m[1]; sources[quoi] = PORTRAITS.textes[x[1]]; } }); });
  return v;
}
function minutes(t) {
  if (t === null) return null;
  var m = t.replace(/\s/g, " ").match(/^(?:(\d+) h ?)?(?:(\d+)(?: min)?)?$/);
  if (!m) throw new Error("Durée illisible : " + t);
  return 60 * (+m[1] || 0) + (+m[2] || 0);
}
var communes = ZONES.map(function (z, i) {
  var P = PORTRAITS.communes.filter(function (c) { return c.nom === z.nom; })[0], f = fichierCommune(z.nom);
  if (!P) throw new Error("Pas de portrait : " + z.nom);
  if (!fs.existsSync(path.join(RACINE, "communes", f + ".html"))) throw new Error("Pas de page : communes/" + f + ".html");
  var d = simples.filter(function (A) { return A.z === i; }).map(function (A) { return trace(A.a); }).join(""), l = relever(P, LOYER, "loyer"), c = projeter(z.c[0], z.c[1]);
  if (!d) throw new Error("Contour vide : " + z.nom);
  return [z.nom, f, minutes(relever(P, TRAJET, "trajet")), l === null ? null : +l.replace(/\D/g, ""), Math.round(c[0]), Math.round(c[1]), d];
}).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; });

// Écrite telle quelle dans app/carte_accueil.js : app/chat.js et app/langues.js y lisent les
// lieux du plus long au plus court, chacun avec les communes qui le contiennent.
function nomsDeLieux(normaliser) {
  var liste = [], vus = {}, L = this.lieux;
  function noter(nom, mot, c) {
    if (mot.length < 3) return;
    if (!vus[mot]) liste.push(vus[mot] = { mot: mot, nom: nom, c: [] });
    if (vus[mot].c.indexOf(c) < 0) vus[mot].c.push(c);
  }
  this.communes.forEach(function (c) {
    var n = normaliser(c[0]), court = n.match(/^(mondorf|esch|redange|reckange|rosport|colmar|bous) /);
    // Le nom du pays n'est pas un lieu : seule la ville en est un.
    if (n !== "luxembourg") noter(c[0], n, c);
    else ["luxembourg ville", "la capitale", "luxembourg city", "luxemburg stadt", "stadt luxemburg", "cidade do luxemburgo", "ciudad de luxemburgo", "citta di lussemburgo", "lussemburgo citta"].forEach(function (x) { noter("Luxembourg-Ville", x, c); });
    // Le nom court, comme on le dit : « Mondorf », « Esch ».
    if (court && n !== "esch sur sure") noter(c[0], court[1], c);
    (L[c[0]] || "").split("|").filter(Boolean).forEach(function (l) {
      l.split(" / ").forEach(function (x) {
        noter(x, normaliser(x), c);
        // « Bonnevoie » tout court, quand le registre n'a que Bonnevoie-Nord et Bonnevoie-Sud.
        var nu = x.replace(/-(Nord|Sud)$/, "");
        if (nu !== x) noter(nu, normaliser(nu), c);
      });
    });
  });
  return liste.sort(function (a, b) { return b.mot.length - a.mot.length; });
}

var croix = projeter(50, 6), txt = "// Fabriqué par _outils/carte_accueil.js depuis cartes/communes_kb.js et\n// _outils/portraits.json : ne pas corriger à la main.\n" +
  "// Une commune : nom, page, minutes jusqu'à la capitale, loyer annoncé, centre x et y, contour.\n" +
  "window.CARTE_ACCUEIL={\n\"l\":" + Math.ceil((maxX - minX) * ECH) + ",\"h\":" + HAUTEUR +
  // Le croisement du 6e méridien et du 50e parallèle, et la hauteur d'un demi-degré :
  // de quoi tracer le quadrillage géographique derrière le pays.
  ",\n\"degres\":" + JSON.stringify({ x: Math.round(croix[0]), y: Math.round(croix[1]), dy: Math.round(ECH / 2) }) +
  ",\n\"sources\":" + JSON.stringify(sources) + ",\n\"pays\":" + JSON.stringify(trace(bords[0])) +
  // Les autres grandeurs que la carte sait montrer, dans l'ordre des communes. Une commune sans
  // chiffre publié reste vide : null.
  ",\n\"mesures\":{\n" + MESURES.map(function (id) {
    if (!w.COMMUNES.indicateurs.some(function (x) { return x.id === id; })) throw new Error("Indicateur inconnu : " + id);
    return JSON.stringify(id) + ":" + JSON.stringify(communes.map(function (c) { var z = ZONES.filter(function (z) { return z.nom === c[0]; })[0], v = z.i[id]; return v === undefined || v === null ? null : v; }));
  }).join(",\n") + "\n}" +
  ",\n\"communes\":[\n" + communes.map(function (c) { return JSON.stringify(c); }).join(",\n") + "\n],\n" +
  // Villages, quartiers et autres noms de chaque commune, pour les questions du guide (_outils/localites.py).
  "\"lieux\":" + JSON.stringify(communes.reduce(function (o, c) {
    var l = LOCALITES.lieux[c[0]].concat(LOCALITES.autres[c[0]] || []); if (l.length) o[c[0]] = l.join("|"); return o;
  }, {})) + "\n};\n" + "window.CARTE_ACCUEIL.nomsDeLieux=" + nomsDeLieux + ";\n";

if (process.argv.indexOf("--verifier") !== -1) {
  if (!fs.existsSync(SORTIE) || fs.readFileSync(SORTIE, "utf8") !== txt) { console.error("app/carte_accueil.js est en retard : node _outils/carte_accueil.js"); process.exit(1); }
  console.log("app/carte_accueil.js est à jour.");
} else {
  fs.writeFileSync(SORTIE, txt);
  console.log(communes.length + " communes, " + (Buffer.byteLength(txt) / 1024).toFixed(1) + " Ko, plus grand interstice " + pire.toFixed(2) + " unité carrée, " +
    communes.filter(function (c) { return c[2] !== null; }).length + " trajets, " + communes.filter(function (c) { return c[3] !== null; }).length + " loyers.");
}
