# Toutes les données publiques du site, en une page

Type : fonctionnalité.

Besoin : le site repose sur des dizaines de jeux de données publics et ne les montre nulle part ensemble. À faire : une page « Données publiques » qui liste chaque jeu : ce qu'il contient, son producteur, sa licence, sa date, son lien, et l'onglet du site qui s'en sert. Y ajouter les jeux publics utiles au choix d'un logement que le site n'exploite pas encore, marqués comme tels, avec leur lien. Aucun jeu dont la licence n'est pas établie.

## 23-12-2026 : traité

Fait : le panneau `#donnees`, « Données publiques », écrit par le nouveau module `app/donnees.js`. 55 jeux et services utilisés (dont les 14 couches lues dans `window.RISQUES.couches`), 33 producteurs, rangés en dix thèmes, chacun avec sa phrase, son producteur, sa licence, son millésime, son lien et les outils qui s'en servent, cliquables. Recherche, filtres par producteur et par outil, bascule Tout, Utilisés, Pas encore. Une seconde partie, « Publiques, et pas encore dans le site », avec 15 jeux, puis ce que nous n'avons pas trouvé en donnée ouverte. Les nombres sont comptés sur les bases chargées, aucun n'est écrit à la main.

Fichiers : `app/donnees.js` (nouveau), `index.html` (section, script, lien dans la notice Fiabilité), `app/entete.js` (entrée du menu, dernière de « Guide d'installation », `?v=6` sur les trois pages), `app/ui.js` (`PANNEAUX`), `README.md` (section et liste des fichiers).

Choix à connaître :
1. Un dixième thème, « Démarches et pages officielles », pour les pages citées par les fiches et les avantages, qui n'entraient dans aucun des neuf autres.
2. STATEC en « licence non relevée » : `meta.sources` ne donne pas sa licence. Un commentaire de `app/cartes.js` range ses flux parmi les sources CC0 ; il n'a pas été repris sans relecture à la source.
3. Deux jeux de la liste « pas encore » étaient déjà utilisés et sont dans la première partie : les prix et loyers par quartier de la capitale (six indicateurs de la base), les adresses géoréférencées (rattachement des écoles). Les couches ne portent pas ces licences dans les bases : la première est en « licence non relevée », la seconde en CC0 d'après la liste du ticket, avec une note.
4. Points noirs du bruit et qualité de l'air figurent sans licence établie, marqués « licence non relevée » : à établir avant tout usage, comme le demande le ticket. Dix jeux de la seconde partie n'ont pas de producteur noté, la carte le dit.
5. Là où le site ne cite pas la page d'un jeu, le lien mène au portail du producteur (data.public.lu, lustat.statec.lu, Eurostat, INSEE, Statbel), et il est libellé comme tel.
6. Pas de tuile sur l'accueil : la grille y est équilibrée.

Vérifié, avec Playwright : les compteurs s'affichent (55, 33, 48, 14, 123, 15) ; la recherche (« bruit » : 6 jeux, un mot absent : message), le filtre producteur (Eurostat : 3), le filtre outil (Mon budget : 5), les trois vues ; chacun des 14 liens « Utilisé dans » ouvre le bon panneau, les deux rubriques à part répondent ; le lien de l'accueil et l'entrée du menu sur les trois pages ; 90 liens externes, tous en https et bien formés ; aucun débordement à 390, 768 et 1280 px, en clair et en sombre ; les 16 panneaux s'ouvrent sans erreur de page ; `node --check`.

Pas vérifié : aucun lien externe n'a été ouvert. Les licences et les liens de la seconde partie viennent du ticket, pas d'une lecture des pages. Le mode « économie de données » du navigateur n'a pas été essayé.
