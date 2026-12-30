// Le texte de assurance-vie/ : les contrats des quatre assureurs dont nous avons lu les pages.
// Ordre alphabétique partout, et la même ligne pour chacun : un assureur mis en avant sans
// le dire tromperait le lecteur. « non publié » veut dire : pas trouvé sur les pages lues.
// Chaque année, en janvier : taux garantis, participation de l'année passée, frais.
var AXA = "https://axa.lu/fr/particuliers/", BAL = "https://www.baloise.lu/fr/particuliers/assurance-vie-epargne-prevoyance/",
  FOY = "https://www.foyer.lu/fr/particuliers/", LAL = "https://www.lalux.lu/fr/particuliers/assurances-vie";
var FIL = "https://www.lalux.lu/fileadmin/mediatheque/documents/compliance/ficheinfofin/Fiche_info_fin_022026_-_easyLIFE_Pension_-_formule_";

module.exports = {
  lu: "29 décembre 2026",
  besoins: [
    ["Payer moins d'impôt et préparer ma retraite", "Contrat de prévoyance-vieillesse", "#retraite"],
    ["Mettre de côté sans bloquer mon argent", "Assurance vie d'épargne", "#epargne"],
    ["Protéger ma famille si je meurs", "Assurance décès", "#deces"],
    ["Couvrir mon prêt immobilier", "Assurance solde restant dû", "#pret"]
  ],
  sections: [
    { id: "retraite", titre: "Préparer sa retraite",
      avant: ["Vous déduisez jusqu'à <b>4 500 €</b> par an de votre revenu imposable, chacun pour un couple. En échange, l'argent est bloqué jusqu'à 60 ans au moins, et 10 ans au minimum. Seules une maladie grave ou une invalidité permettent de le reprendre avant sans perdre l'avantage.",
        "À la sortie, le capital est imposé à la moitié de votre taux. Une rente mensuelle est exonérée pour moitié."],
      cols: ["Où va l'argent", "Garanti", "Frais publiés", "Pour commencer"],
      lignes: [
        ["AXA", "MySmartPension", AXA + "assurance-retraite", ["Taux garanti, fonds, ou les deux", "1,25 % par an, revu tous les 8 ans. Rendement 2025, avant frais : 2,87 %", "Entrée : 4 % au plus. Gestion : 0,6 % par an au plus sur le taux garanti, 1 % sur les fonds", "50 € par mois"]],
        ["Baloise", "Pension Plan", BAL + "epargne-prevoyance-pension-plan.html", ["Fonds, dont des fonds indiciels (ETF)", "Aucune garantie de rendement", "Non publiés sur la page ni dans la brochure", "Non publié"]],
        ["Foyer", "horizon", FOY + "assurance-vie/epargne-retraite/", ["Six fonds, et un support à capital protégé pour la moitié au plus", "Capital protégé sur la part placée dans ce support", "Non publiés sur la page", "Non publié"]],
        ["Lalux", "easyLIFE Pension", LAL + "/easylife-pension", ["Au choix : formule Sécurité ou formule Performance (fonds)", "Sécurité : vos versements, si le contrat dure 10 ans. Rendement 2025 : 2,15 %. Performance : aucune", "Sécurité : déjà comptés dans le capital garanti. Performance : 2 % à l'entrée, puis 0,1 % par mois", "25 € par mois"]]
      ],
      apres: ["Le 2,87 % d'AXA et le 2,15 % de Lalux ne se comparent pas directement : le premier est donné avant les frais. Les rendements passés ne disent rien des suivants.",
        '<a href="{calc}">Calculer ce que la déduction vous rapporte</a>'] },
    { id: "epargne", titre: "Épargner sans bloquer son argent",
      avant: ["Ici, le capital que vous reprenez n'est pas imposé au Luxembourg. Les versements se déduisent aussi, dans la limite de <b>672 €</b> par an et par personne du ménage, si le contrat dure 10 ans et couvre assez le décès. Si vous arrêtez avant, l'impôt économisé est à rendre."],
      cols: ["Où va l'argent", "Garanti", "Reprendre son argent", "Pour commencer"],
      lignes: [
        ["AXA", "Borea Invest", AXA + "assurance-invest", ["Taux garanti ou fonds", "1,75 % par an pendant 8 ans, frais d'entrée déduits d'abord. Rendement net 2025 : 2,60 %", "À tout moment. Des frais sont possibles les trois premières années", "2 500 €"]],
        ["Baloise", "Baloise Life Plan", BAL + "baloise-life-plan.html", ["Taux garanti ou fonds", "Un taux garanti existe, son niveau n'est pas publié", "En partie : après 10 ans, 750 € au moins, en laissant 2 500 €", "Non publié"]],
        ["Foyer", "smartlife", FOY + "assurance-vie/investissement/", ["Quatre formules : 25, 50, 75 ou 100 % en fonds", "Le reste est à taux garanti, son niveau n'est pas publié", "À tout moment, en partie ou en entier", "Non publié"]],
        ["Lalux", "easyLIFE Invest for Future", LAL + "/easylife-invest-for-future", ["Trois formules : Safe, Balanced, Dynamic", "Une part à capital protégé, selon la formule", "En partie ou en entier, avec des montants minimums", "Non publié"]]
      ] },
    { id: "deces", titre: "Protéger sa famille",
      avant: ["Vous choisissez une somme, versée à vos proches si vous mourez pendant le contrat. En général, vous n'épargnez pas : vous payez seulement la protection. Le prix dépend de votre âge et de votre santé : il faut un devis."],
      cols: ["Ce que c'est", "En option", "Récupère-t-on l'argent versé ?"],
      lignes: [
        ["AXA", "Serena", AXA + "assurance-prevoyance-temporaire-deces-invalidite", ["Un capital en cas de décès", "Une rente si vous ne pouvez plus travailler", "Non, si vous êtes en vie à la fin"]],
        ["Baloise", "Assurance décès", BAL + "assurance-deces.html", ["Un capital en cas de décès", "Incapacité de travail, hôpital, accident", "Non précisé sur la page"]],
        ["Foyer", "protect4life", FOY + "assurance-vie/prevoyance/", ["Un capital, ou une rente pour vos enfants jusqu'à 27 ans. Dès 25 € par mois, 10 ans au moins", "Rente d'invalidité, épargne", "Oui, pour la partie épargne si vous la prenez"]],
        ["Lalux", "easyLIFE Prévoyance", LAL + "/easylife-prevoyance", ["Un capital, pour une personne ou pour un couple", "Accident, invalidité totale", "Non précisé sur la page"]]
      ],
      apres: ["Entre parents et enfants, il n'y a pas de droits de succession sur ce capital. Pour un couple marié ou pacsé depuis trois ans avec des enfants communs non plus. Pour un ami ou un compagnon sans PACS, il peut y en avoir."] },
    { id: "pret", titre: "Couvrir son prêt immobilier",
      avant: ["Si vous mourez, l'assurance rembourse ce qui reste à payer à la banque. Les banques la demandent très souvent. <b>Les quatre assureurs en vendent une.</b> Attendez-vous à un questionnaire de santé.",
        "Vous payez chaque année ou en une fois. En une fois, la déduction est bien plus élevée :"],
      cols: ["Seul, sans enfant", "Par enfant, en plus"],
      premier: "Votre âge",
      lignes: [
        ["Jusqu'à 30 ans", "", "", ["6 000 €", "1 200 €"]],
        ["De 31 à 49 ans", "", "", ["6 000 €, plus 480 € par année au-delà de 30 ans", "1 200 €, plus 96 € par année au-delà de 30 ans"]],
        ["50 ans et plus", "", "", ["15 600 €", "3 120 €"]]
      ],
      apres: ["Cela vaut pour votre résidence principale. Si vous payez chaque année, la limite est de 672 € par personne du ménage, avec vos autres assurances.",
        "Votre banque doit accepter un autre assureur que le sien si les garanties sont équivalentes : comparez les prix. Après un cancer, vous n'avez plus à le déclarer si le traitement est fini depuis plus de 5 ans, sans rechute. C'est le « droit à l'oubli », dans la loi depuis novembre 2026, pour une résidence principale et sous conditions.",
        "Les pages : {pages}."] }
  ],
  // Les pages des quatre assureurs sur le solde restant dû, posées à la place de {pages}.
  pages: [["AXA", "https://axa.lu/fr/blog-prevoyance-solde-restant-du"], ["Baloise", BAL + "solde-restant-du.html"], ["Foyer", FOY + "habitation-quotidien/assurance-solde-restant-du/"], ["Lalux", LAL + "/easylife-solde-restant-du"]],
  demander: ["Combien de frais à l'entrée, puis chaque année ? Demandez le total en euros sur 10 ans.", "Quel taux est garanti, et pendant combien de temps ?", "Que se passe-t-il si j'arrête de payer ?", "Que se passe-t-il si je quitte le Luxembourg ?", "Combien êtes-vous payé si je signe ?"],
  frontaliers: "Vous habitez en France, en Belgique ou en Allemagne ? Vous pouvez déduire si vous demandez à être imposé comme un résident. À la sortie, c'est en principe votre pays qui impose.",
  sources: [
    ["Loi du 18 novembre 2026, assurance de prêt et droit à l'oubli", "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a556/jo"],
    ["Impôts, prévoyance-vieillesse", "https://impotsdirects.public.lu/fr/az/p/prevoyance_vieillesse.html"],
    ["Impôts, primes d'assurance déductibles", "https://impotsdirects.public.lu/fr/az/c/cotis_prim.html"],
    ["Loi de l'impôt sur le revenu, articles 111 et 115", "https://impotsdirects.public.lu/dam-assets/fr/legislation/LIR/texte-coordonn-en-vigueur-au-1er-janvier-2025.pdf"],
    ["AXA, fiche financière MySmartPension", "https://axa.lu/sites/axa/files/2026-11/MsP_FIF_102026_FR.pdf"],
    ["Lalux, fiche financière formule Sécurité", FIL + "Securite_-_FR.pdf"],
    ["Lalux, fiche financière formule Performance", FIL + "Performance_-_FR.pdf"],
    ["Baloise, brochure Pension Plan", "https://www.baloise.lu/dam/baloise-lu/1890/particulier/documents/brochures/pension-plan/PensionPlan-Brochure-FR-01-26.pdf"]
  ]
};
