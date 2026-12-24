# Le bouton retour, et arriver au bon endroit

Type : correction.

Constat (relevé au ticket 024, en parcourant le site au téléphone et sur écran large) :

- Dans « Comprendre une commune », changer de commune, ouvrir un quartier ou passer à la comparaison remplace l'adresse sans créer d'entrée d'historique (`poserAdresse` de `app/portrait.js` appelle `history.replaceState`). Après Trouver ma commune, puis le portrait de Mamer, puis celui de Luxembourg, puis le quartier Limpertsberg, le bouton retour du navigateur ramène à Trouver ma commune : les trois lectures intermédiaires sont perdues.
- Le retour vers un panneau le rouvre toujours en haut (`ouvrir` de `app/ui.js` fait `scrollTo(0, 0)`). Depuis la 30e ligne du classement de Trouver ma commune, « Lire son portrait » puis retour : il faut redescendre toute la page et redéplier la ligne.
- « Comparer » dans la barre de sélection ouvre la comparaison en haut du panneau : sur un téléphone, le titre, le chapeau, la barre, les trois onglets, le formulaire et la carte passent avant le premier chiffre, soit environ deux écrans. Même chose pour « Les voir sur la carte », qui arrive sur un chapeau de seize lignes.

À faire : une entrée d'historique par commune, quartier ou comparaison ouverte par un geste du visiteur (et non par la restauration de l'état) ; retenir la position de défilement de chaque panneau et la rendre quand on y revient par l'historique ; faire arriver « Comparer » et « Les voir sur la carte » sur le résultat. Vérifier avec le lien partagé d'un portrait, et que l'ancre `#portrait/...` ne boucle pas avec l'écoute de `hashchange` de `ui.js`.
