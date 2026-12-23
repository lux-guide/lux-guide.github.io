# Fluidité et poids du premier chargement

Type : performance.

Mesuré le 23-12-2026 sur l'accueil, écran de 390 px, processeur bridé quatre fois, serveur local sans compression : 37 requêtes, 1 993 Ko, premier affichage à 480 ms, page prête à 1 489 ms, quatre tâches longues (195, 86, 293 et 79 ms), 4 110 nœuds.

Les plus lourds : `cartes/communes_kb.js` 458 Ko, `assets/hero.jpg` 321 Ko, `app/ui.js` 214 Ko, `app/kb.js` 202 Ko, `app/cartes.js` 141 Ko. Un seul script sur vingt-six est différé.

À faire, sans changer aucun comportement :
1. Ne charger la base des communes, les cartes, les lignes, les contrats et les modules d'onglet qu'à l'ouverture de l'onglet qui s'en sert.
2. Une photo d'accueil à la taille de l'écran (une version étroite pour le téléphone), préchargée.
3. Mesurer avant et après, mêmes conditions, et noter les deux séries ici.

## 23-12-2026 : traité

Fait :
1. La base des communes (458 Ko) partait dès l'accueil, appelée par le tableau des surfaces du simulateur d'emprunt. Elle ne se charge plus que simulateur à l'écran (`rendreSurfaces` et `ouvrir` dans `app/ui.js`).
2. Dix modules d'onglet (lignes, cartes, jeux, trouver, portrait, budget, données, risques, animation, communauté) arrivent après le premier affichage, dans l'ordre, au premier temps mort ou au premier clic ; une adresse qui ouvre directement un onglet les charge tout de suite (chargeur en fin de `index.html`). La recherche reste chargée d'emblée : différée, elle ratait la première frappe de Ctrl+K.
3. Photo d'accueil : `assets/hero-800.jpg` (73 Ko) pour les écrans étroits, par `srcset`, avec priorité de chargement ; la grande reste à 321 Ko pour le bureau.

Mesuré, mêmes conditions qu'avant (390 px, processeur bridé quatre fois, serveur local sans compression) :

| | Avant | Après |
|---|---|---|
| Premier affichage | 480 ms | 144 ms |
| Page prête | 1 489 ms | 556 ms |
| Tâches longues au chargement | 195, 86, 293, 79 ms | 155 ms |
| Poids chargé en 4 s | 1 993 Ko | 1 516 Ko |
| Nœuds | 4 110 | 3 839 |

Vérifié : chaque onglet s'ouvre par lien direct et depuis l'accueil juste après le chargement ; Ctrl+K répond tout de suite ; aucun onglet en erreur.

Reste : `app/ui.js` (215 Ko) et `app/kb.js` (211 Ko) se chargent toujours d'emblée, l'accueil s'en sert. L'onglet Données publiques fait trois tâches d'environ 110 ms à l'ouverture. Mesure faite sur un serveur local : pas de mesure sur le site en ligne.
