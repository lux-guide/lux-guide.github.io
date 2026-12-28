#!/usr/bin/env python3
"""Les restaurants du pays, pour les chercher par plat (page restaurants/).

  python3 _outils/restaurants.py [fichier.gpkg]   réécrit restaurants/restaurants.json

Source : la base nationale des attractions touristiques (Luxembourg for Tourism), sur data.public.lu,
sous licence CC BY : on peut la reprendre en citant la source. Elle change chaque mois.
On garde le nom, l'adresse, le site et la description. Le nom du contact et son e-mail ne sont pas repris.
Aucun avis n'est copié d'un site d'avis : la page donne le lien, voir le ticket 059.
"""
import collections, html, json, os, re, sqlite3, sys, tempfile, urllib.request

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, "../restaurants/restaurants.json")
JEU = "https://data.public.lu/api/1/datasets/base-de-donnees-nationale-des-attractions-touristiques-national-database-of-tourism-attractions/"
TABLE = "lft_db_od_enjoyment&nightlife"

# Ce que la description dit, dans l'une de ses quatre langues. Une étiquette n'est posée que si le mot est écrit.
ETIQUETTES = {
    "Pizza": r"pizz", "Pâtes": r"\bpasta|\bpâtes\b|spaghetti|lasagn|ravioli|tagliatell",
    # Les nouilles asiatiques à part : qui cherche une bolognaise ne veut pas d'un restaurant chinois.
    "Nouilles": r"\bnouilles|\bnoodle|\bnudel",
    "Sushi": r"sushi|sashimi|\bmaki\b", "Burger": r"burger|hamburger",
    "Grillades et brochettes": r"grill|barbecue|\bbbq\b|brochette|skewer|spieß|churrasc|rodizio|yakitori",
    "Viande": r"\bsteak|entrecôte|côte à l.os|\bviandes?\b|rindfleisch|\bfleisch|\bmeats?\b",
    "Poisson et fruits de mer": r"\bpoissons?\b|fruits de mer|seafood|meeresfr|\bfisch|\bfish\b|\bmoules\b|\bmussels\b",
    "Tapas": r"\btapas\b", "Fondue et raclette": r"\bfondue|raclette", "Ramen": r"\bramen\b", "Brunch": r"\bbrunch",
    "Gibier": r"\bgibier|\bwildgericht|\bgame dishes",
    "Végétarien": r"végétari|vegetari|\bvegan|végan|végétal", "Sans gluten": r"sans gluten|gluten.?free|glutenfrei", "Halal": r"\bhalal",
    "Cuisine luxembourgeoise": r"cuisines? (?:traditionnelle )?luxembourgeoise|spécialités (?:\w+ )?luxembourgeoises|plats (?:\w+ )?luxembourgeois|luxemburgische (?:küche|spezialität|gericht)|luxembourg(?:ish|er)? (?:cuisine|special|dishes|food)",
    "Cuisine française": r"cuisine (?:\w+ )?française|französische küche|french (?:cuisine|food|special)", "Cuisine italienne": r"\bitalien|\bitalian",
    "Cuisine portugaise": r"\bportug", "Cuisine espagnole": r"espagnol|\bspanish|\bspanisch", "Cuisine grecque": r"cuisine grecque|\bgriechisch|\bgreek\b",
    "Cuisine japonaise": r"japonais|japanese|japanisch", "Cuisine chinoise": r"chinois|chinese|chinesisch", "Cuisine thaïlandaise": r"\bthaï|\bthai",
    "Cuisine vietnamienne": r"vietnam", "Cuisine indienne": r"\bindien|\bindian|\bindisch", "Cuisine libanaise": r"liban|leban", "Cuisine mexicaine": r"mexi[ck]",
    "Cuisine asiatique": r"asiati|\basian",
    "Aire ou coin de jeux": r"aires? de jeux|jeux pour enfants|coin de jeu|spielplatz|spielecke|playground (?!where)|play corner",
    "Menu enfant": r"menus?,? (?:\w+ )*pour (?:les )?enfants|plats pour enfants|kindermenü|kindergericht|kinderkarte|child(?:ren)?'s menu",
    "Terrasse": r"terrass?e", "Chiens acceptés": r"chiens (?:admis|acceptés|bienvenus)|hunde (?:erlaubt|willkommen)|dogs (?:allowed|welcome)",
}
VILLES = {"Mullerthal - Waldbillig": "Mullerthal", "Bettborn Préizerdaul": "Bettborn", "Platen Préizerdaul": "Platen", "Redange-Sur-Attert": "Rédange-sur-Attert", "Perlé Rambrouch": "Perlé", "Flatzbour Rambrouch": "Flatzbour", "Rombach-Martelange Rambrouch": "Rombach-Martelange", "Fischbach-Clervaux": "Fischbach (Clervaux)", "Luxembourg City": "Luxembourg", "Luxembourg-City": "Luxembourg", "Luxembourg-Ville": "Luxembourg"}


def net(t):
    # Deux passages : la base contient des entités écrites deux fois.
    t = html.unescape(html.unescape(re.sub(r"<[^>]+>", " ", t or "")))
    return re.sub(r"\s+", " ", t.replace("\u2014", ", ").replace("\u2013", "-").replace("\u00ad", "")).strip()


def telecharger():
    with urllib.request.urlopen(JEU, timeout=40) as r:
        res = [x for x in json.load(r)["resources"] if x["format"] == "gpkg"][0]
    f = tempfile.NamedTemporaryFile(suffix=".gpkg", delete=False)
    with urllib.request.urlopen(res["url"], timeout=90) as r:
        f.write(r.read())
    f.close()
    return f.name, res["last_modified"][:10]


def main():
    if len(sys.argv) > 1:
        chemin, date = sys.argv[1], sys.argv[2]
    else:
        chemin, date = telecharger()
    base = sqlite3.connect(chemin)
    base.row_factory = sqlite3.Row
    lus, vus, compte = [], set(), collections.Counter()
    for r in base.execute('select * from "%s" where sub_categoryplkey in ("restaurant", "eat&sleep_")' % TABLE):
        nom = net(r["title_fr"] or r["title_en"] or r["title_de"])
        ville = net(r["address_city"])
        ville = VILLES.get(ville, ville)
        if not nom or (nom.lower(), ville) in vus:
            continue
        vus.add((nom.lower(), ville))
        textes = {l: net(net(r["shortdescription_" + l]) + " " + net(r["longdescription_" + l])) if net(r["shortdescription_" + l]) not in net(r["longdescription_" + l]) else net(r["longdescription_" + l]) for l in ("fr", "en", "de", "nl")}
        tout = (nom + " " + " ".join(textes.values())).lower()
        e = [k for k, m in ETIQUETTES.items() if re.search(m, tout)]
        compte.update(e)
        site = (r["address_homepage_fr"] or r["address_homepage_en"] or "").strip()
        if site and not re.match(r"https?://", site):
            site = "https://" + site
        if not re.match(r"https?://[^\s\"<>]+$", site):
            site = ""
        o = {"n": nom, "v": ville, "a": net((r["address_streetno"] or "") + " " + (r["address_street"] or "")), "c": net(r["address_zipcode"]), "e": e, "t": textes["fr"] or textes["en"] or textes["de"]}
        if site:
            o["s"] = site
        lus.append(o)
    # Une base vidée ou changée de forme ne doit pas effacer la liste en silence.
    if len(lus) < 300:
        sys.exit("Seulement %d restaurants lus : la base a changé, rien n'est écrit." % len(lus))
    lus.sort(key=lambda o: (o["n"].lower(), o["v"]))
    json.dump({"date": date, "restaurants": lus}, open(SORTIE, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("%d restaurants, base du %s." % (len(lus), date))
    print(", ".join("%s %d" % x for x in compte.most_common()))


main()
