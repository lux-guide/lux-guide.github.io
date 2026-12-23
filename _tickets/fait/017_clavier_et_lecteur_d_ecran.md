# Clavier et lecteur d'écran : tout le site

Type : accessibilité.

Constat connu : les tuiles de l'accueil sont des blocs non focalisables. À faire : passer chaque onglet au clavier seul (tabulation, Entrée, Échap), vérifier l'ordre de focus, le focus visible dans les deux thèmes, les noms accessibles des boutons à icône, les titres dans l'ordre, les contrastes de texte, les tableaux avec leurs en-têtes, les annonces des résultats qui changent. Corriger ce qui manque.

## 23-12-2026 : traité

Mesuré avec Chromium (Playwright) et axe-core 4.14, règles WCAG 2.1 A et AA : 27 états (les 21 panneaux et vues, une ligne dépliée de « Trouver ma commune », la recherche, l'assistant et un menu ouverts, `prevoyance/` et `immatriculation/`), à 1280 et 390 px, thèmes clair et sombre, soit 108 passages. S'y ajoutent un parcours à la tabulation de chaque panneau et 43 scénarios de focus.

| | Avant | Après |
|---|---|---|
| Violations axe critiques | 6 | 0 |
| Violations axe sérieuses | 290 | 0 |
| Blocs cliquables hors tabulation, par thème | 128 | 0 |
| Panneaux avec un saut de niveau de titre | 5 | 0 |
| Tableaux de données sans en-tête | 2 | 0 |
| Scénarios de focus en échec | 14 sur 37 | 0 sur 43 |

Corrigé :

- lien « Aller au contenu » en premier arrêt, sur toutes les pages (`app/entete.js`, `app/entete.css`) ;
- tuiles de l'accueil, cartes du comparateur, lignes du classement des communes et des aires de jeux : dans la tabulation, Entrée et Espace (`app/ui.js`, `app/cartes.js`, `app/jeux.js`) ;
- focus : au titre du panneau après un menu ou une tuile, au titre de la fiche à son ouverture, à la carte d'origine au retour, au bouton équivalent quand une vue se redessine ; Échap referme l'assistant et rend le focus à sa bulle (`app/ui.js`) ;
- anneau de focus sur le champ de recherche de l'accueil, qui n'en avait aucun (`app/accueil.css`) ;
- annonces discrètes des résultats qui changent, un compte ou un chiffre et non le contenu : `window.annoncer` (`app/entete.js`), appelé depuis les fiches, les questions, le simulateur, la capacité d'emprunt, le budget, « Trouver ma commune », la recherche par critères et l'assistant ;
- niveaux de titre et `scope` des en-têtes de tableau repris après coup dans le panneau affiché (`reprendreStructure` dans `app/ui.js`) ;
- noms : neuf panneaux nommés par un identifiant disparu, la marque et le bouton de recherche (nom sans le texte affiché), les champs de recherche et de l'assistant, la poignée de l'assistant (valeur), les repères de carte ;
- contrastes : les quatre teintes d'« Économies et avantages fiscaux » en thème sombre (2,2:1 à 3,5:1), la case inactive de « Trouver ma commune » (3,3:1), les liens des crédits de carte (3,2:1) ;
- `prefers-reduced-motion` appliqué à tout le site (`app/entete.css`).

Reste, et pourquoi :

- les formes des cartes dessinées (« Trouver ma commune », « Comprendre une commune ») et les polygones des cartes Leaflet ne se choisissent qu'à la souris : la liste, le classement ou le champ de commune à côté donnent les mêmes choix ;
- le classement des communes ajoute cent arrêts de tabulation ; le lien d'évitement et la recherche les contournent ;
- pas de repère `footer`, le site n'a pas de pied de page.

Non testé : aucun lecteur d'écran réel, ni Firefox ni Safari, ni le zoom à 200 %. Les règles automatiques ne voient qu'une partie des obstacles ; axe laisse de côté les contrastes sur image, repris à la main pour la seule photo de l'accueil (64 textes, aucun sous le seuil).

Vérifié après coup : aucun panneau en erreur, aucun débordement horizontal à 390, 768 et 1280 px, fiche ouverte à la souris et au clavier, outil ouvert depuis une tuile au clavier, recherche, ligne dépliée, filtre ajouté. Détail dans le README, section « Accessibilité : clavier et lecteur d'écran ».
