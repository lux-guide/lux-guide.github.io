/* Le menu des pages traduites (en/, pt/, de/, it/, es/), écrit par _outils/pages.js
   avec des <details> : sans ce fichier, les familles s'ouvrent quand même. Il ajoute
   une seule famille ouverte à la fois, la fermeture au clic ailleurs et par Échap, et
   sur téléphone le bouton « Menu », qui montre toutes les familles sur une page. */
(function () {
  "use strict";
  var nav = document.querySelector(".en-nav"), bouton = nav && nav.querySelector(".en-menu");
  if (!bouton) return;
  var tous = Array.prototype.slice.call(nav.querySelectorAll("details")), familles = tous.filter(function (d) { return d.classList.contains("en-f"); });
  bouton.hidden = false;
  function plein() { return nav.classList.contains("ouvert"); }
  function fermer(sauf) {
    if (plein()) { nav.classList.remove("ouvert"); bouton.setAttribute("aria-expanded", "false"); }
    tous.forEach(function (d) { if (d !== sauf) d.open = false; });
  }
  bouton.addEventListener("click", function () {
    if (plein()) { fermer(); return; }
    fermer();
    nav.classList.add("ouvert");
    bouton.setAttribute("aria-expanded", "true");
    familles.forEach(function (d) { d.open = true; });
  });
  tous.forEach(function (d) {
    d.firstElementChild.addEventListener("click", function (e) {
      // Sur la page de téléphone, le nom d'une famille est un titre : tout est déjà ouvert.
      if (plein() && familles.indexOf(d) >= 0) { e.preventDefault(); return; }
      if (!d.open) fermer(d);
    });
  });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) fermer(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var o = plein() ? bouton : (tous.filter(function (d) { return d.open; })[0] || {}).firstElementChild;
    if (o) { fermer(); o.focus(); }
  });
  // De la page de téléphone à la barre du grand écran, rien ne doit rester ouvert.
  var l = window.innerWidth;
  window.addEventListener("resize", function () { if (window.innerWidth !== l) { l = window.innerWidth; fermer(); } });
})();
