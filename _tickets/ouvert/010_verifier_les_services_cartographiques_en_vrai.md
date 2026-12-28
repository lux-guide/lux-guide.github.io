# Vérifier les services cartographiques en vrai

Type : vérification, à faire depuis un poste qui joint Internet.

Les couches du Géoportail (crues, bruit, pluies fortes, projets, patrimoine, parcelle) et la lecture d'OpenStreetMap ont été testées avec des réponses simulées : les services ne sont pas joignables depuis la session qui les a branchés. À vérifier dans un navigateur : chaque couche s'affiche, le clic lit une valeur, le tableau des adresses se remplit, et le navigateur ne bloque aucune requête (CORS).

## 26-12-2026 : la moitié OpenStreetMap est vérifiée

Essayé sur le vrai `overpass.openstreetmap.fr`, avec la requête que construit `app/animation.js`, puis les vraies réponses rejouées dans un navigateur :

| Endroit | Réponse | Points | Verdict |
|---|---|---|---|
| Luxembourg, place d'Armes | 1,2 s, 375 Ko | 5 | animée |
| Esch, rue de l'Alzette | 0,9 s, 69 Ko | 4 | animée |
| Mersch, centre | 0,8 s, 60 Ko | 2 | intermédiaire |
| Kirchberg, bureaux | 0,8 s, 49 Ko | 1 | calme côté commerces |
| Belair, rue résidentielle | 0,9 s, 112 Ko | 1 | calme côté commerces |
| Consdorf | 0,7 s, 21 Ko | 0 | calme côté commerces |

- CORS : `access-control-allow-origin: *`, le navigateur ne bloque pas.
- Comptes refaits par le serveur (`out count`) à trois endroits : égaux, sauf les bâtiments dont le mur touche le cercle et dont le centre est dehors (neuf commerces sur 281 place d'Armes).
- Corrigé : arrêts comptés deux fois quand le nom varie ou manque ; « plus grand axe » qui citait une rue résidentielle ; serveur français essayé d'abord, 12 secondes au plus par serveur au lieu de 30. Serveur muet simulé : le tableau se remplit en 14 secondes ; connexion coupée : tout de suite.

**Reste ouvert** : le Géoportail (crues, bruit, pluies fortes, projets, patrimoine, parcelle), toujours injoignable depuis la session ; et le second serveur, `overpass-api.de`, qui coupait la connexion ce jour-là. À vérifier dans un navigateur : chaque couche s'affiche et le clic lit une valeur.

Même jour, le tableau de « Comparer des logements » : sa requête, essayée place d'Armes, rend 51, 176 et 494 lieux à 500 m, 1 km et 2 km, en moins d'une seconde. Le plafond de 400 coupait donc le dernier cas en silence : il est relevé, et le serveur français passe en premier.

## 28-12-2026 : hôtes autorisés, mais connexion coupée

`wms.geoportail.lu`, `wms.inspire.geoportail.lu` et `overpass-api.de` sont ouverts dans l'environnement, et la connexion s'établit, puis elle est coupée après une douzaine de secondes, sans réponse. Le Géoportail est arrêté depuis la cyberattaque du 20 décembre (voir `actualites/`) : c'est peut-être la seule cause. Réessayer quand il aura rouvert.
