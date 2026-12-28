// La page restaurants/ : chercher un plat, pas un restaurant.
// La recherche lit restaurants/restaurants.json dans la page : rien n'est envoyé. Un mot ne part vers Google
// ou Tripadvisor que si la personne touche le lien.
// Sans ce script, la page montre les restaurants avec un coin de jeux et les conseils pour lire les avis.
(function () {
  "use strict";
  var form = document.getElementById("re-cherche"), champ = document.getElementById("re-q"), ou = document.getElementById("re-ou"), res = document.getElementById("re-res"), D = null, demande = false, combien = 12;
  if (!form || !window.fetch) return;
  // Un plat que les restaurants ne nomment pas mène à la cuisine qui le sert. On le dit à l'écran.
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
    "Aire ou coin de jeux": "jouer jeux jeu aire enfant enfants famille", "Menu enfant": "menu enfant enfants", "Terrasse": "terrasse dehors", "Chiens acceptés": "chien chiens"
  };
  var AUTOUR = { "Pâtes": "Cuisine italienne", "Ramen": "Cuisine japonaise", "Sushi": "Cuisine japonaise" };
  var VIDES = /^(de|du|des|le|la|les|un|une|en|et|au|aux|dans|pour|je|qui|ou|avec|ma|mon|bon|bonne|bons|bonnes|tres|meilleur|meilleure|trouver|cherche|veux|manger|plat|restaurant|restaurants|resto|cuisine|est|sont|fait|font|peuvent|peut|a|sur)$/;
  function plat(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim(); }
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function lien(u, nom) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + nom + "</a>"; }
  function carte(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function etiquettesDe(mots) { return Object.keys(PROCHE).filter(function (k) { var l = PROCHE[k].split(" "); return mots.some(function (m) { return l.indexOf(m) !== -1; }); }); }
  // La phrase où le mot est écrit : c'est elle qui dit si le plat compte pour ce restaurant.
  function extrait(r, mots) {
    var p = r.t.split(/(?<=[.!?])\s+/), i = -1;
    mots.some(function (m) { return p.some(function (x, k) { if ((" " + plat(x)).indexOf(" " + m) !== -1) { i = k; return true; } }); });
    var t = i > 0 ? p[i] : p.slice(0, 2).join(" ");
    return t.length > 240 ? t.slice(0, 236).replace(/\s\S*$/, "") + "…" : t;
  }
  function fiche(r, mots) {
    return "<article><h3>" + esc(r.n) + " <small>" + esc(r.v) + "</small></h3>" + (r.t ? "<p>« " + esc(extrait(r, mots)) + " »</p>" : "") +
      (r.e.length ? '<p class="re-mots">' + r.e.map(function (e) { return "<span>" + e + "</span>"; }).join("") + "</p>" : "") +
      '<p class="re-liens">' + (r.s ? lien(r.s, "Son site") + " " : "") + lien(carte(r.n + " " + r.v), "Avis et photos sur Google Maps") + "</p></article>";
  }
  function chercher() {
    if (!D) return;
    var q = champ.value.trim(), lieu = ou.value, mots = plat(q).split(" ").filter(function (m) { return m.length > 1 && !VIDES.test(m); });
    if (!mots.length && !lieu) { res.innerHTML = ""; return; }
    // « enfants » dans un texte peut parler de ceux du patron : pour jouer ou pour un menu, seule l'étiquette compte.
    var et = etiquettesDe(mots), famille = et.some(function (e) { return e === "Aire ou coin de jeux" || e === "Menu enfant"; }), dits = esc(mots.length ? q.toLowerCase().split(/\s+/).filter(function (m) { return !VIDES.test(plat(m)); }).join(" ") : ""), ici = D.restaurants.filter(function (r) { return !lieu || r.v === lieu; });
    var cites = [], proches = [];
    ici.forEach(function (r) {
      // Écrit tel quel dans le nom ou la description : tous les mots cherchés. Sinon, l'étiquette du plat.
      var dit = mots.length && !famille && mots.every(function (m) { return r.cle.indexOf(" " + (m.length > 5 ? m.replace(/s$/, "") : m)) !== -1; });
      if (!mots.length || dit) cites.push(r);
      else if (et.some(function (e) { return r.e.indexOf(e) !== -1 || (AUTOUR[e] && r.e.indexOf(AUTOUR[e]) !== -1); })) proches.push(r);
    });
    // D'abord ceux qui portent l'étiquette du plat, ensuite ceux de la même cuisine.
    function loin(r) { return et.some(function (e) { return r.e.indexOf(e) !== -1; }) ? 0 : 1; }
    proches = proches.filter(function (r) { return !loin(r); }).concat(proches.filter(loin));
    var tous = cites.concat(proches), n = tous.length, vu = tous.slice(0, combien), h = "", nomLieu = lieu ? " à " + esc(lieu) : "";
    var ailleurs = carte((famille ? "restaurant avec aire de jeux" : mots.join(" ") || "restaurant") + " " + (lieu || "Luxembourg")), trip = "https://www.tripadvisor.fr/Search?q=" + encodeURIComponent((famille ? "restaurant enfants" : mots.join(" ") || "restaurant") + " " + (lieu || "Luxembourg"));
    if (mots.length) {
      if (famille) h += "<p><b>" + n + (n > 1 ? " restaurants" : " restaurant") + "</b>" + nomLieu + (n > 1 ? " parlent" : " parle") + " d'un coin de jeux ou d'un menu pour enfants.</p>";
      else h += "<p>" + (cites.length ? "<b>" + cites.length + (cites.length > 1 ? " restaurants" : " restaurant") + "</b>" + nomLieu + (cites.length > 1 ? " parlent" : " parle") + " de « " + dits + " »." : "Aucun restaurant de la liste ne parle de « " + dits + " »" + nomLieu + ".") +
        (proches.length ? " " + proches.length + (cites.length ? (proches.length > 1 ? " autres servent" : " autre sert") : (proches.length > 1 ? " servent" : " sert")) + " une cuisine proche : demandez-leur avant d'y aller." : "") + "</p>";
      h += '<p class="re-ailleurs"><b>Est-ce que c\'est bon ?</b> Lisez les avis qui en parlent : ' + lien(ailleurs, "« " + dits + " » sur Google Maps") + " " + lien(trip, "sur Tripadvisor") + "</p>";
    } else h += "<p><b>" + n + (n > 1 ? " restaurants" : " restaurant") + "</b>" + nomLieu + ".</p>";
    h += vu.map(function (r) { return fiche(r, mots); }).join("");
    if (n > vu.length) h += '<p><button type="button" id="re-plus">Voir les suivants (' + (n - vu.length) + ")</button></p>";
    res.innerHTML = h;
    var plus = document.getElementById("re-plus");
    if (plus) plus.addEventListener("click", function () { var k = combien; combien += 12; chercher(); var a = res.querySelectorAll("article")[k]; if (a) { a.tabIndex = -1; a.focus(); } });
  }
  function charger() {
    if (demande) return; demande = true;
    fetch("restaurants.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      d.restaurants.forEach(function (r) { r.cle = " " + plat(r.n + " " + r.t); }); D = d; chercher();
    }).catch(function () { demande = false; if (champ.value) res.innerHTML = "<p>La liste n'a pas pu être lue. Réessayez dans un instant.</p>"; });
  }
  function neuf() { combien = 12; charger(); chercher(); }
  form.hidden = false;
  champ.addEventListener("focus", charger);
  champ.addEventListener("input", neuf);
  ou.addEventListener("change", neuf);
  form.addEventListener("submit", function (e) { e.preventDefault(); neuf(); });
  form.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (b) { champ.value = b.getAttribute("data-q"); neuf(); } });
})();
