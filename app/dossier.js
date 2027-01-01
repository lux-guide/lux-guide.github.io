// Onglet « Mon dossier » : tout ce que le visiteur a saisi sur le site, sur une
// seule page, à télécharger dans un fichier, à reprendre depuis ce fichier, à
// imprimer.
//
// Tout ce qui se saisit ici (profil, parcours coché, budget, critères,
// adresses) vit dans la mémoire locale du navigateur. Changer d'appareil ou
// vider le cache faisait tout perdre, et rien ne montrait l'ensemble d'un seul
// regard. Cette page le montre, en phrases, et en fait un fichier que l'on
// garde.
//
// Module autonome, comme budget.js et donnees.js : style injecté, panneau
// écrit au premier affichage, puis relu à chaque ouverture, parce que les
// autres outils ont pu écrire entre-temps.
//
// Cinq règles tiennent ce fichier :
//   1. La liste de ce qui est enregistré n'est pas réécrite ici. C'est celle
//      des paramètres, onglet « Mes données » (STOCKAGE dans ui.js, lue par
//      window.UI.stockage). Une clé ajoutée là-bas entre dans le fichier, une
//      clé absente n'y entre jamais : les deux écrans ne peuvent pas diverger.
//   2. Rien n'est inventé ni estimé. Une carte écrit ce qui est enregistré, et
//      une carte vide dit ce qu'elle contiendrait. Le seul chiffre calculé est
//      le reste à vivre, et il ne l'est pas ici : c'est Mon budget qui le rend
//      (window.BUDGET.calculer, dans app/budget.js). Les deux écrans donnent
//      donc le même chiffre, et tant que l'outil n'est pas là, la carte
//      n'écrit que les saisies.
//   3. Rien ne quitte le navigateur. Le fichier est fabriqué sur place (Blob),
//      il est relu sur place (FileReader). Ce module ne fait aucun appel
//      réseau pour exporter ni pour importer.
//   4. Un fichier importé est un texte venu d'ailleurs. Il est vérifié avant
//      tout (taille, format, version, clés connues, forme de chaque valeur),
//      rien n'est écrit avant que le visiteur ait vu ce qui serait remplacé,
//      et aucun texte du fichier n'est jamais posé dans la page comme du HTML :
//      tout passe par textContent.
//   5. Aucun secret dans le fichier. Le site n'enregistre ni mot de passe ni
//      clé d'accès ; si une clé au nom de secret entrait un jour dans la liste,
//      elle resterait hors du fichier (SECRET, plus bas).

(function () {
  "use strict";

  var PANEL = "panel-dossier";
  var TITRE = "Mon dossier";
  var FORMAT = "vivre-au-luxembourg.dossier";
  var VERSION = 1;
  // Un dossier réel pèse quelques dizaines de Ko. Au-delà d'un Mo, ce n'est
  // pas un dossier : le fichier est refusé sans être lu.
  var LIMITE = 1048576;
  // Le compte rendu d'un import survit au rechargement de la page dans la
  // mémoire de session : il ne fait pas partie des données du visiteur.
  var RAPPORT = "luxguide.dossier.rapport";
  // Un segment de nom qui désigne un secret : jamais dans le fichier.
  var SECRET = /(^|\.)(api|apikey|cle|clef|key|token|jeton|secret|motdepasse|password|auth)(\.|$)/i;

  // La forme attendue de chaque valeur : un objet JSON, une liste JSON, un
  // mot parmi quelques-uns, ou un entier. Une clé de la liste des paramètres
  // qui n'est pas ici (ajoutée plus tard) est acceptée comme un texte, et
  // comme du JSON valide si elle en a l'allure.
  var TYPES = {
    "luxguide.chat.v1": "objet",
    "luxguide.parcours.v1": "objet",
    "luxguide.carte.v1": "objet",
    "luxguide.surmesure.v1": "objet",
    "luxguide.kb.v1": "objet",
    "luxguide.params.v1": "objet",
    "luxguide.simulateur.v1": "objet",
    "luxguide.trouver.v1": "objet",
    "luxguide.budget.v1": "objet",
    "luxguide.portrait.v1": "objet",
    "luxguide.chemin.v1": "objet",
    "luxguide.palette.v1": "liste",
    "luxguide.selection.v1": "liste",
    "luxguide.theme.v1": ["systeme", "clair", "sombre"],
    "luxguide.rail.v1": ["0", "1"],
    "luxguide.tout.v1": ["0", "1"],
    "luxguide.rail.largeur.v1": "entier",
    // Un texte libre, tapé par le visiteur : jamais lu comme du JSON.
    "luxguide.lignes.dst": "texte",
    "luxguide.jeux.age": ["tout", "bebe", "petit", "moyen", "grand"],
    "luxguide.emprunt.etape.v1": ["emprunteurs", "revenus", "projet", "resultat"],
    "luxguide.acte.v1": "objet"
  };

  // Les libellés des critères de « Trouver ma commune ». trouver.js ne les
  // expose pas : ils sont repris ici pour écrire les critères en clair. Un
  // identifiant inconnu s'affiche tel quel plutôt que sous un nom deviné.
  var PROJETS = { louer: "Louer un appartement", appt: "Acheter un appartement", maison: "Acheter une maison" };
  var CRITERES = {
    cout: "un logement moins cher", travail: "près de mon lieu de travail", classes: "des classes peu chargées",
    enfants: "beaucoup de familles avec enfants", calme: "au calme, peu dense", ville: "en ville, dense et animé",
    international: "un voisinage international", maisons: "des maisons plutôt que des immeubles", emploi: "peu de chômage"
  };
  var POIDS = ["Sans importance", "Un plus", "Important", "Essentiel"];
  // Les âges de « Où jouer avec les enfants ». jeux.js ne les expose pas : ils
  // sont repris ici pour écrire le choix en clair, comme les critères.
  var AGES = { tout: "tous les âges", bebe: "moins de 3 ans", petit: "3 à 6 ans", moyen: "7 à 10 ans", grand: "11 ans et plus" };
  // Les champs du simulateur que la carte écrit, dans cet ordre. Leur libellé
  // est lu dans la page, sur l'étiquette du champ.
  var CHAMPS_SIM = [["s-brut", "eur"], ["s-brut2", "eur"], ["s-classe", "choix"], ["s-mois", "choix"],
                    ["e-net1", "eur"], ["e-net2", "eur"], ["e-apport", "eur"]];

  var demarre = false;
  // Le fichier examiné, en attente du choix du visiteur. Rien n'est écrit
  // tant qu'il est là.
  var attente = null;

  // ---------- Outils ----------

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined && txt !== null) e.textContent = String(txt);
    return e;
  }

  function eur(n) {
    return Number(n).toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " €";
  }

  function pluriel(n, un, plusieurs) { return n + " " + (n > 1 ? plusieurs : un); }

  // Un texte venu du stockage ou d'un fichier, raccourci pour tenir sur une ligne.
  function court(s, n) {
    var t = String(s);
    return t.length > n ? t.slice(0, n - 1) + "…" : t;
  }

  function objet(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function texte(v) { return typeof v === "string"; }
  function nombreFini(v) { return typeof v === "number" && isFinite(v); }
  // Le même test que budget.js : vide et zéro ne sont pas la même chose.
  function saisi(v) { return v !== "" && v !== null && v !== undefined && !isNaN(Number(v)) && Number(v) >= 0; }
  function nombre(v) { return saisi(v) ? Number(v) : 0; }

  function lireBrut(cle) {
    try { return localStorage.getItem(cle); } catch (e) { return null; }
  }

  // La valeur lue comme du JSON, ou undefined si elle n'en est pas.
  function json(brut) {
    if (brut === null || brut === undefined) return undefined;
    try { return JSON.parse(brut); } catch (e) { return undefined; }
  }

  function lire(cle) { return json(lireBrut(cle)); }

  // La liste des paramètres, moins ce qui porte un nom de secret.
  function inventaire() {
    var liste = window.UI && typeof window.UI.stockage === "function" ? window.UI.stockage() : [];
    var gardees = [], exclues = [];
    liste.forEach(function (s) {
      if (!s || !texte(s[0]) || s[0].indexOf("luxguide.") !== 0) return;
      (SECRET.test(s[0]) ? exclues : gardees).push([s[0], String(s[1] || s[0])]);
    });
    return { gardees: gardees, exclues: exclues };
  }

  function descriptionDe(cle) {
    var l = inventaire().gardees;
    for (var i = 0; i < l.length; i++) if (l[i][0] === cle) return l[i][1];
    return cle;
  }

  // Rien d'enregistré, ou une valeur qui ne contient rien : « compléter ce qui
  // est vide ici » peut l'écrire sans rien faire perdre.
  function vide(brut) {
    return brut === null || brut === "" || brut === "{}" || brut === "[]" || brut === "null";
  }

  function outilDe(panneau) {
    var fam = (window.Entete && window.Entete.familles) || [];
    for (var i = 0; i < fam.length; i++) {
      for (var j = 0; j < fam[i].items.length; j++) if (fam[i].items[j].panneau === panneau) return fam[i].items[j];
    }
    return null;
  }

  function ficheDe(id) {
    var f = (window.KB && window.KB.fiches) || [];
    for (var i = 0; i < f.length; i++) if (f[i].id === id) return f[i];
    return null;
  }

  // ---------- Ce que contient une valeur, en une ligne ----------
  //
  // Sert à l'aperçu d'un import : la même fonction décrit ce que contient le
  // fichier et ce que contient le navigateur, les deux lignes se comparent.
  // Elle rend toujours un texte, jamais du HTML.

  function nomsDe(liste, champ, max) {
    var noms = [];
    (Array.isArray(liste) ? liste : []).forEach(function (x) {
      var n = texte(x) ? x : (objet(x) && texte(x[champ]) ? x[champ] : null);
      if (n) noms.push(court(n, 40));
    });
    var vus = noms.slice(0, max).join(", ");
    return noms.length > max ? vus + " et " + (noms.length - max) + " de plus" : vus;
  }

  function enUneLigne(cle, brut) {
    if (brut === null || brut === undefined) return "rien";
    var v = json(brut), t = TYPES[cle];
    if (cle === "luxguide.theme.v1") return "thème " + (brut === "systeme" ? "du système" : brut);
    if (cle === "luxguide.rail.v1") return brut === "1" ? "questions ouvertes en panneau" : "panneau fermé";
    if (cle === "luxguide.tout.v1") return brut === "1" ? "tout le contenu affiché, sans filtrage" : "contenu filtré selon le profil";
    if (cle === "luxguide.rail.largeur.v1") return brut + " pixels";
    if (t === "objet" && !objet(v)) return "une valeur illisible";
    if (t === "liste" && !Array.isArray(v)) return "une valeur illisible";
    if (cle === "luxguide.chat.v1") {
      var np = objet(v.profil) ? Object.keys(v.profil).length : 0, nh = Array.isArray(v.historique) ? v.historique.length : 0;
      return (np ? "profil : " + profilEnClair(v.profil) : "profil non renseigné") + " ; " +
        (nh ? pluriel(nh, "message", "messages") + " dans la conversation" : "aucune conversation");
    }
    if (cle === "luxguide.parcours.v1") {
      var nc = Object.keys(v).length;
      return nc ? pluriel(nc, "étape cochée", "étapes cochées") : "aucune étape cochée";
    }
    if (cle === "luxguide.carte.v1") {
      var na = Array.isArray(v.adresses) ? v.adresses.length : 0;
      return (na ? pluriel(na, "adresse", "adresses") + " : " + nomsDe(v.adresses, "nom", 3) : "aucune adresse") +
        (objet(v.repere) && texte(v.repere.nom) ? " ; repère : " + court(v.repere.nom, 40) : "");
    }
    if (cle === "luxguide.surmesure.v1") {
      var nl = Array.isArray(v.lignes) ? v.lignes.length : 0;
      return nl ? pluriel(nl, "ligne", "lignes") + " dans le tableau" : "tableau vide";
    }
    if (cle === "luxguide.kb.v1") return Array.isArray(v.fiches) ? pluriel(v.fiches.length, "fiche", "fiches") : "aucune fiche";
    if (cle === "luxguide.params.v1") return pluriel(Object.keys(v).length, "paramètre", "paramètres");
    if (cle === "luxguide.simulateur.v1") {
      var parts = [];
      if (nombre(v["s-brut"]) > 0) parts.push("brut annuel " + eur(v["s-brut"]));
      if (nombre(v["e-net1"]) > 0) parts.push("net mensuel " + eur(v["e-net1"]));
      return parts.length ? parts.join(", ") : pluriel(Object.keys(v).length, "champ", "champs");
    }
    if (cle === "luxguide.trouver.v1") {
      var actifs = 0;
      if (objet(v.poids)) Object.keys(v.poids).forEach(function (k) { if (v.poids[k] > 0) actifs++; });
      return (PROJETS[v.projet] || "projet non précisé") + (v.budget > 0 ? ", " + eur(v.budget) + " au plus" : "") +
        ", " + pluriel(actifs, "critère retenu", "critères retenus");
    }
    if (cle === "luxguide.budget.v1") {
      var b = [];
      if (nombre(v.brut1) > 0) b.push("brut " + eur(v.brut1) + " par mois");
      if (texte(v.commune)) b.push(court(v.commune, 40));
      if (saisi(v.loyer)) b.push("loyer " + eur(v.loyer));
      return b.length ? b.join(", ") : "aucun montant";
    }
    if (cle === "luxguide.portrait.v1") return texte(v.commune) && v.commune ? "commune : " + court(v.commune, 40) : "aucune commune choisie";
    if (cle === "luxguide.chemin.v1") {
      var nv = objet(v.vus) ? Object.keys(v.vus).length : 0;
      return (texte(v.s) ? "une situation choisie" : "aucune situation choisie") + ", " + pluriel(nv, "étape ouverte", "étapes ouvertes");
    }
    if (cle === "luxguide.palette.v1") return pluriel(v.length, "résultat récent", "résultats récents");
    if (cle === "luxguide.lignes.dst") return "« " + court(brut, 60) + " »";
    if (cle === "luxguide.jeux.age") return AGES[brut] || "un âge choisi";
    if (cle === "luxguide.emprunt.etape.v1") return "étape « " + (titreEtape(brut) || court(brut, 30)) + " »";
    if (cle === "luxguide.acte.v1") {
      var ca = compteActe(v);
      return pluriel(ca.champs, "champ rempli", "champs remplis") + ", " + pluriel(ca.pieces, "pièce cochée", "pièces cochées");
    }
    if (cle === "luxguide.selection.v1") return v.length ? pluriel(v.length, "commune", "communes") + " : " + nomsDe(v, "nom", 5) : "aucune commune";
    return pluriel(String(brut).length, "caractère", "caractères");
  }

  function profilEnClair(p) {
    if (!objet(p)) return "profil non renseigné";
    // Seules des valeurs texte : decrireProfil() les met en minuscules.
    var propre = {};
    Object.keys(p).forEach(function (k) { if (texte(p[k])) propre[k] = court(p[k], 40); });
    return window.CHAT && window.CHAT.decrireProfil ? window.CHAT.decrireProfil(propre) : pluriel(Object.keys(propre).length, "réponse", "réponses");
  }

  // Le titre d'une étape de la capacité d'emprunt, lu dans la page, là où
  // le simulateur l'écrit.
  function titreEtape(id) {
    var etapes = document.querySelectorAll(".emp-etape");
    for (var i = 0; i < etapes.length; i++) {
      if (etapes[i].getAttribute("data-etape") === id) return etapes[i].getAttribute("data-titre");
    }
    return null;
  }

  // L'acte de vente de la page d'immatriculation : des champs de texte et des
  // cases de pièces remises.
  function compteActe(v) {
    var c = { champs: 0, pieces: 0 };
    if (objet(v)) Object.keys(v).forEach(function (k) {
      if (v[k] === true) c.pieces++;
      else if (texte(v[k]) && v[k]) c.champs++;
    });
    return c;
  }

  // ---------- Le budget : les saisies, et le calcul de l'outil ----------
  //
  // Le reste à vivre n'est pas refait ici. app/budget.js expose son calcul
  // (window.BUDGET.calculer) : la carte lui remet le budget enregistré et
  // écrit ce qu'il rend, le même objet que celui que le panneau affiche. Ce
  // qui suit ne fait que relire les saisies, pour les écrire en clair quand
  // l'outil n'est pas encore chargé : aucune addition, aucun taux.

  function saisiesBudget(s) {
    var e = { brut1: "", brut2: "", classe: "classe1", mois: 12, mono: false, commune: "Luxembourg",
              logement: "louer", loyer: "", enfants: 0, revenus: "", lignes: 0 };
    ["brut1", "brut2", "loyer", "revenus"].forEach(function (k) { if (saisi(s[k])) e[k] = String(s[k]); });
    if (s.classe === "classe1a" || s.classe === "classe2") e.classe = s.classe;
    if (s.mois === 13) e.mois = 13;
    e.mono = !!s.mono;
    if (texte(s.commune)) e.commune = s.commune;
    if (s.logement === "loge") e.logement = "loge";
    if (s.enfants > 0) e.enfants = Math.min(12, Math.floor(Number(s.enfants)) || 0);
    if (objet(s.lignes)) Object.keys(s.lignes).forEach(function (k) { if (saisi(s.lignes[k])) e.lignes++; });
    return e;
  }

  // ---------- Les cartes du résumé ----------

  function ligne(dl, terme, valeur) {
    var d = el("div");
    d.appendChild(el("dt", null, terme));
    var dd = el("dd", null, valeur);
    d.appendChild(dd);
    dl.appendChild(d);
    return dd;
  }

  // Une carte : un titre, un corps, et le lien vers l'outil. « vide » : la
  // carte dit ce qu'elle contiendrait, en pointillé.
  function carte(id, titre, corps, outil, estVide) {
    var c = el("article", "ds-carte" + (estVide ? " ds-vide" : ""));
    c.setAttribute("data-zone", id);
    c.appendChild(el("h3", null, titre));
    if (estVide) c.appendChild(el("p", "ds-rien", "Rien pour le moment."));
    corps.forEach(function (n) { if (n) c.appendChild(n); });
    if (outil) {
      var pied = el("p", "ds-pied");
      var a = el("a", "ds-outil", outil[1]);
      a.href = outil[0];
      pied.appendChild(a);
      c.appendChild(pied);
    }
    return c;
  }

  function p(txt, cls) { return el("p", cls || null, txt); }

  function carteParcours() {
    var coches = lire("luxguide.parcours.v1");
    if (!objet(coches)) coches = {};
    var tl = (window.KB && window.KB.timeline) || [];
    var filtre = window.UI && typeof window.UI.etapeConcernee === "function" ? window.UI.etapeConcernee : null;
    var total = 0, faites = 0, suivante = null;
    tl.forEach(function (ph, pi) {
      (ph.items || []).forEach(function (item, ii) {
        if (filtre && !filtre(item)) return;
        total++;
        if (coches[pi + ":" + ii]) faites++;
        else if (!suivante) suivante = { phase: ph.phase, t: typeof item === "string" ? item : item.t };
      });
    });
    var outil = ["#parcours", faites ? "Reprendre le parcours" : "Ouvrir le parcours"];
    if (!faites) {
      return carte("parcours", "Mon parcours d'installation",
        [p("Les étapes du parcours que vous cochez, et la prochaine à faire. Le parcours en compte " + total + ".")], outil, true);
    }
    var corps = [p(faites + " sur " + total, "ds-chiffre"),
                 p((faites > 1 ? "étapes cochées" : "étape cochée") + " parmi celles du parcours" +
                   (profilConnu() ? " qui concernent votre profil." : " complet."), "ds-sous")];
    if (suivante) {
      var s = el("p");
      s.appendChild(el("b", null, "Prochaine étape, " + String(suivante.phase).toLowerCase() + " : "));
      s.appendChild(document.createTextNode(suivante.t));
      corps.push(s);
    } else corps.push(p("Toutes les étapes sont cochées."));
    return carte("parcours", "Mon parcours d'installation", corps, outil, false);
  }

  function profilConnu() {
    var c = lire("luxguide.chat.v1");
    return objet(c) && objet(c.profil) && Object.keys(c.profil).length > 0;
  }

  function carteProfil() {
    var c = lire("luxguide.chat.v1");
    var profil = objet(c) && objet(c.profil) ? c.profil : {};
    var champs = window.CHAT && window.CHAT.champs ? window.CHAT.champs() : [];
    var dl = el("dl", "ds-dl"), n = 0;
    champs.forEach(function (ch) {
      var v = profil[ch.cle];
      if (!texte(v) || !v) return;
      n++;
      ligne(dl, ch.question, window.CHAT.afficher ? window.CHAT.afficher(court(v, 60)) : court(v, 60));
    });
    var nh = objet(c) && Array.isArray(c.historique) ? c.historique.length : 0;
    // Sans réponse gardée, rien n'envoie vers le chatbot tant qu'il est caché de la barre.
    var outil = n || document.querySelector(".tab-assistant") ? ["#assistant", n ? "Revoir mes réponses" : "Répondre aux questions"] : null;
    if (!n && !nh) {
      return carte("profil", "Mon profil",
        [p("Vos réponses aux questions sur votre situation : seul ou en famille, statut, location ou achat, véhicule, où vous en êtes, pays de départ. Le parcours et les fiches se filtrent d'après elles.")], outil, true);
    }
    var corps = [];
    if (n) corps.push(dl); else corps.push(p("Aucune réponse aux questions de profil pour le moment."));
    corps.push(p(nh ? "Vos questions posées au guide sont gardées aussi : " + pluriel(nh, "message", "messages") + "."
      : "Aucune conversation enregistrée.", "ds-sous"));
    return carte("profil", "Mon profil, tel que le guide le connaît", corps, outil, false);
  }

  // La phrase de la situation n'est écrite que dans chemins.js, qui ne
  // l'expose pas : elle est relue là où l'accueil l'affiche. Introuvable, la
  // carte dit seulement qu'une situation est choisie.
  function phraseSituation(id) {
    var z = document.getElementById("accueil-chemins");
    if (!z || !id) return null;
    var cartes = z.querySelectorAll(".ch-carte");
    for (var i = 0; i < cartes.length; i++) {
      if (cartes[i].getAttribute("data-chemin") === id) {
        var ph = cartes[i].querySelector(".ch-phrase");
        if (ph) return ph.textContent;
      }
    }
    var t = z.querySelector("#ch-titre");
    if (t) return t.textContent;
    var fini = z.querySelector(".ch-fini p");
    var m = fini ? /«\s*(.+?)\s*»/.exec(fini.textContent) : null;
    return m ? m[1] : null;
  }

  function carteChemin() {
    var c = lire("luxguide.chemin.v1");
    var s = objet(c) && texte(c.s) ? c.s : null;
    var vus = objet(c) && objet(c.vus) ? Object.keys(c.vus) : [];
    var outil = ["#accueil", s ? "Revoir mon chemin sur l'accueil" : "Choisir ma situation sur l'accueil"];
    if (!s && !vus.length) {
      return carte("chemin", "Par où commencer",
        [p("La situation que vous choisissez sur l'accueil, parmi quatre, et les étapes de son chemin que vous avez déjà ouvertes.")], outil, true);
    }
    var corps = [], phrase = phraseSituation(s);
    if (phrase) {
      var q = el("p");
      q.appendChild(el("b", null, "Ma situation : "));
      q.appendChild(document.createTextNode("« " + phrase + " »."));
      corps.push(q);
    } else corps.push(p(s ? "Une situation est choisie sur l'accueil." : "Aucune situation choisie."));
    if (vus.length) {
      corps.push(p(pluriel(vus.length, "étape déjà ouverte", "étapes déjà ouvertes") + " :", "ds-sous"));
      var ul = el("ul", "ds-liste");
      vus.slice(0, 12).forEach(function (k) {
        var nom = null;
        if (k.indexOf("fiche/") === 0) { var f = ficheDe(k.slice(6)); nom = f ? "la fiche « " + f.titre + " »" : null; }
        else {
          var o = outilDe(k);
          if (!o) {
            // Une rubrique dans sa propre page (prevoyance/) : son nom est dans le menu.
            var fam = (window.Entete && window.Entete.familles) || [];
            fam.forEach(function (g) { g.items.forEach(function (it) { if (it.page === k) o = it; }); });
          }
          nom = o ? o.nom : null;
        }
        ul.appendChild(el("li", null, nom || court(k, 40)));
      });
      corps.push(ul);
    } else corps.push(p("Aucune étape ouverte depuis ce chemin pour le moment.", "ds-sous"));
    return carte("chemin", "Par où commencer", corps, outil, false);
  }

  function carteBudget() {
    var s = lire("luxguide.budget.v1");
    var outil = ["#budget", "Voir le calcul"];
    var e = objet(s) ? saisiesBudget(s) : null;
    var rien = !e || (!(nombre(e.brut1) > 0) && !(nombre(e.brut2) > 0) && !saisi(e.loyer) && !e.lignes);
    if (rien) {
      return carte("budget", "Mon budget",
        [p("Votre salaire brut, la commune, le loyer retenu et vos dépenses du mois, avec le reste à vivre qui en sort.")],
        ["#budget", "Ouvrir Mon budget"], true);
    }
    // Quatre cas. « fait » : l'outil a rendu son calcul. « attente » : il lui
    // manque encore son module ou la base des communes, la carte se réécrira.
    // « sans » : pas de salaire, l'outil n'affiche lui-même aucun reste.
    // « echec » : l'outil n'a pas pu calculer. Hors de « fait », aucun chiffre
    // calculé n'est écrit : jamais un autre nombre que celui de l'outil.
    var B = window.BUDGET, r = null, cas;
    if (!B || typeof B.calculer !== "function") { cas = budgetAbandonne ? "echec" : "attente"; attendreBudget(); }
    else if (!B.pret()) { cas = budgetAbandonne ? "echec" : "attente"; attendreBudget(); }
    else {
      try { r = B.calculer(s); } catch (err) { r = null; }
      cas = !r ? "echec" : r.salaire && isFinite(r.reste) ? "fait" : r.salaire ? "echec" : "sans";
    }
    var corps = [];
    if (cas === "fait") {
      var pr = p(eur(r.reste), "ds-chiffre" + (r.reste < 0 ? " neg" : ""));
      pr.id = "ds-reste";
      pr.setAttribute("data-v", r.reste.toFixed(2));
      corps.push(pr);
      corps.push(p((r.origineLoyer === "manque" ? "de reste avant loyer" : "de reste à vivre") +
        " par mois : c'est le chiffre de Mon budget, calculé à l'instant par l'outil lui-même, avec les règles de " + r.annee + ".", "ds-sous"));
    } else if (cas === "attente") {
      corps.push(p("Reste à vivre : calcul en cours…", "ds-sous ds-attente"));
    }
    var dl = el("dl", "ds-dl");
    var mois = e.mois === 13 ? "13 mois" : "12 mois";
    if (nombre(e.brut1) > 0) ligne(dl, "Salaire brut", eur(e.brut1) + " par mois, sur " + mois);
    if (nombre(e.brut2) > 0) ligne(dl, "Brut du conjoint", eur(e.brut2) + " par mois");
    ligne(dl, "Classe d'impôt", e.classe.replace("classe", "classe ") + (e.mono ? ", parent seul" : ""));
    if (cas === "fait") {
      var dn = ligne(dl, r.deux ? "Net du ménage" : "Net sur la paie", eur(r.net) + " par mois");
      dn.id = "ds-net";
      dn.setAttribute("data-v", r.net.toFixed(2));
      ligne(dl, "Commune", court(r.commune, 60));
      var dy = ligne(dl, "Loyer retenu", r.origineLoyer === "saisi" ? eur(r.loyer) + ", votre saisie"
        : r.origineLoyer === "annonce" ? eur(r.loyer) + ", loyer moyen annoncé de la commune"
        : r.origineLoyer === "vide" ? "aucun, logé sans loyer" : "aucun : pas de loyer publié pour cette commune");
      dy.id = "ds-loyer";
      dy.setAttribute("data-v", r.loyer.toFixed(2));
      dy.setAttribute("data-origine", r.origineLoyer);
      if (r.allocations > 0) ligne(dl, "Allocations familiales", eur(r.allocations) + ", " + pluriel(r.enfants, "enfant", "enfants"));
      r.revenus.forEach(function (x) { if (x.cle === "revenus") ligne(dl, "Autres revenus nets", eur(x.v)); });
      var dd = ligne(dl, "Dépenses comptées", r.postes.length ? eur(r.depenses) + ", sur " + pluriel(r.postes.length, "ligne", "lignes") : "aucune");
      dd.id = "ds-depenses";
      dd.setAttribute("data-v", r.depenses.toFixed(2));
      dd.setAttribute("data-n", String(r.postes.length));
    } else {
      ligne(dl, "Commune", court(e.commune, 60));
      ligne(dl, "Loyer saisi", saisi(e.loyer) ? eur(e.loyer) : "aucun");
      if (e.enfants > 0) ligne(dl, "Enfants", String(e.enfants));
      if (nombre(e.revenus) > 0) ligne(dl, "Autres revenus nets", eur(e.revenus));
      ligne(dl, "Dépenses saisies", pluriel(e.lignes, "ligne", "lignes"));
    }
    corps.push(dl);
    if (cas === "sans") corps.push(p("Sans salaire saisi, Mon budget n'affiche pas de reste à vivre.", "ds-sous"));
    if (cas === "echec") corps.push(p("Le reste à vivre se lit dans Mon budget : il n'a pas pu être calculé ici, et cette page ne le refait pas de son côté.", "ds-sous ds-echec"));
    return carte("budget", "Mon budget", corps, outil, false);
  }

  // Les modules d'onglet arrivent en différé : Mon budget peut ne pas être là
  // au premier dessin, ou ne pas avoir encore la base des communes. On
  // l'attend, sans rien calculer en attendant, puis la carte est réécrite. Au
  // bout de dix secondes sans lui, la carte le dit et garde les saisies.
  var budgetAttendu = false, budgetAbandonne = false;
  function attendreBudget() {
    if (budgetAttendu || budgetAbandonne) return;
    budgetAttendu = true;
    var essais = 0;
    function fini(ok) {
      budgetAttendu = false;
      if (!ok) budgetAbandonne = true;
      remplacerCarte("budget", carteBudget());
    }
    function voir() {
      var B = window.BUDGET;
      if (B && typeof B.calculer === "function") {
        if (B.pret()) { fini(true); return; }
        if (typeof B.preparer === "function" && window.SIM) { B.preparer(function (ok) { fini(ok && B.pret()); }); return; }
      }
      if (++essais > 40) { fini(false); return; }
      window.setTimeout(voir, 250);
    }
    voir();
  }

  // L'année choisie dans le simulateur ou le budget vaut aussi ici.
  document.addEventListener("sim:annee", function () { if (demarre) remplacerCarte("budget", carteBudget()); });

  function remplacerCarte(id, neuve) {
    var vieille = document.querySelector("#" + PANEL + ' [data-zone="' + id + '"]');
    if (vieille && vieille.parentNode) vieille.parentNode.replaceChild(neuve, vieille);
  }

  // « Gare » est le nom du quartier dans la base des trajets : seul, il ne dit
  // pas laquelle. Même écriture que dans trouver.js.
  function lieuTravail(nom) { return nom === "Gare" ? "Gare de Luxembourg" : court(nom, 60); }

  function carteTrouver() {
    var s = lire("luxguide.trouver.v1");
    if (!objet(s)) {
      return carte("trouver", "Mes critères de commune",
        [p("Ce que vous cherchez (louer, acheter), votre budget, votre lieu de travail et le poids que vous donnez à chaque critère.")],
        ["#trouver", "Ouvrir Trouver ma commune"], true);
    }
    var dl = el("dl", "ds-dl");
    ligne(dl, "Projet", PROJETS[s.projet] || "non précisé");
    ligne(dl, "Budget maximum", s.budget > 0 ? eur(s.budget) + (s.ecarter === false ? "" : ", les communes au-dessus sont écartées") : "aucun");
    if (texte(s.travail) && s.travail) ligne(dl, "Lieu de travail", lieuTravail(s.travail));
    // Le second lieu n'existe que dans les sauvegardes récentes.
    if (texte(s.travail2) && s.travail2) ligne(dl, "Second lieu de travail", lieuTravail(s.travail2));
    var corps = [dl], rangs = [3, 2, 1], aucun = true;
    var ul = el("ul", "ds-liste");
    rangs.forEach(function (poids) {
      var noms = [];
      if (objet(s.poids)) Object.keys(s.poids).forEach(function (k) { if (s.poids[k] === poids) noms.push(CRITERES[k] || court(k, 30)); });
      if (!noms.length) return;
      aucun = false;
      var li = el("li");
      li.appendChild(el("b", null, POIDS[poids] + " : "));
      li.appendChild(document.createTextNode(noms.join(", ") + "."));
      ul.appendChild(li);
    });
    corps.push(aucun ? p("Aucun critère n'a de poids pour le moment.", "ds-sous") : ul);
    corps.push(p("Le classement des communes se calcule dans l'outil : il n'est pas refait ici.", "ds-sous"));
    return carte("trouver", "Mes critères de commune", corps, ["#trouver", "Voir mon classement"], false);
  }

  function carteSelection() {
    // selection.js relit et nettoie sa liste à chaque appel : on passe par
    // lui quand il est là, sinon par la valeur enregistrée.
    var s = window.SELECTION && typeof window.SELECTION.liste === "function" ? window.SELECTION.liste() : lire("luxguide.selection.v1");
    var noms = [];
    if (Array.isArray(s)) s.forEach(function (x) {
      var n = texte(x) ? x : (objet(x) && texte(x.nom) ? x.nom : null);
      if (n) noms.push(court(n, 60));
    });
    // L'outil de la sélection, s'il a son entrée au menu ; sinon l'outil d'où
    // l'on ajoute une commune.
    var cible = outilDe("selection") ? "selection" : "trouver";
    if (!noms.length) {
      return carte("selection", "Ma sélection de communes",
        [p("Les communes que vous mettez de côté, cinq au plus, pour les retrouver d'un outil à l'autre.")],
        ["#" + cible, "Choisir des communes"], true);
    }
    var ul = el("ul", "ds-liste");
    noms.forEach(function (n) { ul.appendChild(el("li", null, n)); });
    return carte("selection", "Ma sélection de communes",
      [p(pluriel(noms.length, "commune mise de côté", "communes mises de côté") + " :", "ds-sous"), ul],
      ["#" + cible, "Revoir ces communes"], false);
  }

  function cartePortrait() {
    var s = lire("luxguide.portrait.v1");
    var commune = objet(s) && texte(s.commune) && s.commune ? s.commune : null;
    var cmp = objet(s) && Array.isArray(s.cmp) ? s.cmp.filter(texte) : [];
    var filtres = 0;
    if (objet(s) && objet(s.f)) Object.keys(s.f).forEach(function (k) { if (objet(s.f[k]) && s.f[k].on === true) filtres++; });
    if (!commune && !cmp.length && !filtres) {
      return carte("portrait", "La commune que j'étudie",
        [p("La commune dont vous lisez le portrait, celles que vous comparez avec elle, et les critères de votre recherche.")],
        ["#portrait", "Ouvrir Comprendre une commune"], true);
    }
    var dl = el("dl", "ds-dl");
    if (commune) ligne(dl, "Commune", court(commune, 60) + (texte(s.quartier) && s.quartier ? ", " + court(s.quartier, 60) : ""));
    if (cmp.length) ligne(dl, "Comparée avec", nomsDe(cmp, "nom", 3));
    ligne(dl, "Recherche par critères", filtres ? pluriel(filtres, "critère actif", "critères actifs") : "aucun critère actif");
    return carte("portrait", "La commune que j'étudie", [dl], ["#portrait", "Rouvrir ce portrait"], false);
  }

  function carteAdresses() {
    var s = lire("luxguide.carte.v1");
    var noms = [];
    if (objet(s) && Array.isArray(s.adresses)) s.adresses.forEach(function (a) { if (objet(a) && texte(a.nom)) noms.push(court(a.nom, 80)); });
    var repere = objet(s) && objet(s.repere) && texte(s.repere.nom) ? s.repere.nom : null;
    // Le dernier lieu cherché dans « Bus, tram et train » : une adresse de
    // plus que le visiteur a tapée, elle a sa place ici.
    var cherche = lireBrut("luxguide.lignes.dst");
    if (!texte(cherche) || !cherche.replace(/\s/g, "")) cherche = null;
    if (!noms.length && !repere && !cherche) {
      return carte("adresses", "Mes adresses à comparer",
        [p("Les adresses de logements que vous placez sur la carte pour les comparer, votre lieu de travail s'il est indiqué, et le dernier lieu cherché dans Bus, tram et train.")],
        ["#carte", "Ouvrir Comparer des logements"], true);
    }
    var corps = [];
    if (noms.length) {
      corps.push(p(pluriel(noms.length, "adresse", "adresses") + " :", "ds-sous"));
      var ul = el("ul", "ds-liste");
      noms.forEach(function (n) { ul.appendChild(el("li", null, n)); });
      corps.push(ul);
    } else corps.push(p("Aucune adresse pour le moment.", "ds-sous"));
    if (repere) {
      var r = el("p");
      r.appendChild(el("b", null, "Lieu de travail ou repère : "));
      r.appendChild(document.createTextNode(court(repere, 80)));
      corps.push(r);
    }
    if (cherche) {
      var lc = el("p");
      lc.setAttribute("data-cle", "luxguide.lignes.dst");
      lc.appendChild(el("b", null, "Dernier lieu cherché dans Bus, tram et train : "));
      lc.appendChild(document.createTextNode(court(cherche, 80)));
      corps.push(lc);
    }
    return carte("adresses", "Mes adresses à comparer", corps, ["#carte", "Comparer ces adresses"], false);
  }

  function carteSimulateur() {
    var s = lire("luxguide.simulateur.v1");
    var dl = el("dl", "ds-dl"), n = 0;
    if (objet(s)) CHAMPS_SIM.forEach(function (c) {
      var id = c[0], v = s[id];
      var champ = document.getElementById(id);
      var etiquette = document.querySelector('label[for="' + id + '"]');
      if (!champ || !etiquette || v === undefined || v === null || v === "") return;
      var affiche;
      if (c[1] === "eur") {
        if (!(nombre(v) > 0)) return;
        // Le simulateur enregistre tous ses champs à la première frappe, y
        // compris ceux restés à leur valeur d'origine : ceux-là ne sont pas
        // une saisie du visiteur, la carte ne les lui attribue pas.
        if (String(v) === champ.defaultValue) return;
        affiche = eur(v);
      } else {
        // Un choix : le texte de l'option, tel que le simulateur l'écrit.
        var opt = null;
        for (var i = 0; champ.options && i < champ.options.length; i++) if (champ.options[i].value === String(v)) opt = champ.options[i];
        if (!opt) return;
        affiche = opt.textContent;
      }
      n++;
      // Deux champs portent la même étiquette (les deux emprunteurs) : le
      // second est nommé.
      var nom = etiquette.textContent.replace(/\s+/g, " ").trim();
      if (id === "e-net1") nom = "Emprunt, premier emprunteur : " + nom.toLowerCase();
      if (id === "e-net2") nom = "Emprunt, second emprunteur : " + nom.toLowerCase();
      if (id === "e-apport") nom = "Emprunt : " + nom.toLowerCase();
      ligne(dl, nom, affiche);
    });
    // Le simulateur enregistre ses choix d'origine dès la première frappe :
    // sans montant, il n'y a rien à montrer.
    var montant = dl.querySelector("dd") && /€/.test(dl.textContent);
    if (!n || !montant) {
      return carte("simulateur", "Mes derniers calculs au simulateur",
        [p("Les derniers montants saisis dans le simulateur : salaire brut annuel, classe d'impôt, et les revenus de la capacité d'emprunt.")],
        ["#simulateur", "Ouvrir le simulateur"], true);
    }
    return carte("simulateur", "Mes derniers calculs au simulateur",
      [dl, p("Ce sont vos saisies ; un montant laissé à sa valeur d'origine n'est pas repris. Les résultats se recalculent à l'ouverture du simulateur.", "ds-sous")],
      ["#simulateur", "Rouvrir le simulateur"], false);
  }

  function carteReglages() {
    var dl = el("dl", "ds-dl"), n = 0;
    var theme = lireBrut("luxguide.theme.v1");
    if (theme !== null) { n++; ligne(dl, "Thème", theme === "clair" ? "clair" : theme === "sombre" ? "sombre" : "celui du système"); }
    var sm = lire("luxguide.surmesure.v1");
    if (objet(sm) && Array.isArray(sm.lignes) && sm.lignes.length) { n++; ligne(dl, "Tableau de comparaison", pluriel(sm.lignes.length, "ligne", "lignes")); }
    var kb = lire("luxguide.kb.v1");
    if (objet(kb) && Array.isArray(kb.fiches)) { n++; ligne(dl, "Fiches modifiées dans ce navigateur", "une copie de " + pluriel(kb.fiches.length, "fiche", "fiches")); }
    if (objet(lire("luxguide.params.v1"))) { n++; ligne(dl, "Paramètres de calcul", "modifiés dans les paramètres"); }
    if (lireBrut("luxguide.tout.v1") === "1") { n++; ligne(dl, "Filtrage par profil", "désactivé, tout le contenu s'affiche"); }
    var rec = lire("luxguide.palette.v1");
    if (Array.isArray(rec) && rec.length) { n++; ligne(dl, "Recherche", pluriel(rec.length, "résultat récent", "résultats récents")); }
    if (lireBrut("luxguide.rail.v1") === "1") { n++; ligne(dl, "Poser une question", "ouvert en panneau sur le côté"); }
    var age = lireBrut("luxguide.jeux.age");
    if (age !== null && AGES[age]) { n++; ligne(dl, "Où jouer avec les enfants", "âge choisi : " + AGES[age]).setAttribute("data-cle", "luxguide.jeux.age"); }
    var etape = lireBrut("luxguide.emprunt.etape.v1"), titre = etape === null ? null : titreEtape(etape);
    if (titre) { n++; ligne(dl, "Capacité d'emprunt", "arrêté à l'étape « " + titre + " »").setAttribute("data-cle", "luxguide.emprunt.etape.v1"); }
    if (!n) {
      return carte("reglages", "Mes réglages",
        [p("Le thème choisi, votre tableau du comparateur, les fiches ou les paramètres de calcul que vous auriez modifiés, l'âge choisi pour les aires de jeux, l'étape où vous en êtes dans la capacité d'emprunt.")],
        ["#admin", "Ouvrir les paramètres"], true);
    }
    return carte("reglages", "Mes réglages", [dl], ["#admin", "Ouvrir les paramètres"], false);
  }

  // Les listes cochées dans les fiches guidées, et l'acte de vente de la page
  // d'immatriculation. Les cases des fiches portent un nom par fiche et par
  // liste (« guide:fiche:liste ») : elles sont relevées dans le navigateur.
  function carteDocuments() {
    var acte = lire("luxguide.acte.v1"), ca = compteActe(acte);
    var coches = 0, parFiche = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf("guide:") !== 0) continue;
        var v = json(localStorage.getItem(k)), n = 0;
        if (objet(v)) Object.keys(v).forEach(function (x) { if (v[x] === true) n++; });
        if (!n) continue;
        coches += n;
        var id = k.split(":")[1] || "";
        parFiche[id] = (parFiche[id] || 0) + n;
      }
    } catch (e) { /* stockage indisponible : rien à relever */ }
    if (!coches && !ca.champs && !ca.pieces) {
      return carte("documents", "Mes listes et mes documents",
        [p("Les cases que vous cochez dans les listes à préparer des fiches, et l'acte de vente que vous remplissez sur la page Documents d'immatriculation.")],
        ["immatriculation/", "Ouvrir les documents d'immatriculation"], true);
    }
    var dl = el("dl", "ds-dl");
    Object.keys(parFiche).forEach(function (id) {
      var f = ficheDe(id);
      ligne(dl, f ? "Fiche « " + court(f.titre, 60) + " »" : "Une fiche", pluriel(parFiche[id], "case cochée", "cases cochées") + " dans ses listes à préparer");
    });
    if (ca.champs || ca.pieces) {
      ligne(dl, "Acte de vente d'un véhicule", pluriel(ca.champs, "champ rempli", "champs remplis") + ", " +
        pluriel(ca.pieces, "pièce cochée", "pièces cochées")).setAttribute("data-cle", "luxguide.acte.v1");
      var vehicule = [acte["ve-marque"], acte["ve-modele"]].filter(function (x) { return texte(x) && x; }).map(function (x) { return court(x, 40); }).join(" ");
      if (vehicule) ligne(dl, "Véhicule", vehicule);
    }
    var corps = [dl];
    if (coches) corps.push(p("Les cases cochées dans les fiches restent dans ce navigateur : elles n'entrent pas dans le fichier du dossier.", "ds-sous"));
    return carte("documents", "Mes listes et mes documents", corps,
      ca.champs || ca.pieces ? ["immatriculation/", "Rouvrir l'acte de vente"] : ["#fiches", "Ouvrir les fiches"], false);
  }

  function resume() {
    var z = document.getElementById("ds-cartes");
    if (!z) return;
    z.textContent = "";
    [carteParcours, carteProfil, carteChemin, carteBudget, carteTrouver, carteSelection,
     cartePortrait, carteAdresses, carteSimulateur, carteDocuments, carteReglages].forEach(function (f) {
      var c;
      // Une valeur abîmée dans le stockage ne doit pas emporter la page.
      try { c = f(); } catch (e) { c = null; }
      if (c) z.appendChild(c);
    });
    inventaireEcrit();
  }

  // Le détail du fichier : chaque entrée de « Mes données », son poids, et ce
  // qui n'y entre jamais.
  function inventaireEcrit() {
    var z = document.getElementById("ds-inventaire");
    if (!z) return;
    z.textContent = "";
    var inv = inventaire(), ul = el("ul", "ds-inv"), remplies = 0;
    inv.gardees.forEach(function (s) {
      var v = lireBrut(s[0]);
      var li = el("li", v === null ? "ds-absent" : null);
      li.appendChild(el("span", null, s[1]));
      li.appendChild(el("span", "ds-poids", v === null ? "rien" : (v.length < 1024 ? v.length + " caractères" : Math.round(v.length / 1024) + " Ko")));
      if (v !== null) remplies++;
      ul.appendChild(li);
    });
    z.appendChild(p(remplies ? "Le fichier contiendrait aujourd'hui " + pluriel(remplies, "élément", "éléments") + " sur les " + inv.gardees.length + " que le site peut enregistrer :"
      : "Rien n'est encore enregistré. Voici ce que le site peut enregistrer, et que le fichier contiendrait :"));
    z.appendChild(ul);
    var jamais = el("p");
    jamais.appendChild(el("b", null, "Jamais dans le fichier. "));
    // Ce que le site garde hors du fichier. Deux sources, aucune recopiée
    // ici : les familles de clés que « Mes données » déclare à part
    // (window.UI.stockageFamilles), et un relevé du navigateur, qui nommerait
    // une clé du site que personne n'aurait déclarée. Ce relevé doit rester
    // vide : s'il ne l'est pas, c'est un oubli à corriger dans ui.js.
    var familles = window.UI && typeof window.UI.stockageFamilles === "function" ? window.UI.stockageFamilles() : [];
    var hors = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf("luxguide.") !== 0) continue;
        if (inv.gardees.some(function (s) { return s[0] === k; }) || inv.exclues.some(function (s) { return s[0] === k; })) continue;
        if (familles.some(function (f) { return k.indexOf(f[0]) === 0; })) continue;
        hors.push(k);
      }
    } catch (e) { /* stockage indisponible : rien à relever */ }
    function minuscule(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
    jamais.appendChild(document.createTextNode(
      "Le site n'enregistre ni mot de passe ni clé d'accès : il n'en demande pas. Si une clé venait à être enregistrée un jour, elle resterait hors du fichier. " +
      "N'y entre que la liste ci-dessus, la même que celle de « Mes données »." +
      (familles.length ? " Restent dehors, parce qu'ils ne portent pas un nom fixe ou ne durent que le temps de l'onglet : " +
        familles.map(function (f) { return minuscule(String(f[1])); }).join(" ; ") + ". « Effacer toutes mes données » les efface aussi." : "") +
      (hors.length ? " Relevé dans ce navigateur, hors de toute liste : " + hors.sort().slice(0, 12).map(function (k) { return court(k, 48); }).join(", ") + "." : "") +
      (inv.exclues.length ? " Écarté aussi, par précaution : " + inv.exclues.map(function (s) { return s[1]; }).join(", ") + "." : "")));
    if (hors.length) jamais.setAttribute("data-hors", String(hors.length));
    z.appendChild(jamais);
  }

  // ---------- Exporter ----------

  function aujourdhui() {
    var d = new Date();
    function deux(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
  }

  function dossierActuel() {
    var donnees = {}, n = 0;
    inventaire().gardees.forEach(function (s) {
      var v = lireBrut(s[0]);
      if (v === null) return;
      donnees[s[0]] = v;
      n++;
    });
    return { n: n, contenu: { format: FORMAT, version: VERSION, exporte_le: new Date().toISOString(),
                              site: "Vivre au Luxembourg", donnees: donnees } };
  }

  // Le fichier est un Blob remis au navigateur par un lien de téléchargement :
  // il ne passe par aucun serveur.
  function telecharger(etat) {
    var d = dossierActuel();
    if (!d.n) { dire(etat, "Rien n'est encore enregistré dans ce navigateur : il n'y a rien à mettre dans un fichier."); return false; }
    var nom = "vivre-au-luxembourg-dossier-" + aujourdhui() + ".json";
    var blob = new Blob([JSON.stringify(d.contenu, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nom;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.parentNode.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    dire(etat, "Fichier téléchargé : " + nom + ", " + pluriel(d.n, "élément", "éléments") + ". Il est dans les téléchargements de cet appareil, et nulle part ailleurs.");
    return true;
  }

  function dire(zone, txt) {
    if (zone) zone.textContent = txt;
    if (window.annoncer) window.annoncer(txt);
  }

  // ---------- Examiner un fichier ----------

  // Un texte du fichier, rendu inoffensif. Tout s'affiche ici par textContent,
  // mais ces valeurs seront relues par les autres outils : une balise ou une
  // adresse « javascript: » n'a rien à faire dans un dossier, on la désarme.
  function texteSur(s, compte) {
    var t = s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
    if (/<\s*[a-zA-Z\/!?]/.test(t)) t = t.replace(/</g, "\u2039").replace(/>/g, "\u203a");
    if (/^\s*(javascript|vbscript)\s*:/i.test(t) || /^\s*data\s*:\s*text\/html/i.test(t)) t = "";
    if (t !== s) compte.n++;
    return t;
  }

  // Une copie de la valeur, sans les noms qui touchent au prototype, et avec
  // des textes désarmés. Trop profonde, elle est refusée.
  function nettoyer(v, profondeur, compte) {
    if (profondeur > 24) throw new Error("profondeur");
    if (texte(v)) return texteSur(v, compte);
    if (v === null || typeof v === "number" || typeof v === "boolean") return v;
    if (Array.isArray(v)) return v.map(function (x) { return nettoyer(x, profondeur + 1, compte); });
    if (typeof v === "object") {
      var o = {};
      Object.keys(v).forEach(function (k) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") { compte.n++; return; }
        var k2 = texteSur(k, compte);
        if (k2 === "__proto__" || k2 === "constructor" || k2 === "prototype" || k2 === "") return;
        o[k2] = nettoyer(v[k], profondeur + 1, compte);
      });
      return o;
    }
    return null;
  }

  // La forme que les outils du site attendent de chaque valeur. Un outil qui
  // lit « adresses » comme une liste casserait sur un texte : on le voit ici,
  // avant d'écrire. Rend null quand tout va bien, sinon ce qui cloche.
  function tous(liste, test) { return Array.isArray(liste) && liste.every(test); }
  var FORMES = {
    "luxguide.chat.v1": function (v) {
      if (v.profil !== undefined && !(objet(v.profil) && Object.keys(v.profil).every(function (k) { return texte(v.profil[k]); }))) return "profil";
      if (!tous(v.historique, function (m) { return objet(m) && texte(m.role) && texte(m.content); })) return "conversation";
      return null;
    },
    "luxguide.parcours.v1": function (v) {
      return Object.keys(v).every(function (k) { return /^\d{1,3}:\d{1,3}$/.test(k); }) ? null : "étapes";
    },
    "luxguide.carte.v1": function (v) {
      if (v.adresses !== undefined && !tous(v.adresses, function (a) {
        return objet(a) && texte(a.nom) && nombreFini(a.lat) && nombreFini(a.lon) &&
          (a.commune === undefined || a.commune === null || texte(a.commune)) &&
          ["prix", "lien", "note"].every(function (k) { return a[k] === undefined || texte(a[k]) || nombreFini(a[k]); });
      })) return "adresses";
      if (v.adresses && v.adresses.length > 50) return "adresses";
      if (v.repere !== undefined && v.repere !== null && !(objet(v.repere) && texte(v.repere.nom) && nombreFini(v.repere.lat) && nombreFini(v.repere.lon))) return "repère";
      if (v.cats !== undefined && !objet(v.cats)) return "catégories";
      return null;
    },
    "luxguide.surmesure.v1": function (v) {
      if (!tous(v.lignes, function (l) { return objet(l) && (texte(l.id) || nombreFini(l.id)) && texte(l.label); })) return "lignes";
      if (v.colonnes !== undefined && v.colonnes !== null && !tous(v.colonnes, texte)) return "colonnes";
      return null;
    },
    "luxguide.kb.v1": function (v) {
      // La vérification des paramètres (ui.js), la même que pour un fichier
      // importé là-bas : une seule règle pour la base de connaissances.
      if (window.UI && typeof window.UI.validerKB === "function") {
        var vu = window.UI.validerKB(v);
        return vu.erreur ? (vu.quoi || "fiches") : null;
      }
      if (!tous(v.fiches, function (f) { return objet(f) && texte(f.id) && texte(f.titre); }) || !v.fiches.length) return "fiches";
      if (!tous(v.faq, objet)) return "questions";
      if (!tous(v.timeline, function (t) { return objet(t) && texte(t.phase) && Array.isArray(t.items); })) return "parcours";
      return null;
    },
    "luxguide.params.v1": function (v) {
      return Object.keys(v).every(function (k) { return nombreFini(v[k]) || objet(v[k]) || Array.isArray(v[k]); }) ? null : "paramètres";
    },
    "luxguide.simulateur.v1": function (v) {
      return Object.keys(v).every(function (k) { return texte(v[k]) || typeof v[k] === "boolean" || nombreFini(v[k]); }) ? null : "champs";
    },
    "luxguide.trouver.v1": function (v) { return v.poids === undefined || objet(v.poids) ? null : "critères"; },
    "luxguide.budget.v1": function (v) { return v.lignes === undefined || objet(v.lignes) ? null : "lignes"; },
    "luxguide.portrait.v1": function (v) {
      if (v.f !== undefined && !objet(v.f)) return "critères";
      return v.cmp === undefined || Array.isArray(v.cmp) ? null : "comparaison";
    },
    "luxguide.chemin.v1": function (v) {
      if (v.s !== null && v.s !== undefined && !texte(v.s)) return "situation";
      return v.vus === undefined || objet(v.vus) ? null : "étapes";
    },
    "luxguide.palette.v1": function (v) { return tous(v, objet) && v.length <= 50 ? null : "résultats"; },
    "luxguide.selection.v1": function (v) { return tous(v, texte) && v.length <= 5 ? null : "communes"; },
    // Les champs de l'acte : des textes courts et des cases, sous les noms
    // que porte la page (« v-nom », « p-certificat »).
    "luxguide.acte.v1": function (v) {
      var k = Object.keys(v);
      return k.length <= 80 && k.every(function (c) {
        return /^[a-z]{1,4}-[a-z]{1,20}$/.test(c) && (typeof v[c] === "boolean" || (texte(v[c]) && v[c].length <= 400));
      }) ? null : "champs";
    }
  };

  function refus(pourquoi) { return { erreur: pourquoi }; }

  // Rend { erreur } ou { valeurs, inconnues, neutralises }. Aucun effet de
  // bord : rien n'est écrit ici.
  function examiner(contenu) {
    if (!texte(contenu) || !contenu.replace(/\s/g, "")) return refus("Ce fichier est vide.");
    if (contenu.length > LIMITE) return refus("Ce fichier est trop gros pour être un dossier (plus d'un Mo). Rien n'a été lu ni écrit.");
    var d;
    try { d = JSON.parse(contenu); } catch (e) { return refus("Ce fichier n'est pas un dossier du site : son contenu n'est pas du JSON lisible. Rien n'a été écrit."); }
    if (!objet(d)) return refus("Ce fichier n'est pas un dossier du site : il ne contient pas ce qui est attendu. Rien n'a été écrit.");
    var has = Object.prototype.hasOwnProperty;
    if (!has.call(d, "format") || d.format !== FORMAT) return refus("Ce fichier n'est pas un dossier de « Vivre au Luxembourg » : le nom de format attendu, « " + FORMAT + " », n'y figure pas. Rien n'a été écrit.");
    if (!has.call(d, "version") || typeof d.version !== "number" || Math.floor(d.version) !== d.version || d.version < 1) return refus("Ce dossier ne dit pas de quelle version il est. Rien n'a été écrit.");
    if (d.version > VERSION) return refus("Ce dossier est d'une version plus récente (" + d.version + ") que celle que ce site sait lire (" + VERSION + "). Rien n'a été écrit.");
    if (!has.call(d, "donnees") || !objet(d.donnees)) return refus("Ce dossier ne contient aucune donnée lisible. Rien n'a été écrit.");

    var connues = inventaire().gardees.map(function (s) { return s[0]; });
    var valeurs = [], inconnues = [], compte = { n: 0 }, erreur = null;
    Object.keys(d.donnees).forEach(function (cle) {
      if (erreur) return;
      // indexOf sur une liste : un nom comme « __proto__ » ou « constructor »
      // n'est jamais cherché comme propriété d'un objet.
      if (connues.indexOf(cle) === -1) { inconnues.push(cle); return; }
      var brut = d.donnees[cle], nom = descriptionDe(cle), t = TYPES[cle];
      if (!texte(brut)) { erreur = "Dans ce dossier, « " + nom + " » n'a pas la forme attendue (un texte). Le fichier a été modifié ou abîmé : rien n'a été écrit."; return; }
      var ecrit = brut;
      if (Array.isArray(t)) {
        if (t.indexOf(brut) === -1) erreur = "Dans ce dossier, « " + nom + " » porte une valeur inconnue. Le fichier a été modifié ou abîmé : rien n'a été écrit.";
      } else if (t === "entier") {
        if (!/^\d{1,5}$/.test(brut)) erreur = "Dans ce dossier, « " + nom + " » n'est pas un nombre. Le fichier a été modifié ou abîmé : rien n'a été écrit.";
      } else if (t === "objet" || t === "liste" || (t !== "texte" && /^\s*[\[{]/.test(brut))) {
        var v;
        try { v = JSON.parse(brut); } catch (e) { erreur = "Dans ce dossier, « " + nom + " » n'est pas lisible. Le fichier a été modifié ou abîmé : rien n'a été écrit."; return; }
        if ((t === "objet" && !objet(v)) || (t === "liste" && !Array.isArray(v))) {
          erreur = "Dans ce dossier, « " + nom + " » n'a pas la forme attendue. Le fichier a été modifié ou abîmé : rien n'a été écrit."; return;
        }
        var avant = compte.n, propre;
        try { propre = nettoyer(v, 0, compte); } catch (e2) { erreur = "Dans ce dossier, « " + nom + " » est anormalement imbriqué. Rien n'a été écrit."; return; }
        var defaut = FORMES[cle] ? FORMES[cle](propre) : null;
        if (defaut) { erreur = "Dans ce dossier, « " + nom + " » n'a pas la forme attendue (" + defaut + "). Le fichier a été modifié ou abîmé : rien n'a été écrit."; return; }
        // Rien à désarmer : la valeur est écrite telle qu'elle a été exportée,
        // au caractère près.
        if (compte.n !== avant) ecrit = JSON.stringify(propre);
      } else {
        if (t === "texte" && brut.length > 300) { erreur = "Dans ce dossier, « " + nom + " » est anormalement long. Le fichier a été modifié ou abîmé : rien n'a été écrit."; return; }
        var c2 = { n: 0 };
        ecrit = texteSur(brut, c2);
        compte.n += c2.n;
      }
      if (!erreur) valeurs.push({ cle: cle, brut: ecrit });
    });
    if (erreur) return refus(erreur);
    if (!valeurs.length) {
      return refus("Ce dossier ne contient rien que ce site sache reprendre" +
        (inconnues.length ? " (" + pluriel(inconnues.length, "élément inconnu ignoré", "éléments inconnus ignorés") + ")" : "") + ". Rien n'a été écrit.");
    }
    return { valeurs: valeurs, inconnues: inconnues, neutralises: compte.n, date: texte(d.exporte_le) ? d.exporte_le : null };
  }

  // ---------- L'aperçu, avant d'écrire ----------

  function dateEnClair(iso) {
    var d = new Date(iso);
    if (!iso || isNaN(d.getTime())) return null;
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  function fermerApercu() {
    attente = null;
    var z = document.getElementById("ds-import");
    if (z) { z.textContent = ""; z.hidden = true; }
  }

  function refuser(message) {
    fermerApercu();
    var z = document.getElementById("ds-import");
    if (!z) return;
    z.hidden = false;
    var bloc = el("div", "ds-refus");
    bloc.setAttribute("role", "alert");
    bloc.appendChild(el("h2", null, "Fichier refusé"));
    bloc.appendChild(p(message));
    bloc.appendChild(p("Vos données dans ce navigateur n'ont pas changé.", "ds-sous"));
    z.appendChild(bloc);
  }

  function apercu(res, nomFichier) {
    var z = document.getElementById("ds-import");
    if (!z) return;
    z.textContent = "";
    z.hidden = false;
    var nouveaux = 0, remplaces = 0, identiques = 0;
    res.valeurs.forEach(function (x) {
      var ici = lireBrut(x.cle);
      x.ici = ici;
      x.etat = ici === x.brut ? "identique" : vide(ici) ? "nouveau" : "remplace";
      if (x.etat === "identique") identiques++; else if (x.etat === "nouveau") nouveaux++; else remplaces++;
    });
    // Ce qui serait remplacé d'abord : c'est là que se prend la décision.
    var rangEtat = { remplace: 0, nouveau: 1, identique: 2 };
    res.valeurs = res.valeurs.map(function (x, i) { x.rang = i; return x; }).sort(function (a, b) {
      return rangEtat[a.etat] - rangEtat[b.etat] || a.rang - b.rang;
    });
    attente = res;

    var bloc = el("section", "ds-apercu");
    bloc.setAttribute("aria-labelledby", "ds-apercu-h");
    var h = el("h2", null, "Avant de reprendre ce dossier");
    h.id = "ds-apercu-h";
    h.tabIndex = -1;
    bloc.appendChild(h);
    var quand = dateEnClair(res.date);
    bloc.appendChild(p("Fichier « " + court(nomFichier || "sans nom", 80) + " »" + (quand ? ", enregistré le " + quand : "") +
      ". Rien n'est encore écrit : voici ce qu'il contient, en face de ce que ce navigateur contient déjà."));

    var ul = el("ul", "ds-compare");
    res.valeurs.forEach(function (x) {
      var li = el("li", "ds-" + x.etat);
      li.appendChild(el("h3", null, descriptionDe(x.cle)));
      li.appendChild(el("span", "ds-badge", x.etat === "identique" ? "Identique" : x.etat === "nouveau" ? "Vide ici" : "Serait remplacé"));
      var dl = el("dl", "ds-dl");
      ligne(dl, "Ce fichier contient", enUneLigne(x.cle, x.brut));
      ligne(dl, "Votre navigateur contient", enUneLigne(x.cle, x.ici));
      li.appendChild(dl);
      ul.appendChild(li);
    });
    bloc.appendChild(ul);

    if (res.inconnues.length) {
      var inc = el("p", "ds-sous");
      inc.appendChild(el("b", null, pluriel(res.inconnues.length, "élément inconnu, ignoré", "éléments inconnus, ignorés") + " : "));
      inc.appendChild(document.createTextNode(res.inconnues.slice(0, 8).map(function (k) { return "« " + court(k, 48) + " »"; }).join(", ") +
        (res.inconnues.length > 8 ? " et " + (res.inconnues.length - 8) + " de plus" : "") + ". Ce site ne les connaît pas : ils ne seront pas écrits."));
      bloc.appendChild(inc);
    }
    if (res.neutralises) {
      bloc.appendChild(p(pluriel(res.neutralises, "texte du fichier contenait", "textes du fichier contenaient") +
        " du code ou des balises : ce contenu a été désarmé, il sera écrit comme un texte ordinaire.", "ds-alerte"));
    }
    bloc.appendChild(p("Ce qui n'est pas dans le fichier reste tel quel dans ce navigateur.", "ds-sous"));

    var actions = el("div", "ds-actions");
    if (!nouveaux && !remplaces) {
      bloc.appendChild(p("Ce fichier contient exactement ce que ce navigateur a déjà : il n'y a rien à écrire.", "ds-bilan"));
    } else {
      bloc.appendChild(p((remplaces ? pluriel(remplaces, "élément serait remplacé", "éléments seraient remplacés") : "Rien ne serait remplacé") + ", " +
        (nouveaux ? pluriel(nouveaux, "élément viendrait remplir un vide", "éléments viendraient remplir un vide") : "aucun vide à remplir") +
        (identiques ? ", " + pluriel(identiques, "est identique", "sont identiques") : "") + ".", "ds-bilan"));
      var completer = el("button", "btn", "Compléter seulement ce qui est vide ici (" + nouveaux + ")");
      completer.type = "button";
      completer.id = "ds-completer";
      if (!nouveaux) completer.disabled = true;
      completer.addEventListener("click", function () { ecrire(false); });
      actions.appendChild(completer);
      var tout = el("button", "btn ghost", "Tout remplacer par le fichier (" + (nouveaux + remplaces) + ")");
      tout.type = "button";
      tout.id = "ds-remplacer";
      tout.addEventListener("click", function () { ecrire(true); });
      actions.appendChild(tout);
    }
    if (remplaces) {
      var avant = el("button", "btn ghost", "Télécharger d'abord mon dossier actuel");
      avant.type = "button";
      avant.id = "ds-sauver-avant";
      avant.addEventListener("click", function () { telecharger(document.getElementById("ds-apercu-etat")); });
      actions.appendChild(avant);
    }
    var annuler = el("button", "btn ghost", "Annuler, ne rien écrire");
    annuler.type = "button";
    annuler.id = "ds-annuler";
    annuler.addEventListener("click", function () {
      fermerApercu();
      var b = document.getElementById("ds-reprendre");
      if (b) b.focus();
      dire(document.getElementById("ds-etat"), "Import annulé : rien n'a été écrit.");
    });
    actions.appendChild(annuler);
    bloc.appendChild(actions);
    var etat = el("p", "ds-etat");
    etat.id = "ds-apercu-etat";
    etat.setAttribute("role", "status");
    bloc.appendChild(etat);
    z.appendChild(bloc);
    h.focus();
    if (window.annoncer) window.annoncer("Fichier lu. " + pluriel(res.valeurs.length, "élément", "éléments") + " à comparer avant d'écrire.");
  }

  // Écrit ce que le visiteur a choisi, puis recharge la page : les outils
  // gardent leurs réglages en mémoire et réécriraient les anciens par-dessus.
  function ecrire(toutRemplacer) {
    if (!attente) return;
    var ecrits = [], laisses = [], echec = false;
    attente.valeurs.forEach(function (x) {
      if (echec) return;
      var ici = lireBrut(x.cle);
      if (ici === x.brut) return;
      if (!toutRemplacer && !vide(ici)) { laisses.push(x.cle); return; }
      try { localStorage.setItem(x.cle, x.brut); ecrits.push(x.cle); } catch (e) { echec = true; }
    });
    var etat = document.getElementById("ds-apercu-etat");
    try {
      sessionStorage.setItem(RAPPORT, JSON.stringify({ ecrits: ecrits, laisses: laisses, echec: echec,
        inconnues: attente.inconnues.length, mode: toutRemplacer ? "tout" : "vides" }));
    } catch (e) { /* le compte rendu ne survivra pas au rechargement, l'écriture est faite */ }
    attente = null;
    var boutons = document.querySelectorAll("#ds-import button");
    for (var i = 0; i < boutons.length; i++) boutons[i].disabled = true;
    dire(etat, (echec ? "L'écriture s'est arrêtée en route : la mémoire du navigateur est pleine ou bloquée. " : "") +
      pluriel(ecrits.length, "élément écrit", "éléments écrits") + ". La page se recharge pour que les outils relisent vos données.");
    window.setTimeout(function () { window.location.reload(); }, 1400);
  }

  // Après le rechargement : ce qui a été écrit, nommé.
  function rapport() {
    var brut = null;
    try { brut = sessionStorage.getItem(RAPPORT); sessionStorage.removeItem(RAPPORT); } catch (e) { return null; }
    var r = json(brut);
    if (!objet(r) || !Array.isArray(r.ecrits)) return null;
    var connues = inventaire().gardees.map(function (s) { return s[0]; });
    function noms(l) { return (Array.isArray(l) ? l : []).filter(function (k) { return connues.indexOf(k) !== -1; }).map(descriptionDe); }
    var bloc = el("div", "ds-rapport");
    bloc.id = "ds-rapport";
    bloc.setAttribute("role", "status");
    bloc.tabIndex = -1;
    bloc.appendChild(el("h2", null, r.echec ? "Dossier repris en partie" : "Dossier repris"));
    var ecrits = noms(r.ecrits), laisses = noms(r.laisses);
    bloc.appendChild(p(ecrits.length ? pluriel(ecrits.length, "élément a été écrit", "éléments ont été écrits") + " dans ce navigateur :" : "Rien n'a été écrit."));
    if (ecrits.length) {
      var ul = el("ul", "ds-liste");
      ecrits.forEach(function (n) { ul.appendChild(el("li", null, n)); });
      bloc.appendChild(ul);
    }
    if (laisses.length) bloc.appendChild(p("Laissé tel quel, parce que ce navigateur avait déjà quelque chose : " + laisses.join(" ; ") + ".", "ds-sous"));
    if (r.inconnues > 0) bloc.appendChild(p(pluriel(r.inconnues, "élément inconnu du fichier a été ignoré", "éléments inconnus du fichier ont été ignorés") + ".", "ds-sous"));
    if (r.echec) bloc.appendChild(p("L'écriture s'est arrêtée en route : la mémoire du navigateur est pleine ou bloquée.", "ds-alerte"));
    bloc.appendChild(p("Les outils du site relisent ces données dès maintenant : le résumé ci-dessous en tient compte.", "ds-sous"));
    return bloc;
  }

  function fichierChoisi(input) {
    var f = input.files && input.files[0];
    // Le champ est vidé : choisir deux fois le même fichier doit le relire.
    if (!f) return;
    var nom = f.name;
    if (f.size > LIMITE) {
      input.value = "";
      refuser("Ce fichier est trop gros pour être un dossier : " + Math.round(f.size / 1024).toLocaleString("fr-FR") + " Ko, pour un Mo au plus. Il n'a pas été lu.");
      return;
    }
    var fr = new FileReader();
    fr.onload = function () {
      var res;
      try { res = examiner(String(fr.result)); } catch (e) { res = refus("Ce fichier n'a pas pu être vérifié. Rien n'a été écrit."); }
      if (res.erreur) refuser(res.erreur); else apercu(res, nom);
    };
    fr.onerror = function () { refuser("Ce fichier n'a pas pu être lu. Rien n'a été écrit."); };
    fr.readAsText(f);
    input.value = "";
  }

  // ---------- Le panneau ----------

  function ecrirePanneau() {
    var pn = document.getElementById(PANEL);
    pn.textContent = "";
    pn.appendChild(el("h1", null, TITRE));
    pn.appendChild(p("Tout ce que vous avez saisi sur ce site, sur une page. Ces informations n'existent que dans ce navigateur : téléchargez-les pour les garder, ou pour les reprendre sur un autre appareil.", "lead"));

    // Ne s'imprime que sur papier : la date dit de quand est ce résumé.
    pn.appendChild(p("Résumé imprimé le " + new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) +
      ", depuis le site Vivre au Luxembourg.", "ds-papier"));

    var r = rapport();
    if (r) pn.appendChild(r);

    var outils = el("div", "card ds-outils");
    var rang = el("div", "ds-actions");
    var bt = el("button", "btn", "Télécharger mon dossier");
    bt.type = "button"; bt.id = "ds-telecharger";
    var br = el("button", "btn ghost", "Reprendre un dossier");
    br.type = "button"; br.id = "ds-reprendre";
    var bi = el("button", "btn ghost", "Imprimer mon dossier");
    bi.type = "button"; bi.id = "ds-imprimer";
    rang.appendChild(bt); rang.appendChild(br); rang.appendChild(bi);
    outils.appendChild(rang);
    var fichier = el("input");
    fichier.type = "file";
    fichier.id = "ds-fichier";
    fichier.accept = ".json,application/json";
    fichier.hidden = true;
    fichier.setAttribute("aria-label", "Fichier de dossier à reprendre");
    outils.appendChild(fichier);
    var etat = el("p", "ds-etat");
    etat.id = "ds-etat";
    etat.setAttribute("role", "status");
    outils.appendChild(etat);
    outils.appendChild(p("Le fichier est fabriqué dans votre navigateur et relu dans votre navigateur : rien n'est envoyé, ni au site ni à personne. " +
      "Il contient ce que liste « Mes données » dans les paramètres, questions posées au guide comprises, et aucun mot de passe ni clé d'accès : le site n'en enregistre pas. " +
      "Gardez-le comme un document personnel : il décrit votre situation.", "hint"));
    pn.appendChild(outils);

    var imp = el("div");
    imp.id = "ds-import";
    imp.hidden = true;
    pn.appendChild(imp);

    pn.appendChild(el("h2", null, "Ce qui est enregistré"));
    var cartes = el("div", "ds-cartes");
    cartes.id = "ds-cartes";
    pn.appendChild(cartes);

    var detail = el("section", "ds-detail");
    detail.appendChild(el("h2", null, "Le fichier, en détail"));
    var inv = el("div");
    inv.id = "ds-inventaire";
    detail.appendChild(inv);
    var fin = el("p", "ds-sous");
    fin.appendChild(document.createTextNode("Pour effacer ces données, ou voir où elles sont gardées : "));
    var la = el("a", null, "les paramètres, onglet « Mes données »");
    la.href = "#admin";
    la.id = "ds-vers-donnees";
    fin.appendChild(la);
    fin.appendChild(document.createTextNode("."));
    detail.appendChild(fin);
    pn.appendChild(detail);

    bt.addEventListener("click", function () { telecharger(etat); });
    br.addEventListener("click", function () { fichier.click(); });
    bi.addEventListener("click", function () { window.print(); });
    fichier.addEventListener("change", function () { fichierChoisi(fichier); });
    // Le lien ouvre les paramètres sur le bon onglet, et non sur l'apparence.
    la.addEventListener("click", function () {
      window.setTimeout(function () {
        var o = document.querySelector('#par-tabs [data-par="donnees"]');
        if (o) o.click();
      }, 60);
    });

    resume();
    if (r) { try { r.focus({ preventScroll: true }); } catch (e) { r.focus(); } }
  }

  function style() {
    var s = document.createElement("style");
    s.textContent = [
      ".ds-outils{margin:0 0 34px}",
      ".ds-actions{display:flex;flex-wrap:wrap;gap:10px}",
      ".ds-actions .btn{min-height:46px}.ds-actions .btn[disabled]{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}",
      ".ds-etat{margin:12px 0 0;font-size:14.5px;font-weight:600;color:var(--ok)}.ds-etat:empty{display:none}",
      ".ds-outils .hint{max-width:820px;margin:14px 0 0}",
      "#" + PANEL + " h2{margin:0 0 16px}",
      ".ds-cartes{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}",
      ".ds-carte{display:flex;flex-direction:column;min-width:0;padding:20px 20px 16px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface);box-shadow:var(--ombre-s)}",
      ".ds-carte h3,.ds-compare h3{margin:0 0 10px;font-family:var(--sans);font-size:16px;line-height:1.35;font-weight:650}",
      ".ds-carte p{margin:0 0 10px;font-size:14.5px;line-height:1.55;color:var(--text-2);overflow-wrap:anywhere}",
      // Une carte vide se reconnaît sans lire : en pointillé, sans ombre.
      ".ds-vide{border-style:dashed;border-color:var(--border-fort);background:none;box-shadow:none}",
      ".ds-rien{font-weight:600;color:var(--muted)!important;margin-bottom:4px!important}",
      ".ds-chiffre{margin:0!important;font-family:var(--serif);font-size:40px!important;line-height:1.05!important;color:var(--accent)!important;font-variant-numeric:tabular-nums}",
      ".ds-chiffre.neg{color:var(--warn)!important}",
      ".ds-sous{font-size:13.5px!important;color:var(--muted)!important}",
      ".ds-dl{display:grid;gap:7px;margin:0 0 12px}",
      ".ds-dl div{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:10px;align-items:baseline;padding-top:7px;border-top:1px solid var(--border)}",
      ".ds-dl div:first-child{border-top:0;padding-top:0}",
      ".ds-dl dt{font-size:13px;line-height:1.4;color:var(--muted)}.ds-dl dd{margin:0;font-size:14.5px;line-height:1.4;font-weight:600;color:var(--text);overflow-wrap:anywhere}",
      ".ds-liste{margin:0 0 12px;padding-left:20px;font-size:14.5px;line-height:1.5;color:var(--text-2)}.ds-liste li{margin:3px 0;overflow-wrap:anywhere}",
      ".ds-pied{margin:auto 0 0!important;padding-top:12px}",
      // Une cible de doigt : 44 px de haut.
      ".ds-outil{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:11px;border:1px solid var(--border-fort);background:var(--surface);color:var(--accent);font-size:14.5px;font-weight:550;text-decoration:none}",
      ".ds-outil:hover{border-color:var(--accent);background:var(--accent-soft)}",
      ".ds-detail{margin-top:44px;max-width:860px}.ds-detail p{font-size:14.5px;line-height:1.6;color:var(--text-2)}",
      ".ds-detail a{display:inline-block;padding:12px 0}",
      ".ds-inv{list-style:none;margin:0 0 16px;padding:0}",
      ".ds-inv li{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-top:1px solid var(--border);font-size:14.5px;line-height:1.45}",
      ".ds-inv .ds-poids{flex:none;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.ds-inv .ds-absent,.ds-inv .ds-absent .ds-poids{color:var(--muted);font-weight:400}",
      // L'aperçu d'un import et son refus.
      ".ds-apercu,.ds-refus,.ds-rapport{margin:0 0 34px;padding:22px 24px;border:1px solid var(--border-fort);border-left:4px solid var(--accent);border-radius:var(--r-s);background:var(--surface);box-shadow:var(--ombre-s)}",
      ".ds-refus{border-left-color:var(--warn);background:var(--warn-soft)}.ds-rapport{border-left-color:var(--ok)}",
      ".ds-apercu h2,.ds-refus h2,.ds-rapport h2{margin:0 0 10px!important;font-size:24px}.ds-apercu h2:focus,.ds-rapport:focus{outline:none}",
      ".ds-apercu p,.ds-refus p,.ds-rapport p{margin:0 0 12px;font-size:15px;line-height:1.55;color:var(--text-2);overflow-wrap:anywhere}",
      ".ds-compare{list-style:none;margin:16px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}",
      ".ds-compare li{position:relative;min-width:0;padding:16px 16px 6px;border:1px solid var(--border);border-radius:var(--r-s);background:var(--surface-2)}",
      ".ds-compare h3{margin-bottom:6px;font-size:15px}",
      ".ds-badge{display:inline-block;margin:0 0 10px;padding:3px 10px;border-radius:999px;border:1px solid var(--border-fort);font-size:12.5px;font-weight:600;line-height:1.5;color:var(--text-2);background:var(--surface)}",
      ".ds-remplace{border-color:var(--warn)!important}.ds-remplace .ds-badge{border-color:var(--warn);color:var(--warn);background:var(--warn-soft)}",
      ".ds-nouveau .ds-badge{border-color:var(--ok);color:var(--ok)}",
      ".ds-alerte{padding:10px 14px;border-radius:10px;background:var(--warn-soft);color:var(--warn)!important;font-weight:600}",
      ".ds-bilan{font-weight:600;color:var(--text)!important}",
      ".ds-papier{display:none}",
      "@media (max-width:640px){.ds-cartes,.ds-compare{grid-template-columns:minmax(0,1fr)}.ds-actions .btn{flex:1 1 100%;justify-content:center;text-align:center}" +
        ".ds-apercu,.ds-refus,.ds-rapport{padding:18px 16px}.ds-carte{padding:18px 16px 14px}.ds-chiffre{font-size:36px!important}.ds-outil{width:100%;justify-content:center}" +
        ".ds-inv li{flex-direction:column;gap:0}}",
      // À l'impression : le résumé seul, sans menu, sans boutons, sans l'aperçu d'import.
      "@media print{body.ds-imprime-dossier header.top,body.ds-imprime-dossier footer,body.ds-imprime-dossier #widget,body.ds-imprime-dossier #widget-btn,body.ds-imprime-dossier .panel:not(#" + PANEL + "){display:none!important}" +
        "#" + PANEL + " .ds-outils,#" + PANEL + " #ds-import,#" + PANEL + " .ds-pied,#" + PANEL + " .ds-detail,#" + PANEL + " .ds-rapport,#" + PANEL + " .lead{display:none!important}" +
        "#" + PANEL + " .ds-papier{display:block;margin:0 0 14px;font-size:12px;color:#444}" +
        "#" + PANEL + "{padding-top:0}#" + PANEL + " h1{font-size:30px;margin:0 0 6px}#" + PANEL + " h2{font-size:18px;margin:0 0 10px}" +
        "#" + PANEL + " .ds-cartes{grid-template-columns:1fr 1fr;gap:10px}" +
        "#" + PANEL + " .ds-carte{break-inside:avoid;box-shadow:none;padding:12px 14px 6px;border-color:#999}" +
        "#" + PANEL + " .ds-carte p,#" + PANEL + " .ds-dl dd,#" + PANEL + " .ds-liste{font-size:12px}#" + PANEL + " .ds-dl dt{font-size:11px}" +
        "#" + PANEL + " .ds-chiffre{font-size:26px!important}body.ds-imprime-dossier{padding-top:0}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function init() {
    if (!demarre) {
      demarre = true;
      style();
      ecrirePanneau();
      return;
    }
    // Les autres outils ont pu écrire depuis la dernière visite : le résumé
    // est relu à chaque ouverture. Un aperçu d'import en cours reste en place.
    resume();
  }

  function surveiller() {
    var pn = document.getElementById(PANEL);
    if (!pn) return;
    // La classe posée sur le corps dit à la feuille d'impression que c'est le
    // dossier qui est à l'écran : les autres panneaux s'impriment comme avant.
    function suivre() {
      document.body.classList.toggle("ds-imprime-dossier", !pn.hidden);
      if (!pn.hidden) init();
    }
    new MutationObserver(suivre).observe(pn, { attributes: true, attributeFilter: ["hidden"] });
    suivre();
  }

  // Exposé pour les vérifications automatiques : l'examen d'un fichier, sans
  // rien écrire, et le dossier tel qu'il serait téléchargé.
  window.DOSSIER = { format: FORMAT, version: VERSION, examiner: examiner, actuel: function () { return dossierActuel().contenu; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", surveiller);
  else surveiller();
})();
