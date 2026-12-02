// Google Analytics 4 (propriété « lux-guide.github.io » du compte Blogs), chargé par chaque page du site.
// Une page neuve ajoute la ligne <script src="app/mesure.js" defer> (ou ../app/) avant </head>.
// L'identifiant est ici, et seulement ici ; vide, rien ne se charge.
(function () {
  var ID = "G-6Y9F82HR5N";
  if (!ID || location.protocol === "file:") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", ID, { anonymize_ip: true });
})();
