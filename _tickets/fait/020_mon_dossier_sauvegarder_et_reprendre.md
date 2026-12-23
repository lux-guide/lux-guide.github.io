# Mon dossier : tout ce que j'ai saisi, en une page, à sauvegarder et à reprendre

Type : fonctionnalité.

Constat : tout ce que le visiteur saisit (profil, parcours coché, budget, critères, adresses, sélection) vit dans son navigateur. Changer d'appareil ou vider le cache fait tout perdre, et rien ne le montre d'un seul regard.

À faire : une page « Mon dossier » qui résume en clair ce qui est enregistré (où j'en suis du parcours, mon budget et mon reste à vivre, mes critères et mes communes, mes adresses), avec un lien vers chaque outil ; un bouton pour télécharger le tout dans un fichier, un autre pour le recharger depuis ce fichier ; une version imprimable. Rien ne quitte le navigateur : le fichier est fabriqué sur place. À l'import, vérifier le fichier et ne rien écraser sans le dire.

## 23-12-2026 : traité

Fait : un panneau « Mon dossier » (`#dossier`, `app/dossier.js`), dans le menu « Guide d'installation » avant « Données publiques », lié depuis les paramètres (onglet « Mes données ») et depuis le bloc de reprise de l'accueil.

- Le résumé : dix cartes, une par domaine, chacune avec un lien vers son outil (parcours, profil, « Par où commencer », budget, critères de commune, sélection, commune étudiée, adresses, simulateur, réglages). Une carte vide dit ce qu'elle contiendrait.
- Le reste à vivre est recalculé avec les fonctions que `budget.js` appelle (`window.SIM.calcul` et `window.SIM.menage`), puis la même addition : `budget.js` n'expose pas son propre calcul, `dossier.js` en tient donc un miroir, à suivre si `budget.js` change. Le classement des communes n'est pas refait (`trouver.js` ne l'expose pas) : la carte écrit les critères.
- Télécharger : `vivre-au-luxembourg-dossier-AAAA-MM-JJ.json`, format `vivre-au-luxembourg.dossier` version 1, les valeurs brutes des clés de `STOCKAGE` (lues par `window.UI.stockage()`, ajouté à `ui.js`). Aucun secret n'existe dans le stockage du site ; un nom de clé qui en désignerait un serait écarté.
- Reprendre : fichier vérifié (taille d'un Mo, JSON, format, version, clés connues, forme de chaque valeur), puis un aperçu « ce fichier contient / votre navigateur contient » avant toute écriture, deux choix (compléter ce qui est vide, tout remplacer), « télécharger d'abord mon dossier actuel », annuler. La page se recharge après l'écriture et nomme ce qui a été écrit.
- Imprimer : le résumé seul, daté, deux pages A4 avec un dossier rempli.

Trouvé en route et corrigé : à 390 px, là où la barre de sections défile, le menu d'une famille s'ouvrait sans se voir (le fondu en `mask-image` de la barre rognait le menu). Le fondu se retire tant qu'un menu est ouvert (`app/entete.css`).

Fichiers : `app/dossier.js` (nouveau), `app/ui.js` (`PANNEAUX`, `window.UI.stockage` et `etapeConcernee`, lien dans la reprise de l'accueil), `app/entete.js` (entrée de menu), `app/entete.css` (menu visible sur écran étroit), `index.html` (section, chargeur, lien dans « Mes données », versions), `prevoyance/index.html` et `immatriculation/index.html` (versions de l'en-tête), `README.md`.

Vérifié avec Playwright, 100 contrôles sur deux scripts, tous passés :

- les saisies faites dans les outils (profil, trois étapes cochées, chemin de l'accueil, budget, critères, simulateur, portrait) se retrouvent carte par carte ; la sélection et les adresses ont été posées dans le stockage (la carte interroge Nominatim, coupé pendant le test) ;
- le reste à vivre du dossier est celui de `#budget` sur trois cas : une paie et loyer saisi (1 448 €), deux paies, treize mois, deux enfants et loyer annoncé (4 879 €), commune sans loyer publié (6 620 € avant loyer) ;
- le fichier téléchargé : dix clés, 2,8 Ko, toutes dans `STOCKAGE`, valeurs identiques au stockage, aucun secret ; aucune requête réseau à l'export ni à l'import ;
- aller-retour : export, stockage vidé, import, stockage identique clé par clé, résumé identique, et chaque outil rouvert montre les mêmes saisies ;
- « compléter ce qui est vide » : seules les deux clés vides sont écrites, le budget et le thème existants ne bougent pas ;
- dix-neuf fichiers hostiles (pas du JSON, mauvais format, version inconnue, clés inconnues, `__proto__` à trois niveaux, chaîne de 5 Mo, mauvais types, imbrication, HTML et script dans les chaînes) : refusés avec un message, ou désarmés ; aucune erreur de page, aucun script exécuté, y compris après import et réouverture des outils ;
- clavier seul de bout en bout ; axe-core sans violation critique ni sérieuse, clair et sombre, sur le résumé, l'aperçu, le refus et le dossier vide ; aucun débordement à 390, 768 et 1280 px ; cibles de 44 px à 390 px ; les dix-huit panneaux s'ouvrent sans erreur.

Pas fait :

- le classement des trois premières communes dans la carte des critères : il faudrait que `trouver.js` expose son classement ;
- une fonction de `budget.js` qui rende le reste à vivre, pour supprimer le miroir ;
- trois clés restent hors de « Mes données », donc hors du fichier et hors de « Effacer toutes mes données » : le dernier arrêt cherché (`luxguide.lignes.dst`), l'âge des aires de jeux (`luxguide.jeux.age`), l'étape du simulateur d'emprunt. À ajouter à `STOCKAGE` si l'on veut qu'elles suivent ;
- pas de tuile sur l'accueil : la grille est équilibrée telle quelle ;
- vérification sur Chromium seulement.
