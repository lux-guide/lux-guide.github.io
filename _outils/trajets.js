#!/usr/bin/env node
// Temps de trajet en transport public entre les cent communes, un matin de
// semaine. Lit lignes/lignes_kb.js et cartes/communes_kb.js, écrit
// cartes/trajets_kb.js. Aucune dépendance : node _outils/trajets.js
//
// Pourquoi un script à part et pas un calcul dans la page : dix mille paires
// demandent quelques dizaines de milliers de recherches d'itinéraire, une
// minute de calcul, et le résultat ne change qu'avec les horaires.
//
// Options :
//   --sec           n'écrit rien, affiche seulement les statistiques
//   --trace A B     détaille le meilleur trajet de la commune A à la commune B
//   --json fichier  écrit aussi la matrice complète (secondes, arrêts) pour les contrôles
//   --regle c=v     change une règle le temps d'un essai, à employer avec --sec ou --trace
"use strict";
var fs = require("fs"), path = require("path");
var RACINE = path.join(__dirname, "..");

// ---------- Règles, toutes écrites dans le fichier produit ----------
var REGLES = {
  depart_min: 6 * 3600,        // on ne part pas avant 6 h
  arrivee_max: 8.5 * 3600,     // on arrive au plus tard à 8 h 30
  marche_m_min: 75,            // allure de marche, celle de l'onglet des lignes
  rayon_bout_m: 800,           // marche admise à chaque bout, celle de l'onglet des lignes côté logement
  rayon_pole_m: 400,           // voisinage compté pour désigner le pôle d'une commune
  rayon_corr_m: 300,           // marche admise entre deux véhicules
  marge_corr_s: 120,           // battement avant de remonter dans un véhicule
  courses_max: 4,              // quatre véhicules au plus, donc trois correspondances
  ecart_freq_min: 10           // un départ compte dans la fréquence s'il met au plus dix minutes de plus que le meilleur
};

// --regle cle=valeur : change une règle pour un essai (avec --sec ou --trace),
// par exemple pour voir si une paire sans trajet en aurait un avec plus de temps.
process.argv.forEach(function (a, i) {
  if (a !== "--regle") return;
  var kv = String(process.argv[i + 1] || "").split("=");
  if (!(kv[0] in REGLES) || isNaN(+kv[1])) { console.error("Règle inconnue : " + process.argv[i + 1]); process.exit(2); }
  REGLES[kv[0]] = +kv[1];
});

function charger(f, nom) {
  var bac = { window: {} };
  // Les bases sont des scripts de navigateur : elles posent une variable sur window.
  new Function("window", fs.readFileSync(path.join(RACINE, f), "utf8"))(bac.window);
  if (!bac.window[nom]) throw new Error(f + " ne définit pas window." + nom);
  return bac.window[nom];
}
var L = charger("lignes/lignes_kb.js", "LIGNES");
var C = charger("cartes/communes_kb.js", "COMMUNES");

// ---------- Ce que la base doit contenir pour que le calcul soit juste ----------
(function verifier() {
  var manque = [];
  if (!L.meta || !L.meta.jour) manque.push("meta.jour (le jour de service)");
  if (!L.patterns || !L.patterns.length) manque.push("patterns");
  var courses = 0;
  (L.patterns || []).forEach(function (p, i) {
    if (!p[3] || !p[4] || !p[5] || p[3].length !== p[4].length) manque.push("suite " + i + " : arrêts et temps de passage");
    for (var k = 1; k < p[4].length; k++) if (p[4][k] < p[4][k - 1]) { manque.push("suite " + i + " : temps décroissants"); break; }
    for (k = 1; k < p[5].length; k++) if (p[5][k] <= p[5][k - 1]) { manque.push("suite " + i + " : départs non triés"); break; }
    p[3].forEach(function (id) { if (!L.stops[id]) manque.push("arrêt inconnu " + id); });
    courses += p[5].length;
  });
  if (L.meta.n_courses && courses !== L.meta.n_courses) manque.push("courses : " + courses + " lues pour " + L.meta.n_courses + " annoncées");
  if (manque.length) { console.error("Base des lignes incomplète :\n  " + manque.slice(0, 20).join("\n  ")); process.exit(2); }
})();

// ---------- Géométrie ----------
function decoder(s) {
  var pts = [], i = 0, lat = 0, lon = 0, b, sh, r;
  while (i < s.length) {
    sh = 0; r = 0;
    do { b = s.charCodeAt(i++) - 63; r |= (b & 0x1f) << sh; sh += 5; } while (b >= 0x20);
    lat += (r & 1) ? ~(r >> 1) : (r >> 1);
    sh = 0; r = 0;
    do { b = s.charCodeAt(i++) - 63; r |= (b & 0x1f) << sh; sh += 5; } while (b >= 0x20);
    lon += (r & 1) ? ~(r >> 1) : (r >> 1);
    pts.push([lat / 1e5, lon / 1e5]);
  }
  return pts;
}
function dansAnneau(pts, lat, lon) {
  var d = false;
  for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    var a = pts[i], b = pts[j];
    if ((a[0] > lat) !== (b[0] > lat) && lon < (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]) + a[1]) d = !d;
  }
  return d;
}
function hav(a, b, c, d) {
  var R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
  var h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
  return 2 * R * Math.asin(Math.sqrt(h));
}

// ---------- Arrêts, suites, marche ----------
var ids = Object.keys(L.stops), N = ids.length, rang = {};
ids.forEach(function (id, i) { rang[id] = i; });
var lat = new Float64Array(N), lon = new Float64Array(N);
ids.forEach(function (id, i) { lat[i] = L.stops[id][1]; lon[i] = L.stops[id][2]; });

var P = L.patterns.map(function (p) {
  return { ligne: p[0], vers: p[2], type: (L.routes[p[0]] || [3])[0], s: p[3].map(function (id) { return rang[id]; }), o: p[4], d: p[5] };
});
// Par arrêt : les suites qui y passent, et le nombre de passages de la journée.
var suitesDe = [], passages = new Int32Array(N);
for (var i = 0; i < N; i++) suitesDe.push([]);
P.forEach(function (p, pi) {
  var vus = {};
  p.s.forEach(function (s, j) {
    // Une halte est écrite en deux passages de suite : c'est un seul véhicule.
    if (j && p.s[j - 1] === s) return;
    passages[s] += p.d.length;
    if (!vus[s]) { vus[s] = 1; suitesDe[s].push(pi); }
  });
});

// Voisins à pied : grille d'un centième de degré pour ne pas comparer chaque arrêt à tous.
var grille = {};
function cle(a, b) { return Math.floor(a * 100) + "," + Math.floor(b * 100); }
for (i = 0; i < N; i++) (grille[cle(lat[i], lon[i])] = grille[cle(lat[i], lon[i])] || []).push(i);
function autour(a, b, r) {
  var o = [], ca = Math.floor(a * 100), cb = Math.floor(b * 100), pas = Math.ceil(r / 700) + 1;
  for (var x = ca - pas; x <= ca + pas; x++) for (var y = cb - pas; y <= cb + pas; y++) {
    (grille[x + "," + y] || []).forEach(function (s) {
      var d = hav(a, b, lat[s], lon[s]);
      if (d <= r) o.push([s, d]);
    });
  }
  return o;
}
function marche(d) { return Math.ceil(d / REGLES.marche_m_min * 60); }
var pied = [];
for (i = 0; i < N; i++) {
  pied.push(autour(lat[i], lon[i], REGLES.rayon_corr_m).filter(function (x) { return x[0] !== i; })
    .map(function (x) { return [x[0], marche(x[1])]; }));
}

// ---------- Communes : leurs arrêts, leur arrêt principal ----------
// Un arrêt appartient à la commune dont le contour contient son point : la
// règle du portrait (app/portrait.js), reprise telle quelle.
var contours = C.communes.map(function (z) { return z.g.map(decoder); });
function communeDe(a, b) {
  for (var k = 0; k < contours.length; k++) for (var j = 0; j < contours[k].length; j++) if (dansAnneau(contours[k][j], a, b)) return k;
  return -1;
}
var communeArret = new Int16Array(N), nArrets = C.communes.map(function () { return 0; });
for (i = 0; i < N; i++) { communeArret[i] = communeDe(lat[i], lon[i]); if (communeArret[i] >= 0) nArrets[communeArret[i]]++; }

// Le pôle d'une commune : l'arrêt autour duquel il passe le plus de véhicules
// dans la journée, en comptant tous les arrêts à 400 m. Compter l'arrêt seul
// désignait une halte isolée sur une route nationale plutôt que le centre :
// à Esch-sur-Alzette, Raemerich au lieu de la place de l'Hôtel de Ville. À
// égalité, l'identifiant le plus petit, pour que deux exécutions donnent le
// même fichier.
var autourPole = new Int32Array(N);
for (i = 0; i < N; i++) autour(lat[i], lon[i], REGLES.rayon_pole_m).forEach(function (x) { autourPole[i] += passages[x[0]]; });
function principal(filtre) {
  var m = -1;
  for (var s = 0; s < N; s++) {
    if (!filtre(s)) continue;
    if (m < 0 || autourPole[s] > autourPole[m] || (autourPole[s] === autourPole[m] && ids[s] < ids[m])) m = s;
  }
  return m;
}
var poles = C.communes.map(function (z, k) { return principal(function (s) { return communeArret[s] === k; }); });

// Destinations en plus des cent communes : des quartiers de la capitale où
// l'on travaille sans être près de l'arrêt principal de la ville.
var QUARTIERS = ["Kirchberg", "Gare", "Gasperich"];
var polesQ = QUARTIERS.map(function (nom) {
  var z = (C.quartiers.zones || []).filter(function (q) { return q.nom === nom; })[0];
  if (!z) throw new Error("Quartier absent de la base : " + nom);
  var ct = z.g.map(decoder);
  return principal(function (s) { return ct.some(function (a) { return dansAnneau(a, lat[s], lon[s]); }); });
});

function bout(pole) {
  if (pole < 0) return [];
  return autour(lat[pole], lon[pole], REGLES.rayon_bout_m).map(function (x) { return [x[0], marche(x[1])]; });
}
var NC = C.communes.length, DEST = poles.concat(polesQ), ND = DEST.length;
var bouts = DEST.map(bout);

// ---------- Recherche d'itinéraire : RAPTOR (Delling, Pajor, Werneck, 2012) ----------
// Un tour par véhicule emprunté. Dans une suite d'arrêts, toutes les courses
// ont les mêmes temps de parcours : aucune ne double l'autre, et la première
// course que l'on peut prendre à un arrêt est la meilleure.
var INF = 1e9, K = REGLES.courses_max;
var V = [], R = [], parent = [];
for (i = 0; i <= K; i++) { V.push(new Int32Array(N)); R.push(new Int32Array(N)); parent.push(null); }

// Première course de la suite p dont le passage au rang j est à t ou après.
function premiere(p, j, t) {
  var d = p.d, o = p.o[j], a = 0, b = d.length;
  while (a < b) { var m = (a + b) >> 1; if (d[m] + o >= t) b = m; else a = m + 1; }
  return a < d.length ? a : -1;
}

// acces : [arrêt, secondes de marche]. tau : heure de départ du point d'origine.
// Remplit V[k][s], heure d'arrivée la plus tôt à l'arrêt s en descendant d'un
// véhicule, avec k véhicules au plus. suivre : garde de quoi redire le trajet.
function raptor(acces, tau, suivre) {
  var k, s, x;
  for (k = 0; k <= K; k++) { V[k].fill(INF); R[k].fill(INF); if (suivre) parent[k] = {}; }
  var marques = [];
  acces.forEach(function (a) { if (tau + a[1] < R[0][a[0]]) { R[0][a[0]] = tau + a[1]; } marques.push(a[0]); });
  for (k = 1; k <= K; k++) {
    var Rp = R[k - 1], Vk = V[k], Rk = R[k], Vp = V[k - 1];
    // Ce qu'on savait faire avec un véhicule de moins reste vrai.
    for (s = 0; s < N; s++) { Vk[s] = Vp[s]; }
    var marge = k > 1 ? REGLES.marge_corr_s : 0;
    // Les suites à parcourir : celles qui passent par un arrêt amélioré au tour d'avant.
    var aFaire = {};
    marques.forEach(function (m) { suitesDe[m].forEach(function (pi) { aFaire[pi] = 1; }); });
    var touches = {};
    Object.keys(aFaire).forEach(function (pi) {
      var p = P[pi], c = -1, monte = -1;
      for (var j = 0; j < p.s.length; j++) {
        var st = p.s[j];
        if (c >= 0) {
          var arr = p.d[c] + p.o[j];
          if (arr < Vk[st]) {
            Vk[st] = arr; touches[st] = 1;
            if (suivre) parent[k][st] = { pi: +pi, c: c, de: monte, a: j };
          }
        }
        // Peut-on monter ici dans une course plus tôt que celle où l'on est ?
        if (Rp[st] < INF) {
          var pret = Rp[st] + marge;
          if (c < 0 || pret <= p.d[c] + p.o[j]) {
            var c2 = premiere(p, j, pret);
            if (c2 >= 0 && (c < 0 || c2 < c)) { c = c2; monte = j; }
          }
        }
      }
    });
    // Après la descente : rester sur place, ou marcher une fois jusqu'à un arrêt voisin.
    for (s = 0; s < N; s++) Rk[s] = Math.min(Rp[s] === INF || k === 1 ? INF : Rp[s], Vk[s]);
    marques = Object.keys(touches).map(Number);
    var deplus = {};
    marques.forEach(function (m) {
      var pm = pied[m];
      for (x = 0; x < pm.length; x++) {
        var t = Vk[m] + pm[x][1];
        if (t < Rk[pm[x][0]]) { Rk[pm[x][0]] = t; deplus[pm[x][0]] = 1; if (suivre) parent[k]["p" + pm[x][0]] = m; }
      }
    });
    Object.keys(deplus).forEach(function (m) { if (!touches[m]) marques.push(+m); });
    if (!marques.length) { for (var kk = k + 1; kk <= K; kk++) { V[kk].set(Vk); } break; }
  }
}

// Heures de départ possibles depuis un point : chaque passage d'un véhicule à
// un arrêt du voisinage, moins la marche pour y aller.
function departs(acces) {
  var vus = {}, o = [];
  acces.forEach(function (a) {
    suitesDe[a[0]].forEach(function (pi) {
      var p = P[pi];
      for (var j = 0; j < p.s.length - 1; j++) {
        if (p.s[j] !== a[0]) continue;
        for (var c = 0; c < p.d.length; c++) {
          var tau = p.d[c] + p.o[j] - a[1];
          if (tau >= REGLES.depart_min && tau <= REGLES.arrivee_max && !vus[tau]) { vus[tau] = 1; o.push(tau); }
        }
      }
    });
  });
  return o.sort(function (a, b) { return b - a; });
}

// Pour une origine : vers chaque destination, le trajet le plus court, ses
// correspondances, et le nombre de départs distincts à dix minutes près.
function depuis(o) {
  var acces = bouts[o], taus = departs(acces);
  var plusTard = new Int32Array(ND).fill(INF);   // meilleure arrivée des départs plus tardifs
  var trajets = [];
  for (var d = 0; d < ND; d++) trajets.push([]);
  taus.forEach(function (tau) {
    raptor(acces, tau, false);
    for (var d = 0; d < ND; d++) {
      if (d === o || DEST[d] < 0) continue;
      var e = bouts[d], meilleur = INF, corr = -1;
      for (var k = 1; k <= K; k++) {
        var a = INF;
        for (var x = 0; x < e.length; x++) { var t = V[k][e[x][0]] + e[x][1]; if (t < a) a = t; }
        if (a < meilleur) { meilleur = a; corr = k - 1; }
      }
      // Un départ plus tôt qui n'arrive pas plus tôt n'est pas un trajet de plus :
      // c'est le même, avec de l'attente au départ.
      if (meilleur > REGLES.arrivee_max || meilleur >= plusTard[d]) continue;
      plusTard[d] = meilleur;
      trajets[d].push([tau, meilleur, corr]);
    }
  });
  return trajets.map(function (l) {
    if (!l.length) return null;
    var best = null;
    l.forEach(function (j) {
      var dur = j[1] - j[0];
      if (!best || dur < best.s || (dur === best.s && j[2] < best.c)) best = { s: dur, c: j[2], dep: j[0], arr: j[1] };
    });
    best.min = Math.ceil(best.s / 60);
    best.n = l.filter(function (j) { return Math.ceil((j[1] - j[0]) / 60) <= best.min + REGLES.ecart_freq_min; }).length;
    return best;
  });
}

function hms(t) { var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return h + ":" + (m < 10 ? "0" : "") + m + (s ? ":" + (s < 10 ? "0" : "") + s : ""); }
function nomArret(s) { return L.stops[ids[s]][0]; }

// Redit le trajet le plus tôt arrivé pour un départ donné, étape par étape.
function detail(o, d, tau) {
  var acces = bouts[o], e = bouts[d];
  raptor(acces, tau, true);
  var kBest = -1, fin = -1, arrBest = INF;
  for (var k = 1; k <= K; k++) for (var x = 0; x < e.length; x++) {
    var t = V[k][e[x][0]] + e[x][1];
    if (t < arrBest) { arrBest = t; kBest = k; fin = e[x][0]; }
  }
  if (kBest < 0) return ["aucun trajet"];
  var etapes = [], s = fin, k2 = kBest;
  etapes.unshift("à pied " + Math.round(hav(lat[fin], lon[fin], lat[DEST[d]], lon[DEST[d]])) + " m jusqu'à " + nomArret(DEST[d]) + ", arrivée " + hms(arrBest));
  while (k2 >= 1) {
    // Le véhicule a pu être pris à un tour d'avant : on remonte au tour où l'heure a été posée.
    while (k2 > 1 && V[k2 - 1][s] === V[k2][s]) k2--;
    var pr = parent[k2][s];
    if (!pr) break;
    var p = P[pr.pi], dep = p.d[pr.c] + p.o[pr.de], arr = p.d[pr.c] + p.o[pr.a];
    etapes.unshift(p.ligne + " vers " + p.vers + " : " + nomArret(p.s[pr.de]) + " " + hms(dep) + " -> " + nomArret(s) + " " + hms(arr));
    var montee = p.s[pr.de];
    k2--;
    if (k2 >= 1) {
      if (V[k2][montee] + REGLES.marge_corr_s <= dep && V[k2][montee] < INF) { s = montee; }
      else {
        var de = parent[k2]["p" + montee];
        if (de === undefined) break;
        etapes.unshift("à pied de " + nomArret(de) + " à " + nomArret(montee) + " (" + Math.round(hav(lat[de], lon[de], lat[montee], lon[montee])) + " m)");
        s = de;
      }
    } else {
      etapes.unshift("départ " + hms(tau) + " de " + nomArret(DEST[o]) + ", à pied " + Math.round(hav(lat[DEST[o]], lon[DEST[o]], lat[montee], lon[montee])) + " m jusqu'à " + nomArret(montee));
    }
  }
  return etapes;
}

// ---------- Exécution ----------
function indice(nom) {
  for (var k = 0; k < NC; k++) if (C.communes[k].nom === nom) return k;
  var q = QUARTIERS.indexOf(nom);
  if (q >= 0) return NC + q;
  throw new Error("Commune inconnue : " + nom);
}
// Chargé par un autre script (les contrôles), le fichier donne ses outils et ne calcule rien.
if (require.main !== module) {
  module.exports = { REGLES: REGLES, L: L, C: C, P: P, ids: ids, lat: lat, lon: lon, pied: pied, suitesDe: suitesDe, bouts: bouts, DEST: DEST, NC: NC,
    depuis: depuis, departs: departs, raptor: raptor, V: V, detail: detail, indice: indice, hms: hms, nomArret: nomArret, hav: hav };
  return;
}
var args = process.argv.slice(2);
if (args[0] === "--trace") {
  var o = indice(args[1]), d = indice(args[2]), r = depuis(o)[d];
  if (!r) { console.log("Aucun trajet de " + args[1] + " à " + args[2] + " dans la fenêtre."); process.exit(0); }
  console.log(args[1] + " -> " + args[2] + " : " + r.min + " min, " + r.c + " correspondance(s), " + r.n + " départ(s) à " + REGLES.ecart_freq_min + " min près");
  detail(o, d, r.dep).forEach(function (l) { console.log("  " + l); });
  process.exit(0);
}

var t0 = Date.now(), M = [];
for (var oi = 0; oi < NC; oi++) M.push(DEST[oi] < 0 ? null : depuis(oi));
var avec = 0, sans = 0;
for (oi = 0; oi < NC; oi++) for (var di = 0; di < NC; di++) {
  if (oi === di) continue;
  if (M[oi] && M[oi][di]) avec++; else sans++;
}
console.error("Calcul : " + ((Date.now() - t0) / 1000).toFixed(1) + " s ; paires avec trajet " + avec + ", sans trajet " + sans);

function ligneDe(oi, champ, n) {
  var o = [];
  for (var di = 0; di < n; di++) { var r = M[oi] && M[oi][di]; o.push(di === oi || !r ? -1 : r[champ]); }
  return o;
}
function colonne(di, champ) {
  var o = [];
  for (var k = 0; k < NC; k++) { var r = M[k] && M[k][di]; o.push(r ? r[champ] : -1); }
  return o;
}
var jour = new Date(L.meta.jour + "T12:00:00Z");
var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
var periode = /(\d{4})(\d\d)(\d\d)-(\d{4})(\d\d)(\d\d)/.exec(L.meta.source || "") || [];
// Ettelbruck est à 49,85° nord, Troisvierges à 50,12° ; la gare de Luxembourg à 6,13° est, Wasserbillig à 6,50°.
var trainsAuNord = P.some(function (p) { return p.type === 2 && p.s.some(function (s) { return lat[s] > 49.9; }); });
var trainsALEst = P.some(function (p) { return p.type === 2 && p.s.some(function (s) { return lon[s] > 6.2 && lat[s] > 49.45; }); });
var sortie = {
  meta: {
    construit: new Date().toISOString().slice(0, 10),
    source: L.meta.source,
    periode: periode.length ? [periode[1] + "-" + periode[2] + "-" + periode[3], periode[4] + "-" + periode[5] + "-" + periode[6]] : null,
    jour: L.meta.jour,
    jour_semaine: JOURS[jour.getUTCDay()],
    // La base des lignes ne contient qu'un jour de service : il n'y avait pas à choisir.
    jours_dans_la_base: 1,
    fenetre: [REGLES.depart_min, REGLES.arrivee_max],
    regles: REGLES,
    n_communes: NC,
    paires_avec: avec,
    paires_sans: sans,
    // Constat lu dans la base, pas une supposition : sert à l'avertissement affiché.
    trains_au_nord_de_49_9: trainsAuNord,
    trains_a_l_est_de_6_2: trainsALEst,
    n_courses: L.meta.n_courses,
    // Repris de la base des lignes : l'écart entre ses heures et l'horaire
    // officiel, et les lignes réservées aux élèves qu'elle laisse de côté.
    // La page les dit avec les limites.
    tolerance: L.meta.tolerance || 0,
    scolaires_ecartees: L.meta.scolaires_ecartees || 0
  },
  // Dans l'ordre de COMMUNES.communes, avec le nom pour que le lecteur du fichier vérifie l'alignement.
  communes: C.communes.map(function (z) { return z.nom; }),
  poles: poles.map(function (s) { return s < 0 ? null : nomArret(s); }),
  // t : minutes, arrondies à la minute supérieure ; c : correspondances ; n : départs. -1 : aucun trajet trouvé.
  t: [], c: [], n: [],
  quartiers: {}
};
for (oi = 0; oi < NC; oi++) { sortie.t.push(ligneDe(oi, "min", NC)); sortie.c.push(ligneDe(oi, "c", NC)); sortie.n.push(ligneDe(oi, "n", NC)); }
QUARTIERS.forEach(function (nom, q) {
  sortie.quartiers[nom] = { pole: nomArret(polesQ[q]), t: colonne(NC + q, "min"), c: colonne(NC + q, "c"), n: colonne(NC + q, "n") };
});

var ji = args.indexOf("--json");
if (ji >= 0) {
  fs.writeFileSync(args[ji + 1], JSON.stringify({
    communes: sortie.communes, poles: sortie.poles, polesId: DEST.map(function (s) { return s < 0 ? null : ids[s]; }),
    polesLL: DEST.map(function (s) { return s < 0 ? null : [lat[s], lon[s]]; }), nArrets: nArrets,
    M: M.map(function (l) { return l && l.slice(0, ND); })
  }));
}
if (args.indexOf("--sec") < 0) {
  var txt = "// Produit par _outils/trajets.js à partir de lignes/lignes_kb.js et de cartes/communes_kb.js.\n" +
    "// Ne pas modifier à la main : relancer le script après un changement d'horaires.\n" +
    "window.TRAJETS=" + JSON.stringify(sortie) + ";\n";
  fs.writeFileSync(path.join(RACINE, "cartes/trajets_kb.js"), txt);
  console.error("cartes/trajets_kb.js : " + txt.length + " octets");
}
