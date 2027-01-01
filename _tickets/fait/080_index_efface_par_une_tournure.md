# 080. L'index de l'assistant effaçait les mots-clés de onze réponses

Type : défaut de l'assistant. Trouvé le 01-01-2027, relecture « frontalier » (25 questions, réponse ouverte contrôlée une à une). Le défaut était déjà sur main.

- « Où un frontalier paie-t-il ses impôts ? », posée telle quelle, ouvrait « Frontalier français : dois-je déclarer mon salaire luxembourgeois en France ? ». Un frontalier belge ou allemand recevait donc la réponse française.
- Cause : l'index collait la question et ses mots-clés en un seul texte, puis lui appliquait les tournures de `PROCHES`. Une tournure prévue pour une question posée (« où … travaille … ») prenait ce texte pour une question et le remplaçait en entier : les mots de la réponse disparaissaient de l'index. Onze réponses étaient touchées (frontalier et impôts, conjoint et assurance maladie, locataire qui ne paie plus, temps partiel, surveillance au travail, panne d'internet, responsabilité civile deux fois, chien ou chat venu de l'Union, banque pour un étudiant, fin de bail).
- Les essais ne le voyaient pas : ils contrôlent la fiche ouverte, pas la réponse.

Tenu par : Lux guide (foyer), 1er janvier 2027.

**Fait le 01-01-2027** :
- `app/chat.js` : la question et chaque mot-clé s'indexent séparément ; la tournure « quelle banque pour … » ne prend plus « étudiant » ou « enfant ».
- `app/kb.js` : mots-clés de « Où un frontalier paie-t-il ses impôts ? » complétés (imposé, imposable).
- Quatre tournures « frontalier » ajoutées vers des réponses existantes (où suis-je imposé, bourse de l'enfant, retraite, nationalité).
- `_outils/questions.js` : essai permanent, chaque question du guide posée telle quelle doit ouvrir sa propre réponse (739 sur 739), et six essais.
- Contrôle avant et après sur 976 questions : 11 réponses changent, toutes vers la bonne réponse ; aucune autre ne bouge.

**Pas vérifié** : les cinq autres langues n'ont pas d'essai « ouvre sa propre réponse » ; « Je suis frontalier, dois-je faire une déclaration d'impôt au Luxembourg ? » ouvre la réponse générale sur l'impôt du frontalier, qui ne dit pas si la déclaration est obligatoire.

**Fait le 01-01-2027, cinq autres langues** : même contrôle sur les 3 651 questions traduites. Six écarts, tous en portugais : cinq questions courtes dont la langue n'était pas reconnue (vacinas, contraceção, taxista, seguro de dependência, comparar contratos), corrigées par cinq mots ajoutés à la liste portugaise de `app/langues.js` ; une question (demande d'allocations) ouvrait sa voisine sur le montant, son titre portugais est reformulé. `_outils/questions_langues.js` porte maintenant l'essai permanent (3 651 sur 3 651).
