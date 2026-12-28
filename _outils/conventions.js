// Les conventions collectives obligatoires pour tout un secteur. Le texte de la
// page lois/conventions.html, mis en forme par _outils/pages.js.
//
// La liste vient des règlements « portant déclaration d'obligation générale » du
// Journal officiel ; la convention est en annexe. Plusieurs annexes sont des pages
// scannées, lues par reconnaissance de texte puis relues à l'œil pour chaque chiffre
// repris ici. Le détail de la méthode est dans le ticket 056.
//
// Secteur : nom, pour qui, dates, adresse, puis trois cases [ce qu'on retient, le
// détail] : congé, prime de fin d'année, bon à savoir. Une prime qui n'est pas dans
// le texte se dit « pas dans le texte » : une entreprise peut en verser une quand même.
"use strict";
var R = "https://legilux.public.lu/eli/etat/leg/rgd/", RIEN = "Pas dans le texte";
module.exports = {
  lu: "28 décembre 2026",
  secteurs: [
    { nom: "Aide, soins et secteur social", dates: "2025 à 2027", u: R + "2025/06/27/a273/jo", cases: [
      ["34 jours", "36 à partir de l'année de vos 50 ans, 37 à partir de celle de vos 55 ans."],
      ["Un mois", "Un douzième des salaires de base de l'année."],
      ["Samedi récupéré", "Un jour férié qui tombe un samedi ou un dimanche devient un jour de congé."]] },
    { nom: "Assistance en escale (aéroport)", dates: "2025 à 2027", u: R + "2025/10/16/a455/jo", cases: [
      ["30 jours", "1 de plus après 5 ans de service, puis 1 de plus tous les 5 ans, jusqu'à 6. 1 jour encore dès 55 ans."],
      ["13e mois", "33 % du salaire de décembre la 2e année, 66 % la 3e, 100 % ensuite."],
      ["Congé sans solde", "Possible sur demande, jusqu'à deux ans, avec l'accord de l'employeur."]] },
    { nom: "Assurances", dates: "2024 à 2026", u: R + "2024/07/24/a330/jo", cases: [
      ["26 jours + 9,5", "9,5 jours de repos s'ajoutent au congé. 1 jour de plus de 50 à 54 ans, 2 dès 55 ans."],
      ["13e mois", "Le traitement de base de décembre."],
      ["Veille de Noël", "Elle est chômée."]] },
    { nom: "Autobus et autocars privés", dates: "2024 à 2026", u: R + "2024/06/04/a242/jo", cases: [
      ["26 jours", "2 de plus après 25 ans d'ancienneté."],
      ["13e mois", "Pour les chauffeurs, versé par douzièmes chaque mois, après un an d'ancienneté."],
      ["Chèques-repas", "Un par jour travaillé d'au moins 6 heures."]] },
    { nom: "Banques", dates: "2024 à 2026", u: R + "2025/07/03/a290/jo", cases: [
      ["26 jours + 8,5", "8,5 jours de repos s'ajoutent au congé. 1 jour de plus de 45 à 49 ans, 2,5 de 50 à 54 ans, 3,5 dès 55 ans."],
      ["13e mois", "La rémunération de base de décembre, avec la prime d'ancienneté."],
      ["Vendredi saint", "Il est chômé, comme l'après-midi de la veille de Noël."]] },
    { nom: "Bâtiment", dates: "2025", u: R + "2025/06/30/a276/jo", cases: [
      ["28 jours", "Une partie se prend pendant les congés collectifs d'été et d'hiver."],
      ["5 % + 2 %", "Du salaire brut de l'année, après un an de présence. La maladie peut la réduire."],
      ["Jour férié reporté", "Sans accord écrit, il passe au premier jour ouvrable suivant."]] },
    { nom: "Garages et carrosseries", dates: "2022 à 2023", u: R + "2022/10/25/a618/jo", cases: [
      ["27 jours", "28 après 15 ans dans l'entreprise, 29 après 25 ans."],
      ["400 à 600 €", "Une gratification par an, selon le poste."],
      ["Texte ancien", "Aucun règlement plus récent trouvé. Demandez ce qui s'applique chez vous."]] },
    { nom: "Hôpitaux", dates: "2022 à 2024, prolongée jusqu'à fin 2027", u: R + "2022/10/25/a617/jo", cases: [
      ["26 jours + 10", "6 jours fériés légaux et 4 jours d'usage deviennent des jours de congé libres. 2 jours de plus dès 50 ans, 3 dès 55 ans."],
      ["13e mois", "Le salaire de base de décembre, après trois mois de travail dans l'année."],
      ["Chambre à un lit", "Si vous êtes hospitalisé dans votre établissement, sans supplément de séjour, selon la place."]] },
    { nom: "Nettoyage de bâtiments", dates: "mai 2025 à avril 2028", u: R + "2025/10/16/a456/jo", cases: [
      ["26 jours", "27 dès la 11e année dans l'entreprise, 28 dès la 16e, 29 dès la 26e."],
      ["525 € au plus", "Une prime d'assiduité, après un an de présence. Les absences la réduisent."],
      ["Congé : le 31 mars", "Date limite pour prendre le congé de l'année précédente."]] },
    { nom: "Pharmacies", dates: "avril 2026 à mars 2029", u: R + "2026/05/11/a237/jo", cases: [
      ["26 jours + 4", "Les 4 jours remplacent des jours fériés d'usage. 1 jour de plus à 50 ans ou après 15 ans de service, et encore 1 à 55 ans ou après 20 ans."],
      ["25 à 60 %", "Du salaire de décembre : 25 % dès 4 ans de service, 40 % dès 8 ans, 60 % dès 12 ans."],
      ["1 jour de congé social", "Pour des raisons personnelles précises, listées dans le texte."]] },
    { nom: "Restauration collective", dates: "mai 2024 à avril 2027", u: R + "2024/06/04/a243/jo", cases: [
      ["26 jours", "1 de plus après 10 ans d'ancienneté."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["Dimanche libre", "Au moins un par mois."]] },
    { nom: "Sécurité et gardiennage", dates: "2026 à 2027", u: R + "2026/06/12/a299/jo", cases: [
      ["26 jours", "27 dès la 3e année d'ancienneté, 28 dès la 5e."],
      ["13e mois", "Le traitement de base, versé à la fin de l'exercice comptable."],
      ["Semaine complète", "Une semaine de congé compte 5 jours, soit 7 jours d'affilée."]] },
    { nom: "Transports et logistique", dates: "2025 à 2026", u: R + "2025/07/03/a289/jo", cases: [
      ["26 jours", "27 dès 45 ans avec 10 ans d'ancienneté, 28 dès 50 ans avec 15 ans."],
      [RIEN, "Votre contrat peut en prévoir une."],
      ["1 à 6 jours en plus", "Quand le repos de 45 heures par semaine n'a pas pu être pris."]] }
  ],
  // Trouvées dans le Journal officiel, pas encore lues en détail.
  autres: [
    ["Carreleurs, marbriers et tailleurs de pierres", "septembre 2021 à août 2024", R + "2021/11/24/a821/jo"],
    ["Installateurs d'ascenseurs", "jusqu'en juillet 2024", R + "2021/10/13/a738/jo"],
    ["Mécaniciens de machines agricoles", "règlement de 2022", R + "2022/04/01/a177/jo"],
    ["Travailleurs intérimaires", "règlement de 2018", R + "2018/11/09/a1062/jo"],
    ["Personnel permanent des agences d'intérim", "règlement de 2018", R + "2018/11/09/a1063/jo"],
    ["Installateurs sanitaires, chauffage et climatisation", "règlement de 2017", R + "2017/03/22/a413/jo"],
    ["Électriciens", "règlement de 2016", R + "2016/07/23/n7/jo"],
    ["Télétravail, pour tous les secteurs", "accord du 20 octobre 2020", R + "2021/01/22/a76/jo"]
  ]
};
