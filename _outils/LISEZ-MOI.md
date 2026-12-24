# Outils

Ce dossier commence par un tiret bas : GitHub Pages ne le publie pas. Il contient les scripts
qui fabriquent des données du site, à relancer à la main quand leur source change.

## trajets.js

Calcule le temps de trajet en transport public entre les cent communes, un matin de semaine,
et écrit `cartes/trajets_kb.js` (`window.TRAJETS`), que lit `app/trajets.js`.

    node _outils/trajets.js

Une minute de calcul, aucune dépendance. Il lit `lignes/lignes_kb.js` et
`cartes/communes_kb.js` : après un changement d'horaires, reconstruire d'abord
`lignes/lignes_kb.js`, puis relancer ce script, puis monter le `?v=` de `KB` dans
`app/trajets.js`.

Options, pour les contrôles :

- `--sec` : n'écrit rien, affiche le nombre de paires avec et sans trajet ;
- `--trace Mersch Luxembourg` : redit le meilleur trajet étape par étape (ligne, arrêts, heures) ;
- `--json fichier` : écrit aussi la matrice complète, en secondes, avec les arrêts des pôles ;
- `--regle cle=valeur` : change une règle le temps d'un essai, par exemple
  `--sec --regle depart_min=14400` pour voir combien de paires sans trajet en auraient un en
  partant dès 4 h.

Les règles (fenêtre horaire, marche, correspondances) sont en tête du script et recopiées dans
`meta.regles` du fichier produit : la page les lit là, elle ne les réécrit pas. La méthode et
ses limites sont dans le README, section « Temps de trajet en transport public ».
