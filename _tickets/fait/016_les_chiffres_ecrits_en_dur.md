# Les chiffres écrits en dur ne suivent plus le site

Type : correction.

Constat : le premier écran affiche des chiffres écrits dans la page (communes comparées, cotisations), l'image de partage dit « 48 fiches » alors que la base en compte 49, la tuile des portraits dit « 24 quartiers » et celle des jeux « 15 lieux » en dur. À faire : relever chaque chiffre écrit en dur à l'écran, le calculer depuis la donnée quand elle est chargée à cet endroit, sinon noter d'où il vient ; refaire l'image de partage si son chiffre est faux.

## 23-12-2026 : traité

Relevé de chaque chiffre affiché sur l'accueil :

| Chiffre | Avant | Maintenant |
|---|---|---|
| Fiches pratiques | compté | compté (49) |
| Cotisations 11,55 % | en dur | calculé depuis les paramètres du simulateur : pension 8,50 %, maladie 2,80 % et 0,25 %. Le libellé dit maintenant « pension et maladie » : l'assurance dépendance (1,40 %) n'y est pas |
| « Jusqu'à 4 adresses » | en dur et faux : la limite du code est 10 | lu dans la limite du code |
| Image de partage « 48 fiches » | fausse | refaite à 49 ; elle reste une image, à refaire quand le nombre change |
| 1 006 communes | en dur | en dur, vérifié : 100 communes luxembourgeoises et 906 frontalières dans les deux bases. Ces bases ne sont pas chargées sur l'accueil |
| 24 quartiers, 48 indicateurs, 100 communes | en dur | en dur, vérifiés dans la base, pour la même raison |
| 15 lieux, 9 couverts | en dur | en dur : `app/jeux.js` se charge après l'accueil |
| Étapes, questions, avantages | comptés | comptés |

Vérifié : accueil relu dans le navigateur, aucune erreur de page.
