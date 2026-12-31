// Le plan du guide : tous les sujets, et les liens entre eux (_outils/graphe.js). On touche un
// sujet : il vient au milieu, ce qui y mène à gauche, ce qui en part à droite. On touche un voisin,
// et l'on avance. Un moment de la vie montre son chemin, dans l'ordre. L'adresse suit (#bail, #m-louer), pour
// revenir en arrière ou envoyer la vue. Sans ce script, la page reste une liste de liens.
(function () {
  "use strict";
  var P = window.PLAN, zone = document.getElementById("pl-tableau"), scene = document.getElementById("pl-scene");
  if (!P || !zone) return;
  var M = P.m, NS = "http://www.w3.org/2000/svg", puces = {}, fond, choisi = null;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function icone(n) { return '<svg class="ico" aria-hidden="true"><use href="../assets/icones.svg?v=1#' + n + '"></use></svg>'; }
  [].forEach.call(zone.querySelectorAll(".pl-n"), function (a) { puces[a.getAttribute("data-id")] = a; });
  function toile(ou, cl) { var s = document.createElementNS(NS, "svg"); s.setAttribute("class", "pl-traits " + cl); s.setAttribute("aria-hidden", "true"); ou.insertBefore(s, ou.firstChild); return s; }
  // Une courbe qui part et arrive à l'horizontale.
  function courbe(x1, y1, x2, y2) { var k = (x2 - x1) / 2; return "M" + x1 + " " + y1 + "C" + (x1 + k) + " " + y1 + " " + (x2 - k) + " " + y2 + " " + x2 + " " + y2; }

  // ---------- Tous les sujets ----------
  // Les traits passent derrière les étiquettes, qui sont pleines. Ils s'allument sous la souris.
  function tracer() {
    if (!fond) fond = toile(zone, "");
    var o = zone.getBoundingClientRect(), h = "";
    if (getComputedStyle(fond).display === "none") return;
    P.l.forEach(function (l, i) {
      var a = puces[l[0]].getBoundingClientRect(), b = puces[l[2]].getBoundingClientRect(), ya = a.top - o.top + a.height / 2, yb = b.top - o.top + b.height / 2, d;
      if (Math.abs(a.left - b.left) < 20) { var x = a.right - o.left, k = x + 8 + Math.min(24, Math.abs(ya - yb) / 9); d = "M" + x + " " + ya + "C" + k + " " + ya + " " + k + " " + yb + " " + x + " " + yb; }
      else d = a.left < b.left ? courbe(a.right - o.left, ya, b.left - o.left, yb) : courbe(a.left - o.left, ya, b.right - o.left, yb);
      h += '<path class="t-' + l[1] + '" data-i="' + i + '" d="' + d + '"/>';
    });
    fond.innerHTML = h;
  }
  function allumer(id) {
    Object.keys(puces).forEach(function (x) { puces[x].className = "pl-n"; });
    if (fond) [].forEach.call(fond.childNodes, function (p) {
      var l = P.l[p.getAttribute("data-i")], oui = id && (l[0] === id || l[2] === id);
      p.setAttribute("class", "t-" + l[1] + (oui ? " vif" : ""));
      if (oui) puces[l[0] === id ? l[2] : l[0]].className = "pl-n lie t-" + l[1];
    });
  }
  function sous(e) { var a = e.target.closest && e.target.closest(".pl-n"); allumer(a && a.getAttribute("data-id")); }
  zone.addEventListener("pointerover", function (e) { if (e.pointerType === "mouse") sous(e); });
  zone.addEventListener("pointerleave", function () { allumer(null); });
  zone.addEventListener("focusin", sous);
  zone.addEventListener("focusout", function () { allumer(null); });

  // ---------- Un sujet et ses voisins ----------
  function sujet(id) {
    var n = P.n[id], rang = 0, cotes = ["", ""], bas = "";
    function groupe(t, titre, ids) {
      return ids.length ? '<div class="pl-g t-' + t + '" style="--i:' + rang++ + '"><h4>' + esc(titre) + "</h4><div>" + ids.map(function (x) { return '<button type="button" data-id="' + x + '">' + icone(P.n[x][2]) + esc(P.n[x][0]) + "</button>"; }).join("") + "</div></div>" : "";
    }
    P.t.forEach(function (t) {
      var sort = [], entre = [];
      P.l.forEach(function (l) { if (l[1] === t) { if (l[0] === id) sort.push(l[2]); if (l[2] === id) entre.push(l[0]); } });
      if (t === "aussi") bas = groupe(t, M.t[t][0], sort.concat(entre)).replace('class="pl-g', 'class="pl-g pl-bas');
      else { cotes[0] += groupe(t, M.t[t][1], entre); cotes[1] += groupe(t, M.t[t][0], sort); }
    });
    scene.innerHTML = '<div class="pl-ego"><div class="pl-cote">' + cotes[0] + '</div><div class="pl-moi">' + icone(n[2]) + "<h3>" + esc(n[0]) + '</h3><a href="' + esc(n[1]) + '">' + esc(M.ouvrir) + "</a>" +
      (n[3].length ? "<p>" + esc(M.t.org[0]) + "<br><b>" + n[3].map(esc).join(", ") + "</b></p>" : "") + '</div><div class="pl-cote">' + cotes[1] + "</div>" + bas + "</div>" + fin();
    relier();
  }
  // Un trait par voisin, vers le bord du sujet choisi.
  function relier() {
    var ego = scene.querySelector(".pl-ego"); if (!ego) return;
    var s = ego.querySelector(".pl-traits") || toile(ego, "ego"), o = ego.getBoundingClientRect(), m = ego.querySelector(".pl-moi").getBoundingClientRect(), h = "";
    [].forEach.call(ego.querySelectorAll(".pl-cote"), function (c, i) {
      var b = c.querySelectorAll("button");
      [].forEach.call(b, function (x, k) {
        var r = x.getBoundingClientRect(), y = r.top - o.top + r.height / 2, ym = m.top - o.top + m.height * (k + 1) / (b.length + 1);
        h += '<path class="' + x.closest(".pl-g").className.replace("pl-g ", "") + '" d="' + (i ? courbe(m.right - o.left, ym, r.left - o.left, y) : courbe(r.right - o.left, y, m.left - o.left, ym)) + '"/>';
      });
    });
    s.innerHTML = h;
  }
  function moment(d) {
    d.classList.add("choisi");
    scene.innerHTML = '<h3 class="pl-titre">' + esc(d.querySelector("summary").textContent) + "</h3><p>" + esc(M.ordre) + '</p><ol class="pl-chemin">' + [].map.call(d.querySelectorAll("ol a"), function (a, i) { return '<li style="--i:' + i + '"><a href="' + esc(a.getAttribute("href")) + '">' + esc(a.textContent) + "</a></li>"; }).join("") + "</ol>" + fin();
  }
  function fin() { return '<button type="button" class="pl-tout">' + esc(M.tout) + "</button>"; }

  // ---------- L'adresse et les clics ----------
  function montrer() {
    var h = location.hash.slice(1), d = h.indexOf("m-") === 0 && document.querySelector('.pl-m[data-m="' + h.slice(2).replace(/[^a-z]/g, "") + '"]'), su = Object.prototype.hasOwnProperty.call(P.n, h);
    [].forEach.call(document.querySelectorAll(".pl-m.choisi"), function (x) { x.classList.remove("choisi"); });
    if (choisi) puces[choisi].removeAttribute("aria-current");
    choisi = su ? h : null; allumer(null);
    scene.hidden = !(d || su);
    if (d) moment(d); else if (su) { puces[h].setAttribute("aria-current", "true"); sujet(h); }
    tracer();
    if (scene.hidden) { scene.innerHTML = ""; return; }
    scene.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  function aller(h) { if (location.hash === "#" + h) montrer(); else location.hash = h; }
  document.addEventListener("click", function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !e.target.closest) return;
    var a = e.target.closest(".pl-n, .pl-g button"), s = e.target.closest(".pl-m summary");
    if (a) { e.preventDefault(); aller(a.getAttribute("data-id")); }
    else if (s) { e.preventDefault(); aller("m-" + s.parentNode.getAttribute("data-m")); }
    else if (e.target.closest(".pl-tout")) { history.pushState(null, "", location.pathname); montrer(); document.getElementById("moments").scrollIntoView({ block: "center" }); }
  });
  window.addEventListener("hashchange", montrer);
  window.addEventListener("popstate", function () { if (!location.hash && !scene.hidden) montrer(); });
  var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { tracer(); relier(); }, 120); });
  if (location.hash) montrer(); else tracer();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { tracer(); relier(); });
})();
