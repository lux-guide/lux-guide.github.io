# Comparer deux communes côte à côte, imprimer et partager un portrait

Type : fonctionnalité. Onglet Comprendre une commune.

À faire :
1. Deux ou trois communes côte à côte (`#portrait/comparer/A/B`) : les mêmes lignes, le chiffre de chacune, son rang, et une phrase par ligne qui dit l'écart en clair. Une donnée absente d'un côté se dit absente.
2. Un portrait imprimable proprement (une feuille ou deux, sans navigation), sources en pied.
3. Un bouton qui copie le lien du portrait ou de la comparaison.

## 23-12-2026 : traité

Fait, dans `app/portrait.js` seul (plus le README) :
1. **Comparaison** `#portrait/comparer/<A>/<B>` et `/<C>` facultatif. On y arrive depuis un portrait (« Comparer avec… » : un champ avec la liste des cent communes, et les cinq communes au profil proche à un clic), depuis la recherche (une case à cocher par résultat, deux ou trois, puis « Comparer ») et par un troisième bouton en tête du panneau. Dix-neuf lignes, celles du portrait, sous les mêmes titres ; pour chaque commune le chiffre, le rang, et une marque sur un trait commun du minimum au maximum des cent communes (losange, rond, carré creux : la forme distingue, pas seulement la teinte). Une phrase par ligne, écrite par le code. En tête, les trois lignes où les rangs s'écartent le plus.
2. **Règles des phrases**, écrites aussi dans « Comment lire » : écart toujours donné, calculé sur les chiffres affichés ; pourcentage seulement pour loyers, prix, salaire, population, densité, arrêts, lignes, et « N fois le chiffre de… » à partir du double ; points entre deux parts ; « à peu près le même » sous 0,5 point ou 2 % (`SEUIL_PROCHE`) ; « non publié pour X, donc pas de comparaison » quand un côté manque ; « sans objet pour Luxembourg » pour la distance à la capitale ; aucun mot de jugement. Accords : « au Lac de la Haute-Sûre », « dans la Vallée de l'Ernz », « qu'à », « d'Esch-sur-Alzette », « non publiée » au féminin, singulier sous deux (« 0,9 an », « 1,7 point »).
3. **Impression** : bouton « Imprimer » et `@media print` pour le portrait, le quartier et la comparaison. Ni barre, ni boutons, ni bulle ; noir sur blanc y compris en thème sombre ; deux colonnes ; paragraphes et lignes non coupés ; carte et profil gardés ; chaque « i » devient un numéro, les sources sont listées en pied.
4. **Partage** : « Copier le lien » (`navigator.clipboard`, secours par un champ sélectionné), confirmation dans une zone `aria-live`. Le titre de l'onglet suit la commune ou la comparaison et revient à « Vivre au Luxembourg » en quittant le panneau.
5. Au passage : « 1re commune la plus proche » au lieu de « 1er commune » dans le portrait ; le portrait se complète désormais (écoles, arrêts) même si le curseur est dans un champ au moment où les bases arrivent.

Fichiers : `app/portrait.js`, `README.md` (section « Comprendre une commune », points 8 et 9). `app/ui.js` et `index.html` non touchés : la branche `portrait/` de `ouvrirDepuisHash` suffit. La version de `portrait.js` dans `index.html` reste à relever.

Vérifié avec Playwright (Chromium), 71 contrôles, 0 échec, aucune erreur de page :
- texte complet relu pour Luxembourg et Esch-sur-Alzette, Strassen et Mersch, Groussbus-Wal et Bous-Waldbredimus (dix lignes sans chiffre d'un côté ou des deux), Lac de la Haute-Sûre et Vallée de l'Ernz, Useldange et Ell, et deux comparaisons à trois ;
- 14 écarts et pourcentages recalculés à part, en node, depuis `cartes/communes_kb.js` : 0 différence ;
- liens profonds à deux et à trois au chargement à froid, nom avec barre oblique (Redange/Attert), nom inconnu, `hashchange` ;
- copie du lien relue dans le presse-papiers (comparaison et quartier), et le secours quand le presse-papiers refuse ;
- impression : `emulateMedia({media:'print'})` puis `page.pdf()` en A4 : 3 pages pour le portrait de Mersch, 4 pour une comparaison à deux ou à trois, 4 pour Luxembourg avec un quartier ; pages regardées une à une ;
- portrait, quartier, classement des quartiers, recherche à deux filtres, texte libre : inchangés ;
- aucun débordement horizontal à 390, 768 et 1280 px, clair et sombre, sur le portrait, les comparaisons et la recherche ; cibles de 44 px à 390 px ; `node --check`.

Pas fait :
- un portrait en « une feuille ou deux » au sens strict : il tient en trois pages A4 (deux de texte, la troisième ne porte que la fin des sources et la note « Comment lire »), une comparaison en quatre ;
- la comparaison de quartiers de la capitale entre eux ;
- le lien copié de la recherche par critères ne porte pas les critères (la recherche n'a pas de bouton « Copier le lien ») ;
- les écoles, les gares et les nationalités ne sont pas comparées : ce sont des listes, elles restent dans chaque portrait.
