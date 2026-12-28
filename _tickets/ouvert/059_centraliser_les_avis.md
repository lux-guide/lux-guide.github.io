# 059. Centraliser les avis : restaurants, écoles, établissements

Type : fonctionnalité. Demandé par l'utilisateur le 28-12-2026. Gros sujet, par étapes.

L'idée : les sites d'avis notent un restaurant entier. Ici, on cherche un plat (« une bonne bolognaise ») ou un besoin (« les enfants peuvent jouer »). Un restaurant de sushis peut rater ses sushis et réussir ses brochettes.

## Ce qui est permis

- Les avis de Google Maps et de Tripadvisor ne se recopient pas : on mène au bon endroit, avec le plat déjà écrit dans la recherche.
- Des forums, on garde le sujet et le lien, jamais le message ni le pseudonyme.
- Un avis négatif sur une école ou une personne nommée peut faire du tort : pas de résumé « on dit que » sur un établissement. Des faits publics, oui.
- La base du tourisme (CC BY) et OpenStreetMap (ODbL) se reprennent en citant la source.

## Étapes

1. **Fait** : `restaurants/`, 500 restaurants cherchés par plat, cuisine et coin de jeux.
2. OpenStreetMap : ajouter les restaurants qui manquent, les chaises hautes, l'accès en fauteuil, les régimes. L'adresse `download.geofabrik.de` est refusée par le réseau de la session ; `overpass-api.de` coupe la connexion.
3. Écoles : une page par établissement ou un comparateur, sur des faits publics seulement (langues, cycles, inscription, effectif, transport), avec une liste de questions à poser à la visite.
4. Nos propres avis, par plat : le seul moyen d'avoir de vrais avis à nous. Il faut un endroit où les stocker, une modération et des règles sur les données personnelles. Le site n'a pas de serveur : à décider avec l'utilisateur.

Fini quand : les étapes 2 et 3 sont en ligne et l'étape 4 est décidée.
