# Rue animée ou calme autour d'une adresse

Type : fonctionnalité. Onglet : Comparer des logements.

Besoin : avant de signer, savoir si la rue vit ou dort. Le site dit le bruit des grands axes, pas les bars, les commerces ni le rang de la rue.

À faire : pour chaque adresse saisie, lire OpenStreetMap (Overpass, ODbL) dans 200 m et 500 m : bars, pubs et boîtes de nuit ; restaurants, cafés et restauration rapide ; commerces ; arrêts de bus et de tram ; écoles et crèches ; aires de jeux ; marché ; rang, vitesse, voies et éclairage de la rue la plus proche ; rue piétonne. Montrer chaque compte, puis un verdict (animée, intermédiaire, calme) dont chaque terme est visible. Ne jamais écrire « calme » quand la carte officielle du bruit donne 55 dB ou plus à l'adresse.

Limites à dire à l'écran : OpenStreetMap est tenu par des bénévoles, un commerce peut manquer ; aucun horaire d'ouverture n'est lu.

## 23-12-2026 : traité

Fait : un nouveau bloc « La rue : animée ou calme » dans l'onglet Comparer des logements, juste sous « Ce que l'adresse subit ». Module autonome `app/animation.js`.

- Pour chaque adresse enregistrée, et pour un point cliqué sur la carte (« Lire la rue ici »), une requête Overpass depuis le navigateur du visiteur. Rien n'est demandé avant l'appui sur un bouton. Adresses lues l'une après l'autre, 1,5 s de pause, `overpass-api.de` puis `overpass.openstreetmap.fr` en secours, réponse gardée pour la session.
- Tableau côte à côte : le verdict et ses cinq termes (valeur, compte ou ne compte pas), le bruit officiel carte par carte, la rue la plus proche (nom, rang, vitesse, voies, éclairage, revêtement, « non renseigné » sinon, plus grand axe dans 200 m), les comptes dans 200 m et 500 m par famille, le plus proche de huit choses utiles en minutes à pied.
- Règle : un point pour une rue de rang secondaire ou plus (ou piétonne avec 10 commerces ou plus), 10 commerces, 3 bars, 3 arrêts, 5 restaurants ou cafés, le tout dans 200 m. 3 points : animée ; 2 : intermédiaire ; 0 ou 1 : calme. Expliquée dans « Comment c'est calculé ».
- « Calme » ne s'écrit pas seul dans une zone de bruit de l'État (55 dB ou plus) : « peu de commerces, mais dans une zone de bruit cartographiée ». Bruit muet : « bruit officiel non lu », ou « lu en partie ». Les quatre cartes de bruit sont relues par `window.RISQUES`, cherchées par identifiant.
- Service muet : « Le service n'a pas répondu », bouton Réessayer, aucun zéro.
- Les lieux comptés en points de couleur sur la carte, légende, cercles de 200 m et 500 m, bouton pour les enlever.
- Limites écrites sous le tableau, crédit ODbL avec lien.

Trois choix qui s'écartent de la demande à la lettre, à valider :

- le plus proche supermarché, boulangerie, gare, école, aire de jeux, pharmacie, médecin est cherché jusqu'à 1,5 km (toujours dans la même requête), sinon la réponse serait presque toujours « aucun » ; les comptes restent à 200 m et 500 m ;
- deux poteaux d'arrêt du même nom à moins de 100 m comptent pour un arrêt, sinon deux arrêts de bus suffiraient à passer le seuil de trois ;
- les voies de service (allées de parking), chemins et pistes ne sont pas des candidates à « la rue la plus proche ».

Fichiers : `app/animation.js` (nouveau), `index.html` (balise de script, phrase dans « Mes données »), `README.md` (section, protection des données, liste des fichiers).

Vérifié, et comment :

- 45 essais des calculs avec node, sur des cas posés à la main : distance au tronçon (perpendiculaire, bout, 3-4-5, diagonale, segment nul, tronçon proche contre sommet proche), comptes par rayon, arrêts rapprochés, minutes à pied, chaque seuil du verdict, rue piétonne, les trois textes de « calme ».
- Dans Chromium (Playwright), réponses Overpass et géoportail simulées : un centre animé (5 points), une rue résidentielle (calme), une rue sans commerce dans une zone de bruit routier ; premier serveur en 504 puis second qui répond ; réponse 200 avec remarque d'erreur ; les deux serveurs muets puis réessai ; bruit muet ; bruit lu en partie ; aucune adresse ; mémoire de session après rechargement (aucune requête de plus) ; aucun appel avant l'appui ; 1,5 s entre deux requêtes.
- Aucune erreur de page, aucun débordement horizontal à 390, 768 et 1280 px, thèmes clair et sombre, boutons de 44 px, `node --check`.

Pas vérifié : **le service Overpass réel n'a pas été joint**, ni le géoportail : l'environnement de travail n'y a pas accès, tout est simulé. Restent donc à voir dans un vrai navigateur : que la requête passe telle quelle sur les deux serveurs et dans le délai, que `overpass.openstreetmap.fr` accepte l'appel depuis le site, le poids d'une réponse en plein centre-ville, et la forme réelle du champ de niveau des cartes de bruit (lu ici sur une valeur simulée « 60 - 64 dB »). Les seuils du verdict n'ont été confrontés à aucune adresse réelle.

Deux choix de plus, à connaître : être dans une zone de bruit cartographiée vaut « 55 dB ou plus » sauf si le service annonce un niveau inférieur (hypothèse, jamais confrontée au vrai service) ; quand aucune adresse n'a pu être lue, le tableau s'arrête à la ligne du verdict.
