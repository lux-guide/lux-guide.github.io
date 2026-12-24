// Bareme officiel ACD 2025, impot sur le revenu des personnes physiques.
// Source : https://impotsdirects.public.lu/fr/baremes.html, fichier bareme-2025-format-excel.xlsx
// Format par tranche : [limite inferieure, limite superieure, taux, deduction]
// Impot = taux * revenu imposable - deduction, pour la tranche ou tombe le revenu.
window.BAREME_2025 = {"classe1": [[0.0, 13200.0, 0.0, 0.0], [13250.0, 15400.0, 0.08, 1058.4], [15450.0, 17600.0, 0.09, 1212.75], [17650.0, 19800.0, 0.1, 1389.15], [19850.0, 22050.0, 0.11, 1587.6], [22100.0, 24250.0, 0.12, 1808.1], [24300.0, 26550.0, 0.14, 2293.2], [26600.0, 28800.0, 0.16, 2824.2], [28850.0, 31100.0, 0.18, 3401.1], [31150.0, 33400.0, 0.2, 4023.9], [33450.0, 35700.0, 0.22, 4692.6], [35750.0, 38000.0, 0.24, 5407.2], [38050.0, 40300.0, 0.26, 6167.7], [40350.0, 42600.0, 0.28, 6974.1], [42650.0, 44900.0, 0.3, 7826.4], [44950.0, 47200.0, 0.32, 8724.6], [47250.0, 49500.0, 0.34, 9668.7], [49550.0, 51750.0, 0.36, 10658.7], [51800.0, 54050.0, 0.38, 11694.6], [54100.0, 117450.0, 0.39, 12235.5], [117500.0, 176150.0, 0.4, 13410.0], [176200.0, 234850.0, 0.41, 15171.6], [234900.0, null, 0.42, 17520.3]], "classe1a": [[0.0, 26450.0, 0.0, 0.0], [26500.0, 28200.0, 0.1, 2646.0], [28250.0, 29950.0, 0.1125, 2998.8], [30000.0, 31750.0, 0.125, 3373.65], [31800.0, 33500.0, 0.1375, 3770.55], [33550.0, 35250.0, 0.15, 4189.5], [35300.0, 37100.0, 0.175, 5071.5], [37150.0, 38950.0, 0.2, 5999.4], [39000.0, 40750.0, 0.225, 6973.2], [40800.0, 42600.0, 0.25, 7992.9], [42650.0, 44450.0, 0.275, 9058.5], [44500.0, 46250.0, 0.3, 10170.0], [46300.0, 48100.0, 0.325, 11327.4], [48150.0, 49950.0, 0.35, 12530.7], [50000.0, 51800.0, 0.375, 13779.9], [51850.0, 117450.0, 0.39, 14556.96], [117500.0, 176150.0, 0.4, 15731.46], [176200.0, 234850.0, 0.41, 17493.06], [234900.0, null, 0.42, 19841.76]], "classe2": [[0.0, 26450.0, 0.0, 0.0], [26500.0, 30850.0, 0.08, 2116.8], [30900.0, 35250.0, 0.09, 2425.5], [35300.0, 39650.0, 0.1, 2778.3], [39700.0, 44100.0, 0.11, 3175.2], [44150.0, 48500.0, 0.12, 3616.2], [48550.0, 53100.0, 0.14, 4586.4], [53150.0, 57650.0, 0.16, 5648.4], [57700.0, 62250.0, 0.18, 6802.2], [62300.0, 66850.0, 0.2, 8047.8], [66900.0, 71450.0, 0.22, 9385.2], [71500.0, 76050.0, 0.24, 10814.4], [76100.0, 80600.0, 0.26, 12335.4], [80650.0, 85200.0, 0.28, 13948.2], [85250.0, 89800.0, 0.3, 15652.8], [89850.0, 94400.0, 0.32, 17449.2], [94450.0, 99000.0, 0.34, 19337.4], [99050.0, 103550.0, 0.36, 21317.4], [103600.0, 108150.0, 0.38, 23389.2], [108200.0, 234900.0, 0.39, 24471.0], [234950.0, 352300.0, 0.4, 26820.0], [352350.0, 469700.0, 0.41, 30343.2], [469750.0, null, 0.42, 35040.6]]};

// Le barème de 2027, construit depuis la loi du 18 décembre 2026 (budget 2027,
// Mémorial A673, article 4, points 6 et 7), qui remplace les articles 118 et
// 120bis de la loi de l'impôt sur le revenu. L'ACD n'avait pas encore publié
// son fichier au 24 décembre 2026 : les tranches sont donc celles de la loi, et
// les déductions se calculent, elles ne se recopient pas.
//
// La même construction, avec les bornes de 2025, redonne à l'identique les
// déductions du fichier de l'ACD ci-dessus, pour les trois classes : c'est la
// preuve que la règle est bien lue. Quand l'ACD publiera son fichier 2027,
// comparer les déductions suffit.
//
// def : bornes  la fin de chaque tranche, article 118, la première à 0 % ;
//       taux    un taux de plus que de bornes, le dernier est sans limite ;
//       complement1a  article 120bis : le revenu est réduit d'un quart de ce
//                     qui lui manque pour atteindre ce montant ;
//       seuil1a       à partir de là, le taux d'accroissement de la classe 1a
//                     est plafonné aux taux des quatre dernières tranches.
window.construireBareme = function (def) {
  // Les produits de taux à deux décimales laissent des queues en 1e-12.
  function net(x) { return Math.round(x * 1e6) / 1e6; }
  // Une liste [début, taux marginal] devient une table [de, à, taux, déduction].
  // La déduction est celle qui rend l'impôt continu d'une tranche à l'autre.
  function table(tranches) {
    var out = [], ded = 0;
    tranches.forEach(function (t, i) {
      if (i) ded = net(ded + (t[1] - tranches[i - 1][1]) * t[0]);
      out.push([t[0], i + 1 < tranches.length ? tranches[i + 1][0] : null, t[1], ded]);
    });
    return out;
  }
  var debuts = [0].concat(def.bornes);
  var classe1 = debuts.map(function (d, i) { return [d, def.taux[i]]; });
  // Classe 2, article 121 : le double de l'impôt sur la moitié du revenu.
  var classe2 = debuts.map(function (d, i) { return [d * 2, def.taux[i]]; });
  // Classe 1a : le tarif s'applique à 1,25 x revenu moins un quart du
  // complément. Chaque euro en vaut donc 1,25 devant le tarif, jusqu'au seuil
  // où la loi plafonne l'accroissement.
  var classe1a = [[0, 0]];
  def.bornes.forEach(function (b, i) {
    var debut = net((b + def.complement1a / 4) / 1.25);
    if (debut < def.seuil1a) classe1a.push([debut, net(def.taux[i + 1] * 1.25)]);
  });
  var n = def.taux.length;
  classe1a.push([def.seuil1a, def.taux[n - 4]]);
  [3, 2, 1].forEach(function (k) { classe1a.push([def.bornes[n - 1 - k], def.taux[n - k]]); });
  return { classe1: table(classe1), classe1a: table(classe1a), classe2: table(classe2) };
};

window.BAREME_2027 = window.construireBareme({
  bornes: [13565, 15830, 18095, 20360, 22625, 24890, 27245, 29600, 31955, 34310, 36665, 39020,
           41375, 43730, 46085, 48440, 50795, 53150, 55505, 120449, 180626, 240803],
  taux: [0, 0.08, 0.09, 0.10, 0.11, 0.12, 0.14, 0.16, 0.18, 0.20, 0.22, 0.24,
         0.26, 0.28, 0.30, 0.32, 0.34, 0.36, 0.38, 0.39, 0.40, 0.41, 0.42],
  complement1a: 81390,
  seuil1a: 53146
});
