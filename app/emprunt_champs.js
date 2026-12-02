/* Capacité d'emprunt : des champs à la mesure de ce qu'ils reçoivent.

   Une liste déroulante de trois ou quatre choix cachait ses choix et coupait
   son texte dès que la colonne était étroite (« Premier logement, résidenc »).
   Elle devient une rangée de boutons : tous les choix se lisent, celui qui est
   retenu se voit. Un nombre d'enfants devient un compteur, moins et plus.

   Rien ne change pour le calcul. La liste d'origine reste dans la page, cachée,
   et garde son id : ui.js la lit et la remplit comme avant. Ce module écrit sa
   valeur et envoie les événements « input » et « change » qu'un geste sur la
   liste aurait envoyés. Dans l'autre sens, ui.js remplit les listes sans
   événement quand il relit une saisie gardée : l'événement « emprunt:plan »,
   qui suit chaque calcul, sert à recaler les boutons.

   Le texte d'un choix vient de l'option, coupé à la virgule : « 40 %, la plus
   courante » donne « 40 % » et, dessous, « la plus courante ». Changer un
   intitulé se fait donc dans index.html, comme pour une liste. */
(function () {
  "use strict";

  var CHOIX = ["e-situation", "e-effort", "e-part"];
  var COMPTEURS = ["e-enfants"];

  function el(t, c, txt) {
    var n = document.createElement(t);
    if (c) n.className = c;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function prevenir(champ) {
    champ.dispatchEvent(new Event("input", { bubbles: true }));
    champ.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // ---------- Une liste courte devient une rangée de boutons ----------

  var recaler = [];

  CHOIX.forEach(function (id) {
    var liste = document.getElementById(id);
    if (!liste || liste.tagName !== "SELECT") return;
    var groupe = el("div", "choix");
    groupe.setAttribute("role", "radiogroup");
    var intitule = liste.parentNode.querySelector("label");
    if (intitule) {
      if (!intitule.id) intitule.id = id + "-nom";
      groupe.setAttribute("aria-labelledby", intitule.id);
    }

    var boutons = Array.prototype.map.call(liste.options, function (o) {
      var b = el("button");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.dataset.v = o.value;
      var txt = o.textContent, i = txt.indexOf(",");
      b.appendChild(el("b", null, i < 0 ? txt : txt.slice(0, i)));
      if (i >= 0) b.appendChild(el("i", null, txt.slice(i + 1).trim()));
      b.addEventListener("click", function () { retenir(o.value, true); });
      groupe.appendChild(b);
      return b;
    });

    function montrer() {
      boutons.forEach(function (b) {
        var oui = b.dataset.v === liste.value;
        b.setAttribute("aria-checked", oui ? "true" : "false");
        b.tabIndex = oui ? 0 : -1;
      });
    }
    function retenir(v, parGeste) {
      if (liste.value !== v) {
        liste.value = v;
        if (parGeste) prevenir(liste);
      }
      montrer();
    }
    // Les flèches passent d'un choix à l'autre, comme dans un groupe de boutons radio.
    groupe.addEventListener("keydown", function (e) {
      var pas = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!pas) return;
      e.preventDefault();
      var k = boutons.indexOf(document.activeElement);
      var suivant = boutons[(k + pas + boutons.length) % boutons.length];
      retenir(suivant.dataset.v, true);
      suivant.focus();
    });

    liste.hidden = true;
    liste.setAttribute("aria-hidden", "true");
    liste.tabIndex = -1;
    liste.parentNode.insertBefore(groupe, liste);
    montrer();
    recaler.push(montrer);
  });

  // ---------- Un petit nombre entier devient un compteur ----------

  COMPTEURS.forEach(function (id) {
    var champ = document.getElementById(id);
    if (!champ || champ.parentNode.classList.contains("compteur")) return;
    var cadre = el("span", "compteur");
    var moins = el("button", null, "−"), plus = el("button", null, "+");
    var intitule = champ.parentNode.querySelector("label");
    var nom = intitule ? intitule.textContent.toLowerCase() : "";
    moins.type = plus.type = "button";
    moins.setAttribute("aria-label", "Retirer un : " + nom);
    plus.setAttribute("aria-label", "Ajouter un : " + nom);
    champ.parentNode.insertBefore(cadre, champ);
    cadre.appendChild(moins);
    cadre.appendChild(champ);
    cadre.appendChild(plus);

    function bornes() {
      var v = Number(champ.value) || 0;
      moins.disabled = champ.min !== "" && v <= Number(champ.min);
      plus.disabled = champ.max !== "" && v >= Number(champ.max);
    }
    function bouger(sens) {
      if (sens > 0) champ.stepUp(); else champ.stepDown();
      prevenir(champ);
      bornes();
    }
    moins.addEventListener("click", function () { bouger(-1); });
    plus.addEventListener("click", function () { bouger(1); });
    champ.addEventListener("input", bornes);
    bornes();
    recaler.push(bornes);
  });

  document.addEventListener("emprunt:plan", function () {
    recaler.forEach(function (f) { f(); });
  });
})();
