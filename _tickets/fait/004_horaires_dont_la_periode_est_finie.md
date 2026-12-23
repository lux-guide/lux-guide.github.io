# Lignes : les horaires viennent d'un fichier dont la période est finie

Type : correction. Onglet : Bus, tram et train.

Constat : `lignes/lignes_kb.js` est construit depuis `gtfs-20260902-20261212.zip`. Sa période s'est terminée le 12 décembre 2026 et l'onglet ne le dit pas.

À faire : calculer la fin de période depuis le nom de la source et, une fois dépassée, l'écrire en clair en tête de l'onglet, avec le lien vers les horaires officiels. Reconstruire la base demande le GTFS national, hors de portée de la session qui a écrit ce ticket.

## 23-12-2026 : traité

Fait dans `app/lignes.js`, `README.md`.

- `finPeriode` lit la date de fin dans `meta.source` (`gtfs-20260902-20261212.zip`, soit le 12 décembre 2026). `avisPeriode` pose, une fois ce jour passé, un avis en tête de l'onglet, entre le texte d'introduction et le formulaire : période terminée le 12 décembre 2026, lignes et arrêts stables mais heures susceptibles d'avoir changé, liens vers mobiliteit.lu et vers le jeu de données GTFS national. Le jour de fin lui-même et avant : rien.
- La ligne de source en bas de l'onglet ajoute « Période couverte par ce fichier : jusqu'au 12 décembre 2026 ».
- Cherché dans `app/ui.js` : la tuile d'accueil dit « tout le réseau », ce qui ne prétend pas que les horaires sont à jour. Aucune chaîne modifiée.

Essayé avec l'horloge de la page fixée au 1er et au 12 décembre 2026 (pas d'avis) puis au 13 et au 23 décembre 2026 (avis présent, deux liens exacts), à 390 et 1280 px. La base elle-même n'est pas reconstruite : le GTFS en vigueur reste hors de portée.

Vérifié avec Playwright (`/tmp/claude-0/s/582017303062/scratchpad/agentW/tw.js`, 64 contrôles passés, aucune erreur de page, débordement horizontal nul à 390, 768 et 1280 px sur #carte, #lignes, #cartes et #jeux, clair et sombre), `node --check` sur chaque fichier touché, captures relues. **Les services réels (géoportail, OpenStreetMap, Esri, unpkg) n'ont pas été joints depuis l'environnement de travail : toutes leurs réponses étaient simulées.**
