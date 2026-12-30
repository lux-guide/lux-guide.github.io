# Le passage au 1er janvier 2027

Type : exactitude. **À faire entre le 1er et le 3 janvier 2027, avant tout autre ticket.**

Vérifié le 27 décembre 2026 en avançant l'horloge du navigateur : le simulateur et le budget passent
seuls aux règles de 2027. Les textes, non. Dans app/kb.js, une vingtaine de passages parlent de 2027
au futur : impots_classes, conseil_fiscal, allocations, cout_vie, changements_2027, ecole, pension,
conge_parental, animaux, vote, energie, et trois questions. Voir aussi app/avantages.js.

- Mettre le montant de 2027 en premier, celui de 2026 en second ou l'enlever.
- Relire sur les pages officielles ce qui n'était « pas encore publié » (plafonds du logement
  abordable, taux de cotisation définitif, règles d'aide au vélo).
- Puis `node _outils/pages.js`.

- Le tableau des coefficients de `app/loyer.js` (ANNEE, COEF) : prendre celui de 2027 dès que logement.public.lu publie sa calculatrice à jour.
- Réponse « Quel est le salaire minimum au Luxembourg ? » (six langues) : retirer le montant de 2026, garder 2 876,60 et 3 451,92 euros.
- `_outils/comparaison.js` : salaire minimum du Luxembourg (2 876,60 en premier) et de la France (le Smic change au 1er janvier).
- `node _outils/lois.js` : le 1er janvier, il prendra seul les versions 2027 du Code du travail, du Revis et des aides au logement (vérifié le 28-12 : les textes sont déjà publiés).
- `_outils/conventions.js` : relire l'indice sur la page des paramètres sociaux du CCSS et corriger `salaires.indice` s'il a changé.
- Les traductions (`_outils/traductions_*.js`) disent les mêmes phrases au futur : allocations et impots_classes à remettre au présent dans chaque langue, puis `--relu`.

## Ajouté le 29 décembre 2026

- `coup_dur`, « Qu'est-ce que le REVIS » : retirer le montant de 2026 une fois l'année passée, et vérifier les 2 018 euros de 2027 sur les paramètres sociaux de janvier (2 × 101,70 à l'indice 992,24). Même chose dans les cinq langues.
- `transport`, « Quelle aide pour acheter un vélo ? », et `vehicule`, « L'État aide-t-il à louer une voiture électrique ? » : passer au présent, et relire Guichet.lu, dont la page vélo parlait encore de juin 2026.
- `banque`, « Peut-on prêter son argent à l'État luxembourgeois ? » : mettre le taux et la date dès le communiqué officiel (attendu mi-janvier), puis passer au passé quand l'emprunt est vendu. Six langues.

- Carburants et tabac : les réponses « L'essence, le mazout et le gaz en bouteille… » (energie) et « Le tabac va-t-il augmenter… » (cout_vie) sont au futur. La taxe réduite sur les carburants finit le 28 février 2027 : relire Legilux à cette date.
- Allocation de naissance (allocations) et allocation pour un enfant handicapé (handicap) : enlever les montants de 2026, en six langues.

## Préparé le 30 décembre 2026

`_outils/janvier_2027.py` puis `_outils/janvier_2027.sh` font d'un coup, en six langues : salaire
minimum, stages, cotisations des indépendants, REVIS, naissance, allocations familiales, enfant
handicapé, congé parental, barème de l'impôt, leasing social, hausse des pensions, carburants, tabac
et `app/avantages.js`. Essayé sur une copie : tous les passages trouvés, essais bons.

Avant de les lancer : relire les paramètres sociaux de janvier sur ccss.public.lu (salaire minimum,
plafond cotisable, indice) et les montants de la CAE et du REVIS. Ensuite, à la main :

- `cout_vie` : le plafond cotisable et la part des soins de santé, dès qu'ils sont publiés.
- `changements_2027` : le formulaire du complément de vie chère, et sa limite de revenu de janvier.
- `energie` : les phrases au futur sur les vélos, les bornes et la facture.
- `etudes` : le titre de la source CCSS, qui cite encore 2 771,33 euros.
- L'épargne-logement (`conseil_fiscal`) garde la condition d'âge : elle vaut encore pour la déclaration de 2026.
