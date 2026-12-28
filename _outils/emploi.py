#!/usr/bin/env python3
"""Les offres déclarées à l'ADEM, par métier, sur douze mois.
    python3 -I _outils/emploi.py        télécharge les fichiers du mois (290 Mo, une minute) et réécrit travail/metiers.json
Source : « Chiffres-clés de l'ADEM », data.public.lu, domaine public (CC0), mis à jour chaque mois.
Ce sont des postes déclarés et des nombres de personnes, jamais des annonces ni des noms.
Puis : node _outils/pages.js."""
import csv, json, os, re, subprocess, sys, collections as C
ICI = os.path.dirname(os.path.abspath(__file__)); SORTIE = os.path.join(ICI, "../travail/metiers.json")
CACHE = os.environ.get("CACHE_EMPLOI", "/tmp")
JEU = "https://data.public.lu/api/1/datasets/chiffres-cles-de-ladem/"
# Liste 2026 des métiers très en pénurie, ADEM, https://adem.public.lu/dam-assets/fr/publications/adem/metiers-penurie.pdf (lue le 28 décembre 2026).
PENURIE = "C1202 C1206 C1301 F1610 H1206 H1502 I1304 I1310 I1606 J1501 J1506 K1201 K1202 K1207 K1903 M1201 M1202 M1801 M1802 M1805".split()
def prendre(url, nom):
    f = os.path.join(CACHE, nom)
    if not os.path.exists(f): subprocess.run(["curl", "-sSL", "--fail", "--compressed", "-m", "600", "-o", f, url], check=True)
    return csv.reader(open(f, encoding="utf-8"))
jeu = json.loads(subprocess.check_output(["curl", "-sSL", "--fail", "-m", "60", JEU]))
urls = {r["url"].rsplit("/", 1)[1]: r["url"] for r in jeu["resources"]}
R = prendre(urls["offres-details.csv"], "offres-details.csv"); h = next(R); i = {k: n for n, k in enumerate(h)}
lignes = [r for r in R if r[0] >= "2023"]
mois = sorted({r[0] for r in lignes}); fin = mois[-1]; an, avant = set(mois[-12:]), set(mois[-24:-12])
assert len(avant) == 12
T = C.Counter(); M = {}; F = C.defaultdict(lambda: [0, 0, ""]); V = C.Counter(); libre2 = C.Counter()
for r in lignes:
    p, s, d = int(r[i["Postes_declares"]] or 0), int(r[i["Stock_postes_vacants"]] or 0), r[0]
    k = r[i["ROME_metier"]]
    if d in an: T["an"] += p; F[r[i["ROME_niveau1"]]][0] += p; V[r[i["Nom_commune"]]] += p
    if d in avant: T["avant"] += p; F[r[i["ROME_niveau1"]]][1] += p
    if d == fin: T["libres"] += s; libre2[r[i["ROME_niveau2"]]] += s
    F[r[i["ROME_niveau1"]]][2] = r[i["ROME_niveau1_libelle"]]
    if not k or (d not in an and d not in avant): continue
    m = M.setdefault(k, {"n": r[i["ROME_metier_libelle"]].strip(), "f": k[0], "d": r[i["ROME_niveau2"]], "a": 0, "b": 0, "l": 0, "ap": C.Counter(), "v": C.Counter()})
    if d in an: m["a"] += p; m["ap"][r[i["ROME_Appellation"]]] += p; m["v"][r[i["Nom_commune"]]] += p
    else: m["b"] += p
    if d == fin: m["l"] += s
D = prendre(urls["de-metier.csv"], "de-metier.csv"); h2 = next(D); j = {k: n for n, k in enumerate(h2)}
jour = "-".join(reversed(fin.split("-"))); Dm = C.Counter(); Dn = {}
for r in D:
    Dn[r[j["ROME_niveau2"]]] = r[j["ROME_niveau2_libelle"]].strip()
    if r[0] == jour and r[j["Groupe"]] == "Résidents disponibles": Dm[r[j["ROME_niveau2"]]] += int(r[j["Personnes"]] or 0)
assert Dm, "aucun demandeur au " + jour
metiers = []
for k, m in M.items():
    if m["a"] < 5: continue  # sous cinq postes par an, un chiffre par métier ne dit plus rien
    noms = [x for x, n in m["ap"].most_common(8) if x and n > 0]
    ville = m["v"]["Luxembourg"]
    metiers.append({"n": m["n"], "f": m["f"], "d": m["d"], "a": m["a"], "b": m["b"], "l": m["l"], "v": round(100 * ville / m["a"]), "p": int(k in PENURIE), "ap": noms})
metiers.sort(key=lambda x: (-x["a"], x["n"]))
assert not [k for k in PENURIE if k not in M], "code de pénurie inconnu"
sortie = {"fin": fin, "an": T["an"], "avant": T["avant"], "libres": T["libres"], "ville": V["Luxembourg"],
  "familles": sorted([[k, v[2], v[0], v[1]] for k, v in F.items() if k], key=lambda x: -x[2]),
  "domaines": {k: [n, libre2[k], Dm[k]] for k, n in sorted(Dn.items()) if k}, "metiers": metiers}
with open(SORTIE, "w", encoding="utf-8") as f: json.dump(sortie, f, ensure_ascii=False, separators=(",", ":")); f.write("\n")
print(fin, T, len(metiers), "métiers,", os.path.getsize(SORTIE), "octets")
