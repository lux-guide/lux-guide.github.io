/* Capacité d'emprunt : les aides de l'État.

   Un résumé d'abord, le détail ensuite. Chaque aide tient en une ligne : son
   nom, ce qu'elle vaut pour la situation saisie, le plafond de revenu qu'elle
   impose, et l'endroit où elle se demande. Ces trois réponses suffisent à
   savoir lesquelles regarder. La ligne s'ouvre ensuite sur ses conditions,
   ses pièces et les liens officiels.

   ui.js calcule le plan à chaque saisie et l'envoie par l'événement
   « emprunt:plan ». Ce module l'écrit dans #e-aides, et ne calcule que ce qui
   est propre aux aides (plafonds de revenu, prêt retenu pour la subvention).

   Ajouter une aide : un objet de plus dans la liste de aides(), à sa place
   dans l'ordre d'un achat (l'acte, les aides du Guichet unique, l'impôt). */
(function () {
  "use strict";

  var zone = document.getElementById("e-aides");
  if (!zone) return;

  // Plafonds de revenu de la prime d'accession à la propriété, moyenne des
  // revenus 2024 et 2025, logement.public.lu, page du 5 février 2026.
  var PRIME_PLAFONDS = { seul: 52233.65, couple: 78345.72, enfants: [99239.18, 120132.64, 141026.10], parEnfantSup: 15665.33 };
  // Garantie de l'État, guichet.lu, page du 17 février 2026, valeurs 2025.
  var GARANTIE = { seul: 101874.03, plusieurs: 141048.97, plafond: 303862, part: 0.40 };

  var COMMUNIQUE = "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/07-juillet/16-meisch-roth-booster-wunnengsbau2.html";
  var GUICHET_UNIQUE = "Guichet unique des aides au logement";
  var RESERVEE = "résidence principale seulement";

  function el(t, c, txt) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function eur(n) { return Math.round(n).toLocaleString("fr-FR") + " €"; }
  function pct(n) { return (n * 100).toFixed(1).replace(".", ",") + " %"; }

  // ---------- Les aides, avec ce qui s'applique au cas saisi ----------

  function aides(o, plan) {
    var P = window.SIM.params();
    var enf = o.enfants;
    var locatif = o.situation === "locatif";
    var aktMax = P.bellegenAkt * o.acquereurs;
    var plafondPrime = enf > 0
      ? (enf <= 3 ? PRIME_PLAFONDS.enfants[enf - 1] : PRIME_PLAFONDS.enfants[2] + (enf - 3) * PRIME_PLAFONDS.parEnfantSup)
      : (o.acquereurs > 1 ? PRIME_PLAFONDS.couple : PRIME_PLAFONDS.seul);
    var plafondGarantie = o.acquereurs > 1 ? GARANTIE.plusieurs : GARANTIE.seul;
    var garantieMax = Math.min(GARANTIE.plafond, GARANTIE.part * (plan.prix + plan.frais.total));
    var plafondSubv = (o.jeune ? P.subvPlafondPretJeune : P.subvPlafondPret) + enf * P.subvMajorationEnfant;
    var pretRetenu = Math.min(plan.emprunt, plafondSubv);
    var membres = o.acquereurs + enf;

    return [
      { id: "akt",
        titre: "Bëllegen Akt, le crédit d'impôt chez le notaire",
        chiffre: locatif ? "0 €" : eur(plan.frais.akt),
        quoi: locatif ? "habitation personnelle seulement" : "de droits d'acte en moins",
        plafond: "Aucun",
        ou: "Notaire, rien à demander",
        sous: locatif ? "Réservé à l'habitation personnelle, rien pour du locatif."
          : "Sur " + eur(plan.frais.droitsBruts) + " de droits, plafond " + eur(aktMax) + " pour " + o.acquereurs + (o.acquereurs > 1 ? " acquéreurs." : " acquéreur."),
        paras: ["Les droits d'enregistrement et de transcription font " + pct(P.droitsEnregistrement + P.droitsTranscription)
            + " du prix. L'État en abandonne jusqu'à " + eur(P.bellegenAkt) + " par acquéreur, une fois dans la vie, et ce qui n'est pas utilisé reste "
            + "disponible pour un achat suivant. Sans condition de revenu ni de prix.",
          { h: "Conditions", l: ["Occuper le logement soi-même dans les 2 ans de l'acte, 4 ans pour un terrain à bâtir.",
                                 "Y rester au moins 2 ans de suite. Louer avant, même en partie, oblige à rembourser le crédit.",
                                 "Un minimum de 100 € de droits reste toujours perçu."] },
          { h: "Démarche", l: ["Rien à demander : le notaire l'inscrit dans l'acte et le déduit du décompte.",
                               "La loi du 18 décembre 2026 a porté le crédit de 40 000 à 45 000 € pour les actes signés depuis le 16 juillet 2026. Si votre acte, signé entre cette date et la publication de la loi, a été compté à 40 000 €, la différence se demande en remboursement à l'Administration de l'enregistrement."] }],
        liens: [{ t: "Guichet.lu, la fiche", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-indirectes/credit-impot-actes-notaries.html" },
                { t: "Administration de l'enregistrement", u: "https://pfi.public.lu/fr/citoyen/enregistrement/credit-impot.html" },
                { t: "Loi du 18 décembre 2026, 45 000 €", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a676/jo" },
                { t: "Communiqué du 16 juillet 2026", u: COMMUNIQUE }] },

      { id: "plan",
        titre: "Achat sur plan : les droits sur le terrain seul",
        chiffre: "3 ans",
        quoi: "depuis le 16 juillet 2026",
        plafond: "Aucun",
        ou: "Notaire, puis remboursement",
        sous: "Pour les ventes en état futur d'achèvement signées depuis le 16 juillet 2026.",
        paras: ["Quand la construction est achevée à 80 % au plus le jour de l'acte, les droits d'enregistrement et de transcription ne portent que sur la valeur "
            + "du terrain, plus sur la partie construction. Sur un appartement neuf, la construction fait souvent la plus grande part du prix : "
            + "l'économie dépasse alors le Bëllegen Akt lui-même, et les deux se cumulent.",
          { h: "Démarche", l: ["Mesure annoncée par le gouvernement, projet de loi en cours : le notaire perçoit les droits pleins et l'excédent se demande en remboursement une fois la loi publiée.",
                               "Demander au promoteur la ventilation terrain et construction dans l'acte."] }],
        liens: [{ t: "Communiqué du 16 juillet 2026", u: COMMUNIQUE }] },

      { id: "tva",
        titre: "TVA logement à 3 %, sur le neuf et les travaux",
        chiffre: "jusqu'à " + eur(P.tvaLogementPlafond),
        quoi: "de TVA en moins",
        plafond: "Aucun",
        ou: "Avec l'entreprise, avant les travaux",
        sous: "Soit 14 points de TVA sur environ " + eur(P.tvaLogementPlafond / 0.14) + " de travaux hors taxe.",
        paras: ["Le taux normal est de 17 %. Pour créer ou rénover la résidence principale, il descend à 3 % sur les travaux, "
            + "jusqu'à ce que l'avantage atteigne " + eur(P.tvaLogementPlafond) + " sur la vie du logement. Un appartement acheté sur plan en profite "
            + "sur sa part construction, un logement ancien sur ses travaux de rénovation.",
          { h: "Conditions", l: ["Le logement sert d'habitation principale pendant au moins 2 ans, sinon l'avantage se rembourse avec les intérêts légaux.",
                                 "L'habitation principale occupe plus des trois quarts de la surface, sinon l'avantage est proportionnel.",
                                 "Le neuf mis en location n'y a plus droit depuis 2024, la rénovation d'un logement loué si."] },
          { h: "Démarche et pièces", l: ["Application directe : la demande se dépose avant le début des travaux, signée par l'entreprise et par vous, et la facture arrive à 3 %.",
                                         "Remboursement : après paiement à 17 %, dans les 5 ans, pour au moins 3 000 € hors taxe et 6 mois de factures.",
                                         "Formulaires sur Guichet.lu, à envoyer au bureau d'imposition Luxembourg 12 de l'Administration de l'enregistrement. Le solde d'avantage restant sur un logement se consulte sur MyGuichet.",
                                         "Un doublement du plafond à 100 000 € a été annoncé en juin 2026, sous réserve de l'accord de la Commission européenne : pas encore applicable."] }],
        liens: [{ t: "Guichet.lu, remboursement ou application directe", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-indirectes/remboursement-tva-taux-reduit.html" },
                { t: "Formulaire d'application directe", u: "https://guichet.public.lu/dam-assets/catalogue-formulaires/logement-aides/application-tva/demande-application-fr.pdf" },
                { t: "Formulaire de remboursement", u: "https://guichet.public.lu/dam-assets/catalogue-formulaires/logement-aides/remboursement-tva/remboursement-tva-fr.pdf" }] },

      { id: "prime",
        titre: "Prime d'accession à la propriété",
        chiffre: locatif ? "0 €" : "500 à 10 000 €",
        quoi: locatif ? RESERVEE : "versés une fois",
        plafond: eur(plafondPrime) + " par an",
        ou: GUICHET_UNIQUE,
        sous: "Selon le revenu et la composition du ménage, + 40 % en copropriété ou maison en rangée, + 15 % en jumelée.",
        paras: ["Une aide en capital, versée une fois, pour un ménage qui achète ou construit sa résidence principale avec un prêt hypothécaire "
            + "et dont le revenu reste sous un plafond. Pour votre ménage, tel que saisi, ce plafond est de " + eur(plafondPrime)
            + " par an, revenu moyen des deux années précédentes, au sens de la loi sur les aides au logement.",
          { h: "Conditions", l: ["Résider au Luxembourg depuis plus de 3 mois, être inscrit au registre national.",
                                 "Ne posséder aucun autre logement, même à l'étranger, au-delà d'un tiers en indivision.",
                                 "Habiter le logement au moins 2 ans. Toutes les aides en capital réunies ne dépassent pas 35 000 € par personne."] },
          { h: "Démarche et pièces", l: ["Demande dans l'année qui suit l'acte notarié, au Guichet unique des aides au logement, 11 rue de Hollerich à Luxembourg, tél. 8002 1010.",
                                         "Pièce d'identité, déclaration de composition du ménage (formulaire L/A21), déclaration sur l'honneur (A92), certificats de salaire des 2 années, copie de l'acte, certificat de prêt de la banque."] }],
        liens: [{ t: "Guichet.lu, la fiche et le formulaire", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-capital/prime-construction-acquisition.html" },
                { t: "Logement.lu, les plafonds de revenu", u: "https://logement.public.lu/fr/proprietaire/obtenir-aide-achat-construction/prime-accession-propriete.html" }] },

      { id: "subvention",
        titre: "Subvention d'intérêt, chaque année",
        chiffre: locatif ? "0 point" : "0,25 à 3,50 points",
        quoi: locatif ? RESERVEE : "de taux pris en charge",
        plafond: "Barème de la loi",
        ou: GUICHET_UNIQUE,
        sous: "Sur un prêt retenu jusqu'à " + eur(plafondSubv) + " pour votre ménage.",
        paras: ["Une aide qui suit le prêt pendant toute sa durée, versée à la banque ou à vous, selon le revenu et le nombre d'enfants. "
            + "Sur votre emprunt, la part retenue serait de " + eur(pretRetenu) + " : à 1 point de subvention, cela fait "
            + eur(pretRetenu * 0.01 / 12) + " par mois en moins. Le plafond de prêt est passé à 250 000 € le 16 juillet 2026, "
            + "majoré de 30 000 € par enfant, et à 300 000 € quand tous les acquéreurs ont 35 ans ou moins.",
          { h: "Conditions", l: ["Résidence principale occupée au moins 2 ans après le premier versement, et tant que l'aide court.",
                                 "Revenu du ménage sous le plafond de la loi, revu chaque année. La subvention ne dépasse jamais le taux du prêt."] },
          { h: "Démarche et pièces", l: ["Demande à tout moment de l'année au Guichet unique des aides au logement, puis renouvelée.",
                                         "Pièce d'identité, L/A21, A92, acte notarié, certificat de prêt, justificatifs de revenus.",
                                         "La fiche Guichet.lu du 19 février 2026 affiche encore l'ancien plafond de 200 000 € : le communiqué du gouvernement fait foi pour les demandes depuis le 16 juillet 2026."] }],
        liens: [{ t: "Guichet.lu, la fiche et le formulaire", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-interet/subvention-interet.html" },
                { t: "Communiqué du 16 juillet 2026", u: COMMUNIQUE }] },

      { id: "garantie",
        titre: "Garantie de l'État, quand l'apport manque",
        chiffre: locatif ? "0 €" : "jusqu'à " + eur(plan.prix > 0 ? garantieMax : GARANTIE.plafond),
        quoi: locatif ? RESERVEE : "de prêt garantis",
        plafond: eur(plafondGarantie) + " par an",
        ou: "La banque dépose la demande",
        sous: "L'État se porte garant de la part du prêt au-delà de 60 % du coût, dans la limite de 40 % et de " + eur(GARANTIE.plafond) + ".",
        paras: ["Elle remplace l'apport que la banque exige d'un ménage qui a épargné régulièrement mais pas assez. Revenu maximal : "
            + eur(plafondGarantie) + " par an pour " + (o.acquereurs > 1 ? "plusieurs emprunteurs" : "un emprunteur seul") + ", valeurs 2025.",
          { h: "Conditions", l: ["Avoir épargné au moins 3 ans sur un compte de la même banque, avec un solde qui a monté d'au moins 1 000 € nets par an.",
                                 "Un prêt hypothécaire qui finance au moins 60 % du coût du projet, pour la résidence principale.",
                                 "Aucun autre logement possédé au-delà d'un tiers en indivision."] },
          { h: "Démarche et pièces", l: ["La banque introduit la demande en votre nom.",
                                         "Historique du compte d'épargne sur 3 ans, compromis ou acte, plan de financement et conditions du prêt, justificatifs de revenus, formulaires L/A21 et A92.",
                                         "Les pièces manquantes se fournissent dans les 3 mois, sinon le dossier est classé."] }],
        liens: [{ t: "Guichet.lu, la fiche et le formulaire", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-capital/garantie-etat.html" }] },

      { id: "interets",
        titre: "Déduire les intérêts du prêt de l'impôt",
        chiffre: plan.interetsAn1 > 0 ? "≈ " + eur(plan.interetsAn1) : "selon le prêt",
        quoi: "d'intérêts déductibles la première année",
        plafond: "Aucun",
        ou: "Déclaration d'impôt annuelle",
        sous: "Les intérêts se déduisent en entier les deux premières années.",
        paras: ["Ensuite le plafond dépend de l'ancienneté d'occupation et se multiplie par le nombre de membres du ménage : pour "
            + membres + (membres > 1 ? " personnes" : " personne") + ", " + eur(4000 * membres) + " par an les années 3 à 6, puis "
            + eur(3000 * membres) + ", puis " + eur(2000 * membres) + ". Cela passe par la déclaration annuelle, pas par la paie.",
          { h: "À prévoir", l: ["Garder le certificat d'intérêts que la banque envoie chaque début d'année.",
                                "L'assurance solde restant dû est déductible aussi, et une prime unique l'est avec un plafond majoré : demandez le décompte à l'assureur."] }],
        liens: [{ t: "La fiche du guide sur la déduction", u: "#fiche/interets", interne: true },
                { t: "Administration des contributions directes", u: "https://impotsdirects.public.lu/fr/az/i/inter_debit.html" }] }
    ];
  }

  // ---------- L'écriture : une ligne de résumé, qui s'ouvre sur le détail ----------

  var COLONNES = ["Aide", "Pour votre situation", "Plafond de revenu", "Où la demander"];
  var ouvertes = {};   // les lignes ouvertes le restent quand le calcul se refait

  function deuxLignes(classe, fort, leger) {
    var c = el("span", classe);
    c.appendChild(el("b", null, fort));
    if (leger) c.appendChild(el("i", null, leger));
    return c;
  }

  function ligne(a) {
    var d = el("details", "aide-l");
    d.open = !!ouvertes[a.id];
    d.addEventListener("toggle", function () { ouvertes[a.id] = d.open; });

    var s = el("summary");
    var l = el("div", "aide-ligne");
    // « Bëllegen Akt, le crédit d'impôt chez le notaire » : le nom, puis ce que c'est.
    var m = /^(.*?)(?:,| :) (.*)$/.exec(a.titre);
    l.appendChild(deuxLignes("a-nom", m ? m[1] : a.titre, m ? m[2] : ""));
    l.appendChild(deuxLignes("a-montant", a.chiffre, a.quoi));
    var p = el("span", "a-plafond", a.plafond), o = el("span", "a-ou", a.ou);
    p.setAttribute("data-t", COLONNES[2]);
    o.setAttribute("data-t", COLONNES[3]);
    l.appendChild(p);
    l.appendChild(o);
    s.appendChild(l);
    d.appendChild(s);

    var det = el("div", "aide-detail");
    // Deux colonnes : ce que c'est, puis ce qu'il faut remplir et fournir.
    var intro = el("div"), regles = el("div");
    if (a.sous) intro.appendChild(el("p", "sous", a.sous));
    a.paras.forEach(function (x) {
      if (typeof x === "string") { intro.appendChild(el("p", null, x)); return; }
      var bloc = el("div", "a-bloc");
      bloc.appendChild(el("h4", null, x.h));
      var ul = el("ul");
      x.l.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      bloc.appendChild(ul);
      regles.appendChild(bloc);
    });
    det.appendChild(intro);
    det.appendChild(regles);
    var liens = el("p", "liens");
    a.liens.forEach(function (x) {
      var lien = el("a", null, x.t);
      lien.href = x.u;
      if (!x.interne) { lien.target = "_blank"; lien.rel = "noopener noreferrer"; }
      liens.appendChild(lien);
    });
    det.appendChild(liens);
    d.appendChild(det);
    return d;
  }

  function ecrire(o, plan) {
    zone.innerHTML = "";
    if (o.situation === "locatif") {
      zone.appendChild(el("p", "notice small aides-locatif",
        "Ces aides visent la résidence principale. Pour un achat locatif, il ne reste que la déduction "
        + "des intérêts et des charges du revenu locatif, et le régime d'amortissement accéléré annoncé le 16 juillet 2026 "
        + "(6 % par an pendant 6 ans jusqu'à 600 000 € par immeuble), à confirmer par la loi."));
    }
    var tete = el("div", "aide-ligne aides-tete");
    tete.setAttribute("aria-hidden", "true");
    COLONNES.forEach(function (c) { tete.appendChild(el("span", null, c)); });
    zone.appendChild(tete);
    aides(o, plan).forEach(function (a) { zone.appendChild(ligne(a)); });
  }

  document.addEventListener("emprunt:plan", function (e) { ecrire(e.detail.o, e.detail.plan); });
})();
