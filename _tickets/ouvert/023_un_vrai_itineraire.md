# Un vrai itinéraire dans « Bus, tram et train »

Type : fonctionnalité.

Constat (relevé au ticket 021) : la recherche de l'onglet ne trouve que les trajets directs et ne tient pas compte de l'heure. Un trajet avec une correspondance, le cas le plus courant, n'est pas proposé.

À faire : une recherche d'itinéraire avec correspondances et heure de départ ou d'arrivée, sur les horaires du site, avec le même calcul que `_outils/trajets.js` ; chaque étape dite en clair (marcher, monter à tel arrêt à telle heure, ligne, descendre, attendre) ; plusieurs propositions ; les limites dites (un seul jour d'horaires, pas de temps réel).
