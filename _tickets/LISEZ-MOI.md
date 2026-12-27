# Tickets

Un fichier par ticket. `ouvert/` : à faire ou bloqué. `fait/` : traité, avec ce qui a été fait, ce qui a été vérifié et ce qui ne l'a pas été.

Ce dossier commence par un tiret bas : GitHub Pages ne le publie pas sur le site. Il reste lisible dans le dépôt, qui est public : rien de privé ici.

Règles du site, rappelées pour qui traite un ticket : chaque chiffre a sa source officielle ; une donnée absente se dit absente, elle ne s'estime pas ; une lecture par une IA n'est pas une vérification ; pas de tiret long.

## Une fois par jour, les lois aussi

Avec `node _outils/sources.js`, lancer `node _outils/lois.js` : il prend la nouvelle version d'une loi dès qu'elle s'applique. S'il annonce une mise à jour, relancer `node _outils/pages.js` et vérifier la page `lois/`.
