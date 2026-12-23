# Par où commencer : une entrée guidée sur l'accueil

Type : fonctionnalité. Accueil.

Constat : l'accueil présente quatorze outils d'un coup. Qui arrive ne sait pas lequel ouvrir.

À faire : sous le premier écran, trois ou quatre situations en une phrase (« J'arrive dans les prochaines semaines », « Je cherche où habiter », « Je veux savoir ce qu'il me restera », « Je vis ici et je veux payer moins »). Chacune ouvre un chemin de trois à cinq étapes, dans l'ordre, chaque étape menant à l'outil ou à la fiche qui la traite, avec une phrase sur ce qu'on y obtient. Le choix se retient dans le navigateur ; les étapes déjà ouvertes se marquent. Rien n'est inventé : les étapes renvoient à ce qui existe.

## 23-12-2026 : traité

Fait : un bloc « Par où commencer ? » entre le premier écran et les tuiles de l'accueil. Quatre cartes, une phrase chacune dans la voix du lecteur ; en choisir une déplie sur place un chemin de quatre ou cinq étapes (numéro, titre qui commence par un verbe, une phrase sur ce que l'on obtient, bouton vers l'outil ou la fiche). Les chemins :

1. J'arrive dans les prochaines semaines : Parcours d'installation, fiche « Les huit premiers jours », fiche « Banque et moyens de paiement », Mon budget, Trouver ma commune.
2. Je cherche où habiter : Trouver ma commune, Comprendre une commune, Bus, tram et train, Comparer des logements (avec un second lien vers la fiche « Lire une adresse avant de signer »), fiche « Signer un bail ».
3. Je veux savoir ce qu'il me restera à la fin du mois : Simulateur, fiche « Classes d'impôt », Mon budget, Économies et avantages fiscaux.
4. Je vis ici et je veux payer moins : Économies et avantages fiscaux, fiche « Ce qui réduit votre impôt », fiche « Faire sa déclaration d'impôt », Épargne et retraite (prevoyance/), Comparateur.

Le nom de chaque cible est lu dans le menu (`window.Entete.familles`) ou dans la base des fiches : une cible absente retire l'étape. Aucun chiffre dans les phrases. Le choix et les étapes ouvertes se gardent sous `luxguide.chemin.v1` (listée dans « Mes données ») ; la coche se pose au clic et vaut pour la cible, quel que soit le chemin ; avancement « 2 sur 5 » ; « Changer de situation » ; un chemin entièrement ouvert se replie en une ligne au retour sur l'accueil, avec « Revoir les étapes ». Lien direct `#accueil/chemin/<n>`. L'intro de « Ce que contient le site » est raccourcie à une phrase.

Fichiers : `app/chemins.js` (nouveau), `index.html` (conteneur `#accueil-chemins`, script avant `ui.js`, intro raccourcie, `ui.js?v=53`), `app/ui.js` (ligne de STOCKAGE, route `#accueil/...`), `README.md` (section « Par où commencer », ligne dans la structure).

Vérifié avec Playwright (Chromium, hôtes externes coupés) : les quatre chemins s'ouvrent et le focus va au titre du chemin ; les 19 boutons d'étape arrivent chacun sur un panneau ou une fiche visible et rempli (titre relevé à l'arrivée), le lien secondaire aussi ; coches et « 2 sur 5 » tiennent après rechargement ; repli en une ligne puis réouverture ; parcours au clavier seul (Tab, Entrée, Espace, retour arrière) ; « Mes données » liste la clé ; lien direct ; aucune erreur de page ; aucun débordement horizontal ni cible sous 44 px à 390, 768 et 1280, en clair et en sombre ; quatre colonnes, deux, puis une ; chemin horizontal à 1280, vertical en dessous ; mouvement réduit sans transition ni animation ; `node --check` sur `chemins.js` et `ui.js`. Captures relues à 1280 clair et sombre, 768 et 390.

Pas fait : les deux boutons du premier écran (« Je viens d'arriver », « Trouver ma commune ») restent, ils doublent en partie le bloc. Le chemin ne tient pas compte du profil enregistré dans l'assistant (enfants, frontalier). Choisir une carte ne change pas l'adresse : seul le lien `#accueil/chemin/<n>` saisi ou reçu ouvre un chemin précis. Pas testé avec un vrai lecteur d'écran, ni dans Firefox ou Safari.
