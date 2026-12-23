# Parcelle, bâtiment, zones archéologiques et transports sur la carte des logements

Type : fonctionnalité. Onglet : Comparer des logements.

À faire : ajouter au bloc des couches officielles la parcelle cadastrale (`CP.CadastralParcel`, avec sa surface au clic), les bâtiments (`BU.Building`), les zones archéologiques (couche 2560 du Géoportail) et le réseau tram et bus (couche 813). Chaque couche avec son producteur, sa licence et sa page. Ne pas ajouter la couche des commerces par secteur (2315) : sa licence n'est pas établie.

## 23-12-2026 : traité

Fait dans `app/risques.js`, `README.md`.

- Groupe « Autour » : zones archéologiques (2560, Institut national de recherches archéologiques, CC0) et tram, bus et arrêts (813, Luxtram, AVL, TICE, RGTR, « licence non précisée sur la couche », avec le lien vers le GTFS national). La couche des transports est une image : le clic ne la lit pas, et le bloc le dit.
- Nouveau groupe « Le terrain » : parcelle cadastrale (`CP.CadastralParcel`) et bâtiments (`BU.Building`), Administration du cadastre et de la topographie, CC0. Au clic, la bulle donne le numéro de la parcelle, sa surface en m² et sa référence quand le service les rend ; pour un bâtiment, « un bâtiment est relevé à ce point ». Pas de « dedans » ni de « hors », pas de couleur de verdict. Ni l'un ni l'autre dans le tableau des adresses (le géocodage pose souvent l'adresse sur la chaussée).
- La couche 2315 (commerces) n'est pas ajoutée.
- Mise en page refaite pour quatorze couches : quatre groupes en grille qui se plie seule, une ligne par couche (interrupteur, nom, une ligne d'aide), producteur, licence et lien dépliés à la demande par « Source », compteur par groupe, ligne d'état avec « Tout éteindre ».
- Constaté en essai et corrigé : avec neuf couches allumées, le cartouche de crédits recouvrait la moitié de la carte à 390 px. Il cite maintenant le producteur et la licence, une fois par producteur.

Simulé : une parcelle avec `label`, `area` et `national_cadastral_reference` (affiche « numéro 123/4567, 1 512 m², référence … »), un bâtiment, une zone archéologique vide, les images GetMap des cinq nouvelles couches. Le millésime de ces couches n'est pas connu et n'est pas affiché. Les noms réels des champs et l'échelle à partir de laquelle parcelles et bâtiments se dessinent n'ont pas été constatés en direct : ticket 010.

Vérifié avec Playwright (`/tmp/claude-0/s/582017303062/scratchpad/agentW/tw.js`, 64 contrôles passés, aucune erreur de page, débordement horizontal nul à 390, 768 et 1280 px sur #carte, #lignes, #cartes et #jeux, clair et sombre), `node --check` sur chaque fichier touché, captures relues. **Les services réels (géoportail, OpenStreetMap, Esri, unpkg) n'ont pas été joints depuis l'environnement de travail : toutes leurs réponses étaient simulées.**
