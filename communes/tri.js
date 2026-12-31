// Trie le tableau des cent communes au toucher d'un titre de colonne. Sans ce
// script, le tableau se lit quand même, de la plus proche à la plus lointaine.
(function () {
  "use strict";
  var t = document.getElementById("tab-communes"), corps = t && t.tBodies[0];
  if (!corps) return;
  var titres = [].slice.call(t.tHead.rows[0].cells), rangs = [].slice.call(corps.rows);
  function valeur(r, i) {
    if (!i) return r.cells[0].textContent;
    var v = r.cells[i].getAttribute("data-v");
    return v === null ? null : Number(v);
  }
  titres.forEach(function (th, i) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = th.textContent; th.textContent = ""; th.appendChild(b);
    b.addEventListener("click", function () {
      var sens = th.getAttribute("aria-sort") === "ascending" ? -1 : 1;
      titres.forEach(function (x) { x.removeAttribute("aria-sort"); });
      th.setAttribute("aria-sort", sens > 0 ? "ascending" : "descending");
      rangs.sort(function (x, y) {
        var a = valeur(x, i), c = valeur(y, i);
        // Un chiffre non publié reste en bas, dans les deux sens.
        if (a === null || c === null) return a === c ? 0 : a === null ? 1 : -1;
        return sens * (i ? a - c : a.localeCompare(c, "fr"));
      }).forEach(function (r) { corps.appendChild(r); });
    });
  });
  titres[2].setAttribute("aria-sort", "ascending");
})();
