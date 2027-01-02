// Interface : navigation, fiches, parcours, simulateur, assistant, administration.
(function () {
  "use strict";

  var STORAGE_KB = "luxguide.kb.v1";
  var STORAGE_PARAMS = "luxguide.params.v1";
  var KB_ORIGINE = JSON.parse(JSON.stringify(window.KB));

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function eur(n, dec) {
    return Number(n).toLocaleString("fr-FR", {
      minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0
    }) + " €";
  }
  function pct(n) { return (n * 100).toFixed(1).replace(".", ",") + " %"; }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }

  // ---------- Clavier et lecteur d'ecran ----------

  // Un bloc cliquable (tuile, carte) n'existait que pour la souris : il recoit
  // un role, une place dans la tabulation, et repond a Entree et a Espace
  // comme un bouton. Le balisage et le style ne changent pas.
  function activable(e, role, action) {
    e.tabIndex = 0;
    e.setAttribute("role", role);
    e.addEventListener("click", action);
    e.addEventListener("keydown", function (ev) {
      if (ev.target !== e) return;
      // Par un clic, et non par l'action directe : le clic passe aussi par la
      // reprise du focus (initRattrapageFocus).
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); e.click(); }
    });
  }

  function annoncer(texte, zone) { if (window.annoncer) window.annoncer(texte, zone); }

  function focusPerdu() {
    var a = document.activeElement;
    return !a || a === document.body || !a.isConnected || !a.getClientRects().length;
  }

  // Le titre du panneau visible (ou de la fiche ouverte) prend le focus : apres
  // un changement de vue, le lecteur d'ecran lit ou l'on est arrive et la
  // tabulation repart du contenu, pas du haut de la page.
  function focusTitre() {
    var p = $$(".panel").filter(function (x) { return !x.hidden; })[0];
    if (!p) return;
    var t = $$("h1", p).filter(function (h) { return h.getClientRects().length; })[0] || p;
    t.setAttribute("tabindex", "-1");
    try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); }
  }

  // Beaucoup de vues se redessinent en entier quand on active un de leurs
  // boutons : le bouton disparait, le focus tombe sur <body> et la tabulation
  // repart du debut de la page. Apres chaque activation, si le focus est
  // perdu, on le rend au bouton equivalent de la vue redessinee, sinon au
  // titre du panneau.
  function signature(e) {
    var anc = e.parentElement;
    while (anc && !anc.id) anc = anc.parentElement;
    return {
      tag: e.tagName, id: e.id, cls: typeof e.className === "string" ? e.className.replace(/\b(actif|on|pris)\b/g, "").trim() : "",
      txt: (e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 60),
      anc: anc ? anc.id : "",
      rang: anc ? Array.prototype.indexOf.call(anc.getElementsByTagName(e.tagName), e) : -1
    };
  }
  function retrouver(sg) {
    if (sg.id && document.getElementById(sg.id)) return document.getElementById(sg.id);
    var anc = sg.anc && document.getElementById(sg.anc);
    if (!anc) return null;
    var tous = Array.prototype.slice.call(anc.getElementsByTagName(sg.tag));
    var memes = tous.filter(function (x) {
      return (x.getAttribute("aria-label") || x.textContent || "").trim().slice(0, 60) === sg.txt;
    });
    // Le meme libelle d'abord ; sinon le bouton au meme rang, s'il est de la
    // meme famille (un bouton bascule change de libelle en se redessinant).
    var c = memes[0];
    if (!c && tous[sg.rang] && typeof tous[sg.rang].className === "string" &&
        tous[sg.rang].className.replace(/\b(actif|on|pris)\b/g, "").trim() === sg.cls) c = tous[sg.rang];
    return c && !c.disabled && c.getClientRects().length ? c : null;
  }
  function initRattrapageFocus() {
    document.addEventListener("click", function (ev) {
      var a = document.activeElement;
      if (!a || a === document.body || !a.closest) return;
      // Seules les activations du contenu : la barre et les dialogues gerent
      // deja leur focus.
      if (!a.closest("main")) return;
      var sg = signature(a);
      window.setTimeout(function () {
        if (!focusPerdu()) return;
        var c = retrouver(sg);
        if (c) { try { c.focus({ preventScroll: true }); } catch (e) { c.focus(); } }
        else focusTitre();
      }, 0);
    }, true);
  }

  // Deux reprises faites apres coup, parce que vingt fonctions ecrivent des
  // titres et des tableaux : aucun niveau de titre saute dans le panneau
  // visible (aria-level corrige le niveau lu sans toucher a la balise ni au
  // style), et chaque en-tete de tableau dit s'il coiffe une colonne ou une
  // ligne. Une passe par image au plus, et rien pendant qu'une carte charge
  // ses dalles.
  function reprendreStructure() {
    var p = $$(".panel").filter(function (x) { return !x.hidden; })[0];
    if (!p) return;
    var pile = [];
    $$("h1,h2,h3,h4,h5,h6", p).forEach(function (h) {
      if (h.closest("[hidden]")) return;
      var n = Number(h.tagName.charAt(1)), lu;
      if (n === 1) { pile = [1]; lu = 1; }
      else {
        while (pile.length && pile[pile.length - 1] >= n) pile.pop();
        lu = Math.min(n, Math.max(2, pile.length + 1));
        pile.push(n);
      }
      if (lu !== n) { if (h.getAttribute("aria-level") !== String(lu)) h.setAttribute("aria-level", String(lu)); }
      else if (h.hasAttribute("aria-level")) h.removeAttribute("aria-level");
    });
    $$("th:not([scope])", p).forEach(function (th) {
      var ligne = th.parentNode, table = th.closest("table");
      // En-tete de colonne : dans un <thead>, ou dans une premiere ligne faite
      // seulement d'en-tetes. Partout ailleurs, il nomme sa ligne.
      var tete = !!th.closest("thead") || (!!table && !table.querySelector("thead") &&
        table.querySelector("tr") === ligne && !ligne.querySelector("td"));
      th.setAttribute("scope", tete ? "col" : "row");
    });
  }
  function initStructure() {
    var attente = false;
    function passe() { attente = false; reprendreStructure(); }
    function demander() {
      if (attente) return;
      attente = true;
      (window.requestAnimationFrame || window.setTimeout)(passe, 16);
    }
    var main = $("main");
    if (!main || !window.MutationObserver) { reprendreStructure(); return; }
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var t = ms[i].target;
        if (t.nodeType === 1 && t.closest && t.closest(".leaflet-container")) continue;
        demander(); return;
      }
    }).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    demander();
  }

  // ---------- Persistance ----------

  function chargerKB() {
    try {
      var brut = localStorage.getItem(STORAGE_KB);
      if (brut) {
        var kb = JSON.parse(brut);
        // La copie enregistrée passe par la même vérification qu'un fichier
        // importé : elle a pu arriver par Mon dossier, ou être retouchée à
        // la main. Refusée, le contenu d'origine reste en place et la copie
        // n'est pas effacée.
        if (kb && kb.fiches && kb.fiches.length) {
          var vu = validerKB(kb);
          if (!vu.erreur) window.KB = vu.kb;
        }
      }
    } catch (e) { /* stockage indisponible : on garde la version d'origine */ }
    try {
      var p = localStorage.getItem(STORAGE_PARAMS);
      if (p) poserParams(JSON.parse(p));
    } catch (e) { /* idem */ }
  }

  // Les paramètres modifiés, rangés par année : { "2027": { tauxPension: ... } }.
  // Avant le 24 décembre 2026, tout le jeu était enregistré à plat, et c'était
  // celui de 2026 : il reste appliqué à cette année-là. Son Bëllegen Akt de
  // 40 000 euros y était recopié d'office, il ne masque pas la loi publiée depuis.
  function poserParams(p) {
    if (!p || typeof p !== "object") return;
    if (p.ssmAnnuel !== undefined) {
      if (p.bellegenAkt === 40000) delete p.bellegenAkt;
      window.SIM.setParams(p, 2026);
      return;
    }
    window.SIM.annees().forEach(function (a) { if (p[a]) window.SIM.setParams(p[a], a); });
  }

  function sauverKB() {
    try { localStorage.setItem(STORAGE_KB, JSON.stringify(window.KB)); return true; }
    catch (e) { return false; }
  }

  // ---------- La base de connaissances venue d'ailleurs ----------
  //
  // Un fichier importé dans les paramètres, ou la copie relue dans la mémoire
  // du navigateur, est un texte que le site n'a pas écrit. Il n'est cru
  // qu'après être passé ici. La règle est une liste fermée : seuls les champs
  // que portent les fiches du site sont repris, chacun avec la forme qu'il a
  // dans app/kb.js. Ce qui n'y figure pas est laissé de côté, ce qui n'a pas
  // la bonne forme fait refuser le fichier entier, avec une phrase qui dit où.
  //
  // Les fiches du site ne contiennent aucune balise : leur texte est posé
  // dans la page par textContent. Une balise dans un fichier importé n'a donc
  // aucune raison d'être, elle est désarmée ici aussi, pour les modules qui
  // reliraient la base autrement.

  // Deux Mo : la base du site en pèse un dixième.
  var KB_LIMITE = 2097152;
  var KB_INTERDITS = ["__proto__", "constructor", "prototype"];

  function estObjet(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

  // Une adresse de source n'est suivie que si elle commence par http ou
  // https. Toute autre (« javascript: », « data: ») s'affiche comme un
  // simple texte, sans lien.
  function adresseSure(u) { return typeof u === "string" && /^https?:\/\//i.test(u); }

  function lienSource(src) {
    var sur = src && adresseSure(src.u);
    var a = el(sur ? "a" : "span", null, src ? src.t : "");
    if (sur) { a.href = src.u; a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  // Rend { kb, neutralises, ignores, guides } ou { erreur, quoi }. Aucun effet
  // de bord : la base rendue est une copie neuve, rien n'est écrit.
  function validerKB(source) {
    var compte = { neutralises: 0, ignores: 0, guides: 0 };
    function Refus(quoi, phrase) { this.quoi = quoi; this.phrase = phrase; }
    function non(quoi, phrase) { throw new Refus(quoi, phrase); }

    // Aucun nom qui touche au prototype, à aucune profondeur, et pas
    // d'imbrication sans fond.
    function fouiller(v, profondeur) {
      if (profondeur > 14) non("imbrication", "Le fichier est anormalement imbriqué.");
      if (Array.isArray(v)) { v.forEach(function (x) { fouiller(x, profondeur + 1); }); return; }
      if (v && typeof v === "object") {
        Object.keys(v).forEach(function (k) {
          if (KB_INTERDITS.indexOf(k) !== -1) non("champ interdit", "Le fichier contient un champ interdit, « " + k + " ».");
          fouiller(v[k], profondeur + 1);
        });
      }
    }
    function inconnus(o, permis) {
      Object.keys(o).forEach(function (k) { if (permis.indexOf(k) === -1) compte.ignores++; });
    }
    function texte(v, max, ou, quoi) {
      if (typeof v !== "string") non(quoi, ou + " devrait être un texte.");
      if (v.length > max) non(quoi, ou + " est trop long (" + max + " caractères au plus).");
      var t = v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
      // Un chevron collé à une lettre ouvre une balise ; « a < b », avec son
      // espace, reste ce qu'il est.
      if (/<[a-zA-Z\/!?]/.test(t)) t = t.replace(/</g, "\u2039").replace(/>/g, "\u203a");
      if (t !== v) compte.neutralises++;
      return t;
    }
    function liste(v, max, ou, quoi) {
      if (!Array.isArray(v)) non(quoi, ou + " devrait être une liste.");
      if (v.length > max) non(quoi, ou + " compte trop d'éléments (" + max + " au plus).");
      return v;
    }
    // Un identifiant sert de clé dans plusieurs modules : des lettres sans
    // accent, des chiffres, le tiret, et jamais un nom qu'un objet porte déjà.
    function ident(v, ou, quoi) {
      if (typeof v !== "string" || !/^[A-Za-z0-9][A-Za-z0-9_\-]{0,63}$/.test(v) || (v in {})) {
        non(quoi, ou + " n'est pas un identifiant valable (lettres sans accent, chiffres, tiret, 64 caractères au plus).");
      }
      return v;
    }
    function adresse(v, ou) {
      if (typeof v !== "string") non("sources", ou + " devrait être un texte.");
      if (v.length > 2000) non("sources", ou + " est trop longue.");
      var nue = v.replace(/[\u0000-\u0020]/g, "");
      // Une adresse qui annonce autre chose que http ou https, ou qui porte
      // de quoi fermer un attribut, est vidée : la source reste, sans lien.
      if ((/^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(nue) && !adresseSure(nue)) || /[<>"`]/.test(nue)) { compte.neutralises++; return ""; }
      if (nue !== v) compte.neutralises++;
      return nue;
    }

    function fiche(f, i, vus) {
      var ou = "La fiche n° " + (i + 1);
      if (!estObjet(f)) non("fiches", ou + " n'est pas une fiche.");
      inconnus(f, ["id", "titre", "cat", "resume", "tags", "corps", "aRetenir", "sources", "verifie", "tableaux", "guide"]);
      var o = { id: ident(f.id, "L'identifiant de la fiche n° " + (i + 1), "fiches") };
      if (vus[o.id]) non("fiches", "Deux fiches portent l'identifiant « " + o.id + " ».");
      vus[o.id] = 1;
      ou = "Dans la fiche « " + o.id + " », ";
      o.titre = texte(f.titre, 300, ou + "le titre", "fiches");
      if (!o.titre.replace(/\s/g, "")) non("fiches", ou + "le titre est vide.");
      o.cat = texte(f.cat === undefined ? "Divers" : f.cat, 40, ou + "la catégorie", "fiches");
      if (!/^[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9 '’,\-]*$/.test(o.cat) || (o.cat in {})) non("fiches", ou + "la catégorie n'est pas un nom de catégorie.");
      o.resume = texte(f.resume === undefined ? "" : f.resume, 2000, ou + "le résumé", "fiches");
      o.tags = liste(f.tags === undefined ? [] : f.tags, 80, ou + "les mots-clés", "fiches")
        .map(function (t) { return texte(t, 120, ou + "un mot-clé", "fiches"); });
      o.corps = liste(f.corps === undefined ? [] : f.corps, 400, ou + "le corps", "fiches").map(function (p) {
        if (estObjet(p)) { inconnus(p, ["h"]); return { h: texte(p.h, 300, ou + "un sous-titre", "fiches") }; }
        return texte(p, 12000, ou + "un paragraphe", "fiches");
      });
      o.aRetenir = liste(f.aRetenir === undefined ? [] : f.aRetenir, 60, ou + "la liste à retenir", "fiches")
        .map(function (t) { return texte(t, 3000, ou + "un point à retenir", "fiches"); });
      o.sources = liste(f.sources === undefined ? [] : f.sources, 60, ou + "les sources", "sources").map(function (x) {
        if (!estObjet(x)) non("sources", ou + "une source n'a pas la forme attendue (un intitulé et une adresse).");
        inconnus(x, ["t", "u"]);
        return { t: texte(x.t, 400, ou + "l'intitulé d'une source", "sources"),
                 u: adresse(x.u === undefined ? "" : x.u, ou + "l'adresse d'une source") };
      });
      if (f.verifie !== undefined) {
        if (typeof f.verifie !== "string" || !/^\d{4}-\d{2}(-\d{2})?$/.test(f.verifie)) non("fiches", ou + "la date de vérification n'est pas une date (année et mois).");
        o.verifie = f.verifie;
      }
      if (f.tableaux !== undefined) {
        o.tableaux = liste(f.tableaux, 12, ou + "les tableaux", "tableaux").map(function (t) {
          if (!estObjet(t)) non("tableaux", ou + "un tableau n'a pas la forme attendue.");
          inconnus(t, ["titre", "colonnes", "lignes"]);
          var colonnes = liste(t.colonnes, 12, ou + "les colonnes d'un tableau", "tableaux")
            .map(function (c) { return texte(c, 300, ou + "un titre de colonne", "tableaux"); });
          return { titre: texte(t.titre, 300, ou + "le titre d'un tableau", "tableaux"), colonnes: colonnes,
            lignes: liste(t.lignes, 300, ou + "les lignes d'un tableau", "tableaux").map(function (l) {
              return liste(l, 12, ou + "une ligne de tableau", "tableaux").map(function (c) {
                if (typeof c === "number" && isFinite(c)) return c;
                return texte(c, 600, ou + "une case de tableau", "tableaux");
              });
            }) };
        });
      }
      // Une fiche guidée est dessinée par app/guide.js, bloc par bloc. Sa
      // structure n'est pas reprise d'un fichier : seul le guide que le site
      // publie pour cette fiche est accepté, et c'est lui qui est remis.
      if (f.guide !== undefined) {
        var origine = KB_ORIGINE.fiches.filter(function (x) { return x.id === o.id; })[0];
        var sien = origine && origine.guide ? JSON.stringify(origine.guide) : null;
        if (sien === null || JSON.stringify(f.guide) !== sien) compte.guides++;
        if (sien !== null) {
          o.guide = JSON.parse(sien);
          if (window.FicheGuide && window.FicheGuide.texte) o.corps = window.FicheGuide.texte(o.guide);
        }
      }
      return o;
    }

    function question(x, i) {
      var ou = "La question n° " + (i + 1);
      if (!estObjet(x)) non("questions", ou + " n'a pas la forme attendue.");
      inconnus(x, ["q", "a", "fiche"]);
      var o = { q: texte(x.q, 600, ou + " (son intitulé)", "questions"), a: texte(x.a, 8000, ou + " (sa réponse)", "questions") };
      if (!o.q.replace(/\s/g, "")) non("questions", ou + " n'a pas d'intitulé.");
      o.fiche = x.fiche === undefined || x.fiche === "" ? "" : ident(x.fiche, ou + " : la fiche citée", "questions");
      return o;
    }

    function etape(x, ou) {
      if (typeof x === "string") return texte(x, 1000, ou, "parcours");
      if (!estObjet(x)) non("parcours", ou + " n'a pas la forme attendue.");
      inconnus(x, ["t", "fiche", "si"]);
      var o = { t: texte(x.t, 1000, ou, "parcours") };
      if (x.fiche !== undefined && x.fiche !== "") o.fiche = ident(x.fiche, ou + " : la fiche citée", "parcours");
      if (x.si !== undefined) {
        if (!estObjet(x.si)) non("parcours", ou + " : la condition de profil n'a pas la forme attendue.");
        o.si = {};
        Object.keys(x.si).forEach(function (k) {
          var v = x.si[k];
          if (!/^[a-z_]{1,30}$/.test(k) || (k in {})) non("parcours", ou + " : la condition de profil porte un nom inconnu.");
          o.si[k] = typeof v === "boolean" ? v : texte(v, 60, ou + " (sa condition de profil)", "parcours");
        });
      }
      return o;
    }

    try {
      if (!estObjet(source)) non("base", "Le fichier ne contient pas une base de connaissances.");
      fouiller(source, 0);
      inconnus(source, ["meta", "fiches", "faq", "timeline"]);
      var kb = {};
      if (source.meta !== undefined) {
        if (!estObjet(source.meta)) non("base", "L'en-tête de la base n'a pas la forme attendue.");
        inconnus(source.meta, ["verifie", "devise", "version"]);
        kb.meta = {};
        if (source.meta.verifie !== undefined) kb.meta.verifie = texte(source.meta.verifie, 20, "La date de l'en-tête", "base");
        if (source.meta.devise !== undefined) kb.meta.devise = texte(source.meta.devise, 10, "La devise de l'en-tête", "base");
        if (source.meta.version !== undefined) {
          if (typeof source.meta.version !== "number" || !isFinite(source.meta.version)) non("base", "La version de l'en-tête n'est pas un nombre.");
          kb.meta.version = source.meta.version;
        }
      }
      if (!Array.isArray(source.fiches) || !source.fiches.length) non("fiches", "Le fichier ne contient aucune fiche : la liste « fiches » manque ou est vide.");
      var vus = {};
      kb.fiches = liste(source.fiches, 400, "La liste des fiches", "fiches").map(function (f, i) { return fiche(f, i, vus); });
      if (!Array.isArray(source.faq)) non("questions", "La liste des questions, « faq », manque ou n'est pas une liste.");
      kb.faq = liste(source.faq, 2000, "La liste des questions", "questions").map(question);
      if (!Array.isArray(source.timeline)) non("parcours", "Le parcours, « timeline », manque ou n'est pas une liste.");
      kb.timeline = liste(source.timeline, 40, "Le parcours", "parcours").map(function (ph, i) {
        var ou = "La phase n° " + (i + 1) + " du parcours";
        if (!estObjet(ph)) non("parcours", ou + " n'a pas la forme attendue.");
        inconnus(ph, ["phase", "items"]);
        return { phase: texte(ph.phase, 200, ou + " (son nom)", "parcours"),
          items: liste(ph.items, 200, ou + " (ses étapes)", "parcours").map(function (x, j) {
            return etape(x, "L'étape n° " + (j + 1) + " de la phase n° " + (i + 1));
          }) };
      });
      return { kb: kb, neutralises: compte.neutralises, ignores: compte.ignores, guides: compte.guides };
    } catch (e) {
      if (e instanceof Refus) return { erreur: e.phrase, quoi: e.quoi };
      return { erreur: "Le fichier n'a pas pu être vérifié.", quoi: "base" };
    }
  }

  // Le texte d'un fichier, lu comme une base. Un export du site commence par
  // « window.KB = » : on prend ce qui se trouve entre la première et la
  // dernière accolade, et on le lit comme du JSON. Rien n'est exécuté.
  function lireFichierKB(txt) {
    if (typeof txt !== "string" || !txt.replace(/\s/g, "")) return { erreur: "Ce fichier est vide." };
    if (txt.length > KB_LIMITE) return { erreur: "Ce fichier est trop gros pour être une base de connaissances (plus de deux Mo)." };
    var i = txt.indexOf("{"), j = txt.lastIndexOf("}");
    if (i === -1 || j <= i) return { erreur: "Ce fichier n'est pas une base de connaissances : on n'y trouve aucun contenu entre accolades." };
    var obj;
    try { obj = JSON.parse(txt.slice(i, j + 1)); }
    catch (e) { return { erreur: "Ce fichier n'est pas une base de connaissances lisible : son contenu n'est pas du JSON." }; }
    return validerKB(obj);
  }

  // Ce qu'un import changerait, fiche par fiche, avant d'écrire quoi que ce
  // soit. Tout est posé par textContent : un titre venu du fichier reste un
  // texte.
  function apercuImportKB(res, nomFichier) {
    var z = zoneImportKB();
    z.textContent = "";
    z.hidden = false;
    // La base du navigateur passe par la même mise en forme que le fichier :
    // deux fiches identiques se comparent alors à l'identique, quel que soit
    // l'ordre de leurs champs.
    var neuve = res.kb, ici = validerKB(window.KB).kb || window.KB;
    function parId(l) { var m = {}; (l || []).forEach(function (f) { m["f:" + f.id] = f; }); return m; }
    var avant = parId(ici.fiches), apres = parId(neuve.fiches);
    var ajoutees = [], modifiees = [], retirees = [], identiques = 0;
    neuve.fiches.forEach(function (f) {
      var a = avant["f:" + f.id];
      if (!a) ajoutees.push(f.titre);
      else if (JSON.stringify(a) !== JSON.stringify(f)) modifiees.push(f.titre);
      else identiques++;
    });
    (ici.fiches || []).forEach(function (f) { if (!apres["f:" + f.id]) retirees.push(f.titre); });
    function etapes(kb) { var n = 0; (kb.timeline || []).forEach(function (ph) { n += (ph.items || []).length; }); return n; }
    function noms(l) {
      var vus = l.slice(0, 6).map(function (t) { return "« " + (t.length > 60 ? t.slice(0, 59) + "…" : t) + " »"; }).join(", ");
      return l.length > 6 ? vus + " et " + (l.length - 6) + " de plus" : vus;
    }
    function pl(n, un, plusieurs) { return n + " " + (n > 1 ? plusieurs : un); }
    var faqChange = JSON.stringify(ici.faq || []) !== JSON.stringify(neuve.faq);
    var tlChange = JSON.stringify(ici.timeline || []) !== JSON.stringify(neuve.timeline);
    var rien = !ajoutees.length && !modifiees.length && !retirees.length && !faqChange && !tlChange;

    var bloc = el("div", "notice small");
    bloc.setAttribute("role", "region");
    bloc.setAttribute("aria-label", "Aperçu de l'import");
    var h = el("h3", null, "Avant de remplacer le contenu");
    h.style.marginTop = "0";
    h.tabIndex = -1;
    bloc.appendChild(h);
    var nom = String(nomFichier || "sans nom");
    bloc.appendChild(el("p", null, "Fichier « " + (nom.length > 80 ? nom.slice(0, 79) + "…" : nom) + " ». Rien n'est encore écrit : voici ce que ce fichier changerait dans ce navigateur."));
    var ul = el("ul");
    ul.appendChild(el("li", null, "Fiches : " + pl(neuve.fiches.length, "fiche", "fiches") + " dans le fichier, " + ici.fiches.length + " ici. " +
      (ajoutees.length ? pl(ajoutees.length, "ajoutée", "ajoutées") + " (" + noms(ajoutees) + "). " : "") +
      (modifiees.length ? pl(modifiees.length, "modifiée", "modifiées") + " (" + noms(modifiees) + "). " : "") +
      (retirees.length ? pl(retirees.length, "retirée", "retirées") + " (" + noms(retirees) + "). " : "") +
      (identiques ? pl(identiques, "identique", "identiques") + "." : "")));
    ul.appendChild(el("li", null, "Questions et réponses : " + neuve.faq.length + " dans le fichier, " + (ici.faq || []).length + " ici" +
      (faqChange ? ", elles seraient remplacées." : ", identiques.")));
    ul.appendChild(el("li", null, "Parcours : " + pl(etapes(neuve), "étape", "étapes") + " dans le fichier, " + etapes(ici) + " ici" +
      (tlChange ? ", il serait remplacé." : ", identique.")));
    bloc.appendChild(ul);
    if (res.neutralises) bloc.appendChild(el("p", null, pl(res.neutralises, "texte du fichier contenait", "textes du fichier contenaient") +
      " une balise, du code ou une adresse qui n'est pas une adresse web : ce contenu a été désarmé, il s'écrira comme un texte ordinaire, sans lien."));
    if (res.guides) bloc.appendChild(el("p", null, "Le guide pas à pas d'une fiche ne se reprend pas d'un fichier : celui du site est gardé (" +
      pl(res.guides, "guide du fichier écarté", "guides du fichier écartés") + ")."));
    if (res.ignores) bloc.appendChild(el("p", null, pl(res.ignores, "champ inconnu du site a été laissé", "champs inconnus du site ont été laissés") + " de côté."));

    var actions = el("div");
    actions.style.cssText = "display:flex; gap:8px; flex-wrap:wrap; margin-top:10px";
    function fermer(message) {
      z.textContent = "";
      z.appendChild(etatImportKB(message));
      var b = $("#x-import");
      if (b) b.focus();
    }
    if (rien) {
      bloc.appendChild(el("p", null, "Ce fichier contient exactement le contenu de ce navigateur : il n'y a rien à écrire."));
    } else {
      var oui = el("button", "btn", "Remplacer le contenu par ce fichier");
      oui.type = "button"; oui.id = "x-confirmer";
      oui.addEventListener("click", function () {
        window.KB = neuve;
        var ok = sauverKB();
        remplirSelectFiches();
        if (window.KB.fiches.length) chargerFicheDansFormulaire(window.KB.fiches[0].id);
        rendreAccueil(); rendreFiches(); rendreTimeline();
        if ($("#faq-liste")) rendreFaq(($("#q-faq") || {}).value || "");
        fermer("Import réussi : " + pl(window.KB.fiches.length, "fiche", "fiches") + "." +
          (ok ? "" : " La mémoire du navigateur est indisponible : le contenu vaut pour cette visite seulement."));
      });
      actions.appendChild(oui);
    }
    var nonB = el("button", "btn ghost", rien ? "Fermer" : "Annuler, ne rien écrire");
    nonB.type = "button"; nonB.id = "x-annuler";
    nonB.addEventListener("click", function () { fermer(rien ? "" : "Import annulé : rien n'a été écrit."); });
    actions.appendChild(nonB);
    bloc.appendChild(actions);
    z.appendChild(bloc);
    h.focus();
  }

  // La zone de l'aperçu et des messages d'import : créée sous les boutons au
  // premier besoin.
  function zoneImportKB() {
    var z = $("#x-apercu");
    if (z) return z;
    z = el("div");
    z.id = "x-apercu";
    z.style.marginTop = "12px";
    var rangee = $("#x-import").parentNode;
    rangee.parentNode.insertBefore(z, rangee.nextSibling);
    return z;
  }

  function etatImportKB(message) {
    var p = el("p", "hint", message);
    p.id = "x-etat";
    p.setAttribute("role", "status");
    if (message && window.annoncer) window.annoncer(message);
    return p;
  }

  function refuserImportKB(message) {
    var z = zoneImportKB();
    z.textContent = "";
    z.hidden = false;
    var bloc = el("div", "notice small");
    bloc.id = "x-refus";
    bloc.setAttribute("role", "alert");
    bloc.appendChild(el("strong", null, "Fichier refusé. "));
    bloc.appendChild(document.createTextNode(message + " Rien n'a été écrit : le contenu de ce navigateur n'a pas changé."));
    z.appendChild(bloc);
  }

  // ---------- Theme ----------
  // Trois etats : systeme (defaut), clair, sombre. Le choix est conserve.

  var STORAGE_THEME = "luxguide.theme.v1";
  var THEMES = ["systeme", "clair", "sombre"];
  var LIBELLE_THEME = { systeme: "Suivre le système", clair: "Clair", sombre: "Sombre" };
  var ICONE_THEME = { systeme: "◐", clair: "☀", sombre: "☾" };
  var themeCourant = "systeme";

  function appliquerTheme(t) {
    var r = document.documentElement;
    if (t === "clair") r.setAttribute("data-theme", "light");
    else if (t === "sombre") r.setAttribute("data-theme", "dark");
    else r.removeAttribute("data-theme");
    themeCourant = t;
  }

  // Le reglage n'est plus un bouton qui tourne dans l'en-tete, ou l'on ne
  // savait jamais sur quel etat on allait tomber : trois choix nommes, dans
  // les parametres, avec l'etat courant visible.
  function rendreTheme() {
    var z = $("#par-theme");
    if (!z) return;
    z.innerHTML = "";
    THEMES.forEach(function (t) {
      var b = el("button", "chip" + (t === themeCourant ? " actif" : ""),
        ICONE_THEME[t] + "  " + LIBELLE_THEME[t]);
      b.setAttribute("aria-pressed", String(t === themeCourant));
      b.addEventListener("click", function () {
        appliquerTheme(t);
        try { localStorage.setItem(STORAGE_THEME, t); } catch (e) { /* prive */ }
        rendreTheme();
      });
      z.appendChild(b);
    });
  }

  function initTheme() {
    var t = "systeme";
    try {
      var v = localStorage.getItem(STORAGE_THEME);
      if (THEMES.indexOf(v) !== -1) t = v;
    } catch (e) { /* stockage indisponible */ }
    appliquerTheme(t);
    rendreTheme();
  }

  // ---------- Parametres ----------
  //
  // Un seul endroit pour l'apparence, le profil, les donnees, le contenu et les
  // parametres de calcul, en cinq onglets. « Administration » ne disait rien au
  // visiteur, alors que la moitie de ce panneau le concerne directement.

  var STORAGE_TOUT = "luxguide.tout.v1";
  var toutAfficher = false;

  // Toutes les cles ecrites par le guide, avec ce qu'elles contiennent.
  // La liste sert a la fois a l'affichage et a l'effacement : rien ne peut
  // etre oublie d'un cote et pas de l'autre.
  var STOCKAGE = [
    ["luxguide.chat.v1", "Votre profil et les questions posées au guide"],
    ["luxguide.parcours.v1", "Les étapes du parcours que vous avez cochées"],
    ["luxguide.carte.v1", "Les adresses saisies dans l'onglet Comparer des logements"],
    ["luxguide.surmesure.v1", "Les lignes de votre tableau de comparaison"],
    ["luxguide.kb.v1", "Les fiches modifiées depuis les paramètres"],
    ["luxguide.params.v1", "Les paramètres de calcul modifiés"],
    ["luxguide.simulateur.v1", "Les montants saisis dans le simulateur"],
    ["luxguide.theme.v1", "Le thème choisi"],
    ["luxguide.rail.v1", "Le panneau « Poser une question » ouvert ou non"],
    ["luxguide.rail.largeur.v1", "La largeur du panneau « Poser une question »"],
    ["luxguide.tout.v1", "L'affichage sans filtrage de profil"],
    ["luxguide.trouver.v1", "Vos critères dans l'onglet Trouver ma commune"],
    ["luxguide.budget.v1", "Les montants saisis dans l'onglet Mon budget"],
    ["luxguide.portrait.v1", "La commune et les critères choisis dans l'onglet Comprendre une commune"],
    ["luxguide.selection.v1", "Votre sélection de communes, cinq au plus, partagée entre les outils"],
    ["luxguide.palette.v1", "Les derniers résultats ouverts depuis la recherche"],
    ["luxguide.droits.v1", "Votre situation dans « À quoi ai-je droit »"],
    ["luxguide.echeances.v1", "Vos dates, sur la page Mes échéances"],
    ["luxguide.loyer.v1", "Votre loyer, sur la page Loyer maximal"],
    ["luxguide.gouts.v1", "La carte choisie à l'accueil, et si vous avez accepté les cookies, les thèmes que vous lisez"],
    ["luxguide.tableau.v1", "Les colonnes gardées dans les tableaux comparatifs"],
    ["luxguide.epargne.v1", "Votre âge et votre foyer, sur la page Épargne et retraite dans une autre langue"],
    ["luxguide.pays.v1", "Votre pays, sur la page Frontaliers"],
    ["luxguide.chemin.v1", "La situation choisie sur l'accueil et les étapes déjà ouvertes"],
    ["luxguide.lignes.dst", "Le dernier lieu cherché dans l'onglet Bus, tram et train"],
    ["luxguide.jeux.age", "L'âge choisi dans l'onglet Où jouer avec les enfants"],
    ["luxguide.emprunt.etape.v1", "L'étape où vous vous êtes arrêté dans la capacité d'emprunt du simulateur"],
    ["luxguide.acte.v1", "L'acte de vente rempli et les pièces cochées sur la page Documents d'immatriculation"]
  ];

  // Ce que le site écrit aussi, mais sous des noms qui varient (un par fiche,
  // un par zone de carte) ou hors de la mémoire locale : on ne peut pas en
  // tenir la liste clé par clé, on les reconnaît à leur début. Ils se lisent
  // dans « Mes données » et s'effacent avec le reste ; ils n'entrent pas dans
  // le fichier de Mon dossier, qui ne reprend que la liste du dessus.
  // Troisième case : « local » (reste après la fermeture du navigateur) ou
  // « session » (disparaît avec l'onglet).
  var STOCKAGE_FAMILLES = [
    ["guide:", "Les cases cochées dans les listes à préparer des fiches", "local"],
    ["luxguide.mesure.", "Votre réponse sur les cookies (mesure des visites par Google Analytics)", "local"],
    ["prevoyance.", "Sur la page Épargne et retraite : le panneau de questions ouvert ou non, sa largeur, son accueil déjà vu", "local"],
    ["luxguide.animation.v1:", "Les trajets déjà calculés de la carte animée, gardés le temps de l'onglet", "session"],
    ["luxguide.dossier.rapport", "Le compte rendu d'un import de Mon dossier, gardé le temps d'un rechargement", "session"]
  ];

  // Les clés d'une mémoire du navigateur qui commencent par un préfixe.
  function clesDe(memoire, prefixe) {
    var l = [];
    try {
      for (var i = 0; i < memoire.length; i++) {
        var k = memoire.key(i);
        if (k && k.indexOf(prefixe) === 0) l.push(k);
      }
    } catch (e) { /* mémoire indisponible : rien à relever */ }
    return l;
  }
  function memoireDe(nom) {
    try { return nom === "session" ? window.sessionStorage : window.localStorage; } catch (e) { return null; }
  }

  function chargerTout() {
    try { toutAfficher = localStorage.getItem(STORAGE_TOUT) === "1"; } catch (e) {}
  }

  function rendreStockage() {
    var z = $("#par-stockage");
    if (!z) return;
    z.innerHTML = "";
    var tab = el("table", "par-stock");
    var tb = el("tbody");
    var total = 0, remplies = 0;
    STOCKAGE.forEach(function (s) {
      var v = null;
      try { v = localStorage.getItem(s[0]); } catch (e) {}
      var tr = el("tr");
      tr.appendChild(el("td", null, s[1]));
      var td = el("td", "num");
      if (v === null) td.appendChild(el("span", "sm-info", "rien"));
      else {
        remplies++; total += v.length;
        td.appendChild(el("span", "mat-hits", Math.max(1, Math.round(v.length / 1024)) + " Ko"));
      }
      tr.appendChild(td);
      tb.appendChild(tr);
    });
    STOCKAGE_FAMILLES.forEach(function (f) {
      var m = memoireDe(f[2]), poids = 0, n = 0;
      if (m) clesDe(m, f[0]).forEach(function (k) {
        var v = null;
        try { v = m.getItem(k); } catch (e) {}
        if (v !== null) { n++; poids += v.length; }
      });
      var tr = el("tr");
      tr.appendChild(el("td", null, f[1]));
      var td = el("td", "num");
      if (!n) td.appendChild(el("span", "sm-info", "rien"));
      else {
        remplies++; total += poids;
        td.appendChild(el("span", "mat-hits", Math.max(1, Math.round(poids / 1024)) + " Ko"));
      }
      tr.appendChild(td);
      tb.appendChild(tr);
    });
    tab.appendChild(tb);
    z.appendChild(tab);
    z.appendChild(el("p", "hint",
      remplies === 0 ? "Rien n'est enregistré pour le moment."
        : remplies + (remplies > 1 ? " entrées enregistrées, " : " entrée enregistrée, ") +
          "environ " + Math.max(1, Math.round(total / 1024)) + " Ko au total."));
  }

  function effacerDonnees() {
    STOCKAGE.forEach(function (s) {
      try { localStorage.removeItem(s[0]); } catch (e) {}
    });
    STOCKAGE_FAMILLES.forEach(function (f) {
      var m = memoireDe(f[2]);
      if (m) clesDe(m, f[0]).forEach(function (k) { try { m.removeItem(k); } catch (e) {} });
    });
    // Le filet : tout ce qui porte le nom du site part aussi, dans les deux
    // mémoires, même une clé qu'un module aurait ajoutée sans la déclarer
    // plus haut. « Tout effacer » ne dépend pas d'une liste tenue à la main.
    ["local", "session"].forEach(function (nom) {
      var m = memoireDe(nom);
      if (m) clesDe(m, "luxguide.").forEach(function (k) { try { m.removeItem(k); } catch (e) {} });
    });
    var e = $("#par-effacer-etat");
    if (e) e.textContent = "Effacé. La page va se recharger pour repartir de zéro.";
    setTimeout(function () { window.location.reload(); }, 900);
  }

  function rendreProfilChamps() {
    var z = $("#par-profil-champs");
    if (!z || !window.CHAT || !window.CHAT.champs) return;
    z.innerHTML = "";
    var r = el("div", "row");
    window.CHAT.champs().forEach(function (c) {
      var d = el("div");
      d.appendChild(el("label", null, c.question));
      var s = el("select");
      var vide = el("option", null, "Non renseigné");
      vide.value = "";
      s.appendChild(vide);
      c.options.forEach(function (o) {
        var op = el("option", null, window.CHAT.afficher ? window.CHAT.afficher(o) : o);
        op.value = o;
        if (profil[c.cle] === o) op.selected = true;
        s.appendChild(op);
      });
      s.addEventListener("change", function () {
        if (s.value) profil[c.cle] = s.value; else delete profil[c.cle];
        sauverConversation();
        rendreTimeline();
        rendreFiches();
        rendreAccueil();
      });
      d.appendChild(s);
      r.appendChild(d);
    });
    z.appendChild(r);
  }

  function initParametres() {
    chargerTout();
    var vues = ["apparence", "profil", "donnees", "contenu", "calcul"];
    $$("#par-tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#par-tabs button").forEach(function (x) { x.classList.toggle("actif", x === b); });
        var v = b.dataset.par;
        vues.forEach(function (n) {
          var z = $("#par-" + n);
          if (z) z.hidden = n !== v;
        });
        if (v === "donnees") rendreStockage();
        if (v === "profil") rendreProfilChamps();
        if (v === "apparence") rendreTheme();
      });
    });

    var t = $("#par-tout");
    if (t) {
      t.checked = toutAfficher;
      t.addEventListener("change", function () {
        toutAfficher = t.checked;
        try { localStorage.setItem(STORAGE_TOUT, toutAfficher ? "1" : "0"); } catch (e) {}
        rendreTimeline();
        rendreFiches();
        rendreAccueil();
      });
    }

    var v = $("#par-profil-vider");
    if (v) {
      v.addEventListener("click", function () {
        profil = window.CHAT.profilVide();
        sauverConversation();
        rendreProfilChamps();
        rendreTimeline();
        rendreFiches();
        rendreAccueil();
      });
    }

    var e = $("#par-effacer");
    if (e) {
      e.addEventListener("click", function () {
        if (e.dataset.confirme === "1") { effacerDonnees(); return; }
        e.dataset.confirme = "1";
        e.textContent = "Confirmer l'effacement";
        var s = $("#par-effacer-etat");
        if (s) {
          s.textContent = "Cette action efface tout ce que liste le tableau ci-dessus : le profil, " +
            "le parcours coché, le budget, les adresses de la carte, le tableau de comparaison, " +
            "les fiches modifiées et le reste. Elle est définitive.";
        }
      });
    }
  }

  // ---------- Navigation ----------

  var PANNEAUX = ["accueil", "fiches", "parcours", "faq", "simulateur", "comparateur", "avantages", "budget", "carte", "lignes", "cartes", "trouver", "portrait", "jeux", "donnees", "dossier", "assistant", "admin"];

  var pagePrecedente = null;

  // La barre, ses menus, leur clavier et leur fondu de defilement sont communs
  // a tout le site et vivent dans app/entete.js. Le guide n'en garde que ce qui
  // lui est propre : ouvrir un panneau et marquer la section ouverte.
  function majDefilementOnglets() { if (window.Entete) window.Entete.majDefilement(); }
  function fermerMenus(sauf) { if (window.Entete) window.Entete.fermerMenus(sauf); }

  // Une animation de defilement n'est pas un ornement pour tout le monde :
  // certains la ressentent physiquement. On la coupe quand le systeme le demande.
  function doux() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto" : "smooth";
  }

  // L'entree a montrer pour une section : son bouton, ou celui de sa famille
  // quand la section vit dans un menu.
  function entreeOnglet(nom) {
    var b = $$("#tabs [data-panel]").filter(function (x) { return x.dataset.panel === nom; })[0];
    if (!b) return null;
    var g = b.closest ? b.closest(".grp") : null;
    return g ? $(".grp-btn", g) : b;
  }

  function amenerOngletEnVue(nom) {
    var nav = $("#tabs");
    if (!nav || nav.scrollWidth <= nav.clientWidth + 2) return;
    var b = entreeOnglet(nom);
    if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "nearest", behavior: doux() });
  }

  function initOnglets() {
    // Entrees directes et entrees de menu portent toutes data-panel.
    $$("#tabs [data-panel]").forEach(function (b) {
      b.addEventListener("click", function () { ouvrir(b.dataset.panel); });
    });

    // Boutons d'appel a l'action de la page d'accueil
    $$("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { ouvrir(b.dataset.go); });
    });
    // Le logo ramene a l'accueil : c'est ce que tout le monde essaie.
    var marque = $("#brand");
    if (marque) marque.addEventListener("click", function () { ouvrir("accueil"); });
    // L'administration n'est pas une section du guide, c'est un outil.
    var adm = $("#admin-btn");
    if (adm) adm.addEventListener("click", function () { ouvrir("admin"); });
  }

  // ---------- L'historique et le defilement ----------
  //
  // Un geste du visiteur (ouvrir un panneau, une fiche, une commune) cree une
  // entree d'historique ; remettre un etat en place n'en cree pas. Chaque
  // entree porte un numero dans history.state, et la position de lecture est
  // retenue sous ce numero. Une entree qui revient avec son numero est donc un
  // retour (boutons precedent et suivant, rechargement) : on rend la position.
  // Sans numero, c'est une page nouvelle : elle s'ouvre en haut.
  //
  // window.HISTORIQUE sert aussi a app/portrait.js et a app/cartes.js.
  var positions = {}, entree = null, cible = null, reprise = 0, enReprise = false, dernierGeste = 0;
  var CLE_POSITIONS = "luxguide.defilement";

  function numeroEntree() {
    var e = history.state;
    return e && typeof e === "object" && e.entree ? e.entree : null;
  }
  function numeroter() {
    entree = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    marquerEntree();
  }
  // D'autres modules remplacent l'adresse avec un etat vide : le numero est
  // repose, sans toucher a l'adresse.
  function marquerEntree() {
    if (numeroEntree() === entree) return;
    try { history.replaceState({ entree: entree }, ""); } catch (e) { /* file:// */ }
  }
  // Tant qu'un retour n'est pas en place, la page n'est pas a sa position : la
  // valeur deja retenue reste la bonne.
  function retenirPosition(y) {
    if (entree && !enReprise && cible === null) positions[entree] = y === undefined ? window.pageYOffset : y;
  }
  // y : la position lue avant que le panneau ne change, si l'appelant l'a deja
  // change. Une page raccourcie aurait remonte d'elle-meme.
  function pousser(h, y) {
    retenirPosition(y);
    marquerEntree();
    arreterReprise();
    cible = null;
    try { history.pushState(null, "", h); } catch (e) { return; /* file:// */ }
    numeroter();
  }

  // La feuille de style anime tout defilement (scroll-behavior: smooth). Changer
  // de page n'est pas un trajet : on y arrive d'un coup, sans quoi la nouvelle
  // page deroule sa hauteur sous les yeux du visiteur.
  function sauter(y) {
    try { window.scrollTo({ top: y, left: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, y); }
  }

  function arreterReprise() { reprise++; enReprise = false; }
  // Les panneaux s'ecrivent apres coup, une fois leur base lue, et se
  // redessinent : la position est rendue des que la page est assez longue,
  // puis tenue jusqu'a ce que sa hauteur ne bouge plus. Si le visiteur defile
  // ou touche une touche avant, on le laisse ou il est.
  function rendrePosition(y) {
    var n = ++reprise, debut = Date.now(), calme = 0, haut = -1;
    enReprise = true;
    (function essai() {
      if (n !== reprise) return;
      if (dernierGeste > debut || Date.now() - debut > 10000 || calme > 10) { enReprise = false; return; }
      var h = document.documentElement.scrollHeight;
      if (y <= h - window.innerHeight + 1) {
        if (Math.abs(window.pageYOffset - y) > 1) sauter(y);
        calme = h === haut ? calme + 1 : 0;
      }
      haut = h;
      window.setTimeout(essai, 100);
    })();
  }

  function reprendre() {
    if (cible === null) return;
    var y = cible;
    cible = null;
    rendrePosition(y);
  }

  // Amene un resultat sous l'en-tete collant et donne le focus a son titre.
  // Sans animation, donc sans rien a changer pour qui a demande « moins
  // d'animations ».
  function arriver(titre) {
    if (!titre) return;
    arreterReprise();
    titre.setAttribute("tabindex", "-1");
    try { titre.focus({ preventScroll: true }); } catch (e) { titre.focus(); }
    sauter(Math.max(0, titre.getBoundingClientRect().top + window.pageYOffset - hauteurEntete() - 16));
  }

  window.HISTORIQUE = {
    pousser: pousser,
    arriver: arriver,
    // Vrai pendant qu'un retour se dessine : le module ne deplace pas la page.
    retour: function () { return cible !== null; },
    // Le visiteur a-t-il agi depuis cet instant (Date.now()) ?
    gesteDepuis: function (t) { return dernierGeste > t; }
  };

  function initHistorique() {
    // Le navigateur rendrait la position avant que le panneau ne soit ecrit.
    try { history.scrollRestoration = "manual"; } catch (e) { /* navigateur ancien */ }
    // Un rechargement, ou le retour depuis une autre page du site.
    try { positions = JSON.parse(sessionStorage.getItem(CLE_POSITIONS) || "{}") || {}; } catch (e) { positions = {}; }
    entree = numeroEntree();
    if (entree) cible = positions[entree] === undefined ? null : positions[entree];
    else numeroter();
    window.addEventListener("pagehide", function () {
      retenirPosition();
      marquerEntree();
      try { sessionStorage.setItem(CLE_POSITIONS, JSON.stringify(positions)); } catch (e) { /* stockage refuse */ }
    });
    // popstate passe avant hashchange, et la page est encore celle que l'on
    // quitte : c'est le moment de retenir sa position.
    window.addEventListener("popstate", function () {
      retenirPosition();
      arreterReprise();
      var id = numeroEntree();
      cible = id && positions[id] !== undefined ? positions[id] : null;
      if (id) entree = id; else numeroter();
      // Deux entrees a la meme ancre : hashchange ne passera pas.
      if (cible !== null) window.setTimeout(reprendre, 250);
    });
    ["wheel", "touchmove", "pointerdown", "keydown", "click"].forEach(function (t) {
      window.addEventListener(t, function (e) {
        // Alt + fleche est le raccourci du retour, pas un geste dans la page.
        if (t === "keydown" && (e.altKey || e.ctrlKey || e.metaKey || e.key === "Shift")) return;
        dernierGeste = Date.now();
        marquerEntree();
      }, { passive: true, capture: true });
    });
  }

  function ouvrir(nom, sansHash) {
    var yAvant = window.pageYOffset;
    if (PANNEAUX.indexOf(nom) === -1) nom = "accueil";
    // Au chargement de la page le focus n'est nulle part, et doit le rester :
    // la premiere tabulation commence par le lien d'evitement.
    var focusAvant = !!document.activeElement && document.activeElement !== document.body;
    // Retenue pour revenir au contenu quand on rebascule en panneau lateral.
    var courante = $$(".panel").filter(function (p) { return !p.hidden; })[0];
    if (courante) pagePrecedente = courante.id.replace("panel-", "");
    // La conversation ne s'affiche pas deux fois : ouvrir l'assistant en pleine
    // page referme le panneau lateral.
    if (nom === "assistant" && document.body.classList.contains("rail-ouvert")) cacherWidget();
    if (nom === "simulateur" && !window.COMMUNES) setTimeout(function () { try { majEmprunt(); } catch (e) {} }, 0);
    if (nom === "carte") {
      initCarte();
      // La carte a pu etre creee dans un panneau cache : recaler sa taille
      if (carteObj) setTimeout(function () { carteObj.invalidateSize(); }, 60);
    }
    // La section ouverte se marque, et la famille qui la contient avec elle :
    // sinon la barre n'indique plus rien des que la section est dans un menu.
    fermerMenus();
    $$("#tabs [data-panel]").forEach(function (b) {
      if (b.dataset.panel === nom) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    $$("#tabs .grp").forEach(function (g) {
      var b = $(".grp-btn", g);
      var dedans = $$("[data-panel]", g).filter(function (x) {
        return x.dataset.panel === nom;
      }).length > 0;
      if (b) b.classList.toggle("actif", dedans);
    });
    var adm = $("#admin-btn");
    if (adm) adm.setAttribute("aria-pressed", String(nom === "admin"));
    setTimeout(majBulle, 0);
    amenerOngletEnVue(nom);
    setTimeout(majDefilementOnglets, 320);
    $$(".panel").forEach(function (p) { p.hidden = p.id !== "panel-" + nom; });
    // L'accueil porte l'avancement du parcours et les comptes de chaque
    // section : il se recalcule a chaque visite, sinon il affiche l'etat
    // du chargement de la page.
    if (nom === "accueil") rendreAccueil();
    // L'onglet Fiches revient toujours a la liste (une fiche ouverte la masquait,
    // barre de recherche comprise). montrerFiche, appele ensuite le cas echeant,
    // rouvre le detail par-dessus.
    if (nom === "fiches") {
      var qf = $("#q-fiches") ? $("#q-fiches").value.trim() : "";
      if (qf) {
        rendreFiches(window.CHAT.rechercher(qf, 50).map(function (h) { return h.fiche; }));
      } else {
        rendreFiches();
      }
    }
    // Le portrait complete son adresse (#portrait/Mersch) : rouvrir son onglet
    // quand il est deja affiche ne change rien, donc pas d'entree.
    var dejaLa = nom === "portrait" && courante && courante.id === "panel-portrait" && window.location.hash.indexOf("#portrait/") === 0;
    if (!sansHash && !dejaLa && window.location.hash !== "#" + nom) {
      // pushState et non replaceState : chaque vue devient une entree
      // d'historique, le bouton retour du navigateur fonctionne.
      pousser("#" + nom, yAvant);
    }
    // Un retour garde sa position : ouvrirDepuisHash la rend.
    if (cible === null || !sansHash) sauter(0);
    // Le bouton qui a ouvert le panneau a pu disparaitre avec le precedent
    // (une tuile, une entree de menu qui se referme) : le focus tomberait sur
    // <body>. Il va alors au titre du panneau. Un onglet de la barre, lui,
    // reste a l'ecran et garde le focus.
    // Deux passes : un module d'onglet charge a la demande ecrit son panneau
    // juste apres l'ouverture, et emporterait le titre qui venait de recevoir
    // le focus.
    if (focusAvant) {
      window.setTimeout(function () { if (focusPerdu()) focusTitre(); }, 0);
      window.setTimeout(function () { if (focusPerdu()) focusTitre(); }, 500);
    }
  }

  // Ouverture directe par ancre.
  //   #simulateur        ouvre un onglet
  //   #fiche/bail        ouvre directement une fiche, lien partageable
  function ouvrirDepuisHash() {
    suivreHash();
    // Apres les autres ecouteurs de hashchange, qui redessinent leur panneau.
    if (cible !== null) window.setTimeout(reprendre, 0);
  }

  function suivreHash() {
    var h = (window.location.hash || "").replace("#", "");
    if (!h) { ouvrir("accueil", true); return; }
    if (h.indexOf("fiche/") === 0) {
      var id = h.slice(6);
      ouvrir("fiches", true);
      montrerFiche(id, true);
      return;
    }
    // #portrait/Mersch : le panneau s'ouvre, app/portrait.js lit le nom.
    if (h.indexOf("portrait/") === 0) { ouvrir("portrait", true); return; }
    // #avantages/cis : le panneau s'ouvre, app/avantages.js déplie la carte.
    if (h.indexOf("avantages/") === 0) { ouvrir("avantages", true); return; }
    // #accueil/chemin/2 : l'accueil s'ouvre, app/chemins.js lit le numéro.
    if (h.indexOf("accueil/") === 0) { ouvrir("accueil", true); return; }
    // #faq/logement : les questions d'un seul thème, lien partageable.
    if (h.indexOf("faq/") === 0) {
      ouvrir("faq", true);
      var voulu = h.slice(4).toLowerCase();
      ORDRE_FICHES.map(function (o) { return o[0]; }).concat("Frontaliers").forEach(function (t) { if (t.toLowerCase() === voulu) choisirThemeFaq(t); });
      return;
    }
    if (h.indexOf("simulateur/") === 0) {
      ouvrir("simulateur", true);
      choisirVueSim(h.slice(11), true);
      return;
    }
    if (h === "simulateur" && $("#sim-tabs")) choisirVueSim("salaire", true);
    ouvrir(h, true);
  }

  // Revele les elements au defilement.
  function activerApparition(racine) {
    var cibles = $$(".reveal:not(.vu)", racine || document);
    if (!("IntersectionObserver" in window)) {
      cibles.forEach(function (e) { e.classList.add("vu"); });
      return;
    }
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        var d = Math.min(i * 55, 300);
        setTimeout(function () { e.target.classList.add("vu"); }, d);
        obs.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    cibles.forEach(function (e) { obs.observe(e); });

    // Filet de securite : un contenu qui reste a opacite zero parce qu'un
    // observateur n'a pas reagi est un contenu perdu. Passe ce delai, tout
    // s'affiche, animation ou pas. L'apparition reste un agrement, jamais une
    // condition pour voir la page.
    setTimeout(function () {
      cibles.forEach(function (e) {
        if (!e.classList.contains("vu")) { e.classList.add("vu"); obs.unobserve(e); }
      });
    }, 2500);
  }

  // ---------- Visuels ----------

  // Un visuel par categorie. Les photos sont dans assets/, sous licence libre.
  var VISUELS = {
    "Administratif": "assets/administratif.jpg",
    "Logement": "assets/logement.jpg?v=2",
    "Impots": "assets/finances.jpg",
    "Finances": "assets/travail.jpg",
    "Travail": "assets/travail.jpg",
    "Famille": "assets/famille.jpg",
    "Sante": "assets/nature.jpg",
    "Mobilite": "assets/mobilite.jpg",
    "Quotidien": "assets/quotidien.jpg",
    // La tuile de l'epargne partageait le visuel du comparateur, deux fois la
    // meme photo cote a cote dans la meme rangee.
    "Epargne": "assets/nature.jpg",
    "Avantages": "assets/quotidien.jpg"
  };
  function visuel(cat) { return VISUELS[cat] || "assets/administratif.jpg"; }

  // Les categories servent d'identifiants et n'ont donc pas d'accent dans la
  // base. Elles ne s'affichent jamais brutes : « Sante » se lit « Santé ».
  var CATS_AFFICHAGE = {
    "Sante": "Santé", "Impots": "Impôts", "Mobilite": "Mobilité"
  };
  function libelleCat(c) { return CATS_AFFICHAGE[c] || c; }

  // La grille des fiches n'a plus de photo. Neuf visuels pour trente-six
  // fiches, c'est la meme facade cinq fois de suite : on ne distingue plus les
  // cartes, et la repetition ressemble a un defaut de chargement. La photo
  // reste la ou elle a du sens, dans le bandeau de la fiche ouverte. La page
  // cesse au passage de charger trente-six images.
  function carteFiche(f) {
    var t = el("article", "fcarte reveal");
    t.tabIndex = 0;
    t.setAttribute("role", "button");
    t.dataset.cat = f.cat;
    // Pour rendre le focus a cette carte quand on revient de la fiche.
    t.dataset.fiche = f.id;
    t.appendChild(el("span", "fcarte-cat", libelleCat(f.cat)));
    t.appendChild(el("h3", null, f.titre));
    t.appendChild(el("p", null, f.resume));
    var ouvrirFiche = function () { montrerFiche(f.id); };
    t.addEventListener("click", ouvrirFiche);
    t.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ouvrirFiche(); }
    });
    return t;
  }

  // etiquette : ce qui s'imprime sur le visuel. null pour n'en mettre aucune,
  // parce qu'une carte de section n'appartient a aucune categorie de fiche.
  function tuile(cat, titre, texte, compte, onClick, etiquette) {
    var t = el("div", "tuile reveal");
    var v = el("div", "visuel");
    var img = el("img");
    img.src = visuel(cat); img.alt = ""; img.loading = "lazy";
    v.appendChild(img);
    if (etiquette !== null) v.appendChild(el("span", "etiquette", etiquette || libelleCat(cat)));
    t.appendChild(v);
    var c = el("div", "corps");
    c.appendChild(el("h3", null, titre));
    c.appendChild(el("p", null, texte));
    if (compte) c.appendChild(el("div", "compte", compte));
    t.appendChild(c);
    // Une tuile mene a une section : c'est un lien, pour le clavier comme
    // pour le lecteur d'ecran.
    activable(t, "link", onClick);
    return t;
  }

  // ---------- Accueil ----------

  // L'accueil ne recopie plus les sections. Il repetait la FAQ presque
  // integralement, et listait les fiches que l'onglet Fiches liste deja. Il
  // sert maintenant a une seule chose : dire ce que contient le guide, montrer
  // ou l'on en est, et ouvrir la bonne porte.
  function rendreAccueil() {
    rendreReprise();
    rendreSections();
    rendreCredits();
    activerApparition();
  }

  // Reprendre la ou l'on s'est arrete. N'apparait que si quelque chose a
  // commence : sinon c'est une case vide qui occupe le haut de la page.
  function rendreReprise() {
    var z = $("#accueil-reprise");
    if (!z) return;
    z.innerHTML = "";
    var coches = chargerCoches();
    var faites = Object.keys(coches).length;
    var total = etapesVisibles();
    var connu = profilRenseigne();
    if (!faites && !connu) return;

    var c = el("div", "reprise");
    var g = el("div", "reprise-txt");
    if (faites) {
      g.appendChild(el("h3", null, "Vous avez déjà coché " + faites +
        (faites > 1 ? " étapes" : " étape") + " sur " + total));
      var reste = Math.max(0, total - faites);
      g.appendChild(el("p", null, reste
        ? "Il en reste " + reste + " dans votre parcours. Les étapes affichées tiennent compte de votre profil."
        : "Votre parcours est complet. Les fiches restent là si vous avez besoin d'y revenir."));
    } else {
      g.appendChild(el("h3", null, "Votre profil est enregistré"));
      g.appendChild(el("p", null, window.CHAT.decrireProfil(profil) +
        ". Le parcours et les fiches sont déjà filtrés en conséquence."));
    }
    // Tout ce qui est saisi, et pas seulement le parcours, tient sur une
    // page que l'on peut télécharger : le lien est là où l'on reprend.
    var dossier = el("p", "reprise-dossier");
    var versDossier = el("a", null, "Voir tout ce que j'ai saisi : Mon dossier");
    versDossier.href = "#dossier";
    dossier.appendChild(versDossier);
    g.appendChild(dossier);
    c.appendChild(g);

    var barre = el("div", "reprise-jauge");
    var i = el("i");
    i.style.width = (total ? Math.round(100 * faites / total) : 0) + "%";
    barre.appendChild(i);
    c.appendChild(barre);

    var b = el("button", "btn", faites ? "Reprendre le parcours" : "Voir mon parcours");
    b.addEventListener("click", function () { ouvrir("parcours"); });
    c.appendChild(b);
    z.appendChild(c);
  }

  function etapesVisibles() {
    var n = 0;
    (window.KB.timeline || []).forEach(function (etape) {
      (etape.items || []).forEach(function (item) {
        if (etapeConcerne(item, profil)) n++;
      });
    });
    return n;
  }

  // Les outils par famille : le premier en grand, avec son dessin, les autres en
  // liste. Quatorze tuiles de meme taille ne disaient pas par laquelle commencer.
  function rendreSections() {
    var g = $("#accueil-sections");
    if (!g) return;
    g.innerHTML = "";
    var nbCats = {};
    window.KB.fiches.forEach(function (f) { nbCats[f.cat] = 1; });

    // Trois familles, avec les mots du menu du haut.
    var FAMILLES = [
      ["Démarches", "Pour qui arrive ou déménage", ["parcours", "fiches", "faq"]],
      ["Argent", "Pour tout le monde", ["budget", "simulateur", "avantages", "comparateur", "epargne"]],
      ["Logement et vie ici", "Pour tout le monde", ["trouver", "portrait", "cartes", "carte", "lignes", "jeux"]]
    ];
    // Titre, texte, compte.
    var OUTILS = {
      parcours: ["Parcours d'installation",
        "Les démarches dans l'ordre où elles se conditionnent : la commune d'abord, puis le matricule, la sécurité sociale, la banque et les impôts. Chaque étape se coche.",
        etapesVisibles() + " étapes"],
      fiches: ["Fiches pratiques",
        "Une fiche par sujet, avec ses points clés et ses sources officielles.",
        window.KB.fiches.length + " fiches, " + Object.keys(nbCats).length + " thèmes"],
      faq: ["Questions et réponses",
        "Les questions que l'on se pose en arrivant, avec une réponse vérifiée et la fiche qui la porte.",
        window.KB.faq.length + " questions"],
      // La question entière en un écran : le net du simulateur, le loyer de
      // la commune et les dépenses saisies, jusqu'au reste à vivre.
      budget: ["Mon budget",
        "Avec ce salaire brut, dans cette commune, que reste\u2011t\u2011il en fin de mois ? Le net, le loyer annoncé et vos dépenses, sur un seul écran.",
        "Du brut au reste à vivre"],
      simulateur: ["Simulateur",
        "Le salaire net à partir du brut, la classe d'impôt et la capacité d'emprunt. Barème officiel, résultat indicatif."],
      comparateur: ["Comparateur",
        "Quatre contrats habitation lus intégralement, clause citée, et trois démonstrations sur l'auto, le mobile et l'électricité."],
      // Le compte vient du module app/avantages.js, charge avant ui.js.
      avantages: ["Économies et avantages fiscaux",
        "Crédits d'impôt, aides et allocations : le montant, la source, et s'il faut le demander.",
        window.AVANTAGES ? window.AVANTAGES.liste.length + " avantages" : ""],
      // L'epargne et la retraite ont leur propre site : le lien y mene au lieu
      // d'ouvrir une section.
      epargne: ["Épargne et retraite",
        "La déduction de la prévoyance-vieillesse et des autres postes, chiffrée sur votre situation, sur une page à part."],
      trouver: ["Trouver ma commune",
        "Votre budget, votre lieu de travail et ce qui compte pour vous, chaque critère avec son poids : les cent communes se classent, et chaque note se déplie chiffre par chiffre.",
        "100 communes, 9 critères"],
      // Le portrait en phrases : app/portrait.js. Le compte des quartiers est
      // celui de la base des communes, chargee plus tard : a reprendre ici
      // si la Ville en change le decoupage.
      portrait: ["Comprendre une commune",
        "Chaque commune racontée en phrases, avec son rang parmi les cent et ses sources.",
        "100 communes, 24 quartiers"],
      carte: ["Comparer des logements",
        "Jusqu'à " + (MAX_LOGEMENTS || 10) + " adresses côte à côte : trajet, écoles, crèches, commerces et santé autour de chacune."],
      lignes: ["Bus, tram et train",
        "Tous les arrêts d'où l'on rejoint son travail sans changement, colorés par temps de trajet."],
      cartes: ["Les communes, chiffre par chiffre",
        "Loyers, salaires, écoles et population sur la carte et dans le temps, des deux côtés de la frontière.",
        "48 indicateurs, 1\u00a0006 communes"],
      // Le compte est celui de LIEUX dans app/jeux.js, charge apres ui.js et
      // qui ne l'expose pas : a reprendre ici quand la liste change.
      jeux: ["Où jouer avec les enfants",
        "Les aires de jeux couvertes pour les jours de pluie et les parcs, filtrés par l'âge.",
        "15 lieux, dont 9 couverts"]
    };

    // De vrais liens : ils s'ouvrent aussi dans un nouvel onglet du navigateur.
    function lienOutil(id, grand) {
      var o = OUTILS[id], a = el("a", grand ? "acc-outil-grand reveal" : "acc-outil");
      a.href = id === "epargne" ? "prevoyance/" : "#" + id;
      var d = el("span", "acc-outil-dessin");
      d.innerHTML = (window.VISUELS_OUTILS && window.VISUELS_OUTILS[id]) || "";
      a.appendChild(d);
      var t = el("div", "acc-outil-dit"), p = el("p", null, o[1]);
      t.appendChild(el("h4", null, o[0]));
      t.appendChild(p);
      if (o[2]) {
        if (!grand) p.appendChild(document.createTextNode(" "));
        (grand ? t : p).appendChild(el("span", "acc-outil-compte", o[2] + (grand ? "" : ".")));
      }
      a.appendChild(t);
      return a;
    }

    FAMILLES.forEach(function (fam) {
      var s = el("section", "acc-fam"), tete = el("div", "acc-fam-tete");
      tete.appendChild(el("h3", null, fam[0]));
      tete.appendChild(el("span", null, fam[1]));
      s.appendChild(tete);
      var corps = el("div", "acc-fam-corps"), ul = el("ul", "acc-outils" + (fam[2].length < 4 ? " peu" : ""));
      corps.appendChild(lienOutil(fam[2][0], true));
      fam[2].slice(1).forEach(function (id) {
        var li = el("li", "reveal");
        li.appendChild(lienOutil(id));
        ul.appendChild(li);
      });
      corps.appendChild(ul);
      s.appendChild(corps);
      g.appendChild(s);
    });
  }

  function rendreCredits() {
    var c = $("#credits-photos");
    if (!c) return;
    // La licence CC BY-SA demande de nommer chaque auteur. La liste ecrite ici
    // sert tout de suite, et quand la page est ouverte sans serveur ; celle de
    // assets/CREDITS.json la remplace des qu'elle est lue, pour qu'une photo
    // ajoutee la-bas soit creditee ici sans toucher a ce fichier.
    function ecrire(auteurs) {
      c.innerHTML = "";
      c.appendChild(document.createTextNode(
        "Photographies : Luxembourg, via Wikimedia Commons, sous licence Creative Commons " +
        "Attribution, Partage dans les mêmes conditions (CC BY-SA). Auteurs : " +
        auteurs.join(", ") + ". Titre, version de la licence et page d'origine de chaque photo dans "));
      var a = el("a", null, "assets/CREDITS.json");
      a.href = "assets/CREDITS.json";
      c.appendChild(a);
      c.appendChild(document.createTextNode("."));
    }
    ecrire(["Cayambe", "Krzysztof Golik", "Dennis G. Jarvis", "GilPe", "Michael Paraskevas",
      "Pudelek (Marcin Szala)", "Dietmar Rabich"]);
    if (!window.fetch || location.protocol === "file:") return;
    fetch("assets/CREDITS.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (liste) {
      if (!Array.isArray(liste)) return;
      var vus = {}, auteurs = [];
      liste.forEach(function (p) {
        var n = p && typeof p.auteur === "string" ? p.auteur.trim() : "";
        if (n && !vus[n]) { vus[n] = true; auteurs.push(n); }
      });
      if (auteurs.length) ecrire(auteurs);
    }).catch(function () { /* la liste ecrite plus haut reste */ });
  }

  // ---------- Fiches ----------

  var voirToutesFiches = false;

  function rendreFiches(liste) {
    var g = $("#fiches-grid");
    g.innerHTML = "";
    var perso = $("#fiches-perso");
    if (perso) perso.innerHTML = "";

    var effective = liste;
    // Le filtre par theme vit ici, la ou sont les fiches. Il etait sur la page
    // d'accueil, qui renvoyait vers une liste que rien n'indiquait comme
    // filtree : la porte d'entree faisait le travail de la section.
    rendreThemes();
    if (!liste && themeActif) {
      effective = window.KB.fiches.filter(function (f) { return f.cat === themeActif; });
    }

    // Sans recherche ni theme : si le profil est connu, ne montrer par defaut
    // que les fiches qui concernent ce profil, avec l'interrupteur pour tout voir.
    if (!liste && !themeActif && profilRenseigne() && perso && !toutAfficher) {
      var filtrer = !voirToutesFiches;
      if (filtrer) effective = window.CHAT.fichesPourProfil(profil);
      var bandeau = el("div", "notice small");
      bandeau.appendChild(document.createTextNode(
        (filtrer ? "Fiches adaptées à votre profil : " : "Toutes les fiches. Votre profil : ") +
        window.CHAT.decrireProfil(profil) + ". "));
      var b = el("button", "chip", filtrer ? "Voir toutes les fiches" : "Ne voir que mes fiches");
      b.addEventListener("click", function () { voirToutesFiches = !voirToutesFiches; rendreFiches(); });
      bandeau.appendChild(b);
      perso.appendChild(bandeau);
    }

    // Sans recherche ni filtre, les fiches se groupent par theme. Trente-six
    // cartes d'un bloc, toutes du meme poids, ne disent pas par ou commencer ;
    // un intitule tous les quelques rangs redonne des reperes en defilant.
    // Une recherche garde l'ordre de pertinence ; tout le reste suit l'ordre
    // des themes.
    var lot = liste ? effective : ordonner(effective || window.KB.fiches);
    if (!liste && !themeActif && !profilRenseigne()) {
      var ordre = [];
      lot.forEach(function (f) { if (ordre.indexOf(f.cat) === -1) ordre.push(f.cat); });
      ordre.forEach(function (c) {
        var dedans = lot.filter(function (f) { return f.cat === c; });
        var tete = el("div", "grp-tete");
        tete.appendChild(el("h2", null, libelleCat(c)));
        tete.appendChild(el("span", "grp-compte",
          dedans.length + (dedans.length > 1 ? " fiches" : " fiche")));
        g.appendChild(tete);
        var sous = el("div", "grid grp-grille sans-etiquette");
        dedans.forEach(function (f) { sous.appendChild(carteFiche(f)); });
        g.appendChild(sous);
      });
    } else {
      lot.forEach(function (f) { g.appendChild(carteFiche(f)); });
    }
    if (!g.children.length) g.appendChild(el("p", "muted", "Aucune fiche ne correspond à cette recherche."));
    activerApparition(g);
    $("#fiches-liste").hidden = false;
    $("#fiche-detail").hidden = true;
  }

  var themeActif = null;

  // L'ordre des themes et, dans chacun, celui des fiches. La base les rend
  // dans l'ordre ou elles ont ete ecrites : la sante passait avant le
  // logement, et « Quitter le Luxembourg » avant « Voter ». Ici l'ordre suit
  // la vie : s'installer, se loger, travailler, payer l'impot, puis le reste ;
  // et dans un theme, ce qui se fait d'abord vient d'abord. Une fiche absente
  // de la liste se range a la fin de son theme, sans disparaitre.
  var ORDRE_FICHES = [
    ["Administratif", ["arrivee", "titre_sejour", "administration", "luxtrust", "papiers", "vote", "nationalite", "quitter"]],
    ["Logement", ["choisir_commune", "recherche_logement", "bail", "probleme_logement", "lire_adresse", "demenager", "emmenagement", "assurance_habitation", "energie", "logement_abordable", "achat"]],
    ["Travail", ["emploi", "metiers_sante", "contrat_travail", "probleme_travail", "conges", "frontalier", "independant", "chomage", "pension"]],
    ["Impots", ["impots_classes", "declaration_impot", "deductions", "interets", "conseil_fiscal", "impatries"]],
    ["Finances", ["banque", "cout_vie", "coup_dur", "changements_2027"]],
    ["Sante", ["matricule", "sante_pratique", "assurance_sante", "maladie", "handicap"]],
    ["Famille", ["couple", "conge_parental", "allocations", "garde", "ecole", "etudes", "separation", "violences", "deces"]],
    ["Mobilite", ["transport", "permis", "vehicule", "assurance_auto"]],
    ["Quotidien", ["langues", "sorties", "telecom", "dechets", "animaux", "reclamation"]]
  ];
  function rangTheme(c) {
    for (var i = 0; i < ORDRE_FICHES.length; i++) if (ORDRE_FICHES[i][0] === c) return i;
    return ORDRE_FICHES.length;
  }
  function rangFiche(f) {
    var t = rangTheme(f.cat);
    var ids = t < ORDRE_FICHES.length ? ORDRE_FICHES[t][1] : [];
    var i = ids.indexOf(f.id);
    return t * 1000 + (i === -1 ? 999 : i);
  }
  // Le tri est stable : deux fiches hors liste gardent l'ordre de la base.
  function ordonner(liste) {
    return liste.map(function (f, i) { return [rangFiche(f), i, f]; })
      .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
      .map(function (x) { return x[2]; });
  }

  function rendreThemes() {
    var z = $("#fiches-themes");
    if (!z) return;
    var cats = [];
    ordonner(window.KB.fiches).forEach(function (f) { if (cats.indexOf(f.cat) === -1) cats.push(f.cat); });
    z.innerHTML = "";
    var tous = el("button", "chip" + (themeActif ? "" : " actif"),
      "Tous les thèmes (" + window.KB.fiches.length + ")");
    tous.setAttribute("aria-pressed", String(!themeActif));
    tous.addEventListener("click", function () { themeActif = null; rendreFiches(); });
    z.appendChild(tous);
    cats.forEach(function (c) {
      var n = window.KB.fiches.filter(function (f) { return f.cat === c; }).length;
      var b = el("button", "chip" + (themeActif === c ? " actif" : ""), libelleCat(c) + " (" + n + ")");
      b.setAttribute("aria-pressed", String(themeActif === c));
      b.addEventListener("click", function () {
        themeActif = themeActif === c ? null : c;
        var q = $("#q-fiches");
        if (q) q.value = "";
        rendreFiches();
      });
      z.appendChild(b);
    });
  }

  // Les schémas de la fiche, les mêmes que sur sa page (app/schemas.js, fabriqué par
  // _outils/pages.js). Un clic sur une autre fiche pendant le chargement ne les pose nulle part.
  var schemasDemandes = null;
  function poserSchemas(id, texte) {
    function poser() {
      ((window.SCHEMAS || {})[id] || []).forEach(function (s) {
        var h = texte.querySelectorAll("h2"), ou = s[0] ? h[s[0] - 1] : texte.querySelector("p:not(.chapo)");
        if (!ou) return;
        while (ou.nextElementSibling && ou.nextElementSibling.classList.contains("sch")) ou = ou.nextElementSibling;
        ou.insertAdjacentHTML("afterend", s[1]);
      });
    }
    if (window.SCHEMAS) { poser(); return; }
    if (!schemasDemandes) {
      schemasDemandes = [];
      var c = document.createElement("link"), n = document.createElement("script");
      c.rel = "stylesheet"; c.href = "app/schemas.css?v=1";
      n.src = "app/schemas.js?v=3";
      n.onload = function () { schemasDemandes.forEach(function (f) { f(); }); };
      document.head.appendChild(c); document.head.appendChild(n);
    }
    schemasDemandes.push(poser);
  }

  function montrerFiche(id, sansHash) {
    var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
    if (!f) { rendreFiches(); return; }
    if (!sansHash && window.location.hash !== "#fiche/" + id) {
      pousser("#fiche/" + id);
    }
    var d = $("#fiche-detail");
    d.innerHTML = "";

    // Bandeau illustre
    var hero = el("div", "detail-hero");
    var himg = el("img");
    himg.src = visuel(f.cat); himg.alt = "";
    hero.appendChild(himg);
    var ht = el("div", "titre");
    ht.appendChild(el("div", "cat", libelleCat(f.cat)));
    ht.appendChild(el("h1", null, f.titre));
    hero.appendChild(ht);
    d.appendChild(hero);

    var back = el("button", "back", "← Toutes les fiches");
    back.addEventListener("click", function () {
      pousser("#fiches");
      rendreFiches();
      // Le focus revient a la carte d'ou l'on venait : la liste se reprend
      // la ou on l'avait quittee, pas a son debut.
      var carte = $$("#fiches-grid .fcarte").filter(function (x) { return x.dataset.fiche === id; })[0];
      if (carte) { try { carte.focus({ preventScroll: true }); } catch (e) { carte.focus(); } carte.scrollIntoView({ block: "center" }); }
      else focusTitre();
    });
    d.appendChild(back);

    // Corps de l'article, sur deux colonnes
    var corps = el("div", "detail-corps");
    var texte = el("div", "detail-texte");
    corps.appendChild(texte);
    d.appendChild(corps);

    var chapo = el("p", "chapo", f.resume);
    texte.appendChild(chapo);

    // Une fiche guidee a son propre rendu (app/guide.js) : son corps n'est
    // alors qu'un texte derive, pour la recherche et l'assistant.
    var guidee = !!(f.guide && window.FicheGuide);
    if (guidee) window.FicheGuide.rendre(f, texte);

    // Un element de corps est soit un paragraphe, soit { h: "Sous-titre" }
    (guidee ? [] : f.corps || []).forEach(function (p) {
      if (p && typeof p === "object" && p.h) { texte.appendChild(el("h2", null, p.h)); return; }
      // Sur la fiche des violences, un numéro d'urgence s'appelle d'un doigt.
      var par = el("p"), m = f.id === "violences" ? String(p).split(/(\b113\b|20 60 10 60)/) : [String(p)];
      m.forEach(function (bout, i) {
        if (!(i % 2)) { par.appendChild(document.createTextNode(bout)); return; }
        var a = el("a", null, bout); a.href = bout === "113" ? "tel:113" : "tel:+35220601060"; par.appendChild(a);
      });
      texte.appendChild(par);
    });

    if (!guidee) poserSchemas(f.id, texte);

    (guidee ? [] : f.tableaux || []).forEach(function (t) {
      texte.appendChild(el("h3", null, t.titre));
      var wrap = el("div", "table-wrap"), tab = el("table");
      var thead = el("thead"), trh = el("tr");
      t.colonnes.forEach(function (c, i) {
        var th = el("th", i > 0 ? "num" : null, c); trh.appendChild(th);
      });
      thead.appendChild(trh); tab.appendChild(thead);
      var tb = el("tbody");
      t.lignes.forEach(function (l) {
        var tr = el("tr");
        l.forEach(function (c, i) { tr.appendChild(el("td", i > 0 ? "num" : null, c)); });
        tb.appendChild(tr);
      });
      tab.appendChild(tb); wrap.appendChild(tab); texte.appendChild(wrap);
    });

    // Colonne laterale : points cles, sources, fiches voisines
    var cote = el("div", "detail-cote");

    if (f.aRetenir && f.aRetenir.length) {
      var bc = el("div", "bloc cle");
      bc.appendChild(el("h4", null, "À retenir"));
      var ulc = el("ul");
      f.aRetenir.forEach(function (x) { ulc.appendChild(el("li", null, x)); });
      bc.appendChild(ulc); cote.appendChild(bc);
    }

    // Ce qui se fait avant, ce qui suit : le plan le montre (plan/, _outils/graphe.js).
    if (/^[a-z_0-9]+$/.test(f.id) && f.id !== "violences") {
      var bp = el("div", "bloc"), ap = el("a", null, "Voir ce qui se fait avant et ce qui suit");
      bp.appendChild(el("h4", null, "Autour de cette démarche"));
      ap.href = "plan/#" + f.id; bp.appendChild(ap); cote.appendChild(bp);
    }

    if (f.sources && f.sources.length) {
      var bs = el("div", "bloc");
      bs.appendChild(el("h4", null, "Sources officielles"));
      f.sources.forEach(function (src) {
        var a = lienSource(src);
        bs.appendChild(a);
      });
      // Une fiche ajoutée après la vérification d'ensemble porte sa propre date.
      if (f.verifie && !f.sources.some(function (s) { return /page lue le/.test(s.t); })) {
        var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
        var dv = String(f.verifie).split("-");
        bs.appendChild(el("p", "hint", "Relevé sur ces pages en " + (MOIS[Number(dv[1]) - 1] || "") + " " + dv[0] + "."));
      }
      cote.appendChild(bs);
    }

    // Les lettres de lettres/ qui servent cette fiche. Le catalogue vit dans
    // app/lettres.js, que l'accueil ne charge pas : une lettre ajoutée là-bas se
    // déclare aussi ici.
    var lettres = {
      bail: [["contester-loyer", "Contester son loyer ou ses charges"], ["hausse-loyer", "Refuser une hausse de plus de 10 %"]],
      demenager: [["conge-bail", "Donner congé de son bail"], ["garantie", "Récupérer sa garantie"], ["depart-accord", "Partir avant la fin du bail"], ["quitter-colocation", "Quitter une colocation"]],
      contrat_travail: [["demission", "Démissionner"], ["motifs-licenciement", "Demander les motifs d'un licenciement"], ["certificat-travail", "Demander un certificat de travail"]],
      conge_parental: [["conge-parental", "Demander un congé parental"]],
      reclamation: [["contester-facture", "Contester une facture"]],
      assurance_auto: [["resilier-assurance", "Résilier une assurance"]],
      cout_vie: [["resilier-abonnement", "Résilier un abonnement"]]
    }[f.id];
    if (lettres) {
      var bl = el("div", "bloc");
      bl.appendChild(el("h4", null, "Lettres prêtes"));
      lettres.forEach(function (l) { var al = el("a", null, l[1]); al.href = "lettres/#" + l[0]; bl.appendChild(al); });
      cote.appendChild(bl);
    }

    // Les pages du site qui prolongent la fiche, déclarées dans app/kb.js.
    if (f.pages) {
      var bp = el("div", "bloc");
      bp.appendChild(el("h4", null, "Sur ce site"));
      f.pages.forEach(function (p) { var ap = el("a", null, p[1]); ap.href = p[0]; bp.appendChild(ap); });
      cote.appendChild(bp);
    }

    // L'adresse fixe de la fiche (fiches/, fabriquée par _outils/pages.js) :
    // celle qu'on envoie à quelqu'un ou qu'on imprime. Une fiche ajoutée dans
    // l'Administration n'existe que sur cet appareil et n'en a pas.
    if (KB_ORIGINE.fiches.some(function (x) { return x.id === f.id; })) {
      var bp = el("div", "bloc");
      bp.appendChild(el("h4", null, "Partager ou imprimer"));
      var ap = el("a", null, "La page de cette fiche, avec sa propre adresse");
      ap.href = "fiches/" + f.id.replace(/_/g, "-") + ".html";
      bp.appendChild(ap); cote.appendChild(bp);
    }

    // Les fiches qui suivent celle-ci dans son theme, et non les quatre
    // premieres du theme : depuis « Acheter un logement », on proposait
    // toujours « Trouver un logement », jamais la suite.
    var duTheme = ordonner(window.KB.fiches.filter(function (x) { return x.cat === f.cat; }));
    var ici = duTheme.indexOf(f);
    var voisines = duTheme.slice(ici + 1).concat(duTheme.slice(0, ici)).slice(0, 4);
    if (voisines.length) {
      var bv = el("div", "bloc");
      bv.appendChild(el("h4", null, "À lire ensuite"));
      voisines.forEach(function (v) {
        var b = el("button", "lien-fiche", v.titre);
        b.addEventListener("click", function () { montrerFiche(v.id); });
        bv.appendChild(b);
      });
      if (duTheme.length > voisines.length + 1) {
        var bt = el("button", "lien-fiche", "Les " + duTheme.length + " fiches du thème " + libelleCat(f.cat));
        bt.addEventListener("click", function () {
          themeActif = f.cat;
          if (window.location.hash !== "#fiches") window.location.hash = "#fiches";
          rendreFiches();
        });
        bv.appendChild(bt);
      }
      cote.appendChild(bv);
    }

    corps.appendChild(cote);

    $("#fiches-liste").hidden = true;
    d.hidden = false;
    sauter(0);
    // La carte qu'on vient d'activer est masquee avec la liste : le focus va
    // au titre de la fiche. Pas au chargement par l'adresse, ou rien n'avait
    // le focus.
    if (!sansHash && focusPerdu()) focusTitre();
  }

  // Une seule regle de recherche pour tout le site :
  //   1. la frappe donne des resultats instantanes, fiches et questions de la FAQ ;
  //   2. l'assistant est l'etage au-dessus, propose de la meme facon depuis
  //      chaque barre : un bouton, et la touche Entree.
  // Toute barre du site passe par ces deux fonctions.

  function boutonAssistant(q, libelle) {
    var c = el("div", "chips");
    var b = el("button", "chip", libelle || "Chercher dans le texte des fiches");
    b.addEventListener("click", function () { demanderAssistant(q); });
    c.appendChild(b);
    return c;
  }

  function demanderAssistant(q) {
    montrerWidget();
    if (q && q.trim().length >= 2) envoyer(q.trim());
  }
  // La recherche universelle (app/palette.js) passe la main à l'assistant par
  // le même chemin que la barre de l'accueil.
  // « Mon dossier » (app/dossier.js) lit ici deux choses qu'il ne doit pas
  // réécrire de son côté : la liste de ce qui est enregistré, celle de « Mes
  // données », et la règle qui dit si une étape du parcours concerne le profil.
  window.UI = {
    demanderAssistant: demanderAssistant,
    stockage: function () { return STOCKAGE.map(function (s) { return [s[0], s[1]]; }); },
    validerKB: validerKB,
    lireFichierKB: lireFichierKB,
    stockageFamilles: function () { return STOCKAGE_FAMILLES.map(function (f) { return [f[0], f[1], f[2]]; }); },
    etapeConcernee: function (item) { return etapeConcerne(item, profil); }
  };

  // Questions de la FAQ correspondant a une saisie, les mieux notees d'abord.
  function chercherFaqListe(q, limite) {
    var termes = normaliserFaq(q).split(" ").filter(function (t) { return t.length > 2; });
    if (!termes.length) return [];
    return window.KB.faq.map(function (item) {
      var hayQ = normaliserFaq(item.q), hayA = normaliserFaq(item.a);
      var s = 0;
      termes.forEach(function (t) {
        if (hayQ.indexOf(t) !== -1) s += 3;
        else if (hayA.indexOf(t) !== -1) s += 1;
      });
      return { item: item, score: s };
    }).filter(function (x) { return x.score >= 3; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, limite || 3)
      .map(function (x) { return x.item; });
  }

  function chipsFaq(liste, classe) {
    var c = el("div", "chips " + (classe || ""));
    liste.forEach(function (item) {
      var lbl = item.q.length > 62 ? item.q.slice(0, 60).trim() + "…" : item.q;
      var b = el("button", "chip", "Question : " + lbl);
      b.title = item.q;
      b.addEventListener("click", function () { demanderAssistant(item.q); });
      c.appendChild(b);
    });
    return c;
  }

  function initRecherche() {
    // Barre des fiches : filtre la liste, et propose l'assistant quand la
    // recherche par mots ne rend rien.
    var qf = $("#q-fiches");
    qf.addEventListener("input", function (e) {
      var q = e.target.value.trim();
      if (!q) return rendreFiches();
      var hits = window.CHAT.rechercher(q, 50);
      rendreFiches(hits.map(function (h) { return h.fiche; }));
      annoncer(hits.length ? hits.length + (hits.length > 1 ? " fiches trouvées" : " fiche trouvée") : "Aucune fiche trouvée, une recherche dans leur texte est proposée");
      if (!hits.length) {
        var g = $("#fiches-grid");
        g.appendChild(boutonAssistant(q, "Chercher la réponse dans les fiches"));
      }
    });
    qf.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && qf.value.trim().length >= 2 &&
          !window.CHAT.rechercher(qf.value.trim(), 1).length) {
        demanderAssistant(qf.value.trim());
      }
    });

    // Les résultats de la barre de l'accueil s'écrivent sous la carte, donc
    // hors de l'écran sur un téléphone comme sur un portable : on tapait un
    // mot et rien ne semblait se passer. Une ligne, juste sous le champ, dit
    // combien il y en a et y descend. Elle est créée à la première frappe.
    function direResultats(texte) {
      var z = $("#q-accueil-etat");
      if (!z) {
        var barre = $(".hero-ask");
        if (!barre || !barre.parentNode) return;
        z = el("div", "hero-trouve");
        z.id = "q-accueil-etat";
        var bt = el("button", "chip");
        bt.type = "button";
        bt.addEventListener("click", function () {
          var g = $("#accueil-resultats");
          if (g && g.scrollIntoView) g.scrollIntoView({ block: "start" });
        });
        z.appendChild(bt);
        barre.parentNode.insertBefore(z, barre.nextSibling);
      }
      z.hidden = !texte;
      z.firstChild.textContent = texte;
    }

    // Barre de l'accueil : fiches et questions de la FAQ, puis l'assistant.
    // Les communes et les outils viennent de la recherche universelle : « Mersch »
    // ou « comparer des logements » ne menaient ici qu'à un aveu d'échec, alors
    // que Ctrl+K les trouvait.
    // Elles se posent sous la barre, à la place des questions d'exemple : la
    // liste des fiches, elle, est plus bas que la carte et ne se voit pas.
    function poserLieux(lieux) {
      var exemples = $("#ask-chips"), c = $("#accueil-lieux");
      if (!exemples) return;
      if (!c) {
        c = el("div", exemples.className);
        c.id = "accueil-lieux";
        c.setAttribute("role", "group");
        c.setAttribute("aria-label", "Communes et outils trouvés");
        exemples.parentNode.insertBefore(c, exemples);
      }
      c.innerHTML = "";
      c.hidden = !lieux.liste.length;
      exemples.hidden = !c.hidden;
      lieux.liste.forEach(function (x) {
        var k = el("button", "chip", x.titre + (x.autre ? " (" + x.autre + ")" : ""));
        k.type = "button";
        // Le nom seul ne dit pas de quoi il s'agit : le canton, le pays ou le
        // rôle de l'outil suivent, en plus discret.
        var quoi = x.g === "frontalier" ? String(x.sous).split(/[.,]/)[0] : x.g === "outil" ? "Outil" : x.sous;
        if (quoi) k.appendChild(el("span", "accueil-lieu-quoi", " " + quoi));
        k.addEventListener("click", function () { window.PALETTE.suivre(x); });
        c.appendChild(k);
      });
      if (lieux.liste.length) annoncer(lieux.liste.length > 1 ? lieux.liste.length + " communes ou outils sous la barre" : lieux.liste[0].titre + ", sous la barre", c.parentNode);
    }

    var qa = $("#q-accueil");
    // Le nom de commune saisi en entier, s'il y en a un : Entrée y mène.
    function lieuNomme(q) {
      var l = window.PALETTE ? window.PALETTE.lieux(q, 3, null) : null;
      return l && l.nomme ? l.liste[0] : null;
    }
    function chercherAccueil() {
      var q = qa.value.trim();
      var g = $("#accueil-resultats");
      g.innerHTML = "";
      if (q.length < 2) { direResultats(""); poserLieux({ liste: [] }); return; }

      // Une question dans une autre langue : la réponse viendra dans cette langue, et une
      // liste de fiches françaises au hasard des mots communs n'aiderait personne.
      var autre = window.LANGUES && window.LANGUES.detecter(q);
      if (autre) {
        poserLieux({ liste: [] });
        var dit = boutonAssistant(q, window.LANGUES.DIT[autre].entree);
        dit.lang = autre;
        g.appendChild(dit);
        direResultats("");
        return;
      }

      var hits = window.CHAT.rechercher(q, 6);
      var qfaq = chercherFaqListe(q, 3);
      var lieux = window.PALETTE ? window.PALETTE.lieux(q, 3, function () {
        // Une base vient d'arriver : ne redessiner que si la saisie est encore
        // celle-là, et sans retirer un résultat où le clavier est posé.
        var la = $("#accueil-lieux"), ici = document.activeElement;
        if (qa.value.trim() === q && !g.contains(ici) && !(la && la.contains(ici))) chercherAccueil();
      }) : { nomme: false, liste: [] };
      var nl = lieux.liste.length;
      poserLieux(lieux);

      if (!hits.length && !qfaq.length) {
        // Une commune ou un outil suffit : rien ne manque, donc rien à avouer.
        if (nl) { direResultats(""); return; }
        g.appendChild(el("p", "muted",
          "Aucune fiche ni question enregistrée ne correspond à ces mots. " +
          "Essayez un mot plus simple, ou parcourez les fiches."));
        g.appendChild(boutonAssistant(q));
        direResultats("Aucune fiche trouvée : voir plus bas");
        return;
      }
      hits.forEach(function (h) {
        var f = h.fiche;
        g.appendChild(tuile(f.cat, f.titre, f.resume, null, function () {
          // Sans ancre pour la liste : « #fiches » puis « #fiche/x » faisaient
          // deux entrées d'historique, et le bouton retour du navigateur
          // ramenait à la liste des fiches au lieu de l'accueil.
          ouvrir("fiches", true);
          montrerFiche(f.id);
        }));
      });
      // Ce qui se fait avant la première fiche trouvée, et ce qui suit (app/avant.js).
      var premier = hits[0] && hits[0].fiche, au = premier && (window.AVANT || {})[premier.id];
      if (au) {
        var fil = el("div", "accueil-fil");
        [["À faire avant : ", au[0]], ["Ensuite : ", au[1]]].forEach(function (x) {
          var fs = x[1].map(function (id) { return window.KB.fiches.filter(function (f) { return f.id === id; })[0]; }).filter(Boolean);
          if (!fs.length) return;
          var p = el("p", null, x[0]);
          fs.forEach(function (f, i) {
            if (i) p.appendChild(document.createTextNode(", "));
            var a = el("a", null, f.titre.split(" : ")[0]); a.href = "#fiche/" + f.id; p.appendChild(a);
          });
          fil.appendChild(p);
        });
        fil.insertBefore(el("b", null, premier.titre), fil.firstChild);
        g.insertBefore(fil, g.firstChild);
      }
      direResultats((hits.length ? hits.length + (hits.length > 1 ? " fiches" : " fiche") : "") +
        (hits.length && qfaq.length ? " et " : "") +
        (qfaq.length ? qfaq.length + (qfaq.length > 1 ? " questions" : " question") : "") +
        " : voir plus bas");
      if (qfaq.length) g.appendChild(chipsFaq(qfaq, "ask-faq"));
      // Une vraie question (phrase, point d'interrogation) merite mieux qu'une
      // liste de fiches : proposer aussi l'assistant.
      if (/\?/.test(q) || q.split(/\s+/).length >= 4) {
        g.appendChild(boutonAssistant(q, "Chercher la réponse dans les fiches"));
      }
      activerApparition(g);
    }
    // Un millier d'octets, demandés quand on s'apprête à chercher.
    if (qa) qa.addEventListener("focus", function () {
      if (window.AVANT) return;
      window.AVANT = {};
      var n = document.createElement("script"); n.src = "app/avant.js?v=1";
      n.onload = function () { if (qa.value.trim().length > 1) chercherAccueil(); };
      document.head.appendChild(n);
    }, { once: true });
    if (qa) qa.addEventListener("input", chercherAccueil);
    if (qa) qa.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var q = qa.value.trim();
      if (q.length < 2) return;
      // Le nom d'une commune, tapé seul, demande cette commune.
      var lieu = lieuNomme(q);
      if (lieu) { window.PALETTE.suivre(lieu); return; }
      // Entree = je veux une reponse : l'assistant prend la main.
      demanderAssistant(q);
      qa.value = "";
      $("#accueil-resultats").innerHTML = "";
      direResultats("");
      poserLieux({ liste: [] });
    });

    // Bouton Demander : meme comportement que la touche Entree.
    var qb = $("#q-accueil-btn");
    if (qb) qb.addEventListener("click", function () {
      var q = qa.value.trim();
      demanderAssistant(q);
      if (q.length >= 2) {
        qa.value = "";
        $("#accueil-resultats").innerHTML = "";
        direResultats("");
        poserLieux({ liste: [] });
      }
    });

    // Sujets rapides sous la barre : un mot ou deux, entiers, et la question
    // complete du guide part a leur place. Tronquees par des points de
    // suspension, les questions ne se lisaient pas et prenaient deux lignes.
    // Chaque sujet : son nom, la fiche, et le debut de la question choisie.
    var ac = $("#ask-chips");
    if (ac) [
      ["Arrivée", "arrivee", "Dans quel délai"],
      ["Caution", "bail", "Quelle garantie"],
      ["Classe d'impôt", "impots_classes", "Quelle différence"],
      ["Congé parental", "conge_parental", "Combien de temps"],
      ["Permis", "permis", "Un permis"],
      ["Crèche", "garde", "Existe-t-il"]
    ].forEach(function (s) {
      var qs = window.KB.faq.filter(function (x) { return x.fiche === s[1]; });
      var item = qs.filter(function (x) { return x.q.indexOf(s[2]) === 0; })[0] || qs[0];
      if (!item) return;
      var b = el("button", "chip", s[0]);
      b.type = "button";
      b.title = item.q;
      b.addEventListener("click", function () { demanderAssistant(item.q); });
      ac.appendChild(b);
    });
  }

  // ---------- FAQ ----------
  // Recense toutes les questions-reponses de la base, groupees par theme.
  // Tout est affiche ; le filtre reduit la liste, et l'assistant prend le
  // relais quand la question n'y figure pas.

  function normaliserFaq(s) {
    return String(s || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  // Le thème choisi : une catégorie de la base, « Frontaliers », ou rien.
  // Les frontaliers traversent toutes les catégories (impôt, chômage, études).
  var themeFaq = "", FAQ_EXTRAIT = 3;
  function ficheDe(item) { return window.KB.fiches.filter(function (x) { return x.id === item.fiche; })[0]; }
  function dansTheme(item, t) {
    if (t === "Frontaliers") return item.fiche === "frontalier" || /frontali|fronti[eè]re|hors du Luxembourg/i.test(item.q);
    var f = ficheDe(item);
    return (f ? f.cat : "Divers") === t;
  }
  // Le mot du visiteur n'est pas toujours celui de la réponse : « caution » pour
  // la garantie locative. Chaque ligne se cherche d'un bloc.
  var MEMES_MOTS = [["caution", "garantie locative"], ["creche", "garderie", "nounou"], ["voiture", "vehicule"], ["poubelle", "dechet"],
    ["retraite", "pension"], ["bourse", "aidefi"], ["appartement", "logement"], ["conge", "vacance"], ["mutuelle", "complementaire"], ["vire", "licencie"]];
  function motsFaq(t) {
    var court = t.length > 3 ? t.replace(/[sx]$/, "") : t;
    var l = MEMES_MOTS.filter(function (m) { return m[0] === court || m.indexOf(court) > 0; })[0];
    return l || [court];
  }
  function pucesFaq() {
    var zone = $("#faq-themes");
    if (!zone) return;
    var themes = ORDRE_FICHES.map(function (o) { return o[0]; }).concat("Frontaliers"), vise = document.activeElement && zone.contains(document.activeElement);
    zone.innerHTML = "";
    [""].concat(themes).forEach(function (t) {
      var n = t ? window.KB.faq.filter(function (q) { return dansTheme(q, t); }).length : window.KB.faq.length;
      if (!n) return;
      var b = el("button", "chip" + (t === themeFaq ? " actif" : ""), (t ? libelleCat(t) : "Tous les thèmes") + " " + n);
      b.type = "button";
      b.setAttribute("aria-pressed", t === themeFaq);
      b.addEventListener("click", function () { choisirThemeFaq(t, true); });
      zone.appendChild(b);
      if (vise && t === themeFaq) b.focus({ preventScroll: true });
    });
  }
  function choisirThemeFaq(t, adresse) {
    themeFaq = t;
    $("#q-faq").value = "";
    rendreFaq();
    // L'adresse suit, pour envoyer un thème à quelqu'un.
    if (adresse) try { history.replaceState(history.state, "", t ? "#faq/" + t.toLowerCase() : "#faq"); } catch (e) { /* file:// */ }
  }

  function rendreFaq(filtre) {
    var liste = $("#faq-liste");
    if (!liste) return;
    liste.innerHTML = "";

    var termes = normaliserFaq(filtre || "").split(" ").filter(function (t) { return t.length > 1; });
    // Chercher porte sur toutes les questions : un thème resté choisi cacherait la bonne.
    if (termes.length) themeFaq = "";
    pucesFaq();
    var visibles = window.KB.faq.filter(function (item) {
      if (!termes.length) return !themeFaq || dansTheme(item, themeFaq);
      var hay = normaliserFaq(item.q + " " + item.a);
      return termes.every(function (t) { return motsFaq(t).some(function (m) { return hay.indexOf(m) !== -1; }); });
    });

    var compte = $("#faq-compte");
    if (compte) {
      compte.textContent = termes.length || themeFaq
        ? visibles.length + " / " + window.KB.faq.length + " questions"
        : window.KB.faq.length + " questions";
      if (termes.length || themeFaq) annoncer(visibles.length + (visibles.length > 1 ? " questions" : " question") + " sur " + window.KB.faq.length, $("#panel-faq"));
    }

    if (!visibles.length) {
      liste.appendChild(el("p", "muted",
        "Aucune question enregistrée ne correspond. La recherche peut porter aussi sur le corps des fiches."));
      liste.appendChild(boutonAssistant(filtre, "Chercher la réponse dans les fiches"));
      // Fiches qui parlent quand meme du sujet : la recherche ne rend jamais rien de vide.
      var hits = window.CHAT.rechercher(filtre, 4);
      if (hits.length) {
        liste.appendChild(el("p", "muted", "Fiches qui traitent de ce sujet :"));
        var cf = el("div", "chips");
        hits.forEach(function (h) {
          var b2 = el("button", "chip", h.fiche.titre);
          b2.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche(h.fiche.id); });
          cf.appendChild(b2);
        });
        liste.appendChild(cf);
      }
      return;
    }

    // Groupement par theme, via la categorie de la fiche liee
    var groupes = {}, ordre = [];
    visibles.forEach(function (item) {
      var f = ficheDe(item), cat = f ? f.cat : "Divers";
      if (!groupes[cat]) { groupes[cat] = []; ordre.push(cat); }
      groupes[cat].push({ item: item, fiche: f });
    });

    // Meme ordre de themes que les fiches, et le meme libelle accentue : la
    // page affichait « Sante » et « Impots », l'identifiant brut de la base.
    ordre.sort(function (x, y) { return rangTheme(x) - rangTheme(y); });
    ordre.forEach(function (cat) {
      liste.appendChild(el("h2", "faq-groupe", libelleCat(cat)));
      groupes[cat] = groupes[cat].filter(function (x) { return x.item.une; }).concat(groupes[cat].filter(function (x) { return !x.item.une; }));
      // Sans thème ni recherche, trois questions par thème : cent à la file
      // faisaient dix écrans de téléphone. Les autres restent dans la page, cachées.
      var court = !termes.length && !themeFaq && groupes[cat].length > FAQ_EXTRAIT + 1;
      groupes[cat].forEach(function (x, i) {
        var d = el("details", "faq-item");
        d.hidden = court && i >= FAQ_EXTRAIT;
        d.appendChild(el("summary", null, x.item.q));
        var corps = el("div", "faq-corps");
        corps.appendChild(el("p", null, x.item.a));
        if (x.fiche) {
          var c = el("div", "chips");
          var b = el("button", "chip", "Voir la fiche : " + x.fiche.titre);
          b.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche(x.fiche.id); });
          c.appendChild(b);
          corps.appendChild(c);
          if (x.fiche.sources && x.fiche.sources.length) {
            var s = el("p", "faq-sources");
            s.appendChild(document.createTextNode("Sources : "));
            x.fiche.sources.forEach(function (src, i) {
              if (i) s.appendChild(document.createTextNode(" · "));
              var a = lienSource(src);
              s.appendChild(a);
            });
            corps.appendChild(s);
          }
        }
        d.appendChild(corps);
        liste.appendChild(d);
      });
      if (court) {
        var plus = el("button", "lien-fiche faq-plus", "Voir les " + groupes[cat].length + " questions : " + libelleCat(cat));
        plus.type = "button";
        plus.addEventListener("click", function () {
          choisirThemeFaq(cat, true);
          var actif = $("#faq-themes .actif");
          actif.focus({ preventScroll: true });
          $("#faq-themes").scrollIntoView({ block: "start" });
        });
        liste.appendChild(plus);
      }
    });
  }

  function initFaq() {
    if (!$("#faq-liste")) return;
    rendreFaq();
    var qf = $("#q-faq");
    qf.addEventListener("input", function (e) {
      rendreFaq(e.target.value.trim());
    });
    // Meme regle que les autres barres : Entree passe la main a l'assistant.
    qf.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && qf.value.trim().length >= 2) demanderAssistant(qf.value.trim());
    });
    $("#faq-assistant").addEventListener("click", function () {
      demanderAssistant(qf.value.trim());
    });
  }

  // ---------- Parcours ----------

  var STORAGE_PARCOURS = "luxguide.parcours.v1";
  var voirToutParcours = false;

  function chargerCoches() {
    try { return JSON.parse(localStorage.getItem(STORAGE_PARCOURS) || "{}"); }
    catch (e) { return {}; }
  }
  function sauverCoches(c) {
    try { localStorage.setItem(STORAGE_PARCOURS, JSON.stringify(c)); } catch (e) {}
  }

  function profilRenseigne() {
    return profil && Object.keys(profil).length > 0;
  }

  // Une etape est gardee si le profil ne la contredit pas. Champ inconnu = on garde.
  function etapeConcerne(item, p) {
    // L'interrupteur des parametres court-circuite tout filtrage.
    if (toutAfficher) return true;
    if (!item || typeof item === "string" || !item.si) return true;
    var si = item.si;
    var ok = true;
    Object.keys(si).forEach(function (k) {
      var v = p[k];
      if (v === undefined) return;
      if (k === "enfants") { if (v === "Aucun") ok = false; }
      else if (k === "vehicule") { if (v !== "Oui") ok = false; }
      else if (k === "logement") {
        if (v !== si.logement && v !== "Pas encore decide") ok = false;
      }
      else if (k === "statut") {
        if (v !== si.statut && v !== "Les deux") ok = false;
      }
      else if (v !== si[k]) ok = false;
    });
    return ok;
  }

  // Les phases ouvertes ou fermées à la main, le temps de la visite. Sans
  // geste, seule la première phase inachevée est ouverte : tout déplier d'un
  // coup donnait un mur de cases. Rien n'en est enregistré.
  var phasesParcours = {};

  function rendreTimeline() {
    var t = $("#timeline");
    t.innerHTML = "";
    var connu = profilRenseigne();
    var coches = chargerCoches();
    var filtrer = connu && !voirToutParcours;

    // L'avancement d'abord, en chiffres et en barre, puis la personnalisation.
    var avance = el("div", "card tl-avance");
    var total = el("p", "tl-total"), barre = el("div", "tl-barre"), rempli = el("i");
    barre.setAttribute("aria-hidden", "true");
    barre.appendChild(rempli);
    avance.appendChild(total);
    avance.appendChild(barre);
    var bandeau = el("p", "tl-bandeau");
    if (!connu) {
      bandeau.appendChild(document.createTextNode(
        "Votre avancement est enregistré dans ce navigateur. En vous enregistrant (six questions, une minute), " +
        "le parcours ne montre plus que ce qui vous concerne. "));
      var b = el("button", "btn ghost petit", "Personnaliser mon parcours");
      b.addEventListener("click", function () { montrerWidget(); });
      bandeau.appendChild(b);
    } else {
      bandeau.appendChild(document.createTextNode(        (filtrer ? "Parcours adapté à votre profil : " : "Parcours complet. Votre profil : ") +
        window.CHAT.decrireProfil(profil) + ". Votre avancement est enregistré dans ce navigateur. "));
      var b2 = el("button", "chip", filtrer ? "Voir toutes les étapes" : "Ne voir que mes étapes");
      b2.addEventListener("click", function () { voirToutParcours = !voirToutParcours; rendreTimeline(); });
      bandeau.appendChild(b2);
    }
    avance.appendChild(bandeau);
    t.appendChild(avance);

    var blocs = [], premiere = true;
    var tete = el("div", "tl-commande");
    var tout = el("button", "chip");
    tout.type = "button";
    tout.addEventListener("click", function () {
      var ouvrirTout = !blocs.every(function (x) { return x.d.open; });
      blocs.forEach(function (x) { x.d.open = ouvrirTout; phasesParcours[x.pi] = ouvrirTout; });
      direTout();
    });
    function direTout() {
      tout.textContent = blocs.every(function (x) { return x.d.open; }) ? "Tout replier" : "Tout déplier";
    }

    // Les comptes se remettent à jour sur place : tout redessiner à chaque case
    // cochée faisait perdre sa place à qui avance au clavier.
    function compter() {
      var c = chargerCoches(), nF = 0, nT = 0;
      blocs.forEach(function (x) {
        var f = x.cles.filter(function (k) { return c[k]; }).length, n = x.cles.length;
        nF += f; nT += n;
        x.compte.textContent = f === n ? "Terminé, " + n + " sur " + n : f + " sur " + n;
        x.d.classList.toggle("fini", f === n);
        x.d.classList.toggle("entame", f > 0 && f < n);
        x.trait.style.width = (100 * f / n).toFixed(1) + "%";
      });
      total.innerHTML = "";
      total.appendChild(el("b", null, String(nF)));
      total.appendChild(document.createTextNode((nF > 1 ? " étapes faites" : " étape faite") + " sur " + nT));
      rempli.style.width = (nT ? 100 * nF / nT : 0).toFixed(1) + "%";
      return nF + " sur " + nT;
    }

    window.KB.timeline.forEach(function (p, pi) {
      var visibles = [];
      p.items.forEach(function (item, ii) {
        if (!filtrer || etapeConcerne(item, profil)) visibles.push({ item: item, cle: pi + ":" + ii });
      });
      if (!visibles.length) return;

      var step = el("details", "step");
      var faits = visibles.filter(function (x) { return coches[x.cle]; }).length;
      var enCours = premiere && faits < visibles.length;
      if (enCours) premiere = false;
      step.open = phasesParcours[pi] === undefined ? enCours : phasesParcours[pi];
      var h = el("summary"), compte = el("span", "tl-compte"), piste = el("span", "tl-barre"), trait = el("i");
      h.appendChild(el("h2", null, p.phase));
      h.appendChild(compte);
      piste.setAttribute("aria-hidden", "true");
      piste.appendChild(trait);
      h.appendChild(piste);
      // Au clic et non à « toggle », qui se déclenche aussi quand le code ouvre.
      h.addEventListener("click", function () {
        setTimeout(function () { phasesParcours[pi] = step.open; direTout(); }, 0);
      });
      step.appendChild(h);
      blocs.push({ d: step, pi: pi, compte: compte, trait: trait, cles: visibles.map(function (x) { return x.cle; }) });

      var ul = el("ul", "tl-items");
      visibles.forEach(function (x) {
        var item = x.item;
        var texte = typeof item === "string" ? item : item.t;
        var li = el("li", "tl-item" + (coches[x.cle] ? " fait" : ""));
        var cb = el("input");
        cb.type = "checkbox";
        cb.checked = !!coches[x.cle];
        cb.setAttribute("aria-label", "Étape faite : " + texte);
        cb.addEventListener("change", function () {
          var c = chargerCoches();
          if (cb.checked) c[x.cle] = 1; else delete c[x.cle];
          sauverCoches(c);
          li.classList.toggle("fait", cb.checked);
          var dit = compter();
          annoncer("Étapes faites : " + dit, $("#panel-parcours"));
        });
        // La case reste petite a l'oeil, mais sa zone cliquable atteint 44 px
        // au doigt : c'est la commande la plus utilisee de l'application.
        var zone = el("label", "tl-case");
        zone.appendChild(cb);
        li.appendChild(zone);
        if (item && item.fiche) {
          var lien = el("button", "tl-lien", texte);
          lien.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche(item.fiche); });
          li.appendChild(lien);
        } else {
          li.appendChild(el("span", null, texte));
        }
        ul.appendChild(li);
      });
      step.appendChild(ul);
      t.appendChild(step);
    });
    tete.appendChild(tout);
    t.insertBefore(tete, avance.nextSibling);
    direTout();
    compter();
  }

  // ---------- Simulateur ----------

  var dernierNetSim = null;

  // Le même brut, au mois : « Mon budget » demande un montant mensuel, ce
  // simulateur un montant annuel, et personne ne devrait diviser de tête.
  function direAuMois(id, annuel, mois) {
    var z = document.getElementById(id);
    if (!z) return;
    z.hidden = !(annuel > 0);
    z.textContent = annuel > 0 ? "Par an. Soit " + eur(annuel / mois) + " par mois, sur " + mois + " mois." : "";
  }

  // Le bandeau du net, au téléphone : caché tant que le résultat est visible, ou
  // déjà passé vers le haut.
  var barreADeux = false;
  function direBarreNet(nom, net, aDeux) {
    barreADeux = aDeux;
    $("#s-barre-nom").textContent = nom;
    $("#s-barre-net").textContent = eur(net);
  }
  function initBarreNet() {
    var barre = $("#s-barre"), k = $("#s-kpis");
    $("#s-barre-voir").addEventListener("click", function () {
      // À deux salaires, le montant du bandeau est celui de l'autre onglet.
      var t = barreADeux && $('#sim-salaire [data-vue="menage"]');
      if (t) t.click();
      (t || k).scrollIntoView({ block: "start" });
    });
    if (!("IntersectionObserver" in window)) { barre.hidden = true; return; }
    new IntersectionObserver(function (l) {
      var e = l[l.length - 1];
      barre.classList.toggle("vue", !e.isIntersecting && e.boundingClientRect.top > 0);
    }, { rootMargin: "0px 0px -110px 0px" }).observe(k);
  }

  function majSimulateur() {
    var brut = Number($("#s-brut").value) || 0;
    var mois = Number($("#s-mois").value) || 12;
    direAuMois("s-brut-mois", brut, mois);
    direAuMois("s-brut2-mois", Number($("#s-brut2") ? $("#s-brut2").value : 0) || 0, mois);
    var r = window.SIM.calcul({
      brut: brut,
      classe: $("#s-classe").value,
      mois: mois,
      impatrie: $("#s-impatrie").checked,
      forfaits: $("#s-forfaits").checked,
      monoparental: $("#s-monoparental") ? $("#s-monoparental").checked : false
    });

    dernierNetSim = { net1: r.netMensuel, net2: 0, texte: "le net d'une paie sur " + mois + " mois" };
    majBoutonReprendre();

    direBarreNet("Net par mois", r.netMensuel, false);
    var k = $("#s-kpis");
    k.innerHTML = "";
    // Le resultat change a chaque frappe : seul le net est dit, pas le tableau.
    annoncer("Net mensuel estimé : " + eur(r.netMensuel) + ", avec les règles de " + r.annee, $("#panel-simulateur"));
    [["Net mensuel estimé", eur(r.netMensuel), true],
     ["Net annuel", eur(r.netAnnuel), false],
     ["Impôt total", eur(r.impotTotal), false],
     ["Cotisations", eur(r.cotisations + r.dependance), false],
     ["Prélèvement global", pct(r.tauxPrelevementGlobal), false]
    ].forEach(function (x) {
      var d = el("div", "kpi" + (x[2] ? " hl" : ""));
      d.appendChild(el("div", "k", x[0]));
      d.appendChild(el("div", "v", x[1]));
      k.appendChild(d);
    });

    var det = $("#s-detail");
    det.innerHTML = "";
    var wrap = el("div", "table-wrap"), tab = el("table");
    tab.setAttribute("aria-label", "Du brut au net, ligne par ligne");
    // L'ordre est celui d'une fiche de paie : les cotisations deductibles,
    // l'impot sur ce qui reste, puis la contribution dependance, qui n'est
    // pas deductible et se retranche apres l'impot.
    var lignes = [
      ["Brut annuel", eur(r.brut)],
      // Deux décimales : « 11,6 % » ici et « 11,55 % » sur l'accueil passaient
      // pour deux taux.
      ["Cotisations sociales (" + (r.tauxCotisations * 100).toFixed(2).replace(".", ",") + " %, plafonnées)", "- " + eur(r.cotisations)],
      ["Semi-net, base de l'impôt", eur(r.semiNet)]
    ];
    if (r.exoneration > 0) lignes.push(["Exonération impatriés", "- " + eur(r.exoneration)]);
    lignes.push(["Revenu imposable retenu", eur(r.imposable)]);
    lignes.push(["Impôt sur le revenu", "- " + eur(r.impot)]);
    lignes.push(["Fonds pour l'emploi (" + (r.fondsMajore
      ? "7 %, et 9 % sur la tranche au-delà du seuil"
      : pct(r.tauxFondsEmploi)) + ")", "- " + eur(r.fondsEmploi)]);
    lignes.push(["Contribution dépendance, non déductible", "- " + eur(r.dependance)]);
    // Les credits portes sur la fiche de paie, un par ligne quand il joue.
    if (r.cis > 0) lignes.push(["Crédit d'impôt pour salariés", "+ " + eur(r.cis)]);
    if (r.cico2 > 0) lignes.push(["Crédit d'impôt CO2", "+ " + eur(r.cico2)]);
    // En 2027 le crédit change au 1er juillet : la ligne donne les deux
    // montants du mois, le total de l'année les additionne.
    if (r.cissm > 0) lignes.push(["Crédit d'impôt salaire social minimum" + (r.cissmMois1 !== r.cissmMois12
      ? ", " + eur(r.cissmMois1) + " par mois jusqu'en juin, " + eur(r.cissmMois12) + " à partir de juillet" : ""), "+ " + eur(r.cissm)]);
    if (r.cim > 0) lignes.push(["Crédit d'impôt monoparental", "+ " + eur(r.cim)]);
    lignes.push(["Net annuel", eur(r.netAnnuel)]);
    lignes.push(["Net sur " + r.mois + " mois" + (r.cissmMois1 !== r.cissmMois12 ? ", moyenne de l'année" : ""), eur(r.netMensuel)]);
    // Hors du net : sept mois seulement, et plus rien en 2027.
    if (r.cic > 0) lignes.push(["En plus de ce net, crédit d'impôt conjoncture, de juin à décembre 2026 seulement ("
      + r.cicMois.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " € par mois)", "+ " + eur(r.cic)]);
    var tb = el("tbody");
    lignes.forEach(function (l) {
      var tr = el("tr");
      // Le libelle nomme sa ligne : il est lu avec le montant. Le role, et non
      // une balise th, pour ne rien changer au style du tableau.
      var nomLigne = el("td", null, l[0]);
      nomLigne.setAttribute("role", "rowheader");
      tr.appendChild(nomLigne);
      tr.appendChild(el("td", "num", l[1]));
      tb.appendChild(tr);
    });
    tab.appendChild(tb); wrap.appendChild(tab); det.appendChild(wrap);

    // Repartition visuelle du brut
    if (r.brut > 0) {
      var rep = el("div", "repartition");
      var b = el("div", "barre");
      var pNet = r.netAnnuel / r.brut, pImp = Math.max(0, r.impotTotal - r.credits) / r.brut;
      var pCot = Math.max(0, 1 - pNet - pImp);
      var sNet = el("span", "net"); sNet.style.width = (pNet * 100) + "%";
      var sImp = el("span", "impot"); sImp.style.width = (pImp * 100) + "%";
      var sCot = el("span", "cotis"); sCot.style.width = (pCot * 100) + "%";
      b.appendChild(sNet); b.appendChild(sImp); b.appendChild(sCot);
      rep.appendChild(b);
      var lg = el("div", "legende");
      [["net", "Net perçu", pNet], ["impot", "Impôts", pImp], ["cotis", "Cotisations", pCot]]
        .forEach(function (x) {
          var sp = el("span");
          var i = el("i"); i.className = "";
          i.style.background = x[0] === "net" ? "linear-gradient(90deg, var(--accent), var(--accent-2))"
            : (x[0] === "impot" ? "var(--accent-3)" : "var(--border-fort)");
          sp.appendChild(i);
          sp.appendChild(document.createTextNode(x[1] + " " + pct(x[2])));
          lg.appendChild(sp);
        });
      rep.appendChild(lg);
      det.appendChild(rep);
    }
    // Menage a deux salaires : retenue mensuelle contre regularisation annuelle
    var zoneM = $("#s-menage");
    if (zoneM) {
      zoneM.innerHTML = "";
      var brut2 = Number($("#s-brut2") ? $("#s-brut2").value : 0) || 0;
      if (!(brut2 > 0 && brut > 0)) {
        var vide = el("div", "notice small");
        vide.appendChild(el("strong", null, "Un seul salaire pour l'instant. "));
        vide.appendChild(document.createTextNode("Saisissez le brut annuel du conjoint dans le formulaire "
          + "ci-dessus : cette section montre alors ce que chaque paie retient, ce que la déclaration "
          + "commune recalcule, et le net réel du ménage une fois l'écart réglé."));
        zoneM.appendChild(vide);
      }
      if (brut2 > 0 && brut > 0) {
        var m = window.SIM.menage({
          brut1: brut, brut2: brut2,
          classe: $("#s-classe").value, mois: mois,
          impatrie1: $("#s-impatrie").checked,
          forfaits: $("#s-forfaits").checked
        });

        direBarreNet("À deux, par mois", m.netMensuelPrincipal + m.netMensuelSecondaire, true);
        dernierNetSim = { net1: m.netMensuelPrincipal, net2: m.netMensuelSecondaire,
          texte: "les deux paies telles qu'elles sont retenues" };
        majBoutonReprendre();

        zoneM.appendChild(el("h2", null, "À deux salaires : ce qui est retenu, et ce qui est vraiment dû"));

        var intro = el("p", "lead small");
        intro.textContent = "Personne ne vous demande le salaire de votre conjoint, et c'est normal : "
          + "aucun employeur ne le connaît. Le plus élevé des deux porte la fiche principale et "
          + "subit le barème ; le second est retenu à un taux fixe de " + pct(m.tauxFixeSecondaire)
          + ", qui ne dépend que de la classe d'impôt. Chacun reçoit donc son net comme si l'autre "
          + "n'existait pas. La déclaration annuelle commune recalcule ensuite l'impôt du ménage sur "
          + "les deux salaires réunis, et l'écart se paie ou se rembourse l'année suivante. Le net "
          + "réel, celui qui reste une fois cet écart réglé, est la deuxième colonne.";
        zoneM.appendChild(intro);

        var km = el("div", "kpis");
        [["Net mensuel du ménage, sur les paies", eur(m.netMensuelRetenue), false],
         ["Net mensuel réel, après déclaration", eur(m.netMensuelReel), true],
         [m.solde >= 0 ? "À payer l'année suivante" : "Remboursement l'année suivante", eur(Math.abs(m.solde)), false],
         ["Brut du ménage", eur(m.brutMenage), false]
        ].forEach(function (x) {
          var d = el("div", "kpi" + (x[2] ? " hl" : ""));
          d.appendChild(el("div", "k", x[0]));
          d.appendChild(el("div", "v", x[1]));
          km.appendChild(d);
        });
        zoneM.appendChild(km);

        var wrapM = el("div", "table-wrap"), tabM = el("table");
        var thM = el("thead"), trM = el("tr");
        ["", "Ce qui est prélevé chaque mois", "Ce qui est réellement dû"].forEach(function (c, i) {
          trM.appendChild(el("th", i > 0 ? "num" : null, c));
        });
        thM.appendChild(trM); tabM.appendChild(thM);
        var tbM = el("tbody");
        [["Salaire principal (" + eur(m.brutPrincipal) + ")", eur(m.impotPrincipal), ""],
         ["Second salaire (" + eur(m.brutSecondaire) + ")", eur(m.impotSecondaire) + " au taux de " + pct(m.tauxFixeSecondaire), ""],
         ["Impôt du ménage", eur(m.retenueTotale), eur(m.impotAssiette)],
         ["Net annuel du ménage", eur(m.netRetenue), eur(m.netReel)]
        ].forEach(function (l) {
          var tr = el("tr");
          tr.appendChild(el("td", null, l[0]));
          tr.appendChild(el("td", "num", l[1]));
          tr.appendChild(el("td", "num", l[2]));
          tbM.appendChild(tr);
        });
        tabM.appendChild(tbM); wrapM.appendChild(tabM); zoneM.appendChild(wrapM);

        var avert = el("div", "notice small");
        var fort = el("strong", null, m.solde >= 0
          ? "Prévoyez ce solde : il tombe en une fois."
          : "Vous devriez être remboursé après la déclaration.");
        avert.appendChild(fort);
        avert.appendChild(document.createTextNode(" Le taux fixe appliqué au second salaire est un maximum "
          + "forfaitaire, calculé sans connaître le revenu du ménage. L'écart se régularise à la déclaration "
          + "commune, qui produit un solde à payer ou un remboursement. Un taux de retenue adapté peut être "
          + "demandé à l'administration pour lisser ce décalage. À l'inverse, un taux plus élevé ne peut pas "
          + "être inscrit sur une fiche additionnelle : le complément prend la forme d'avances trimestrielles, de sorte que seule la première année se solde en une fois."));
        zoneM.appendChild(avert);
      }
    }
    var comp = window.SIM.comparatif(brut, mois);
    var ct = $("#s-comp");
    ct.innerHTML = "";
    var th = el("thead"), tr0 = el("tr");
    ["Classe", "Net mensuel", "Prélèvement", "Avec les impatriés", "Gain par mois"]
      .forEach(function (c, i) {
        tr0.appendChild(el("th", i > 0 ? "num" : null, c));
      });
    th.appendChild(tr0); ct.appendChild(th);
    var cb = el("tbody");
    var classeChoisie = $("#s-classe") ? $("#s-classe").value : null;
    comp.forEach(function (c) {
      var tr = el("tr", c.classe === classeChoisie ? "ligne-choisie" : null);
      tr.appendChild(el("td", null, c.label));
      tr.appendChild(el("td", "num", eur(c.res.netMensuel)));
      tr.appendChild(el("td", "num", pct(c.res.tauxPrelevementGlobal)));
      tr.appendChild(el("td", "num", eur(c.resImpatrie.netMensuel)));
      var gain = c.resImpatrie.netMensuel - c.res.netMensuel;
      tr.appendChild(el("td", "num gain", "+ " + eur(gain)));
      cb.appendChild(tr);
    });
    ct.appendChild(cb);
  }

  // ---------- Le panneau Simulateur : quatre outils, une adresse chacun ----------

  // #simulateur/emprunt ouvre directement l'outil, et le bouton retour du
  // navigateur revient a l'outil precedent.
  function choisirVueSim(vue, sansHash) {
    var vues = ["salaire", "emprunt", "classe", "officiels"];
    if (vues.indexOf(vue) < 0) vue = "salaire";
    $$("#sim-tabs button").forEach(function (x) {
      var on = x.dataset.sim === vue;
      x.classList.toggle("actif", on);
      x.setAttribute("aria-selected", on ? "true" : "false");
    });
    vues.forEach(function (v) {
      var z = $("#sim-" + v);
      if (z) z.hidden = v !== vue;
    });
    if (vue === "classe") rendreClasse();
    if (vue === "officiels") rendreOutilsOfficiels();
    var h = vue === "salaire" ? "#simulateur" : "#simulateur/" + vue;
    if (!sansHash && window.location.hash !== h) {
      pousser(h);
    }
  }

  // Onglets internes generiques : les boutons [data-vue] d'une barre montrent
  // le [data-pane] du meme nom parmi les freres qui suivent la barre.
  function initOngletsInternes(barre) {
    var parent = barre.parentNode;
    var boutons = $$("button[data-vue]", barre);
    function panes() {
      return $$(":scope > [data-pane]", parent);
    }
    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        boutons.forEach(function (x) {
          var on = x === b;
          x.classList.toggle("actif", on);
          x.setAttribute("aria-selected", on ? "true" : "false");
        });
        panes().forEach(function (p) { p.hidden = p.dataset.pane !== b.dataset.vue; });
        // La barre est collee sous l'en-tete : on remonte juste au-dessus
        // d'elle pour que la section choisie commence en haut de l'ecran.
        var y = barre.getBoundingClientRect().top + window.pageYOffset - hauteurEntete() - 8;
        if (window.pageYOffset > y) window.scrollTo(0, y);
      });
    });
  }

  function hauteurEntete() {
    var h = document.querySelector("header.top");
    return h ? h.getBoundingClientRect().height : 0;
  }

  // ---------- Capacite d'emprunt ----------
  //
  // Trois etapes, dans l'ordre ou la banque les fait : la mensualite que le
  // net supporte, le capital que cette mensualite rembourse, puis le prix
  // d'achat une fois les frais d'acte payes et la quotite CSSF respectee.
  // Les aides de l'Etat, avec le montant qui s'applique au cas saisi, sont
  // ecrites par app/emprunt_aides.js, qui ecoute le meme evenement.

  var EFFORTS = [[0.33, "33 %"], [0.35, "35 %"], [0.40, "40 %"], [0.45, "45 %"]];

  // Communes montrees en premier dans la table des surfaces : les plus
  // peuplees et les chefs-lieux, la ou les nouveaux arrivants cherchent.
  var COMMUNES_REPERE = ["Luxembourg", "Esch-sur-Alzette", "Differdange", "Dudelange", "Hesperange",
    "Strassen", "Bertrange", "Mamer", "Mersch", "Ettelbruck", "Diekirch", "Wiltz", "Echternach",
    "Remich", "Grevenmacher", "Clervaux", "Sandweiler", "Walferdange"];

  // Le bouton dit ce qu'il copie : sans le montant, personne ne devinait a
  // quoi il servait.
  function majBoutonReprendre() {
    var b = $("#e-reprendre");
    if (!b || !dernierNetSim) return;
    b.textContent = "Remplir avec le net de l'onglet Salaire net : " + eur(dernierNetSim.net1)
      + (dernierNetSim.net2 > 0 ? " et " + eur(dernierNetSim.net2) : "");
  }

  // Un emprunteur paye hors du Luxembourg : ce qui change, en quatre points.
  function majEtranger(o) {
    var z = $("#e-etranger");
    if (!z) return;
    var p1 = $("#e-pays1").value, p2 = o.acquereurs > 1 ? $("#e-pays2").value : "lu";
    var hors = [p1, p2].filter(function (p) { return p !== "lu"; });
    z.hidden = !hors.length;
    if (!hors.length) return;
    z.innerHTML = "";
    z.appendChild(el("strong", null, "Un salaire versé hors du Luxembourg change quatre choses."));
    var ol = el("ol");
    [
      "La banque le compte, sur les fiches de paie et le dernier avis d'imposition du pays d'emploi. Saisissez le net après l'impôt "
        + "de ce pays : en France, en Belgique et en Allemagne, il est retenu à la source comme ici.",
      "Versé dans une autre monnaie, il subit une décote pour le risque de change, de 10 à 30 % selon les banques : le calcul en retient "
        + "80 %. En euros, aucune décote n'est de règle.",
      "Si vous résidez au Luxembourg et êtes imposés ensemble, ce salaire n'est pas imposé ici, mais il relève le taux appliqué au "
        + "salaire luxembourgeois. Le net luxembourgeois après la déclaration est donc plus bas que sur la fiche de paie, et l'écart se "
        + "paie l'année suivante. C'est ce net-là qu'il faut saisir.",
      "Les aides au logement comptent les revenus de tout le ménage, même ceux qui ne sont pas imposés au Luxembourg : Guichet.lu le "
        + "précise pour la garantie de l'État. Le bouton de remplissage ne touche pas au net d'un emprunteur payé ailleurs."
    ].forEach(function (t) { ol.appendChild(el("li", null, t)); });
    z.appendChild(ol);
    var a = el("a", null, "Administration des contributions directes, revenus étrangers des résidents");
    a.href = "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/residents.html";
    a.target = "_blank"; a.rel = "noopener noreferrer";
    var p = el("p"); p.appendChild(a); z.appendChild(p);
  }

  function lireEmprunt() {
    var sit = $("#e-situation").value;
    var P = window.SIM.params();
    var acq = Number($("#e-acquereurs").value) || 1;
    var v = function (id) { return Math.max(0, Number($(id).value) || 0); };
    var part = Number($("#e-part").value) || 0.8;
    var decote = function (n) { return $("#e-pays" + n).value === "devise" ? 0.8 : 1; };
    var nom = function (n, base) {
      var p = $("#e-pays" + n).value;
      return base + (p === "devise" ? ", hors zone euro" : (p === "euro" ? ", employeur étranger" : ""));
    };
    var lignes = [
      { l: nom(1, "Votre net"), brut: v("#e-net1"), part: (Number($("#e-statut1").value) || 1) * decote(1) },
      { l: nom(2, "Net de la seconde personne"), brut: acq > 1 ? v("#e-net2") : 0, part: (Number($("#e-statut2").value) || 1) * decote(2) },
      { l: "Loyers perçus", brut: v("#e-loyers"), part: part },
      { l: "Primes et bonus", brut: v("#e-variables"), part: part },
      { l: "Allocations, pension reçue, autres", brut: v("#e-autres"), part: 1 }
    ].filter(function (x) { return x.brut > 0; });
    lignes.forEach(function (x) { x.retenu = x.brut * x.part; });
    var revenusReels = lignes.reduce(function (a, x) { return a + x.brut; }, 0);
    var revenusRetenus = lignes.reduce(function (a, x) { return a + x.retenu; }, 0);
    var charges = [
      { l: "Crédits en cours" + (v("#e-reste") > 0 ? ", encore " + v("#e-reste") + " mois" : ""), m: v("#e-charges"), credit: true },
      { l: "Pension versée, leasing, autres charges fixes", m: v("#e-charges2") }
    ].filter(function (x) { return x.m > 0; });
    var age1 = v("#e-age1") || 35, age2 = v("#e-age2") || 35;
    var ageMax = acq > 1 ? Math.max(age1, age2) : age1;
    return {
      lignes: lignes, chargesDetail: charges,
      credit: v("#e-charges"), resteMois: v("#e-reste"), netConjoint: v("#e-net2"),
      revenusReels: revenusReels,
      netMensuel: revenusRetenus,
      chargesMensuelles: charges.reduce(function (a, x) { return a + x.m; }, 0),
      age1: age1, age2: age2, ageMax: ageMax,
      tauxAnnuel: (Number($("#e-taux").value) || 0) / 100,
      annees: Number($("#e-duree").value) || 25,
      effort: Number($("#e-effort").value) || 0.40,
      apport: Number($("#e-apport").value) || 0,
      quotite: sit === "locatif" ? P.quotiteLocatif : (sit === "autre" ? P.quotiteAutre : P.quotitePrimo),
      situation: sit,
      acquereurs: acq,
      sansAkt: sit === "locatif",
      enfants: Math.max(0, Number($("#e-enfants").value) || 0),
      jeune: age1 <= 35 && (acq < 2 || age2 <= 35)
    };
  }

  function pct0(x) { return Math.round(x * 100) + " %"; }

  function ligneTab(tb, cells, cls) {
    var tr = el("tr", cls || null);
    cells.forEach(function (c, i) { tr.appendChild(el("td", i > 0 ? "num" : null, c)); });
    tb.appendChild(tr);
    return tr;
  }

  // Le titre se place au-dessus du cadre du tableau, pas dedans : le cadre n'a
  // pas de marge interieure, et un titre a l'interieur touchait le bord.
  function tableau(titre, entetes) {
    var cadre = el("div", "table-wrap");
    var wrap = cadre;
    if (titre) {
      wrap = el("div", "tableau-titre");
      wrap.appendChild(el("h3", null, titre));
      wrap.appendChild(cadre);
    }
    var tab = el("table", "plan-table");
    if (entetes) {
      var th = el("thead"), tr = el("tr");
      entetes.forEach(function (c, i) { tr.appendChild(el("th", i > 0 ? "num" : null, c)); });
      th.appendChild(tr); tab.appendChild(th);
    }
    var tb = el("tbody");
    tab.appendChild(tb); cadre.appendChild(tab);
    return { wrap: wrap, tb: tb };
  }

  // Une ou deux personnes : le choix vient en premier, et le bloc de la
  // seconde personne n'apparait que si l'on achete a deux.
  function majQui() {
    var deux = $("#e-acquereurs").value === "2";
    $$("input[name=e-qui]").forEach(function (r) { r.checked = r.value === (deux ? "2" : "1"); });
    $("#e-personne2").hidden = !deux;
    $("#e-titre1").textContent = deux ? "La première personne" : "Vous";
  }

  function majEmprunt() {
    majQui();
    var o = lireEmprunt();
    var plan = window.SIM.planFinancement(o);
    majEtranger(o);
    var P = window.SIM.params();

    // Le plan part vers app/emprunt_bilan.js, qui dessine le panneau de résultat,
    // et vers app/emprunt_etapes.js, qui résume les étapes dans la frise.
    document.dispatchEvent(new CustomEvent("emprunt:plan", { detail: { o: o, plan: plan } }));

    var z = $("#e-plan");
    z.innerHTML = "";
    if (plan.mensualiteMax <= 0) {
      z.appendChild(el("p", "notice small", o.netMensuel > 0
        ? "Les charges en cours absorbent déjà toute la part des revenus qu'une banque accepte. Aucun nouveau prêt n'est possible sans les solder ou sans revenus supplémentaires."
        : "Saisissez au moins un revenu pour calculer une capacité d'emprunt."));
      $("#e-surface").innerHTML = "";
      rendreDossier();
      rendreSourcesEmprunt();
      return;
    }

    // Ce que la banque retient, ligne par ligne
    var t0 = tableau("Ce que la banque retient", ["", "Déclaré", "Part retenue", "Retenu"]);
    o.lignes.forEach(function (x) {
      ligneTab(t0.tb, [x.l, eur(x.brut), pct0(x.part), eur(x.retenu)]);
    });
    ligneTab(t0.tb, ["Revenus retenus", eur(o.revenusReels), "", eur(o.netMensuel)], "total");
    ligneTab(t0.tb, ["Mensualités acceptées, " + pct0(o.effort) + " des revenus retenus", "", "", eur(o.netMensuel * o.effort)]);
    o.chargesDetail.forEach(function (x) {
      ligneTab(t0.tb, [x.l, "", "", "- " + eur(x.m)]);
    });
    ligneTab(t0.tb, ["Mensualité disponible pour le nouveau prêt", "", "", eur(plan.mensualiteMax)], "total");
    z.appendChild(t0.wrap);
    z.appendChild(el("p", "hint", "Un salaire en CDI compte en entier. Les loyers, les primes et les revenus d'un indépendant ou d'un CDD "
      + "ne sont retenus qu'en partie, le plus souvent 80 %, parce qu'ils peuvent baisser. Les allocations familiales et une pension "
      + "reçue comptent, une pension versée ou un leasing se déduisent comme un crédit."));

    // Un credit en cours : ce que la fin prochaine ou un remboursement anticipe changent
    if (o.credit > 0) {
      var sans = window.SIM.planFinancement(Object.assign({}, o, { chargesMensuelles: o.chargesMensuelles - o.credit }));
      var gain = sans.capital - plan.capital;
      var crd = o.resteMois > 0 ? o.credit * o.resteMois : 0;
      var pc = el("div", "notice small");
      pc.appendChild(el("strong", null, "Le crédit en cours coûte " + eur(gain) + " de capital empruntable. "));
      var t;
      if (o.resteMois > 0 && o.resteMois < 12) {
        t = "Il se termine dans " + o.resteMois + " mois : beaucoup de banques ne comptent plus un crédit qui finit dans l'année, "
          + "demandez-le. Sans lui, le prix possible passe à " + eur(sans.prix) + ".";
      } else {
        t = (o.resteMois > 0 ? "Avec " + o.resteMois + " mois restants, la banque le compte en entier. " : "Tant qu'il court, la banque le compte en entier. ")
          + "Le solder avant l'achat porterait le capital à " + eur(sans.capital) + ", mais le capital restant dû sortirait des fonds propres"
          + (crd > 0 ? " : au plus " + eur(crd) + ", un peu moins en pratique puisque chaque mensualité contient des intérêts" : "")
          + ". Le relevé de la banque prêteuse donne le montant exact et les éventuelles indemnités de remboursement anticipé.";
        if (crd > 0) {
          var apres = window.SIM.planFinancement(Object.assign({}, o, {
            chargesMensuelles: o.chargesMensuelles - o.credit, apport: Math.max(0, o.apport - crd) }));
          t += " Avec ces fonds propres en moins, le prix possible serait de " + eur(apres.prix) + ", contre " + eur(plan.prix) + " aujourd'hui.";
        }
      }
      pc.appendChild(document.createTextNode(t));
      z.appendChild(pc);
    }

    // Selon la part du net acceptee
    var t1 = tableau("Selon la part des revenus que la banque accepte", ["Part retenue", "Mensualité", "Capital", "Prix possible"]);
    EFFORTS.forEach(function (e) {
      var p = window.SIM.planFinancement(Object.assign({}, o, { effort: e[0] }));
      ligneTab(t1.tb, [e[1], eur(p.mensualiteMax), eur(p.capital), eur(p.prix)],
               Math.abs(e[0] - o.effort) < 0.001 ? "hl" : null);
    });
    z.appendChild(t1.wrap);
    z.appendChild(el("p", "hint", "Aucune de ces parts n'est une règle : le Luxembourg ne plafonne pas le taux d'effort. "
      + "33 à 35 % est la pratique ancienne et la moyenne relevée par la Banque centrale, 40 % ce que la plupart des banques "
      + "visent, 45 % ce que certaines acceptent quand le reste à vivre est confortable. La règle qui s'impose à toutes est "
      + "la quotité, la part du prix que le prêt peut couvrir : " + pct0(P.quotitePrimo) + " pour un premier logement, "
      + pct0(P.quotiteAutre) + " pour une autre résidence principale, " + pct0(P.quotiteLocatif) + " pour du locatif."));

    // Le plan de financement au prix maximal
    var f = plan.frais;
    var t2 = tableau("Le plan de financement, au prix possible", ["", "Montant"]);
    ligneTab(t2.tb, ["Prix du logement", eur(plan.prix)]);
    ligneTab(t2.tb, ["Droits d'enregistrement et de transcription, " + pct(P.droitsEnregistrement + P.droitsTranscription), eur(f.droitsBruts)]);
    ligneTab(t2.tb, ["Crédit d'impôt Bëllegen Akt, " + o.acquereurs + (o.acquereurs > 1 ? " acquéreurs" : " acquéreur"), "- " + eur(f.akt)]);
    ligneTab(t2.tb, ["Honoraires du notaire sur la vente, barème, hors débours", eur(f.notaireVente)]);
    ligneTab(t2.tb, ["Acte de prêt et hypothèque, droits et honoraires, estimation", eur(f.actePret)]);
    ligneTab(t2.tb, ["Coût total de l'opération", eur(plan.prix + f.total)], "total");
    ligneTab(t2.tb, ["Fonds propres", "- " + eur(plan.apport)]);
    ligneTab(t2.tb, ["Emprunt, soit " + pct(plan.quotiteReelle) + " du prix", eur(plan.emprunt)], "total");
    ligneTab(t2.tb, ["Mensualité sur " + plan.annees + " ans à " + pct(plan.taux), eur(plan.mensualite)]);
    z.appendChild(t2.wrap);

    var lim;
    if (plan.limite === "quotite") {
      lim = "Ici, ce n'est pas le salaire qui arrête le calcul mais la quotité : le prêt ne peut couvrir que "
        + pct0(plan.quotite) + " du prix, et les fonds propres font le reste, frais compris. Le capital que le net "
        + "supporte, " + eur(plan.capital) + ", n'est pas utilisé en entier. Plus d'apport, plus de logement.";
    } else if (plan.limite === "apport") {
      lim = "Sans fonds propres, aucun achat n'est possible dans cette situation : le prêt ne couvre que "
        + pct0(plan.quotite) + " du prix, et les frais d'acte restent toujours à payer soi-même.";
    } else {
      lim = "Ici, c'est le net qui arrête le calcul : la mensualité est au maximum de ce que la banque accepte, "
        + "et les fonds propres paient les frais d'acte" + (plan.apport > plan.frais.total + 1 ? " puis une part du prix" : "") + ".";
    }
    z.appendChild(el("p", "hint", lim));

    var stress = el("p", "hint");
    stress.textContent = "Avec un taux deux points plus haut, " + pct(plan.taux + 0.02) + ", la même mensualité "
      + "n'emprunterait plus que " + eur(plan.capitalStress) + ", et le prêt ci-dessus coûterait " + eur(plan.mensualiteStress)
      + " par mois. Les banques font ce genre de test avant d'accepter un dossier, et un taux fixe protège de ce risque "
      + "pour toute la durée.";
    z.appendChild(stress);

    var ageFin = o.ageMax + plan.annees;
    z.appendChild(el("p", "hint", "À la fin du prêt, " + (o.acquereurs > 1 ? "le plus âgé des deux emprunteurs aura " : "vous aurez ")
      + ageFin + " ans. La banque demande presque toujours une assurance solde restant dû, dont la prime monte avec l'âge et la durée : "
      + "la demander en même temps que l'offre de prêt, elle pèse sur la mensualité réelle."));

    rendreSurfaces(plan);
    rendreDossier();
    rendreSourcesEmprunt();
    var bs = $("#sim-emprunt .onglets-internes button[data-vue=surface]");
    if (bs) bs.textContent = plan.prix > 0 ? "Ce que " + eur(plan.prix) + " achète" : "Ce que ça achète";
  }

  // Ce que le prix possible achete, commune par commune, d'apres les prix
  // annonces de l'Observatoire de l'Habitat deja charges pour l'onglet Communes.
  function rendreSurfaces(plan) {
    var z = $("#e-surface");
    z.innerHTML = "";
    if (plan.prix <= 0) return;
    if (!window.COMMUNES) {
      // La base des communes pese pres de 500 Ko : elle ne se charge que si le
      // simulateur est a l'ecran. Elle partait des l'accueil, pour un tableau
      // que la plupart des visiteurs n'ouvrent pas.
      var ps = $("#panel-simulateur");
      if (ps && ps.hidden) return;
      if (!rendreSurfaces.demande) {
        rendreSurfaces.demande = true;
        var n = document.createElement("script");
        n.src = "cartes/communes_kb.js?v=6";
        n.onload = function () { majEmprunt(); };
        document.head.appendChild(n);
      }
      return;
    }
    var kb = window.COMMUNES;
    var indics = {};
    (kb.indicateurs || []).forEach(function (i) { indics[i.id] = i; });
    var communes = (kb.communes || []).filter(function (c) {
      return c.i && (c.i.prix_appt_m2 > 0 || c.i.prix_maison_m2 > 0);
    });
    if (!communes.length) return;

    z.appendChild(el("h3", null, "Ce que " + eur(plan.prix) + " achète, commune par commune"));
    z.appendChild(el("p", "hint", "Surface obtenue en divisant le prix possible par le prix au m² annoncé dans les offres de vente, "
      + (indics.prix_appt_m2 ? indics.prix_appt_m2.source : "Observatoire de l'Habitat") + ". Ce sont des prix demandés, "
      + "pas des prix signés, et une moyenne par commune : un bien précis s'en écarte. L'onglet Communes donne le détail et l'évolution."));

    var rang = {};
    COMMUNES_REPERE.forEach(function (n, i) { rang[n] = i; });
    var reperes = communes.filter(function (c) { return rang[c.nom] !== undefined; })
      .sort(function (a, b) { return rang[a.nom] - rang[b.nom]; });
    var autres = communes.filter(function (c) { return rang[c.nom] === undefined; })
      .sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); });

    function remplir(tb, liste) {
      liste.forEach(function (c) {
        var a = c.i.prix_appt_m2 > 0 ? Math.floor(plan.prix / c.i.prix_appt_m2) : null;
        var m = c.i.prix_maison_m2 > 0 ? Math.floor(plan.prix / c.i.prix_maison_m2) : null;
        ligneTab(tb, [c.nom + " (" + c.canton + ")",
          a === null ? "pas de donnée" : a + " m² à " + eur(c.i.prix_appt_m2) + "/m²",
          m === null ? "pas de donnée" : m + " m² à " + eur(c.i.prix_maison_m2) + "/m²"]);
      });
    }
    var t = tableau(null, ["Commune", "Appartement", "Maison"]);
    remplir(t.tb, reperes);
    z.appendChild(t.wrap);
    if (autres.length) {
      var det = el("details", "e-autres");
      det.appendChild(el("summary", null, "Les " + autres.length + " autres communes"));
      var t2 = tableau(null, ["Commune", "Appartement", "Maison"]);
      remplir(t2.tb, autres);
      det.appendChild(t2.wrap);
      z.appendChild(det);
    }
  }

  // Les pieces que la banque demande. Liste de Spuerkeess, feuille de rendez-vous
  // logement de decembre 2025, et FAQ de la BIL ; les autres banques demandent
  // la meme chose a peu de details pres.
  function rendreDossier() {
    var z = $("#e-dossier");
    if (z.children.length) return;
    z.appendChild(el("h3", null, "Le dossier pour la banque"));
    z.appendChild(el("p", "hint", "Un rendez-vous de prêt se prépare avec ces pièces ; les avoir toutes au premier rendez-vous fait gagner deux ou trois semaines. Liste de Spuerkeess, décembre 2025, et de la BIL."));
    var g = el("div", "grid serre dossier");
    [["Pour tout le monde", ["Carte d'identité ou passeport, et carte de séjour", "Carte de sécurité sociale",
        "Les 3 dernières fiches de salaire", "Le contrat de travail",
        "L'historique du compte courant des 3 derniers mois, si le salaire n'est pas domicilié dans cette banque",
        "L'encours des prêts dans d'autres banques", "La preuve de l'épargne et des placements ailleurs",
        "L'extrait de carrière d'assurance pension (CNAP, CGPO ou CPFEC)", "L'assurance incendie"]],
     ["Pour un achat", ["Le compromis de vente signé", "Photos ou plans du bien", "Le passeport énergétique",
        "Le plan cadastral", "Le justificatif des fonds propres"]],
     ["Pour une construction", ["Le contrat de réservation", "Le cahier des charges", "Les plans", "L'autorisation de bâtir",
        "Le descriptif de l'agence ou du promoteur", "Le passeport énergétique"]],
     ["Pour des travaux", ["Les devis, qui doivent couvrir l'essentiel du montant emprunté", "L'acte notarié du bien",
        "Photos ou plans avant travaux", "Le passeport énergétique"]]
    ].forEach(function (b) {
      var c = el("div", "card aide");
      c.appendChild(el("h3", null, b[0]));
      var ul = el("ul");
      b[1].forEach(function (x) { ul.appendChild(el("li", null, x)); });
      c.appendChild(ul);
      g.appendChild(c);
    });
    z.appendChild(g);
  }

  function rendreSourcesEmprunt() {
    var z = $("#e-sources");
    if (z.children.length) return;
    z.appendChild(el("strong", null, "D'où viennent ces chiffres, vérifiés le 18 septembre 2026 sauf mention contraire. "));
    z.appendChild(document.createTextNode(
      "Taux d'effort de 33 à 45 % : pratiques bancaires rapportées par myLIFE (BIL), mortgage.lu, carmoimmo.lu et switchr.lu, aucune "
      + "n'ayant valeur de règle. Quotités : règlement CSSF 20-08 du 3 décembre 2020. Droits de 6 % et 1 %, Bëllegen Akt de 45 000 € : "
      + "Guichet.lu et loi du 18 décembre 2026, pour les actes signés depuis le 16 juillet 2026, lus le 24 décembre 2026. Honoraires du notaire : barème par tranches des notaires, "
      + "tarif des ventes de gré à gré, hors débours, que seul le décompte du notaire remplace. Aides : fiches Guichet.lu de février 2026, "
      + "dont les plafonds de revenu sont ceux de 2026, ceux de 2027 n'étant pas publiés au 24 décembre 2026, "
      + "et communiqué du gouvernement du 16 juillet 2026. Taux par défaut de 3,9 % : entre les taux fixes affichés en septembre 2026 "
      + "par la BIL (3,77 %), Spuerkeess (3,86 %), Raiffeisen (4,00 %) et BGL (4,16 %), relevés par switchr.lu. Pièces du dossier : "
      + "Spuerkeess et BIL. Rien ici ne remplace l'offre de la banque ni le décompte du notaire."));
  }

  // ---------- Quelle classe d'impot ----------
  //
  // Un arbre de decision, pas un calcul : la classe se deduit d'une regle, il
  // n'y a donc rien a estimer et aucune marge d'erreur a annoncer. Chaque
  // reponse renvoie a la fiche Classes d'impot, qui porte la source officielle.

  var CL_ARBRE = {
    depart: {
      q: "Êtes-vous marié ou lié par un partenariat enregistré ?",
      r: [
        ["Oui", "residence"],
        ["Non, je vis seul ou en union libre", "rupture"]
      ]
    },
    residence: {
      q: "Votre conjoint ou partenaire réside-t-il au Luxembourg ?",
      r: [
        ["Oui, nous résidons tous les deux au Luxembourg", "classe2"],
        ["Non, il ou elle réside encore à l'étranger", "nonresident"],
        ["Je ne sais pas encore", "nonresident"]
      ]
    },
    rupture: {
      q: "Votre situation a-t-elle changé au cours des trois dernières années ?",
      r: [
        ["Non, rien de tel", "moderation"],
        ["Mon mariage a été dissous par un décès", "transitoire"],
        ["J'ai divorcé ou je me suis séparé", "transitoire"]
      ]
    },
    moderation: {
      q: "Bénéficiez-vous d'une modération d'impôt pour enfants, ou avez-vous terminé votre 64e année ?",
      r: [
        ["Non, ni l'un ni l'autre", "classe1"],
        ["Oui, une modération pour un enfant de mon ménage", "classe1a"],
        ["Oui, j'ai terminé ma 64e année", "classe1a"],
        ["Je suis veuf ou veuve depuis plus de trois ans", "classe1a"]
      ]
    }
  };

  var CL_FINS = {
    classe2: {
      titre: "Classe 2",
      texte: "Les époux et partenaires imposés collectivement relèvent de la classe 2, avec le " +
        "mécanisme de splitting qui allège fortement l'impôt.",
      alerte: "Si vous êtes deux à travailler, le point à surveiller n'est pas la classe mais le " +
        "second salaire. Il relève d'une fiche additionnelle portant un taux fixe de 15 % en " +
        "classe 2, et ce taux ne dépend jamais du revenu réel du ménage. Il sous-prélève donc " +
        "souvent, et l'écart apparaît d'un coup à la première déclaration commune."
    },
    classe1: {
      titre: "Classe 1",
      texte: "La classe 1 est la catégorie résiduelle : elle comprend les personnes qui " +
        "n'appartiennent ni à la classe 1a, ni à la classe 2. C'est la classe de la plupart des " +
        "célibataires sans enfant.",
      alerte: null
    },
    classe1a: {
      titre: "Classe 1a",
      texte: "La classe 1a regroupe les personnes veuves, celles qui bénéficient d'une modération " +
        "d'impôt pour enfants, et celles ayant terminé leur soixante-quatrième année au début de " +
        "l'année d'imposition. Elle applique un barème intermédiaire, dont l'avantage se réduit à " +
        "mesure que le revenu augmente.",
      alerte: null
    },
    transitoire: {
      titre: "Classe 2, pendant trois ans encore",
      texte: "Un décès, un divorce ou une séparation ne fait pas basculer immédiatement en " +
        "classe 1. Une période transitoire de trois ans maintient la classe 2, avant le passage " +
        "en classe 1 ou en classe 1a selon la situation d'alors.",
      alerte: null
    },
    nonresident: {
      titre: "Classe 1 par défaut, et c'est le cas à faire chiffrer",
      texte: "Un couple dont l'un des membres réside encore à l'étranger relève par défaut de la " +
        "classe 1, nettement moins favorable que la classe 2.",
      alerte: "L'option pour l'imposition collective existe et mérite d'être étudiée chiffres en " +
        "main : selon les revenus respectifs, elle peut représenter plusieurs milliers d'euros " +
        "par an, dans un sens comme dans l'autre. L'Administration des contributions directes " +
        "propose une simulation en ligne pour trancher."
    }
  };

  var clNoeud = "depart", clChemin = [];

  function rendreClasse() {
    var z = $("#cl-etapes"), r = $("#cl-resultat");
    if (!z || !r) return;
    z.innerHTML = ""; r.innerHTML = "";

    if (clChemin.length) {
      var rap = el("div", "etapes-rappel");
      clChemin.forEach(function (c, i) {
        var l = el("div", "etapes-rl");
        l.appendChild(el("span", "etapes-rq", c.q));
        l.appendChild(el("span", "etapes-ra", c.a));
        var b = el("button", "etapes-refaire", "modifier");
        b.addEventListener("click", function () {
          clChemin = clChemin.slice(0, i);
          clNoeud = i === 0 ? "depart" : clChemin[i - 1].suite;
          rendreClasse();
        });
        l.appendChild(b);
        rap.appendChild(l);
      });
      z.appendChild(rap);
    }

    var fin = CL_FINS[clNoeud];
    if (fin) {
      var t = el("div", "etapes-tete");
      t.appendChild(el("span", "etapes-num", "Résultat"));
      z.appendChild(t);
      z.appendChild(el("p", "cl-titre", fin.titre));
      z.appendChild(el("p", null, fin.texte));
      if (fin.alerte) {
        var n = el("div", "notice small");
        n.appendChild(el("strong", null, "Le point qui coûte cher. "));
        n.appendChild(document.createTextNode(fin.alerte));
        z.appendChild(n);
      }
      var c = el("div", "chips");
      var bf = el("button", "chip", "Ouvrir la fiche Classes d'impôt");
      bf.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche("impots_classes"); });
      c.appendChild(bf);
      var bs = el("button", "chip", "Calculer mon salaire net avec cette classe");
      bs.addEventListener("click", function () {
        var sel = $("#s-classe");
        if (sel) sel.value = clNoeud === "classe2" ? "classe2" : (clNoeud === "classe1a" ? "classe1a" : "classe1");
        majSimulateur();
        $$("#sim-tabs button").filter(function (x) { return x.dataset.sim === "salaire"; })[0].click();
      });
      c.appendChild(bs);
      var br = el("button", "chip", "Recommencer");
      br.addEventListener("click", function () { clNoeud = "depart"; clChemin = []; rendreClasse(); });
      c.appendChild(br);
      z.appendChild(c);
      var ni = el("div", "notice small");
      ni.appendChild(el("strong", null, "Le régime des impatriés ne dépend pas de la classe. "));
      ni.appendChild(document.createTextNode(
        "Il porte sur la rémunération et s'applique dans les trois classes. Le tableau de " +
        "comparaison du simulateur affiche le gain pour chacune : c'est en classe 1, celle de la " +
        "plupart des célibataires nouvellement arrivés, qu'il change le plus le net."));
      var ci = el("div", "chips");
      var bi = el("button", "chip", "Ouvrir la fiche Régime des impatriés");
      bi.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche("impatries"); });
      ci.appendChild(bi);
      ni.appendChild(ci);
      z.appendChild(ni);
      z.appendChild(el("p", "hint",
        "La classe est inscrite sur votre fiche de retenue, établie automatiquement par " +
        "l'administration après l'affiliation à la sécurité sociale. Si elle ne correspond pas à " +
        "ce résultat, elle se corrige auprès du bureau RTS, formulaire 164 R."));
      return;
    }

    var n = CL_ARBRE[clNoeud];
    if (!n) { clNoeud = "depart"; clChemin = []; rendreClasse(); return; }
    var tete = el("div", "etapes-tete");
    tete.appendChild(el("span", "etapes-num", "Question " + (clChemin.length + 1)));
    var jauge = el("span", "etapes-jauge");
    var i2 = el("i");
    i2.style.width = Math.round(100 * clChemin.length / 3) + "%";
    jauge.appendChild(i2);
    tete.appendChild(jauge);
    z.appendChild(tete);
    z.appendChild(el("p", "etapes-q", n.q));
    var ch = el("div", "chips");
    n.r.forEach(function (o) {
      var b = el("button", "chip", o[0]);
      b.addEventListener("click", function () {
        clChemin.push({ q: n.q, a: o[0], suite: o[1] });
        clNoeud = o[1];
        rendreClasse();
      });
      ch.appendChild(b);
    });
    z.appendChild(ch);
  }

  // ---------- Simulateurs officiels ----------
  //
  // Ce que le guide ne refait pas. Chaque lien a ete teste ; l'intitule est
  // celui du service, aucune promesse n'est ajoutee sur ce qu'il calcule.

  var OUTILS_OFFICIELS = [
    { g: "Impôts", items: [
      { t: "Calculatrice fiscale", o: "Ministère des Finances",
        d: "Simule l'impôt avant et après la réforme, à partir du revenu et de la classe.",
        u: "https://mfin.gouvernement.lu/fr/calculatrice-fiscale.html" },
      { t: "Barèmes de retenue", o: "Administration des contributions directes",
        d: "Les barèmes officiels, et de quoi calculer soi-même la retenue sur salaire ou pension.",
        u: "https://impotsdirects.public.lu/fr/baremes.html" },
      { t: "Imposition collective ou individuelle", o: "Administration des contributions directes",
        d: "Pour les couples mariés : simuler, puis demander, le mode d'imposition le plus favorable.",
        u: "https://impotsdirects.public.lu/fr/echanges_electroniques/mirrorNL_03102017.html" }
    ] },
    { g: "Logement", items: [
      { t: "Simulateur de garantie locative", o: "Guichet.lu",
        d: "Le montant de la garantie que le bailleur peut demander, depuis la réforme de 2024.",
        u: "https://guichet.public.lu/fr/citoyens/outils/garantie-locative.html" },
      { t: "Simulateur de subvention de loyer", o: "Guichet.lu",
        d: "Estime l'aide au loyer selon les revenus et la composition du ménage.",
        u: "https://guichet.public.lu/fr/citoyens/outils/subvention-loyer.html" },
      { t: "Simulateur des loyers", o: "Observatoire de l'habitat",
        d: "Le loyer que l'on peut attendre pour un logement donné, selon la commune et la surface.",
        u: "https://logement.public.lu/fr/observatoire-habitat/prix-de-location/simulateur.html" }
    ] },
    { g: "Famille et aides", items: [
      { t: "Revenu du congé parental", o: "Caisse pour l'avenir des enfants",
        d: "L'indemnité versée pendant le congé parental, calculée sur les douze mois précédents.",
        u: "https://cae.public.lu/fr/conge-parental/calculateur--revenu-nouveau-conge-parental-.html" },
      { t: "Allocation de vie chère et prime énergie", o: "Fonds national de solidarité",
        d: "Éligibilité et montant, selon le revenu et la taille du ménage.",
        u: "https://fns.public.lu/fr/avc/calculateur.html" },
      { t: "Calendrier des vacances scolaires", o: "Guichet.lu",
        d: "Les dates officielles, utiles pour caler une arrivée sur une rentrée.",
        u: "https://guichet.public.lu/fr/citoyens/outils/calendrier-scolaire.html" }
    ] },
    { g: "Références", items: [
      { t: "Paramètres sociaux", o: "Guichet.lu",
        d: "Salaire social minimum, plafonds de cotisation, indice : les valeurs en vigueur.",
        u: "https://guichet.public.lu/fr/citoyens/outils/parametres-sociaux.html" },
      { t: "Tous les outils de Guichet.lu", o: "Guichet.lu",
        d: "La liste complète des calculateurs publics, mise à jour par l'administration.",
        u: "https://guichet.public.lu/fr/citoyens/outils.html" }
    ] }
  ];

  function rendreOutilsOfficiels() {
    var z = $("#sim-outils");
    if (!z || z.children.length) return;
    OUTILS_OFFICIELS.forEach(function (bloc) {
      z.appendChild(el("h3", "off-groupe", bloc.g));
      var g = el("div", "grid serre");
      bloc.items.forEach(function (o) {
        var a = el("a", "qcard off-carte");
        a.href = o.u;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(el("span", "off-org", o.o));
        a.appendChild(el("h3", null, o.t));
        a.appendChild(el("p", null, o.d));
        g.appendChild(a);
      });
      z.appendChild(g);
    });
  }


  // Les montants saisis restent dans ce navigateur d'une visite a l'autre.
  // Quelqu'un qui revient comparer deux scenarios ne doit pas retaper son
  // salaire, et un brut par defaut a 80 000 EUR n'est le salaire de personne.
  var STORAGE_SIM = "luxguide.simulateur.v1";
  var CHAMPS_SIM = ["s-brut", "s-brut2", "s-classe", "s-mois", "s-impatrie",
                    "s-forfaits", "s-monoparental",
                    "e-net1", "e-statut1", "e-pays1", "e-age1",
                    "e-net2", "e-statut2", "e-pays2", "e-age2",
                    "e-loyers", "e-variables", "e-autres", "e-part",
                    "e-charges", "e-reste", "e-charges2", "e-effort",
                    "e-taux", "e-duree", "e-apport", "e-situation",
                    "e-acquereurs", "e-enfants"];

  function sauverSimulateur() {
    var etat = {};
    CHAMPS_SIM.forEach(function (id) {
      var e = document.getElementById(id);
      if (!e) return;
      etat[id] = e.type === "checkbox" ? e.checked : e.value;
    });
    try { localStorage.setItem(STORAGE_SIM, JSON.stringify(etat)); } catch (e) { /* prive */ }
  }

  function chargerSimulateur() {
    var etat;
    try { etat = JSON.parse(localStorage.getItem(STORAGE_SIM) || "null"); } catch (e) { return; }
    if (!etat) return;
    CHAMPS_SIM.forEach(function (id) {
      var e = document.getElementById(id);
      if (!e || etat[id] === undefined || etat[id] === null) return;
      if (e.type === "checkbox") e.checked = !!etat[id];
      else e.value = etat[id];
    });
  }

  function initSimulateur() {
    // L'année change : tout ce qui sort du calcul est refait, l'accueil aussi,
    // qui affiche le taux des cotisations.
    document.addEventListener("sim:annee", function () { majSimulateur(); majEmprunt(); rendreAccueil(); });
    // Quatre sous-onglets : salaire net, capacite d'emprunt, classe d'impot,
    // et les simulateurs officiels que le guide ne refait pas.
    var vues = ["salaire", "emprunt", "classe", "officiels"];
    $$("#sim-tabs button").forEach(function (b) {
      b.addEventListener("click", function () { choisirVueSim(b.dataset.sim); });
    });
    // Chaque outil decoupe sa page en onglets internes : le formulaire et les
    // chiffres restent en haut, le reste se lit section par section.
    $$("#panel-simulateur .onglets-internes").forEach(initOngletsInternes);
    chargerSimulateur();
    ["#s-brut", "#s-brut2", "#s-classe", "#s-mois", "#s-impatrie", "#s-forfaits", "#s-monoparental"].forEach(function (s) {
      $(s).addEventListener("input", function () { majSimulateur(); sauverSimulateur(); });
      $(s).addEventListener("change", function () { majSimulateur(); sauverSimulateur(); });
    });
    ["#e-net1", "#e-statut1", "#e-pays1", "#e-age1", "#e-net2", "#e-statut2", "#e-pays2", "#e-age2",
     "#e-loyers", "#e-variables", "#e-autres", "#e-part", "#e-charges", "#e-reste", "#e-charges2",
     "#e-effort", "#e-taux", "#e-duree", "#e-apport", "#e-situation", "#e-acquereurs",
     "#e-enfants"].forEach(function (s) {
      $(s).addEventListener("input", function () { majEmprunt(); sauverSimulateur(); });
      $(s).addEventListener("change", function () { majEmprunt(); sauverSimulateur(); });
    });
    // Le net calcule sur l'autre sous-onglet se reporte d'un clic : c'est le
    // meme chiffre que la banque demande, et personne ne devrait le retaper.
    $$("input[name=e-qui]").forEach(function (r) {
      r.addEventListener("change", function () {
        $("#e-acquereurs").value = r.value;
        majEmprunt(); sauverSimulateur();
      });
    });
    $("#e-reprendre").addEventListener("click", function () {
      if (!dernierNetSim) return;
      // Le simulateur ne calcule que des salaires luxembourgeois : le net d'un
      // emprunteur paye ailleurs n'est pas remplace.
      var copie = [];
      if ($("#e-pays1").value === "lu") { $("#e-net1").value = Math.round(dernierNetSim.net1); copie.push(eur(dernierNetSim.net1)); }
      if (dernierNetSim.net2 > 0 && $("#e-acquereurs").value === "2" && $("#e-pays2").value === "lu") {
        $("#e-net2").value = Math.round(dernierNetSim.net2);
        copie.push(eur(dernierNetSim.net2));
      }
      $("#e-reprendre-info").textContent = copie.length
        ? "Copié : " + copie.join(" et ") + " par mois, " + dernierNetSim.texte + "."
        : "Rien à copier : le simulateur de salaire ne calcule que des salaires versés au Luxembourg.";
      majEmprunt(); sauverSimulateur();
    });
    majBoutonReprendre();
    initBarreNet();
    majSimulateur();
    majEmprunt();
  }

  // ---------- Assistant ----------

  var STORAGE_CHAT = "luxguide.chat.v1";
  var profil = window.CHAT.profilVide();
  var historique = [];

  // La conversation et le profil sont conserves d'une visite a l'autre.
  function sauverConversation() {
    try {
      localStorage.setItem(STORAGE_CHAT, JSON.stringify({
        profil: profil,
        historique: historique.slice(-40),
        maj: new Date().toISOString()
      }));
    } catch (e) { /* stockage indisponible */ }
  }

  function chargerConversation() {
    try {
      var d = JSON.parse(localStorage.getItem(STORAGE_CHAT) || "null");
      if (!d || !d.historique) return false;
      profil = d.profil || {};
      historique = d.historique;
      return historique.length > 0;
    } catch (e) { return false; }
  }

  function effacerConversation() {
    try { localStorage.removeItem(STORAGE_CHAT); } catch (e) {}
  }

  // Le meme fil de conversation s'affiche dans l'onglet Assistant et dans le
  // widget flottant : chaque bulle est construite dans chacun des journaux.
  var chipsGroupe = 0;

  function logsActifs() {
    return [$("#chat-log"), $("#widget-log")].filter(Boolean);
  }

  function bulleDans(log, texte, qui) {
    var m = el("div", "msg " + qui);
    m.appendChild(document.createTextNode(texte));
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }

  // Sources et boutons de relance, ajoutes une fois le texte affiche.
  // Les chips d'un meme groupe disparaissent partout des qu'on clique sur l'une.
  function garnir(m, sources, chips, grp) {
    if (sources && sources.length) {
      var s = el("div", "srcs");
      s.appendChild(el("strong", null, "Sources"));
      sources.forEach(function (src) {
        var a = lienSource(src);
        s.appendChild(a);
      });
      m.appendChild(s);
    }
    if (chips && chips.length) {
      var c = el("div", "chips");
      c.setAttribute("data-grp", String(grp));
      chips.forEach(function (ch) {
        var b = el("button", "chip", ch.label);
        b.addEventListener("click", function () {
          $$(".chips[data-grp='" + grp + "']").forEach(function (x) { x.remove(); });
          ch.action();
        });
        c.appendChild(b);
      });
      m.appendChild(c);
    }
    var log = m.parentElement;
    if (log) log.scrollTop = log.scrollHeight;
  }

  function bulle(texte, qui, sources, chips) {
    var grp = ++chipsGroupe;
    return logsActifs().map(function (log) {
      var m = bulleDans(log, texte, qui);
      garnir(m, sources, chips, grp);
      return m;
    });
  }

  // Une reponse : la fiche la plus proche, affichee et annoncee d'un coup.
  function repondreBulle(texte, sources, chips, apres) {
    var grp = ++chipsGroupe;
    logsActifs().forEach(function (log) {
      var m = bulleDans(log, String(texte), "bot");
      garnir(m, sources, chips, grp);
      // On lit une reponse par le debut : la question posee reste en haut, au
      // lieu de descendre jusqu'aux liens.
      var q = m.previousElementSibling || m;
      log.scrollTop += q.getBoundingClientRect().top - log.getBoundingClientRect().top - 12;
    });
    annoncer(texte);
    if (apres) apres();
  }

  function poserProchaineQuestion() {
    var champ = window.CHAT.prochainChamp(profil);
    if (!champ) {
      bulle("Merci. Votre profil : " + window.CHAT.decrireProfil(profil) +
        ".\n\nLe parcours et les fiches sont maintenant filtrés pour vous. " +
        "Voici ce qui vous concerne en priorité, et vous pouvez poser vos questions librement.",
        "bot", [], window.CHAT.fichesPourProfil(profil).slice(0, 5).map(function (f) {
          return { label: f.titre, action: function () { ouvrir("fiches", true); montrerFiche(f.id); } };
        }));
      // Le profil vient d'etre complete : le parcours et les fiches s'y adaptent.
      rendreTimeline();
      rendreFiches();
      return;
    }
    bulle(champ.question, "bot", [], champ.options.map(function (o) {
      return {
        label: window.CHAT.afficher(o),
        action: function () {
          profil[champ.cle] = o;
          bulle(window.CHAT.afficher(o), "me");
          sauverConversation();
          setTimeout(poserProchaineQuestion, 260);
        }
      };
    }));
  }

  function envoyer(texteForce) {
    var q = texteForce;
    if (!q) {
      var inputs = [$("#chat-input"), $("#widget-input")].filter(Boolean);
      for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim()) { q = inputs[i].value.trim(); break; }
      }
      inputs.forEach(function (x) { x.value = ""; });
    }
    if (!q) return;
    bulle(q, "me");
    historique.push({ role: "user", content: q });
    sauverConversation();

    var attente = bulle("", "bot");
    attente.forEach(function (m) {
      var pts = el("span", "points");
      pts.innerHTML = "<span></span><span></span><span></span>";
      m.appendChild(pts);
    });

    // Pas de temps de reflexion simule : c'est une recherche, elle repond tout de suite.
    window.CHAT.repondre(q, profil, historique).then(function (r) {
      attente.forEach(function (m) { m.remove(); });
      var chips = (r.fiches || []).slice(0, 3).map(function (id) {
        var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
        return f ? {
          label: "Ouvrir : " + f.titre,
          action: function () { ouvrir("fiches", true); montrerFiche(f.id); }
        } : null;
      }).filter(Boolean);
      // Une reponse qui a sa page (le loyer d'une commune) y mene d'abord.
      if (r.page) chips.unshift({ label: r.page.t, action: function () { location.href = r.page.u; } });
      (r.liens || []).forEach(function (x) { chips.push({ label: x.t, action: function () { location.href = x.u; } }); });
      // Question d'assurance : la main passe au comparateur, qui sait faire ce
      // que l'assistant general ne fait pas, construire le tableau. On lui
      // transmet la question telle quelle plutot que d'y repondre deux fois.
      // Le guide résume, la loi fait foi : la même question, posée aux textes.
      if (r.sources && r.sources.length && !r.page && !r.langue) {
        chips.push({ label: "Voir ce que dit la loi", action: function () { location.href = "lois/#q=" + encodeURIComponent(q); } });
      }
      if (r.comparateur) {
        chips.push({
          label: "Construire le tableau de comparaison",
          action: function () {
            ouvrir("comparateur");
            passerAuComparateur(q);
          }
        });
      }
      repondreBulle(r.texte, r.sources, chips, function () {
        // Panneau ancre : la fiche s'ouvre dans la page, passage surligne,
        // sans quitter la conversation.
        if (r.fiches && r.fiches.length) guiderVersFiche(r.fiches[0], q);
      });
      historique.push({ role: "assistant", content: r.texte });
      sauverConversation();
      // Le badge ne nomme pas un mode technique : il signale seulement que la
      // reponse vient de l'assistant connecte, et reste invisible autrement.
      var b = $("#mode-badge");
      if (b) {
        var connecte = String(r.via).indexOf("api") === 0;
        b.textContent = connecte ? "assistant connecté" : "";
        b.className = "badge" + (connecte ? " on" : "");
        b.hidden = !connecte;
      }
    }).catch(function (e) {
      attente.forEach(function (m) { m.remove(); });
      bulle("Une erreur est survenue : " + e.message, "bot");
    });
  }

  function initChat() {
    $("#chat-send").addEventListener("click", function () { envoyer(); });
    $("#chat-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter") envoyer();
    });
    $("#chat-reset").addEventListener("click", function () {
      profil = window.CHAT.profilVide();
      historique = [];
      effacerConversation();
      logsActifs().forEach(function (log) { log.innerHTML = ""; });
      rendreTimeline();
      rendreFiches();
      demarrerChat();
    });

    // Widget flottant : meme conversation, disponible sur tous les onglets
    var wb = $("#widget-btn"), w = $("#widget");
    if (wb && w) {
      wb.addEventListener("click", montrerWidget);
      $("#widget-close").addEventListener("click", cacherWidget);
      // Echap referme le panneau quand on y est, comme les menus et la recherche.
      w.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !e.defaultPrevented) { e.preventDefault(); cacherWidget(); }
      });
      // Panneau lateral vers pleine page, et retour : la conversation est la
      // meme des deux cotes, le passage ne perd donc rien.
      $("#widget-plein").addEventListener("click", function () {
        cacherWidget();
        ouvrir("assistant");
        var i = $("#chat-input");
        if (i) i.focus();
      });
      var ancrer = $("#assistant-ancrer");
      if (ancrer) ancrer.addEventListener("click", function () {
        if (!railPossible()) {
          montrerWidget();
          return;
        }
        // On revient a la page consultee avant l'assistant, sinon l'accueil :
        // le panneau n'a d'interet qu'a cote d'un contenu.
        ouvrir(pagePrecedente && pagePrecedente !== "assistant" ? pagePrecedente : "accueil");
        montrerWidget();
      });
      $("#widget-send").addEventListener("click", function () { envoyer(); });
      $("#widget-input").addEventListener("keydown", function (e) {
        if (e.key === "Enter") envoyer();
      });
    }

    // Reprise de la conversation precedente si elle existe
    if (chargerConversation()) {
      historique.forEach(function (m) {
        bulle(m.content, m.role === "user" ? "me" : "bot");
      });
      bulle("Vos questions précédentes sont là. Profil enregistré : " + window.CHAT.decrireProfil(profil) +
        ".\nVous pouvez continuer, ou tout réinitialiser.", "bot");
      // Le profil restaure personnalise le parcours et les fiches
      rendreTimeline();
      rendreFiches();
    } else {
      demarrerChat();
    }
    window.CHAT.testerApi().then(function (ok) {
      var b = $("#mode-badge");
      if (b) {
        b.textContent = ok ? "assistant connecté" : "";
        b.className = "badge" + (ok ? " on" : "");
        b.hidden = !ok;
      }
    });

    initLargeurRail();

    // Le panneau reste ouvert d'une visite a l'autre s'il l'etait.
    try {
      if (BULLE_VISIBLE && localStorage.getItem(STORAGE_RAIL) === "1" && railPossible()) montrerWidget();
    } catch (e) { /* stockage indisponible */ }

    // Passer sous le seuil du rail rend la bulle : le contenu reprend sa largeur.
    window.addEventListener("resize", function () {
      if (!railPossible()) document.body.classList.remove("rail-ouvert");
      else if ($("#widget") && !$("#widget").hidden) document.body.classList.add("rail-ouvert");
    });
  }

  function demarrerChat() {
    // Le site est statique : le dire d'abord, montrer ensuite ce qui marche. Les
    // questions sur la situation ne partent plus toutes seules : elles poussaient
    // ce message hors de vue sur un telephone.
    bulle("Le chatbot n'est pas actif sur ce site, mais vous pouvez poser votre question : " +
      "la réponse déjà rédigée la plus proche s'affichera. Par exemple :", "bot", [],
      ["Quelle caution pour un bail ?", "Mon permis étranger est-il valable ?", "Combien dure le congé parental ?"].map(function (q) {
        return { label: q, action: function () { envoyer(q); } };
      }).concat([{ label: "Dire d'abord ma situation", action: poserProchaineQuestion }]));
  }

  // Au-dela de cette largeur, l'assistant s'ancre en panneau lateral et pousse
  // le contenu ; en dessous, il reste une bulle posee sur la page.
  var LARGEUR_RAIL = 1100;
  function railPossible() { return window.innerWidth >= LARGEUR_RAIL; }

  // Ouvre l'assistant, depuis n'importe quel point de l'interface.
  function montrerWidget() {
    var w = $("#widget"), wb = $("#widget-btn");
    if (!w || !wb) return;
    w.hidden = false;
    wb.hidden = true;
    if (railPossible()) document.body.classList.add("rail-ouvert");
    try { localStorage.setItem(STORAGE_RAIL, "1"); } catch (e) {}
    var log = $("#widget-log");
    if (log) log.scrollTop = log.scrollHeight;
    var inp = $("#widget-input");
    if (inp) inp.focus();
    if (carteObj) setTimeout(function () { carteObj.invalidateSize(); }, 260);
  }

  function cacherWidget() {
    var w = $("#widget"), wb = $("#widget-btn");
    if (!w || !wb) return;
    // Si le focus etait dans le panneau, il revient a la bulle qui le rouvre :
    // sinon il tombait sur <body>.
    var dedans = !w.hidden && w.contains(document.activeElement);
    w.hidden = true;
    wb.hidden = !bulleUtile();
    document.body.classList.remove("rail-ouvert");
    var retour = wb.hidden ? $("#palette-btn") : wb;
    if (dedans && retour) retour.focus();
    try { localStorage.setItem(STORAGE_RAIL, "0"); } catch (e) {}
    if (carteObj) setTimeout(function () { carteObj.invalidateSize(); }, 260);
  }

  // Sur la page Assistant, la bulle ouvrirait la conversation deja affichee.
  // Elle ne sert a rien et, sur un petit ecran, elle recouvre le bouton
  // d'envoi. On la retire de cette page seulement.
  //
  // Et partout ailleurs, elle est retiree tant que l'assistant ne repond pas
  // assez bien (demande du 31 decembre 2026), comme « Une question ? » dans la
  // barre (ASSISTANT_VISIBLE, app/entete.js). Pour la remettre : true ici, et
  // retirer « hidden » de #widget-btn dans index.html.
  var BULLE_VISIBLE = false;
  function bulleUtile() {
    if (!BULLE_VISIBLE) return false;
    var p = $("#panel-assistant");
    return !p || p.hidden;
  }

  function majBulle() {
    var w = $("#widget"), wb = $("#widget-btn");
    if (!w || !wb) return;
    if (!w.hidden) { wb.hidden = true; return; }
    wb.hidden = !bulleUtile();
  }

  var STORAGE_RAIL = "luxguide.rail.v1";
  var STORAGE_RAIL_L = "luxguide.rail.largeur.v1";
  var RAIL_MIN = 320, RAIL_MAX = 680;

  // Largeur du panneau : reglable a la souris ou au clavier, conservee.
  function bornerLargeur(px) {
    var maxi = Math.min(RAIL_MAX, Math.round(window.innerWidth * 0.55));
    return Math.max(RAIL_MIN, Math.min(maxi, Math.round(px)));
  }

  function appliquerLargeurRail(px, sauver) {
    var l = bornerLargeur(px);
    document.documentElement.style.setProperty("--rail-w", l + "px");
    // La poignee est un separateur reglable au clavier : elle dit sa valeur.
    var poignee = $("#widget-poignee");
    if (poignee) {
      poignee.setAttribute("aria-valuenow", String(l));
      poignee.setAttribute("aria-valuetext", l + " pixels");
    }
    if (sauver) { try { localStorage.setItem(STORAGE_RAIL_L, String(l)); } catch (e) {} }
    if (carteObj) carteObj.invalidateSize();
    return l;
  }

  function initLargeurRail() {
    try {
      var v = parseInt(localStorage.getItem(STORAGE_RAIL_L), 10);
      if (v) appliquerLargeurRail(v, false);
    } catch (e) { /* stockage indisponible */ }

    var p = $("#widget-poignee");
    if (!p) return;

    function glisser(xDepart, largeurDepart, evenementsFin) {
      document.body.classList.add("rail-redim");
      function bouger(x) { appliquerLargeurRail(largeurDepart + (xDepart - x), false); }
      function finir() {
        document.body.classList.remove("rail-redim");
        var actuelle = $("#widget").getBoundingClientRect().width;
        appliquerLargeurRail(actuelle, true);
        evenementsFin();
      }
      return { bouger: bouger, finir: finir };
    }

    p.addEventListener("mousedown", function (e) {
      e.preventDefault();
      var g = glisser(e.clientX, $("#widget").getBoundingClientRect().width, function () {
        document.removeEventListener("mousemove", surSouris);
        document.removeEventListener("mouseup", surRelache);
      });
      function surSouris(ev) { g.bouger(ev.clientX); }
      function surRelache() { g.finir(); }
      document.addEventListener("mousemove", surSouris);
      document.addEventListener("mouseup", surRelache);
    });

    p.addEventListener("touchstart", function (e) {
      var t = e.touches[0];
      var g = glisser(t.clientX, $("#widget").getBoundingClientRect().width, function () {
        document.removeEventListener("touchmove", surTouche);
        document.removeEventListener("touchend", surFin);
      });
      function surTouche(ev) {
        if (ev.touches[0]) { ev.preventDefault(); g.bouger(ev.touches[0].clientX); }
      }
      function surFin() { g.finir(); }
      document.addEventListener("touchmove", surTouche, { passive: false });
      document.addEventListener("touchend", surFin);
    }, { passive: true });

    // Au clavier : fleches gauche et droite, et double-clic pour revenir au defaut.
    p.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      var actuelle = $("#widget").getBoundingClientRect().width;
      appliquerLargeurRail(actuelle + (e.key === "ArrowLeft" ? 24 : -24), true);
    });
    p.addEventListener("dblclick", function () { appliquerLargeurRail(400, true); });
  }

  // Surligne dans la page les mots de la question, et fait defiler jusqu'au
  // premier passage trouve. C'est ce que le panneau ancre rend possible :
  // la reponse reste lisible pendant qu'on regarde la fiche.
  function surlignerDansFiche(question) {
    var d = $("#fiche-detail");
    if (!d) return;
    $$("mark.surligne", d).forEach(function (m) {
      var p = m.parentNode;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
    var termes = window.CHAT.termesUtiles(question);
    if (!termes.length) return;

    var premier = null;
    $$(".detail-texte p, .detail-texte li, .bloc.cle li", d).forEach(function (n) {
      if (n.querySelector("mark.surligne")) return;
      var brut = n.textContent;
      var sans = brut.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      // On repere la position dans le texte sans accents, puis on decoupe
      // le texte d'origine aux memes index : les accents sont preserves.
      var trouve = null;
      for (var i = 0; i < termes.length && !trouve; i++) {
        var k = sans.indexOf(termes[i]);
        if (k !== -1) trouve = { debut: k, fin: k + termes[i].length };
      }
      if (!trouve) return;
      var avant = brut.slice(0, trouve.debut);
      var mot = brut.slice(trouve.debut, trouve.fin);
      var apres = brut.slice(trouve.fin);
      n.textContent = "";
      n.appendChild(document.createTextNode(avant));
      var m = el("mark", "surligne", mot);
      n.appendChild(m);
      n.appendChild(document.createTextNode(apres));
      if (!premier) premier = m;
    });
    if (premier) {
      premier.scrollIntoView({ behavior: doux(), block: "center" });
      premier.classList.add("pulse");
      setTimeout(function () { premier.classList.remove("pulse"); }, 1600);
    }
  }

  // Quand le panneau est ancre, la reponse ouvre la fiche dans la page.
  function guiderVersFiche(idFiche, question) {
    if (!idFiche || !railPossible() || document.body.classList.contains("rail-ouvert") === false) return;
    var f = window.KB.fiches.filter(function (x) { return x.id === idFiche; })[0];
    if (!f) return;
    // Sans ancre pour la liste : une seule entrée d'historique, celle de la fiche.
    ouvrir("fiches", true);
    montrerFiche(idFiche);
    setTimeout(function () { surlignerDansFiche(question); }, 120);
  }

  // ---------- Comparaisons standardisees ----------
  // Les cartes du haut de l'onglet Comparateur : la MRH sur donnees reelles,
  // et des verticales de demonstration (offres fictives, criteres reels)
  // definies dans comparateur/offres_kb.js, chacune avec son chat d'affinage.

  function rendreVerticales() {
    var g = $("#ctr-verticales");
    if (!g || !window.OFFRES_KB) return;
    g.innerHTML = "";

    // La comparaison aux données réelles tient seule en tête, en large. Les
    // démonstrations viennent après, sous un titre qui le dit une fois pour
    // toutes : quatre cartes égales laissaient croire à quatre choses égales.
    var mrh = el("div", "qcard vert-carte vert-reelle");
    mrh.appendChild(el("span", "vert-badge reel", "Données réelles"));
    mrh.appendChild(el("h3", null, "Assurance habitation"));
    mrh.appendChild(el("p", null,
      "Treize sinistres concrets posés à quatre contrats du marché, la clause exacte citée " +
      "avec sa page, un classement selon ce qui vous concerne, et un tableau que vous " +
      "construisez vous-même."));
    mrh.appendChild(el("span", "vert-quoi", "6 volets · 4 contrats · 17 garanties"));
    mrh.appendChild(el("span", "btn vert-entrer", "Comparer les quatre contrats"));
    activable(mrh, "button", ouvrirMrh);
    g.appendChild(mrh);

    g.appendChild(el("h2", "vert-titre-demo", "Trois démonstrations"));
    g.appendChild(el("p", "vert-dit-demo",
      "Les critères sont réels, les offres et les chiffres sont inventés : pour savoir quoi regarder, pas quoi acheter."));
    var grille = el("div", "grid serre");
    g.appendChild(grille);

    window.OFFRES_KB.verticales.forEach(function (v) {
      var c = el("div", "qcard vert-carte vert-demo");
      c.appendChild(el("span", "vert-badge demo", "Démo, données fictives"));
      c.appendChild(el("h3", null, v.titre));
      c.appendChild(el("p", null, v.sousTitre + "."));
      c.appendChild(el("span", "vert-quoi",
        v.criteres.length + " critères · " + v.offres.length + " offres · " +
        v.questions.length + " questions"));
      activable(c, "button", function () { ouvrirVerticale(v); });
      grille.appendChild(c);
    });
  }

  // Le comparateur s'ouvre sur le choix, pas sur une comparaison deja depliee.
  function montrerChoix() {
    var v = $("#ctr-vue"), m = $("#ctr-mrh"), r = $("#ctr-registres"), g = $("#ctr-verticales");
    if (v) { v.hidden = true; v.innerHTML = ""; }
    if (m) m.hidden = true;
    if (r) r.hidden = false;
    if (g) g.hidden = false;
  }

  function ouvrirMrh() {
    var v = $("#ctr-vue"), m = $("#ctr-mrh"), r = $("#ctr-registres"), g = $("#ctr-verticales");
    if (v) { v.hidden = true; v.innerHTML = ""; }
    if (r) r.hidden = true;
    if (g) g.hidden = true;
    if (m) {
      m.hidden = false;
      m.scrollIntoView({ behavior: doux(), block: "start" });
    }
  }

  function fermerVerticale() { montrerChoix(); }

  function ouvrirVerticale(v) {
    var vue = $("#ctr-vue");
    if (!vue) return;
    vue.innerHTML = "";
    vue.hidden = false;
    // Une comparaison a la fois. Le choix et les autres comparaisons
    // s'effacent pendant qu'on regarde celle-ci.
    var mrh = $("#ctr-mrh");
    if (mrh) mrh.hidden = true;
    var reg = $("#ctr-registres"), g = $("#ctr-verticales");
    if (reg) reg.hidden = true;
    if (g) g.hidden = true;

    var head = el("div", "vert-head");
    head.appendChild(el("h2", null, v.titre));
    var retour = el("button", "chip", "← Toutes les comparaisons");
    retour.addEventListener("click", fermerVerticale);
    head.appendChild(retour);
    vue.appendChild(head);
    vue.appendChild(el("p", "lead small", v.sousTitre + "."));

    var avert = el("div", "notice small");
    avert.appendChild(el("strong", null, "Démonstration. "));
    avert.appendChild(document.createTextNode(window.OFFRES_KB.avertissement));
    vue.appendChild(avert);

    // La grille standardisee : une ligne par critere, une colonne par offre
    var wrap = el("div", "table-wrap"), tab = el("table");
    tab.id = "vert-table";
    var thead = el("thead"), tr0 = el("tr");
    tr0.appendChild(el("th", null, ""));
    v.offres.forEach(function (o, i) {
      var th = el("th", "num vert-col");
      th.appendChild(el("div", null, o));
      th.appendChild(el("div", "vert-pos", v.positionnement[i]));
      tr0.appendChild(th);
    });
    thead.appendChild(tr0); tab.appendChild(thead);
    var tb = el("tbody");
    v.criteres.forEach(function (c) {
      var tr = el("tr");
      tr.appendChild(el("td", null, c.nom));
      c.valeurs.forEach(function (x) { tr.appendChild(el("td", "num", x)); });
      tb.appendChild(tr);
    });
    tab.appendChild(tb); wrap.appendChild(tab);
    vue.appendChild(wrap);

    if (v.fiche) {
      var f = window.KB.fiches.filter(function (x) { return x.id === v.fiche; })[0];
      if (f) {
        var cf = el("div", "chips");
        var bf = el("button", "chip", "Ouvrir la fiche : " + f.titre);
        bf.addEventListener("click", function () { ouvrir("fiches", true); montrerFiche(f.id); });
        cf.appendChild(bf);
        vue.appendChild(cf);
      }
    }

    // Un questionnaire guide, pas un chat : etape numerotee, question unique
    // a l'ecran, reponses precedentes rappelees. L'application ne montre qu'une
    // seule fenetre de conversation, celle de l'assistant.
    var card = el("div", "card etapes");
    card.appendChild(el("h3", null, "Affiner selon votre situation"));
    var zone = el("div");
    zone.id = "vert-etapes";
    card.appendChild(zone);
    vue.appendChild(card);
    demarrerAffinage(v, zone);
    vue.scrollIntoView({ behavior: doux(), block: "start" });
  }

  function demarrerAffinage(v, zone) {
    var scores = v.offres.map(function () { return 0; });
    var raisons = [], reponses = [];
    var etape = 0;

    poser();

    function rappel() {
      if (!reponses.length) return null;
      var d = el("div", "etapes-rappel");
      reponses.forEach(function (r, i) {
        var l = el("div", "etapes-rl");
        l.appendChild(el("span", "etapes-rq", r.question));
        l.appendChild(el("span", "etapes-ra", r.label));
        var b = el("button", "etapes-refaire", "modifier");
        b.addEventListener("click", function () { revenir(i); });
        l.appendChild(b);
        d.appendChild(l);
      });
      return d;
    }

    // Revenir sur une reponse : on rejoue proprement les precedentes plutot
    // que de defaire des points a la main.
    function revenir(i) {
      var gardees = reponses.slice(0, i);
      scores = v.offres.map(function () { return 0; });
      raisons = []; reponses = [];
      gardees.forEach(function (r) {
        r.points.forEach(function (p, k) { scores[k] += p; });
        raisons.push(r.raison);
        reponses.push(r);
      });
      etape = i;
      $$("#vert-table td.col-gagnante").forEach(function (c) { c.classList.remove("col-gagnante"); });
      poser();
    }

    function poser() {
      zone.innerHTML = "";
      var r = rappel();
      if (r) zone.appendChild(r);
      if (etape >= v.questions.length) { conclure(); return; }
      var q = v.questions[etape];
      var t = el("div", "etapes-tete");
      t.appendChild(el("span", "etapes-num", "Question " + (etape + 1) + " sur " + v.questions.length));
      var jauge = el("span", "etapes-jauge");
      var rempli = el("i");
      rempli.style.width = Math.round(100 * etape / v.questions.length) + "%";
      jauge.appendChild(rempli);
      t.appendChild(jauge);
      zone.appendChild(t);
      zone.appendChild(el("p", "etapes-q", q.question));
      var c = el("div", "chips");
      q.options.forEach(function (o) {
        var b = el("button", "chip", o.label);
        b.addEventListener("click", function () {
          o.points.forEach(function (p, i) { scores[i] += p; });
          raisons.push(o.raison);
          reponses.push({ question: q.question, label: o.label, points: o.points, raison: o.raison });
          etape++;
          poser();
        });
        c.appendChild(b);
      });
      zone.appendChild(c);
    }

    function conclure() {
      var max = Math.max.apply(null, scores);
      var classement = v.offres.map(function (o, i) { return { nom: o, score: scores[i], i: i }; })
        .sort(function (a, b) { return b.score - a.score; });
      var m = el("div", "etapes-fin");
      zone.appendChild(m);
      m.appendChild(el("h4", null, "Pour votre situation, voici le classement"));
      var cl = el("div", "classement");
      classement.forEach(function (x, rang) {
        var ligne = el("div", "cl-ligne" + (rang === 0 ? " gagnant" : ""));
        ligne.appendChild(el("span", "cl-rang", "#" + (rang + 1)));
        ligne.appendChild(el("span", "cl-nom", x.nom + " · " + v.positionnement[x.i]));
        var barre = el("span", "cl-barre");
        var rempli = el("i");
        rempli.style.width = Math.round(100 * x.score / Math.max(1, max)) + "%";
        barre.appendChild(rempli);
        ligne.appendChild(barre);
        cl.appendChild(ligne);
      });
      m.appendChild(cl);
      m.appendChild(el("p", "vsuite", "Pourquoi : " + raisons.join(" ; ") + "."));
      // La colonne gagnante se surligne dans la grille au-dessus
      var iGagnant = classement[0].i;
      $$("#vert-table tr").forEach(function (tr) {
        var cell = tr.children[iGagnant + 1];
        if (cell) cell.classList.add("col-gagnante");
      });
      m.appendChild(el("p", "vsuite",
        "Rappel : offres fictives de démonstration. La méthode, elle, est la bonne : posez ces " +
        "mêmes questions aux offres réelles, grilles datées en main."));
      var c = el("div", "chips");
      var r = el("button", "chip", "Recommencer");
      r.addEventListener("click", function () { ouvrirVerticale(v); });
      c.appendChild(r);
      var autres = el("button", "chip", "← Toutes les comparaisons");
      autres.addEventListener("click", fermerVerticale);
      c.appendChild(autres);
      m.appendChild(c);
    }
  }

  // ---------- Comparateur de contrats ----------

  var STATUTS_CONTRAT = {
    covered: { t: "payé", c: "ok" },
    covered_with_conditions: { t: "payé (conditions)", c: "cond" },
    sub_limited: { t: "payé (plafond réduit)", c: "cond" },
    not_covered: { t: "non couvert", c: "ko" },
    excluded: { t: "exclu", c: "ko" },
    not_found: { t: "non trouvé", c: "nf" }
  };

  function normaliserCtr(s) {
    return String(s || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  function motsCtr(s) {
    var vides = ["le","la","les","un","une","des","de","du","au","aux","et","ou","a","en","pour",
      "dans","sur","par","avec","est","mon","ma","mes","je","suis","il","que","qui","quel","quelle",
      "couvert","couverte","assurance","contrat"];
    return normaliserCtr(s).split(" ").filter(function (m) {
      return m.length > 2 && vides.indexOf(m) === -1;
    });
  }

  function chercherScenario(q) {
    if (!window.CONTRATS_KB) return null;
    var termes = motsCtr(q);
    if (!termes.length) return null;
    var best = null, bestScore = 0;
    window.CONTRATS_KB.scenarios.forEach(function (sc) {
      var hay = normaliserCtr(sc.groupe + " " + sc.titre + " " + sc.question);
      var s = 0;
      termes.forEach(function (t) { if (hay.indexOf(t) !== -1) s += 1; });
      if (s > bestScore) { bestScore = s; best = sc; }
    });
    return bestScore >= 2 || (bestScore >= 1 && termes.length === 1) ? best : null;
  }

  // Journal de commandes, pas une conversation. L'application n'a qu'un seul
  // chatbot, l'assistant. Ici on ecrit une demande, on lit ce qu'elle a change :
  // deux registres visuels distincts, aucune bulle, aucun tour de parole.
  function bulleCtr(texte, qui) {
    var log = $("#ctr-journal");
    if (!log) return null;
    var m = el("div", "jr " + (qui === "me" ? "jr-cmd" : "jr-res"));
    if (texte) m.appendChild(document.createTextNode(texte));
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }

  function carteVerdict(nom, v) {
    var st = STATUTS_CONTRAT[v.statut] || { t: v.statut || "?", c: "nf" };
    var d = el("div", "vcard " + st.c);
    var h = el("div", "vhead");
    h.appendChild(el("strong", null, nom));
    h.appendChild(el("span", "vstatut " + st.c, st.t));
    d.appendChild(h);
    if (v.cle) d.appendChild(el("p", "vcle", v.cle));
    if (v.plafond) d.appendChild(el("p", "vinfo", "Plafond : " + v.plafond));
    if (v.franchise) d.appendChild(el("p", "vinfo", "Franchise : " + v.franchise));
    if (v.citation) {
      var det = el("details");
      det.appendChild(el("summary", null,
        "Clause citée" + (v.page ? " (p. " + v.page + ")" : "") +
        (v.verifiee ? " · retrouvée dans le PDF" : " · à revérifier")));
      det.appendChild(el("blockquote", "vcitation", "« " + v.citation + " »"));
      d.appendChild(det);
    }
    return d;
  }

  // ---------- Tableau sur mesure ----------
  //
  // Le chat du comparateur ne repond pas a cote du tableau : il le construit.
  // Une demande devient une operation sur l'affichage (ajouter une ligne,
  // restreindre les colonnes, trier, vider), et la comparaison se redessine.
  // Tout se calcule en local sur les deux bases du dossier : les 13 sinistres
  // de contrats_kb.js, avec statut, plafond, franchise et clause citee, et les
  // 17 garanties de mrh_kb.js, avec le nombre de mentions et la premiere page.
  // Aucun chiffre n'est invente : ce qui n'est pas dans les documents analyses
  // est affiche comme absent, pas comme non couvert.

  var STORAGE_SM = "luxguide.surmesure.v1";
  var surMesure = { lignes: [], colonnes: null };
  var catalogueCache = null;

  function tousAssureurs() {
    return (window.CONTRATS_KB && window.CONTRATS_KB.assureurs) ||
      (window.MRH_KB && window.MRH_KB.assureurs) || [];
  }

  function colonnesSM() {
    var t = tousAssureurs();
    if (!surMesure.colonnes || !surMesure.colonnes.length) return t.slice();
    return t.filter(function (a) { return surMesure.colonnes.indexOf(a) !== -1; });
  }

  // Catalogue des criteres reconnaissables : les garanties de la matrice,
  // les sinistres analyses, et les biens de l'onglet Ma situation.
  function catalogueSM() {
    if (catalogueCache) return catalogueCache;
    var out = [];
    (window.MRH_KB ? window.MRH_KB.criteres : []).forEach(function (c) {
      out.push({ type: "garantie", id: "g:" + c.id, ref: c.id, label: c.label, mots: c.label });
    });
    (window.CONTRATS_KB ? window.CONTRATS_KB.scenarios : []).forEach(function (sc) {
      out.push({
        type: "sinistre", id: "s:" + sc.groupe + "|" + sc.titre,
        label: sc.groupe + " : " + sc.titre.toLowerCase(),
        mots: sc.groupe + " " + sc.titre + " " + sc.question, sc: sc
      });
    });
    catalogueCache = out;
    return out;
  }

  function entreeSM(id) {
    return catalogueSM().filter(function (e) { return e.id === id; })[0] || null;
  }

  // Decoupe une demande en morceaux comparables : « le vol et les degats des
  // eaux » donne deux criteres, pas un seul melange.
  function fragmenterSM(q) {
    return String(q || "")
      .split(/\s+(?:et|puis|ainsi que|avec)\s+|[,;]|\bet\/ou\b/i)
      .map(function (f) { return f.trim(); })
      .filter(function (f) { return f.length > 2; });
  }

  function trouverCritere(fragment) {
    var termes = motsCtr(fragment);
    if (!termes.length) return null;
    var best = null, bestScore = 0;
    catalogueSM().forEach(function (e) {
      var hay = normaliserCtr(e.mots), s = 0;
      termes.forEach(function (t) {
        if (hay.indexOf(t) !== -1) s += (t.length > 5 ? 1.4 : 1);
      });
      // Un critere court et precis l'emporte sur un scenario qui contient tout
      if (e.type === "garantie") s *= 1.15;
      if (s > bestScore) { bestScore = s; best = e; }
    });
    return bestScore >= 1.15 ? best : null;
  }

  // Critere absent de la grille : on cherche le mot dans les clauses citees,
  // par contrat. On rapporte ce qu'on trouve, et rien de plus.
  function chercherLibre(terme) {
    var t = normaliserCtr(terme);
    var res = {};
    tousAssureurs().forEach(function (a) { res[a] = { occ: 0, page: null }; });
    (window.CONTRATS_KB ? window.CONTRATS_KB.scenarios : []).forEach(function (sc) {
      tousAssureurs().forEach(function (a) {
        var v = sc.verdicts[a];
        if (!v) return;
        var hay = normaliserCtr((v.cle || "") + " " + (v.citation || ""));
        var n = 0, i = hay.indexOf(t);
        while (t && i !== -1) { n++; i = hay.indexOf(t, i + t.length); }
        if (n) {
          res[a].occ += n;
          if (res[a].page === null && v.page) res[a].page = v.page;
        }
      });
    });
    return res;
  }

  function ajouterLigneSM(entree, silencieux) {
    if (!entree) return false;
    if (surMesure.lignes.filter(function (l) { return l.id === entree.id; }).length) return false;
    surMesure.lignes.push({ id: entree.id, type: entree.type, label: entree.label,
      terme: entree.terme || null, poids: 1 });
    sauverSM();
    if (!silencieux) rendreSurMesure();
    return true;
  }

  function retirerLigneSM(id) {
    surMesure.lignes = surMesure.lignes.filter(function (l) { return l.id !== id; });
    sauverSM();
    rendreSurMesure();
  }

  function sauverSM() {
    try { localStorage.setItem(STORAGE_SM, JSON.stringify(surMesure)); } catch (e) { /* prive */ }
  }

  function chargerSM() {
    try {
      var d = JSON.parse(localStorage.getItem(STORAGE_SM) || "null");
      if (d && d.lignes) surMesure = { lignes: d.lignes, colonnes: d.colonnes || null };
    } catch (e) { /* rien */ }
  }

  // Score d'un contrat sur les lignes de sinistres retenues : moyenne ponderee
  // des statuts, avec la meme table de scores que l'onglet Ma situation.
  function scoresSM() {
    var K = window.MRH_KB, out = {};
    colonnesSM().forEach(function (a) {
      var somme = 0, poids = 0;
      surMesure.lignes.forEach(function (l) {
        if (l.type !== "sinistre") return;
        var e = entreeSM(l.id);
        if (!e || !e.sc) return;
        var v = e.sc.verdicts[a];
        var s = v ? K.scores[v.statut] : null;
        if (s === null || s === undefined) return;
        somme += s * (l.poids || 1);
        poids += (l.poids || 1);
      });
      out[a] = poids ? { valeur: somme / poids, base: poids } : null;
    });
    return out;
  }

  function celluleSinistre(sc, a) {
    var v = sc.verdicts[a];
    var st = STATUTS_CONTRAT[v ? v.statut : "not_found"] || { t: "non trouvé", c: "nf" };
    var td = el("td", "sm-cell");
    td.appendChild(el("span", "vstatut " + st.c, st.t));
    if (v && v.plafond) td.appendChild(el("span", "sm-info", "Plafond : " + v.plafond));
    if (v && v.franchise) td.appendChild(el("span", "sm-info", "Franchise : " + v.franchise));
    if (v && v.citation) {
      var det = el("details", "sm-det");
      // La citation a-t-elle ete retrouvee telle quelle dans le PDF ? Sur les
      // 52 verdicts, 18 seulement le sont. Le dire cellule par cellule evite
      // de donner le meme poids a une clause verifiee et a une clause reprise.
      det.appendChild(el("summary", "sm-sum-" + (v.verifiee ? "ok" : "arev"),
        "Clause" + (v.page ? " p. " + v.page : "") + (v.verifiee ? " ✓" : " ·")));
      det.appendChild(el("blockquote", "vcitation", "« " + v.citation + " »"));
      det.appendChild(el("p", "sm-verif", v.verifiee
        ? "Citation retrouvée telle quelle dans le document."
        : "Citation non revérifiée dans le document : à confronter au PDF avant de s'en servir."));
      td.appendChild(det);
    }
    return td;
  }

  function celluleGarantie(ref, a) {
    var cell = ((window.MRH_KB.cellules || {})[a] || {})[ref] || { hits: 0 };
    var td = el("td", "sm-cell " + (cell.hits ? "cell-ok" : "cell-nf"));
    if (!cell.hits) td.appendChild(el("span", "sm-info", "absent du document"));
    else {
      td.appendChild(el("span", "mat-hits", cell.hits + (cell.hits > 1 ? " mentions" : " mention")));
      if (cell.first_page) td.appendChild(el("span", "mat-page", "dès la p. " + cell.first_page));
    }
    return td;
  }

  function celluleLibre(res, a) {
    var r = res[a] || { occ: 0, page: null };
    var td = el("td", "sm-cell " + (r.occ ? "cell-ok" : "cell-nf"));
    if (!r.occ) td.appendChild(el("span", "sm-info", "rien dans les clauses lues"));
    else {
      td.appendChild(el("span", "mat-hits", r.occ + (r.occ > 1 ? " occurrences" : " occurrence")));
      if (r.page) td.appendChild(el("span", "mat-page", "d'abord p. " + r.page));
    }
    return td;
  }

  function rendreSurMesure() {
    var z = $("#ctr-tableau");
    if (!z) return;
    z.innerHTML = "";
    var cols = colonnesSM();

    z.appendChild(barreOutilsSM());

    if (!surMesure.lignes.length) {
      var vide = el("div", "card sm-vide");
      vide.appendChild(el("p", null,
        "Le tableau est vide. Demandez une garantie dans le chat ci-dessus, ou choisissez " +
        "ci-dessous les lignes à comparer."));
      z.appendChild(vide);
      z.appendChild(choixCriteresSM());
      return;
    }

    var wrap = el("div", "table-wrap"), tab = el("table", "mrh-table sm-table");
    var thead = el("thead"), tr0 = el("tr");
    tr0.appendChild(el("th", null, "Ligne comparée"));
    cols.forEach(function (a) {
      var th = el("th", "num");
      th.appendChild(el("div", null, a));
      // L'edition du document est une information de comparaison, pas un detail :
      // une edition 2017 et une edition 2023 ne decrivent pas le meme marche.
      var src = (window.MRH_KB.sources || []).filter(function (s) { return s.nom === a; })[0];
      if (src) {
        th.appendChild(el("div", "sm-edition",
          src.edition ? "édition " + src.edition : "édition non datée"));
      }
      tr0.appendChild(th);
    });
    tr0.appendChild(el("th", "sm-x", ""));
    thead.appendChild(tr0); tab.appendChild(thead);

    var tb = el("tbody");
    surMesure.lignes.forEach(function (l) {
      var tr = el("tr");
      var tdl = el("td", "sm-lib");
      tdl.appendChild(el("strong", null, l.label));
      tdl.appendChild(el("span", "sm-type",
        l.type === "sinistre" ? "cas réel, clause citée" :
        l.type === "garantie" ? "présence dans le document" : "recherche libre dans les clauses"));
      if (l.type === "sinistre") {
        var sel = el("select", "sm-poids");
        [[1, "importance normale"], [2, "important"], [3, "décisif"]].forEach(function (o) {
          var op = el("option", null, o[1]);
          op.value = String(o[0]);
          if ((l.poids || 1) === o[0]) op.selected = true;
          sel.appendChild(op);
        });
        sel.addEventListener("change", function () {
          l.poids = parseInt(sel.value, 10) || 1;
          sauverSM(); rendreSurMesure();
        });
        tdl.appendChild(sel);
      }
      tr.appendChild(tdl);

      var e = entreeSM(l.id);
      var libre = l.type === "libre" ? chercherLibre(l.terme || l.label) : null;
      cols.forEach(function (a) {
        if (l.type === "sinistre" && e && e.sc) tr.appendChild(celluleSinistre(e.sc, a));
        else if (l.type === "garantie" && e) tr.appendChild(celluleGarantie(e.ref, a));
        else tr.appendChild(celluleLibre(libre || {}, a));
      });

      var tdx = el("td", "sm-x");
      var bx = el("button", "sm-retirer", "×");
      bx.title = "Retirer cette ligne";
      bx.setAttribute("aria-label", "Retirer la ligne " + l.label);
      bx.addEventListener("click", function () { retirerLigneSM(l.id); });
      tdx.appendChild(bx);
      tr.appendChild(tdx);
      tb.appendChild(tr);
    });

    // Ligne de score, uniquement sur les cas reels : la matrice de presence
    // ne dit pas si un sinistre est paye, elle ne peut pas entrer dans un score.
    var sc = scoresSM();
    var avecScore = colonnesSM().filter(function (a) { return sc[a]; }).length;
    if (avecScore) {
      var trs = el("tr", "sm-score");
      var t0 = el("td", "sm-lib");
      t0.appendChild(el("strong", null, "Score sur les cas retenus"));
      t0.appendChild(el("span", "sm-type", "moyenne pondérée des statuts, hors lignes documentaires"));
      trs.appendChild(t0);
      var meilleur = 0;
      cols.forEach(function (a) { if (sc[a] && sc[a].valeur > meilleur) meilleur = sc[a].valeur; });
      cols.forEach(function (a) {
        var td = el("td", "num sm-cell");
        if (!sc[a]) td.appendChild(el("span", "sm-info", "pas de cas noté"));
        else {
          var pct = Math.round(sc[a].valeur * 100);
          // On ne distingue un meilleur contrat que s'il y a vraiment un ecart :
          // quand les quatre sont a zero, aucun ne gagne.
          var gagne = meilleur > 0 && sc[a].valeur >= meilleur - 0.001;
          var b = el("strong", "sm-pct" + (gagne ? " sm-top" : ""), pct + " %");
          td.appendChild(b);
        }
        trs.appendChild(td);
      });
      trs.appendChild(el("td", "sm-x", ""));
      tb.appendChild(trs);
    }

    tab.appendChild(tb); wrap.appendChild(tab); z.appendChild(wrap);
    // Sur un ecran etroit, le tableau defile dans son cadre : il faut le dire.
    z.appendChild(el("p", "hint sm-glisser",
      "Faites glisser le tableau vers la gauche pour voir les autres contrats."));
    z.appendChild(el("p", "hint",
      "Les statuts viennent de la lecture des conditions générales, chaque cellule porte sa clause " +
      "et sa page. « Absent » veut dire que le mot ne figure pas dans le document analysé, ce qui " +
      "n'est pas la même chose qu'un refus de prise en charge : c'est une question à poser par écrit."));
    z.appendChild(reservesSM(cols));
    z.appendChild(choixCriteresSM());
  }

  // Les deux reserves qui limitent vraiment la lecture du tableau, comptees sur
  // les lignes affichees plutot qu'annoncees en general.
  function reservesSM(cols) {
    var d = el("div", "notice small sm-reserves");
    d.appendChild(el("strong", null, "Ce que ce tableau ne dit pas. "));

    var annees = [];
    cols.forEach(function (a) {
      var s = (window.MRH_KB.sources || []).filter(function (x) { return x.nom === a; })[0];
      var an = s && s.edition ? parseInt(String(s.edition).slice(-4), 10) : null;
      if (an) annees.push(an);
    });
    var nonDatees = cols.length - annees.length;
    if (annees.length > 1) {
      var mini = Math.min.apply(null, annees), maxi = Math.max.apply(null, annees);
      if (maxi > mini) {
        d.appendChild(document.createTextNode(
          "Les documents comparés ne sont pas de la même année : " + mini + " pour le plus " +
          "ancien, " + maxi + " pour le plus récent" +
          (nonDatees ? ", et " + nonDatees + (nonDatees > 1 ? " non datés" : " non daté") : "") +
          ". Un écart de " + (maxi - mini) + " ans peut venir d'une évolution du produit autant " +
          "que d'une différence entre assureurs. "));
      }
    }

    // Part des citations effectivement retrouvees dans les PDF, sur les seules
    // lignes de sinistres affichees.
    var tot = 0, ok = 0;
    surMesure.lignes.forEach(function (l) {
      if (l.type !== "sinistre") return;
      var e = entreeSM(l.id);
      if (!e || !e.sc) return;
      cols.forEach(function (a) {
        var v = e.sc.verdicts[a];
        if (!v || !v.citation) return;
        tot++;
        if (v.verifiee) ok++;
      });
    });
    if (tot) {
      d.appendChild(document.createTextNode(
        ok + " des " + tot + " clauses affichées ont été retrouvées telles quelles dans le " +
        "document source. Les autres sont marquées d'un point et restent à confronter au PDF " +
        "avant de fonder une décision dessus. "));
    }
    d.appendChild(document.createTextNode(
      "Aucun prix n'entre dans cette comparaison : à garanties égales, la prime peut inverser le choix."));
    return d;
  }

  function barreOutilsSM() {
    var d = el("div", "sm-barre");
    var g = el("div", "sm-cols");
    g.appendChild(el("span", "sm-cols-t", "Contrats affichés"));
    tousAssureurs().forEach(function (a) {
      var actif = colonnesSM().indexOf(a) !== -1;
      var b = el("button", "chip" + (actif ? " actif" : ""), a);
      b.setAttribute("aria-pressed", String(actif));
      b.addEventListener("click", function () {
        var cur = colonnesSM();
        var suite = actif ? cur.filter(function (x) { return x !== a; }) : cur.concat([a]);
        if (!suite.length) return;
        surMesure.colonnes = suite.length === tousAssureurs().length ? null : suite;
        sauverSM(); rendreSurMesure();
      });
      g.appendChild(b);
    });
    d.appendChild(g);

    var act = el("div", "sm-actions");
    if (surMesure.lignes.length) {
      var bc = el("button", "chip", "Copier le tableau");
      bc.addEventListener("click", function () { copierSM(bc); });
      act.appendChild(bc);
      var bt = el("button", "chip", "Trier par divergence");
      bt.addEventListener("click", function () { trierDivergence(); });
      act.appendChild(bt);
      var bv = el("button", "chip", "Vider");
      bv.addEventListener("click", function () {
        surMesure.lignes = []; sauverSM(); rendreSurMesure();
        bulleCtr("Tableau vidé. Dites-moi ce que vous voulez comparer.", "bot");
      });
      act.appendChild(bv);
    }
    d.appendChild(act);
    return d;
  }

  // Les lignes ou les contrats repondent le plus differemment remontent :
  // c'est la que le choix se joue.
  function trierDivergence() {
    var cols = colonnesSM();
    surMesure.lignes.sort(function (x, y) { return div(y) - div(x); });
    sauverSM(); rendreSurMesure();
    bulleCtr("Trié : les lignes où les contrats divergent le plus sont en haut. " +
      "C'est là que le choix se joue, le reste est commun à tous.", "bot");

    function div(l) {
      var e = entreeSM(l.id);
      if (l.type === "sinistre" && e && e.sc) {
        var vus = {};
        cols.forEach(function (a) {
          var v = e.sc.verdicts[a];
          vus[v ? v.statut : "not_found"] = 1;
        });
        return Object.keys(vus).length * 10;
      }
      if (l.type === "garantie" && e) {
        var pres = 0;
        cols.forEach(function (a) {
          if (((window.MRH_KB.cellules[a] || {})[e.ref] || {}).hits) pres++;
        });
        return pres && pres < cols.length ? 15 : 5;
      }
      return 1;
    }
  }

  function copierSM(bouton) {
    var cols = colonnesSM(), lignes = [];
    lignes.push("| Ligne comparée | " + cols.join(" | ") + " |");
    lignes.push("| --- |" + cols.map(function () { return " --- |"; }).join(""));
    surMesure.lignes.forEach(function (l) {
      var e = entreeSM(l.id);
      var libre = l.type === "libre" ? chercherLibre(l.terme || l.label) : null;
      var cases = cols.map(function (a) {
        if (l.type === "sinistre" && e && e.sc) {
          var v = e.sc.verdicts[a];
          var st = STATUTS_CONTRAT[v ? v.statut : "not_found"];
          return (st ? st.t : "?") + (v && v.plafond ? " (" + v.plafond + ")" : "");
        }
        if (l.type === "garantie" && e) {
          var c = ((window.MRH_KB.cellules[a] || {})[e.ref] || {});
          return c.hits ? c.hits + " mentions, p. " + (c.first_page || "?") : "absent";
        }
        var r = (libre || {})[a] || { occ: 0 };
        return r.occ ? r.occ + " occurrences" : "rien trouvé";
      });
      lignes.push("| " + l.label + " | " + cases.join(" | ") + " |");
    });
    var txt = lignes.join("\n") + "\n\nAssureurs anonymisés, lecture de conditions générales " +
      "publiques du marché luxembourgeois. Comparaison indicative, à confirmer par écrit.";
    var fini = function () {
      var av = bouton.textContent;
      bouton.textContent = "Copié";
      setTimeout(function () { bouton.textContent = av; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(fini, function () { fini(); });
    } else fini();
  }

  function choixCriteresSM() {
    var det = el("details", "sm-choix");
    det.appendChild(el("summary", null, "Choisir les lignes à la main"));
    var corps = el("div", "sm-choix-corps");
    [["Garanties du document", "garantie"], ["Sinistres analysés", "sinistre"]].forEach(function (bloc) {
      corps.appendChild(el("h4", null, bloc[0]));
      var c = el("div", "chips");
      catalogueSM().filter(function (e) { return e.type === bloc[1]; }).forEach(function (e) {
        var pris = surMesure.lignes.filter(function (l) { return l.id === e.id; }).length > 0;
        var b = el("button", "chip" + (pris ? " actif" : ""), e.label);
        b.setAttribute("aria-pressed", String(pris));
        b.addEventListener("click", function () {
          if (pris) retirerLigneSM(e.id); else ajouterLigneSM(e);
        });
        c.appendChild(b);
      });
      corps.appendChild(c);
    });
    det.appendChild(corps);
    return det;
  }

  // ---------- Le chat qui pilote ----------

  // Passage de relais depuis l'assistant general : on ouvre le tableau sur
  // mesure et on lui donne la question, sans repeter la reponse deja lue.
  function passerAuComparateur(q) {
    ouvrirSurMesure();
    setTimeout(function () {
      repondreContrat(q);
      var z = $("#ctr-tableau");
      if (z) z.scrollIntoView({ behavior: doux(), block: "start" });
    }, 220);
  }

  function ouvrirSurMesure() {
    // Le comparateur s'ouvre desormais sur le choix : on deplie la comparaison
    // habitation avant d'aller a son onglet, sinon on ecrit dans un bloc cache.
    ouvrirMrh();
    var onglet = $$("#mrh-tabs button").filter(function (x) { return x.dataset.mrh === "surmesure"; })[0];
    if (onglet) onglet.click();
  }

  function chipsCtr(items) {
    var c = el("div", "chips");
    items.forEach(function (it) {
      var b = el("button", "chip", it.label);
      b.addEventListener("click", it.action);
      c.appendChild(b);
    });
    return c;
  }

  // Une commande s'applique tout de suite. Pas de temps de reflexion simule :
  // ce serait mimer une conversation alors que le calcul est instantane.
  function repondreContrat(q) {
    bulleCtr(q, "me");
    piloterComparateur(q);
  }

  // Une demande, une action sur le tableau. On dit toujours ce qu'on a fait
  // et sur quoi on s'est appuye.
  function piloterComparateur(q) {
    var n = normaliserCtr(q);

    if (/\b(vide|vider|efface|effacer|remets? a zero|reinitialise|recommence)\b/.test(n)) {
      surMesure.lignes = []; surMesure.colonnes = null; sauverSM(); rendreSurMesure();
      bulleCtr("Tableau remis à zéro, les quatre contrats sont de nouveau affichés.", "bot");
      return;
    }

    // Restreindre les colonnes : « seulement l'assureur A et l'assureur C »
    var vises = [];
    var re = /(?:assureur|contrat)\s+([abcd])\b/gi, m;
    while ((m = re.exec(q)) !== null) {
      var nom = "Assureur " + m[1].toUpperCase();
      if (tousAssureurs().indexOf(nom) !== -1 && vises.indexOf(nom) === -1) vises.push(nom);
    }
    if (/\b(tous les (contrats|assureurs)|les quatre)\b/.test(n)) {
      surMesure.colonnes = null;
      sauverSM();
      rendreSurMesure();
      bulleCtr("Les quatre contrats sont affichés.", "bot");
      // Sauf si la phrase demande aussi une garantie, la commande s'arrete la.
      if (!fragmenterSM(q).filter(function (f) { return trouverCritere(f); }).length) return;
    } else if (vises.length) {
      surMesure.colonnes = vises.length === tousAssureurs().length ? null : vises;
      sauverSM();
    }

    // Retirer une ligne
    if (/\b(enleve|enlever|retire|retirer|supprime|supprimer|sans)\b/.test(n)) {
      var cible = trouverCritere(q);
      if (cible && surMesure.lignes.filter(function (l) { return l.id === cible.id; }).length) {
        retirerLigneSM(cible.id);
        bulleCtr("Ligne retirée : " + cible.label + ".", "bot");
        return;
      }
    }

    if (/\b(trie|trier|classe|classer|ordonne)\b/.test(n) && surMesure.lignes.length) {
      trierDivergence();
      return;
    }

    // Ajout de criteres : chaque morceau de la phrase devient une ligne
    var frags = fragmenterSM(q), ajoutes = [], inconnus = [];
    frags.forEach(function (f) {
      var e = trouverCritere(f);
      if (e) { if (ajouterLigneSM(e, true)) ajoutes.push(e); }
      else inconnus.push(f);
    });
    // Une phrase entiere qui ne se decoupe pas peut quand meme viser un critere
    if (!ajoutes.length && frags.length > 1) {
      var glob = trouverCritere(q);
      if (glob && ajouterLigneSM(glob, true)) { ajoutes.push(glob); inconnus = []; }
    }

    if (ajoutes.length) {
      sauverSM();
      rendreSurMesure();
      ouvrirSurMesure();
      var noms = ajoutes.map(function (e) { return e.label; });
      var msg = bulleCtr(
        (ajoutes.length === 1 ? "Ligne ajoutée au tableau : " : "Lignes ajoutées au tableau : ") +
        noms.join(", ") + ". " +
        (colonnesSM().length < tousAssureurs().length
          ? "Affichage restreint à " + colonnesSM().join(" et ") + ". " : "") +
        "Le tableau est juste en dessous.", "bot");
      // Le detail complet des verdicts reste disponible pour les cas reels
      var sc0 = ajoutes.filter(function (e) { return e.type === "sinistre"; })[0];
      if (msg && sc0) {
        var grille = el("div", "vgrid");
        colonnesSM().forEach(function (a) {
          if (sc0.sc.verdicts[a]) grille.appendChild(carteVerdict(a, sc0.sc.verdicts[a]));
        });
        var det = el("details", "sm-det");
        det.appendChild(el("summary", null, "Voir le détail des clauses pour « " + sc0.label + " »"));
        det.appendChild(grille);
        msg.appendChild(det);
      }
      if (msg) {
        msg.appendChild(chipsCtr([
          { label: "Trier par divergence", action: trierDivergence },
          { label: "Voir le tableau", action: function () {
            ouvrirSurMesure();
            var z = $("#ctr-tableau");
            if (z) z.scrollIntoView({ behavior: doux(), block: "start" });
          } }
        ]));
      }
      if (inconnus.length) chercherCritereLibre(inconnus.join(" "));
      var log0 = $("#ctr-journal");
      if (log0) log0.scrollTop = log0.scrollHeight;
      return;
    }

    if (vises.length) {
      rendreSurMesure();
      bulleCtr("Affichage restreint à " + vises.join(" et ") + ".", "bot");
      return;
    }

    chercherCritereLibre(q);
  }

  // Rien dans la grille ne correspond : on cherche le mot dans les clauses
  // citees et on rapporte le resultat tel quel, y compris quand il est vide.
  // Mots de commande : ils disent quoi faire, ils ne designent pas une
  // garantie. Sans ce filtre, « ajoute un critere sur la plainte » ferait
  // chercher le mot « critere » dans les contrats.
  var MOTS_COMMANDE = ["ajoute", "ajouter", "montre", "montrer", "affiche", "afficher",
    "compare", "comparer", "critere", "criteres", "ligne", "lignes", "tableau", "colonne",
    "colonnes", "garantie", "garanties", "assureur", "assureurs", "contrats", "seulement",
    "aussi", "encore", "peux", "peut", "faire", "voir", "savoir", "dire", "sinistre", "cas",
    "tous", "toutes", "tout", "quatre", "plus", "moins", "bien", "quand", "comment",
    "pourquoi", "chez", "meme", "quelque", "quelques", "vraiment", "juste"];

  function chercherCritereLibre(q) {
    var termes = motsCtr(q)
      .filter(function (t) { return t.length >= 4 && MOTS_COMMANDE.indexOf(t) === -1; })
      .sort(function (a, b) { return b.length - a.length; });
    // On retient le premier mot qui apparait vraiment dans les clauses lues.
    // Les autres sont dits absents, sans en tirer de conclusion.
    var terme = null, absents = [];
    termes.forEach(function (t) {
      var essai = chercherLibre(t);
      var vu = tousAssureurs().filter(function (a) { return essai[a].occ > 0; }).length;
      if (vu && !terme) terme = t;
      else if (!vu) absents.push(t);
    });
    if (!terme && !absents.length) {
      bulleCtr("Je n'ai pas saisi la garantie visée. Dites par exemple : " +
        "« compare le bris de glace et le vol », ou choisissez une ligne sous le tableau.", "bot");
      return;
    }
    if (!terme) {
      var mot = absents[0];
      var msg0 = bulleCtr("Le mot « " + mot + " » n'apparaît dans aucune des clauses lues pour " +
        "les treize sinistres analysés. Je ne vais pas en déduire que ce n'est pas couvert : " +
        "je constate seulement que le sujet n'est pas traité dans ces extraits. C'est exactement " +
        "le genre de point à faire préciser par écrit avant de signer.", "bot");
      if (msg0) {
        msg0.appendChild(chipsCtr([{
          label: "Ajouter quand même la ligne au tableau",
          action: function () {
            ajouterLigneSM({ id: "l:" + mot, type: "libre", label: "« " + mot + " » (recherche libre)", terme: mot });
            ouvrirSurMesure();
          }
        }]));
      }
      return;
    }
    var res = chercherLibre(terme);
    var trouves = tousAssureurs().filter(function (a) { return res[a].occ > 0; });
    ajouterLigneSM({ id: "l:" + terme, type: "libre",
      label: "« " + terme + " » (recherche libre)", terme: terme });
    ouvrirSurMesure();
    bulleCtr(
      (absents.length ? "Aucune clause lue ne contient « " + absents.join(" », « ") + " ». " : "") +
      "« " + terme + " » n'est pas une garantie de la grille, je l'ai cherché dans les clauses " +
      "citées : le mot apparaît chez " + trouves.join(", ") + ". La ligne est ajoutée au tableau " +
      "avec le nombre d'occurrences et la première page. C'est un indice de présence, pas une " +
      "garantie de prise en charge.", "bot");
  }

  // ---------- Comparateur habitation : les cinq volets ----------

  var STATUTS_FR = {
    covered: "payé", covered_with_conditions: "payé sous conditions",
    sub_limited: "payé, plafond réduit", excluded: "exclu",
    not_covered: "non couvert", not_found: "non déterminé"
  };

  // Un scenario de contrats_kb.js correspond-il a une cible [groupe, titre] ?
  function scenariosCibles(cibles) {
    var out = [];
    (cibles || []).forEach(function (c) {
      var groupe = c[0], titre = c[1];
      window.CONTRATS_KB.scenarios.forEach(function (sc) {
        if (sc.groupe === groupe && (titre === null || sc.titre === titre)) out.push(sc);
      });
    });
    return out;
  }

  // Classement selon les biens coches : meme calcul que la case study,
  // moyenne des scores de protection par bien, ponderee par le poids du bien.
  function calculerReco(idsCoches) {
    var K = window.MRH_KB, assureurs = K.assureurs;
    var res = {}, lignes = [];
    assureurs.forEach(function (a) { res[a] = { fit: 0, poids: 0, lacunes: [], parBien: {} }; });

    K.biens.filter(function (b) { return idsCoches.indexOf(b.id) !== -1; }).forEach(function (bien) {
      var scen = scenariosCibles(bien.cibles);
      var ligne = { bien: bien.nom, poids: bien.poids, scores: {} };
      assureurs.forEach(function (a) {
        var vals = [];
        scen.forEach(function (sc) {
          var v = sc.verdicts[a];
          if (!v) return;
          var s = K.scores[v.statut];
          if (s !== null && s !== undefined) vals.push(s);
          if (v.statut === "excluded" || v.statut === "not_covered" || v.statut === "sub_limited") {
            res[a].lacunes.push({
              bien: bien.nom,
              sinistre: sc.groupe + " : " + sc.titre.toLowerCase(),
              statut: STATUTS_FR[v.statut] || v.statut,
              clause: v.cle || "",
              page: v.page
            });
          }
        });
        var moy = vals.length ? vals.reduce(function (x, y) { return x + y; }, 0) / vals.length : null;
        ligne.scores[a] = moy;
        res[a].parBien[bien.nom] = moy;
        if (moy !== null) { res[a].fit += moy * bien.poids; res[a].poids += bien.poids; }
      });
      lignes.push(ligne);
    });

    assureurs.forEach(function (a) {
      res[a].pct = res[a].poids ? Math.round(100 * res[a].fit / res[a].poids) : null;
    });
    return { scores: res, lignes: lignes };
  }

  function couleurScore(s) {
    if (s === null || s === undefined) return "nf";
    if (s >= 0.95) return "ok";
    if (s >= 0.8) return "cond";
    if (s >= 0.4) return "part";
    return "ko";
  }

  function biensCoches() {
    return $$("#mrh-biens input:checked").map(function (i) { return i.value; });
  }

  function rendreReco() {
    var ids = biensCoches();
    var zone = $("#mrh-classement"), zone2 = $("#mrh-couverture-profil");
    zone.innerHTML = ""; zone2.innerHTML = "";

    if (!ids.length) {
      zone.appendChild(el("p", "muted",
        "Cochez au moins une situation pour obtenir un classement."));
      return;
    }

    var r = calculerReco(ids);
    var classement = window.MRH_KB.assureurs.slice().sort(function (a, b) {
      return (r.scores[b].pct || 0) - (r.scores[a].pct || 0);
    });

    zone.appendChild(el("h3", null, "Le classement pour cette situation"));
    classement.forEach(function (nom, i) {
      var s = r.scores[nom];
      var c = el("div", "reco-carte" + (i === 0 ? " premier" : ""));
      var h = el("div", "reco-head");
      h.appendChild(el("span", "reco-rang", "#" + (i + 1)));
      h.appendChild(el("span", "reco-nom", nom));
      h.appendChild(el("span", "reco-pct " + (s.pct >= 78 ? "ok" : s.pct >= 65 ? "part" : "ko"),
        (s.pct === null ? "?" : s.pct + " %")));
      c.appendChild(h);
      var barre = el("div", "reco-barre");
      var rempli = el("i");
      rempli.style.width = (s.pct || 0) + "%";
      rempli.className = s.pct >= 78 ? "ok" : s.pct >= 65 ? "part" : "ko";
      barre.appendChild(rempli);
      c.appendChild(barre);

      if (!s.lacunes.length) {
        c.appendChild(el("p", "reco-ok", "Aucune lacune sur ce que vous avez coché."));
      } else {
        var det = el("details", "reco-lacunes");
        // Pas de « points a negocier » : des conditions generales ne se
        // negocient pas. Ce sont des lacunes, le levier est ailleurs.
        det.appendChild(el("summary", null,
          s.lacunes.length + (s.lacunes.length > 1
            ? " lacunes sur ce que vous avez coché" : " lacune sur ce que vous avez coché")));
        s.lacunes.forEach(function (g) {
          var d = el("div", "lacune");
          var t = el("p", "lacune-t");
          t.appendChild(el("strong", null, g.bien));
          t.appendChild(document.createTextNode(" · " + g.sinistre + " : "));
          t.appendChild(el("span", "lacune-s", g.statut));
          d.appendChild(t);
          if (g.clause) {
            d.appendChild(el("p", "lacune-c",
              "« " + g.clause + " »" + (g.page ? " (p. " + g.page + ")" : "")));
          }
          det.appendChild(d);
        });
        c.appendChild(det);
      }
      zone.appendChild(c);
    });

    zone.appendChild(el("p", "hint",
      "Le pourcentage mesure la part de vos besoins réellement payée par le contrat : 100 % veut " +
      "dire payé plein sur tout ce que vous avez coché, un chiffre plus bas signale des conditions, " +
      "des plafonds réduits ou des exclusions. Cocher une situation différente change le classement."));
    zone.appendChild(el("p", "hint",
      "Une lacune ne se corrige pas en discutant : les conditions générales sont un texte type, " +
      "identique pour tous les assurés du contrat. Les deux vrais leviers sont le choix d'un autre " +
      "contrat, et ce qui figure aux conditions particulières, capital déclaré, options souscrites, " +
      "extensions. Le reste consiste à faire confirmer par écrit ce que le document ne dit pas."));

    // Détail : chaque situation cochée, notée contrat par contrat
    zone2.appendChild(el("h3", null, "Le détail derrière le classement"));
    var wrap = el("div", "table-wrap"), tab = el("table", "mrh-table");
    var thead = el("thead"), tr0 = el("tr");
    tr0.appendChild(el("th", null, "Ce que vous avez coché"));
    window.MRH_KB.assureurs.forEach(function (a) { tr0.appendChild(el("th", "num", a)); });
    thead.appendChild(tr0); tab.appendChild(thead);
    var tb = el("tbody");
    r.lignes.forEach(function (l) {
      var tr = el("tr");
      tr.appendChild(el("td", null, l.bien));
      window.MRH_KB.assureurs.forEach(function (a) {
        var s = l.scores[a];
        var td = el("td", "num cell-" + couleurScore(s), s === null ? "?" : Math.round(s * 100) + " %");
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    tab.appendChild(tb); wrap.appendChild(tab); zone2.appendChild(wrap);
    zone2.appendChild(el("p", "hint",
      "100 % : payé sans réserve. 85 % : payé sous conditions. 50 % : payé mais avec un plafond " +
      "réduit. 0 % : exclu ou non couvert. « ? » : les extraits ne permettent pas de trancher, " +
      "et cela se demande par écrit à l'assureur."));
  }

  function rendreBiens() {
    var g = $("#mrh-biens");
    if (!g || g.children.length) return;
    window.MRH_KB.biens.forEach(function (b) {
      var d = el("label", "bien");
      var i = el("input");
      i.type = "checkbox"; i.value = b.id; i.checked = !!b.defaut;
      i.addEventListener("change", rendreReco);
      d.appendChild(i);
      var t = el("span");
      t.appendChild(el("span", "bien-nom", b.nom));
      t.appendChild(el("span", "bien-aide", b.aide));
      d.appendChild(t);
      g.appendChild(d);
    });
  }

  function rendreMatrice() {
    var z = $("#mrh-matrice-table");
    if (!z || z.children.length) return;
    var K = window.MRH_KB;
    var wrap = el("div", "table-wrap"), tab = el("table", "mrh-table");
    var thead = el("thead"), tr0 = el("tr");
    tr0.appendChild(el("th", null, "Garantie recherchée"));
    K.assureurs.forEach(function (a) { tr0.appendChild(el("th", "num", a)); });
    thead.appendChild(tr0); tab.appendChild(thead);
    var tb = el("tbody");
    K.criteres.forEach(function (c) {
      var tr = el("tr");
      tr.appendChild(el("td", null, c.label));
      K.assureurs.forEach(function (a) {
        var cell = (K.cellules[a] || {})[c.id] || { hits: 0 };
        var td = el("td", "num " + (cell.hits ? "cell-ok" : "cell-nf"));
        if (!cell.hits) td.textContent = "absent";
        else {
          td.appendChild(el("span", "mat-hits", cell.hits + (cell.hits > 1 ? " mentions" : " mention")));
          if (cell.first_page) td.appendChild(el("span", "mat-page", "dès la p. " + cell.first_page));
        }
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    tab.appendChild(tb); wrap.appendChild(tab); z.appendChild(wrap);

    var s = $("#mrh-sources");
    s.innerHTML = "";
    s.appendChild(el("h3", null, "Les documents analysés"));
    var ul = el("ul", "mrh-sources-liste");
    K.sources.forEach(function (src) {
      ul.appendChild(el("li", null,
        src.nom + " : conditions générales de " + src.pages + " pages, lues intégralement, " +
        (src.edition ? "édition " + src.edition + "." : "sans date d'édition dans le document.")));
    });
    s.appendChild(ul);
    s.appendChild(el("p", "hint",
      "Les assureurs sont anonymisés : cette comparaison sert à montrer où les contrats divergent " +
      "et quelles questions poser, pas à recommander une marque."));
  }

  function rendreSinistresTable() {
    var z = $("#mrh-sinistres-table");
    if (!z || z.children.length) return;
    var K = window.MRH_KB;
    var groupes = {}, ordre = [];
    window.CONTRATS_KB.scenarios.forEach(function (sc) {
      if (!groupes[sc.groupe]) { groupes[sc.groupe] = []; ordre.push(sc.groupe); }
      groupes[sc.groupe].push(sc);
    });
    ordre.forEach(function (g) {
      z.appendChild(el("h3", "sin-groupe", g));
      groupes[g].forEach(function (sc) {
        var d = el("details", "sin-item");
        var sum = el("summary");
        sum.appendChild(el("span", "sin-titre", sc.titre));
        var pastilles = el("span", "sin-pastilles");
        K.assureurs.forEach(function (a) {
          var v = sc.verdicts[a];
          var st = STATUTS_CONTRAT[v ? v.statut : "not_found"] || { c: "nf" };
          var p = el("span", "pastille " + st.c);
          p.textContent = a.replace("Assureur ", "");
          p.title = a + " : " + (STATUTS_FR[v ? v.statut : "not_found"] || "?");
          pastilles.appendChild(p);
        });
        sum.appendChild(pastilles);
        d.appendChild(sum);
        var corps = el("div", "sin-corps");
        corps.appendChild(el("p", "sin-question", sc.question));
        var grille = el("div", "vgrid");
        K.assureurs.forEach(function (a) {
          if (sc.verdicts[a]) grille.appendChild(carteVerdict(a, sc.verdicts[a]));
        });
        corps.appendChild(grille);
        d.appendChild(corps);
        z.appendChild(d);
      });
    });
  }

  function rendreConstats() {
    var z = $("#mrh-constats-liste");
    if (!z || z.children.length) return;
    window.MRH_KB.constats.forEach(function (c, i) {
      var d = el("div", "constat");
      var h = el("div", "constat-head");
      h.appendChild(el("span", "constat-num", String(i + 1)));
      h.appendChild(el("h3", null, c.titre));
      d.appendChild(h);
      d.appendChild(el("p", null, c.texte));
      d.appendChild(el("span", "constat-portee", c.portee));
      z.appendChild(d);
    });
  }

  function initMrh() {
    if (!window.MRH_KB || !window.CONTRATS_KB || !$("#mrh-tabs")) return;
    var vues = ["reco", "surmesure", "sinistres", "matrice", "constats", "methode"];
    $$("#mrh-tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#mrh-tabs button").forEach(function (x) { x.classList.toggle("actif", x === b); });
        var v = b.dataset.mrh;
        vues.forEach(function (nom) { $("#mrh-" + nom).hidden = nom !== v; });
        if (v === "matrice") rendreMatrice();
        if (v === "sinistres") rendreSinistresTable();
        if (v === "constats") rendreConstats();
        if (v === "surmesure") rendreSurMesure();
      });
    });
    rendreBiens();
    rendreReco();
  }

  function initComparateur() {
    rendreVerticales();
    montrerChoix();
    var ret = $("#ctr-mrh-retour");
    if (ret) ret.addEventListener("click", montrerChoix);
    initMrh();
    if (!window.CONTRATS_KB || !$("#ctr-journal")) return;
    chargerSM();
    rendreSurMesure();
    // Demandes suggerees : elles montrent que le chat agit sur le tableau,
    // au lieu de repeter ce que l'assistant general sait deja faire.
    var sug = $("#ctr-suggestions");
    [
      "Compare le vol et le dégât des eaux",
      "Ajoute le bris de glace et les panneaux solaires",
      "Montre seulement l'assureur A et l'assureur C",
      "Est-ce que le jardin est couvert ?",
      "Trie par divergence"
    ].forEach(function (t) {
      var b = el("button", "chip", t);
      b.addEventListener("click", function () { repondreContrat(t); });
      sug.appendChild(b);
    });
    bulleCtr("Trois familles de commandes sont comprises : les garanties et les sinistres à " +
      "comparer, les contrats à afficher, et l'ordre des lignes. Un mot absent de la grille est " +
      "cherché dans les clauses lues, et ajouté en ligne de recherche libre.", "bot");
    $("#ctr-send").addEventListener("click", function () {
      var i = $("#ctr-input");
      if (i.value.trim()) { repondreContrat(i.value.trim()); i.value = ""; }
    });
    $("#ctr-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.value.trim()) {
        repondreContrat(e.target.value.trim());
        e.target.value = "";
      }
    });
  }

  // ---------- Comparer des logements ----------
  //
  // Trois zones, qui ne se mélangent pas. À gauche, les logements que l'on a
  // repérés, enregistrés dans ce navigateur avec leurs notes. À droite, la
  // carte et rien d'autre que ses commandes d'affichage. Dessous, la
  // comparaison ligne par ligne. Avant, un seul bloc portait le repère,
  // l'ajout, le rayon, cinq cases à cocher et les adresses, et la carte
  // mêlait cinq sortes de points sans légende.
  //
  // Deux sources pour ce qui entoure un logement. Les écoles, les maisons
  // relais, les crèches et les lycées viennent du fichier du ministère de
  // l'Éducation nationale, cartes/ecoles_kb.js : les noms sont officiels, le
  // calcul est local et immédiat, et il dit quand une école a son accueil sur
  // le même site. Les arrêts, les commerces et la santé viennent
  // d'OpenStreetMap par Overpass, service externe qui cale souvent : s'il ne
  // répond pas, la moitié scolaire du tableau reste là.

  var carteDemarree = false, carteObj = null, carteCouche = null;

  function chargerLeaflet(cb) {
    if (window.L) return cb();
    var css = el("link");
    css.rel = "stylesheet";
    css.href = "assets/leaflet/leaflet.css";
    document.head.appendChild(css);
    var s = el("script");
    s.src = "assets/leaflet/leaflet.js";
    s.onload = cb;
    s.onerror = function () {
      statsCarteMessage("La bibliothèque de carte n'a pas pu être chargée (accès réseau requis).");
    };
    document.head.appendChild(s);
  }

  // Le fichier des établissements est celui de l'onglet Communes : même
  // adresse, donc un seul téléchargement pour les deux onglets.
  function chargerEcoles(cb) {
    if (window.ECOLES) return cb();
    var s = el("script");
    s.src = "cartes/ecoles_kb.js?v=2";
    s.onload = cb;
    s.onerror = cb;
    document.head.appendChild(s);
  }

  // Les logements et le repère de trajet vivent dans ce navigateur uniquement :
  // rien n'est envoyé à un serveur du guide, rien n'est versionné.
  var STORAGE_CARTE = "luxguide.carte.v1";
  var MAX_LOGEMENTS = 10;
  var adresses = [], repere = null;

  // Ce que l'on regarde autour d'un logement. `source` dit d'où vient la
  // catégorie : "menje" pour le fichier du ministère, "osm" pour Overpass.
  var CATS = [
    { id: "ecoles", label: "Écoles fondamentales", court: "École fondamentale", couleur: "#d1620a", source: "menje",
      garde: function (q) { return q.t === "ef"; } },
    { id: "accueil", label: "Maisons relais et foyers", court: "Maison relais ou foyer de jour", couleur: "#0f8b57", source: "menje",
      garde: function (q) { return q.t === "sea" && q.es; } },
    { id: "creches", label: "Crèches", court: "Crèche", couleur: "#8b3fd1", source: "menje",
      garde: function (q) { return q.t === "sea" && q.je; } },
    { id: "lycees", label: "Lycées", court: "Lycée", couleur: "#c2185b", source: "menje", partout: true,
      garde: function (q) { return q.t === "ly"; } },
    { id: "arrets", label: "Bus, tram, train", court: "Arrêt", couleur: "#2563eb", source: "osm",
      requetes: ['node["highway"="bus_stop"]', 'node["railway"~"^(tram_stop|station|halt)$"]'],
      test: function (t) {
        return t.highway === "bus_stop" || t.railway === "tram_stop" ||
               t.railway === "station" || t.railway === "halt";
      } },
    { id: "commerces", label: "Commerces", court: "Commerce", couleur: "#a07800", source: "osm",
      requetes: ['nwr["shop"~"^(supermarket|convenience|bakery|butcher|greengrocer|general)$"]'],
      test: function (t) {
        return ["supermarket", "convenience", "bakery", "butcher", "greengrocer", "general"]
          .indexOf(t.shop) !== -1;
      } },
    { id: "sante", label: "Santé", court: "Pharmacie, médecin ou hôpital", couleur: "#be123c", source: "osm",
      requetes: ['nwr["amenity"~"^(pharmacy|doctors|hospital|clinic)$"]'],
      test: function (t) {
        return ["pharmacy", "doctors", "hospital", "clinic"].indexOf(t.amenity) !== -1;
      } }
  ];
  var catsOn = { ecoles: true, accueil: true, creches: false, lycees: false, arrets: true, commerces: false, sante: false };

  // « Esch-sur-Alzette », commune d'Esch-sur-Alzette : la seconde ligne ne dit rien.
  function communeUtile(a) {
    return !!a.commune && a.nom.toLowerCase().indexOf(a.commune.toLowerCase()) === -1;
  }

  function catsActives() { return CATS.filter(function (c) { return catsOn[c.id]; }); }
  function rayonCarte() { return Number(($("#c-rayon") || {}).value) || 1000; }

  function sauverCarte() {
    try {
      localStorage.setItem(STORAGE_CARTE, JSON.stringify({
        adresses: adresses.map(function (a) {
          return { nom: a.nom, lat: a.lat, lon: a.lon, commune: a.commune,
                   prix: a.prix || "", lien: a.lien || "", note: a.note || "" };
        }),
        repere: repere ? { nom: repere.nom, lat: repere.lat, lon: repere.lon } : null,
        cats: catsOn
      }));
    } catch (e) { /* stockage indisponible */ }
  }

  function chargerCarte() {
    try {
      var d = JSON.parse(localStorage.getItem(STORAGE_CARTE) || "null");
      if (!d) return;
      adresses = d.adresses || [];
      repere = d.repere || null;
      if (d.cats) CATS.forEach(function (c) { if (d.cats[c.id] !== undefined) catsOn[c.id] = !!d.cats[c.id]; });
      if (repere && $("#c-travail")) $("#c-travail").value = repere.nom;
    } catch (e) { adresses = []; repere = null; }
  }

  // Distance à vol d'oiseau, en mètres (formule de haversine).
  function distance(a, b) {
    var R = 6371000, r = Math.PI / 180;
    var dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
  }

  function formaterDistance(m) {
    if (m === null || m === undefined) return "non calculée";
    if (m < 1000) return m + " m";
    return (m / 1000).toFixed(m < 10000 ? 1 : 0).replace(".", ",") + " km";
  }

  // Marche à pied, à 4,5 km/h, sur la distance à vol d'oiseau : un ordre de grandeur.
  function minutesAPied(m) {
    if (m === null || m === undefined) return null;
    return Math.max(1, Math.round(m / 75));
  }

  function statsCarteMessage(txt) {
    var k = $("#c-etat");
    if (!k) return;
    k.textContent = txt || "";
    k.hidden = !txt;
  }

  // Géocodage d'un libellé : coordonnées + commune, via OpenStreetMap.
  function geocoder(q) {
    return fetch("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1" +
      "&limit=1&countrycodes=lu&q=" + encodeURIComponent(q))
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.length) return null;
        var a = res[0].address || {};
        return {
          nom: q,
          lat: Number(res[0].lat),
          lon: Number(res[0].lon),
          commune: a.town || a.village || a.city || a.municipality || a.county || ""
        };
      });
  }

  // Les établissements du ministère autour d'un logement : tous, triés par
  // distance. Le calcul est local, neuf cents points, il ne coûte rien.
  function etablissements(adr) {
    return ((window.ECOLES || {}).points || []).map(function (q) {
      return { lat: q.c[0], lon: q.c[1], nom: q.n, q: q, d: distance(adr, { lat: q.c[0], lon: q.c[1] }) };
    }).sort(function (a, b) { return a.d - b.d; });
  }

  // Arrêts, commerces et santé autour d'un logement, par Overpass. Les trois
  // catégories sont toujours demandées ensemble et gardées en mémoire : cocher
  // ou décocher une catégorie ne relance alors aucun appel.
  function alentoursOsm(adr, rayon) {
    var blocs = [];
    CATS.forEach(function (c) {
      (c.requetes || []).forEach(function (rq) {
        blocs.push(rq + "(around:" + rayon + "," + adr.lat + "," + adr.lon + ");");
      });
    });
    // Le plafond ne sert que de garde-fou. À 400, il coupait en silence : 494
    // lieux dans 2 km autour de la place d'Armes, et les derniers de la liste,
    // hôpitaux et supermarchés dessinés en bâtiments, disparaissaient.
    var q = "[out:json][timeout:10];(" + blocs.join("") + ");out center 5000;";
    // Overpass répond souvent 504 quand il est chargé, et 429 quand on l'a
    // trop sollicité. On retente une fois, plus longuement sur un 429, et on
    // borne l'attente : une requête qui traîne ne doit pas figer le tableau.
    // Deux serveurs publics, le second en secours. Le français d'abord : mesuré
    // le 26/12/2026, il répond en moins d'une seconde, quand l'allemand renvoie
    // des 504 ou coupe la connexion par périodes entières.
    var SERVEURS = ["https://overpass.openstreetmap.fr/api/interpreter", "https://overpass-api.de/api/interpreter"];
    var essai = 0;
    function appel() {
      var stop = new AbortController();
      var minuteur = setTimeout(function () { stop.abort(); }, 12000);
      return fetch(SERVEURS[essai++ % SERVEURS.length], {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(q),
        signal: stop.signal
      }).then(function (r) {
        clearTimeout(minuteur);
        if (!r.ok) {
          var e = new Error(r.status === 429 ? "service momentanément saturé" : "HTTP " + r.status);
          e.trop = r.status === 429;
          throw e;
        }
        return r.json();
      }, function (e) {
        clearTimeout(minuteur);
        throw new Error(e.name === "AbortError" ? "délai dépassé" : e.message);
      });
    }
    return appel().catch(function (e) {
      var attente = e.trop ? 8000 : 2500;
      return new Promise(function (res) { setTimeout(res, attente); }).then(appel);
    }).then(function (j) {
      var pts = [];
      (j.elements || []).forEach(function (e) {
        var la = e.lat !== undefined ? e.lat : (e.center && e.center.lat);
        var lo = e.lon !== undefined ? e.lon : (e.center && e.center.lon);
        if (la === undefined || lo === undefined) return;
        var t = e.tags || {};
        var cat = CATS.filter(function (c) { return c.test && c.test(t); })[0];
        if (!cat) return;
        pts.push({ lat: la, lon: lo, nom: t.name || "", cat: cat.id,
                   d: distance(adr, { lat: la, lon: lo }) });
      });
      return pts;
    });
  }

  function osmDemande() {
    return catsActives().some(function (c) { return c.source === "osm"; });
  }

  // Recalcule et redessine tout. Ce qui vient du ministère est immédiat ; ce
  // qui vient d'Overpass n'est demandé que pour les logements qui ne l'ont
  // pas déjà au rayon courant, et le tableau s'affiche sans l'attendre.
  function rafraichirCarte() {
    if (!window.L || !carteObj) return;
    rendreListeAdresses();
    rendreCommandes();
    if (!adresses.length) {
      carteCouche.clearLayers();
      if (repere) marquerRepere();
      $("#c-stats").innerHTML = "";
      statsCarteMessage(repere
        ? "Ajoutez un logement : ses distances au repère et à ce qui l'entoure s'afficheront ici."
        : "Ajoutez un premier logement pour voir ce qui l'entoure.");
      return;
    }
    statsCarteMessage("");
    var rayon = rayonCarte();
    adresses.forEach(function (a) { a.etab = etablissements(a); });
    dessinerCarte();
    rendreComparaison();

    var aCharger = osmDemande() ? adresses.filter(function (a) { return !a.osm || a.osmRayon !== rayon; }) : [];
    if (!aCharger.length) return;
    statsCarteMessage("Arrêts, commerces et santé : chargement depuis OpenStreetMap…");
    // Les requêtes sont enchaînées et non lancées en parallèle : le service
    // Overpass refuse les rafales, ce qui laissait des colonnes vides.
    var echecs = [];
    aCharger.reduce(function (p, a, i) {
      return p.then(function () {
        return (i ? new Promise(function (r) { setTimeout(r, 900); }) : Promise.resolve())
          .then(function () { return alentoursOsm(a, rayon); })
          .then(function (pts) { a.osm = pts; a.osmRayon = rayon; })
          .catch(function (e) { a.osm = null; echecs.push(a.nom + " (" + e.message + ")"); });
      });
    }, Promise.resolve()).then(function () {
      dessinerCarte(true);
      rendreComparaison();
      statsCarteMessage(echecs.length
        ? "Arrêts, commerces et santé n'ont pas pu être chargés pour : " + echecs.join(", ") +
          ". Le service de cartographie limite le nombre d'appels, réessayez dans un instant. " +
          "Les écoles et l'accueil ne dépendent pas de ce service."
        : "");
      if (echecs.length) {
        // Un logement en échec n'a pas de points : le prochain passage le
        // redemande, et lui seul.
        var encore = el("button", "lo-mini", "Réessayer");
        encore.type = "button";
        encore.style.marginLeft = "10px";
        encore.addEventListener("click", rafraichirCarte);
        $("#c-etat").appendChild(encore);
      }
    });
  }

  // Les points d'une catégorie autour d'un logement, dans le rayon.
  function pointsDe(a, c, rayon) {
    if (c.source === "menje") {
      return (a.etab || []).filter(function (p) { return c.garde(p.q) && p.d <= rayon; });
    }
    if (!a.osm) return a.osm === null ? false : null;
    return a.osm.filter(function (p) { return p.cat === c.id; });
  }

  // Le plus proche, même hors du rayon pour ce qui vient du ministère : un
  // lycée est rarement à un kilomètre, et « aucun » serait alors faux.
  function plusProche(a, c) {
    if (c.source === "menje") {
      return (a.etab || []).filter(function (p) { return c.garde(p.q); })[0] || null;
    }
    if (!a.osm) return a.osm === null ? false : undefined;
    var sel = a.osm.filter(function (p) { return p.cat === c.id; });
    return sel.length ? sel.reduce(function (m, p) { return p.d < m.d ? p : m; }) : null;
  }

  function marquerRepere() {
    if (!repere) return;
    L.marker([repere.lat, repere.lon], { alt: "Repère : " + repere.nom }).addTo(carteCouche)
      .bindTooltip("Repère : " + repere.nom, { direction: "top" });
  }

  function pastilleLogement(i) {
    return L.divIcon({ className: "", iconSize: [28, 28], iconAnchor: [14, 14],
      html: '<span class="lo-pin">' + (i + 1) + "</span>" });
  }

  function dessinerCarte(sansCadrer) {
    var rayon = rayonCarte();
    carteCouche.clearLayers();
    marquerRepere();
    var bornes = [], vus = {};
    adresses.forEach(function (a) {
      bornes.push([a.lat, a.lon]);
      L.circle([a.lat, a.lon], { radius: rayon, color: "#0b0f16", weight: 1.2, dashArray: "4 4",
        fillOpacity: .03, interactive: false }).addTo(carteCouche);
    });
    // Les points d'abord, les logements par-dessus : c'est eux que l'on cherche.
    catsActives().forEach(function (c) {
      adresses.forEach(function (a) {
        (pointsDe(a, c, rayon) || []).forEach(function (p) {
          var cle = c.id + "|" + p.lat + "|" + p.lon;
          if (vus[cle]) return;
          vus[cle] = 1;
          var campus = c.id === "ecoles" && p.q && p.q.mr && p.q.mr.length;
          if (campus) {
            L.circleMarker([p.lat, p.lon], { radius: 10, color: "#0f8b57", weight: 2.5, fill: false,
              interactive: false }).addTo(carteCouche);
          }
          L.circleMarker([p.lat, p.lon], { radius: 6, color: "#fff", fillColor: c.couleur,
            fillOpacity: .95, weight: 1.5 }).addTo(carteCouche)
            .bindTooltip("<b>" + (p.nom || c.court) + "</b><br>" + c.court +
              (campus ? "<br>Accueil sur le même site : " + p.q.mr.join(", ") : ""), { direction: "top" });
        });
      });
    });
    adresses.forEach(function (a, i) {
      L.marker([a.lat, a.lon], { icon: pastilleLogement(i), zIndexOffset: 1000 }).addTo(carteCouche)
        .bindTooltip("<b>" + (i + 1) + ". " + a.nom + "</b>" + (a.commune ? "<br>" + a.commune : ""),
          { direction: "top", offset: [0, -10] });
    });
    if (sansCadrer) return;
    if (repere) bornes.push([repere.lat, repere.lon]);
    if (bornes.length > 1) carteObj.fitBounds(bornes, { padding: [40, 40] });
    else if (bornes.length === 1) {
      carteObj.setView(bornes[0], rayon <= 500 ? 15 : (rayon <= 1000 ? 14 : 13));
    }
  }

  // Les commandes de la carte : ce qu'elle affiche, et dans quel rayon. Des
  // puces avec leur couleur, qui servent aussi de légende.
  function rendreCommandes() {
    var k = $("#c-cats");
    if (!k) return;
    k.innerHTML = "";
    CATS.forEach(function (c) {
      var b = el("button", "chip lo-cat" + (catsOn[c.id] ? " actif" : ""));
      b.type = "button";
      b.setAttribute("aria-pressed", catsOn[c.id] ? "true" : "false");
      var pt = el("i", "lo-pt");
      pt.style.background = c.couleur;
      b.appendChild(pt);
      b.appendChild(document.createTextNode(c.label));
      b.addEventListener("click", function () {
        catsOn[c.id] = !catsOn[c.id];
        sauverCarte();
        rafraichirCarte();
      });
      k.appendChild(b);
    });
  }

  // La liste des logements : une fiche par adresse, avec ce que l'on veut
  // garder en tête. Les champs s'enregistrent en quittant le champ, sans
  // redessiner la liste : on ne perd pas le curseur en tapant.
  function rendreListeAdresses() {
    var l = $("#c-liste");
    if (!l) return;
    l.innerHTML = "";
    var compte = $("#c-compte");
    if (compte) compte.textContent = adresses.length ? adresses.length + " sur " + MAX_LOGEMENTS : "";
    if (!adresses.length) {
      l.appendChild(el("p", "muted lo-vide",
        "Aucun logement enregistré. Ajoutez l'adresse d'une annonce, d'un quartier ou d'une commune."));
      return;
    }
    adresses.forEach(function (a, i) {
      var c = el("div", "lo-fiche");
      var tete = el("div", "lo-fiche-tete");
      tete.appendChild(el("span", "lo-pin", String(i + 1)));
      var titre = el("div", "lo-fiche-nom");
      titre.appendChild(el("b", null, a.nom));
      if (communeUtile(a)) titre.appendChild(el("span", null, a.commune));
      tete.appendChild(titre);
      var voir = el("button", "lo-mini", "Voir");
      voir.type = "button";
      voir.title = "Centrer la carte sur ce logement";
      voir.addEventListener("click", function () {
        carteObj.setView([a.lat, a.lon], 15);
        var m = $("#carte-map");
        if (m && m.scrollIntoView && window.matchMedia("(max-width:980px)").matches) m.scrollIntoView({ block: "center" });
      });
      tete.appendChild(voir);
      var x = el("button", "lo-mini", "Retirer");
      x.type = "button";
      x.addEventListener("click", function () {
        adresses.splice(i, 1);
        sauverCarte();
        rafraichirCarte();
      });
      tete.appendChild(x);
      c.appendChild(tete);

      var champs = el("div", "lo-champs");
      [["prix", "Loyer ou prix", "Ex : 1 950 € charges comprises"],
       ["lien", "Lien de l'annonce", "https://"],
       ["note", "Note", "Ex : 3e étage, visite jeudi, cave"]].forEach(function (f) {
        var lab = el("label", "lo-champ");
        lab.appendChild(el("span", null, f[1]));
        var inp = el("input");
        inp.type = f[0] === "lien" ? "url" : "text";
        inp.placeholder = f[2];
        inp.value = a[f[0]] || "";
        inp.addEventListener("change", function () {
          a[f[0]] = inp.value.trim();
          sauverCarte();
          rendreComparaison();
        });
        lab.appendChild(inp);
        champs.appendChild(lab);
      });
      c.appendChild(champs);
      l.appendChild(c);
    });
  }

  // Le tableau de comparaison : une colonne par logement, une ligne par critère.
  function rendreComparaison() {
    var z = $("#c-stats");
    z.innerHTML = "";
    if (!adresses.length) return;
    var cats = catsActives(), rayon = rayonCarte(), plusieurs = adresses.length > 1;

    z.appendChild(el("h2", null, plusieurs
      ? "Les " + adresses.length + " logements, ligne par ligne"
      : "Autour de ce logement"));

    var wrap = el("div", "table-wrap lo-wrap"), tab = el("table", "mrh-table carte-table");
    var thead = el("thead"), tr0 = el("tr");
    tr0.appendChild(el("th", null, ""));
    adresses.forEach(function (a, i) {
      var th = el("th", "num");
      th.appendChild(el("span", "lo-pin", String(i + 1)));
      th.appendChild(el("div", null, a.nom));
      if (communeUtile(a)) th.appendChild(el("div", "carte-commune", a.commune));
      tr0.appendChild(th);
    });
    thead.appendChild(tr0); tab.appendChild(thead);
    var tb = el("tbody");

    function titre(txt) {
      var tr = el("tr", "lo-section"), td = el("td", null);
      td.colSpan = adresses.length + 1;
      td.appendChild(el("span", null, txt));
      tr.appendChild(td);
      tb.appendChild(tr);
    }

    // Ce que l'on a noté soi-même, d'abord : c'est ce qui départage en premier.
    if (adresses.some(function (a) { return a.prix || a.note || a.lien; })) {
      titre("Vos notes");
      [["prix", "Loyer ou prix"], ["note", "Note"], ["lien", "Annonce"]].forEach(function (f) {
        if (!adresses.some(function (a) { return a[f[0]]; })) return;
        var tr = el("tr");
        tr.appendChild(el("td", null, f[1]));
        adresses.forEach(function (a) {
          var td = el("td", "num");
          if (f[0] === "lien" && /^https?:\/\//i.test(a.lien || "")) {
            var lien = el("a", null, "Ouvrir l'annonce");
            lien.href = a.lien; lien.target = "_blank"; lien.rel = "noopener";
            td.appendChild(lien);
          } else td.textContent = a[f[0]] || "non renseigné";
          tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
    }

    if (repere) {
      titre("Le trajet");
      var trR = el("tr");
      trR.appendChild(el("td", null, "Distance à " + repere.nom));
      var dists = adresses.map(function (a) { return distance(a, repere); });
      var mini = Math.min.apply(null, dists);
      dists.forEach(function (d) {
        var td = el("td", "num" + (d === mini && plusieurs ? " cell-ok" : ""));
        td.appendChild(el("span", null, formaterDistance(d)));
        trR.appendChild(td);
      });
      tb.appendChild(trR);
    }

    function lignes(c) {
      // Le plus proche, avec son nom.
      var trD = el("tr");
      trD.appendChild(el("td", null, c.court + " le plus proche"));
      var pp = adresses.map(function (a) { return plusProche(a, c); });
      var minD = Math.min.apply(null, pp.map(function (p) { return p ? p.d : Infinity; }));
      pp.forEach(function (p) {
        var td = el("td", "num" + (p && p.d === minD && plusieurs ? " cell-ok" : ""));
        if (p === undefined) td.textContent = "…";
        else if (p === false) td.textContent = "non chargé";
        else if (!p) td.textContent = "aucun dans le rayon";
        else {
          td.appendChild(el("span", null, formaterDistance(p.d) + ", " + minutesAPied(p.d) + " min à pied"));
          if (p.nom) td.appendChild(el("div", "carte-poi", p.nom));
          if (c.id === "ecoles" && p.q && p.q.mr && p.q.mr.length) {
            td.appendChild(el("div", "lo-campus", "accueil sur le même site"));
          }
        }
        trD.appendChild(td);
      });
      tb.appendChild(trD);
      if (c.partout) return;
      // Le nombre dans le rayon.
      var trN = el("tr");
      trN.appendChild(el("td", "sous-ligne", "Nombre dans le rayon de " + formaterDistance(rayon)));
      var nb = adresses.map(function (a) {
        var l = pointsDe(a, c, rayon);
        return l === false ? false : (l === null ? null : l.length);
      });
      var max = Math.max.apply(null, nb.map(function (x) { return typeof x === "number" ? x : -1; }));
      nb.forEach(function (n) {
        trN.appendChild(el("td", "num sous-ligne" + (typeof n === "number" && n === max && max > 0 && plusieurs ? " cell-ok" : ""),
          n === false ? "non chargé" : (n === null ? "…" : String(n))));
      });
      tb.appendChild(trN);
    }

    var scol = cats.filter(function (c) { return c.source === "menje"; });
    var osm = cats.filter(function (c) { return c.source === "osm"; });
    if (scol.length) { titre("Écoles et accueil des enfants"); scol.forEach(lignes); }
    if (osm.length) { titre("Transports, commerces, santé"); osm.forEach(lignes); }

    tab.appendChild(tb); wrap.appendChild(tab); z.appendChild(wrap);
    if (!cats.length) {
      z.appendChild(el("p", "muted", "Aucune catégorie n'est affichée : choisissez-en au-dessus de la carte."));
    }
    z.appendChild(el("p", "hint",
      "Les cases en vert signalent la meilleure valeur de la ligne. Les distances sont à vol " +
      "d'oiseau et les minutes une marche à 4,5 km/h : un ordre de grandeur pour départager, " +
      "pas un temps de trajet réel. Un arrêt proche ne dit rien de la fréquence des bus, " +
      "que mobiliteit.lu donne. Écoles, maisons relais, crèches et lycées : adresses du ministère " +
      "de l'Éducation nationale, situation 2021, écoles publiques seulement ; l'école la plus " +
      "proche n'est pas forcément celle du secteur, c'est la commune qui l'attribue."));
  }

  function ajouterAdresse(q) {
    if (!q || !window.L || !carteObj) return;
    if (adresses.length >= MAX_LOGEMENTS) {
      statsCarteMessage("Dix logements au maximum : retirez-en un pour en ajouter un autre.");
      return;
    }
    statsCarteMessage("Recherche de l'adresse…");
    geocoder(q).then(function (a) {
      if (!a) {
        statsCarteMessage("Adresse introuvable au Luxembourg. Essayez avec la commune ou le quartier.");
        return;
      }
      adresses.push(a);
      sauverCarte();
      rafraichirCarte();
    }).catch(function (e) {
      statsCarteMessage("La recherche d'adresse a échoué (" + e.message + ").");
    });
  }

  function fixerRepere(q) {
    if (!q) { repere = null; sauverCarte(); rafraichirCarte(); return; }
    statsCarteMessage("Recherche du repère…");
    geocoder(q).then(function (a) {
      if (!a) { statsCarteMessage("Repère introuvable au Luxembourg."); return; }
      repere = a;
      sauverCarte();
      rafraichirCarte();
    }).catch(function (e) {
      statsCarteMessage("La recherche a échoué (" + e.message + ").");
    });
  }

  // Exemple : trois quartiers ou communes publics et un pôle d'emploi connu.
  // Aucune adresse personnelle, ici comme ailleurs dans ce guide. Il ne
  // remplace jamais des logements déjà enregistrés sans le demander.
  function exempleCarte() {
    if (adresses.length && !window.confirm("L'exemple remplace les logements enregistrés. Continuer ?")) return;
    statsCarteMessage("Chargement de l'exemple…");
    adresses = [];
    $("#c-travail").value = "Kirchberg, Luxembourg";
    var lieux = ["Belair, Luxembourg", "Esch-sur-Alzette", "Mersch"];
    geocoder("Kirchberg, Luxembourg").then(function (r) {
      repere = r;
      // Les requêtes sont enchaînées : le service de cartographie demande
      // de ne pas l'interroger en rafale.
      return lieux.reduce(function (p, lieu) {
        return p.then(function () {
          return new Promise(function (res) { setTimeout(res, 1100); })
            .then(function () { return geocoder(lieu); })
            .then(function (a) { if (a) adresses.push(a); });
        });
      }, Promise.resolve());
    }).then(function () {
      sauverCarte();
      rafraichirCarte();
    }).catch(function (e) {
      statsCarteMessage("L'exemple n'a pas pu être chargé (" + e.message + ").");
    });
  }

  // Les applications et sites officiels, que cette carte ne remplace pas.
  var OUTILS_CARTE = [
    { titre: "mobiliteit.lu", u: "https://www.mobiliteit.lu/",
      d: "Le planificateur officiel de tous les transports : horaires en temps réel, itinéraires porte à porte, bus, train, tram, transport scolaire, vélos en libre-service. Application mobile sur les deux magasins." },
    { titre: "CFL go", u: "https://www.cfl.lu/fr-fr/app/cflgo",
      d: "L'application des chemins de fer luxembourgeois : horaires en temps réel, alertes sur vos lignes favorites, information trafic, titres pour les trajets payants." },
    { titre: "Guichet.lu", u: "https://guichet.public.lu/fr/citoyens.html",
      d: "Le guide administratif officiel : chaque démarche, les pièces à fournir et les formulaires. C'est la source citée par les fiches de ce guide." },
    { titre: "Géoportail national", u: "https://map.geoportail.lu/",
      d: "La carte officielle du Luxembourg : cadastre, plans d'aménagement, zones inondables, photos aériennes. Utile avant d'acheter." },
    { titre: "Ministère de l'Éducation nationale", u: "https://men.public.lu/fr.html",
      d: "L'offre scolaire et le fonctionnement de l'enseignement. L'inscription elle-même passe par la commune de résidence." },
    { titre: "Observatoire de l'habitat", u: "https://logement.public.lu/fr/observatoire-habitat.html",
      d: "Les prix réels de vente et de location par commune, publiés par l'État. Le bon repère avant de juger une annonce." }
  ];

  function rendreOutilsCarte() {
    var g = $("#carte-outils");
    if (!g || g.children.length) return;
    OUTILS_CARTE.forEach(function (o) {
      var c = el("div", "qcard");
      c.appendChild(el("h3", null, o.titre));
      c.appendChild(el("p", null, o.d));
      var a = el("a", "outil-lien", "Ouvrir " + o.titre + " →");
      a.href = o.u; a.target = "_blank"; a.rel = "noopener";
      c.appendChild(a);
      c.addEventListener("click", function (e) {
        if (e.target.tagName !== "A") window.open(o.u, "_blank", "noopener");
      });
      g.appendChild(c);
    });
  }

  // Appelée à l'ouverture de l'onglet : la bibliothèque de carte n'est chargée qu'à ce moment.
  function initCarte() {
    rendreOutilsCarte();
    if (carteDemarree) return;
    carteDemarree = true;
    chargerCarte();
    rendreListeAdresses();
    rendreCommandes();
    chargerLeaflet(function () {
      carteObj = L.map("carte-map").setView([49.6116, 6.1319], 11);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© les contributeurs d\'OpenStreetMap</a>'
      }).addTo(carteObj);
      carteCouche = L.layerGroup().addTo(carteObj);
      // Les cartes officielles (app/risques.js) se posent sur cette carte :
      // elle leur est remise ici, le module ne lit rien d'autre de ce fichier.
      window.LUXGUIDE_CARTE = carteObj;
      try { document.dispatchEvent(new CustomEvent("luxguide:carte", { detail: { carte: carteObj } })); } catch (e) { /* vieux navigateur : pas de couches */ }
      chargerEcoles(rafraichirCarte);
    });

    $("#c-chercher").addEventListener("click", function () {
      var i = $("#c-adresse");
      if (i.value.trim()) { ajouterAdresse(i.value.trim()); i.value = ""; }
    });
    $("#c-adresse").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.value.trim()) {
        ajouterAdresse(e.target.value.trim());
        e.target.value = "";
      }
    });
    $("#c-fixer").addEventListener("click", function () {
      fixerRepere($("#c-travail").value.trim());
    });
    $("#c-travail").addEventListener("keydown", function (e) {
      if (e.key === "Enter") fixerRepere(e.target.value.trim());
    });
    $("#c-exemple").addEventListener("click", exempleCarte);
    $("#c-vider").addEventListener("click", function () {
      if (adresses.length && !window.confirm("Effacer les " + adresses.length + " logements enregistrés et le repère ?")) return;
      adresses = []; repere = null;
      $("#c-travail").value = "";
      $("#c-adresse").value = "";
      sauverCarte();
      rafraichirCarte();
    });
    $("#c-rayon").addEventListener("change", rafraichirCarte);

    // Plein écran : toute la colonne de la carte passe en position fixe, et
    // non la carte seule. Les puces d'affichage et le rayon viennent donc
    // avec elle, sans être recopiés : on choisit ce que montre la carte sans
    // quitter le plein écran. Pas l'interface Fullscreen du navigateur, qui
    // est refusée dans une page embarquée ; Échap en sort.
    var colonne = $(".lo-col-carte"), bPlein = $("#c-plein");
    function plein(on) {
      colonne.classList.toggle("plein", on);
      bPlein.textContent = on ? "Quitter le plein écran" : "Plein écran";
      bPlein.classList.toggle("actif", on);
      document.body.style.overflow = on ? "hidden" : "";
      if (carteObj) setTimeout(function () { carteObj.invalidateSize(); }, 60);
    }
    bPlein.addEventListener("click", function () { plein(!colonne.classList.contains("plein")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && colonne.classList.contains("plein")) plein(false);
    });
  }

  // ---------- Administration ----------

  function remplirSelectFiches() {
    var s = $("#a-fiche");
    var courant = s.value;
    s.innerHTML = "";
    window.KB.fiches.forEach(function (f) {
      var o = el("option", null, f.titre + "  (" + f.cat + ")");
      o.value = f.id;
      s.appendChild(o);
    });
    if (courant && window.KB.fiches.some(function (f) { return f.id === courant; })) s.value = courant;
  }

  function chargerFicheDansFormulaire(id) {
    var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
    if (!f) return;
    $("#a-titre").value = f.titre || "";
    $("#a-cat").value = f.cat || "";
    $("#a-resume").value = f.resume || "";
    $("#a-corps").value = (f.corps || []).join("\n");
    $("#a-retenir").value = (f.aRetenir || []).join("\n");
    $("#a-tags").value = (f.tags || []).join(", ");
    $("#a-sources").value = (f.sources || []).map(function (s) { return s.t + " | " + s.u; }).join("\n");
    $("#a-status").textContent = "";
  }

  function lignes(v) {
    return String(v || "").split("\n").map(function (x) { return x.trim(); })
      .filter(function (x) { return x.length; });
  }

  function initAdmin() {
    remplirSelectFiches();
    if (window.KB.fiches.length) chargerFicheDansFormulaire(window.KB.fiches[0].id);

    $("#a-fiche").addEventListener("change", function (e) {
      chargerFicheDansFormulaire(e.target.value);
    });

    $("#a-save").addEventListener("click", function () {
      var id = $("#a-fiche").value;
      var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
      if (!f) return;
      var titre = $("#a-titre").value.trim();
      if (!titre) { $("#a-status").textContent = "Le titre est obligatoire."; return; }
      f.titre = titre;
      f.cat = $("#a-cat").value.trim() || "Divers";
      f.resume = $("#a-resume").value.trim();
      f.corps = lignes($("#a-corps").value);
      f.aRetenir = lignes($("#a-retenir").value);
      f.tags = $("#a-tags").value.split(",").map(function (x) { return x.trim(); })
        .filter(function (x) { return x.length; });
      f.sources = lignes($("#a-sources").value).map(function (l) {
        var p = l.split("|");
        return { t: (p[0] || "").trim(), u: (p[1] || "").trim() };
      }).filter(function (s) { return s.t; });
      var ok = sauverKB();
      $("#a-status").textContent = ok
        ? "Enregistré dans ce navigateur. Utilisez Exporter pour rendre la modification permanente."
        : "Stockage du navigateur indisponible : exportez le fichier pour ne rien perdre.";
      remplirSelectFiches();
      rendreAccueil(); rendreFiches(); rendreTimeline();
      $("#a-fiche").value = id;
    });

    $("#a-new").addEventListener("click", function () {
      var titre = prompt("Titre de la nouvelle fiche ?");
      if (!titre) return;
      var id = titre.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40) || ("fiche_" + Date.now());
      if (window.KB.fiches.some(function (f) { return f.id === id; })) {
        alert("Une fiche porte déjà cet identifiant."); return;
      }
      window.KB.fiches.push({
        id: id, titre: titre, cat: "Divers", resume: "",
        tags: [], corps: [], aRetenir: [], sources: []
      });
      sauverKB(); remplirSelectFiches();
      $("#a-fiche").value = id; chargerFicheDansFormulaire(id);
      rendreAccueil(); rendreFiches();
      $("#a-status").textContent = "Fiche créée. Complétez-la puis enregistrez.";
    });

    $("#a-del").addEventListener("click", function () {
      var id = $("#a-fiche").value;
      var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
      if (!f) return;
      if (!confirm("Supprimer définitivement la fiche \"" + f.titre + "\" ?")) return;
      window.KB.fiches = window.KB.fiches.filter(function (x) { return x.id !== id; });
      window.KB.faq = window.KB.faq.filter(function (q) { return q.fiche !== id; });
      sauverKB(); remplirSelectFiches();
      if (window.KB.fiches.length) chargerFicheDansFormulaire(window.KB.fiches[0].id);
      rendreAccueil(); rendreFiches();
      $("#a-status").textContent = "Fiche supprimée.";
    });

    // Parametres du simulateur
    var libelles = {
      ssmAnnuel: "Salaire social minimum annuel",
      plafondFacteur: "Plafond cotisable (x SSM)",
      tauxPension: "Taux pension",
      tauxMaladieNature: "Maladie en nature",
      tauxMaladieEspeces: "Maladie en espèces",
      tauxDependance: "Contribution dépendance",
      fondsEmploi: "Fonds pour l'emploi",
      fondsEmploiTaux2: "Fonds pour l'emploi, taux majoré",
      seuilFondsClasse1: "Seuil taux majoré, classe 1 et 1a",
      seuilFondsClasse2: "Seuil taux majoré, classe 2",
      impatrieTaux: "Exonération impatriés",
      impatriePlafond: "Plafond de rémunération éligible",
      fraisObtention: "Forfait frais d'obtention",
      depensesSpeciales: "Forfait dépenses spéciales",
      cisPlein: "Crédit salarié, montant plein",
      cisSeuil2: "Crédit salarié, début de la dégressivité",
      cisFin: "Crédit salarié, plus rien à partir de",
      cico2Plein: "Crédit CO2, montant plein",
      cissmMensuel: "Crédit salaire social minimum, par mois",
      cissmMensuelS2: "Crédit salaire social minimum, par mois dès juillet",
      cissmBas: "Crédit SSM, brut mensuel minimum",
      cissmHaut: "Crédit SSM, plus rien à partir de",
      cimPlein: "Crédit monoparental, montant plein",
      cimMin: "Crédit monoparental, plancher",
      bellegenAkt: "Bëllegen Akt, par acquéreur",
      droitsEnregistrement: "Droits d'enregistrement",
      droitsTranscription: "Droits de transcription",
      quotitePrimo: "Quotité, premier logement",
      quotiteAutre: "Quotité, autre résidence principale",
      quotiteLocatif: "Quotité, locatif",
      subvPlafondPret: "Subvention d'intérêt, prêt retenu",
      subvPlafondPretJeune: "Subvention d'intérêt, prêt retenu, 35 ans ou moins",
      subvMajorationEnfant: "Subvention d'intérêt, majoration par enfant",
      tvaLogementPlafond: "TVA logement, avantage maximal"
    };
    // Une année n'a pas forcément toutes les lignes : le second montant du
    // crédit salaire social minimum n'existe qu'en 2027.
    function rendreParams() {
      var cont = $("#a-params");
      cont.innerHTML = "";
      var P = window.SIM.params();
      Object.keys(libelles).forEach(function (k) {
        if (P[k] === undefined) return;
        var d = el("div");
        var l = el("label", null, libelles[k]);
        l.setAttribute("for", "p-" + k);
        var i = el("input");
        i.type = "number"; i.id = "p-" + k; i.step = "any"; i.value = P[k];
        d.appendChild(l); d.appendChild(i); cont.appendChild(d);
      });
    }
    rendreParams();
    document.addEventListener("sim:annee", rendreParams);

    $("#p-save").addEventListener("click", function () {
      // Seules les valeurs changées sont gardées, sous leur année : un jeu
      // recopié en entier masquerait les corrections suivantes du site.
      var patch = {}, P = window.SIM.params(), annee = window.SIM.annee(), garde = {};
      Object.keys(libelles).forEach(function (k) {
        var i = $("#p-" + k), v = i ? Number(i.value) : NaN;
        if (!isNaN(v) && v !== P[k]) patch[k] = v;
      });
      window.SIM.setParams(patch);
      try {
        garde = JSON.parse(localStorage.getItem(STORAGE_PARAMS) || "{}") || {};
        if (garde.ssmAnnuel !== undefined) garde = { "2026": garde };
        garde[annee] = Object.assign(garde[annee] || {}, patch);
        localStorage.setItem(STORAGE_PARAMS, JSON.stringify(garde));
      } catch (e) {}
      majSimulateur(); majEmprunt();
      $("#p-status").textContent = "Paramètres de " + annee + " enregistrés.";
      setTimeout(function () { $("#p-status").textContent = ""; }, 2500);
    });

    // Export, import, reinitialisation
    $("#x-export").addEventListener("click", function () {
      var entete = "// Base de connaissances : vivre au Luxembourg.\n" +
        "// Export du " + new Date().toISOString().slice(0, 10) + " depuis l'onglet Administration.\n" +
        "// Remplacer app/kb.js par ce fichier pour rendre les modifications permanentes.\n\n";
      var contenu = entete + "window.KB = " + JSON.stringify(window.KB, null, 2) + ";\n";
      var blob = new Blob([contenu], { type: "text/javascript" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "kb.js";
      document.body.appendChild(a); a.click(); a.remove();
    });

    $("#x-import").addEventListener("click", function () { $("#x-file").click(); });
    // Le fichier choisi n'est jamais écrit d'office : il est lu, vérifié
    // (validerKB), puis montré en face de ce que le navigateur contient. Seul
    // le bouton de l'aperçu écrit.
    $("#x-file").addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var nom = file.name;
      if (file.size > KB_LIMITE) {
        e.target.value = "";
        refuserImportKB("Ce fichier est trop gros pour être une base de connaissances : " +
          Math.round(file.size / 1024).toLocaleString("fr-FR") + " Ko, pour deux Mo au plus. Il n'a pas été lu.");
        return;
      }
      var fr = new FileReader();
      fr.onload = function () {
        var res;
        try { res = lireFichierKB(String(fr.result)); } catch (err) { res = { erreur: "Ce fichier n'a pas pu être vérifié." }; }
        if (res.erreur) refuserImportKB(res.erreur); else apercuImportKB(res, nom);
      };
      fr.onerror = function () { refuserImportKB("Ce fichier n'a pas pu être lu."); };
      fr.readAsText(file);
      e.target.value = "";
    });

    $("#x-reset").addEventListener("click", function () {
      if (!confirm("Revenir au contenu d'origine ? Les modifications locales seront perdues.")) return;
      window.KB = JSON.parse(JSON.stringify(KB_ORIGINE));
      try { localStorage.removeItem(STORAGE_KB); localStorage.removeItem(STORAGE_PARAMS); } catch (e) {}
      remplirSelectFiches();
      if (window.KB.fiches.length) chargerFicheDansFormulaire(window.KB.fiches[0].id);
      rendreAccueil(); rendreFiches(); rendreTimeline();
      var zi = $("#x-apercu");
      if (zi) zi.textContent = "";
      $("#a-status").textContent = "Contenu d'origine restauré.";
    });
  }

  // ---------- Demarrage ----------

  chargerKB();
  initTheme();
  initParametres();
  initOnglets();
  rendreAccueil();
  rendreFiches();
  initRecherche();
  rendreTimeline();
  initFaq();
  initSimulateur();
  initChat();
  initComparateur();
  initAdmin();
  initHistorique();
  ouvrirDepuisHash();
  window.addEventListener("hashchange", ouvrirDepuisHash);
  initRattrapageFocus();
  initStructure();
})();
