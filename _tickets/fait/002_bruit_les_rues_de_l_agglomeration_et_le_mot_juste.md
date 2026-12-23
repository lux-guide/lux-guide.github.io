# Bruit : les rues de l'agglomération, et le mot juste

Type : correction. Onglet : Comparer des logements, bloc « Ce que l'adresse subit ».

Constat : trois couches de bruit (grands axes routiers, rail, aéroport). Il manque la quatrième de la carte stratégique 2021 : les routes de l'agglomération (`HH.NoiseContours_RoadsInAgglomeration_LDEN_2021`). Et « hors zone » se lit comme « silencieux », alors que la carte commence à 55 dB.

À faire : ajouter la couche ; écrire « sous 55 dB ou non cartographié » ; expliquer Lden (jour, soir et nuit pondérés, pas le bruit de jour) ; lire la classe en dB quand le service la rend ; dire qu'aucune couche de nuit n'est proposée ici.

## 23-12-2026 : traité

Fait dans `app/risques.js`, `README.md`.

- Quatrième couche ajoutée : `bruit_agglo`, `HH.NoiseContours_RoadsInAgglomeration_LDEN_2021`. Les identifiants `bruit_route`, `bruit_rail`, `bruit_air` sont inchangés.
- « Hors zone » n'existe plus pour le bruit : la bulle et le tableau écrivent « sous 55 dB ou non cartographié », sans couleur verte (le vert se lirait « calme »).
- Lden expliqué : une ligne sous le titre du groupe, et un texte dépliable « Que mesure Lden ? » (directive 2002/49/CE, vingt-quatre heures, soirée et nuit plus lourdes, pas le bruit de jour, seuil de 55 dB, carte de nuit non affichée). Rappel sous le tableau des adresses.
- Classe en dB lue dans n'importe quelle propriété de la réponse, sans égard à la casse (`Lden5559` à `LdenGreaterThan75`). Sans classe reconnue : « dans une zone de 55 dB ou plus », rien d'inventé.
- Le tableau des adresses lit les quatre couches de bruit (huit cartes en tout).
- `window.RISQUES` garde `couches` et `adresseInfo`, et gagne `groupes`, `lirePoint`, `classeBruit`, `phrase`.

Simulé : une réponse avec `category: "Lden6569"` (affiche « 65 à 69 dB »), une sans classe (« 55 dB ou plus »), une collection vide (« sous 55 dB ou non cartographié »), une requête interrompue (« pas lu »). Le nom réel du champ rendu par le service (`category`) n'a pas été constaté en direct : ticket 010.

Vérifié avec Playwright (`/tmp/claude-0/s/582017303062/scratchpad/agentW/tw.js`, 64 contrôles passés, aucune erreur de page, débordement horizontal nul à 390, 768 et 1280 px sur #carte, #lignes, #cartes et #jeux, clair et sombre), `node --check` sur chaque fichier touché, captures relues. **Les services réels (géoportail, OpenStreetMap, Esri, unpkg) n'ont pas été joints depuis l'environnement de travail : toutes leurs réponses étaient simulées.**
