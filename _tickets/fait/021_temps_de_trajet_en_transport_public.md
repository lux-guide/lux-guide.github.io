# Le vrai temps de trajet en transport public, à la place du vol d'oiseau

Type : fonctionnalité, données.

Constat : « Trouver ma commune » mesure la proximité du lieu de travail à vol d'oiseau entre centres de communes. Le site a pourtant les horaires officiels (`lignes/lignes_kb.js`) et un calcul de trajet dans l'onglet « Bus, tram et train ».

À faire : calculer une fois, depuis ces horaires, le temps de trajet en transport public entre les cent communes un matin de semaine (arrivée avant 8 h 30), avec le nombre de correspondances et la fréquence ; le ranger dans un fichier chargé à la demande ; s'en servir dans Trouver ma commune (critère et filtre « à moins de X minutes de mon travail »), dans le portrait (« à tant de minutes de Luxembourg, Esch, Kirchberg… »), dans la comparaison et dans la recherche par critères. Dire la méthode et ses limites ; une commune sans trajet trouvé est dite sans trajet, jamais estimée.

## 24-12-2026 : traité

`_outils/trajets.js` calcule depuis `lignes/lignes_kb.js` le temps de trajet entre les cent communes (RAPTOR, mardi 08/09/2026, départ dès 6 h, arrivée avant 8 h 30, de pôle à pôle avec 800 m de marche à chaque bout, trois correspondances au plus) et écrit `cartes/trajets_kb.js`, 80 Ko, lu à la demande par `app/trajets.js`. 9 503 paires sur 9 900 ont un trajet ; les 397 autres sont dites sans trajet.

- Trouver ma commune : le critère du lieu de travail se compte en minutes, la distance à vol d'oiseau reste en second et en repli ; filtre à 30, 45 ou 60 minutes avec le nombre de communes qu'il laisse ; ligne dépliée en une phrase ; carte par temps de trajet, avec légende et hachures.
- Portrait : temps jusqu'au centre de la capitale avec le rang, jusqu'au Kirchberg, Esch-sur-Alzette et la plus rapide d'Ettelbruck et de Diekirch ; ligne de comparaison ; critère « à moins de X min de telle commune ».
- Méthode, règles, comptes, limites et régénération : README, section « Temps de trajet en transport public ».

Restes : la base des lignes n'a qu'un jour, sans train au nord d'Ettelbruck ni vers Wasserbillig ce jour-là ; les pôles d'emploi du portrait sont choisis à la main faute de chiffre d'emploi par lieu de travail dans la base ; le jeu de données n'est pas encore inscrit dans « Données publiques ».
