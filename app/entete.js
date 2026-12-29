/* En-tete commune du site Vivre au Luxembourg : la marque, les entrees et leurs
   menus, les outils, et leur comportement (ouverture des menus, clavier, fondu
   de defilement). Une seule definition pour toutes les pages du site, pour que
   le menu ne diverge jamais d'une page a l'autre.

   Deux usages, choisis par les attributs de <header id="entete"> :

   1. La page du guide (index.html) est une application a panneaux. Ses entrees
      sont des boutons data-panel, que ui.js relie a ses panneaux. Attributs :
      data-racine="".
   2. Une rubrique qui vit dans sa propre page, comme l'epargne-retraite
      (prevoyance/), recoit les memes entrees en liens vers le guide
      (../#fiches). Attributs : data-racine="../", data-courant="<rubrique>",
      et data-assistant="<id du volet>" si la page a son propre assistant.

   Le script s'execute la ou il est inclus, juste apres <header id="entete"> :
   l'en-tete existe donc avant que les autres scripts ne le cherchent. */
(function () {
  "use strict";

  // ---------- Les entrees ----------
  // Dix sections alignees, c'etait une liste a lire en entier avant de choisir.
  // Elles sont rangees en trois familles : ce qu'il faut savoir, ce que ca
  // coute, ou habiter. L'accueil et l'assistant restent directs, ce sont les
  // deux entrees qu'on prend sans reflechir. Le menu a la place d'ecrire ce que
  // contient chaque section, ce que l'onglet nu ne pouvait pas faire.
  // « Où vivre » et non « Où habiter » : la famille tenait déjà les cartes du
  // pays, elle tient aussi ce qu'on y fait une fois installé. Une famille de
  // plus pour une seule entrée aurait allongé la barre sans rien ranger.
  var FAMILLES = [
    { id: "guide", libelle: "Guide d'installation", court: "Guide", items: [
      { panneau: "fiches", nom: "Fiches pratiques", aide: "Chaque fiche est autonome, avec ses sources officielles" },
      { panneau: "parcours", nom: "Parcours d'installation", aide: "Les démarches dans l'ordre, celles qui conditionnent les autres d'abord" },
      { panneau: "faq", nom: "Questions et réponses", aide: "Toutes les questions recensées, chaque réponse adossée à une fiche" },
      { rubrique: "travail", page: "travail/", nom: "Trouver du travail", aide: "Les métiers qui recrutent, les concours européens, les emplois de l'État" },
      { rubrique: "lettres", page: "lettres/", nom: "Lettres prêtes à envoyer", aide: "Congé du bail, garantie, démission, facture : la lettre et son délai" },
      { rubrique: "echeances", page: "echeances/", nom: "Mes échéances", aide: "Vos dates, les délais à ne pas manquer, dans votre agenda" },
      { rubrique: "loyer", page: "loyer-maximal/", nom: "Loyer maximal", aide: "Le plafond légal de votre loyer, et comment le contester" },
      { rubrique: "lois", page: "lois/", nom: "Ce que dit la loi", aide: "Cherchez dans les textes officiels, article par article" },
      { rubrique: "actualites", page: "actualites/", nom: "Ce qui change", aide: "Lois votées, aides, impôts : les nouvelles utiles, résumées, avec la source" },
      // Ce que l'on a saisi dans tout le site, sur une page : rangé avec le
      // parcours, parce que c'est là que l'on revient voir où l'on en est.
      { panneau: "dossier", nom: "Mon dossier", aide: "Tout ce que vous avez saisi, sur une page, à télécharger et à reprendre" },
      // En dernier, et discret : on y vient pour vérifier d'où sort un chiffre,
      // pas pour s'installer.
      { panneau: "donnees", nom: "Données publiques", aide: "Tous les jeux de données derrière le site, avec leur source et leur licence" }
    ] },
    { id: "budget", libelle: "Budget", items: [
      { panneau: "budget", nom: "Mon budget", aide: "Du salaire brut au reste à vivre, dans la commune de votre choix" },
      { panneau: "simulateur", nom: "Simulateur", aide: "Salaire net, capacité d'emprunt, classe d'impôt" },
      { panneau: "comparateur", nom: "Comparateur", aide: "Habitation, auto, mobile et électricité, critère par critère" },
      { panneau: "avantages", nom: "Économies et avantages fiscaux", aide: "Ce que l'État rend ou ne prélève pas, et s'il faut le demander" },
      // Une rubrique dans sa propre page, et non un panneau : son code ne se
      // charge que si on l'ouvre.
      { rubrique: "epargne", page: "prevoyance/", nom: "Épargne et retraite", aide: "La déduction 111bis et les autres postes, chiffrée sur votre situation" },
      { rubrique: "assurance-vie", page: "assurance-vie/", nom: "Assurance vie", aide: "Retraite, épargne, décès, prêt : quatre assureurs comparés" }
    ] },
    { id: "lieu", libelle: "Où vivre", items: [
      { panneau: "trouver", nom: "Trouver ma commune", aide: "Votre budget, votre travail, vos critères : les cent communes classées" },
      { panneau: "portrait", nom: "Comprendre une commune", aide: "Le portrait de chaque commune en phrases, et la recherche par critères" },
      { panneau: "carte", nom: "Comparer des logements", aide: "Écoles, crèches et transports autour de chaque adresse" },
      { panneau: "lignes", nom: "Bus, tram et train", aide: "Les arrêts d'où l'on rejoint le travail sans changement" },
      { panneau: "cartes", nom: "Les communes, chiffre par chiffre", aide: "Loyers, salaires, écoles et nationalités, au Luxembourg et chez les trois voisins" },
      { panneau: "jeux", nom: "Où jouer avec les enfants", aide: "Aires de jeux couvertes et parcs, filtrés par l'âge de l'enfant" },
      { rubrique: "ecoles", page: "ecoles/", nom: "Choisir un lycée", aide: "Langue des cours, classe d'accueil, internat, dates d'inscription" },
      { rubrique: "restaurants", page: "restaurants/", nom: "Trouver un restaurant", aide: "Par plat, avec les enfants, pour un anniversaire, le dimanche" },
      { rubrique: "frontaliers", page: "frontaliers/", nom: "Frontaliers", aide: "France, Belgique, Allemagne : impôt, télétravail, soins, allocations" }
    ] }
  ];

  // Une boussole : s'orienter, etre guide. La maison disait « s'installer », et
  // le site parle de toute la vie ici. Le blason de l'Etat a ete ecarte :
  // l'article 232bis du Code penal en reserve l'usage professionnel ou
  // publicitaire a une autorisation du gouvernement, et il ferait passer le
  // site pour une page officielle.
  var MARQUE =
    '<span class="mark" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" focusable="false">' +
    '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4 13.4 13.4 8.4 15.6 10.6 10.6z" fill="currentColor"/></svg></span>' +
    // L'espace entre les deux mots : sans lui le texte du bouton se lisait
    // « Vivreau Luxembourg » et ne correspondait plus a son nom accessible.
    '<span class="brand-lock"><span class="brand-txt">Vivre</span> <span class="brand-desc">au Luxembourg</span></span>';

  var ENGRENAGE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="3.1"/>' +
    '<path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.11a1.7 1.7 0 0 0-1.1-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 1 1 0-4h.11a1.7 1.7 0 0 0 1.56-1.1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6h.08A1.7 1.7 0 0 0 10.13 3V3a2 2 0 1 1 4 0v.11a1.7 1.7 0 0 0 1.05 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.08a1.7 1.7 0 0 0 1.56 1.05H21a2 2 0 1 1 0 4h-.11a1.7 1.7 0 0 0-1.49 1z"/></svg>';

  var LOUPE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>';

  // Sur telephone, la barre passe en bas de l'ecran, sous le pouce, et chaque
  // entree porte un dessin et un mot court (entete.css). Ailleurs, ni l'un ni
  // l'autre ne s'affichent.
  function dessin(d) {
    return '<svg class="onglet-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">' + d + "</svg>";
  }
  var DESSINS = {
    accueil: dessin('<path d="M4 11 12 4.5 20 11v8.5h-5.5V14h-5v5.5H4z"/>'),
    guide: dessin('<path d="M5 4.5h11l3 3v12H5z"/><path d="M8.5 11h7M8.5 14.5h7M8.5 7.8h3.5"/>'),
    budget: dessin('<path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10.5h9M4 13.5h8"/>'),
    lieu: dessin('<path d="M12 20.5s6.5-5.9 6.5-11a6.5 6.5 0 0 0-13 0c0 5.1 6.5 11 6.5 11z"/><circle cx="12" cy="9.5" r="2.3"/>'),
    question: dessin('<path d="M4.5 5h15v11h-8l-4 3.5V16h-3z"/><path d="M9 10.5h6"/>')
  };
  function mot(long, court) { return '<span class="lg">' + esc(long) + '</span><span class="ct" aria-hidden="true">' + esc(court) + "</span>"; }

  var entete = document.getElementById("entete");
  if (!entete) return;
  var racine = entete.getAttribute("data-racine") || "";
  var guide = racine === "";
  var courant = entete.getAttribute("data-courant") || "";
  var volet = entete.getAttribute("data-assistant") || "";

  // ---------- Le theme ----------
  // Le reglage se fait dans les parametres du guide et se garde. Toute page du
  // site le suit, pas seulement celle ou on l'a choisi.
  try {
    var t = localStorage.getItem("luxguide.theme.v1");
    if (t === "clair") document.documentElement.setAttribute("data-theme", "light");
    else if (t === "sombre") document.documentElement.setAttribute("data-theme", "dark");
  } catch (e) { /* stockage indisponible : le systeme decide */ }

  // ---------- Le rendu ----------

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }

  function corps(it) { return "<b>" + esc(it.nom) + "</b><i>" + esc(it.aide) + "</i>"; }

  function item(it) {
    if (it.page) {
      var ici = it.rubrique === courant;
      // data-lien fait entrer un lien dans la navigation au clavier du menu,
      // comme les sections.
      return '<a role="menuitem" data-lien href="' + (ici ? "./" : esc(racine + it.page)) + '"' +
        (ici ? ' aria-current="page"' : "") + ">" + corps(it) + "</a>";
    }
    if (guide) {
      return '<button role="menuitem" id="tab-' + it.panneau + '" data-panel="' + it.panneau +
        '" aria-controls="panel-' + it.panneau + '">' + corps(it) + "</button>";
    }
    return '<a role="menuitem" data-lien href="' + esc(racine) + "#" + it.panneau + '">' + corps(it) + "</a>";
  }

  function famille(f) {
    var actif = f.items.some(function (it) { return it.rubrique && it.rubrique === courant; });
    return '<div class="grp"><button class="grp-btn' + (actif ? " actif" : "") + '" id="grp-' + f.id +
      '" aria-haspopup="true" aria-expanded="false" aria-controls="menu-' + f.id + '" aria-label="' + esc(f.libelle) + '">' + DESSINS[f.id] + mot(f.libelle, f.court || f.libelle) +
      '<span class="chev" aria-hidden="true"></span></button>' +
      '<div class="menu" id="menu-' + f.id + '" role="menu" aria-labelledby="grp-' + f.id + '" hidden>' +
      f.items.map(item).join("") + "</div></div>";
  }

  // Le lien d'evitement : premier arret de la tabulation, il saute la barre et
  // ses menus. Invisible tant qu'il n'a pas le focus (entete.css).
  var h = '<a class="evitement" href="#contenu">Aller au contenu</a><div class="top-in">';
  h += guide
    ? '<button class="brand" id="brand" title="Vivre au Luxembourg. Revenir à l\'accueil" aria-label="Vivre au Luxembourg, revenir à l\'accueil">'
    : '<a class="brand" href="' + esc(racine) + '" title="Vivre au Luxembourg. Revenir à l\'accueil" aria-label="Vivre au Luxembourg, revenir à l\'accueil">';
  h += MARQUE + (guide ? "</button>" : "</a>");

  h += '<nav class="tabs" id="' + (guide ? "tabs" : "entete-tabs") + '" aria-label="Sections du guide">';
  h += guide
    ? '<button id="tab-accueil" data-panel="accueil" aria-controls="panel-accueil">' + DESSINS.accueil + "Accueil</button>"
    : '<a class="entree" href="' + esc(racine) + '">' + DESSINS.accueil + "Accueil</a>";
  h += FAMILLES.map(famille).join("");
  var QUESTION = DESSINS.question + '<span class="tab-pt" aria-hidden="true"></span>' + mot("Une question ?", "Question");
  // L'assistant : celui du guide, ou celui de la rubrique quand elle a le sien.
  // Il est au meme endroit sur toutes les pages, et repond sur ce qu'on lit.
  if (guide) {
    h += '<button id="tab-assistant" data-panel="assistant" aria-controls="panel-assistant" class="tab-assistant" aria-label="Une question ?">' + QUESTION + "</button>";
  } else if (volet) {
    h += '<button id="assistant-btn" class="tab-assistant" aria-expanded="false" aria-label="Une question ?" aria-controls="' + esc(volet) + '">' + QUESTION + "</button>";
  } else {
    h += '<a class="entree tab-assistant" href="' + esc(racine) + '#assistant" aria-label="Une question ?">' + QUESTION + "</a>";
  }
  h += "</nav>";

  h += '<div class="top-outils">';
  // Qui ne lit pas le français ne lira pas les menus : le drapeau de la langue lue, à la même place
  // partout, et chaque langue écrite dans sa langue. Sur une fiche traduite, le lien
  // mène à sa traduction ; ailleurs, au sommaire de la langue.
  h += '<details class="langues"><summary class="outil" title="Languages, idiomas, Sprachen, lingue" aria-label="Langues : English, português, Deutsch, italiano, español"><img class="drapeau" src="' + esc(racine) + 'assets/drapeaux/fr.svg" alt="" width="20" height="15"></summary><div>' +
    [["en", "English"], ["pt", "Português"], ["de", "Deutsch"], ["it", "Italiano"], ["es", "Español"]].map(function (l) {
      var t = document.querySelector('link[rel="alternate"][hreflang="' + l[0] + '"]');
      return '<a lang="' + l[0] + '" hreflang="' + l[0] + '" href="' + esc(racine + (t ? t.getAttribute("href").split("/").slice(-2).join("/") : l[0] + "/")) + '"><img class="drapeau" src="' + esc(racine) + "assets/drapeaux/" + l[0] + '.svg" alt="" width="20" height="15">' + l[1] + "</a>";
    }).join("") + "</div></details>";
  // La recherche universelle (app/palette.js, qui écoute ce bouton). Un bouton
  // sur toutes les pages : le raccourci clavier ne se devine pas, et un
  // téléphone n'a pas de clavier. Le raccourci s'écrit à côté de la loupe sur
  // grand écran, avec la touche du système.
  var MAC = /Mac|iPhone|iPad|iPod/.test(navigator.platform || "");
  h += '<button type="button" id="palette-btn" class="outil outil-chercher" aria-haspopup="dialog" aria-keyshortcuts="' +
    (MAC ? "Meta+K" : "Control+K") + '" title="Rechercher dans tout le site" aria-label="Rechercher dans tout le site, ' +
    // Le raccourci affiche fait partie du nom : qui dicte « Ctrl K » le trouve.
    (MAC ? "\u2318 K" : "Ctrl K") + '">' +
    LOUPE + '<kbd aria-hidden="true">' + (MAC ? "\u2318 K" : "Ctrl K") + "</kbd></button>";
  h += guide
    ? '<button id="admin-btn" class="outil" data-panel="admin" title="Paramètres" aria-label="Paramètres">' + ENGRENAGE + "</button>"
    : '<a class="outil" href="' + esc(racine) + '#admin" title="Paramètres" aria-label="Paramètres">' + ENGRENAGE + "</a>";
  h += "</div></div>";
  entete.innerHTML = h;

  // ---------- Le comportement ----------

  // Le lien d'evitement pose le focus sur <main>. Son ancre n'est pas suivie :
  // le guide lit l'ancre de l'adresse comme un nom de panneau.
  var evitement = entete.querySelector(".evitement");
  if (evitement) evitement.addEventListener("click", function (e) {
    var m = document.querySelector("main");
    if (!m) return;
    e.preventDefault();
    m.setAttribute("tabindex", "-1");
    m.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });

  // Les annonces pour lecteur d'ecran : une seule zone discrete pour tout le
  // site. Un compte de resultats qui change a l'ecran ne se voit pas sans les
  // yeux. La zone attend la fin de la frappe et ne dit que la phrase donnee,
  // jamais le contenu. zone : si elle est fournie, l'annonce ne part que si
  // le focus s'y trouve, pour ne rien dire d'un calcul fait hors de vue.
  var voix = document.createElement("div");
  voix.id = "annonce";
  voix.className = "annonce-sr";
  voix.setAttribute("role", "status");
  voix.setAttribute("aria-live", "polite");
  document.body.appendChild(voix);
  var attenteVoix = null;
  window.annoncer = function (texte, zone) {
    if (zone && !(document.activeElement && zone.contains(document.activeElement))) return;
    window.clearTimeout(attenteVoix);
    attenteVoix = window.setTimeout(function () {
      // Vide puis ecrit : deux fois la meme phrase doivent se dire deux fois.
      voix.textContent = "";
      window.setTimeout(function () { voix.textContent = String(texte); }, 40);
    }, 650);
  };

  var nav = entete.querySelector("nav.tabs");
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || entete).querySelectorAll(sel)); }

  // La barre tient sur une ligne et defile quand la fenetre est etroite. Un
  // fondu dit qu'il reste des entrees a gauche ou a droite, sinon on croit la
  // liste terminee.
  function majDefilement() {
    var reste = nav.scrollWidth - nav.clientWidth;
    if (reste <= 2) { nav.removeAttribute("data-defile"); return; }
    var g = nav.scrollLeft > 2, d = nav.scrollLeft < reste - 2;
    nav.setAttribute("data-defile", g && d ? "deux" : (g ? "gauche" : "droite"));
  }

  function enBas() { return !!(window.matchMedia && window.matchMedia("(max-width: 879px)").matches); }

  function menuDe(b) { return document.getElementById(b.getAttribute("aria-controls")); }

  function fermerMenus(sauf) {
    $$(".grp-btn").forEach(function (b) {
      if (b === sauf) return;
      b.setAttribute("aria-expanded", "false");
      var m = menuDe(b);
      if (m) m.hidden = true;
    });
  }

  // Place fixe : la bande de sections defile horizontalement sur telephone, et
  // un menu pose dedans y serait coupe. On le colle sous son bouton, sans le
  // laisser sortir de l'ecran par la droite.
  function placerMenu(b, m) {
    // En bas de l'ecran, c'est la feuille de style qui pose le menu.
    if (enBas()) { m.style.top = m.style.left = ""; return; }
    var r = b.getBoundingClientRect();
    m.style.top = Math.round(r.bottom + 7) + "px";
    m.style.left = "0px";
    var g = Math.min(r.left, window.innerWidth - m.offsetWidth - 10);
    m.style.left = Math.round(Math.max(8, g)) + "px";
  }

  function ouvrirMenu(b) {
    var m = menuDe(b);
    if (!m) return;
    fermerMenus(b);
    m.hidden = false;
    b.setAttribute("aria-expanded", "true");
    placerMenu(b, m);
  }

  $$(".grp-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.getAttribute("aria-expanded") === "true") fermerMenus(); else ouvrirMenu(b);
    });
    // Fleche bas : le menu s'ouvre et le premier choix prend le focus.
    b.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      ouvrirMenu(b);
      var premier = menuDe(b).querySelector("[data-panel], [data-lien]");
      if (premier) premier.focus();
    });
  });

  // Dans un menu ouvert, les fleches circulent et Echap revient au bouton.
  $$(".menu").forEach(function (m) {
    m.addEventListener("keydown", function (e) {
      var b = m.parentNode.querySelector(".grp-btn");
      if (e.key === "Escape" || e.key === "Tab") {
        fermerMenus();
        if (e.key === "Escape" && b) { b.focus(); e.preventDefault(); }
        return;
      }
      var items = $$("[data-panel], [data-lien]", m);
      var i = items.indexOf(document.activeElement);
      if (i === -1) return;
      var j = null;
      if (e.key === "ArrowDown") j = (i + 1) % items.length;
      else if (e.key === "ArrowUp") j = (i - 1 + items.length) % items.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = items.length - 1;
      if (j === null) return;
      e.preventDefault();
      items[j].focus();
    });
  });

  // Un clic ailleurs, Echap ou un redimensionnement referment le menu : il est
  // place a la main, il ne suivrait pas la page.
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("#entete .grp")) return;
    fermerMenus();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerMenus(); });
  // Le menu des langues est un simple details : il s'ouvre seul, on ne fait que le refermer.
  var langues = document.querySelector("#entete .langues");
  document.addEventListener("click", function (e) { if (langues && !langues.contains(e.target)) langues.open = false; });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !langues || !langues.open) return;
    langues.open = false; langues.querySelector("summary").focus();
  });
  // Seule la largeur compte : sur telephone, la barre d'adresse qui se replie
  // change la hauteur et refermait le menu qu'on venait d'ouvrir.
  var largeur = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth !== largeur) { largeur = window.innerWidth; fermerMenus(); }
    majDefilement();
  });

  // Le defilement de la page ne ferme pas les menus : l'en-tete reste en haut,
  // le menu sous son bouton. Seul le defilement horizontal de la bande les
  // deplace, et donc les ferme.
  nav.addEventListener("scroll", function () { majDefilement(); fermerMenus(); }, { passive: true });

  // La molette verticale fait defiler la bande a la souris, ou le geste
  // horizontal n'existe pas.
  nav.addEventListener("wheel", function (e) {
    if (nav.scrollWidth <= nav.clientWidth + 2) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    nav.scrollLeft += e.deltaY;
    e.preventDefault();
  }, { passive: false });

  majDefilement();
  window.addEventListener("load", majDefilement);

  // familles : la recherche universelle lit les outils ici, pour ne pas en
  // tenir une seconde liste.
  window.Entete = { nav: nav, fermerMenus: fermerMenus, majDefilement: majDefilement, familles: FAMILLES };
})();
