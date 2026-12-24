// Onglet Lignes : toutes les lignes de transport qui arrivent à une adresse.
//
// Module autonome. Il n'utilise rien de ui.js et n'y touche pas : il injecte son
// propre style, charge Leaflet et sa base de lignes à la demande, et se réveille
// quand son panneau cesse d'être caché. Seule dépendance dans le reste du site :
// la présence de "lignes" dans PANNEAUX, et le bouton d'onglet dans index.html.
//
// Données : lignes/lignes_kb.js, construit depuis le GTFS national par
// _outils/lignes.py. Aucune donnée personnelle, ici comme ailleurs.

(function () {
  "use strict";

  var PANEL = "panel-lignes";
  var KB = "lignes/lignes_kb.js?v=3";
  var LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  var LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

  var demarre = false, map = null, cur = null, masquees = {};
  var couchesLignes = {}, coucheArrets = null, coucheDest = null, coucheLog = null;
  var arrivees = {};
  // Vrai quand l'onglet montre un itinéraire (app/itineraire.js) : les calques
  // de la vue des lignes directes quittent alors la carte, qui est partagée.
  var horsDirect = false;

  // Les logements déjà saisis dans l'onglet « Comparer des logements » sont
  // relus ici, tels quels, depuis le navigateur. Aucune saisie en double : la
  // question « ce logement est-il sur une ligne directe » se pose sur les mêmes
  // adresses que la comparaison écoles et commerces.
  var CLE_LOGEMENTS = "luxguide.carte.v1";
  var RAYON_LOGEMENT = 800;
  var logements = [];

  function lireLogements() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE_LOGEMENTS) || "null");
      logements = ((d && d.adresses) || []).filter(function (a) {
        return typeof a.lat === "number" && typeof a.lon === "number";
      });
    } catch (e) { logements = []; }
  }

  // ---------- style ----------

  function injecterStyle() {
    if (document.getElementById("style-lignes")) return;
    var s = document.createElement("style");
    s.id = "style-lignes";
    s.textContent = [
      "#lignes-map{position:relative;height:min(62vh,520px);border-radius:var(--r-m,14px);overflow:hidden;",
      "  border:1px solid var(--border,#dfe3ea);margin-top:20px;background:var(--surface,#fff)}",
      ".lg-badge{display:inline-block;min-width:36px;text-align:center;font-weight:700;",
      "  padding:2px 7px;border-radius:6px;color:#fff;font-size:12.5px;line-height:1.35}",
      ".lg-legende{display:flex;flex-wrap:wrap;gap:14px;margin:16px 0 4px;font-size:13px}",
      ".lg-legende span{display:inline-flex;align-items:center;gap:6px;color:var(--muted,#5b6472)}",
      ".lg-legende i{width:13px;height:13px;border-radius:50%;display:inline-block}",
      ".lg-tbl{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}",
      ".lg-tbl th{font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;",
      "  color:var(--muted,#5b6472);font-weight:600;text-align:left;padding:8px 8px;white-space:nowrap}",
      ".lg-tbl td{padding:8px 8px;border-top:1px solid var(--border,#dfe3ea);vertical-align:top}",
      ".lg-tbl td.n,.lg-tbl th.n{text-align:right;white-space:nowrap}",
      ".lg-tbl tbody tr{cursor:pointer}",
      ".lg-tbl tbody tr:hover{background:var(--accent-soft,#eef3fb)}",
      ".lg-pin{color:#fff;border-radius:6px;width:24px;height:24px;line-height:24px;text-align:center;",
      "  font-weight:700;font-size:13px;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.4)}",
      "#lignes-map.plein{position:fixed;inset:0;width:100vw;height:100vh;max-height:none;",
      "  z-index:4000;border-radius:0;border:0;margin:0}",
      ".lg-btn{position:absolute;top:10px;right:10px;z-index:700;border:1px solid var(--border,#dfe3ea);",
      "  background:var(--surface,#fff);color:var(--text,#0b0f16);border-radius:9px;padding:7px 11px;",
      "  font:600 13px/1 inherit;cursor:pointer;box-shadow:0 1px 4px rgba(11,15,22,.14)}",
      ".lg-btn:hover{background:var(--accent-soft,#eef3fb)}",
      ".lg-filtre{width:100%;margin:10px 0 2px}",
      ".lg-scroll{max-height:380px;overflow:auto;margin-top:4px}",
      ".lg-large{overflow-x:auto}",
      ".lg-resume{margin:18px 0 0;padding:14px 16px;border-radius:var(--r-m,14px);",
      "  background:var(--accent-soft,#eef3fb);font-size:14.5px}",
      "#lg-resume>p{margin:18px 0 0}",
      "#lg-resume+#lignes-map{margin-top:12px}",
      ".lg-arr{font:inherit;color:var(--accent,#1d4ed8);background:none;border:0;padding:0;cursor:pointer;",
      "  text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}",
      ".lg-arr:hover{text-decoration-style:solid}",
      ".lg-epingle{filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}",
      // Le fond suit le theme comme le texte : sur le blanc de Leaflet, le
      // texte clair du theme sombre ne se lisait pas.
      ".leaflet-tooltip.lg-etq{font-size:12.5px;line-height:1.5;padding:4px 8px;border:1px solid #0e7a5f;",
      "  background:var(--surface,#fff);color:var(--text,#0b0f16);box-shadow:0 1px 4px rgba(11,15,22,.2)}",
      ".leaflet-tooltip.lg-etq::before{display:none}",
      ".leaflet-tooltip.lg-etq .lg-badge{font-size:11px;min-width:0;padding:0 5px}",
      ".lg-curseurs{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin-top:14px}",
      ".lg-curseurs output{font-weight:600;color:var(--accent,#1d4ed8)}",
      ".lg-curseurs input[type=range]{width:100%}",
      ".lg-aide{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;",
      "  background:rgba(11,15,22,.42);color:#fff;font-size:15px;font-weight:600;z-index:600;",
      "  opacity:0;pointer-events:none;transition:opacity .18s;border-radius:var(--r-m,14px)}",
      ".lg-aide.on{opacity:1}",
      "@media(max-width:760px){#lignes-map{height:min(52vh,380px)}}",
      // Le temps de trajet garde la couleur de sa tranche, celle des points
      // de la carte. En sombre elle s'eclaircit : le rouge fonce des trajets
      // de plus de 45 minutes tombait a 2 de contraste sur le fond.
      ".lg-t{color:var(--c);font-weight:700}",
      ":root[data-theme=dark] .lg-t{color:color-mix(in srgb,var(--c) 55%,#fff)}",
      "@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .lg-t{",
      "  color:color-mix(in srgb,var(--c) 55%,#fff)}}",
      // Au doigt, 44 px pour le bouton de la carte et les curseurs, et une
      // case a cocher que l'on ne rate pas dans le tableau des lignes.
      "@media(pointer:coarse),(max-width:760px){",
      "  .lg-btn{min-height:44px;padding:0 14px;display:inline-flex;align-items:center}",
      "  .lg-curseurs input[type=range]{min-height:44px}",
      "  .lg-tbl input[type=checkbox]{width:24px;height:24px;margin:8px 4px 8px 0}",
      "  .lg-filtre{min-height:44px}}"
    ].join("");
    document.head.appendChild(s);
  }

  // ---------- chargements paresseux ----------

  function charger(url, type, cb) {
    var n;
    if (type === "css") {
      n = document.createElement("link"); n.rel = "stylesheet"; n.href = url;
      document.head.appendChild(n); return cb && cb();
    }
    n = document.createElement("script"); n.src = url;
    n.onload = function () { cb && cb(); };
    n.onerror = function () { message("Ressource indisponible : " + url + ". Cet onglet demande un accès réseau."); };
    document.head.appendChild(n);
  }

  function chargerTout(cb) {
    var reste = 0, fini = function () { if (--reste === 0) cb(); };
    if (!window.L) { reste += 1; charger(LEAFLET_CSS, "css"); charger(LEAFLET_JS, "js", fini); }
    if (!window.LIGNES) { reste += 1; charger(KB, "js", fini); }
    if (reste === 0) cb();
  }

  // Les messages s'écrivent au-dessus de la carte, là où l'on regarde après
  // avoir cliqué : sous la carte, une adresse introuvable ne se voyait pas.
  function message(txt) {
    var k = document.getElementById("lg-resume");
    if (k) k.innerHTML = '<p class="muted">' + esc(txt) + "</p>";
  }

  // ---------- utilitaires ----------

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function hav(a, b) {
    var R = 6371000, la1 = a[0] * Math.PI / 180, la2 = b[0] * Math.PI / 180;
    var dl = (b[1] - a[1]) * Math.PI / 180, dp = la2 - la1;
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(la1) * Math.cos(la2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var PAL = ["#1d4ed8", "#c0392b", "#0e7a5f", "#c2740b", "#6d28d9", "#b8206a", "#0e7490",
             "#4d7c0f", "#c2410c", "#4338ca", "#0f766e", "#991b1b", "#1e40af", "#7e22ce"];
  var couleurs = {};
  function couleur(l) {
    if (!couleurs[l]) couleurs[l] = PAL[Object.keys(couleurs).length % PAL.length];
    return couleurs[l];
  }
  function bande(min) { return min <= 15 ? "#0e7a5f" : min <= 30 ? "#c2740b" : min <= 45 ? "#c2410c" : "#991b1b"; }
  function badge(l) { return '<span class="lg-badge" style="background:' + couleur(l) + '">' + esc(l) + "</span>"; }

  // Tracés : polyline encodée à 5 décimales, comme Google.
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
  var cacheTrace = {};
  function trace(pi) {
    if (!cacheTrace[pi]) {
      var p = window.LIGNES.patterns[pi];
      cacheTrace[pi] = p[6] ? decoder(p[6]) : p[3].map(function (id) {
        var s = window.LIGNES.stops[id]; return [s[1], s[2]];
      });
    }
    return cacheTrace[pi];
  }
  function segment(pi, i, j) {
    var p = window.LIGNES.patterns[pi];
    if (p[6] && p[7] && p[7].length === p[3].length) return trace(pi).slice(p[7][i], p[7][j] + 1);
    return p[3].slice(i, j + 1).map(function (id) {
      var s = window.LIGNES.stops[id]; return [s[1], s[2]];
    });
  }

  function arretsProches(p, r) {
    var S = window.LIGNES.stops, o = [];
    for (var id in S) {
      var s = S[id], d = hav(p, [s[1], s[2]]);
      if (d <= r) o.push({ id: id, d: d, n: s[0] });
    }
    o.sort(function (a, b) { return a.d - b.d; });
    return o;
  }
  // Un nom d'arrêt se reconnaît quel que soit l'ordre des mots : « Foyer
  // Leudelange » est l'arrêt « Leudelange, Foyer ». Sans cela la saisie partait
  // au géocodeur, qui posait le point à la gare de Leudelange, à 1,5 km, et les
  // lignes de l'arrêt cherché manquaient. Un seul arrêt doit porter tous les
  // mots ; s'il y en a plusieurs (« Leudelange »), c'est une adresse. Un arrêt
  // qui porte exactement les mots saisis passe devant ceux qui en ont d'autres :
  // « Cloche d'Or Gasperich » est « Gasperich, Cloche d'Or », pas l'arrêt
  // provisoire « Gasperich, prov. Cloche d'Or Quai 4 ».
  function arretExact(q) {
    var S = window.LIGNES.stops, nq = norm(q);
    if (nq.length < 4) return null;
    var mots = nq.split(" "), cle = mots.slice().sort().join(" "), tous = [], justes = [];
    for (var id in S) {
      var n = norm(S[id][0]);
      if (n === nq) return { id: id, n: S[id][0], ll: [S[id][1], S[id][2]] };
      var noms = " " + n + " ";
      if (!mots.every(function (m) { return noms.indexOf(" " + m + " ") >= 0; })) continue;
      tous.push(id);
      if (n.split(" ").sort().join(" ") === cle) justes.push(id);
    }
    // Un même nom peut porter plusieurs quais : ils comptent pour un arrêt.
    function unNom(ids) {
      return ids.length && !ids.some(function (id) { return S[id][0] !== S[ids[0]][0]; }) ? ids[0] : null;
    }
    // Le guide sert à vivre au Luxembourg : à mots égaux, un arrêt du pays
    // passe devant un arrêt frontalier (« Foyer » : Leudelange, pas Yutz).
    function auPays(ids) { return ids.filter(function (id) { return S[id][3]; }); }
    var pris = unNom(justes) || unNom(tous) || unNom(auPays(justes)) || unNom(auPays(tous));
    if (!pris) return null;
    var s = S[pris];
    return { id: pris, n: s[0], ll: [s[1], s[2]] };
  }

  // Géocodage : géoportail luxembourgeois d'abord, OpenStreetMap en secours.
  function geocoder(q) {
    var st = arretExact(q);
    if (st) return Promise.resolve({ ll: st.ll, label: st.n, stop: st.id });
    return fetch("https://api.geoportail.lu/geocode/search?queryString=" + encodeURIComponent(q))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var r = (j.results || [])[0];
        if (r && r.geomlonlat && r.accuracy >= 6) {
          var c = r.geomlonlat.coordinates;
          return { ll: [c[1], c[0]], label: r.address };
        }
        return fetch("https://nominatim.openstreetmap.org/search?format=json&countrycodes=lu&limit=1&q=" + encodeURIComponent(q))
          .then(function (x) { return x.json(); })
          .then(function (a) {
            if (a[0]) return { ll: [+a[0].lat, +a[0].lon], label: a[0].display_name.split(",").slice(0, 3).join(",") };
            throw new Error("Adresse introuvable : " + q);
          });
      });
  }

  // ---------- calcul ----------

  // La base range les courses d'une même suite d'arrêts par temps de parcours :
  // un bus de 7 h 30 et un bus de 21 h n'y sont pas ensemble. Cette vue, elle,
  // ne lit pas l'heure. Elle réunit donc ces groupes, ne trace qu'une fois leur
  // parcours commun, et donne le temps médian de toutes leurs courses : prendre
  // le groupe le plus rapide annoncerait le temps d'un bus du soir.
  var familles = null;
  function lesFamilles() {
    if (familles) return familles;
    var rang = {};
    familles = [];
    window.LIGNES.patterns.forEach(function (p, pi) {
      var cle = p[0] + "|" + p[3].join();
      if (rang[cle] === undefined) { rang[cle] = familles.length; familles.push([]); }
      familles[rang[cle]].push(pi);
    });
    return familles;
  }
  function tempsMedian(f, i, j) {
    var P = window.LIGNES.patterns, total = 0, vus = 0;
    if (f.length === 1) return P[f[0]][4][j] - P[f[0]][4][i];
    var l = f.map(function (pi) {
      total += P[pi][5].length;
      return { t: P[pi][4][j] - P[pi][4][i], n: P[pi][5].length };
    }).sort(function (a, b) { return a.t - b.t; });
    for (var k = 0; k < l.length; k++) { vus += l[k].n; if (vus * 2 >= total) return l[k].t; }
    return l[l.length - 1].t;
  }

  function calculer() {
    var D = window.LIGNES, S = D.stops, P = D.patterns;
    var rayon = +$("#lg-rayon").value, tmax = +$("#lg-tmax").value * 60;
    var nmax = +$("#lg-nmax").value, hors = $("#lg-hors").checked;

    var dest = arretsProches(cur.ll, rayon), loin = false;
    // Un nom de ville pose le point au centre de la commune, parfois loin de
    // tout arrêt (« Ettelbruck ») : la carte restait vide. On prend alors
    // l'arrêt le plus proche, et le résumé dit à quelle distance il est.
    if (!dest.length && !cur.stop) {
      dest = arretsProches(cur.ll, 1e9).slice(0, 1);
      loin = true;
    }
    if (cur.stop && !dest.some(function (s) { return s.id === cur.stop; })) {
      dest.unshift({ id: cur.stop, d: 0, n: cur.label });
    }
    var estDest = {};
    dest.forEach(function (s) { estDest[s.id] = s.d; });

    var atteints = {}, lignes = {};
    lesFamilles().forEach(function (f) {
      var pi = f[0], p = P[pi], j = -1;
      for (var k = 0; k < p[3].length; k++) { if (estDest[p[3][k]] !== undefined) { j = k; break; } }
      if (j < 0) return;
      var nom = p[0];
      var L0 = lignes[nom] || (lignes[nom] = { line: nom, stops: {}, pats: [], am: 0, heads: {} });
      L0.pats.push(pi);
      var arrivees = 0;
      f.forEach(function (n) {
        L0.heads[P[n][2]] = 1;
        P[n][5].forEach(function (d) {
          var a = d + P[n][4][j];
          if (a >= 6.5 * 3600 && a < 9.5 * 3600) arrivees++;
        });
      });
      L0.am += arrivees;
      // À rebours, pour compter les arrêts : un arrêt écrit deux fois de suite
      // est une halte (l'arrivée, puis le départ), pas deux arrêts.
      for (var i = j - 1, nb = 0; i >= 0; i--) {
        if (p[3][i] !== p[3][i + 1]) nb++;
        var sid = p[3][i], t = tempsMedian(f, i, j);
        if (t <= 0 || t > tmax || nb > nmax) continue;
        if (!hors && !S[sid][3]) continue;
        var r = atteints[sid] || (atteints[sid] = { id: sid, best: 1e9, nb: 0, lines: {} });
        if (t < r.best) { r.best = t; r.nb = nb; }
        if (!r.lines[nom] || t < r.lines[nom].t) r.lines[nom] = { t: t, nb: nb, am: arrivees };
        if (!L0.stops[sid] || t < L0.stops[sid]) L0.stops[sid] = t;
      }
    });
    return { dest: dest, atteints: atteints, lignes: lignes, rayon: rayon, loin: loin };
  }

  // Pour un logement, l'arrêt le plus intéressant parmi ceux d'où l'on rejoint
  // la destination sans changer : celui qui minimise marche plus trajet. La marche
  // est comptée à 75 m par minute, une allure ordinaire avec les feux et les
  // traversées, et à vol d'oiseau, donc plutôt optimiste.
  function meilleurDirect(ll, X, rayon) {
    var S = window.LIGNES.stops, best = null;
    Object.keys(X.atteints).forEach(function (id) {
      var s = S[id], d = hav(ll, [s[1], s[2]]);
      if (d > rayon) return;
      var r = X.atteints[id], marche = d / 75, tot = marche + r.best / 60;
      if (!best || tot < best.tot) best = { tot: tot, marche: marche, d: d, s: s, r: r };
    });
    return best;
  }

  function ligneLaPlusRapide(r) {
    var noms = Object.keys(r.lines);
    noms.sort(function (a, b) { return r.lines[a].t - r.lines[b].t; });
    return noms[0];
  }

  function dessinerLogements(X) {
    coucheLog.clearLayers();
    if (!$("#lg-log") || !$("#lg-log").checked) return [];
    // Côté logement, la marche acceptable n'est pas la même que côté arrivée :
    // on part de chez soi une fois par jour, 800 m soit une dizaine de minutes.
    var rayon = RAYON_LOGEMENT;
    var out = [];
    logements.forEach(function (a, i) {
      var b = meilleurDirect([a.lat, a.lon], X, rayon);
      out.push({ a: a, b: b });
      var couleurPin = b ? bande(Math.round(b.tot)) : "#6a7583";
      var pop = "<b>" + esc(a.nom) + "</b><br>";
      if (b) {
        var l = ligneLaPlusRapide(b.r);
        pop += badge(l) + " " + Math.round(b.r.best / 60) + " min de trajet sans changement<br>" +
          "arrêt " + esc(b.s[0]) + ", " + Math.round(b.d) + " m à pied, soit " +
          Math.round(b.marche) + " min<br><b>" + Math.round(b.tot) + " min en tout</b>, " +
          "hors attente";
      } else {
        pop += "Aucun arrêt à moins de " + rayon + " m d'où l'on rejoint " + esc(cur.label) +
          " sans changer. Il faudra une correspondance.";
      }
      L.marker([a.lat, a.lon], {
        icon: L.divIcon({
          className: "",
          html: '<div class="lg-pin" style="background:' + couleurPin + '">' + (i + 1) + "</div>",
          iconSize: [24, 24], iconAnchor: [12, 12]
        })
      }).addTo(coucheLog)
        .bindTooltip(esc(a.nom) + (b ? " · " + Math.round(b.tot) + " min porte à porte" : " · pas de ligne directe"))
        .bindPopup(pop);
    });
    return out;
  }

  // ---------- rendu ----------

  // Le nom d'un arrêt d'arrivée s'écrit en permanence à partir du zoom 16,
  // quand les rues se lisent ; avant, il encombrerait la vue d'ensemble et
  // ne vient qu'au survol.
  var ZOOM_NOMS = 16;
  function etiqueter() {
    var fixe = map.getZoom() >= ZOOM_NOMS;
    Object.keys(arrivees).forEach(function (id) {
      var m = arrivees[id];
      if (m.fixe === fixe) return;
      m.fixe = fixe;
      m.unbindTooltip();
      m.bindTooltip(m.etq, { permanent: fixe, direction: "right", offset: [10, 0], className: "lg-etq" });
    });
  }

  // cadrer : la carte se recadre sur l'ensemble des arrêts. Vrai pour une
  // nouvelle recherche seulement. Un point cliqué sur la carte, une ligne
  // masquée, un curseur déplacé redessinent sans toucher au zoom ni au
  // centre : on regardait un endroit, on continue de le regarder.
  function dessiner(cadrer) {
    var X = calculer(), S = window.LIGNES.stops;
    Object.keys(couchesLignes).forEach(function (k) { map.removeLayer(couchesLignes[k]); });
    couchesLignes = {};
    coucheArrets.clearLayers();
    coucheDest.clearLayers();

    // La destination est une épingle : sa pointe touche le point exact, et son
    // corps, au-dessus, laisse voir l'arrêt qui s'y trouve quand on a cherché
    // un arrêt par son nom. Un disque posé sur le point le cachait.
    L.marker(cur.ll, {
      icon: L.divIcon({
        className: "lg-epingle",
        html: '<svg width="30" height="40" viewBox="0 0 30 40" aria-hidden="true">' +
              '<path d="M15 39C15 39 28 24.5 28 14.5A13 13 0 1 0 2 14.5C2 24.5 15 39 15 39Z" ' +
              'fill="#0e7a5f" stroke="#fff" stroke-width="2"/>' +
              '<text x="15" y="19.5" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">D</text></svg>',
        // Sur un arrêt cherché par son nom, la pointe s'arrête au bord de son
        // anneau au lieu de le couvrir.
        iconSize: [30, 40], iconAnchor: [15, cur.stop ? 48 : 39], popupAnchor: [0, -36]
      }),
      zIndexOffset: 500
    }).addTo(coucheDest).bindPopup(esc(cur.label));
    L.circle(cur.ll, { radius: X.rayon, color: "#0e7a5f", weight: 1, fillOpacity: .05 }).addTo(coucheDest);

    var listeLignes = Object.keys(X.lignes).map(function (k) { return X.lignes[k]; })
      .sort(function (a, b) { return Object.keys(b.stops).length - Object.keys(a.stops).length; });

    // Les arrêts d'arrivée, ceux du cercle : la carte ne montrait que les
    // arrêts de départ, et l'arrêt devant la destination restait invisible.
    // Un anneau vert, avec son nom et les lignes qui s'y arrêtent : au survol
    // de loin, écrits en permanence dès qu'on voit les rues (etiqueter).
    arrivees = {};
    X.dest.forEach(function (s0) {
      var s = S[s0.id];
      var noms = listeLignes.filter(function (L0) {
        return L0.pats.some(function (pi) { return window.LIGNES.patterns[pi][3].indexOf(s0.id) >= 0; });
      }).map(function (L0) { return L0.line; });
      var m = L.circleMarker([s[1], s[2]], {
        radius: 7, color: "#0e7a5f", weight: 3, fillColor: "#fff", fillOpacity: 1,
        bubblingMouseEvents: false
      }).addTo(coucheDest);
      m.etq = "<b>" + esc(s[0]) + "</b><br>" +
        (noms.length ? noms.map(badge).join(" ") : "aucune ligne retenue");
      arrivees[s0.id] = m;
    });
    etiqueter();

    listeLignes.forEach(function (L0) {
      var g = L.layerGroup();
      L0.pats.forEach(function (pi) {
        var p = window.LIGNES.patterns[pi], j = -1, i0 = -1, k;
        for (k = 0; k < p[3].length; k++) {
          if (j < 0 && X.dest.some(function (s) { return s.id === p[3][k]; })) j = k;
          if (i0 < 0 && X.atteints[p[3][k]] && X.atteints[p[3][k]].lines[L0.line]) i0 = k;
        }
        if (j < 0 || i0 < 0 || i0 >= j) return;
        L.polyline(segment(pi, i0, j), { color: couleur(L0.line), weight: 3, opacity: .6, bubblingMouseEvents: false })
          .addTo(g).bindTooltip("Ligne " + L0.line + " vers " + esc(p[2]));
      });
      couchesLignes[L0.line] = g;
      if (!masquees[L0.line]) g.addTo(map);
    });

    var arrets = Object.keys(X.atteints).map(function (k) { return X.atteints[k]; })
      .sort(function (a, b) { return a.best - b.best; });
    var cadre = [cur.ll];
    arrets.forEach(function (r) {
      if (Object.keys(r.lines).every(function (l) { return masquees[l]; })) return;
      var s = S[r.id], m = Math.round(r.best / 60);
      cadre.push([s[1], s[2]]);
      var pop = "<b>" + esc(s[0]) + "</b><br>" + Object.keys(r.lines)
        .sort(function (a, b) { return r.lines[a].t - r.lines[b].t; })
        .map(function (l) {
          return badge(l) + " " + Math.round(r.lines[l].t / 60) + " min, " + r.lines[l].nb +
                 " arrêt" + (r.lines[l].nb > 1 ? "s" : "") + ", " + r.lines[l].am + " arrivées 6h30 à 9h30";
        }).join("<br>");
      L.circleMarker([s[1], s[2]], {
        radius: m <= 15 ? 7 : m <= 30 ? 6 : 5, color: "#fff", weight: 1.5,
        fillColor: bande(m), fillOpacity: .95,
        // Le clic ouvre la fiche de l'arrêt et s'arrête là : remonté à la carte,
        // il prenait l'arrêt pour nouvelle destination et effaçait la recherche.
        bubblingMouseEvents: false
      }).addTo(coucheArrets).bindTooltip(esc(s[0]) + " · " + m + " min · " + r.nb + " arrêt" + (r.nb > 1 ? "s" : ""))
        .bindPopup(pop);
    });
    var vusLog = dessinerLogements(X);
    vusLog.forEach(function (v) { cadre.push([v.a.lat, v.a.lon]); });
    // Une recherche de lignes directes qui aboutit pendant qu'on lit un
    // itinéraire (la dernière destination se recharge à l'ouverture) ne doit
    // ni recadrer la carte ni y reposer ses calques.
    if (cadrer === true && !horsDirect && cadre.length > 1) map.fitBounds(L.latLngBounds(cadre).pad(.08));
    if (horsDirect) calquesDirects(false);

    ecrire(X, listeLignes, arrets, vusLog);
  }

  // Pose ou retire de la carte tout ce que dessine la vue des lignes directes.
  // Les lignes masquées par leur case restent masquées au retour.
  function calquesDirects(on) {
    if (!map) return;
    [coucheArrets, coucheDest, coucheLog].forEach(function (c) {
      if (!c) return;
      if (on) c.addTo(map); else map.removeLayer(c);
    });
    Object.keys(couchesLignes).forEach(function (k) {
      if (on && !masquees[k]) couchesLignes[k].addTo(map); else map.removeLayer(couchesLignes[k]);
    });
  }

  function ecrire(X, listeLignes, arrets, vusLog) {
    var S = window.LIGNES.stops;
    var n15 = arrets.filter(function (r) { return r.best <= 900; }).length;
    var n30 = arrets.filter(function (r) { return r.best <= 1800; }).length;
    var arr = function (s) {
      return '<button type="button" class="lg-arr" data-arr="' + s.id + '">' + esc(s.n) + "</button>";
    };
    var r0 = '<div class="lg-resume"><strong>' + esc(cur.label) + "</strong><br>" +
      (X.loin
        ? "Aucun arrêt à moins de " + X.rayon + " m. Le plus proche, " + arr(X.dest[0]) + ", est à " +
          (X.dest[0].d < 1000 ? Math.ceil(X.dest[0].d / 10) * 10 + " m" :
            String(Math.round(X.dest[0].d / 100) / 10).replace(".", ",") + " km") +
          " : le résultat part de lui. Une adresse précise donne un meilleur point."
        : X.dest.length + " arrêt" + (X.dest.length > 1 ? "s" : "") + " à moins de " + X.rayon + " m : " +
          X.dest.slice(0, 4).map(arr).join(", ") +
          (X.dest.length > 4 ? " et " + (X.dest.length - 4) + " autre" + (X.dest.length > 5 ? "s" : "") : "") + ".") +
      "<br>" + listeLignes.length + " ligne" + (listeLignes.length > 1 ? "s" : "") + ", " + arrets.length +
      " arrêt" + (arrets.length > 1 ? "s" : "") + " d'où l'on arrive sans changer, dont " + n15 + " en 15 minutes ou moins et " +
      n30 + " en 30 minutes ou moins.</div>";
    var zr = document.getElementById("lg-resume");
    zr.innerHTML = r0;
    // Un arrêt d'arrivée cliqué dans le résumé se montre sur la carte, de près.
    zr.querySelectorAll(".lg-arr").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = S[b.dataset.arr];
        map.setView([s[1], s[2]], Math.max(map.getZoom(), 17));
      });
    });

    var h = '<div class="lg-legende"><span><i style="background:#0e7a5f"></i>15 min ou moins</span>' +
      '<span><i style="background:#c2740b"></i>16 à 30</span>' +
      '<span><i style="background:#c2410c"></i>31 à 45</span>' +
      '<span><i style="background:#991b1b"></i>plus de 45</span>' +
      '<span><i style="background:#fff;box-shadow:inset 0 0 0 3px #0e7a5f"></i>arrêt d\'arrivée</span></div>';

    if (vusLog && vusLog.length) {
      h += "<h2>Vos logements</h2><div class=\"lg-large\"><table class=\"lg-tbl\"><thead><tr><th></th><th>Logement</th>" +
        '<th>Arrêt le plus utile</th><th class="n">À pied</th><th class="n">Bus</th>' +
        '<th class="n">Porte à porte</th></tr></thead><tbody>';
      vusLog.slice().sort(function (x, y) {
        return (x.b ? x.b.tot : 1e9) - (y.b ? y.b.tot : 1e9);
      }).forEach(function (v) {
        var i = vusLog.indexOf(v) + 1;
        h += '<tr data-log="' + (i - 1) + '"><td><span class="lg-pin" style="display:inline-block;background:' +
          (v.b ? bande(Math.round(v.b.tot)) : "#6a7583") + '">' + i + "</span></td><td>" + esc(v.a.nom) + "</td>";
        if (v.b) {
          h += "<td>" + badge(ligneLaPlusRapide(v.b.r)) + " " + esc(v.b.s[0]) + '</td><td class="n">' +
            Math.round(v.b.d) + ' m</td><td class="n">' + Math.round(v.b.r.best / 60) +
            ' min</td><td class="n"><b>' + Math.round(v.b.tot) + " min</b></td>";
        } else {
          h += '<td class="muted" colspan="4">aucune ligne directe à moins de ' + RAYON_LOGEMENT + " m</td>";
        }
        h += "</tr>";
      });
      h += "</tbody></table></div>";
      h += "<p class=\"hint\">Ces adresses viennent de l'onglet « Comparer des logements » de ce guide, " +
        "relues dans ce navigateur. Le porte à porte additionne la marche, comptée à 75 mètres par " +
        "minute et à vol d'oiseau, dans un rayon de " + RAYON_LOGEMENT + " m autour du logement, et le " +
        "trajet médian. Il ne compte pas l'attente : un arrêt un peu " +
        "plus loin mais desservi quatre fois par heure vaut souvent mieux.</p>";
    }

    h += "<h2>Les lignes</h2><div class=\"lg-large\"><table class=\"lg-tbl\"><thead><tr><th></th><th>Ligne</th><th>Vers</th>" +
      '<th class="n">Arrêts</th><th class="n">Arrivées 6h30 à 9h30</th></tr></thead><tbody>';
    listeLignes.forEach(function (L0) {
      h += '<tr data-ligne="' + esc(L0.line) + '"><td><input type="checkbox" data-chk="' + esc(L0.line) + '"' +
        (masquees[L0.line] ? "" : " checked") + "></td><td>" + badge(L0.line) + '</td><td class="muted">' +
        Object.keys(L0.heads).slice(0, 2).map(esc).join(" / ") + '</td><td class="n">' +
        Object.keys(L0.stops).length + '</td><td class="n">' + L0.am + "</td></tr>";
    });
    h += "</tbody></table></div>";

    h += "<h2>Les arrêts, du plus proche en temps de trajet</h2>" +
      '<input class="lg-filtre" id="lg-filtre" placeholder="Filtrer par nom d\'arrêt ou de commune">' +
      '<div class="lg-scroll"><table class="lg-tbl"><thead><tr><th>Arrêt</th><th class="n">Temps</th>' +
      '<th class="n">Arrêts</th><th>Lignes</th></tr></thead><tbody id="lg-arrets">';
    arrets.forEach(function (r) {
      var s = S[r.id];
      h += '<tr data-arret="' + r.id + '" data-n="' + esc(norm(s[0])) + '"><td>' + esc(s[0]) +
        '</td><td class="n lg-t" style="--c:' + bande(r.best / 60) + '">' +
        Math.round(r.best / 60) + ' min</td><td class="n">' + r.nb + "</td><td>" +
        Object.keys(r.lines).sort(function (a, b) { return r.lines[a].t - r.lines[b].t; })
          .map(badge).join(" ") + "</td></tr>";
    });
    h += "</tbody></table></div>";

    var k = document.getElementById("lg-sortie");
    k.innerHTML = h;
    brancherLogements();

    k.querySelectorAll("input[data-chk]").forEach(function (c) {
      c.addEventListener("change", function () { masquees[c.dataset.chk] = !c.checked; dessiner(); });
    });
    k.querySelectorAll("tr[data-ligne]").forEach(function (tr) {
      tr.addEventListener("click", function (e) {
        if (e.target.tagName === "INPUT") return;
        var l = tr.dataset.ligne;
        var seule = Object.keys(X.lignes).every(function (x) { return x === l || masquees[x]; });
        masquees = {};
        if (!seule) Object.keys(X.lignes).forEach(function (x) { if (x !== l) masquees[x] = 1; });
        dessiner();
      });
    });
    k.querySelectorAll("tr[data-arret]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var s = S[tr.dataset.arret];
        map.setView([s[1], s[2]], Math.max(map.getZoom(), 15));
        coucheArrets.eachLayer(function (m) {
          var p = m.getLatLng && m.getLatLng();
          if (p && p.lat === s[1] && p.lng === s[2]) m.openPopup();
        });
      });
    });
    var f = document.getElementById("lg-filtre");
    f.addEventListener("input", function () {
      var q = norm(this.value);
      k.querySelectorAll("tr[data-arret]").forEach(function (tr) {
        tr.style.display = !q || tr.dataset.n.indexOf(q) >= 0 ? "" : "none";
      });
    });
  }

  // ---------- démarrage ----------

  function brancherLogements() {
    var k = document.getElementById("lg-sortie");
    if (!k) return;
    k.querySelectorAll("tr[data-log]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var a = logements[+tr.dataset.log];
        if (!a) return;
        map.setView([a.lat, a.lon], Math.max(map.getZoom(), 14));
        coucheLog.eachLayer(function (m) {
          var ll = m.getLatLng();
          if (Math.abs(ll.lat - a.lat) < 1e-9 && Math.abs(ll.lng - a.lon) < 1e-9) m.openPopup();
        });
      });
    });
  }

  // parGeste : la recherche vient d'un clic ou de la touche Entrée. Le résultat
  // est alors amené à l'écran : à 637 px de haut, le résumé et la carte sont
  // sous le formulaire, et rien ne semblait se passer. Au retour sur l'onglet,
  // la dernière recherche se redessine sans faire défiler la page.
  function chercher(parGeste) {
    var q = $("#lg-adresse").value.trim();
    if (!q) return;
    message("Recherche…");
    function montrer() {
      if (parGeste === true) $("#lg-resume").scrollIntoView({ block: "start", behavior: "smooth" });
    }
    geocoder(q).then(function (b) {
      cur = b; masquees = {};
      try { localStorage.setItem("luxguide.lignes.dst", q); } catch (e) {}
      dessiner(true);
      montrer();
    }).catch(function (e) {
      $("#lg-sortie").innerHTML = "";
      message(e.message);
      montrer();
    });
  }

  function creerCarte() {
    map = L.map("lignes-map", {
      preferCanvas: true, scrollWheelZoom: false,
      zoomSnap: 1, zoomDelta: 1, zoomAnimation: true, markerZoomAnimation: false
    }).setView([49.6116, 6.1319], 10);
    // Un geste de molette vaut exactement un niveau de zoom. Le gestionnaire de
    // Leaflet additionne les deltas de la souris puis en tire jusqu'à quatre
    // niveaux d'un coup, ce qui fait perdre la carte au moindre mouvement. La
    // cadence de 260 ms absorbe la rafale d'événements d'un seul cran.
    var dernier = 0;
    map.getContainer().addEventListener("wheel", function (e) {
      e.preventDefault();
      var now = Date.now();
      if (now - dernier < 260) return;
      dernier = now;
      var z = Math.round(map.getZoom()) + (e.deltaY > 0 ? -1 : 1);
      z = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), z));
      map.setZoomAround(map.mouseEventToLatLng(e), z, { animate: true });
    }, { passive: false });

    // Plein écran : une classe qui pose la carte en position fixe, pas l'API
    // Fullscreen du navigateur, refusée en iframe et imprévisible à la sortie.
    var boite = document.getElementById("lignes-map");
    var bp = document.createElement("button");
    bp.className = "lg-btn";
    bp.type = "button";
    bp.textContent = "Plein écran";
    function basculer(on) {
      boite.classList.toggle("plein", on);
      bp.textContent = on ? "Quitter le plein écran" : "Plein écran";
      document.body.style.overflow = on ? "hidden" : "";
      setTimeout(function () { map.invalidateSize(); }, 60);
    }
    bp.addEventListener("click", function () { basculer(!boite.classList.contains("plein")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && boite.classList.contains("plein")) basculer(false);
    });
    boite.appendChild(bp);

    L.tileLayer("https://wmts{s}.geoportail.lu/opendata/wmts/topomap/GLOBAL_WEBMERCATOR/{z}/{x}/{y}.png", {
      subdomains: "1234", maxZoom: 19, updateWhenZooming: false, updateWhenIdle: true, keepBuffer: 3,
      attribution: 'Fond de carte : <a href="https://www.geoportail.lu/" target="_blank" rel="noopener">Administration du cadastre et de la topographie</a>, geoportail.lu'
    }).addTo(map);
    coucheArrets = L.layerGroup().addTo(map);
    coucheDest = L.layerGroup().addTo(map);
    coucheLog = L.layerGroup().addTo(map);
    map.on("zoomend", etiqueter);
    map.on("click", function (e) {
      // En vue itinéraire, un clic sur la carte ne choisit pas de destination.
      if (horsDirect) return;
      $("#lg-adresse").value = e.latlng.lat.toFixed(5) + ", " + e.latlng.lng.toFixed(5);
      cur = { ll: [e.latlng.lat, e.latlng.lng], label: "Point choisi sur la carte" };
      masquees = {};
      dessiner();
    });
  }

  // La case n'apparaît que si l'onglet « Comparer des logements » contient déjà
  // des adresses : proposer d'afficher une liste vide n'a pas de sens.
  function caseLogements() {
    lireLogements();
    var boite = document.querySelector("#panel-lignes .lg-curseurs");
    if (!boite) return;
    var d = document.getElementById("lg-log-case");
    if (!logements.length) { if (d) d.remove(); return; }
    if (!d) {
      d = document.createElement("div");
      d.id = "lg-log-case";
      d.className = "check";
      d.style.alignSelf = "end";
      d.innerHTML = '<input type="checkbox" id="lg-log" checked><label for="lg-log"></label>';
      boite.appendChild(d);
      d.querySelector("input").addEventListener("change", function () { if (cur) dessiner(); });
    }
    d.querySelector("label").textContent = "Placer mes " + logements.length + " logement" +
      (logements.length > 1 ? "s" : "") + " sur la carte";
  }

  // La base vient d'un fichier GTFS dont le nom porte la période de validité,
  // « gtfs-AAAAMMJJ-AAAAMMJJ.zip ». Passé le dernier jour, les horaires
  // affichés sont ceux d'une période finie : l'onglet doit le dire en tête,
  // plutôt que de laisser croire qu'ils sont ceux d'aujourd'hui. Avant cette
  // date, rien ne s'affiche. Rend la date de fin, ou null si le nom ne la
  // porte pas.
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function finPeriode(source) {
    var m = /(\d{4})(\d{2})(\d{2})\D+(\d{4})(\d{2})(\d{2})/.exec(String(source || ""));
    if (!m) return null;
    var a = +m[4], mo = +m[5], j = +m[6];
    if (mo < 1 || mo > 12 || j < 1 || j > 31) return null;
    return { nombre: a * 10000 + mo * 100 + j, texte: (j === 1 ? "1er" : j) + " " + MOIS[mo - 1] + " " + a };
  }

  function jourLong(iso) {
    var d = new Date(iso + "T12:00:00Z"), j = d.getUTCDate();
    return ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][d.getUTCDay()] + " " +
      (j === 1 ? "1er" : j) + " " + MOIS[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }

  function avisPeriode() {
    var p = document.getElementById(PANEL), meta = window.LIGNES && window.LIGNES.meta;
    if (!p || !meta || document.getElementById("lg-perime")) return;
    var fin = finPeriode(meta.source);
    if (!fin) return;
    // Le jour de fin est encore dans la période : on compare des dates
    // locales, sans heure.
    var d = new Date(), auj = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    if (auj <= fin.nombre) return;
    var n = document.createElement("div");
    n.id = "lg-perime";
    n.className = "notice";
    n.setAttribute("role", "note");
    n.innerHTML = "<strong>Les horaires affichés ici viennent d'une période qui s'est terminée le " + fin.texte + ".</strong> " +
      "Les lignes et les arrêts changent peu d'une période à l'autre, mais les heures de passage et les temps de trajet ont pu changer. " +
      'Avant de vous décider, vérifiez votre trajet sur <a href="https://www.mobiliteit.lu/" target="_blank" rel="noopener">mobiliteit.lu, le planificateur officiel</a>. ' +
      'Les horaires en vigueur sont publiés dans <a href="https://data.public.lu/fr/datasets/horaires-et-arrets-des-transport-publics-gtfs/" target="_blank" rel="noopener">le jeu de données GTFS national</a>.';
    var ancre = p.querySelector(".lead");
    if (ancre && ancre.parentNode === p) p.insertBefore(n, ancre.nextSibling);
    else p.insertBefore(n, p.firstChild);
  }

  function init() {
    if (demarre) return;
    demarre = true;
    injecterStyle();
    message("Chargement de la carte et des lignes…");
    chargerTout(function () {
      // Avant la carte : l'avis de période finie ne dépend pas de Leaflet.
      avisPeriode();
      if (!window.L || !window.LIGNES) return;
      var m = window.LIGNES.meta;
      var p = document.getElementById("lg-source");
      if (p) {
        p.textContent = "Horaires du GTFS national " + m.source + ", un seul jour : le " + jourLong(m.jour) +
          // L'outil n'écrit jour_vacances que s'il a comparé ce jour à un jour de vacances.
          (m.jour_vacances ? ", en période scolaire" : "") + ", " + m.n_stops + " arrêts et " + m.n_routes +
          " lignes, bus RGTR, AVL et TICE, tram et trains CFL. Base construite le " + m.construit +
          ". Temps de trajet médians de la journée, sans le temps d'attente.";
        if (m.scolaires_ecartees) {
          p.textContent += " Les " + m.scolaires_ecartees + " lignes scolaires réservées aux élèves n'y sont pas : " +
            "elles se cherchent sur mobiliteit.lu, page « Transport scolaire ».";
        }
        var fin = finPeriode(m.source);
        if (fin) p.textContent += " Période couverte par ce fichier : jusqu'au " + fin.texte + ".";
      }
      creerCarte();
      $("#lg-chercher").addEventListener("click", function () { chercher(true); });
      $("#lg-adresse").addEventListener("keydown", function (e) { if (e.key === "Enter") chercher(true); });
      ["rayon", "tmax", "nmax"].forEach(function (id) {
        var i = $("#lg-" + id), o = $("#lg-" + id + "-v");
        i.addEventListener("input", function () { o.textContent = i.value + (id === "rayon" ? " m" : id === "tmax" ? " min" : ""); });
        i.addEventListener("change", function () { if (cur) dessiner(); });
      });
      $("#lg-hors").addEventListener("change", function () { if (cur) dessiner(); });
      caseLogements();
      document.querySelectorAll("#lg-exemples .chip").forEach(function (c) {
        c.addEventListener("click", function () { $("#lg-adresse").value = c.textContent; chercher(true); });
      });
      var dernier = null;
      try { dernier = localStorage.getItem("luxguide.lignes.dst"); } catch (e) {}
      if (dernier) { $("#lg-adresse").value = dernier; chercher(); }
      else message("Indiquez le lieu où vous devez vous rendre, ou choisissez un exemple.");
      // L'itinéraire avec correspondances vit dans app/itineraire.js. Il reçoit
      // ici la carte et les outils de ce module, pour ne rien réécrire : même
      // reconnaissance des arrêts, même géocodeur, mêmes couleurs de lignes.
      if (window.ITINERAIRE) {
        window.ITINERAIRE.demarrer({
          carte: map, geocoder: geocoder, arretExact: arretExact, segment: segment,
          couleur: couleur, esc: esc, norm: norm,
          logements: function () { lireLogements(); return logements; },
          vueDirecte: function (on) { horsDirect = !on; calquesDirects(on); }
        });
      }
      setTimeout(function () { map.invalidateSize(); }, 80);
    });
  }

  // Le panneau est caché tant qu'on n'a pas cliqué son onglet : on démarre au
  // premier affichage, et on recale la carte à chaque retour sur l'onglet.
  function surveiller() {
    var p = document.getElementById(PANEL);
    if (!p) return;
    var obs = new MutationObserver(function () {
      if (p.hidden) return;
      init();
      // Des logements ont pu être ajoutés dans l'onglet voisin entre temps.
      if (map) {
        var avant = logements.length;
        caseLogements();
        if (cur && logements.length !== avant) dessiner();
        setTimeout(function () { map.invalidateSize(); }, 60);
      }
      if (window.ITINERAIRE && window.ITINERAIRE.retour) window.ITINERAIRE.retour();
    });
    obs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    if (!p.hidden) init();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
