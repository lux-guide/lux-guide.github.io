# Un rang qui veut dire la même chose partout

Type : correction.

Constat (relevé au ticket 024) : pour le même chiffre, le rang change d'un outil à l'autre. Leudelange, loyer annoncé d'un appartement, 1 156 € par mois :

- « Comprendre une commune » (portrait et comparaison) écrit « 32e rang sur 35 » : le 1er rang y est le chiffre le plus élevé, ce que la page dit.
- « Les communes, chiffre par chiffre », vue « Comparer des communes », écrit « 4e/35 » : `rang()` de `app/cartes.js` classe du moins cher au plus cher quand l'indicateur est « croissant », sans le dire à côté du chiffre.

Les deux sont justes, et un visiteur qui passe de l'un à l'autre lit deux rangs opposés pour la même commune. Même écart possible pour les prix au m², le chômage, les élèves par classe.

À faire : choisir une seule règle pour tout le site (le rang compte depuis le chiffre le plus élevé, ou depuis le plus favorable), l'écrire à côté du rang dans les deux outils, et vérifier que Trouver ma commune, qui note de 0 à 100 selon le sens du critère, ne la contredit pas. Aucun chiffre ne change, seulement le sens du classement affiché.

Dans la même vue de la carte chiffrée, « Loyer d'un appartement au m² : 46,7 » s'affiche sans unité.
