// Épargne et retraite, dans les autres langues : combien déduire, combien cela rend.
// Les plafonds et les règles viennent de prevoyance/app/prevoyance.js, chargé avant ;
// les phrases, de la page (_outils/epargne_langues.js). La page française est prevoyance/.
(function () {
  "use strict";
  var zone = document.getElementById("lm"), P = window.PREVOYANCE;
  if (!zone || !P) return;
  var CLE = "luxguide.epargne.v1", LA = document.documentElement.lang, T = JSON.parse(document.getElementById("lm-l").textContent);
  var form = zone.querySelector("form"), res = zone.querySelector(".lm-res"), V = {}, L = P.table.prevoyance;
  try { V = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { V = {}; }

  function dit(k, v) { return T[k].replace("{0}", v); }
  function eur(x) {
    var e = String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, LA === "en" ? "," : LA === "pt" ? "\u00a0" : ".");
    return LA === "en" ? "€" + e : e + "\u00a0€";
  }
  // Des euros entiers : « 2 000 », « 2.000 », « 2,000 » et « 2000,50 » se lisent tous.
  function montant(t) { return Number(String(t || "").replace(/[.,]\d{1,2}$/, "").replace(/\D/g, "")) || 0; }
  function base(id) { return P.table.leviers.filter(function (x) { return x.id === id; })[0].plafond; }
  function ligne(t, v, fort) { return "<div" + (fort ? ' class="fort"' : "") + "><dt>" + t + "</dt><dd>" + v + "</dd></div>"; }

  function peindre() {
    var a = parseInt(V.age, 10), age = a >= 18 && a <= 99 ? a : null, couple = V.couple === "1", enfants = Number(V.enfants) || 0, annee = P.anneePour();
    // Les plafonds de l'assurance et de l'épargne-logement comptent chaque personne du foyer.
    var tetes = 1 + (couple ? 1 : 0) + enfants, tard = age !== null && age >= L.ageMaxSouscription;
    var max = L.plafond * (couple ? 2 : 1), veut = V.verse ? montant(V.verse) : max;
    var pension = tard ? 0 : Math.min(veut, max), assurance = base("primes") * tetes;
    var logement = age === null && annee < 2027 ? null : P.plafondEpargneLogement(age, annee) * tetes, total = pension + assurance + (logement || 0);
    var h = "<h2>" + T.titre + '</h2><p class="lm-gros">' + eur(total) + " <small>" + T.paran + "</small></p>";
    if (tard) h += '<p class="lm-verdict haut">' + T.tard + "</p>";
    else if (age !== null) h += '<p class="lm-verdict">' + dit("sortie", P.ageSortieEffectif(age)) + "</p>";
    h += "<h3>" + T.detail + "</h3><dl>" + (tard ? "" : ligne(couple ? T.pension2 : T.pension, eur(pension))) + ligne(T.assurance, eur(assurance)) + ligne(T.logement, logement === null ? T.age : eur(logement)) + "</dl>";
    if (!tard && veut > max) h += '<p class="hint">' + dit("trop", eur(veut - max)) + "</p>";
    h += "<h3>" + T.gain + "</h3><dl>" + P.table.taux.map(function (t) { return ligne(dit("taux", Math.round(t * 100) + (LA === "en" ? "%" : "\u00a0%")), eur(total * t), 1); }).join("") + '</dl><p class="hint">' + T.quoi + "</p>";
    if (V.pret === "1") h += "<p>" + (age === null ? T.pretage : dit("pret", eur(P.plafondSrd(age, enfants)))) + "</p>";
    res.innerHTML = h;
  }

  Array.prototype.forEach.call(form.elements, function (e) { if (e.name && V[e.name]) e.value = V[e.name]; });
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
})();
