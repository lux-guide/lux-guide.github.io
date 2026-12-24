// Itinéraire avec correspondances, dans l'onglet « Bus, tram et train ».
//
// Pourquoi ce module : la vue des lignes directes (app/lignes.js) ne connaît
// que les trajets sans changement et ne lit pas l'heure. Ici, on va d'un lieu
// à un autre à une heure donnée, avec des correspondances, et chaque étape est
// dite en clair.
//
// Le calcul est celui de _outils/trajets.js, repris tel quel : même recherche
// (RAPTOR, un tour par véhicule emprunté), mêmes règles de marche et de
// correspondance. Les règles ne sont pas réinventées ici : elles sont
// recopiées de l'outil, et un contrôle compare les heures d'arrivée des deux.
//
// Deux parties : le moteur, sans page (il se charge aussi dans node pour les
// contrôles), puis l'écran. La carte, le géocodeur et la reconnaissance des
// arrêts viennent de app/lignes.js, qui appelle demarrer() quand la base des
// lignes est lue. Rien n'est gardé dans le navigateur.

(function () {
  "use strict";

  // ---------- Règles : celles de _outils/trajets.js (REGLES) ----------
  var REGLES = {
    marche_m_min: 75,     // allure de marche, à vol d'oiseau
    rayon_bout_m: 800,    // marche admise à chaque bout
    rayon_corr_m: 300,    // marche admise entre deux véhicules
    marge_corr_s: 120,    // battement avant de remonter dans un véhicule
    courses_max: 4        // quatre véhicules au plus, donc trois correspondances
  };
  var INF = 1e9;

  function hav(a, b, c, d) {
    var R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    var h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // ---------- Moteur ----------
  // D : window.LIGNES. Les index (arrêts numérotés, suites par arrêt, voisins
  // à pied) sont bâtis une fois ; chaque recherche ne fait ensuite que relire
  // des tableaux de nombres.
  function moteur(D) {
    var ids = Object.keys(D.stops), N = ids.length, rang = {}, i;
    ids.forEach(function (id, n) { rang[id] = n; });
    var lat = new Float64Array(N), lon = new Float64Array(N);
    ids.forEach(function (id, n) { lat[n] = D.stops[id][1]; lon[n] = D.stops[id][2]; });

    var P = D.patterns.map(function (p, pi) {
      return { pi: pi, ligne: p[0], vers: p[2], type: (D.routes[p[0]] || [3])[0],
        s: p[3].map(function (id) { return rang[id]; }), o: p[4], d: p[5] };
    });
    var NP = P.length;
    var suitesDe = [];
    for (i = 0; i < N; i++) suitesDe.push([]);
    P.forEach(function (p, pi) {
      var vus = {};
      p.s.forEach(function (s) { if (!vus[s]) { vus[s] = 1; suitesDe[s].push(pi); } });
    });

    // Voisins à pied : grille d'un centième de degré, comme dans l'outil.
    var grille = {};
    function cle(a, b) { return Math.floor(a * 100) + "," + Math.floor(b * 100); }
    for (i = 0; i < N; i++) (grille[cle(lat[i], lon[i])] = grille[cle(lat[i], lon[i])] || []).push(i);
    function autour(a, b, r) {
      var o = [], ca = Math.floor(a * 100), cb = Math.floor(b * 100), pas = Math.ceil(r / 700) + 1;
      for (var x = ca - pas; x <= ca + pas; x++) for (var y = cb - pas; y <= cb + pas; y++) {
        var g = grille[x + "," + y];
        if (!g) continue;
        for (var n = 0; n < g.length; n++) {
          var d = hav(a, b, lat[g[n]], lon[g[n]]);
          if (d <= r) o.push([g[n], d]);
        }
      }
      return o;
    }
    function marche(d) { return Math.ceil(d / REGLES.marche_m_min * 60); }
    // pied[s] : [arrêt voisin, secondes de marche, mètres].
    var pied = [];
    for (i = 0; i < N; i++) {
      pied.push(autour(lat[i], lon[i], REGLES.rayon_corr_m).filter(function (x) { return x[0] !== i; })
        .map(function (x) { return [x[0], marche(x[1]), x[1]]; }));
    }
    function piedEntre(a, b) {
      var l = pied[a];
      for (var n = 0; n < l.length; n++) if (l[n][0] === b) return l[n];
      return null;
    }

    // Les arrêts à portée de marche d'un point : [arrêt, secondes, mètres].
    function bout(ll) {
      return autour(ll[0], ll[1], REGLES.rayon_bout_m).map(function (x) { return [x[0], marche(x[1]), x[1]]; });
    }
    function plusProche(ll) {
      var m = -1, dm = INF;
      for (var s = 0; s < N; s++) { var d = hav(ll[0], ll[1], lat[s], lon[s]); if (d < dm) { dm = d; m = s; } }
      return { s: m, d: dm };
    }

    // ---------- RAPTOR (Delling, Pajor, Werneck, 2012), comme dans l'outil ----------
    // V[k][s] : arrivée la plus tôt à l'arrêt s en descendant d'un véhicule,
    // avec k véhicules au plus. R[k][s] : heure où l'on peut y monter. Les
    // tableaux « d'où l'on vient » servent à redire le trajet.
    var K = REGLES.courses_max;
    var V = [], R = [], vPat = [], vCourse = [], vDe = [], vA = [], rPied = [];
    for (i = 0; i <= K; i++) {
      V.push(new Int32Array(N)); R.push(new Int32Array(N));
      vPat.push(new Int32Array(N)); vCourse.push(new Int32Array(N));
      vDe.push(new Int32Array(N)); vA.push(new Int32Array(N)); rPied.push(new Int32Array(N));
    }
    var aFaire = new Uint8Array(NP), touche = new Uint8Array(N), enPlus = new Uint8Array(N);
    // Marche restante depuis chaque arrêt du voisinage de l'arrivée, INF ailleurs.
    var versBut = new Int32Array(N).fill(INF);

    // Première course de la suite p dont le passage au rang j est à t ou après.
    function premiere(p, j, t) {
      var d = p.d, o = p.o[j], a = 0, b = d.length;
      while (a < b) { var m = (a + b) >> 1; if (d[m] + o >= t) b = m; else a = m + 1; }
      return a < d.length ? a : -1;
    }

    // sortie et plafond sont facultatifs et ne changent aucune heure d'arrivée :
    // ils épargnent du calcul. Une heure à un arrêt qui n'est pas plus tôt que
    // la meilleure arrivée déjà connue au but (ou que le plafond, quand on
    // demande seulement « arrive-t-on avant telle heure ? ») ne peut mener à
    // rien de mieux : elle n'est pas notée. Sans eux, le calcul est celui de
    // l'outil, arrêt par arrêt.
    function raptor(acces, tau, sortie, plafond) {
      var k, s, x, n, borne = plafond || INF;
      if (sortie) for (n = 0; n < sortie.length; n++) if (sortie[n][1] < versBut[sortie[n][0]]) versBut[sortie[n][0]] = sortie[n][1];
      for (k = 0; k <= K; k++) { V[k].fill(INF); R[k].fill(INF); vPat[k].fill(-1); rPied[k].fill(-1); }
      var marques = [];
      for (n = 0; n < acces.length; n++) {
        if (tau + acces[n][1] < R[0][acces[n][0]]) R[0][acces[n][0]] = tau + acces[n][1];
        marques.push(acces[n][0]);
      }
      for (k = 1; k <= K; k++) {
        var Rp = R[k - 1], Vk = V[k], Rk = R[k], Vp = V[k - 1];
        // Ce qu'on savait faire avec un véhicule de moins reste vrai.
        Vk.set(Vp);
        var marge = k > 1 ? REGLES.marge_corr_s : 0;
        // Les suites à parcourir : celles qui passent par un arrêt amélioré au tour d'avant.
        var liste = [], touches = [];
        for (n = 0; n < marques.length; n++) {
          var sd = suitesDe[marques[n]];
          for (x = 0; x < sd.length; x++) if (!aFaire[sd[x]]) { aFaire[sd[x]] = 1; liste.push(sd[x]); }
        }
        for (n = 0; n < liste.length; n++) {
          var pi = liste[n], p = P[pi], ps = p.s, po = p.o, pd = p.d, c = -1, monte = -1;
          aFaire[pi] = 0;
          for (var j = 0; j < ps.length; j++) {
            var st = ps[j];
            if (c >= 0) {
              var arr = pd[c] + po[j];
              if (arr < Vk[st] && arr < borne) {
                Vk[st] = arr;
                if (arr + versBut[st] < borne) borne = arr + versBut[st];
                vPat[k][st] = pi; vCourse[k][st] = c; vDe[k][st] = monte; vA[k][st] = j;
                if (!touche[st]) { touche[st] = 1; touches.push(st); }
              }
            }
            // Peut-on monter ici dans une course plus tôt que celle où l'on est ?
            if (Rp[st] < INF) {
              var pret = Rp[st] + marge;
              if (c < 0 || pret <= pd[c] + po[j]) {
                var c2 = premiere(p, j, pret);
                if (c2 >= 0 && (c < 0 || c2 < c)) { c = c2; monte = j; }
              }
            }
          }
        }
        // Après la descente : rester sur place, ou marcher une fois jusqu'à un arrêt voisin.
        for (s = 0; s < N; s++) {
          var rp = (k === 1 || Rp[s] === INF) ? INF : Rp[s];
          Rk[s] = rp < Vk[s] ? rp : Vk[s];
        }
        marques = touches.slice();
        var plus = [];
        for (n = 0; n < touches.length; n++) {
          var m = touches[n], pm = pied[m];
          for (x = 0; x < pm.length; x++) {
            var t = Vk[m] + pm[x][1], v = pm[x][0];
            if (t < Rk[v] && t < borne) { Rk[v] = t; rPied[k][v] = m; if (!enPlus[v]) { enPlus[v] = 1; plus.push(v); } }
          }
        }
        for (n = 0; n < plus.length; n++) { if (!touche[plus[n]]) marques.push(plus[n]); enPlus[plus[n]] = 0; }
        for (n = 0; n < touches.length; n++) touche[touches[n]] = 0;
        if (!marques.length) { for (var kk = k + 1; kk <= K; kk++) V[kk].set(Vk); break; }
      }
      if (sortie) for (n = 0; n < sortie.length; n++) versBut[sortie[n][0]] = INF;
    }

    // Arrivée la plus tôt au point d'arrivée avec k véhicules au plus. À heure
    // égale, l'arrêt de descente qui laisse le moins de marche.
    function arrivee(k, sortie) {
      var b = null, Vk = V[k];
      for (var x = 0; x < sortie.length; x++) {
        var e = sortie[x];
        if (Vk[e[0]] >= INF) continue;
        var t = Vk[e[0]] + e[1];
        if (!b || t < b.t || (t === b.t && e[2] < b.m)) b = { t: t, s: e[0], w: e[1], m: e[2] };
      }
      return b;
    }

    // Redit le trajet qui arrive à fin.s avec k véhicules au plus, puis le
    // resserre : chaque véhicule est pris le plus tard possible sans manquer
    // le suivant, pour ne pas compter d'attente au départ ni partir trop tôt.
    function refaire(k, fin, acces) {
      var legs = [], s = fin.s, k2 = k, n;
      while (k2 >= 1) {
        // Le véhicule a pu être pris à un tour d'avant : on remonte au tour où l'heure a été posée.
        while (k2 > 1 && V[k2 - 1][s] === V[k2][s]) k2--;
        if (vPat[k2][s] < 0) return null;
        var p = P[vPat[k2][s]];
        var leg = { p: p, c: vCourse[k2][s], de: vDe[k2][s], a: vA[k2][s], pied: 0, piedM: 0, depuis: -1 };
        legs.unshift(leg);
        var montee = p.s[leg.de], dep = p.d[leg.c] + p.o[leg.de];
        k2--;
        if (k2 < 1) break;
        if (V[k2][montee] < INF && V[k2][montee] + REGLES.marge_corr_s <= dep) { s = montee; continue; }
        var trouve = false;
        for (var kk = k2; kk >= 1 && !trouve; kk--) {
          var m = rPied[kk][montee];
          if (m < 0) continue;
          var w = piedEntre(m, montee);
          if (w && V[kk][m] + w[1] + REGLES.marge_corr_s <= dep) {
            leg.pied = w[1]; leg.piedM = w[2]; leg.depuis = m; s = m; k2 = kk; trouve = true;
          }
        }
        if (!trouve) return null;
      }
      for (n = legs.length - 2; n >= 0; n--) {
        var nx = legs[n + 1], g = legs[n];
        var lim = nx.p.d[nx.c] + nx.p.o[nx.de] - REGLES.marge_corr_s - nx.pied;
        var d = g.p.d, oa = g.p.o[g.a], a = g.c, b = d.length - 1;
        while (a < b) { var mi = (a + b + 1) >> 1; if (d[mi] + oa <= lim) a = mi; else b = mi - 1; }
        g.c = a;
      }
      var premier = legs[0], sm = premier.p.s[premier.de], ac = null;
      for (n = 0; n < acces.length; n++) if (acces[n][0] === sm && (!ac || acces[n][1] < ac[1])) ac = acces[n];
      if (!ac) return null;
      var marcheM = ac[2] + fin.m, cle2 = [];
      legs.forEach(function (l) {
        l.dep = l.p.d[l.c] + l.p.o[l.de]; l.arr = l.p.d[l.c] + l.p.o[l.a];
        marcheM += l.piedM;
        cle2.push(l.p.pi + ":" + l.c + ":" + l.de + ":" + l.a);
      });
      return {
        dep: premier.dep - ac[1], arr: fin.t, legs: legs, corr: legs.length - 1,
        debut: { w: ac[1], m: ac[2] }, fin: { w: fin.w, m: fin.m }, marche: marcheM,
        cle: cle2.join("|"), lignes: legs.map(function (l) { return l.p.ligne; }).join(">")
      };
    }

    // Pour un départ à tau : le trajet qui arrive le plus tôt, et ceux qui
    // arrivent plus tard avec moins de véhicules. Rend aussi l'arrivée la plus tôt.
    function propositions(acces, sortie, tau, arrMax) {
      raptor(acces, tau, sortie, arrMax < INF ? arrMax + 1 : INF);
      var o = [], avant = INF;
      for (var k = 1; k <= K; k++) {
        var f = arrivee(k, sortie);
        if (!f || f.t >= avant) continue;
        avant = f.t;
        if (f.t > arrMax) continue;
        var j = refaire(k, f, acces);
        if (j) o.push(j);
      }
      return { liste: o, meilleure: avant };
    }
    // plafond : on ne veut savoir que si l'on arrive strictement avant lui.
    function meilleureArrivee(acces, sortie, tau, plafond) {
      raptor(acces, tau, sortie, plafond);
      var f = arrivee(K, sortie);
      return f ? f.t : INF;
    }

    // Heures de départ utiles depuis un point : chaque passage d'un véhicule à
    // un arrêt du voisinage, moins la marche pour y aller. Triées, sans double.
    function departs(acces) {
      var o = [];
      acces.forEach(function (a) {
        suitesDe[a[0]].forEach(function (pi) {
          var p = P[pi];
          for (var j = 0; j < p.s.length - 1; j++) {
            if (p.s[j] !== a[0]) continue;
            for (var c = 0; c < p.d.length; c++) o.push(p.d[c] + p.o[j] - a[1]);
          }
        });
      });
      o.sort(function (x, y) { return x - y; });
      var u = [];
      for (var n = 0; n < o.length; n++) if (!n || o[n] !== o[n - 1]) u.push(o[n]);
      return u;
    }
    // Plus grand rang de taus, entre bas et haut, d'où l'on arrive avant le plafond.
    // L'arrivée la plus tôt ne recule jamais quand on part plus tard : une
    // recherche par moitiés suffit.
    function dernierRang(acces, sortie, taus, haut, plafond, bas) {
      var a = bas || 0, b = haut, r = -1;
      while (a <= b) {
        var m = (a + b) >> 1;
        if (meilleureArrivee(acces, sortie, taus[m], plafond) < plafond) { r = m; a = m + 1; } else b = m - 1;
      }
      return r;
    }
    function rangAvant(taus, t) { // plus grand rang dont l'heure est strictement avant t
      var a = 0, b = taus.length;
      while (a < b) { var m = (a + b) >> 1; if (taus[m] < t) a = m + 1; else b = m; }
      return a - 1;
    }

    // Un trajet en écarte un autre s'il part au moins aussi tard, arrive au
    // moins aussi tôt, avec au plus autant de correspondances et de marche,
    // et fait mieux sur un point. Deux trajets par les mêmes lignes à deux
    // minutes près n'en font qu'un.
    function ecarte(x, y) {
      return x.dep >= y.dep && x.arr <= y.arr && x.corr <= y.corr && x.marche <= y.marche &&
        (x.dep > y.dep || x.arr < y.arr || x.corr < y.corr || x.marche < y.marche);
    }
    function mieux(x, y) { return x.arr - y.arr || x.corr - y.corr || x.marche - y.marche || y.dep - x.dep; }
    function trier(l, ordre) {
      var vus = {}, u = l.filter(function (j) { if (vus[j.cle]) return false; vus[j.cle] = 1; return true; });
      u = u.filter(function (y) { return !u.some(function (x) { return x !== y && ecarte(x, y); }); });
      u.sort(mieux);
      var g = [];
      u.forEach(function (y) {
        if (!g.some(function (x) { return x.lignes === y.lignes && Math.abs(x.dep - y.dep) <= 120 && Math.abs(x.arr - y.arr) <= 120; })) g.push(y);
      });
      if (ordre === "depart") g.sort(function (x, y) { return y.dep - x.dep || mieux(x, y); });
      return g;
    }

    // Partir à t ou après.
    function apres(acces, sortie, t, n) {
      var tous = [], tour = 0, tri = [], taus = departs(acces);
      while (tour++ < 8) {
        var r = propositions(acces, sortie, t, INF);
        if (!r.liste.length) break;
        tous = tous.concat(r.liste);
        // Le trajet le plus tôt arrivé est le dernier de la liste (le plus de véhicules).
        var m = r.liste[r.liste.length - 1], cible = r.meilleure;
        // Peut-on partir plus tard pour la même arrivée, par d'autres lignes ?
        // Resserrer véhicule par véhicule ne le dit pas : on essaie le départ
        // suivant, et s'il arrive aussi tôt on cherche le dernier qui le fait.
        var bas = rangAvant(taus, m.dep + 1) + 1, haut = rangAvant(taus, cible);
        if (bas <= haut && meilleureArrivee(acces, sortie, taus[bas], cible + 1) <= cible) {
          var rg = dernierRang(acces, sortie, taus, haut, cible + 1, bas + 1);
          var r2 = propositions(acces, sortie, taus[rg < 0 ? bas : rg], INF);
          if (r2.liste.length) { tous = tous.concat(r2.liste); m = r2.liste[r2.liste.length - 1]; }
        }
        tri = trier(tous);
        if (tri.length >= n) break;
        t = m.dep + 1;
      }
      return tri.slice(0, n);
    }
    // À reculons depuis le rang donné : des trajets qui partent avant depMax
    // et arrivent au plus tard à arrMax, du plus tardif au plus matinal.
    function reculer(acces, sortie, taus, rg, n, depMax, arrMax) {
      var tous = [], tour = 0, tri = [];
      while (rg >= 0 && tour++ < 8) {
        var r = propositions(acces, sortie, taus[rg], arrMax);
        if (r.meilleure >= INF) break;
        tous = tous.concat(r.liste.filter(function (j) { return j.dep < depMax; }));
        tri = trier(tous, "depart");
        if (tri.length >= n) break;
        rg = dernierRang(acces, sortie, taus, rg - 1, r.meilleure);
      }
      return tri.slice(0, n);
    }
    // Arriver au plus tard à t.
    function avant(acces, sortie, t, n) {
      var taus = departs(acces);
      var rg = dernierRang(acces, sortie, taus, rangAvant(taus, t + 1), t + 1);
      return rg < 0 ? [] : reculer(acces, sortie, taus, rg, n, INF, t);
    }
    // Partir strictement avant t et arriver au plus tard à arrMax. Le bouton
    // « Plus tôt » donne pour arrMax la seconde d'avant l'arrivée du premier
    // trajet affiché : sans cela il reproposait le même véhicule, pris un
    // arrêt plus haut.
    function plusTot(acces, sortie, t, n, arrMax) {
      var taus = departs(acces);
      var rg = dernierRang(acces, sortie, taus, rangAvant(taus, t), Math.min(arrMax + 1, INF));
      return rg < 0 ? [] : reculer(acces, sortie, taus, rg, n, t, arrMax);
    }
    // Le dernier trajet de la journée.
    function dernier(acces, sortie) {
      var taus = departs(acces);
      var rg = dernierRang(acces, sortie, taus, taus.length - 1, INF);
      return rg < 0 ? [] : reculer(acces, sortie, taus, rg, 1, INF, INF);
    }

    // Constat lu dans la base, comme dans l'outil : y a-t-il des trains au
    // nord d'Ettelbruck et à l'est de la capitale ce jour-là ?
    var trainsAuNord = P.some(function (p) { return p.type === 2 && p.s.some(function (s) { return lat[s] > 49.9; }); });
    var trainsALEst = P.some(function (p) { return p.type === 2 && p.s.some(function (s) { return lon[s] > 6.2 && lat[s] > 49.45; }); });

    return {
      REGLES: REGLES, N: N, ids: ids, rang: rang, lat: lat, lon: lon, P: P,
      bout: bout, plusProche: plusProche, raptor: raptor, V: V, meilleureArrivee: meilleureArrivee,
      propositions: propositions, apres: apres, avant: avant, plusTot: plusTot, dernier: dernier,
      trainsAuNord: trainsAuNord, trainsALEst: trainsALEst,
      nom: function (s) { return D.stops[ids[s]][0]; }
    };
  }

  // ---------- Dire une heure, une durée, une distance ----------
  // Un départ s'arrondit à la minute d'avant, une arrivée à la minute
  // d'après : l'heure écrite ne fait jamais manquer un véhicule.
  function minute(t, arr) { return arr ? Math.ceil(t / 60) : Math.floor(t / 60); }
  function heureMin(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    return (h % 24) + " h " + (mm < 10 ? "0" : "") + mm + (h >= 24 ? " (après minuit)" : "");
  }
  function heure(t, arr) { return heureMin(minute(t, arr)); }
  function duree(min) {
    if (min < 60) return min + " min";
    var m = min % 60;
    return Math.floor(min / 60) + " h " + (m < 10 ? "0" : "") + m;
  }
  function metres(d) {
    if (d >= 1000) return String(Math.round(d / 100) / 10).replace(".", ",") + " km";
    return Math.max(10, Math.round(d / 10) * 10) + " m";
  }
  var TYPES = { 0: "tram", 2: "train", 3: "bus" };

  // Les étapes d'un trajet, en phrases. Rend des objets { t: texte, k: genre }.
  function etapes(M, j, de, a) {
    var o = [];
    if (j.debut.m >= 5) {
      o.push({ k: "pied", t: "Marcher " + metres(j.debut.m) + " jusqu'à l'arrêt " + M.nom(j.legs[0].p.s[j.legs[0].de]) +
        " (" + Math.ceil(j.debut.w / 60) + " min)" });
    }
    j.legs.forEach(function (l, n) {
      var monte = M.nom(l.p.s[l.de]), desc = M.nom(l.p.s[l.a]), nb = 0;
      // Un arrêt écrit deux fois de suite est une halte, pas deux arrêts.
      for (var q = l.de + 1; q <= l.a; q++) if (l.p.s[q] !== l.p.s[q - 1]) nb++;
      if (n > 0) {
        // L'attente se compte sur les heures écrites, pour que la suite des
        // étapes s'additionne sous les yeux du lecteur.
        var av = j.legs[n - 1], libre = minute(l.dep) - minute(av.arr, true) - Math.ceil(l.pied / 60);
        if (l.depuis >= 0 && l.piedM >= 5) {
          o.push({ k: "pied", t: "Marcher " + metres(l.piedM) + " jusqu'à l'arrêt " + monte + " (" + Math.ceil(l.pied / 60) + " min)" });
        }
        if (libre >= 1) o.push({ k: "attente", t: "Attendre " + duree(libre) });
      }
      o.push({ k: "monter", l: l.p.ligne, t: heure(l.dep) + " à l'arrêt " + monte + " : ligne " + l.p.ligne +
        " (" + (TYPES[l.p.type] || "bus") + ") direction " + l.p.vers });
      o.push({ k: "descendre", t: "Descendre à " + desc + " à " + heure(l.arr, true) + " (" + nb + " arrêt" + (nb > 1 ? "s" : "") + ")" });
    });
    if (j.fin.m >= 5) {
      o.push({ k: "pied", t: "Marcher " + metres(j.fin.m) + " jusqu'à " + a.court + " (" + Math.ceil(j.fin.w / 60) + " min)" });
    }
    o.push({ k: "fin", t: "Arrivée à " + heure(j.arr, true) });
    return o;
  }

  // Hors d'une page (contrôles dans node), le module s'arrête au moteur.
  var api = { moteur: moteur, REGLES: REGLES, etapes: etapes, heure: heure };
  if (typeof document === "undefined") {
    if (typeof window !== "undefined") window.ITINERAIRE = api;
    return;
  }

  // ---------- Écran ----------
  var PANEL = "panel-lignes";
  var LG = null, M = null, pret = false, coucheItin = null;
  var mode = "itin";          // "itin" ou "direct" ; n'est pas gardé d'une visite à l'autre
  var etat = null;            // la recherche affichée : lieux, sens, heure, trajets
  var noms = null;            // noms d'arrêts normalisés, pour les suggestions
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function injecterStyle() {
    if (el("style-itin")) return;
    var s = document.createElement("style");
    s.id = "style-itin";
    s.textContent = [
      // Deux vues dans le même onglet : la classe du panneau dit laquelle se voit.
      "#panel-lignes.it-on>.card:not(#it-carte),#panel-lignes.it-on>#lg-resume,#panel-lignes.it-on>#lg-sortie{display:none}",
      "#panel-lignes:not(.it-on)>#it-carte,#panel-lignes:not(.it-on)>#it-resultats,#panel-lignes:not(.it-on)>#it-limites{display:none}",
      ".it-modes{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}",
      ".it-mode{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--border-fort);",
      "  background:var(--surface);color:var(--text);font:inherit;font-size:14.5px;font-weight:550;cursor:pointer}",
      ".it-mode[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--surface)}",
      "#it-carte h2{margin-top:0}",
      "#it-carte .it-jour{margin:0 0 16px;font-size:14px;color:var(--text-2,var(--text))}",
      ".it-lieux{display:grid;gap:12px;grid-template-columns:1fr 44px 1fr;align-items:end}",
      ".it-quand{display:grid;gap:12px 16px;grid-template-columns:minmax(150px,1fr) minmax(130px,1fr) auto;align-items:end;margin-top:14px}",
      ".it-inv{width:44px;height:calc(1.68em + 26px);min-height:44px;border-radius:11px;border:1px solid var(--border-fort);",
      "  background:var(--surface);color:var(--accent);font:inherit;font-size:18px;cursor:pointer}",
      ".it-inv:hover,.it-mode:not([aria-pressed=true]):hover{background:var(--accent-soft);border-color:var(--accent)}",
      "#it-carte .btn{min-height:calc(1.68em + 26px);justify-content:center}",
      "#it-resultats{margin-top:22px}",
      "#it-resultats h2{margin:0 0 6px}",
      "#it-resultats h2:focus{outline:none}",
      ".it-note{margin:6px 0 0;font-size:14px;color:var(--text-2,var(--text))}",
      ".it-vide{margin:14px 0 0;padding:16px 18px;border-radius:var(--r-s);background:var(--warn-soft);",
      "  border:1px solid var(--border);border-left:3px solid var(--warn);font-size:15px}",
      ".it-vide .btn{margin-top:12px}",
      ".it-nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}",
      ".it-nav button{min-height:44px;padding:0 16px;border-radius:11px;border:1px solid var(--border-fort);",
      "  background:var(--surface);color:var(--accent);font:inherit;font-size:14px;font-weight:550;cursor:pointer}",
      ".it-nav button:hover{background:var(--accent-soft);border-color:var(--accent)}",
      ".it-props{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}",
      ".it-prop{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-s);box-shadow:var(--ombre-s);overflow:hidden}",
      ".it-prop.ouvert{border-color:var(--accent)}",
      ".it-tete{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;width:100%;min-height:44px;",
      "  padding:14px 18px;border:0;background:none;color:var(--text);font:inherit;text-align:left;cursor:pointer}",
      ".it-tete:hover{background:var(--accent-soft)}",
      ".it-tete:focus-visible{outline-offset:-3px}",
      ".it-h{font-size:17px;font-weight:650;font-variant-numeric:tabular-nums}",
      ".it-dur{font-size:17px;font-weight:650;color:var(--accent);white-space:nowrap;text-align:right}",
      ".it-lg{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
      ".it-meta{grid-column:1/-1;font-size:13.5px;color:var(--muted)}",
      ".it-voir{font-size:13px;color:var(--accent);text-align:right;white-space:nowrap}",
      // La pastille d'une ligne : texte du thème sur fond du thème, la couleur
      // de la ligne en liseré. Le blanc sur la couleur ne tenait pas le
      // contraste pour toutes les teintes de la palette.
      ".it-badge{display:inline-block;padding:1px 8px;border-radius:6px;border:1px solid var(--border-fort);",
      "  border-left:5px solid var(--c,var(--accent));background:var(--surface);color:var(--text);font-size:13px;font-weight:700;line-height:1.5}",
      ".it-fleche{color:var(--muted);font-size:13px}",
      ".it-etapes{list-style:none;margin:0;padding:6px 18px 16px;border-top:1px solid var(--border)}",
      ".it-etapes li{position:relative;padding:7px 0 7px 26px;font-size:14.5px;line-height:1.5;overflow-wrap:anywhere}",
      ".it-etapes li::before{content:'';position:absolute;left:5px;top:15px;width:9px;height:9px;border-radius:50%;",
      "  background:var(--surface);border:2px solid var(--muted)}",
      ".it-etapes li.monter::before{background:var(--c,var(--accent));border-color:var(--c,var(--accent))}",
      ".it-etapes li.fin::before{background:var(--ok);border-color:var(--ok)}",
      ".it-etapes li.pied,.it-etapes li.attente{color:var(--text-2,var(--text))}",
      ".it-etapes li.monter,.it-etapes li.fin{font-weight:600}",
      "#it-limites{margin-top:16px}",
      ".it-pt{color:#fff;border-radius:50%;width:26px;height:26px;line-height:22px;text-align:center;font-weight:700;",
      "  font-size:13px;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.45)}",
      "@media(max-width:640px){",
      "  .it-lieux{grid-template-columns:1fr 44px}",
      // Au téléphone : le départ sur toute la largeur, puis l'arrivée avec le
      // bouton d'inversion à sa droite.
      "  .it-lieux>div:first-child{grid-column:1/-1}",
      "  .it-lieux>div:last-child{order:2}.it-inv{order:3}",
      "  .it-quand{grid-template-columns:1fr 1fr}",
      "  .it-quand>div:last-child{grid-column:1/-1}",
      "  #it-carte .btn{width:100%}",
      "  .it-mode{flex:1 1 auto}",
      "  .it-tete{padding:14px}.it-etapes{padding:6px 14px 14px}}"
    ].join("");
    document.head.appendChild(s);
  }

  function dateLongue(iso) {
    var d = new Date(iso + "T12:00:00Z");
    return JOURS[d.getUTCDay()] + " " + (d.getUTCDate() === 1 ? "1er" : d.getUTCDate()) + " " + MOIS[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }
  function jourCourt() { return JOURS[new Date(window.LIGNES.meta.jour + "T12:00:00Z").getUTCDay()]; }

  // L'heure proposée : maintenant, arrondie aux cinq minutes suivantes. Elle
  // se lit sur le jour de référence de la base, pas sur aujourd'hui.
  function maintenant() {
    var d = new Date(), m = Math.ceil((d.getHours() * 60 + d.getMinutes()) / 5) * 5;
    if (m >= 1440) m = 1435;
    return (m < 600 ? "0" : "") + Math.floor(m / 60) + ":" + (m % 60 < 10 ? "0" : "") + (m % 60);
  }

  function construire() {
    var p = el(PANEL), carteDirecte = p.querySelector(".card"), meta = window.LIGNES.meta;
    var modes = document.createElement("div");
    modes.className = "it-modes";
    modes.setAttribute("role", "group");
    modes.setAttribute("aria-label", "Ce que vous cherchez");
    modes.innerHTML = '<button type="button" class="it-mode" data-mode="itin">Itinéraire avec correspondances</button>' +
      '<button type="button" class="it-mode" data-mode="direct">Lignes directes vers un lieu</button>';
    p.insertBefore(modes, carteDirecte);

    var c = document.createElement("div");
    c.className = "card";
    c.id = "it-carte";
    c.innerHTML = '<h2 id="it-h2">Un itinéraire, d\'un lieu à un autre</h2>' +
      '<p class="it-jour">Les horaires sont ceux du <strong>' + dateLongue(meta.jour) + "</strong>, le seul jour que contient la base du site : " +
      "l'heure se lit sur ce " + jourCourt() + " de référence, pas sur aujourd'hui, et rien n'est en temps réel.</p>" +
      '<form id="it-form" aria-labelledby="it-h2"><div class="it-lieux">' +
      '<div><label for="it-de">Départ : arrêt, commune ou adresse</label>' +
      '<input type="text" id="it-de" list="it-liste-de" autocomplete="off" placeholder="Ex : Mersch, Gare"><datalist id="it-liste-de"></datalist></div>' +
      '<button type="button" class="it-inv" id="it-inv" aria-label="Inverser le départ et l\'arrivée" title="Inverser le départ et l\'arrivée"><span aria-hidden="true">⇄</span></button>' +
      '<div><label for="it-a">Arrivée : arrêt, commune ou adresse</label>' +
      '<input type="text" id="it-a" list="it-liste-a" autocomplete="off" placeholder="Ex : Kirchberg, Coque"><datalist id="it-liste-a"></datalist></div>' +
      '</div><div class="it-quand">' +
      '<div><label for="it-sens">Quand</label><select id="it-sens"><option value="dep">Partir à</option><option value="arr">Arriver avant</option></select></div>' +
      '<div><label for="it-heure">Heure, le ' + jourCourt() + " de référence</label>" +
      '<input type="time" id="it-heure" value="' + maintenant() + '"></div>' +
      '<div><button class="btn" type="submit" id="it-chercher">Chercher l\'itinéraire</button></div>' +
      "</div></form>" +
      '<p class="hint" style="margin:12px 0 0">Un arrêt ou une commune se reconnaît dans la page. Une adresse est située par le géoportail ' +
      "luxembourgeois, comme dans la vue des lignes directes ; elle n'est envoyée à aucun serveur du guide et n'est pas gardée.</p>";
    p.insertBefore(c, carteDirecte);

    var r = document.createElement("div");
    r.id = "it-resultats";
    p.insertBefore(r, el("lignes-map"));

    var l = document.createElement("p");
    l.className = "hint";
    l.id = "it-limites";
    l.textContent = limites();
    var apresCarte = el("lg-sortie");
    p.insertBefore(l, apresCarte ? apresCarte.nextSibling : null);

    modes.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".it-mode") : null;
      if (b) choisirMode(b.getAttribute("data-mode"));
    });
    el("it-form").addEventListener("submit", function (e) { e.preventDefault(); lancer(true); });
    el("it-inv").addEventListener("click", function () {
      var x = el("it-de").value; el("it-de").value = el("it-a").value; el("it-a").value = x;
    });
    ["it-de", "it-a"].forEach(function (id) {
      el(id).addEventListener("input", function () { suggerer(el(id)); });
      // Les communes viennent de la base des temps de trajet (80 Ko) : on ne
      // la demande que si l'on s'apprête à écrire un lieu.
      el(id).addEventListener("focus", function () { if (window.TRAJET) window.TRAJET.charger(function () {}); }, { once: true });
    });
    r.addEventListener("click", surClic);
  }

  // Les limites, écrites sous la carte tant que la vue itinéraire est ouverte.
  function limites() {
    var meta = window.LIGNES.meta, R = REGLES, fin = /(\d{4})(\d\d)(\d\d)\D+(\d{4})(\d\d)(\d\d)/.exec(meta.source || "");
    var t = "Ce que cet itinéraire ne dit pas. Il est calculé par le site sur un seul jour d'horaires, le " + dateLongue(meta.jour) +
      (fin ? ", pris dans le fichier officiel valable du " + (+fin[3]) + " " + MOIS[+fin[2] - 1] + (fin[1] !== fin[4] ? " " + fin[1] : "") + " au " + (+fin[6]) + " " + MOIS[+fin[5] - 1] + " " + fin[4] : "") +
      " : ni samedi, ni dimanche, ni jour férié, ni vacances scolaires. Il ne connaît ni les retards, ni les travaux, ni une correspondance manquée. ";
    if (!M.trainsAuNord || !M.trainsALEst) {
      t += "Ce jour-là, aucun train ne roule dans ces horaires " + (!M.trainsAuNord ? "au nord d'Ettelbruck" : "") +
        (!M.trainsAuNord && !M.trainsALEst ? " ni " : "") + (!M.trainsALEst ? "vers Wasserbillig" : "") +
        " : des bus les remplacent, et les trajets du nord et de l'est en dépendent. ";
    }
    if (meta.scolaires_ecartees) t += "Les lignes scolaires réservées aux élèves (" + meta.scolaires_ecartees + ") ne sont pas proposées. ";
    // L'écart est mesuré par _outils/lignes.py et écrit dans la base. Sans lui,
    // la base n'a qu'un jeu de temps par suite d'arrêts, et on le dit.
    t += (meta.tolerance ? "Les heures d'arrivée sont celles du fichier officiel, à " + (meta.tolerance > 60 ? Math.ceil(meta.tolerance / 60) + " minutes" : "une minute") + " près. " +
        "Une halte de moins d'une minute n'est pas comptée : l'heure pour monter est alors celle où le véhicule arrive. "
      : "La base range les courses par suite d'arrêts avec un seul jeu de temps de parcours : une heure de passage peut s'écarter un peu de l'horaire officiel. ") +
      "Certains bus transfrontaliers ne font que déposer, ou que prendre, à quelques arrêts du pays : la base ne le sait pas. " +
      "La marche est comptée à vol d'oiseau, à " + R.marche_m_min + " m par minute : " + R.rayon_bout_m + " m au plus à chaque bout, " +
      R.rayon_corr_m + " m au plus entre deux véhicules, " + Math.round(R.marge_corr_s / 60) + " minutes de battement avant de remonter, " +
      (R.courses_max - 1) + " correspondances au plus. Le premier trajet proposé est celui qui arrive le plus tôt ; la marche n'est pas réduite au prix d'une arrivée plus tardive. " +
      "Quand aucun trajet n'est trouvé, aucun temps n'est estimé. Pour un trajet précis, un jour précis, mobiliteit.lu fait foi.";
    return t;
  }

  function choisirMode(m) {
    mode = m === "direct" ? "direct" : "itin";
    var p = el(PANEL);
    p.classList.toggle("it-on", mode === "itin");
    Array.prototype.forEach.call(p.querySelectorAll(".it-mode"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode));
    });
    LG.vueDirecte(mode === "direct");
    if (mode === "itin") coucheItin.addTo(LG.carte); else LG.carte.removeLayer(coucheItin);
    setTimeout(function () { LG.carte.invalidateSize(); }, 60);
  }

  // ---------- Suggestions ----------
  // Une liste native (datalist), remplie à la frappe avec huit noms au plus :
  // le clavier et le lecteur d'écran la connaissent déjà.
  function suggerer(champ) {
    var q = LG.norm(champ.value), liste = el(champ.getAttribute("list")), o = [];
    if (!noms) {
      noms = Object.keys(window.LIGNES.stops).map(function (id) {
        var s = window.LIGNES.stops[id];
        return { n: " " + LG.norm(s[0]), t: s[0], pays: s[3] };
      });
    }
    if (q.length >= 2) {
      var mots = q.split(" ");
      LG.logements().forEach(function (a) {
        if (a.nom && LG.norm(a.nom).indexOf(q) >= 0) o.push(a.nom);
      });
      if (window.TRAJETS) {
        window.TRAJETS.communes.forEach(function (c) { if (o.length < 5 && LG.norm(c).indexOf(q) === 0) o.push(c); });
      }
      // D'abord les arrêts dont un mot commence par la saisie, ceux du pays en tête.
      var a1 = [], a2 = [];
      for (var n = 0; n < noms.length && a1.length < 8; n++) {
        var x = noms[n];
        if (!mots.every(function (m) { return x.n.indexOf(" " + m) >= 0; })) continue;
        (x.pays ? a1 : a2).push(x.t);
      }
      o = o.concat(a1, a2).slice(0, 8);
    }
    liste.innerHTML = o.map(function (t) { return '<option value="' + esc(t) + '"></option>'; }).join("");
  }

  // ---------- Reconnaître un lieu ----------
  // Dans l'ordre : un logement gardé dans « Comparer des logements », des
  // coordonnées, un arrêt, une commune (son arrêt le mieux desservi, celui que
  // retient _outils/trajets.js), enfin une adresse par le géocodeur.
  function arretParNom(nom) {
    var S = window.LIGNES.stops;
    for (var id in S) if (S[id][0] === nom) return { ll: [S[id][1], S[id][2]], id: id };
    return null;
  }
  function resoudre(q, cb) {
    var nq = LG.norm(q), n, lg = LG.logements();
    for (n = 0; n < lg.length; n++) {
      if (lg[n].nom && LG.norm(lg[n].nom) === nq) { cb({ ll: [lg[n].lat, lg[n].lon], label: lg[n].nom, court: lg[n].nom, genre: "logement" }); return; }
    }
    var co = /^\s*(-?\d+(?:[.,]\d+)?)\s*[,;]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(q);
    if (co) {
      var la = +co[1].replace(",", "."), lo = +co[2].replace(",", ".");
      if (la > 48 && la < 51 && lo > 4 && lo < 8) { cb({ ll: [la, lo], label: la.toFixed(4) + ", " + lo.toFixed(4), court: "ce point", genre: "point" }); return; }
    }
    var st = LG.arretExact(q);
    if (st) { cb({ ll: st.ll, label: st.n, court: "l'arrêt " + st.n, genre: "arret", arret: st.id }); return; }
    function commune() {
      var T = window.TRAJETS;
      if (!T) return false;
      for (var k = 0; k < T.communes.length; k++) {
        if (LG.norm(T.communes[k]) !== nq || !T.poles[k]) continue;
        var a = arretParNom(T.poles[k]);
        if (!a) return false;
        cb({ ll: a.ll, label: T.communes[k], court: "l'arrêt " + T.poles[k], genre: "commune", pole: T.poles[k], arret: a.id });
        return true;
      }
      return false;
    }
    function adresse() {
      LG.geocoder(q).then(function (b) {
        cb({ ll: b.ll, label: b.label, court: b.label, genre: b.stop ? "arret" : "adresse", arret: b.stop });
      }).catch(function () { cb(null); });
    }
    if (window.TRAJETS) { if (!commune()) adresse(); }
    else if (window.TRAJET) window.TRAJET.charger(function () { if (!commune()) adresse(); });
    else adresse();
  }

  // ---------- Recherche ----------
  function lireHeure() {
    var m = /^(\d{1,2}):(\d{2})/.exec(el("it-heure").value || "");
    return m ? (+m[1]) * 3600 + (+m[2]) * 60 : null;
  }
  function ecrireMessage(html) { el("it-resultats").innerHTML = html; }

  // parGeste : la recherche vient d'un clic ou de la touche Entrée ; le
  // résultat est alors amené à l'écran et annoncé.
  function lancer(parGeste) {
    var de = el("it-de").value.trim(), a = el("it-a").value.trim(), t = lireHeure();
    if (!de || !a) { vide("Indiquez un lieu de départ et un lieu d'arrivée.", parGeste); return; }
    if (t === null) { vide("Indiquez une heure, par exemple 07:30.", parGeste); return; }
    ecrireMessage('<p class="it-note">Recherche…</p>');
    resoudre(de, function (A) {
      if (!A) { vide("Le lieu de départ « " + de + " » n'a pas été trouvé. Choisissez un arrêt dans la liste proposée, ou écrivez une adresse plus complète.", parGeste); return; }
      resoudre(a, function (B) {
        if (!B) { vide("Le lieu d'arrivée « " + a + " » n'a pas été trouvé. Choisissez un arrêt dans la liste proposée, ou écrivez une adresse plus complète.", parGeste); return; }
        etat = { de: A, a: B, qde: de, qa: a, sens: el("it-sens").value, t: t, vue: null, parGeste: parGeste };
        // Le calcul passe après l'affichage de « Recherche… » : la page reste vive.
        setTimeout(function () { calculer(etat.sens === "arr" ? "avant" : "apres", t); }, 0);
      });
    });
  }

  function vide(txt, parGeste, bouton) {
    // Avec un bouton (voir le dernier trajet), les lieux restent connus.
    etat = etat && bouton ? etat : null;
    if (etat) etat.vue = null;
    coucheItin.clearLayers();
    ecrireMessage('<div class="it-vide" role="status">' + esc(txt) + (bouton || "") + "</div>");
    if (parGeste && window.annoncer) window.annoncer(txt, el(PANEL));
  }

  // genre : "apres" (partir à t), "avant" (arriver au plus tard à t),
  // "tot" (partir avant t), "tard" (comme "apres", depuis le bouton Plus tard),
  // "dernier" (le dernier trajet de la journée).
  function calculer(genre, t, arrMax) {
    var E = etat, R = REGLES;
    var acces = M.bout(E.de.ll), sortie = M.bout(E.a.ll);
    var ecart = hav(E.de.ll[0], E.de.ll[1], E.a.ll[0], E.a.ll[1]);
    if (ecart < 5) { vide("Le départ et l'arrivée sont le même lieu : il n'y a pas de trajet à chercher.", E.parGeste); return; }
    var loin = !acces.length ? E.de : !sortie.length ? E.a : null;
    if (loin) {
      var pp = M.plusProche(loin.ll);
      vide((loin === E.de ? "Le départ" : "L'arrivée") + ", " + loin.label + ", est à plus de " + R.rayon_bout_m + " m de tout arrêt : le plus proche, " +
        M.nom(pp.s) + ", est à " + metres(pp.d) + ". Aucun itinéraire n'est calculé depuis si loin, et aucun temps n'est estimé.", E.parGeste);
      return;
    }
    var t0 = window.performance ? window.performance.now() : 0, l;
    if (genre === "avant") l = M.avant(acces, sortie, t, 4);
    else if (genre === "tot") l = M.plusTot(acces, sortie, t, 4, arrMax);
    else if (genre === "dernier") l = M.dernier(acces, sortie);
    else l = M.apres(acces, sortie, t, 4);
    E.ms = window.performance ? window.performance.now() - t0 : 0;
    api.derniereDuree = E.ms;
    if (!l.length) { rien(genre, t, acces, sortie, ecart); return; }
    E.vue = { genre: genre, t: t, liste: l };
    rendre(ecart);
  }

  // Aucun trajet : dire lequel des deux manque, l'heure ou la liaison.
  function rien(genre, t, acces, sortie, ecart) {
    var E = etat, R = REGLES, regles = " avec " + (R.courses_max - 1) + " correspondances au plus et " + R.rayon_corr_m + " m de marche au plus entre deux véhicules";
    var pied = ecart <= R.rayon_bout_m ? " Ces deux lieux sont à " + metres(ecart) + " l'un de l'autre à vol d'oiseau, soit " +
      Math.ceil(ecart / R.marche_m_min) + " min de marche environ." : "";
    var txt, bouton = "";
    if (genre === "apres") {
      var d = M.dernier(acces, sortie);
      if (d.length) {
        txt = "Aucun trajet ne part à " + heure(t) + " ou après, ce " + jourCourt() + "-là, de " + E.de.label + " à " + E.a.label +
          ". Le dernier de la journée part à " + heure(d[0].dep) + " et arrive à " + heure(d[0].arr, true) + ".";
        bouton = '<br><button type="button" class="btn ghost petit" data-it="dernier">Voir le dernier trajet de la journée</button>';
      }
    } else if (genre === "avant") {
      var p = M.apres(acces, sortie, 0, 1);
      if (p.length) {
        txt = "Aucun trajet n'arrive avant " + heure(t) + ", ce " + jourCourt() + "-là, de " + E.de.label + " à " + E.a.label +
          ". Le premier de la journée part à " + heure(p[0].dep) + " et arrive à " + heure(p[0].arr, true) + ".";
        bouton = '<br><button type="button" class="btn ghost petit" data-it="premier">Voir le premier trajet de la journée</button>';
      }
    } else if (E.vue) {
      // Plus tôt ou plus tard sans résultat : les trajets déjà affichés
      // restent à l'écran, on ne dit que le constat.
      noter(genre === "tot" ? "Aucun trajet ne part plus tôt ce " + jourCourt() + "-là : vous voyez le premier de la journée."
        : "Aucun trajet ne part plus tard ce " + jourCourt() + "-là : vous voyez le dernier de la journée.");
      return;
    }
    if (!txt) {
      txt = "Aucun trajet en transport public n'a été trouvé de " + E.de.label + " à " + E.a.label + " dans les horaires de ce " + jourCourt() +
        "," + regles + ". Cela ne veut pas dire qu'aucune liaison n'existe, et aucun temps n'est estimé.";
    }
    vide(txt + pied, E.parGeste, bouton || " ");
  }
  function noter(txt) {
    var z = el("it-constat");
    if (z) z.textContent = txt;
    if (window.annoncer) window.annoncer(txt, el(PANEL));
  }

  function corrTexte(c) { return c === 0 ? "sans correspondance" : c + " correspondance" + (c > 1 ? "s" : ""); }
  function badge(l) { return '<span class="it-badge" style="--c:' + LG.couleur(l) + '">' + esc(l) + "</span>"; }

  function lien() {
    var E = etat, hh = Math.floor(E.t / 3600), mm = Math.floor(E.t % 3600 / 60);
    return "#lignes/de/" + encodeURIComponent(E.qde) + "/a/" + encodeURIComponent(E.qa) + "/" + (E.sens === "arr" ? "avant" : "h") + "/" +
      (hh < 10 ? "0" : "") + hh + (mm < 10 ? "0" : "") + mm;
  }

  function precision(x, role) {
    if (x.genre === "commune") return role + " : " + x.label + " est comptée depuis son arrêt le mieux desservi, " + x.pole + ". ";
    if (x.genre === "adresse") return role + " : " + x.label + ". ";
    if (x.genre === "logement") return role + " : votre logement « " + x.label + " ». ";
    return "";
  }

  function rendre(ecart) {
    var E = etat, v = E.vue, l = v.liste, R = REGLES;
    var titre = "De " + E.de.label + " à " + E.a.label;
    var sous = v.genre === "avant" ? "Arrivée au plus tard à " + heure(v.t) + ", du départ le plus tardif au plus matinal"
      : v.genre === "tot" ? "Départs avant " + heure(v.t) + ", du plus tardif au plus matinal"
      : v.genre === "dernier" ? "Le dernier trajet de la journée"
      : "Départ à " + heure(v.t) + " ou après, par heure d'arrivée";
    var h = '<h2 tabindex="-1" id="it-titre">' + esc(titre) + "</h2>" +
      '<p class="it-note"><strong>' + sous + "</strong>, le " + dateLongue(window.LIGNES.meta.jour) + ", jour de référence des horaires. " +
      esc(precision(E.de, "Départ") + precision(E.a, "Arrivée")) +
      (ecart <= R.rayon_bout_m ? "Ces deux lieux sont à " + metres(ecart) + " l'un de l'autre à vol d'oiseau, soit " + Math.ceil(ecart / R.marche_m_min) + " min de marche environ." : "") + "</p>" +
      '<div class="it-nav"><button type="button" data-it="tot">Plus tôt</button><button type="button" data-it="tard">Plus tard</button>' +
      '<button type="button" data-it="lien">Copier le lien de cette recherche</button></div>' +
      '<p class="it-note" id="it-constat" role="status"></p><ol class="it-props">';
    l.forEach(function (j, n) {
      var d0 = minute(j.dep), a0 = minute(j.arr, true);
      h += '<li class="it-prop' + (n === 0 ? " ouvert" : "") + '"><button type="button" class="it-tete" data-prop="' + n + '" aria-expanded="' + (n === 0) +
        '" aria-controls="it-d-' + n + '"><span class="it-h">' + heureMin(d0) + ' <span aria-hidden="true">→</span><span class="annonce-sr"> à </span> ' + heureMin(a0) + "</span>" +
        '<span class="it-dur">' + duree(a0 - d0) + "</span>" +
        '<span class="it-lg">' + j.legs.map(function (x) { return badge(x.p.ligne); }).join('<span class="it-fleche" aria-hidden="true">›</span>') + "</span>" +
        '<span class="it-voir" aria-hidden="true">' + (n === 0 ? "Étapes ci-dessous" : "Voir les étapes") + "</span>" +
        '<span class="it-meta">' + corrTexte(j.corr) + ", " + metres(j.marche) + " à pied en tout</span></button>" +
        '<ol class="it-etapes" id="it-d-' + n + '"' + (n === 0 ? "" : " hidden") + ">" +
        etapes(M, j, E.de, E.a).map(function (e) {
          return '<li class="' + e.k + '"' + (e.l ? ' style="--c:' + LG.couleur(e.l) + '"' : "") + ">" + esc(e.t) + "</li>";
        }).join("") + "</ol></li>";
    });
    h += "</ol>";
    ecrireMessage(h);
    tracer(l[0]);
    // L'adresse de la page suit la recherche, pour qu'on puisse la partager
    // telle quelle ; elle ne crée pas d'entrée dans l'historique.
    try { if (!el(PANEL).hidden) { history.replaceState(null, "", lien()); lienLu = window.location.hash; } } catch (e) { /* file:// */ }
    var best = l[0];
    if (E.parGeste) {
      if (window.annoncer) {
        window.annoncer(l.length + " proposition" + (l.length > 1 ? "s" : "") + ". La première part à " + heure(best.dep) + " et arrive à " +
          heure(best.arr, true) + ", " + duree(minute(best.arr, true) - minute(best.dep)) + ".", el(PANEL));
      }
      el("it-resultats").scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }

  function surClic(e) {
    var b = e.target.closest ? e.target.closest("button") : null;
    if (!b || !etat) return;
    var quoi = b.getAttribute("data-it"), v = etat.vue;
    etat.parGeste = true;
    if (b.hasAttribute("data-prop")) { ouvrirProp(+b.getAttribute("data-prop")); return; }
    if (quoi === "dernier") { calculer("dernier", 0); return; }
    if (quoi === "premier") { calculer("apres", 0); return; }
    if (!v) return;
    if (quoi === "tot") {
      var tot = v.liste.slice().sort(function (x, y) { return x.dep - y.dep || x.arr - y.arr; })[0];
      calculer("tot", tot.dep, tot.arr - 1);
    } else if (quoi === "tard") {
      calculer("tard", Math.max.apply(null, v.liste.map(function (j) { return j.dep; })) + 60);
    } else if (quoi === "lien") {
      copier(window.location.href.split("#")[0] + lien(), b);
    }
  }

  function ouvrirProp(n) {
    var z = el("it-resultats"), tetes = z.querySelectorAll(".it-tete");
    Array.prototype.forEach.call(tetes, function (t, k) {
      var d = el("it-d-" + k), on = k === n && t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(on));
      d.hidden = !on;
      t.parentNode.classList.toggle("ouvert", on);
      t.querySelector(".it-voir").textContent = on ? "Étapes ci-dessous" : "Voir les étapes";
      if (on) tracer(etat.vue.liste[k]);
    });
  }

  function copier(url, b) {
    function dit(ok) {
      var txt = ok ? "Lien copié." : "Le lien n'a pas pu être copié : " + url;
      noter(txt);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { dit(true); }, function () { dit(false); });
      return;
    }
    // Sans l'interface du presse-papiers : un champ provisoire et la commande d'avant.
    var c = document.createElement("textarea"), ok = false;
    c.value = url; c.setAttribute("readonly", ""); c.style.position = "fixed"; c.style.opacity = "0";
    document.body.appendChild(c); c.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(c);
    if (b && b.focus) b.focus();
    dit(ok);
  }

  // ---------- Carte ----------
  function point(ll, lettre, fond, titre) {
    return window.L.marker(ll, {
      icon: window.L.divIcon({ className: "", html: '<div class="it-pt" style="background:' + fond + '">' + lettre + "</div>", iconSize: [26, 26], iconAnchor: [13, 13] }),
      keyboard: false, zIndexOffset: 600
    }).bindTooltip(esc(titre));
  }
  function tracer(j) {
    var L = window.L, E = etat, cadre = [E.de.ll, E.a.ll];
    coucheItin.clearLayers();
    function aPied(a, b) {
      L.polyline([a, b], { color: "#5b6472", weight: 4, opacity: .9, dashArray: "2 8", lineCap: "round" }).addTo(coucheItin);
    }
    function ll(s) { return [M.lat[s], M.lon[s]]; }
    var ici = E.de.ll;
    j.legs.forEach(function (l) {
      var m = ll(l.p.s[l.de]), d = ll(l.p.s[l.a]);
      aPied(ici, m);
      L.polyline(LG.segment(l.p.pi, l.de, l.a), { color: LG.couleur(l.p.ligne), weight: 6, opacity: .85 }).addTo(coucheItin)
        .bindTooltip("Ligne " + esc(l.p.ligne) + " direction " + esc(l.p.vers));
      [[m, l.p.s[l.de], heure(l.dep)], [d, l.p.s[l.a], heure(l.arr, true)]].forEach(function (x) {
        L.circleMarker(x[0], { radius: 6, color: LG.couleur(l.p.ligne), weight: 3, fillColor: "#fff", fillOpacity: 1 })
          .addTo(coucheItin).bindTooltip(esc(M.nom(x[1])) + " · " + x[2]);
        cadre.push(x[0]);
      });
      ici = d;
    });
    aPied(ici, E.a.ll);
    point(E.de.ll, "D", "#1d4ed8", "Départ : " + E.de.label).addTo(coucheItin);
    point(E.a.ll, "A", "#0e7a5f", "Arrivée : " + E.a.label).addTo(coucheItin);
    if (!el(PANEL).hidden) LG.carte.fitBounds(L.latLngBounds(cadre).pad(.12));
  }

  // ---------- Lien direct ----------
  //   #lignes/de/<départ>/a/<arrivée>            maintenant
  //   #lignes/de/<départ>/a/<arrivée>/h/0742     partir à 7 h 42
  //   #lignes/de/<départ>/a/<arrivée>/avant/0830 arriver avant 8 h 30
  var RE_LIEN = /^#lignes\/de\/([^\/]+)\/a\/([^\/]+)(?:\/(h|avant)\/(\d{2})(\d{2}))?\/?$/;
  var lienLu = null;
  function lireLien() {
    var m = RE_LIEN.exec(window.location.hash || "");
    if (!m) return false;
    var p = el(PANEL), h = window.location.hash;
    // ui.js ne connaît pas cette adresse et ouvre l'accueil : on ouvre
    // l'onglet par son bouton. L'adresse passe un instant à « #lignes » pour
    // que ui.js n'ajoute pas d'entrée à l'historique, puis revient.
    if (p && p.hidden) {
      var b = document.querySelector('#tabs [data-panel="lignes"]');
      try { history.replaceState(null, "", "#lignes"); } catch (e) { /* file:// */ }
      if (b) b.click();
      try { history.replaceState(null, "", h); } catch (e2) { /* file:// */ }
    }
    if (!pret || lienLu === h) return true;
    lienLu = h;
    var de, a;
    try { de = decodeURIComponent(m[1]); a = decodeURIComponent(m[2]); } catch (e3) { return true; }
    if (mode !== "itin") choisirMode("itin");
    el("it-de").value = de; el("it-a").value = a;
    el("it-sens").value = m[3] === "avant" ? "arr" : "dep";
    if (m[4] && +m[4] < 24 && +m[5] < 60) el("it-heure").value = m[4] + ":" + m[5];
    lancer(false);
    return true;
  }

  api.demarrer = function (outils) {
    if (pret) return;
    LG = outils;
    M = moteur(window.LIGNES);
    api.M = M;
    injecterStyle();
    coucheItin = window.L.layerGroup();
    construire();
    pret = true;
    choisirMode("itin");
    lireLien();
  };
  // Appelé par app/lignes.js à chaque retour sur l'onglet.
  api.retour = function () { if (pret) lireLien(); };
  window.ITINERAIRE = api;

  window.addEventListener("hashchange", function () { setTimeout(lireLien, 0); });
  // Au chargement : ui.js a déjà lu l'adresse et ouvert l'accueil.
  setTimeout(lireLien, 0);
})();
