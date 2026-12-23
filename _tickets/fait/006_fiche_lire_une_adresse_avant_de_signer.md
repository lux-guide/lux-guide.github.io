# Fiche : lire une adresse avant de signer

Type : contenu. Thème : Logement.

À faire : une fiche qui dit quoi regarder sur une adresse avant de louer ou d'acheter (crues, pluies fortes, bruit, rue, projets de construction autour, patrimoine classé, parcelle), où le lire dans le site et sur les pages officielles, et ce que ces cartes ne disent pas. Trois questions associées. Sources officielles uniquement.

## 23-12-2026 : traité

Fait : la fiche `lire_adresse`, « Lire une adresse avant de signer », thème Logement, placée après « Signer un bail » (`ORDRE_FICHES`). Sept parties : l'eau (trois crues et fortes pluies), le bruit (ce que mesure le Lden, le seuil de 55 décibels), la vie de la rue, les PAP et le patrimoine, la parcelle, où lire ces cartes (l'outil Comparer des logements, map.geoportail.lu, data.public.lu), ce que ces cartes ne disent pas. Trois questions associées, et une étape du parcours dans « Avant le départ ». `verifie: "2026-12"`.

Fichiers : `app/kb.js` (fiche, trois questions, une étape), `app/ui.js` (ordre du thème), versions `kb.js?v=44` et `ui.js?v=51` dans `index.html`, `kb.js?v=44` dans `app/palette.js`.

D'où viennent les faits : les textes de `app/risques.js` (probabilités des crues, vallée de l'Ernz et Mullerthal, seuils de trois millions de véhicules et trente mille trains, couloirs de l'aéroport, PAP, patrimoine, parcelle et surface du cadastre, lecture au point du géocodage) ; le ticket pour le seuil de 55 décibels et la carte de nuit téléchargeable ; une recherche web pour la définition du Lden (moyenne sur l'année, 5 décibels de pénalité le soir, 10 la nuit) et pour la recherche d'une parcelle par adresse ou numéro sur le géoportail.

Vérifié, avec Playwright : la fiche s'ouvre par `#fiche/lire_adresse`, porte sa date de relevé, vient en quatrième position du thème Logement, sort dans la recherche (« lire une adresse », « zone inondable », et « inondaton » avec une faute) avec ses trois questions ; aucun identifiant en double, chaque question et chaque étape renvoie à une fiche qui existe ; aucun débordement à 390 px ; aucune erreur de page.

Pas vérifié : aucune des huit adresses de sources n'a pu être ouverte (les pages `*.public.lu`, geoportail.lu et eur-lex ne s'ouvrent pas depuis l'environnement de travail). Le Lden et la recherche de parcelle ne sont confirmés que par des extraits de résultats de recherche. L'adresse eur-lex de la directive est construite sur son numéro CELEX 32002L0049, sans avoir été ouverte. La fiche décrit les couches de `app/risques.js` telles qu'elles étaient le 23 décembre (rues de l'agglomération et parcelle comprises) : à relire si ce module change.
