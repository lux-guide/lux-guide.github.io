// La rue : animée ou calme. Un bloc de l'onglet « Comparer des logements »,
// posé sous « Ce que l'adresse subit ».
//
// Les cartes de l'État disent le bruit des grands axes. Elles ne disent pas si
// la rue a trois bars, une boulangerie au coin ou pas un commerce à dix
// minutes. OpenStreetMap le recense : ce module le lit autour de chaque
// adresse enregistrée, ou d'un point cliqué sur la carte, et montre chaque
// compte avant d'en tirer un mot (animée, intermédiaire, calme). Le mot ne
// cache rien : ses cinq termes sont dans le tableau, avec leur valeur et s'ils
// ont compté.
//
// Module autonome, comme risques.js : la carte lui arrive par l'événement
// « luxguide:carte », les adresses par la clé de stockage que l'onglet écrit
// déjà. Le bruit officiel est relu par ce que risques.js expose
// (window.RISQUES), cherché par identifiant : une couche absente n'est pas lue,
// et cela se dit.
//
// Ce que le module envoie, et seulement quand on appuie sur un de ses boutons :
// la position de l'adresse à Overpass (service public d'OpenStreetMap), et le
// même point au géoportail de l'État pour le bruit. Rien d'autre.

(function () {
  "use strict";

  var CLE_CARTE = "luxguide.carte.v1";
  // v2 : les arrêts ne sont plus comptés de la même façon.
  var CLE_CACHE = "luxguide.animation.v2:";
  var KB_TRAFIC = "cartes/trafic_kb.js?v=1";
  // Deux serveurs publics, essayés dans l'ordre. Le français d'abord : mesuré le
  // 26/12/2026, il répond en une seconde environ, quand l'allemand renvoie des
  // 504 ou coupe la connexion par périodes entières. DELAI : passé ce temps, on
  // essaie l'autre ; dix fois la réponse ordinaire, sans faire attendre une
  // demi-minute devant un serveur muet.
  var SERVEURS = ["https://overpass.openstreetmap.fr/api/interpreter", "https://overpass-api.de/api/interpreter"];
  var DELAI = 12000;
  var premier = 0;       // le serveur qui a répondu en dernier : les adresses suivantes commencent par lui
  var PAUSE = 1500;      // entre deux adresses : Overpass refuse les rafales
  var PRES = 200, LARGE = 500, LOIN = 1500;
  var BRUITS = ["bruit_route", "bruit_rail", "bruit_air", "bruit_agglo"];

  // Les rues où l'on habite ou circule. Chemins, pistes, escaliers et voies de
  // service (allées de parking, accès de garage) sont écartés : la voie la plus
  // proche d'un immeuble serait sinon souvent son propre parking.
  var RANGS = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "pedestrian", "road"];
  var NOMS_RUE = {
    motorway: "autoroute", trunk: "voie rapide", primary: "route nationale ou grand axe", secondary: "route secondaire",
    tertiary: "rue de liaison entre quartiers", unclassified: "petite route", residential: "rue résidentielle",
    living_street: "zone de rencontre", pedestrian: "rue piétonne", road: "voie de rang inconnu"
  };
  var SURFACES = {
    asphalt: "asphalte", paved: "revêtue", concrete: "béton", paving_stones: "pavés", sett: "pavés", cobblestone: "pavés anciens",
    unhewn_cobblestone: "pavés anciens", gravel: "gravier", fine_gravel: "gravier fin", compacted: "terre compactée",
    unpaved: "non revêtue", ground: "terre", dirt: "terre"
  };

  // Les familles comptées dans 200 m et dans 500 m. « de » : la ligne est un
  // détail de la famille citée, pas un compte de plus.
  var FAMILLES = [
    { id: "nuit", nom: "Bars, pubs, boîtes de nuit", couleur: "#7a3cc2" },
    { id: "table", nom: "Restaurants, cafés, restauration rapide", couleur: "#d4530e" },
    { id: "commerces", nom: "Commerces, tous genres", couleur: "#0a4fa8" },
    { id: "supermarches", nom: "dont supermarchés et épiceries", de: "commerces" },
    { id: "boulangeries", nom: "dont boulangeries et pâtisseries", de: "commerces" },
    { id: "arrets", nom: "Arrêts de bus et de tram", couleur: "#0c6b3e" },
    { id: "gares", nom: "Gares et haltes", couleur: "#0c6b3e" },
    { id: "ecoles", nom: "Écoles et crèches", couleur: "#c2255c" },
    { id: "jeux", nom: "Aires de jeux", couleur: "#c2255c" },
    { id: "parcs", nom: "Parcs", couleur: "#5c7c12" },
    { id: "marches", nom: "Marchés", couleur: "#0a4fa8" }
  ];
  // La légende de la carte : une couleur par famille large, pas par ligne.
  var LEGENDE = [
    ["#7a3cc2", "bars, pubs, boîtes de nuit"], ["#d4530e", "restaurants et cafés"], ["#0a4fa8", "commerces et marchés"],
    ["#0c6b3e", "arrêts et gares"], ["#c2255c", "écoles, crèches, aires de jeux"], ["#5c7c12", "parcs"]
  ];
  // Le plus proche de chaque chose utile. portee : au-delà, rien n'a été
  // demandé, donc on écrit « aucun à moins de », jamais « aucun ».
  var PROCHES = [
    { id: "supermarches", nom: "Supermarché ou épicerie", portee: LOIN },
    { id: "boulangeries", nom: "Boulangerie ou pâtisserie", portee: LOIN },
    { id: "arrets", nom: "Arrêt de bus ou de tram", portee: LARGE },
    { id: "gares", nom: "Gare ou halte", portee: LOIN },
    { id: "ecoles", nom: "École ou crèche", portee: LOIN },
    { id: "jeux", nom: "Aire de jeux", portee: LOIN },
    { id: "pharmacies", nom: "Pharmacie", portee: LOIN },
    { id: "medecins", nom: "Cabinet médical", portee: LOIN }
  ];

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  // ---------- Les calculs, sans réseau ni page ----------

  var R = 6371000, RAD = Math.PI / 180;

  function metres(lat1, lon1, lat2, lon2) {
    var dLat = (lat2 - lat1) * RAD, dLon = (lon2 - lon1) * RAD;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  // Distance d'un point à un segment, en mètres. Le point devient l'origine
  // d'un plan local : à l'échelle d'un quartier, l'écart avec la sphère est
  // de l'ordre du centimètre. La distance au sommet le plus proche tromperait :
  // une rue droite n'a parfois que deux sommets, à ses deux bouts.
  function distanceSegment(lat, lon, a, b) {
    var k = Math.cos(lat * RAD) * RAD * R, m = RAD * R;
    var ax = (a.lon - lon) * k, ay = (a.lat - lat) * m, bx = (b.lon - lon) * k, by = (b.lat - lat) * m;
    var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    var t = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
    var px = ax + t * dx, py = ay + t * dy;
    return Math.sqrt(px * px + py * py);
  }

  function distanceRue(lat, lon, geometrie) {
    var d = Infinity, i;
    if (geometrie.length === 1) return metres(lat, lon, geometrie[0].lat, geometrie[0].lon);
    for (i = 1; i < geometrie.length; i++) d = Math.min(d, distanceSegment(lat, lon, geometrie[i - 1], geometrie[i]));
    return d;
  }

  // À pied : la ligne droite allongée de 30 % pour les détours des rues, à
  // 4,8 km/h, soit 80 m par minute. Arrondi à la minute supérieure.
  function minutesAPied(d) { return Math.max(1, Math.ceil(d * 1.3 / 80)); }

  // Les familles d'un objet d'OpenStreetMap. Un même lieu peut en avoir deux :
  // une boulangerie qui sert le café est un commerce et un café.
  function famillesDe(t) {
    var f = [], a = t.amenity, s = t.shop, l = t.leisure, r = t.railway;
    if (a === "bar" || a === "pub" || a === "nightclub") f.push("nuit");
    if (a === "restaurant" || a === "cafe" || a === "fast_food") f.push("table");
    // Un local vide est parfois gardé dans la carte sous shop=vacant.
    if (s && s !== "vacant" && s !== "no") {
      f.push("commerces");
      if (s === "supermarket" || s === "convenience" || s === "mall") f.push("supermarches");
      if (s === "bakery" || s === "pastry") f.push("boulangeries");
    }
    if (r === "station" || r === "halt") f.push("gares");
    else if ((t.highway === "bus_stop" || t.public_transport === "platform" || r === "tram_stop") && t.train !== "yes") f.push("arrets");
    if (a === "school" || a === "kindergarten" || a === "childcare") f.push("ecoles");
    if (l === "playground") f.push("jeux");
    if (l === "park") f.push("parcs");
    if (a === "marketplace") f.push("marches");
    if (a === "pharmacy") f.push("pharmacies");
    if (a === "doctors") f.push("medecins");
    return f;
  }

  function positionDe(e) {
    if (typeof e.lat === "number") return { lat: e.lat, lon: e.lon };
    if (e.center) return { lat: e.center.lat, lon: e.center.lon };
    if (e.bounds) return { lat: (e.bounds.minlat + e.bounds.maxlat) / 2, lon: (e.bounds.minlon + e.bounds.maxlon) / 2 };
    if (e.geometry && e.geometry.length) return e.geometry[Math.floor(e.geometry.length / 2)];
    return null;
  }

  // Le nom d'un arrêt, réduit à ce qui le distingue. OpenStreetMap écrit le même
  // arrêt « Esch/Alzette, Rue de l’Alzette » d'un côté de la rue et « Rue de
  // l'Alzette » de l'autre, ou ajoute le quai : « Luxembourg, Hamilius Q.1 ».
  function nomArret(nom) {
    var n = String(nom || "").toLowerCase().replace(/\u2019/g, "'").replace(/[\s,]*\bq(?:uai)?\.?\s*\d+\s*$/, "");
    return n.slice(n.lastIndexOf(",") + 1).replace(/\s+/g, " ").trim();
  }

  // Un arrêt de bus a un poteau par sens, un arrêt de tram un quai et un point
  // d'arrêt : comptés un par un, deux arrêts en feraient quatre ou six. Deux
  // objets du même nom à moins de 150 m l'un de l'autre sont un seul arrêt (le
  // long d'une avenue, les deux sens ne se font pas face). Un
  // objet sans nom est le plus souvent le quai d'un arrêt nommé à côté (les
  // quais du tram au Kirchberg) : à moins de 100 m d'un autre, il n'ajoute rien.
  // La liste arrive triée : c'est la distance du poteau le plus proche qui reste.
  function arretsDistincts(liste) {
    var gardes = [];
    liste.forEach(function (p) {
      var n = nomArret(p.nom), meme = gardes.filter(function (g) {
        return (!n || !g.cle || g.cle === n) && metres(g.p.lat, g.p.lon, p.lat, p.lon) < (n && g.cle ? 150 : 100);
      })[0];
      if (!meme) gardes.push({ cle: n, p: { lat: p.lat, lon: p.lon, nom: p.nom, d: p.d } });
      else if (!meme.cle && n) { meme.cle = n; meme.p.nom = p.nom; }
    });
    return gardes.map(function (g) { return g.p; });
  }

  function rang(h) { return RANGS.indexOf(String(h || "").replace(/_link$/, "")); }

  // De la réponse d'Overpass à ce que le tableau montre. Rend des données
  // simples, sans fonction : elles se gardent telles quelles en mémoire de
  // session.
  function analyser(elements, lat, lon) {
    var parFamille = {}, vus = {}, rues = [], a = { comptes: {}, proches: {}, rue: null, axe: null, points: [] };
    (elements || []).forEach(function (e) {
      var t = e.tags || {};
      if (e.type === "way" && e.geometry && e.geometry.length && rang(t.highway) >= 0) {
        rues.push({ nom: t.name || "", ref: t.ref || "", highway: t.highway, maxspeed: t.maxspeed || "", lanes: t.lanes || "",
          lit: t.lit || "", surface: t.surface || "", d: Math.round(distanceRue(lat, lon, e.geometry)) });
      }
      // La même rue piétonne peut revenir deux fois, comme lieu puis comme rue.
      var cle = e.type + "/" + e.id;
      if (vus[cle]) return;
      var f = famillesDe(t);
      if (!f.length) return;
      var p = positionDe(e);
      if (!p) return;
      vus[cle] = true;
      var point = { lat: p.lat, lon: p.lon, nom: t.name || "", d: Math.round(metres(lat, lon, p.lat, p.lon)) };
      f.forEach(function (id) { (parFamille[id] = parFamille[id] || []).push(point); });
    });
    Object.keys(parFamille).forEach(function (id) { parFamille[id].sort(function (x, y) { return x.d - y.d; }); });
    if (parFamille.arrets) parFamille.arrets = arretsDistincts(parFamille.arrets);

    FAMILLES.forEach(function (fam) {
      var l = parFamille[fam.id] || [];
      a.comptes[fam.id] = {
        r200: l.filter(function (p) { return p.d <= PRES; }).length,
        r500: l.filter(function (p) { return p.d <= LARGE; }).length
      };
      if (fam.couleur) l.forEach(function (p) {
        if (p.d <= LARGE) a.points.push([+p.lat.toFixed(5), +p.lon.toFixed(5), fam.couleur, p.nom, p.d]);
      });
    });
    PROCHES.forEach(function (pr) {
      var p = (parFamille[pr.id] || [])[0];
      a.proches[pr.id] = p && p.d <= pr.portee ? { nom: p.nom, d: p.d, min: minutesAPied(p.d) } : null;
    });

    // À égalité de distance (deux tronçons de la même rue), le premier reste.
    rues.sort(function (x, y) { return x.d - y.d; });
    a.rue = rues[0] || null;
    // Le plus grand axe des environs, quand ce n'est pas la rue elle-même :
    // une ruelle calme à quarante mètres d'une nationale, cela se dit. Une rue
    // résidentielle à côté d'une rue piétonne n'est pas un « grand axe » (rue
    // de l'Alzette, à Esch) : il faut au moins une rue de liaison.
    var grands = rues.filter(function (r) { return r.d <= PRES; }).sort(function (x, y) { return rang(x.highway) - rang(y.highway) || x.d - y.d; });
    if (grands[0] && a.rue && rang(grands[0].highway) <= rang("tertiary") && rang(grands[0].highway) < rang(a.rue.highway)) a.axe = grands[0];
    return a;
  }

  // Le verdict. Cinq termes, un point chacun, tous rendus avec leur valeur.
  // bruit : { etat: "dedans" | "hors" | "nonlu" }, ou rien tant qu'il n'est pas
  // lu. « Calme » ne s'écrit jamais seul sur une adresse que la carte officielle
  // place à 55 dB ou plus : peu de commerces n'est pas le silence.
  function verdict(a, bruit) {
    var c = a.comptes, rue = a.rue, h = rue ? rue.highway : "";
    var grand = /^(motorway|trunk|primary|secondary)(_link)?$/.test(h);
    var pietonne = h === "pedestrian" && c.commerces.r200 >= 10;
    var termes = [
      { id: "rue", nom: "Rang de la rue la plus proche", seuil: "route secondaire ou plus, ou rue piétonne commerçante",
        valeur: rue ? nomRang(h) : "aucune rue trouvée dans 200 m", compte: grand || pietonne },
      { id: "commerces", nom: "Commerces dans 200\u00a0m", seuil: "10 ou plus", valeur: c.commerces.r200, compte: c.commerces.r200 >= 10 },
      { id: "nuit", nom: "Bars, pubs, boîtes de nuit dans 200\u00a0m", seuil: "3 ou plus", valeur: c.nuit.r200, compte: c.nuit.r200 >= 3 },
      { id: "arrets", nom: "Arrêts de bus et de tram dans 200\u00a0m", seuil: "3 ou plus", valeur: c.arrets.r200, compte: c.arrets.r200 >= 3 },
      { id: "table", nom: "Restaurants et cafés dans 200\u00a0m", seuil: "5 ou plus", valeur: c.table.r200, compte: c.table.r200 >= 5 }
    ];
    var points = termes.filter(function (t) { return t.compte; }).length;
    var mot = points >= 3 ? "animée" : points === 2 ? "intermédiaire" : "calme";
    var texte = mot, etat = bruit ? bruit.etat : "nonlu";
    if (mot === "calme" && etat === "dedans") texte = "peu de commerces, mais dans une zone de bruit cartographiée";
    else if (mot === "calme" && etat !== "hors") texte = "calme côté commerces, bruit officiel " + (bruit && bruit.partiel ? "lu en partie" : "non lu");
    return { termes: termes, points: points, mot: mot, texte: texte, bruit: etat };
  }

  function nomRang(h) {
    var base = String(h || "").replace(/_link$/, "");
    var n = NOMS_RUE[base] || h;
    return /_link$/.test(h) ? "bretelle (" + n + ")" : n;
  }

  // Une seule requête par adresse. Les lieux comptés sont demandés dans 500 m ;
  // ceux dont on cherche seulement le plus proche (supermarché, gare, école,
  // pharmacie, médecin) le sont dans 1,5 km, sinon la réponse serait presque
  // toujours « aucun ». Les rues dans 200 m, avec leur tracé.
  function requete(lat, lon) {
    function autour(r) { return "(around:" + r + "," + lat + "," + lon + ")"; }
    var m = autour(LARGE), l = autour(LOIN);
    return "[out:json][timeout:10];(" +
      "nwr" + m + '[amenity~"^(bar|pub|nightclub|restaurant|cafe|fast_food|marketplace)$"];' +
      "nwr" + m + "[shop];" +
      "nwr" + m + "[highway=bus_stop];nwr" + m + "[public_transport=platform];nwr" + m + "[railway=tram_stop];" +
      "nwr" + m + "[leisure=park];" +
      "nwr" + l + '[amenity~"^(school|kindergarten|childcare|pharmacy|doctors)$"];' +
      "nwr" + l + '[shop~"^(supermarket|convenience|bakery|pastry)$"];' +
      "nwr" + l + '[railway~"^(station|halt)$"];' +
      "nwr" + l + "[leisure=playground];" +
      ");out center tags;" +
      "way" + autour(PRES) + '[highway~"^(' + RANGS.join("|") + ')(_link)?$"];out geom tags;';
  }

  // Le niveau qu'une zone de bruit annonce, quand la réponse le porte : la
  // borne basse de la première valeur qui ressemble à des décibels.
  function decibels(proprietes) {
    var trouve = null;
    Object.keys(proprietes || {}).forEach(function (k) {
      var v = proprietes[k];
      if (trouve !== null || v === null || typeof v === "object") return;
      if (/^(f?id|gml_id|objectid)$|^id_|_id$|localid|namespace|versionid|lifespan|year|annee|date/i.test(k)) return;
      var n = String(v).match(/\d+(?:[.,]\d+)?/g);
      if (!n) return;
      n = n.map(function (x) { return parseFloat(x.replace(",", ".")); }).filter(function (x) { return x >= 35 && x <= 100; });
      if (n.length) trouve = { bas: Math.min.apply(null, n), texte: String(v).replace(/<[^>]*>/g, " ").trim() };
    });
    return trouve;
  }

  // ---------- Le réseau ----------

  function appel(url, corps) {
    var stop = window.AbortController ? new AbortController() : null;
    var minuteur = setTimeout(function () { if (stop) stop.abort(); }, DELAI);
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: corps, signal: stop ? stop.signal : undefined })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function (j) {
        clearTimeout(minuteur);
        // Overpass répond parfois 200 avec une réponse tronquée et une
        // remarque d'erreur : la prendre pour bonne donnerait des zéros faux.
        if (!j || !Array.isArray(j.elements) || (j.remark && /error|timed out/i.test(j.remark))) throw new Error("réponse incomplète");
        return j.elements;
      }, function (e) { clearTimeout(minuteur); throw e; });
  }

  function interroger(lat, lon, i) {
    i = i || 0;
    if (i >= SERVEURS.length) return Promise.reject(new Error("aucun serveur n'a répondu"));
    var s = (premier + i) % SERVEURS.length;
    return appel(SERVEURS[s], "data=" + encodeURIComponent(requete(lat, lon))).then(function (e) { premier = s; return e; },
      function () { return interroger(lat, lon, i + 1); });
  }

  // Les postes de comptage des Ponts et Chaussées, demandés au premier appui et
  // jamais avant. Le même fichier que lit le portrait d'une commune.
  var traficDemande = false, traficEchec = false;
  function chargerTrafic() {
    if (traficDemande || window.TRAFIC) return;
    traficDemande = true;
    var s = document.createElement("script");
    s.src = KB_TRAFIC;
    s.onload = function () { traficEchec = !window.TRAFIC; rendre(); };
    s.onerror = function () { traficEchec = true; rendre(); };
    document.head.appendChild(s);
  }

  // Le poste le plus proche à moins de 500 m. Ceux dont la position n'a pas pu
  // être recoupée avec le tracé de leur route sont laissés de côté.
  function posteProche(T, lat, lon) {
    var c = {}, mieux = null;
    T.meta.champs.forEach(function (n, k) { c[n] = k; });
    T.postes.forEach(function (p) {
      if (!p[c.position_sure]) return;
      var d = metres(lat, lon, p[c.lat], p[c.lon]);
      if (d <= LARGE && (!mieux || d < mieux.d)) {
        mieux = { d: Math.round(d), route: p[c.route], lieu: p[c.lieu], ouvre: p[c.ouvre], heure: p[c.heure], jours: p[c.jours] };
      }
    });
    return mieux;
  }

  function celluleTrafic(p) {
    var T = window.TRAFIC;
    if (!T) return '<td class="an-inconnu">' + (traficEchec ? "pas lu" : "lecture en cours…") + "</td>";
    var x = posteProche(T, p.lat, p.lon);
    if (!x) return '<td><span class="an-vide">aucun poste à moins de 500 m</span></td>';
    var pas = x.ouvre >= 1000 ? 100 : 10;
    return "<td>" + esc(x.route) + ", " + esc(x.lieu) + '<span class="an-sous">à ' + metresTexte(x.d) + " : " + (Math.round(x.ouvre / pas) * pas).toLocaleString("fr-FR") +
      " véhicules par jour ouvré en " + T.meta.annee + ", surtout de " + x.heure + "\u00a0h à " + (x.heure + 1) + "\u00a0h" +
      (x.jours < T.meta.jours_plein ? " (" + x.jours + " jours mesurés)" : "") + "</span></td>";
  }

  // Les cartes de bruit de l'État au point de l'adresse, par risques.js. Trois
  // états par carte, comme là-bas : dans la zone, hors zone, pas lue.
  function lireBruit(lat, lon) {
    var rq = window.RISQUES, couches = [];
    if (rq && rq.couches && typeof rq.adresseInfo === "function") {
      BRUITS.forEach(function (id) {
        var c = rq.couches.filter(function (x) { return x.id === id; })[0];
        if (c) couches.push(c);
      });
    }
    if (!couches.length) return Promise.resolve({ etat: "nonlu", lignes: [] });
    return Promise.all(couches.map(function (c) {
      return fetch(rq.adresseInfo(c, lat, lon)).then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function (j) {
        if (!j || !Array.isArray(j.features)) throw new Error("réponse inattendue");
        if (!j.features.length) return { nom: c.nom, etat: "hors" };
        var db = decibels(j.features[0].properties);
        // Les cartes stratégiques commencent à 55 dB (Lden) : être dans une
        // zone, c'est être à 55 ou plus, sauf si la réponse annonce moins.
        return { nom: c.nom, etat: db && db.bas < 55 ? "sous" : "dedans", niveau: db ? db.texte : "" };
      }).catch(function () { return { nom: c.nom, etat: "nonlu" }; });
    })).then(function (lignes) {
      var dedans = lignes.some(function (l) { return l.etat === "dedans"; });
      var manque = lignes.some(function (l) { return l.etat === "nonlu"; });
      var lues = lignes.filter(function (l) { return l.etat !== "nonlu"; }).length;
      // partiel : une carte au moins a répondu, une autre non. Cela ne suffit
      // pas à écrire « calme », mais ce n'est pas « rien de lu » non plus.
      return { etat: dedans ? "dedans" : manque ? "nonlu" : "hors", partiel: !dedans && manque && lues > 0, lignes: lignes };
    });
  }

  // ---------- L'état : une entrée par point lu ----------

  var carte = null, bloc = null, calque = null;
  var etats = {};            // cle -> { etat, a, bruit }
  var file = [], tourne = false;
  var pointChoisi = null, vise = false, lieux = true, demande = false;

  function cleDe(p) { return Number(p.lat).toFixed(4) + "," + Number(p.lon).toFixed(4); }

  function adresses() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE_CARTE) || "null");
      return ((d && d.adresses) || []).filter(function (a) { return isFinite(a.lat) && isFinite(a.lon); });
    } catch (e) { return []; }
  }

  function cibles() {
    var l = adresses().map(function (a, i) { return { nom: a.nom, lat: Number(a.lat), lon: Number(a.lon), num: String(i + 1) }; });
    if (pointChoisi) l.push(pointChoisi);
    return l;
  }

  function cacheLire(cle) {
    try { return JSON.parse(sessionStorage.getItem(CLE_CACHE + cle) || "null"); } catch (e) { return null; }
  }
  function cacheEcrire(cle, a) {
    try { sessionStorage.setItem(CLE_CACHE + cle, JSON.stringify(a)); } catch (e) { /* mémoire pleine ou refusée : on relira */ }
  }

  function demander(p) {
    var cle = cleDe(p), e = etats[cle];
    if (e && (e.etat === "ok" || e.etat === "attente" || e.etat === "lecture")) {
      // Une lecture réussie se garde ; seul un bruit resté muet se redemande.
      if (e.etat === "ok" && e.bruit && e.bruit.etat === "nonlu") bruitDe(p, e);
      return;
    }
    etats[cle] = e = { etat: "attente", a: null, bruit: null };
    bruitDe(p, e);
    var garde = cacheLire(cle);
    if (garde && garde.comptes) { e.etat = "ok"; e.a = garde; return; }
    file.push(p);
  }

  function bruitDe(p, e) {
    e.bruit = null;
    lireBruit(p.lat, p.lon).then(function (b) { e.bruit = b; rendre(); });
  }

  // Une adresse après l'autre, avec une pause : les serveurs publics
  // d'Overpass coupent ceux qui envoient des rafales.
  function avancer() {
    if (tourne) return;
    var p = file.shift();
    if (!p) { rendre(); return; }
    var cle = cleDe(p), e = etats[cle];
    if (!e || e.etat !== "attente") { avancer(); return; }
    tourne = true;
    e.etat = "lecture";
    rendre();
    interroger(p.lat, p.lon).then(function (elements) {
      e.a = analyser(elements, p.lat, p.lon);
      e.etat = "ok";
      cacheEcrire(cle, e.a);
    }, function () {
      e.etat = "echec";
    }).then(function () {
      rendre();
      setTimeout(function () { tourne = false; avancer(); }, file.length ? PAUSE : 0);
    });
  }

  function lireTout() {
    demande = true;
    chargerTrafic();
    cibles().forEach(demander);
    rendre();
    avancer();
  }

  function relire(cle) {
    var p = cibles().filter(function (x) { return cleDe(x) === cle; })[0];
    if (!p) return;
    delete etats[cle];
    demander(p);
    rendre();
    avancer();
  }

  // ---------- La carte : les lieux comptés, en points de couleur ----------

  function dessiner() {
    if (!carte || !window.L) return;
    if (!calque) calque = window.L.layerGroup().addTo(carte);
    calque.clearLayers();
    var L = window.L;
    if (pointChoisi) {
      L.circleMarker([pointChoisi.lat, pointChoisi.lon], { radius: 8, color: "#fff", weight: 2.5, fillColor: "#0b0f16", fillOpacity: 1, interactive: false }).addTo(calque);
    }
    if (!lieux) return;
    var faits = {};
    cibles().forEach(function (p) {
      var e = etats[cleDe(p)];
      if (!e || e.etat !== "ok") return;
      // Les deux rayons du tableau, pour voir ce qui tombe dedans.
      L.circle([p.lat, p.lon], { radius: PRES, color: "#0b0f16", weight: 1.3, fill: false, interactive: false }).addTo(calque);
      L.circle([p.lat, p.lon], { radius: LARGE, color: "#0b0f16", weight: 1, dashArray: "3 5", fill: false, interactive: false }).addTo(calque);
      e.a.points.forEach(function (q) {
        var k = q[0] + "|" + q[1] + "|" + q[2];
        if (faits[k]) return;
        faits[k] = true;
        var m = L.circleMarker([q[0], q[1]], { radius: 4.5, color: "#fff", weight: 1.2, fillColor: q[2], fillOpacity: 0.95 }).addTo(calque);
        if (q[3]) m.bindTooltip(esc(q[3]));
      });
    });
  }

  function auClic(e) {
    if (!vise) return;
    vise = false;
    pointChoisi = { nom: "Point choisi sur la carte", lat: e.latlng.lat, lon: e.latlng.lng, num: "+", choisi: true };
    demande = true;
    chargerTrafic();
    demander(pointChoisi);
    rendre();
    avancer();
  }

  // ---------- Le rendu ----------

  function metresTexte(d) { return d >= 1000 ? (d / 1000).toFixed(1).replace(".", ",") + " km" : d + " m"; }
  function ou(v) { return v ? esc(v) : '<span class="an-vide">non renseigné</span>'; }

  function vitesse(v) { return /^\d+$/.test(v) ? v + " km/h" : v === "walk" ? "au pas" : v; }
  function eclairage(v) { return v === "yes" || v === "24/7" || v === "automatic" ? "éclairée" : v === "no" ? "non éclairée" : v; }
  function voies(v) { return /^\d+$/.test(v) ? v + (v === "1" ? " voie" : " voies") : v; }

  function celluleVerdict(e, cle) {
    if (e.etat === "attente") return '<td class="an-inconnu">en attente</td>';
    if (e.etat === "lecture") return '<td class="an-inconnu">lecture en cours…</td>';
    if (e.etat === "echec") {
      return '<td class="an-echec"><span>Le service n\'a pas répondu.</span> Rien n\'a été lu : ce n\'est pas un zéro.' +
        '<button type="button" class="btn ghost petit" data-relire="' + cle + '">Réessayer</button></td>';
    }
    var v = verdict(e.a, e.bruit);
    var classe = v.mot === "animée" ? "an-anime" : v.mot === "intermédiaire" ? "an-moyen" : v.bruit === "dedans" ? "an-bruit" : "an-calme";
    return '<td><span class="an-mot ' + classe + '">' + esc(v.texte.charAt(0).toUpperCase() + v.texte.slice(1)) + "</span>" +
      '<span class="an-sous">' + v.points + " point" + (v.points > 1 ? "s" : "") + " sur 5" + (e.bruit ? "" : ", lecture du bruit en cours…") + "</span></td>";
  }

  function celluleBruit(e) {
    var b = e.bruit;
    if (!b) return '<td class="an-inconnu">lecture en cours…</td>';
    if (!b.lignes.length) return '<td class="an-inconnu">pas lu</td>';
    return "<td>" + b.lignes.map(function (l) {
      var mot = l.etat === "dedans" ? "dans la zone, 55 dB ou plus" : l.etat === "sous" ? "dans une zone sous 55 dB" : l.etat === "hors" ? "hors zone" : "pas lu";
      return '<span class="an-ligne ' + (l.etat === "dedans" ? "an-oui" : l.etat === "nonlu" ? "an-inconnu" : "an-non") + '">' + esc(l.nom) + " : " + mot +
        (l.niveau ? " (" + esc(l.niveau) + ")" : "") + "</span>";
    }).join("") + "</td>";
  }

  function rendre() {
    if (!bloc) return;
    var z = bloc.querySelector("#an-resultat"), b = bloc.querySelector("#an-ici"), t = bloc.querySelector("#an-lieux");
    b.setAttribute("aria-pressed", vise ? "true" : "false");
    b.className = "btn ghost petit" + (vise ? " an-vise" : "");
    b.textContent = vise ? "Cliquez un point de la carte…" : "Lire la rue ici";
    if (carte && carte.getContainer) carte.getContainer().style.cursor = vise ? "crosshair" : "";
    dessiner();

    var liste = cibles().filter(function (p) { return etats[cleDe(p)]; });
    var faits = liste.filter(function (p) { return etats[cleDe(p)].etat === "ok"; }).length;
    t.hidden = !faits;
    t.className = "chip" + (lieux ? " actif" : "");
    t.setAttribute("aria-pressed", lieux ? "true" : "false");
    bloc.querySelector("#an-legende").hidden = !(faits && lieux);

    if (!liste.length) {
      z.innerHTML = demande
        ? '<p class="hint">Enregistrez d\'abord une adresse dans « Vos logements », ou lisez un point avec « Lire la rue ici ».</p>'
        : "";
      return;
    }
    var n = liste.length + 1;
    var h = '<div class="table-wrap"><table class="an-table"><thead><tr><th>Autour de l\'adresse</th>' +
      liste.map(function (p) { return '<th class="an-adr"><span class="an-num">' + esc(p.num) + "</span> " + esc(p.nom) + "</th>"; }).join("") + "</tr></thead><tbody>";

    function groupe(titre, source) {
      h += '<tr class="an-gr"><th colspan="' + n + '">' + titre + (source ? ' <span class="an-source">' + source + "</span>" : "") + "</th></tr>";
    }
    // Une ligne : son intitulé, puis pour chaque adresse lue ce que rend f.
    // Une adresse pas encore lue, ou muette, dit « pas lu », jamais zéro.
    function ligne(titre, f, classe) {
      h += "<tr" + (classe ? ' class="' + classe + '"' : "") + "><th>" + titre + "</th>" + liste.map(function (p) {
        var e = etats[cleDe(p)];
        return e.etat === "ok" ? f(e.a, e, p) : '<td class="an-inconnu">pas lu</td>';
      }).join("") + "</tr>";
    }

    groupe("Le verdict et ses cinq termes", "un point par terme qui compte");
    h += '<tr class="an-verdict"><th>Verdict</th>' + liste.map(function (p) { var c = cleDe(p); return celluleVerdict(etats[c], c); }).join("") + "</tr>";
    [0, 1, 2, 3, 4].forEach(function (i) {
      var modele = null;
      liste.forEach(function (p) { var e = etats[cleDe(p)]; if (!modele && e.etat === "ok") modele = verdict(e.a, e.bruit).termes[i]; });
      if (!modele) return;
      ligne(esc(modele.nom) + '<span class="an-source">' + esc(modele.seuil) + "</span>", function (a, e) {
        var x = verdict(a, e.bruit).termes[i];
        return '<td class="' + (x.compte ? "an-compte" : "an-compte-pas") + '">' + esc(x.valeur) + '<span class="an-sous">' + (x.compte ? "compte, 1 point" : "ne compte pas") + "</span></td>";
      });
    });
    // Tant que rien n'est lu, le tableau s'arrête au verdict : quatre-vingts
    // cases « pas lu » ne diraient rien de plus que la première.
    if (!faits) { z.innerHTML = h + "</tbody></table></div>"; return; }
    h += '<tr><th>Bruit officiel à l\'adresse<span class="an-source">ne donne pas de point, mais interdit « calme » à 55 dB ou plus</span></th>' +
      liste.map(function (p) { var e = etats[cleDe(p)]; return e.etat === "ok" ? celluleBruit(e) : '<td class="an-inconnu">pas lu</td>'; }).join("") + "</tr>";

    groupe("La rue la plus proche", "telle qu'OpenStreetMap la décrit");
    function rue(titre, f) {
      ligne(titre, function (a) { return a.rue ? "<td>" + f(a.rue) + "</td>" : '<td class="an-inconnu">aucune rue dans 200 m</td>'; });
    }
    rue("Nom", function (r) { return (r.nom ? esc(r.nom) : r.ref ? esc(r.ref) : '<span class="an-vide">sans nom dans la carte</span>') + '<span class="an-sous">à ' + metresTexte(r.d) + " du point</span>"; });
    rue("Rang", function (r) { return esc(nomRang(r.highway)) + (r.ref && r.nom ? '<span class="an-sous">' + esc(r.ref) + "</span>" : ""); });
    rue("Vitesse autorisée", function (r) { return ou(vitesse(r.maxspeed)); });
    rue("Voies", function (r) { return ou(voies(r.lanes)); });
    rue("Éclairage", function (r) { return ou(eclairage(r.lit)); });
    rue("Revêtement", function (r) { return ou(SURFACES[r.surface] || r.surface); });
    ligne('Plus grand axe dans 200 m<span class="an-source">ne compte pas dans le verdict</span>', function (a) {
      if (!a.rue) return '<td class="an-inconnu">aucune rue dans 200 m</td>';
      if (!a.axe) return '<td><span class="an-vide">' + (rang(a.rue.highway) <= rang("tertiary") ? "la rue elle-même" : "aucun") + "</span></td>";
      return "<td>" + esc(a.axe.nom || a.axe.ref || "sans nom") + '<span class="an-sous">' + esc(nomRang(a.axe.highway)) + ", à " + metresTexte(a.axe.d) + "</span></td>";
    });

    ligne('Comptage de trafic le plus proche<span class="an-source">poste permanent des Ponts et Chaussées, dans 500 m ; ne compte pas dans le verdict</span>',
      function (a, e, p) { return celluleTrafic(p); });

    groupe("Combien autour", "dans 200 m, puis dans 500 m");
    FAMILLES.forEach(function (f) {
      ligne(esc(f.nom), function (a) {
        var c = a.comptes[f.id];
        return '<td class="an-nb"><b>' + c.r200 + '</b><span class="an-pt">·</span>' + c.r500 + "</td>";
      }, f.de ? "an-dont" : "");
    });

    groupe("Le plus proche, à pied", "ligne droite × 1,3, à 4,8 km/h");
    PROCHES.forEach(function (pr) {
      ligne(esc(pr.nom), function (a) {
        var x = a.proches[pr.id];
        if (!x) return '<td><span class="an-vide">aucun à moins de ' + metresTexte(pr.portee) + "</span></td>";
        return "<td><b>" + x.min + " min</b>" + '<span class="an-sous">' + (x.nom ? esc(x.nom) + ", " : "") + metresTexte(x.d) + "</span></td>";
      });
    });

    h += "</tbody></table></div>";
    z.innerHTML = h;
  }

  function style() {
    if (document.getElementById("an-style")) return;
    var s = document.createElement("style");
    s.id = "an-style";
    s.textContent = [
      ".an-bloc{margin:16px 0 0;padding:18px 20px;border:1px solid var(--border);border-radius:var(--r-m);background:var(--surface);box-shadow:var(--ombre-s)}",
      ".an-tete{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 14px;margin-bottom:10px}",
      ".an-tete h3{margin:0;font-size:17px}.an-tete span{font-size:13px;color:var(--muted)}",
      ".an-bloc>.hint{margin:0}",
      ".an-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 0}",
      ".an-actions .btn,.an-actions .chip{min-height:44px}.an-actions .chip{margin-left:auto}",
      ".an-vise{background:var(--accent-soft);border-color:var(--accent)}",
      "#an-legende{display:flex;flex-wrap:wrap;gap:5px 16px;margin:12px 0 0;padding:0;list-style:none;font-size:12.5px;color:var(--text-2)}",
      "#an-legende[hidden],#an-lieux[hidden]{display:none}",
      "#an-legende li{margin:0;display:flex;align-items:center;gap:6px}",
      // Les points sont posés sur un fond de carte toujours clair : leurs couleurs sont fixes, cerclées de blanc ici comme là-bas.
      "#an-legende i{flex:none;width:11px;height:11px;border-radius:50%;border:1.5px solid #fff;box-shadow:0 0 0 1px var(--border-fort)}",
      "#an-legende i.an-cercle{background:none;border:1.5px solid var(--text);box-shadow:none}",
      "#an-legende i.an-cercle2{background:none;border:1.5px dashed var(--text);box-shadow:none}",
      // Largeur nulle puis ramenée à 100 % : le tableau défile dans son cadre
      // au lieu d'élargir la colonne de la carte, et la page avec elle.
      "#an-resultat .table-wrap{width:0;min-width:100%;margin:14px 0 0;box-shadow:none;border-radius:var(--r-s)}",
      "#an-resultat>.hint{margin:12px 0 0}",
      ".an-table{width:100%;border-collapse:collapse;font-size:14px;margin:0}",
      ".an-table th,.an-table td{padding:9px 14px;text-align:left;vertical-align:top;line-height:1.4;border:0;border-top:1px solid var(--border)}",
      ".an-table thead th{border-top:0;vertical-align:middle}",
      ".an-table thead th.an-adr{text-transform:none;letter-spacing:0;font-size:13.5px;font-weight:600;color:var(--text);min-width:150px}",
      ".an-num{display:inline-grid;place-items:center;width:20px;height:20px;margin-right:7px;border-radius:50%;background:var(--text);color:var(--surface);font-size:11.5px;line-height:1;font-weight:700;vertical-align:baseline}",
      ".an-table tbody th{font-weight:500;text-transform:none;letter-spacing:0;font-size:14px;color:var(--text);background:none;min-width:150px}",
      ".an-table tr.an-gr th{padding-top:11px;padding-bottom:7px;background:var(--surface-2);font-size:var(--micro);font-weight:650;text-transform:uppercase;letter-spacing:1px;color:var(--muted)}",
      ".an-table tbody tr.an-gr:hover{background:none}",
      ".an-source{display:block;font-size:12.5px;line-height:1.45;color:var(--muted);font-weight:400;text-transform:none;letter-spacing:0}",
      ".an-table tr.an-gr .an-source{display:inline;margin-left:10px;font-size:12px}",
      ".an-sous,.an-ligne{display:block;font-size:12.5px;line-height:1.45;color:var(--muted);font-weight:400}",
      ".an-ligne{margin:0 0 3px}.an-ligne.an-oui{color:var(--warn);font-weight:600}.an-ligne.an-non{color:var(--text-2)}",
      ".an-vide,.an-inconnu{color:var(--muted);font-style:italic}",
      ".an-table tr.an-dont th{padding-left:28px;color:var(--text-2);font-size:13.5px}",
      ".an-nb{font-variant-numeric:tabular-nums;color:var(--text-2);white-space:nowrap}.an-nb b{color:var(--text);font-weight:650}.an-pt{margin:0 7px;color:var(--muted)}",
      // Le verdict : un mot dans une pastille, jamais la couleur seule. « Animée » n'est ni bien ni mal, d'où le bleu du site et pas un vert ou un rouge.
      ".an-table tr.an-verdict th,.an-table tr.an-verdict td{padding-top:13px;padding-bottom:13px}",
      ".an-mot{display:inline-block;padding:5px 11px;border-radius:9px;font-weight:650;font-size:14px;line-height:1.35;border:1px solid transparent}",
      ".an-mot+.an-sous{margin-top:5px}",
      ".an-anime{background:var(--accent);color:var(--surface)}",
      ".an-moyen{background:var(--accent-soft);color:var(--accent);border-color:var(--accent)}",
      ".an-calme{background:var(--surface-2);color:var(--text);border-color:var(--border-fort)}",
      ".an-bruit{background:var(--warn-soft);color:var(--warn);border-color:var(--warn)}",
      // Un terme qui compte : pastille pleine. Qui ne compte pas : pastille creuse.
      ".an-compte,.an-compte-pas{font-weight:600}",
      ".an-compte .an-sous{color:var(--accent);font-weight:600}",
      ".an-compte .an-sous::before,.an-compte-pas .an-sous::before{content:\"\";display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:currentColor;vertical-align:0}",
      ".an-compte-pas .an-sous::before{background:none;box-shadow:inset 0 0 0 1.5px currentColor}",
      ".an-echec{color:var(--text-2);font-size:13px}.an-echec span{display:block;color:var(--warn);font-weight:600;font-size:14px}",
      ".an-echec .btn{display:flex;margin-top:8px;min-height:44px}",
      ".an-comment{margin:14px 0 0;border-top:1px solid var(--border);padding-top:4px}",
      ".an-comment summary{cursor:pointer;color:var(--accent);font-weight:600;font-size:14px;padding:10px 0;min-height:44px;display:flex;align-items:center}",
      ".an-comment ol,.an-limites{margin:4px 0 0;padding-left:20px;font-size:13.5px;line-height:1.55;color:var(--text-2)}",
      ".an-comment li,.an-limites li{margin:4px 0}",
      ".an-comment p{margin:10px 0 0;font-size:13.5px;line-height:1.55;color:var(--text-2)}",
      ".an-limites-t{margin:14px 0 0;font-size:var(--micro);text-transform:uppercase;letter-spacing:1px;color:var(--muted);font-weight:650}",
      ".an-credit{margin:12px 0 0;font-size:12.5px;color:var(--muted)}",
      "@media (max-width:640px){.an-bloc{padding:16px}.an-table th,.an-table td{padding:9px 10px}.an-table tbody th{min-width:128px}.an-table thead th.an-adr{min-width:172px}" +
        ".an-table tr.an-gr .an-source{display:block;margin-left:0}.an-actions .btn{width:100%;min-height:44px;justify-content:center}.an-actions .chip{margin-left:0;min-height:44px}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function installer() {
    if (bloc) return;
    var hote = document.getElementById("carte-map");
    if (!hote) return;
    style();
    bloc = document.createElement("div");
    bloc.className = "an-bloc";
    bloc.innerHTML =
      '<div class="an-tete"><h3>La rue : animée ou calme</h3><span>Ce qu\'OpenStreetMap recense autour de chaque adresse</span></div>' +
      '<p class="hint">Bars, commerces, arrêts, écoles, rang de la rue : comptés dans 200 m et dans 500 m. Rien n\'est demandé avant que vous appuyiez : ' +
      "la position de l'adresse part alors vers Overpass, un service public d'OpenStreetMap, et vers le géoportail de l'État pour le bruit.</p>" +
      '<div class="an-actions"><button type="button" class="btn ghost petit" id="an-lire">Lire la rue à mes adresses</button>' +
      '<button type="button" class="btn ghost petit" id="an-ici" aria-pressed="false">Lire la rue ici</button>' +
      '<button type="button" class="chip" id="an-lieux" aria-pressed="true" hidden>Lieux comptés sur la carte</button></div>' +
      '<ul id="an-legende" hidden>' + LEGENDE.map(function (l) { return '<li><i style="background:' + l[0] + '"></i>' + esc(l[1]) + "</li>"; }).join("") +
      '<li><i class="an-cercle"></i>200 m</li><li><i class="an-cercle2"></i>500 m</li></ul>' +
      '<div id="an-resultat" aria-live="polite"></div>' +
      '<details class="an-comment"><summary>Comment c\'est calculé</summary>' +
      "<p>Cinq termes, un point chacun. Chaque terme est dans le tableau avec sa valeur, et dit s'il a compté.</p><ol>" +
      "<li>La rue la plus proche est une route secondaire ou plus grande : autoroute, voie rapide, route nationale, route secondaire, bretelles comprises. " +
      "Une rue piétonne compte aussi, si elle a 10 commerces ou plus dans 200 m.</li>" +
      "<li>10 commerces ou plus dans 200 m.</li>" +
      "<li>3 bars, pubs ou boîtes de nuit, ou plus, dans 200 m.</li>" +
      "<li>3 arrêts de bus ou de tram, ou plus, dans 200 m. Deux poteaux du même nom à moins de 150 m l'un de l'autre, un par sens, sont un seul arrêt ; un quai sans nom est rattaché à l'arrêt voisin.</li>" +
      "<li>5 restaurants, cafés ou points de restauration rapide, ou plus, dans 200 m.</li></ol>" +
      "<p><b>3 points ou plus : animée. 2 points : intermédiaire. 0 ou 1 point : calme.</b> Les seuils sont un choix de ce site, pas une norme : " +
      "ils se discutent, c'est pourquoi chaque compte reste visible.</p>" +
      "<p>Le bruit officiel ne donne pas de point, mais il empêche d'écrire « calme » : dans une zone des cartes de bruit de l'État, qui commencent à 55 dB " +
      "en moyenne sur la journée, le tableau écrit « peu de commerces, mais dans une zone de bruit cartographiée ». Si le géoportail n'a pas répondu, il écrit que le bruit n'a pas été lu, ou qu'il ne l'a été qu'en partie.</p>" +
      "<p>La rue la plus proche est celle dont un tronçon passe le plus près du point, à 200 m au plus. Chemins, pistes cyclables et allées de parking sont écartés. " +
      "Les temps à pied prennent la ligne droite, allongée de 30 % pour les détours, à 4,8 km/h. Le plus proche supermarché, la gare, l'école, la pharmacie et le médecin " +
      "sont cherchés jusqu'à 1,5 km, l'arrêt jusqu'à 500 m.</p></details>" +
      '<p class="an-limites-t">Ce que ce tableau ne sait pas</p><ul class="an-limites">' +
      "<li>OpenStreetMap est tenu par des bénévoles : un commerce peut manquer, un autre avoir fermé depuis. Un zéro veut dire « aucun dans la carte ».</li>" +
      "<li>Aucun horaire d'ouverture n'est lu : « animée » ne dit rien de la nuit à lui seul. Trois bars ouverts jusqu'à une heure et trois salons de thé comptent pareil.</li>" +
      "<li>Les rayons sont à vol d'oiseau : une voie ferrée ou une rivière à traverser n'y change rien.</li>" +
      "<li>Le point est celui où le géocodage a placé l'adresse. Pour un quartier ou une commune, c'est son centre, et à un angle la rue la plus proche peut être celle d'à côté.</li></ul>" +
      '<p class="an-credit">Données : <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© les contributeurs d\'OpenStreetMap, ODbL</a>, lues par Overpass au moment où vous appuyez. ' +
      'Trafic : <a href="https://data.public.lu/fr/datasets/pch-comptage-trafic/" target="_blank" rel="noopener">Administration des Ponts et Chaussées, comptages de trafic, CC0</a>.</p>';
    // Juste après « Ce que l'adresse subit » : l'un dit ce que l'adresse
    // reçoit, l'autre ce qui vit autour.
    var voisin = hote.parentNode.querySelector(".rq-bloc");
    if (voisin && voisin.nextSibling) hote.parentNode.insertBefore(bloc, voisin.nextSibling);
    else hote.parentNode.appendChild(bloc);
    bloc.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.id === "an-lire") lireTout();
      else if (b.id === "an-ici") { vise = !vise; rendre(); }
      else if (b.id === "an-lieux") { lieux = !lieux; rendre(); }
      else if (b.dataset.relire) relire(b.dataset.relire);
    });
    rendre();
  }

  function recevoir(c) {
    if (!c || carte === c) return;
    carte = c;
    installer();
    carte.on("click", auClic);
  }

  if (typeof document !== "undefined") {
    document.addEventListener("luxguide:carte", function (e) { recevoir(e.detail && e.detail.carte); });
    if (window.LUXGUIDE_CARTE) recevoir(window.LUXGUIDE_CARTE);
  }

  // Pour les essais : les calculs, sans réseau.
  window.ANIMATION = {
    distanceSegment: distanceSegment, metres: metres, minutesAPied: minutesAPied, famillesDe: famillesDe, posteProche: posteProche,
    analyser: analyser, verdict: verdict, requete: requete, decibels: decibels, serveurs: SERVEURS
  };
})();
