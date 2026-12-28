// Accueil, bloc « Par où commencer ? » : sept situations, et pour chacune un
// chemin de quelques étapes dans l'ordre.
//
// L'accueil présentait quatorze outils d'un coup. Qui arrive ne sait pas
// lequel ouvrir, ni dans quel ordre. Ici le lecteur choisit la phrase qui lui
// ressemble, et le site lui tend trois à cinq portes, la première d'abord.
//
// Module autonome, comme trouver.js : style injecté, rendu dans son conteneur
// (#accueil-chemins), aucune dépendance vers ui.js. Il passe par les ancres de
// l'adresse (#budget, #fiche/bail) pour ouvrir le reste du site, parce que
// ui.js les écoute déjà. Il est chargé avant ui.js, en script ordinaire : le
// bloc est le deuxième écran de l'accueil, il doit être là au premier
// affichage et non après le chargeur différé des onglets.
//
// Trois règles :
//   1. Rien n'est inventé. Une étape renvoie à un outil ou à une fiche qui
//      existe : le nom affiché est celui du menu (window.Entete.familles) ou
//      celui de la fiche (window.KB.fiches), lu au rendu. Une cible absente
//      retire l'étape au lieu d'afficher un lien mort.
//   2. La phrase d'une étape dit ce que l'on obtient vraiment à cet endroit.
//      Elle a été écrite en ouvrant chaque cible, et ne porte aucun chiffre
//      qui ne sorte pas des données chargées.
//   3. Le choix et les étapes déjà ouvertes se gardent dans ce navigateur,
//      sous une seule clé, listée dans « Mes données » (STOCKAGE de ui.js).

(function () {
  "use strict";

  var ZONE = "accueil-chemins";
  var CLE = "luxguide.chemin.v1";

  // Une étape : la cible (panneau, fiche ou page), un titre qui commence par
  // un verbe, et ce que l'on y obtient. « aussi » ajoute un second lien, pour
  // une fiche qui complète l'outil sans mériter une étape de plus.
  var SITUATIONS = [
    { id: "arriver", icone: "valise", phrase: "J'arrive dans les prochaines semaines", pas: [
      { panneau: "parcours", titre: "Suivre les démarches dans l'ordre",
        texte: "Les formalités rangées d'avant le départ à la première année, celles qui conditionnent les autres d'abord. Chaque étape se coche." },
      { fiche: "arrivee", titre: "Préparer la déclaration à la commune",
        texte: "Les délais pour déclarer son arrivée, et les deux documents que cette démarche produit et que l'on vous redemandera partout." },
      { fiche: "banque", titre: "Ouvrir un compte au bon moment",
        texte: "Pourquoi un compte local débloque la garantie locative et LuxTrust, les pièces demandées, et ce qu'il faut comparer entre banques." },
      { panneau: "budget", titre: "Chiffrer le reste à vivre",
        texte: "Du salaire brut à ce qui reste en fin de mois : le net du simulateur, le loyer annoncé de la commune choisie et vos dépenses, sur un écran." },
      { panneau: "trouver", titre: "Repérer où chercher un logement",
        texte: "Les communes classées selon votre budget, votre lieu de travail et le poids que vous donnez à chaque critère." }
    ] },
    { id: "habiter", icone: "maison", phrase: "Je cherche où habiter", pas: [
      { panneau: "trouver", titre: "Classer les communes",
        texte: "Votre budget, votre lieu de travail et vos critères, chacun avec son poids : le classement suit, et chaque note se déplie chiffre par chiffre." },
      { panneau: "portrait", titre: "Comprendre une commune",
        texte: "La commune racontée en phrases, chaque phrase avec son chiffre, son rang parmi les autres et sa source." },
      { panneau: "lignes", titre: "Vérifier le trajet de tous les jours",
        texte: "Indiquez où vous vous rendez chaque jour : la carte montre les arrêts d'où l'on y arrive sans changement, colorés par temps de trajet." },
      { panneau: "carte", titre: "Comparer les adresses repérées",
        texte: "Plusieurs adresses côte à côte : trajet, écoles, crèches, transports, et pour chacune les cartes officielles des crues et du bruit, et si la rue est animée ou calme.",
        aussi: { fiche: "lire_adresse" } },
      { fiche: "bail", titre: "Signer le bail en connaissance de cause",
        texte: "La garantie locative et son calendrier, les frais d'agence, et l'état des lieux qui décide de la restitution de la caution." }
    ] },
    { id: "reste", icone: "pieces", phrase: "Je veux savoir ce qu'il me restera à la fin du mois", pas: [
      { panneau: "simulateur", titre: "Calculer le salaire net",
        texte: "Le net mensuel à partir du brut annuel, selon la classe d'impôt, avec le barème officiel. Le résultat reste indicatif." },
      { fiche: "impots_classes", titre: "Vérifier ma classe d'impôt",
        texte: "Les trois classes, 1, 1a et 2, qui relève de laquelle, et pourquoi la classe pèse autant sur le net." },
      { panneau: "budget", titre: "Poser le loyer et les dépenses",
        texte: "Le net du simulateur, le loyer annoncé de la commune choisie et vos dépenses, jusqu'au reste à vivre. Chaque ligne dit d'où elle vient." },
      { panneau: "avantages", titre: "Ajouter ce que l'État rend",
        texte: "Crédits d'impôt, aides et allocations, chacun avec sa source officielle, et s'il vient tout seul ou s'il faut le demander." }
    ] },
    { id: "moins", icone: "ciseaux", phrase: "Je vis ici et je veux payer moins", pas: [
      { panneau: "avantages", titre: "Passer en revue les avantages",
        texte: "Ce que l'État rend ou ne prélève pas, par moment de vie, et pour chacun s'il est automatique ou s'il faut le demander." },
      { fiche: "deductions", titre: "Lister ce qui se déduit",
        texte: "Les forfaits appliqués d'office et les postes à déclarer : trajets, prévoyance, épargne-logement, garde d'enfants." },
      { fiche: "declaration_impot", titre: "Décider s'il faut déclarer",
        texte: "Qui est obligé de déposer une déclaration, qui y a intérêt sans y être obligé, et la date à ne pas manquer." },
      { page: "prevoyance/", rubrique: "epargne", titre: "Chiffrer l'épargne-retraite",
        texte: "La déduction de la prévoyance-vieillesse et des autres postes, calculée sur votre situation. La rubrique vit dans sa propre page." },
      { panneau: "comparateur", titre: "Comparer mes contrats",
        texte: "Des contrats d'assurance habitation lus intégralement, sinistre par sinistre, clause citée, et des démonstrations sur l'auto, le mobile et l'électricité." }
    ] },
    // Le rang dans cette liste est celui de #accueil/chemin/1 à 7 : une adresse
    // déjà copiée doit garder son sens, une situation nouvelle s'ajoute donc à
    // la fin. L'ordre affiché, lui, est dans AFFICHEES.
    { id: "frontalier", icone: "frontiere", phrase: "Je travaille ici et j'habite de l'autre côté", pas: [
      { page: "frontaliers/", rubrique: "frontaliers", titre: "Ouvrir le guide des frontaliers",
        texte: "Une page pour votre pays, France, Belgique ou Allemagne, avec le calcul des deux plafonds de télétravail." },
      { fiche: "frontalier", titre: "Voir ce que la frontière change",
        texte: "L'impôt, la classe d'un couple marié, les deux plafonds de télétravail, les soins et l'école : ce qui suit le travail et ce qui suit la résidence." },
      { panneau: "simulateur", titre: "Calculer le salaire net",
        texte: "Le net mensuel à partir du brut annuel, et sous le résultat ce qui ne vaut pas pour un non-résident." },
      { panneau: "cartes", titre: "Regarder les communes voisines",
        texte: "Choisissez le territoire « Zone frontalière d'un voisin » : temps de route, revenus et logement, en France, en Belgique et en Allemagne." },
      { fiche: "transport", titre: "Savoir où s'arrête la gratuité",
        texte: "Les transports publics sont gratuits au Luxembourg, y compris pour un frontalier, sur la partie luxembourgeoise du trajet." },
      { fiche: "chomage", titre: "Savoir qui indemnise le chômage",
        texte: "Un frontalier licencié s'adresse à son pays de résidence, avec le formulaire U1 établi ici." }
    ] },
    { id: "demenager", icone: "carton", phrase: "Je vis ici et je veux déménager", pas: [
      { fiche: "demenager", titre: "Lire mon bail avant de visiter",
        texte: "Le préavis, la lettre à envoyer, la garantie à récupérer et la nouvelle adresse à déclarer : ce qui fixe le calendrier." },
      { panneau: "trouver", titre: "Voir si une autre commune me va mieux",
        texte: "Les cent communes classées selon votre budget et votre lieu de travail d'aujourd'hui, avec le temps de trajet." },
      { panneau: "portrait", titre: "La comparer à celle où je vis",
        texte: "Loyers, écoles, transports et population côte à côte, avec le bouton « Comparer avec »." },
      { panneau: "budget", titre: "Vérifier ce que le nouveau loyer laisse",
        texte: "Votre salaire net, le loyer visé et vos dépenses, jusqu'à ce qui reste en fin de mois." },
      { panneau: "carte", titre: "Comparer les adresses repérées",
        texte: "Plusieurs adresses côte à côte : trajet, écoles, crèches, crues, bruit, et si la rue est animée ou calme.",
        aussi: { fiche: "lire_adresse" } }
    ] },
    { id: "probleme", icone: "bouee", phrase: "J'ai un problème et je cherche de l'aide", pas: [
      { fiche: "violences", titre: "Violences : appeler tout de suite",
        texte: "La police, la ligne d'écoute ouverte jour et nuit et le centre qui accueille les victimes. Les numéros s'appellent d'un doigt." },
      { fiche: "probleme_logement", titre: "Un problème avec mon logement",
        texte: "Réparations refusées, moisissure, logement vendu, fin de bail : ce que dit la loi au locataire." },
      { fiche: "probleme_travail", titre: "Un problème au travail",
        texte: "Harcèlement, licenciement enceinte, accident, fiche de salaire absente : les délais et à qui parler." },
      { fiche: "coup_dur", titre: "Un problème d'argent",
        texte: "Les aides et les services à qui s'adresser quand l'argent manque." },
      { page: "lettres/", rubrique: "lettres", titre: "Écrire la bonne lettre",
        texte: "Garantie, loyer, salaire impayé, facture : la lettre à compléter, avec son délai." }
    ] }
  ];
  var AFFICHEES = ["arriver", "habiter", "demenager", "reste", "moins", "frontalier", "probleme"];

  // Traits simples, dans le dessin des pictogrammes de l'en-tête.
  var ICONES = {
    valise: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.2"/><path d="M9 7.5V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.9M3.5 12.5h17"/>',
    carton: '<path d="M4 8.2 12 4l8 4.2v8L12 20.5 4 16.2z"/><path d="M4 8.2 12 12.4l8-4.2M12 12.4v8.1M8 6.1l8 4.2"/>',
    maison: '<path d="M4 11.2 12 4.5l8 6.7"/><path d="M6.2 9.8V19.5h11.6V9.8"/><path d="M10.2 19.5v-5h3.6v5"/>',
    pieces: '<ellipse cx="12" cy="6.8" rx="6.5" ry="2.8"/><path d="M5.5 6.8v5.1c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8V6.8"/><path d="M5.5 11.9V17c0 1.55 2.9 2.8 6.5 2.8s6.5-1.25 6.5-2.8v-5.1"/>',
    frontiere: '<path d="M12 3.5v3M12 10.5v3M12 17.5v3"/><path d="M4 9h13.5M14.5 6l3 3-3 3M20 15.5H6.5M9.5 12.5l-3 3 3 3"/>',
    bouee: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.4"/><path d="m6.2 6.2 3.4 3.4M14.4 14.4l3.4 3.4M17.8 6.2l-3.4 3.4M9.6 14.4l-3.4 3.4"/>',
    ciseaux: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.4"/><circle cx="17" cy="17" r="2.4"/>'
  };
  var COCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5.5 12.5 4.2 4.2 8.8-9.4"/></svg>';
  var FLECHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function svg(nom) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONES[nom] + "</svg>";
  }

  // ---------- Le style ----------
  // Les largeurs se règlent sur celle du bloc et non sur celle de la fenêtre
  // (requêtes de conteneur) : avec l'assistant ouvert en panneau, la page est
  // plus étroite que l'écran. Sans ces requêtes, un navigateur ancien garde
  // la disposition empilée du téléphone, qui se lit partout.
  var CSS = [
    ".ch{margin-top:34px;container-type:inline-size}",
    "@media (min-width:720px){.ch{margin-top:64px}}",
    ".ch-tete h2{margin:0 0 18px;font-size:clamp(30px,3.6vw,44px)}",
    ".ch-tete h2:not(:last-child){margin-bottom:8px}",
    ".ch-tete p{margin:0 0 14px;color:var(--muted);font-size:16.5px;line-height:1.55}",
    // Des phrases à lire, une par ligne, et non des cartes : ce sont des
    // phrases que l'on compare, elles se lisent mieux l'une sous l'autre.
    ".ch-cartes{border-bottom:1px solid var(--border)}",
    ".ch-carte{--t:var(--accent);position:relative;display:flex;align-items:center;gap:14px;width:100%;min-height:62px;padding:10px 2px;",
    "text-align:left;font:inherit;color:var(--text);cursor:pointer;background:none;border:0;border-top:1px solid var(--border);",
    "transition:color .2s,background .2s,padding .25s cubic-bezier(.2,.7,.25,1)}",
    ".ch-carte:hover{color:var(--accent);background:color-mix(in srgb,var(--accent-soft) 60%,transparent)}",
    ".ch-carte:focus-visible,.ch-lien:focus-visible,.ch-btn:focus-visible,.ch-aussi:focus-visible{outline:2px solid var(--accent);outline-offset:3px}",
    ".ch-titre:focus{outline:none}",
    ".ch-carte[aria-pressed=true]{color:var(--accent)}",
    ".ch-ico{flex:none;display:grid;place-items:center;width:28px;color:var(--t)}",
    ".ch-ico svg{width:26px;height:26px}",
    ".ch-phrase{flex:1;font-family:var(--serif);font-size:22px;line-height:1.12;letter-spacing:-.1px}",
    ".ch-pied{flex:none;display:flex;align-items:center;gap:12px;color:var(--muted);font-size:13.5px;white-space:nowrap}",
    ".ch-pied svg{width:19px;height:19px;color:var(--t);transition:transform .25s}",
    ".ch-carte:hover .ch-pied svg{transform:translateX(4px)}",

    ".ch-chemin{--t:var(--accent);background:var(--surface);border:1px solid var(--border);border-radius:var(--r-l);",
    "box-shadow:var(--ombre-s);padding:20px 18px 6px;animation:ch-entree .35s cubic-bezier(.2,.7,.25,1)}",
    ".ch-chemin.t2{--t:var(--accent-2)}.ch-chemin.t3{--t:var(--accent-3)}.ch-chemin.t4{--t:var(--ok)}.ch-chemin.t5{--t:var(--accent)}",
    "@keyframes ch-entree{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
    ".ch-haut{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding-bottom:18px;margin-bottom:20px;border-bottom:1px solid var(--border)}",
    ".ch-haut .ch-ico{width:34px}.ch-haut .ch-ico svg{width:32px;height:32px}",
    ".ch-nom{flex:1 1 240px;min-width:0}",
    ".ch-sur{display:block;font-size:var(--micro);font-weight:620;letter-spacing:.8px;text-transform:uppercase;color:var(--muted);margin-bottom:3px}",
    ".ch-titre{margin:0;font-family:var(--serif);font-weight:400;font-size:clamp(22px,2.6vw,28px);line-height:1.15;letter-spacing:-.3px}",
    ".ch-cote{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}",
    ".ch-avance{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;color:var(--text-2);white-space:nowrap}",
    ".ch-jauge{width:74px;height:6px;border-radius:99px;background:var(--surface-2);overflow:hidden}",
    ".ch-jauge i{display:block;height:100%;border-radius:99px;background:var(--t);transition:width .4s cubic-bezier(.2,.7,.2,1)}",
    ".ch-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:9px 16px;font:inherit;font-size:14px;font-weight:600;",
    "color:var(--accent);background:transparent;border:1px solid var(--border-fort);border-radius:11px;cursor:pointer;transition:background .2s,border-color .2s}",
    ".ch-btn:hover{background:var(--accent-soft);border-color:var(--accent)}",

    // Le chemin : empilé par défaut, le trait descend d'une pastille à l'autre.
    ".ch-pas{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr}",
    ".ch-etape{position:relative;display:grid;grid-template-columns:34px 1fr;column-gap:14px;padding-bottom:22px}",
    ".ch-etape::before{content:'';position:absolute;left:16px;top:38px;bottom:4px;width:2px;border-radius:2px;background:var(--border)}",
    ".ch-etape:last-child::before{content:none}",
    ".ch-etape.vu::before{background:color-mix(in srgb,var(--ok) 55%,var(--border))}",
    ".ch-num{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font-size:14.5px;font-weight:700;",
    "color:var(--text);background:var(--surface);border:2px solid color-mix(in srgb,var(--t) 60%,var(--border));position:relative;z-index:1}",
    ".ch-etape.vu .ch-num{color:#fff;background:var(--ok);border-color:var(--ok)}",
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ch-etape.vu .ch-num{color:#06130c}}",
    ":root[data-theme=dark] .ch-etape.vu .ch-num{color:#06130c}",
    ".ch-num svg{width:17px;height:17px}",
    ".ch-corps{display:flex;flex-direction:column;min-width:0}",
    ".ch-cible{font-size:var(--micro);font-weight:620;letter-spacing:.8px;text-transform:uppercase;color:var(--muted);margin:1px 0 5px}",
    ".ch-etape h4{margin:0 0 6px;font-size:16.5px;font-weight:600;letter-spacing:-.2px;line-height:1.3}",
    ".ch-etape p{margin:0 0 12px;font-size:14.2px;line-height:1.55;color:var(--text-2)}",
    ".ch-actions{margin-top:auto;display:flex;flex-direction:column;align-items:flex-start;gap:4px}",
    ".ch-lien{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 16px;border-radius:11px;font-size:14px;font-weight:600;",
    "text-decoration:none;color:#fff;background:var(--accent);border:1px solid var(--accent);transition:transform .2s,box-shadow .2s}",
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ch-lien{color:#06101c}}",
    ":root[data-theme=dark] .ch-lien{color:#06101c}",
    ".ch-lien:hover{transform:translateY(-2px);box-shadow:var(--ombre-m)}",
    ".ch-lien svg{width:16px;height:16px}",
    // Une étape déjà ouverte : le bouton s'efface, la suivante prend le regard.
    ".ch-etape.vu .ch-lien{color:var(--accent);background:transparent;border-color:var(--border-fort)}",
    ".ch-etape.vu .ch-lien:hover{background:var(--accent-soft);border-color:var(--accent);box-shadow:none;transform:none}",
    ".ch-aussi{display:inline-flex;align-items:center;min-height:44px;font-size:13.5px;font-weight:550;color:var(--accent);text-decoration:underline;text-underline-offset:3px}",

    // Le chemin entièrement ouvert tient sur une ligne.
    ".ch-fini{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;background:var(--surface);border:1px solid var(--border);",
    "border-radius:var(--r-m);box-shadow:var(--ombre-s);padding:14px 18px}",
    ".ch-fini .ch-num{flex:none;color:#fff;background:var(--ok);border-color:var(--ok)}",
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ch-fini .ch-num{color:#06130c}}",
    ":root[data-theme=dark] .ch-fini .ch-num{color:#06130c}",
    ".ch-fini p{flex:1 1 260px;margin:0;font-size:15px;color:var(--text-2)}",
    ".ch-fini p b{color:var(--text);font-weight:600}",

    "@container (min-width:600px){",
    ".ch-carte{min-height:72px;gap:20px}",
    ".ch-carte:hover{padding-left:12px;padding-right:12px}",
    ".ch-phrase{font-size:27px}",
    ".ch-chemin{padding:24px 26px 8px}",
    "}",
    "@container (min-width:980px){",
    // Le titre à gauche, les phrases à droite : la question, puis les réponses.
    ".ch-choix{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:0 44px}",
    ".ch-choix .ch-tete p{max-width:30ch}",
    ".ch-chemin{padding:26px 30px 28px}",
    // Le chemin à l'horizontale : le trait relie les pastilles de gauche à droite.
    ".ch-pas{grid-template-columns:repeat(var(--n),minmax(0,1fr))}",
    ".ch-etape{display:flex;flex-direction:column;padding:0 22px 0 0}",
    ".ch-etape:last-child{padding-right:0}",
    ".ch-etape::before{left:42px;right:8px;top:16px;bottom:auto;width:auto;height:2px}",
    ".ch-num{margin-bottom:14px}",
    ".ch-corps{flex:1}",
    // Deux lignes réservées au nom de la cible et au titre : les phrases des
    // étapes commencent alors à la même hauteur d'une colonne à l'autre.
    ".ch-cible{display:flex;align-items:flex-end;min-height:2.9em;line-height:1.45}",
    ".ch-etape h4{min-height:2.6em}",
    "}",
    "@media (prefers-reduced-motion:reduce){",
    ".ch-carte,.ch-pied svg,.ch-lien,.ch-jauge i,.ch-btn{transition:none}",
    ".ch-lien:hover,.ch-carte:hover .ch-pied svg{transform:none}",
    ".ch-chemin{animation:none}",
    "}"
  ].join("");

  // ---------- L'état ----------
  // s : la situation choisie. vus : les cibles déjà ouvertes, par cible et non
  // par chemin : « Mon budget » ouvert depuis un chemin l'est aussi dans
  // l'autre, on ne le fait pas rouvrir pour une coche.
  var etat = { s: null, vus: {} };
  // Ce qui ne se garde pas d'une visite à l'autre : les cartes rouvertes pour
  // changer de situation, et un chemin terminé que l'on a redéplié.
  var choisir = false;
  var deplie = false;

  function lire() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE) || "null");
      if (d && typeof d === "object") {
        etat.s = typeof d.s === "string" ? d.s : null;
        etat.vus = d.vus && typeof d.vus === "object" ? d.vus : {};
      }
    } catch (e) { /* stockage indisponible ou valeur abîmée : on repart de rien */ }
  }

  function garder() {
    // « J'ai un problème » ne laisse pas de trace : le téléphone d'une victime
    // de violences est parfois lu par quelqu'un d'autre.
    if (etat.s === "probleme") return;
    var vus = {}, k;
    for (k in etat.vus) if (!/violences/.test(k)) vus[k] = etat.vus[k];
    try { localStorage.setItem(CLE, JSON.stringify({ s: etat.s, vus: vus })); } catch (e) { /* le choix tient le temps de la page */ }
  }

  // ---------- Les cibles ----------

  function cle(p) { return p.fiche ? "fiche/" + p.fiche : (p.panneau || p.page); }

  function ficheDe(id) {
    var f = (window.KB && window.KB.fiches) || [];
    for (var i = 0; i < f.length; i++) if (f[i].id === id) return f[i];
    return null;
  }

  function outilDe(p) {
    var fam = (window.Entete && window.Entete.familles) || [];
    for (var i = 0; i < fam.length; i++) {
      for (var j = 0; j < fam[i].items.length; j++) {
        var it = fam[i].items[j];
        if (p.panneau ? it.panneau === p.panneau : it.rubrique === p.rubrique) return it;
      }
    }
    return null;
  }

  // La cible d'une étape telle qu'elle existe vraiment : son adresse, son nom
  // et le verbe du bouton. null si elle n'existe pas, et l'étape n'est pas rendue.
  function cible(p) {
    if (p.fiche) {
      var f = ficheDe(p.fiche);
      return f ? { href: "#fiche/" + p.fiche, nom: f.titre, verbe: "Lire la fiche" } : null;
    }
    var o = outilDe(p);
    if (p.panneau) {
      if (!o || !document.getElementById("panel-" + p.panneau)) return null;
      return { href: "#" + p.panneau, nom: o.nom, verbe: "Ouvrir l'outil" };
    }
    return o ? { href: p.page, nom: o.nom, verbe: "Ouvrir la rubrique" } : null;
  }

  function pasValides(sit) {
    var r = [];
    sit.pas.forEach(function (p) {
      var c = cible(p);
      if (c) r.push({ p: p, c: c });
    });
    return r;
  }

  function situation(id) {
    for (var i = 0; i < SITUATIONS.length; i++) if (SITUATIONS[i].id === id) return SITUATIONS[i];
    return null;
  }

  function faits(pas) {
    var n = 0;
    pas.forEach(function (x) { if (etat.vus[cle(x.p)]) n++; });
    return n;
  }

  // ---------- Le rendu ----------

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function span(cls, html) {
    var s = el("span", cls);
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = html;
    return s;
  }

  function mots(n) { return n + (n > 1 ? " étapes" : " étape"); }

  function carte(sit) {
    var pas = pasValides(sit);
    var b = el("button", "ch-carte");
    b.type = "button";
    b.setAttribute("data-chemin", sit.id);
    b.setAttribute("aria-pressed", String(etat.s === sit.id));
    b.appendChild(span("ch-ico", svg(sit.icone)));
    b.appendChild(el("span", "ch-phrase", sit.phrase));
    var pied = el("span", "ch-pied");
    var n = faits(pas);
    pied.appendChild(el("span", null, n ? n + " sur " + pas.length + (n > 1 ? " ouvertes" : " ouverte") : mots(pas.length)));
    pied.insertAdjacentHTML("beforeend", FLECHE);
    b.appendChild(pied);
    b.addEventListener("click", function () {
      etat.s = sit.id; choisir = false; deplie = true;
      garder();
      rendre("titre");
    });
    return b;
  }

  function bouton(texte, ouvert, quoi) {
    var b = el("button", "ch-btn", texte);
    b.type = "button";
    b.setAttribute("aria-expanded", String(ouvert));
    b.addEventListener("click", quoi);
    return b;
  }

  function changer() { choisir = true; rendre("carte"); }

  function etape(x, i) {
    var vu = !!etat.vus[cle(x.p)];
    var li = el("li", "ch-etape" + (vu ? " vu" : ""));
    var num = span("ch-num", vu ? COCHE : String(i + 1));
    li.appendChild(num);
    var c = el("div", "ch-corps");
    c.appendChild(el("span", "ch-cible", x.c.nom));
    var h = el("h4");
    // Le numéro et l'état se disent, ils ne sont pas seulement dessinés.
    h.appendChild(el("span", "sr-only", "Étape " + (i + 1) + (vu ? ", déjà ouverte : " : " : ")));
    h.appendChild(document.createTextNode(x.p.titre));
    c.appendChild(h);
    c.appendChild(el("p", null, x.p.texte));
    var act = el("div", "ch-actions");
    var a = el("a", "ch-lien");
    a.href = x.c.href;
    a.setAttribute("aria-label", x.c.verbe + " : " + x.c.nom);
    a.appendChild(document.createTextNode(vu ? "Rouvrir" : x.c.verbe));
    a.insertAdjacentHTML("beforeend", FLECHE);
    // La coche se pose au clic : c'est le seul moment où l'on sait que
    // l'étape a été ouverte depuis ce chemin.
    a.addEventListener("click", function () {
      etat.vus[cle(x.p)] = 1;
      garder();
      rendre();
    });
    // Le second lien passe au-dessus du bouton : les boutons restent alignés
    // en pied de colonne, et c'est eux que l'on cherche du regard.
    if (x.p.aussi) {
      var c2 = cible(x.p.aussi);
      if (c2) {
        var a2 = el("a", "ch-aussi", "Voir aussi la fiche : " + c2.nom);
        a2.href = c2.href;
        act.appendChild(a2);
      }
    }
    act.appendChild(a);
    c.appendChild(act);
    li.appendChild(c);
    return li;
  }

  function rendre(focus) {
    var z = document.getElementById(ZONE);
    if (!z) return;
    var sit = situation(etat.s);
    var pas = sit ? pasValides(sit) : [];
    if (sit && !pas.length) sit = null;
    var n = faits(pas);
    var fini = sit && n === pas.length;
    var rang = sit ? SITUATIONS.indexOf(sit) + 1 : 0;

    z.innerHTML = "";
    var bloc = el("section", "ch");
    bloc.setAttribute("aria-labelledby", "ch-h");

    // Chemin entièrement ouvert : une ligne, pour rendre la place aux outils.
    if (fini && !deplie && !choisir) {
      var l = el("div", "ch-fini");
      l.appendChild(span("ch-num", COCHE));
      var p = el("p");
      p.id = "ch-h";
      p.appendChild(el("span", "sr-only", "Par où commencer : "));
      p.appendChild(el("b", null, "Chemin parcouru. "));
      p.appendChild(document.createTextNode("« " + sit.phrase + " », " + n + " étapes sur " + pas.length + "."));
      l.appendChild(p);
      var revoir = bouton("Revoir les étapes", false, function () { deplie = true; rendre("titre"); });
      revoir.setAttribute("data-ch", "revoir");
      l.appendChild(revoir);
      var autre = bouton("Changer de situation", false, changer);
      autre.setAttribute("data-ch", "changer");
      l.appendChild(autre);
      bloc.appendChild(l);
      z.appendChild(bloc);
      return;
    }

    var tete = el("div", "ch-tete");
    var h2 = el("h2", null, "Par où commencer ?");
    h2.id = "ch-h";
    tete.appendChild(h2);
    var montrerCartes = !sit || choisir;
    if (montrerCartes) {
      tete.appendChild(el("p", null, "Choisissez la phrase qui vous ressemble : quelques étapes suivent, dans l'ordre."));
    }
    bloc.appendChild(tete);

    if (montrerCartes) {
      // Un bloc de plus autour du titre et des phrases : une requête de
      // conteneur ne peut pas mettre en page le conteneur lui-même.
      var choix = el("div", "ch-choix");
      choix.appendChild(tete);
      bloc.appendChild(choix);
      var g = el("div", "ch-cartes");
      g.id = "ch-cartes";
      AFFICHEES.map(situation).forEach(function (s) { if (s && pasValides(s).length) g.appendChild(carte(s)); });
      choix.appendChild(g);
    } else {
      var ch = el("div", "ch-chemin t" + rang);
      var haut = el("div", "ch-haut");
      haut.appendChild(span("ch-ico", svg(sit.icone)));
      var nom = el("div", "ch-nom");
      nom.appendChild(el("span", "ch-sur", "Votre chemin, en " + mots(pas.length)));
      var h3 = el("h3", "ch-titre", sit.phrase);
      h3.id = "ch-titre";
      h3.tabIndex = -1;
      nom.appendChild(h3);
      haut.appendChild(nom);
      var cote = el("div", "ch-cote");
      var av = el("div", "ch-avance");
      av.appendChild(el("span", null, n + " sur " + pas.length));
      av.firstChild.setAttribute("aria-label", n + " sur " + pas.length + (n > 1 ? " étapes ouvertes" : " étape ouverte"));
      var j = el("span", "ch-jauge");
      j.setAttribute("aria-hidden", "true");
      var ji = el("i");
      ji.style.width = Math.round(100 * n / pas.length) + "%";
      j.appendChild(ji);
      av.appendChild(j);
      cote.appendChild(av);
      var bc = bouton("Changer de situation", false, changer);
      bc.setAttribute("data-ch", "changer");
      cote.appendChild(bc);
      haut.appendChild(cote);
      ch.appendChild(haut);

      var ol = el("ol", "ch-pas");
      ol.style.setProperty("--n", pas.length);
      pas.forEach(function (x, i) { ol.appendChild(etape(x, i)); });
      ch.appendChild(ol);
      bloc.appendChild(ch);
    }
    z.appendChild(bloc);

    // Le clavier et le lecteur d'écran suivent ce qui vient de s'ouvrir.
    if (focus === "titre") {
      var t = document.getElementById("ch-titre");
      if (t) t.focus();
    } else if (focus === "carte") {
      var c = z.querySelector('.ch-carte[aria-pressed="true"]') || z.querySelector(".ch-carte");
      if (c) c.focus();
    }
  }

  // ---------- L'adresse ----------
  // #accueil/chemin/2 ouvre directement le deuxième chemin : un lien que l'on
  // peut envoyer à quelqu'un qui cherche où habiter. ui.js ouvre l'accueil et
  // remonte en haut de page ; le défilement vers le bloc vient donc après lui.
  function depuisAdresse() {
    var m = /^#accueil\/chemin\/(\d+)$/.exec(window.location.hash || "");
    if (!m) return false;
    var sit = SITUATIONS[parseInt(m[1], 10) - 1];
    if (!sit) return false;
    etat.s = sit.id; choisir = false; deplie = true;
    garder();
    rendre();
    window.setTimeout(function () {
      var t = document.getElementById("ch-titre");
      if (!t) return;
      var doux = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      t.scrollIntoView({ block: "center", behavior: doux ? "smooth" : "auto" });
      t.focus({ preventScroll: true });
    }, 120);
    return true;
  }

  // ---------- Le démarrage ----------

  var st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  lire();
  if (!depuisAdresse()) rendre();
  window.addEventListener("hashchange", depuisAdresse);

  // Au retour sur l'accueil, le bloc se redessine : un chemin terminé pendant
  // la visite se replie, et les coches posées ailleurs se voient. ui.js change
  // de panneau sans toujours changer l'adresse (pushState), d'où l'écoute de
  // l'attribut plutôt que celle de l'ancre.
  var panneau = document.getElementById("panel-accueil");
  if (panneau && window.MutationObserver) {
    var cache = panneau.hidden;
    new MutationObserver(function () {
      if (cache && !panneau.hidden) { deplie = false; choisir = false; lire(); rendre(); }
      cache = panneau.hidden;
    }).observe(panneau, { attributes: true, attributeFilter: ["hidden"] });
  }
})();
