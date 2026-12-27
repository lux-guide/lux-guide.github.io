# Chercher dans les lois

Type : fonction, à part. Demandé par l'utilisateur le 27-12-2026 : lister les lois et permettre à l'assistant d'y chercher.

- D'abord mesurer : quelles données ouvertes de Legilux sont accessibles (data.public.lu, legilux.public.lu), quel poids pour un site sans serveur.
- Commencer par les lois qui touchent la vie des habitants (bail, travail, impôt, nationalité, circulation, école, sécurité sociale), article par article, texte officiel et lien, chargées seulement à la demande.
- L'assistant cite l'article et renvoie à Legilux ; il ne résume jamais une loi de lui-même.
- L'auteur signale un outil proche dans un dépôt privé : s'en inspirer, ne rien en copier ici.

## Fait

`lois/` : 15 lois et codes, 4 700 articles environ, pris sur le serveur ouvert de Legilux par `_outils/lois.js`, à jour, en licence CC BY. Recherche dans le navigateur (`app/lois.js`), 5 Mo de texte, environ 1 Mo sur le réseau, à la première recherche seulement. L'assistant propose « Voir ce que dit la loi ». Aucun résumé.

Il manque, à reprendre dans un ticket si on le demande : le Code de la sécurité sociale (PDF seulement chez Legilux), l'impôt sur le revenu, le Code de la route, le Code pénal.
