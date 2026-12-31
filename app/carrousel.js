// Accueil : six messages qui défilent, un par chose que le site sait faire.
//
// Le titre, le texte, le bouton et l'aperçu de droite changent ensemble : une
// photo qui change seule ne dit rien de plus. La recherche, elle, ne bouge pas,
// on peut taper pendant que le reste défile. Le premier aperçu est la carte
// (app/accueil.js) ; les autres sont une photo et quatre lignes vraies, lues dans
// les bases des outils : un montant corrigé là-bas l'est aussi ici.
//
// Le défilement tourne tant qu'on le laisse. Il attend quand la souris est sur
// l'aperçu, au focus, hors de l'écran ; un choix, un balayage ou une recherche
// l'arrête, et un bouton aussi. Qui a demandé moins d'animations n'en a pas.

(function () {
  "use strict";

  var boite = document.getElementById("carrousel");
  if (!boite) return;
  var piste = boite.querySelector(".car-piste"), vues = [].slice.call(piste.children);
  var nav = boite.querySelector(".car-nav"), onglets = [].slice.call(nav.querySelectorAll("[data-vue]"));
  var dits = [].slice.call(boite.querySelectorAll(".car-dit"));
  var lecture = nav.querySelector(".car-lecture"), ici = 0;
  var calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function euros(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€"; }

  // ---------- Les lignes des aperçus ----------
  // Une ligne : l'adresse, le texte, une précision, une valeur à droite.
  function lignes(nom, liste) {
    var ul = boite.querySelector('[data-lignes="' + nom + '"]');
    if (!ul) return;
    liste.forEach(function (x) {
      var li = document.createElement("li"), a = document.createElement(x.agir ? "button" : "a"), t = document.createElement("span");
      if (x.agir) { a.type = "button"; a.addEventListener("click", x.agir); } else a.href = x.vers;
      t.textContent = x.dit;
      if (x.sous) { var s = document.createElement("small"); s.textContent = x.sous; t.appendChild(s); }
      a.appendChild(t);
      if (x.vaut) { var b = document.createElement("b"); b.textContent = x.vaut; a.appendChild(b); }
      li.appendChild(a); ul.appendChild(li);
    });
  }

  function remplir() {
    // Les loyers annoncés les plus bas à 45 minutes au plus de la capitale.
    var C = window.CARTE_ACCUEIL;
    if (C) lignes("vivre", C.communes.filter(function (c) { return c[2] && c[2] <= 45 && c[3]; })
      .sort(function (a, b) { return a[3] - b[3]; }).slice(0, 4)
      .map(function (c) { return { vers: "communes/" + c[1] + ".html", dit: c[0], sous: c[2] + "\u00a0min de la capitale", vaut: euros(c[3]) }; }));

    var S = window.SIM;
    if (S) {
      lignes("salaire", [40000, 60000, 80000, 100000].map(function (brut) {
        var r = S.calcul({ brut: brut, classe: "classe1", mois: 12, forfaits: true });
        return { vers: "#simulateur", dit: euros(brut) + " brut par an", vaut: euros(r.netMensuel) };
      }));
      var an = boite.querySelector("[data-an]");
      if (an) an.textContent = S.annee();
    }

    var A = window.AVANTAGES;
    if (A) lignes("aides", ["bellegen-akt", "subvention-loyer", "cheque-service", "transports"].map(function (id) {
      return A.liste.filter(function (a) { return a.id === id; })[0];
    }).filter(Boolean).map(function (a) { return { vers: "#avantages/" + a.id, dit: a.titre.split(",").pop().trim().replace(/^le /, ""), sous: a.sous, vaut: a.chiffre }; }));

    var K = window.KB;
    if (K) {
      lignes("conseils", ["arrivee", "bail", "deductions", "garde"].map(function (id) {
        return K.fiches.filter(function (f) { return f.id === id; })[0];
      }).filter(Boolean).map(function (f) { return { vers: "fiches/" + id2page(f.id), dit: f.titre }; }));
      lignes("questions", [["bail", "Quelle garantie"], ["garde", "Existe-t-il"], ["permis", "Un permis"], ["telecom", "Combien de temps"]].map(function (q) {
        return K.faq.filter(function (x) { return x.fiche === q[0] && x.q.indexOf(q[1]) === 0; })[0];
      }).filter(Boolean).map(function (x) { return { dit: x.q, agir: function () { window.UI.demanderAssistant(x.q); } }; }));
    }
  }
  function id2page(id) { return id.replace(/_/g, "-") + ".html"; }

  // ---------- Changer de vue ----------
  function photo(i) {
    var im = vues[i] && vues[i].querySelector("img[data-src]");
    if (im) { im.src = im.getAttribute("data-src"); im.removeAttribute("data-src"); }
  }
  function marquer(i) {
    ici = i;
    onglets.forEach(function (o, k) { if (k === i) o.setAttribute("aria-current", "true"); else o.removeAttribute("aria-current"); });
    // Une vue hors cadre ne se tabule pas et ne se lit pas.
    vues.forEach(function (v, k) { v.inert = k !== i; });
    // Le message sort du côté d'où l'on vient, comme l'aperçu.
    dits.forEach(function (d, k) { d.classList.toggle("ici", k === i); d.classList.toggle("avant", k < i); });
    photo(i); photo(i + 1);
  }
  function aller(i, sec) {
    photo(i);
    piste.scrollTo({ left: vues[i].offsetLeft - vues[0].offsetLeft, behavior: calme || sec ? "auto" : "smooth" });
    marquer(i);
  }
  // Au doigt, c'est le balayage qui décide : on lit où il s'est posé.
  var pose;
  piste.addEventListener("scroll", function () {
    clearTimeout(pose);
    pose = setTimeout(function () {
      var i = Math.round(piste.scrollLeft / piste.clientWidth);
      if (i !== ici && vues[i]) marquer(i);
    }, 120);
  }, { passive: true });
  window.addEventListener("resize", function () { if (ici) aller(ici, true); });

  // ---------- Le défilement ----------
  // La barre de l'onglet courant se remplit en CSS, et la fin de cette animation
  // fait avancer : ce que l'on voit et ce qui se passe ne peuvent pas diverger.
  function jouer(oui) {
    boite.classList.toggle("joue", oui);
    lecture.setAttribute("aria-label", oui ? "Arrêter le défilement" : "Faire défiler les messages");
    lecture.title = lecture.getAttribute("aria-label");
  }
  nav.addEventListener("animationend", function (e) {
    if (e.animationName !== "car-avance") return;
    var suite = (ici + 1) % vues.length;
    // La carte revient avec une autre grandeur : app/accueil.js la choisit.
    if (!suite) document.getElementById("carte-accueil").dispatchEvent(new Event("revient"));
    aller(suite);
  });
  onglets.forEach(function (o, i) { o.addEventListener("click", function () { jouer(false); aller(i); }); });
  lecture.addEventListener("click", function () { jouer(!boite.classList.contains("joue")); });
  piste.addEventListener("touchstart", function () { jouer(false); }, { passive: true });
  piste.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") boite.classList.add("attend"); });
  piste.addEventListener("pointerleave", function () { boite.classList.remove("attend"); });
  // Le message se balaie aussi : au doigt, c'est lui qu'on a sous le pouce.
  var bloc = boite.querySelector(".car-dits"), x0 = null, y0 = 0;
  bloc.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  bloc.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0, i = ici + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) < 45 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    jouer(false);
    if (vues[i]) aller(i);
  }, { passive: true });
  piste.addEventListener("wheel", function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) jouer(false); }, { passive: true });

  // Une commune tapée dans la recherche s'allume sur la carte : il faut la voir.
  var champ = document.getElementById("q-accueil"), carte = document.getElementById("carte-accueil");
  if (champ) champ.addEventListener("input", function () {
    jouer(false);
    setTimeout(function () { if (ici && carte.classList.contains("cherche")) aller(0); }, 0);
  });

  remplir();
  marquer(0);
  if (calme) lecture.hidden = true;
  else {
    if ("IntersectionObserver" in window) new IntersectionObserver(function (l) {
      boite.classList.toggle("loin", !l[l.length - 1].isIntersecting);
    }, { threshold: .3 }).observe(boite);
    // Après le chargement : la carte finit d'abord de se remplir.
    if (document.readyState === "complete") jouer(true);
    else window.addEventListener("load", function () { jouer(true); });
  }
})();
