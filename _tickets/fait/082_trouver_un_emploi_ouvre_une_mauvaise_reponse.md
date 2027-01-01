# 082 · « Comment trouver un emploi au Luxembourg ? » ouvre une mauvaise réponse

Trouvé le 1er janvier 2027 en relisant le site à la place d'un arrivant.

- « Comment trouver un emploi au Luxembourg ? » ouvre « Puis-je avoir deux emplois en même temps ? ».
- « Comment trouver un emploi au Luxembourg depuis l'étranger ? » ouvre la réponse sur l'étudiant étranger.
- « Comment trouver un travail au Luxembourg ? », mot pour mot, ouvre bien sa réponse.

Cause probable : « trouver » et « luxembourg » sont des mots vides, il ne reste que « emploi », porté par beaucoup de questions. Une règle de reformulation vers les mots-clés de la question a été essayée puis retirée : elle faisait perdre à la question du guide sa propre réponse. À reprendre dans `app/chat.js` (poids du titre, ou mot « trouver » gardé devant « emploi » et « travail »).

Autres manques vus le même jour, sans source officielle lue : garde d'un chien pendant les vacances, fuite d'eau dans la rue, contester une taxe communale.

**Fait le 01-01-2027** : règle de reformulation dans `app/chat.js` (« comment/où trouver/chercher un emploi, un job, du travail », avec ou sans « au Luxembourg » ou « depuis l'étranger »). La première tentative ratait parce que le nom de lieu « Luxembourg » est retiré de la question avant la recherche : la règle accepte maintenant « au » seul. Trois essais ajoutés à `_outils/questions.js`.

**Pas fait** : garde d'un chien pendant les vacances, fuite d'eau dans la rue, contester une taxe communale (aucune source officielle lue).
