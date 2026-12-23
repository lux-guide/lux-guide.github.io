# Fonds de carte : chaque fond porte son crédit

Type : correction. Onglets à carte.

Constat relevé dans un audit antérieur : des attributions de fonds (Esri, OpenStreetMap) manquaient. À faire : relever chaque fond de chaque carte du site, vérifier que son crédit s'affiche sur la carte, corriger ce qui manque.

## 23-12-2026 : traité

Fait dans `app/ui.js` (une ligne), `app/cartes.js`, `app/lignes.js`, `app/jeux.js`, `README.md`. Aucun fond n'a été changé.

| Carte | Hôte des tuiles | Avant | Après |
|---|---|---|---|
| Comparer des logements (`ui.js`) | tile.openstreetmap.org | « © les contributeurs OpenStreetMap », sans lien | « © les contributeurs d'OpenStreetMap », lien vers openstreetmap.org/copyright |
| Les communes, fond clair et noms (`cartes.js`) | services.arcgisonline.com | « Fond : Esri, © OpenStreetMap », sans lien | « Fond : Esri, HERE, Garmin, © les contributeurs d'OpenStreetMap et la communauté SIG », avec liens |
| Les communes, secours | tile.openstreetmap.org | « © OpenStreetMap », sans lien | « Fond : © les contributeurs d'OpenStreetMap », avec lien |
| Les communes, photo aérienne et plan cadastral | wmts.geoportail.lu | Administration du cadastre et de la topographie | le même, avec lien vers geoportail.lu |
| Les communes, deux cartes côte à côte | les mêmes fonds, `attributionControl: false` | **aucun crédit affiché nulle part** | une ligne sous les deux cartes, qui passe au crédit OpenStreetMap si le secours s'enclenche |
| Bus, tram et train (`lignes.js`) | wmts.geoportail.lu | Administration du cadastre et de la topographie | le même, avec lien |
| Jeux (`jeux.js`) | wmts.geoportail.lu | idem | idem |

Les couches WMS de `risques.js` portent leur producteur et leur licence dans le cartouche.

Relevé dans le DOM après correction, carte par carte (hôtes des tuiles et texte du cartouche), y compris le secours OpenStreetMap provoqué en coupant les tuiles Esri, et le plan cadastral (`/tmp/claude-0/s/582017303062/scratchpad/agentW/ortho.js`). La ligne de crédit Esri est celle que le service publie pour son fond gris clair, écrite de mémoire : à comparer avec la page du service lors du ticket 010.

Vérifié avec Playwright (`/tmp/claude-0/s/582017303062/scratchpad/agentW/tw.js`, 64 contrôles passés, aucune erreur de page, débordement horizontal nul à 390, 768 et 1280 px sur #carte, #lignes, #cartes et #jeux, clair et sombre), `node --check` sur chaque fichier touché, captures relues. **Les services réels (géoportail, OpenStreetMap, Esri, unpkg) n'ont pas été joints depuis l'environnement de travail : toutes leurs réponses étaient simulées.**
