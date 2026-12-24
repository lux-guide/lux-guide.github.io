# Le bouton retour, et arriver au bon endroit

Type : correction.

Constat (relevé au ticket 024, en parcourant le site au téléphone et sur écran large) :

- Dans « Comprendre une commune », changer de commune, ouvrir un quartier ou passer à la comparaison remplace l'adresse sans créer d'entrée d'historique (`poserAdresse` de `app/portrait.js` appelle `history.replaceState`). Après Trouver ma commune, puis le portrait de Mamer, puis celui de Luxembourg, puis le quartier Limpertsberg, le bouton retour du navigateur ramène à Trouver ma commune : les trois lectures intermédiaires sont perdues.
- Le retour vers un panneau le rouvre toujours en haut (`ouvrir` de `app/ui.js` fait `scrollTo(0, 0)`). Depuis la 30e ligne du classement de Trouver ma commune, « Lire son portrait » puis retour : il faut redescendre toute la page et redéplier la ligne.
- « Comparer » dans la barre de sélection ouvre la comparaison en haut du panneau : sur un téléphone, le titre, le chapeau, la barre, les trois onglets, le formulaire et la carte passent avant le premier chiffre, soit environ deux écrans. Même chose pour « Les voir sur la carte », qui arrive sur un chapeau de seize lignes.

À faire : une entrée d'historique par commune, quartier ou comparaison ouverte par un geste du visiteur (et non par la restauration de l'état) ; retenir la position de défilement de chaque panneau et la rendre quand on y revient par l'historique ; faire arriver « Comparer » et « Les voir sur la carte » sur le résultat. Vérifier avec le lien partagé d'un portrait, et que l'ancre `#portrait/...` ne boucle pas avec l'écoute de `hashchange` de `ui.js`.

## 24-12-2026 : traité

- `app/ui.js` : chaque entrée d'historique porte un numéro (`history.state`), et la position de lecture est retenue sous ce numéro. Une entrée qui revient avec son numéro est un retour, sa position est rendue une fois le panneau écrit ; sans numéro, la page est nouvelle et s'ouvre en haut. Vaut aussi pour un rechargement ou un retour depuis une autre page (`sessionStorage`). Si le visiteur défile avant, la page reste où il est.
- `app/portrait.js` : une commune, un quartier, une comparaison ou une des trois vues ouverts par un geste créent une entrée ; la restauration de l'état complète seulement l'adresse. `pushState` et `replaceState` ne déclenchent pas `hashchange` : pas de boucle.
- « Comparer » arrive sur le titre de la comparaison. « Les voir sur la carte » arrive sur la carte, sous un titre ajouté qui nomme les communes. Le focus va à ce titre.
- La feuille de style anime tout défilement : les arrivées sont maintenant immédiates.

Vérifié à 390 et 1280 px : le parcours du constat, quatre retours puis quatre avances ; la 30e ligne de Trouver ma commune retrouvée dépliée et à sa place ; sept liens directs quittés par un seul retour ; les deux boutons au clavier.

Non fait : après un rechargement de la page, la ligne dépliée de Trouver ma commune se referme (elle n'est retenue qu'en mémoire par `app/trouver.js`), la position peut donc tomber un peu à côté.
