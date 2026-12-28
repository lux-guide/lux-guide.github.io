// La page restaurants/ : chercher un plat et des critères, pas un nom de restaurant.
// On écrit une phrase (« sushis avec les enfants à Esch le dimanche ») ou on touche des boutons ; les deux se combinent.
// La recherche lit restaurants/restaurants.json dans la page : rien n'est envoyé. Un mot ne part vers Google
// ou Tripadvisor que si la personne touche le lien.
// Une information absente n'est jamais lue comme un non : on écrit « non indiqué ».
(function () {
  "use strict";
  var form = document.getElementById("re-cherche"), champ = document.getElementById("re-q"), ou = document.getElementById("re-ou"), res = document.getElementById("re-res"), D = null, demande = false, combien = 12;
  if (!form || !window.fetch) return;
  var boutons = [].slice.call(form.querySelectorAll("[data-c]"));
  // Les mots des gens pour chaque plat ou cuisine.
  var PROCHE = {
    "Pâtes": "bolognaise bolo bolognese carbonara spaghetti spaghettis lasagne lasagnes ravioli raviolis tagliatelle penne gnocchi gnocchis pasta pates pate",
    "Pizza": "pizza pizzas pizzeria margherita calzone", "Sushi": "sushi sushis maki makis sashimi california",
    "Grillades et brochettes": "brochette brochettes grillade grillades grill barbecue bbq rodizio yakitori", "Burger": "burger burgers hamburger cheeseburger",
    "Viande": "viande steak entrecote cote boeuf tartare", "Poisson et fruits de mer": "poisson poissons moules crevettes saumon truite huitres homard fruits mer",
    "Nouilles": "nouille nouilles", "Ramen": "ramen ramens", "Tapas": "tapas paella", "Fondue et raclette": "fondue raclette", "Brunch": "brunch", "Gibier": "gibier chevreuil sanglier",
    "Végétarien": "vegetarien vegetarienne vegetariens vegan vegane vegetal", "Sans gluten": "gluten coeliaque", "Halal": "halal",
    "Cuisine luxembourgeoise": "luxembourgeois luxembourgeoise judd bouneschlupp kniddelen gromperekichelcher bouchee",
    "Cuisine italienne": "italien italienne risotto tiramisu", "Cuisine portugaise": "portugais portugaise bacalhau francesinha morue", "Cuisine française": "francais francaise",
    "Cuisine japonaise": "japonais japonaise", "Cuisine chinoise": "chinois chinoise", "Cuisine thaïlandaise": "thai thailandais pad", "Cuisine vietnamienne": "vietnamien vietnamienne pho nem nems bobun",
    "Cuisine indienne": "indien indienne curry tandoori naan biryani", "Cuisine libanaise": "libanais libanaise mezze falafel houmous", "Cuisine grecque": "grec grecque gyros moussaka",
    "Cuisine mexicaine": "mexicain tacos burrito fajitas", "Cuisine espagnole": "espagnol espagnole", "Cuisine asiatique": "asiatique wok",
    "Kebab": "kebab kebabs doner durum", "Cuisine turque": "turc turque", "Cuisine coréenne": "coreen coreenne bibimbap", "Cuisine népalaise": "nepalais nepalaise momo", "Cuisine syrienne": "syrien syrienne", "Cuisine persane": "persan persane iranien iranienne", "Cuisine marocaine": "marocain marocaine couscous tajine", "Cuisine africaine": "africain africaine", "Cuisine brésilienne": "bresilien bresilienne", "Cuisine argentine": "argentin argentine", "Cuisine américaine": "americain americaine",
    "Crêpes": "crepe crepes galette galettes creperie", "Glaces": "glace glaces glacier", "Pâtisseries": "gateau gateaux patisserie patisseries dessert desserts", "Friture": "frites friterie friture", "Poke": "poke bowl", "Salades": "salade salades", "Sandwichs": "sandwich sandwichs panini"
  };
  // Quand le plat n'est pas nommé, la cuisine qui le sert le plus souvent.
  var AUTOUR = { "Pâtes": "Cuisine italienne", "Pizza": "Cuisine italienne", "Ramen": "Cuisine japonaise", "Sushi": "Cuisine japonaise", "Nouilles": "Cuisine asiatique", "Kebab": "Cuisine turque" };
  // Les critères. Les mots servent à lire la phrase ; « a » dit si l'adresse y répond.
  function etiq(e) { return function (r) { return r.e.indexOf(e) !== -1; }; }
  var CRITERES = {
    enfants: { nom: "avec les enfants", mots: "enfant enfants jouer jeux jeu bebe bebes famille kids fils fille", a: function (r) { return etiq("Aire ou coin de jeux")(r) || etiq("Menu enfant")(r) || etiq("Chaise haute")(r) ? 1 : r.j <= 100 ? 0.7 : 0; } },
    fete: { nom: "fête ou anniversaire", mots: "anniversaire anniversaires fete fetes feter mariage bapteme communion banquet groupe groupes", a: etiq("Fêtes et anniversaires") },
    affaires: { nom: "repas d'affaires", mots: "affaires affaire business client clients professionnel seminaire reunion collegues", a: etiq("Repas d'affaires") },
    convivial: { nom: "convivial", mots: "convivial conviviale chaleureux sympa cosy detendu", a: etiq("Convivial") },
    gastronomique: { nom: "gastronomique", mots: "gastronomique gastro chic romantique etoile etoiles michelin raffine", a: etiq("Gastronomique") },
    vue: { nom: "belle vue", mots: "vue panorama", a: etiq("Belle vue") },
    terrasse: { nom: "terrasse", mots: "terrasse dehors exterieur", a: etiq("Terrasse") },
    dimanche: { nom: "ouvert le dimanche", mots: "dimanche dimanches", a: etiq("Ouvert le dimanche") },
    fauteuil: { nom: "accès en fauteuil", mots: "fauteuil roulant handicape handicap pmr poussette", a: etiq("Accès en fauteuil") },
    emporter: { nom: "à emporter ou livré", mots: "emporter livraison livrer livre", a: function (r) { return etiq("À emporter")(r) || etiq("Livraison")(r); } },
    vegetarien: { nom: "végétarien", mots: "vegetarien vegetarienne vegetariens vegan vegane vegans vegetal", a: etiq("Végétarien") },
    halal: { nom: "halal", mots: "halal", a: etiq("Halal") },
    gluten: { nom: "sans gluten", mots: "gluten coeliaque", a: etiq("Sans gluten") },
    chien: { nom: "chien accepté", mots: "chien chiens", a: etiq("Chiens acceptés") }
  };
  var VIDES = /^(a|au|aux|avec|avoir|beaucoup|belle|besoin|bien|bon|bons|bonne|bonnes|ca|ce|cet|cette|cherche|chercher|cuisine|cote|dans|de|des|dedans|du|et|est|en|elle|entre|faire|fait|font|il|ils|je|jours?|la|le|les|leur|lieu|ma|mais|manger|mes|midi|mon|nos|notre|nous|on|ou|ouvert|ouverts|ouverte|par|personne|personnes|petit|petits|places?|plat|plats|plus|pour|peut|peuvent|pres|proche|que|qui|repas|resto|restos|restaurant|restaurants|sa|sans|servent|sert|ses|soir|son|sont|specialite|specialites|sur|tres|trouver|un|une|mat|the|with|and|for|veux|voudrais|voudrait|meilleur|meilleurs|meilleure|vers|y)$/;
  function plat(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim(); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function lien(u, nom) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + nom + "</a>"; }
  function google(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function trip(q) { return "https://www.tripadvisor.fr/Search?q=" + encodeURIComponent(q); }
  function dans(liste, m) { return (" " + liste + " ").indexOf(" " + m + " ") !== -1; }

  // De la phrase aux demandes : { nom, a(r) } où a(r) rend 1 (c'est écrit), 0,6 (cuisine proche) ou 0.
  function lire(phrase) {
    var t = " " + plat(phrase) + " ", l = { dem: [], cles: [], lieu: "", plats: [], prix: false, nb: 0 };
    // Le lieu d'abord, le nom le plus long gagne : « Esch-sur-Sûre » n'est pas « Esch ».
    D.lieux.some(function (x) {
      if (t.indexOf(" " + x.p + " ") === -1) return false;
      l.lieu = x.n; t = t.replace(" " + x.p + " ", " "); return true;
    });
    var nb = t.match(/ (\d{1,3}) (?:personnes|couverts|places|convives|enfants|invites) /);
    if (nb && +nb[1] > 8) { l.nb = +nb[1]; t = t.replace(nb[0], / enfants /.test(nb[0]) ? " enfants " : " "); }
    t = t.replace(/ pas (?:trop )?chere?s? | bon marche /g, function () { l.prix = true; return " "; });
    t.trim().split(" ").forEach(function (m) {
      if (m.length < 2 || VIDES.test(m)) return;
      if (/^(cher|prix|budget|euros?)$/.test(m)) { l.prix = true; return; }
      if (/^\d+$/.test(m)) return;
      var c = Object.keys(CRITERES).filter(function (k) { return dans(CRITERES[k].mots, m); })[0];
      if (c) { if (l.cles.indexOf(c) === -1) l.cles.push(c); return; }
      l.plats.push(m);
    });
    l.plats.forEach(function (m) {
      var et = Object.keys(PROCHE).filter(function (k) { return dans(PROCHE[k], m); }), racine = m.length > 4 ? m.replace(/s$/, "") : m;
      // Un mot de deux lettres ou une cuisine : l'étiquette suffit. Un plat précis : le texte d'abord.
      var cuisine = et.length && et.every(function (e) { return plat(e).indexOf(racine.slice(0, 5)) !== -1; });
      l.dem.push({ nom: m, a: function (r) {
        if (r.cle.indexOf(" " + racine) !== -1) return 1;
        if (et.some(function (e) { return r.e.indexOf(e) !== -1; })) return cuisine ? 1 : 0.6;
        return et.some(function (e) { return AUTOUR[e] && r.e.indexOf(AUTOUR[e]) !== -1; }) ? 0.5 : 0;
      } });
    });
    return l;
  }
  function extrait(r, mots) {
    var p = r.t.split(/(?<=[.!?])\s+/), i = -1;
    mots.some(function (m) { return p.some(function (x, k) { if ((" " + plat(x)).indexOf(" " + m.replace(/s$/, "")) !== -1) { i = k; return true; } }); });
    var t = i > 0 ? p[i] : p.slice(0, 2).join(" ");
    return t.length > 240 ? t.slice(0, 236).replace(/\s\S*$/, "") + "…" : t;
  }
  function fiche(x, l) {
    var r = x.r, lieu = r.v && r.v !== r.c ? r.v + ", " + r.c : r.c, faits = [];
    if (r.j) faits.push("Aire de jeux publique à " + r.j + " m");
    if (r.k) faits.push("Jusqu'à " + r.k + " personnes");
    if (r.x) faits.push("Prix cité : " + r.x + " €");
    return "<article><h3>" + esc(r.n) + " <small>" + esc(lieu) + (r.g ? ", " + r.g.toLowerCase() : "") + "</small></h3>" + (r.t ? "<p>« " + esc(extrait(r, l.plats)) + " »</p>" : "") +
      (r.e.length + faits.length ? '<p class="re-mots">' + faits.map(function (f) { return '<span class="fait">' + esc(f) + "</span>"; }).join("") + r.e.map(function (e) { return "<span>" + e + "</span>"; }).join("") + "</p>" : "") +
      (x.manque.length ? '<p class="hint">Non indiqué : ' + x.manque.map(esc).join(", ") + ". Demandez-leur.</p>" : "") +
      '<p class="re-liens">' + (r.s ? lien(r.s, "Son site") + " " : "") + "Avis : " + lien(google(r.n + " " + (r.v || r.c)), "Google") + " " + lien(trip(r.n + " " + (r.v || r.c)), "Tripadvisor") + "</p></article>";
  }
  function chercher() {
    if (!D) return;
    var l = lire(champ.value), lieu = ou.value || l.lieu;
    boutons.forEach(function (b) { var c = b.getAttribute("data-c"); if (b.getAttribute("aria-pressed") === "true" && l.cles.indexOf(c) === -1) l.cles.push(c); });
    l.cles.forEach(function (c) { l.dem.push({ nom: CRITERES[c].nom, a: function (r) { return +CRITERES[c].a(r); } }); });
    if (l.nb) l.dem.push({ nom: l.nb + " personnes", a: function (r) { return r.k >= l.nb ? 1 : 0; } });
    if (!l.dem.length && !lieu) { res.innerHTML = l.prix ? "<p>Les prix sont rarement publiés. Ajoutez un plat ou un lieu, puis regardez la carte sur le site du restaurant.</p>" : ""; return; }
    var nd = l.plats.length, L = D.restaurants.filter(function (r) { return !lieu || r.c === lieu || r.v === lieu; }).map(function (r) {
      var note = 0, manque = [], plein = 0;
      l.dem.forEach(function (d, i) { var a = d.a(r); note += a * (i < nd ? 2 : 1); if (a < 0.6) manque.push(d.nom); if (a === 1) plein++; });
      // À égalité, l'adresse la mieux décrite d'abord : on sait mieux où l'on va.
      return { r: r, note: note + Math.min(r.e.length, 8) / 100 + (r.t ? 0.05 : 0) + (r.s ? 0.02 : 0), manque: manque, tout: !manque.length };
    }).filter(function (x) { return !l.dem.length || x.note >= 0.5; }).sort(function (a, b) { return (b.tout - a.tout) || b.note - a.note; });
    var tout = L.filter(function (x) { return x.tout; }), reste = L.filter(function (x) { return !x.tout; });
    // Un plat demandé et absent n'est pas un résultat, sauf si rien d'autre ne répond.
    if (nd) { var avecPlat = reste.filter(function (x) { return !l.plats.some(function (m) { return x.manque.indexOf(m) !== -1; }); }); reste = avecPlat.length || tout.length ? avecPlat : reste; }
    if (tout.length > 5) reste = [];
    var tous = tout.concat(reste), vu = tous.slice(0, combien), h = "", compris = l.dem.map(function (d) { return d.nom; }).concat(lieu ? [lieu] : []);
    h += '<p class="re-compris">Recherche : ' + compris.map(function (c) { return "<b>" + esc(c) + "</b>"; }).join(" + ") + "</p>";
    h += "<p>" + (tout.length ? "<b>" + tout.length + (tout.length > 1 ? " adresses répondent" : " adresse répond") + "</b> à tout." : tous.length ? "Aucune adresse n'indique tout cela. Voici les plus proches." : "Rien trouvé. Essayez un mot plus simple, ou un autre lieu.") +
      (l.prix ? " Les prix sont rarement publiés : regardez la carte sur le site du restaurant." : "") + "</p>";
    var ici = " " + (lieu || "Luxembourg"), q = (l.plats.join(" ") || "restaurant") + (l.cles.length ? " " + l.cles.map(function (c) { return CRITERES[c].nom; }).join(" ") : "") + ici;
    h += '<p class="re-ailleurs">Voir ce que disent les clients : ' + lien(google(q), "Google Maps") + " " + lien(trip((l.plats.join(" ") || "restaurant") + ici), "Tripadvisor") + "</p>";
    h += vu.map(function (x) { return fiche(x, l); }).join("");
    if (tous.length > vu.length) h += '<p><button type="button" id="re-plus">Voir les suivants (' + (tous.length - vu.length) + ")</button></p>";
    res.innerHTML = h;
    var plus = document.getElementById("re-plus");
    if (plus) plus.addEventListener("click", function () { var k = combien; combien += 12; chercher(); var a = res.querySelectorAll("article")[k]; if (a) { a.tabIndex = -1; a.focus(); } });
  }
  function charger() {
    if (demande) return; demande = true;
    fetch("restaurants.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      var noms = {};
      d.restaurants.forEach(function (r) { r.t = r.t || ""; r.cle = " " + plat(r.n + " " + r.t); noms[r.c] = 1; if (r.v) noms[r.v] = 1; });
      d.lieux = Object.keys(noms).map(function (n) { return { n: n, p: plat(n) }; }).concat([{ n: "Esch-sur-Alzette", p: "esch" }, { n: "Luxembourg", p: "luxembourg ville" }]).filter(function (x) { return x.p.length > 2; }).sort(function (a, b) { return b.p.length - a.p.length; });
      D = d; chercher();
    }).catch(function () { demande = false; res.innerHTML = "<p>La liste n'a pas pu être lue. Réessayez dans un instant.</p>"; });
  }
  var attente;
  function neuf() { combien = 12; charger(); chercher(); }
  form.hidden = false;
  champ.addEventListener("focus", charger);
  champ.addEventListener("input", function () { clearTimeout(attente); attente = setTimeout(neuf, 150); });
  ou.addEventListener("change", neuf);
  form.addEventListener("submit", function (e) { e.preventDefault(); neuf(); });
  form.addEventListener("click", function (e) {
    var b = e.target.closest("[data-c]"), x = e.target.closest("[data-q]");
    if (b) { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); neuf(); }
    if (x) { champ.value = x.getAttribute("data-q"); neuf(); }
  });
})();
