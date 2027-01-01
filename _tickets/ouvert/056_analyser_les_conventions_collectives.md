# 056. Analyser les conventions collectives

Type : contenu. Demandé par l'utilisateur le 28-12-2026.

Tenu par : Lux guide (foyer), 1er janvier 2027.

**Fait** : `lois/conventions.html` résume vingt et une conventions obligatoires pour tout un secteur (congé, prime de fin d'année, un point utile). Contenu : `_outils/conventions.js`.

**Méthode**, à refaire quand un règlement change :

1. Lister les règlements au point SPARQL de `data.legilux.public.lu` : titre contenant « obligation générale », depuis 2015. Un avenant ne reprend souvent que ce qui change.
2. La convention est l'annexe. Le Html la donne parfois en entier (nettoyage, garages, autobus, restauration, gardiennage) ; sinon elle est dans le Pdf, souvent scanné (banque, bâtiment, transport, pharmacies, soins, escale). `tesseract.js` avec le français lit bien ces pages, à relire à l'œil pour chaque chiffre.

**Cherché dans les dix-huit textes, à la reconnaissance de texte pour les scans** : une assurance santé complémentaire payée par l'employeur. Aucune obligation trouvée. Ce qui s'en approche : une chambre à un lit pour le personnel des hôpitaux dans leur établissement (article 23.2), une assurance décès et invalidité en cas d'agression dans les banques (article 12) et les assurances, et une invitation à discuter d'une pension complémentaire dans les assurances (article 7ter).

La page range seule dans « La date est passée » une convention dont le champ `fin` est dépassé.

**À faire** :

- Fait le 01-01-2027 : menuisiers, peintres, plafonneurs et façadiers (textes de 2005 à 2008, lus en entier dans le Pdf du Mémorial, qui a une couche de texte : `https://data.legilux.public.lu/filestore/eli/etat/leg/memorial/2007/a82/fr/pdf/eli-etat-leg-memorial-2007-a82-fr-pdf.pdf`, a83, a84). Chacun dit rester en vigueur jusqu'au texte suivant ; la page le dit avec l'article L. 162-10. Aucune complémentaire santé dans ces trois textes.
- Restent quatre métiers, non résumés : électriciens (texte de 1993 en allemand, Mémorial 1993 A 45, avenants 4 à 9 scannés dans A 144 de 2016), sanitaire et chauffage (texte de 1996 en Html, dix avenants dont quatre au moins en Pdf), machines agricoles (texte de 2000 en allemand), toiture (1996, A 35, avenants de 1997 et 2001). Il faut relire toute la suite des avenants avant de donner une prime ou un taux : le texte de base seul tromperait. Sans reconnaissance de texte installée dans cette session, le Pdf de 2016 n'a pas été lu.
- L'avenant de 2015 des plafonneurs (congé collectif d'été) est une image dans le Pdf : pas lu.
- Les majorations de nuit et les salaires de départ de neuf secteurs sont faits. Le préavis a été cherché : les textes reprennent la loi, rien à ajouter. À la prochaine indexation, changer `salaires.indice` dans `_outils/conventions.js`. Aux hôpitaux, la valeur du point peut monter chaque année par un protocole (`POINT_FHL`). Manque la grille de l'escale, de peu d'intérêt.
- Quatre textes finissent le 31-12-2026 (assurances, autobus, banques, transports) et celui du bâtiment le 31-12-2025 : chercher la suite au Journal officiel. Cherché le 28-12-2026 puis le 01-01-2027 : rien de paru pour ces cinq textes (dernier règlement d'obligation générale : 6 juillet 2026, hôpitaux). Revoir fin janvier 2027.
- Les conventions d'une seule entreprise ne sont pas au Journal officiel. Elles sont déposées à l'Inspection du travail et des mines : voir si une liste est publique.
