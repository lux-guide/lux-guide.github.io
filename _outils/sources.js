// Le registre des sources : quelles pages officielles le site cite, qui en
// dépend, et ce qui a bougé depuis la dernière lecture.
//
//   node _outils/sources.js              relève les sources et ouvre chaque page
//   node _outils/sources.js --liste      relève seulement, sans aller sur Internet
//   node _outils/sources.js --lu <motif> [date]   « j'ai relu ces pages » : les retire
//                                        de la liste à relire (AAAA-MM-JJ, aujourd'hui sinon)
//   node _outils/sources.js --historique <motif>  tout ce qui est arrivé à une page
//
// Trois fichiers dans sources/ :
//   registre.json     l'état de chaque page : réponse, dernière modification, empreinte
//   historique.jsonl  une ligne par événement, on ajoute, on n'efface jamais
//   A_RELIRE.md       le travail à faire, écrit par ce script
//
// Une page qui répond n'est pas une page juste. Ce qui compte est l'empreinte de
// son texte : quand elle change, ce que le site en a tiré est à relire. Le script
// ne corrige rien, il dit où regarder et quelles fiches en dépendent.

"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto"), cp = require("child_process");
var RACINE = path.join(__dirname, ".."), DOSSIER = path.join(RACINE, "sources");
var REG = path.join(DOSSIER, "registre.json"), HIST = path.join(DOSSIER, "historique.jsonl"), RELIRE = path.join(DOSSIER, "A_RELIRE.md");
var args = process.argv.slice(2), JOUR = new Date().toISOString().slice(0, 10);

// ---------- 1. Relever ce que le site cite ----------
function relever() {
  var w = { location: { hash: "" }, addEventListener: function () {} }; w.window = w;
  var doc = { readyState: "loading", getElementById: function () { return null; }, querySelector: function () { return null; }, addEventListener: function () {} };
  var c = vm.createContext({ window: w, document: doc, location: w.location, setTimeout: function () {} });
  ["app/fiches/vehicule.js", "app/kb.js", "app/avantages.js", "app/lettres.js", "app/echeances.js"].forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^\ufeff/, ""), c, { filename: f });
  });
  var S = {};
  function noter(u, titre, ou) {
    u = u.replace(/#.*$/, "").replace(/[,;.:]+$/, "");
    var s = S[u] = S[u] || { titre: "", ou: [] };
    if (titre && !s.titre) s.titre = titre.replace(/ \((page|pages|texte)[^)]*\)$/, "");
    if (s.ou.indexOf(ou) < 0) s.ou.push(ou);
  }
  w.KB.fiches.forEach(function (f) {
    f.sources.forEach(function (s) { noter(s.u, s.t, "fiche/" + f.id); });
    // Les adresses citées ailleurs dans la fiche : étapes, tableaux, encadrés.
    (JSON.stringify(f).match(/https?:\/\/[^"\\ )]+/g) || []).forEach(function (u) { noter(u, "", "fiche/" + f.id); });
  });
  w.AVANTAGES.liste.forEach(function (a) { a.sources.forEach(function (s) { noter(s.u, s.t, "avantages/" + a.id); }); });
  w.LETTRES.liste.forEach(function (l) { l.sources.forEach(function (s) { noter(s.u, s.t, "lettres/" + l.id); }); });
  w.ECHEANCES.regles.forEach(function (r) { noter(r.s[1], r.s[0], "echeances/" + r.id); });
  require("./comparaison.js").groupes.forEach(function (g) { g[1].forEach(function (l) { l.slice(1).forEach(function (c, i) {
    if (c && /^http/.test(c[2])) noter(c[2], ["Luxembourg", "Service-Public.gouv.fr", "SPF Emploi belge"][i] + ", " + l[0].toLowerCase(), "lois/comparer.html");
  }); }); });
  var CV = require("./conventions.js");
  CV.secteurs.forEach(function (x) { noter(x.u, "Legilux, convention collective, " + x.nom.toLowerCase(), "lois/conventions.html"); });
  noter(CV.salaires.source, "CCSS, paramètres sociaux", "lois/conventions.html");
  CV.accords.forEach(function (x) { noter(x[1], "Legilux, convention collective, " + x[0].toLowerCase(), "lois/conventions.html"); });
  CV.autres.forEach(function (x) { noter(x[2], "Legilux, convention collective, " + x[0].toLowerCase(), "lois/conventions.html"); });
  require("./frontaliers.js").SOURCES.forEach(function (s) { noter(s[1], s[0], "frontaliers/"); });
  require("./travail.js").SOURCES.forEach(function (s) { noter(s[1], s[0], "travail/"); });
  require("./forums.js").THEMES.forEach(function (t) { (t.documents || []).forEach(function (d) { noter(d[1], d[0], "questions/"); }); });
  JSON.parse(fs.readFileSync(path.join(RACINE, "actualites/nouvelles.json"), "utf8")).forEach(function (n) { noter(n.source[1], n.source[0], "actualites/" + n.id); });
  // Et le reste du site : barèmes, lois, jeux de données cités dans les outils.
  var OFFICIEL = /https?:\/\/[^"'\\ )<>]*(?:\.public\.lu|gouvernement\.lu|chd\.lu|legilux[^"'\\ )<>]*|\/\/(?:www\.)?(?:caa|ilr|mobiliteit|snct)\.lu)[^"'\\ )<>{}]*/g;
  ["app", "prevoyance", "immatriculation", "comparateur", "recrutement-ia"].forEach(function (d) {
    fs.readdirSync(path.join(RACINE, d)).filter(function (n) { return /\.(js|html)$/.test(n) && !/^(kb|avantages|lettres|echeances)\.js$/.test(n); }).forEach(function (n) {
      (fs.readFileSync(path.join(RACINE, d, n), "utf8").match(OFFICIEL) || []).forEach(function (u) {
        // Les services de cartes se testent en marchant, pas en lisant une page.
        if (/\/\/(wms|wmts|map|migration|apiv\d|download\.data)/.test(u) || u.split("/").length < 5 || /[?=]$/.test(u)) return;
        noter(u, "", d + "/" + n);
      });
    });
  });
  return S;
}

// ---------- 2. Ouvrir ----------
var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function dateModif(t) {
  var m = /(?:Derni[eè]re (?:modification|mise [aà] jour)(?: le)?|Mis [aà] jour le)\s*:?\s*(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/i.exec(t);
  if (m) return m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2);
  m = /Derni[eè]re (?:modification|mise [aà] jour)(?: le)?\s*(\d{1,2})(?:er)? (\S+) (\d{4})/i.exec(t);
  return m && MOIS.indexOf(m[2]) >= 0 ? m[3] + "-" + ("0" + (MOIS.indexOf(m[2]) + 1)).slice(-2) + "-" + ("0" + m[1]).slice(-2) : null;
}
// Le texte de la page seulement : ni les menus, ni le pied, ni les actualités du
// moment, qui changent sans que l'information change.
function texte(h) {
  h = h.replace(/<(script|style|noscript|svg|nav|header|footer|form)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ");
  var i = h.search(/<main\b/i), j = h.search(/<\/main>/i);
  if (i >= 0 && j > i) h = h.slice(i, j);
  // Guichet.lu écrit « Fermé ⋅ Ouvre à 8h30 » selon l'heure de la visite : ce n'est
  // pas un changement de la page (treize fausses alertes le 28 décembre 2026).
  h = h.replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ");
  // Guichet.lu ouvre par l'avis de panne du jour et finit par les bureaux, dont les
  // horaires commencent toujours par le jour de la visite (trente fausses alertes le
  // 31 décembre 2026). La démarche elle-même est entre les deux.
  var d = h.indexOf("Partage Partager par e-mail");
  if (d >= 0 && d < 1500) h = h.slice(d);
  var c = h.lastIndexOf("Organismes de contact"), fin = c > h.length * 0.2 ? h.slice(c).search(/Démarches et liens associés|Références légales|Donnez un avis/) : -1;
  if (fin > 0) h = h.slice(0, c) + h.slice(c + fin);
  return h
    // Les horaires de la semaine à venir, avec leurs dates (Visit Luxembourg).
    .replace(/(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche) (\d\d\.\d\d\.\d{4} : [\d:]+ - [\d:]+|Fermé)/g, " ")
    .replace(/Current disruptions/g, " ")
    .replace(/(Fermé|Ouvert)( aujourd'hui)? ⋅ (Ouvre|Ferme)( [a-zé]+)?( à)? ?(\d{1,2}h\d{0,2})?/g, " ")
    // La page des frontaliers de mobiliteit.lu finit par les perturbations du moment.
    .replace(/En cas de perturbation Travaux et déviations[\s\S]*$/, " ").replace(/\s+/g, " ").trim();
}
// curl, et non fetch : il suit le proxy et le certificat de la machine.
function ouvrir(u, fini) {
  cp.execFile("curl", ["-sSL", "--compressed", "-m", "25", "--max-filesize", "20000000", "-A", "Mozilla/5.0 (compatible; verification de liens)", "-w", "\n%{http_code} %{content_type}", u],
    { encoding: "buffer", maxBuffer: 3e7 }, function (e, out, err) {
      var k = out ? out.lastIndexOf(10) : -1, fin = k >= 0 ? out.slice(k + 1).toString().split(" ") : ["000"], corps = k >= 0 ? out.slice(0, k) : Buffer.alloc(0);
      var r = { code: +fin[0] || 0 };
      // Refusé par le réseau d'ici, et non par le site : on ne sait rien de la page.
      if (/CONNECT tunnel failed|response 403/.test(String(err || ""))) { r.code = -1; return fini(r); }
      if (r.code === 200) {
        var html = /html/.test(fin[1] || ""), t = html ? texte(corps.toString("utf8")) : null;
        // Une page d'erreur servie avec un code 200, ou une coquille vide que
        // seul un navigateur remplit : pas d'empreinte, elle ne voudrait rien dire.
        if (t !== null && /^.{0,200}(Erreur 404|Cette page n.existe pas)/.test(t)) r.code = 404;
        else if (t === null || t.length > 400) {
          r.empreinte = crypto.createHash("sha1").update(t === null ? corps : t).digest("hex").slice(0, 12);
          if (html) r.modifiee = dateModif(corps.toString("utf8").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
        } else r.vide = true;
      }
      fini(r);
    });
}

// ---------- 3. Comparer et écrire ----------
// Ces pages affichent un compteur de visites ou les nouvelles du jour : leur texte bouge
// sans que l'information change. On ne les juge que sur la date qu'elles affichent.
var MOUVANTES = /^https:\/\/data\.public\.lu\/fr\/datasets\/|^https:\/\/www\.mobiliteit\.lu\/$|^https:\/\/cns\.public\.lu\/fr\.html$/;
function lireJSON(f, d) { return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : d; }
var R = lireJSON(REG, { pages: {} }), evenements = [];
function noterEvt(type, u, detail) { evenements.push(JSON.stringify(Object.assign({ le: JOUR, type: type, u: u }, detail || {}))); }
function ecrire() {
  if (!fs.existsSync(DOSSIER)) fs.mkdirSync(DOSSIER);
  var tri = {}; Object.keys(R.pages).sort().forEach(function (u) { tri[u] = R.pages[u]; }); R.pages = tri;
  fs.writeFileSync(REG, JSON.stringify(R, null, 1) + "\n");
  if (evenements.length) fs.appendFileSync(HIST, evenements.join("\n") + "\n");
  var P = Object.keys(R.pages).filter(function (u) { return R.pages[u].ou.length; });
  function lot(titre, f, quoi) {
    var l = P.filter(function (u) { return f(R.pages[u]); });
    return "## " + titre + " (" + l.length + ")\n\n" + (l.length ? quoi + "\n\n" + l.map(function (u) {
      var p = R.pages[u];
      return "- [ ] " + (p.titre || u) + "\n  " + u + "\n  Cité par : " + p.ou.join(", ") + (p.aRelire ? "\n  Changée le " + p.aRelire + (p.modifiee ? ", date affichée par la page : " + p.modifiee : "") : p.casseeLe ? "\n  Ne répond plus depuis le " + p.casseeLe + " (code " + p.code + ")" : "");
    }).join("\n") : "Rien.") + "\n";
  }
  fs.writeFileSync(RELIRE, "# Sources à relire\n\nÉcrit par `node _outils/sources.js`, passage du " + (R.passage || JOUR) + ". Ne pas modifier à la main.\n\n" +
    "Marche à suivre : ouvrir la page, comparer avec chaque fiche citée, corriger la fiche et sa mention « page lue le », relancer `node _outils/pages.js`, puis `node _outils/sources.js --lu <morceau de l'adresse>`.\n\n" +
    lot("Pages qui ont changé", function (p) { return p.aRelire; }, "Leur texte n'est plus celui qui a été relevé la dernière fois.") + "\n" +
    lot("Liens cassés", function (p) { return p.casseeLe; }, "Chercher la nouvelle adresse sur le même site officiel, ou retirer l'affirmation.") + "\n" +
    lot("Impossibles à vérifier d'ici", function (p) { return p.code === -1; }, "Le réseau de la session refuse ces sites, ou le site refuse les robots : à ouvrir depuis un navigateur ordinaire."));
}

if (args[0] === "--historique") {
  (fs.existsSync(HIST) ? fs.readFileSync(HIST, "utf8").trim().split("\n") : []).filter(function (l) { return l.indexOf(args[1] || "") >= 0; }).forEach(function (l) { console.log(l); });
} else if (args[0] === "--lu") {
  if (!args[1]) { console.error("Il faut un morceau d'adresse."); process.exit(1); }
  var n = 0;
  Object.keys(R.pages).forEach(function (u) {
    if (u.indexOf(args[1]) < 0) return;
    R.pages[u].relue = args[2] || JOUR; delete R.pages[u].aRelire; n++; noterEvt("relue", u);
  });
  ecrire(); console.log(n + " page(s) notée(s) relue(s).");
} else {
  var S = relever();
  Object.keys(S).forEach(function (u) {
    if (!R.pages[u]) { R.pages[u] = { depuis: JOUR }; noterEvt("ajoutée", u, { ou: S[u].ou }); }
    R.pages[u].titre = S[u].titre || R.pages[u].titre || ""; R.pages[u].ou = S[u].ou;
  });
  // Une source qu'on ne cite plus reste au registre, sans usage : l'historique tient.
  Object.keys(R.pages).forEach(function (u) { if (!S[u] && R.pages[u].ou.length) { R.pages[u].ou = []; noterEvt("retirée", u); } });
  if (args[0] === "--liste") { ecrire(); console.log(Object.keys(S).length + " sources relevées."); return; }
  var file = Object.keys(S), total = file.length, bilan = { ok: 0, changees: 0, cassees: 0, muettes: 0, inconnues: 0 };
  var rejouer = [], memeDate = [];
  (function lancer(actifs) {
    function suivant() {
      if (!file.length) { if (!--actifs) finir(); return; }
      var u = file.shift();
      ouvrir(u, function (r) {
        var q = R.pages[u];
        // Le texte a changé : une seconde ouverture dit si c'est la page qui a été
        // réécrite, ou une page qui mélange son contenu à chaque visite. Pour ces
        // dernières, seule la date affichée fait foi.
        if (r.empreinte && q.empreinte && r.empreinte !== q.empreinte && !q.instable) {
          ouvrir(u, function (r2) { if (r2.empreinte && r2.empreinte !== r.empreinte) q.instable = true; juger(r); });
        } else juger(r);
      });
      function juger(r) {
        // Un raté peut n'être qu'un hoquet : un second essai, en fin de file.
        if ((r.code === 0 || r.code >= 400) && rejouer.indexOf(u) < 0) { rejouer.push(u); file.push(u); return suivant(); }
        // 202, 403, 429 : le site répond mais refuse un robot (défi, contrôle). Le lien
        // n'est pas cassé, il se vérifie seulement depuis un vrai navigateur.
        if (r.code === 202 || r.code === 403 || r.code === 429) { r.code = -1; delete R.pages[u].casseeLe; }
        var p = R.pages[u], avant = p.code;
        p.code = r.code; p.vueLe = JOUR;
        if (r.code === 200) {
          bilan.ok++; delete p.echecs;
          if (p.casseeLe) { delete p.casseeLe; noterEvt("répond de nouveau", u); }
          // Un texte déjà vu qui revient : deux serveurs, deux versions. Instable aussi.
          if (r.empreinte && r.empreinte === p.precedente && r.empreinte !== p.empreinte) { p.instable = true; delete p.aRelire; }
          else if (r.empreinte && p.empreinte && r.empreinte !== p.empreinte) p.precedente = p.empreinte;
          if (MOUVANTES.test(u)) p.instable = true;
          var autre = p.instable ? r.modifiee && p.modifiee && r.modifiee !== p.modifiee : r.empreinte && p.empreinte && r.empreinte !== p.empreinte;
          if (autre) {
            bilan.changees++;
            if (!p.aRelire) { p.aRelire = JOUR; if (r.modifiee && r.modifiee === p.modifiee) memeDate.push(u); }
            noterEvt("changée", u, { avant: p.empreinte, apres: r.empreinte, modifiee: r.modifiee || null });
          }
          if (r.empreinte) p.empreinte = r.empreinte;
          if (r.modifiee) p.modifiee = r.modifiee;
          if (r.vide) p.vide = true; else delete p.vide;
        } else if (r.code === -1) bilan.inconnues++;
        // Un site lent ou en panne n'a pas perdu sa page : trois passages de suite
        // avant d'alerter. Une page absente (404, 410), elle, l'est tout de suite.
        else if ((r.code === 0 || r.code >= 500) && (p.echecs = (p.echecs || 0) + 1) < 3) bilan.muettes++;
        else { bilan.cassees++; if (!p.casseeLe) { p.casseeLe = JOUR; noterEvt("ne répond plus", u, { code: r.code, avant: avant || null }); } }
        suivant();
      }
    }
    for (var i = 0; i < actifs; i++) suivant();
  })(14);
  // Plus de la moitié des pages d'un site changent le même jour, sans que leur date affichée
  // bouge : c'est l'habillage du site (un bouton, un menu), pas le texte. Vu sur Guichet.lu le
  // 28 décembre 2026, 94 pages d'un coup. On garde l'événement, on n'ouvre pas 94 relectures.
  function habillage() {
    var hote = function (u) { return u.split("/")[2]; }, n = {}, tout = {};
    memeDate.forEach(function (u) { n[hote(u)] = (n[hote(u)] || 0) + 1; });
    Object.keys(R.pages).forEach(function (u) { tout[hote(u)] = (tout[hote(u)] || 0) + 1; });
    Object.keys(n).forEach(function (h) {
      if (n[h] < 20 || n[h] * 2 < tout[h]) return;
      memeDate.forEach(function (u) { if (hote(u) === h) { delete R.pages[u].aRelire; bilan.changees--; } });
      noterEvt("habillage", "https://" + h + "/", { pages: n[h] });
    });
  }
  function finir() {
    habillage();
    R.passage = JOUR; noterEvt("passage", "", bilan); ecrire();
    console.log(total + " sources : " + bilan.ok + " répondent, " + bilan.changees + " ont changé, " + bilan.cassees + " ne répondent plus, " + bilan.muettes + " muettes ce jour, " + bilan.inconnues + " impossibles à vérifier d'ici.");
    if (bilan.changees || bilan.cassees) console.log("Travail à faire : sources/A_RELIRE.md");
  }
}
