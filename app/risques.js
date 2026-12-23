// Cartes officielles sur l'onglet « Comparer des logements » : zones
// inondables, fortes pluies, bruit, projets de logement, patrimoine protégé,
// zones archéologiques, réseau de tram et de bus, parcelle et bâtiments.
//
// Avant de signer, la question n'est pas seulement « qu'y a-t-il autour » mais
// « qu'est-ce que l'adresse subit ». L'État publie ces cartes, mais chacune sur
// sa page, sous un nom technique. Ici elles se posent sur la carte des
// logements d'un clic, et un clic sur la carte dit ce que chaque couche
// affichée contient à cet endroit. Un bouton lit l'eau et le bruit d'un coup à
// toutes les adresses enregistrées.
//
// Module autonome. Il ne lit rien de ui.js : la carte lui arrive par
// l'événement « luxguide:carte », et les adresses par la clé de stockage que
// l'onglet écrit déjà. Les couches sont des services WMS publics, sans clé :
//   1. wms.inspire.geoportail.lu, thèmes « zones à risque naturel » (nz),
//      « santé et sécurité des personnes » (hh), « parcelles cadastrales » (cp)
//      et « bâtiments » (bu) de la directive INSPIRE ;
//   2. wms.geoportail.lu, les couches du géoportail national.
// Chaque couche dit son producteur, sa licence, son millésime quand il est
// connu, et sa page.
//
// Ce que le module envoie : le cadre de la carte regardée, pour recevoir
// l'image, et le point cliqué ou l'adresse lue. Rien d'autre, et seulement
// une fois une couche allumée.

(function () {
  "use strict";

  var NZ = "https://wms.inspire.geoportail.lu/geoserver/nz/wms";
  var HH = "https://wms.inspire.geoportail.lu/geoserver/hh/wms";
  var CP = "https://wms.inspire.geoportail.lu/geoserver/cp/wms";
  var BU = "https://wms.inspire.geoportail.lu/geoserver/bu/wms";
  var GP = "https://wms.geoportail.lu/public_map_layers/service";
  var AGE = "Administration de la gestion de l'eau";
  var AEV = "Administration de l'environnement";
  var ACT = "Administration du cadastre et de la topographie";
  var BRUIT = "https://data.public.lu/fr/datasets/environmental-noise-strategic-noise-maps/";
  var GEOPORTAIL = "https://map.geoportail.lu";
  var CLE_CARTE = "luxguide.carte.v1";

  // Les cartes de bruit commencent à 55 dB Lden. Un point qui n'y figure pas
  // n'est donc pas « hors zone », ce qui se lirait « silencieux » : il est sous
  // le seuil, ou à un endroit que personne n'a cartographié.
  var SOUS_SEUIL = "sous 55 dB ou non cartographié";
  var AU_MOINS = "dans une zone de 55 dB ou plus";
  // Les classes publiées, champ « category » des données sources.
  var CLASSES = {
    lden5559: "55 à 59 dB", lden6064: "60 à 64 dB", lden6569: "65 à 69 dB",
    lden7074: "70 à 74 dB", ldengreaterthan75: "75 dB et plus"
  };

  // lire : la couche répond à « ce point est-il dedans ». hors : ce qu'on dit
  // quand le point n'y est pas. aide : une ligne, toujours visible. plus : ce
  // qui se déplie avec la source. bruit : la réponse se dit en décibels.
  // fiche : la couche ne délimite pas une zone, elle décrit un objet (une
  // parcelle, un bâtiment), et « dedans » ou « hors » n'y voudrait rien dire.
  // annee : absente quand le millésime de la couche n'est pas établi.
  var GROUPES = [
    { nom: "Eau", intro: "Crues des cours d'eau et ruissellement d'orage.", couches: [
      { id: "crue10", nom: "Crue décennale", url: NZ, couche: "NZ.HazardArea_FloodHazard10.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-10-year-flood-3/",
        dedans: "dans la zone inondée par une crue décennale", hors: "hors de la zone de crue décennale", lire: true,
        aide: "Une chance sur dix chaque année." },
      { id: "crue100", nom: "Crue centennale", url: NZ, couche: "NZ.HazardArea_FloodHazard100.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-100-year-flood-3/",
        dedans: "dans la zone inondée par une crue centennale", hors: "hors de la zone de crue centennale", lire: true,
        aide: "Une chance sur cent chaque année.",
        plus: "Soit environ une chance sur quatre en trente ans de prêt." },
      { id: "crueext", nom: "Crue extrême", url: NZ, couche: "NZ.HazardArea_FloodHazardExtreme.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-extreme-flood-3/",
        dedans: "dans la zone d'une crue extrême", hors: "hors de la zone de crue extrême", lire: true,
        aide: "Le scénario le plus large qui soit cartographié." },
      { id: "pluies", nom: "Fortes pluies", url: GP, couche: "2045", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/flashflood-hazard-map/",
        dedans: "dans une zone de danger en cas de fortes pluies", hors: "hors des zones de ruissellement cartographiées", lire: true,
        aide: "Le ruissellement d'un orage, loin de tout cours d'eau.",
        plus: "Comme dans la vallée de l'Ernz en 2016 et au Mullerthal en 2018." }
    ] },
    { nom: "Bruit", intro: "Cartes stratégiques de 2021, en Lden. Elles commencent à 55 dB.",
      note: "Lden est l'indicateur de la directive 2002/49/CE : le niveau moyen sur vingt-quatre heures, où la soirée et la nuit " +
        "pèsent plus lourd que la journée. Ce n'est donc pas le bruit de jour. Sous 55 dB, ou hors des axes cartographiés et de " +
        "l'agglomération, rien n'est dessiné : un point sans couleur n'est pas un point silencieux. La carte de nuit (Lnight) " +
        "existe dans les données téléchargeables, elle n'est pas affichée ici.",
      couches: [
      { id: "bruit_route", nom: "Grandes routes", url: HH, couche: "HH.NoiseContours_MajorRoads_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "bruit des grandes routes", hors: SOUS_SEUIL, lire: true, bruit: true,
        aide: "Les axes de plus de trois millions de véhicules par an." },
      { id: "bruit_agglo", nom: "Rues de l'agglomération", url: HH, couche: "HH.NoiseContours_RoadsInAgglomeration_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "bruit des rues de l'agglomération", hors: SOUS_SEUIL, lire: true, bruit: true,
        aide: "Toutes les routes de l'agglomération, pas seulement les grands axes.",
        plus: "Hors de l'agglomération cartographiée, cette carte ne dit rien : seules les grandes routes y sont mesurées." },
      { id: "bruit_rail", nom: "Voies ferrées", url: HH, couche: "HH.NoiseContours_MajorRailways_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "bruit des voies ferrées", hors: SOUS_SEUIL, lire: true, bruit: true,
        aide: "Les lignes de plus de trente mille trains par an." },
      { id: "bruit_air", nom: "Aéroport", url: HH, couche: "HH.NoiseContours_MajorAirports_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "bruit de l'aéroport", hors: SOUS_SEUIL, lire: true, bruit: true,
        aide: "Les couloirs d'approche du Findel.",
        plus: "Ils survolent des quartiers que la distance ne laisse pas deviner." }
    ] },
    { nom: "Autour", intro: "Ce qui se construit, se protège ou circule près de l'adresse.", couches: [
      { id: "pap", nom: "Projets de logement", url: GP, couche: "696", par: "Ministère des Affaires intérieures", licence: "CC0", annee: 2026,
        page: GEOPORTAIL,
        dedans: "dans le périmètre d'un plan d'aménagement particulier approuvé", hors: "hors de tout plan d'aménagement particulier approuvé", lire: true,
        aide: "Les plans d'aménagement particulier approuvés.",
        plus: "Là où un quartier va se construire, donc des chantiers, puis des voisins." },
      { id: "patrimoine", nom: "Sites et monuments", url: GP, couche: "709", par: "Ministère des Affaires intérieures", licence: "CC0", annee: 2026,
        page: GEOPORTAIL,
        dedans: "sur un site ou un monument protégé", hors: "hors des sites et monuments protégés", lire: true,
        aide: "Un immeuble protégé ne se transforme pas librement.",
        plus: "À savoir avant d'acheter pour rénover." },
      { id: "archeo", nom: "Zones archéologiques", url: GP, couche: "2560", par: "Institut national de recherches archéologiques", licence: "CC0",
        page: GEOPORTAIL,
        dedans: "dans une zone archéologique", hors: "hors des zones archéologiques cartographiées", lire: true,
        aide: "Là où le sous-sol est surveillé par les archéologues.",
        plus: "Avant de creuser ou de bâtir dans une telle zone, demandez à l'Institut ce qu'elle implique pour votre projet." },
      { id: "transports", nom: "Tram, bus et arrêts", url: GP, couche: "813", par: "Luxtram, AVL, TICE, RGTR", licence: "licence non précisée sur la couche",
        page: GEOPORTAIL, lire: false,
        aide: "Le tracé des lignes et les arrêts, sans les horaires.",
        plus: "Une image à regarder, pas une mesure : le clic ne la lit pas. Les horaires ouverts sont ceux du GTFS national, " +
          "que l'onglet « Bus, tram et train » utilise.",
        page2: ["le GTFS national", "https://data.public.lu/fr/datasets/horaires-et-arrets-des-transport-publics-gtfs/"] }
    ] },
    { nom: "Le terrain", intro: "La parcelle et ce qui est bâti dessus, d'après le cadastre. À lire en zoomant sur la rue.", couches: [
      { id: "parcelle", nom: "Parcelle cadastrale", url: CP, couche: "CP.CadastralParcel", par: ACT, licence: "CC0",
        page: GEOPORTAIL, lire: true, fiche: "parcelle",
        aide: "Les limites des parcelles. Un clic dit le numéro et la surface.",
        plus: "La surface est celle que le cadastre publie, pas une mesure de géomètre : l'acte notarié fait foi." },
      { id: "batiments", nom: "Bâtiments", url: BU, couche: "BU.Building", par: ACT, licence: "CC0",
        page: GEOPORTAIL, lire: true, fiche: "batiment",
        aide: "L'emprise au sol de chaque bâtiment relevé.",
        plus: "Une construction récente peut ne pas encore y figurer." }
    ] }
  ];
  var TOUTES = [];
  GROUPES.forEach(function (g) { g.couches.forEach(function (c) { TOUTES.push(c); }); });
  // L'eau et le bruit seulement : au point d'une adresse, que le géocodage pose
  // souvent sur la chaussée, la parcelle lue serait celle de la rue.
  var LUES_AUX_ADRESSES = ["crue10", "crue100", "crueext", "pluies", "bruit_route", "bruit_agglo", "bruit_rail", "bruit_air"];

  var carte = null, posees = {}, bloc = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function parId(id) { return TOUTES.filter(function (c) { return c.id === id; })[0]; }

  // ---------- Lire un point ----------

  var R = 6378137;
  function mercator(lat, lon) {
    return [R * lon * Math.PI / 180, R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
  }

  // Un cadre de 101 pixels d'un mètre de côté, centré sur le point : le pixel
  // du milieu est exactement l'endroit demandé.
  function adresseInfo(c, lat, lon) {
    var m = mercator(lat, lon), d = 50.5;
    return c.url + "?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=" + encodeURIComponent(c.couche) +
      "&QUERY_LAYERS=" + encodeURIComponent(c.couche) + "&STYLES=&FORMAT=image%2Fpng&CRS=EPSG%3A3857&WIDTH=101&HEIGHT=101&I=50&J=50" +
      "&FEATURE_COUNT=1&INFO_FORMAT=application%2Fjson&BBOX=" +
      [m[0] - d, m[1] - d, m[0] + d, m[1] + d].map(function (x) { return x.toFixed(2); }).join("%2C");
  }

  // La classe de bruit, cherchée dans toutes les propriétés rendues : le nom
  // du champ peut changer d'un service à l'autre, pas les valeurs publiées.
  // Rien de reconnu, rien de rendu : on n'invente pas une classe.
  function classeBruit(p) {
    var trouve = null;
    Object.keys(p || {}).forEach(function (k) {
      if (trouve || p[k] === null || typeof p[k] === "object") return;
      var v = String(p[k]).toLowerCase().replace(/[^a-z0-9]/g, "");
      Object.keys(CLASSES).forEach(function (cl) { if (!trouve && v === cl) trouve = CLASSES[cl]; });
    });
    return trouve;
  }

  // Une propriété par son nom, sans égard à la casse.
  function prop(p, nom) {
    var v = null;
    Object.keys(p).forEach(function (k) {
      if (v === null && k.toLowerCase() === nom && p[k] !== null && p[k] !== "" && typeof p[k] !== "object") {
        v = String(p[k]).replace(/<[^>]*>/g, " ").trim();
      }
    });
    return v;
  }

  function milliers(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }

  // La parcelle : son numéro, sa surface, sa référence, quand le service les
  // rend. La surface arrive en mètres carrés.
  function ficheParcelle(p) {
    var f = { label: prop(p, "label"), ref: prop(p, "national_cadastral_reference"), surface: null };
    var a = parseFloat(prop(p, "area"));
    if (isFinite(a) && a > 0) f.surface = milliers(Math.round(a)) + " m²";
    return f;
  }

  // Rend { dedans: true | false, champs: [[nom, valeur]], classe, fiche }, ou
  // rejette quand le service n'a pas répondu : « pas lu » ne doit jamais se
  // lire « hors zone ».
  function lirePoint(c, lat, lon) {
    return fetch(adresseInfo(c, lat, lon)).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      var f = j && j.features;
      if (!Array.isArray(f)) throw new Error("réponse inattendue");
      if (!f.length) return { dedans: false, champs: [], classe: null, fiche: null };
      var p = f[0].properties || {}, champs = [];
      if (c.bruit) return { dedans: true, champs: [], classe: classeBruit(p), fiche: null };
      if (c.fiche) return { dedans: true, champs: [], classe: null, fiche: c.fiche === "parcelle" ? ficheParcelle(p) : {} };
      Object.keys(p).forEach(function (k) {
        var v = p[k];
        if (v === null || v === "" || typeof v === "object") return;
        if (/^(f?id|gml_id|label|objectid)$|^id_|_id$|localid|namespace|versionid|lifespan/i.test(k)) return;
        if (champs.length < 3) champs.push([k.replace(/_/g, " "), String(v).replace(/<[^>]*>/g, " ").trim()]);
      });
      return { dedans: true, champs: champs, classe: null, fiche: null };
    });
  }

  // Ce qu'une réponse veut dire, en une phrase, pour la bulle.
  function phrase(c, r) {
    if (c.bruit) return r.dedans ? (r.classe ? r.classe + " (Lden)" : AU_MOINS) : SOUS_SEUIL;
    if (c.fiche === "parcelle") {
      if (!r.dedans) return "aucune parcelle rendue à ce point";
      var m = [];
      if (r.fiche.label) m.push("numéro " + r.fiche.label);
      if (r.fiche.surface) m.push(r.fiche.surface);
      if (r.fiche.ref) m.push("référence " + r.fiche.ref);
      return m.length ? m.join(", ") : "une parcelle est dessinée ici, le service n'a rendu ni son numéro ni sa surface";
    }
    if (c.fiche === "batiment") return r.dedans ? "un bâtiment est relevé à ce point" : "aucun bâtiment relevé à ce point";
    return r.dedans ? c.dedans : c.hors;
  }

  // ---------- Les couches sur la carte ----------

  function basculer(id) {
    var c = parId(id);
    if (!c || !carte || !window.L) return;
    if (posees[id]) {
      carte.removeLayer(posees[id]);
      delete posees[id];
    } else {
      posees[id] = window.L.tileLayer.wms(c.url, {
        layers: c.couche, format: "image/png", transparent: true, version: "1.3.0",
        opacity: 0.62, maxZoom: 19, tileSize: 512,
        // Le producteur et la licence, sans le nom de la couche : Leaflet
        // n'écrit qu'une fois deux crédits identiques, et quatre cartes de
        // bruit allumées ne prennent ainsi qu'une mention. Avec le nom, le
        // cartouche recouvrait la moitié de la carte sur un téléphone.
        attribution: esc(c.par) + ", " + esc(c.licence)
      }).addTo(carte);
    }
    etat();
  }

  function actives() { return TOUTES.filter(function (c) { return posees[c.id]; }); }

  function auClic(e) {
    var liste = actives().filter(function (c) { return c.lire; });
    if (!liste.length) return;
    var lat = e.latlng.lat, lon = e.latlng.lng;
    var bulle = window.L.popup({ maxWidth: 300 }).setLatLng(e.latlng)
      .setContent('<div class="rq-bulle"><b>À cet endroit</b><p>Lecture des cartes officielles…</p></div>').openOn(carte);
    Promise.all(liste.map(function (c) {
      return lirePoint(c, lat, lon).then(function (r) { return { c: c, r: r }; }, function () { return { c: c, r: null }; });
    })).then(function (res) {
      var h = '<div class="rq-bulle"><b>À cet endroit</b><ul>';
      res.forEach(function (x) {
        if (!x.r) { h += '<li class="rq-inconnu">' + esc(x.c.nom) + " : pas lu, le service n'a pas répondu. Regardez la couleur sur la carte.</li>"; return; }
        // Une parcelle ou un bâtiment n'est ni un risque ni son absence : pas de couleur de verdict.
        // Sous le seuil du bruit non plus : le vert se lirait « calme », ce que la carte ne dit pas.
        h += '<li class="' + (x.c.fiche || (x.c.bruit && !x.r.dedans) ? "rq-neutre" : x.r.dedans ? "rq-oui" : "rq-non") + '">' + esc(x.c.nom) + " : " + esc(phrase(x.c, x.r)) +
          (x.r.champs.length ? '<span class="rq-champs">' + x.r.champs.map(function (ch) { return esc(ch[0]) + " : " + esc(ch[1]); }).join(" · ") + "</span>" : "") + "</li>";
      });
      bulle.setContent(h + "</ul></div>");
    });
  }

  // ---------- Lire toutes les adresses enregistrées ----------

  function adresses() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE_CARTE) || "null");
      return (d && d.adresses) || [];
    } catch (e) { return []; }
  }

  function lireAdresses() {
    var z = document.getElementById("rq-adresses"), liste = adresses();
    if (!z) return;
    if (!liste.length) {
      z.innerHTML = '<p class="hint">Enregistrez d\'abord une adresse dans « Vos logements » : la lecture se fait à chacune.</p>';
      return;
    }
    var couches = LUES_AUX_ADRESSES.map(parId);
    z.innerHTML = '<p class="hint">Lecture de ' + couches.length + " cartes à " + liste.length + " adresse" + (liste.length > 1 ? "s" : "") + "…</p>";
    Promise.all(liste.map(function (a) {
      return Promise.all(couches.map(function (c) {
        return lirePoint(c, a.lat, a.lon).then(function (r) { return r; }, function () { return null; });
      }));
    })).then(function (grille) {
      var rien = grille.every(function (l) { return l.every(function (r) { return r === null; }); });
      if (rien) {
        z.innerHTML = '<div class="notice small">Les services cartographiques de l\'État n\'ont pas répondu. Allumez les couches ci-dessus : ' +
          "leurs images, elles, s'affichent sur la carte, et la couleur sous chaque pastille se lit à l'oeil.</div>";
        return;
      }
      // Les cartes rangées sous leur groupe, Eau puis Bruit. Quand tout un
      // groupe vient du même producteur, la source se dit une fois, sur la
      // ligne du groupe : répétée sous chaque carte, elle prenait trois lignes
      // par rangée sur un téléphone.
      var h = '<div class="table-wrap"><table class="rq-table"><thead><tr><th>Carte officielle</th>' +
        liste.map(function (a, i) { return '<th class="rq-adr"><span class="rq-num">' + (i + 1) + "</span> " + esc(a.nom) + "</th>"; }).join("") + "</tr></thead><tbody>";
      GROUPES.forEach(function (g) {
        var du = g.couches.filter(function (c) { return couches.indexOf(c) >= 0; });
        if (!du.length) return;
        var meme = du.every(function (c) { return c.par === du[0].par && c.annee === du[0].annee; });
        h += '<tr class="rq-gr"><th colspan="' + (liste.length + 1) + '">' + esc(g.nom) + (du[0].bruit ? ", en Lden" : "") +
          (meme ? ' <span class="rq-source">' + esc(du[0].par) + ", " + du[0].annee + "</span>" : "") + "</th></tr>";
        du.forEach(function (c) {
          var k = couches.indexOf(c);
          h += "<tr><th>" + esc(c.nom) + (meme ? "" : '<span class="rq-source">' + esc(c.par) + ", " + c.annee + "</span>") + "</th>" +
            grille.map(function (l) {
              var r = l[k], mot;
              if (r === null) return '<td class="rq-inconnu">pas lu</td>';
              // Le bruit se dit en décibels, et son absence par ce que la carte ne couvre pas.
              if (c.bruit) mot = r.dedans ? (r.classe || "55 dB ou plus") : "Sous 55 dB ou non cartographié";
              else mot = r.dedans ? "Dans la zone" : "Hors zone";
              // Pas de vert sous le seuil du bruit : il se lirait « calme », ce que la carte ne dit pas.
              return '<td class="' + (r.dedans ? "rq-oui" : c.bruit ? "rq-neutre rq-long" : "rq-non") + '">' + esc(mot) +
                (r.champs.length ? '<span class="rq-champs">' + esc(r.champs.map(function (ch) { return ch[1]; }).join(" · ")) + "</span>" : "") + "</td>";
            }).join("") + "</tr>";
        });
      });
      h += "</tbody></table></div>" +
        '<p class="hint">Lu au point exact de l\'adresse, tel que le géocodage l\'a placé : pour un quartier ou une commune, c\'est son centre. ' +
        "« Hors zone » veut dire hors de ce que l'administration a cartographié, pas sans risque : une cave peut s'inonder par une canalisation. " +
        "Pour le bruit, la carte commence à 55 dB Lden, niveau moyen sur vingt-quatre heures où la soirée et la nuit pèsent plus lourd, " +
        "et ne couvre que les grands axes et l'agglomération : « sous 55 dB ou non cartographié » ne veut pas dire silencieux. " +
        "« Pas lu » veut dire que le service n'a pas répondu, rien de plus.</p>";
      z.innerHTML = h;
    });
  }

  // ---------- Le rendu ----------

  // La source d'une couche, dépliée à la demande : avec quatorze cartes, le
  // producteur et la licence écrits sous chacune faisaient un mur de texte.
  function detail(c) {
    return (c.plus ? "<span>" + esc(c.plus) + "</span> " : "") +
      '<span class="rq-source">' + esc(c.par) + (c.annee ? ", carte de " + c.annee : "") + ", " + esc(c.licence) +
      ', <a href="' + esc(c.page) + '" target="_blank" rel="noopener">la source</a>' +
      (c.page2 ? ', <a href="' + esc(c.page2[1]) + '" target="_blank" rel="noopener">' + esc(c.page2[0]) + "</a>" : "") + "</span>";
  }

  // Écrit une fois. Les clics ne changent ensuite que l'état des boutons
  // (voir etat) : une source dépliée reste dépliée quand on allume une carte.
  function puces() {
    if (!bloc) return;
    var z = bloc.querySelector("#rq-puces"), h = "";
    GROUPES.forEach(function (g, i) {
      h += '<section class="rq-groupe"><div class="rq-groupe-tete"><h4 class="rq-groupe-t">' + esc(g.nom) + '</h4><span class="rq-compte" data-compte="' + i + '"></span></div>' +
        '<p class="rq-intro">' + esc(g.intro) +
        (g.note ? ' <button type="button" class="rq-lien" aria-expanded="false" aria-controls="rq-n-' + i + '" data-ouvre="rq-n-' + i + '">Que mesure Lden ?</button>' : "") + "</p>" +
        (g.note ? '<p class="rq-detail" id="rq-n-' + i + '" hidden>' + esc(g.note) + "</p>" : "") + '<ul class="rq-liste">';
      g.couches.forEach(function (c) {
        h += '<li class="rq-ligne"><button type="button" class="rq-inter" aria-pressed="false" data-couche="' + c.id + '">' +
          '<span class="rq-piste" aria-hidden="true"></span><span class="rq-txt"><span class="rq-nom">' + esc(c.nom) + '</span>' +
          '<span class="rq-aide">' + esc(c.aide) + "</span></span></button>" +
          '<button type="button" class="rq-lien" aria-expanded="false" aria-controls="rq-s-' + c.id + '" data-ouvre="rq-s-' + c.id + '"' +
          ' aria-label="Source de la carte ' + esc(c.nom) + '">Source</button>' +
          '<div class="rq-detail" id="rq-s-' + c.id + '" hidden>' + detail(c) + "</div></li>";
      });
      h += "</ul></section>";
    });
    z.innerHTML = h;
    etat();
  }

  function etat() {
    if (!bloc) return;
    Array.prototype.forEach.call(bloc.querySelectorAll("[data-couche]"), function (b) {
      b.setAttribute("aria-pressed", posees[b.dataset.couche] ? "true" : "false");
    });
    GROUPES.forEach(function (g, i) {
      var n = g.couches.filter(function (c) { return posees[c.id]; }).length;
      bloc.querySelector('[data-compte="' + i + '"]').textContent = n ? n + " sur " + g.couches.length : "";
    });
    legende();
  }

  function legende() {
    if (!bloc) return;
    var z = bloc.querySelector("#rq-legende"), liste = actives();
    if (!liste.length) {
      z.innerHTML = '<p class="hint">Allumez une carte pour la poser sur vos logements. Elles viennent des services du géoportail de l\'État, ' +
        "à qui le cadre regardé est alors transmis.</p>";
      return;
    }
    var lues = liste.filter(function (c) { return c.lire; }).length;
    z.innerHTML = '<p class="rq-etat"><b>' + liste.length + (liste.length > 1 ? " cartes allumées" : " carte allumée") + "</b> " +
      esc(liste.map(function (c) { return c.nom; }).join(", ")) + '. <button type="button" class="rq-lien" id="rq-eteindre">Tout éteindre</button></p>' +
      '<p class="hint">' + (lues ? "Cliquez un point de la carte : " + (lues === liste.length ? "chaque carte allumée" : "chaque carte allumée qui se lit") +
        " dit ce qu'elle contient à cet endroit." : "Cette carte se regarde : le clic ne la lit pas.") + "</p>";
  }

  function style() {
    if (document.getElementById("rq-style")) return;
    var s = document.createElement("style");
    s.id = "rq-style";
    s.textContent = [
      ".rq-bloc{margin:16px 0 0;padding:18px 20px;border:1px solid var(--border);border-radius:var(--r-m);background:var(--surface);box-shadow:var(--ombre-s)}",
      ".rq-tete{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 14px;margin-bottom:6px}",
      ".rq-tete h3{margin:0;font-size:17px}.rq-tete span{font-size:13px;color:var(--muted)}",
      // Les groupes côte à côte quand la colonne le permet, l'un sous l'autre
      // sinon : la grille se plie d'elle-même, sans seuil d'écran, parce que
      // la largeur du bloc dépend de la colonne de la carte et non de la page.
      "#rq-puces{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:4px 26px}",
      ".rq-groupe{min-width:0;padding-top:12px}",
      ".rq-groupe-tete{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:5px;border-bottom:1px solid var(--border-fort)}",
      ".rq-groupe-t{margin:0;font-family:var(--sans);font-size:var(--micro);text-transform:uppercase;letter-spacing:1px;color:var(--text);font-weight:700}",
      ".rq-compte{font-size:12px;color:var(--accent);font-weight:600}",
      ".rq-intro{margin:7px 0 2px;font-size:12.5px;line-height:1.45;color:var(--muted)}",
      ".rq-liste{list-style:none;margin:0;padding:0}",
      ".rq-ligne{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 6px;margin:0;border-top:1px solid var(--border)}",
      ".rq-liste .rq-ligne:first-child{border-top:0}",
      // L'interrupteur prend toute la ligne : le doigt vise le nom, pas une pastille.
      ".rq-inter{display:flex;align-items:flex-start;gap:11px;width:100%;min-height:44px;padding:8px 0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:8px}",
      ".rq-inter:focus-visible,.rq-lien:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
      ".rq-piste{flex:none;position:relative;width:30px;height:18px;margin-top:2px;border-radius:9px;background:var(--border-fort);transition:background .15s}",
      ".rq-piste::after{content:\"\";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--surface);box-shadow:0 1px 2px rgba(11,18,32,.3);transition:transform .15s}",
      ".rq-inter[aria-pressed=true] .rq-piste{background:var(--accent)}",
      ".rq-inter[aria-pressed=true] .rq-piste::after{transform:translateX(12px)}",
      ".rq-txt{display:block;min-width:0}",
      ".rq-nom{display:block;font-size:14px;font-weight:600;line-height:1.35;color:var(--text)}",
      ".rq-inter[aria-pressed=true] .rq-nom{color:var(--accent)}",
      ".rq-aide{display:block;font-size:12.5px;line-height:1.4;color:var(--muted)}",
      ".rq-lien{padding:6px 2px;border:0;background:none;font:inherit;font-size:12.5px;color:var(--accent);text-decoration:underline;text-underline-offset:2px;cursor:pointer;border-radius:6px}",
      ".rq-ligne>.rq-lien{align-self:stretch;padding:6px 4px}",
      ".rq-intro .rq-lien{padding:0 2px}",
      ".rq-detail{grid-column:1/-1;margin:0 0 10px;padding:8px 12px;border-left:2px solid var(--accent);background:var(--surface-2);border-radius:0 8px 8px 0;font-size:12.5px;line-height:1.5;color:var(--text-2)}",
      "p.rq-detail{margin:6px 0 4px}",
      ".rq-detail[hidden]{display:none}",
      "#rq-legende{margin-top:14px;padding-top:12px;border-top:1px solid var(--border)}",
      "#rq-legende .hint{margin:4px 0 0}",
      ".rq-etat{margin:0;font-size:13.5px;line-height:1.5;color:var(--text-2)}.rq-etat b{color:var(--text);margin-right:4px}",
      ".rq-source{display:block;font-size:12.5px;line-height:1.45;color:var(--muted);font-weight:400;text-transform:none;letter-spacing:0}",
      ".rq-actions{margin:14px 0 0}",
      // Largeur nulle puis ramenée à 100 % : le tableau défile dans son cadre
      // au lieu d'élargir la colonne de la carte, et la page avec elle.
      "#rq-adresses .table-wrap{width:0;min-width:100%;margin:14px 0 0;box-shadow:none;border-radius:var(--r-s)}",
      "#rq-adresses>.hint{margin:10px 0 0}",
      "#rq-adresses>.notice{margin:14px 0 0}",
      ".rq-table{width:100%;border-collapse:collapse;font-size:14px;margin:0}",
      ".rq-table th,.rq-table td{padding:9px 14px;text-align:left;vertical-align:top;line-height:1.4;border:0;border-top:1px solid var(--border)}",
      ".rq-table thead th{border-top:0;vertical-align:middle}",
      // Une adresse n'est pas un intitulé de colonne : elle garde sa casse, comme dans le tableau des logements juste dessous.
      ".rq-table thead th.rq-adr{text-transform:none;letter-spacing:0;font-size:13.5px;font-weight:600;color:var(--text);min-width:112px}",
      ".rq-num{display:inline-grid;place-items:center;width:20px;height:20px;margin-right:7px;border-radius:50%;background:var(--text);color:var(--surface);font-size:11.5px;line-height:1;font-weight:700;vertical-align:baseline}",
      ".rq-table tbody th{font-weight:500;text-transform:none;letter-spacing:0;font-size:14px;color:var(--text);background:none}",
      ".rq-table tr.rq-gr th{padding-top:11px;padding-bottom:7px;background:var(--surface-2);font-size:var(--micro);font-weight:650;text-transform:uppercase;letter-spacing:1px;color:var(--muted)}",
      ".rq-table tr.rq-gr .rq-source{display:inline;margin-left:10px;font-size:12px}",
      ".rq-table tbody tr.rq-gr:hover{background:none}",
      ".rq-oui{color:var(--warn);font-weight:600}.rq-non{color:var(--ok)}.rq-inconnu{color:var(--muted);font-style:italic}.rq-neutre{color:var(--text-2)}",
      // Une pastille devant le verdict : la couleur seule ne suffit pas à qui distingue mal le vert de l'ocre.
      ".rq-table td.rq-oui,.rq-table td.rq-non{white-space:nowrap}",
      // « Sous 55 dB ou non cartographié » est trop long pour tenir sur une ligne par colonne.
      ".rq-table td.rq-long{white-space:normal;min-width:150px}",
      ".rq-table td.rq-oui::before,.rq-table td.rq-non::before{content:\"\";display:inline-block;width:8px;height:8px;margin-right:7px;border-radius:50%;background:currentColor;vertical-align:1px}",
      ".rq-table td.rq-non::before{background:none;box-shadow:inset 0 0 0 1.5px currentColor}",
      ".rq-champs{display:block;font-size:12.5px;color:var(--muted);font-weight:400;white-space:normal}",
      // La bulle de Leaflet reste blanche dans les deux thèmes : ses couleurs sont donc celles du thème clair, fixes, sinon l'ocre et le vert du thème sombre s'y lisent mal.
      ".rq-bulle{color:#0b0f16}.rq-bulle b{font-size:14px}.rq-bulle ul{margin:6px 0 0;padding-left:16px;font-size:13px}.rq-bulle li{margin:3px 0}.rq-bulle p{margin:6px 0 0;font-size:13px}",
      ".rq-bulle .rq-oui{color:#96570a}.rq-bulle .rq-non{color:#0c6b3e}.rq-bulle .rq-inconnu,.rq-bulle .rq-champs{color:#636d7b}.rq-bulle .rq-neutre{color:#38424f}",
      "@media (max-width:640px){.rq-bloc{padding:16px}.rq-table th,.rq-table td{padding:9px 10px}.rq-table thead th.rq-adr{min-width:0}.rq-table td.rq-oui,.rq-table td.rq-non{white-space:normal}.rq-table td.rq-long{min-width:120px}.rq-table tr.rq-gr .rq-source{display:block;margin-left:0}.rq-actions .btn{width:100%}}",
      "@media (prefers-reduced-motion:reduce){.rq-piste,.rq-piste::after{transition:none}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function installer() {
    if (bloc) return;
    var hote = document.getElementById("carte-map");
    if (!hote) return;
    style();
    bloc = document.createElement("div");
    bloc.className = "rq-bloc";
    bloc.innerHTML =
      '<div class="rq-tete"><h3>Ce que l\'adresse subit</h3><span>' + TOUTES.length + ' cartes officielles, à poser sur la vôtre</span></div>' +
      '<div id="rq-puces"></div><div id="rq-legende"></div>' +
      '<p class="rq-actions"><button type="button" class="btn ghost petit" id="rq-lire">Lire l\'eau et le bruit à mes adresses</button></p>' +
      '<div id="rq-adresses"></div>';
    // Sous la carte et sa note, dans la colonne de la carte : en plein écran,
    // les interrupteurs restent à portée.
    hote.parentNode.appendChild(bloc);
    puces();
    bloc.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.couche) basculer(b.dataset.couche);
      if (b.dataset.ouvre) {
        var d = document.getElementById(b.dataset.ouvre), ouvert = b.getAttribute("aria-expanded") === "true";
        b.setAttribute("aria-expanded", ouvert ? "false" : "true");
        if (d) d.hidden = ouvert;
      }
      if (b.id === "rq-eteindre") {
        actives().forEach(function (c) { carte.removeLayer(posees[c.id]); delete posees[c.id]; });
        etat();
      }
      if (b.id === "rq-lire") lireAdresses();
    });
  }

  function recevoir(c) {
    if (!c || carte === c) return;
    carte = c;
    installer();
    carte.on("click", auClic);
  }

  document.addEventListener("luxguide:carte", function (e) { recevoir(e.detail && e.detail.carte); });
  if (window.LUXGUIDE_CARTE) recevoir(window.LUXGUIDE_CARTE);

  // Pour les essais et pour les modules voisins : les couches, les adresses de
  // requête sans réseau, la lecture d'un point et la classe de bruit.
  window.RISQUES = { couches: TOUTES, groupes: GROUPES, adresseInfo: adresseInfo, lirePoint: lirePoint, classeBruit: classeBruit, phrase: phrase };
})();
