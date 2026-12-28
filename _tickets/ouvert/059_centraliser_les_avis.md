# 059. Centraliser les avis : restaurants, écoles, établissements

Type : fonctionnalité. Demandé par l'utilisateur le 28-12-2026. Gros sujet, par étapes.

L'idée : les sites d'avis notent un restaurant entier. Ici, on cherche un plat (« une bonne bolognaise ») ou un besoin (« les enfants peuvent jouer »). Un restaurant de sushis peut rater ses sushis et réussir ses brochettes.

L'utilisateur a précisé le même jour : anniversaire, nombre de places, style, gamme de prix, aire de jeux dedans ou non, repas d'affaires ; des critères qui se combinent, en langage naturel ou en boutons ; et une note globale de tous les sites, pour qu'elle ne soit pas biaisée.

## Ce qui est permis

- Les notes et les avis de Google et de Tripadvisor ne se copient pas et ne se stockent pas : leurs règles d'accès ne laissent garder que l'identifiant du lieu. Une note globale calculée et affichée chez nous n'est donc pas possible sans leur accord. On mène au bon endroit.
- Des forums, on garde le sujet et le lien, jamais le message ni le pseudonyme.
- Pas de résumé « on dit que » sur une école ou une personne nommée. Des faits publics, oui.
- La base du tourisme (CC BY) et OpenStreetMap (ODbL) se reprennent en citant la source ; le fichier réuni est sous ODbL.

## Étapes

1. **Fait** : `restaurants/`, environ 1 900 adresses, une phrase libre et treize boutons qui se combinent. Quand rien ne répond à tout, la page montre les plus proches et dit ce qui n'est pas indiqué.
2. **Limites connues** : 25 adresses disent leur nombre de places, trois un prix. Ces deux critères resteront pauvres sans contribution des gens ou des restaurants. Le jeu dedans ou dehors se lit dans le texte, pas dans une donnée.
3. **Fait** : `ecoles/`, 39 lycées selon la grille du ministère, filtrables par langue, voie, aide et région, avec les dates de 2027 et les questions à poser à la visite. Manquent : les effectifs et les résultats par lycée, non trouvés en donnée publique.
4. Nos propres avis, par plat et par critère : c'est la seule voie vers une note à nous. Deux pistes : un petit service à nous (stockage, modération, données personnelles) ou Mangrove Reviews, une base d'avis ouverte (CC BY) qu'un site sans serveur peut lire et alimenter. **Reporté le 28-12-2026 par l'utilisateur** : le site est statique, on ne recueille pas d'avis aujourd'hui. À prévoir plus tard, ne pas reposer la question.

En attente : l'étape 4, quand l'utilisateur la relance.
