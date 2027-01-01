// Le calcul du net, sur salaire-net/ et sur les pages traduites. Le tableau est déjà dans la
// page pour 5 000 euros en classe 1 : ce script n'écrit que des nombres, jamais un mot.
// Rien de ce qui est tapé ne sort de l'appareil.
(function () {
  "use strict";
  var f = document.getElementById("net-form"), S = window.SIM;
  if (!f || !S) return;
  var la = document.documentElement.lang;
  function eur(n) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, la === "en" ? "," : la === "pt" || la === "fr" ? "\u00a0" : ".");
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
    // La barre glisse vers la nouvelle part (transition dans fiches/page.css). Un crédit d'impôt
    // plus grand que l'impôt ne donne pas une part négative : la barre s'arrête à zéro.
    var an = x.brut || brut * mois, p = [x.netMensuel * mois / an, (x.cotisations + x.dependance) / an, (x.impotTotal - x.credits) / an];
    p.forEach(function (x, i) {
      var v = Math.max(0, x) * 100;
      document.querySelector("#net-barre i.n" + i).style.setProperty("--p", v.toFixed(1));
      document.querySelector("#net-barre span.n" + i + " b").textContent = Math.round(v) + (la === "en" ? "%" : "\u00a0%");
    });
  }
  f.hidden = false;
  f.addEventListener("input", calculer);
  f.addEventListener("submit", function (e) { e.preventDefault(); calculer(); });
})();
