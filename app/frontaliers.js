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
  function pays(p) {
    [].forEach.call(document.querySelectorAll("[data-pays]"), function (e) { e.hidden = e.getAttribute("data-pays") !== p; });
    [].forEach.call(choix.querySelectorAll("button"), function (b) { var o = b.value === p; b.classList.toggle("actif", o); b.setAttribute("aria-pressed", o); });
  }
  var garde = null; try { garde = localStorage.getItem(CLE); } catch (e) {}
  choix.hidden = false;
  pays(/^(fr|be|de)$/.test(garde) ? garde : "fr");
  choix.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    pays(b.value); try { localStorage.setItem(CLE, b.value); } catch (x) {}
  });

  function compter() {
    var tele = +calc.querySelector("[name=tele]").value, jours = +calc.querySelector("[name=jours]").value, sem = Math.max(1, Math.min(52, +calc.querySelector("[name=semaines]").value || 44));
    var autres = Math.max(0, +calc.querySelector("[name=autres]").value || 0);
    var an = Math.round(tele * sem + autres), part = Math.round(tele / jours * 100), r = calc.querySelector(".fr-res");
    if (tele > jours) { r.innerHTML = "<p>Vous télétravaillez plus de jours que vous n'en travaillez : vérifiez les deux premiers champs.</p>"; return; }
    var social = part >= 50 ? ["alerte", "La sécurité sociale passe en principe dans votre pays de résidence. Parlez-en à l'employeur avant de commencer."]
      : part >= 25 ? ["ok", "Vous pouvez rester affilié au Luxembourg grâce à l'accord-cadre, si l'employeur en fait la demande."]
      : ["ok", "Vous restez en principe affilié au Luxembourg. L'employeur doit quand même déclarer ce télétravail."];
    r.innerHTML = '<div class="' + (an > 34 ? "alerte" : "ok") + '"><b>' + an + " jours par an</b><span>Impôt : le plafond est de 34 jours. " + (an > 34 ? "Au-delà, le Luxembourg n'impose plus les jours travaillés hors du pays, et votre pays de résidence peut les imposer." : "Le Luxembourg garde l'imposition de tout le salaire.") + "</span></div>" +
      '<div class="' + social[0] + '"><b>' + part + " % du temps</b><span>Sécurité sociale : " + social[1] + "</span></div>";
  }
  calc.hidden = false;
  calc.addEventListener("input", compter);
  calc.addEventListener("submit", function (e) { e.preventDefault(); });
  compter();
})();
