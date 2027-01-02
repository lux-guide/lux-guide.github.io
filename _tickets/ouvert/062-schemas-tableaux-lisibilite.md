# 062. Des schémas, des graphiques et des tableaux qui se lisent d'un coup d'oeil

Demandé le 31 décembre 2026 : faciliter la lecture et la compréhension, fiche après fiche.

## Fait

- Quarante-huit schémas en six langues (`_outils/schemas.js`, posés par `_outils/lisible.js`) : arrêt maladie, préavis, congé parental, arrivée, achat, chômage, bail, classes d'impôt, déclaration, permis, nationalité, allocations, pension, déménagement, école, garde, indépendant, titre de séjour, frontaliers, décès, séparation, complémentaire santé, énergie, départ, vote, réclamation, problème de logement, problème au travail, chien, couple, handicap, coup dur, recherche de logement, métiers de la santé, remboursement du médecin, intérêts, études, transports, langues, diplôme, choix de la commune, assurance habitation. La fiche véhicule a déjà ses étapes.
- Délais et montants en gras, liens entre fiches dans le texte.
- Tableau comparatif commun (`comparatif()` dans `_outils/pages.js`, `app/tableau.css`, `app/tableau.js`) : assurance vie, comparaison des lois, garde d'enfants, assurance auto, banques (`_outils/tableaux.js`, posé au bout du texte d'une fiche).
- Les mêmes schémas dans le guide interactif (`app/schemas.js`, fabriqué ; monter son `?v=` dans `app/ui.js` après une mise en ligne).
- Titres collés et première colonne figée : salaires, cent communes, conventions, contrats habitation.
- Menu à icônes et photos ; une icône par sujet (`_outils/icones.js`).
- Carte de l'accueil à neuf grandeurs, au hasard, au choix ou selon les lectures.
- Le graphe du guide (`_outils/graphe.js`) : 110 liens typés et vérifiés entre les 62 fiches, 16 moments de la vie, 13 organismes. Il fait le bloc « Autour de cette démarche » de chaque fiche, la page `plan/` en six langues et `graphe.json`. Chaque fiche y montre aussi ses délais (`app/echeances.js`) et les lettres utiles (`app/lettres.js`).

## Reste

- Banques : ajouter BGL BNP Paribas au tableau. Son site refuse la lecture automatique, et le comparateur de la CSSF (frais-compte-paiement.lu, fichier `data/banks.json`) donnait encore, le 1er janvier 2027, les tarifs de janvier 2025. Regarder sa date, puis reprendre ses montants si elle a changé. POST est au tableau depuis le 1er janvier 2027.
- Offres ponctuelles des banques (`_outils/offres_banques.js`) : repasser chaque lundi, et fin janvier pour les prêts auto de l'Autofestival.
- ING a quitté le tableau le 1er janvier 2027 : elle ferme les comptes des particuliers.
- Relire les tarifs de BIL, Raiffeisen et Spuerkeess au plus tard en novembre : `_outils/tableaux.js`, clé `banque`.
- Le schéma « dates qui restent » de la fiche études (`_outils/schemas.js`, clé `etudes`) vaut pour 2026/2027 : le refaire début août 2027.
- Relire les chiffres des schémas à chaque changement de barème : `_outils/schemas.js`.


## Règle

Un schéma ne dit rien que la fiche ne dise avec sa source. Il se place sous le titre qu'il explique.
