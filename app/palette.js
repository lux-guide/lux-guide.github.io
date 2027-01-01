// Recherche universelle : une seule barre qui atteint tout le site.
//
// Le site a grandi par onglets, et chacun a sa propre barre : les fiches, les
// questions, les communes. Qui cherche « caution » doit d'abord deviner dans
// quel onglet le mot se trouve. Ici on tape, et les outils, les fiches, les
// questions, les communes et les avantages répondent ensemble, rangés par
// nature. La dernière ligne passe toujours la main à l'assistant : la
// recherche par mots ne rend jamais une impasse.
//
// Elle s'ouvre par Ctrl+K ou Cmd+K, par « / » quand aucun champ n'a le focus,
// et par le bouton à la loupe de l'en-tête (écrit par app/entete.js).
//
// Module autonome, comme trouver.js : style injecté, aucune dépendance vers
// ui.js en dehors de window.UI.demanderAssistant. Il sert aussi les rubriques
// qui vivent dans leur propre page (prevoyance/, immatriculation/). Là, les
// données du guide ne sont pas chargées : elles le sont à la première
// ouverture, et si le chargement échoue la recherche se limite aux outils et
// renvoie vers le guide avec la saisie (#chercher/<mots>).
//
// Deux ancres sont lues par ce fichier quand on arrive sur le guide :
//   #chercher/<mots>          ouvre la recherche sur ces mots ;
//   #aller/<nature>/<id>      ouvre directement un résultat choisi depuis une
//                             autre page (question, commune, frontalier, avantage,
//                             assistant), ce que ui.js ne sait pas faire seul.

(function () {
  "use strict";

  var STOCKAGE = "luxguide.palette.v1";
  var MAX_GROUPE = 5;
  var MAX_RECENTS = 5;

  // Les mêmes adresses que les modules qui chargent déjà ces fichiers, pour
  // que le cache du navigateur serve aux deux.
  var URL_LIEUX = "app/carte_accueil.js?v=4";
  var URL_COMMUNES = "cartes/communes_kb.js?v=6";
  // Les 906 communes de l'autre côté de la frontière : 120 Ko une fois
  // compressées, donc jamais demandées d'avance (voir frontaliersVoulus).
  var URL_FRONTALIERS = "cartes/frontaliers_kb.js?v=1";
  var URL_GUIDE = ["app/fiches/vehicule.js?v=12", "app/kb.js?v=107", "app/avantages.js?v=12"];

  var entete = document.getElementById("entete");
  var racine = entete ? (entete.getAttribute("data-racine") || "") : "";
  var surGuide = racine === "";
  var courant = entete ? (entete.getAttribute("data-courant") || "") : "";
  var MAC = /Mac|iPhone|iPad|iPod/.test(navigator.platform || "");

  // ---------- Texte ----------

  // La même règle que la recherche des fiches (normaliser, dans app/chat.js) :
  // minuscules, sans accent, et tout ce qui n'est ni lettre ni chiffre devient
  // une espace. Recopiée ici parce que chat.js n'est pas chargé dans les
  // rubriques à part. En plus : les lettres liées, que la décomposition
  // Unicode ne défait pas. Jœuf devenait « j uf », et Ließem « lie em ».
  function normaliser(s) {
    return String(s || "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  // Les mots qui ne portent pas de sens, repris de chat.js. Ils ne sont
  // ignorés que s'il reste autre chose : « a » seul est une saisie en cours.
  var VIDES = ["le", "la", "les", "un", "une", "des", "de", "du", "au", "aux", "et", "ou", "a", "en",
    "pour", "dans", "sur", "par", "avec", "est", "sont", "il", "elle", "je", "tu", "nous", "vous",
    "ils", "que", "qui", "quoi", "comment", "quand", "combien", "mon", "ma", "mes", "ce", "cette",
    "ces", "son", "sa", "ses", "y", "d", "l", "n", "s"];

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Le singulier d'un mot saisi au pluriel : « impots » trouve « impot »,
  // « parentaux » trouve « parental ». Le sens inverse n'a pas besoin de
  // règle, la recherche se fait par début de mot.
  function singulier(t) {
    if (t.length > 4 && t.slice(-3) === "aux") return t.slice(0, -3) + "al";
    if (t.length > 3 && (t.slice(-1) === "s" || t.slice(-1) === "x")) return t.slice(0, -1);
    return t;
  }

  var MARQUE_IMPOSE = "imposefiscal";
  // Les mots d'une même idée que ni le début de mot ni le singulier ne
  // rapprochent : on tape « impôt », la fiche écrit « imposé ». Une liste
  // courte et des mots entiers, pas une troncature : « impo » ramenait
  // « important ». Ils ne comptent que dans un titre, un résumé ou un mot-clé,
  // comme un mot corrigé (voir qualite).
  // « imposé » a sa marque à lui, posée par champ() : le mot nu ramenait la
  // fiche du véhicule (« un ordre imposé »).
  var IMPOSE = [MARQUE_IMPOSE, "imposee", "imposees", "imposable", "imposables", "imposition"];
  // Dans un seul sens : « imposition » trouve déjà ses fiches, et y ajouter
  // toutes celles qui disent « impôt » les noyait.
  var PARENTS = { impot: IMPOSE };

  // Un terme et ses variantes, de la plus exacte à la plus tolérante. « c »
  // retire la dernière lettre : un accord ou un pluriel que la règle ci-dessus
  // ne connaît pas (« fiscale » trouve « fiscal ») ne doit pas vider la liste.
  // « f », les mots voisins à une faute près, est posé plus tard par
  // corriger(), et seulement quand le mot tapé n'existe nulle part.
  function termesDe(q) {
    var mots = normaliser(q).split(" ").filter(function (m) { return m.length > 0; });
    var pleins = mots.filter(function (m) { return VIDES.indexOf(m) === -1; });
    if (pleins.length) mots = pleins;
    return mots.map(function (t) {
      var s = singulier(t);
      return { t: t, s: s !== t ? s : null, v: PARENTS.hasOwnProperty(s) ? PARENTS[s] : null, c: t.length >= 5 ? t.slice(0, -1) : null };
    });
  }

  // Le terme raccourci d'une lettre ne vaut que pour un mot de sa taille, à
  // une lettre près : « impo », tiré de « impot », rencontrait « imposé »,
  // « important » et « imposition », et la recherche les montrait coloriés.
  function debutCourt(champ, c) {
    var p = champ.indexOf(" " + c), fin;
    while (p !== -1) {
      fin = champ.indexOf(" ", p + 1);
      if (fin - p - 1 <= c.length + 1) return true;
      p = champ.indexOf(" " + c, p + 1);
    }
    return false;
  }

  // ---------- Une faute de frappe ----------
  //
  // « loyr », « comune », « impto » : une lettre manquante, en trop, changée,
  // ou deux lettres voisines inversées. La correction ne se cherche que
  // lorsque le mot tapé ne commence aucun mot du site : tant qu'une saisie
  // mène quelque part, elle n'est pas une faute, et « caution » ne doit pas
  // se mettre à trouver autre chose que ce qu'il trouvait. Les mots voisins
  // sont pris dans le vocabulaire du site lui-même, jamais dans un
  // dictionnaire : on ne propose que ce qui existe ici.

  // Sous l'exact (1), le début de mot (0,9), le singulier (0,8) et l'accord
  // (0,55) : un mot corrigé passe toujours après un mot trouvé tel quel.
  var Q_FAUTE = 0.45;
  // Un mot de la même idée : entre l'accord et la faute rattrapée.
  var Q_PARENT = 0.5;
  var MAX_VOISINS = 4;
  var vocabulaire = null, corrections = {};
  // Levé par chercher() quand la correction n'a rien donné dans les titres,
  // les résumés et les mots-clés : mieux vaut alors un passage dans un corps
  // de fiche qu'une liste vide. Jamais levé tant qu'il y a un résultat.
  var fautePartout = false;

  // Les mots de tout l'index, avec le nombre de champs où chacun paraît.
  function lireVocabulaire() {
    var v = {};
    Object.keys(index).forEach(function (g) {
      // Neuf cents noms de villages ne doivent ni corriger une faute sur un
      // mot du site, ni faire croire qu'un mot mal tapé existe.
      if (g === "frontalier") return;
      index[g].forEach(function (e) {
        e.champs.forEach(function (c) {
          c[0].split(" ").forEach(function (m) { if (m) v[m] = (v[m] || 0) + 1; });
        });
      });
    });
    return v;
  }

  // Vrai quand une seule retouche sépare a de b : une lettre ajoutée, retirée
  // ou remplacée, ou deux lettres voisines échangées. La première lettre doit
  // être la bonne : on se trompe rarement dessus, et l'exiger écarte
  // « pension » quand on a tapé « tension ».
  function uneFaute(a, b) {
    var la = a.length, lb = b.length, i = 0, j, k;
    if (a === b || Math.abs(la - lb) > 1 || a.charAt(0) !== b.charAt(0)) return false;
    while (i < la && i < lb && a.charAt(i) === b.charAt(i)) i++;
    if (la === lb) {
      if (a.slice(i + 1) === b.slice(i + 1)) return true;
      return a.charAt(i) === b.charAt(i + 1) && a.charAt(i + 1) === b.charAt(i) && a.slice(i + 2) === b.slice(i + 2);
    }
    j = la > lb ? i + 1 : i; k = la > lb ? i : i + 1;
    return a.slice(j) === b.slice(k);
  }

  // Les mots du site à une faute du mot tapé, les plus fréquents d'abord.
  // Rend false quand le mot tapé existe, null quand rien ne lui ressemble.
  // Le mot visé a cinq lettres au moins : en dessous, tout est voisin de tout
  // (« bail », « bain », « mail »). Le mot tapé peut donc en avoir quatre,
  // quand il lui manque une lettre.
  function voisins(t) {
    if (t.length < 4 || /[0-9]/.test(t)) return null;
    if (corrections.hasOwnProperty(t)) return corrections[t];
    if (!vocabulaire) vocabulaire = lireVocabulaire();
    var mots = Object.keys(vocabulaire), i, m, out = [];
    for (i = 0; i < mots.length; i++) {
      m = mots[i];
      // Le mot existe, ou commence un mot qui existe : pas une faute.
      if (m.indexOf(t) === 0) { corrections[t] = false; return false; }
      if (m.length >= 5 && uneFaute(t, m)) out.push(m);
    }
    // « loyrs » ressemble à « loyers » : c'est « loyer » qu'il faut chercher,
    // sinon le singulier, présent partout, ne remonte pas.
    out = out.map(function (m) { var s = singulier(m); return vocabulaire[s] ? s : m; });
    out.sort(function (a, b) { return vocabulaire[b] - vocabulaire[a] || a.length - b.length; });
    // « impot » suffit à trouver « impots » : la recherche se fait par début de mot.
    out = out.filter(function (m, n) {
      if (out.indexOf(m) !== n) return false;
      for (var k = 0; k < out.length; k++) if (k !== n && m.length > out[k].length && m.indexOf(out[k]) === 0) return false;
      return true;
    }).slice(0, MAX_VOISINS);
    corrections[t] = out.length ? out : null;
    return corrections[t];
  }

  function corriger(termes) {
    termes.forEach(function (x) {
      var f = voisins(x.t);
      // Le pluriel d'un mot mal tapé : « loyrs » se corrige depuis « loyr ».
      if (f === null && x.s) f = voisins(x.s);
      x.f = f || null;
    });
    return termes;
  }

  // Qualité de la rencontre entre un terme et un champ, de 0 à 1. Le champ
  // commence par une espace et ses mots sont séparés d'une seule espace : un
  // début de mot se cherche donc par " " + terme.
  // faible : le champ pèse trop peu pour qu'un mot corrigé y compte. Une
  // faute rattrapée dans un titre, un résumé ou un mot-clé est un résultat ;
  // rattrapée au fil d'un corps de fiche, elle ferait remonter tout le site.
  function qualite(terme, champ, faible) {
    if (champ.indexOf(" " + terme.t + " ") !== -1) return 1;
    if (champ.indexOf(" " + terme.t) !== -1) return 0.9;
    if (terme.s && champ.indexOf(" " + terme.s) !== -1) return 0.8;
    if (terme.c && debutCourt(champ, terme.c)) return 0.55;
    if (terme.v && !faible) {
      for (var j = 0; j < terme.v.length; j++) if (champ.indexOf(" " + terme.v[j] + " ") !== -1) return Q_PARENT;
    }
    if (terme.f && (!faible || fautePartout)) {
      for (var k = 0; k < terme.f.length; k++) if (champ.indexOf(" " + terme.f[k]) !== -1) return Q_FAUTE;
    }
    // Au milieu d'un mot, à partir de quatre lettres seulement : en dessous,
    // tout ressemble à tout.
    if (terme.t.length >= 4 && champ.indexOf(terme.t) !== -1) return 0.4;
    return 0;
  }

  // Note d'une entrée : chaque terme doit se trouver quelque part (ET), et
  // compte pour le champ le plus fort où il se trouve. Le titre pèse dix fois
  // le corps : celui qui tape le nom d'une fiche veut cette fiche d'abord.
  function noter(e, termes, phrase) {
    var total = 0, i, j, m, v, autres;
    for (i = 0; i < termes.length; i++) {
      m = 0; autres = 0;
      for (j = 0; j < e.champs.length; j++) {
        v = qualite(termes[i], e.champs[j][0], e.champs[j][1] < 3) * e.champs[j][1];
        autres += v;
        if (v > m) m = v;
      }
      if (m === 0) return 0;
      // Les autres champs départagent : entre deux titres qui contiennent le
      // mot, celui dont le texte en parle aussi passe devant.
      total += m + (autres - m) * 0.1;
    }
    // Une rencontre faible dans un texte long (un bout de mot, au fil du
    // corps) n'est pas un résultat.
    if (total / termes.length < (fautePartout ? 0.4 : 0.5)) return 0;
    var titre = e.champs[0][0];
    if (titre.indexOf(" " + phrase) === 0) total += 5;
    else if (termes.length > 1 && titre.indexOf(" " + phrase) !== -1) total += 3;
    if (titre === " " + phrase + " ") total += 6;
    return total;
  }

  // Surligne dans un texte, accents compris, les mots que la saisie a
  // rencontrés. Le travail se fait mot par mot : la position d'une lettre
  // n'est pas la même avant et après le retrait des accents.
  function surligner(texte, termes) {
    if (!termes || !termes.length) return esc(texte);
    var re = /[A-Za-z0-9\u00C0-\u024F]+/g, h = "", dernier = 0, m;
    while ((m = re.exec(texte))) {
      var mot = m[0], n = normaliser(mot), debut = -1, long = 0, i, k, cands, p;
      for (i = 0; i < termes.length; i++) {
        cands = [termes[i].t, termes[i].s, termes[i].c].concat(termes[i].f || [], termes[i].v || []);
        for (k = 0; k < cands.length; k++) {
          if (!cands[k]) continue;
          p = n.indexOf(cands[k]);
          // La variante raccourcie d'une lettre ne se montre que sur un mot
          // de sa taille, à une lettre près, comme elle se cherche (voir
          // debutCourt) : « impo », tiré de « impot », coloriait « imposé ».
          if (k === 2 && n.length > cands[k].length + 1) continue;
          if (p === 0 || (p > 0 && k === 0 && cands[k].length >= 4)) {
            if (cands[k].length > long) { debut = p; long = cands[k].length; }
            break;
          }
        }
      }
      h += esc(texte.slice(dernier, m.index));
      if (debut === -1) h += esc(mot);
      // Une terminaison courte (pluriel, accord) part avec le mot : « crèches »
      // à moitié coloré se lit comme une erreur.
      else if (n.length !== mot.length || (debut === 0 && n.length - long <= 2)) h += "<mark>" + esc(mot) + "</mark>";
      else h += esc(mot.slice(0, debut)) + "<mark>" + esc(mot.slice(debut, debut + long)) + "</mark>" + esc(mot.slice(debut + long));
      dernier = m.index + mot.length;
    }
    return h + esc(texte.slice(dernier));
  }

  // Coupe un texte en phrases. Un point ne termine une phrase que s'il est
  // suivi d'une espace : « guichet.lu » et « 1.5 » restent entiers.
  function phrases(texte) {
    var out = [], d = 0, i, c;
    for (i = 0; i < texte.length; i++) {
      c = texte.charAt(i);
      if ((c === "." || c === "?" || c === "!") && (i + 1 === texte.length || texte.charAt(i + 1) === " ")) {
        out.push(texte.slice(d, i + 1).trim());
        d = i + 1;
      }
    }
    if (d < texte.length && texte.slice(d).trim()) out.push(texte.slice(d).trim());
    return out;
  }

  // Ramène une phrase à une ligne de lecture, autour du premier mot trouvé
  // quand il est loin du début.
  function raccourcir(p, termes, max) {
    if (p.length <= max) return p;
    // La position se lit dans le texte d'origine, mot par mot : celle du
    // texte sans accent ni ponctuation n'est pas la même.
    var re = /[A-Za-z0-9\u00C0-\u024F]+/g, pos = -1, m, n, i;
    while (pos === -1 && (m = re.exec(p))) {
      n = " " + normaliser(m[0]) + " ";
      for (i = 0; i < termes.length; i++) if (qualite(termes[i], n) > 0.4) { pos = m.index; break; }
    }
    if (pos < max * 0.6) return p.slice(0, p.lastIndexOf(" ", max)) + "…";
    var d = p.lastIndexOf(" ", Math.max(0, pos - 40)) + 1;
    if (p.length - d < max) d = p.indexOf(" ", p.length - max) + 1;
    var f = d + max >= p.length ? p.length : p.lastIndexOf(" ", d + max);
    return "…" + p.slice(d, f) + (f < p.length ? "…" : "");
  }

  // La phrase d'une liste qui rencontre le plus de termes, la première en
  // cas d'égalité. null si aucune n'en rencontre.
  function meilleurePhrase(liste, termes) {
    var best = null, bn = 0, i, j, n, c;
    for (i = 0; i < liste.length; i++) {
      n = champ(liste[i], 0)[0];
      c = 0;
      for (j = 0; j < termes.length; j++) c += qualite(termes[j], n);
      // 0,4 est un bout de mot : pas de quoi préférer cette phrase au résumé.
      if (c > bn && c > 0.4) { bn = c; best = liste[i]; if (c >= termes.length * 0.9) break; }
    }
    return best;
  }

  // ---------- Les entrées ----------

  var CATS = { "Sante": "Santé", "Impots": "Impôts", "Mobilite": "Mobilité" };
  function libelleCat(c) { return CATS[c] || c || ""; }

  // Un salaire, un revenu, un couple « imposé » : le participe et son nom, pas
  // le verbe ni « un ordre imposé ».
  function champ(texte, poids) {
    var n = " " + normaliser(texte) + " ";
    if (n.indexOf(" impose ") !== -1 && /(salaire|revenus?|couple|contribuable|personne|reste|restent|est|sont) imposés?(?![a-zà-ÿ])/i.test(texte)) n += MARQUE_IMPOSE + " ";
    return [n, poids];
  }

  // Toutes les chaînes d'un objet, pour les fiches guidées dont le contenu
  // n'est pas une liste de paragraphes.
  function chaines(o, out) {
    if (typeof o === "string") out.push(o);
    else if (o && typeof o === "object") Object.keys(o).forEach(function (k) { chaines(o[k], out); });
    return out;
  }

  // Empreinte courte d'une question, pour la désigner dans une adresse sans
  // y recopier la phrase entière.
  function empreinte(s) {
    var h = 5381, i;
    for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  // Les outils : les entrées du menu, lues dans l'en-tête et non recopiées.
  // Une section ajoutée au menu apparaît ici sans rien toucher.
  function outils() {
    var liste = [
      { g: "outil", id: "accueil", titre: "Accueil", sous: "Le point de départ, la recherche et votre avancement", meta: "", panneau: "accueil" }
    ];
    var fam = (window.Entete && window.Entete.familles) || [];
    fam.forEach(function (f) {
      (f.items || []).forEach(function (it) {
        liste.push({ g: "outil", id: it.panneau || it.rubrique, titre: it.nom, sous: it.aide, meta: f.libelle,
          panneau: it.panneau || null, page: it.page || null, rubrique: it.rubrique || null });
      });
    });
    // Le chatbot est caché de la barre (ASSISTANT_VISIBLE, app/entete.js) : la palette suit.
    if (document.querySelector(".tab-assistant")) liste.push({ g: "outil", id: "assistant", titre: "Poser une question", sous: "Vos mots sont comparés aux fiches et aux questions du guide", meta: "", panneau: "assistant" });
    liste.push({ g: "outil", id: "admin", titre: "Paramètres", sous: "Thème, profil, vos données enregistrées", meta: "", panneau: "admin" });
    liste.forEach(function (o) {
      o.champs = [champ(o.titre, 10), champ(o.sous, 4), champ(o.meta, 3)];
    });
    return liste;
  }

  var index = { outil: [], fiche: [], question: [], commune: [], frontalier: [], avantage: [] };
  var signature = "";

  // L'index se refait à l'ouverture quand les données ont changé : les fiches
  // se modifient depuis les paramètres, et les communes arrivent plus tard.
  function indexer() {
    var kb = window.KB, co = window.COMMUNES, av = window.AVANTAGES;
    var sig = [kb && kb.fiches ? kb.fiches.length : 0, kb && kb.faq ? kb.faq.length : 0,
      co && co.communes ? co.communes.length : 0, window.CARTE_ACCUEIL ? 1 : 0, av && av.liste ? av.liste.length : 0,
      window.Entete && window.Entete.familles ? window.Entete.familles.length : 0].join("/");
    // Les fiches peuvent changer sans changer de nombre : elles sont relues à
    // chaque ouverture, c'est quelques millisecondes.
    index.outil = outils();
    vocabulaire = null; corrections = {};
    var titres = {}, cats = {};
    index.fiche = (kb && kb.fiches ? kb.fiches : []).map(function (f) {
      titres[f.id] = f.titre; cats[f.id] = f.cat;
      var corps = [], inter = [];
      (f.corps || []).forEach(function (p) {
        if (typeof p === "string") corps.push(p);
        else if (p && p.h) inter.push(p.h);
      });
      if (f.guide) chaines(f.guide, corps);
      return { g: "fiche", id: f.id, titre: f.titre, sous: f.resume || "", meta: libelleCat(f.cat),
        textes: [f.resume || ""].concat(corps),
        champs: [champ(f.titre, 10), champ((f.tags || []).join(" "), 7), champ(f.resume, 4),
          champ(inter.join(" "), 3), champ(f.cat, 3), champ(corps.join(" "), 1)] };
    });
    index.question = (kb && kb.faq ? kb.faq : []).map(function (x) {
      return { g: "question", id: empreinte(x.q), titre: x.q, sous: x.a || "", meta: libelleCat(cats[x.fiche]),
        fiche: x.fiche, textes: [x.a || ""],
        champs: [champ(x.q, 10), champ(x.a, 2), champ(titres[x.fiche] || "", 2)] };
    });
    if (sig !== signature) {
      index.commune = (co && co.communes ? co.communes : []).map(function (c) {
        var de = /^[AEIOUYH]/i.test(normaliser(c.canton)) ? "Canton d'" : "Canton de ";
        return { g: "commune", id: c.nom, titre: c.nom, sous: c.canton ? de + c.canton : "", meta: "",
          champs: [champ(c.nom, 10), champ(c.canton, 3)] };
      });
      // Un village ou un quartier ouvre sa commune : « Bereldange » mène à Walferdange.
      var parNom = {}, L = (window.CARTE_ACCUEIL && window.CARTE_ACCUEIL.lieux) || {};
      index.commune.forEach(function (c) { parNom[c.id] = c; });
      Object.keys(L).forEach(function (nom) {
        if (!parNom[nom]) return;
        L[nom].split("|").forEach(function (x) {
          index.commune.push({ g: "commune", id: nom, titre: x, lieu: true, meta: "",
            sous: nom === "Luxembourg" ? "Quartier de Luxembourg-Ville" : "Commune " + (/^[AEIOUÉ]/.test(nom) ? "d'" : "de ") + nom, champs: [champ(x, 9)] });
        });
      });
      var moments = {};
      (av && av.moments ? av.moments : []).forEach(function (m) { moments[m[0]] = m[1]; });
      index.avantage = (av && av.liste ? av.liste : []).map(function (a) {
        return { g: "avantage", id: a.id, titre: a.titre, sous: [a.chiffre, a.sous].filter(Boolean).join(" ") ,
          meta: moments[a.moment] || "", textes: [a.texte || "", a.savoir || ""],
          champs: [champ(a.titre, 10), champ((a.chiffre || "") + " " + (a.sous || ""), 3),
            champ((a.texte || "") + " " + (a.savoir || ""), 2), champ(moments[a.moment] || "", 2)] };
      });
      signature = sig;
    }
  }

  // Les communes frontalières, une fois leur base chargée. Le pays entre dans
  // l'identifiant : la carte a un territoire par pays, il faut savoir lequel ouvrir.
  var AUTRES_NOMS = { Trier: "Trèves" };
  function indexerFrontaliers() {
    var F = window.FRONTALIERS;
    if (!F || !F.zones || index.frontalier.length) return;
    index.frontalier = F.zones.map(function (z) {
      var pays = (F.pays && F.pays[z.pays]) || z.canton || "", autre = AUTRES_NOMS[z.nom] || "";
      return { g: "frontalier", id: String(z.pays).toLowerCase() + "/" + z.nom, titre: z.nom, autre: autre,
        sous: pays + (autre ? ", " + autre + " en français" : "") + ". Ses chiffres sur la carte de la zone frontalière", meta: "",
        champs: [champ(z.nom, 10), champ(autre, 9), champ(pays, 3)] };
    });
  }

  // ---------- Chargement des données ----------

  function charger(url, ok, ko) {
    var n = document.createElement("script");
    n.src = racine + url;
    n.onload = ok; n.onerror = ko;
    document.head.appendChild(n);
  }

  var demande = false, horsLigne = false;

  // La barre de l'accueil cherche aussi ici (window.PALETTE.lieux), sans ouvrir
  // la boîte : elle est prévenue quand une base arrive, pour se redessiner.
  var suiveur = null;
  function prevenir() { if (suiveur) suiveur(); }

  // Sur le guide, il ne manque que les communes, que les cartes chargent à
  // leur première ouverture. Dans une rubrique à part, il manque tout : on le
  // charge dans l'ordre (kb.js lit la fiche véhicule), et un échec n'empêche
  // pas de chercher dans ce qui est arrivé.
  function chargerDonnees() {
    if (demande) return;
    demande = true;
    var file = [];
    if (!window.KB) file = file.concat(URL_GUIDE.filter(function (u) {
      if (u.indexOf("vehicule") !== -1) return !(window.FICHES && window.FICHES.vehicule);
      return !(u.indexOf("avantages") !== -1 && window.AVANTAGES);
    }));
    else if (!window.AVANTAGES) file.push(URL_GUIDE[2]);
    if (!window.CARTE_ACCUEIL) file.push(URL_LIEUX);
    if (!window.COMMUNES) file.push(URL_COMMUNES);
    function suite() {
      if (ouvert) { indexer(); rendre(); }
      prevenir();
      if (!file.length) return;
      var u = file.shift();
      charger(u, suite, function () { horsLigne = true; suite(); });
    }
    suite();
  }

  // La base des voisins n'est demandée que si la saisie en a besoin : un mot
  // que rien ne commence sur le site (« villerupt »), ou un lieu que la fiche
  // du frontalier nomme (« thionville », « metz »). « caution » ne la charge
  // jamais, un mot mal tapé que le site sait corriger non plus.
  var frontaliers = "non";
  function frontaliersVoulus(termes) {
    // Tant que le guide et les communes ne sont pas lus, tout mot est inconnu.
    if (!window.KB || !window.COMMUNES || !index.commune.length) return false;
    var f = (window.KB.fiches || []).filter(function (x) { return x.id === "frontalier"; })[0];
    var lieux = ((f && f.tags) || []).filter(function (t) { return /^[A-ZÀ-Ý][a-zà-ÿ]{3}/.test(t); }).map(normaliser);
    return termes.some(function (x) {
      return x.t.length >= 4 && !/[0-9]/.test(x.t) && (voisins(x.t) === null || lieux.indexOf(x.t) !== -1);
    });
  }
  function chargerFrontaliers() {
    if (frontaliers !== "non") return;
    function pret() { frontaliers = "oui"; indexerFrontaliers(); if (ouvert) rendre(); prevenir(); }
    if (window.FRONTALIERS) { pret(); return; }
    frontaliers = "encours";
    charger(URL_FRONTALIERS, pret, function () { frontaliers = "echec"; if (ouvert) rendre(); });
  }

  // ---------- Récents ----------

  function lireRecents() {
    try {
      var l = JSON.parse(localStorage.getItem(STOCKAGE) || "[]");
      return Array.isArray(l) ? l.filter(function (r) { return r && r.g && r.id && r.titre; }).slice(0, MAX_RECENTS) : [];
    } catch (e) { return []; }
  }

  function retenir(e) {
    if (e.g === "assistant" || e.g === "guide") return;
    var l = lireRecents().filter(function (r) { return !(r.g === e.g && r.id === e.id); });
    var r = { g: e.g, id: e.id, titre: e.titre, sous: e.sous ? String(e.sous).slice(0, 140) : "", meta: e.meta || "" };
    if (e.fiche) r.fiche = e.fiche;
    if (e.panneau) r.panneau = e.panneau;
    if (e.page) r.page = e.page;
    if (e.rubrique) r.rubrique = e.rubrique;
    l.unshift(r);
    try { localStorage.setItem(STOCKAGE, JSON.stringify(l.slice(0, MAX_RECENTS))); } catch (err) { /* stockage indisponible */ }
  }

  // ---------- Recherche ----------

  var GROUPES = [
    ["outil", "Outils"], ["fiche", "Fiches"], ["question", "Questions"],
    ["commune", "Communes"], ["frontalier", "Communes frontalières"], ["avantage", "Avantages"]
  ];

  // La saisie est-elle le nom d'une commune ? « esch sur alzette » se compare
  // en entier, petits mots compris : une fois retirés, « esch alzette » ne se
  // trouvait plus dans le nom, et une fiche passait devant. « mondorf » et
  // « esch sur al » valent aussi, pour les cent communes du pays : le début
  // du nom, coupé entre deux mots ou déjà long de deux.
  function estLeNom(e, dit) {
    if (e.g !== "commune" && e.g !== "frontalier") return false;
    var n = normaliser(e.titre);
    if (n === dit || (e.autre && normaliser(e.autre) === dit)) return true;
    if (e.g !== "commune") return false;
    return (dit.length >= 5 && n.indexOf(dit + " ") === 0) || (dit.indexOf(" ") > 0 && n.indexOf(dit) === 0);
  }

  // Rend les groupes à afficher : [{ titre, items: [{ e, titreH, sousH }] }].
  function chercher(q) {
    var termes = termesDe(q), groupes = [];
    corriger(termes);
    if (!termes.length) {
      var rec = lireRecents();
      if (rec.length) groupes.push({ titre: "Récents", recents: true, items: rec.map(function (r) {
        return { e: r, titreH: esc(r.titre), sousH: esc(r.sous || "") };
      }) });
      groupes.push({ titre: "Outils", items: index.outil.map(function (o) {
        return { e: o, titreH: esc(o.titre), sousH: esc(o.sous) };
      }) });
      return groupes;
    }
    var phrase = termes.map(function (t) { return t.t; }).join(" "), dit = normaliser(q);
    var corrige = termes.some(function (t) { return t.f; });
    fautePartout = false;
    function passe() {
      GROUPES.forEach(function (g) {
        var notes = [], nomme = false;
        index[g[0]].forEach(function (e, i) {
          var s = noter(e, termes, phrase);
          if (s > 0 && estLeNom(e, dit)) { s += 20; nomme = true; }
          if (s > 0) notes.push({ e: e, s: s, i: i });
        });
        if (!notes.length) return;
        // À note égale, le titre le plus court : il est le plus proche de ce
        // qui a été tapé.
        notes.sort(function (a, b) { return b.s - a.s || a.e.titre.length - b.e.titre.length || a.i - b.i; });
        groupes.push({ titre: g[1], total: notes.length, nomme: nomme, items: notes.slice(0, MAX_GROUPE).map(function (x) {
          var e = x.e, sous = e.sous;
          // La phrase qui contient les mots cherchés, quand il y en a une : on
          // voit pourquoi la fiche est là avant de l'ouvrir.
          if (e.textes) {
            var p = meilleurePhrase(e.textes.reduce(function (acc, t) { return acc.concat(phrases(t)); }, []), termes);
            sous = raccourcir(p || phrases(sous)[0] || sous, termes, 150);
          }
          return { e: e, titreH: surligner(e.titre, termes), sousH: surligner(sous, termes) };
        }) });
      });
    }
    passe();
    if (!groupes.length && corrige) { fautePartout = true; passe(); fautePartout = false; }
    // Qui tape le nom exact d'une commune la cherche elle : son groupe passe
    // devant les outils et les fiches qui la citent. Les autres ne bougent pas.
    return groupes.filter(function (g) { return g.nomme; }).concat(groupes.filter(function (g) { return !g.nomme; }));
  }

  // ---------- Ouvrir un résultat ----------

  function aller(panneau) {
    var b = document.getElementById(panneau === "admin" ? "admin-btn" : "tab-" + panneau);
    if (b) b.click(); else window.location.hash = "#" + panneau;
  }

  function poserAncre(a) {
    // Même ancre : hashchange ne se déclenche pas, on force le passage.
    if (window.location.hash === a) window.location.hash = "";
    window.location.hash = a;
  }

  // Attend qu'un élément existe : les panneaux se dessinent à leur ouverture,
  // parfois après un chargement.
  function attendre(trouver, fait, essais) {
    var x = trouver();
    if (x) { fait(x); return; }
    if ((essais || 0) > 40) return;
    setTimeout(function () { attendre(trouver, fait, (essais || 0) + 1); }, 80);
  }

  function doux() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  }

  // Après une ouverture au clavier, le focus doit se trouver dans ce qu'on
  // vient d'ouvrir, pas rester sur un bouton de l'en-tête.
  function viser(n, bloc) {
    if (!n) return;
    if (!n.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SUMMARY)$/.test(n.tagName)) n.setAttribute("tabindex", "-1");
    n.setAttribute("data-pal-vise", "");
    try { n.focus({ preventScroll: true }); } catch (e) { n.focus(); }
    if (bloc && n.scrollIntoView) n.scrollIntoView({ block: bloc, behavior: doux() });
    n.classList.add("pal-eclat");
    setTimeout(function () { n.classList.remove("pal-eclat"); }, 1800);
  }

  function viserPanneau() {
    setTimeout(function () {
      var p = document.querySelector(".panel:not([hidden])");
      if (!p) return;
      if (!p.hasAttribute("tabindex")) p.setAttribute("tabindex", "-1");
      p.setAttribute("data-pal-vise", "");
      try { p.focus({ preventScroll: true }); } catch (e) { p.focus(); }
    }, 60);
  }

  function ouvrirQuestion(id) {
    aller("faq");
    // Un filtre ou un thème resté choisi cacherait la question qu'on ouvre.
    var qf = document.getElementById("q-faq"), tous = document.querySelector("#faq-themes .chip");
    if (tous && !tous.classList.contains("actif")) tous.click();
    if (qf && qf.value) {
      qf.value = "";
      qf.dispatchEvent(new Event("input", { bubbles: true }));
    }
    attendre(function () {
      var l = document.querySelectorAll("#faq-liste details.faq-item"), i, s;
      for (i = 0; i < l.length; i++) {
        s = l[i].querySelector("summary");
        if (s && empreinte(s.textContent) === id) return l[i];
      }
      return null;
    }, function (d) {
      d.hidden = false;
      d.open = true;
      var s = d.querySelector("summary");
      s.setAttribute("data-pal-vise", "");
      try { s.focus({ preventScroll: true }); } catch (e) { s.focus(); }
      d.scrollIntoView({ block: "center", behavior: doux() });
      d.classList.add("pal-eclat");
      setTimeout(function () { d.classList.remove("pal-eclat"); }, 1800);
    });
  }

  function ouvrirAvantage(id) {
    aller("avantages");
    attendre(function () {
      var c = document.getElementById("avantage-" + id);
      if (c) return c;
      // Un filtre actif cache la carte : on le lève. Les boutons sont
      // redessinés à chaque clic, d'où une recherche à chaque essai.
      var mode = document.querySelector('#avantages-modes [aria-pressed="true"]');
      if (mode) mode.click();
      var tous = document.querySelector("#avantages-chips .chip");
      if (tous && tous.getAttribute("aria-pressed") !== "true") tous.click();
      return document.getElementById("avantage-" + id);
    }, function (c) { viser(c, "center"); });
  }

  function ouvrirCommune(nom) {
    // Le portrait en phrases d'abord : il mène ensuite à la carte chiffrée,
    // au budget et aux lignes. ui.js ouvre le panneau, app/portrait.js lit le nom.
    poserAncre("#portrait/" + encodeURIComponent(nom));
    viserPanneau();
  }

  // Une commune de l'autre côté de la frontière : la carte chiffrée, sur son
  // territoire. window.CARTES.montrer ne connaît que les communes du pays ; on
  // passe donc par les commandes de la carte elle-même, le bouton du pays puis
  // la ligne de la commune, comme le ferait la personne. Si la ligne ne vient
  // pas, on reste sur le bon territoire.
  function ouvrirFrontalier(id) {
    var i = id.indexOf("/"), pays = id.slice(0, i), nom = id.slice(i + 1), relance = false;
    if (i !== 2 || ["fr", "be", "de"].indexOf(pays) === -1) return;
    aller("cartes");
    viserPanneau();
    function bouton(code) { return document.querySelector('#panel-cartes [data-couche="' + code + '"]'); }
    function rangee() {
      var l = document.querySelectorAll("#panel-cartes tr[data-nom]"), k;
      for (k = 0; k < l.length; k++) if (l[k].getAttribute("data-nom") === nom) return l[k];
      return null;
    }
    function choisirPays() {
      attendre(function () { return bouton(pays) || bouton("fr") || bouton("be") || bouton("de"); }, function (b) {
        b.click();
        // Le bouton « Zone frontalière » mène au dernier pays vu : les trois
        // pays ne s'affichent qu'une fois la frontière passée.
        attendre(function () { return bouton("fr") && bouton("be") && bouton("de") ? bouton(pays) : null; }, function (p) {
          if (!p.classList.contains("actif")) p.click();
          choisirLigne(0);
        }, -80);
      }, -80);
    }
    function choisirLigne(n) {
      var tr = rangee();
      if (tr) { tr.click(); return; }
      if (n < 20) { setTimeout(function () { choisirLigne(n + 1); }, 80); return; }
      // Déjà sur ce pays, mais une région y était filtrée : on repart du pays entier.
      if (relance || !bouton("communes")) return;
      relance = true;
      bouton("communes").click();
      choisirPays();
    }
    choisirPays();
  }

  // Deuxième action d'une commune : la voir dans le classement de « Trouver
  // ma commune ». Ce module n'expose rien, mais un clic sur le contour de la
  // commune dans sa carte fait exactement cela.
  function classerCommune(nom) {
    aller("trouver");
    attendre(function () {
      var l = document.querySelectorAll("#panel-trouver path[data-nom]"), i;
      for (i = 0; i < l.length; i++) if (l[i].getAttribute("data-nom") === nom) return l[i];
      return null;
    }, function (p) {
      p.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      setTimeout(function () {
        var li = document.querySelector("#panel-trouver .tr-ligne.on .tr-tete") || document.querySelector("#panel-trouver .tr-ligne.on");
        if (li) viser(li, "center");
      }, 120);
    });
    viserPanneau();
  }

  function demander(q) {
    if (window.UI && window.UI.demanderAssistant) window.UI.demanderAssistant(q);
    else aller("assistant");
  }

  // second : la deuxième action de la ligne, quand elle en a une.
  function executer(e, second) {
    retenir(e);
    var q = champSaisie ? champSaisie.value.trim() : "";
    fermer(false);
    if (!surGuide) {
      // Depuis une rubrique à part : le guide s'ouvre sur le résultat.
      var cible;
      if (e.g === "outil") cible = e.page ? (e.rubrique === courant ? "./" : racine + e.page) : racine + "#" + e.panneau;
      else if (e.g === "fiche") cible = racine + "#fiche/" + e.id;
      else if (e.g === "guide") cible = racine + "#chercher/" + encodeURIComponent(q);
      else if (e.g === "assistant") cible = racine + "#aller/assistant/" + encodeURIComponent(e.q);
      else cible = racine + "#aller/" + (second ? "classer" : e.g) + "/" + encodeURIComponent(e.id);
      window.location.href = cible;
      return;
    }
    if (e.g === "outil") {
      if (e.page) { window.location.href = e.page; return; }
      aller(e.panneau);
      if (e.panneau !== "assistant") viserPanneau();
    } else if (e.g === "fiche") {
      poserAncre("#fiche/" + e.id);
      viserPanneau();
    } else if (e.g === "question") ouvrirQuestion(e.id);
    else if (e.g === "commune") { if (second) classerCommune(e.id); else ouvrirCommune(e.id); }
    else if (e.g === "frontalier") ouvrirFrontalier(e.id);
    else if (e.g === "avantage") ouvrirAvantage(e.id);
    else if (e.g === "assistant") demander(e.q);
  }

  // ---------- Le rendu ----------

  var ICONES = {
    loupe: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    outil: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    fiche: '<path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5A1.5 1.5 0 0 1 7.5 3.5z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h4"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9"/><path d="M12 16.9v.1"/>',
    commune: '<path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>',
    frontalier: '<path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21z"/><path d="M8.8 10.5h6.4M12.8 8l2.4 2.5-2.4 2.5"/>',
    avantage: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2a3.4 3.4 0 1 0 0 5.6M7.5 11h5M7.5 13.2h5"/>',
    assistant: '<path d="M12 3.5l1.7 4.8 4.8 1.7-4.8 1.7L12 16.5l-1.7-4.8-4.8-1.7 4.8-1.7z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    guide: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    entree: '<path d="M19 6v5a3 3 0 0 1-3 3H6"/><path d="m9.5 10.5-3.5 3.5 3.5 3.5"/>'
  };
  function icone(nom) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">' +
      (ICONES[nom] || ICONES.outil) + "</svg>";
  }

  var NATURES = { outil: "Outil", fiche: "Fiche", question: "Question", commune: "Commune", frontalier: "Commune frontalière", avantage: "Avantage" };

  var CSS = [
    // Le bouton de l'en-tête est stylé dans entete.css : il existe avant ce script.
    "html.pal-verrou, html.pal-verrou body { overflow: hidden; }",
    ".pal-fond { position: fixed; inset: 0; z-index: 5000; display: flex; justify-content: center; align-items: flex-start;",
    "  padding: min(13vh, 120px) 16px 16px; background: rgba(9, 13, 20, .46);",
    "  -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); animation: pal-fondu .14s ease-out; }",
    ".pal-fond[hidden] { display: none; }",
    ".pal { width: min(660px, 100%); max-height: min(660px, calc(100vh - min(13vh, 120px) - 32px)); display: flex; flex-direction: column;",
    "  background: var(--surface, #fff); color: var(--text, #0b0f16); border: 1px solid var(--border-fort, #ccd4de);",
    "  border-radius: 18px; overflow: hidden; font-family: var(--sans, system-ui, sans-serif);",
    "  box-shadow: 0 28px 70px -18px rgba(4, 9, 20, .5), 0 4px 14px rgba(4, 9, 20, .10); animation: pal-monte .16s cubic-bezier(.2,.7,.2,1); }",
    "@keyframes pal-fondu { from { opacity: 0; } to { opacity: 1; } }",
    "@keyframes pal-monte { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: none; } }",
    "@media (prefers-reduced-motion: reduce) { .pal-fond, .pal { animation: none; } }",

    ".pal-tete { display: flex; align-items: center; gap: 12px; padding: 0 14px 0 18px; border-bottom: 1px solid var(--border, #e6eaef); flex: none; }",
    ".pal-tete > svg { width: 20px; height: 20px; flex: none; color: var(--muted, #636d7b); }",
    // Deux classes : les feuilles des rubriques stylent leurs champs par
    // input[type], qui l'emporterait sur une seule.
    ".pal .pal-champ { flex: 1; min-width: 0; width: auto; height: 58px; margin: 0; padding: 0; border: 0; outline: 0; background: none; color: inherit;",
    "  font: 500 17px/1.3 var(--sans, system-ui, sans-serif); -webkit-appearance: none; appearance: none; }",
    // Le champ est seul dans la boîte et garde toujours le focus : l'anneau du
    // site autour de lui n'apprendrait rien, le curseur suffit.
    ".pal .pal-champ, .pal .pal-champ:focus, .pal .pal-champ:focus-visible { outline: 0 !important; box-shadow: none !important; border: 0; border-radius: 0; }",
    ".pal-champ::placeholder { color: var(--muted, #636d7b); font-weight: 400; opacity: 1; }",
    ".pal-champ::-webkit-search-cancel-button { display: none; }",
    ".pal-fermer { flex: none; border: 1px solid var(--border-fort, #ccd4de); background: var(--surface-2, #f5f7fa); color: var(--muted, #636d7b);",
    "  font: 600 11px/1 var(--sans, system-ui, sans-serif); letter-spacing: .2px; padding: 6px 8px; border-radius: 7px; cursor: pointer; }",
    ".pal-fermer:hover { color: var(--text, #0b0f16); border-color: var(--muted, #636d7b); }",
    ".pal-fermer:focus-visible { outline: 2px solid var(--accent, #0a4fa8); outline-offset: 2px; }",

    ".pal-liste { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 6px 8px 10px; scroll-padding: 38px 0 10px; }",
    ".pal-g + .pal-g { margin-top: 4px; }",
    ".pal-gt { display: flex; align-items: baseline; gap: 8px; padding: 12px 10px 6px; font-size: var(--micro, 11px); font-weight: 650;",
    "  letter-spacing: .9px; text-transform: uppercase; color: var(--muted, #636d7b); }",
    ".pal-gt span { font-weight: 500; letter-spacing: 0; text-transform: none; font-size: 12px; }",
    ".pal-o { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 11px; cursor: pointer; min-height: 52px;",
    "  scroll-margin: 4px 0; }",
    ".pal-o[aria-selected='true'] { background: var(--accent-soft, #eaf1fb); }",
    ".pal-ic { width: 34px; height: 34px; flex: none; display: grid; place-items: center; border-radius: 9px;",
    "  background: var(--surface-2, #f5f7fa); border: 1px solid var(--border, #e6eaef); color: var(--text-2, #38424f); }",
    ".pal-ic svg { width: 17px; height: 17px; display: block; }",
    ".pal-o[aria-selected='true'] .pal-ic { background: var(--surface, #fff); border-color: color-mix(in srgb, var(--accent, #0a4fa8) 35%, transparent); color: var(--accent, #0a4fa8); }",
    ".pal-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }",
    ".pal-t { font-size: 14.5px; font-weight: 600; line-height: 1.35; color: var(--text, #0b0f16); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }",
    ".pal-s { font-size: 12.5px; line-height: 1.4; color: var(--muted, #636d7b); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }",
    // Une question est une phrase : elle a droit à deux lignes, son titre est ce qu'on lit.
    ".pal-o[data-g='question'] .pal-t { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }",
    ".pal mark { background: none; color: var(--accent, #0a4fa8); font-weight: 700; }",
    ".pal-s mark { font-weight: 650; }",
    ".pal-m { flex: none; max-width: 34%; font-size: 11.5px; font-weight: 550; color: var(--muted, #636d7b); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
    "  padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border, #e6eaef); background: var(--surface, #fff); }",
    ".pal-2 { flex: none; border: 1px solid var(--border-fort, #ccd4de); background: var(--surface, #fff); color: var(--text-2, #38424f);",
    "  font: 550 12px/1 var(--sans, system-ui, sans-serif); padding: 7px 10px; border-radius: 8px; cursor: pointer; white-space: nowrap; }",
    ".pal-2:hover { color: var(--accent, #0a4fa8); border-color: var(--accent, #0a4fa8); }",
    ".pal-e { flex: none; width: 22px; height: 22px; display: none; place-items: center; color: var(--accent, #0a4fa8); }",
    ".pal-e svg { width: 15px; height: 15px; }",
    "@media (hover: hover) and (pointer: fine) {",
    "  .pal-o:not([aria-selected='true']) .pal-2 { display: none; }",
    // « Garder » ne se montre que sur la ligne active, sauf quand la commune est déjà gardée : cela se voit alors d'un coup d'oeil.
    "  .pal-o:not([aria-selected='true']) .sel-garder[aria-pressed='false'] { display: none; }",
    "  .pal-o .sel-garder { min-height: 30px; font-size: 12.5px; }",
    "  .pal-o[aria-selected='true'] .pal-e { display: grid; }",
    "}",
    // La ligne de l'assistant n'est pas un résultat, c'est la sortie : un filet la sépare.
    ".pal-g.pal-ass { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border, #e6eaef); }",
    ".pal-ass .pal-ic { background: var(--accent, #0a4fa8); border-color: var(--accent, #0a4fa8); color: var(--surface, #fff); }",
    ".pal-ass .pal-o[aria-selected='true'] .pal-ic { background: var(--accent, #0a4fa8); color: var(--surface, #fff); }",
    ".pal-ass .pal-t { font-weight: 500; color: var(--text-2, #38424f); }",
    ".pal-ass .pal-t b { font-weight: 650; color: var(--text, #0b0f16); }",
    ".pal-vide { padding: 26px 14px 14px; text-align: center; color: var(--muted, #636d7b); font-size: 14px; line-height: 1.5; }",
    ".pal-vide b { display: block; color: var(--text, #0b0f16); font-size: 15px; font-weight: 600; margin-bottom: 2px; overflow-wrap: anywhere; }",

    ".pal-pied { flex: none; display: flex; align-items: center; gap: 16px; padding: 9px 16px; border-top: 1px solid var(--border, #e6eaef);",
    "  background: var(--surface-2, #f5f7fa); font-size: 12px; color: var(--muted, #636d7b); }",
    ".pal-pied span { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }",
    ".pal-pied .pal-etat { margin-left: auto; overflow: hidden; text-overflow: ellipsis; }",
    ".pal kbd { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 5px;",
    "  border: 1px solid var(--border-fort, #ccd4de); border-bottom-width: 2px; background: var(--surface, #fff); color: var(--text-2, #38424f);",
    "  font: 600 11px/1 var(--sans, system-ui, sans-serif); }",
    ".pal-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }",

    // Ce que la recherche vient d'ouvrir se signale un instant, puis s'efface.
    "[data-pal-vise]:focus { outline: none; }",
    "summary[data-pal-vise]:focus-visible, button[data-pal-vise]:focus-visible { outline: 2px solid var(--accent, #0a4fa8); outline-offset: 2px; }",
    ".pal-eclat { animation: pal-eclat 1.8s ease-out; }",
    "@keyframes pal-eclat { 0%, 35% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent, #0a4fa8) 45%, transparent); } 100% { box-shadow: 0 0 0 3px transparent; } }",

    // Téléphone : une feuille plein écran. Le champ est en haut, donc toujours
    // au-dessus du clavier, et la hauteur suit la fenêtre visible (voir caler).
    "@media (max-width: 640px) {",
    "  .pal-fond { padding: 0; background: var(--surface, #fff); -webkit-backdrop-filter: none; backdrop-filter: none; align-items: stretch; }",
    "  .pal { width: 100%; max-height: none; height: var(--pal-h, 100dvh); border: 0; border-radius: 0; box-shadow: none; animation: pal-fondu .12s ease-out; }",
    "  .pal-tete { padding: 0 10px 0 16px; padding-top: env(safe-area-inset-top); }",
    // 16 px : en dessous, Safari zoome sur le champ au focus.
    "  .pal .pal-champ { font-size: 16px; height: 56px; }",
    "  .pal-fermer { min-height: 44px; padding: 0 12px; font-size: 13px; border: 0; background: none; color: var(--accent, #0a4fa8); }",
    "  .pal-liste { padding: 4px 6px calc(12px + env(safe-area-inset-bottom)); }",
    "  .pal-o { min-height: 56px; padding: 8px 10px; }",
    "  .pal-m { display: none; }",
    // Sans survol, la deuxième action est toujours visible : elle s'allège en
    // lien pour laisser sa place au nom de la commune.
    "  .pal-2 { min-height: 44px; padding: 0 6px; border: 0; background: none; color: var(--accent, #0a4fa8); font-size: 12.5px; font-weight: 600; }",
    "  .pal-pied { display: none; }",
    "}",
    "@media (pointer: coarse) { .pal-pied .pal-touches { display: none; } }"
  ].join("\n");

  var fond = null, boite, champSaisie, liste, etat, vocal, piedSecond;
  var ouvert = false, declencheur = null, lignes = [], actif = -1, compteur = 0;

  function construire() {
    if (fond) return;
    var s = document.createElement("style");
    s.id = "palette-style"; s.textContent = CSS;
    document.head.appendChild(s);

    fond = document.createElement("div");
    fond.className = "pal-fond";
    fond.hidden = true;
    fond.innerHTML =
      '<div class="pal" role="dialog" aria-modal="true" aria-label="Recherche dans tout le site">' +
        '<div class="pal-tete">' + icone("loupe") +
          '<input class="pal-champ" id="pal-champ" type="text" role="combobox" aria-expanded="true" aria-controls="pal-liste" ' +
            'aria-autocomplete="list" aria-label="Rechercher une fiche, une question, une commune, un outil" ' +
            'placeholder="Rechercher une fiche, une commune, un outil…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go">' +
          '<button type="button" class="pal-fermer" aria-label="Fermer la recherche, Échap"><span class="pal-f-long">Échap</span></button>' +
        "</div>" +
        '<div class="pal-liste" id="pal-liste" role="listbox" aria-label="Résultats"></div>' +
        '<div class="pal-pied">' +
          '<span class="pal-touches"><kbd>↑</kbd><kbd>↓</kbd> Parcourir</span>' +
          '<span class="pal-touches"><kbd>↵</kbd> Ouvrir</span>' +
          '<span class="pal-touches pal-second" hidden><kbd>Maj</kbd><kbd>↵</kbd> Trouver ma commune</span>' +
          '<span class="pal-touches pal-garde" hidden><kbd>Ctrl</kbd><kbd>↵</kbd> Garder</span>' +
          '<span class="pal-etat"></span>' +
        "</div>" +
        '<div class="pal-sr" aria-live="polite"></div>' +
      "</div>";
    document.body.appendChild(fond);
    boite = fond.querySelector(".pal");
    champSaisie = fond.querySelector(".pal-champ");
    liste = fond.querySelector(".pal-liste");
    etat = fond.querySelector(".pal-etat");
    vocal = fond.querySelector(".pal-sr");
    piedSecond = fond.querySelector(".pal-second");
    // Sur téléphone il n'y a pas de touche Échap : le bouton dit « Fermer ».
    if (window.matchMedia && window.matchMedia("(max-width: 640px)").matches) {
      fond.querySelector(".pal-f-long").textContent = "Fermer";
      fond.querySelector(".pal-fermer").setAttribute("aria-label", "Fermer la recherche");
      // Et la phrase d'invite du grand écran n'y tient pas.
      champSaisie.placeholder = "Rechercher dans tout le site";
    }

    champSaisie.addEventListener("input", function () { rendre(); });
    champSaisie.addEventListener("keydown", clavierChamp);
    boite.addEventListener("keydown", clavierBoite);
    fond.querySelector(".pal-fermer").addEventListener("click", function () { fermer(true); });
    // Un clic sur le voile ferme, un clic dans la boîte non.
    fond.addEventListener("mousedown", function (e) { if (e.target === fond) fermer(true); });
    liste.addEventListener("click", function (e) {
      var o = e.target.closest ? e.target.closest(".pal-o") : null;
      if (!o) return;
      // « Garder » agit sur place, la recherche reste ouverte : on peut en
      // garder plusieurs d'affilée. Le clic lui-même est traité par selection.js.
      if (e.target.closest && e.target.closest(".sel-garder")) return;
      var l = lignes[Number(o.getAttribute("data-i"))];
      if (l) executer(l.e, !!(e.target.closest && e.target.closest(".pal-2")));
    });
    // mousemove et non mouseenter : quand la liste défile au clavier, la ligne
    // qui passe sous un curseur immobile ne doit pas voler la sélection.
    liste.addEventListener("mousemove", function (e) {
      var o = e.target.closest ? e.target.closest(".pal-o") : null;
      if (o) activer(Number(o.getAttribute("data-i")), false);
    });
    // Le focus reste dans le champ : un clic dans la liste ne doit pas fermer
    // le clavier du téléphone avant d'avoir agi.
    liste.addEventListener("mousedown", function (e) { e.preventDefault(); });
  }

  function ligne(l, i) {
    var e = l.e, g = e.g, ic = l.recent ? e.g : g;
    var h = '<div class="pal-o" role="option" id="pal-o-' + i + '" aria-selected="false" data-i="' + i + '" data-g="' + esc(g) + '">';
    h += '<span class="pal-ic">' + icone(ic) + "</span>";
    h += '<span class="pal-tx"><span class="pal-t">' + l.titreH + "</span>";
    if (l.sousH) h += '<span class="pal-s">' + l.sousH + "</span>";
    h += "</span>";
    var meta = l.recent ? NATURES[e.g] : e.meta;
    if (meta) h += '<span class="pal-m">' + esc(meta) + "</span>";
    if (g === "commune" && !l.recent) h += '<button type="button" class="pal-2" tabindex="-1">Trouver ma commune</button>';
    // Le bouton « Garder » de la sélection de communes (app/selection.js),
    // le même que dans les outils. Il n'existe que sur le guide : les
    // rubriques à part ne chargent pas ce module.
    if (g === "commune" && window.SELECTION) h += window.SELECTION.bouton(e.id, { compact: true, tabindex: -1 });
    h += '<span class="pal-e" aria-hidden="true">' + icone("entree") + "</span>";
    return h + "</div>";
  }

  function rendre() {
    var q = champSaisie.value, qn = q.trim();
    var groupes = chercher(q), h = "", n = 0;
    if (frontaliers === "non" && qn && frontaliersVoulus(termesDe(q))) {
      chargerFrontaliers();
      // Déjà sur la page (la carte l'avait chargée) : la liste vient d'être réécrite.
      if (frontaliers === "oui") return;
    }
    lignes = [];
    groupes.forEach(function (g, gi) {
      h += '<div class="pal-g" role="group" aria-labelledby="pal-g-' + gi + '"><div class="pal-gt" id="pal-g-' + gi + '">' + esc(g.titre) +
        (g.total > g.items.length ? "<span>" + g.items.length + " sur " + g.total + "</span>" : "") + "</div>";
      g.items.forEach(function (l) {
        if (g.recents) l.recent = true;
        h += ligne(l, lignes.length);
        lignes.push(l);
        n++;
      });
      h += "</div>";
    });
    if (qn && !n) {
      h += frontaliers === "encours" ? '<div class="pal-vide">Recherche parmi les communes frontalières…</div>' : '<div class="pal-vide"><b>Rien ne correspond à « ' + esc(qn) + " »</b>" +
        (horsLigne ? "Les fiches du guide n'ont pas pu être chargées ici." : "Essayez un autre mot, ou cherchez dans le corps des fiches.") + "</div>";
    }
    // Dans une rubrique à part dont les données ne sont pas arrivées, la
    // saisie n'est pas perdue : le guide la reprend.
    if (qn && !surGuide && horsLigne) {
      h += '<div class="pal-g" role="group" aria-label="Guide">';
      var lg = { e: { g: "guide", id: "guide", titre: "Chercher dans le guide" }, titreH: "Chercher « " + esc(qn) + " » dans le guide", sousH: "" };
      h += ligne(lg, lignes.length); lignes.push(lg);
      h += "</div>";
    }
    // Dernière ligne, toujours : la recherche par mots a ses limites, la
    // question entière a sa place.
    if (qn.length >= 2) {
      h += '<div class="pal-g pal-ass" role="group" aria-label="Chercher dans le texte des fiches">';
      var la = { e: { g: "assistant", id: "assistant", q: qn, titre: "Chercher dans le texte des fiches" },
        titreH: "Chercher dans le texte des fiches : <b>" + esc(qn) + "</b>", sousH: "" };
      h += ligne(la, lignes.length); lignes.push(la);
      h += "</div>";
    }
    liste.innerHTML = h;
    liste.scrollTop = 0;
    actif = -1;
    // Sans saisie, la première ligne est un récent ou un outil : la
    // présélectionner permet Entrée tout de suite. Avec une saisie sans
    // résultat, c'est l'assistant qui est sélectionné.
    activer(lignes.length ? 0 : -1, false);
    var chargement = (demande && !horsLigne && (!window.COMMUNES || !window.KB)) || frontaliers === "encours";
    etat.textContent = chargement ? "Chargement des données…" : (qn ? (n ? n + (n > 1 ? " résultats" : " résultat") : "Aucun résultat") : "");
    // L'annonce vocale attend la fin de la frappe, pour ne pas lire chaque lettre.
    var c = ++compteur;
    setTimeout(function () {
      if (c !== compteur || !ouvert) return;
      vocal.textContent = qn ? (n ? n + (n > 1 ? " résultats" : " résultat") : "Aucun résultat, une recherche dans le texte des fiches est proposée") : "";
    }, 500);
  }

  function activer(i, defiler) {
    if (i === actif) return;
    var a = document.getElementById("pal-o-" + actif);
    if (a) a.setAttribute("aria-selected", "false");
    actif = i;
    var n = document.getElementById("pal-o-" + i);
    if (!n) {
      champSaisie.removeAttribute("aria-activedescendant"); piedSecond.hidden = true;
      if (fond.querySelector(".pal-garde")) fond.querySelector(".pal-garde").hidden = true;
      return;
    }
    n.setAttribute("aria-selected", "true");
    champSaisie.setAttribute("aria-activedescendant", n.id);
    piedSecond.hidden = !(lignes[i] && lignes[i].e.g === "commune" && !lignes[i].recent);
    var piedGarde = fond.querySelector(".pal-garde");
    // selection.js arrive avec les modules d'onglet, parfois après la première ouverture : on regarde à chaque fois.
    if (piedGarde) piedGarde.hidden = !(window.SELECTION && lignes[i] && lignes[i].e.g === "commune");
    if (!defiler) return;
    // La première ligne ramène tout en haut, pour revoir le titre du groupe.
    if (i === 0) liste.scrollTop = 0;
    else if (n.scrollIntoView) n.scrollIntoView({ block: "nearest" });
  }

  function clavierChamp(e) {
    var n = lignes.length, k = e.key;
    if (k === "ArrowDown") { e.preventDefault(); if (n) activer(actif + 1 >= n ? 0 : actif + 1, true); }
    else if (k === "ArrowUp") { e.preventDefault(); if (n) activer(actif - 1 < 0 ? n - 1 : actif - 1, true); }
    else if (k === "Home" && n) { e.preventDefault(); activer(0, true); }
    else if (k === "End" && n) { e.preventDefault(); activer(n - 1, true); }
    else if (k === "Enter") {
      // Une composition en cours (clavier asiatique, accent mort) valide
      // d'abord son caractère.
      if (e.isComposing) return;
      e.preventDefault();
      // Ctrl + Entrée garde la commune sans quitter la recherche : les lignes
      // ne prennent pas le focus, le bouton « Garder » a donc sa touche.
      if ((e.ctrlKey || e.metaKey) && lignes[actif] && lignes[actif].e.g === "commune") {
        var bg = document.querySelector("#pal-o-" + actif + " .sel-garder");
        if (bg) bg.click();
        return;
      }
      if (lignes[actif]) executer(lignes[actif].e, e.shiftKey && lignes[actif].e.g === "commune" && !lignes[actif].recent);
    }
  }

  function clavierBoite(e) {
    if (e.key === "Escape") {
      e.preventDefault(); e.stopPropagation();
      fermer(true);
      return;
    }
    if (e.key !== "Tab") return;
    // Tab reste dans la boîte : le champ et le bouton de fermeture. Les
    // lignes se parcourent aux flèches, elles ne prennent pas le focus.
    var f = [champSaisie, fond.querySelector(".pal-fermer")];
    var i = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
  }

  // La feuille du téléphone suit la fenêtre visible : quand le clavier
  // s'ouvre, la liste se termine au-dessus de lui et non derrière.
  function caler() {
    if (!fond || !ouvert) return;
    var vv = window.visualViewport;
    boite.style.setProperty("--pal-h", (vv ? vv.height : window.innerHeight) + "px");
    if (vv) fond.style.top = vv.offsetTop + "px";
  }

  var verrou = [];

  function verrouiller() {
    // La barre de défilement disparaît avec le verrou : sa largeur est rendue
    // en marge, sinon la page saute de côté derrière le voile.
    var l = window.innerWidth - document.documentElement.clientWidth;
    if (l > 0) {
      [document.body, entete].forEach(function (n) {
        if (!n) return;
        if (n !== document.body && window.getComputedStyle(n).position !== "fixed") return;
        verrou.push([n, n.style.paddingRight]);
        n.style.paddingRight = (parseFloat(window.getComputedStyle(n).paddingRight) || 0) + l + "px";
      });
    }
    document.documentElement.classList.add("pal-verrou");
  }

  function deverrouiller() {
    document.documentElement.classList.remove("pal-verrou");
    verrou.forEach(function (v) { v[0].style.paddingRight = v[1]; });
    verrou = [];
  }

  function ouvrir(q, depuis) {
    construire();
    if (ouvert) { champSaisie.focus(); champSaisie.select(); return; }
    if (window.Entete && window.Entete.fermerMenus) window.Entete.fermerMenus();
    declencheur = depuis || document.activeElement;
    ouvert = true;
    verrouiller();
    fond.hidden = false;
    champSaisie.value = q || "";
    indexer();
    rendre();
    caler();
    champSaisie.focus();
    chargerDonnees();
  }

  // rendreFocus : vrai quand on referme sans rien ouvrir. Le focus revient
  // alors d'où il venait, sinon il suit le résultat ouvert.
  function fermer(rendreFocus) {
    if (!ouvert) return;
    ouvert = false;
    fond.hidden = true;
    deverrouiller();
    var d = declencheur;
    declencheur = null;
    if (rendreFocus && d && d.focus && document.contains(d)) d.focus();
  }

  // ---------- Raccourcis ----------

  function dansUnChamp(n) {
    if (!n || n === document.body) return false;
    var t = n.tagName;
    return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || n.isContentEditable;
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (k === "k" || k === "K")) {
      // Le navigateur garde ce raccourci pour sa barre d'adresse : ici il
      // ouvre la recherche du site, et la referme si elle est ouverte.
      e.preventDefault();
      if (ouvert) fermer(true); else ouvrir("");
      return;
    }
    if (k === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !ouvert && !dansUnChamp(e.target)) {
      e.preventDefault();
      ouvrir("");
    }
  });

  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("#palette-btn") : null;
    if (!b) return;
    e.preventDefault();
    ouvrir("", b);
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", caler);
    window.visualViewport.addEventListener("scroll", caler);
  }
  window.addEventListener("resize", caler);

  // ---------- Ancres ----------

  // Lues sur le guide seulement. ui.js ne connaît pas ces ancres et montre
  // l'accueil, ce fichier passe ensuite.
  function lireAncre() {
    if (!surGuide) return;
    var h = (window.location.hash || "").replace(/^#/, ""), v;
    function dec(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
    if (h.indexOf("chercher/") === 0 || h === "chercher") {
      v = dec(h.slice(9));
      // L'ancre a servi : la retirer évite de rouvrir la recherche à chaque
      // retour en arrière.
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) { /* adresse inchangée */ }
      ouvrir(v);
      return;
    }
    if (h.indexOf("aller/") !== 0) return;
    var reste = h.slice(6), i = reste.indexOf("/");
    if (i === -1) return;
    var nature = reste.slice(0, i);
    v = dec(reste.slice(i + 1));
    try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) { /* adresse inchangée */ }
    if (nature === "question") ouvrirQuestion(v);
    else if (nature === "commune") ouvrirCommune(v);
    else if (nature === "frontalier") ouvrirFrontalier(v);
    else if (nature === "classer") classerCommune(v);
    else if (nature === "avantage") ouvrirAvantage(v);
    else if (nature === "assistant") demander(v);
  }

  window.addEventListener("hashchange", lireAncre);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lireAncre);
  else lireAncre();

  // Exposé pour le bouton de l'en-tête, les autres modules et les
  // vérifications automatiques.
  window.PALETTE = {
    ouvrir: function (q) { ouvrir(q || ""); },
    fermer: function () { fermer(true); },
    chercher: function (q) { indexer(); return chercher(q); },
    // Les communes et les outils qui répondent à la saisie, pour la barre de
    // l'accueil : elle cherche elle-même dans les fiches et les questions.
    // Même classement que la boîte ; les bases viennent à la première saisie.
    lieux: function (q, max, redessiner) {
      suiveur = redessiner || null;
      chargerDonnees();
      indexer();
      if (frontaliersVoulus(termesDe(q))) chargerFrontaliers();
      var nomme = false, r = [];
      chercher(q).forEach(function (g) {
        if (g.recents || !g.items.length) return;
        var nature = g.items[0].e.g;
        if (nature !== "commune" && nature !== "frontalier" && nature !== "outil") return;
        if (g.nomme) nomme = true;
        g.items.slice(0, max).forEach(function (x) { r.push(x.e); });
      });
      return { nomme: nomme, liste: r };
    },
    suivre: function (e) { executer(e); }
  };
})();
