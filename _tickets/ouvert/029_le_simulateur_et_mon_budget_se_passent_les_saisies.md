# Le simulateur et « Mon budget » se passent les saisies

Type : fonctionnalité.

Constat (relevé au ticket 024) : le chemin « Je veux savoir ce qu'il me restera » envoie au simulateur, puis à « Mon budget ». Le visiteur tape son brut dans le premier et retrouve le second vide. Le simulateur demande un brut annuel, « Mon budget » un brut mensuel : il faut diviser de tête, et choisir de nouveau la classe et le nombre de mois. Dans l'autre sens, « Détail du calcul du net » écrit bien les montants du budget dans le simulateur.

Corrigé au ticket 024 : la classe de départ est la même dans les deux outils (classe 1), l'étiquette aussi (« Payé sur »), et le simulateur propose « Mon budget » sous son résultat.

À faire : quand « Mon budget » n'a encore aucun salaire et que le simulateur a une saisie du visiteur (et non sa valeur d'origine), proposer de la reprendre, en une ligne et un bouton, sans l'écrire d'office ; dire sur chaque champ si le montant est annuel ou mensuel et afficher l'autre en clair à côté. Décider aussi si le titre du panneau (« Simulateurs ») et l'entrée du menu (« Simulateur ») doivent porter le même nom, et si « Cotisations sociales (11,6 %) » dans le détail doit s'écrire « 11,55 % » comme sur l'accueil.
