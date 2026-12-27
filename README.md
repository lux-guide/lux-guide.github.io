# Vivre au Luxembourg

Le site s'est d'abord appelé « S'installer au Luxembourg ». Le nom a changé le 18 septembre 2026
parce que le contenu a dépassé l'arrivée : le simulateur de salaire net, le comparateur, les
cartes des communes et les transports servent autant à quelqu'un qui vit ici depuis vingt ans.
Un nom qui désigne les nouveaux arrivants écartait tous les autres dès l'onglet du navigateur.
Ce qui concerne vraiment l'arrivée est regroupé dans le menu « Guide d'installation ».

« Vivre au Luxembourg » ne désigne aucun public, et suit le même modèle que le site voisin,
« Épargne-retraite au Luxembourg ». La deuxième ligne du cartouche ne change pas.

Ce qui suit retrace le choix précédent, et les raisons de garder la forme en cartouche.

L'ancien nom disait exactement ce qu'était le site à ses débuts. Deux tentatives de renommage
l'ont confirmé par l'absurde. « Moien », le bonjour luxembourgeois, obligeait le hero à consacrer
une phrase à traduire le mot, et s'adressait dans une langue locale à un public qui par définition
ne la parle pas encore. « Guide d'installation », censé rattraper le premier, désigne d'abord en
français le manuel de montage d'un appareil.

Le seul argument solide contre le nom d'origine était sa longueur, 223 px qui disparaissaient dès
qu'une fenêtre se resserrait. C'était un problème d'en-tête, résolu depuis autrement. Le nom tient
maintenant sur **deux lignes dans un cartouche**, comme un titre de collection : « S'installer »
en romain, « AU LUXEMBOURG » en petites capitales espacées en dessous. 149 px au lieu de 223, et
il ne disparaît à aucune largeur, jusqu'à 320 px.

Application autonome : un site d'information structuré, un simulateur de salaire net et une foire aux questions que l'on interroge avec ses mots.

Le contenu est **entièrement générique et anonyme**. Aucune donnée personnelle n'y figure, ni dans le code, ni dans la base de connaissances.

---

## Démarrer

### Sans rien installer

Ouvrir `index.html` dans un navigateur. Tout fonctionne : fiches, recherche, parcours, simulateur, et l'assistant en mode local.

### Avec le serveur (assistant connecté à un modèle)

```
node server/server.js
```

Puis ouvrir http://localhost:8787. Node 18 ou supérieur suffit, il n'y a aucune dépendance npm.

Le serveur lit `API_KEY`, `BASE_URL` et `MODEL_CHAT` dans le `.env` à la racine du dépôt. La clé reste côté serveur et n'est jamais transmise au navigateur. Si la configuration est absente ou invalide, l'application bascule automatiquement en mode local, sans erreur visible pour l'utilisateur.

---

## Une barre pour tout le site

La barre n'est écrite dans aucune page. `app/entete.js` l'écrit depuis une seule liste d'entrées, avec ses trois familles et leurs menus, et porte son comportement : ouverture des menus, clavier, fondu quand elle défile, molette. `app/entete.css` porte son apparence. Ajouter ou renommer une entrée se fait donc à un seul endroit, et vaut pour toutes les pages.

Chaque page dit à la barre où elle se trouve, par les attributs de `<header id="entete">` :

1. **Le guide** (`data-racine=""`) est une application à panneaux : ses entrées sont des boutons, que `ui.js` relie à ses panneaux.
2. **Une rubrique dans sa propre page**, comme Épargne et retraite (`data-racine="../" data-courant="epargne" data-assistant="panneau"`), reçoit les mêmes entrées en liens vers le guide, `../#fiches` par exemple. Sa famille et son entrée sont marquées, et l'entrée Assistant ouvre l'assistant de la rubrique.

Une rubrique vit dans sa propre page quand son code est lourd et ne sert qu'à elle : il ne se charge alors que si on l'ouvre. La place de la barre reste l'affaire de chaque page, fixe dans le guide, collante en haut de la colonne dans une page à volet.

```bash
python -m http.server 8941 --directory lux_guide
python lux_guide/test_entete.py
```

---

## Ce que contient l'application

Les sections sont dix, et dix noms alignés dans une barre ne se lisent plus : on les
parcourt tous avant d'en choisir un. Elles sont donc rangées en **trois familles**, chacune
derrière un menu qui dit en une ligne ce que contient chaque section. L'accueil et
l'assistant restent des entrées directes, ce sont les deux que l'on prend sans réfléchir.

| Famille | Section | Contenu |
|---|---|---|
| | Accueil | Entrée par catégorie et questions les plus posées |
| Le guide | Fiches | Fiches thématiques illustrées, recherche plein texte, filtrage selon le profil |
| Le guide | Parcours | Frise chronologique personnalisée, étapes cochables (avancement conservé dans le navigateur) |
| Le guide | Questions et réponses | Toutes les questions recensées, chaque réponse adossée à une fiche |
| Budget | Simulateur | Quatre sous-onglets : salaire net par classe d'impôt, plan de financement du net au prix d'achat avec les aides de l'État, arbre de décision de la classe, et onze simulateurs officiels |
| Budget | Comparateur | Habitation sur documents réels, auto, mobile et électricité en démonstration |
| Budget | Économies et avantages fiscaux | Vingt-huit avantages en cinq moments de vie, chacun avec son montant, sa source officielle et son mode : automatique, à la déclaration, à demander, par l'employeur |
| Où habiter | Comparer des logements | Distances au lieu de travail, écoles, crèches, transports, commerces, santé (OpenStreetMap) |
| Où habiter | Bus, tram et train | Un itinéraire avec correspondances d'un lieu à un autre, à une heure donnée, et tous les arrêts d'où l'on rejoint une adresse sans changement, colorés par temps de trajet. « Une ligne » tout court ne disait pas de quoi il s'agissait |
| Où habiter | Les cent communes | Quarante-huit indicateurs par commune, douze séries annuelles, cent quatre-vingt-neuf nationalités, et les neuf cent six communes frontalières de France, de Belgique et d'Allemagne |
| | Assistant | Le seul chatbot de l'application : il construit un profil puis cible ses réponses, en pleine page, en panneau latéral ou en bulle. Son onglet porte un point qui respire : ce n'est pas une page de plus, c'est quelqu'un qui attend |
| Outil | Paramètres | Cinq onglets : apparence, profil, mes données, contenu, calcul |

Les ancres directes ne changent pas : `index.html#simulateur`, `#cartes`, `#lignes`,
`#assistant`, `#fiche/banque`. Une section ouverte par son ancre marque sa famille dans la
barre, sinon le menu ne dirait plus où l'on est.

Chaque fiche distingue deux registres : le corps, strictement officiel et sourcé, et un bloc « Astuces de la communauté » (retours d'expérience présentés comme tels, sans valeur officielle), porté par `app/communaute.js` qui est autonome et se modifie directement.

### La liste des fiches

Neuf photos pour trente-six fiches, une par catégorie : sur la grille, la même façade revenait cinq fois de suite et le même sapin illuminé quatre fois. Le lecteur ne distinguait plus les cartes, et la répétition ressemblait à un défaut de chargement plutôt qu'à un choix. La photo a quitté la grille. Elle reste là où elle a du sens, dans le bandeau de la fiche ouverte, et la page cesse de charger trente-six images.

À sa place, une identité de thème sobre : un filet de couleur sur le bord haut de chaque carte, une couleur par thème. Le thème se lit en balayant la colonne, sans lire l'étiquette.

Les fiches sont aussi **groupées par thème**, avec un intitulé et un compte. Trente-six cartes d'un bloc, toutes du même poids, ne disaient pas par où commencer. Dans un groupe, l'étiquette de chaque carte disparaît : elle répéterait le titre juste au-dessus. Elle revient dès que les cartes sont mêlées, après une recherche ou un filtrage par profil.

### L'ordre des thèmes suit la vie, pas l'écriture

Les thèmes sortaient dans l'ordre où la base avait été écrite : la santé avant le logement, et dans Administratif « Quitter le Luxembourg » avant « Voter ». Une table dans `app/ui.js` (`ORDRE_FICHES`) fixe l'ordre des thèmes (s'installer, se loger, travailler, l'impôt, l'argent, la santé, la famille, se déplacer, le quotidien) et, dans chacun, celui des fiches : ce qui se fait d'abord vient d'abord. Les filtres, la grille et les questions et réponses suivent tous cette table. Une fiche que la table ne cite pas se range à la fin de son thème.

Au pied d'une fiche, « À lire ensuite » propose les fiches qui la **suivent** dans son thème, puis le thème entier. La liste montrait les quatre premières du thème : depuis « Acheter un logement » on revenait toujours à « Trouver un logement ».

### Les catégories portent leurs accents

« Sante », « Impots », « Mobilite » s'affichaient tels quels dans les filtres. Ce sont des identifiants, clés des visuels et valeur de comparaison du filtre : ils gardent leur forme, et une table d'affichage les accentue, comme celle qui existe déjà pour les valeurs de profil.

### L'accueil ne recopie plus les sections

L'audit était net : sur les huit questions mises en avant sur l'accueil, sept étaient reprises telles quelles de la FAQ. En revanche les tuiles par thème n'étaient pas une redondance, parce que l'onglet Fiches n'avait aucun filtre par catégorie. L'accueil faisait le travail que Fiches aurait dû faire, puis renvoyait vers une liste que rien n'indiquait comme filtrée.

Deux conséquences. Le **filtre par thème est passé dans Fiches**, avec le compte par thème, là où sont les fiches. Et l'**accueil est devenu un tableau de bord** : la recherche, le hero, l'avancement du parcours s'il a commencé, puis une carte par section décrivant ce qu'elle contient, compte à l'appui. Il ne recopie plus aucun contenu.

### Paramètres

« Administration » ne disait rien au visiteur, alors que la moitié de ce panneau le concerne directement. C'est devenu **Paramètres**, en cinq onglets :

1. **Apparence** : le thème, en trois choix nommés. C'était un bouton qui tournait dans l'en-tête, où l'on ne savait jamais sur quel état on allait tomber.
2. **Profil** : ce que le guide sait de vous, modifiable champ par champ, avec un interrupteur « tout afficher, sans filtrage de profil » qui montre l'intégralité du contenu. Le profil porte aussi le pays d'origine, parce que ce qui surprend en arrivant n'est pas le même selon d'où l'on vient.
3. **Mes données** : ce qui est enregistré, où, et combien. Un bouton efface tout, avec confirmation. La liste tient en deux tableaux de `app/ui.js`. `STOCKAGE` nomme les clés une à une (21 aujourd'hui, dont le dernier lieu cherché dans « Bus, tram et train », l'âge choisi pour les aires de jeux, l'étape de la capacité d'emprunt et l'acte de vente de la page Documents d'immatriculation). `STOCKAGE_FAMILLES` nomme ce qui ne porte pas un nom fixe ou ne dure que le temps de l'onglet, reconnu à son début : les cases cochées des fiches guidées (`guide:fiche:liste`), les réglages de l'assistant de la page Épargne et retraite (`prevoyance.*`), les trajets déjà calculés de la carte animée et le compte rendu d'un import (mémoire de session). « Effacer toutes mes données » vide les deux tableaux, puis tout ce qui commence par `luxguide.` dans les deux mémoires du navigateur : une clé qu'un module aurait oublié de déclarer part quand même. Un module ne doit rien écrire à l'ouverture de la page, seulement sur un geste, sinon sa clé revient juste après l'effacement (c'était le cas de l'étape d'emprunt).
4. **Contenu** : l'éditeur de fiches et l'export de `kb.js`.
5. **Calcul** : les paramètres du simulateur.

L'ancre `#admin` continue de fonctionner.

### Protection des données

Le guide n'a ni compte ni serveur : ce que l'on saisit reste dans la mémoire locale du navigateur, et l'onglet **Mes données** liste tout ce qui est enregistré, ce que c'est et sa taille. Les visites sont comptées par Google Analytics (`app/mesure.js`, adresse IP tronquée), ce que la page Mes données dit désormais : elle affirmait « pas de mesure d'audience ».

Une exception est écrite noir sur blanc plutôt que passée sous silence : l'onglet Carte interroge Nominatim et Overpass, deux services publics basés sur OpenStreetMap. Les adresses saisies leur sont donc bien transmises, avec l'adresse IP, comme pour n'importe quelle recherche cartographique. Le bloc « La rue : animée ou calme » du même onglet envoie lui aussi à Overpass la position de chaque adresse lue, et la même au géoportail de l'État pour le bruit, seulement quand on appuie sur son bouton. Les autres onglets ne font aucun appel réseau.

Navigation directe possible par ancre : `index.html#simulateur`, `#assistant`, `#fiche/banque`, etc.

## Responsive

Vérifié par un audit automatique sur onze appareils réels, portrait et paysage (iPhone SE, iPhone 14 et Pro Max, Android courant, iPad Mini, iPad, iPad Air, iPad Pro, portable 13 pouces), qui contrôle deux choses sur chacun des huit onglets : le débordement horizontal de la page, et la taille des cibles tactiles.

Résultat tenu : zéro débordement partout, et plus aucune cible sous 32 px, hors le lien d'attribution OpenStreetMap dans la carte, qui est une mention légale standard et non une cible d'interaction. Sur pointeur grossier (`pointer: coarse`), les cases à cocher passent à 22 px avec une zone touchable de 44 px, les liens de sources et les puces gagnent une hauteur minimale, les boutons de zoom de la carte passent à 42 px, et les champs de saisie sont à 16 px pour éviter le zoom automatique d'iOS.

### L'en-tête

Il passait sur deux, parfois trois lignes entre 700 et 1200 px, avec le sélecteur de thème rejeté seul sur sa ligne : le contenu de la page sautait à chaque redimensionnement. La règle est maintenant qu'il ne se replie jamais (`flex-wrap: nowrap` sur `.top-in`). Quand la place manque, les éléments cèdent dans un ordre décidé :

1. Sous **1100 px**, les sections se resserrent : moins de rembourrage, police à 13,5 px.
2. Sous **1040 px**, la marque et le nom se réduisent légèrement.
3. Sous **840 px**, l'en-tête se resserre une dernière fois.
4. Sous **560 px** environ, la bande défile, avec un fondu du côté où il reste des entrées (`data-defile`, posé par `majDefilementOnglets`, préfixé pour Safari). L'entrée courante est ramenée dans le champ de vision à chaque changement de page, et la molette verticale fait défiler la bande à la souris, où le geste horizontal n'existe pas.

Le regroupement en familles a fait passer la barre de dix entrées à cinq : elle tient
maintenant entièrement jusqu'à 560 px au lieu de 765. Les menus sont posés en
`position: fixed` et non `absolute` : la bande défile horizontalement sur téléphone, et un
menu placé dedans y serait coupé par le débordement.

Trois décisions de fond derrière ce classement. D'abord, **l'administration n'est plus un onglet** : ce n'est pas une section du guide mais un outil, elle est devenue le bouton Paramètres à droite. Ensuite, **la marque est dessinée pour tenir seule** : une maison avec sa porte, en SVG, lisible à 30 px, là où un carré dégradé vide n'était qu'un remplissage. Enfin, **le nom tient sur deux lignes** au lieu d'une : 149 px au lieu de 223, et il ne disparaît à aucune largeur. Le logo ne se réduit donc jamais à la seule marque.

La hauteur de l'en-tête ne varie qu'entre paliers (68, 62, 60 px), jamais à l'intérieur : un en-tête collé qui change de hauteur fait sauter le contenu au redimensionnement. Les marges suivent l'encoche des iPhone en paysage (`env(safe-area-inset-*)`). Le logo ramène à l'accueil.

Mesuré à une trentaine de largeurs de 320 à 2560 px : une seule ligne partout, les huit sections entièrement visibles jusqu'à 820 px, nom jamais tronqué, marque jamais sous 30 px, aucun débordement.

### La largeur du texte

Un paragraphe qui tient toute la largeur du contenu fait 180 caractères par ligne, et
l'oeil perd la ligne suivante en revenant à la marge. Le texte courant s'arrête donc à une
mesure de lecture, forcément plus courte que la carte ou le tableau qu'il commente.

Cette différence de largeur doit se lire comme un choix. Un paragraphe qui s'arrête au
tiers d'une carte, sans rien pour le tenir, se lit comme un accident de mise en page : la
question s'est posée plusieurs fois devant l'onglet Communes. Les notes qui posent seules
sur la page portent donc un filet à gauche, qui les désigne comme des notes.

Toute largeur de texte passe par la variable `--mesure` de `app/styles.css`, déclarée et
commentée à un seul endroit. La seule exception est le hero, où le titre et sa phrase sont
composés court par-dessus une photographie : c'est une composition, pas un paragraphe.

### Sobriété

Trois objets portaient le même dégradé bleu vers cyan vers violet avec une ombre colorée : la pastille du logo, la bulle de l'assistant et la barre de titre de son panneau. Trois couleurs et un halo pour un objet de 32 px, c'est le style des applications de 2019, et cela faisait crier l'assistant plus fort que le contenu. Les trois passent en aplat de la couleur d'accent, sans ombre portée, et la typographie porte le nom. La barre de titre de l'assistant reçoit le même traitement neutre qu'il soit en bulle ou en panneau : c'est le même objet, il n'y avait pas de raison de le traiter deux fois différemment.

### Accessibilité de la navigation

`role="tablist"` était déclaré sans qu'aucune des promesses de ce rôle ne soit tenue, ce qui est pire que pas d'ARIA du tout : le lecteur d'écran annonce un comportement qui n'existe pas. Ce qui a été mis en place :

1. Chaque onglet porte un `id` et un `aria-controls`, chaque panneau porte `role="tabpanel"` et renvoie à son onglet par `aria-labelledby`.
2. **Tabulation itinérante** : la bande entière est un seul arrêt de tabulation, on y circule ensuite aux flèches gauche et droite, avec Début et Fin, et un bouclage aux extrémités.
3. Un **anneau de focus** visible (`:focus-visible`), qui n'existait nulle part dans la feuille de style.
4. Les animations de défilement respectent `prefers-reduced-motion`.

### Ce que l'audit a trouvé et qui est corrigé

Un audit automatique passe neuf appareils, sept onglets chacun, et mesure quatre choses : débordement horizontal, tableaux qui débordent sans cadre défilant, taille du texte, taille des cibles interactives (zone réellement prenable, étiquette liée comprise) et nombre de caractères par ligne (compté exactement, un rectangle par ligne rendue). Il trouvait neuf appareils sur neuf en défaut, il n'en trouve plus aucun. Les défauts réels corrigés :

1. **Le champ de l'assistant tombait à 30 px de large** sur un iPhone SE : deux boutons et le champ sur une même rangée sans repli. La barre se replie maintenant d'elle-même (`flex: 1 1 12rem`), sans seuil de fenêtre, ce qui vaut aussi dans le panneau latéral de 320 px, qu'un seuil de fenêtre ne saurait pas voir.
2. **L'étiquette « Régime des impatriés » s'écrasait à zéro de large** et 126 px de haut : trois éléments dans une rangée flex, dont un lien long. Le lien prend sa propre ligne.
3. **Les cases à cocher se laissaient comprimer** par une étiquette longue (22 px devenaient 13) : il manquait `flex: none`.
4. **La zone prenable des cases du parcours** faisait 24 px : la case garde sa taille, son entourage passe à 44 px.
5. **Treize micro-étiquettes** étaient réparties entre 10 et 11 px. Elles partagent un jeton unique, `--micro`, à 11 px, relevé à 12 px sur écran tactile.
6. **Les notes en petit s'étiraient sur 177 caractères par ligne.** Justification plafonnée.
7. Tout résumé repliable (`summary`) fait au moins 44 px au doigt.
8. **`hidden` avait une spécificité nulle** : la moindre règle `display` le neutralisait sans bruit et l'élément restait à l'écran. Il est devenu inviolable une fois pour toutes.
9. **Un contenu invisible tant qu'un observateur n'a pas réagi est un contenu perdu.** L'apparition au défilement garde un filet : passé deux secondes et demie, tout s'affiche, animation ou pas.

Trois autres paliers de mise en page :

1. Sous **760 px** : les rangées de champs passent en colonne, les grilles de cartes et de cases à cocher passent sur une colonne, la carte se raccourcit. Les tableaux larges défilent dans leur cadre (`.table-wrap`), jamais la page.
2. Sous **460 px** : les indicateurs passent sur une colonne, les titres se réduisent.
3. Au-dessus de **1100 px** : l'assistant peut s'ancrer en panneau latéral (voir plus bas).

Règle tenue partout : aucun élément ne pousse la page horizontalement. Ce qui est plus large que l'écran défile à l'intérieur de son conteneur.

## Où vit le site, et comment il se publie

Ce dossier, `foyer/lux_guide`, est la source. Le site public https://lux-guide.github.io (dépôt `lux-guide/lux-guide.github.io`) n'en est qu'une copie, et **ce dépôt publié ne se modifie jamais à la main**. On modifie ici, on commite, puis :

```bash
python lux_guide/publier.py --essai   # montre ce qui changerait en ligne, ne pousse rien
python lux_guide/publier.py           # publie
```

Le script recopie la version commitée de ce dossier, pas le disque, dans le clone du dépôt publié posé à côté de `foyer`, puis commite et pousse. Un fichier retiré ici disparaît aussi en ligne. Il refuse de partir si ce dossier a du travail non commité, ou si le clone porte une modification faite à la main.

Entre le 13 septembre et le 12 octobre 2026, le site a été modifié directement dans le dépôt publié, et cette source a pris plusieurs centaines de lignes de retard. Elle l'a rattrapé le 12 octobre, et le ticket qui décrivait l'écart est fermé, `_tickets/done/2026-09-18-copie-du-guide-dans-foyer.md`.

Ce qui ne se publie jamais, et pourquoi :

1. **Tous les scripts Python**, dont `comparateur/gen_contrats_kb.py` et `comparateur/gen_mrh_kb.py`, qui portent en clair la table de correspondance entre les assureurs anonymisés et leurs vrais noms. Les publier annulerait l'anonymisation que le reste du travail respecte. Les générateurs des cartes et des lignes restent ici pour la même raison de principe : un site public porte le site, pas ce qui le fabrique.
2. `server/`, le serveur de développement.
3. `_tickets/` et `SUITE.md`, le suivi du travail.

L'épargne-retraite vit dans `prevoyance/`, sous ce dossier, exactement comme en ligne : `https://lux-guide.github.io/prevoyance/`. Elle se publie avec le reste.

---

## Le simulateur

### Un jeu de règles par année

`app/simulateur.js` porte un jeu de règles par année (`JEUX`), chacun avec sa date d'effet. Le
jeu actif est celui de la date de l'appareil, et le visiteur peut choisir l'autre dans le
simulateur, Mon budget ou les paramètres : quelqu'un qui prépare janvier n'attend pas janvier.
L'année est écrite à côté de chaque résultat (`app/annee.js`, éléments `data-annee`), et le
choix vaut pour toute la page, emprunt, budget et Mon dossier compris : ils lisent le même jeu
et se redessinent à l'événement `sim:annee`. Le choix n'est **pas enregistré** : gardé en
décembre, il montrerait encore 2026 en janvier.

Ce que 2027 change, chaque valeur ayant été lue dans la loi publiée au Mémorial :

| Paramètre | 2026 | 2027 | Source |
|---|---|---|---|
| Salaire social minimum, par mois | 2 771,33 € | 2 876,60 € | loi du 18 décembre 2026, A668 |
| Plafond cotisable, calculé, cinq fois | 13 856,63 € | 14 383,01 € | même loi |
| Barème | fichier de l'ACD | tranches de la loi, déductions calculées | A673 |
| Crédit CO2 | 216 €, puis 0,54 % en moins | 240 €, puis 0,6 % en moins | A673 |
| Crédit salaire social minimum, par mois | 81 € | 179 € jusqu'en juin, 200 € ensuite | A562 |
| Crédit d'impôt conjoncture | juin à décembre, affiché à part, hors du net | supprimé | A562 |

La part salariale de la cotisation de santé n'était pas publiée pour 2027 au 24 décembre 2026 :
le calcul garde 2,80 % et la page le dit (`nonPublie`). Le Bëllegen Akt est de 45 000 € dans les
deux jeux, la loi (A676) valant pour les actes signés depuis le 16 juillet 2026.

L'ACD n'avait pas publié son barème 2027. `construireBareme()` dans `app/bareme.js` part donc des
tranches de la loi. Avec celles de 2025, la même fonction redonne exactement les 65 déductions
du fichier de l'ACD, pour les trois classes. Le calcul de 2026 est resté identique au
bit près à celui d'avant sur 1 872 cas ; celui de 2027 a été comparé sur 10 080 cas à une seconde
écriture, faite depuis le texte de la loi, sans écart.

**Pour ajouter 2028** : un barème `BAREME_2028` dans `bareme.js`, un objet `CHANGE_2028` avec les
seules valeurs qui changent, une ligne dans `JEUX`, et `parAnnee` de la carte des allocations
dans `avantages.js`. Attention : en 2028 la classe unique remplace les trois classes, avec une
période transitoire pour les couples, ce qui demandera plus qu'un nouveau jeu de chiffres. Pour
une valeur publiée en cours d'année (part de santé, tranche d'index), corriger `CHANGE_2027` et
vider `nonPublie`.

### Le calcul

Il applique le **barème officiel de l'Administration des contributions directes** (fichier `bareme-2025-format-excel.xlsx` publié sur [impotsdirects.public.lu](https://impotsdirects.public.lu/fr/baremes.html)), pour les classes 1, 1a et 2.

Chaîne de calcul :

1. Cotisations sociales sur le brut plafonné à cinq fois le salaire social minimum. Ce qui
   reste est le semi-net, base de l'impôt.
2. Exonération de 50 % au titre du régime des impatriés, si l'option est cochée.
3. Forfaits de frais d'obtention et de dépenses spéciales, optionnels.
4. Impôt selon le barème, puis contribution au fonds pour l'emploi : 7 % de l'impôt, et 9 %
   pour la seule tranche de revenu qui dépasse 150 000 € (classes 1 et 1a) ou 300 000 €
   (classe 2), formule du recueil officiel des barèmes.
5. Contribution dépendance, 1,4 % du brut après abattement d'un quart de salaire social
   minimum, sans plafond. Elle n'est pas déductible : elle se retranche du net après l'impôt,
   comme sur une fiche de paie, et non du revenu imposable.
6. Crédits d'impôt portés sur la fiche de paie, tous restituables : crédit pour salariés
   (jusqu'à 600 € par an, nul à partir de 80 000 € de brut), crédit CO2 (216 € jusqu'à
   40 000 €, dégressif ensuite), crédit salaire social minimum (81 € par mois entre 1 800 et
   3 000 € de brut mensuel, dégressif jusqu'à 3 600 €), et sur demande le crédit
   monoparental (3 504 € par an jusqu'à 60 000 € de revenu imposable, 750 € au-delà de
   105 000 €). Ils manquaient, et le net affiché était trop bas, jusqu'à 200 € par mois pour
   un salaire modeste. Le barème 2025 reste celui de 2026 : l'administration n'en a pas
   publié d'autre. La cotisation pension est passée à 8,5 % au 1er janvier 2026, loi du
   18 décembre 2025.

**Vérification du 18 septembre 2026.** Le simulateur a été passé sur vingt cas (dix salaires
de 2 771,33 à 20 000 € par mois, trois classes) contre le simulateur de salaire de BDO
Luxembourg, un cabinet qui fait des fiches de paie, et contre l'exemple officiel de calcul
d'une rémunération mensuelle nette de l'Administration des contributions directes. Deux
erreurs sont sorties, et sont corrigées :

1. La contribution dépendance était déduite du revenu imposable. Elle n'est pas déductible.
   Le net affiché était trop haut de 20 à 60 € par mois selon le salaire.
2. Le 9 % du fonds pour l'emploi était appliqué à tout l'impôt dès que le revenu dépassait le
   seuil, au lieu de la seule tranche au-delà. Le net était trop bas de 75 à 80 € par mois
   pour un salaire au-dessus de 150 000 € par an en classe 1 ou 1a.

Après correction, l'écart avec BDO est d'au plus 2,15 € par mois sur les vingt cas, hors crédits
d'impôt que BDO n'ajoute pas (il renvoie à la fiche de retenue). Ce qui reste vient de
l'arrondi des barèmes mensuels. BDO n'est pas une source : les chiffres du simulateur viennent
des pages officielles, BDO a servi de contre-épreuve, et c'est le recueil des barèmes qui a
tranché la formule du fonds pour l'emploi.

**Organisation du panneau.** Les quatre outils se choisissent par des cartes, et
chacun a son adresse (`#simulateur`, `#simulateur/emprunt`, `#simulateur/classe`,
`#simulateur/officiels`), le bouton retour du navigateur passant de l'un à l'autre. Dans un
outil, le formulaire et les chiffres restent en haut, et des onglets internes (barre soulignée,
collée sous l'en-tête) découpent le reste : pour le salaire, le détail du calcul, le ménage à deux
salaires, la comparaison des classes ; pour l'emprunt, le plan de financement, ce que le prix
achète, les aides de l'État, le dossier pour la banque. Le composant est générique
(`initOngletsInternes` dans `ui.js`) : une barre `.onglets-internes` de boutons `data-vue`, suivie
de blocs `data-pane` du même nom.

**Capacité d'emprunt.** Le sous-onglet ne s'arrête plus au capital : il va du net mensuel au
prix d'achat, frais compris. La chaîne : mensualité acceptée (33, 35, 40 ou 45 % du net, sans
règle légale, la quotité CSSF 20-08 étant la seule limite réglementaire : 100 % du prix pour un
premier logement, 90 % pour une autre résidence principale, 80 % en locatif), capital par la
formule d'annuité, puis prix maximal trouvé par dichotomie sous la double contrainte
`emprunt ≤ quotité × prix` et `emprunt + apport ≥ prix + frais(prix, emprunt)`. Les frais
sont les droits d'enregistrement et de transcription (7 %) moins le Bëllegen Akt (40 000 € par
acquéreur pour les actes signés avant le 16 juillet 2026, 45 000 € depuis, loi du 18 décembre 2026 ;
le calcul prend 45 000 €), les
honoraires du notaire au barème par tranches, et l'acte de prêt (droit d'obligation 0,24 %,
inscription 0,05 %, honoraires). Le formulaire commence par « J'achète seul » ou « Nous achetons à deux » ; le bloc de la
seconde personne n'apparaît qu'à deux. Les revenus se saisissent en entier : chaque emprunteur séparément (net après retenue, type
de contrat, âge), les loyers perçus, les primes, les allocations et pensions reçues, puis les
crédits en cours et les autres charges fixes. La banque ne retient qu'une part des loyers, des
primes et des revenus d'un CDD ou d'un indépendant (80 % par défaut, réglable), et le plan
l'affiche ligne par ligne. L'âge sert à la subvention d'intérêt (35 ans ou moins) et à l'âge en
fin de prêt. Chaque champ porte une aide courte (loyer hors charges, 13e mois divisé par 12,
mensualités et non capital). Le pays de l'employeur de chaque emprunteur ouvre un encadré sur ce
qui change pour un salaire versé hors du Luxembourg (pièces, décote de change de 80 % hors zone
euro, taux global à la déclaration commune, revenus comptés par les aides), et le bouton de
remplissage ne copie que les nets luxembourgeois. Un crédit en cours se saisit avec ses mois
restants : le plan chiffre le capital qu'il coûte, la pratique des banques pour un crédit qui
finit dans l'année, et l'effet d'un remboursement anticipé payé sur les fonds propres. Les deux nets se reprennent d'un clic depuis le simulateur de salaire.
Le prix possible se traduit en m² par commune avec les prix annoncés de `cartes/communes_kb.js`,
chargé à la demande. Sept cartes d'aides suivent (Bëllegen Akt, TVA logement 3 %, prime
d'accession, garantie de l'État, subvention d'intérêt, déduction des intérêts, droits sur le
terrain seul en VEFA), chacune avec le montant du cas saisi, les conditions, les pièces et le
lien Guichet.lu, puis la liste des pièces pour la banque (Spuerkeess, BIL). Les paramètres
(droits, Bëllegen Akt, quotités, plafonds de la subvention) sont modifiables dans Administration.

**Limite à connaître.** Le résultat correspond à la retenue sur un seul salaire. En classe 2, la déclaration retient un taux moyen mondial qui intègre les revenus étrangers exonérés : le net réel peut être inférieur. Le simulateur donne donc un plafond, pas un net définitif, et l'interface le dit (encadré « un ordre de grandeur, pas un chiffre à l'euro près »). Aucune marge chiffrée n'est affichée : aucune source n'en donne, et l'écart dépend de la situation.

---

## Ce qui n'a pas sa place dans le guide

Règle appliquée à toute la base : **une fiche, une question ou une astuce n'a sa place ici que si sa réponse change parce qu'on est au Luxembourg.** Ce qui serait aussi vrai à Lille ou à Leipzig relève du bon sens général, pas d'un guide sourcé, et le fait qu'un conseil soit utile ne suffit pas.

Un passage au crible a retiré 6,5 Ko de la base et 1,9 Ko des astuces :

1. La fiche **Réussir un rendez-vous technique** en entier, et ses deux questions. Adresse exacte à transmettre, appel masqué qui ne se rappelle pas, confirmation écrite du créneau, contestation des frais d'absence : chaque phrase en était vraie partout, et la source ILR était plaquée à la fin sans rien soutenir de ce qui précédait.
2. La question **« Mes meubles vont-ils passer dans l'ascenseur ? »**, qui dépend de l'immeuble et non du pays, et les deux sections de la fiche Emménager dont elle venait. Ce qui reste de cette fiche est luxembourgeois : le logement se remet souvent sans luminaires montés, et les magasins de quatre pays sont à portée de voiture.
3. La question **« L'administration est-elle compliquée ? »**, qui appelle une opinion et non un fait.
4. Les deux tiers génériques de la fiche **Contester une facture**. Ce qui reste est la procédure luxembourgeoise : la médiation de l'ILR pour les communications électroniques, le Médiateur de la consommation pour le reste, et la réclamation écrite préalable comme condition de recevabilité.
5. Onze **astuces universelles** : filmer l'état des lieux, relever les compteurs, garder les cartons, envoyer un courriel récapitulatif après un appel. Deux rubriques se sont vidées et ont disparu avec elles.

La base est passée de 36 à 35 fiches et de 41 à 37 questions. Les renvois du parcours et des astuces vers la fiche supprimée ont été retirés au même moment, et une vérification automatique confirme qu'aucune question ni aucune étape ne pointe plus dans le vide.

## Les questions se formulent comme on les tape

Deuxième dérive, distincte de la précédente : des questions correctes sur le fond mais formulées depuis un cas particulier, parce qu'elles étaient nées d'une conversation. « Ma classe d'impôt est fausse, que faire ? », « Je veux exercer une activité indépendante en plus de mon emploi », « Mon employeur connaît-il le salaire de mon conjoint ? ». Le lecteur ne se reconnaît pas dans le cas d'un autre, et la recherche ne les trouve pas.

Vingt-huit questions ont été reformulées à la troisième personne, comme un arrivant les taperait : « Comment faire corriger une classe d'impôt inexacte ? », « Peut-on exercer une activité indépendante en plus d'un emploi salarié ? », « Comment l'impôt est-il prélevé quand on est deux à travailler ? ». Une vérification automatique confirme qu'aucune question ni aucune réponse ne parle plus d'un cas personnel, et qu'il n'existe aucun doublon.

Deux entrées sont sorties de la FAQ. Le litige avec un opérateur télécom était un cas particulier du litige avec un professionnel, désormais couvert par une seule question. Et la remise du logement sans luminaires est un retour d'expérience, pas un fait sourcé : elle a rejoint le bloc discret des astuces, à sa place.

### Deux lacunes factuelles comblées

Le guide affichait « 8 jours » partout, y compris en chiffre d'accroche. Vérification faite sur Guichet.lu, ce chiffre est juste pour la déclaration d'arrivée au bureau de la population, mais il masquait deux autres délais que le guide ne donnait nulle part :

1. Un **ressortissant de pays tiers dispose de trois jours**, pas de huit, et le délai court dès l'entrée sur le territoire.
2. La déclaration d'arrivée ne suffit pas. Un citoyen de l'Union restant plus de trois mois doit remplir une **déclaration d'enregistrement dans les quatre-vingt-dix jours**, et un ressortissant de pays tiers demander son **titre de séjour dans les trois mois**.

Les définitions des classes d'impôt ont également été reprises sur la source : la classe 1a ne vise pas « les parents isolés » mais toute personne bénéficiant d'une modération d'impôt pour enfants, et la classe 2 couvre un régime transitoire de trois ans après un décès, un divorce ou une séparation. Il n'existe pas de classe 1b, et c'est dit, parce que la question se pose.

Huit questions ont enfin été ajoutées sur des sujets que le guide traitait dans ses fiches sans jamais les poser : le compte bancaire étranger, l'affiliation à la sécurité sociale, la langue au travail, le coût de la vie rapporté au salaire.

## Le simulateur, et ce qu'il ne calcule pas

Le guide ne calcule que le salaire net et la capacité d'emprunt, parce que ce sont les deux chiffres dont on a besoin avant même d'arriver. Deux volets ont été ajoutés à côté.

**Ma classe d'impôt** est un arbre de décision, pas un calcul : la classe se déduit d'une règle, il n'y a donc rien à estimer ni de marge d'erreur à annoncer. Deux ou trois questions, les réponses rappelées au-dessus et modifiables, et un résultat qui pointe le cas coûteux plutôt que la seule classe. Le conjoint resté à l'étranger fait basculer en classe 1 par défaut, et la seconde fiche de retenue d'un ménage à deux revenus porte un taux fixe qui sous-prélève. Chaque résultat renvoie à la fiche Classes d'impôt, qui porte la source officielle.

**Ma classe d'impôt** couvre les trois classes et leurs cas limites : la modération pour enfants, les plus de soixante-quatre ans, et le régime transitoire de trois ans après un décès ou un divorce. Le résultat rappelle que le régime des impatriés ne dépend pas de la classe.

Le **tableau de comparaison** du simulateur affichait le régime des impatriés pour la seule classe 2. Or le profil le plus fréquent à l'arrivée est un célibataire en classe 1, qui ne voyait donc pas ce que le régime lui apporterait : c'est pourtant là qu'il change le plus le net, plus de mille euros par mois sur un brut de 80 000 euros, contre moins de cinq cents en classe 2. Les trois classes sont maintenant affichées avec et sans le régime, et le gain mensuel en regard.

**Simulateurs officiels** rassemble onze calculateurs publics plutôt que d'en produire ici des copies qui vieillissent : la calculatrice fiscale du ministère des Finances, les barèmes et la simulation d'imposition collective de l'Administration des contributions directes, les simulateurs de garantie locative et de subvention de loyer de Guichet.lu, le simulateur des loyers de l'Observatoire de l'habitat, le calculateur de revenu de congé parental de la Caisse pour l'avenir des enfants, celui de l'allocation de vie chère du Fonds national de solidarité, le calendrier scolaire et les paramètres sociaux. Les onze liens ont été testés le 23 août 2026 et répondaient tous.

## Économies et avantages fiscaux

Les fiches Impôts expliquent un sujet. Cette rubrique répond à une autre question, celle que
se pose quelqu'un qui vit ici sans venir d'ici : à quoi ai-je droit, et est-ce que cela vient
tout seul ? Quelqu'un qui arrive d'un autre pays ne demande pas ce qu'il ne sait pas exister,
et c'est ainsi qu'un crédit d'impôt sur un acte notarié ou une subvention de loyer se perdent.

Vingt-huit avantages, rangés par moment de la vie : salaire et travail, logement, famille et
études, épargne et déclaration, quotidien et revenus modestes. Chaque carte porte quatre
choses :

1. Le chiffre qui se retient, tel que la page officielle l'écrit, et ce qu'il désigne.
2. Le mécanisme en quelques phrases, sans exemple sur une personne inventée : les outils du
   site font le calcul sur la situation du lecteur.
3. Le mode, qui est l'information la plus souvent absente et la plus coûteuse quand elle
   manque : automatique (déjà dans la retenue ou le versement), à la déclaration (à porter
   dans la déclaration annuelle, sinon perdu), à demander (un formulaire, un guichet, souvent
   un délai), par l'employeur (il se négocie à l'embauche). Une couleur par mode, la même sur
   la légende et sur la carte. Les quatre blocs de la légende sont des boutons : « À demander »
   ne garde que ce qui se perd si l'on ne fait rien, et se combine avec le moment de vie choisi.
   Un second clic rend tout.
4. La source, uniquement des sites de l'État (guichet.lu, impotsdirects.lu, gouvernement.lu,
   cae.lu, mengstudien.lu), avec la date à laquelle la page a été lue. Un chiffre qu'aucune de
   ces pages ne donne n'est pas écrit : la page Guichet.lu du contrat de prévoyance-vieillesse
   annonce encore 3 200 euros, c'est la page de l'Administration des contributions directes
   et l'article des nouveautés 2026 du gouvernement qui portent les 4 500 euros.

Le module `app/avantages.js` est autonome, comme les lignes et les cartes : style injecté,
rendu dans son panneau, et il ouvre le reste du site par les ancres de l'adresse
(`#fiche/interets`, `#simulateur`), que `ui.js` écoute déjà. Il se charge avant `ui.js`, pour
que la tuile de l'accueil lise le nombre d'avantages.

## Le comparateur de contrats

L'onglet Comparateur s'ouvre sur le **choix**, et rien d'autre. Il dépliait auparavant l'assurance habitation d'emblée : le choix était affiché mais déjà fait. Quatre postes sont maintenant présentés seuls (assurance habitation, assurance auto, forfait mobile et internet, électricité), chacun avec ce que contient sa comparaison, compte à l'appui, et le registre auquel il appartient. Une comparaison ouverte masque les autres, et un retour ramène au choix.

Deux registres, expliqués au-dessus des cartes et rappelés par un badge sur chacune : la MRH repose sur des **documents réels**, quatre contrats du marché luxembourgeois lus intégralement, assureurs anonymisés. Les trois autres sont des **démonstrations** : les critères sont réels, les offres et les chiffres sont inventés et affichés comme tels (`comparateur/offres_kb.js`). Rien n'y est un conseil d'achat.

La comparaison habitation se déploie en six volets :

1. **Ma situation** : le visiteur coche ce qui le concerne (dix situations : dégât des eaux, vélo selon son lieu de rangement, bijoux, nomade, bris de glace...) et le classement se recalcule dans le navigateur. Chaque contrat est noté sur la part de ces besoins réellement payée, et les lacunes s'affichent avec la clause qui les cause et sa page. Elles ne sont pas présentées comme des points « à négocier » : des conditions générales sont un texte type, identique pour tous les assurés du contrat. Les deux vrais leviers, écrits sur la page, sont le choix d'un autre contrat et ce qui figure aux conditions particulières. Le calcul est un portage fidèle de `reco_personnalisee.py` de la case study : moyenne des scores de protection par situation, pondérée par le poids de la situation.
2. **Tableau sur mesure** : la commande du comparateur, décrite plus bas. Elle ne répond pas à côté du tableau, elle le construit.
3. **Sinistres** : les treize sinistres, chacun avec une pastille de verdict par contrat et le détail au clic.
4. **Couverture** : la matrice des dix-sept garanties recherchées dans les quatre documents, avec le nombre de mentions et la première page. La page dit explicitement que c'est un signal de présence, pas une promesse de couverture.
5. **Ce qui ressort** : les six constats de la comparaison, réécrits pour un habitant, avec la question à poser avant de signer.
6. **Méthode** : la démarche, pourquoi partir de sinistres et non de garanties, et ce que la comparaison ne dit pas (aucun prix, éditions 2017 à 2023, ne remplace pas un devis).

### Une seule fenêtre de conversation dans toute l'application

L'application comptait quatre surfaces qui se ressemblaient : l'assistant en pleine page, l'assistant en panneau ou en bulle (même conversation), le chat du comparateur, et le questionnaire des verticales déguisé en chat. Trois d'entre elles pouvaient être à l'écran en même temps, avec les mêmes bulles et le même style. C'était lu comme plusieurs chatbots.

Il n'en reste qu'un, l'assistant. Les deux autres ont été rendues à ce qu'elles sont :

1. Le comparateur a une **commande** et un **journal**. On écrit une demande en français courant, la ligne s'applique aussitôt, et le journal note ce qu'elle a changé. Pas de bulles, pas de tour de parole, pas de temps de réflexion simulé : le calcul est instantané, le mimer serait faux.
2. Les verticales de démonstration ont un **questionnaire numéroté** : une question à l'écran, « Question 2 sur 3 » avec sa jauge, les réponses déjà données rappelées au-dessus et modifiables d'un clic (les points sont alors rejoués depuis le début, jamais défaits à la main).

Un test automatique compte les fenêtres de conversation visibles et échoue s'il y en a plus d'une à l'écran.

### Le tableau sur mesure

La commande du comparateur a un rôle que l'assistant n'a pas, piloter l'affichage. Une demande devient une opération sur le tableau, et la comparaison se redessine :

1. Ajouter des lignes. « Compare le vol et le dégât des eaux » ajoute deux lignes en une phrase. La demande est découpée sur les `et`, les virgules et les `puis`, puis chaque morceau est rapproché du catalogue des dix-sept garanties et des treize sinistres.
2. Restreindre les colonnes. « Montre seulement l'assureur A et l'assureur C » n'affiche plus que ces deux contrats. « Affiche tous les contrats » revient aux quatre.
3. Retirer une ligne, trier, vider. Le tri classe par divergence : les lignes où les contrats répondent le plus différemment remontent, puisque c'est là que le choix se joue.
4. Ajouter un critère personnalisé, absent de la grille. Le mot est cherché dans les clauses citées des treize sinistres, contrat par contrat, et la ligne rapporte le nombre d'occurrences et la première page. **Rien n'est déduit d'une absence** : quand le mot ne figure nulle part, le chat dit que le sujet n'est pas traité dans les extraits lus, pas qu'il n'est pas couvert, et propose d'en faire une question à poser par écrit.
5. Pondérer. Chaque ligne de sinistre porte une importance (normale, important, décisif) qui entre dans la ligne de score en bas du tableau. Le score ne se calcule que sur les cas réels : une matrice de présence ne dit pas si un sinistre est payé, elle ne peut pas entrer dans une note.

Deux réserves sont calculées et affichées sous le tableau, sur les lignes réellement présentes plutôt qu'en avertissement général. D'abord l'écart d'éditions : les quatre documents vont de 2017 à 2023, l'un n'est pas daté, et l'édition figure sous chaque nom de colonne, parce qu'un écart de six ans peut venir d'une évolution du produit autant que d'une différence entre assureurs. Ensuite la vérification des citations : sur les 52 verdicts de la case study, 18 seulement ont été retrouvés tels quels dans le PDF. Chaque cellule le marque (`✓` ou `·`), et la réserve annonce la proportion sur les lignes affichées.

Le tableau se conserve d'une visite à l'autre (`luxguide.surmesure.v1`), se choisit aussi à la main sous le tableau pour qui préfère cliquer, et se copie en markdown. Quand une question posée à l'assistant général touche à l'assurance, celui-ci ne répond plus une seconde fois : il propose de construire le tableau et lui passe la question telle quelle.

La partie MRH réutilise la case study marché luxembourgeois du dépôt voisin `rag` (`case_studies/fr/vol2_compar/comparatif_contrats_MRH_lu/`) : 13 sinistres concrets posés à quatre conditions générales publiques du marché (éditions 2017 à 2023), verdict typé par contrat avec la clause citée et sa page.

1. Les verdicts viennent de `comparateur/contrats_kb.js`, généré depuis `sinistres_comparaison.json` du dépôt rag, à ne pas éditer à la main. Hors des 13 cas, l'application le dit et ne comble pas.
2. Les assureurs sont anonymisés (A à D), règle du dépôt rag : jamais un nom d'assureur en clair dans un contenu publié. Un test automatique cherche les vrais noms dans le panneau rendu et échoue s'il en trouve un.

---

## Douze fiches sur la vie après l'installation

Ajoutées le 22 décembre 2026, parce que le guide s'arrêtait à la première année : retraite,
chômage, contrat de travail, arrêt maladie, maternité et congé parental, déclaration d'impôt,
mariage et partenariat, études supérieures, quitter le pays, chiens, droit de vote, énergie.
Quarante-huit fiches, quatre-vingt-onze questions, trois étapes de plus au parcours.

Chaque fiche porte `verifie: "2026-12"`, que la fiche ouverte affiche sous ses sources : la
mention « vérifié en août 2026 » de l'accueil ne vaut pas pour elles.

**Relues sur les pages officielles les 26 et 27 décembre 2026** (ticket 033) ; ce qui n'a pas pu l'être
est dans le ticket 035. Ce qui suit décrit l'état d'avant cette relecture. Les chiffres avaient été relevés dans les extraits
des pages officielles que rend un moteur de recherche, les pages elles-mêmes n'étant pas
joignables depuis l'environnement de travail. Sont écrits d'après la règle connue, sans extrait
officiel relu : la clause d'essai écrite au plus tard à l'entrée en service, la fin du contrat
après 78 semaines de maladie et le droit de licencier après 26, la déclaration de partenariat à
la commune du domicile commun, l'inscription électorale en ligne, le chien sous contrôle hors
agglomération. Le seuil de salaire de l'essai de douze mois (environ 5 318 €) est calculé depuis
536 € à l'indice 100. Les montants indexés (congé parental, plafonds) valent à l'indice 992,24 :
au 1er janvier 2027, le salaire social minimum passe à 2 876,60 € et les fiches donnent les deux
années. Les montants 2027 ont été relus le 24 décembre 2026 sur les lois publiées et les pages
des administrations, voir la fiche « Ce qui change au 1er janvier 2027 ». Après le 31 décembre,
retirer les valeurs de 2026.

## Trouver ma commune

« Les communes, chiffre par chiffre » répond à « combien vaut cet indicateur ici ». La question
que l'on se pose avant de chercher un logement est l'inverse : avec mon budget, mon lieu de
travail et ce que je veux autour de moi, où regarder. `app/trouver.js` y répond, en module
autonome, sur la base `cartes/communes_kb.js` et, pour le lieu de travail, sur les temps de trajet
de `cartes/trajets_kb.js` (section « Temps de trajet en transport public ») : aucun appel réseau.

1. **Le projet** (louer, acheter un appartement, acheter une maison) fixe l'indicateur de coût
   et celui du budget. Quand la source ne publie pas le premier pour une commune, le rang vient
   du suivant, et la ligne dépliée le dit.
2. **Neuf critères**, chacun avec un poids de 0 à 3. Le calme et la ville lisent la même
   densité en sens inverse : en noter un remet l'autre à zéro.
3. **La note** est la moyenne pondérée des rangs, de 0 à 100. Le rang et non la valeur, parce
   que la capitale écraserait toute échelle de densité. Une commune sans chiffre pour un critère
   y reçoit 50, et sa ligne le dit : 0 l'éliminerait pour un manque de la source, l'ignorer
   l'avantagerait.
4. **La carte est un SVG** tracé depuis les contours de la base : elle s'affiche hors ligne.
5. Chaque ligne se déplie : le chiffre et le rang de chaque critère, les cinq communes au
   profil le plus proche, et un renvoi vers la fiche chiffrée (`window.CARTES.montrer`).

Limites écrites sous le résultat : loyers publiés pour 35 communes seulement, prix annoncés et
non signés, et pour le lieu de travail celles des temps de trajet. « Près de mon lieu de
travail » se compte en minutes de transport public ; la distance à vol d'oiseau entre centres
de communes n'est plus donnée qu'en second, et ne reprend le classement que si la base des
trajets n'a pas pu être lue, ce que la page dit alors. Un filtre « à moins de 30, 45 ou 60
minutes » écarte les communes plus lointaines ou sans trajet et dit combien il en laisse, et la
carte peut se colorer par temps de trajet, en cinq classes d'un quart d'heure plus des hachures
pour « aucun trajet trouvé ».

Le lieu de travail est une commune ou l'un des quartiers que `cartes/trajets_kb.js` connaît comme
destination (Kirchberg, Gare, Gasperich ; la liste est lue dans la base). Un **second lieu de
travail** est facultatif (`travail2` dans `luxguide.trouver.v1`, absent des anciennes sauvegardes,
qui se relisent telles quelles) : le critère et le filtre portent alors sur le plus long des deux
trajets, la ligne dit lequel, et la ligne dépliée donne les deux. Une commune sans trajet vers un
seul des deux lieux est rangée parmi les « sans trajet » : rien n'est estimé.

## Comprendre une commune

Le site a quarante-huit chiffres par commune, mais un chiffre seul ne dit rien à qui arrive.
`app/portrait.js` (panneau `portrait`, lien direct `#portrait/<nom>`, `#portrait/Luxembourg/<quartier>`,
`#portrait/chercher`, `#portrait/comparer/<A>/<B>` et `#portrait/comparer-quartiers/<A>/<B>`) les met en phrases, en module autonome, sur `cartes/communes_kb.js`, puis,
chargées après le premier affichage, `cartes/ecoles_kb.js` et `lignes/lignes_kb.js`.

1. **Le portrait** : huit paragraphes écrits par le code (population, âges et nationalités, coût du
   logement, maisons et ménages, travail et revenus, enfants et écoles, se déplacer, ce qui distingue
   la commune). Chaque phrase porte son chiffre, son rang (« 7e rang sur les 35 communes où il est
   publié », le 1er rang étant le chiffre le plus élevé) et un « i » qui déplie la source et l'année.
   Quand la source ne porte pas l'année, c'est la dernière année de la série de la base.
2. **Les bandes de rang**, définies une fois dans `BANDES` et reprises par la note « Comment lire » :
   la position va de 0 à 1 d'après le rang, les ex aequo au rang moyen. 0,90 et plus : « parmi les
   communes où… est le plus élevé » ; de 0,75 à 0,90 : « dans le quart des communes où… » ; entre
   0,25 et 0,75 : « dans la moyenne des communes » ; puis les deux bandes symétriques du bas.
3. **Ce qui la distingue** : parmi 22 taux et moyennes (pas d'effectifs, qui rediraient la taille),
   les trois dont le rang est le plus loin du milieu ; à égalité, l'écart à la médiane en écarts
   interquartiles départage.
4. **Ce que le site calcule lui-même, et le dit** : la distance au centre de la capitale, à vol
   d'oiseau entre centres de communes ; les arrêts et les lignes d'une commune, un arrêt étant compté
   dans la zone dont le contour contient son point (règle pair-impair sur les anneaux de `g`) ; les
   gares, qui sont les arrêts où passe une ligne de type train dans le GTFS du jour de référence.
   Une ligne peut être en travaux ce jour-là : le texte dit donc « aucun train ne s'arrête dans la
   commune dans les horaires du… », jamais « aucune gare », et signale les arrêts nommés « Gare » ou
   « Gare routière ». Les lignes comptées sont celles que tout le monde peut prendre : les lignes
   scolaires réservées aux élèves ne sont pas dans la base.
5. **Les quartiers de Luxembourg-Ville** : la même lecture sur `COMMUNES.quartiers` (24 quartiers),
   avec ce que la base contient à cette échelle : loyers et prix annoncés, population, âges,
   nationalités, plus les écoles et les arrêts rattachés par leur point. Un classement des quartiers
   par chiffre, et l'encadré de ce qui n'est pas publié par quartier (salaires, chômage, élèves par
   classe, ménages, part de maisons, densité).
6. **Chercher par critères** : onze critères qui se cumulent (loyer annoncé sous un montant, prix au
   m² d'un appartement, distance à une commune, gare, tram, école fondamentale, plus de maisons que
   d'appartements, classes sous N élèves, plus ou moins dense que la médiane, part d'enfants dans le
   quart du haut). Chaque critère répond oui, non, ou « on ne sait pas » ; la carte a ces trois états,
   le troisième en hachures, et une commune sans chiffre n'est jamais comptée parmi les réponses. Pour
   la gare, une commune sans train ce jour-là mais avec un arrêt nommé « Gare » est rangée dans
   « on ne sait pas ».
7. **Le texte libre** est lu par des règles de mots-clés (`comprendre`), pas par un modèle : « pas
   cher » devient « loyer annoncé sous la médiane », « calme » « moins dense que la médiane »,
   « près du Kirchberg » « à moins de 10 km de Luxembourg ». Chaque mot reconnu s'affiche dans une
   pastille qui dit comment il a été compris et qui se retire d'un clic ; les mots non reconnus sont
   listés comme ignorés.
8. **Comparer deux ou trois communes** (`#portrait/comparer/<A>/<B>`, troisième commune facultative
   `/<C>`) : depuis un portrait par « Comparer avec… » (un champ, et les cinq communes au profil
   proche à un clic), depuis la recherche en cochant deux ou trois résultats, ou par le troisième
   bouton de la tête du panneau. Dix-neuf lignes, celles du portrait, sous les mêmes titres (`CMP_THEMES`) ;
   pour chaque commune son chiffre et son rang, et sur un trait commun une marque par commune
   (losange, rond, carré creux), placée ici selon la valeur entre le minimum et le maximum des cent
   communes. Chaque ligne porte une phrase écrite par le code (`dire2`, `dire3`), dont voici les règles :
   - la commune A est lue par rapport à la commune B : « plus élevé de 232 € à Strassen (1 973 €)
     qu'à Mersch (1 741 €), soit 13 % de plus » ; à trois, la phrase range les communes et donne
     l'écart entre la première et la dernière ;
   - l'écart est toujours donné dans l'unité du chiffre, et calculé sur les chiffres affichés, pour
     que la soustraction du lecteur tombe juste ;
   - le pourcentage ne suit que pour les loyers, les prix, le salaire, la population, la densité,
     les arrêts et les lignes (`pc` dans `CMP`), rapporté à la commune qui suit « que » ; à partir du
     double (`FOIS_DES = 2`) il s'écrit « 3,6 fois le chiffre de… ». Entre deux parts l'écart se dit
     en points, jamais en pourcentage ; l'âge, la taille des ménages, les élèves par classe et la
     distance n'ont que l'écart ;
   - « à peu près le même » sous un seuil défini une fois (`SEUIL_PROCHE`) et écrit dans « Comment
     lire » : moins de 0,5 point entre deux parts, moins de 2 % du plus petit des deux chiffres pour
     le reste ; « le même » quand les chiffres affichés sont égaux ;
   - un chiffre absent d'un côté donne « non publié pour X, donc pas de comparaison », suivi du
     chiffre de l'autre ; pour la distance à la capitale, « sans objet pour Luxembourg » ;
   - aucun mot de jugement : « plus élevé », « plus bas », « plus proche », « plus éloigné » ;
   - les noms à article s'accordent (`ARTICLES`) : « au Lac de la Haute-Sûre », « dans la Vallée de
     l'Ernz », « qu'à Mersch », « d'Esch-sur-Alzette ».
   En tête, les trois lignes où les rangs s'écartent le plus, parmi celles où chaque commune a un
   chiffre. Les écoles, les gares et les nationalités ne se comparent pas en une ligne : elles
   restent dans chaque portrait.
9. **Imprimer et partager** : sous le titre d'un portrait ou d'une comparaison, « Imprimer »
   (`@media print`, actif quand la classe `pt-imprime` est sur `<html>`, c'est-à-dire tant que le
   panneau est ouvert) : ni barre, ni boutons, ni bulle de l'assistant, noir sur blanc quel que soit
   le thème, texte sur deux colonnes, aucun paragraphe coupé entre deux pages, la carte et le profil
   gardés, chaque « i » remplacé par un numéro qui renvoie à la liste des sources en pied, sur trois
   colonnes serrées. Deux pages A4 pour un portrait, trois pour une comparaison de deux ou trois
   communes, deux pour une comparaison de quartiers (mesuré au 23 décembre 2026 sur Mersch,
   Luxembourg, Wiltz et Mersch / Strassen / Luxembourg ; le portrait de Luxembourg avec un
   quartier ouvert en fait trois). Le corps est à 9 points dans un portrait, 8,6 dans une
   comparaison. Les marges sont fixées par une page nommée (`@page portrait`, 11 à 12 mm) : sans
   elles chaque navigateur met les siennes et le compte de pages ne vaut rien ; la page nommée ne
   touche pas l'impression des autres onglets. « Comment lire » ne garde sur le papier que ce qui
   vaut pour la page imprimée : les bandes pour un portrait, les règles d'écart pour une
   comparaison. « Copier le lien » passe par
   `navigator.clipboard`, avec en secours un champ où le lien est sélectionné ; la confirmation est
   écrite dans une zone `aria-live`. Le titre de l'onglet du navigateur suit la commune lue et
   revient à celui du site quand on quitte le panneau.

10. **Comparer deux ou trois quartiers de la capitale** (`#portrait/comparer-quartiers/<A>/<B>`,
   troisième quartier facultatif) : les mêmes règles de phrase que pour les communes, sur les
   seuls chiffres que la base publie par quartier (`CMPQ_THEMES` : population, âge médian, moins
   de 15 ans, 65 ans et plus, résidents étrangers, nationalités présentes, loyer et prix annoncés,
   arrêts et lignes comptés par le site dans le contour). Aucun chiffre de la commune n'y est
   repris : un salaire médian « du quartier » serait celui de toute la ville, et la page le dit.
   Les rangs se comptent parmi les 24 quartiers. Un quartier se nomme avec son mot devant, « dans
   le quartier Gare », jamais « à Gare ». On y entre depuis le portrait d'un quartier (« Comparer
   avec un autre quartier ») et depuis le classement des quartiers, où deux ou trois cases cochées
   ouvrent la comparaison ; trois listes en tête de page changent les quartiers comparés.

Ce que le module refuse : tout jugement que le chiffre ne porte pas (jamais « agréable », « sûr »,
« recherché »), toute estimation d'un chiffre absent (« non publié pour cette commune », ou la
phrase disparaît), et tout rang là où une phrase énumère (écoles, gares, nationalités suivantes).
La bande de profil place le losange selon le rang et non selon la valeur, parce que la capitale
écraserait l'échelle ; le nom, la valeur et les trois bornes sont écrits.

Depuis un portrait : les cinq communes au profil proche (`window.TROUVER.semblables`), et les
renvois vers Trouver ma commune, Mon budget (le champ de commune y est rempli), les lignes, la carte
chiffrée (`window.CARTES.montrer`) et la comparaison d'adresses. La recherche du site (`Ctrl K`)
ouvre désormais le portrait d'une commune en première action. Le titre d'un portrait porte le
bouton « Garder », et chaque résultat de la recherche par critères aussi : voir « Ma sélection de
communes ».

## Le trafic sur les grandes routes

Un paragraphe du portrait d'une commune, et une ligne de « La rue : animée ou calme ». Source :
jeu `pch-comptage-trafic` de l'Administration des Ponts et Chaussées (data.public.lu, CC0), fichier
2025 : une ligne par poste, jour, sens et classe de véhicule, avec 24 heures. Les coordonnées y
sont (LUREF). `_outils/trafic.py` en tire `cartes/trafic_kb.js` (`window.TRAFIC`, 27 Ko), chargé à
l'ouverture d'un portrait, de la page « Données publiques » ou au premier appui sur « Lire la rue »,
jamais par l'accueil.

- **Retenus** : 260 postes qui comptent les deux sens. Onze bretelles d'échangeur à un seul sens et
  un poste compté 77 jours sont écartés.
- **Un jour compte s'il est entier** : trois heures de suite à zéro entre 6 h et 21 h, sur une route
  de 500 véhicules par jour ou plus, l'écartent. Il faut 120 jours ; sous 270, la page écrit sur
  combien de jours le chiffre repose (18 postes).
- **Jour ouvré** : du lundi au vendredi, hors jours fériés légaux, vacances scolaires comprises.
- **La commune** vient des coordonnées et des limites administratives officielles, pas du nom : 254
  postes, 84 communes. Six postes à moins de 25 m de deux communes ne sont donnés à aucune (Biergerkräiz,
  Kopstal vers Mamer, Selz, Bereldange, Heischtergronn, A6 à la frontière belge) ; ils sont dans
  `meta.sans_commune`. Les autres communes lisent « aucun poste », jamais « peu de trafic ».
- **La position** a été recoupée avec OpenStreetMap : 250 postes sur 261 tombent sur une route du même
  numéro, à 4 m en médiane. Les onze autres ne servent pas à mesurer une distance à une adresse.
- **« Utilitaires »** est le mot de la légende du fichier, qui ne donne pas de seuil de poids. Le site
  n'écrit donc pas « poids lourds ».

Contrôle : six postes recalculés par un second script (expressions régulières sur le XML brut) tombent
juste ; de 2024 à 2025, l'écart médian est de 1,6 %, et 225 postes sur 257 bougent de moins de 10 %.
Les plus gros écarts restants sont de petites routes ou des déplacements de trafic d'une année à l'autre.

## Temps de trajet en transport public

« Près de mon lieu de travail » se mesurait à vol d'oiseau, alors que le site a les horaires
officiels. `_outils/trajets.js` (node, sans dépendance, une minute) calcule une fois le temps de
trajet entre les cent communes et écrit `cartes/trajets_kb.js` (`window.TRAJETS`, 80 Ko).
`app/trajets.js` le lit pour « Trouver ma commune » et « Comprendre une commune », et ne le
demande qu'à l'ouverture de l'un des deux : la page d'accueil ne le charge pas.

**Le jour.** `lignes/lignes_kb.js` ne contient qu'un jour de service, le mardi 2 février 2027, dans
le fichier GTFS valable du 23/12/2026 au 02/07/2027 ; samedi, dimanche et soirée ne sont pas
calculables. Le choix du jour et ce que la base contient sont dans la section « La base des
lignes ». Les trains y roulent partout, au nord jusqu'à Troisvierges et à l'est jusqu'à
Wasserbillig, ce qui n'était pas le cas de la base d'avant (08/09/2026, jour de vacances et de
travaux) : Wincrange est passé de 2 h 13 à 1 h 38 du centre de la capitale, Troisvierges de
1 h 44 à 1 h 18, Clervaux de 1 h 41 à 1 h 22. À l'inverse, une vingtaine de communes desservies par bus
ont pris de une à sept minutes (Berdorf, Consdorf, Remich), surtout parce que la base d'avant
donnait au bus de 7 h 30 le temps médian de toute la journée.

**Les règles**, toutes en tête du script et recopiées dans `meta.regles` :

1. **Fenêtre** : départ à partir de 6 h, arrivée au plus tard à 8 h 30.
2. **D'où à où** : du pôle de la commune de départ à celui de la commune d'arrivée. Le pôle est
   l'arrêt de la commune autour duquel il passe le plus de véhicules dans la journée, en comptant
   les arrêts à 400 m (Luxembourg : Amélie, au centre ; Esch-sur-Alzette : gare
   routière ; Mersch : Stäereplaz). Un arrêt appartient à la commune dont le contour contient son
   point, la règle du portrait. Prendre « n'importe quel arrêt de la commune » aux deux bouts
   donnait une ou deux minutes entre communes voisines, d'un arrêt de limite à l'autre.
3. **Marche** : jusqu'à 800 m à chaque bout, comptée à 75 m par minute à vol d'oiseau, les deux
   chiffres de l'onglet « Bus, tram et train ». La marche fait partie du temps affiché.
4. **Correspondances** : trois au plus, deux minutes de battement avant de remonter, une seule
   marche de 300 m au plus entre deux véhicules.
5. **Le temps** est le plus court des trajets de la fenêtre, attente au départ non comptée,
   arrondi à la minute supérieure ; **les correspondances** sont celles de ce trajet ; **la
   fréquence** est le nombre de départs distincts qui mettent au plus dix minutes de plus (un
   départ plus tôt qui n'arrive pas plus tôt n'en est pas un).

**L'algorithme** est RAPTOR, une recherche exacte de l'arrivée au plus tôt, lancée pour chaque
heure de départ possible. La vue des lignes directes de l'onglet « Bus, tram et train » ne sert
pas ici : elle ne connaît que les trajets sans changement et ne lit pas l'heure. L'itinéraire du
même onglet, lui, reprend ce calcul (section suivante).

**Les comptes** : 9 900 paires ordonnées, 9 728 avec un trajet, 172 sans. Toutes en ont un si
l'on part dès 4 h pour arriver avant 10 h avec cinq correspondances : « aucun trajet trouvé »
veut dire aucun dans la fenêtre et sous ces règles, et la page l'écrit ainsi. Ce temps-là n'est
jamais estimé. Dans « Trouver ma commune », une commune sans trajet est rangée après toutes les
autres pour le critère, pas au milieu : on sait qu'aucun trajet n'arrive à l'heure. Vers le
centre de la capitale, les 99 communes ont un trajet : 15 min au plus court (Strassen), 45 min à
la médiane, 1 h 38 au plus long (Wincrange).

**Contrôles sur la base du 02/02/2027** : 215 paires tirées au sort, recalculées par un second
algorithme qui lit les heures brutes du fichier officiel sans passer par la base des lignes. 204
sont égales, 10 s'écartent d'une minute et une de deux, l'effet du regroupement des courses à une
minute près.

**Contrôles de la première version** (base du 08/09/2026) : les mêmes 523 paires recalculées par un second algorithme écrit à part
(Dijkstra sur les états arrêt, véhicules pris) donnent exactement les mêmes temps,
correspondances et départs ; 18 trajets directs comparés à la recherche de l'onglet des lignes
(égaux, ou plus courts d'une à trois minutes côté onglet, qui s'arrête au premier arrêt du
voisinage sans compter la marche jusqu'au pôle) ; trois refaits à la main depuis les passages
d'une ligne. Aucun trajet ne dépasse 53 km/h à vol d'oiseau.

**Limites**, écrites partout où un temps est affiché (`TRAJET.limites()`) : un seul jour, un
matin de semaine ; d'arrêt à arrêt plus la marche, pas de porte à porte ; ni retard ni
correspondance manquée ; heures de passage à une minute près de l'horaire officiel ; lignes
scolaires réservées aux élèves non comptées ; les
transports publics sont gratuits (fiche « Transports publics gratuits », source mobiliteit.lu).

**Dans le portrait**, « Se déplacer sans voiture » donne le temps jusqu'au centre de la capitale
avec le rang de la commune, jusqu'au Kirchberg, jusqu'à Esch-sur-Alzette et jusqu'à la plus
rapide à joindre d'Ettelbruck et de Diekirch. Ces destinations sont un choix du site, dit sous
le paragraphe : la base compte les habitants qui ont un emploi, pas les emplois par lieu de
travail, et ne permet donc pas de classer des pôles d'emploi. La comparaison reçoit la ligne
« Trajet en transport public jusqu'au centre de la capitale », et la recherche par critères
« à moins de X min de telle commune en transport public », que le texte libre comprend aussi
(« à moins de 30 min d'Esch-sur-Alzette »).

**Après de nouveaux horaires** : suivre les commandes de `_outils/LISEZ-MOI.md`, puis relire et
corriger les comptes de cette section. Le même fichier décrit les options de contrôle (`--trace Mersch Luxembourg` redit un trajet étape par étape).

## Un itinéraire dans « Bus, tram et train »

L'onglet ne trouvait que les trajets directs, sans lire l'heure : un trajet avec une
correspondance, le cas le plus courant, n'était pas proposé. `app/itineraire.js` ajoute une
recherche d'itinéraire dans le même onglet. Deux boutons en tête choisissent la vue :
« Itinéraire avec correspondances », ouverte d'abord, et « Lignes directes vers un lieu », la vue
d'origine, inchangée. Les deux partagent la carte ; `app/lignes.js` passe à l'itinéraire sa carte,
son géocodeur, sa reconnaissance des arrêts et ses couleurs de lignes (`ITINERAIRE.demarrer`), et
retire ses propres calques tant que l'itinéraire est affiché. `itineraire.js` est chargé avant
`lignes.js` dans le chargeur d'`index.html`.

**Le calcul** est celui de `_outils/trajets.js`, repris dans la page : RAPTOR, un tour par
véhicule, et les mêmes règles (`REGLES` : 75 m par minute à vol d'oiseau, 800 m au plus à chaque
bout, 300 m au plus entre deux véhicules, deux minutes de battement, trois correspondances au
plus). Une seule différence, qui ne change aucune heure : une heure à un arrêt qui n'est pas plus
tôt que la meilleure arrivée déjà connue n'est pas notée, ce qui divise le temps de calcul par
deux à trois. Les règles sont recopiées, pas réinventées : après un changement dans l'outil, les
recopier dans `REGLES` d'`app/itineraire.js`.

**Les lieux** : un arrêt (même reconnaissance que la vue directe), une commune (son arrêt le
mieux desservi, le pôle de `cartes/trajets_kb.js`, dit sous le titre), un logement gardé dans
« Comparer des logements », des coordonnées, ou une adresse située par le géoportail. La liste
de suggestions est une `datalist` native, remplie à la frappe.

**Les propositions**, quatre au plus. Pour « Partir à » : le trajet qui arrive le plus tôt, pris
au départ le plus tardif qui arrive à cette heure, puis ceux qui arrivent plus tard avec moins de
véhicules, puis les départs suivants. Pour « Arriver avant » : le dernier départ qui arrive à
l'heure (recherche par moitiés sur les heures de départ possibles, l'arrivée la plus tôt ne
reculant jamais quand on part plus tard), puis les départs d'avant. Un trajet est écarté si un
autre part au moins aussi tard, arrive au moins aussi tôt, avec au plus autant de
correspondances et de marche ; deux trajets par les mêmes lignes à deux minutes près n'en font
qu'un. Ordre : heure d'arrivée, puis correspondances, puis marche. La marche n'est jamais réduite
au prix d'une arrivée plus tardive : il n'y a pas de règle pour cela dans l'outil, et la page le
dit. « Plus tôt » et « Plus tard » relancent la recherche de part et d'autre des trajets affichés.

**Les étapes** sont des phrases : marcher tant de mètres jusqu'à tel arrêt, telle heure à tel
arrêt telle ligne dans telle direction, descendre à tel arrêt à telle heure, attendre. Un départ
s'arrondit à la minute d'avant, une arrivée à la minute d'après. Le trajet déplié est tracé sur
la carte. Après minuit, l'heure est suivie de « (après minuit) » : la journée de service va
jusqu'à 2 h 29.

**Aucun trajet** : la page dit lequel manque. Un lieu à plus de 800 m de tout arrêt (avec
l'arrêt le plus proche et sa distance), plus aucun départ après l'heure demandée (avec le
dernier de la journée, que l'on peut afficher), aucune arrivée avant l'heure demandée (avec le
premier), ou aucune liaison sous les règles. Aucun temps n'est estimé.

**Les limites**, écrites sous la carte : un seul jour d'horaires, le mardi 2 février 2027,
que la page nomme aussi dans le formulaire (l'heure se lit sur ce mardi, pas sur aujourd'hui) ;
ni temps réel, ni retard, ni correspondance manquée ; lignes scolaires réservées aux élèves non
proposées ; heures à une minute près ; quelques arrêts où un bus transfrontalier ne fait que
déposer ou que prendre, ce que la base ne sait pas ; marche à vol d'oiseau. Si aucun train ne
roulait au nord d'Ettelbruck ou vers Wasserbillig le jour de référence, la page le dirait
(constat lu dans la base, pas écrit en dur).

**Le lien** : `#lignes/de/<départ>/a/<arrivée>`, suivi de `/h/0742` (partir à 7 h 42) ou de
`/avant/0830` (arriver avant 8 h 30). L'adresse de la page suit la recherche sans ajouter
d'entrée à l'historique, et un bouton la copie. `app/ui.js` ne connaît pas cette adresse et
ouvre d'abord l'accueil : le module ouvre l'onglet lui-même, d'où un bref passage par l'accueil
à l'ouverture d'un tel lien. Rien n'est gardé dans le navigateur : ni les lieux, ni la vue
choisie.

**Mesures** (24-12-2026, Chromium, processeur ralenti quatre fois, 72 paires d'arrêts) : index
bâtis une fois en 99 ms ; « partir à » 34 ms à la médiane, 144 ms au pire ; « arriver avant »
124 ms à la médiane, 224 ms au pire ; « plus tôt » 119 ms et 207 ms.

**Contrôles** : 20 paires de pôles à des heures tirées entre 5 h et 22 h, heure d'arrivée égale
à la seconde à celle du RAPTOR de l'outil ; « arriver avant » sur six cas, dernier départ égal à
celui d'un balayage de tous les départs par l'outil ; trois trajets relus sur les passages bruts
des lignes empruntées ; le même arrêt, aucun trajet, le dernier service, minuit ; un parcours au
clavier seul ; axe-core sans violation critique ni sérieuse, en clair et en sombre, à 1280 et à
390 px.

**Ce qui reste** : les trajets de rechange avec moins de véhicules ne sont resserrés que véhicule
par véhicule (un autre enchaînement de lignes pourrait partir un peu plus tard) ; un clic sur la
carte ne choisit pas un lieu dans la vue itinéraire ; le titre et le chapeau de l'onglet, dans
`index.html`, parlent encore des seules lignes directes.

## Ma sélection de communes

On repère une commune dans « Trouver ma commune », on la relit dans son portrait, on la chiffre
dans « Mon budget », et à chaque outil il fallait la rechoisir. `app/selection.js` est la mémoire
commune : une liste de cinq noms au plus, dans l'ordre où ils ont été gardés.

1. **Le module** : `window.SELECTION = { liste(), contient(nom), basculer(nom), retirer(nom),
   vider(), max, surChangement(fn) }`, plus `bouton(nom)` (le HTML du bouton), `poser()` (la barre)
   et `dAbord(noms)` (une liste coupée en « ma sélection » puis « les autres »). La liste est gardée
   sous `luxguide.selection.v1`, relue du navigateur à chaque appel et jamais tenue en mémoire :
   « Mes données » la liste et l'efface comme le reste. Une valeur abîmée, trop longue ou qui nomme
   une commune inconnue de `cartes/communes_kb.js` est réécrite propre sans rien dire. Chaque
   changement émet `luxguide:selection` sur `window` ; un autre onglet du navigateur le reçoit par
   l'événement `storage`. Le module est le premier du chargeur différé de `index.html`.
2. **Le bouton « Garder » / « Gardée »** : le même composant partout, un marque-page vide ou plein,
   le mot, et `aria-pressed`. Sur chaque ligne du classement de « Trouver ma commune » et dans la
   ligne dépliée, sous le titre d'un portrait, sur chaque résultat de la recherche par critères,
   dans la fiche d'une commune de la carte chiffrée, et sur les lignes de communes de la recherche
   du site (au clic, ou `Ctrl Entrée` sur la ligne active : la recherche reste ouverte). Le clic est
   écouté une fois, sur le document : un module qui pose le bouton n'a rien à brancher, et les
   boutons changent d'état sur place, sans redessin, pour que le focus reste où il est. 44 pixels
   au doigt. La sélection pleine, le bouton répond « Cinq communes au plus : retirez-en une » dans
   une bulle posée sous lui, lue aussi par un lecteur d'écran.
3. **La barre** : en haut de « Trouver ma commune », de « Comprendre une commune » (toutes ses vues)
   et de « Mon budget », dès qu'une commune est gardée. Une puce par commune (le nom ouvre son
   portrait, la croix la retire), puis « Comparer », « Les voir sur la carte » et « Vider ». Avec
   deux ou trois communes, « Comparer » ouvre `#portrait/comparer/…`. Avec quatre ou cinq, le bouton
   déplie un choix : la comparaison n'en prend que trois, les trois premières sont cochées, on les
   change avant de comparer. « Les voir sur la carte » verse la sélection dans le panier de la vue
   « Comparer des communes » de la carte chiffrée (`window.CARTES.comparer`). Ce panier reste celui
   de son onglet : dix zones, quartiers et communes voisines compris, jamais enregistré. La
   sélection le remplit à la demande, elle ne le remplace pas et n'en reçoit rien.
4. **Dans les listes** : partout où l'on choisit une commune (le champ de « Mon budget » et ses
   trois listes « ailleurs », le champ du portrait, les trois champs de la comparaison,
   « Comparer avec… »), les communes gardées viennent d'abord, sous « Ma sélection ». Le lieu de
   travail de « Trouver ma commune » n'est pas concerné : ce n'est pas une commune où l'on cherche
   à vivre. Dans « Mon budget », « Le même budget ailleurs » propose d'abord les communes gardées
   dont le loyer est publié, puis les voisines de profil, et sa légende le dit.
5. **Sur les cartes** de « Trouver ma commune » et du portrait (portrait, comparaison, recherche) :
   le contour des communes gardées est repassé en épais et un marque-page est posé en leur centre,
   avec une ligne de légende. Ni l'un ni l'autre n'est une teinte : la couleur dit déjà la note,
   ou la commune choisie.

## Mon budget

La question de celui qui arrive tient en une phrase : avec ce salaire brut, dans cette commune,
que reste-t-il en fin de mois. Le site y répondait en trois onglets, le simulateur pour le net,
les communes pour le loyer, les avantages pour le reste, et l'addition restait à faire de tête.
`app/budget.js` la fait sur un seul écran, en module autonome, premier outil de la famille Budget.

1. **Le net n'est pas recalculé.** Il sort de `window.SIM`, par les fonctions `calcul()` et
   `menage()` que l'onglet Simulateur appelle déjà, avec les mêmes options : forfaits compris,
   sans le régime des impatriés. Le fichier ne contient aucun taux. Un test pilote les deux
   onglets avec les mêmes montants et compare les deux nets, au caractère près.
2. **Le loyer** est le loyer moyen annoncé d'un appartement dans la commune
   (`cartes/communes_kb.js`, indicateur `loyer_appt`, Observatoire de l'Habitat), que la
   personne remplace par le sien dès qu'elle le connaît. Il n'est publié que pour 35 communes
   sur 100 : ailleurs le panneau le dit, demande un loyer, et le résultat s'arrête
   « avant loyer ». Rien n'est interpolé depuis les communes voisines.
3. **Les dépenses du mois partent vides.** Aucune moyenne officielle ne dit ce qu'une personne
   dépense en courses ou en assurances, et une estimation sans source vaut moins qu'un champ
   vide. Deux valeurs seulement sont reprises, parce que le site les publie déjà avec leur
   source dans `app/avantages.js` : les transports publics à 0 €, et l'allocation familiale de
   base par enfant, sans les majorations d'âge. Leur lien officiel s'affiche à côté.
4. **Le résultat est une cascade** du brut au reste à vivre : cotisations, impôt, net, ce qui
   s'ajoute, loyer, chaque dépense. Chaque ligne porte son libellé, son signe, son montant et
   son origine (calculé, moyenne d'annonces, votre saisie) : la couleur regroupe, elle ne dit
   rien à elle seule.
   Quand il n'y a aucun salaire ici et que le simulateur porte une saisie du visiteur (un brut
   différent de sa valeur d'origine), une ligne et un bouton proposent de la reprendre : le brut au
   mois, celui du conjoint, la classe, le nombre de mois et le crédit monoparental. Rien n'est écrit
   sans le clic. Chaque champ de brut donne aussi l'autre lecture, par mois ou par an.
5. **Le loyer face au net** : la part, la règle du tiers que demandent souvent les bailleurs,
   et le renvoi vers la subvention de loyer quand le loyer dépasse le quart du net.
6. **Le même budget ailleurs** : trois communes, où seul le loyer change. Proposées d'abord,
   les communes gardées dans « Ma sélection » dont le loyer est publié, puis
   les communes au profil le plus proche (`window.TROUVER.semblables`, exposé par
   `app/trouver.js`) dont le loyer est publié ; chacune se remplace par une liste.

À deux salaires, le budget suit les paies, et une note donne l'écart que la déclaration commune
réclamera ou rendra l'année suivante, ramené au mois. Le bouton « Détail du calcul du net »
écrit les mêmes montants dans les champs du simulateur avant de l'ouvrir : il n'existe pas
d'état commun aux deux onglets. Les saisies restent dans `luxguide.budget.v1`, et la page
s'imprime : les champs deviennent du texte, la cascade garde ses couleurs.

Ce que l'outil refuse d'estimer : un loyer là où la source n'en publie pas, toute dépense
courante, le reste à charge d'une crèche, les majorations d'âge des allocations, et l'impôt
d'un couple non marié, qui se calcule personne par personne.

## Données publiques

Le site repose sur des dizaines de jeux de données et de services publics, et chacun n'était cité que sous l'outil qui s'en sert. `app/donnees.js` les montre ensemble dans le panneau `#donnees`, dernier de la famille « Guide d'installation » et lié depuis la notice Fiabilité de l'accueil : pour chaque jeu, ce qu'il contient, son producteur, sa licence, son millésime, son lien, et les outils du site qui le lisent, cliquables. Une recherche et trois filtres (producteur, outil, utilisé ou pas encore) portent sur toute la page.

1. **La licence est celle que le site écrit déjà** dans ses bases (`meta.sources`), sous ses cartes ou dans `app/risques.js`. Quand il n'en écrit aucune, la carte porte « licence non relevée ». C'est le cas du STATEC : la base ne donne pas sa licence, et un commentaire de `app/cartes.js` qui la range parmi les sources CC0 n'a pas été repris faute de l'avoir relu à la source.
2. **Les nombres sont comptés** sur les bases chargées : communes, indicateurs par source, séries, nationalités, quartiers, arrêts, lignes, courses, fiches, pages citées et sites, tranches du barème, photos. Les bases lourdes sont chargées une à une après l'affichage, et pas du tout quand le navigateur demande d'économiser les données.
3. **Les couches de risque ne sont pas recopiées** : elles sont lues dans `window.RISQUES.couches`. Une couche ajoutée dans `app/risques.js` apparaît sur la page.
4. **Une seconde partie, « Publiques, et pas encore dans le site »**, liste quatorze jeux ouverts utiles au choix d'un logement (bruit de nuit, chantiers, LiDAR, occupation du sol, PAG, Seveso, bornes de recharge...), avec ce que chacun apporterait. Liens et licences y ont été notés en décembre 2026 **sans que les pages aient pu être ouvertes** depuis l'environnement de travail : la page le dit, et ils restent à relire. Deux jeux de cette liste étaient en fait déjà utilisés (les prix par quartier de la capitale, les adresses géoréférencées) et figurent dans la première partie.
5. **Ce que nous n'avons pas trouvé en donnée ouverte** est écrit comme tel, et non comme une certitude : radon, îlots de chaleur, stationnement résidentiel, secteurs scolaires, délinquance par quartier.

Ajouter un jeu : une entrée dans `CATALOGUE` (thème, nom, phrase, producteurs, licence, millésime, lien, outils, et une fonction `compte` si un nombre se lit dans une base).

## Mon dossier

Tout ce que le visiteur saisit (profil, parcours coché, budget, critères, adresses, sélection) vit dans la mémoire locale de son navigateur : changer d'appareil ou vider le cache faisait tout perdre, et rien ne montrait l'ensemble. `app/dossier.js` le montre dans le panneau `#dossier`, entrée « Mon dossier » de la famille « Guide d'installation », lié aussi depuis les paramètres (onglet « Mes données ») et depuis le bloc de reprise de l'accueil.

**Ce que la page montre.** Onze cartes, une par domaine, chacune avec un lien vers son outil : le parcours (n étapes cochées sur N, la prochaine nommée), le profil tel que l'assistant le connaît, la situation choisie dans « Par où commencer » et les étapes ouvertes, le budget, les critères de « Trouver ma commune », la sélection de communes, la commune étudiée, les adresses à comparer (leurs libellés seulement), les dernières saisies du simulateur, les listes cochées dans les fiches et l'acte de vente d'un véhicule, les réglages. Le dernier lieu cherché dans « Bus, tram et train » est écrit avec les adresses ; l'âge choisi pour les aires de jeux et l'étape de la capacité d'emprunt, avec les réglages. Une carte vide dit ce qu'elle contiendrait. Rien n'est inventé ni estimé :

- le **reste à vivre** n'est pas calculé ici. `app/budget.js` expose son calcul, `window.BUDGET.calculer(budget enregistré)`, qui rend ce que le panneau affiche : le net, les allocations, les autres revenus, le loyer retenu et sa provenance (`saisi`, `annonce`, `vide`, `manque`), les postes de dépenses, leur somme et le reste. La carte lui remet la valeur de `luxguide.budget.v1` et écrit ce qu'il rend ; l'addition n'existe plus qu'à un endroit. Les modules arrivant en différé, la carte attend l'outil et la base des communes (`window.BUDGET.pret()`, `window.BUDGET.preparer()`) en n'écrivant que les saisies ; si l'outil ne vient pas, elle le dit et garde les saisies. Elle n'affiche jamais un autre nombre que celui de l'outil ;
- le **classement des communes** n'est pas refait : `app/trouver.js` ne l'expose pas, la carte écrit les critères et renvoie à l'outil ;
- un montant du simulateur resté à sa valeur d'origine n'est pas présenté comme une saisie.

**Le fichier.** « Télécharger mon dossier » fabrique dans le navigateur `vivre-au-luxembourg-dossier-AAAA-MM-JJ.json` :

    {
      "format": "vivre-au-luxembourg.dossier",
      "version": 1,
      "exporte_le": "2026-12-23T21:26:29.984Z",
      "site": "Vivre au Luxembourg",
      "donnees": { "luxguide.budget.v1": "{\"brut1\":\"5200\", ...}", "luxguide.theme.v1": "clair" }
    }

`donnees` contient, telle quelle, la valeur de chaque clé de `STOCKAGE` (`app/ui.js`, la liste de « Mes données »), lue par `window.UI.stockage()` : une clé ajoutée à cette liste entre dans le fichier sans toucher à `dossier.js`. Le fichier est un Blob remis au navigateur, il n'est envoyé nulle part, et ni l'export ni l'import ne font d'appel réseau.

**Ce qui n'est jamais exporté.** Le site n'enregistre ni mot de passe ni clé d'accès (l'assistant n'en demande pas). Par précaution, une clé dont un segment du nom désigne un secret (`api`, `cle`, `key`, `token`, `secret`...) reste hors du fichier même si elle entrait un jour dans `STOCKAGE`. Restent dehors les familles de `STOCKAGE_FAMILLES` (les cases cochées des fiches, les réglages de la page Épargne et retraite, les deux entrées de la mémoire de session) : la page les nomme, à partir de `window.UI.stockageFamilles()`. Elle relève aussi, dans le navigateur, toute clé `luxguide.*` qui ne serait dans aucune des deux listes : ce relevé doit rester vide, et une clé qui y paraît est un oubli à réparer dans `ui.js`. L'acte de vente (`luxguide.acte.v1`) entre dans le fichier : il contient les noms, adresses et téléphones du vendeur et de l'acheteur, tels que le visiteur les a tapés.

**Comment l'import vérifie.** « Reprendre un dossier » lit le fichier sur place, et le refuse en entier, sans rien écrire, s'il pèse plus d'un Mo (il n'est alors pas lu), n'est pas du JSON, ne porte pas le nom de format, annonce une version inconnue, ou si la valeur d'une clé connue n'a pas la forme attendue : un texte, du JSON valide pour les clés qui en contiennent, et la forme que l'outil lira (une liste d'adresses avec des coordonnées numériques, cinq communes au plus, un thème parmi trois...). La base de connaissances (`luxguide.kb.v1`) passe par la vérification des paramètres, `window.UI.validerKB()`, décrite dans « Modifier le contenu ». Les clés inconnues sont listées et ignorées. Dans les valeurs gardées, les noms `__proto__`, `constructor` et `prototype` sont retirés, les balises sont désarmées (`<` et `>` remplacés par `‹` et `›`) et une adresse `javascript:` est vidée : ces textes seront relus par les autres outils. Tout texte du fichier est posé dans la page par `textContent`, jamais comme du HTML.

Rien n'est écrit avant l'aperçu : pour chaque élément, « ce fichier contient » en face de « votre navigateur contient », et s'il serait remplacé, s'il remplirait un vide, ou s'il est identique. Deux choix, « compléter seulement ce qui est vide ici » ou « tout remplacer par le fichier », plus « télécharger d'abord mon dossier actuel » et « annuler ». Après l'écriture, la page se recharge, parce que les outils gardent leurs réglages en mémoire et réécriraient les anciens, puis nomme ce qui a été écrit et ce qui a été laissé.

**Imprimer.** « Imprimer mon dossier » sort le résumé seul, daté, sur deux colonnes, sans menu ni boutons.

Ajouter un domaine : une fonction `carte…` dans `dossier.js`, ajoutée à la liste de `resume()`, une ligne dans `enUneLigne()` pour l'aperçu d'import, et la forme attendue de la valeur dans `TYPES` et `FORMES`.

## Ce que l'adresse subit

`app/risques.js` pose sur la carte des logements quatorze cartes officielles, rangées en quatre
groupes. Ce sont des services WMS publics, sans clé (`wms.inspire.geoportail.lu` et
`wms.geoportail.lu`).

| Groupe | Couches | Producteur, licence |
|---|---|---|
| Eau | crues décennale, centennale et extrême, fortes pluies | Administration de la gestion de l'eau, CC0 1.0, 2021 |
| Bruit | grandes routes, rues de l'agglomération, voies ferrées, aéroport (`HH.NoiseContours_*_LDEN_2021`) | Administration de l'environnement, CC0 1.0, 2021 |
| Autour | plans d'aménagement particulier (696), sites et monuments (709), zones archéologiques (2560), tram, bus et arrêts (813) | Ministère des Affaires intérieures, CC0 ; Institut national de recherches archéologiques, CC0 ; Luxtram, AVL, TICE, RGTR, licence non précisée sur la couche |
| Le terrain | parcelle cadastrale (`CP.CadastralParcel`), bâtiments (`BU.Building`) | Administration du cadastre et de la topographie, CC0 |

Chaque couche est une ligne : un interrupteur, son nom, une ligne d'aide. Le producteur, la
licence, le millésime quand il est connu et le lien vers la source se déplient à la demande
(« Source »), pour que quatorze cartes ne fassent pas un mur de texte. Le cartouche de la carte
cite le producteur et la licence de chaque couche allumée, une seule fois par producteur.

Un clic sur la carte lit le point dans chaque couche allumée (GetFeatureInfo), et un bouton lit
l'eau et le bruit à toutes les adresses enregistrées. Trois réponses, jamais deux : dans la
zone, hors zone, pas lu. Un service qui ne répond pas ne doit pas se lire « hors zone ».

Le bruit a ses propres mots. Les cartes sont en Lden, l'indicateur de la directive 2002/49/CE :
le niveau moyen sur vingt-quatre heures, où la soirée et la nuit pèsent plus lourd que la
journée, donc pas le bruit de jour. Elles commencent à 55 dB et ne couvrent que les grands axes
et l'agglomération. Un point sans couleur se dit donc « sous 55 dB ou non cartographié », jamais
« hors zone », et il n'est pas peint en vert. Quand le service rend la classe (champ `category` :
`Lden5559`, `Lden6064`, `Lden6569`, `Lden7074`, `LdenGreaterThan75`), elle s'affiche en décibels,
« 65 à 69 dB » ; sinon le site écrit seulement « dans une zone de 55 dB ou plus », sans inventer
de classe.

La parcelle et les bâtiments ne délimitent pas une zone : la bulle donne le numéro de la
parcelle, sa surface en mètres carrés et sa référence quand le service les rend, ou dit
qu'un bâtiment est relevé au point cliqué, sans couleur de verdict. Ils ne figurent pas dans le
tableau des adresses : le géocodage pose souvent une adresse sur la chaussée, et la parcelle lue
serait celle de la rue. La couche des transports est une image, le clic ne la lit pas.

Ce qui n'est pas affiché : la carte de bruit de nuit (Lnight), qui existe dans les données
téléchargeables ; la couche des commerces par secteur (2315), dont la licence n'est pas établie ;
le millésime des couches du cadastre, des zones archéologiques et des transports, qui n'est pas
connu.

Le module ne lit rien de `ui.js` : la carte lui arrive par l'événement `luxguide:carte`, les
adresses par la clé `luxguide.carte.v1`. `window.RISQUES` expose les couches, les groupes,
l'adresse de requête, la lecture d'un point et la classe de bruit. Essayé le 23 décembre 2026
avec des réponses simulées (images, classe de bruit rendue ou non, point sous le seuil, service
muet, parcelle avec numéro et surface) : **la lecture en direct sur le géoportail reste à
vérifier dans un navigateur**, l'environnement de travail n'y avait pas accès. Les noms des
champs rendus par les services réels (`category`, `label`, `area`) n'ont donc pas été constatés.

### La rue : animée ou calme, relue sur le vrai service

`app/animation.js` a été essayé le 26 décembre 2026 sur `overpass.openstreetmap.fr`, avec sa vraie
requête, à six endroits : place d'Armes (5 points sur 5, animée), rue de l'Alzette à Esch
(4, animée), centre de Mersch (2, intermédiaire), bureaux du Kirchberg, rue de Belair et Consdorf
(1, 1 et 0, calmes). Réponse en 0,7 à 1,2 seconde, de 21 à 375 Ko, avec
`access-control-allow-origin: *`. Ce qui a changé :

- **l'ordre des serveurs** : le français d'abord, l'allemand ensuite, 12 secondes au plus pour
  chacun au lieu de 30, et l'adresse suivante commence par celui qui vient de répondre ;
- **le compte des arrêts** : le même arrêt porte deux noms selon le poteau (« Esch/Alzette, Rue de
  l'Alzette » et « Rue de l'Alzette »), un numéro de quai, ou aucun nom sur le quai du tram. Ils ne
  comptent plus que pour un. Au Kirchberg, cinq arrêts dans 200 m en étaient deux, et le verdict
  passait à tort d'un cran ;
- **le plus grand axe** dans 200 m demande au moins une rue de liaison : près de la rue de l'Alzette,
  piétonne, le tableau citait une rue résidentielle ;
- **le poste de comptage de trafic** le plus proche, dans 500 m, est écrit sans compter dans le verdict.

Un compte refait par le serveur lui-même (`out count`) tombe juste à Belair et à Consdorf, à une aire
de jeux près, et donne 281 commerces place d'Armes au lieu de 272 : le serveur retient un bâtiment
dont le mur touche le cercle, le site celui dont le centre est dedans. Le serveur allemand n'a pas
pu être joint ce jour-là.

### La base des lignes

`_outils/lignes.py` (Python, bibliothèque standard) lit le fichier d'horaires officiel, le GTFS
national publié sur data.public.lu, et écrit `lignes/lignes_kb.js` (`window.LIGNES`, 1,39 Mo,
355 Ko compressés). Le script d'origine avait été retiré du dépôt en septembre 2026 ; il est
revenu ici. Contrôle de reprise : sur le fichier du 02/09/2026 et le jour 08/09/2026, il redonne
la base d'alors à l'octet près, date de construction mise à part.

**Le jour**, mardi 2 février 2027 : un mardi ordinaire compte environ 15 200 courses, un mardi de
vacances scolaires environ 14 000 (9 février, 30 mars, 6 avril, 1er juin). Parmi les mardis
ordinaires, le 19 et le 26 janvier et les 16 et 23 février ont moins de trains au nord (133 au
lieu de 152 au nord de 49,9° nord) ; le 23 mars, les trains du nord changent à Ettelbruck et à
Mersch ; du 13 avril au 25 mai, les trains d'Arlon s'arrêtent à Bertrange et ceux d'Athus à
Howald. Le 2 février, toutes les lignes de train roulent entières. `--mardis` refait ce tableau.

**Ce qu'elle contient** : 2 519 arrêts, 265 lignes (259 de bus, 5 de train, le tram), 14 126
courses. **Ce qu'elle laisse de côté** : 418 lignes scolaires du RGTR (1 085 courses), réservées
aux élèves d'après mobiliteit.lu, qui précise que celles de la Ville de Luxembourg (AVL, 19
lignes, gardées) sont ouvertes à tous. Le fichier ne les signale pas : ce sont les lignes qui
roulent le 2 février et pas le 9 février, jour de vacances ; la liste est la même face au 30 mars
et au 6 avril. La règle a été relue le 27 décembre 2026 sur la page « Transport scolaire » de
mobiliteit.lu. Sont écartés aussi
les points de frontière où un train passe sans que l'on puisse monter ni descendre.

**Les heures.** La base d'avant donnait à toutes les courses d'une même suite d'arrêts le même
temps de parcours, le médian de la journée. Mesuré sur le fichier du 2 février, l'écart à
l'horaire officiel était nul à la médiane mais de 241 secondes au 95e centile et de 53 minutes au
pire, et une heure sur neuf était fausse de plus de deux minutes. Les courses sont maintenant
rangées par temps de parcours (`--tolerance`) : aucune heure ne s'écarte de plus de 60 secondes.
Une halte d'une minute ou plus s'écrit en répétant l'arrêt, une fois à l'arrivée, une fois au
départ : sans cela, un train qui attend cinq minutes à Luxembourg passait pour déjà parti. La vue
des lignes directes, qui ne lit pas l'heure, réunit ces groupes et donne leur temps médian.

**Limite** : 15 lignes de bus transfrontalières (323, 401, 403, 405, 406, 407, 503, 504, 505,
507, 604, 606, 607, 608, 703) ont au Luxembourg des arrêts où l'on ne peut que descendre, ou que monter, environ 1 % des passages.
Le format de la base ne le garde pas ; la page le dit sous l'itinéraire, sans nommer les arrêts.

### Les horaires dont la période est finie

`app/lignes.js` lit la fin de période dans le nom du fichier source (`gtfs-20261223-20270702.zip`,
soit le 2 juillet 2027). Passé ce jour, l'onglet « Bus, tram et train » l'écrit en tête, avec
le lien vers mobiliteit.lu et vers le jeu de données GTFS national. Avant, rien ne s'affiche.

### Les crédits des fonds de carte

| Carte | Fond | Crédit affiché |
|---|---|---|
| Comparer des logements (`ui.js`) | tile.openstreetmap.org | © les contributeurs d'OpenStreetMap, lien vers la licence |
| Les communes (`cartes.js`), carte principale | services.arcgisonline.com, gris clair et noms | Esri, HERE, Garmin, © les contributeurs d'OpenStreetMap et la communauté SIG |
| Les communes, fond de secours | tile.openstreetmap.org | © les contributeurs d'OpenStreetMap |
| Les communes, photo aérienne et plan cadastral | wmts.geoportail.lu | Administration du cadastre et de la topographie |
| Les communes, deux cartes côte à côte | les mêmes fonds, sans cartouche | une ligne sous les deux cartes, qui suit le fond affiché |
| Bus, tram et train (`lignes.js`), Jeux (`jeux.js`) | wmts.geoportail.lu, carte topographique | Administration du cadastre et de la topographie |

## La carte

L'onglet Carte compare jusqu'à quatre logements candidats. On fixe d'abord un repère (le lieu de travail, ou tout autre point), puis on ajoute les adresses : chacune reçoit une couleur, un marqueur et un cercle de rayon. Le tableau les compare ligne par ligne : distance au repère, puis pour chaque catégorie (écoles, crèches, bus tram train, commerces, santé) le nombre de points dans le rayon et le plus proche, avec sa distance, son temps de marche et son nom. La meilleure valeur de chaque ligne est surlignée. Cocher ou décocher une catégorie, ou changer le rayon, recalcule tout sans retaper les adresses.

Les adresses et le repère sont conservés dans le `localStorage` du visiteur (`luxguide.carte.v1`) et **ne quittent jamais son navigateur** : aucun serveur du guide ne les reçoit, rien n'est versionné. La page le dit explicitement. L'exemple de démonstration n'utilise que des communes et quartiers publics (Kirchberg comme repère, Belair, Esch-sur-Alzette, Mersch), jamais une adresse personnelle.

Côté technique : géocodage par Nominatim (limité au Luxembourg, avec récupération de la commune), points d'intérêt par Overpass, Leaflet chargé à la demande depuis `assets/leaflet/`, comme les polices depuis `assets/polices/`. Les appels sont **enchaînés et non parallèles**, les deux services refusant les rafales, et une requête Overpass en échec est retentée une fois (le 504 y est fréquent). Distances à vol d'oiseau par la formule de haversine, temps de marche à 4,5 km/h : la page dit que ce sont des ordres de grandeur et renvoie à mobiliteit.lu pour les temps de trajet réels.

C'est le seul onglet qui exige le réseau, et il faut le servir en HTTP : ouvert par double-clic en `file://`, le navigateur bloque les appels aux deux services (origine nulle) et les colonnes restent vides. La page le signale.

---

## Les cent communes

L'onglet le plus dense du guide, construit par `cartes/build_cartes.py` dans
`cartes/communes_kb.js`. La règle du script est simple : **une source téléchargée est une
source publiée**. Tout ce qu'un flux porte et qui a un sens pour quelqu'un qui s'installe
est repris, plutôt qu'un exemple choisi.

Ce que la base contient aujourd'hui :

1. **Quarante-huit indicateurs** par commune, rangés en dix familles : louer, acheter,
   salaires, écarts de salaire, population, qui arrive qui part, nationalités, emploi,
   écoles, ménages et logements. Les familles sont décrites par le script et non par
   l'interface : ajouter un indicateur au script suffit pour qu'il apparaisse.
2. **Douze séries annuelles**, jusqu'à 1821 pour la population et la densité, 1987 pour
   les naissances et les décès, 1990 pour les arrivées et les départs. Un curseur déroule
   les années sous la carte, et un bouton les fait défiler. L'échelle de couleurs est
   calculée **une fois sur toute la période** : recalculée à chaque pas, elle ferait
   changer les couleurs de sens pendant la lecture, et une commune deviendrait foncée en
   perdant des habitants parce que les autres en perdent davantage.
3. **Cent quatre-vingt-neuf nationalités** par commune, registre national, dernier
   trimestre publié. Une nationalité seule se lit en part ou en nombre. Jusqu'à six
   nationalités se comparent sur une seule carte : la couleur nomme la plus présente dans
   la commune, la densité de la couleur dit ce qu'elles pèsent ensemble.
4. **Trois vues, trois registres**, choisies sur une rangée à part du territoire. « Une
   carte » : un indicateur peint, et une commune cliquée montre sa valeur, son rang, sa
   position et sa courbe sur cet indicateur, une commune à la fois, le clic remplace.
   « Deux cartes côte à côte », même cadrage et même survol, chacune son indicateur : ce
   qui change d'une carte à l'autre vient de l'indicateur et non du dessin. « Comparer des
   communes » : la carte ne mesure plus rien, elle sert à choisir, chaque commune retenue
   prend une couleur, la colonne de droite devient une liste alphabétique avec recherche,
   et le tableau complet se lit dessous, sur le modèle du comparateur de territoires de
   l'INSEE, une colonne par commune, les indicateurs en lignes par famille, valeur, rang,
   courbe, meilleure valeur marquée. Avant, ce tableau s'ouvrait dès le premier clic alors
   qu'on venait de choisir un seul indicateur, et les deux registres se mélangeaient.
5. **Le territoire est une seule rangée de choix homogènes** : les cent communes, la
   capitale par quartier, et la zone frontalière d'un voisin. Le pays voisin se choisit sur
   une rangée à lui, qui n'apparaît qu'une fois la frontière franchie, comme la rangée des
   régions juste en dessous : une liste déroulante a longtemps tenu ce rôle, mais elle ne
   montrait pas ses choix et détonnait au milieu des puces. Les trois vues valent pour
   chaque territoire : les 24 quartiers de la capitale se comparent donc côte à côte comme
   les communes, sur seize indicateurs. Comme personne ne pense à changer de territoire pour cela, la vue
   « comparer » le dit en une ligne sous le panier. Les pays étaient d'abord sur
   une rangée séparée, et « comparer deux cartes » se trouvait parmi les territoires, ce
   qui n'est pas le même registre. Le voisin se choisit dans une liste déroulante, un
   pays à la fois : on n'en regarde jamais qu'un, et trois boutons de pays faisaient lire
   la rangée comme une liste de pays plutôt que comme le choix d'un territoire.
6. **Le choix d'un indicateur passe par sa famille** : une rangée de dix familles, puis
   les indicateurs de la famille ouverte. Quarante-huit boutons d'un bloc ne se lisaient
   plus. En vue « comparer des communes », il n'y a pas d'indicateur à choisir, le tableau
   les montre tous, et la rangée disparaît.

7. **Des notes, à côté des chiffres**, construites par `cartes/build_ecoles.py` dans
   `cartes/ecoles_kb.js` et affichées sous la fiche d'une commune. Un nombre d'élèves et
   un nombre de classes ne répondent pas à la question que se pose une famille : y a-t-il
   une école ici, un campus, un lycée, une école européenne gratuite. La note donne les
   noms : les 168 écoles fondamentales et leur localité, les 51 lycées avec leur offre
   internationale et un lien vers la source, les 703 crèches et maisons relais avec la part
   conventionnée. Un bloc dépliable répond à la question d'après, « et ailleurs » : les 18
   communes qui ont un lycée, les 8 où le mot campus apparaît, les 6 écoles européennes
   publiques et gratuites. Ce dernier repère s'est d'abord fié au seul nom de l'école, et il
   était faux : Bertrange a le campus Atert, mais le ministère n'y inscrit qu'une « École de
   Bertrange ». Le mot est donc cherché aussi dans les adresses, où il ressort dès qu'une rue
   porte le nom du campus, et la note le présente comme un indice, pas comme un inventaire. Les quartiers de la capitale reçoivent la note de la
   ville entière, ce que la note dit, et les cartes des pays voisins n'en reçoivent aucune.

8. **Les quartiers de la capitale ne se limitent plus au logement.** La Ville publie son
   état de la population en données brutes, une ligne par habitant inscrit, avec l'âge, le
   sexe, la ou les nationalités et le quartier, chaque année depuis 2010. Le script en tire
   dix indicateurs par quartier (habitants, âge médian, part des moins de 15 ans et des
   65 ans et plus, part de femmes, parts de Luxembourgeois, d'étrangers, de ressortissants
   de l'Union et hors Union, nombre de nationalités présentes), le comptage complet des
   nationalités, et seize années de série. Les totaux reconstruits tombent sur ceux que la
   Ville publie : 137 696 habitants, dont 42 020 Luxembourgeois, et Bonnevoie-Sud en tête
   avec 13 428 habitants. Une personne à deux nationalités compte une fois, sous la première
   écrite par la Ville, qui place la luxembourgeoise en tête ; une poignée de codes absents
   de la table de correspondance, environ trois cents personnes, est regroupée plutôt
   qu'oubliée, pour que la somme des parts fasse cent. Côté écran, le rendu ne demande plus
   « sommes-nous sur les communes ? » mais « la donnée existe-t-elle ? » : la famille
   Nationalités, la liste des 189 nationalités, le mode nombre ou part, la comparaison de
   plusieurs nationalités et la barre du temps marchent donc à l'identique sur les deux
   territoires. Le revenu et l'emploi, eux, restent publiés à la commune seulement.

   **Ce qui est au même endroit.** `cartes/build_campus.py` regroupe les établissements
   géocodés par site, même adresse ou moins de cent trente mètres, puis demande à
   OpenStreetMap ce qui se trouve dans les deux cent vingt mètres : écoles, crèches, halls
   sportifs, piscines, terrains, aires de jeux, bibliothèques, maisons de jeunes. La note
   d'une commune montre ces sites, avec leur nom quand une adresse porte le mot campus. Le
   regroupement par rue exige la même localité, sinon « rue de l'École » réunissait deux
   villages. Deux limites, écrites sous les notes : le ministère inscrit une école par
   commune scolaire et non un bâtiment par ligne, et un équipement absent d'OpenStreetMap
   n'apparaît pas. Le campus Atert de Bertrange l'illustre : le ministère n'y connaît qu'une
   « École de Bertrange », et le Centre Atert, son hall sportif et sa piscine
   d'apprentissage ne sont pas encore décrits dans OpenStreetMap.

   Chaque site porte sa surface, calculée sur les contours d'OpenStreetMap et séparée en
   deux : le terrain d'école et d'accueil d'un côté, ce qui sert au sport de l'autre, annoncé
   seulement au-delà de cinq cents mètres carrés, en dessous c'est un panneau de basket. Dans
   la capitale, chaque site est rattaché à son quartier par point dans polygone, sur les
   contours déjà publiés dans `communes_kb.js` : regarder Cessange donne les sites de
   Cessange, pas ceux de Bonnevoie. Un bouton par site pose le plan cadastral du Géoportail,
   allume les points des établissements et centre la carte dessus : c'est là qu'on voit
   qu'un campus occupe un îlot entier avec ses terrains.

   Sources : le ministère de l'Éducation nationale publie les adresses des bâtiments
   scolaires sur data.public.lu, mais par localité et non par commune ; le rattachement
   passe par les adresses géoréférencées du cadastre, ce qui résout 922 adresses sur 923.
   Les fichiers du ministère datent de 2021, dernière version publiée : les écoles ouvertes
   depuis s'ajoutent une à une dans `AJOUTS`, avec leur source, et l'interface affiche ce
   millésime. L'offre internationale n'est pas publiée en données ouvertes, elle est
   recopiée des pages du ministère et de la Maison de l'orientation dans `OFFRE`.

Côté écran, **deux tailles de commande, et deux seulement** : 41 pixels pour ce qui change
ce que montre la carte (le territoire, la vue, la région), 39 pour le reste (la famille et
l'indicateur, la recherche, la liste d'ajout au panier, les puces des communes retenues).
Quatre hauteurs se croisaient auparavant sur le même écran : la règle `select` de
`app/styles.css`, écrite pour les champs du simulateur, imposait 49 pixels à toutes les listes
déroulantes du module, si bien que « Zone frontalière d'un voisin » dépassait de huit pixels les
puces de sa propre rangée. Les listes du module portent maintenant le même chevron dessiné que
les puces, plutôt que la flèche du navigateur à côté d'un chevron dessiné.

Trois garde-fous dans le script, parce qu'une base de données muette se trompe en silence :

1. **Le niveau géographique ne se lit jamais sur le nom.** Le canton de Luxembourg et la
   commune de Luxembourg portent la même étiquette dans les flux du STATEC ; le niveau se
   lit sur la longueur du code, sinon une commune reçoit les chiffres de son canton.
2. **Un indicateur chiffré dans moins de vingt communes n'est pas publié**, et le script
   le dit à l'exécution. Six classes de couleur sur quatre valeurs ne veulent rien dire.
   C'est le cas des loyers de maisons, publiés pour quatre communes seulement.
3. **Chaque identifiant de famille doit exister dans la liste des indicateurs**, vérifié
   par assertion, et les indicateurs sans famille sont signalés : invisibles dans
   l'onglet, ils seraient du travail perdu.

### De l'autre côté de la frontière

Près d'un salarié sur deux du pays habite en France, en Belgique ou en Allemagne. Le guide
était écrit comme si l'on s'installait forcément au Luxembourg : une troisième couche de la
carte répare cela, construite par `cartes/build_frontaliers.py` dans
`cartes/frontaliers_kb.js`. Elle porte les **906 communes situées à moins de 65 kilomètres
de Luxembourg-Ville**, soit 515 françaises, 366 allemandes et 25 belges, de Metz à Trèves
et d'Arlon à Bastogne.

Le problème de fond est la comparabilité, et il commande toute la construction. Aucune
statistique nationale ne se compare d'un pays à l'autre : le revenu médian français est un
niveau de vie par unité de consommation, le belge un revenu imposable par déclaration,
l'allemand un revenu disponible par habitant qui n'existe qu'au Kreis. Les peindre sur la
même échelle de couleurs donnerait une carte fausse. La couche s'en tient donc à deux
registres séparés :

1. **Ce qui est mesuré pareil partout**, commune par commune, et qui seul est cartographié :
   la géométrie et la population du référentiel européen LAU 2021, la superficie, la
   densité, la distance à Luxembourg-Ville et la distance à la frontière.
2. **Ce qui n'est comparable qu'à l'échelle régionale**, donné comme tel dans un panneau
   sous la carte et jamais peint dessus : le revenu disponible par habitant des six régions
   de la Grande Région, en standards de pouvoir d'achat, seule mesure du revenu réellement
   comparable entre les quatre pays, et les indices de niveau des prix par catégorie de
   produit, le Luxembourg ramené à 100.

Ce second tableau répond à une question que tout le monde pose : l'alimentation,
l'habillement et les télécommunications reviennent moins cher chez les trois voisins,
l'énergie, les carburants et le tabac au Luxembourg. La fiche « Habiter en France, en
Belgique ou en Allemagne » traite le reste, c'est-à-dire les conséquences administratives :
imposition du salaire au lieu de travail, taux effectif dans le pays de résidence, et les
deux plafonds de télétravail, l'un fiscal en jours, l'autre social en part du temps, qui
n'ont ni la même valeur ni les mêmes conséquences. Les valeurs chiffrées de ces plafonds ne
sont volontairement pas recopiées : elles changent plus vite que le guide, et la fiche
renvoie aux deux administrations qui les publient.

### Lire une carte d'un pays qu'on ne connaît pas

Une carte thématique pose des aplats de couleur sur un territoire, et si le lecteur ne
reconnaît ni les communes ni les régions, il ne sait pas ce qu'il regarde. Trois choses le
rendent lisible.

Le fond de carte est monté **en sandwich** : un fond clair dessous, les communes au milieu
à 68 % d'opacité, et les **noms de lieux repassent par-dessus** dans un panneau Leaflet
dédié, sans interception de la souris. C'était le défaut : les noms de villes existaient,
mais la couleur les recouvrait.

Chaque commune porte **sa région**, rattachée par la table de correspondance officielle
entre communes et régions NUTS 3, et non par les premiers chiffres du code, qui marchent en
France et moins ailleurs. La région s'affiche sous le nom de la commune, et une rangée de
boutons ramène la carte à une seule d'entre elles : Moselle, Meurthe-et-Moselle, Meuse et
Ardennes côté français, les quatre arrondissements côté belge, l'Eifelkreis Bitburg-Prüm,
Trier-Saarburg, Bernkastel-Wittlich et les Kreise sarrois côté allemand.

Enfin, un indicateur commun aux quatre pays dit **ville, bourg ou campagne** : c'est le
degré d'urbanisation d'Eurostat, calculé sur la densité par carreau d'un kilomètre et non
sur le statut administratif, donc comparable d'un pays à l'autre.

Le fichier européen des limites communales pèse 126 Mo pour les cent mille communes des
vingt-sept pays. Il est lu en flux et jamais chargé d'un bloc, et `frontaliers_kb.js` n'est
téléchargé par le navigateur que si le visiteur passe effectivement de l'autre côté.

Sur les inégalités, la limite est dite plutôt que contournée. Le STATEC ne publie pas de
coefficient de Gini par commune, et il ne se déduit pas de quatre points de la
distribution des salaires : un Gini demande la distribution entière, l'enquête SILC la
donne pour le pays et pas en dessous. La carte garde donc le rapport interdécile des
salaires, qui existe vraiment à la commune, et la courbe du Gini national de 2003 à 2025
est posée à côté, avec ce qui les sépare : revenu disponible après impôts et transferts
d'un côté, salaires avant impôt de l'autre.

## « Poser une question » : une démonstration, pas un chatbot

Depuis le 27 décembre 2026, plus rien à l'écran ne s'appelle « assistant ». Le site publié est
statique : aucun modèle de langue n'y répond, l'outil compare les mots saisis aux questions et aux
fiches et affiche le texte le plus proche. Il le dit en toutes lettres, sur sa page et dans son
premier message : le chatbot n'est pas actif faute de serveur, et les questions posées reçoivent, en
démonstration, la réponse déjà rédigée la plus proche. Sont partis avec le nom : l'attente de « réflexion » simulée, le texte écrit mot à
mot et la relance « Peux-tu détailler ». Les identifiants du code (`#assistant`, `luxguide.chat.v1`)
restent, pour ne casser ni les liens ni les données gardées. Les sections plus anciennes de ce fichier
emploient encore l'ancien nom.

## L'assistant

Deux modes, avec bascule automatique.

**Mode local**, sans réseau. Il pose six questions pour construire un profil (situation familiale, enfants, statut, logement, véhicule, avancement), puis recherche dans la base de connaissances. Un seuil de pertinence l'empêche de répondre à côté : sous ce seuil, il dit qu'il ne sait pas plutôt que de produire une réponse plausible mais fausse. Le profil personnalise aussi le parcours et la liste des fiches.

L'assistant existe sous trois formes qui partagent la même conversation : l'onglet Assistant en pleine page, un **panneau ancré à droite** au-dessus de 1100 px de large, et une bulle flottante en dessous de cette largeur. Les deux premières s'excluent : ouvrir l'onglet Assistant referme le panneau, sinon la conversation s'afficherait deux fois. Le panneau ancré ne recouvre pas le texte, il décale la page (marge sur `body`, `main` se recentre dans la place restante) ; l'état ouvert ou fermé est conservé d'une visite à l'autre, et redescendre sous 1100 px rebascule automatiquement en bulle. On passe du panneau à la pleine page par le bouton `⤢`, et l'inverse depuis l'onglet Assistant, sans rien perdre de l'échange.

Sa **largeur est réglable** : la poignée sur son bord gauche se glisse à la souris ou au doigt, entre 320 px et le plus petit de 680 px ou 55 % de la fenêtre, avec les flèches gauche et droite au clavier quand elle a le focus, et un double-clic pour revenir à 400 px. La largeur choisie est conservée d'une visite à l'autre, et le contenu suit (la marge du corps de page est liée à la même variable CSS).

C'est ce panneau qui rend possible le **guidage** : quand la réponse s'appuie sur une fiche, celle-ci s'ouvre dans la page pendant que la conversation reste visible, et les mots de la question y sont surlignés, la page défilant jusqu'au premier passage trouvé. Le surlignage compare sur une version sans accents mais découpe le texte d'origine, les accents sont donc préservés à l'écran.

Les réponses s'affichent d'un coup : c'est une recherche locale. Quand la question touche aux contrats d'assurance, l'assistant ne répond pas une seconde fois à la place du comparateur : il propose de construire le tableau et lui transmet la question.

**Mode connecté**, si le serveur tourne et qu'un modèle est configuré. La question part avec le profil et les extraits pertinents du guide. La consigne système impose de ne répondre qu'à partir de ce contexte et de ne jamais inventer un chiffre, un délai ou un plafond.

Le point d'extension est unique : `repondre()` dans `app/chat.js`. Changer de fournisseur ne touche à rien d'autre.

---

## Modifier le contenu

Onglet **Administration**. On peut y éditer le titre, la catégorie, le résumé, le corps, les points à retenir, les mots-clés et les sources de chaque fiche, en créer, en supprimer, et ajuster les paramètres du simulateur (taux de cotisation, plafonds, seuils).

Les modifications sont d'abord enregistrées dans le navigateur. Pour les rendre permanentes pour tout le monde :

1. Cliquer sur **Exporter kb.js**.
2. Remplacer `app/kb.js` par le fichier téléchargé.
3. Recharger la page.

Le bouton **Revenir au contenu d'origine** annule les modifications locales.

**Importer un fichier.** Le bouton lit un `kb.js` exporté ou un fichier JSON, sur place, sans rien exécuter : il prend ce qui se trouve entre la première et la dernière accolade et le lit comme du JSON. Le fichier passe ensuite par `validerKB()` (`app/ui.js`), une liste fermée : seuls les champs que portent les fiches du site sont repris, chacun avec sa forme (`fiches` : `id`, `titre`, `cat`, `resume`, `tags`, `corps`, `aRetenir`, `sources`, `verifie`, `tableaux`, `guide` ; `faq` : `q`, `a`, `fiche` ; `timeline` : `phase`, `items` avec `t`, `fiche`, `si`). Le fichier est refusé en entier, avec une phrase qui dit où, s'il pèse plus de deux Mo (il n'est alors pas lu), n'est pas du JSON, contient un champ `__proto__`, `constructor` ou `prototype` à n'importe quelle profondeur, est imbriqué sans fond, ou si un champ n'a pas la forme attendue : un texte là où il faut un texte, une liste là où il faut une liste, un identifiant fait de lettres sans accent, de chiffres et de tirets, deux fiches du même identifiant, une liste `faq` ou `timeline` absente. Dans ce qui est gardé, une balise est désarmée (`<` et `>` remplacés par `‹` et `›`, comme dans Mon dossier : les fiches du site n'en contiennent aucune), une adresse de source qui n'est pas en `http` ou `https` est vidée, un champ inconnu est laissé de côté, et le `guide` d'une fiche n'est jamais repris du fichier : celui que le site publie pour cette fiche est remis à sa place.

Rien n'est écrit avant l'aperçu : fiches ajoutées, modifiées, retirées, nommées, questions et parcours remplacés ou non, nombre de textes désarmés. « Remplacer le contenu par ce fichier » écrit, « Annuler » n'écrit rien. La copie enregistrée dans le navigateur repasse par la même vérification à chaque ouverture de la page ; refusée, le contenu d'origine s'affiche et la copie n'est pas effacée.

Le texte d'une fiche est posé dans la page par `textContent` partout (fiches, parcours, questions, assistant, recherche, Mon dossier, Données publiques). Un seul chemin laissait passer un contenu importé : l'adresse d'une source devenait le `href` d'un lien, dans la fiche, sous une réponse de la FAQ et sous une réponse de l'assistant, et une adresse `javascript:` y restait cliquable. `lienSource()` n'écrit plus un lien que pour `http` ou `https` ; toute autre adresse s'affiche comme un texte.

**Fiches guidées.** Une fiche peut porter un `guide` au lieu d'un corps en paragraphes : des repères
chiffrés, un tri du cas, puis des onglets (étapes numérotées, dossier à cocher, pièces par pays,
coûts, cas particuliers). Elle vit dans `app/fiches/`, le format est décrit en tête de `app/guide.js`,
et elle se modifie dans son fichier, pas dans l'Administration : son corps, que lisent la recherche
et l'assistant, est recalculé depuis le guide à chaque chargement. Première fiche passée au format,
le 3 octobre 2026 : « Immatriculer son véhicule ».

---

## Structure

```
lux_guide/
  index.html            la page du guide, une application a panneaux
  prevoyance/           la rubrique Epargne et retraite, dans sa propre page (son README)
  assets/               photographies sous licence libre, et CREDITS.json
  app/
    entete.js           la barre du site, ses menus et leur comportement, pour toutes les pages
    entete.css          son apparence
    palette.js          la recherche de tout le site, Ctrl+K
    accueil.css         le premier écran de l'accueil
    accueil.js          la carte du pays : dessin, étiquette, recherche d'une commune
    carrousel.js        les six messages du premier écran, chacun avec son aperçu tiré des bases
    carte_accueil.js    ses contours et ses temps de trajet, fabriqués par _outils/carte_accueil.js
    chemins.js          Par où commencer : six situations sur l'accueil, chacune son chemin de quelques étapes
    visuels.js          un dessin par outil, pour les tuiles de l'accueil
    visuels.css         leurs couleurs et la grille des familles
    bareme.js           barème officiel ACD, extrait de la source, et barème 2027 construit sur la loi
    annee.js            le choix des règles, 2026 ou 2027, et la mention à côté des résultats
    kb.js               base de connaissances, fiches et questions
    fiches/             fiches guidées, une par fichier, reprises par kb.js
    guide.js            rendu des fiches guidées : repères, étapes, onglets, dossier à cocher
    guide.css           styles de ces fiches
    communaute.js       astuces de la communauté, autonome, une entrée par fiche
    trouver.js          Trouver ma commune : critères pondérés, classement, carte SVG
    portrait.js         Comprendre une commune : le portrait en phrases, les quartiers de la capitale, la recherche par critères, la comparaison de deux ou trois communes ou quartiers, l'impression
    selection.js        Ma sélection de communes : cinq communes gardées, le bouton « Garder », la barre commune aux outils
    budget.js           Mon budget : du brut au reste à vivre dans une commune, le net du simulateur et le loyer annoncé
    donnees.js          Données publiques : chaque jeu de données du site, son producteur, sa licence, son millésime, l'outil qui s'en sert
    dossier.js          Mon dossier : tout ce qui est saisi, résumé sur une page, à télécharger dans un fichier, à reprendre depuis ce fichier, à imprimer
    risques.js          cartes officielles (crues, bruit, projets) sur la carte des logements
    animation.js        la rue animée ou calme : commerces, bars, arrêts et rang de la rue autour d'une adresse, par OpenStreetMap, et le poste de comptage de trafic voisin
    simulateur.js       calcul du net et de la capacité d'emprunt
    emprunt_champs.js   ses champs : une liste courte devient une rangée de boutons, un petit nombre un compteur
    emprunt_etapes.js   le parcours en étapes de la capacité d'emprunt : frise, boutons, résumés
    emprunt_bilan.js    son panneau de résultat : le prix, ce qu'il coûte, qui le paie, la mensualité
    emprunt_aides.js    ses aides de l'État : une ligne de résumé par aide (montant, plafond de revenu, où la demander), le détail dessous
    simulateur.css      la tête du panneau Simulateur et ce parcours
    chat.js             profil, recherche, appel au modèle
    ui.js               rendu des panneaux, comparateur, carte, widget, administration
    styles.css          thème clair et sombre, mise en page du guide
  immatriculation/      le dossier d'immatriculation et l'acte de vente, à imprimer
  comparateur/
    contrats_kb.js      verdicts par sinistre, généré depuis le dépôt rag
    mrh_kb.js           matrice de couverture, constats, situations, généré aussi
    offres_kb.js        comparaisons de démonstration (auto, télécom, électricité)
  server/
    server.js           serveur statique et relais vers le modèle
  publier.py            recopie la version commitée vers le site public
  test_entete.py        la même barre, et le même comportement, sur le guide et la rubrique
```

---

## Fiabilité du contenu

Chaque fiche porte ses sources officielles, consultables en un clic. Les 30 liens sources ont été testés un par un et répondent tous. Les informations ont été vérifiées en août 2026 auprès des administrations luxembourgeoises : Guichet.lu, ACD, CCSS, CNS, IGSS, ministère du Logement, Caisse pour l'avenir des enfants, ITM, ADEM, ILR, SNCA.

La réglementation évolue, en particulier les barèmes, les plafonds et les taux de cotisation. Avant toute démarche engageante, la source citée fait foi, pas cette application.

---

## Paramètres de calcul

Les valeurs du jeu de 2026 suivent les paramètres sociaux publiés par l'IGSS, applicables au 1er juin 2026 (indice 992,24). Celles de 2027 sont dans la section « Un jeu de règles par année ».

1. Salaire social minimum non qualifié : 2 771,33 € par mois, soit 33 255,96 € par an.
2. Maximum cotisable : 13 856,63 € par mois, soit cinq fois le salaire social minimum.
3. Abattement pour la contribution dépendance : 692,83 € par mois.
4. Cotisations salariales : pension 8,50 % depuis le 1er janvier 2026 (loi du 18 décembre 2025 portant réforme des pensions), maladie 3,05 %, soit 11,55 %, plus 1,40 % de dépendance.

Ces paramètres sont modifiables dans l'onglet Administration, sans toucher au code, année par année : la clé `luxguide.params.v1` range les valeurs changées sous leur année. Un ancien enregistrement, à plat, s'applique à 2026.

## L'accueil : un premier écran, puis les outils dessinés

Le premier écran ne montre plus de photo. À gauche le titre, la recherche et quelques mots à toucher ; à droite la carte du pays, cent communes colorées selon leur temps de trajet vers la capitale en transport public, chacune menant à sa page `communes/`. La carte est dessinée par `app/accueil.js` depuis `app/carte_accueil.js` (25 Ko, fabriqué par `_outils/carte_accueil.js`), sans charger la base des communes. Elle ne prend aucun arrêt de tabulation : deux liens dessous mènent à la liste et à « Trouver ma commune ».

« Économies et avantages fiscaux » s'ouvre sur « À quoi ai-je droit » (`app/droits.js`) : cinq questions, et les avantages de `app/avantages.js` qui peuvent concerner le lecteur, rangés par ce qu'il y a à faire, chacun avec la condition à vérifier. Un avantage ajouté au catalogue doit recevoir sa règle dans `REGLES`.

**Lettres prêtes** (`lettres/`, `app/lettres.js`) : douze modèles, un formulaire, un délai calculé, une source. `_outils/pages.js` écrit les modèles à trous dans la page, le script les remplit dans le navigateur. Rien n'est envoyé ni gardé.

**Ce qui change** (`actualites/`) : les annonces officielles résumées, triées avec `_outils/actualites.js`. **Frontaliers** (`frontaliers/`) : le texte vit dans `_outils/frontaliers.js`, le choix du pays et le calcul du télétravail dans `app/frontaliers.js`.

Toutes les pages officielles citées sont dans un registre (`sources/`, page publique `sources/index.html`). `node _outils/sources.js` les ouvre une par une, dit lesquelles ont changé et quelles fiches en dépendent, et garde l'historique. La marche à suivre est dans `_outils/LISEZ-MOI.md`.

Dix fiches existent en anglais dans `en/`, avec leur propre barre ; « EN », en haut de chaque page, y mène. Le français fait foi : `_outils/pages.js` refuse de passer quand une fiche traduite a changé sans que l'anglais suive.

Tout le premier écran est un carrousel de six messages (`app/carrousel.js`) : le guide, se loger, travailler, économiser, s'installer, questions. Le titre, le texte, le bouton et l'aperçu changent ensemble, seule la recherche reste en place. Chaque aperçu lit la base de l'outil qu'il annonce, aucun chiffre n'y est recopié. Le défilement attend sous la souris et au focus, un choix, un balayage ou une recherche l'arrête, un bouton aussi, et rien ne bouge pour qui a demandé moins d'animations.

La barre de recherche de l'accueil propose aussi les communes, celles de l'autre côté de la frontière et les outils, sous la saisie, à la place des questions d'exemple. Elle les demande à la recherche universelle (`window.PALETTE.lieux`), avec le même classement que Ctrl+K ; les bases ne se chargent qu'à la première saisie. Entrée ouvre la commune quand son nom est tapé en entier, et pose la question à l'assistant dans tous les autres cas.

Les tuiles des outils portaient les photos de catégorie : neuf photos pour douze outils, le même sapin deux fois dans une rangée, une cascade pour l'épargne. Aucune ne disait ce que fait l'outil. Chaque outil a maintenant son dessin, une miniature de ce qu'il affiche (`app/visuels.js`, `app/visuels.css`), coloré par les variables du thème pour suivre le clair et le sombre. Le contour du pays vient de `lignes/lu_polygon.json`, simplifié et figé dans le fichier. La grille ne laisse plus de tuile seule sur une ligne, et « Où jouer avec les enfants », absent de l'accueil, a sa tuile. Son compte de lieux est écrit en dur dans `rendreSections` : à mettre à jour avec `app/jeux.js`.

Dans chaque famille, un outil est montré en grand et les autres en liste. Les photos restent dans le bandeau d'une fiche ouverte.

## Par où commencer

L'accueil présentait quatorze outils d'un coup, et qui arrive ne sait pas lequel ouvrir. Entre le premier écran et les tuiles, `app/chemins.js` pose cinq phrases dans la voix du lecteur : « J'arrive dans les prochaines semaines », « Je cherche où habiter », « Je veux savoir ce qu'il me restera à la fin du mois », « Je vis ici et je veux payer moins », « Je travaille ici et j'habite de l'autre côté ». En choisir une déplie sur place un chemin de quatre ou cinq étapes, dans l'ordre : un titre qui commence par un verbe, une phrase sur ce que l'on obtient, et le bouton qui ouvre l'outil ou la fiche.

Rien n'est inventé. Une étape renvoie à un panneau ou à une fiche qui existe, et le nom affiché est lu dans le menu (`window.Entete.familles`) ou dans la base (`window.KB.fiches`) : une cible retirée du site retire l'étape au lieu de laisser un lien mort. Les phrases ne portent aucun chiffre. Pour ajouter ou réordonner une étape, modifier `SITUATIONS` en tête du fichier.

Le choix et les étapes déjà ouvertes se gardent dans ce navigateur, sous `luxguide.chemin.v1`, que « Mes données » liste et efface. La coche se pose au clic sur le bouton, et vaut pour la cible : « Mon budget » ouvert depuis un chemin est coché dans l'autre. Un chemin entièrement ouvert se replie en une ligne au retour sur l'accueil, avec de quoi le rouvrir ou changer de situation. `#accueil/chemin/2` ouvre directement le deuxième chemin.

Le module est un script ordinaire, placé avant `app/ui.js` et hors du chargeur différé des onglets : le bloc est le deuxième écran de l'accueil, il doit être là au premier affichage. Les largeurs se règlent sur celle du bloc (requêtes de conteneur) et non sur celle de la fenêtre, parce que l'assistant ouvert en panneau rétrécit la page : cinq cartes sur une ligne, puis deux par deux avec la dernière couchée sur sa rangée, puis empilées ; le chemin à l'horizontale, puis à la verticale.

## L'image de partage et l'icône

Un lien vers le site n'affichait qu'une adresse nue. Chaque page a maintenant sa description, son adresse canonique, ses balises Open Graph et une image de 1200 sur 630 (`assets/partage*.jpg`), ainsi qu'une icône (`assets/favicon.svg` et ses deux PNG). Les images sont composées hors du dépôt à partir de `hero.jpg` ; les chiffres qu'elles portent (48 fiches, 1 006 communes) sont à refaire si le site change.

**À régler :** `hero.jpg` et `logement.jpg` ne figurent pas dans `assets/CREDITS.json`. Leur auteur et leur page d'origine n'ont pas pu être retrouvés ; tant qu'ils manquent, ces deux photos sont publiées sans l'attribution que leur licence exige probablement, et `hero.jpg` sert de fond aux images de partage.

## Une recherche pour tout le site

Ctrl+K (Cmd+K sur Mac), la touche « / » hors d'un champ, ou la loupe de la barre : une seule recherche atteint les outils, les fiches, les questions, les cent communes et les avantages, et propose l'assistant en dernière ligne. Elle ignore les accents, exige tous les mots, tolère un pluriel ou une lettre finale manquante, et classe un titre avant un corps de texte. Elle rattrape une faute de frappe : une lettre manquante, en trop, changée, ou deux lettres voisines inversées (« loyr », « comune », « impto »). La correction ne se cherche que si le mot tapé ne commence aucun mot du site, dans le vocabulaire du site lui-même, pour un mot visé de cinq lettres au moins et dont la première lettre est juste. Un mot corrigé ne compte que dans un titre, un résumé ou un mot-clé, et passe après tout mot trouvé tel quel ; il n'est cherché dans les corps de texte que si la liste resterait vide. Le terme raccourci d'une lettre (« fiscale » trouve « fiscal ») ne vaut plus que pour un mot de sa taille : « impot » rencontrait et coloriait « imposé ». Les outils sont lus dans le menu (`window.Entete.familles`) : un outil ajouté au menu y apparaît seul.

Le nom exact d'une commune fait passer son groupe devant tout le reste. « Impôt » trouve aussi « imposé », « imposable » et « imposition », par une courte liste de mots entiers (`PARENTS`), dans les titres, résumés et mots-clés seulement. Les 906 communes frontalières y sont, mais leur base (410 Ko, 120 compressés) n'est demandée que si un mot de quatre lettres au moins n'existe nulle part sur le site, ou s'il nomme un lieu cité par la fiche du frontalier (Thionville, Metz, Arlon, Trèves). Un résultat ouvre la carte chiffrée sur le pays, puis sur la commune, par les boutons de la carte elle-même.

Le module est `app/palette.js`. Sur `prevoyance/` et `immatriculation/`, il charge la base à la première ouverture ; si le chargement échoue, il se limite aux outils et renvoie la recherche au guide par `#chercher/<mots>`. Les versions des fichiers qu'il charge sont écrites en dur dans `palette.js` : à suivre quand on change celles de `kb.js`, `avantages.js`, `communes_kb.js` ou `frontaliers_kb.js`. Les cinq derniers résultats ouverts restent dans le navigateur (`luxguide.palette.v1`).

## Relu en visiteur, d'un outil à l'autre

Trois parcours suivis au clic, sur téléphone et sur écran large (ticket 024), ont laissé quelques règles :

1. **Le champ de l'accueil dit qu'il a trouvé.** Ses résultats s'écrivent sous la photo, hors de l'écran : une ligne sous le champ (`#q-accueil-etat`, écrite par `ui.js`) donne le nombre de fiches et de questions et y descend.
2. **Une fiche, une entrée d'historique.** Tout ce qui ouvre une fiche appelle `ouvrir("fiches", true)` puis `montrerFiche(id)` : sans le second argument, « #fiches » s'ajoutait avant « #fiche/x » et le bouton retour ramenait à la liste.
3. **Le simulateur et « Mon budget » partent du même cas** : classe 1, « Payé sur » 12 mois. Deux classes de départ différentes donnaient deux nets pour le même brut. Le simulateur renvoie à « Mon budget » sous son résultat.
4. **Un chiffre porte son unité là où il s'affiche** : « élèves par classe » et « €/m² à l'achat » dans les pastilles de « Trouver ma commune », l'indicateur et son unité sous le titre du classement de la carte chiffrée.
5. **« Canton d'Esch-sur-Alzette »** : l'élision est faite partout où un canton s'écrit, pas seulement dans le portrait.

Ce qui reste est en tickets : l'historique et la position au retour (025), le sens du rang entre le portrait et la carte chiffrée (026). Traités depuis : un second lieu de travail (027), le frontalier (028), les saisies entre le simulateur et « Mon budget » (029).

## Accessibilité : clavier et lecteur d'écran

**Ce qui a été mesuré, et avec quoi.** Chromium piloté par Playwright, le 23-12-2026. Trois scripts :

- les règles automatiques d'axe-core (version 4.14, règles WCAG 2.1 niveaux A et AA) sur 27 états : les 21 panneaux et vues du guide, une ligne dépliée de « Trouver ma commune », la recherche ouverte, l'assistant ouvert, un menu ouvert, et les deux pages `prevoyance/` et `immatriculation/`. Chaque état à 1280 et 390 px, en thème clair et sombre, soit 108 passages ;
- un parcours à la tabulation de chaque panneau, dans les deux thèmes : ordre des arrêts, blocs cliquables hors tabulation, anneau de focus calculé sur chaque élément focalisable, niveaux de titre, tableaux sans en-tête, champs sans étiquette, repères de page ;
- 43 scénarios de focus : menus, recherche, assistant, ouverture et fermeture d'une fiche, tuile de l'accueil, et l'activation au clavier de 75 boutons (un par famille et par panneau) pour vérifier que le focus ne tombe pas sur `<body>`.

Le texte posé sur la photo de l'accueil, qu'axe ne sait pas juger, a été mesuré à part : pixel le plus défavorable derrière chaque bloc de texte, sur une capture sans le texte.

| | Avant | Après |
|---|---|---|
| Violations axe critiques, 108 passages | 6 | 0 |
| Violations axe sérieuses, 108 passages | 290 | 0 |
| Blocs cliquables hors tabulation, par thème | 128 (14 tuiles, 4 cartes du comparateur, 100 lignes du classement, 10 lignes des aires de jeux) | 0 |
| Sauts de niveau de titre, par thème | 5 panneaux | 0 |
| Tableaux de données sans aucun en-tête | 2 | 0 |
| Scénarios de focus en échec | 14 sur 37 | 0 sur 43 |
| Textes sous le seuil de contraste sur la photo d'accueil | non mesuré | 0 sur 64 |

Les 290 violations sérieuses étaient : 164 noms accessibles qui ne contenaient pas le texte affiché (la marque, le bouton de recherche, sur toutes les pages), 122 contrastes insuffisants (les quatre teintes d'« Économies et avantages fiscaux » en thème sombre, entre 2,2:1 et 3,5:1 ; la case inactive de « Trouver ma commune » ; les crédits des cartes) et 4 zones défilantes sans élément focalisable. Les 6 critiques : la poignée de largeur de l'assistant, séparateur réglable sans valeur.

**Ce qui a été corrigé.**

- Un lien « Aller au contenu », premier arrêt de la tabulation sur toutes les pages (`app/entete.js`, `app/entete.css`).
- Les tuiles de l'accueil, les cartes du comparateur, les lignes du classement des communes et celles des aires de jeux entrent dans la tabulation et répondent à Entrée et à Espace.
- Le focus ne se perd plus : après un changement de panneau par un menu ou une tuile, il va au titre du panneau ; à l'ouverture d'une fiche, au titre de la fiche ; au retour, à la carte d'où l'on venait ; quand une vue se redessine sous un bouton, au bouton équivalent (`initRattrapageFocus` dans `app/ui.js`). Échap referme l'assistant, et le focus revient à sa bulle.
- Le champ de recherche de l'accueil, blanc sur la photo, n'avait aucun signe de focus : il a un anneau blanc. Partout ailleurs l'anneau est celui de `:focus-visible` dans `app/styles.css`, à la couleur d'accent du thème.
- Les résultats qui changent sont annoncés par une seule zone discrète, `window.annoncer` dans `app/entete.js` : elle attend la fin de la frappe et ne dit qu'un compte ou un chiffre (fiches trouvées, questions, communes classées, communes qui correspondent, net mensuel, prix d'achat possible, reste à vivre), puis la réponse de l'assistant une fois écrite. Les deux blocs de résultat qui étaient relus en entier à chaque frappe (budget, capacité d'emprunt) ne sont plus des zones vivantes.
- Les niveaux de titre du panneau affiché ne sautent plus (`aria-level` posé par `reprendreStructure` dans `app/ui.js`, sans toucher aux balises ni au style), et chaque en-tête de tableau porte son `scope`.
- Neuf panneaux étaient nommés par un identifiant qui n'existait plus : ils portent leur nom. Les champs de recherche et de l'assistant ont une étiquette, les repères de carte un nom.
- `prefers-reduced-motion` vaut pour tout le site, feuilles des modules comprises (`app/entete.css`).

**Ce qui reste.**

- Les formes des cartes dessinées de « Trouver ma commune » et de « Comprendre une commune » ne se choisissent qu'à la souris. Tout ce qu'elles ouvrent s'atteint aussi par la liste ou par le champ de commune.
- Les cartes Leaflet se parcourent avec le clavier de Leaflet (flèches, plus et moins) ; leurs polygones ne sont pas focalisables. Le classement et les listes à côté donnent les mêmes choix.
- Le classement des communes ajoute cent arrêts de tabulation. Le lien d'évitement et la recherche (Ctrl+K) permettent de ne pas les traverser.
- Le site n'a pas de pied de page, donc pas de repère `footer`.

**Ce qui n'a pas été testé.** Aucun lecteur d'écran réel (NVDA, JAWS, VoiceOver, TalkBack) : les annonces et les noms sont vérifiés dans le code et dans l'arbre d'accessibilité de Chromium, pas à l'oreille. Ni Firefox ni Safari. Les règles automatiques ne détectent qu'une partie des obstacles : zéro violation ne veut pas dire conforme. Axe laisse aussi de côté les contrastes qu'il ne sait pas calculer (texte sur image ou dégradé) ; seul l'accueil a été repris à la main. Le zoom à 200 %, la commande vocale et les contenus de l'administration n'ont pas été vérifiés.

Les scripts de mesure ne sont pas dans le dépôt.

## Photographies

Les visuels proviennent de Wikimedia Commons, sous licence Creative Commons. Les auteurs, titres et licences exacts sont listés dans `assets/CREDITS.json`, et rappelés en bas de la page d'accueil. Toute réutilisation doit conserver ces attributions.
