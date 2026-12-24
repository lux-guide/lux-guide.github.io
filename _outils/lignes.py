# -*- coding: utf-8 -*-
"""Construit lignes/lignes_kb.js depuis le fichier d'horaires officiel (GTFS).

    python3 -I _outils/lignes.py gtfs-AAAAMMJJ-AAAAMMJJ.zip --date AAAA-MM-JJ [--vacances AAAA-MM-JJ]
    python3 -I _outils/lignes.py gtfs-AAAAMMJJ-AAAAMMJJ.zip --mardis

Bibliothèque standard seulement. Le nom du zip est recopié dans meta.source :
la page y lit la période de validité, il ne faut donc pas le renommer.

Ce script reprend lignes/build_lignes.py, retiré du dépôt en septembre 2026
(on le retrouve dans l'historique git). Relancé avec --tolerance 0 --attente 0
--points-non-desservis sur le fichier du 02/09/2026, pour le 08/09/2026, il
redonne la base d'alors à l'octet près, date de construction mise à part.

Sortie, window.LIGNES :
    meta      jour, source, construit, n_stops, n_routes, n_patterns, n_courses,
              tolerance et ecart (s), jour_vacances et scolaires_ecartees
    stops     identifiant -> [nom, latitude, longitude, 1 au Luxembourg ou 0]
    routes    ligne -> [type GTFS : 0 tram, 2 train, 3 bus, couleur, libellé long]
    patterns  [ligne, direction, terminus, [arrêts], [secondes depuis le départ],
               [heures de départ du premier arrêt, en secondes], tracé encodé
               (polyligne Google, 5 décimales), [rang de chaque arrêt dans le tracé]]

Options :
    --mardis                 compare les mardis du fichier, pour choisir le jour, et n'écrit rien
    --vacances AAAA-MM-JJ    un mardi de vacances scolaires : les lignes du jour choisi qui n'y
                             roulent pas sont des lignes scolaires. Celles qui sont réservées
                             aux élèves sont écartées, voir RESERVEES
    --tolerance S            écart admis entre une course et les temps de sa suite, 60 s par
                             défaut ; 0 : un seul jeu de temps par suite d'arrêts
    --attente S              à partir de S secondes de halte, 60 par défaut, l'arrêt est écrit
                             deux fois de suite, à l'arrivée et au départ ; 0 : jamais
    --points-non-desservis   garde les points où l'on ne peut ni monter ni descendre
    --sortie fichier         écrit ailleurs que dans lignes/lignes_kb.js
"""
import argparse, collections, csv, datetime, io, json, math, os, statistics, sys, zipfile

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
# Les lignes scolaires sont réservées aux élèves, sauf celles de la Ville de
# Luxembourg (AVL), ouvertes à tous : c'est ce qu'écrit mobiliteit.lu, page
# « Transport scolaire » (citée par un moteur de recherche le 24/12/2026 ; la
# page elle-même n'a pas pu être ouverte ce jour-là). Les garder toutes
# proposerait à un adulte un bus où il ne peut pas monter. Le fichier ne les
# signale pas : on les reconnaît à ce qu'elles ne roulent pas en vacances, et
# l'exploitant (agency_id) dit si elles sont ouvertes. 1 : RGTR.
RESERVEES = {"1"}
JOURS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]


def lire(z, nom):
    """Les lignes d'un fichier du zip, une à une : stop_times ne tient pas toujours en mémoire."""
    if nom not in z.namelist():
        return
    with z.open(nom) as f:
        for l in csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig")):
            yield l


def sec(s):
    # Une course d'après minuit s'écrit 24:10:00 ou 25:40:00 : on garde l'heure
    # au-delà de 86 400 s, comme les pages l'attendent.
    h, m, x = s.split(":")
    return int(h) * 3600 + int(m) * 60 + int(x)


def services(z, jour):
    """Les services du jour : le calendrier, puis ses exceptions (1 ajoute, 2 retire)."""
    ds, actifs = jour.strftime("%Y%m%d"), set()
    for c in lire(z, "calendar.txt"):
        if c[JOURS[jour.weekday()]] == "1" and c["start_date"] <= ds <= c["end_date"]:
            actifs.add(c["service_id"])
    for e in lire(z, "calendar_dates.txt"):
        if e["date"] == ds:
            (actifs.add if e["exception_type"] == "1" else actifs.discard)(e["service_id"])
    return actifs


def dans_anneau(lon, lat, anneau):
    dedans = False
    for i in range(len(anneau)):
        x1, y1 = anneau[i]
        x2, y2 = anneau[(i + 1) % len(anneau)]
        if (y1 > lat) != (y2 > lat) and x1 + (lat - y1) * (x2 - x1) / (y2 - y1) > lon:
            dedans = not dedans
    return dedans


def simplifier(pts, tol, garder):
    """Douglas-Peucker, en degrés. garder : les rangs à conserver (un par arrêt)."""
    def dist(p, a, b):
        ax, ay, bx, by, px, py = a[1], a[0], b[1], b[0], p[1], p[0]
        dx, dy = bx - ax, by - ay
        if dx == 0 and dy == 0:
            return math.hypot(px - ax, py - ay)
        t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
        return math.hypot(px - (ax + t * dx), py - (ay + t * dy))
    out = set(garder) | {0, len(pts) - 1}
    bornes = sorted(out)
    pile = list(zip(bornes, bornes[1:]))
    while pile:
        a, b = pile.pop()
        dm, im = -1, -1
        for i in range(a + 1, b):
            d = dist(pts[i], pts[a], pts[b])
            if d > dm:
                dm, im = d, i
        if dm > tol:
            out.add(im)
            pile += [(a, im), (im, b)]
    return sorted(out)


def encoder(pts):
    out, plat, plon = [], 0, 0
    for lat, lon in pts:
        for v, pv in ((lat, plat), (lon, plon)):
            d = int(round(v * 1e5)) - int(round(pv * 1e5))
            d = ~(d << 1) if d < 0 else d << 1
            while d >= 0x20:
                out.append(chr((0x20 | (d & 0x1f)) + 63))
                d >>= 5
            out.append(chr(d + 63))
        plat, plon = lat, lon
    return "".join(out)


def plus_proche(pts, la, lo, debut):
    mieux, rang, c = 1e18, debut, math.cos(math.radians(la))
    for i in range(debut, len(pts)):
        d = (pts[i][0] - la) ** 2 + ((pts[i][1] - lo) * c) ** 2
        if d < mieux:
            mieux, rang = d, i
    return rang


def medianes(courses):
    """Temps depuis le départ, à l'arrivée à chaque arrêt : la médiane des courses."""
    return [int(statistics.median(c["t"][i] for c in courses)) for i in range(len(courses[0]["t"]))]


def profils(courses, tol):
    """Range les courses d'une même suite d'arrêts par temps de parcours.

    Un bus met plus longtemps à 7 h 30 qu'à 21 h : avec un seul jeu de temps
    pour la journée, l'heure affichée en bout de ligne pouvait être fausse de
    plusieurs minutes. On coupe donc un groupe en deux tant qu'une course
    s'écarte de la médiane de plus de tol secondes à un arrêt : à l'arrêt où
    les temps diffèrent le plus, au plus grand vide entre deux temps voisins,
    et au milieu quand les vides se valent.
    """
    if tol <= 0:
        return [courses]
    med = medianes(courses)
    if all(abs(c["t"][i] - med[i]) <= tol for c in courses for i in range(len(med))):
        return [courses]
    etendue = [max(c["t"][i] for c in courses) - min(c["t"][i] for c in courses) for i in range(len(med))]
    k = etendue.index(max(etendue))
    vals = sorted(set(c["t"][k] for c in courses))
    milieu = (vals[0] + vals[-1]) / 2
    n = max(range(1, len(vals)), key=lambda i: (vals[i] - vals[i - 1], -abs((vals[i] + vals[i - 1]) / 2 - milieu)))
    seuil = vals[n]
    return (profils([c for c in courses if c["t"][k] < seuil], tol) +
            profils([c for c in courses if c["t"][k] >= seuil], tol))


def centile(tries, p):
    return tries[min(len(tries) - 1, int(p * len(tries)))]


def mardis(z):
    """Les courses de chaque mardi, par mode et pour chaque ligne de train, pour choisir le jour de référence."""
    noms, types = {}, {}
    for r in lire(z, "routes.txt"):
        noms[r["route_id"]], types[r["route_id"]] = r["route_short_name"] or r["route_long_name"], int(r["route_type"])
    par = collections.defaultdict(collections.Counter)
    for t in lire(z, "trips.txt"):
        r = t["route_id"]
        cle = {0: "tram", 2: "train " + noms[r]}.get(types[r], "bus")
        par[t["service_id"]][cle] += 1
    bornes = [(c["start_date"], c["end_date"]) for c in lire(z, "calendar.txt")]
    d = datetime.datetime.strptime(min(b[0] for b in bornes), "%Y%m%d").date()
    fin = datetime.datetime.strptime(max(b[1] for b in bornes), "%Y%m%d").date()
    while d <= fin:
        if d.weekday() == 1:
            n = collections.Counter()
            for s in services(z, d):
                n += par[s]
            print(d, "%6d courses" % sum(n.values()), " ".join("%s %d" % x for x in sorted(n.items())))
        d += datetime.timedelta(days=1)


def main():
    ap = argparse.ArgumentParser(description="Base des lignes depuis le GTFS national")
    ap.add_argument("zip")
    ap.add_argument("--date", type=datetime.date.fromisoformat)
    ap.add_argument("--vacances", type=datetime.date.fromisoformat)
    ap.add_argument("--mardis", action="store_true")
    ap.add_argument("--tolerance", type=int, default=60)
    ap.add_argument("--attente", type=int, default=60)
    ap.add_argument("--points-non-desservis", action="store_true")
    ap.add_argument("--sortie", default=os.path.join(RACINE, "lignes", "lignes_kb.js"))
    a = ap.parse_args()
    z = zipfile.ZipFile(a.zip)
    if a.mardis:
        return mardis(z)
    if not a.date:
        ap.error("--date est nécessaire (--mardis aide à choisir le jour)")

    with open(os.path.join(RACINE, "lignes", "lu_polygon.json"), encoding="utf-8") as f:
        anneau = json.load(f)
    stops, parent = {}, {}
    for s in lire(z, "stops.txt"):
        try:
            la, lo = float(s["stop_lat"]), float(s["stop_lon"])
        except ValueError:
            continue
        stops[s["stop_id"]] = [s["stop_name"], round(la, 6), round(lo, 6), 1 if dans_anneau(lo, la, anneau) else 0]
        if s.get("parent_station"):
            parent[s["stop_id"]] = s["parent_station"]
    # Un quai rattaché à une gare compte pour elle. Le fichier luxembourgeois
    # n'emploie pas ce champ (décembre 2026) ; s'il s'y mettait, chaque quai
    # deviendrait sinon un arrêt de plus.
    gare = lambda i: parent[i] if parent.get(i) in stops else i

    # Une ligne est son nom court : le fichier donne plusieurs identifiants à
    # une même ligne, et les pages ne connaissent que le nom.
    routes, court, exploitant = {}, {}, {}
    for r in lire(z, "routes.txt"):
        nom = r["route_short_name"] or r["route_long_name"]
        court[r["route_id"]] = nom
        exploitant[nom] = r["agency_id"]
        routes.setdefault(nom, [int(r["route_type"]), r.get("route_color", ""), r.get("route_long_name", "")])

    actifs = services(z, a.date)
    vacances = services(z, a.vacances) if a.vacances else set()
    trips, enVacances = {}, set()
    for t in lire(z, "trips.txt"):
        if t["service_id"] in actifs:
            trips[t["trip_id"]] = t
        if t["service_id"] in vacances:
            enVacances.add(court[t["route_id"]])

    scolaires = set(court[t["route_id"]] for t in trips.values()) - enVacances if a.vacances else set()
    ecartees = set(l for l in scolaires if exploitant[l] in RESERVEES)
    trips = {k: t for k, t in trips.items() if court[t["route_id"]] not in ecartees}
    if not a.vacances:
        print("Attention : sans --vacances, les lignes réservées aux élèves restent dans la base.")

    passages, nonDesservis = collections.defaultdict(list), 0
    for r in lire(z, "stop_times.txt"):
        if r["trip_id"] not in trips:
            continue
        # Ni montée ni descente : c'est un point de passage (la frontière sur
        # une ligne de train), pas un arrêt. Le garder faisait proposer
        # « Bettembourg-frontière » comme un lieu où prendre le train.
        if r.get("pickup_type") == "1" and r.get("drop_off_type") == "1" and not a.points_non_desservis:
            nonDesservis += 1
            continue
        passages[r["trip_id"]].append((int(r["stop_sequence"]), gare(r["stop_id"]), sec(r["departure_time"]), sec(r["arrival_time"])))

    # Une course peut être donnée par intervalle (« toutes les 6 minutes de 6 h
    # à 9 h ») au lieu d'une heure : on la répète à chaque départ. Le fichier
    # est vide en décembre 2026.
    frequences = collections.defaultdict(list)
    for f in lire(z, "frequencies.txt"):
        if f["trip_id"] in trips:
            frequences[f["trip_id"]] += range(sec(f["start_time"]), sec(f["end_time"]), int(f["headway_secs"]))

    # Les suites : une ligne et une suite d'arrêts. Dans une suite, les courses.
    suites, doubles = collections.defaultdict(list), 0
    for tid, st in passages.items():
        st.sort()
        if len(st) < 2:
            continue
        t, dep = trips[tid], st[0][2]
        # La base ne garde qu'une heure par arrêt, celle de l'arrivée. Un train
        # qui attend cinq minutes à Luxembourg y repart plus tard : l'arrêt est
        # alors écrit deux fois, on descend au premier passage et l'on monte au
        # second. suite : (arrêt, heure écrite, heure de départ réelle).
        suite = []
        for i, x in enumerate(st):
            halte = 0 < i < len(st) - 1 and a.attente and x[2] - x[3] >= a.attente
            suite.append((x[1], x[3] - dep, (x[3] if halte else x[2]) - dep))
            if halte:
                suite.append((x[1], x[2] - dep, x[2] - dep))
        for d in frequences.get(tid, [dep]):
            suites[(court[t["route_id"]], tuple(x[0] for x in suite))].append({
                "d": d, "t": [x[1] for x in suite], "q": [x[2] for x in suite],
                "sens": t.get("direction_id") or "0", "vers": t.get("trip_headsign", ""), "trace": t.get("shape_id", "")})

    def courant(l):
        return collections.Counter(l).most_common(1)[0][0]

    besoin = {k: courant([c["trace"] for c in cs if c["trace"]] or [""]) for k, cs in suites.items()}
    voulus, traces = set(besoin.values()), collections.defaultdict(list)
    for r in lire(z, "shapes.txt"):
        if r["shape_id"] in voulus:
            traces[r["shape_id"]].append((int(r["shape_pt_sequence"]), float(r["shape_pt_lat"]), float(r["shape_pt_lon"])))
    traces = {k: [p[1:] for p in sorted(v)] for k, v in traces.items()}

    patterns, ecartsA, ecartsD, nCourses = [], [], [], 0
    for (nom, sids), cs in suites.items():
        enc, rangs = "", []
        pts = traces.get(besoin[(nom, sids)])
        if pts and len(pts) >= 2:
            ancres, k = [], 0
            for sid in sids:
                k = plus_proche(pts, stops[sid][1], stops[sid][2], k)
                ancres.append(k)
            garde = simplifier(pts, 20 / 111000.0, ancres)     # vingt mètres
            pos = {v: i for i, v in enumerate(garde)}
            enc, rangs = encoder([pts[i] for i in garde]), [pos[i] for i in ancres]
        sens, total = int(courant([c["sens"] for c in cs])), len(cs)
        for g in sorted(profils(cs, a.tolerance), key=lambda g: (-len(g), min(c["d"] for c in g))):
            med, deps = medianes(g), sorted(set(c["d"] for c in g))
            # Deux courses de même ligne, mêmes arrêts et même heure (un bus
            # doublé) font un seul départ pour le voyageur.
            doubles += len(g) - len(deps)
            nCourses += len(deps)
            for c in g:
                ecartsA += [abs(c["t"][i] - med[i]) for i in range(1, len(med))]
                ecartsD += [abs(c["q"][i] - med[i]) for i in range(1, len(med) - 1)]
            patterns.append((nom, sens, -total, [nom, sens, courant([c["vers"] for c in g]), list(sids), med, deps, enc, rangs]))
    # Les profils d'une même suite restent côte à côte : le tracé répété se comprime presque entièrement.
    patterns.sort(key=lambda p: p[:3])
    patterns = [p[3] for p in patterns]

    servis = set(s for p in patterns for s in p[3])
    lignes = set(p[0] for p in patterns)
    stops = {k: v for k, v in stops.items() if k in servis}
    routes = {k: v for k, v in routes.items() if k in lignes}
    ecartsA.sort()
    ecartsD.sort()
    meta = {
        "jour": a.date.isoformat(), "source": os.path.basename(a.zip), "construit": datetime.date.today().isoformat(),
        "n_stops": len(stops), "n_routes": len(routes), "n_patterns": len(patterns), "n_courses": nCourses,
    }
    if a.tolerance > 0:
        # L'écart, en secondes, entre l'heure officielle d'arrivée à un arrêt et celle que donne la base.
        meta["tolerance"] = a.tolerance
        meta["ecart"] = {"median": centile(ecartsA, .5), "p95": centile(ecartsA, .95), "max": ecartsA[-1]}
    if a.vacances:
        meta["jour_vacances"] = a.vacances.isoformat()
        meta["scolaires_ecartees"] = len(ecartees)
    with open(a.sortie, "w", encoding="utf-8", newline="\n") as f:
        f.write("window.LIGNES=" + json.dumps({"meta": meta, "stops": stops, "routes": routes, "patterns": patterns},
                                               ensure_ascii=False, separators=(",", ":")) + ";\n")

    print(json.dumps(meta, ensure_ascii=False))
    if a.vacances:
        print("lignes scolaires écartées, réservées aux élèves : %d ; gardées, ouvertes à tous : %s" % (
            len(ecartees), " ".join(sorted(scolaires - ecartees))))
    print("suites d'arrêts %d, courses en double %d, passages non desservis écartés %d" % (len(suites), doubles, nonDesservis))
    for nom, e in (("arrivée", ecartsA), ("départ (arrêts intermédiaires)", ecartsD)):
        print("écart à l'horaire, %s : médiane %d s, 95 %% %d s, 99 %% %d s, pire %d s, plus de deux minutes %.2f %%" % (
            nom, centile(e, .5), centile(e, .95), centile(e, .99), e[-1], 100 * sum(x > 120 for x in e) / len(e)))
    print("%s : %d octets" % (os.path.normpath(a.sortie), os.path.getsize(a.sortie)))


if __name__ == "__main__":
    sys.exit(main())
