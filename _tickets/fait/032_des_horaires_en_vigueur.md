# Des horaires en vigueur

Type : données.

Constat : `lignes/lignes_kb.js` vient d'un fichier d'horaires qui a pris fin le 12 décembre 2026, sur un jour sans train au nord d'Ettelbruck ni vers Wasserbillig. Un fichier valable du 23 décembre 2026 au 2 juillet 2027 est publié sur data.public.lu.

À faire : reconstruire la base des lignes sur un mardi scolaire ordinaire, puis les temps de trajet entre communes ; garder l'outil de construction dans `_outils/` ; mettre à jour les limites écrites sur les pages.

## 24-12-2026 : traité

- `_outils/lignes.py` : le script d'origine, retrouvé dans l'historique git, réécrit et complété. Sur l'ancien fichier et le 8 septembre 2026, il redonne l'ancienne base à l'octet près, date de construction mise à part.
- Jour de référence : mardi 2 février 2027, en période scolaire, toutes les lignes de train entières. Le 19 janvier, d'abord envisagé, a moins de trains au nord d'Ettelbruck.
- 418 lignes scolaires du RGTR, réservées aux élèves, sont écartées ; les 19 de la Ville de Luxembourg, ouvertes à tous, restent. La règle vient de mobiliteit.lu, lue dans un moteur de recherche : **la page elle-même reste à relire**.
- Heures à une minute près de l'horaire officiel, contre 241 secondes au 95e centile avec l'ancienne méthode. Les haltes d'une minute et plus sont comptées.
- `cartes/trajets_kb.js` recalculé : 9 728 paires avec un trajet (9 503 avant). Wincrange gagne 35 minutes vers la capitale, Troisvierges 26, Clervaux 19 ; une vingtaine de communes perdent de une à sept minutes.
- Textes du site : jour, période, comptes et trains manquants sont lus dans la base. Commandes à relancer : `_outils/LISEZ-MOI.md`.

Vérifié : cinq trajets et plus relus dans les passages bruts du fichier ; 215 paires tirées au sort recalculées par une seconde méthode (204 égales, 10 à une minute, une à deux) ; pages essayées à 390 et 1280 px, avis de période finie absent le 2 juillet 2027 et présent le 3.

Non fait : la base ne sait pas à quels arrêts certains bus transfrontaliers ne font que déposer ou que prendre (environ 1 % des passages) ; la page le dit.
