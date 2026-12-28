// Pose à l'assistant de vraies questions, écrites comme les gens les disent, et
// vérifie qu'il ouvre la bonne fiche. « null » : le guide n'a pas la réponse,
// et l'assistant doit le dire plutôt que d'en proposer une à côté.
//   node _outils/questions.js
var fs = require("fs"), vm = require("vm"), path = require("path"), R = path.join(__dirname, "..");
var ATTENDU = {
  "Comment inscrire mon fils à l'école en cours d'année ?": "ecole",
  "Mes enfants ne parlent pas français, comment ça se passe ?": "ecole",
  "Où trouver un pédiatre ?": "sante_pratique",
  "Combien coûte la crèche ?": "garde",
  "Qui garde mon enfant après l'école ?": "garde",
  "Mon propriétaire augmente le loyer, est-ce qu'il a le droit ?": "bail",
  "Mon loyer est trop cher, que faire ?": "bail",
  "Qui paie les frais d'agence ?": "bail",
  "Est-ce que je peux quitter mon appartement avant la fin du bail ?": "demenager|bail",
  "Le propriétaire ne me rend pas ma caution": "bail",
  "Combien d'apport pour acheter un appartement ?": "achat",
  "C'est quoi le Bëllegen Akt ?": "achat",
  "Est-ce qu'il y a des aides de l'État pour acheter ?": "achat",
  "Le père ne paie pas la pension alimentaire": "coup_dur",
  "Quelle classe d'impôt pour un parent seul ?": "impots_classes",
  "Mon enfant est malade, puis-je rester à la maison ?": "maladie",
  "Je suis étudiant, puis-je travailler ?": "etudes",
  "Comment avoir une bourse ?": "etudes",
  "Combien de jours de télétravail en Belgique ?": "frontalier",
  "Où se faire rembourser le médecin quand on habite en France ?": "frontalier",
  "Le train est-il gratuit depuis Thionville ?": "transport",
  "À quel âge je peux partir à la retraite ?": "pension",
  "Je viens d'être licencié, que faire ?": "chomage",
  "Combien de temps je touche le chômage ?": "chomage",
  "Qu'est-ce que le REVIS ?": "coup_dur",
  "Je n'arrive plus à payer mon loyer": "coup_dur",
  "Comment refaire ma carte d'identité ?": "papiers",
  "Comment faire un passeport ?": "papiers",
  "J'ai perdu mon portefeuille": "papiers",
  "Comment divorcer ?": "separation",
  "Un proche est décédé, que faut-il faire ?": "deces",
  "C'est quoi la carte bleue européenne ?": "titre_sejour",
  "Je suis marocain, comment avoir un titre de séjour ?": "titre_sejour",
  "Puis-je faire venir ma femme ?": "titre_sejour",
  "Puis-je changer d'employeur avec mon titre de séjour ?": "titre_sejour",
  "Mon visa expire, que faire ?": "titre_sejour",
  "Mon diplôme est-il reconnu au Luxembourg ?": "emploi",
  "Comment avoir une carte de handicapé ?": "handicap",
  "Ma mère ne peut plus se laver seule": "handicap",
  "Taux fixe ou variable pour mon emprunt ?": "achat",
  "Le propriétaire demande trois mois de loyer d'avance": "bail",
  "Je veux créer ma société": "independant",
  "Puis-je avoir deux emplois ?": "contrat_travail",
  "Je veux changer de travail": "contrat_travail",
  "Voiture de société imposition": "contrat_travail",
  "Combien vaut un chèque-repas ?": "contrat_travail",
  "Discrimination au logement": "probleme_logement",
  "Mon voisin est bruyant la nuit": "probleme_logement",
  "J'ai un permis marocain": "permis",
  "Comment vendre ma voiture ?": "vehicule",
  "Je cherche un logement étudiant": "etudes",
  "Violence conjugale numéro": "violences",
  "Mon mari me frappe": "violences",
  "Je suis enceinte, puis-je être licenciée ?": "probleme_travail",
  "Accident de trajet frontalier": "probleme_travail",
  "Je travaille le dimanche, combien suis-je payé ?": "probleme_travail",
  "Harcèlement au travail que faire ?": "probleme_travail",
  "Mon employeur ne me donne pas ma fiche de salaire": "probleme_travail",
  "Il y a de la moisissure dans mon appartement": "probleme_logement",
  "Le propriétaire refuse de faire les réparations": "probleme_logement",
  "Le propriétaire veut vendre l'appartement que je loue": "probleme_logement",
  "Mon bail se termine, dois-je partir ?": "probleme_logement",
  "Puis-je sous-louer une chambre ?": "probleme_logement",
  "Comment trouver un avocat gratuit ?": "coup_dur",
  "Puis-je faire venir mes parents au Luxembourg ?": "couple",
  "Dentiste remboursement": "assurance_sante",
  "Le jour férié tombe un samedi, je le récupère ?": "conges",
  "Quel est le salaire de départ dans une banque ?": "contrat_travail",
  "Je travaille la nuit, suis-je payé plus ?": "contrat_travail",
  "Le 26 décembre est un samedi, est-ce perdu ?": "conges",
  "C'est quoi une convention collective ?": "conges",
  "Combien dure le congé maternité ?": "conge_parental",
  "Comparer la loi du Luxembourg et de la France": "contrat_travail",
  "Quel est le salaire d'un job d'été ?": "etudes",
  "Combien vais-je toucher de pension ?": "pension",
  "Toucher ma pension à l'étranger": "pension",
  "Quelles aides pour une personne âgée à la maison ?": "sante_pratique",
  "Je suis mère célibataire, quelles aides ?": "coup_dur",
  "Quel salaire pour vivre à Luxembourg avec deux enfants ?": "cout_vie",
  "Quels sont les frais de notaire ?": "achat",
  "Mon patron ne me paie pas mon salaire": "contrat_travail",
  "Mon entreprise a fait faillite": "contrat_travail",
  "Ma pension est-elle imposée si je pars au Portugal ?": null,
  "Comment obtenir une carte d'invalidité ?": "handicap"
};
var w = { location: { hostname: "x" } }; w.window = w;
var c = vm.createContext({ window: w, document: {}, localStorage: { getItem: function () { return null; } }, Promise: Promise, setTimeout: setTimeout, console: console });
["app/fiches/vehicule.js", "app/kb.js", "app/chat.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(R, f), "utf8").replace(/^\ufeff/, ""), c);
});
var ratees = 0, qs = Object.keys(ATTENDU);
Promise.all(qs.map(function (q) {
  return w.CHAT.repondre(q, w.CHAT.profilVide(), []).then(function (r) {
    var sur = !/pas de réponse sûre/.test(r.texte), eu = sur ? (r.fiches || [])[0] || "rien" : null, veut = ATTENDU[q];
    if (veut === null ? eu === null : veut.split("|").indexOf(eu) !== -1) return;
    ratees++; console.log("RATÉ  " + q + "\n      attendu " + (veut || "aucune réponse sûre") + ", obtenu " + (eu || "aucune réponse sûre"));
  });
})).then(function () { console.log(qs.length - ratees + " questions justes sur " + qs.length); process.exit(ratees ? 1 : 0); });
