// La page frontaliers/ : le pays choisi, et le calcul des deux plafonds de
// télétravail. Sans ce script, la page montre les trois pays à la suite.
//
// Les règles viennent de l'ACD (34 jours par an, secteur privé, tous les jours
// travaillés hors du Luxembourg comptent) et du CCSS (part du temps de travail :
// moins de 25 %, de 25 à moins de 50 %, 50 % et plus), pages lues le 27 décembre 2026.
(function () {
  "use strict";
  var CLE = "luxguide.pays.v1", choix = document.querySelector(".fr-pays"), calc = document.getElementById("fr-calcul");
  if (!choix) return;
  var T = {
    erreur: "Vous télétravaillez plus de jours que vous n'en travaillez : vérifiez les deux premiers champs.", an: "{0} jours par an", part: "{0} du temps",
    impot: "Impôt : le plafond est de 34 jours.", impotok: "Le Luxembourg garde l'imposition de tout le salaire.", impotnon: "Au-delà, le Luxembourg n'impose plus les jours travaillés hors du pays, et votre pays de résidence peut les imposer.",
    social: "Sécurité sociale :", s50: "elle passe en principe dans votre pays de résidence. Parlez-en à l'employeur avant de commencer.", s25: "vous pouvez rester affilié au Luxembourg grâce à l'accord-cadre, si l'employeur en fait la demande.",
    s0: "vous restez en principe affilié au Luxembourg. L'employeur doit quand même déclarer ce télétravail."
  };
  // Une page dans une autre langue apporte ses phrases.
  var autre = document.getElementById("fr-l"), LA = document.documentElement.lang;
  if (autre) T = JSON.parse(autre.textContent);
  function pays(p) {
    [].forEach.call(document.querySelectorAll("[data-pays]"), function (e) { e.hidden = e.getAttribute("data-pays") !== p; });
    [].forEach.call(choix.querySelectorAll("button"), function (b) { var o = b.value === p; b.classList.toggle("actif", o); b.setAttribute("aria-pressed", o); });
  }
  var garde = null; try { garde = localStorage.getItem(CLE); } catch (e) {}
  choix.hidden = false;
  pays(/^(fr|be|de)$/.test(garde) ? garde : LA === "de" ? "de" : "fr");
  choix.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    pays(b.value); try { localStorage.setItem(CLE, b.value); } catch (x) {}
  });

  function compter() {
    var tele = +calc.querySelector("[name=tele]").value, jours = +calc.querySelector("[name=jours]").value, sem = Math.max(1, Math.min(52, +calc.querySelector("[name=semaines]").value || 44));
    var autres = Math.max(0, +calc.querySelector("[name=autres]").value || 0);
    var an = Math.round(tele * sem + autres), part = Math.round(tele / jours * 100), r = calc.querySelector(".fr-res");
    if (tele > jours) { r.innerHTML = "<p>" + T.erreur + "</p>"; return; }
    r.innerHTML = '<div class="' + (an > 34 ? "alerte" : "ok") + '"><b>' + T.an.replace("{0}", an) + "</b><span>" + T.impot + " " + (an > 34 ? T.impotnon : T.impotok) + "</span></div>" +
      '<div class="' + (part >= 50 ? "alerte" : "ok") + '"><b>' + T.part.replace("{0}", part + (LA === "en" ? "%" : "\u00a0%")) + "</b><span>" + T.social + " " + (part >= 50 ? T.s50 : part >= 25 ? T.s25 : T.s0) + "</span></div>";
  }
  calc.hidden = false;
  calc.addEventListener("input", compter);
  calc.addEventListener("submit", function (e) { e.preventDefault(); });
  compter();
})();
