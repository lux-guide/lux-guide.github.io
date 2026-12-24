/* L'année des règles : le choix visible, et la mention à côté des résultats.

   Le calcul et ses jeux de règles sont dans simulateur.js (window.SIM). Ce
   module n'écrit que ce que l'écran en montre, à deux endroits possibles :

     <div data-annee="choix"></div>  la mention, les boutons 2026 et 2027, et la
                                     phrase sur ce qui n'est pas encore publié ;
     <p data-annee="dit"></p>        la mention seule, sous un résultat.

   Le choix vaut pour toute la page : simulateur, budget et Mon dossier lisent
   le même jeu, ils ne peuvent donc pas se contredire. Il n'est pas enregistré,
   voir choisirAnnee dans simulateur.js. */
(function () {
  "use strict";

  var S = window.SIM, rang = 0;
  if (!S || !S.annees) return;

  function el(t, c, txt) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function construire(z) {
    var nom = "annee-regles-" + (++rang);
    z.className = (z.className ? z.className + " " : "") + "annee-choix";
    z.appendChild(el("p", "annee-dit"));
    // De vrais boutons radio : les flèches du clavier et le lecteur d'écran
    // marchent sans rien ajouter.
    var f = el("fieldset"), lg = el("legend", null, "Règles à appliquer");
    f.appendChild(lg);
    S.annees().forEach(function (a) {
      var l = el("label"), i = el("input");
      i.type = "radio"; i.name = nom; i.value = String(a);
      i.addEventListener("change", function () { if (i.checked) S.choisirAnnee(a); });
      l.appendChild(i);
      l.appendChild(el("span", null, String(a)));
      f.appendChild(l);
    });
    z.appendChild(f);
    z.appendChild(el("p", "annee-note"));
  }

  // Remplit ou met à jour, sans jamais refaire les boutons : celui qui vient
  // d'être choisi garde le focus.
  function poser(racine) {
    var zones = (racine || document).querySelectorAll("[data-annee]");
    Array.prototype.forEach.call(zones, function (z) {
      if (z.getAttribute("data-annee") === "dit") { z.textContent = S.mentionAnnee() + "."; return; }
      if (!z.firstChild) construire(z);
      z.querySelector(".annee-dit").textContent = S.mentionAnnee();
      Array.prototype.forEach.call(z.querySelectorAll("input"), function (i) { i.checked = Number(i.value) === S.annee(); });
      var note = z.querySelector(".annee-note"), manque = S.nonPublie();
      note.textContent = manque;
      note.hidden = !manque;
    });
  }

  document.addEventListener("sim:annee", function () { poser(); });
  window.ANNEE = { poser: poser };
  poser();
})();
