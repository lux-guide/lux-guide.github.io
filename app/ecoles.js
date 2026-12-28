// La page ecoles/ : garder les lycées qui répondent aux boutons choisis. Les fiches sont déjà dans la page ; sans ce fichier, on les voit toutes.
// Dans une même rangée, un bouton OU l'autre ; entre les rangées, tout doit être vrai.
// Langue et études doivent se trouver dans la même classe : « français » et « classique » veut dire une classique en français.
(function () {
  "use strict";
  var form = document.getElementById("ec-choix"), compte = document.getElementById("ec-compte");
  if (!form) return;
  var fiches = [].slice.call(document.querySelectorAll("#ec-liste article")).map(function (a) {
    return { a: a, r: a.getAttribute("data-r").split(" "), c: a.getAttribute("data-c").split("|").map(function (x) { return x.split(" "); }) };
  });
  function a(liste) { return function (x) { return liste.indexOf(x) !== -1; }; }
  function trier() {
    var ch = {};
    [].forEach.call(form.querySelectorAll("[data-g]"), function (g) {
      ch[g.getAttribute("data-g")] = [].slice.call(g.querySelectorAll('[aria-pressed="true"]')).map(function (b) { return b.getAttribute("data-c"); });
    });
    // L'internat est une qualité du lycée, pas d'une classe. Les autres aides se cumulent.
    var internat = ch.aide.indexOf("internat") !== -1, aides = ch.aide.filter(function (x) { return x !== "internat"; }), n = 0;
    function langue(c) { return !ch.langue.length || ch.langue.some(a(c)); }
    fiches.forEach(function (f) {
      var ok = f.c.some(function (c) { return langue(c) && (!ch.voie.length || ch.voie.some(a(c))); }) &&
        aides.every(function (x) { return f.c.some(function (c) { return langue(c) && c.indexOf(x) !== -1; }); }) &&
        (!ch.lieu.length || ch.lieu.some(a(f.r))) && (!internat || f.r.indexOf("internat") !== -1);
      f.a.hidden = !ok; if (ok) n++;
    });
    var rien = !ch.langue.length && !ch.voie.length && !ch.aide.length && !ch.lieu.length;
    compte.textContent = rien ? n + " lycées. Touchez ce qui compte pour vous." : n ? n + (n > 1 ? " lycées correspondent." : " lycée correspond.") : "Aucun lycée ne réunit tout cela à l'entrée en 7ᵉ. Retirez un choix.";
  }
  form.hidden = false;
  form.addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); trier(); } });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  trier();
})();
