// Mes échéances : quelques dates, et les délais à ne pas manquer.
//
// Le même catalogue sert deux fois, comme les lettres : _outils/pages.js en tire la
// page echeances/, lisible sans script ; ici, les dates données la rendent
// personnelle, avec un fichier d'agenda à télécharger.
//
// Chaque délai vient de la page citée dans `s`, lue le 27 décembre 2026. Quand le
// texte compte à partir d'un acte que l'on ne demande pas (la voiture : six mois
// après la déclaration d'arrivée), on part de la date la plus tôt : la date
// affichée ne peut être qu'en avance.
(function (racine) {
  "use strict";
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], CLE = "luxguide.echeances.v1";
  var G = "https://guichet.public.lu/fr/citoyens/";
  var S = {
    commune: ["Guichet.lu, déclarer son arrivée ou son déménagement", G + "citoyennete/changement-adresse/depart-arrivee-commune.html"],
    voiture: ["Guichet.lu, immatriculer sa voiture en s'installant", G + "transport/transports-individuels/vehicule-motorise/immatriculer-vehicule/vehicule-demenagement-transfrontalier.html"],
    permis: ["Guichet.lu, permis de conduire étranger", G + "transport/transports-individuels/permis-conduire/international/transcription-enregistrement-permis.html"],
    chien: ["Guichet.lu, détention d'un chien", G + "famille-education/animaux/detention-chien.html"],
    bail: ["Guichet.lu, résilier un bail", G + "logement/location/contrat-litige/resiliation-bail.html"],
    loi: ["Loi modifiée du 21 septembre 2006 sur le bail d'habitation", "https://logement.public.lu/dam-assets/documents/legislation/lois/bl-loi-modifiee-du-21-09-2006.pdf"],
    naissance: ["Guichet.lu, déclarer une naissance", G + "famille-education/parents/naissance-adoption/declarer-naissance.html"],
    allocation: ["Guichet.lu, allocation de naissance", G + "famille-education/parents/allocation-naissance/allocation-naissance.html"],
    maternite: ["Guichet.lu, congé de maternité", G + "travail/conges-jours-feries/situation-personnelle/conge-maternite.html"],
    paternite: ["Guichet.lu, congé de paternité", "https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/situation-perso/conge-paternite.html"],
    parental: ["Guichet.lu, congé parental", G + "travail/conges-jours-feries/situation-personnelle/conge-parental.html"],
    chomage: ["Guichet.lu, indemnité de chômage d'un salarié résident", G + "travail/chomage/indemnites-chomage/residents/salarie.html"],
    assurance: ["Loi modifiée du 27 juillet 1997 sur le contrat d'assurance", "https://www.caa.lu/uploads/documents/files/Loi_ContratAssurance_1997-07-27_coord_2025-11-25.pdf"],
    bourse: ["Guichet.lu, aide financière pour études supérieures", G + "aides/famille-education/aides-etudes/aide-financiere.html"],
    impot: ["ACD, questions des résidents", "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/residents.html"]
  };

  function lire(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ""); return m && +m[1] > 1999 ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dit(d) { return (d.getDate() === 1 ? "1er" : d.getDate()) + " " + MOIS[d.getMonth()] + " " + d.getFullYear(); }
  // Le 31 mai moins trois mois est le 28 février, pas le 3 mars.
  function mois(d, n) {
    var r = new Date(d.getFullYear(), d.getMonth() + n, 1), fin = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(d.getDate(), fin)); return r;
  }
  function jours(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // [clé, question, options]. Une option : [clé, libellé] pour une case, ou
  // [clé, libellé, choix]. Elles n'apparaissent qu'une fois la date donnée.
  var EVENEMENTS = [
    ["arrivee", "Mon arrivée au Luxembourg", [["tiers", "Ma nationalité", [["", "Union européenne ou pays assimilé"], ["1", "Un autre pays"]]], ["auto", "J'amène une voiture"], ["permis", "Mon permis vient d'un pays hors de l'Espace économique européen"], ["chien", "J'ai un chien"]]],
    ["demenage", "Mon déménagement dans le pays", [["auto2", "J'ai une voiture"], ["chien2", "J'ai un chien"]]],
    ["bail", "La fin écrite dans mon bail", [["preavis", "Préavis écrit dans le bail", [["3", "3 mois"], ["4", "4 mois"], ["6", "6 mois"]]]]],
    ["cles", "La remise des clés du logement quitté", []],
    ["naissance", "La naissance, prévue ou passée", []],
    ["parental", "Le début voulu du second congé parental", []],
    ["emploi", "La fin de mon emploi", []],
    ["assurance", "L'échéance d'une assurance", []],
    ["etudes", "Études supérieures", null]
  ];

  // quand : le délai en clair. d(date, options) : le jour. debut : c'est un « à partir du ».
  var REGLES = [
    { e: "arrivee", id: "commune", t: "Déclarer l'arrivée à la commune", quand: "Dans les 8 jours, ou 3 jours si vous n'êtes pas citoyen de l'Union", d: function (a, o) { return jours(a, o.tiers ? 3 : 8); },
      n: "Avec une pièce d'identité pour chacun. La commune donne le certificat de résidence.", f: ["arrivee", "Les huit premiers jours"], s: S.commune },
    { e: "arrivee", id: "sejour", t: function (o) { return !o ? "Régler le séjour de plus de trois mois" : o.tiers ? "Demander le titre de séjour" : "Remplir la déclaration d'enregistrement à la commune"; }, quand: "Dans les 90 jours. Hors Union : au plus tard 3 mois avant la fin du visa D", d: function (a) { return jours(a, 90); },
      n: "C'est une seconde démarche : la déclaration d'arrivée ne la remplace pas.", f: ["arrivee", "Les huit premiers jours"], s: S.commune },
    { e: "arrivee", id: "chien", si: "chien", t: "Déclarer le chien à la commune", quand: "Dans le mois", d: function (a) { return mois(a, 1); }, n: "Le plus simple est de le faire en même temps que votre arrivée.", f: ["animaux", "Les animaux"], s: S.chien },
    { e: "arrivee", id: "voiture", si: "auto", t: "Immatriculer la voiture au Luxembourg", quand: "Dans les 6 mois de la déclaration d'arrivée", d: function (a) { return mois(a, 6); }, n: "Commencez par l'assurance : l'attestation fait partie du dossier.", f: ["vehicule", "Immatriculer son véhicule"], s: S.voiture },
    { e: "arrivee", id: "permis-debut", si: "permis", debut: true, t: "Faire transcrire le permis de conduire", quand: "Possible après 185 jours de résidence", d: function (a) { return jours(a, 185); }, n: "La demande ne peut pas partir plus tôt.", f: ["permis", "Le permis de conduire"], s: S.permis },
    { e: "arrivee", id: "permis-fin", si: "permis", t: "Avoir demandé la transcription du permis", quand: "Dans les 12 mois de l'arrivée", d: function (a) { return mois(a, 12); }, n: "Après cette date, le permis perd sa validité ici et il faut passer un examen de contrôle.", f: ["permis", "Le permis de conduire"], s: S.permis },
    { e: "demenage", id: "adresse", t: "Déclarer la nouvelle adresse à la commune", quand: "Dans les 8 jours", d: function (a) { return jours(a, 8); }, n: "À la commune du nouveau logement, qui prévient l'ancienne.", f: ["demenager", "Déménager dans le pays"], s: S.commune },
    { e: "demenage", id: "carte-grise", si: "auto2", t: "Faire changer l'adresse sur la carte grise", quand: "Dans le mois", d: function (a) { return mois(a, 1); }, n: "Auprès de la SNCA.", f: ["demenager", "Déménager dans le pays"], s: S.commune },
    { e: "demenage", id: "chien-commune", si: "chien2", t: "Déclarer le chien à la nouvelle commune", quand: "Dans le mois, si vous changez de commune", d: function (a) { return mois(a, 1); }, n: "Avec le récépissé de l'ancienne commune.", f: ["animaux", "Les animaux"], s: S.chien },
    { e: "bail", id: "conge", t: "Donner congé au propriétaire", quand: "Avant la fin du bail, selon le préavis écrit : 3 mois en général", d: function (a, o) { return mois(a, -(+o.preavis || 3)); }, n: "Sans lettre à temps, le bail continue sans date de fin : vous pourrez partir plus tard, avec trois mois de préavis. Postez-la quelques jours plus tôt.", f: ["bail", "Le bail"], l: ["conge-bail", "La lettre de congé"], s: S.bail },
    { e: "cles", id: "garantie", debut: true, t: "Réclamer la première moitié de la garantie", quand: "Due au plus tard un mois après la remise des clés", d: function (a) { return jours(mois(a, 1), 1); }, n: "Si l'état des lieux de sortie est conforme et qu'aucun loyer n'est dû. Rien reçu\u00a0? Envoyez une mise en demeure.", f: ["bail", "Le bail"], l: ["garantie", "La lettre de mise en demeure"], s: S.loi },
    { e: "naissance", id: "conge-parental", t: "Demander le premier congé parental à l'employeur", quand: "2 mois avant le congé de maternité, qui débute 8 semaines avant le terme", d: function (a) { return mois(jours(a, -56), -2); }, n: "En recommandé. Il se prend juste après le congé de maternité, par l'un des deux parents.", f: ["conge_parental", "Congé parental"], l: ["conge-parental", "La lettre de demande"], s: S.parental },
    { e: "naissance", id: "certificat", debut: true, t: "Faire établir le certificat qui indique le terme", quand: "Dans les 12 dernières semaines de la grossesse, pas avant", d: function (a) { return jours(a, -84); }, n: "À envoyer à la CNS et à l'employeur.", f: ["conge_parental", "Congé parental"], s: S.maternite },
    { e: "naissance", id: "second-parent", t: "Annoncer les dates du congé de paternité à l'employeur", quand: "2 mois avant les dates prévues", d: function (a) { return mois(a, -2); }, n: "Par écrit. La date est calculée pour un congé pris dès la naissance.", f: ["conge_parental", "Congé parental"], s: S.paternite },
    { e: "naissance", id: "prenatal", debut: true, t: "Début du congé de maternité", quand: "8 semaines avant le terme", d: function (a) { return jours(a, -56); }, n: "Calculé sur le terme prévu.", f: ["conge_parental", "Congé parental"], s: S.maternite },
    { e: "naissance", id: "declarer", t: "Déclarer la naissance", quand: "Dans les 10 jours, le jour de l'accouchement ne compte pas", d: function (a) { return jours(a, 10); }, n: "À la commune où l'enfant est né. Si le dernier jour tombe un week-end ou un jour férié, le délai va au jour ouvrable suivant.", f: ["allocations", "Les allocations familiales"], s: S.naissance },
    { e: "naissance", id: "paternite", t: "Avoir pris les 10 jours de congé de paternité", quand: "Dans les 2 mois de la naissance", d: function (a) { return mois(a, 2); }, n: "Le congé peut se prendre en plusieurs fois.", f: ["conge_parental", "Congé parental"], s: S.paternite },
    { e: "naissance", id: "allocation", t: "Demander l'allocation prénatale et l'allocation de naissance", quand: "Dans l'année qui suit la naissance", d: function (a) { return mois(a, 12); }, n: "Il faut avoir passé les examens médicaux obligatoires.", f: ["allocations", "Les allocations familiales"], s: S.allocation },
    { e: "parental", id: "second-conge", t: "Demander le second congé parental à l'employeur", quand: "4 mois avant le début souhaité", d: function (a) { return mois(a, -4); }, n: "En recommandé. Le congé doit débuter avant les 6 ans de l'enfant.", f: ["conge_parental", "Congé parental"], l: ["conge-parental", "La lettre de demande"], s: S.parental },
    { e: "emploi", id: "chomage", t: "Demander l'indemnité de chômage à l'ADEM", quand: "Dans les 4 semaines, si vous habitez au Luxembourg", d: function (a) { return jours(a, 28); }, n: "Inscrivez-vous dès le lendemain de la fin du contrat. Frontalier, inscrivez-vous dans votre pays.", f: ["chomage", "Le chômage"], s: S.chomage },
    { e: "assurance", id: "resilier", t: "Résilier l'assurance", quand: "30 jours avant l'échéance de la prime", d: function (a) { return jours(a, -30); }, n: "En recommandé, une fois le nouveau contrat prêt.", f: ["assurance_habitation", "L'assurance habitation"], l: ["resilier-assurance", "La lettre de résiliation"], s: S.assurance },
    { e: "etudes", id: "bourse-hiver", t: "Demander la bourse du semestre d'hiver", quand: "Chaque année, au plus tard le 30 novembre", an: [11, 30], n: "Une demande tardive est refusée. Un dossier incomplet se complète ensuite.", f: ["etudes", "L'aide pour études supérieures"], s: S.bourse },
    { e: "etudes", id: "bourse-ete", t: "Demander la bourse du semestre d'été", quand: "Chaque année, au plus tard le 31 mai", an: [5, 31], n: "Chaque semestre a sa propre demande.", f: ["etudes", "L'aide pour études supérieures"], s: S.bourse },
    { e: "", id: "impot", t: function (o, an) { return "Déposer la déclaration d'impôt" + (an ? " des revenus " + (an - 1) : ""); }, quand: "Au plus tard le 31 décembre de l'année suivante", an: [12, 31], n: "Si vous devez en faire une, ou si vous y gagnez.", f: ["declaration_impot", "La déclaration d'impôt"], s: S.impot }
  ];

  // Les délais d'une situation, triés. `v` : les dates et les options saisies.
  function calculer(v, auj) {
    var l = [];
    REGLES.forEach(function (r) {
      if (r.si && !v[r.si]) return;
      var j;
      if (r.an) {
        if (r.e && !v[r.e]) return;
        j = new Date(auj.getFullYear(), r.an[0] - 1, r.an[1]);
        if (j < auj) j = new Date(auj.getFullYear() + 1, r.an[0] - 1, r.an[1]);
        // La première déclaration porte sur l'année d'arrivée.
        var ar = r.id === "impot" && lire(v.arrivee);
        if (ar && ar.getFullYear() >= j.getFullYear()) j = new Date(ar.getFullYear() + 1, 11, 31);
      } else {
        var a = lire(v[r.e]); if (!a) return;
        j = r.d(a, v);
      }
      l.push({ r: r, j: j, titre: typeof r.t === "function" ? r.t(v, j.getFullYear()) : r.t, passe: j < auj });
    });
    return l.sort(function (x, y) { return x.j - y.j; });
  }

  // ---------- Le fichier d'agenda ----------
  // Une ligne tient en 75 octets, la suite commence par une espace (RFC 5545).
  function plier(t) {
    var o = [], c = "", n = 0;
    Array.from(t).forEach(function (x) { var p = unescape(encodeURIComponent(x)).length; if (n + p > 74) { o.push(c); c = " "; n = 1; } c += x; n += p; });
    return o.concat(c).join("\r\n");
  }
  // `X` : les mots d'une autre langue, sinon le français.
  function agenda(l, maintenant, X) {
    function net(t) { return t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,"); }
    function plat(d) { return iso(d).replace(/-/g, ""); }
    var t = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vivre au Luxembourg//Echeances//FR", "CALSCALE:GREGORIAN"];
    l.forEach(function (x) {
      t.push("BEGIN:VEVENT", "UID:" + x.r.id + "-" + plat(x.j) + "@lux-guide.github.io", "DTSTAMP:" + maintenant.toISOString().replace(/[-:]|\.\d+/g, ""), "DTSTART;VALUE=DATE:" + plat(x.j), "DTEND;VALUE=DATE:" + plat(jours(x.j, 1)),
        "SUMMARY:" + net((x.r.debut ? X ? X.ui.des : "Dès aujourd'hui : " : X ? X.ui.der : "Dernier jour : ") + x.titre), "DESCRIPTION:" + net((X ? X.r[x.r.id].slice(1).join(". ") + " " + X.ui.source + ": " : x.r.quand + ". " + x.r.n + " Source : ") + x.r.s[1]), "TRANSP:TRANSPARENT");
      if (!x.r.debut) t.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + net(x.titre), "TRIGGER:-P7D", "END:VALARM");
      t.push("END:VEVENT");
    });
    return t.concat("END:VCALENDAR").map(plier).join("\r\n") + "\r\n";
  }

  racine.ECHEANCES = { evenements: EVENEMENTS, regles: REGLES, calculer: calculer, agenda: agenda, esc: esc };
  if (typeof document === "undefined" || !document.getElementById || !document.getElementById("ec")) return;

  // ---------- La page ----------
  var zone = document.getElementById("ec"), form = zone.querySelector("form"), res = zone.querySelector(".ec-res"), barre = zone.querySelector(".ec-barre");
  var auj = new Date(); auj = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate());
  // Dans une autre langue, la page porte ses mots. Les dates données sont gardées sous la
  // même clé : elles suivent la personne d'une langue à l'autre.
  var autre = document.getElementById("ec-l"), X = autre && JSON.parse(autre.textContent), LA = document.documentElement.lang;
  function ui(k, fr) { return X ? X.ui[k] : fr; }
  function nommer(l) {
    if (X) l.forEach(function (x) { var t = X.r[x.r.id][0]; x.titre = typeof t === "string" ? t : x.r.id === "impot" ? t[1].replace("{0}", x.j.getFullYear() - 1) : t[V.tiers ? 1 : 2]; });
    return l;
  }
  function jour(d) { return X ? d.toLocaleDateString({ en: "en-GB", pt: "pt-PT" }[LA] || LA, { day: "numeric", month: "long", year: "numeric" }) : dit(d); }
  var V = {}; try { V = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) {}

  function formulaire() {
    form.innerHTML = EVENEMENTS.map(function (e) {
      if (X) e = [e[0], X.ev[e[0]][0], e[2] && e[2].map(function (o, i) { var m = X.ev[e[0]][i + 1]; return o[2] ? [o[0], m[0], o[2].map(function (c, j) { return [c[0], m[j + 1]]; })] : [o[0], m]; })];
      if (!e[2]) return '<label class="ec-case seul"><input type="checkbox" data-k="' + e[0] + '"' + (V[e[0]] ? " checked" : "") + "> " + ui("etudiant", "Un étudiant dans la famille") + "</label>";
      return '<div class="ec-ev"><label for="ec-' + e[0] + '">' + esc(e[1]) + '</label><input type="date" id="ec-' + e[0] + '" data-k="' + e[0] + '" min="2000-01-01" max="2099-12-31" value="' + esc(V[e[0]] || "") + '">' +
        (e[2].length ? '<div class="ec-opt" data-pour="' + e[0] + '"' + (lire(V[e[0]]) ? "" : " hidden") + ">" + e[2].map(function (o) {
          if (o[2]) return "<label>" + esc(o[1]) + '<select data-k="' + o[0] + '">' + o[2].map(function (c) { return '<option value="' + c[0] + '"' + ((V[o[0]] || "") === c[0] ? " selected" : "") + ">" + esc(c[1]) + "</option>"; }).join("") + "</select></label>";
          return '<label class="ec-case"><input type="checkbox" data-k="' + o[0] + '"' + (V[o[0]] ? " checked" : "") + "> " + esc(o[1]) + "</label>";
        }).join("") + "</div>" : "") + "</div>";
    }).join("") + '<p class="hint">' + ui("garde", "Vos dates restent dans ce navigateur.") + ' <button type="button" class="ec-vider">' + ui("effacer", "Tout effacer") + "</button></p>";
  }
  function reste(j) {
    var n = Math.round((j - auj) / 864e5);
    if (X) return n === 0 ? X.ui.auj : n === 1 ? X.ui.demain : n < 0 ? X.ui.passe : n < 60 ? X.ui.jours.replace("{0}", n) : X.ui.mois.replace("{0}", Math.round(n / 30.44));
    return n === 0 ? "aujourd'hui" : n === 1 ? "demain" : n < 0 ? "passé" : n < 60 ? "dans " + n + " jours" : "dans " + Math.round(n / 30.44) + " mois";
  }
  function ligne(x) {
    var r = x.r, n = Math.round((x.j - auj) / 864e5), m = X && X.r[r.id];
    return '<li class="' + (!x.passe && !r.debut && n <= 14 ? "proche" : "") + '"><p class="ec-date"><b>' + jour(x.j) + "</b><span>" + (x.passe && r.debut ? ui("depuis", "possible depuis") : reste(x.j)) + "</span></p><div><h3>" + esc(x.titre) + "</h3><p>" + esc(m ? m[1] : r.quand) + ". " + esc(m ? m[2] : r.n) + '</p><p class="ec-liens">' +
      (m ? (r.l ? '<a href="' + X.lettres[r.l[0]][0] + '">' + ui("lettre") + ": " + esc(X.lettres[r.l[0]][1]) + "</a>" : "") + '<a href="' + X.fiches[r.f[0]][0] + '">' + ui("guide") + ": " + esc(X.fiches[r.f[0]][1]) + '</a><a href="' + r.s[1] + '" target="_blank" rel="noopener" hreflang="fr">' + ui("source") + "</a></p></div></li>" :
      (r.l ? '<a href="../lettres/#' + r.l[0] + '">' + esc(r.l[1]) + "</a>" : "") + '<a href="../fiches/' + r.f[0].replace(/_/g, "-") + '.html">Fiche : ' + esc(r.f[1]) + '</a><a href="' + r.s[1] + '" target="_blank" rel="noopener">Source</a></p></div></li>');
  }
  function peindre() {
    var l = nommer(calculer(V, auj)), suite = l.filter(function (x) { return !x.passe; }), vieux = l.filter(function (x) { return x.passe; });
    var perso = l.some(function (x) { return x.r.e; });
    // Une démarche en retard passe devant : c'est la plus pressée.
    res.innerHTML = (vieux.length ? '<div class="ec-retard"><h2 tabindex="-1">' + ui("retard", "Date passée, est-ce fait\u00a0?") + '</h2><p class="hint">' + ui("retardAide", "Si la démarche reste à faire, faites-la maintenant, ou demandez à l'administration ce qui est encore possible.") + "</p><ol>" + vieux.map(ligne).join("") + "</ol></div>" : "") +
      '<h2 tabindex="-1">' + (perso ? ui("calendrier", "Votre calendrier") : ui("prochaine", "La prochaine date, pour tous")) + "</h2>" +
      (perso && suite.length ? '<p class="ec-actions"><button type="button" class="btn ec-ics">' + ui("ajouter", "Ajouter à mon agenda") + '</button><span class="hint">' + ui("ics", "Un fichier pour Google Agenda, Apple ou Outlook, avec un rappel une semaine avant chaque date limite.") + "</span></p>" : "") +
      (suite.length ? "<ol>" + suite.map(ligne).join("") + "</ol>" : "");
    var s = suite[0];
    barre.hidden = !perso;
    barre.querySelector("b").textContent = s ? suite.length + " " + (suite.length > 1 ? ui("avn", "dates à venir") : ui("av1", "date à venir")) : vieux.length + " " + (vieux.length > 1 ? ui("pan", "dates passées") : ui("pa1", "date passée"));
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  // « change » pour une date : à la frappe, l'année passe par 0002 puis 0020.
  form.addEventListener("change", function (e) {
    var k = e.target.getAttribute("data-k"); if (!k) return;
    var val = e.target.type === "checkbox" ? (e.target.checked ? "1" : "") : e.target.value;
    if (val) V[k] = val; else delete V[k];
    var o = form.querySelector('[data-pour="' + k + '"]'); if (o) o.hidden = !lire(V[k]);
    try { localStorage.setItem(CLE, JSON.stringify(V)); } catch (x) {}
    peindre();
  });
  zone.addEventListener("click", function (e) {
    if (e.target.closest(".ec-vider")) {
      V = {}; try { localStorage.removeItem(CLE); } catch (x) {}
      formulaire(); peindre(); form.querySelector("input").focus();
    } else if (e.target.closest(".ec-ics")) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([agenda(nommer(calculer(V, auj)).filter(function (x) { return !x.passe; }), new Date(), X)], { type: "text/calendar;charset=utf-8" }));
      a.download = ui("nom", "mes-echeances-luxembourg") + ".ics";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    } else if (e.target.closest(".ec-barre button")) {
      res.scrollIntoView({ block: "start" }); res.querySelector("h2").focus({ preventScroll: true });
    }
  });
  zone.hidden = false; formulaire(); peindre();
})(typeof window !== "undefined" ? window : this);
