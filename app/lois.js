// La recherche dans les lois, page lois/.
//
// Les textes viennent de Legilux (_outils/lois.js) et ne se chargent qu'à la
// première recherche. Tout se passe dans le navigateur : la question n'est
// envoyée nulle part. La page montre le texte officiel et son lien, jamais un
// résumé fait ici : une loi résumée par une machine n'engage personne.
//
// Adresses : #q=mots pour une recherche, #bail/art_3 pour un article.
(function () {
  "use strict";
  var zone = document.getElementById("lois"); if (!zone) return;
  var form = zone.querySelector("form"), champ = form.querySelector("input[type=search]"), choix = form.querySelector("select"), res = zone.querySelector(".lo-res"), etat = zone.querySelector(".lo-etat");
  var INDEX = null, TEXTES = {}, N = 8, montre = N, tour = 0;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function jour(d) { var x = d.split("-"); return (+x[2] === 1 ? "1er" : +x[2]) + " " + ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][x[1] - 1] + " " + x[0]; }
  // Sans accent, et de la même longueur que l'original : les positions trouvées
  // dans l'un servent à surligner dans l'autre.
  function plat(s) {
    return String(s).toLowerCase().replace(/[àáâãäåçèéêëìíîïñòóôõöùúûüýÿ’]/g, function (c) { return c === "’" ? "'" : c.normalize("NFD").charAt(0); });
  }

  // Le mot de tous les jours, puis celui de la loi. On cherche l'un et l'autre.
  var PROCHES = [
    ["proprio proprietaire loueur", "bailleur"], ["locataire", "preneur"], ["caution depot", "garantie locative"], ["appartement appart maison studio", "logement"], ["expulsion expulser virer", "deguerpissement"],
    ["patron boss chef entreprise", "employeur"], ["employe salarie", "salarie"], ["vire renvoye renvoi licencier licencie", "licenciement"], ["demissionner demission", "resiliation"], ["conges vacances", "conge"], ["paie paye salaire", "salaire"],
    ["maladie malade", "incapacite de travail"], ["enceinte grossesse maternite", "maternite"], ["nounou creche garderie", "accueil"], ["papiers visa permis", "titre de sejour"],
    ["conjoint epoux mari femme", "conjoint"], ["pacs pacse", "partenariat"], ["naturalisation passeport", "nationalite"], ["divorcer", "divorce"], ["heritage heriter testament", "succession"], ["remboursement rembourser", "remboursement"],
    ["retracter retractation annuler", "retractation"], ["garantie panne defaut", "conformite"], ["degats", "sinistre"], ["bourse bourses", "aide financiere"], ["demenager demenagement", "changement de residence"], ["augmentation augmenter hausse", "augmentation"], ["augmentation augmenter hausse", "adaptation"], ["rendre recuperer restituer", "restitution"],
    ["luxembourgeois luxembourgeoise", "nationalite"], ["violences violence conjugales", "violence domestique"], ["travailler", "travail"], ["arnaque arnaquer", "pratique deloyale"], ["dette dettes", "creance"]
  ];
  // L'article de base de chaque grand sujet, lu un par un : il passe devant ceux
  // qui répètent les mêmes mots pour un cas particulier. Trié sur la question.
  var REPERES = [
    [/(augment|hausse|adapt|plafond|maxim|trop cher|legal).*loyer|loyer.*(augment|hausse|plafond|maxim|legal|trop|cher)/, "bail/art_3"], [/(contest|baisse|reduction|reduire).*loyer/, "bail/art_8"], [/garantie locative|caution/, "bail/art_5"], [/(resili|fin|duree|quitter|conge).*bail/, "bail/art_12"],
    [/(pas|non|jamais|date|retard).*(paie|paye|paiement|salaire)|(paie|paye|salaire).*(pas|non|retard|impaye|date)/, "travail/art_l_221-1"], [/heures? sup/, "travail/art_l_211-22"], [/heures? sup/, "travail/art_l_211-27"], [/periode d.essai/, "travail/art_l_121-5"], [/(maladie|malade).*(travail|employeur|patron)|(travail|employeur|patron).*(maladie|malade)/, "travail/art_l_121-6"],
    [/licenci/, "travail/art_l_124-3"], [/licenci.*(abus|injust|contest)|(abus|contest|injust).*licenci/, "travail/art_l_124-11"], [/(jours?|combien|nombre|duree).*(conge|vacances)|conges? annuel/, "travail/art_l_233-4"], [/conge.*(mariage|deces|pacs|naissance)|conge extraordinaire/, "travail/art_l_233-16"], [/conge parental/, "travail/art_l_234-43"],
    [/naturalis|(devenir|obtenir|avoir|demander).*(luxembourgeois|nationalite)/, "nationalite/art_14"], [/(test|examen|langue|epreuve).*(luxembourgeois|nationalite)/, "nationalite/art_15"], [/retract/, "consommation/art_l_222-9"], [/garantie.*(produit|achat|legale|appareil)|(produit|appareil).*(casse|panne|defaut)/, "consommation/art_l_212-5"],
    [/resili.*assur/, "assurance/art_38"], [/pacs|(declar|faire|conclure).*partenariat/, "partenariat/art_3"], [/(rompre|fin|rupture|annuler).*(pacs|partenariat)/, "partenariat/art_13"]
  ];
  // Presque tous les articles nomment ces personnes : elles comptent peu.
  var ACTEURS = " patron boss chef entreprise employeur employe salarie proprio proprietaire bailleur locataire preneur personne ";
  var VIDES = " le la les l un une des de du d au aux et ou a en pour dans sur par avec est sont il elle je tu nous vous ils que qui quoi comment quand combien quel quelle quels quelles dois doit puis peux peut mon ma mes ce cette ces son sa ses y n s m t j qu c faut etre avoir ai as ne pas plus si sans on me se luxembourg loi lois article droit droits legal legale faire fait temps ";

  function radical(m) { return m.length < 5 ? m : m.replace(/(issements?|ements?|ations?|itions?|eurs?|euses?|ees?|es|er|ir|ez|ent|s|e)$/, function (f, g, i) { return i >= 4 ? "" : f; }); }
  function lire(q) {
    var p = plat(q), num = /(?:^|[^a-z0-9])(?:art(?:icle)?\.?\s*)?(l\.?\s*)?(\d{1,4}(?:-\d+)*(?:bis|ter|quater|quinquies)?)(?=$|[^a-z0-9-])/.exec(p);
    var termes = [];
    p.replace(/[a-z0-9-]+/g, function (m) {
      m = m.replace(/^-+|-+$/g, "");
      if (m.length < 3 && !/^\d+$/.test(m) || VIDES.indexOf(" " + m + " ") >= 0 || num && num[2] === m) return;
      var alt = [m];
      PROCHES.forEach(function (x) { if ((" " + x[0] + " ").indexOf(" " + m + " ") >= 0 || radical(x[1]) === radical(m)) alt.push(x[1]); });
      var motifs = alt.map(function (a) { return a.split(" ").map(radical).join("[a-z]* "); }).filter(function (a, i, l) { return l.indexOf(a) === i; });
      var re = new RegExp("(^|[^a-z0-9])(" + motifs.join("|") + ")[a-z]*", "g");
      re.force = ACTEURS.indexOf(" " + m + " ") >= 0 ? .25 : 1; termes.push(re);
    });
    return { reperes: REPERES.filter(function (x) { return x[0].test(p); }).map(function (x) { return x[1]; }), num: num ? num[2] : "", termes: termes, vide: !termes.length && !num };
  }

  function charger(ids) {
    var reste = ids.filter(function (i) { return !TEXTES[i]; });
    var ko = reste.reduce(function (s, i) { return s + INDEX[i].ko; }, 0);
    // Le serveur compresse : ce qui voyage pèse environ un cinquième.
    if (reste.length) etat.textContent = "Chargement des textes" + (ko > 700 ? ", environ " + (ko / 5000).toFixed(1).replace(".", ",") + " Mo" : "") + "…";
    return Promise.all(reste.map(function (i) {
      return fetch("textes/" + i + ".json?v=" + INDEX[i].date).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (a) {
        TEXTES[i] = a.map(function (x) { return { loi: i, num: x[0], chemin: x[1], texte: x[2], id: x[3], p: plat(x[2]), c: plat(x[1]), n: plat(x[0]).replace(/^art(icle|\.)?\s*(l\.?\s*)?/, "").replace(/\s/g, "") }; });
      });
    }));
  }

  function compter(re, s) { re.lastIndex = 0; var n = 0; while (re.exec(s)) n++; return n; }
  function chercher(q, ids) {
    var arts = []; ids.forEach(function (i) { arts = arts.concat(TEXTES[i] || []); });
    var notes = arts.map(function () { return 0; }), vus = arts.map(function () { return 0; }), total = 0;
    q.termes.forEach(function (re) {
      // Le mot est dans le nom de la loi, « bail », « assurance » : toute la loi en parle.
      var nom = {}; ids.forEach(function (i) { nom[i] = compter(re, plat(INDEX[i].nom + " " + INDEX[i].titre)) ? 1 : 0; });
      var tf = arts.map(function (a) { return compter(re, a.p) + 3 * Math.min(1, compter(re, a.c)); }), df = tf.filter(Boolean).length;
      tf = tf.map(function (n, k) { return n + nom[arts[k].loi]; });
      // Un mot rare pèse plus ; un long article ne gagne pas parce qu'il est long.
      var poids = Math.log(1 + arts.length / (df + .5)) * re.force; total += poids;
      tf.forEach(function (n, k) { if (n) { notes[k] += poids * n * 2.2 / (n + 1.2 * (.4 + .6 * arts[k].p.length / 1200)); vus[k] += poids; } });
    });
    return arts.map(function (a, k) {
      var s = total ? notes[k] * Math.pow(vus[k] / total, 2) : 0;
      if (q.num && a.n === q.num) s += q.termes.length ? 12 : 20;
      if (q.reperes.indexOf(a.loi + "/" + a.id) >= 0) s += 40;
      return { a: a, s: s };
    }).filter(function (x) { return x.s > 0 && (!total || q.num || x.s > total * .25); }).sort(function (x, y) { return y.s - x.s; });
  }

  // Texte échappé, mots trouvés surlignés.
  function surligner(t, q) {
    var p = plat(t), m = [], h = "", i = 0;
    q.termes.forEach(function (re) { var r; re.lastIndex = 0; while ((r = re.exec(p))) m.push([r.index + r[1].length, r.index + r[0].length]); });
    m.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { if (x[0] < i) return; h += esc(t.slice(i, x[0])) + "<mark>" + esc(t.slice(x[0], x[1])) + "</mark>"; i = x[1]; });
    return h + esc(t.slice(i));
  }
  function extrait(a, q) {
    var mieux = 0, note = -1, l = a.texte.split("\n");
    l.forEach(function (x, k) { var p = plat(x), s = q.termes.reduce(function (n, re) { return n + (compter(re, p) ? 1 : 0); }, 0); if (s > note) { note = s; mieux = k; } });
    var t = l[mieux];
    if (t.length > 420) {
      var p = plat(t), pos = q.termes.reduce(function (n, re) { re.lastIndex = 0; var r = re.exec(p); return r && r.index < n ? r.index : n; }, t.length);
      var d = pos === t.length || pos < 160 ? 0 : t.indexOf(" ", pos - 120) + 1, f = t.length > d + 400 ? t.lastIndexOf(" ", d + 400) : t.length;
      t = (d ? "… " : "") + t.slice(d, f) + (f < t.length ? " …" : "");
    }
    return t;
  }
  function carte(a, q, ouvert) {
    var L = INDEX[a.loi], court = extrait(a, q), entier = court === a.texte;
    var corps = "<div class=\"lo-texte\">" + a.texte.split("\n").map(function (x) { return "<p>" + surligner(x, q) + "</p>"; }).join("") + "</div>";
    return '<li><p class="lo-loi">' + esc(L.nom) + "</p><h3>" + esc(a.num) + "</h3>" + (a.chemin ? '<p class="lo-chemin">' + esc(a.chemin) + "</p>" : "") +
      (ouvert || entier ? corps : "<blockquote>" + surligner(court, q) + "</blockquote><details><summary>Lire l'article entier</summary>" + corps + "</details>") +
      '<p class="lo-liens"><a href="' + esc(L.lien) + '" target="_blank" rel="noopener">Texte officiel sur Legilux</a><a href="#' + a.loi + "/" + encodeURIComponent(a.id) + '">Lien vers cet article</a><span>Version du ' + jour(L.date) + "</span></p></li>";
  }

  function ids() { var v = choix.value; return Object.keys(INDEX).filter(function (i) { return !v || i === v || INDEX[i].theme === v; }); }
  function rate(moi) { return function () { if (moi === tour) etat.textContent = "Les textes n'ont pas pu être chargés. Vérifiez votre connexion et recommencez."; }; }
  function lancer(garder) {
    var brut = champ.value.trim(), q = lire(brut), moi = ++tour;
    if (!garder) montre = N;
    if (!brut) { res.innerHTML = ""; etat.textContent = ""; return; }
    if (q.vide) { res.innerHTML = ""; etat.textContent = "Ajoutez un mot plus précis, par exemple « préavis » ou « garantie »."; return; }
    var l = ids();
    return charger(l).then(function () {
      if (moi !== tour) return;
      var r = chercher(q, l);
      etat.textContent = r.length ? (r.length > 200 ? "Plus de 200 articles, les plus proches d'abord." : r.length + (r.length > 1 ? " articles, les plus proches d'abord." : " article.")) : "Aucun article ne contient ces mots. Essayez le mot de la loi : « bailleur » pour propriétaire, « congé » pour vacances.";
      res.innerHTML = "<ol>" + r.slice(0, montre).map(function (x) { return carte(x.a, q); }).join("") + "</ol>" + (r.length > montre ? '<button type="button" class="btn lo-plus">Voir plus d\'articles</button>' : "");
    }).catch(rate(moi));
  }
  function ouvrir() {
    var h = location.hash.slice(1), m; try { h = decodeURIComponent(h); } catch (e) { /* adresse abîmée : prise telle quelle */ }
    if (h.indexOf("q=") === 0) {
      champ.value = h.slice(2); choix.value = "";
      // La question ne reste pas dans l'adresse : elle n'a pas à être mesurée ni partagée par mégarde.
      history.replaceState(null, "", location.pathname); lancer();
    } else if (h.indexOf("texte=") === 0 && INDEX[h.slice(6)]) {
      // Venu d'une fiche : la recherche se fait dans la loi dont elle parle.
      choix.value = h.slice(6); champ.focus();
    } else if ((m = /^([a-z-]+)\/(.+)$/.exec(h)) && INDEX[m[1]]) {
      var moi = ++tour;
      charger([m[1]]).then(function () {
        if (moi !== tour) return;
        var a = TEXTES[m[1]].filter(function (x) { return x.id === m[2]; })[0];
        etat.textContent = a ? "" : "Cet article n'existe pas dans la version actuelle.";
        res.innerHTML = a ? "<ol>" + carte(a, lire(""), true) + "</ol>" : "";
        if (a) zone.scrollIntoView();
      }).catch(rate(moi));
    }
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); lancer(); });
  choix.addEventListener("change", function () { lancer(); });
  zone.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("lo-plus")) {
      var avant = montre; montre += N; lancer(true).then(function () { var x = res.querySelectorAll("li")[avant]; if (x) { x.tabIndex = -1; x.focus({ preventScroll: true }); } });
    } else if (b.hasAttribute("data-ex")) { champ.value = b.textContent; choix.value = ""; lancer(); }
  });
  window.addEventListener("hashchange", ouvrir);
  fetch("textes/index.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (x) { INDEX = x; zone.hidden = false; ouvrir(); }).catch(function () { /* la liste des lois, avec ses liens, reste lisible */ });
})();
