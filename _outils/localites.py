#!/usr/bin/env python3
"""Les villages et les quartiers de chaque commune, dans _outils/localites.json.

On sait qu'on cherche à Bereldange, pas que Bereldange est dans la commune de Walferdange.
Source : registre national des localités et des rues (CACLR), administration du cadastre,
licence CC0, https://data.public.lu/fr/datasets/registre-national-des-localites-et-des-rues/
Télécharger caclr.zip, le décompresser dans un dossier vide, puis :
    python3 -I _outils/localites.py <dossier> <date du fichier, AAAA-MM-JJ>
    node _outils/pages.js
"""
import json, os, sys, unicodedata

DOSSIER, DATE = sys.argv[1], sys.argv[2]
ICI = os.path.dirname(os.path.abspath(__file__))


def lignes(f):
    with open(os.path.join(DOSSIER, f), encoding="latin1") as h:
        return [x.rstrip("\r\n") for x in h if x.strip()]


def cle(s):
    s = unicodedata.normalize("NFD", s.lower().replace("-", " ").replace("/", " "))
    return s.encode("ascii", "ignore").decode()


with open(os.path.join(ICI, "portraits.json"), encoding="utf-8") as h:
    site = {cle(c["nom"]): c["nom"] for c in json.load(h)["communes"]}
communes = {(x[92:94], x[:2]): x[2:42].strip() for x in lignes("COMMUALL")}
lieux, numeros = {n: [] for n in site.values()}, {}
for x in lignes("LOCALITE"):
    # Une date de fin en colonne 88 : le lieu n'existe plus dans le registre.
    if x[88:98].strip():
        continue
    codes = x[98:].replace("?", "")
    commune = site.get(cle(communes[(codes[10:12], codes[13:15])]))
    if not commune:
        raise SystemExit("Commune inconnue du site : " + x)
    nom = x[5:45].strip()
    numeros[x[:5]] = commune
    if cle(nom) != cle(commune) and nom not in lieux[commune]:
        lieux[commune].append(nom)
for x in lignes("QUARTIER"):
    nom, commune = x[5:45].strip(), numeros[x.rstrip()[-5:]]
    if nom not in lieux[commune]:
        lieux[commune].append(nom)
# Deux quartiers dont tout le monde parle et que la liste des localités n'a pas : la Cloche d'Or n'y est
# qu'un lieu-dit de la capitale (fichier RUE), et Belval se partage entre deux communes, comme ses gares.
for nom, ou in (("Cloche d'Or", ["Luxembourg"]), ("Belval", ["Esch-sur-Alzette", "Sanem"])):
    for commune in ou:
        if nom not in lieux[commune]:
            lieux[commune].append(nom)
# L'autre nom d'un lieu, souvent luxembourgeois (« Kaerch » pour Koerich) : pour la recherche seulement.
autres = {}
for x in lignes("ALIAS.LOCALITE"):
    commune = numeros.get(x.rstrip()[-5:])
    # « Eschweiler (Wiltz) », « Esch/Alzette » : le même lieu, écrit avec sa commune. Rien de neuf à chercher.
    if "(" in x[3:43] or "/" in x[3:43]:
        continue
    nom = x[3:43].strip().title()
    if commune and cle(nom) != cle(commune) and cle(nom) not in [cle(n) for n in lieux[commune]]:
        autres.setdefault(commune, [])
        if nom not in autres[commune]:
            autres[commune].append(nom)
for l in lieux.values():
    l.sort(key=cle)
with open(os.path.join(ICI, "localites.json"), "w", encoding="utf-8") as h:
    json.dump({"date": DATE, "lieux": lieux, "autres": autres}, h, ensure_ascii=False, indent=0)
    h.write("\n")
print(sum(map(len, lieux.values())), "lieux,", sum(map(len, autres.values())), "autres noms")
