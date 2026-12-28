# Être trouvé par les moteurs et les assistants : ce qu'on fait, ce qu'on mesure

## Ce que disent les sources

Lues par des résumés de recherche le 28 décembre 2026, pas sur les pages elles-mêmes (réseau fermé).

- Google : pas de fichier ni de balise à part pour ses réponses par IA ; c'est le référencement normal qui compte. Il ignore `llms.txt`. <https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>
- Google n'affiche plus les questions balisées `FAQPage` depuis mai 2026 : on n'en met pas. <https://www.seroundtable.com/google-drops-faq-rich-results-41298.html>
- ChatGPT : le robot `OAI-SearchBot` doit pouvoir lire le site. Notre `robots.txt` laisse tout passer. <https://developers.openai.com/api/docs/bots>
- Bing, utilisé par Copilot : un plan du site, et IndexNow pour signaler une page neuve. <https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/>
- Une étude mesure jusqu'à 40 % de visibilité en plus avec des citations, des chiffres et des sources, dans un moteur simulé. Répéter des mots-clés nuit. <https://arxiv.org/abs/2311.09735>

## Ce qui est en place

- `questions/` : une réponse courte sous la question telle que les gens la posent, lisible sans JavaScript.
- Chaque question a son adresse (`#...`) dans `questions/` et dans sa fiche.
- `.github/workflows/indexnow.yml` : à chaque publication, les pages changées sont signalées à Bing par IndexNow.
- `llms.txt` : pour d'autres outils que Google. Effet non prouvé.

## La mesure, chaque semaine

Poser ces questions au même outil de recherche, sans nommer le site. Noter si `lux-guide.github.io` est dans les liens. Ajouter une colonne, ne jamais réécrire une ancienne.
L'outil n'est pas Google : la tendance compte, pas le rang. Une seule mesure ne prouve l'effet d'aucun changement.

| Question | 28-12-2026 (avant) |
|---|---|
| Pages du site connues de l'outil (recherche limitée au site) | 1, l'accueil, dans sa version d'août 2026 |
| reconnaissance diplôme aide-soignant Luxembourg | non |
| loyer maximal légal Luxembourg plafond 5 % calcul | non |
| quel est un bon salaire au Luxembourg 2026 | non |
| télétravail frontalier Luxembourg 34 jours combien par semaine | non |
| déclaration d'arrivée commune Luxembourg délai papiers à fournir | non |

Google Analytics compte les visites acceptées, donc une partie seulement. Search Console dit quelles questions mènent au site : c'est l'outil à brancher.
