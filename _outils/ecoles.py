#!/usr/bin/env python3
"""Lit la grille « offre scolaire » du ministère de l'Éducation et écrit ecoles/lycees.json.

    python3 _outils/ecoles.py        (une fois par an, quand la grille de la rentrée suivante paraît, vers avril)

La grille est un PDF : une ligne par classe de 7e, une colonne par lycée, une croix quand le lycée l'offre.
On lit la place de chaque croix. Les lignes n'ont pas toutes un code : leur ordre est donc écrit ici,
et le programme s'arrête si le nombre de lignes, les codes ou les lycées ne sont plus ceux attendus.
Il faut pdftotext (paquet poppler-utils).
"""
import json, os, re, subprocess, tempfile, urllib.request

URL = "https://men.public.lu/dam-assets/fr/fondamental/passage-enseignement-secondaire/offre-scolaire.pdf"
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (code attendu dans la grille ou None, langue, voie, repères, nom en clair)
LIGNES = [
    ("7C", "de", "classique", "", "7e classique"),
    ("7G", "de", "generale", "", "7e générale d'orientation"),
    ("7P", "de", "preparation", "", "7e générale de préparation"),
    ("VP1-DE", "de", "preparation", "europeen", "préparation des écoles européennes"),
    ("7K", "de", "germano", "", "classe germano-luxembourgeoise"),
    ("S1-DE", "de", "europeen", "", "programme européen"),
    ("SI-DE", "de", "europeen", "arrivee", "classe d'intégration européenne"),
    ("7C-FR", "fr", "classique", "", "7e classique"),
    ("7G-FR", "fr", "generale", "", "7e générale d'orientation"),
    ("7P-FR", "fr", "preparation", "", "7e générale de préparation"),
    ("VP1-FR", "fr", "preparation", "europeen", "préparation des écoles européennes"),
    ("S1-FR", "fr", "europeen", "", "programme européen"),
    ("7I-FR", "fr", "bi", "arrivee", "préparation au baccalauréat international"),
    ("7GIA", "fr", "generale", "arrivee allemand", "7e générale avec allemand intensif"),
    ("7GIF", "fr", "generale", "arrivee francais", "7e générale avec français intensif"),
    ("7PF", "fr", "preparation", "arrivee", "7e de préparation francophone"),
    ("ACCU", "fr", "accueil", "arrivee", "classe d'accueil"),
    ("SI-FR", "fr", "europeen", "arrivee", "classe d'intégration européenne"),
    ("S1-EN", "en", "europeen", "", "programme européen"),
    ("7IEC", "en", "cambridge", "", "programme britannique Cambridge"),
    ("7I-EN", "en", "bi", "", "préparation au baccalauréat international"),
    ("SI-EN", "en", "europeen", "arrivee", "classe d'intégration européenne"),
    ("7C-ALLET", "de", "classique", "allemand", "7e classique avec mise à niveau en allemand"),
    ("7C-FR+", "de", "classique", "francais", "7e classique avec mise à niveau en français"),
    (None, "de", "classique", "allemand francais", "7e classique avec renforcement en langues"),
    ("7G-ALLET", "de", "generale", "allemand", "7e générale avec mise à niveau en allemand"),
    ("7G-FR+", "de", "generale", "francais", "7e générale avec mise à niveau en français"),
    (None, "de", "generale", "allemand francais", "7e générale avec renforcement en langues"),
    (None, "de", "classique", "sport", "7e classique sport"),
    (None, "de", "classique", "musique", "7e classique musique"),
    (None, "de", "classique", "art", "7e classique art"),
    (None, "de", "classique", "sciences", "7e classique sciences"),
    (None, "de", "classique", "", "7e classique avec apprentissage de l'anglais"),
    (None, "de", "generale", "musique", "7e générale musique"),
    (None, "de", "generale", "", "7e générale avec mathématiques en allemand"),
    (None, "de", "generale", "", "7e générale avec apprentissage de l'anglais"),
]
REGIONS = [("Centre", 16), ("Nord", 7), ("Sud", 9), ("Est", 5), ("Privé", 6)]
# Deux sites d'un même lycée se réunissent, le site est dit à côté de la classe.
SITES = {"LAM-Dommeldange": "Dommeldange", "LTC-Kirchberg": "Kirchberg", "LMA-Jenker": "Jenker", "LPEM-Dommeldange": "Dommeldange", "LPEM-Differdange": "Differdange"}
# Les villes viennent des adresses du ministère (cartes/ecoles_kb.js) ; le lycée agricole a déménagé, sa place est celle d'OpenStreetMap.
VILLES = {"LAM": "Luxembourg", "LTC": "Luxembourg", "AL": "Luxembourg", "BLL": "Luxembourg-Bonnevoie", "EIGT": "Luxembourg-Cessange et Merl", "EIMAB": "Mersch", "LAML": "Luxembourg", "LEM": "Mersch", "LGL": "Luxembourg", "LJBM": "Mamer", "LML": "Luxembourg", "LMRL": "Luxembourg", "LRSL": "Luxembourg", "SLL": "Luxembourg", "ALR": "Redange", "LCD": "Diekirch", "LESC": "Clervaux", "LN": "Wiltz", "LTA": "près de Diekirch", "LTETT": "Ettelbruck", "NOSL": "Diekirch", "EIDE": "Differdange et Esch-sur-Alzette", "LBV": "Belval", "LGE": "Esch-sur-Alzette", "LGK": "Esch-sur-Alzette", "LHCE": "Esch-sur-Alzette", "LMA": "Pétange", "LNB": "Dudelange", "LTL": "Esch-sur-Alzette", "EIMLB": "Mondorf-les-Bains", "LCE": "Echternach", "LLIS": "Junglinster", "MLG": "Grevenmacher", "SLP": "Perl, en Allemagne", "EPF": "Luxembourg", "EPMC": "Esch-sur-Alzette", "EPSS": "Luxembourg", "EPSA": "Ettelbruck", "LPEM": "Luxembourg et Differdange"}


def mots(page):
    return [(float(a), float(b), float(c), float(d), t.replace("&apos;", "'").replace("&amp;", "&")) for a, b, c, d, t in
            re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', page)]


def main():
    with tempfile.TemporaryDirectory() as d:
        pdf, sortie = os.path.join(d, "o.pdf"), os.path.join(d, "o.html")
        with urllib.request.urlopen(URL, timeout=40) as r, open(pdf, "wb") as f:
            f.write(r.read())
        subprocess.run(["pdftotext", "-bbox", pdf, sortie], check=True)
        with open(sortie, encoding="utf-8") as f:
            un, deux = [mots(p) for p in f.read().split("<page ")[1:]]
    titre = next(t for *_, t in un if re.fullmatch(r"20\d\d/20\d\d", t))
    noms = {}
    for x, y, _, _, t in un:
        if t in VILLES and x > 600 and t not in noms:   # la liste des lycées : le sigle, puis son nom sur la même ligne
            suite = sorted(w for w in un if abs(w[1] - y) < 2 and x < w[0] < x + 230 and w[4] != t)
            if suite and suite[0][0] - x > 20:
                noms[t] = " ".join(w[4] for w in suite)
    # Les colonnes : les sigles écrits debout en tête de grille, de gauche à droite.
    colonnes = sorted((w[0] + w[2]) / 2 for w in deux if w[4] in VILLES or w[4] in SITES)
    sigles = [w[4] for w in sorted((w for w in deux if w[4] in VILLES or w[4] in SITES), key=lambda w: w[0] + w[2])]
    croix = [((w[0] + w[2]) / 2, w[1]) for w in deux if w[4] == "x"]
    ys = []
    for _, y in sorted(croix, key=lambda c: c[1]):
        if not ys or y - ys[-1] > 6:
            ys.append(y)
    assert len(colonnes) == sum(n for _, n in REGIONS), "colonnes : %d" % len(colonnes)
    assert len(ys) == len(LIGNES), "lignes : %d" % len(ys)
    for (code, *_), y in zip(LIGNES, ys):
        assert code is None or any(w[4] == code and abs(w[1] - y) < 5 for w in deux), "code %s absent à sa ligne" % code
    lycees, regions = {}, [r for r, n in REGIONS for _ in range(n)]
    for s, r in zip(sigles, regions):
        c = s.split("-")[0] if s in SITES else s
        lycees.setdefault(c, {"s": c, "n": noms[c], "v": VILLES[c], "r": r, "c": []})
    for x, y in croix:
        k = min(range(len(colonnes)), key=lambda i: abs(colonnes[i] - x))
        l = min(range(len(ys)), key=lambda i: abs(ys[i] - y))
        assert abs(colonnes[k] - x) < 6 and abs(ys[l] - y) < 5
        s = sigles[k]
        cl = lycees[s.split("-")[0] if s in SITES else s]["c"]
        deja = [e for e in cl if e[0] == l]
        if deja:
            deja[0][1] = ""       # offert sur les deux sites : inutile de préciser
        else:
            cl.append([l, SITES.get(s, "")])
    # L'internat : petite grille de la première page, mêmes sigles debout, une croix en dessous.
    inter = [((w[0] + w[2]) / 2, w[1]) for w in un if re.fullmatch(r"x[12]?", w[4]) and w[1] > 700]
    tetes = [((w[0] + w[2]) / 2, w[4]) for w in un if w[4] in VILLES and w[1] > 600 and w[0] < 600]
    for x, _ in inter:
        s = min(tetes, key=lambda t: abs(t[0] - x))[1]
        lycees[s]["i"] = {"EPF": "réservé aux filles", "NOSL": "foyer de jour, le midi et après les cours"}.get(s, "oui")
    for y in lycees.values():
        y["c"].sort()
    res = {"rentree": titre, "source": URL, "lignes": [{"l": a, "v": b, "r": c, "n": d} for _, a, b, c, d in LIGNES], "lycees": list(lycees.values())}
    with open(os.path.join(ICI, "ecoles/lycees.json"), "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False, separators=(",", ":"))
    print("%d lycées, %d croix, rentrée %s, internat : %s" % (len(lycees), len(croix), titre, ", ".join(s for s in lycees if "i" in lycees[s])))


if __name__ == "__main__":
    main()
