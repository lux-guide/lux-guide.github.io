// Illustrations des tuiles de l'accueil, une par outil.
//
// Les photos de categorie ne disaient pas ce que fait l'outil, et neuf photos
// pour treize tuiles donnaient deux fois le meme sapin sur une rangee. Chaque
// dessin est ici une miniature de ce que l'outil affiche vraiment : on le
// reconnait avant d'avoir lu le titre.
//
// Une seule grammaire pour toute la serie : meme cadre (320 x 180), memes
// rayons, memes epaisseurs, des aplats et un accent. Aucune couleur n'est
// ecrite en dur, tout passe par les classes de app/visuels.css qui lisent les
// variables du theme, pour que le clair et le sombre suivent sans rien faire.
// La rampe de bleus des cartes du site y est reprise elle aussi, pour que la
// miniature annonce la vraie carte.
//
// Purement decoratif : aria-hidden, et aucun texte a lire, seulement des
// formes et quelques chiffres.

(function () {
  "use strict";

  // La rampe des cartes du site, du plus clair au plus fonce : six classes,
  // vo-b0 a vo-b5, dont les teintes sont dans app/visuels.css. Elles y ont une
  // variante pour le theme sombre, ou le bleu le plus fonce de la vraie carte
  // se confondait avec le fond du cadre.

  // Le contour reel du pays (lignes/lu_polygon.json), simplifie a une
  // cinquantaine de points et ramene dans une boite de 98 x 140. Fige ici :
  // rien n'est charge a l'affichage.
  var PAYS = "M0 54L6 58L1 63L2 74L7 74L11 87L16 87L19 90L16 97L22 99L14 112L17 116L9 122L12 122L14 128L29 132L30 139L38 140L40 136L45 139L48 131L62 127L78 138L76 124L80 119L77 116L84 107L86 98L96 87L95 75L98 72L90 69L85 71L77 63L73 66L71 60L61 54L60 44L57 45L56 41L54 44L54 38L49 35L46 24L49 10L46 9L47 4L42 2L40 6L36 0L28 2L28 10L20 13L15 29L10 32L13 38L5 42Z";

  function svg(corps) {
    return '<svg class="vo" viewBox="0 0 320 180" aria-hidden="true" focusable="false">' + corps + "</svg>";
  }

  // Barre de texte factice : un trait arrondi, jamais de vrai mot.
  function barre(cls, x, y, l, h) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="' + (h / 2) + '"/>';
  }

  function coche(cls, x, y) {
    return '<path class="' + cls + '" d="M' + (x - 6) + " " + y + 'l4 5l8-9"/>';
  }

  function croix(cls, x, y) {
    return '<path class="' + cls + '" d="M' + (x - 5) + " " + (y - 5) + "l10 10M" + (x + 5) + " " + (y - 5) + 'l-10 10"/>';
  }

  // Le pays decoupe en zones : des polygones qui couvrent toute la boite,
  // rognes par le contour. id distingue les deux cartes de la page, un
  // clipPath devant etre unique dans le document.
  function pays(id, x, y, zones) {
    var s = '<g transform="translate(' + x + " " + y + ')">' +
      '<clipPath id="' + id + '"><path d="' + PAYS + '"/></clipPath>' +
      '<g clip-path="url(#' + id + ')"><rect class="vo-b2" x="-2" y="-2" width="102" height="145"/>';
    zones.forEach(function (z) {
      s += '<polygon class="vo-zone vo-b' + z[1] + '" points="' + z[0] + '"/>';
    });
    return s + '</g><path class="vo-bord" d="' + PAYS + '"/></g>';
  }

  // ---------- Parcours : des etapes dans l'ordre, les premieres cochees ----------

  function parcours() {
    var s = '<path class="vo-f" d="M66 38V143"/><path class="vo-f vo-f-ok" d="M66 38V73"/>';
    var ys = [38, 73, 108, 143], larg = [78, 96, 110, 64];
    ys.forEach(function (y, i) {
      s += '<rect class="vo-c' + (i === 2 ? " vo-c-a" : "") + '" x="92" y="' + (y - 13) + '" width="170" height="26" rx="8"/>';
      s += barre(i === 2 ? "vo-t" : "vo-l", 106, y - 3, larg[i], 6);
      if (i < 2) {
        s += '<circle class="vo-ok" cx="66" cy="' + y + '" r="11"/>' + coche("vo-f vo-f-s", 65, y);
      } else if (i === 2) {
        s += '<circle class="vo-c vo-c-a" cx="66" cy="' + y + '" r="10"/><circle class="vo-a" cx="66" cy="' + y + '" r="4"/>';
      } else {
        s += '<circle class="vo-c" cx="66" cy="' + y + '" r="10"/>';
      }
    });
    return svg(s);
  }

  // ---------- Fiches : une pile de cartes, chacune son filet de couleur ----------

  function fiches() {
    function carte(x, y, cls) {
      return '<rect class="vo-c" x="' + x + '" y="' + y + '" width="168" height="110" rx="8"/>' +
        '<path class="' + cls + '" d="M' + x + " " + (y + 7) + "a8 8 0 0 1 8-8h152a8 8 0 0 1 8 8v-1z" + '"/>';
    }
    return svg(
      carte(96, 22, "vo-a3") + carte(76, 35, "vo-a2") + carte(56, 48, "vo-a") +
      barre("vo-s", 70, 68, 46, 10) +
      barre("vo-t", 70, 90, 116, 8) +
      barre("vo-l", 70, 111, 140, 5) + barre("vo-l", 70, 123, 128, 5) + barre("vo-l", 70, 135, 88, 5)
    );
  }

  // ---------- Questions et reponses : une question, sa reponse verifiee ----------

  function faq() {
    return svg(
      '<path class="vo-c" d="M56 26h126a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-100l-16 14v-14h-10a12 12 0 0 1-12-12v-28a12 12 0 0 1 12-12z"/>' +
      '<circle class="vo-s" cx="70" cy="52" r="12"/><text class="vo-n vo-n-a" x="70" y="57">?</text>' +
      barre("vo-t", 92, 43, 86, 7) + barre("vo-l", 92, 57, 58, 5) +
      '<path class="vo-a" d="M138 96h126a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-10v14l-16-14h-100a12 12 0 0 1-12-12v-32a12 12 0 0 1 12-12z"/>' +
      barre("vo-sf", 142, 111, 92, 6) + barre("vo-sf vo-att", 142, 123, 108, 5) + barre("vo-sf vo-att", 142, 135, 60, 5) +
      '<circle class="vo-sf" cx="256" cy="134" r="9"/>' + coche("vo-f vo-f-a", 255, 134)
    );
  }

  // ---------- Simulateur : du brut au net, le net mis en avant ----------

  function simulateur() {
    function retenue(y, l1, l2) {
      return '<path class="vo-f vo-f-m vo-fin" d="M56 ' + (y + 2.5) + 'h7"/>' +
        barre("vo-l", 70, y, l1, 5) + barre("vo-l", 192 - l2, y, l2, 5);
    }
    return svg(
      '<rect class="vo-c" x="40" y="22" width="168" height="136" rx="8"/>' +
      barre("vo-t", 56, 40, 52, 7) + barre("vo-t", 148, 40, 44, 7) +
      retenue(62, 44, 28) + retenue(78, 62, 22) + retenue(94, 36, 26) +
      '<path class="vo-f vo-fin" d="M56 112H192"/>' +
      '<rect class="vo-s" x="50" y="121" width="148" height="28" rx="7"/>' +
      barre("vo-a", 60, 131.5, 30, 7) + barre("vo-a", 136, 129.5, 54, 11) +
      '<rect class="vo-l" x="236" y="22" width="40" height="28" rx="5"/>' +
      '<rect class="vo-a2" x="236" y="53" width="40" height="30" rx="5"/>' +
      '<rect class="vo-a" x="236" y="86" width="40" height="72" rx="5"/>'
    );
  }

  // ---------- Mon budget : la cascade, du brut au reste à vivre ----------

  function budget() {
    // Chaque barre part de là où la précédente s'arrête, et la dernière, ce
    // qui reste, est la seule en couleur pleine.
    function lien(x, y) { return '<path class="vo-f vo-f-m vo-fin vo-tirets" d="M' + x + " " + y + 'v12"/>'; }
    return svg(
      '<rect class="vo-c" x="36" y="20" width="248" height="140" rx="8"/>' +
      '<rect class="vo-m" x="54" y="36" width="212" height="11" rx="3"/>' + lien(208, 46) +
      '<rect class="vo-a3" x="208" y="57" width="58" height="11" rx="3"/>' + lien(132, 67) +
      '<rect class="vo-a2" x="132" y="78" width="76" height="11" rx="3"/>' + lien(98, 88) +
      '<rect class="vo-a2 vo-att" x="98" y="99" width="34" height="11" rx="3"/>' +
      '<path class="vo-f vo-fin" d="M54 121H266"/>' +
      '<rect class="vo-s" x="48" y="127" width="224" height="26" rx="7"/>' +
      '<rect class="vo-a" x="54" y="133" width="44" height="14" rx="3"/>' + barre("vo-a", 212, 134.5, 50, 11)
    );
  }

  // ---------- Comparateur : une grille, des oui et des non, une colonne retenue ----------

  function comparateur() {
    var s = '<rect class="vo-c" x="36" y="24" width="248" height="132" rx="8"/>' +
      '<rect class="vo-s vo-s-a" x="172" y="31" width="50" height="118" rx="7"/>';
    var cols = [147, 197, 247], ys = [80, 109, 138], larg = [52, 40, 58];
    var oui = [[1, 0, 1], [1, 1, 1], [0, 1, 0]];
    cols.forEach(function (cx, c) {
      s += barre(c === 1 ? "vo-a" : "vo-l", cx - 15, 44, 30, 8);
      ys.forEach(function (y, r) {
        s += oui[c][r] ? coche("vo-f vo-f-ok", cx - 1, y) : croix("vo-f vo-f-w", cx, y);
      });
    });
    ys.forEach(function (y, r) {
      s += '<path class="vo-f vo-fin" d="M50 ' + (y - 15) + 'H270"/>' + barre("vo-m", 50, y - 3, larg[r], 6);
    });
    return svg(s);
  }

  // ---------- Avantages : un montant, et s'il vient seul ou s'il se demande ----------

  function avantages() {
    return svg(
      '<circle class="vo-c vo-c-2" cx="262" cy="74" r="17"/>' +
      '<circle class="vo-c vo-c-2" cx="246" cy="116" r="26"/><text class="vo-n vo-n-2 vo-n-g" x="246" y="124">€</text>' +
      '<rect class="vo-c" x="40" y="30" width="184" height="120" rx="8"/>' +
      '<circle class="vo-a" cx="68" cy="58" r="14"/><text class="vo-n" x="68" y="63">%</text>' +
      barre("vo-t", 92, 49, 88, 7) + barre("vo-l", 92, 63, 58, 5) +
      barre("vo-t", 54, 86, 82, 13) +
      '<rect class="vo-ok-doux" x="54" y="116" width="74" height="22" rx="11"/>' + coche("vo-f vo-f-ok vo-fin2", 69, 127) + barre("vo-ok", 82, 124.5, 36, 5) +
      '<rect class="vo-w-doux" x="136" y="116" width="74" height="22" rx="11"/>' +
      '<path class="vo-f vo-f-w vo-fin2" d="M146 127h10m-4-4l4 4l-4 4"/>' + barre("vo-w", 164, 124.5, 36, 5)
    );
  }

  // ---------- Epargne et retraite : ce que l'on verse, et ce que cela devient ----------

  function epargne() {
    var s = "", hauts = [136, 133, 128, 120, 108, 92, 72];
    hauts.forEach(function (y, i) {
      s += '<rect class="vo-s vo-s-b" x="' + (68 + 28 * i) + '" y="' + y + '" width="16" height="' + (146 - y) + '" rx="3"/>';
    });
    return svg(
      s + '<path class="vo-f" d="M52 30V146H280"/>' +
      '<path class="vo-f vo-f-m vo-fin vo-tirets" d="M262 34V146"/>' +
      '<path class="vo-f vo-f-a vo-gros" d="M64 130C130 126 202 104 262 48"/>' +
      '<circle class="vo-c vo-c-a vo-gros" cx="262" cy="48" r="7"/>' +
      '<path class="vo-a" d="M262 22h20l-5 7l5 7h-20z"/>'
    );
  }

  // ---------- Trouver ma commune : la carte en classes, et le classement ----------

  function trouver() {
    var zones = [
      ["-2,-2 100,-2 100,30 -2,34", 0], ["-2,34 50,31 48,58 -2,62", 1], ["50,31 100,30 100,60 48,58", 2],
      ["-2,62 48,58 52,84 -2,90", 3], ["48,58 100,60 100,88 52,84", 1], ["-2,90 30,87 34,142 -2,142", 2],
      ["30,87 52,84 66,104 60,142 34,142", 5], ["52,84 100,88 100,142 60,142 66,104", 4]
    ];
    var s = pays("vo-lu-t", 40, 20, zones) + '<circle class="vo-c vo-c-a" cx="88" cy="129" r="5"/>';
    var ys = [50, 90, 130], notes = [84, 62, 42];
    ys.forEach(function (y, i) {
      s += '<circle class="' + (i ? "vo-c" : "vo-a") + '" cx="176" cy="' + y + '" r="12"/>' +
        '<text class="vo-n' + (i ? " vo-n-m" : "") + '" x="176" y="' + (y + 4.7) + '">' + (i + 1) + "</text>" +
        barre("vo-t", 198, y - 10, [58, 72, 46][i], 6) +
        barre("vo-l vo-att", 198, y + 3, 86, 6) + barre(i ? "vo-a vo-att2" : "vo-a", 198, y + 3, notes[i], 6);
    });
    return svg(s);
  }

  // ---------- Comprendre une commune : une commune entouree, et ses phrases ----------
  // Chaque ligne de texte porte un chiffre, la pastille bleue, et sous elle le
  // trait du classement avec le losange a la place de la commune.

  function portrait() {
    var zones = [["-2,-2 100,-2 100,142 -2,142", 0], ["30,64 60,60 64,92 34,96", 5]];
    var s = pays("vo-lu-p", 40, 20, zones) + '<circle class="vo-rayon" cx="87" cy="98" r="25"/>';
    var ys = [46, 88, 130], avant = [34, 20, 44], apres = [38, 52, 26], rang = [86, 38, 60];
    ys.forEach(function (y, i) {
      var cx = 178 + rang[i], cy = y + 8.5;
      s += barre("vo-t", 176, y - 10, avant[i], 6) + barre("vo-a", 182 + avant[i], y - 11, 24, 8) +
        barre("vo-t", 212 + avant[i], y - 10, apres[i], 6) + barre("vo-l vo-att", 176, y + 7, 110, 3) +
        '<rect class="vo-a" x="' + (cx - 4) + '" y="' + (cy - 4) + '" width="8" height="8" transform="rotate(45 ' + cx + " " + cy + ')"/>';
    });
    return svg(s);
  }

  // ---------- Comparer des logements : des adresses numerotees, un rayon autour ----------

  function carte() {
    function epingle(cls, x, y, n) {
      return '<g transform="translate(' + x + " " + y + ')"><path class="' + cls + ' vo-ep" d="M0 0C-9-11-13-17-13-23a13 13 0 1 1 26 0C13-17 9-11 0 0z"/>' +
        '<text class="vo-n" x="0" y="-18.5">' + n + "</text></g>";
    }
    return svg(
      '<clipPath id="vo-carte-c"><rect x="36" y="20" width="248" height="140" rx="8"/></clipPath>' +
      '<rect class="vo-c" x="36" y="20" width="248" height="140" rx="8"/>' +
      '<g clip-path="url(#vo-carte-c)">' +
      '<path class="vo-f vo-f-doux" d="M30 136C90 112 150 156 290 118"/>' +
      '<path class="vo-f vo-route" d="M30 62C100 54 170 92 290 78M112 16C124 66 100 112 132 164M214 16C204 62 236 108 222 164"/>' +
      "</g>" +
      '<circle class="vo-rayon" cx="122" cy="94" r="46"/>' +
      '<circle class="vo-a2" cx="96" cy="72" r="4"/><circle class="vo-a3" cx="150" cy="112" r="4"/>' +
      '<circle class="vo-ok" cx="98" cy="118" r="4"/><circle class="vo-a2" cx="146" cy="68" r="4"/>' +
      epingle("vo-a", 122, 98, 1) + epingle("vo-m", 232, 72, 2) + epingle("vo-m", 208, 142, 3) +
      '<rect class="vo-c vo-c-ext" x="36" y="20" width="248" height="140" rx="8"/>'
    );
  }

  // ---------- Bus, tram et train : les arrets colores par temps de trajet ----------

  function lignes() {
    // Trois lignes qui se croisent a la destination. Chaque arret prend la
    // couleur de son temps de trajet, comme dans l'outil : vert tout pres,
    // ambre ensuite, gris au-dela. Le vert est ce que l'on vient chercher.
    var teinte = ["vo-ok", "vo-w", "vo-m"];
    var arrets = [
      [82, 30, 2], [124, 30, 1],
      [56, 120, 2], [90, 120, 1], [150, 82, 0],
      [236, 82, 0], [270, 82, 1],
      [200, 116, 0], [236, 138, 1], [272, 138, 2],
      [268, 38, 1]
    ];
    // Les minutes d'un arret : une pastille au-dessus de lui, et sa pointe.
    function minutes(cls, x, y, l, n) {
      return '<rect class="' + cls + '" x="' + (x - l / 2) + '" y="' + (y - 34) + '" width="' + l + '" height="20" rx="10"/>' +
        '<path class="' + cls + '" d="M' + (x - 5) + " " + (y - 15) + 'h10l-5 6z"/>' +
        '<text class="vo-n" x="' + x + '" y="' + (y - 19.4) + '">' + n + "</text>";
    }
    var s = '<path class="vo-f vo-ligne" d="M60 30H148L200 82V116L222 138H288M36 120H92L130 82H288M268 22V50L236 82"/>';
    arrets.forEach(function (a) {
      s += '<circle class="vo-arret ' + teinte[a[2]] + '" cx="' + a[0] + '" cy="' + a[1] + '" r="7.5"/>';
    });
    // La destination : le seul point cercle d'accent, et son rayon de marche.
    s += '<circle class="vo-rayon" cx="200" cy="82" r="20"/>' +
      '<circle class="vo-c vo-c-a vo-gros" cx="200" cy="82" r="11"/><circle class="vo-a" cx="200" cy="82" r="4.5"/>';
    s += minutes("vo-ok", 150, 82, 28, 8) + minutes("vo-w", 236, 138, 34, 25);
    // La legende : les trois tranches, dans une pastille au lieu du filet de
    // 6 px d'avant, qui ne se voyait pas a la taille d'une tuile.
    s += '<rect class="vo-c" x="36" y="142" width="118" height="22" rx="11"/>';
    [0, 1, 2].forEach(function (k) {
      s += '<circle class="' + teinte[k] + '" cx="' + (52 + 36 * k) + '" cy="153" r="5"/>' +
        barre("vo-l", 61 + 36 * k, 150.5, 12 + 4 * k, 5);
    });
    return svg(s);
  }

  // ---------- Les communes : la carte par classes, et la serie dans le temps ----------

  function cartes() {
    var zones = [
      ["-2,-2 100,-2 100,27 -2,27", 1], ["-2,27 48,21 40,43 -2,49", 0], ["48,21 100,27 100,49 40,43", 2],
      ["-2,49 26,49 34,71 -2,71", 1], ["26,49 58,49 66,71 34,71", 3], ["58,49 100,49 100,71 66,71", 1],
      ["-2,71 40,71 32,93 -2,93", 2], ["40,71 70,71 62,93 32,93", 4], ["70,71 100,71 100,93 62,93", 2],
      ["-2,93 22,93 30,116 -2,116", 3], ["22,93 50,87 58,110 30,116", 5], ["50,87 74,93 82,116 58,110", 4],
      ["74,93 100,93 100,116 82,116", 1], ["-2,116 38,116 30,143 -2,143", 2], ["38,116 68,116 60,143 30,143", 3],
      ["68,116 100,116 100,143 60,143", 5]
    ];
    return svg(
      pays("vo-lu-c", 186, 20, zones) +
      '<rect class="vo-c" x="34" y="34" width="132" height="112" rx="8"/>' +
      barre("vo-t", 48, 48, 52, 6) +
      '<path class="vo-f vo-fin" d="M48 74H152M48 100H152M48 126H152"/>' +
      '<path class="vo-f vo-f-m" d="M50 122L74 120L98 113L122 111L148 103"/>' +
      '<path class="vo-f vo-f-a vo-gros" d="M50 116L74 108L98 110L122 92L148 72"/>' +
      '<circle class="vo-c vo-c-a vo-gros" cx="148" cy="72" r="5"/>'
    );
  }

  // ---------- Ou jouer : une balancoire, un toboggan ----------

  function jeux() {
    return svg(
      '<path class="vo-f vo-gros" d="M36 150H288"/>' +
      '<path class="vo-f vo-f-m vo-gros" d="M58 150L72 46H140L154 150"/>' +
      '<path class="vo-f vo-f-m vo-fin2" d="M96 46L84 108M118 46L106 113"/>' +
      '<path class="vo-f vo-f-2 vo-tres" d="M80 107L111 114"/>' +
      '<circle class="vo-s vo-s-a" cx="176" cy="138" r="11"/>' +
      '<path class="vo-f vo-f-m vo-gros" d="M204 150V62M230 150V62M204 102H230M204 119H230M204 136H230"/>' +
      '<path class="vo-a3" d="M194 62L217 40L240 62z"/>' +
      '<path class="vo-f vo-f-a vo-tres" d="M232 84C256 86 258 140 288 144"/>' +
      '<path class="vo-f vo-f-t vo-gros" d="M196 84H238"/>'
    );
  }

  window.VISUELS_OUTILS = {
    parcours: parcours(),
    fiches: fiches(),
    faq: faq(),
    budget: budget(),
    simulateur: simulateur(),
    comparateur: comparateur(),
    avantages: avantages(),
    epargne: epargne(),
    trouver: trouver(),
    portrait: portrait(),
    carte: carte(),
    lignes: lignes(),
    cartes: cartes(),
    jeux: jeux()
  };
})();
