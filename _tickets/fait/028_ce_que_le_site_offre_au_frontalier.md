# Ce que le site offre au frontalier

Type : contenu et recherche.

Constat (relevé au ticket 024, parcours d'un frontalier qui habite en France) :

- L'accueil annonce « 1 006 communes comparées », et la recherche du site (Ctrl+K) ne connaît que les cent communes du pays : « villerupt » ou « thionville » ne rendent que « Demander à l'assistant ». Les 906 communes frontalières ne s'atteignent que par la carte chiffrée, territoire « Zone frontalière d'un voisin ».
- « frontalier impot » ne rend qu'une fiche, « Perdre son emploi », et pas « Habiter en France, en Belgique ou en Allemagne » : la recherche exige tous les mots, et la fiche écrit « imposé », pas « impôt ».
- Le simulateur de salaire net ne dit pas s'il vaut pour un non-résident, ni ce qui change pour lui (classe d'impôt d'un non-résident marié, télétravail au-delà du seuil). La fiche le dit en partie, le simulateur n'y renvoie pas.
- La fiche et la question sur le télétravail du frontalier sont rangées dans le thème « Logement » (`app/kb.js`) : dans « Questions et réponses », elle apparaît sous l'intitulé Logement.
- Aucune des quatre phrases de « Par où commencer » ne correspond à un frontalier.
- « Esch sur alzette » dans la recherche : la fiche « Immatriculer son véhicule » sort avant la commune elle-même.

À faire : les communes frontalières dans la recherche (vers la carte chiffrée, sur la commune), une phrase sourcée et un renvoi à la fiche dans le simulateur, un thème plus juste pour la fiche, et décider s'il faut une cinquième situation sur l'accueil. Les règles fiscales du non-résident sont à relire à la source avant d'écrire quoi que ce soit.

## 24-12-2026 : traité

- Les 906 communes frontalières sont dans la recherche. Leur base n'est chargée que si la saisie en a besoin. Un résultat ouvre la carte chiffrée sur le bon pays et sur la commune.
- Le nom exact d'une commune passe devant les fiches : « Esch sur alzette » donne Esch-sur-Alzette d'abord.
- « frontalier impot » donne d'abord « Habiter en France, en Belgique ou en Allemagne ».
- La fiche, et avec elle ses questions, passe du thème « Logement » au thème « Travail ».
- Simulateur : ce qui change pour un non-résident, avec la source et le lien vers la fiche.
- La fiche disait que le seuil fiscal de télétravail différait d'un pays à l'autre. C'est faux : 34 jours pour les trois. Corrigé, avec la classe d'impôt d'un couple marié et les conditions de l'assimilation aux résidents. Une question de plus sur la classe d'impôt.
- Cinquième situation dans « Par où commencer » : « Je travaille ici et j'habite de l'autre côté ».

Source ouverte et lue le 24 décembre 2026 : Administration des contributions directes, foire aux questions des non-résidents, page mise à jour le 22 décembre 2026.

Non fait :
- le plafond social de télétravail n'est pas chiffré : la page du Centre commun de la sécurité sociale n'a pas été trouvée ;
- quelques communes frontalières dont le nom existe déjà sur le site (Bertrange, Rédange, Esch en Allemagne, une quinzaine en tout) n'apparaissent que si la base a déjà été chargée par une autre recherche ;
- la barre de l'accueil et celle de l'onglet des fiches gardent leur propre recherche (`app/chat.js`) : elles ne connaissent ni ces communes ni « imposé ».
