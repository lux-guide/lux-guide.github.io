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
  // Rangees par besoin, et non par nature d'outil : on arrive avec un papier a
  // faire, un travail a trouver, un loyer a payer. « Guide d'installation »
  // tenait onze entrees sans lien, du concours europeen au jeu de donnees, et
  // les frontaliers etaient ranges sous « Où vivre », eux qui n'habitent pas
  // ici. Six familles de trois a six entrees se lisent d'un coup d'oeil, et
  // aucun nom ne suppose que l'on vient d'arriver.
  var FAMILLES = [
    { id: "demarches", libelle: "Démarches", dit: "Une chose à la fois, dans le bon ordre.",
      guides: [["arrivee", "S'installer"], ["papiers", "Papiers et actes"], ["permis", "Permis de conduire"], ["titre-sejour", "Titre de séjour"], ["luxtrust", "LuxTrust"]], items: [
      { panneau: "parcours", ic: "route", nom: "Parcours d'installation", aide: "Par quoi commencer, et dans quel ordre" },
      { panneau: "fiches", ic: "livre", nom: "Fiches pratiques", aide: "Une fiche par sujet, avec ses sources officielles" },
      { rubrique: "lettres", ic: "lettre", page: "lettres/", nom: "Lettres prêtes à envoyer", aide: "Bail, garantie, démission, facture : la lettre et son délai" },
      { rubrique: "echeances", ic: "calendrier", page: "echeances/", nom: "Mes échéances", aide: "Les délais à ne pas manquer, dans votre agenda" },
      { rubrique: "immatriculation", ic: "voiture", page: "immatriculation/", nom: "Immatriculer ma voiture", aide: "Le dossier à remplir et à imprimer" },
      // Ce que l'on a saisi dans tout le site, sur une page : c'est la que l'on
      // revient voir ou l'on en est.
      { panneau: "dossier", ic: "dossier", nom: "Mon dossier", aide: "Tout ce que vous avez saisi, à garder et à reprendre" }
    ] },
    { id: "travail", libelle: "Travail", dit: "Chercher, signer, comprendre sa paie.",
      guides: [["contrat-travail", "Contrat de travail"], ["conges", "Congés"], ["chomage", "Chômage"], ["maladie", "Arrêt maladie"], ["independant", "Se mettre à son compte"], ["etudes", "Études"]], items: [
      { rubrique: "travail", ic: "mallette", page: "travail/", nom: "Trouver du travail", aide: "Les métiers qui recrutent, les concours, les emplois de l'État" },
      { rubrique: "salaire-net", ic: "euro", page: "salaire-net/", nom: "Salaire net", aide: "Ce qu'il reste d'un salaire brut, montant par montant" },
      { rubrique: "frontaliers", ic: "frontiere", page: "frontaliers/", nom: "Frontaliers", aide: "France, Belgique, Allemagne : impôt, télétravail, soins" }
    ] },
    { id: "argent", libelle: "Argent", dit: "Garder plus, payer juste.",
      guides: [["declaration-impot", "Déclaration d'impôt"], ["impots-classes", "Classes d'impôt"], ["banque", "Compte en banque"], ["allocations", "Allocations familiales"], ["pension", "Pension"]], items: [
      { panneau: "budget", ic: "portefeuille", nom: "Mon budget", aide: "Du salaire brut au reste à vivre, dans votre commune" },
      { panneau: "simulateur", ic: "calculette", nom: "Simulateur", aide: "Salaire net, capacité d'emprunt, classe d'impôt" },
      { panneau: "avantages", ic: "cadeau", nom: "Économies et avantages fiscaux", aide: "Ce que l'État vous rend, et comment le demander" },
      { panneau: "comparateur", ic: "balance", nom: "Comparateur", aide: "Assurances, mobile et électricité, critère par critère" },
      // Une rubrique dans sa propre page, et non un panneau : son code ne se
      // charge que si on l'ouvre.
      { rubrique: "epargne", ic: "pousse", page: "prevoyance/", nom: "Épargne et retraite", aide: "Ce que la déduction vous fait gagner" },
      { rubrique: "assurance-vie", ic: "bouclier", page: "assurance-vie/", nom: "Assurance vie", aide: "Retraite, épargne, décès, prêt : quatre assureurs comparés" }
    ] },
    { id: "logement", libelle: "Logement", dit: "Où vivre, à quel prix.",
      guides: [["recherche-logement", "Chercher un logement"], ["bail", "Bail et garantie"], ["achat", "Acheter"], ["demenager", "Déménager"], ["energie", "Énergie"]], items: [
      { panneau: "trouver", ic: "repere", nom: "Trouver ma commune", aide: "Les cent communes classées selon votre budget et vos critères" },
      { panneau: "portrait", ic: "village", nom: "Comprendre une commune", aide: "Le portrait de chaque commune, en phrases" },
      { panneau: "cartes", ic: "carte", nom: "Les communes, chiffre par chiffre", aide: "Loyers, salaires, écoles : la carte du pays et des voisins" },
      { panneau: "carte", ic: "loupe_maison", nom: "Comparer des logements", aide: "Écoles, crèches et transports autour de chaque adresse" },
      { rubrique: "loyer", ic: "cle", page: "loyer-maximal/", nom: "Loyer maximal", aide: "Le plafond légal de votre loyer, et comment le contester" }
    ] },
    { id: "vivre", libelle: "Vivre ici", dit: "Bouger, apprendre, sortir.",
      guides: [["ecole", "École"], ["garde", "Crèche et garde"], ["sante-pratique", "Se soigner"], ["langues", "Apprendre les langues"], ["sorties", "Sorties"]], items: [
      { panneau: "lignes", ic: "tram", nom: "Bus, tram et train", aide: "Les arrêts d'où l'on rejoint le travail sans changement" },
      { rubrique: "ecoles", ic: "ecole", page: "ecoles/", nom: "Choisir un lycée", aide: "Langue des cours, classe d'accueil, dates d'inscription" },
      { panneau: "jeux", ic: "jeux", nom: "Où jouer avec les enfants", aide: "Aires de jeux couvertes et parcs, selon l'âge" },
      { rubrique: "restaurants", ic: "couvert", page: "restaurants/", nom: "Trouver un restaurant", aide: "Par plat, avec les enfants, pour un anniversaire" }
    ] },
    { id: "informer", libelle: "S'informer", dit: "Des réponses, avec leurs sources.",
      guides: [["coup-dur", "Coup dur"], ["probleme-travail", "Problème au travail"], ["probleme-logement", "Problème de logement"], ["violences", "Violences"], ["reclamation", "Réclamer"]], items: [
      { panneau: "faq", ic: "question", nom: "Questions et réponses", aide: "Les questions que tout le monde se pose" },
      { rubrique: "plan", ic: "reseau", page: "plan/", nom: "Plan du guide", aide: "Toutes les démarches et ce qui les relie" },
      { rubrique: "actualites", ic: "journal", page: "actualites/", nom: "Ce qui change", aide: "Lois votées, aides, impôts : les nouvelles utiles" },
      { rubrique: "lois", ic: "loi", page: "lois/", nom: "Ce que dit la loi", aide: "Cherchez dans les textes officiels, article par article" },
      { panneau: "donnees", ic: "graphique", nom: "Données publiques", aide: "D'où sortent les chiffres du site" }
    ] }
  ];
  // Les pages qui n'ont pas leur entree a elles : la famille a marquer quand on
  // les lit.
  var PARENTS = { fiches: "fiches", communes: "portrait", questions: "faq" };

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
    demarches: dessin('<path d="M6 4h8.5L18 7.5V20H6z"/><path d="m9 13.6 2 2 4-4.4M9 8h3.5"/>'),
    travail: dessin('<path d="M4 8.5h16V19H4zM9 8.5V5.5h6v3M4 13h16"/>'),
    argent: dessin('<path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10.5h9M4 13.5h8"/>'),
    logement: dessin('<path d="M12 20.5s6.5-5.9 6.5-11a6.5 6.5 0 0 0-13 0c0 5.1 6.5 11 6.5 11z"/><circle cx="12" cy="9.5" r="2.3"/>'),
    vivre: dessin('<path d="M12 20.5v-7M12 13.5a5 5 0 0 1-5-5 5 5 0 0 1 10 0 5 5 0 0 1-5 5zM7.5 20.5h9"/>'),
    informer: dessin('<path d="M4 5.5h12.5V19H6a2 2 0 0 1-2-2zM16.5 9H20v8a2 2 0 0 1-2 2h-1.5M7 9h6.5M7 12.2h6.5M7 15.4h4"/>'),
    menu: dessin('<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>'),
    chercher: dessin('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
    question: dessin('<path d="M4.5 5h15v11h-8l-4 3.5V16h-3z"/><path d="M9 10.5h6"/>')
  };
  function mot(long, court) { return '<span class="lg">' + esc(long) + '</span><span class="ct" aria-hidden="true">' + esc(court) + "</span>"; }

  var entete = document.getElementById("entete");
  if (!entete) return;
  var racine = entete.getAttribute("data-racine") || "";
  var guide = racine === "";
  var courant = entete.getAttribute("data-courant") || "";
  // La rubrique ou l'on est se lit dans l'adresse : les pages n'ont pas a la
  // dire, et une page oubliee ne laisse plus le menu muet.
  if (!guide && !courant) courant = (location.pathname.match(/([^\/]+)\/[^\/]*$/) || [])[1] || "";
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

  // Les icônes sont dans un seul fichier, fait par _outils/icones.js : un sujet a la même partout.
  function icone(n) { return '<span class="ico-c"><svg class="ico" aria-hidden="true"><use href="' + esc(racine) + "assets/icones.svg?v=1#" + n + '"></use></svg></span>'; }
  function corps(it) { return icone(it.ic) + '<span class="mn-t"><b>' + esc(it.nom) + "</b><i>" + esc(it.aide) + "</i></span>"; }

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
    return '<a role="menuitem" data-lien href="' + esc(racine) + "#" + it.panneau + '"' + (!guide && PARENTS[courant] === it.panneau ? ' aria-current="true"' : "") + ">" + corps(it) + "</a>";
  }

  function famille(f) {
    var actif = f.items.some(function (it) { return it.rubrique ? it.rubrique === courant : !guide && it.panneau === PARENTS[courant]; });
    return '<div class="grp"><button class="grp-btn' + (actif ? " actif" : "") + '" id="grp-' + f.id +
      '" aria-haspopup="true" aria-expanded="false" aria-controls="menu-' + f.id + '" aria-label="' + esc(f.libelle) + '">' + DESSINS[f.id] + "<span>" + esc(f.libelle) + "</span>" +
      '<span class="chev" aria-hidden="true"></span></button>' +
      // Un panneau en trois temps : une vue du pays, les outils avec leur icône, les fiches les plus
      // lues de la famille. La photo ne se charge qu'à l'ouverture (loading=lazy dans un bloc caché).
      '<div class="menu th-' + f.id + '" id="menu-' + f.id + '" role="menu" aria-labelledby="grp-' + f.id + '" hidden>' +
      '<div class="mn-vue" aria-hidden="true"><img src="' + esc(racine) + "assets/menu/" + f.id + '.jpg" alt="" loading="lazy" width="560" height="315"><span>' + esc(f.libelle) + "</span><em>" + esc(f.dit) + "</em></div>" +
      '<div class="mn-items" role="none">' + f.items.map(item).join("") + "</div>" +
      '<div class="mn-guides" role="group" aria-label="Fiches"><span aria-hidden="true">Fiches</span>' + f.guides.map(function (g) {
        return '<a role="menuitem" data-lien href="' + esc(racine) + "fiches/" + g[0] + '.html">' + esc(g[1]) + "</a>";
      }).join("") + "</div></div></div>";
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
  // Sur telephone, six familles ne tiennent pas dans la barre du bas : le
  // bouton « Menu » les ouvre toutes, d'un coup, sur une seule page. Sur grand
  // ecran, l'enveloppe s'efface et les familles sont dans la barre.
  h += '<button type="button" class="tab-menu" id="menu-btn" aria-expanded="false" aria-controls="entete-menu">' + DESSINS.menu + "<span>Menu</span></button>";
  h += '<div class="familles" id="entete-menu">' + FAMILLES.map(famille).join("") + "</div>";
  h += '<button type="button" class="tab-chercher" id="chercher-btn" aria-haspopup="dialog">' + DESSINS.chercher + "<span>Chercher</span></button>";
  // « Une question ? » est retiré de la barre tant que l'assistant ne répond pas
  // assez bien (demande du 31 décembre 2026). Sa page garde son adresse, #assistant.
  // Pour le remettre : true ici, et quatre colonnes au lieu de trois dans la barre
  // du téléphone (entete.css).
  var ASSISTANT_VISIBLE = false;
  var QUESTION = DESSINS.question + '<span class="tab-pt" aria-hidden="true"></span>' + mot("Une question ?", "Question");
  // L'assistant : celui du guide, ou celui de la rubrique quand elle a le sien.
  // Il est au meme endroit sur toutes les pages, et repond sur ce qu'on lit.
  if (!ASSISTANT_VISIBLE) {
    // Rien dans la barre.
  } else if (guide) {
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
  h += '<details class="langues"><summary class="outil" title="Languages, idiomas, Sprachen, lingue" aria-label="Langues : English, português, Deutsch, italiano, español"><img class="drapeau" src="' + esc(racine) + 'assets/drapeaux/fr.svg" alt="" width="20" height="15">FR</summary><div>' +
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

  function menuDe(b) { return document.getElementById(b.getAttribute("aria-controls")); }

  // La page de toutes les familles, sur telephone.
  var toutes = document.getElementById("entete-menu"), boutonMenu = document.getElementById("menu-btn");
  function ouvrirTout() {
    toutes.classList.add("ouvert");
    boutonMenu.setAttribute("aria-expanded", "true");
    // Les noms de famille y sont des titres : rien a ouvrir, tout est la.
    $$(".grp-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", "true");
      b.disabled = true;
      var m = menuDe(b);
      m.hidden = false; m.style.top = m.style.left = "";
    });
    toutes.scrollTop = 0;
  }
  function fermerTout() {
    if (!toutes.classList.contains("ouvert")) return;
    toutes.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
    $$(".grp-btn").forEach(function (b) { b.disabled = false; });
  }
  boutonMenu.addEventListener("click", function () {
    if (toutes.classList.contains("ouvert")) fermerMenus(); else ouvrirTout();
  });
  // La recherche est celle de l'en-tete, au pouce.
  document.getElementById("chercher-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    document.getElementById("palette-btn").click();
  });

  function fermerMenus(sauf) {
    if (!sauf) fermerTout();
    $$(".grp-btn").forEach(function (b) {
      if (b === sauf) return;
      b.setAttribute("aria-expanded", "false");
      var m = menuDe(b);
      if (m) m.hidden = true;
    });
  }

  // Le panneau se place sous la barre, aligné sur la page : d'une famille à l'autre il ne bouge
  // pas, seul son contenu change.
  function placerMenu(b, m) {
    var r = entete.getBoundingClientRect();
    m.style.top = Math.round(r.bottom + 6) + "px";
    m.style.left = Math.round(Math.max(12, (window.innerWidth - m.offsetWidth) / 2)) + "px";
  }

  function ouvrirMenu(b) {
    var m = menuDe(b);
    if (!m) return;
    // Passer d'une famille ouverte à la voisine ne rejoue pas l'entrée du panneau.
    m.classList.toggle("suite", !!entete.querySelector('.grp-btn[aria-expanded="true"]'));
    fermerMenus(b);
    m.hidden = false;
    b.setAttribute("aria-expanded", "true");
    placerMenu(b, m);
  }

  $$(".grp-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.getAttribute("aria-expanded") === "true") fermerMenus(); else ouvrirMenu(b);
    });
    // Un menu déjà ouvert suit la souris : on compare les familles sans recliquer.
    b.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse" || toutes.classList.contains("ouvert")) return;
      if (entete.querySelector('.grp-btn[aria-expanded="true"]') && b.getAttribute("aria-expanded") !== "true") ouvrirMenu(b);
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
      var tout = toutes.classList.contains("ouvert");
      if (e.key === "Escape" || (e.key === "Tab" && !tout)) {
        fermerMenus();
        if (e.key === "Escape" && b) { (tout ? boutonMenu : b).focus(); e.preventDefault(); }
        return;
      }
      var items = $$("[data-panel], [data-lien]", m);
      var i = items.indexOf(document.activeElement);
      if (i === -1) return;
      var j = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % items.length;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + items.length) % items.length;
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
    if (t && t.closest && t.closest("#entete .familles, #entete .tab-menu")) return;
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
