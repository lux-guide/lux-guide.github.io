#!/usr/bin/env python3
"""Loyers et prix annoncés, par commune et par quartier de la capitale.

    python3 -I _outils/prix_logement.py            met cartes/communes_kb.js à jour
    python3 -I _outils/prix_logement.py --verifier dit seulement s'il y a du neuf

L'Observatoire de l'Habitat refait ces fichiers plusieurs fois par an, sur les
douze derniers mois. Le site avait gardé ceux de septembre alors que ceux de
décembre étaient sortis : personne ne regardait. Ensuite, lancer portraits.js,
carte_accueil.js puis pages.js (ordre dans LISEZ-MOI.md).
Demande : pip install xlrd openpyxl
"""
import io, json, os, re, sys, unicodedata, urllib.request

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "cartes", "communes_kb.js")
API = "https://data.public.lu/api/1/datasets/"
PAR_COMMUNE = [("loyers-annonces-des-logements-par-commune", "location-appartement", "loyer_appt"),
               ("prix-annonces-des-logements-par-commune", "vente-appartement", "prix_appt"),
               ("prix-annonces-des-logements-par-commune", "vente-maison", "prix_maison")]
PAR_QUARTIER = [("loyers-annonces-des-logements-a-luxembourg-ville-par-quartier", "vdl-location-appartement", "loyer_appt"),
                ("prix-annonces-des-logements-a-luxembourg-ville-par-quartier", "vdl-vente-appartement", "prix_appt"),
                ("prix-annonces-des-logements-a-luxembourg-ville-par-quartier", "vdl-vente-maison", "prix_maison")]


# Communes et quartiers que le ministère nomme autrement que le site.
NOMS = {"erpeldangesursure": "erpeldange", "redangeattert": "redangesurattert",
        # La source ne coupe pas Bonnevoie en deux : ses deux moitiés ont le même chiffre.
        "bonnevoienordverlorenkost": "bonnevoie", "bonnevoiesud": "bonnevoie", "neudorfweimershof": "neudorf",
        "pulvermuhl": "pulvermuhle", "rollingergrundbelairnord": "rollingergrund"}


def lire(u):
    return urllib.request.urlopen(u, timeout=40).read()


def cle(s):
    s = unicodedata.normalize("NFD", str(s).lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if not unicodedata.combining(c)))


def lignes(octets):
    # .xls ou .xlsx selon les fichiers : l'en-tête dit lequel.
    if octets[:2] == b"PK":
        import openpyxl
        return [["" if v is None else v for v in r]
                for r in openpyxl.load_workbook(io.BytesIO(octets), data_only=True).worksheets[0].iter_rows(values_only=True)]
    import xlrd
    f = xlrd.open_workbook(file_contents=octets).sheet_by_index(0)
    return [f.row_values(i) for i in range(f.nrows)]


def tableau(jeu, debut):
    """{nom normalisé: (nom, moyenne, moyenne au m²)} et la période du fichier « 12 derniers mois »."""
    res = [r for r in json.loads(lire(API + jeu + "/"))["resources"]
           if r["url"].split("/")[-1].startswith(debut) and "12 derniers mois" in r["title"]]
    if len(res) != 1:
        sys.exit("%s : %d fichiers « %s », un seul attendu" % (jeu, len(res), debut))
    t, periode, dedans = {}, "", False
    for r in lignes(lire(res[0]["url"])):
        v = [x for x in r if x != ""]
        texte = " ".join(str(x) for x in v)
        m = re.search(r"(?:entre le|du) (\S+ \w+ \d{4}) (?:et le|au) (\S+ \w+ \d{4})", texte)
        if m:
            periode = "du %s au %s" % m.groups()
        if v and str(v[0]).strip() in ("Commune", "Quartier"):
            # La colonne des offres peut manquer : la moyenne et le m² sont les deux dernières.
            dedans = True
        elif dedans and str(v[0] if v else "").startswith("Moyenne"):
            break
        elif dedans and len(v) >= 3:
            chiffres = [x if isinstance(x, (int, float)) else None for x in v[-2:]]
            t[cle(v[0])] = (str(v[0]).strip(), chiffres[0], chiffres[1])
    if not t or not periode:
        sys.exit("%s : tableau ou période introuvable, le fichier a changé de forme" % res[0]["url"])
    return t, periode, res[0]["last_modified"][:10]


def main():
    brut = open(BASE, encoding="utf-8", newline="").read()
    i, j = brut.index("{"), brut.rindex("}") + 1
    kb = json.loads(brut[i:j])
    ecrire = lambda k: brut[:i] + json.dumps(k, ensure_ascii=False, separators=(",", ":")) + brut[j:]
    if ecrire(kb) != brut:
        sys.exit("La base ne se réécrit pas à l'identique : ne rien toucher.")
    change, periodes = 0, set()
    for plan, zones in ((PAR_COMMUNE, kb["communes"]), (PAR_QUARTIER, kb["quartiers"]["zones"])):
        for jeu, debut, champ in plan:
            t, periode, sorti = tableau(jeu, debut)
            periodes.add(periode)
            vus, n, avec = set(), 0, 0
            for z in zones:
                k = NOMS.get(cle(z["nom"]), cle(z["nom"]))
                if k not in t:
                    print("  absent du fichier :", z["nom"], "(" + debut + ")")
                    continue
                vus.add(k)
                for ch, val in ((champ, t[k][1] and int(t[k][1] + .5)),
                                (champ + "_m2", t[k][2] and (round(t[k][2], 1) if champ.startswith("loyer") else int(t[k][2] + .5)))):
                    if isinstance(val, float) and val == int(val):
                        val = int(val)
                    if z["i"].get(ch) != val:
                        n += 1
                        if val is None:
                            z["i"].pop(ch, None)
                        else:
                            z["i"][ch] = val
                avec += t[k][1] is not None
            for k in set(t) - vus - {"luxembourgville"}:
                print("  inconnu du site :", t[k][0], "(" + debut + ")")
            change += n
            print("%s, sorti le %s, %s : %d zones avec un chiffre, %d valeurs changées" % (debut, sorti, periode, avec, n))
    if len(periodes) != 1:
        sys.exit("Les fichiers ne couvrent pas la même période : " + " / ".join(sorted(periodes)))
    kb["meta"]["sources"] = ["Observatoire de l'Habitat, prix et loyers annoncés des logements par commune, annonces %s, data.public.lu, CC0" % list(periodes)[0]
                             if s.startswith("Observatoire de l'Habitat") else s for s in kb["meta"]["sources"]]
    if "--verifier" not in sys.argv:
        open(BASE, "w", encoding="utf-8", newline="").write(ecrire(kb))
    print(change, "valeurs changées en tout")


main()
