# Ma sélection de communes, partagée entre les outils

Type : fonctionnalité.

Constat : on repère une commune dans Trouver ma commune, on la relit dans son portrait, on la chiffre dans Mon budget, et à chaque outil il faut la rechoisir.

À faire : une sélection de communes (jusqu'à cinq) qu'on remplit d'un bouton depuis le classement, un portrait, la recherche par critères ou la carte chiffrée, et qu'on retrouve partout : proposée d'abord dans chaque liste de communes, comparable d'un clic, visible sur les cartes. Gardée dans le navigateur, effaçable dans Mes données.

Avec ce ticket, deux restes du portrait : comparer deux quartiers de la capitale entre eux, et un portrait imprimé qui tient sur deux pages.

## 23-12-2026 : traité

Fait :

- `app/selection.js` (nouveau) : `window.SELECTION = { liste(), contient(nom), basculer(nom), retirer(nom), vider(), max, surChangement(fn) }`, plus `bouton(nom)`, `poser()` et `dAbord(noms)`. Cinq communes au plus, sous `luxguide.selection.v1`, relues du navigateur à chaque appel ; une valeur abîmée, trop longue ou qui nomme une commune inconnue est réécrite propre sans rien dire. Événement `luxguide:selection` sur `window`, et l'événement `storage` pour les autres onglets du navigateur. La clé est dans `STOCKAGE` de `app/ui.js` : « Mes données » la liste et l'efface.
- Le bouton « Garder » / « Gardée » (marque-page vide ou plein, `aria-pressed`, 44 pixels au doigt), le même composant sur chaque ligne du classement de « Trouver ma commune » et dans la ligne dépliée, sous le titre d'un portrait, sur chaque résultat de la recherche par critères, dans la fiche d'une commune de la carte chiffrée, et sur les lignes de communes de la recherche du site (clic, ou Ctrl + Entrée). Pleine, la sélection répond « Cinq communes au plus : retirez-en une » dans une bulle, lue aussi par un lecteur d'écran.
- La barre « Ma sélection » en haut de « Trouver ma commune », « Comprendre une commune » (toutes les vues) et « Mon budget » : une puce par commune (le nom ouvre le portrait, la croix retire), « Comparer », « Les voir sur la carte », « Vider ». Avec quatre ou cinq communes, « Comparer… » déplie un choix à cocher, les trois premières cochées.
- La carte chiffrée garde son propre panier (dix zones, quartiers et voisins compris, jamais enregistré) : la sélection y est versée à la demande par `window.CARTES.comparer(noms)`, elle ne le remplace pas.
- « Ma sélection » d'abord dans le champ de commune de « Mon budget » et ses trois listes « ailleurs » (groupe titré), dans la liste de saisie du portrait et de la comparaison, et dans « Comparer avec… ». « Le même budget ailleurs » propose d'abord les communes gardées dont le loyer est publié, et sa légende le dit.
- Sur les cartes SVG de « Trouver ma commune » et du portrait : contour épais et marque-page pour les communes gardées, avec une ligne de légende.
- Comparaison de deux ou trois quartiers de la capitale, `#portrait/comparer-quartiers/<A>/<B>[/<C>]`, sur les seuls chiffres publiés par quartier, mêmes règles de phrase ; on y entre depuis le portrait d'un quartier et depuis le classement des quartiers (cases à cocher).
- Impression : portrait en deux pages A4, comparaison en trois (marges fixées par `@page portrait`, corps à 9 points, sources sur trois colonnes, « Comment lire » réduit à ce qui vaut pour la page).
- En plus : un bouton « Lire son portrait » dans la ligne dépliée de « Trouver ma commune ».

Fichiers : `app/selection.js` (nouveau), `app/trouver.js`, `app/portrait.js`, `app/budget.js`, `app/cartes.js`, `app/palette.js`, `app/ui.js` (une ligne de `STOCKAGE`), `index.html` (chargeur, versions), `prevoyance/index.html` et `immatriculation/index.html` (version de `palette.js`), `README.md`.

Vérifié, dans Chromium piloté par Playwright sur le serveur local :

- ajout depuis une ligne du classement, la ligne dépliée, le titre d'un portrait, un résultat de la recherche par critères, la recherche du site ; la barre apparaît dans les trois panneaux et suit sans rechargement ; deux onglets du navigateur restent d'accord ;
- message de sélection pleine, retrait par la croix (le focus passe à la croix suivante), persistance après rechargement ;
- valeurs stockées abîmées (texte qui n'est pas du JSON, objet, douze entrées avec doublons, inconnus et nombres, chaîne de 5 000 caractères) : nettoyées ;
- sélection en tête de chaque liste ; « Le même budget ailleurs » prend Wiltz et Strassen gardées, écarte Vianden (loyer non publié), complète par le profil ;
- « Comparer » depuis la barre avec 2, 3 et 5 communes ; « Les voir sur la carte » remplit le panier de la carte chiffrée ;
- contours regardés sur captures, clair et sombre ;
- parcours au clavier seul : garder (Entrée, Espace), retirer, comparer (le focus arrive sur le titre), vider (le focus va au titre du panneau) ;
- axe-core 4 : zéro violation critique ou sérieuse sur `#trouver`, `#portrait/Mersch`, `#budget`, la recherche par critères, une comparaison de quartiers et un portrait de quartier, avec trois communes gardées, clair et sombre ;
- phrases de trois comparaisons de quartiers relues (Gare / Kirchberg, Belair / Hamm, Grund / Pulvermuhl / Limpertsberg), onze chiffres recomptés dans la base avec node ;
- `page.pdf()` : Mersch 2 pages, Luxembourg 2, Wiltz 2, Mersch / Strassen 3, Mersch / Strassen / Luxembourg 3, trois quartiers 2 ; pages rasterisées et relues ;
- 25 vues à 390, 768 et 1280 pixels avec cinq communes gardées : aucun débordement horizontal, aucune erreur de page ; `node --check` sur chaque fichier JavaScript touché.

Pas fait :

- Le portrait de Luxembourg avec un quartier ouvert s'imprime en trois pages (deux portraits à la suite), pas deux.
- La liste « à moins de X km de… » de la recherche par critères ne met pas la sélection en tête : c'est un point de repère, comme le lieu de travail.
- Les rubriques à part (prévoyance, immatriculation) ne chargent pas `selection.js` : leur recherche n'a pas le bouton « Garder ».
- Les quartiers ne se gardent pas : la sélection ne connaît que les cent communes.
- Rien n'a été vérifié dans Firefox ni Safari, ni avec un vrai lecteur d'écran ; la page nommée de l'impression n'a été mesurée que dans Chromium.
- Dans la recherche du site, Ctrl + Entrée n'a été essayé que sur la sélection pleine ; l'ajout y a été vérifié au clic.
