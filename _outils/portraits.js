// Relève les cent portraits de communes dans le site lui-même et les range dans
// _outils/portraits.json, d'où _outils/pages.js tire une page par commune.
//
// Les phrases ne sont pas réécrites ici : elles sortent de app/portrait.js, dans
// un vrai navigateur. Une page de commune dit donc toujours la même chose que
// l'onglet « Comprendre une commune ».
//
//   python3 -m http.server 8941 &        (à la racine du site)
//   node _outils/portraits.js            puis : node _outils/pages.js
"use strict";
var fs = require("fs"), path = require("path"), pw = require("playwright");
var BASE = process.argv[2] || "http://localhost:8941/";

(async function () {
  var nav = await pw.chromium.launch(), p = await nav.newPage();
  // Rien ne sort : ni mesure d'audience, ni police.
  await p.route("**/*", function (r) { return r.request().url().indexOf(BASE) === 0 ? r.continue() : r.abort(); });
  await p.goto(BASE + "#portrait/Mersch", { waitUntil: "domcontentloaded" });
  // Les écoles, les lignes, le trafic et les trajets arrivent après les communes.
  await p.waitForFunction(function () {
    var t = document.getElementById("pt-texte");
    return t && /minutes? en transport public|min en transport public/.test(t.textContent) && /école fondamentale \(/.test(t.textContent) &&
      /véhicules par jour/.test(t.textContent) && !/Lecture d|en cours de/.test(t.textContent);
  }, null, { timeout: 40000 });
  var noms = await p.evaluate(function () { return [].map.call(document.querySelectorAll("#pt-communes option"), function (o) { return o.value; }); });
  var out = { communes: [] };
  for (var k = 0; k < noms.length; k++) {
    await p.evaluate(function (n) { window.PORTRAIT.ouvrir(n); }, noms[k]);
    await p.waitForFunction(function (n) { var h = document.querySelector("#pt-texte h2"); return h && h.textContent === n; }, noms[k]);
    out.communes.push(await p.evaluate(function () {
      var T = document.getElementById("pt-texte");
      // Le texte d'une phrase, sans le renvoi ni le bouton de source ; seul le gras reste.
      function net(e) {
        var c = e.cloneNode(true);
        [].forEach.call(c.querySelectorAll(".pt-ref,.pt-fin,.pt-src-txt,svg,button"), function (x) { x.remove(); });
        [].slice.call(c.querySelectorAll("*")).reverse().forEach(function (x) { if (x.tagName !== "B") x.replaceWith.apply(x, x.childNodes); else [].slice.call(x.attributes).forEach(function (a) { x.removeAttribute(a.name); }); });
        // L'espace insécable reste : sans elle, « 8 724 » se coupe en fin de ligne.
        return c.innerHTML.replace(/&nbsp;/g, "\u00a0").replace(/[ \n\t]+/g, " ").trim();
      }
      return {
        nom: T.querySelector("h2").textContent,
        canton: T.querySelector(".pt-canton").textContent.split(" · ")[0],
        paras: [].map.call(T.querySelectorAll(".pt-para:not(.pt-ecran)"), function (s) {
          return { titre: s.querySelector("h3").textContent, notes: [].map.call(s.querySelectorAll(".pt-note"), function (n) { return n.textContent; }),
            ph: [].map.call(s.querySelectorAll(".pt-ph"), function (x) { var b = x.querySelector(".pt-src"); return [net(x), b ? b.title : ""]; }) };
        }).filter(function (s) { return s.ph.length; }),
        proches: [].map.call(T.querySelectorAll("[data-commune]"), function (b) { return b.getAttribute("data-commune"); })
      };
    }));
  }
  await nav.close();
  if (out.communes.length !== 100) throw new Error("Cent communes attendues, " + out.communes.length + " relevées.");
  // Sources et notes reviennent d'une commune à l'autre : rangées une fois, citées par leur numéro.
  var textes = [];
  function num(t) { if (!t) return -1; var i = textes.indexOf(t); return i < 0 ? textes.push(t) - 1 : i; }
  out.communes.forEach(function (c) { c.paras.forEach(function (s) {
    s.notes = s.notes.map(num); s.ph = s.ph.map(function (x) { return [x[0], num(x[1])]; });
  }); });
  out.textes = textes;
  fs.writeFileSync(path.join(__dirname, "portraits.json"), "{\"textes\":" + JSON.stringify(textes, null, 1) + ",\n\"communes\":[\n" +
    out.communes.map(function (c) { return JSON.stringify(c); }).join(",\n") + "\n]}\n");
  console.log(out.communes.length + " portraits relevés.");
})().catch(function (e) { console.error(e.message); process.exit(1); });
