// Les icônes du site : une par sujet, la même partout (menu, liste des fiches, accueil).
// node _outils/icones.js écrit assets/icones.svg, où chaque dessin se prend par son nom :
//   <svg><use href="../assets/icones.svg#logement"></use></svg>
// Un seul fichier, lu une fois et gardé par le navigateur. Traits de 24 par 24, sans couleur :
// ils prennent celle du texte. FICHES dit quelle icône va à quelle fiche.
var D = {
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/>',
  livre: '<path d="M12 6.5C10 5 7 4.6 4 5v13.5c3-.4 6 0 8 1.500 2-1.500 5-1.900 8-1.500V5c-3-.4-6 0-8 1.500zM12 6.500V20"/>',
  lettre: '<rect x="3" y="5.5" width="18" height="13.5" rx="2.5"/><path d="m4 7.500 8 6 8-6"/>',
  calendrier: '<rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.500 3v4M15.500 3v4M9 15l2 2 4-4"/>',
  voiture: '<path d="M4 16v-3.500l2-5A2.300 2.300 0 0 1 8.100 6h7.800a2.300 2.300 0 0 1 2.100 1.500l2 5V16a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 16zM4.500 12h15M6 17.500V19.500M18 17.500V19.500M7.500 14.800h1.500M15 14.800h1.5"/>',
  dossier: '<path d="M3.500 7.500a2 2 0 0 1 2-2h4l2 2.500h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M8 13.500h8"/>',
  mallette: '<rect x="3.5" y="8" width="17" height="11.5" rx="2.200"/><path d="M9 8V6.200A1.700 1.700 0 0 1 10.700 4.500h2.600A1.700 1.700 0 0 1 15 6.200V8M3.500 13h17M12 12v2"/>',
  euro: '<circle cx="12" cy="12" r="8.800"/><path d="M15.300 8.700a4.500 4.500 0 1 0 0 6.600M7.500 11h5M7.500 13.300h5"/>',
  frontiere: '<path d="M12 3v3M12 9v3M12 15v3M12 21v0M4 9h5M6.500 6.500 4 9l2.500 2.500M20 15h-5M17.500 12.500 20 15l-2.500 2.5"/>',
  portefeuille: '<path d="M4 7.500A2.500 2.500 0 0 1 6.500 5H17v3M4 7.500V17a2.500 2.500 0 0 0 2.500 2.500H20V8H6.5"/><path d="M20 12h-4a1.800 1.800 0 0 0 0 3.600h4"/>',
  calculette: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.500 7.500h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01"/>',
  cadeau: '<path d="M4.500 11v9h15v-9M3.500 7.500h17V11h-17zM12 7.500V20M12 7.500C9 7.500 7.500 6.500 7.500 5s2.700-2 4.500 2.500C13.800 3 16.500 3.500 16.500 5S15 7.500 12 7.500z"/>',
  balance: '<path d="M12 4v16M7.500 20h9M5 7h14M5 7l-2.500 6a2.700 2.700 0 0 0 5 0zM19 7l-2.500 6a2.700 2.700 0 0 0 5 0z"/>',
  pousse: '<path d="M12 20v-8M12 14c0-4-2.500-6-7.500-6 0 4 2.500 6 7.500 6zM12 12c0-4 2.500-6.500 7.500-6.500 0 4.500-2.500 6.500-7.500 6.500zM7.500 20h9"/>',
  bouclier: '<path d="M12 3 5 6v5c0 4.600 2.900 8 7 10 4.100-2 7-5.400 7-10V6z"/><path d="M12 15s-3.200-1.900-3.200-4a1.700 1.700 0 0 1 3.200-.7 1.700 1.700 0 0 1 3.200.7c0 2.100-3.200 4-3.200 4z"/>',
  repere: '<path d="M12 21s6.800-6 6.800-11.300a6.800 6.800 0 0 0-13.600 0C5.200 15 12 21 12 21z"/><circle cx="12" cy="9.700" r="2.400"/>',
  village: '<path d="M3 20v-7l4-3.500 4 3.500v7M11 20V8.500L15.500 4 20 8.500V20M2 20h20M7 20v-3.500M15.500 20v-4M15.500 9.500v2"/>',
  carte: '<path d="m3.500 6.500 5.500-2 6 2 5.500-2v13l-5.500 2-6-2-5.500 2zM9 4.500v13M15 6.500v13"/>',
  loupe_maison: '<path d="m3 11 7-6 5 4.300M5 9.500V19h5"/><circle cx="15.5" cy="15" r="3.600"/><path d="m18.200 17.700 2.800 2.800"/>',
  cle: '<circle cx="8" cy="15" r="4.5"/><path d="M11.300 11.700 19.500 3.500M16 7l3 3M13.500 9.500l2 2"/>',
  tram: '<rect x="6" y="5" width="12" height="13" rx="3"/><path d="M6 12.500h12M9 2.800h6M12 2.800V5M9 15.300h.01M15 15.300h.01M8.500 18 7 21M15.500 18l1.500 3"/>',
  ecole: '<path d="M2.500 9.500 12 5l9.500 4.500L12 14zM6.500 11.500V16c1.500 1.500 3.400 2.200 5.500 2.200s4-.7 5.500-2.200v-4.500M21.500 9.500V15"/>',
  jeux: '<path d="M4 20V5M8.500 20V5M4 8.500h4.500M4 12h4.500M4 15.500h4.500M8.500 5c4.500 0 4.500 13 11.500 13v2"/>',
  couvert: '<path d="M7 3.500V9a2.500 2.500 0 0 0 5 0V3.500M9.500 3.500V20.500M17 13.500V3.500c-2.200 1-3 3.500-3 6.500 0 2.500 1 3.500 3 3.500zM17 13.500v7"/>',
  question: '<path d="M5.500 4.500h13A2 2 0 0 1 20.500 6.500v8a2 2 0 0 1-2 2H12l-4.500 4v-4h-2a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M10 9a2 2 0 1 1 2.800 1.900c-.5.200-.8.600-.8 1.100M12 13.800h.01"/>',
  journal: '<path d="M4 5h13v13.500H6a2 2 0 0 1-2-2zM17 9h3v7.500a2 2 0 0 1-2 2h-1M7 8.500h7M7 12h7M7 15.300h4"/>',
  loi: '<path d="M9.500 8.500 14 4l6 6-4.500 4.500zM12 11.500 4 19.500M12 6l6 6M13 20.500h7.5"/>',
  graphique: '<path d="M4 20h16.500M6.500 17v-4M11 17V8M15.500 17v-6.500M20 17V4.5"/>',
  avion: '<path d="M10.500 13.500 3.500 11l1.300-1.300 7 .3 4.700-4.700c1-1 2.700-1.300 3.300-.7s.3 2.300-.7 3.300L14.400 12.600l.3 7-1.300 1.300-2.500-7zM10.500 13.500l-4 4"/>',
  identite: '<rect x="3" y="5.5" width="18" height="13.5" rx="2.5"/><circle cx="8.700" cy="11" r="2"/><path d="M5.500 16.200c.4-1.700 1.600-2.500 3.200-2.500s2.800.8 3.200 2.500M14.500 10h3.500M14.500 13.500h3.5"/>',
  numero: '<path d="M9.500 4 7.500 20M16.500 4l-2 16M4.500 9h16M3.500 15h16"/>',
  passeport: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><circle cx="12" cy="10.5" r="3.200"/><path d="M8.800 10.500h6.400M9 17h6"/>',
  permis: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.300"/><path d="M3.800 10.500l6 .7M20.200 10.500l-6 .7M12 14.300v6"/>',
  contrat: '<path d="M6 3.500h8L18.500 8v12.500H6zM14 3.500V8h4.500M9 12h6"/><path d="M9 16.800c1-1.700 1.900-1.700 2.200 0 .5 1 1.200.6 1.800-.4.6 1 1.200.9 2 .4"/>',
  soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/>',
  parapluie: '<path d="M12 4a9 9 0 0 1 9 8.500H3A9 9 0 0 1 12 4zM12 2.500V4M12 12.500v5.700a2.300 2.300 0 0 0 4.500 0"/>',
  banque: '<path d="M3.500 9.500 12 4l8.500 5.500zM5.500 9.500V17M10 9.500V17M14 9.500V17M18.500 9.500V17M3.500 20h17M4.500 17h15"/>',
  couches: '<path d="m12 3.500 8.500 4.300L12 12 3.500 7.800zM3.500 12l8.500 4.300 8.500-4.300M3.500 16.200l8.500 4.300 8.500-4.300"/>',
  impot: '<path d="M6 3.500h12v17l-2.400-1.500-2.400 1.500L12 19l-1.200 1.500L8.400 19 6 20.500z"/><path d="M9.500 13.500l5-5M9.700 8.700h.01M14.300 13.300h.01"/>',
  famille: '<circle cx="8" cy="7" r="2.700"/><circle cx="16.5" cy="8" r="2.300"/><circle cx="12.5" cy="14.200" r="1.800"/><path d="M3 19.500c0-4 1.800-6.500 5-6.500M21 19c0-3.500-1.500-5.700-4.500-5.700M9.300 20.500c0-1.900 1.200-3 3.200-3s3.200 1.100 3.200 3"/>',
  carton: '<path d="m12 3.500 8 4v9l-8 4-8-4v-9zM4 7.500l8 4 8-4M12 11.500v9M8 5.500l8 4"/>',
  maison: '<path d="m3.500 11.500 8.500-7.500 8.500 7.500M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>',
  bebe: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.500c-1.500 1.500-1 3.500 1 3.500M9 11.500h.01M15 11.500h.01M9.500 15.300c1.500 1.300 3.500 1.300 5 0"/>',
  soin: '<path d="M12 20S4 15.300 4 9.700A4.200 4.200 0 0 1 12 7.800a4.200 4.200 0 0 1 8 1.900C20 15.300 12 20 12 20z"/><path d="M12 9.500v5M9.500 12h5"/>',
  langues: '<path d="M4 4.500h9v8H8l-3 2.500v-2.500H4zM15.500 9H20v8h-1.500v2.500l-3-2.500h-5v-2"/><path d="M6.500 7.300h4M6.500 9.800h2.5"/>',
  billet: '<path d="M3.500 7h17v3.500a1.700 1.700 0 0 0 0 3.300V17h-17v-3.200a1.700 1.700 0 0 0 0-3.300zM14.500 7v2M14.500 11v2M14.500 15v2"/>',
  bouee: '<circle cx="12" cy="12" r="8.700"/><circle cx="12" cy="12" r="3.5"/><path d="m5.900 5.900 3.600 3.600M14.500 14.500l3.600 3.600M18.100 5.900l-3.600 3.600M9.500 14.500l-3.600 3.600"/>',
  outil: '<path d="M14.500 6.500a4.200 4.200 0 0 1 5-2.300l-2.700 2.700.5 2 2 .5 2-2a4.200 4.200 0 0 1-5.700 4.600L8 19.500A2.300 2.300 0 0 1 4.700 16.200z"/>',
  alerte: '<path d="M12 4 21 19.500H3zM12 10v4.500M12 17h.01"/>',
  main: '<path d="M5 3.500h3l1.800 4.300L7.500 9.500a11 11 0 0 0 7 7l1.700-2.300 4.300 1.800v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.500a2 2 0 0 1 2-2z"/>',
  fleur: '<circle cx="12" cy="8" r="1.800"/><path d="M12 6.200c-2-4 2-4 0 0M13.800 8c4-2 4 2 0 0M12 9.800c2 4-2 4 0 0M10.200 8c-4 2-4-2 0 0M12 10v11M12 17c-3 0-4.500-1.300-5-3.500M12 18.500c3 0 4.500-1.300 5-3.5"/>',
  lit: '<path d="M3.500 19v-13M3.500 16h17v3M20.500 16v-2.500a3 3 0 0 0-3-3H10.500V16"/><circle cx="7" cy="12" r="1.800"/>',
  hausse: '<path d="M4 17.500 9.500 12l3.500 3.500L20.500 8M15.500 8h5v5"/>',
  montre: '<circle cx="12" cy="12" r="8.700"/><path d="M12 7v5l3.300 2"/>',
  diplome: '<circle cx="12" cy="9" r="5.5"/><path d="m8.500 13.500-1.500 7 5-2.500 5 2.500-1.500-7M10 9l1.500 1.500L14.500 7.5"/>',
  eclair: '<path d="M13 3 5.500 13.500H11L10 21l8-10.800h-5.600z"/>',
  patte: '<circle cx="7" cy="10.5" r="1.800"/><circle cx="17" cy="10.5" r="1.800"/><circle cx="10" cy="6.5" r="1.800"/><circle cx="14" cy="6.5" r="1.800"/><path d="M12 11.500c-2.700 0-5 3-5 5.200 0 1.800 1.600 2.500 3 2.100 1.300-.4 2.700-.4 4 0 1.400.4 3-.3 3-2.100 0-2.200-2.300-5.200-5-5.200z"/>',
  poubelle: '<path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 13.500h9l1-13.500M10 11v6M14 11v6"/>',
  telephone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  anneaux: '<circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="14" r="5.5"/><path d="m10.500 5 1.500-2 1.500 2-1.500 1.700z"/>',
  separer: '<path d="M9.500 12H3.500M6 9l-2.500 3L6 15M14.500 12h6M18 9l2.500 3-2.500 3M12 4v3M12 10.500v3M12 17v3"/>',
  drapeau: '<path d="M5.500 21V4M5.500 4.500c4-2 8 2 13 0v9c-5 2-9-2-13 0"/>',
  urne: '<path d="M4 12.500h16V20H4zM4 12.500l2.500-4h2M20 12.500l-2.500-4h-2M9 4h6v8.500H9zM8 16.300h8"/>',
  cadenas: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.300v2"/>',
  fauteuil: '<circle cx="10.5" cy="4.800" r="1.800"/><path d="M10.500 8.500v5.500H16l2.500 5M10.500 10.800h4.500M8 11.300a4.900 4.900 0 1 0 6 6.5"/>',
  sortie: '<path d="M13.500 4H6v16h7.500M10.500 12H20M16.500 8.500 20 12l-3.500 3.5"/>',
  guichet: '<path d="M3.500 9.500h17M5 9.500V20h14V9.500M3.500 9.500 5.500 4.500h13l2 5M9 20v-5.500h6V20"/>',
  reseau: '<circle cx="6" cy="12" r="2.5"/><circle cx="17.5" cy="5.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="m8.200 10.800 7-4M8.200 13.200l7 4"/>',
  de: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>',
  porte: '<path d="M6 21V4.500L15 3v18M4 21h16M15 5.500h3V21M12 12v1.5"/>'
};
// fiche : icône.
var FICHES = { achat: "maison", administration: "guichet", allocations: "famille", animaux: "patte", arrivee: "avion", assurance_auto: "voiture", assurance_habitation: "bouclier", assurance_sante: "bouclier", bail: "cle", banque: "banque", changements_2027: "journal", choisir_commune: "repere", chomage: "parapluie", conge_parental: "bebe", conges: "soleil", conseil_fiscal: "question", contrat_travail: "contrat", coup_dur: "bouee", couple: "anneaux", cout_vie: "hausse", deces: "fleur", dechets: "poubelle", declaration_impot: "impot", deductions: "cadeau", demenager: "carton", ecole: "ecole", emmenagement: "porte", emploi: "mallette", energie: "eclair", etudes: "diplome", frontalier: "frontiere", garde: "bebe", handicap: "fauteuil", impatries: "avion", impots_classes: "couches", independant: "outil", interets: "calculette", langues: "langues", lire_adresse: "repere", logement_abordable: "village", luxtrust: "cadenas", maladie: "lit", matricule: "numero", metiers_sante: "soin", nationalite: "drapeau", papiers: "passeport", pension: "montre", permis: "permis", probleme_logement: "outil", probleme_travail: "alerte", quitter: "sortie", recherche_logement: "loupe_maison", reclamation: "lettre", sante_pratique: "soin", separation: "separer", sorties: "billet", telecom: "telephone", titre_sejour: "identite", transport: "tram", vehicule: "voiture", violences: "main", vote: "urne" };
var OUTILS = { salaire: "euro", communes: "carte", questions: "question", lettres: "lettre", echeances: "calendrier", loyer: "balance", frontaliers: "frontiere", vie: "bouclier", acte: "voiture", epargne: "pousse", voiture: "voiture", carte: "carte", plan: "reseau" };
// Six couleurs, une par famille du menu : elles ne teintent que l'icône et son carré.
function icone(n, racine) {
  if (!D[n]) throw new Error("Icône inconnue : " + n);
  return '<svg class="ico" aria-hidden="true"><use href="' + racine + "assets/icones.svg?v=1#" + n + '"></use></svg>';
}
module.exports = { D: D, FICHES: FICHES, OUTILS: OUTILS, icone: icone };
if (require.main === module) {
  var f = require("path").join(__dirname, "../assets/icones.svg");
  require("fs").writeFileSync(f, '<svg xmlns="http://www.w3.org/2000/svg">\n' + Object.keys(D).map(function (n) {
    return '<symbol id="' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + D[n].replace(/(\.\d*?)0+(?=\D)/g, function (m, d) { return d === "." ? "" : d; }) + "</symbol>";
  }).join("\n") + "\n</svg>\n");
  console.log(Object.keys(D).length + " icônes écrites.");
}
