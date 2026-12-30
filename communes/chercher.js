// La recherche au-dessus des cent communes : par nom de commune, de village ou de quartier.
// On sait souvent qu'on cherche à Bereldange, pas que c'est dans la commune de Walferdange.
(function () {
  "use strict";
  var f = document.getElementById("com-cherche"), dit = document.getElementById("com-dit");
  if (!f || !dit) return;
  function cle(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  var lignes = [].map.call(document.querySelectorAll("li[data-l]"), function (li) {
    var nom = li.querySelector("a").textContent;
    return { li: li, nom: nom, cle: cle(nom), lieux: (li.getAttribute("data-l") || "").split("|").filter(Boolean).map(function (n) { return [n, cle(n)]; }) };
  });
  // Le début d'un mot du nom : « belair » trouve « Rollingergrund / Belair-Nord ».
  function colle(c, q) { return (" " + c).indexOf(" " + q) >= 0; }
  function chercher() {
    var q = cle(f.q.value), n = 0, lieux = [];
    lignes.forEach(function (l) {
      var ici = !q || colle(l.cle, q), v = q ? l.lieux.filter(function (x) { return colle(x[1], q); }) : [];
      l.li.hidden = !ici && !v.length;
      if (l.li.hidden) return;
      n++;
      if (!ici) lieux.push(v[0][0] + " : commune de " + l.nom);
    });
    [].forEach.call(document.querySelectorAll("main section"), function (s) { s.hidden = !s.querySelector("li[data-l]:not([hidden])"); });
    dit.textContent = !q ? "" : !n ? "Aucun lieu de ce nom. Essayez les premières lettres." : lieux.length && lieux.length < 5 ? lieux.join(". ") + "." : n + (n > 1 ? " communes." : " commune.");
  }
  f.hidden = false;
  f.addEventListener("input", chercher);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var vus = lignes.filter(function (l) { return !l.li.hidden; });
    if (f.q.value.trim() && vus.length === 1) location.href = vus[0].li.querySelector("a").href;
  });
  if (f.q.value) chercher(); // retour en arrière : le navigateur a gardé le mot
})();
