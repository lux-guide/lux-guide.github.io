# Un rang qui veut dire la même chose partout

Type : correction.

Constat (relevé au ticket 024) : pour le même chiffre, le rang change d'un outil à l'autre. Leudelange, loyer annoncé d'un appartement, 1 156 € par mois :

- « Comprendre une commune » (portrait et comparaison) écrit « 32e rang sur 35 » : le 1er rang y est le chiffre le plus élevé, ce que la page dit.
- « Les communes, chiffre par chiffre », vue « Comparer des communes », écrit « 4e/35 » : `rang()` de `app/cartes.js` classe du moins cher au plus cher quand l'indicateur est « croissant », sans le dire à côté du chiffre.

Les deux sont justes, et un visiteur qui passe de l'un à l'autre lit deux rangs opposés pour la même commune. Même écart possible pour les prix au m², le chômage, les élèves par classe.

À faire : choisir une seule règle pour tout le site (le rang compte depuis le chiffre le plus élevé, ou depuis le plus favorable), l'écrire à côté du rang dans les deux outils, et vérifier que Trouver ma commune, qui note de 0 à 100 selon le sens du critère, ne la contredit pas. Aucun chiffre ne change, seulement le sens du classement affiché.

Dans la même vue de la carte chiffrée, « Loyer d'un appartement au m² : 46,7 » s'affiche sans unité.

## 24-12-2026 : traité

- Une seule règle, celle du portrait : le 1er rang est le chiffre le plus élevé, et deux communes au même chiffre ont le même rang. Leudelange est 32e sur 35 pour le loyer dans les deux outils.
- `app/cartes.js` : fiche, tableau de comparaison et classement suivent cette règle et l'écrivent, « du plus élevé au plus bas ». Le classement des loyers et des prix commence donc par le plus cher.
- La couleur qui marque le chiffre le plus favorable du tableau est gardée, et ce qu'elle veut dire est maintenant écrit au-dessus. Les couleurs de la carte suivent la valeur, elles ne changent pas.
- `app/portrait.js` : le sens est écrit en tête du portrait, à chaque ligne d'une comparaison et sur le classement des quartiers.
- Trouver ma commune n'affiche pas de rang par chiffre : sa note de 0 à 100 dit « la mieux placée à 100 », selon le sens de chaque critère. Rien à changer.
- « Loyer d'un appartement au m² » s'affiche « 46,7 € », et l'unité de chaque ligne est écrite sous son nom.

Vérifié : six couples commune et indicateur au même rang dans les deux outils. Aucun chiffre de la base n'a changé.
