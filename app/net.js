// Le calcul du net sur les pages traduites (en/, pt/, de/, it/). Le tableau est déjà dans la
// page pour 5 000 euros en classe 1 : ce script n'écrit que des nombres, jamais un mot.
// Rien de ce qui est tapé ne sort de l'appareil.
(function () {
  "use strict";
  var f = document.getElementById("net-form"), S = window.SIM;
  if (!f || !S) return;
  var la = document.documentElement.lang;
  function eur(n) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, la === "en" ? "," : la === "pt" ? "\u00a0" : ".");
    return la === "en" ? "€" + s : s + "\u00a0€";
  }
  S.choisirAnnee(Number(f.getAttribute("data-an")));
  function calculer() {
    var brut = Number(f.elements.brut.value), mois = Number(f.elements.mois.value);
    if (!(brut > 0)) return;
    var x = S.calcul({ brut: brut * mois, classe: f.elements.classe.value, mois: mois, forfaits: true });
    var v = [["", x.brut || brut * mois], ["- ", x.cotisations], ["- ", x.dependance], ["- ", x.impotTotal], ["+ ", x.credits]];
    var c = document.querySelectorAll("#net-detail td.num");
    v.forEach(function (l, i) { c[i].textContent = l[0] + eur(l[1] / mois); });
    c[5].textContent = eur(x.netMensuel);
  }
  f.hidden = false;
  f.addEventListener("input", calculer);
  f.addEventListener("submit", function (e) { e.preventDefault(); calculer(); });
})();
