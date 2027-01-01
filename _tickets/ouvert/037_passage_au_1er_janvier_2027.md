# Le passage au 1er janvier 2027 : ce qui reste

Type : exactitude.

Tenu par : Lux guide (foyer), 1er janvier 2027.

Fait le 1er janvier 2027, sur les pages officielles du jour : salaire minimum, plafond cotisable,
part du salarié pour les soins de santé (2,925 %, dans le simulateur aussi), allocations, naissance,
congé parental, complément de vie chère (limites, formulaire, adresse), crédits d'impôt, énergie,
comparaison avec la France et la Belgique, trois lois en version 2027, nouvelles de l'accueil. REVIS, RPGH (2 018,22 euros), assurance maladie
volontaire (168,28 euros) et part par jour à l'hôpital (26,79 euros, inchangée), d'après les paramètres sociaux de l'IGSS.

Reste, dès que c'est publié :

- `app/loyer.js` (ANNEE, COEF) : les coefficients de 2027, quand logement.public.lu met sa calculatrice
  à jour (le fichier du 1er janvier s'arrête à 2026).
- `banque`, l'obligation d'État : dates écrites le 1er janvier 2027. Le 14 janvier après 14 heures, ajouter le taux en six langues (réponse, `_outils/offres_banques.js`, nouvelle `housing-bond-2027`). Après le 22 janvier, parler au passé.
- Plafonds de revenu 2027 du logement abordable.
- Barème 2027 de l'ACD : comparer les déductions de `app/bareme.js`.
- Carburants : la taxe réduite finit le 28 février 2027, relire Legilux à cette date.

## Regardé le 1er janvier 2027 par Lux guide (foyer)

- Barème 2027 : **fait**. Le règlement grand-ducal du 18 décembre 2026 (Mémorial A 685, <https://legilux.public.lu/eli/etat/leg/rgd/2026/12/18/a685/jo>) publie en annexe les formules de l'impôt annuel. Comparées par un script aux tables de `app/bareme.js` (`BAREME_2027`) : mêmes taux et mêmes déductions, au centime, pour les classes 1 (23 tranches), 1a (19) et 2 (23). Rien à changer. Non comparé : la majoration pour le fonds pour l'emploi au-delà de 150 000 euros (300 000 en classe 2), que l'annexe écrit « I x 0,09 moins un montant fixe », et les barèmes mensuels de retenue. La page de l'ACD (impotsdirects.public.lu/fr/baremes.html) ne cite pas encore 2027.
- `app/loyer.js` : la calculatrice de logement.public.lu s'arrête toujours à 2026 (page modifiée le 06-11-2026). Aucun règlement sur les coefficients au Journal officiel depuis octobre 2026. Rien à faire encore.
- Plafonds 2027 du logement abordable : page du ministère modifiée le 23-03-2026, rien de neuf.
