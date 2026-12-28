// La page travail/ : chercher son métier dans les offres déclarées à l'ADEM.
// Rien n'est envoyé : le fichier travail/metiers.json est lu une fois, la recherche se fait dans la page.
// Sans ce script, la page montre les vingt métiers les plus demandés.
(function () {
  "use strict";
  var form = document.getElementById("tr-cherche"), champ = document.getElementById("tr-q"), res = document.getElementById("tr-res"), D = null, demande = false;
  if (!form || !window.fetch) return;
  // Les mots des gens, quand l'ADEM en emploie un autre.
  var AUTREMENT = { menage: "surface proprete", femme: "", homme: "", prof: "enseignant professeur", professeur: "enseignant professeur", nounou: "garde enfants", informaticien: "informatique", data: "decisionnel big", scientist: "big", dev: "developpeur", rh: "ressources humaines", caissier: "caisse", caissiere: "caisse", camion: "poids lourd", chauffeur: "conducteur chauffeur", routier: "poids lourd", macon: "macon", juriste: "juriste", avocat: "avocat", serveur: "serveur", commis: "commis cuisine", banquier: "bancaire banque", secretaire: "secretaire assistant administratif", docteur: "medecin", vendeur: "vendeur", vendeuse: "vendeur" };
  function plat(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " "); }
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function nb(x) { return String(x).replace(/\B(?=(\d{3})+$)/g, "\u202f"); }
  function mois() { return ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][+D.fin.slice(5, 7) - 1]; }
  function chercher() {
    var mots = plat(champ.value).split(/[^a-z0-9]+/).filter(function (m) { return m.length > 1 && !/^(de|du|des|le|la|les|un|une|en|et|au|dans|pour|je|suis)$/.test(m) && AUTREMENT[m] !== ""; });
    if (!mots.length || !D) { res.innerHTML = ""; return; }
    var trouves = D.metiers.map(function (m) {
      var note = 0;
      mots.forEach(function (mot) {
        var pistes = (AUTREMENT.hasOwnProperty(mot) ? AUTREMENT[mot] : mot).split(" ").filter(Boolean), mieux = 0;
        pistes.forEach(function (p) {
          // Le début du mot suffit : « infirm » trouve infirmier et infirmière.
          var racine = p.length > 6 ? p.slice(0, -2) : p;
          m.cles.forEach(function (c, i) { if ((" " + c).indexOf(" " + racine) !== -1) mieux = Math.max(mieux, i === 0 ? 3 : i === 1 ? 2.5 : 1.5); });
        });
        note += mieux;
      });
      return { m: m, note: note, rang: note + 0.6 * Math.log(m.a) / Math.LN10 };
    }).filter(function (x) { return x.note > 0; });
    // Tous les mots d'abord ; à défaut, un seul suffit.
    var pleins = trouves.filter(function (x) { return x.note >= mots.length * 1.5; });
    trouves = (pleins.length ? pleins : trouves).sort(function (a, b) { return b.rang - a.rang; }).slice(0, 4);
    if (!trouves.length) { res.innerHTML = "<p>Aucun métier à ce nom parmi ceux qui comptent au moins cinq offres par an. Essayez un mot plus simple, comme « cuisine » ou « vente ».</p>"; return; }
    res.innerHTML = trouves.map(function (x) {
      var m = x.m, d = D.domaines[m.d], e = m.b >= 20 ? Math.round(100 * (m.a - m.b) / m.b) : null, noms = m.ap.slice(0, 4).map(function (n) { return esc(n); }).join(", ");
      return "<article><h3>" + esc(m.n) + (m.p ? " <small>en pénurie</small>" : "") + "</h3><p><b>" + nb(m.a) + " postes</b> déclarés en un an" + (e === null ? "" : e > 2 ? ", " + e + " % de plus que l'année d'avant" : e < -2 ? ", " + -e + " % de moins que l'année d'avant" : ", autant que l'année d'avant") + ". " + (m.l ? m.l + (m.l > 1 ? " étaient libres" : " était libre") + " fin " + mois() + "." : "Aucun n'était libre fin " + mois() + ".") + "</p>" +
        (d && d[2] ? "<p>Dans tout le domaine « " + esc(d[0]) + " » : " + nb(d[1]) + " postes libres pour " + nb(d[2]) + " personnes inscrites à l'ADEM.</p>" : "") + (noms ? '<p class="hint">' + noms + "</p>" : "") + "</article>";
    }).join("") + '<p><a href="https://adem.public.lu/fr/demandeurs-demploi/consulter-offres-demploi/adem-jobboard.html" target="_blank" rel="noopener">Voir les offres sur le JobBoard de l\'ADEM</a></p>';
  }
  function charger() {
    if (demande) return; demande = true;
    fetch("metiers.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      d.metiers.forEach(function (m) { m.cles = [plat(m.n)].concat(m.ap.map(plat)); }); D = d; chercher();
    }).catch(function () { demande = false; if (champ.value) res.innerHTML = "<p>Les chiffres n'ont pas pu être lus. Réessayez dans un instant.</p>"; });
  }
  form.hidden = false;
  champ.addEventListener("focus", charger);
  champ.addEventListener("input", function () { charger(); chercher(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); charger(); chercher(); });
})();
