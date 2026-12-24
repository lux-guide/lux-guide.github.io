# Relire le site en visiteur, de bout en bout

Type : qualité.

Constat : une douzaine d'outils ont été ajoutés en deux jours, chacun vérifié seul. Personne n'a parcouru le site comme un visiteur qui passe de l'un à l'autre.

À faire : trois parcours complets sur téléphone et sur écran large (une personne qui arrive seule, un couple avec enfants qui cherche où habiter, un frontalier), en notant chaque accroc : libellé qui ne veut rien dire, chiffre qui change d'un outil à l'autre, lien qui ramène au mauvais endroit, étape en trop, information répétée, écran vide. Corriger ce qui se corrige, ouvrir un ticket pour le reste.

## 24-12-2026 : traité

Trois parcours, chacun à 390 x 844 (tactile) et 1280 x 800, depuis l'accueil, au clic, avec une capture regardée à chaque étape : une personne seule (4 500 € brut, Luxembourg-Ville), un couple avec deux enfants (Kirchberg et Esch), un frontalier qui habite en France. L'onglet « Bus, tram et train » n'a pas été relu (un autre ticket y travaillait). Non vérifié ici, faute d'accès : le géoportail, les fonds OpenStreetMap, l'assistant connecté à un modèle (seul le mode local a répondu), donc « Comparer des logements » au-delà de son ouverture.

Le même cas d'un outil à l'autre (4 500 € brut par mois, 54 000 € par an, classe 1, 12 mois, Luxembourg) : net 3 415 € dans le simulateur, Mon budget et Mon dossier ; loyer moyen annoncé 1 960 € dans Mon budget, Mon dossier et le portrait ; reste à vivre 1 455 € dans Mon budget et Mon dossier. Aucun écart de calcul. Le seul écart venait des valeurs de départ : le simulateur s'ouvrait en classe 2, Mon budget en classe 1, et le même brut donnait 3 793 € ici et 3 415 € là.

| Où | Ce que voit le visiteur | Pourquoi c'est un accroc | Gravité | Suite |
|---|---|---|---|---|
| Accueil, champ de recherche | On tape un mot, rien ne change à l'écran : les résultats s'écrivent sous la photo, hors de l'écran à 390 comme à 1280 | La recherche paraît en panne | forte | corrigé : une ligne sous le champ dit combien de fiches et de questions, et y descend |
| Simulateur et Mon budget | 54 000 € donne 3 793 € dans l'un, 4 500 € par mois donne 3 415 € dans l'autre | Classe 2 au départ ici, classe 1 là | forte | corrigé : classe 1 au départ dans les deux (une saisie déjà enregistrée n'est pas touchée) |
| Fiche ouverte depuis l'accueil, le parcours, les questions, l'assistant | Le bouton retour du navigateur ramène à la liste des fiches | Deux entrées d'historique pour un clic | moyenne | corrigé dans `app/ui.js` (dix appels) |
| Simulateur, salaire net | La page s'arrête sur le net | Pas d'étape suivante | moyenne | corrigé : « Poser le loyer et les dépenses dans Mon budget » |
| Simulateur et Mon budget | « Réparti sur » ici, « Payé sur » là | Deux noms pour le même choix | faible | corrigé : « Payé sur » |
| Trouver ma commune, lignes | « 13,4 élèves », et « 6 928 €/m² » dans une recherche de location | Chiffre sans contexte | moyenne | corrigé : « par classe », « à l'achat » |
| Trouver ma commune, communes qui ressemblent | « Steinsel 2 038 € » | Sans unité | faible | corrigé : « €/mois » |
| Trouver ma commune, Mon budget, carte chiffrée | « Canton de Esch-sur-Alzette », quand le portrait écrit « d'Esch » | Faute, et deux écritures | faible | corrigé dans les trois |
| Carte chiffrée, classement | « 17,1 », « 18,8 » sans intitulé ni unité à côté | Chiffre sans contexte, la légende est plus bas | moyenne | corrigé : l'indicateur et l'unité sous le titre du classement |
| Données publiques | « frontalier » ne trouve rien ; « base construite le 2026-09-20 » | Le thème « Voisins frontaliers » n'était pas cherché ; date à l'anglaise | faible | corrigé |
| Accueil | Un tiret long à la place du nombre de fiches, le temps du chargement | Tiret long | faible | corrigé |
| Comprendre une commune | Retour du navigateur après trois communes : on sort de l'outil ; retour vers un panneau : en haut de page ; « Comparer » et « Les voir sur la carte » arrivent loin du résultat | Historique et position perdus | moyenne | ticket 025 |
| Portrait et carte chiffrée | Leudelange, loyer : « 32e sur 35 » ici, « 4e/35 » là | Deux sens de classement | moyenne | ticket 026 |
| Trouver ma commune | Un seul lieu de travail, une commune | Le couple classe deux fois | moyenne | ticket 027 |
| Recherche, simulateur, fiches | Communes frontalières absentes de la recherche, « frontalier impot » sans la bonne fiche, rien pour le non-résident dans le simulateur, télétravail rangé sous Logement | Le frontalier trouve peu | moyenne | ticket 028 (`app/kb.js` non touché, un autre ticket y travaillait) |
| Simulateur puis Mon budget | Le brut tapé dans l'un n'est pas repris dans l'autre, annuel ici, mensuel là | Étape en trop | moyenne | ticket 029 |
| Menu et panneau | « Simulateur » dans le menu, « Simulateurs » en titre ; « 11,6 % » dans le détail, « 11,55 % » sur l'accueil | Deux écritures | faible | laissé, noté au ticket 029 |
| Toutes les pages, à 390 | La bulle de l'assistant recouvre la fin d'une ligne en bas à droite | Gêne légère, se lève en défilant | faible | laissé : déplacer la bulle est un choix de mise en page |
| Carte chiffrée, à 390 | Le tableau de comparaison défile de côté | Lecture lente | faible | laissé : dix communes en colonnes ne tiennent pas autrement |
| Trouver ma commune et portrait | « Les arrêts qui mènent au travail sans changement » ici, « Ses bus, trams et trains » là, pour le même onglet | Deux libellés | faible | laissé : l'onglet était en cours de réécriture |
| Comparateur (matrice, tableau des adresses) et carte chiffrée (indices de prix des voisins) | Un tiret long dans les cases sans valeur | Tiret long | faible | corrigé : « ? » avec sa légende, « non renseigné », « non calculée », « non publié » |
| `comparateur/contrats_kb.js` | Un tiret long dans un texte de la base | Tiret long | faible | laissé : c'est une donnée, à corriger avec la base |

Vérifié après correction : les étapes corrigées reparcourues et regardées aux deux largeurs ; tous les panneaux s'ouvrent sans erreur de page ; aucun débordement horizontal à 390, 768 et 1280 ; `node --check` sur les cinq fichiers JavaScript modifiés. Aucun calcul ni aucune donnée n'a changé.
