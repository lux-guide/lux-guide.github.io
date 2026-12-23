# Comprendre une commune et ses quartiers, chercher un endroit

Type : fonctionnalité.

Besoin : quelqu'un qui arrive ne connaît ni les communes ni les quartiers. Le site a les chiffres (48 indicateurs par commune, des quartiers pour Luxembourg-Ville) mais il faut savoir les lire.

À faire :
1. Un portrait en phrases de chaque commune, écrit par le code à partir des chiffres : chaque phrase porte son chiffre, sa place parmi les cent communes et sa source. Qui y vit, ce que coûte un logement, comment on en part travailler, les écoles, ce qui la distingue. Une donnée absente se dit absente.
2. Pour Luxembourg-Ville, la même lecture par quartier, avec ce que la donnée publie et rien de plus.
3. Chercher un endroit par ce qu'on veut y trouver : « près d'une gare », « avec une école », « moins de 1 800 € de loyer », « à moins de 20 km du Kirchberg », en langage simple, et montrer la liste et la carte.
4. Depuis un portrait : les communes qui lui ressemblent, et les liens vers Trouver ma commune, Mon budget, les lignes et la carte des logements.

## 23-12-2026 : traité

Fait :
- Nouveau panneau `portrait`, « Comprendre une commune » (`app/portrait.js`), lien direct `#portrait/<nom>`, `#portrait/Luxembourg/<quartier>`, `#portrait/chercher`.
- Portrait en huit paragraphes écrits par le code : chaque phrase porte son chiffre, son rang et un « i » qui déplie source et année. Bandes de rang fixes (`BANDES`), reprises dans la note « Comment lire ». Un chiffre absent : « non publié pour cette commune », ou la phrase disparaît.
- Carte du pays avec la commune mise en avant, et bande de profil de onze chiffres (losange placé selon le rang, valeur et bornes écrites).
- Quartiers de Luxembourg-Ville : classement des 24 quartiers par chiffre, portrait par quartier (loyers, prix, population, âges, nationalités, écoles et arrêts rattachés par leur point), et l'encadré de ce qui n'est pas publié à cette échelle.
- Recherche par critères : onze critères cumulables, texte libre lu par règles de mots-clés avec pastilles « compris comme » retirables et mots ignorés listés, carte à trois états (correspond, ne correspond pas, chiffre non publié en hachures), liste cliquable vers le portrait.
- Depuis un portrait : cinq communes semblables (`window.TROUVER.semblables`), renvois vers Trouver ma commune, Mon budget (commune préremplie), lignes, carte chiffrée, comparaison d'adresses.
- Câblage : section et script dans `index.html`, entrée de menu (`app/entete.js`), `PANNEAUX`, `STOCKAGE`, tuile d'accueil et ancre `#portrait/` dans `app/ui.js`, dessin `portrait` dans `app/visuels.js`, la recherche du site ouvre le portrait en première action (`app/palette.js`), section du README.

Fichiers : `app/portrait.js` (nouveau), `index.html`, `app/entete.js`, `app/ui.js`, `app/visuels.js`, `app/palette.js`, `README.md`.

Vérifié, avec Playwright et un calcul indépendant en node :
- Texte complet lu pour Luxembourg, Esch-sur-Alzette, Kiischpelt, Groussbus-Wal (17 chiffres absents) et Echternach.
- 12 chiffres et 12 rangs comparés à la base par un calcul séparé : 12 sur 12.
- Les onze critères un par un ; huit jeux de résultats (réponses et chiffres manquants) recalculés à part, identiques. Sept phrases libres, dont une recalculée à part.
- Lien direct, boutons de renvoi, recherche du site, tous les panneaux ouverts sans erreur de page, aucun débordement horizontal à 390, 768 et 1280 en clair et en sombre, aucune cible sous 44 px à 390, `node --check`.

Constaté en route : les horaires du 08/09/2026 ne contiennent aucun train au nord d'Ettelbruck ni vers Wasserbillig. Le texte dit donc « aucun train ne s'arrête dans la commune dans les horaires du… » et non « aucune gare », signale les arrêts nommés « Gare », et le critère « avec une gare » range ces communes (18) dans « on ne sait pas ».

Pas fait :
- Pas de mesure du bruit ni de l'animation des rues par commune : « calme » est lu comme une faible densité, et la pastille le dit.
- Les phrases qui énumèrent (écoles, gares, nationalités suivantes) n'ont pas de rang.
- La liste des lieux reconnus dans le texte libre se limite aux communes, aux quartiers de la capitale, au Kirchberg, à la Cloche d'Or et à Belval.
- Le compte « 24 quartiers » de la tuile d'accueil est écrit en dur dans `app/ui.js`.
- Ni commit ni push.
