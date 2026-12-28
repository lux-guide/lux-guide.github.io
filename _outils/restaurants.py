#!/usr/bin/env python3
"""Les restaurants du pays, pour les chercher par plat (page restaurants/).

  python3 _outils/restaurants.py   réécrit restaurants/restaurants.json

Deux sources, réunies quand le nom et l'endroit concordent :
- la base nationale des attractions touristiques (Luxembourg for Tourism), sur data.public.lu, licence CC BY :
  les descriptions. Elle change chaque mois ;
- OpenStreetMap, licence ODbL : les adresses qui manquent, la cuisine, l'accès en fauteuil, les horaires,
  et les aires de jeux publiques à moins de 150 mètres.
Le fichier produit est donc lui-même sous licence ODbL. Le nom du contact et son e-mail ne sont pas repris.
Aucun avis n'est copié d'un site d'avis : la page donne le lien, voir le ticket 059.
"""
import collections, html, json, math, os, re, sqlite3, sys, tempfile, time, unicodedata, urllib.error, urllib.parse, urllib.request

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
    "Fêtes et anniversaires": r"anniversaire|birthday|geburtstag|fêtes? (?:de famille|familiale|privée)|familienfeier|family celebration|mariage|hochzeit|wedding|banquet|communion|baptême",
    "Repas d'affaires": r"(?:repas|déjeuners?|dîners?|menus?|lunchs?) d.affaires|business.?(?:lunch|menu|meal)|geschäftsessen|séminaire|seminar|salles? de réunion|meeting room",
    "Gastronomique": r"gastronomique|gourmetrestaurant|gourmet restaurant|michelin|gault",
    "Convivial": r"convivial|familial[es]?\b|gemütlich|cosy|cozy",
    "Belle vue": r"\bvue (?:\w+ )?(?:sur|imprenable|panoramique)|panorama|\bblick auf|view (?:of|over)",
    "Terrasse": r"terrass?e", "Chiens acceptés": r"chiens (?:admis|acceptés|bienvenus)|hunde (?:erlaubt|willkommen)|dogs (?:allowed|welcome)",
}
# Ce qu'OpenStreetMap écrit dans « cuisine », dans nos mots.
CUISINES = {"italian": "Cuisine italienne", "italian_pizza": "Pizza", "pizza": "Pizza", "pasta": "Pâtes", "chinese": "Cuisine chinoise", "regional": "Cuisine luxembourgeoise", "luxembourgish": "Cuisine luxembourgeoise",
    "french": "Cuisine française", "burger": "Burger", "asian": "Cuisine asiatique", "kebab": "Kebab", "turkish": "Cuisine turque", "portuguese": "Cuisine portugaise", "japanese": "Cuisine japonaise",
    "indian": "Cuisine indienne", "nepalese": "Cuisine népalaise", "sushi": "Sushi", "thai": "Cuisine thaïlandaise", "greek": "Cuisine grecque", "steak_house": "Viande", "spanish": "Cuisine espagnole",
    "tapas": "Tapas", "ramen": "Ramen", "noodle": "Nouilles", "vietnamese": "Cuisine vietnamienne", "korean": "Cuisine coréenne", "mexican": "Cuisine mexicaine", "lebanese": "Cuisine libanaise",
    "friture": "Friture", "seafood": "Poisson et fruits de mer", "fish": "Poisson et fruits de mer", "crepe": "Crêpes", "brunch": "Brunch", "barbecue": "Grillades et brochettes", "grill": "Grillades et brochettes",
    "syrian": "Cuisine syrienne", "persian": "Cuisine persane", "moroccan": "Cuisine marocaine", "african": "Cuisine africaine", "brazilian": "Cuisine brésilienne", "brasilian": "Cuisine brésilienne", "argentinian": "Cuisine argentine",
    "salad": "Salades", "sandwich": "Sandwichs", "poke": "Poke", "ice_cream": "Glaces", "cake": "Pâtisseries", "american": "Cuisine américaine"}
OUI = {"diet:vegetarian": "Végétarien", "diet:vegan": "Végétarien", "diet:gluten_free": "Sans gluten", "diet:halal": "Halal", "outdoor_seating": "Terrasse", "highchair": "Chaise haute", "kids_area": "Aire ou coin de jeux", "takeaway": "À emporter", "delivery": "Livraison", "wheelchair": "Accès en fauteuil"}
PLACES = r"(?:capacité|accueill\w+|dispos\w+|jusqu.à|plus de)[^.]{0,60}?\b(\d[\d.]{1,4})\s*(?:places|personnes|couverts|convives)|\b(\d{2,3})\s*(?:places assises|couverts)"
PRIX = r"(?:menu|midi|plat)[^.]{0,40}?\b(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:€|euros?\b)"
OVERPASS = "https://overpass.openstreetmap.fr/api/interpreter?data="
VILLES = {"Mullerthal - Waldbillig": "Mullerthal", "Bettborn Préizerdaul": "Bettborn", "Platen Préizerdaul": "Platen", "Redange-Sur-Attert": "Rédange-sur-Attert", "Perlé Rambrouch": "Perlé", "Flatzbour Rambrouch": "Flatzbour", "Rombach-Martelange Rambrouch": "Rombach-Martelange", "Fischbach-Clervaux": "Fischbach (Clervaux)", "Luxembourg City": "Luxembourg", "Luxembourg-City": "Luxembourg", "Luxembourg-Ville": "Luxembourg"}


def net(t):
    # Deux passages : la base contient des entités écrites deux fois.
    t = html.unescape(html.unescape(re.sub(r"<[^>]+>", " ", t or "")))
    return re.sub(r"\s+", " ", t.replace("\u2014", ", ").replace("\u2013", "-").replace("\u00ad", "")).strip()


def ouvrir(u, delai):
    # La connexion lâche parfois : trois essais, espacés, jamais plus.
    for n in range(3):
        try:
            with urllib.request.urlopen(u, timeout=delai) as r:
                return r.read()
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            if n == 2:
                raise
            time.sleep(4 * (n + 1))


def telecharger():
    res = [x for x in json.loads(ouvrir(JEU, 40))["resources"] if x["format"] == "gpkg"][0]
    f = tempfile.NamedTemporaryFile(suffix=".gpkg", delete=False)
    f.write(ouvrir(res["url"], 90))
    f.close()
    return f.name, res["last_modified"][:10]


def overpass(q):
    u = OVERPASS + urllib.parse.quote('[out:json][timeout:50];area["ISO3166-1"="LU"][admin_level=2]->.a;' + q)
    return json.loads(ouvrir(u, 70))["elements"]


def ou(o):
    c = o.get("center") or o
    return c.get("lat"), c.get("lon")


def metres(a, b):
    k = math.cos(math.radians(49.7))
    return 111320 * math.hypot(a[0] - b[0], (a[1] - b[1]) * k)


def dans(p, anneaux):
    # Nombre impair de bords croisés vers l'est : le point est dedans.
    n = False
    for seg in anneaux:
        for (a, b), (c, d) in zip(seg, seg[1:]):
            if (a > p[0]) != (c > p[0]) and p[1] < (d - b) * (p[0] - a) / (c - a) + b:
                n = not n
    return n


def mots(nom):
    n = "".join(c for c in unicodedata.normalize("NFD", nom.lower()) if not unicodedata.combining(c))
    vides = {"restaurant", "brasserie", "cafe", "hotel", "bistro", "bistrot", "resto", "the", "le", "la", "les", "de", "du", "l", "d", "a", "am", "an", "et", "bar", "pizzeria", "auberge", "beim", "chez", "op", "der", "den", "um"}
    m = set(re.findall(r"[a-z0-9]+", n))
    return m - vides or m


def dimanche(h):
    """Ouvert le dimanche ? Oui ou non seulement si l'écriture est simple, sinon rien."""
    if not h:
        return None
    if h.strip() == "24/7":
        return True
    rep, jours = None, ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
    for b in h.split(";"):
        b = b.strip()
        m = re.match(r"^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?\s*)+)\s*(.*)$", b)
        if not m:
            if re.match(r"^\d\d:\d\d", b):
                rep = True
                continue
            return None
        dit = False
        for x in re.findall(r"(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?", m.group(1)):
            i, j = jours.index(x[0]), jours.index(x[1] or x[0])
            dit = dit or (i <= 6 <= j if i <= j else True)
        if dit:
            rep = not re.match(r"off|closed", m.group(2))
    return bool(rep)


def main():
    chemin, date = telecharger()
    base = sqlite3.connect(chemin)
    base.row_factory = sqlite3.Row
    lus, vus = [], set()
    for r in base.execute('select * from "%s" where sub_categoryplkey in ("restaurant", "eat&sleep_")' % TABLE):
        nom = net(r["title_fr"] or r["title_en"] or r["title_de"])
        ville = net(r["address_city"])
        ville = VILLES.get(ville, ville)
        if not nom or (nom.lower(), ville) in vus:
            continue
        vus.add((nom.lower(), ville))
        textes = {l: net(net(r["shortdescription_" + l]) + " " + net(r["longdescription_" + l])) if net(r["shortdescription_" + l]) not in net(r["longdescription_" + l]) else net(r["longdescription_" + l]) for l in ("fr", "en", "de", "nl")}
        tout = (nom + " " + " ".join(textes.values())).lower()
        site = (r["address_homepage_fr"] or r["address_homepage_en"] or "").strip()
        o = {"n": nom, "v": ville, "e": [k for k, m in ETIQUETTES.items() if re.search(m, tout)], "t": textes["fr"] or textes["en"] or textes["de"], "s": site, "p": (r["latitude"], r["longitude"])}
        # La salle seulement : ni la terrasse, ni les « manifestations jusqu'à 1 500 personnes ».
        pl = [int((m.group(1) or m.group(2)).replace(".", "")) for m in re.finditer(PLACES, textes["fr"], re.I) if "terrasse" not in textes["fr"][max(0, m.start() - 25):m.end()].lower()]
        pl = [x for x in pl if x <= 400]
        if pl:
            o["k"] = max(pl)
        px = re.search(PRIX, textes["fr"], re.I)
        if px:
            o["x"] = px.group(1).replace(".", ",")
        lus.append(o)
    # Une base vidée ou changée de forme ne doit pas effacer la liste en silence.
    if len(lus) < 300:
        sys.exit("Seulement %d restaurants lus au tourisme : la base a changé, rien n'est écrit." % len(lus))
    tourisme = len(lus)

    osm = overpass('nwr(area.a)[amenity~"^(restaurant|fast_food|cafe|pub|bar)$"][name];out tags center;')
    # Un bar qui ne sert pas à manger n'a rien à faire ici.
    osm = [o for o in osm if o["tags"]["amenity"] in ("restaurant", "fast_food", "cafe") or set(o["tags"].get("cuisine", "").split(";")) & set(CUISINES)]
    if len(osm) < 1000:
        sys.exit("Seulement %d adresses lues dans OpenStreetMap : rien n'est écrit." % len(osm))
    jeux = [ou(o) for o in overpass("nwr(area.a)[leisure=playground][access!~\"^(private|no)$\"];out center tags;")]
    communes = [(c["tags"]["name"] if "name:fr" not in c["tags"] else c["tags"]["name:fr"], [[(g["lat"], g["lon"]) for g in m["geometry"]] for m in c["members"] if m.get("geometry") and m["role"] in ("outer", "inner")]) for c in overpass("rel(area.a)[boundary=administrative][admin_level=8];out geom;")]
    if len(communes) < 95 or len(jeux) < 800:
        sys.exit("Communes ou aires de jeux incomplètes (%d, %d) : rien n'est écrit." % (len(communes), len(jeux)))

    joints = 0
    for o in osm:
        t, p = o["tags"], ou(o)
        if p[0] is None:
            continue
        e = [CUISINES[c.strip()] for c in t.get("cuisine", "").split(";") if c.strip() in CUISINES] + [v for k, v in OUI.items() if t.get(k) in ("yes", "only", "designated", "indoor", "outdoor")]
        d = dimanche(t.get("opening_hours"))
        if d:
            e.append("Ouvert le dimanche")
        m = mots(t["name"])
        proches = [(metres(p, r["p"]), r) for r in lus[:tourisme] if r["p"][0] and metres(p, r["p"]) < 250]
        proches = [(x, r) for x, r in proches if len(m & mots(r["n"])) / min(len(m), len(mots(r["n"]))) >= (0.5 if x < 80 else 1)]
        site = t.get("website") or t.get("contact:website") or ""
        if proches:
            r = min(proches, key=lambda x: x[0])[1]
            joints += 1
        else:
            r = {"n": net(t["name"]), "v": net(t.get("addr:city", "")), "e": [], "t": "", "s": "", "p": p, "g": {"fast_food": "Restauration rapide", "cafe": "Café"}.get(t["amenity"], "")}
            lus.append(r)
        r["e"] += [x for x in e if x not in r["e"]]
        r["s"] = r["s"] or site

    compte, sans = collections.Counter(), 0
    for r in lus:
        p = r.pop("p")
        c = next((n for n, a in communes if p[0] and dans(p, a)), "")
        sans += not c
        r["c"] = c
        r["v"] = r["v"] or c
        if p[0]:
            j = min(metres(p, q) for q in jeux)
            if j <= 150:
                r["j"] = int(round(j, -1)) or 10
        if r["s"] and not re.match(r"https?://", r["s"]):
            r["s"] = "https://" + r["s"]
        if not re.match(r"https?://[^\s\"<>]+$", r["s"]):
            r["s"] = ""
        compte.update(r["e"])
        for k in [k for k, v in r.items() if not v]:
            del r[k]
        r.setdefault("e", [])
        if r.get("v") == r.get("c"):
            r.pop("v", None)
    vus, net_ = set(), []
    for r in lus:
        k = (r["n"].lower(), r.get("v"))
        # Un nom sans lettre est une erreur de saisie dans la carte.
        if k not in vus and re.search(r"[^\W\d_]", r["n"]):
            vus.add(k)
            net_.append(r)
    lus = [r for r in net_ if r.get("c")]
    lus.sort(key=lambda o: (o["n"].lower(), o.get("v", "")))
    json.dump({"date": date, "osm": __import__("datetime").date.today().isoformat(), "licence": "ODbL, OpenStreetMap et Luxembourg for Tourism (CC BY)", "restaurants": lus}, open(SORTIE, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("%d adresses, dont %d du tourisme (%d retrouvées dans OpenStreetMap), %d hors du pays ou sans place." % (len(lus), tourisme, joints, sans))
    print(", ".join("%s %d" % x for x in compte.most_common()))


main()
