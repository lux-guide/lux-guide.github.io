# -*- coding: utf-8 -*-
"""Construit cartes/trafic_kb.js depuis les comptages de trafic des Ponts et Chaussées.

    python3 -I _outils/trafic.py donneestrafic-AAAA.xlsx limadmin.geojson [--sortie fichier]

Bibliothèque standard seulement, deux minutes de calcul. Les deux fichiers sont publiés sur
data.public.lu sous CC0 : jeux « pch-comptage-trafic » (150 Mo par an) et
« limites-administratives-du-grand-duche-de-luxembourg ».

Ce que contient le tableur : une ligne par poste, par jour, par sens et par classe de véhicule,
avec 24 colonnes horaires et leur somme. La feuille « Legende » du fichier 2024 dit le reste :
DIRECTION 1 et 2 sont les deux sens, 3 leur somme ; VEHICULE V = voitures, C = utilitaires,
U = unités (V + C) ; COORD_X et COORD_Y sont en LUREF. Le poids qui sépare une voiture d'un
utilitaire n'est écrit nulle part : le site ne parle donc pas de « poids lourds ».

Règles, recopiées dans meta pour que la page les lise là :
  - seuls les postes qui comptent les deux sens (DIRECTION 3) sont retenus. Les bretelles
    d'échangeur, à un seul sens, ne disent pas le trafic d'une route ;
  - un jour ne compte que s'il est entier : trois heures de suite à zéro entre 6 h et 21 h sur
    une route qui porte MINI_TROU véhicules ou plus par jour, c'est un capteur arrêté ou une
    route fermée, pas une mesure ordinaire ;
  - moins de JOURS_MIN jours entiers : poste écarté. Moins de JOURS_PLEIN : gardé, mais marqué
    par son nombre de jours, que la page écrit ;
  - jour ouvré : du lundi au vendredi, hors jours fériés légaux. Les vacances scolaires comptent.

Sortie, window.TRAFIC : meta (dont « champs », l'ordre des colonnes) et postes.
"""
import argparse, collections, datetime, json, math, os, re, statistics, sys, zipfile
import xml.etree.ElementTree as ET

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
JOURS_MIN, JOURS_PLEIN, MINI_TROU = 120, 270, 500
# Les communes à moins de MARGE mètres du poste sont toutes candidates : le poste n'est
# rattaché que s'il n'en reste qu'une. Un poste au milieu de la route qui sépare deux
# communes n'appartient à aucune des deux.
MARGE = 25
# Un poste « frontière » peut tomber au milieu du pont : on admet jusqu'à cette distance
# hors du pays, toujours à condition qu'une seule commune soit candidate.
HORS_PAYS = 250
# Postes dont la position ne tombe pas, à 60 m près, sur une route d'OpenStreetMap portant le
# même numéro (relevé du 26/12/2026, 250 postes sur 261 y tombent, à 4 m en médiane). Souvent
# la route a changé de numéro, parfois le point est approché : dans le doute, le site ne s'en
# sert pas pour dire « à tant de mètres de votre adresse ».
POSITION_A_CONFIRMER = {2, 9, 27, 200, 291, 300, 320, 432, 458, 705, 1227}


# ---------- Lire le tableur sans le charger : sa feuille fait un gigaoctet ----------

def colonne(ref):
    n = 0
    for c in ref:
        if not c.isalpha():
            break
        n = n * 26 + ord(c) - 64
    return n - 1


def lignes(chemin):
    z = zipfile.ZipFile(chemin)
    chaines = ["".join(t.text or "" for t in si.iter(NS + "t"))
               for _, si in ET.iterparse(z.open("xl/sharedStrings.xml")) if si.tag == NS + "si"]
    racine, tete = None, None
    for ev, e in ET.iterparse(z.open("xl/worksheets/sheet1.xml"), events=("start", "end")):
        if ev == "start":
            if e.tag == NS + "sheetData":
                racine = e
            continue
        if e.tag != NS + "row":
            continue
        l = {}
        for c in e:
            v = c.find(NS + "v")
            if v is not None:
                l[colonne(c.get("r"))] = chaines[int(v.text)] if c.get("t") == "s" else v.text
        racine.clear()
        if tete is None:
            tete = l
            continue
        yield {tete[k]: v for k, v in l.items()}


# ---------- Jours ----------

def feries(an):
    """Les jours fériés légaux du Luxembourg. Pâques par l'algorithme de Butcher."""
    a, b, c = an % 19, an // 100, an % 100
    d, e = b // 4, b % 4
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 19 * l) // 433
    mois = (h + l - 7 * m + 90) // 25
    jour = (h + l - 7 * m + 33 * mois + 19) % 32
    paques = datetime.date(an, mois, jour)
    return {paques + datetime.timedelta(n) for n in (1, 39, 50)} | {
        datetime.date(an, *x) for x in ((1, 1), (5, 1), (5, 9), (6, 23), (8, 15), (11, 1), (12, 25), (12, 26))}


def trou(heures):
    suite = 0
    for v in heures[6:21]:
        suite = suite + 1 if v == 0 else 0
        if suite >= 3:
            return True
    return False


# ---------- Du LUREF au WGS84 ----------

def luref(x, y):
    """Mercator transverse sur l'ellipsoïde de Hayford, inversé, puis les sept paramètres
    d'EPSG:2169. Exact à quelques décimètres : bien assez pour un poste au bord d'une route."""
    a, f = 6378388.0, 1 / 297.0
    e2 = f * (2 - f)
    lat0, lon0 = math.radians(49 + 50 / 60), math.radians(6 + 10 / 60)

    def meridien(p):
        return a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * p
                    - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * math.sin(2 * p)
                    + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * math.sin(4 * p)
                    - (35 * e2 ** 3 / 3072) * math.sin(6 * p))
    m, p = meridien(lat0) + y - 100000, lat0
    for _ in range(12):
        p += (m - meridien(p)) * (1 - e2 * math.sin(p) ** 2) ** 1.5 / (a * (1 - e2))
    ep, s = e2 / (1 - e2), 1 - e2 * math.sin(p) ** 2
    c, t, n, r = ep * math.cos(p) ** 2, math.tan(p) ** 2, a / math.sqrt(s), a * (1 - e2) / s ** 1.5
    d = (x - 80000) / n
    la = p - (n * math.tan(p) / r) * (d * d / 2 - (5 + 3 * t + 10 * c - 4 * c * c - 9 * ep) * d ** 4 / 24)
    lo = lon0 + (d - (1 + 2 * t + c) * d ** 3 / 6) / math.cos(p)
    n = a / math.sqrt(1 - e2 * math.sin(la) ** 2)
    x, y, z = n * math.cos(la) * math.cos(lo), n * math.cos(la) * math.sin(lo), n * (1 - e2) * math.sin(la)
    sec = math.pi / 648000
    rx, ry, rz, k = -0.33746 * sec, -3.09264 * sec, 2.53861 * sec, 1 + 0.4598e-6
    x, y, z = (-189.6806 + k * (x - rz * y + ry * z), 18.3463 + k * (rz * x + y - rx * z), -42.7695 + k * (-ry * x + rx * y + z))
    a, f = 6378137.0, 1 / 298.257223563
    e2, q = f * (2 - f), math.hypot(x, y)
    la = math.atan2(z, q * (1 - e2))
    for _ in range(8):
        la = math.atan2(z + e2 * a / math.sqrt(1 - e2 * math.sin(la) ** 2) * math.sin(la), q)
    return math.degrees(la), math.degrees(math.atan2(y, x))


# ---------- La commune ----------

def distance_commune(lat, lon, anneaux):
    """Mètres jusqu'au bord de la commune, négatifs quand le point est dedans."""
    kx, ky = math.cos(math.radians(lat)) * 111320, 111200
    dedans, mini = False, 1e9
    for an in anneaux:
        for (x1, y1), (x2, y2) in zip(an, an[1:]):
            if (y1 > lat) != (y2 > lat) and lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1:
                dedans = not dedans
            ax, ay, dx, dy = (x1 - lon) * kx, (y1 - lat) * ky, (x2 - x1) * kx, (y2 - y1) * ky
            l2 = dx * dx + dy * dy
            t = max(0, min(1, -(ax * dx + ay * dy) / l2)) if l2 else 0
            mini = min(mini, math.hypot(ax + t * dx, ay + t * dy))
    return -mini if dedans else mini


def lire_communes(chemin):
    d = json.load(open(chemin, encoding="utf-8"))
    d = d.get("communes", d)
    out = []
    for f in d["features"]:
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        p = f["properties"]
        out.append((p["LAU2"], p["COMMUNE"], [an for poly in polys for an in poly]))
    return out


def commune_de(lat, lon, communes):
    """(lau, None) quand une seule commune est candidate, sinon (None, noms candidats)."""
    ds = sorted((distance_commune(lat, lon, a), lau, nom) for lau, nom, a in communes)
    if ds[0][0] > HORS_PAYS:
        return None, []
    # Hors du pays, la marge se compte à partir de la commune la plus proche.
    cand = [x for x in ds if x[0] <= max(0, ds[0][0]) + MARGE]
    return (cand[0][1], None) if len(cand) == 1 else (None, [x[2] for x in cand])


# ---------- Les noms ----------

# Le tableur écrit les localités en capitales, parfois sans accent, et abrège les échangeurs.
NOMS = {
    "ALLEMAGNE Frontière": "Mertert", "BELGIQUE Frontière": "Steinfort", "FRANCE Frontière": "Dudelange",
}
REMPLACE = [
    (r"\bEch\. |\bEchangeur ", "échangeur "), (r"\bT\. ", "tunnel "), (r"^Tunnel ", "tunnel "),
    (r"^Rond-[Pp]oint ", "rond-point "), (r"^Aire de ", "aire de "), (r"^Croix de ", "Croix de "),
    (r"^4 Vents$", "Quatre-Vents"), (r"^Friedhaff$|^Friedhof$", "Fridhaff"), (r"^Dummeldange$", "Dommeldange"),
    (r"^Muellerthal$", "Mullerthal"), (r"^Mondorf \(A13\)$", "Mondorf"), (r"^Biergerkraiz$", "Biergerkräiz"),
    (r"^Siewebueren$", "Sieweburen"), (r"^ZI |^Z\.I\. ", "zone industrielle "), (r"^N14 Medernach$", "Medernach"), (r"^Muensbach$", "Munsbach"),
    (r"^(Capellen|Bridel|Windhof|Roost|Remerschen|Potaschberg) A\d+$|^Mierscherbierg A7$|^Garnich \(A6\)$", lambda m: re.sub(r" \(?A\d+\)?$", "", m.group(0))),
    (r"^A7 Schoenfels$", "A7"), (r"^Pulvermuehl/Hamm$", "Hamm"), (r"^Luxembourg Gare$", "Luxembourg-Gare"), (r"^Luxembourg Centre$", "Luxembourg-Centre"), (r"^Petange$", "Pétange"), (r"^Esch/Alzette$|^Esch-Alzette$", "Esch-sur-Alzette"),
]
ARTICLE = {"Belgique": "la Belgique", "France": "la France", "Allemagne": "l'Allemagne"}


def casse(s):
    """« ERPELDANGE-SUR-SÛRE » devient « Erpeldange-sur-Sûre » ; un nom déjà en casse ordinaire reste."""
    if s != s.upper() or re.match(r"^[A-Z]{1,2}\d", s):
        return s
    s = re.sub(r"[^\W\d_]+", lambda m: m.group(0).capitalize(), s.lower())
    return re.sub(r"-(Sur|Les|La)-", lambda m: m.group(0).lower(), s)


def lieu(s):
    s = re.sub(r"\s+", " ", s).strip()
    s = casse(s)
    for motif, par in REMPLACE:
        s = re.sub(motif, par, s)
    if s in ARTICLE:
        return ARTICLE[s]
    if re.match(r"^A\d", s):
        return "l'" + s
    if re.match(r"^(échangeur|aire) ", s):
        return "l'" + s
    if re.match(r"^zone ", s):
        return "la " + s
    if re.match(r"^(tunnel|rond-point) ", s):
        return "le " + s
    if re.match(r"^Croix ", s):
        return "la " + s
    return s


def localite(s):
    s = re.sub(r"\s+", " ", s).strip()
    s = NOMS.get(s, s)
    s = re.sub(r" (Frontière.*|CONT\.|Giratoire|échangeur)$", "", s)
    return {"Petange": "Pétange", "Esch-Alzette": "Esch-sur-Alzette", "Cap": "Capellen",
            "Biergerkraiz": "Biergerkräiz", "Colmar": "Colmar-Berg", "Oetrange-Bous": "Oetrange", "Medernach-Larochette": "Medernach",
            "Feitsch": "Féitsch", "Bleesbreck": "Bleesbréck"}.get(casse(s), casse(s))


# ---------- Construire ----------

def construire(fichier, geo):
    communes = lire_communes(geo)
    zero = datetime.date(1899, 12, 30)
    jours = collections.defaultdict(dict)   # poste -> date -> 24 valeurs, deux sens, toutes classes
    utilitaires = collections.defaultdict(dict)
    fiche, sens_seul, fausses = {}, {}, 0
    for l in lignes(fichier):
        p = int(l["POSTE_ID"])
        if l["DIRECTION"] != "3":
            sens_seul.setdefault(p, l)
            continue
        if l["VEHICULE"] not in ("U", "C"):
            continue
        d = zero + datetime.timedelta(int(float(l["DATECOM"])))
        if l["VEHICULE"] == "C":
            utilitaires[p][d] = int(l["SUM_TRAF"])
            continue
        h = [int(l["P%02d_%02d" % (i, i + 1)]) for i in range(24)]
        if sum(h) != int(l["SUM_TRAF"]):
            fausses += 1
        jours[p][d] = h
        fiche[p] = l
    an = collections.Counter(d.year for p in jours for d in jours[p]).most_common(1)[0][0]
    fer = feries(an)

    postes, ecartes, sans_commune = [], [], []
    for p in sorted(jours):
        f, tous = fiche[p], jours[p]
        # PC : piste cyclable. Le fichier 2024 les mêle aux routes, avec des vélos pour « véhicules ».
        if f["ROUTE"].startswith("PC"):
            continue
        med = statistics.median(sum(h) for h in tous.values())
        bons = {d: h for d, h in tous.items() if sum(h) and not (med >= MINI_TROU and trou(h))}
        ouvres = [h for d, h in bons.items() if d.weekday() < 5 and d not in fer]
        nom = "%s %s" % (f["ROUTE"], localite(f["LOCALITE"]))
        if len(bons) < JOURS_MIN:
            ecartes.append((p, nom, len(bons)))
            continue
        lat, lon = luref(float(f["COORD_X"]), float(f["COORD_Y"]))
        lau, cand = commune_de(lat, lon, communes)
        if not lau:
            sans_commune.append((p, nom, cand))
        profil = [sum(h[i] for h in ouvres) for i in range(24)]
        # La part d'utilitaires se calcule sur les seuls jours où les deux comptes existent.
        com = [d for d in bons if d in utilitaires[p]]
        part = round(100.0 * sum(utilitaires[p][d] for d in com) / sum(sum(bons[d]) for d in com), 1) if len(com) >= JOURS_MIN else None
        postes.append([p, localite(f["LOCALITE"]), f["ROUTE"], lieu(f["D1"]), lieu(f["D2"]), lau, round(lat, 5), round(lon, 5),
                       0 if p in POSITION_A_CONFIRMER else 1,
                       round(statistics.mean(sum(h) for h in ouvres)), round(statistics.mean(sum(h) for h in bons.values())),
                       part, profil.index(max(profil)), len(bons), len(ouvres)])
    un_sens = [(p, l["ROUTE"], l["SENS"]) for p, l in sorted(sens_seul.items()) if p not in jours]
    meta = {
        "construit": datetime.date.today().isoformat(), "annee": an,
        "source": "Administration des Ponts et Chaussées, comptages de trafic %d, postes permanents, data.public.lu, CC0" % an,
        "champs": ["id", "lieu", "route", "de", "vers", "lau", "lat", "lon", "position_sure", "ouvre", "tous", "utilitaires", "heure", "jours", "jours_ouvres"],
        "jours_min": JOURS_MIN, "jours_plein": JOURS_PLEIN, "ecartes": len(ecartes), "un_sens": len(un_sens),
        "sans_commune": [[p, n, c] for p, n, c in sans_commune]
    }
    return {"meta": meta, "postes": postes}, ecartes, un_sens, fausses


def main():
    a = argparse.ArgumentParser()
    a.add_argument("tableur")
    a.add_argument("limites")
    a.add_argument("--sortie", default=os.path.join(RACINE, "cartes", "trafic_kb.js"))
    o = a.parse_args()
    kb, ecartes, un_sens, fausses = construire(o.tableur, o.limites)
    with open(o.sortie, "w", encoding="utf-8", newline="\n") as s:
        s.write("window.TRAFIC=" + json.dumps(kb, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print("%d postes, %d octets, année %d" % (len(kb["postes"]), os.path.getsize(o.sortie), kb["meta"]["annee"]))
    print("couverture partielle (moins de %d jours) :" % JOURS_PLEIN, [(p[0], p[13]) for p in kb["postes"] if p[13] < JOURS_PLEIN])
    print("écartés, moins de %d jours :" % JOURS_MIN, ecartes)
    print("un seul sens, écartés :", un_sens)
    print("sans commune sûre :", kb["meta"]["sans_commune"])
    print("sommes horaires qui ne tombent pas juste :", fausses)


if __name__ == "__main__":
    main()
