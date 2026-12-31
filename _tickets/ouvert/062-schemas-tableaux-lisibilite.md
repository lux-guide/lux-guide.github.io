# 062. Des schémas, des graphiques et des tableaux qui se lisent d'un coup d'oeil

Demandé le 31 décembre 2026 : faciliter la lecture et la compréhension, fiche après fiche.

## Fait

- Sept schémas en six langues (`_outils/schemas.js`, posés par `_outils/lisible.js`) : arrêt maladie, préavis, congé parental, arrivée, achat, chômage.
- Délais et montants en gras, liens entre fiches dans le texte.
- Tableau comparatif commun (`comparatif()` dans `_outils/pages.js`, `app/tableau.css`, `app/tableau.js`) : assurance vie, comparaison des lois.
- Titres collés et première colonne figée : salaires, cent communes, conventions, contrats habitation.
- Menu à icônes et photos ; une icône par sujet (`_outils/icones.js`).
- Carte de l'accueil à neuf grandeurs, au hasard, au choix ou selon les lectures.

## Reste

- Schémas, dans cet ordre : bail (garantie et état des lieux), impots_classes (quelle classe), declaration_impot (calendrier), allocations (montants par âge), nationalite, pension, permis, vehicule, garde, ecole, titre_sejour, assurance_sante, demenager.
- Les schémas dans le guide interactif (`app/ui.js`), qui montre encore les fiches sans eux.
- Tableaux comparatifs à créer : contrats de crèche et d'assistant parental, formules d'assurance auto, banque.
- Relire les chiffres des schémas à chaque changement de barème : `_outils/schemas.js`.

## Règle

Un schéma ne dit rien que la fiche ne dise avec sa source. Il se place sous le titre qu'il explique.
