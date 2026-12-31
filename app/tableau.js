// Les tableaux comparatifs (app/tableau.css) : choisir les colonnes à garder côte à côte.
// Sur téléphone, deux à la fois ; ailleurs, toutes au départ, deux au moins. Le choix reste sur
// l'appareil, pour retrouver ses deux pays ou ses deux assureurs à la visite suivante.
// Sans ce script, le tableau montre tout.
(function () {
  "use strict";
  var CLE = "luxguide.tableau.v1", petit = window.matchMedia("(max-width: 760px)"), choix = {};
  try { choix = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { /* stockage indisponible */ }

  [].slice.call(document.querySelectorAll(".tc")).forEach(function (t) {
    var tete = t.tHead.rows[0], noms = [].slice.call(tete.cells, 1).map(function (c) { return c.querySelector("b").textContent; }), n = noms.length;
    var cle = t.getAttribute("data-cle"), cols = t.querySelectorAll("col"), vus = [];
    if (n > 2) {
      var barre = document.createElement("div"), dit = document.createElement("span");
      barre.className = "tc-choix"; barre.setAttribute("role", "group");
      dit.textContent = t.getAttribute("data-comparer"); barre.setAttribute("aria-label", dit.textContent); barre.appendChild(dit);
      var boutons = noms.map(function (nom, i) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = nom;
        b.addEventListener("click", function () { changer(i); });
        barre.appendChild(b);
        return b;
      });
      t.parentNode.insertBefore(barre, t);
    }
    function montrer(neuf) {
      var l = vus.slice().sort();
      [].slice.call(t.rows).forEach(function (r) {
        for (var i = 0; i < n; i++) {
          var c = r.cells[i + 1];
          c.hidden = l.indexOf(i) < 0;
          c.classList.toggle("tc-vient", i === neuf);
        }
      });
      for (var i = 0; i < n; i++) if (cols[i + 1]) cols[i + 1].hidden = l.indexOf(i) < 0;
      t.style.setProperty("--vus", l.length);
      if (boutons) boutons.forEach(function (b, i) { b.setAttribute("aria-pressed", String(l.indexOf(i) >= 0)); });
    }
    function changer(i) {
      var k = vus.indexOf(i), max = petit.matches ? 2 : n;
      if (k >= 0) { if (vus.length <= 2) return; vus.splice(k, 1); }
      // Sur téléphone, la colonne choisie prend la place de la plus ancienne.
      else { vus.push(i); if (vus.length > max) vus.shift(); }
      montrer(k >= 0 ? -1 : i);
      choix[cle] = vus.slice();
      try { localStorage.setItem(CLE, JSON.stringify(choix)); } catch (e) { /* le choix vaut pour cette visite */ }
    }
    function poser() {
      var g = (choix[cle] || []).filter(function (i) { return i >= 0 && i < n; });
      vus = g.length > 1 ? g : noms.map(function (x, i) { return i; });
      if (petit.matches) vus = g.length > 1 ? vus.slice(-2) : [0, 1];
      montrer(-1);
    }
    poser();
    petit.addEventListener("change", poser);
    // Une ombre sous les noms dès qu'ils sont collés : on voit que les lignes passent dessous.
    var haut = document.querySelector("header.top");
    function coller() { var y = haut ? haut.offsetHeight : 0, r = t.getBoundingClientRect(); t.classList.toggle("colle", r.top < y - 1 && r.bottom > y); }
    window.addEventListener("scroll", coller, { passive: true });
    coller();
  });
})();
