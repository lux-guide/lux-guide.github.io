# Un site multilingue

Type : public. Demandé par le propriétaire du site le 28-12-2026 : « Le site doit être multilingue. »

Précisé le même jour : anglais, portugais, allemand, italien, et d'autres s'il le faut, selon la population.
Chaque page est un résumé dans la langue du lecteur ; elle renvoie aux sources en disant leur langue.

Pourquoi cet ordre : 88 300 Portugais, 49 300 Français, 25 500 Italiens, 18 300 Belges et 12 100 Allemands
vivent au Luxembourg au 1er janvier 2026 (STATEC).

État le 1er janvier 2027 : les 61 fiches en anglais, en portugais et en espagnol, 60 en allemand et en italien (le titre de séjour,
réservé aux ressortissants hors Union, n'y est pas). energie, cout_vie et changements_2027 sont traduites, avec les montants de 2027.
Les tableaux de chiffres aussi : ils manquaient sur cinq fiches, et `_outils/pages.js` échoue maintenant si un tableau n'est pas traduit.
Il ne reste que l'étape 5, la relecture. Menu des langues sur toutes les pages, liens hreflang entre
toutes les versions. Le guide répond dans la langue de la question
(app/langues.js), sur l'accueil et en haut de l'accueil de chaque langue. Trouver ma commune, le budget et les cartes
sont en français seulement.

1. Portugais d'abord, puis anglais, italien et allemand :
   handicap, langues, vote, énergie, coût de la vie, puis les autres
2. Fait le 29-12-2026 : le guide répond dans la langue de la question.
3. Traduire l'accueil et les outils les plus utiles. Fait le 29-12-2026 : du brut au net, avec un calcul, et les loyers
   et trajets des cent communes (`_outils/outils_langues.js`), avec un filtre par loyer et par trajet. Fait aussi : la page des questions fréquentes.
   Fait aussi : les 13 lettres prêtes (`_outils/lettres_langues.js`). La lettre reste en français, le formulaire, le délai et les
   règles sont traduits. Quand une lettre change en français : relire les cinq langues, puis `node _outils/pages.js --relu-lettres`.
   Fait aussi : les échéances (`_outils/echeances_langues.js`, relecture avec `--relu-echeances`).
   Fait aussi : le loyer maximal (`_outils/loyer_langues.js`, relecture avec `--relu-loyer`).
   Fait aussi : les frontaliers, avec le calcul du télétravail (`_outils/frontaliers_langues.js`, `--relu-frontaliers`).
   Fait aussi : l'épargne et la retraite (`_outils/epargne_langues.js`, `app/epargne.js` ; les plafonds viennent de `prevoyance/app/prevoyance.js`).
   Fait aussi : l'acte de vente d'une voiture, en français et dans la langue côte à côte (`_outils/acte_langues.js`, lu depuis la page française).
   Fait le 30-12-2026 : l'accueil de chaque langue (`_outils/accueil_langues.js`), avec la carte du pays, « Par où commencer ? » en huit situations et les nouvelles.
   Reste en français seulement : le dossier d'immatriculation à imprimer (la fiche traduite dit la même chose).
4. Fait le 29-12-2026, l'espagnol : 58 fiches sur 61, comme l'anglais et le portugais, les deux tableaux, les questions et le guide. 951 Espagnols sont arrivés en 2024,
   cinquième nationalité des arrivées (STATEC).
5. Faire relire chaque langue par une personne qui la parle.

Garde-fous dans `_outils/pages.js` : il échoue si le français d'un texte traduit a changé, ou si un chiffre du
français manque à la traduction. Après relecture : `node _outils/pages.js --relu pt arrivee`.

Fini quand : les fiches de l'étape 1 sont en ligne dans les quatre langues, et l'étape 2 fonctionne.

**29 décembre 2026, soir.** Environ 135 réponses courantes de plus traduites dans chaque langue, ou presque (médecin, commune, banque, bail, travail, congés, retraite, impôts, frontaliers), et une nouvelle réponse sur le salaire minimum en six langues. Restent à traduire, sur 440 : 25 en portugais, 41 en allemand, 41 en italien, 25 en espagnol, dont les fiches energie, cout_vie et changements_2027 qui attendent le ticket 037.

**29 décembre 2026, 17 h.** Les fiches traduites sont complètes : ce qui reste tient aux trois fiches qui attendent le ticket 037 (energie, cout_vie, changements_2027), au titre de séjour, laissé hors de l'allemand et de l'italien, et à trois questions volontairement non traduites parce qu'une autre y répond déjà (compte luxembourgeois obligatoire, part du prix financée par la banque, faut-il apprendre le luxembourgeois). Reste la relecture par des personnes dont c'est la langue.
