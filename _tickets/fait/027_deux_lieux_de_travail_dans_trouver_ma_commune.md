# Deux lieux de travail dans « Trouver ma commune »

Type : fonctionnalité.

Constat (relevé au ticket 024, parcours d'un couple) : l'outil ne prend qu'un lieu de travail, et c'est une commune. Un couple dont l'un travaille au Kirchberg et l'autre à Esch-sur-Alzette doit classer deux fois et croiser les deux listes de tête. Le Kirchberg, la Cloche d'Or et la gare se choisissent tous comme « Luxembourg », alors que la base des trajets (`cartes/trajets_kb.js`) et le portrait connaissent déjà le Kirchberg comme destination à part (« 14 min jusqu'au Kirchberg »).

À faire : un second lieu de travail facultatif ; le critère « Près de mon lieu de travail » et le filtre « à moins de 30, 45 ou 60 minutes » portent alors sur les deux trajets (le plus long des deux pour le filtre, et dire lequel) ; la ligne dépliée donne les deux durées. Proposer les destinations que la base des trajets contient déjà, Kirchberg compris, plutôt que la seule commune. Ne rien estimer pour une paire de communes sans trajet trouvé : le dire, comme aujourd'hui.

## 24-12-2026 : traité

- Second lieu de travail, facultatif, sous le premier. Les deux listes proposent les cent communes et les quartiers que la base des trajets connaît : Kirchberg, Gare, Gasperich (où se trouve la Cloche d'Or).
- Avec deux lieux, le critère et le filtre portent sur le plus long des deux trajets, et chaque ligne dit vers lequel. La ligne dépliée donne les deux durées, leurs arrêts et leur fréquence. La carte pose les deux points et se colore par le plus long.
- Une commune sans trajet vers un seul des deux lieux est rangée après toutes les autres, et la ligne dit lequel manque. Rien n'est estimé.
- Les anciennes sauvegardes et les anciens dossiers se relisent : le champ `travail2` y est seulement absent.

Vérifié : Kirchberg et Esch-sur-Alzette comparés à la base des trajets pour six communes, et les effectifs des trois durées (1, 10 et 39 communes).
