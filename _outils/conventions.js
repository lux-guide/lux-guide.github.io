// Les conventions collectives obligatoires pour tout un secteur. Le texte de la
// page lois/conventions.html, mis en forme par _outils/pages.js.
//
// La liste vient des règlements « portant déclaration d'obligation générale » du
// Journal officiel ; la convention est en annexe. Plusieurs annexes sont des pages
// scannées, lues par reconnaissance de texte puis relues à l'œil pour chaque chiffre
// repris ici. Le détail de la méthode est dans le ticket 056.
//
// Secteur : nom, dernier jour de la convention, dates, adresse, puis trois cases [ce qu'on retient, le
// détail] : congé, prime de fin d'année, bon à savoir. Une prime qui n'est pas dans
// le texte se dit « pas dans le texte » : une entreprise peut en verser une quand même.
"use strict";
var R = "https://legilux.public.lu/eli/etat/leg/rgd/", RIEN = "Pas dans le texte";
// Hôpitaux : la valeur du point à l'indice 100, après les deux dernières hausses.
var POINT_FHL = 2.4173333 * 1.015 * 1.0069;

module.exports = {
  lu: "28 décembre 2026 et le 1er janvier 2027",
  secteurs: [
    { nom: "Aide, soins et secteur social", fin: "2027-12-31", dates: "2025 à 2027", u: R + "2025/06/27/a273/jo", cases: [
      ["34 jours", "36 à partir de l'année de vos 50 ans, 37 à partir de celle de vos 55 ans."],
      ["Un mois", "Un douzième des salaires de base de l'année."],
      ["Samedi récupéré", "Un jour férié qui tombe un samedi ou un dimanche devient un jour de congé."]] },
    { nom: "Assistance en escale (aéroport)", fin: "2027-12-31", dates: "2025 à 2027", u: R + "2025/10/16/a455/jo", cases: [
      ["30 jours", "1 de plus après 5 ans de service, puis 1 de plus tous les 5 ans, jusqu'à 6. 1 jour encore dès 55 ans."],
      ["13e mois", "33 % du salaire de décembre la 2e année, 66 % la 3e, 100 % ensuite."],
      ["Congé sans solde", "Possible sur demande, jusqu'à deux ans, avec l'accord de l'employeur."]] },
    { nom: "Assurances", fin: "2026-12-31", dates: "2024 à 2026", u: R + "2024/07/24/a330/jo", cases: [
      ["26 jours + 9,5", "9,5 jours de repos s'ajoutent au congé. 1 jour de plus de 50 à 54 ans, 2 dès 55 ans."],
      ["13e mois", "Le traitement de base de décembre."],
      ["Veille de Noël", "Elle est chômée."]] },
    { nom: "Autobus et autocars privés", fin: "2026-12-31", dates: "2024 à 2026", u: R + "2024/06/04/a242/jo", cases: [
      ["26 jours", "2 de plus après 25 ans d'ancienneté."],
      ["13e mois", "Pour les chauffeurs, versé par douzièmes chaque mois, après un an d'ancienneté."],
      ["Chèques-repas", "Un par jour travaillé d'au moins 6 heures."]] },
    { nom: "Banques", fin: "2026-12-31", dates: "2024 à 2026", u: R + "2025/07/03/a290/jo", cases: [
      ["26 jours + 8,5", "8,5 jours de repos s'ajoutent au congé. 1 jour de plus de 45 à 49 ans, 2,5 de 50 à 54 ans, 3,5 dès 55 ans."],
      ["13e mois", "La rémunération de base de décembre, avec la prime d'ancienneté."],
      ["Vendredi saint", "Il est chômé, comme l'après-midi de la veille de Noël."]] },
    { nom: "Bâtiment", fin: "2025-12-31", dates: "2025", u: R + "2025/06/30/a276/jo", cases: [
      ["28 jours", "Une partie se prend pendant les congés collectifs d'été et d'hiver."],
      ["5 % + 2 %", "Du salaire brut de l'année, après un an de présence. La maladie peut la réduire."],
      ["Jour férié reporté", "Sans accord écrit, il passe au premier jour ouvrable suivant."]] },
    { nom: "Garages et carrosseries", fin: "2023-12-31", dates: "2022 à 2023", u: R + "2022/10/25/a618/jo", cases: [
      ["27 jours", "28 après 15 ans dans l'entreprise, 29 après 25 ans."],
      ["400 à 600 €", "Une gratification par an, selon le poste."],
      ["6 jours", "De congé pour chercher un emploi si vous êtes licencié, une fois inscrit comme demandeur d'emploi."]] },
    { nom: "Hôpitaux", fin: "2027-12-31", dates: "2022 à 2024, renouvelée jusqu'à fin 2027", u: R + "2022/10/25/a617/jo", cases: [
      ["26 jours + 10", "6 jours fériés légaux et 4 jours d'usage deviennent des jours de congé libres. 2 jours de plus dès 50 ans, 3 dès 55 ans. Une journée compte pour 8 heures depuis 2026."],
      ["13e mois", "Le salaire de base de décembre, après trois mois de travail dans l'année."],
      ["Chambre à un lit", "Si vous êtes hospitalisé dans votre établissement, sans supplément de séjour, selon la place."]] },
    { nom: "Nettoyage de bâtiments", fin: "2028-04-30", dates: "mai 2025 à avril 2028", u: R + "2025/10/16/a456/jo", cases: [
      ["26 jours", "27 dès la 11e année dans l'entreprise, 28 dès la 16e, 29 dès la 26e."],
      ["525 € au plus", "Une prime d'assiduité, après un an de présence. Les absences la réduisent."],
      ["Congé : le 31 mars", "Date limite pour prendre le congé de l'année précédente."]] },
    { nom: "Pharmacies", fin: "2029-03-31", dates: "avril 2026 à mars 2029", u: R + "2026/05/11/a237/jo", cases: [
      ["26 jours + 4", "Les 4 jours remplacent des jours fériés d'usage. 1 jour de plus à 50 ans ou après 15 ans de service, et encore 1 à 55 ans ou après 20 ans."],
      ["25 à 60 %", "Du salaire de décembre : 25 % dès 4 ans de service, 40 % dès 8 ans, 60 % dès 12 ans."],
      ["1 jour de congé social", "Pour des raisons personnelles précises, listées dans le texte."]] },
    { nom: "Restauration collective", fin: "2027-04-30", dates: "mai 2024 à avril 2027", u: R + "2024/06/04/a243/jo", cases: [
      ["26 jours", "1 de plus après 10 ans d'ancienneté."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["Dimanche libre", "Au moins un par mois."]] },
    { nom: "Sécurité et gardiennage", fin: "2027-12-31", dates: "2026 à 2027", u: R + "2026/06/12/a299/jo", cases: [
      ["26 jours", "27 dès la 3e année d'ancienneté, 28 dès la 5e."],
      ["13e mois", "Le traitement de base, versé à la fin de l'exercice comptable."],
      ["Semaine complète", "Une semaine de congé compte 5 jours, soit 7 jours d'affilée."]] },
    { nom: "Transports et logistique", fin: "2026-12-31", dates: "2025 à 2026", u: R + "2025/07/03/a289/jo", cases: [
      ["26 jours", "27 dès 45 ans avec 10 ans d'ancienneté, 28 dès 50 ans avec 15 ans."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["1 à 6 jours en plus", "Quand le repos de 45 heures par semaine n'a pas pu être pris."]] },
    { nom: "Ascensoristes", fin: "2024-07-31", dates: "août 2021 à juillet 2024", u: R + "2021/10/13/a738/jo", cases: [
      ["26 jours", "27 après 10 ans d'ancienneté, 28 après 15 ans, 29 après 20 ans, 30 après 25 ans."],
      ["5 % au moins", "Du salaire des heures travaillées. Les absences pour maladie peuvent la réduire."],
      ["Chèques-repas", "8,50 € depuis janvier 2024, dont 2,80 € payés par le salarié."]] },
    { nom: "Carreleurs, marbriers et tailleurs de pierres", fin: "2024-08-31", dates: "septembre 2021 à août 2024", u: R + "2021/11/24/a821/jo", cases: [
      ["26 jours", "La convention renvoie au Code du travail."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["Samedi : + 50 %", "Pour les heures supplémentaires faites ce jour-là."]] },
    { nom: "Cinémas", fin: "2021-02-28", dates: "mars 2018 à février 2021", u: R + "2018/11/09/a1046/jo", cases: [
      ["26 jours", "27 dès 6 ans de service, puis par étapes jusqu'à 32 dès 25 ans. 1 jour de plus après 45 ans."],
      ["25 à 100 %", "D'un mois de salaire : 25 % dès 1 an d'ancienneté, 50 % dès 6 ans, 70 % dès 10 ans, 85 % dès 15 ans, 100 % dès 20 ans."],
      ["Chèques-repas", "9,50 €, dont 2,80 € payés par le salarié."]] },
    { nom: "Intérim : les intérimaires", fin: "2021-06-30", dates: "juillet 2018 à juin 2021", u: R + "2018/11/09/a1062/jo", cases: [
      ["Au prorata", "Le congé se gagne à chaque mission, même courte."],
      ["Comme sur place", "Vous touchez les primes et les chèques-repas de l'entreprise où vous travaillez, aux mêmes conditions."],
      ["Même salaire", "Pas moins qu'un salarié permanent de même qualification dans cette entreprise."]] },
    { nom: "Intérim : le personnel des agences", fin: "2021-06-30", dates: "juillet 2018 à juin 2021", u: R + "2018/11/09/a1063/jo", cases: [
      ["26 jours", "27 après 5 ans d'ancienneté, 28 après 10 ans, 29 après 15 ans."],
      ["30 à 100 %", "D'un mois de salaire, selon l'ancienneté."],
      ["Deux après-midis", "Libres : le 24 et le 31 décembre."]] },
    // Trois textes de 2005 à 2008, lus en entier dans le Pdf du Mémorial. Chacun dit
    // rester en vigueur tant qu'un nouveau n'est pas signé (menuisiers article 22,
    // peintres article 27, plafonneurs article 21). Le congé écrit est de 25 jours
    // chez les menuisiers et les plafonneurs : la loi en donne 26 (article L. 233-4).
    { nom: "Menuisiers", fin: "2007-12-31", dates: "octobre 2005 à décembre 2007", u: R + "2007/04/16/n3/jo", cases: [
      ["26 jours", "Le texte en écrit 25 : la loi, plus récente, en donne 26."],
      ["1 à 3 %", "Du salaire brut des heures travaillées dans l'année : 1 % après 1 an dans l'entreprise, 2 % après 3 ans, 3 % après 5 ans. Les absences pour maladie peuvent la réduire."],
      ["Dimanche : + 100 %", "Comme un jour férié. Les suppléments se cumulent."]] },
    { nom: "Peintres", fin: "2008-07-31", dates: "août 2005 à juillet 2008", u: R + "2007/04/16/n1/jo", cases: [
      ["26 jours", "C'est aussi le minimum de la loi."],
      ["5 % au plus", "Du salaire brut des heures travaillées dans l'année. Elle baisse avec les heures d'absence, et se paie en décembre."],
      ["Dimanche : + 70 %", "Pour chaque heure travaillée ce jour-là."]] },
    { nom: "Plafonneurs et façadiers", fin: "2008-12-31", dates: "2006 à 2008", u: R + "2007/04/16/n2/jo", cases: [
      ["26 jours", "Le texte en écrit 25 : la loi, plus récente, en donne 26."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["Dimanche : + 100 %", "Comme un jour férié. Les suppléments se cumulent."]] }
  ],
  // Ce qui s'ajoute au salaire pour une heure de nuit, dans les textes ci-dessus.
  // Par défaut, de 22 h à 6 h ; sinon c'est écrit.
  nuit: [
    ["Assurances", "+ 30 %"],
    ["Banques", "+ 30 %"],
    ["Aide, soins et secteur social", "+ 25 %"],
    ["Ascensoristes", "+ 25 %, pour le travail de nuit régulier"],
    ["Assistance en escale (aéroport)", "+ 25 %"],
    ["Pharmacies", "+ 25 %"],
    ["Restauration collective", "+ 25 %, de 1 h à 6 h, en argent ou en temps libre"],
    ["Bâtiment", "+ 20 % pour le travail régulier, + 50 % s'il dure cinq jours au plus"],
    ["Hôpitaux", "+ 20 %"],
    ["Menuisiers", "+ 20 %"],
    ["Nettoyage de bâtiments", "+ 20 %, de 23 h à 6 h, pour le travail de nuit régulier"],
    ["Plafonneurs et façadiers", "+ 20 %"],
    ["Sécurité et gardiennage", "+ 20 %"],
    ["Autobus et autocars privés", "+ 15 %"],
    ["Carreleurs, marbriers et tailleurs de pierres", "+ 15 %, pour le travail de nuit régulier"],
    ["Cinémas", "+ 15 %"],
    ["Garages et carrosseries", "+ 50 %, ou + 15 % en travail posté"],
    ["Intérim : le personnel des agences", "+ 15 %"],
    ["Peintres", "+ 15 % pour le travail régulier, + 20 % dès la cinquième nuit de suite, + 50 % s'il est occasionnel"],
    ["Transports et logistique", "+ 15 %"]
  ],
  // Le salaire de départ garanti, à temps plein. Les textes le donnent à des
  // indices différents : on garde ici le chiffre du texte et son indice, et la
  // page le ramène à l'indice en vigueur. À la prochaine indexation, seul
  // « indice » change. Lu sur ccss.public.lu/fr/parametres-sociaux.html.
  salaires: {
    indice: 992.24, depuis: "juin 2026", source: "https://ccss.public.lu/fr/parametres-sociaux.html",
    // [secteur, poste, montant du texte, indice du texte, 1 si c'est un salaire à l'heure]
    // Soins et hôpitaux : points de la grille à l'ancienneté 0, fois la valeur
    // du point. Aux hôpitaux, 2,4173333 en 2018, + 1,5 % au 1er janvier 2025
    // (Mémorial A 544 de 2025) et + 0,69 % au 1er janvier 2026 (A 332 de 2026).
    postes: [
      ["Aide, soins et secteur social", "aide-soignant", [167 * 2.41733], 100],
      ["Aide, soins et secteur social", "éducateur diplômé", [210 * 2.41733], 100],
      ["Aide, soins et secteur social", "infirmier", [237 * 2.41733], 100],
      ["Aide, soins et secteur social", "assistant social, ergothérapeute, éducateur gradué", [321 * 2.41733], 100],
      ["Assurances", "selon le poste, groupes I à VI", [341.85, 592.92], 100],
      ["Autobus et autocars privés", "conducteur, première année", [3724.11], 944.43],
      ["Banques", "selon le poste, groupes A à D", [364, 595.9], 100],
      ["Bâtiment", "manœuvre, après six mois au plus", [16.0487], 944.43, 1],
      ["Hôpitaux", "aide-soignant", [183 * POINT_FHL], 100],
      ["Hôpitaux", "infirmier avec un BTS", [227 * POINT_FHL], 100],
      ["Hôpitaux", "kinésithérapeute, ergothérapeute avec un bachelor", [278 * POINT_FHL], 100],
      ["Nettoyage de bâtiments", "nettoyage courant, sans formation", [16.2706], 944.43, 1],
      ["Pharmacies", "employé sans diplôme", [335.45], 100],
      ["Pharmacies", "pharmacien diplômé", [571.85], 100],
      ["Transports et logistique", "conducteur, permis C ou CE", [3166], 944.43]
    ]
  },
  // Trouvées dans le Journal officiel, pas encore lues en détail.
  // Les accords qui changent un texte ci-dessus : à surveiller aussi.
  accords: [
    ["Hôpitaux, protocole 2025", R + "2025/12/10/a544/jo"],
    ["Hôpitaux, protocole 2026", R + "2026/07/06/a332/jo"]
  ],
  // Quatre métiers dont le texte de base a été changé par des avenants que nous
  // n'avons pas tous lus (plusieurs sont des pages scannées) : [métier, ce qui
  // existe, dernier règlement, texte de base]. Pas de résumé tant que la suite
  // complète des avenants n'est pas relue.
  autres: [
    ["Électriciens", "texte de 1993, avenants jusqu'en 2016", R + "2016/07/23/n7/jo"],
    ["Installateurs sanitaires, chauffage, climatisation et froid", "texte de 1996, dix avenants jusqu'en 2017", R + "2017/03/22/a413/jo"],
    ["Mécaniciens de machines agricoles", "texte de 2000 en allemand, avenants publiés en 2022", R + "2022/04/01/a177/jo"],
    ["Toiture : couvreurs, charpentiers, ferblantiers", "texte de 1996, avenants jusqu'en 2001", R + "2001/02/05/n3/jo"],
    ["Plafonneurs et façadiers, congé collectif d'été", "avenant de 2015 au texte résumé plus haut", R + "2015/06/25/n7/jo"],
    ["Télétravail, pour tous les secteurs", "accord du 20 octobre 2020", R + "2021/01/22/a76/jo"]
  ]
};
