# Outils

Ce dossier commence par un tiret bas : GitHub Pages ne le publie pas. Il contient les scripts
qui fabriquent des données du site, à relancer à la main quand leur source change.

## Mettre en ligne : une fois par jour

Un travail fini et testé va dans la branche `pre-prod`, qui ne met rien en ligne. Une fois par jour, le
matin, tout ce qui attend part ensemble dans `main`, ce qui publie le site.

- `bash _outils/publier.sh garder` : après chaque travail.
- `bash _outils/publier.sh prod "Titre" corps.md` : une fois par jour, après les essais sur l'ensemble.
- `bash _outils/publier.sh urgence "Titre" corps.md` : site cassé, chiffre faux qui peut tromper, ou demande
  de l'utilisateur.

Personne n'envoie directement dans `main`.

## Les deux tableaux dans les autres langues

`_outils/outils_langues.js` ne contient que des mots : les chiffres viennent du simulateur et des données, comme sur les pages
françaises. Quand la réserve du simulateur change (`nonPublie` dans `app/simulateur.js`), `pages.js` s'arrête : relire la phrase
dans chaque langue, puis recopier la nouvelle valeur de `RESERVE`. Si elle devient vide, la phrase disparaît d'elle-même.

## Après toute modification d'une fiche ou d'une version

    node _outils/pages.js

Le même script fabrique `salaire-net/` (à relancer après un changement de barème ou de simulateur) et
`communes/loyers-et-trajets.html` (après un changement de `cartes/communes_kb.js` ou `cartes/trajets_kb.js`).

Portugais, allemand, italien (`pt/`, `de/`, `it/`) : des résumés, dans `_outils/traductions_<langue>.js` ; l'habillage
est dans `_outils/langues.js`. Le script échoue si le français d'un texte traduit change, ou si un chiffre manque à la
traduction. Après avoir relu : `node _outils/pages.js --relu pt arrivee`.
Une fiche qui a des `tableaux` en français les a aussi dans chaque langue, mêmes lignes et mêmes chiffres : sinon la construction échoue.
Les lettres, les échéances, le loyer maximal et la page des frontaliers ont leurs mots à part (`lettres_langues.js`,
`echeances_langues.js`, `loyer_langues.js`, `frontaliers_langues.js`), et leur propre relecture : `--relu-lettres`,
`--relu-echeances`, `--relu-loyer`, `--relu-frontaliers`.

Les jours de paiement de la page des échéances (allocations, pension, Revis) sont dans `_outils/versements.js`, en six langues.
Ils changent une fois par an : en décembre, lire les calendriers de la CAE, de la CNAP et du FNS, puis changer `ANNEE` et `JOURS`.
Les réponses « Quel jour … » de `app/kb.js` et les cinq langues portent les mêmes dates.

Les fiches en anglais (`en/`) viennent de `_outils/traductions_en.js`. Si le français d'une fiche traduite
change, le script échoue et la nomme : relire le français, corriger l'anglais, reporter l'empreinte donnée par
`node _outils/pages.js --empreintes`.

Le guide répond aussi en anglais, portugais, allemand, italien et espagnol : `app/langues.js` reconnaît la langue de la
question et cherche dans `<langue>/guide.json`, fabriqué par `pages.js`. Une fiche traduite a besoin de ses mots
courants dans `_outils/mots_langues.js`, sinon `pages.js` s'arrête.
Après avoir ajouté des questions traduites : `node _outils/signes.js`, puis `node _outils/pages.js`. Il tire des fiches les mots propres à chaque langue, pour que « Kindergeld Grenzgänger » soit lu comme de l'allemand sur l'accueil français.

Une question que les gens disent autrement : ajouter leur phrase dans `_outils/autres_mots.js`, sous la question qui y répond. `node _outils/questions_langues.js` pose de
vraies questions dans chaque langue ; en ajouter une par fiche traduite.

Refait les pages `fiches/*.html` et `communes/*.html`, `sitemap.xml` et `robots.txt` depuis `app/kb.js`. À relancer
quand une fiche ou une question change, et quand le `?v=` de `styles.css`, `entete.css`,
`entete.js` ou `palette.js` monte dans `index.html`. `--verifier` n'écrit rien et échoue si une
page est en retard.

Les pages `communes/*.html` viennent de `_outils/portraits.json`. Quand une base des communes, des
écoles, des lignes, du trafic ou des trajets change, ou le texte de `app/portrait.js`, relever
d'abord les portraits dans le site lui-même (il faut Playwright) :

    python3 -m http.server 8941 &
    node _outils/portraits.js && node _outils/pages.js

Puis la carte de l'accueil, qui lit les mêmes portraits : `node _outils/carte_accueil.js`, et monter
le `?v=` d'`app/carte_accueil.js` dans `index.html`.

## Quand de nouveaux horaires paraissent

Le fichier est publié chaque semaine ou presque sur
<https://data.public.lu/fr/datasets/horaires-et-arrets-des-transport-publics-gtfs/>. Il n'est utile
de reconstruire que si la période de la base est finie, ou si le réseau a changé. Garder le nom
du fichier tel quel (`gtfs-AAAAMMJJ-AAAAMMJJ.zip`) : les pages y lisent la période.

    # 1. Voir les mardis de la période, courses et trains par ligne
    python3 -I _outils/lignes.py chemin/gtfs-AAAAMMJJ-AAAAMMJJ.zip --mardis

    # 2. Construire lignes/lignes_kb.js
    python3 -I _outils/lignes.py chemin/gtfs-AAAAMMJJ-AAAAMMJJ.zip --date AAAA-MM-JJ --vacances AAAA-MM-JJ

    # 3. Recalculer cartes/trajets_kb.js
    node _outils/trajets.js

- `--date` : un mardi scolaire ordinaire, avec le plus de trains sur chaque ligne (une ligne en
  travaux se voit à son compte qui baisse). Base actuelle : `--date 2027-02-02`.
- `--vacances` : un mardi de vacances scolaires, reconnaissable à ses mille courses de moins. Il
  sert à reconnaître et à écarter les lignes réservées aux élèves. Base actuelle :
  `--vacances 2027-02-09`.

Puis, dans le site :

1. monter le `?v=` de `lignes_kb.js` dans `app/lignes.js`, `app/portrait.js` et `app/donnees.js`
   (le même partout, sinon le navigateur charge la base deux fois), celui de `trajets_kb.js` dans
   `app/trajets.js`, et celui de ces quatre scripts dans le chargeur en fin d'`index.html` :
   `grep -rn "lignes_kb.js?v=\|trajets_kb.js?v=" app index.html` ;
2. relire les chiffres du README, sections « Temps de trajet en transport public » et « La base
   des lignes ». Les pages, elles, lisent le jour, la période et les comptes dans la base.

## lignes.py

Écrit `lignes/lignes_kb.js` (`window.LIGNES`) depuis le fichier d'horaires officiel, en quelques
secondes. Python 3, sans dépendance. L'en-tête du script décrit le format et toutes les options.
Il affiche l'écart entre les heures de la base et l'horaire officiel : il ne doit pas dépasser la
tolérance, une minute. Contrôle de reprise : avec `--tolerance 0 --attente 0
--points-non-desservis --date 2026-09-08`, le fichier `gtfs-20260902-20261212.zip` redonne la
première base du site, à la date de construction près.

## trafic.py

Écrit `cartes/trafic_kb.js` (`window.TRAFIC`), les comptages de trafic par poste, à refaire une fois
par an. Télécharger le tableur de l'année sur <https://data.public.lu/fr/datasets/pch-comptage-trafic/>
(150 Mo) et `limadmin.geojson` sur
<https://data.public.lu/fr/datasets/limites-administratives-du-grand-duche-de-luxembourg/>, puis :

    python3 -I _outils/trafic.py donneestrafic-AAAA.xlsx limadmin.geojson

Une à deux minutes. Le script affiche les postes écartés, ceux à couverture partielle et ceux qu'il ne
rattache à aucune commune : les relire, ainsi que les noms nouveaux. Monter ensuite le `?v=` de
`trafic_kb.js` dans `app/portrait.js`, `app/animation.js` et `app/donnees.js` (le même partout), et
celui de ces trois scripts en fin d'`index.html`. L'année affichée est lue dans le fichier.

## trajets.js

Calcule le temps de trajet en transport public entre les cent communes, un matin de semaine,
et écrit `cartes/trajets_kb.js` (`window.TRAJETS`), que lit `app/trajets.js`.

    node _outils/trajets.js

Une minute de calcul, aucune dépendance. Il lit `lignes/lignes_kb.js` et
`cartes/communes_kb.js` : après un changement d'horaires, suivre l'ordre donné plus haut.

Options, pour les contrôles :

- `--sec` : n'écrit rien, affiche le nombre de paires avec et sans trajet ;
- `--trace Mersch Luxembourg` : redit le meilleur trajet étape par étape (ligne, arrêts, heures) ;
- `--json fichier` : écrit aussi la matrice complète, en secondes, avec les arrêts des pôles ;
- `--regle cle=valeur` : change une règle le temps d'un essai, par exemple
  `--sec --regle depart_min=14400` pour voir combien de paires sans trajet en auraient un en
  partant dès 4 h.

Les règles (fenêtre horaire, marche, correspondances) sont en tête du script et recopiées dans
`meta.regles` du fichier produit : la page les lit là, elle ne les réécrit pas. La méthode et
ses limites sont dans le README, section « Temps de trajet en transport public ».

## Les sources : vérifier, savoir quoi relire, garder l'historique

`node _outils/sources.js` ouvre toutes les pages officielles que le site cite (une minute environ) et tient trois
fichiers dans `sources/` : `registre.json` (l'état de chaque page et les fiches qui en dépendent), `historique.jsonl`
(une ligne par événement, jamais effacée) et `A_RELIRE.md` (le travail à faire).

Quand une page a changé :

1. Ouvrir `sources/A_RELIRE.md` : il nomme la page et les fiches, questions ou cartes qui s'en servent.
2. Comparer chaque chiffre et chaque condition, corriger, mettre à jour « page lue le ».
3. Augmenter le `?v=` du fichier corrigé, lancer `node _outils/pages.js`. S'il nomme une traduction, la reprendre aussi.
4. `node _outils/sources.js --lu <morceau de l'adresse>` retire la page de la liste et l'écrit dans l'historique.

`node _outils/sources.js --historique <morceau de l'adresse>` montre tout ce qui est arrivé à une page.
La page publique `sources/index.html` est refaite par `node _outils/pages.js`.

## Les actualités : trier, résumer, publier

    node _outils/actualites.js          # les annonces officielles pas encore triées
    node _outils/actualites.js --lu     # une fois le tri fait

`actualites/nouvelles.json` tient nos résumés : `date`, `theme`, `titre`, `resume` (deux phrases), `change` (ce que ça
change pour le lecteur), `source` (titre et adresse du texte officiel lu), `fiche` si l'une en parle, `etat` pour une loi
(En projet, Voté, Publié), `fin` pour le dernier jour utile, `une` pour l'accueil (trois lignes). `node _outils/pages.js`
écrit ensuite la page, le flux RSS et le bloc de l'accueil.
Une nouvelle marquée `une` se traduit aussi dans `_outils/accueil_langues.js` (titre et résumé, cinq langues) : `pages.js`
signale celles qui manquent et refuse un chiffre oublié.

Le menu a six familles, rangées par besoin. En français, elles sont dans `app/entete.js` (`FAMILLES`) : une page nouvelle y prend une entrée, et la rubrique ouverte se marque seule d'après l'adresse. Dans les autres langues, elles sont dans `_outils/langues.js` (`MENU`, puis `familles` pour les noms) et `app/menu.js` les anime.

Des journaux, on ne donne que le lien : leur texte leur appartient.

## Les offres ponctuelles des banques

`_outils/offres_banques.js` tient les offres limitées : `debut`, `fin`, `lien`, et le texte en six langues. Passer chaque
lundi sur les sites de BIL, Raiffeisen, Spuerkeess et POST, ouvrir la page et le règlement de chaque offre, puis mettre
`vu` au jour du passage. Une offre finie disparaît seule de la fiche, et `pages.js` rappelle de l'enlever du fichier.
Dire ce que l'offre demande et ce qu'elle coûte ensuite, pas seulement le cadeau.

## Les échéances

`app/echeances.js` tient les délais (`REGLES`) : `e` l'événement, `quand` le délai en clair, `d` le calcul, `s` la page
officielle lue. Un délai qui change dans une fiche se change aussi là, et dans `app/lettres.js` s'il concerne une lettre.

## Les questions des gens : l'assistant répond-il juste ?

`node _outils/questions.js` pose à l'assistant une trentaine de questions écrites comme on les
dit, et vérifie la fiche ouverte. Trois d'entre elles n'ont pas de réponse dans le guide :
l'assistant doit alors le dire. À relancer après toute modification de `app/kb.js` ou de
`app/chat.js`, et à compléter dès qu'une question réelle reçoit une réponse à côté.

Une question de la base peut porter un champ `mots` : des synonymes que la recherche lit, et
que personne ne voit.

## Loyers et prix annoncés

`python3 -I _outils/prix_logement.py --verifier` compare la base aux fichiers de l'Observatoire de
l'Habitat (plusieurs parutions par an). S'il y a du neuf : relancer sans `--verifier`, monter la
version de `communes_kb.js`, puis suivre la chaîne du haut : `portraits.js`, `carte_accueil.js`, `pages.js`. À faire avec le passage du jour
sur les sources.

## La page Questions, et la visibilité du site

`questions/index.html` est refaite par `node _outils/pages.js`. Les thèmes, leurs nombres et le choix des questions
sont dans `_outils/forums.js` ; les réponses viennent de `app/kb.js`, par leur titre exact. Changer le titre d'une
question oblige à le changer aussi là : le programme s'arrête et la nomme. La mesure de la visibilité est dans
`_outils/VISIBILITE.md`.

Dans `_outils/forums.js`, `plus` donne les questions repliées d'un thème et `documents` les formulaires, guides et simulateurs officiels. Leurs liens sont suivis par `_outils/sources.js`, comme ceux de la page Travail.

## La page Travail (travail/)

- `node _outils/offres.js` : une fois par jour. Relit les offres européennes à Luxembourg sur EU Careers. Refuse d'écrire si la liste lue est incomplète.
- `python3 -I _outils/emploi.py` : une fois par mois, après la publication de l'ADEM (vers le 20). Refait les nombres par métier. Télécharge 290 Mo dans /tmp : effacer ces fichiers ensuite.
- `_outils/travail.js` : le texte, le calendrier des concours et la liste des employeurs. Relire une fois par semaine la page des concours prévus et celle des concours ouverts d'EPSO. Une ligne dont la date est passée se cache seule.
- Puis `node _outils/pages.js`.

## La page Écoles (ecoles/)

- `python3 _outils/ecoles.py` : une fois par an, quand la grille du ministère pour la rentrée suivante paraît (vers avril). S'arrête si la grille a changé de forme : corriger alors `LIGNES`, `REGIONS` ou `VILLES`.
- Les dates d'inscription sont dans `pageEcoles()` (`_outils/pages.js`) : les relire dans le calendrier du ministère à chaque rentrée.
- Ni avis ni réputation sur une école nommée : des faits publics seulement.

## La page Restaurants (restaurants/)

- `python3 _outils/restaurants.py` : une fois par mois. Réunit la base nationale du tourisme (Luxembourg for Tourism, CC BY) et OpenStreetMap (ODbL) dans `restaurants/restaurants.json`. Refuse d'écrire si une des deux bases est incomplète. Puis `node _outils/pages.js`.
- Un plat ou un critère de plus : une ligne dans `ETIQUETTES` (ce fichier) et les mots des gens dans `PROCHE` ou `CRITERES` (`app/restaurants.js`), sous le même nom.
- Aucun avis n'est copié. Voir le ticket 059.

## Les villages et les quartiers des communes

`_outils/localites.json` dit dans quelle commune est chaque village ou quartier : la recherche de `communes/` et la ligne « Dans la commune » des portraits s'en servent. Il vient du registre national des localités (CC0), qui change peu : le refaire une fois par an, ou après une fusion de communes, comme écrit en tête de `_outils/localites.py`.

## Le graphe du guide

`_outils/graphe.js` dit ce qui va avec quoi : quelle démarche se fait avant, à quoi elle donne droit, ce qu'elle change, où aller si elle se passe mal. Une ligne par lien : `bail > emmenagement : mot-preuve`. Le mot-preuve doit se trouver dans le texte d'une des deux fiches, sinon `pages.js` s'arrête et dit quel lien relire. Une nouvelle fiche doit avoir au moins un lien. Le bloc des fiches, la page `plan/` et `graphe.json` se refont avec `node _outils/pages.js`.

## Les questions rangées par thème

Les fiches qui ont dix-sept questions ou plus les rangent par thème, avec un sommaire : voir
`_outils/groupes.js`. Une nouvelle question se place toute seule d'après ses mots. Si
`node _outils/pages.js` écrit « Sans thème », ajouter un mot au bon thème dans ce fichier. Quand une
autre fiche dépasse dix-sept questions, lui donner aussi ses thèmes, en six langues.
