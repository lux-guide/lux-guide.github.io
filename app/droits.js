// « À quoi ai-je droit » : quelques touches, et la liste des aides qui peuvent
// vous concerner, rangée par ce qu'il y a à faire.
//
// Le catalogue de app/avantages.js reste dessous. Ici, on n'affirme jamais un
// droit : chaque ligne donne la condition qui reste à vérifier, tirée du texte de
// la carte ou de la fiche citée, et la carte porte la source.
//
// Un frontalier ne voit que ce qu'une page officielle ouvre aux non-résidents
// (cae.public.lu, guichet.public.lu, mengstudien.public.lu, lues le 27 décembre
// 2026). Le reste dépend de l'assimilation fiscale, et la fiche l'explique.
//
// Rien ne quitte le navigateur. Les réponses sont gardées sous luxguide.droits.v1,
// listée dans « Mes données » (STOCKAGE de ui.js).

(function () {
  "use strict";
  var CLE = "luxguide.droits.v1", zone;

  // [clé, question, choix, plusieurs réponses possibles, affichée si]
  var QUESTIONS = [
    ["vivre", "Où vivez-vous, ou allez-vous vivre ?", [["lux", "Au Luxembourg"], ["front", "De l'autre côté de la frontière"]]],
    ["travail", "Votre travail", [["salarie", "Salarié au Luxembourg"], ["indep", "Indépendant au Luxembourg"], ["autre", "Aucun des deux"]]],
    ["toit", "Votre logement", [["loue", "Je loue"], ["achete", "Je vais acheter"], ["proprio", "Je suis propriétaire"]], false, function (r) { return r.vivre === "lux"; }],
    ["enfants", "Des enfants ?", [["attend", "À naître"], ["petit", "Moins de 4 ans"], ["moyen", "4 à 11 ans"], ["grand", "12 ans ou plus"], ["etudes", "Études supérieures"]], true],
    ["cas", "Ce qui vous concerne aussi", [["couple", "En couple, imposés ensemble"], ["seul", "J'élève seul un enfant"], ["modeste", "Revenu modeste"], ["travaux", "Travaux de rénovation"], ["jeune", "Moins de 30 ans, premier CDI"], ["etranger", "Recruté à l'étranger, 75 000 € ou plus"], ["etudiant", "Je suis étudiant"]], true]
  ];

  function a(l, x) { return (l || []).indexOf(x) >= 0; }
  // Chaque règle : l'avantage, à qui il peut servir, et ce qu'il reste à vérifier.
  // p : les réponses ; L : vit au Luxembourg ; F : de l'autre côté.
  var REGLES = [
    ["subvention-loyer", function (p, L) { return L && p.toit === "loue"; }, "Le loyer hors charges dépasse le quart de votre revenu net, et le revenu reste sous la limite légale."],
    ["garantie-locative", function (p, L) { return L && p.toit === "loue"; }, "Vous ne pouvez pas avancer la garantie, et le loyer ne dépasse pas la moitié du revenu."],
    ["bellegen-akt", function (p, L) { return L && p.toit === "achete"; }, "Vous allez occuper vous-même le logement, au moins deux ans d'affilée. Le notaire fait la demande."],
    ["prime-accession", function (p, L) { return L && (p.toit === "achete" || p.toit === "proprio"); }, "Un prêt pour votre habitation principale, un revenu sous la limite, et une demande dans l'année qui suit l'acte."],
    ["tva-3", function (p, L) { return L && p.toit !== "loue" && p.toit && a(p.cas, "travaux"); }, "Les travaux créent ou rénovent votre résidence principale."],
    ["klimabonus", function (p, L) { return L && p.toit !== "loue" && p.toit && a(p.cas, "travaux"); }, "La rénovation est énergétique. L'accord se demande avant de commencer les travaux."],
    ["allocations", function (p, L) { return aEnfant(p) && (L || actif(p)); }, "Une seule demande, pour le premier enfant.", "Vous êtes affilié au Luxembourg et vos enfants vivent dans l'Union. Selon le travail de l'autre parent, c'est le montant entier ou un complément."],
    ["cheque-service", function (p, L) { return (a(p.enfants, "petit") || a(p.enfants, "moyen")) && (L || p.travail === "salarie"); }, "La crèche, le foyer ou l'assistant parental est agréé. L'adhésion se fait à la commune.", "Un parent est citoyen de l'Union et salarié au Luxembourg, et l'enfant est gardé dans une structure agréée ici."],
    ["conge-parental", function (p) { return actif(p) && (a(p.enfants, "attend") || a(p.enfants, "petit") || a(p.enfants, "moyen")); }, "Douze mois d'affiliation sans interruption. Le premier congé se demande avant le congé de maternité, le second commence avant les six ans de l'enfant."],
    ["cim", function (p) { return a(p.cas, "seul"); }, "Vous êtes en classe 1a et l'autre parent n'habite pas avec l'enfant.", "Seulement avec l'assimilation fiscale aux résidents."],
    ["aidefi", function (p, L) { return (a(p.enfants, "etudes") || a(p.cas, "etudiant")) && (L || actif(p)); }, "La formation est éligible. La demande se refait chaque semestre.", "D'autres conditions s'appliquent aux non-résidents, et la demande se fait aussi dans le pays de résidence."],
    ["vie-chere", function (p, L) { return L && a(p.cas, "modeste"); }, "Un revenu sous la limite, selon la taille du ménage, et trois mois de résidence sans interruption."],
    ["interets", function (p, L) { return L && (p.toit === "achete" || p.toit === "proprio"); }, "Un prêt pour le logement que vous occupez."],
    ["prevoyance", function (p, L) { return L && actif(p); }, "Vous avez un contrat de prévoyance-vieillesse, ou vous voulez en ouvrir un."],
    ["epargne-logement", function (p, L) { return L && p.toit !== "proprio"; }, "Vous épargnez pour votre futur logement."],
    ["primes-assurance", function (p, L) { return L; }, "Vous payez une assurance vie, accident, maladie ou responsabilité civile."],
    ["capitaux", function (p, L) { return L && p.travail && !a(p.cas, "modeste"); }, "Vous touchez des intérêts ou des dividendes."],
    ["dons", function (p, L) { return L && !a(p.cas, "modeste"); }, "Vous donnez au moins 120 € par an à un organisme reconnu."],
    ["heures-sup", sal, "Vous faites des heures supplémentaires : elles doivent figurer à part sur la fiche de paie."],
    ["cheques-repas", sal, "Votre employeur le propose. Ce n'est pas une obligation."],
    ["prime-participative", sal, "Votre employeur fait un bénéfice et choisit d'en verser une part."],
    ["prime-jeune", function (p) { return sal(p) && a(p.cas, "jeune"); }, "Le contrat à durée indéterminée est signé à partir de 2025, et l'employeur choisit de verser la prime."],
    ["impatries", function (p, L) { return L && sal(p) && a(p.cas, "etranger"); }, "Vous n'habitiez pas près de la frontière les cinq dernières années."],
    ["cis", sal, "Un salaire brut de moins de 80 000 € par an."],
    ["deplacement", sal, "Vous habitez à plus de quatre unités d'éloignement de votre travail."],
    ["extra-pro", function (p, L) { return L && actif(p) && a(p.cas, "couple"); }, "Vous travaillez tous les deux, chacun affilié à la sécurité sociale."],
    ["transports", function () { return true; }, "Rien à faire.", "Sur la partie luxembourgeoise du trajet."],
    ["indexation", sal, "Rien à faire."]
  ];
  var LOTS = [
    ["demande", "À demander", "Personne ne le fera à votre place."],
    ["declaration", "À mettre dans la déclaration d'impôt", "Sinon, c'est perdu pour l'année."],
    ["employeur", "À voir avec l'employeur", "Lui seul peut le mettre en place."],
    ["automatique", "Déjà automatique", "À contrôler sur la fiche de paie."]
  ];
  function sal(p) { return p.travail === "salarie"; }
  function actif(p) { return p.travail === "salarie" || p.travail === "indep"; }
  function aEnfant(p) { return ["petit", "moyen", "grand"].some(function (x) { return a(p.enfants, x); }); }

  function lire() { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } }
  function garder(r) { try { localStorage.setItem(CLE, JSON.stringify(r)); } catch (e) {} }
  var R = {};

  function calculer(r) {
    var L = r.vivre === "lux";
    return REGLES.filter(function (x) { return x[1](r, L); }).map(function (x) {
      return { avantage: window.AVANTAGES.liste.filter(function (v) { return v.id === x[0]; })[0], si: !L && x[3] ? x[3] : x[2] };
    }).filter(function (x) { return x.avantage; });
  }

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  // « 315,04 € » ne dit rien sans « par mois et par enfant » : le début du
  // sous-titre de la carte, jusqu'à la première coupe.
  function unite(v) {
    if (v.id === "transports") return "Dans tout le pays, en seconde classe";
    var t = v.sous.split(/[,;]/)[0].trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function rendreResultat() {
    var barre = zone.querySelector(".dr-barre");
    barre.hidden = true;
    var res = zone.querySelector(".dr-res");
    if (!R.vivre || !R.travail) {
      res.innerHTML = '<p class="dr-attente">Répondez aux deux premières questions : la liste apparaît ici.</p>';
      return;
    }
    var L = calculer(R), n = L.filter(function (x) { return x.avantage.mode === "demande"; }).length;
    barre.hidden = false;
    barre.innerHTML = "<span><b>" + n + "</b> à demander, <b>" + L.length + '</b> en tout</span><button type="button">Voir la liste</button>';
    var h = '<h3 tabindex="-1">' + (n ? n + (n > 1 ? " aides à demander" : " aide à demander") : "Pas d'aide à demander d'après vos réponses") + "</h3>" +
      '<p class="dr-note">Une piste, pas une décision : vérifiez la condition, puis ouvrez le détail et sa source.</p>';
    LOTS.forEach(function (l) {
      var lot = L.filter(function (x) { return x.avantage.mode === l[0]; });
      if (!lot.length) return;
      // Ce qui demande un geste est ouvert ; ce qui n'en demande pas se replie.
      h += '<details class="dr-lot" data-mode="' + l[0] + '"' + (l[0] === "demande" || l[0] === "declaration" ? " open" : "") + "><summary><span>" + l[1] + " <b>" + lot.length + "</b></span><small>" + l[2] + "</small></summary><ul>" +
        lot.map(function (x) {
          var v = x.avantage;
          return '<li><a href="#avantages/' + v.id + '"><span class="dr-nom">' + esc(v.titre) + '</span><span class="dr-val">' + esc(v.chiffre) + '</span><span class="dr-si"><b>' + esc(unite(v)) + ".</b> " + esc(x.si) + "</span></a></li>";
        }).join("") + "</ul></details>";
    });
    if (R.vivre === "front") h += '<p class="dr-note">Avec l\'assimilation fiscale, un non-résident déduit aussi comme un résident : <a href="#fiche/frontalier">ce que la frontière change</a>.</p>';
    h += '<p class="dr-pied"><button type="button" class="dr-vider">Effacer mes réponses</button></p>';
    res.innerHTML = h;
  }

  function rendreQuestions() {
    zone.querySelector(".dr-q").innerHTML = QUESTIONS.map(function (q) {
      if (q[4] && !q[4](R)) return "";
      return '<fieldset><legend>' + q[1] + (q[3] ? " <small>plusieurs choix possibles</small>" : "") + '</legend><div class="dr-choix">' + q[2].map(function (c) {
        var on = q[3] ? a(R[q[0]], c[0]) : R[q[0]] === c[0];
        return '<label><input type="' + (q[3] ? "checkbox" : "radio") + '" name="dr-' + q[0] + '" value="' + c[0] + '"' + (on ? " checked" : "") + "><span>" + c[1] + "</span></label>";
      }).join("") + "</div></fieldset>";
    }).join("");
  }

  var CSS = [
    ".dr{margin:22px 0 56px;display:grid;gap:26px clamp(28px,4vw,60px)}",
    "@media (min-width:900px){.dr{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:start}}",
    ".dr fieldset{border:0;margin:0 0 22px;padding:0;min-width:0}",
    ".dr legend{padding:0;margin-bottom:10px;font-weight:600;font-size:16.5px}.dr legend small{font-weight:400;font-size:13.5px;color:var(--muted);margin-left:4px}",
    ".dr-choix{display:flex;flex-wrap:wrap;gap:8px}",
    ".dr label{position:relative;margin:0;cursor:pointer}.dr input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}",
    ".dr label span{display:flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--border-fort);border-radius:12px;background:var(--surface);font-size:15px;line-height:1.25;transition:background .15s,border-color .15s,color .15s}",
    ".dr label:hover span{border-color:var(--accent)}",
    ".dr input:checked+span{background:var(--accent);border-color:var(--accent);color:var(--surface)}",
    ".dr input:focus-visible+span{outline:2px solid var(--accent);outline-offset:3px}",
    ".dr-res{border-radius:22px;background:var(--accent-soft);padding:22px clamp(18px,2.4vw,30px)}",
    "@media (min-width:900px){.dr-res{position:sticky;top:calc(var(--h-top) + 18px);max-height:calc(100vh - var(--h-top) - 36px);overflow:auto}}",
    // Au téléphone, la liste est sous les questions : une barre dit ce qu'elle
    // contient déjà et y mène, collée au-dessus de la navigation.
    ".dr-barre{position:sticky;bottom:calc(var(--h-bas, 0px) + 10px);z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-14px 0 0;padding:8px 8px 8px 16px;border:1px solid var(--border-fort);border-radius:14px;background:var(--surface);box-shadow:var(--ombre-m)}.dr-barre[hidden]{display:none}",
    ".dr-barre b{color:var(--accent)}.dr-barre button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:10px;background:var(--accent);color:var(--surface);font:inherit;font-weight:600;cursor:pointer}",
    "@media (min-width:900px){.dr-barre{display:none}}",
    ".dr-res{scroll-margin-top:calc(var(--h-top) + 12px)}",
    ".dr-si b{font-weight:600;color:var(--text)}",
    ".dr-res h3{margin:0 0 4px;font-family:var(--serif);font-weight:400;font-size:32px;line-height:1.1;outline:none}",
    ".dr-res p.dr-note{margin:0 0 14px;font-size:14px;line-height:1.5;color:var(--text-2)}.dr-res p.dr-attente{margin:0;color:var(--text-2)}",
    ".dr-lot{border-top:1px solid var(--border-fort)}",
    ".dr-lot summary{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;padding:13px 26px 11px 0;cursor:pointer;list-style:none;position:relative;font-weight:600}",
    ".dr-lot summary::-webkit-details-marker{display:none}.dr-lot summary::after{content:'+';position:absolute;right:4px;top:9px;font-size:21px;font-weight:400;color:var(--accent)}.dr-lot[open] summary::after{content:'\\2212'}",
    ".dr-lot summary b{color:var(--accent);margin-left:3px}.dr-lot summary small{font-weight:400;font-size:13.5px;color:var(--muted)}",
    ".dr-lot ul{list-style:none;margin:0 0 10px;padding:0}.dr-lot li{margin:0}",
    ".dr-lot a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;padding:10px 0;border-top:1px solid var(--border);color:var(--text);text-decoration:none}",
    ".dr-nom{font-weight:550}.dr-lot a:hover .dr-nom{color:var(--accent);text-decoration:underline;text-underline-offset:3px}",
    ".dr-val{font-family:var(--serif);font-size:21px;line-height:1.15;color:var(--accent);white-space:nowrap}",
    ".dr-si{grid-column:1/-1;font-size:14px;line-height:1.45;color:var(--text-2)}",
    ".dr-res p.dr-pied{margin:12px 0 0}.dr-vider{min-height:44px;padding:0;border:0;background:none;color:var(--accent);font:inherit;font-size:14.5px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}",
    "@media print{.dr-q,.dr-pied{display:none}.dr-res{position:static;max-height:none}}"
  ].join("");

  function init() {
    zone = document.getElementById("avantages-droits");
    if (!zone || !window.AVANTAGES) return;
    var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
    R = lire();
    zone.className = "dr";
    zone.innerHTML = '<form class="dr-q" aria-label="Votre situation"></form><div class="dr-barre" hidden></div><section class="dr-res" aria-live="polite" aria-label="Ce qui peut vous concerner"></section>';
    rendreQuestions(); rendreResultat();
    zone.addEventListener("change", function (e) {
      var i = e.target, k = i.name.slice(3);
      if (i.type === "checkbox") {
        var l = (R[k] || []).filter(function (x) { return x !== i.value; });
        if (i.checked) l.push(i.value);
        R[k] = l;
      } else R[k] = i.value;
      if (k === "vivre") {
        if (R.vivre === "front") delete R.toit;
        rendreQuestions();
        zone.querySelector('input[name="dr-vivre"]:checked').focus();
      }
      garder(R); rendreResultat();
    });
    zone.addEventListener("submit", function (e) { e.preventDefault(); });
    zone.addEventListener("click", function (e) {
      if (e.target.closest(".dr-barre button")) {
        zone.querySelector(".dr-res").scrollIntoView({ block: "start" });
        zone.querySelector(".dr-res h3").focus({ preventScroll: true });
        return;
      }
      if (!e.target.closest(".dr-vider")) return;
      R = {}; try { localStorage.removeItem(CLE); } catch (x) {}
      rendreQuestions(); rendreResultat();
      zone.querySelector("input").focus();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.DROITS = { calculer: calculer, regles: REGLES };
})();
