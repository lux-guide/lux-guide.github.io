# Le simulateur et « Mon budget » se passent les saisies

Type : fonctionnalité.

Constat (relevé au ticket 024) : le chemin « Je veux savoir ce qu'il me restera » envoie au simulateur, puis à « Mon budget ». Le visiteur tape son brut dans le premier et retrouve le second vide. Le simulateur demande un brut annuel, « Mon budget » un brut mensuel : il faut diviser de tête, et choisir de nouveau la classe et le nombre de mois. Dans l'autre sens, « Détail du calcul du net » écrit bien les montants du budget dans le simulateur.

Corrigé au ticket 024 : la classe de départ est la même dans les deux outils (classe 1), l'étiquette aussi (« Payé sur »), et le simulateur propose « Mon budget » sous son résultat.

À faire : quand « Mon budget » n'a encore aucun salaire et que le simulateur a une saisie du visiteur (et non sa valeur d'origine), proposer de la reprendre, en une ligne et un bouton, sans l'écrire d'office ; dire sur chaque champ si le montant est annuel ou mensuel et afficher l'autre en clair à côté. Décider aussi si le titre du panneau (« Simulateurs ») et l'entrée du menu (« Simulateur ») doivent porter le même nom, et si « Cotisations sociales (11,6 %) » dans le détail doit s'écrire « 11,55 % » comme sur l'accueil.

## 24-12-2026 : traité

- « Mon budget » sans salaire propose, en une ligne et un bouton, le brut tapé dans le simulateur : ramené au mois, avec le conjoint, la classe, le nombre de mois et le crédit monoparental. Rien n'est écrit sans le clic, et rien n'est proposé tant que le simulateur porte sa valeur d'origine. Si le régime des impatriés est coché, la ligne prévient que ce budget ne le compte pas.
- Chaque champ de brut donne l'autre lecture : « Par an. Soit 3 750 € par mois, sur 12 mois » dans le simulateur, l'inverse dans « Mon budget ».
- Un seul nom, « Simulateur », au menu et en titre du panneau.
- « Cotisations sociales (11,55 %, plafonnées) » dans le détail, comme sur l'accueil.

Vérifié : quatre salaires, en 2026 et en 2027, donnent le même net au simulateur, dans « Mon budget » et dans « Mon dossier ». Le moteur de calcul n'a pas changé.

Limite : un visiteur dont le vrai brut est exactement 80 000 €, la valeur d'origine, ne reçoit pas la proposition.
