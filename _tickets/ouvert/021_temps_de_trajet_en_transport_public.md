# Le vrai temps de trajet en transport public, à la place du vol d'oiseau

Type : fonctionnalité, données.

Constat : « Trouver ma commune » mesure la proximité du lieu de travail à vol d'oiseau entre centres de communes. Le site a pourtant les horaires officiels (`lignes/lignes_kb.js`) et un calcul de trajet dans l'onglet « Bus, tram et train ».

À faire : calculer une fois, depuis ces horaires, le temps de trajet en transport public entre les cent communes un matin de semaine (arrivée avant 8 h 30), avec le nombre de correspondances et la fréquence ; le ranger dans un fichier chargé à la demande ; s'en servir dans Trouver ma commune (critère et filtre « à moins de X minutes de mon travail »), dans le portrait (« à tant de minutes de Luxembourg, Esch, Kirchberg… »), dans la comparaison et dans la recherche par critères. Dire la méthode et ses limites ; une commune sans trajet trouvé est dite sans trajet, jamais estimée.
