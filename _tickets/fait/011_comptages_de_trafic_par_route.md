# Comptages de trafic par route

Type : idée, bloquée par la donnée.

Les Ponts et Chaussées publient les comptages de trafic (data.public.lu, jeu pch-comptage-trafic, CC0) : un tableur d'environ 150 Mo par an, des postes nommés par localité et par route, sans coordonnées dans l'extrait connu. Utile pour dire le trafic d'une route, mais il faut télécharger le fichier, le réduire et placer les postes : hors de portée de la session. À reprendre avec le fichier.

## 26-12-2026 : traité

Le fichier 2025 a pu être lu en entier. Contrairement à ce que l'extrait laissait croire, il porte les coordonnées des postes (LUREF, légende dans la feuille « Legende » du fichier 2024).

- `_outils/trafic.py` réduit les 150 Mo à `cartes/trafic_kb.js` (27 Ko, 260 postes) : véhicules par jour ouvré et par jour toutes journées confondues, part d'utilitaires, heure la plus chargée, jours réellement comptés. 120 jours entiers au moins ; sous 270, la page écrit le nombre de jours (18 postes).
- Commune trouvée par les coordonnées et les limites administratives officielles : 254 postes, 84 communes. Six postes sur une limite de communes ne sont donnés à aucune, et sont listés dans la base.
- « Comprendre une commune » : paragraphe « Le trafic sur les grandes routes », quatre postes au plus ; sans poste, la page le dit.
- « La rue : animée ou calme » : le poste le plus proche dans 500 m, sans effet sur le verdict. Onze postes dont la position n'est pas recoupée par OpenStreetMap n'y servent pas.
- « Données publiques » : le jeu passe des « pas encore dans le site » aux jeux utilisés.

Vérifié : six postes recalculés par une seconde méthode, égaux ; autoroutes de 25 300 à 77 600 véhicules par jour ouvré, chemins repris de 73 à 21 400 ; de 2024 à 2025, écart médian de 1,6 %, 225 postes sur 257 à moins de 10 %. Portraits de Mersch, Mamer, Lorentzweiler et Consdorf (sans poste) à 390 et 1280 px, impression comprise ; l'accueil ne charge pas la base.

Non fait : le poids à partir duquel un véhicule est un « utilitaire » n'est pas écrit dans la source, la page le dit. Les pistes cyclables, comptées dans le fichier 2024 et absentes de celui de 2025, ne sont pas reprises. Le compte est d'une année : à refaire quand le fichier 2026 paraîtra (`_outils/LISEZ-MOI.md`).
