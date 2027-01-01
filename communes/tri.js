// Trie le tableau des cent communes au toucher d'un titre de colonne, garde en haut celles que
// l'on veut comparer, et pose sous chaque chiffre un trait à sa mesure. Sans ce script, le
// tableau se lit quand même, de la plus proche à la plus lointaine.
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
      trier(i, sens);
      if (rangs.some(garde)) meilleurs();
    });
  });
  function trier(i, sens) {
      rangs.sort(function (x, y) {
        var g = garde(y) - garde(x);
        if (g) return g;
        var a = valeur(x, i), c = valeur(y, i);
        // Un chiffre non publié reste en bas, dans les deux sens.
        if (a === null || c === null) return a === c ? 0 : a === null ? 1 : -1;
        return sens * (i ? a - c : a.localeCompare(c, "fr"));
      }).forEach(function (r) { corps.appendChild(r); });
  }
  titres[2].setAttribute("aria-sort", "ascending");

  // Le trait : sa longueur est la part du plus grand chiffre de la colonne.
  titres.forEach(function (th, i) {
    if (!i) return;
    var max = Math.max.apply(null, rangs.map(function (r) { return valeur(r, i) || 0; }));
    rangs.forEach(function (r) { var v = valeur(r, i); if (v) r.cells[i].style.setProperty("--p", (v / max * 100).toFixed(0) + "%"); });
  });

  // Garder en haut : de quoi comparer deux ou trois communes sans les chercher des yeux. Le
  // meilleur chiffre de chaque colonne, le plus bas, ressort parmi celles qu'on a gardées.
  function garde(r) { return r.classList.contains("garde") ? 1 : 0; }
  var dire = t.getAttribute("data-epingler");
  function meilleurs() {
    var g = rangs.filter(garde);
    titres.forEach(function (th, i) {
      if (!i) return;
      var v = g.map(function (r) { return valeur(r, i); }).filter(function (x) { return x !== null; }), bas = Math.min.apply(null, v);
      rangs.forEach(function (r) { r.cells[i].classList.toggle("bas", v.length > 1 && !!garde(r) && valeur(r, i) === bas); });
    });
    // La dernière gardée porte un trait plus fort, qui sépare la comparaison du reste.
    // Trois au plus restent collées sous les titres : davantage cacherait la liste sur téléphone.
    var haut = [].slice.call(corps.rows, 0, Math.min(3, g.length)).filter(garde);
    rangs.forEach(function (r) {
      var k = haut.indexOf(r);
      r.classList.toggle("fin", r === [].slice.call(corps.rows, 0, g.length)[g.length - 1]);
      r.classList.toggle("colle", k >= 0);
      r.style.setProperty("--g", k);
    });
  }
  rangs.forEach(function (r) {
    var th = r.cells[0], b = document.createElement("button"), nom = th.textContent;
    b.type = "button"; b.className = "epingle"; b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", dire.replace("#", nom)); b.title = dire.replace("#", nom);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9 4h6l-.8 6 3.3 3.5H6.5L9.8 10z"/><path d="M12 13.5V20"/></svg>';
    th.insertBefore(b, th.firstChild);
    b.addEventListener("click", function () {
      var oui = r.classList.toggle("garde");
      b.setAttribute("aria-pressed", String(oui));
      var tri = titres.filter(function (x) { return x.hasAttribute("aria-sort"); })[0];
      // Le même tri, refait : la ligne gardée monte, la ligne rendue reprend sa place.
      var i = titres.indexOf(tri), sens = tri.getAttribute("aria-sort") === "ascending" ? 1 : -1;
      trier(i, sens);
      meilleurs();
      t.dispatchEvent(new Event("epingle"));
      b.focus({ preventScroll: true });
    });
  });
})();
