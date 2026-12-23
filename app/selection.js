// Ma sélection de communes : jusqu'à cinq communes gardées d'un bouton, et
// retrouvées dans tous les outils.
//
// On repère une commune dans « Trouver ma commune », on la relit dans son
// portrait, on la chiffre dans « Mon budget » : sans mémoire commune, il
// fallait la rechoisir à chaque outil. Ce module est cette mémoire, et rien
// d'autre : une liste de noms, dans l'ordre où ils ont été gardés.
//
// Il fournit trois choses aux autres modules :
//   1. window.SELECTION : lire et changer la liste. Chaque changement émet
//      l'événement « luxguide:selection » sur window ; un autre onglet du
//      navigateur le reçoit aussi, par l'événement « storage ».
//   2. Le bouton « Garder » : SELECTION.bouton(nom) rend son HTML, le même
//      partout. Le clic est écouté ici, sur le document : un module qui pose
//      le bouton n'a rien d'autre à brancher.
//   3. La barre de la sélection : un module écrit <div data-sel-barre="nom">
//      en haut de son panneau puis appelle SELECTION.poser(). La barre se
//      tient ensuite à jour seule.
//
// La liste n'est jamais gardée en mémoire : elle est relue du navigateur à
// chaque appel. « Mes données » peut ainsi l'effacer sans prévenir personne.
// Elle est chargée avant les modules d'onglet (voir le chargeur de
// index.html) et ne dépend d'aucun d'eux.

(function () {
  "use strict";

  var CLE = "luxguide.selection.v1";
  var MAX = 5;
  var EVENEMENT = "luxguide:selection";
  var PLEIN = "Cinq communes au plus : retirez-en une";
  // Trois communes se comparent côte à côte, pas plus : c'est la limite de
  // la comparaison du portrait, reprise ici pour ne pas promettre davantage.
  var MAX_COMPARER = 3;

  // Sans stockage (navigation privée stricte), la sélection vit le temps de
  // la page : mieux qu'un bouton qui ne retient rien.
  var secours = [];
  // Par barre : les communes cochées dans le choix « lesquelles comparer »,
  // et si ce choix est ouvert.
  var choix = {};

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function base() {
    return window.COMMUNES && window.COMMUNES.communes ? window.COMMUNES.communes : null;
  }

  // Ne garde que des noms : des chaînes, sans doublon, cinq au plus, et
  // connues de la base dès qu'elle est chargée. Avant, un nom inconnu ne peut
  // pas être jugé : il reste, et tombera au premier appel qui suit la base.
  function propre(brut) {
    var l = [], b = base(), connus = null;
    if (!Array.isArray(brut)) return l;
    if (b) { connus = {}; b.forEach(function (c) { connus[c.nom] = 1; }); }
    brut.forEach(function (n) {
      if (typeof n !== "string" || !n || n.length > 80) return;
      if (connus && !connus[n]) return;
      if (l.indexOf(n) < 0 && l.length < MAX) l.push(n);
    });
    return l;
  }

  function ecrire(l) {
    secours = l.slice();
    try {
      if (l.length) localStorage.setItem(CLE, JSON.stringify(l));
      else localStorage.removeItem(CLE);
    } catch (e) { /* navigation privée : la liste reste dans la page */ }
  }

  function liste() {
    var s = null, brut = null;
    try { s = localStorage.getItem(CLE); } catch (e) { return propre(secours); }
    if (s === null) { secours = []; return []; }
    try { brut = JSON.parse(s); } catch (e) { brut = null; }
    var l = propre(brut);
    // Une valeur abîmée, trop longue ou qui nomme une commune inconnue est
    // réécrite propre, sans rien dire : ce n'est pas une action de la personne.
    if (JSON.stringify(l) !== s) ecrire(l);
    secours = l.slice();
    return l;
  }

  function contient(nom) { return liste().indexOf(nom) >= 0; }

  function emettre(cause, nom) {
    var l = liste(), ev, detail = { liste: l, cause: cause || "", nom: nom || "" };
    synchroniser(l);
    try { ev = new CustomEvent(EVENEMENT, { detail: detail }); }
    catch (e) { ev = document.createEvent("CustomEvent"); ev.initCustomEvent(EVENEMENT, false, false, detail); }
    window.dispatchEvent(ev);
  }

  // Rend « ajoutee », « retiree » ou « pleine ». Pleine, la liste ne change
  // pas : c'est à l'appelant de le dire, le bouton le fait de lui-même.
  function basculer(nom) {
    var l = liste(), k = l.indexOf(nom);
    if (typeof nom !== "string" || !nom) return "";
    if (k >= 0) { l.splice(k, 1); ecrire(l); emettre("retiree", nom); return "retiree"; }
    if (l.length >= MAX) return "pleine";
    if (propre([nom]).length === 0) return "";
    l.push(nom); ecrire(l); emettre("ajoutee", nom);
    return "ajoutee";
  }

  function retirer(nom) {
    var l = liste(), k = l.indexOf(nom);
    if (k < 0) return false;
    l.splice(k, 1); ecrire(l); emettre("retiree", nom);
    return true;
  }

  function vider() {
    if (!liste().length) return;
    ecrire([]); emettre("videe", "");
  }

  function surChangement(fn) {
    if (typeof fn !== "function") return;
    window.addEventListener(EVENEMENT, function (e) { fn(e.detail ? e.detail.liste : liste(), e.detail || {}); });
  }

  // Une liste de noms coupée en deux : ceux de la sélection, dans l'ordre où
  // ils ont été gardés, puis les autres, dans l'ordre reçu. Sert aux listes
  // déroulantes : « Ma sélection » d'abord.
  function dAbord(noms, sauf) {
    var l = liste(), choisies = [], autres = [];
    l.forEach(function (n) { if (noms.indexOf(n) >= 0 && n !== sauf) choisies.push(n); });
    noms.forEach(function (n) { if (choisies.indexOf(n) < 0 && n !== sauf) autres.push(n); });
    return { choisies: choisies, autres: autres };
  }

  // ---------- Le bouton « Garder » ----------

  // Un marque-page : vide quand la commune n'est pas gardée, plein quand elle
  // l'est. L'état se lit donc trois fois : la forme, le mot, aria-pressed.
  var ICONE = '<svg class="sel-ic" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">' +
    '<path d="M6.5 3.5h11v17l-5.5-4.2-5.5 4.2z"/></svg>';

  // compact : le mot disparaît à l'écran sur les très petites largeurs, là où
  // le bouton partage une ligne avec un nom de commune. Il reste lu.
  function bouton(nom, options) {
    var on = contient(nom), o = options || {};
    return '<button type="button" class="sel-garder' + (o.compact ? " compact" : "") + (o.classe ? " " + o.classe : "") +
      '" data-garder="' + esc(nom) + '" aria-pressed="' + (on ? "true" : "false") + '"' + (o.tabindex !== undefined ? ' tabindex="' + o.tabindex + '"' : "") + ">" +
      ICONE + '<span class="sel-mot">' + (on ? "Gardée" : "Garder") + '</span><span class="sel-sr"> : ' + esc(nom) + ", ma sélection</span></button>";
  }

  var bulle = null, minuterie = null;
  function fermerBulle() {
    window.clearTimeout(minuterie);
    if (bulle && bulle.parentNode) bulle.parentNode.removeChild(bulle);
    bulle = null;
  }

  // La sélection est pleine : le bouton le dit là où l'on vient de cliquer,
  // au lieu de ne rien faire. La bulle est aussi lue par un lecteur d'écran.
  function dire(b, texte) {
    fermerBulle();
    bulle = document.createElement("div");
    bulle.className = "sel-bulle";
    bulle.setAttribute("role", "status");
    bulle.textContent = texte;
    document.body.appendChild(bulle);
    var r = b.getBoundingClientRect(), large = bulle.offsetWidth, haut = bulle.offsetHeight;
    var x = Math.max(8, Math.min(r.left + r.width / 2 - large / 2, document.documentElement.clientWidth - large - 8));
    // Sous le bouton, ou au-dessus quand le bas de la fenêtre est trop près.
    var y = r.bottom + 8 + haut > window.innerHeight ? r.top - haut - 8 : r.bottom + 8;
    bulle.style.left = Math.round(x + window.pageXOffset) + "px";
    bulle.style.top = Math.round(y + window.pageYOffset) + "px";
    if (window.annoncer) window.annoncer(texte);
    minuterie = window.setTimeout(fermerBulle, 6000);
  }

  function clicGarder(b) {
    var nom = b.getAttribute("data-garder"), r = basculer(nom);
    if (r === "pleine") { dire(b, PLEIN + "."); return; }
    fermerBulle();
    if (!window.annoncer) return;
    var n = liste().length;
    if (r === "ajoutee") window.annoncer(nom + " gardée dans votre sélection : " + n + " sur " + MAX + ".");
    if (r === "retiree") window.annoncer(nom + " retirée de votre sélection.");
  }

  // ---------- La barre ----------

  function aller(panneau) {
    var b = document.getElementById("tab-" + panneau);
    if (b) b.click(); else window.location.hash = "#" + panneau;
  }

  function listeEt(l) { return l.length > 1 ? l.slice(0, -1).join(", ") + " et " + l[l.length - 1] : (l[0] || ""); }

  function cochees(id, l) {
    var c = (choix[id] && choix[id].noms ? choix[id].noms : l.slice(0, MAX_COMPARER)).filter(function (n) { return l.indexOf(n) >= 0; });
    return c.slice(0, MAX_COMPARER);
  }

  function texteChoix(c) {
    if (c.length < 2) return c.length ? "Cochée : " + c[0] + ". Il en faut une deuxième pour comparer." : "Cochez deux ou trois communes.";
    return "Cochées : " + listeEt(c) + "." + (c.length === MAX_COMPARER ? " Trois au plus." : "");
  }

  function htmlBarre(id, l) {
    var h = '<section class="sel-barre" aria-labelledby="sel-t-' + id + '">' +
      '<h2 class="sel-titre" id="sel-t-' + id + '">' + ICONE + "Ma sélection <span>" + l.length + " sur " + MAX + "</span></h2>" +
      '<ul class="sel-puces">';
    l.forEach(function (n) {
      h += '<li><a class="sel-puce" href="#portrait/' + encodeURIComponent(n) + '" title="Lire le portrait de ' + esc(n) + '">' + esc(n) + "</a>" +
        '<button type="button" class="sel-x" data-sel-retirer="' + esc(n) + '" aria-label="Retirer ' + esc(n) + ' de ma sélection" title="Retirer ' + esc(n) + '">' +
        '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" focusable="false"><path d="M2 2l8 8M10 2l-8 8"/></svg></button></li>';
    });
    h += '</ul><div class="sel-actions">';
    var ouvert = !!(choix[id] && choix[id].ouvert) && l.length > MAX_COMPARER;
    if (l.length < 2) {
      h += '<span class="sel-aide">Gardez-en une deuxième pour les comparer.</span>';
    } else if (l.length <= MAX_COMPARER) {
      h += '<button type="button" class="btn petit" data-sel-act="comparer">Comparer</button>';
    } else {
      // Plus de trois : le bouton ouvre le choix, il ne décide pas à la place.
      h += '<button type="button" class="btn petit" data-sel-act="choisir" aria-expanded="' + (ouvert ? "true" : "false") + '" aria-controls="sel-c-' + id + '">Comparer…</button>';
    }
    h += '<button type="button" class="btn ghost petit" data-sel-act="carte">Les voir sur la carte</button>' +
      '<button type="button" class="chip sel-vider" data-sel-act="vider">Vider</button></div>';
    if (l.length > MAX_COMPARER) {
      var c = cochees(id, l);
      h += '<fieldset class="sel-choix" id="sel-c-' + id + '"' + (ouvert ? "" : " hidden") + "><legend>Lesquelles comparer ?</legend>" +
        '<p class="sel-note">La comparaison met deux ou trois communes côte à côte. Les trois premières de votre sélection sont cochées : changez-les ici.</p>' +
        '<div class="sel-cases">';
      l.forEach(function (n) {
        var on = c.indexOf(n) >= 0;
        h += '<label class="sel-case"><input type="checkbox" data-sel-coche="' + esc(n) + '"' + (on ? " checked" : (c.length >= MAX_COMPARER ? " disabled" : "")) + "><span>" + esc(n) + "</span></label>";
      });
      h += '</div><div class="sel-choix-bas"><p class="sel-etat" role="status">' + esc(texteChoix(c)) + "</p>" +
        '<button type="button" class="btn petit" data-sel-act="comparer"' + (c.length < 2 ? " disabled" : "") + ">Comparer les communes cochées</button></div></fieldset>";
    }
    return h + "</section>";
  }

  // Écrit la barre dans chaque emplacement prévu par un module. Vide, la
  // sélection ne montre rien : la barre ne prend de place que si elle sert.
  function poser() {
    var l = liste();
    Array.prototype.forEach.call(document.querySelectorAll("[data-sel-barre]"), function (hote) {
      var id = hote.getAttribute("data-sel-barre") || "x";
      if (!l.length) { hote.innerHTML = ""; hote.hidden = true; delete choix[id]; return; }
      hote.hidden = false;
      hote.innerHTML = htmlBarre(id, l);
    });
  }

  // Après un changement : chaque bouton « Garder » de la page prend son état
  // sur place, sans redessin, pour que le focus reste où il est ; puis les
  // barres. Les modules redessinent eux-mêmes leurs cartes et leurs listes.
  function synchroniser(l) {
    var plein = l.length >= MAX;
    Array.prototype.forEach.call(document.querySelectorAll("[data-garder]"), function (b) {
      var on = l.indexOf(b.getAttribute("data-garder")) >= 0, mot = b.querySelector(".sel-mot");
      b.setAttribute("aria-pressed", on ? "true" : "false");
      if (mot) mot.textContent = on ? "Gardée" : "Garder";
      // Pleine : l'infobulle prévient avant le clic, pour qui a une souris.
      if (plein && !on) b.setAttribute("title", PLEIN); else b.removeAttribute("title");
    });
    // Le focus est dans une barre que l'on va réécrire : on note où, pour le rendre.
    var a = document.activeElement, hote = a && a.closest ? a.closest("[data-sel-barre]") : null;
    var quoi = hote ? (a.getAttribute("data-sel-retirer") !== null ? "x" : (a.getAttribute("data-sel-coche") !== null ? "coche:" + a.getAttribute("data-sel-coche") : "autre")) : "";
    var rang = hote && quoi === "x" ? Array.prototype.indexOf.call(hote.querySelectorAll(".sel-x"), a) : -1;
    poser();
    if (!hote) return;
    var cible = null;
    if (!l.length) {
      // La barre a disparu : le focus va au titre du panneau, pas dans le vide.
      var p = hote.closest ? hote.closest("section.panel") : null;
      cible = p ? p.querySelector("h1") : null;
      if (cible) cible.setAttribute("tabindex", "-1");
    } else if (quoi === "x") {
      var xs = hote.querySelectorAll(".sel-x");
      cible = xs[Math.min(rang, xs.length - 1)] || null;
    } else if (quoi.indexOf("coche:") === 0) {
      Array.prototype.forEach.call(hote.querySelectorAll("[data-sel-coche]"), function (c) { if (c.getAttribute("data-sel-coche") === quoi.slice(6)) cible = c; });
    }
    if (cible) { try { cible.focus({ preventScroll: true }); } catch (e) { cible.focus(); } }
  }

  function comparer(noms) {
    if (noms.length < 2) return;
    window.location.hash = "#portrait/comparer/" + noms.slice(0, MAX_COMPARER).map(encodeURIComponent).join("/");
    // Le bouton cliqué vient de disparaître avec son panneau : le focus va au
    // titre de la comparaison dès qu'il est écrit. Le portrait le fait déjà
    // quand il est ouvert ; à sa première ouverture, c'est ici que cela se joue.
    var essais = 0;
    (function viser() {
      var t = document.getElementById("pt-c-titre"), p = document.getElementById("panel-portrait");
      if (t && p && !p.hidden) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } return; }
      if (essais++ < 40) window.setTimeout(viser, 100);
    })();
  }

  function clicBarre(t, hote) {
    var id = hote.getAttribute("data-sel-barre") || "x", l = liste(), act = t.getAttribute("data-sel-act");
    var nom = t.getAttribute("data-sel-retirer");
    if (nom !== null) {
      retirer(nom);
      if (window.annoncer) window.annoncer(nom + " retirée de votre sélection." + (liste().length ? "" : " Elle est vide."));
      return;
    }
    if (act === "vider") {
      vider();
      if (window.annoncer) window.annoncer("Sélection vidée.");
      return;
    }
    if (act === "choisir") {
      choix[id] = choix[id] || {};
      choix[id].ouvert = !choix[id].ouvert;
      var boite = document.getElementById("sel-c-" + id);
      if (boite) boite.hidden = !choix[id].ouvert;
      t.setAttribute("aria-expanded", choix[id].ouvert ? "true" : "false");
      // Le focus entre dans le choix : au clavier, la suite est juste là.
      if (choix[id].ouvert && boite) { var c0 = boite.querySelector("input:not([disabled])"); if (c0) c0.focus(); }
      return;
    }
    if (act === "comparer") {
      comparer(l.length > MAX_COMPARER ? cochees(id, l) : l);
      return;
    }
    if (act === "carte") {
      // L'onglet des cartes a son propre panier de comparaison, plus large
      // (dix zones, quartiers et communes voisines compris). La sélection y
      // est versée à la demande, elle ne le remplace pas.
      if (window.CARTES && window.CARTES.comparer) window.CARTES.comparer(l);
      aller("cartes");
    }
  }

  function changeBarre(t, hote) {
    var nom = t.getAttribute("data-sel-coche");
    if (nom === null) return;
    var id = hote.getAttribute("data-sel-barre") || "x", l = liste(), c = cochees(id, l), k = c.indexOf(nom);
    if (t.checked && k < 0 && c.length < MAX_COMPARER) c.push(nom);
    else if (!t.checked && k >= 0) c.splice(k, 1);
    choix[id] = { ouvert: true, noms: c };
    // Les cases changent d'état sur place : redessiner ferait perdre le focus.
    Array.prototype.forEach.call(hote.querySelectorAll("[data-sel-coche]"), function (x) {
      var on = c.indexOf(x.getAttribute("data-sel-coche")) >= 0;
      x.checked = on;
      x.disabled = !on && c.length >= MAX_COMPARER;
    });
    var etat = hote.querySelector(".sel-etat"), go = hote.querySelector('.sel-choix [data-sel-act="comparer"]');
    if (etat) etat.textContent = texteChoix(c);
    if (go) go.disabled = c.length < 2;
  }

  // ---------- Le style ----------

  function style() {
    if (document.getElementById("sel-style")) return;
    var s = document.createElement("style");
    s.id = "sel-style";
    s.textContent = [
      ".sel-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
      ".sel-garder{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:0 13px 0 10px;border:1px solid var(--border-fort);border-radius:999px;background:var(--surface);color:var(--text-2);font:inherit;font-size:13.5px;font-weight:550;line-height:1.2;white-space:nowrap;cursor:pointer;transition:border-color .15s,background .15s,color .15s}",
      ".sel-garder:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}",
      ".sel-ic{flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}",
      // Gardée : le marque-page se remplit, le fond et le trait passent à l'accent. La teinte n'est pas seule à le dire.
      ".sel-garder[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}",
      ".sel-garder[aria-pressed=true] .sel-ic{fill:currentColor}",
      ".sel-garder:focus-visible,.sel-puce:focus-visible,.sel-x:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
      ".sel-bulle{position:absolute;z-index:6000;max-width:min(300px,calc(100vw - 16px));padding:9px 13px;border-radius:10px;background:var(--text);color:var(--bg);font-size:13.5px;line-height:1.4;font-weight:550;box-shadow:var(--ombre-m)}",
      // La barre : une bande discrète, pas une carte de plus. Le filet de gauche la rattache au marque-page des boutons.
      "[data-sel-barre]{margin:0 0 22px}",
      ".sel-barre{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:10px 14px;border:1px solid var(--border);border-left:3px solid var(--accent);border-radius:var(--r-s);background:var(--surface)}",
      ".sel-titre{display:flex;align-items:center;gap:7px;margin:0;font-family:var(--sans);font-size:13.5px;line-height:1.3;font-weight:650;letter-spacing:0;color:var(--text);white-space:nowrap}",
      ".sel-titre .sel-ic{fill:var(--accent);stroke:var(--accent)}",
      ".sel-titre span{font-weight:400;font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}",
      ".sel-puces{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;flex:1 1 260px;min-width:0}",
      ".sel-puces li{display:inline-flex;align-items:stretch;max-width:100%;border:1px solid var(--border-fort);border-radius:999px;background:var(--surface-2);overflow:hidden}",
      ".sel-puce{display:inline-flex;align-items:center;min-height:34px;padding:0 4px 0 13px;font-size:13.5px;font-weight:600;line-height:1.2;color:var(--accent);text-decoration:none;overflow-wrap:anywhere}",
      ".sel-puce:hover{text-decoration:underline}",
      ".sel-x{flex:none;display:inline-grid;place-items:center;min-width:32px;min-height:34px;padding:0 9px 0 5px;border:0;background:none;color:var(--muted);cursor:pointer}",
      ".sel-x svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}",
      ".sel-x:hover{color:var(--text);background:var(--border)}",
      ".sel-puce:focus-visible,.sel-x:focus-visible{outline-offset:-2px;border-radius:999px}",
      ".sel-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px}",
      ".sel-actions .btn,.sel-actions .chip{min-height:36px}",
      ".sel-actions .chip:hover{transform:none}",
      ".sel-aide{font-size:13px;line-height:1.4;color:var(--muted)}",
      ".sel-choix{flex:1 1 100%;min-width:0;margin:4px 0 2px;padding:12px 14px;border:1px dashed var(--border-fort);border-radius:var(--r-s)}",
      ".sel-choix legend{padding:0 6px;font-size:13.5px;font-weight:650;color:var(--text)}",
      ".sel-note{margin:0 0 10px;font-size:13px;line-height:1.5;color:var(--text-2)}",
      ".sel-cases{display:flex;flex-wrap:wrap;gap:6px 8px}",
      ".sel-case{display:inline-flex;align-items:center;gap:8px;min-height:40px;margin:0;padding:0 14px 0 11px;border:1px solid var(--border-fort);border-radius:10px;background:var(--surface);font-size:14px;font-weight:500;line-height:1.3;text-transform:none;letter-spacing:0;color:var(--text);cursor:pointer}",
      ".sel-case input{flex:none;width:18px;height:18px;min-height:0;margin:0;padding:0;accent-color:var(--accent)}",
      ".sel-case input:disabled+span{color:var(--muted)}",
      ".sel-choix-bas{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:12px}",
      ".sel-etat{flex:1 1 220px;margin:0;font-size:13.5px;line-height:1.45;color:var(--text-2)}",
      ".sel-choix .btn[disabled]{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}",
      // Au doigt : 44 pixels pour tout ce qui se touche.
      "@media (pointer:coarse){.sel-garder{min-height:44px;padding:0 15px 0 12px}.sel-puce,.sel-x{min-height:44px}.sel-x{min-width:44px}.sel-actions .btn,.sel-actions .chip,.sel-case{min-height:44px}}",
      "@media (max-width:640px){.sel-barre{padding:12px}.sel-titre{flex:1 1 100%}.sel-actions{flex:1 1 100%}.sel-actions .btn{flex:1 1 auto;justify-content:center;text-align:center}}",
      // compact : sur un téléphone étroit, le bouton d'une ligne de liste se réduit au marque-page ; le mot reste lu.
      "@media (max-width:480px){.sel-garder.compact{padding:0;min-width:44px}.sel-garder.compact .sel-mot{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}",
      // Sur le papier, ni la barre ni les boutons : on imprime un portrait ou un budget, pas une liste de courses.
      "@media print{[data-sel-barre],.sel-garder,.sel-bulle{display:none!important}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  // ---------- Les écoutes ----------

  function brancher() {
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      var g = t.closest("[data-garder]");
      if (g) { clicGarder(g); return; }
      if (bulle) fermerBulle();
      var hote = t.closest("[data-sel-barre]"), b = hote ? t.closest("button") : null;
      if (b && hote.contains(b)) clicBarre(b, hote);
    });
    document.addEventListener("change", function (e) {
      var t = e.target, hote = t && t.closest ? t.closest("[data-sel-barre]") : null;
      if (hote) changeBarre(t, hote);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && bulle) fermerBulle(); });
    // Un autre onglet du navigateur a changé la sélection, ou l'a effacée.
    window.addEventListener("storage", function (e) {
      if (e.key === CLE || e.key === null) emettre("ailleurs", "");
    });
  }

  window.SELECTION = {
    max: MAX,
    liste: liste,
    contient: contient,
    basculer: basculer,
    retirer: retirer,
    vider: vider,
    surChangement: surChangement,
    dAbord: dAbord,
    bouton: bouton,
    poser: poser,
    // Le marque-page seul, pour les légendes de carte.
    icone: ICONE,
    messagePlein: PLEIN
  };

  style();
  brancher();
})();
