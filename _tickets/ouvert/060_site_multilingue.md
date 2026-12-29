# Un site multilingue

Type : public. Demandé par le propriétaire du site le 28-12-2026 : « Le site doit être multilingue. »

Précisé le même jour : anglais, portugais, allemand, italien, et d'autres s'il le faut, selon la population.
Chaque page est un résumé dans la langue du lecteur ; elle renvoie aux sources en disant leur langue.

Pourquoi cet ordre : 88 300 Portugais, 49 300 Français, 25 500 Italiens, 18 300 Belges et 12 100 Allemands
vivent au Luxembourg au 1er janvier 2026 (STATEC).

État le 29-12-2026 : 38 fiches sur 58 en anglais, 38 en portugais, 37 en allemand et en italien (emploi, séparation, décès, déménager, télécom, indépendant, études, couple, santé au quotidien, déclaration d'impôt, déductions, achat, véhicule, congés, congé parental, pension, maladie, frontalier, complémentaire santé, banque, transports, permis, problème de logement, violences, nationalité, problème au travail, titre de séjour en portugais seulement, contrat de travail, école, classes d'impôt, allocations, garde, bail, chômage, arrivée,
sécurité sociale, logement, argent qui manque). Menu des langues sur toutes les pages, liens hreflang entre
toutes les versions. Le guide répond dans la langue de la question
(app/langues.js), sur l'accueil et en haut du sommaire de chaque langue. L'accueil, les outils et la page
des questions sont en français seulement.

1. Portugais d'abord, puis anglais, italien et allemand :
   handicap, langues, vote, énergie, coût de la vie, puis les autres
2. Fait le 29-12-2026 : le guide répond dans la langue de la question.
3. Traduire l'accueil et les outils les plus utiles (salaire net, trouver sa commune).
4. Ensuite, l'espagnol et d'autres langues, d'après la population. Chiffre espagnol à lire chez STATEC.
5. Faire relire chaque langue par une personne qui la parle.

Garde-fous dans `_outils/pages.js` : il échoue si le français d'un texte traduit a changé, ou si un chiffre du
français manque à la traduction. Après relecture : `node _outils/pages.js --relu pt arrivee`.

Fini quand : les fiches de l'étape 1 sont en ligne dans les quatre langues, et l'étape 2 fonctionne.
