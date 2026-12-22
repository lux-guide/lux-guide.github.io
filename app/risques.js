// Cartes officielles sur l'onglet « Comparer des logements » : zones
// inondables, fortes pluies, bruit, projets de logement, patrimoine protégé.
//
// Avant de signer, la question n'est pas seulement « qu'y a-t-il autour » mais
// « qu'est-ce que l'adresse subit ». L'État publie ces cartes, mais chacune sur
// sa page, sous un nom technique. Ici elles se posent sur la carte des
// logements d'un clic, et un clic sur la carte dit ce que chaque couche
// affichée contient à cet endroit. Un bouton les lit d'un coup à toutes les
// adresses enregistrées.
//
// Module autonome. Il ne lit rien de ui.js : la carte lui arrive par
// l'événement « luxguide:carte », et les adresses par la clé de stockage que
// l'onglet écrit déjà. Les couches sont des services WMS publics, sans clé :
//   1. wms.inspire.geoportail.lu, thèmes « zones à risque naturel » (nz) et
//      « santé et sécurité des personnes » (hh) de la directive INSPIRE ;
//   2. wms.geoportail.lu, les couches du géoportail national.
// Chaque couche dit son producteur, sa licence, son millésime et sa page.
//
// Ce que le module envoie : le cadre de la carte regardée, pour recevoir
// l'image, et le point cliqué ou l'adresse lue. Rien d'autre, et seulement
// une fois une couche allumée.

(function () {
  "use strict";

  var NZ = "https://wms.inspire.geoportail.lu/geoserver/nz/wms";
  var HH = "https://wms.inspire.geoportail.lu/geoserver/hh/wms";
  var GP = "https://wms.geoportail.lu/public_map_layers/service";
  var AGE = "Administration de la gestion de l'eau";
  var AEV = "Administration de l'environnement";
  var BRUIT = "https://data.public.lu/fr/datasets/environmental-noise-strategic-noise-maps/";
  var CLE_CARTE = "luxguide.carte.v1";

  // lire : la couche répond à « ce point est-il dedans ». hors : ce qu'on dit
  // quand le point n'y est pas.
  var GROUPES = [
    { nom: "Eau", couches: [
      { id: "crue10", nom: "Crue décennale", url: NZ, couche: "NZ.HazardArea_FloodHazard10.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-10-year-flood-3/",
        dedans: "dans la zone inondée par une crue décennale", hors: "hors de la zone de crue décennale", lire: true,
        aide: "La crue qui a une chance sur dix de se produire chaque année." },
      { id: "crue100", nom: "Crue centennale", url: NZ, couche: "NZ.HazardArea_FloodHazard100.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-100-year-flood-3/",
        dedans: "dans la zone inondée par une crue centennale", hors: "hors de la zone de crue centennale", lire: true,
        aide: "Une chance sur cent chaque année, soit environ une sur quatre en trente ans de prêt." },
      { id: "crueext", nom: "Crue extrême", url: NZ, couche: "NZ.HazardArea_FloodHazardExtreme.Default", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-extreme-flood-3/",
        dedans: "dans la zone d'une crue extrême", hors: "hors de la zone de crue extrême", lire: true,
        aide: "Le scénario le plus large que l'administration cartographie." },
      { id: "pluies", nom: "Fortes pluies", url: GP, couche: "2045", par: AGE, licence: "CC0 1.0", annee: 2021,
        page: "https://data.public.lu/fr/datasets/flashflood-hazard-map/",
        dedans: "dans une zone de danger en cas de fortes pluies", hors: "hors des zones de ruissellement cartographiées", lire: true,
        aide: "Le ruissellement d'un orage, loin de tout cours d'eau, comme dans la vallée de l'Ernz en 2016 et au Mullerthal en 2018." }
    ] },
    { nom: "Bruit", couches: [
      { id: "bruit_route", nom: "Grandes routes", url: HH, couche: "HH.NoiseContours_MajorRoads_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "dans une zone de bruit routier cartographiée", hors: "hors des zones de bruit des grandes routes", lire: true,
        aide: "Niveau moyen sur la journée, la soirée et la nuit (Lden), autour des axes de plus de trois millions de véhicules par an." },
      { id: "bruit_rail", nom: "Voies ferrées", url: HH, couche: "HH.NoiseContours_MajorRailways_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "dans une zone de bruit ferroviaire cartographiée", hors: "hors des zones de bruit des grandes voies ferrées", lire: true,
        aide: "Même mesure, autour des lignes de plus de trente mille trains par an." },
      { id: "bruit_air", nom: "Aéroport", url: HH, couche: "HH.NoiseContours_MajorAirports_LDEN_2021", par: AEV, licence: "CC0 1.0", annee: 2021, page: BRUIT,
        dedans: "dans une zone de bruit de l'aéroport", hors: "hors des zones de bruit de l'aéroport", lire: true,
        aide: "Les couloirs d'approche du Findel survolent des quartiers que la distance ne laisse pas deviner." }
    ] },
    { nom: "Autour", couches: [
      { id: "pap", nom: "Projets de logement", url: GP, couche: "696", par: "Ministère des Affaires intérieures", licence: "CC0", annee: 2026,
        page: "https://map.geoportail.lu",
        dedans: "dans le périmètre d'un plan d'aménagement particulier approuvé", hors: "hors de tout plan d'aménagement particulier approuvé", lire: true,
        aide: "Les plans d'aménagement particulier approuvés : là où un quartier va se construire, donc des chantiers, puis des voisins." },
      { id: "patrimoine", nom: "Sites et monuments", url: GP, couche: "709", par: "Ministère des Affaires intérieures", licence: "CC0", annee: 2026,
        page: "https://map.geoportail.lu",
        dedans: "sur un site ou un monument protégé", hors: "hors des sites et monuments protégés", lire: true,
        aide: "Un immeuble protégé ne se transforme pas librement : à savoir avant d'acheter pour rénover." }
    ] }
  ];
  var TOUTES = [];
  GROUPES.forEach(function (g) { g.couches.forEach(function (c) { TOUTES.push(c); }); });
  var LUES_AUX_ADRESSES = ["crue10", "crue100", "crueext", "pluies", "bruit_route", "bruit_rail", "bruit_air"];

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

  // Rend { dedans: true | false, champs: [[nom, valeur]] }, ou rejette quand
  // le service n'a pas répondu : « pas lu » ne doit jamais se lire « hors zone ».
  function lirePoint(c, lat, lon) {
    return fetch(adresseInfo(c, lat, lon)).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      var f = j && j.features;
      if (!Array.isArray(f)) throw new Error("réponse inattendue");
      if (!f.length) return { dedans: false, champs: [] };
      var p = f[0].properties || {}, champs = [];
      Object.keys(p).forEach(function (k) {
        var v = p[k];
        if (v === null || v === "" || typeof v === "object") return;
        if (/^(f?id|gml_id|label|objectid)$|^id_|_id$|localid|namespace|versionid|lifespan/i.test(k)) return;
        if (champs.length < 3) champs.push([k.replace(/_/g, " "), String(v).replace(/<[^>]*>/g, " ").trim()]);
      });
      return { dedans: true, champs: champs };
    });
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
        attribution: esc(c.nom) + " : " + esc(c.par) + ", " + esc(c.licence)
      }).addTo(carte);
    }
    puces();
    legende();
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
        if (!x.r) { h += '<li class="rq-inconnu">' + esc(x.c.nom) + " : le service n'a pas répondu, regardez la couleur sur la carte.</li>"; return; }
        h += '<li class="' + (x.r.dedans ? "rq-oui" : "rq-non") + '">' + esc(x.c.nom) + " : " + esc(x.r.dedans ? x.c.dedans : x.c.hors) +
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
        h += '<tr class="rq-gr"><th colspan="' + (liste.length + 1) + '">' + esc(g.nom) +
          (meme ? ' <span class="rq-source">' + esc(du[0].par) + ", " + du[0].annee + "</span>" : "") + "</th></tr>";
        du.forEach(function (c) {
          var k = couches.indexOf(c);
          h += "<tr><th>" + esc(c.nom) + (meme ? "" : '<span class="rq-source">' + esc(c.par) + ", " + c.annee + "</span>") + "</th>" +
            grille.map(function (l) {
              var r = l[k];
              if (r === null) return '<td class="rq-inconnu">pas lu</td>';
              return '<td class="' + (r.dedans ? "rq-oui" : "rq-non") + '">' + (r.dedans ? "Dans la zone" : "Hors zone") +
                (r.champs.length ? '<span class="rq-champs">' + esc(r.champs.map(function (ch) { return ch[1]; }).join(" · ")) + "</span>" : "") + "</td>";
            }).join("") + "</tr>";
        });
      });
      h += "</tbody></table></div>" +
        '<p class="hint">Lu au point exact de l\'adresse, tel que le géocodage l\'a placé : pour un quartier ou une commune, c\'est son centre. ' +
        "« Hors zone » veut dire hors de ce que l'administration a cartographié, pas sans risque : une cave peut s'inonder par une canalisation, " +
        "et les cartes de bruit ne couvrent que les grands axes. « Pas lu » veut dire que le service n'a pas répondu, rien de plus.</p>";
      z.innerHTML = h;
    });
  }

  // ---------- Le rendu ----------

  function puces() {
    if (!bloc) return;
    var z = bloc.querySelector("#rq-puces"), h = "";
    GROUPES.forEach(function (g) {
      h += '<div class="rq-groupe"><span class="rq-groupe-t">' + esc(g.nom) + "</span>";
      g.couches.forEach(function (c) {
        h += '<button type="button" class="chip' + (posees[c.id] ? " actif" : "") + '" aria-pressed="' + (posees[c.id] ? "true" : "false") +
          '" data-couche="' + c.id + '" title="' + esc(c.aide) + '">' + esc(c.nom) + "</button>";
      });
      h += "</div>";
    });
    z.innerHTML = h;
  }

  function legende() {
    if (!bloc) return;
    var z = bloc.querySelector("#rq-legende"), liste = actives();
    if (!liste.length) {
      z.innerHTML = '<p class="hint">Allumez une carte pour la poser sur vos logements. Elles viennent des services de l\'État, ' +
        "à qui le cadre regardé est alors transmis.</p>";
      return;
    }
    z.innerHTML = "<ul>" + liste.map(function (c) {
      return "<li><b>" + esc(c.nom) + ".</b> " + esc(c.aide) + ' <span class="rq-source">' + esc(c.par) + ", carte de " + c.annee + ", " +
        esc(c.licence) + ', <a href="' + esc(c.page) + '" target="_blank" rel="noopener">la source</a></span></li>';
    }).join("") + '</ul><p class="hint">Cliquez un point de la carte : chaque carte allumée dit si ce point est dedans.</p>';
  }

  function style() {
    if (document.getElementById("rq-style")) return;
    var s = document.createElement("style");
    s.id = "rq-style";
    s.textContent = [
      ".rq-bloc{margin:16px 0 0;padding:18px 20px;border:1px solid var(--border);border-radius:var(--r-m);background:var(--surface);box-shadow:var(--ombre-s)}",
      ".rq-tete{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 14px;margin-bottom:12px}",
      ".rq-tete h3{margin:0;font-size:17px}.rq-tete span{font-size:13px;color:var(--muted)}",
      ".rq-groupe{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:8px 0}",
      ".rq-groupe-t{flex:none;width:58px;font-size:var(--micro);text-transform:uppercase;letter-spacing:1px;color:var(--muted);font-weight:650}",
      "#rq-legende .hint{margin:12px 0 0}",
      "#rq-legende ul{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px;font-size:13.5px;line-height:1.5;color:var(--text-2)}",
      "#rq-legende li{margin:0;padding-left:12px;border-left:2px solid var(--accent)}",
      "#rq-legende li b{color:var(--text)}",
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
      ".rq-oui{color:var(--warn);font-weight:600}.rq-non{color:var(--ok)}.rq-inconnu{color:var(--muted);font-style:italic}",
      // Une pastille devant le verdict : la couleur seule ne suffit pas à qui distingue mal le vert de l'ocre.
      ".rq-table td.rq-oui,.rq-table td.rq-non{white-space:nowrap}",
      ".rq-table td.rq-oui::before,.rq-table td.rq-non::before{content:\"\";display:inline-block;width:8px;height:8px;margin-right:7px;border-radius:50%;background:currentColor;vertical-align:1px}",
      ".rq-table td.rq-non::before{background:none;box-shadow:inset 0 0 0 1.5px currentColor}",
      ".rq-champs{display:block;font-size:12.5px;color:var(--muted);font-weight:400;white-space:normal}",
      // La bulle de Leaflet reste blanche dans les deux thèmes : ses couleurs sont donc celles du thème clair, fixes, sinon l'ocre et le vert du thème sombre s'y lisent mal.
      ".rq-bulle{color:#0b0f16}.rq-bulle b{font-size:14px}.rq-bulle ul{margin:6px 0 0;padding-left:16px;font-size:13px}.rq-bulle li{margin:3px 0}.rq-bulle p{margin:6px 0 0;font-size:13px}",
      ".rq-bulle .rq-oui{color:#96570a}.rq-bulle .rq-non{color:#0c6b3e}.rq-bulle .rq-inconnu,.rq-bulle .rq-champs{color:#636d7b}",
      "@media (max-width:640px){.rq-bloc{padding:16px}.rq-groupe-t{width:100%}.rq-groupe{margin:10px 0}.rq-table th,.rq-table td{padding:9px 10px}.rq-table thead th.rq-adr{min-width:0}.rq-table td.rq-oui,.rq-table td.rq-non{white-space:normal}.rq-table tr.rq-gr .rq-source{display:block;margin-left:0}.rq-actions .btn{width:100%}}"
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
      '<div class="rq-tete"><h3>Ce que l\'adresse subit</h3><span>Les cartes officielles de l\'État, posées sur la vôtre</span></div>' +
      '<div id="rq-puces"></div><div id="rq-legende"></div>' +
      '<p class="rq-actions"><button type="button" class="btn ghost petit" id="rq-lire">Lire l\'eau et le bruit à mes adresses</button></p>' +
      '<div id="rq-adresses"></div>';
    // Sous la carte et sa note, dans la colonne de la carte : en plein écran,
    // les puces restent à portée.
    hote.parentNode.appendChild(bloc);
    puces();
    legende();
    bloc.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.couche) basculer(b.dataset.couche);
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

  // Pour les essais : les adresses de requête, sans réseau.
  window.RISQUES = { couches: TOUTES, adresseInfo: adresseInfo };
})();
