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
