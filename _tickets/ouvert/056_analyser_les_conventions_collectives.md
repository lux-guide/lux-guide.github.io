# 056. Analyser les conventions collectives

Type : contenu. Demandé par l'utilisateur le 28-12-2026.

**Fait** : `lois/conventions.html` résume treize conventions obligatoires pour tout un secteur (congé, prime de fin d'année, un point utile). Contenu : `_outils/conventions.js`.

**Méthode**, à refaire quand un règlement change :

1. Lister les règlements au point SPARQL de `data.legilux.public.lu` : titre contenant « obligation générale », depuis 2015. Un avenant ne reprend souvent que ce qui change.
2. La convention est l'annexe. Le Html la donne parfois en entier (nettoyage, garages, autobus, restauration, gardiennage) ; sinon elle est dans le Pdf, souvent scanné (banque, bâtiment, transport, pharmacies, soins, escale). `tesseract.js` avec le français lit bien ces pages, à relire à l'œil pour chaque chiffre.

**Cherché dans les treize textes, à la reconnaissance de texte pour les scans** : une assurance santé complémentaire payée par l'employeur. Aucune obligation trouvée. Ce qui s'en approche : une chambre à un lit pour le personnel des hôpitaux dans leur établissement (article 23.2), une assurance décès et invalidité en cas d'agression dans les banques (article 12) et les assurances, et une invitation à discuter d'une pension complémentaire dans les assurances (article 7ter).

**À faire** :

- Lire les huit textes de la liste « Les autres conventions trouvées ». Les électriciens et installateurs sanitaires n'ont qu'un avenant récent : retrouver le texte de base.
- Ajouter ce qui aide à comparer deux emplois : majorations, préavis, salaires de départ.
- Quatre textes finissent le 31-12-2026 (assurances, autobus, banques, transports) et celui du bâtiment le 31-12-2025 : chercher la suite au Journal officiel.
- Les conventions d'une seule entreprise ne sont pas au Journal officiel. Elles sont déposées à l'Inspection du travail et des mines : voir si une liste est publique.
