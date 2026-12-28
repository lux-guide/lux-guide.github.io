// Les lois comparées : Luxembourg, France, Belgique. Le texte de la page
// lois/comparer.html, mis en forme par _outils/pages.js.
//
// Une case n'existe que si la règle a été lue sur une page officielle, et elle
// porte son lien. Une case vide dit « pas encore vérifié » : elle ne se remplit pas
// de mémoire. Pour le bail wallon et la nationalité belge, les sites officiels
// refusent la lecture automatique (ticket 054) : `aLire` donne au visiteur la page
// officielle à ouvrir lui-même.
//
// Case : [ce qu'on retient, le détail, l'adresse].
"use strict";
var SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/", CT = "https://code.travail.gouv.fr/code-du-travail/", BE = "https://emploi.belgique.be/fr/themes/", RUPT = BE + "contrats-de-travail/fin-du-contrat-de-travail/", DET = BE + "international/detachement/conditions-de-travail-respecter-en-cas-de-detachement-en-";
module.exports = {
  lu: "28 décembre 2026",
  aLire: {
    "Louer un logement": ["Le guide du bail en Wallonie (Pdf)", "https://logement.wallonie.be/storage/logement/documents/content/publication/brochures/brochure-bail.pdf"],
    "Prendre la nationalité": ["Justice belge, déclaration de nationalité", "https://www.justice.belgium.be/fr/themes_et_dossiers/personnes_et_familles/nationalite/devenir_belge/declaration_dacquisition/declaration_de_nationalite"]
  },
  groupes: [
    ["Travailler", [
      ["Durée du travail", ["40 heures", "Par semaine, et 8 heures par jour.", "#travail/art_l_211-5"], ["35 heures", "Par semaine. Un accord collectif peut prévoir plus ou moins.", SP + "F1911"], ["38 heures", "Par semaine, réelles ou en moyenne. Certains secteurs font moins.", DET + "0"]],
      ["Heures supplémentaires", ["+ 40 %", "Ou 1 h 30 de repos payé par heure. Payées, elles sont exemptes d'impôt.", "#travail/art_l_211-27"], ["+ 25 %, puis + 50 %", "50 % à partir de la 44e heure. Un accord peut fixer un autre taux, au moins 10 %.", SP + "F2391"], ["+ 50 %", "100 % le dimanche et les jours fériés. Une partie des heures volontaires est payée sans supplément.", DET + "0"]],
      ["Congés payés", ["26 jours", "Par an, du lundi au vendredi. Un peu plus de 5 semaines.", "#travail/art_l_233-4"], ["25 jours", "Par an, du lundi au vendredi. Cela fait 5 semaines.", SP + "F2258"], ["20 jours", "Par an, du lundi au vendredi. Cela fait 4 semaines, si vous avez travaillé toute l'année précédente.", DET + "3"]],
      ["Jour férié un samedi", ["Récupéré", "Un jour de congé à la place si vous ne travaillez pas le samedi. Pareil pour un dimanche.", "#travail/art_l_232-6"], ["En général perdu", "Sauf si votre convention collective prévoit mieux.", SP + "F2405"], ["Remplacé", "Un autre jour est fixé si l'entreprise est fermée le samedi. Pareil pour un dimanche.", BE + "jours-feries-et-conges/jours-feries"]],
      ["Période d'essai", ["6 mois au plus", "3 mois pour les moins qualifiés, 12 au-dessus d'un certain salaire. Pas de renouvellement.", "#travail/art_l_121-5"], ["2, 3 ou 4 mois", "Employé, technicien ou cadre. Elle peut être doublée sous conditions.", SP + "F1643"], ["Aucune", "Supprimée depuis 2014, sauf étudiants et intérim.", BE + "contrats-de-travail/execution-du-contrat-de-travail/la-periode-dessai"]],
      ["Démissionner : le préavis", ["1, 2 ou 3 mois", "Selon le temps passé dans l'entreprise : moins de 5 ans, de 5 à 10 ans, 10 ans et plus.", "#travail/art_l_124-4"], ["Selon la convention", "La durée dépend de la convention collective ou de l'usage.", SP + "F2883"], ["De 1 semaine à 3 mois", "Par exemple 4 semaines après un an, 9 après cinq ans, 13 dès huit ans.", RUPT + "fin-du-contrat-duree-indeterminee-1"]],
      ["Être licencié : le préavis", ["2, 4 ou 6 mois", "Selon le temps passé dans l'entreprise : moins de 5 ans, de 5 à 10 ans, 10 ans et plus.", "#travail/art_l_124-3"], ["1 ou 2 mois", "1 mois entre 6 mois et 2 ans d'ancienneté, 2 mois ensuite. Une convention peut faire mieux.", CT + "l1234-1"], ["Environ 2, 4 ou 7 mois et demi", "Soit 8, 18 ou 33 semaines, après 1, 5 et 10 ans. Plafond de 52 semaines pour les contrats commencés depuis juin 2026.", RUPT + "fin-du-contrat-duree-indeterminee-11"]],
      ["Salaire minimum brut par mois", ["2 771,33 €", "Pour 40 heures par semaine, environ 16 € de l'heure. 2 876,60 € à partir du 1er janvier 2027. Plus pour un salarié qualifié.", "../fiches/cout-vie.html"], ["1 897,35 €", "Pour 35 heures par semaine, environ 12,50 € de l'heure, en décembre 2026.", SP + "F2300"], ["2 233,61 €", "Pour 38 heures par semaine, environ 13,60 € de l'heure, depuis juillet 2026. Beaucoup de secteurs fixent davantage.", DET + "1"]],
      ["Se marier : le congé", ["3 jours", "1 jour pour un partenariat.", "#travail/art_l_233-16"], ["4 jours", "Aussi pour un Pacs.", CT + "l3142-4"], ["2 jours", "La semaine du mariage ou la suivante.", BE + "contrats-de-travail/suspension-du-contrat-de-travail/causes-de-suspension-propres-au-5"]],
      ["Naissance : le congé du père ou du second parent", ["10 jours", "De travail, soit 2 semaines. Hors congé parental.", "#travail/art_l_233-16"], ["28 jours", "Soit 4 semaines : 3 jours de travail, puis 25 jours, week-ends compris.", SP + "F3156"], ["20 jours", "De travail, soit 4 semaines, à prendre dans les quatre mois.", BE + "jours-feries-et-conges/conge-de-naissance"]]
    ]],
    ["Louer un logement", [
      ["Garantie locative", ["2 mois de loyer au plus", "Une garantie de la banque ne peut pas être refusée.", "#bail/art_5"], ["1 mois, 2 en meublé", "Au plus, hors charges.", SP + "F31269"], null],
      ["La récupérer", ["La moitié en 1 mois", "Si l'état des lieux est conforme. Le reste après les comptes de charges.", "#bail/art_5"], ["1 ou 2 mois", "1 mois si l'état des lieux est conforme, 2 sinon.", SP + "F31269"], null],
      ["Quitter son logement", ["3 mois de préavis", "Le contrat peut prévoir plus.", "#civil/art_1736"], ["3 mois, parfois 1", "1 mois par exemple en zone tendue ou après une perte d'emploi.", SP + "F1168"], null],
      ["Frais d'agence", ["Moitié, moitié", "Entre propriétaire et locataire.", "#bail/art_5"], ["Partagés et plafonnés", "Le locataire paie au plus 8,07 à 12,10 € par m² selon la zone, état des lieux en plus.", SP + "F375"], null],
      ["Augmenter le loyer", ["Tous les 2 ans", "Et jamais au-dessus de 5 % par an du capital investi.", "#bail/art_3"], ["1 fois par an", "Si le bail le prévoit, selon un indice officiel. Interdit pour les logements classés F ou G.", SP + "F1314"], null]
    ]],
    ["Prendre la nationalité", [
      ["Naturalisation", ["5 ans", "De résidence, un examen de luxembourgeois et le cours « Vivre ensemble ».", "#nationalite/art_14"], ["5 ans", "De résidence, 2 dans certains cas, et une connaissance suffisante du français.", SP + "F2213"], null]
    ]]
  ]
};
