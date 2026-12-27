// Le loyer maximal : 5 % du capital investi, réévalué et décoté.
//
// Loi modifiée du 21 septembre 2006 sur le bail à usage d'habitation, article 3.
// Le calcul suit pas à pas la calculatrice officielle de logement.public.lu
// (calculatrice-capital-investi.xlsx) et reprend son tableau des coefficients.
// Deux écarts, tous deux dits à l'écran : un seul montant de travaux au lieu de
// cinq, et le terrain compté à 20 % quand son prix est inconnu, ce que la loi
// permet au bailleur. C'est l'hypothèse la plus favorable au propriétaire : un
// dépassement annoncé ici n'est donc pas dû à elle.
(function (racine) {
  "use strict";
  // De 1918 et avant à 2026. À remplacer chaque année, avec ANNEE.
  var ANNEE = 2026, COEF = [206.57, 93.9, 50.26, 51.43, 55.2, 46.66, 41.55, 39.71, 33.51, 26.55, 25.47, 23.71, 23.29, 25.97, 29.91, 30.07, 31.25, 31.83, 31.66, 29.99, 29.15, 29.24, 26.89, 17.34, 17.34, 17.34, 17.34, 13.82, 10.97, 10.55, 9.88, 9.38, 9.05, 8.38, 8.24, 8.25, 8.17, 8.18, 8.14, 7.78, 7.73, 7.7, 7.68, 7.63, 7.56, 7.35, 7.13, 6.9, 6.72, 6.56, 6.36, 6.22, 5.95, 5.68, 5.4, 5.09, 4.65, 4.2, 3.82, 3.58, 3.47, 3.32, 3.13, 2.89, 2.65, 2.43, 2.3, 2.24, 2.23, 2.23, 2.2, 2.13, 2.05, 1.99, 1.93, 1.86, 1.82, 1.79, 1.76, 1.74, 1.72, 1.7, 1.65, 1.61, 1.58, 1.55, 1.51, 1.48, 1.44, 1.41, 1.36, 1.36, 1.33, 1.28, 1.25, 1.23, 1.22, 1.22, 1.22, 1.19, 1.18, 1.16, 1.15, 1.12, 1.06, 1.02, 1, 1, 1];
  var CLE = "luxguide.loyer.v1";

  function coef(a) { a = Math.max(1918, Math.min(ANNEE, a)); return COEF[a - 1918]; }

  // d : construction, achat (années), prix, terrain (null si inconnu), travaux,
  // travauxAn, entretien, entretienAn, meubles. Rend tout le détail.
  function calculer(d) {
    var achat = Math.max(d.achat || d.construction, d.construction), c = coef(achat);
    var terrain = d.terrain === null || d.terrain === undefined ? d.prix * .2 : d.terrain;
    var base = d.prix * c, sol = terrain * c;
    // Vieux de quinze ans et plus : 2 % par période de deux ans. Un logement
    // acheté déjà vieux ne vieillit, pour ce calcul, qu'à partir de l'achat.
    var ans = achat - 15 > d.construction ? ANNEE - achat : Math.max(0, ANNEE - 15 - d.construction);
    var taux = Math.min(1, Math.floor(ans / 2) * .02);
    var travaux = (d.travaux || 0) * coef(d.travauxAn || ANNEE), entretien = (d.entretien || 0) * coef(d.entretienAn || ANNEE);
    var decote = Math.max(0, taux * (base - sol + travaux) - entretien);
    var capital = base + travaux - decote;
    return { coef: c, base: base, terrain: terrain, taux: taux, travaux: travaux, entretien: entretien, decote: decote,
             capital: capital, loyer: capital * .05 / 12, meubles: (d.meubles || 0) * .015 };
  }
  racine.LOYER = { calculer: calculer, annee: ANNEE, coef: coef };

  var zone = typeof document !== "undefined" && document.getElementById("lm");
  if (!zone) return;
  var form = zone.querySelector("form"), res = zone.querySelector(".lm-res"), V = {};
  try { V = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { V = {}; }

  function n(k) { var x = parseFloat(String(V[k] || "").replace(/[\s\u202f\u00a0]/g, "").replace(",", ".")); return isFinite(x) && x >= 0 ? x : 0; }
  function eur(x) { return Math.round(x).toLocaleString("fr-FR") + "\u00a0€"; }
  function an(k) { var a = n(k); return a >= 1500 && a <= ANNEE ? a : 0; }

  function ligne(t, v, fort) { return "<div" + (fort ? ' class="fort"' : "") + "><dt>" + t + "</dt><dd>" + v + "</dd></div>"; }
  function suite(depasse) {
    return '<h3>Et maintenant&nbsp;?</h3><ol class="lm-suite"><li><b>Demandez le calcul au propriétaire.</b> C\'est à lui de prouver le capital investi, avec l\'acte et les factures.</li>' +
      '<li><b>Contestez par écrit.</b> <a href="../lettres/#contester-loyer">La lettre est prête</a> : sans elle, la commission refuse la demande.</li>' +
      '<li><b>Sans accord après un mois,</b> saisissez la commission des loyers de votre commune. La location doit avoir au moins six mois.</li></ol>' +
      (depasse ? '<p class="hint">Le trop-payé accepté dans le passé ne se récupère en principe pas : mieux vaut agir tôt.</p>' : "");
  }
  function peindre() {
    var loyer = n("loyer"), meuble = n("supplement"), cons = an("construction"), h = "";
    if (!loyer && !n("prix")) {
      res.innerHTML = '<h2>Commencez par votre loyer</h2><p>La page vous dira tout de suite combien le logement doit avoir coûté pour que ce loyer soit légal. Avec le prix payé et les dates, elle calcule le plafond.</p>';
      return;
    }
    if (!(n("prix") > 0 && cons)) {
      h = "<h2>" + (loyer ? "Ce que votre loyer suppose" : "Encore une information") + "</h2>";
      if (loyer) h += '<p class="lm-gros">' + eur(loyer * 240) + '</p><p>Pour demander ' + eur(loyer) + " par mois, le propriétaire doit avoir investi au moins cette somme, une fois réévaluée et diminuée de l'usure.</p><p>Le logement vous paraît loin de cette valeur ? Ajoutez le prix payé et les années, si vous les connaissez.</p>" + suite(false);
      else h += "<p>Ajoutez l'année de construction pour calculer le plafond.</p>";
      res.innerHTML = h; return;
    }
    var d = { construction: cons, achat: an("achat"), prix: n("prix"), terrain: V.terrain ? Math.min(n("terrain"), n("prix")) : null,
              travaux: n("travaux"), travauxAn: an("travauxAn"), entretien: n("entretien"), entretienAn: an("entretienAn"), meubles: n("meubles") };
    var r = calculer(d), trop = loyer - r.loyer, tropM = meuble - r.meubles;
    h = '<h2>Le plafond calculé</h2><p class="lm-gros">' + eur(r.loyer) + " <small>par mois, sans les charges</small></p>";
    if (loyer) h += '<p class="lm-verdict ' + (trop > .5 ? "haut" : "bon") + '">' + (trop > .5
      ? "Votre loyer dépasse ce plafond de <b>" + eur(trop) + " par mois</b>."
      : "Votre loyer reste sous ce plafond" + (trop < -.5 ? ", de " + eur(-trop) + " par mois" : "") + ".") + "</p>";
    if (r.meubles || meuble) h += "<p>Pour les meubles, le supplément ne peut pas dépasser <b>" + eur(r.meubles) + "</b> par mois." + (tropM > .5 ? " Le vôtre dépasse de " + eur(tropM) + "." : "") + "</p>";
    h += "<h3>Le calcul</h3><dl>" + ligne("Prix payé, frais compris", eur(d.prix)) + ligne("Réévalué, coefficient " + String(r.coef).replace(".", ","), eur(r.base)) +
      (r.travaux ? ligne("Travaux d'amélioration, réévalués", "+ " + eur(r.travaux)) : "") +
      ligne("Usure" + (r.taux ? ", " + Math.round(r.taux * 100) + " % hors terrain" + (r.entretien ? ", moins l'entretien" : "") : ", aucune pour l'instant"), r.decote ? "− " + eur(r.decote) : eur(0)) +
      ligne("Capital investi", eur(r.capital), 1) + ligne("5 % par an, soit par mois", eur(r.loyer), 1) + "</dl>" +
      '<p class="hint">' + (d.terrain === null ? "Terrain compté à 20 % du prix, soit " + eur(r.terrain) + ", faute de prix connu. " : "") +
      "Estimation avec les coefficients de " + ANNEE + ", comme si le loyer était fixé cette année. Seul le propriétaire connaît tous les travaux.</p>" + (trop > .5 || tropM > .5 ? suite(true) : "");
    res.innerHTML = h;
  }

  Array.prototype.forEach.call(form.elements, function (e) { if (e.name && V[e.name]) e.value = V[e.name]; });
  if (["terrain", "travaux", "entretien", "supplement", "meubles"].some(function (k) { return V[k]; })) form.querySelector("details").open = true;
  form.addEventListener("input", function (e) {
    if (!e.target.name) return;
    V[e.target.name] = e.target.value;
    try { localStorage.setItem(CLE, JSON.stringify(V)); } catch (x) { /* navigation privée */ }
    peindre();
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); res.scrollIntoView({ block: "start" }); });
  form.querySelector(".lm-vider").addEventListener("click", function () {
    V = {}; form.reset(); try { localStorage.removeItem(CLE); } catch (x) { /* rien à effacer */ }
    peindre(); form.elements[0].focus();
  });
  zone.hidden = false; peindre();
})(typeof window !== "undefined" ? window : this);
