// Les jours de paiement de 2027, sur la page des échéances, en six langues.
// Chaque jour est recopié du calendrier de la caisse qui paie, lu le 1er janvier 2027.
// En fin d'année : lire les calendriers suivants (les adresses sont dans SOURCES), changer ANNEE et JOURS.
"use strict";
var ANNEE = 2027;
// Par mois où l'argent arrive : allocations familiales, pension, Revis et autres aides du FNS.
// La pension d'un mois est payée à la fin du mois d'avant : le 27 janvier, c'est celle de février.
// Le 1er décembre, la CNAP paie l'allocation de fin d'année ; janvier 2028 n'est pas encore publié.
var JOURS = [
  [[25], [27], []], [[25], [24], [1]], [[25], [25], [1]], [[23], [28], [1, 30]],
  [[25], [27], []], [[25], [28], [1]], [[23], [28], [1, 30]], [[25], [27], []],
  [[24], [28], [1]], [[25], [27], [1, 29]], [[25], [26], []], [[20], [1], [1, 31]]
];
var SOURCES = [
  ["CAE", "https://cae.public.lu/fr/support/liquidations.html"], ["CNAP", "https://cnap.public.lu/fr/pensions/calendrier-paiements.html"],
  ["Fonds national de solidarité", "https://fns.public.lu/fr/support/liquidations.html"], ["ADEM", "https://adem.public.lu/fr/demandeurs-demploi/demander-indemnites-chomage/faq-cho.html"]
];
// col : mois, puis les trois colonnes ; fiches : où mène chaque colonne.
var FICHES = ["allocations", "pension", "coup_dur"];
var L = {
  fr: { h: "Quand l'argent arrive en 2027", intro: "Les jours de paiement publiés par chaque caisse.", col: ["Mois", "Allocations familiales", "Pension", "Revis"], fin: "Allocation de fin d'année", next: "prochain",
    notes: ["La pension est payée à la fin du mois d'avant : celle de février arrive fin janvier.", "L'indemnité de congé parental suit les jours des allocations familiales.", "Le chômage est versé le 5e jour ouvré du mois suivant.", "Votre banque peut mettre un ou deux jours de plus, surtout à l'étranger."], src: "Sources, lues le 1er janvier 2027 :" },
  en: { h: "When the money arrives in 2027", intro: "The payment days published by each fund.", col: ["Month", "Family allowance", "Pension", "Revis"], fin: "End-of-year allowance", next: "next",
    notes: ["The pension is paid at the end of the month before: the one for February arrives in late January.", "Parental leave benefit follows the family allowance days.", "Unemployment benefit is paid on the 5th working day of the next month.", "Your bank may take one or two more days, above all abroad."], src: "Sources, in French, read on 1 January 2027:" },
  pt: { h: "Quando chega o dinheiro em 2027", intro: "Os dias de pagamento publicados por cada caixa.", col: ["Mês", "Abono de família", "Pensão", "Revis"], fin: "Subsídio de fim de ano", next: "próximo",
    notes: ["A pensão é paga no fim do mês anterior: a de fevereiro chega no fim de janeiro.", "A licença parental segue os dias do abono de família.", "O desemprego é pago no 5.º dia útil do mês seguinte.", "O banco pode demorar mais um ou dois dias, sobretudo no estrangeiro."], src: "Fontes, em francês, lidas a 1 de janeiro de 2027:" },
  de: { h: "Wann das Geld 2027 kommt", intro: "Die Zahltage, wie jede Kasse sie veröffentlicht.", col: ["Monat", "Kindergeld", "Rente", "Revis"], fin: "Jahresend­zulage", next: "als Nächstes",
    notes: ["Die Rente kommt am Ende des Vormonats: die für Februar Ende Januar.", "Für das Elterngeld gelten die Tage des Kindergelds.", "Das Arbeitslosengeld kommt am 5. Arbeitstag des Folgemonats.", "Ihre Bank kann ein oder zwei Tage länger brauchen, vor allem im Ausland."], src: "Quellen, auf Französisch, gelesen am 1. Januar 2027:" },
  it: { h: "Quando arriva il denaro nel 2027", intro: "I giorni di pagamento pubblicati da ogni cassa.", col: ["Mese", "Assegni familiari", "Pensione", "Revis"], fin: "Assegno di fine anno", next: "prossimo",
    notes: ["La pensione è pagata alla fine del mese prima: quella di febbraio arriva a fine gennaio.", "Il congedo parentale segue i giorni degli assegni familiari.", "La disoccupazione è pagata il 5° giorno lavorativo del mese dopo.", "La banca può metterci uno o due giorni in più, soprattutto all'estero."], src: "Fonti, in francese, lette il 1° gennaio 2027:" },
  es: { h: "Cuándo llega el dinero en 2027", intro: "Los días de pago publicados por cada caja.", col: ["Mes", "Prestaciones familiares", "Pensión", "Revis"], fin: "Ayuda de fin de año", next: "próximo",
    notes: ["La pensión se paga al final del mes anterior: la de febrero llega a finales de enero.", "El permiso parental sigue los días de las prestaciones familiares.", "El paro se paga el 5.º día laborable del mes siguiente.", "El banco puede tardar uno o dos días más, sobre todo en el extranjero."], src: "Fuentes, en francés, leídas el 1 de enero de 2027:" }
};
function deux(n) { return (n < 10 ? "0" : "") + n; }
function jour(l, n) { return l === "de" ? n + "." : n === 1 && (l === "fr" || l === "it") ? (l === "fr" ? "1er" : "1°") : String(n); }
// lien(id) : l'adresse de la fiche dans cette langue.
exports.versements = function (l, esc, lien) {
  var X = L[l];
  function mois(m) { var t = new Date(Date.UTC(ANNEE, m, 1)).toLocaleDateString(l, { month: "long", timeZone: "UTC" }); return t.charAt(0).toUpperCase() + t.slice(1); }
  var lignes = JOURS.map(function (r, m) {
    return "<tr><td>" + esc(mois(m)) + "</td>" + r.map(function (js, c) {
      return '<td class="num">' + (js.map(function (j) { return '<time datetime="' + ANNEE + "-" + deux(m + 1) + "-" + deux(j) + '">' + jour(l, j) + "</time>"; }).join(", ") || '<span class="ec-rien" aria-hidden="true">·</span>') +
        (c === 1 && m === 11 ? "<small>" + esc(X.fin) + "</small>" : "") + "</td>";
    }).join("") + "</tr>";
  }).join("\n");
  // Le prochain jour de chaque colonne se voit : calculé dans le navigateur, sinon la page vieillirait.
  var script = '(function(){var t=document.getElementById("ec-pay"),d=new Date(),a=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),v={};[].forEach.call(t.querySelectorAll("time"),function(e){var c=e.parentNode.cellIndex;if(e.dateTime<a)e.className="ec-vu";else if(!v[c]){v[c]=1;e.className="ec-suiv";e.title=t.getAttribute("data-suiv")}})})()';
  return '<section class="ec-pay" id="versements"><h2>' + esc(X.h) + "</h2><p>" + esc(X.intro) + '</p>\n<div class="table-wrap tient"><table id="ec-pay" data-suiv="' + esc(X.next) + '"><thead><tr>' +
    X.col.map(function (c, i) { return "<th" + (i ? ' class="num"' : "") + ">" + (i ? '<a href="' + lien(FICHES[i - 1]) + '">' + esc(c) + "</a>" : esc(c)) + "</th>"; }).join("") + "</tr></thead><tbody>\n" + lignes + "\n</tbody></table></div>\n<ul>" +
    X.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + '</ul>\n<p class="hint">' + esc(X.src) + " " + SOURCES.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener"' + (l === "fr" ? "" : ' hreflang="fr"') + ">" + esc(s[0]) + "</a>"; }).join(", ") + ".</p></section>\n<script>" + script + "</script>\n";
};
// Le lien vers ce tableau, en haut de la page : il est loin sous le formulaire.
exports.saut = function (l, esc) { return '<p class="ec-saut"><a href="#versements">' + esc(L[l].h) + "</a></p>\n"; };
