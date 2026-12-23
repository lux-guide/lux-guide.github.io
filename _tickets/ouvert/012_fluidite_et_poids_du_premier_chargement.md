# Fluidité et poids du premier chargement

Type : performance.

Mesuré le 23-12-2026 sur l'accueil, écran de 390 px, processeur bridé quatre fois, serveur local sans compression : 37 requêtes, 1 993 Ko, premier affichage à 480 ms, page prête à 1 489 ms, quatre tâches longues (195, 86, 293 et 79 ms), 4 110 nœuds.

Les plus lourds : `cartes/communes_kb.js` 458 Ko, `assets/hero.jpg` 321 Ko, `app/ui.js` 214 Ko, `app/kb.js` 202 Ko, `app/cartes.js` 141 Ko. Un seul script sur vingt-six est différé.

À faire, sans changer aucun comportement :
1. Ne charger la base des communes, les cartes, les lignes, les contrats et les modules d'onglet qu'à l'ouverture de l'onglet qui s'en sert.
2. Une photo d'accueil à la taille de l'écran (une version étroite pour le téléphone), préchargée.
3. Mesurer avant et après, mêmes conditions, et noter les deux séries ici.
