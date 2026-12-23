# La recherche pardonne une faute de frappe

Type : amélioration. Recherche Ctrl+K.

Constat : « loyr » ne trouve rien. À faire : tolérer une lettre manquante, en trop ou inversée dans un mot de cinq lettres ou plus, sans remonter de résultats sans rapport, et sans surligner le mauvais mot.

## 23-12-2026 : traité

Fait, dans `app/palette.js` :
1. Une faute de frappe est rattrapée : une lettre manquante, en trop, changée, ou deux lettres voisines inversées. La correction ne se cherche que si le mot tapé ne commence aucun mot du site ; elle se prend dans le vocabulaire du site, pour un mot visé de cinq lettres au moins, première lettre juste. Le mot tapé peut donc avoir quatre lettres (« loyr » pour « loyer »).
2. Un mot corrigé vaut 0,45, sous l'exact, le début de mot, le singulier et l'accord. Il ne compte que dans un titre, un résumé, un mot-clé ou un intertitre ; les corps de texte ne sont lus que si la liste resterait vide.
3. Le surlignage : le terme raccourci d'une lettre ne vaut plus, à la recherche comme à la couleur, que pour un mot de sa taille à une lettre près. « impot » rencontrait « imposé », « important » et « imposition » par « impo », et les coloriait. Conséquence voulue : « impot » rend 10 fiches au lieu de 20, celles qui parlent d'impôt.

Fichiers : `app/palette.js` (`?v=2` sur les trois pages), `README.md`.

Vérifié, avec Playwright, par `window.PALETTE.chercher` : « loyr » trouve loyer (2 fiches, 2 avantages, 1 outil), « comune » trouve commune, « impto » trouve impôt, « loyrs », « assurnce », « apartement », « inondaton » aussi ; « caution » rend toujours la seule fiche « Signer un bail » ; « xyzzyq » et « bial » ne rendent rien ; « impot » ne colore plus que « impôt ». La recherche corrige aussi sur `prevoyance/` et `immatriculation/`.

Pas fait : une faute sur la première lettre, deux fautes dans le même mot, et les mots de moins de cinq lettres ne sont pas rattrapés, par choix.
