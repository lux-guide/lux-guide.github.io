# Données publiques : une ouverture plus fluide

Type : performance. Mesuré le 23-12-2026 : trois tâches d'environ 110 ms à l'ouverture de l'onglet (processeur bridé quatre fois). À faire : trouver ce qui les cause, les couper ou les différer, mesurer avant et après.

## 23-12-2026 : traité

Cause : après chaque base chargée, toute la liste était reconstruite (plus de mille nœuds, sept fois). Désormais seule la bande des chiffres se met à jour entre deux bases, la liste est refaite une fois à la fin, et la page reprend la main 30 ms entre deux bases (`compter` dans `app/donnees.js`).

Mesuré, mêmes conditions (390 px, processeur bridé quatre fois) : tâches longues à l'ouverture de 118, 111 et 110 ms avant ; 115, 56 et 51 ms après. Les six compteurs et les 121 cartes s'affichent comme avant, sans erreur.

Reste : une tâche d'environ 115 ms, l'analyse de la base des horaires (près de 900 Ko), chargée pour compter les arrêts et les lignes.
