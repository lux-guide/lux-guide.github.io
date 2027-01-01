// Les filtres au-dessus du tableau des communes : nom, loyer et trajet.
// Une commune sans chiffre publié ne répond pas au filtre : elle disparaît, et on dit combien.
(function () {
  "use strict";
  var f = document.getElementById("com-filtre"), t = document.getElementById("tab-communes");
  if (!f || !t) return;
  var dit = document.getElementById("com-dit"), rangs = [].slice.call(t.tBodies[0].rows);
  function valeur(r, i) { var v = r.cells[i].getAttribute("data-v"); return v === null ? null : Number(v); }
  function nu(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function filtrer() {
    var nom = nu(f.elements.nom.value);
    var loyer = Number(f.elements.loyer.value), col = Number(f.elements.vers.value), min = Number(f.elements.min.value), n = 0, sans = 0;
    rangs.forEach(function (r) {
      var l = valeur(r, 1), m = valeur(r, col), tropLoin = min > 0 && m !== null && m > min, tropCher = loyer > 0 && l !== null && l > loyer;
      var inconnu = (loyer > 0 && l === null) || (min > 0 && m === null);
      // Une commune gardée en haut pour comparer reste, quels que soient les filtres.
      if (r.classList.contains("garde")) { r.hidden = false; n++; return; }
      if (nom && (" " + nu(r.cells[0].textContent)).indexOf(" " + nom) < 0) { r.hidden = true; return; }
      r.hidden = tropLoin || tropCher || inconnu;
      if (!r.hidden) n++; else if (inconnu && !tropLoin && !tropCher) sans++;
    });
    dit.textContent = f.getAttribute("data-n").replace("#", n) + (sans ? " " + f.getAttribute("data-sans").replace("#", sans) : "");
  }
  f.hidden = false;
  f.addEventListener("input", filtrer);
  t.addEventListener("epingle", filtrer);
  f.addEventListener("submit", function (e) { e.preventDefault(); });
})();
