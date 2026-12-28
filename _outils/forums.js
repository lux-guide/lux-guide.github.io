// Ce que les gens demandent sur les forums, compté par thème. Lu par _outils/pages.js (page questions/).
// Relevé du 28 décembre 2026 : les listes complètes des forums Luxembourg d'Expat.com, en français
// (285 sujets) et en anglais (173). Chaque sujet a été rangé à la main d'après son titre, dans un seul thème.
// 60 sujets sans question reconnaissable (présentations, annonces du forum, titres vagues) sont écartés.
// Rien n'est copié des messages : seulement des titres, avec leur lien, et des nombres.
// « questions » : des titres exacts de app/kb.js. La réponse vient de là, jamais d'ici.
"use strict";
exports.LE = "2026-12-28";
exports.LUS = 458;
exports.FORUMS = [["Expat.com, forum Luxembourg en français", "https://www.expat.com/fr/forum/europe/luxembourg/"], ["Expat.com, forum Luxembourg en anglais", "https://www.expat.com/en/forum/europe/luxembourg/"]];
exports.THEMES = [
  { id: "emploi", nom: "Trouver un travail", fr: 40, en: 28, vues: 126235,
    exemples: [["Travail et Salaire au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/193178-travail-et-salaire-au-luxembourg.html"], ["Trouver un travail au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/4603-trouver-un-travail-au-luxembourg.html"], ["Venir travailler au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/24490-venir-travailler-au-luxembourg.html"]],
    questions: [
      "Comment trouver un travail au Luxembourg ?",
      "Quel CV faire pour le Luxembourg ?",
      "Peut-on trouver un travail sans parler français ?",
      "Mon diplôme étranger est-il reconnu au Luxembourg ?",
      "Comment travailler comme enseignant au Luxembourg ?",
      "Quelle est la durée de la période d'essai au Luxembourg ?"] },
  { id: "sejour", nom: "Visa, titre de séjour, immigration", fr: 40, en: 24, vues: 66672,
    exemples: [["Work Permit Timeline", "https://www.expat.com/en/forum/europe/luxembourg/595596-work-permit-timeline.html"], ["un marocain peut-il travailler au Luxembourg?", "https://www.expat.com/fr/forum/europe/luxembourg/315671-un-marocain-peut-il-travailler-au-luxembourg.html"], ["Tunisien voulant travailler au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/71926-tunisien-voulant-travailler-au-luxembourg.html"]],
    questions: [
      "Je ne suis pas européen, comment obtenir un titre de séjour ?",
      "Peut-on immigrer au Luxembourg sans contrat de travail ?",
      "Avec un titre de séjour d'un autre pays de l'Union, puis-je travailler au Luxembourg ?",
      "Combien de temps faut-il pour obtenir un titre de séjour ?",
      "Comment faire venir ma famille au Luxembourg ?",
      "Puis-je changer d'employeur avec un titre de séjour ?"] },
  { id: "soin", nom: "Travailler dans la santé", fr: 31, en: 20, vues: 76412,
    exemples: [["Reconnaissance diplôme Aide Soignante", "https://www.expat.com/fr/forum/europe/luxembourg/921992-reconnaissance-diplome-aide-soignante.html"], ["Diplôme d'aide soignant", "https://www.expat.com/fr/forum/europe/luxembourg/444637-diplome-daide-soignant.html"], ["ETUDES INFIRMIERS AU LUXEMBOURG", "https://www.expat.com/fr/forum/europe/luxembourg/67709-etudes-infirmiers-au-luxembourg.html"]],
    questions: [
      "Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?",
      "Je suis infirmier ou infirmière, comment travailler au Luxembourg ?",
      "Mon diplôme de santé vient d'un pays hors de l'Union, puis-je exercer ?",
      "Comment exercer comme médecin au Luxembourg ?"] },
  { id: "installer", nom: "S'installer : par où commencer", fr: 25, en: 21, vues: 213991,
    exemples: [["Living in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/6332-living-in-luxembourg.html"], ["Should i move to Luxembourg from Atalnta, GA???  what's it like?", "https://www.expat.com/en/forum/europe/luxembourg/127617-should-i-move-to-luxembourg-from-atalnta-ga-whats-it-like.html"], ["Moving to Luxembourg -yes or no", "https://www.expat.com/en/forum/europe/luxembourg/88447-moving-to-luxembourg-yes-or-no.html"]],
    questions: [
      "Dans quel délai faut-il se déclarer à la commune ?",
      "Comment obtient-on le matricule ?",
      "Que faut-il pour ouvrir un compte bancaire ?",
      "Sur quels critères choisir sa commune ?"] },
  { id: "logement", nom: "Se loger et choisir où vivre", fr: 22, en: 9, vues: 120173,
    exemples: [["Louer un appartement ou une maison au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/100048-louer-un-appartement-ou-une-maison-au-luxembourg.html"], ["Achat immobilier au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/108041-achat-immobilier-au-luxembourg.html"], ["Je recherche un logement à Luxembourg et commence à paniquer", "https://www.expat.com/fr/forum/europe/luxembourg/23623-je-recherche-un-logement-luxembourg-et-commence-paniquer.html"]],
    questions: [
      "Comment se cherche un logement au Luxembourg ?",
      "Comment repérer une fausse annonce de logement ?",
      "Quelle garantie locative un bailleur peut-il demander ?",
      "Qui paie les frais d'agence d'une location ?",
      "Combien d'apport faut-il pour acheter un logement ?"] },
  { id: "rencontres", nom: "Rencontrer du monde, parler les langues", fr: 12, en: 19, vues: 175377,
    exemples: [["How to make friends in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/6537-how-to-make-friends-in-luxembourg.html"], ["Language Exchange in Lux", "https://www.expat.com/en/forum/europe/luxembourg/71757-language-exchange-in-lux.html"], ["Music in luxembourgish language", "https://www.expat.com/en/forum/europe/luxembourg/44456-music-in-luxembourgish-language.html"]],
    questions: [
      "Comment rencontrer du monde au Luxembourg ?",
      "Faut-il apprendre le luxembourgeois ?"] },
  { id: "ecole", nom: "École et crèche", fr: 23, en: 6, vues: 103468,
    exemples: [["Scolarisation des enfants dans le systeme luxembourgeois", "https://www.expat.com/fr/forum/europe/luxembourg/216796-scolarisation-des-enfants-dans-le-systeme-luxembourgeois.html"], ["école luxembourgeoise", "https://www.expat.com/fr/forum/europe/luxembourg/276099-cole-luxembourgeoise.html"], ["Scolarisation au Luxembourg d'enfants français", "https://www.expat.com/fr/forum/europe/luxembourg/54635-scolarisation-au-luxembourg-denfants-franais.html"]],
    questions: [
      "Quelle école choisir : publique, européenne ou privée ?",
      "Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?",
      "Comment se fait l'inscription à l'école ?",
      "Existe-t-il une aide pour la crèche ?"] },
  { id: "quotidien", nom: "Santé, téléphone, animaux, vie pratique", fr: 13, en: 11, vues: 62241,
    exemples: [["Accoucher au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/129895-accoucher-au-luxembourg.html"], ["Formalities to bring your pet in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/103005-formalities-to-bring-your-pet-in-luxembourg.html"], ["Indian grocery shops in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/254869-indian-grocery-shops-in-luxembourg.html"]],
    questions: [
      "Comment trouver un médecin ou un pédiatre ?",
      "Je suis enceinte, que dois-je faire ?",
      "Combien de temps pour avoir internet ?",
      "Comment déclarer son chien au Luxembourg ?",
      "Une complémentaire santé est-elle utile ?"] },
  { id: "argent", nom: "Salaire, impôts, coût de la vie", fr: 14, en: 4, vues: 139164,
    exemples: [["Bien se loger et vivre au luxembourg + salaire moyen.", "https://www.expat.com/fr/forum/europe/luxembourg/56272-bien-se-loger-et-vivre-au-luxembourg-salaire-moyen.html"], ["Bon salaire au Luxembourg ?", "https://www.expat.com/fr/forum/europe/luxembourg/157112-bon-salaire-au-luxembourg.html"], ["Cost of living in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/3745-cost-of-living-in-luxembourg.html"]],
    questions: [
      "Quel est un bon salaire au Luxembourg ?",
      "Quel salaire faut-il pour vivre au Luxembourg ?",
      "Quelle différence entre classe 1 et classe 2 ?",
      "Pourquoi mon salaire net est-il plus bas que le brut ?",
      "Le salaire luxembourgeois compense-t-il le coût de la vie ?"] },
  { id: "etudes", nom: "Étudier et faire un stage", fr: 14, en: 1, vues: 17777,
    exemples: [["Comment avoir un visa pour  études au Luxembourg étant au Cameroun", "https://www.expat.com/fr/forum/europe/luxembourg/457537-comment-avoir-un-visa-pour-etudes-au-luxembourg-etant-au-cameroun.html"], ["Studying master degree and getting a job after education", "https://www.expat.com/en/forum/europe/luxembourg/702742-studying-master-degree-and-getting-a-job-after-education.html"], ["Vivre et etudier au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/718139-vivre-et-etudier-au-luxembourg.html"]],
    questions: [
      "Comment obtenir un visa pour étudier au Luxembourg ?",
      "Combien coûtent les frais d'inscription à l'université ?",
      "Un étudiant étranger peut-il travailler pendant ses études ?",
      "Comment trouver un logement étudiant au Luxembourg ?"] },
  { id: "frontalier", nom: "Habiter de l'autre côté de la frontière", fr: 7, en: 3, vues: 25210,
    exemples: [["Vivre au Luxembourg et travailler en France", "https://www.expat.com/fr/forum/europe/luxembourg/402882-vivre-au-luxembourg-et-travailler-en-france.html"], ["Working in Luxembourg, living in Luxembourg or France?? Help me!!", "https://www.expat.com/en/forum/europe/luxembourg/150820-working-in-luxembourg-living-in-luxembourg-or-france-help-me.html"], ["Vivre et travailler au Luxembourg ou juste y travailler ?", "https://www.expat.com/fr/forum/europe/luxembourg/327317-vivre-et-travailler-au-luxembourg-ou-juste-y-travailler.html"]],
    questions: [
      "Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?",
      "Puis-je travailler au Luxembourg et habiter en France, en Belgique ou en Allemagne ?",
      "Où un frontalier paie-t-il ses impôts ?",
      "Combien de jours de télétravail un frontalier peut-il faire ?"] },
  { id: "papiers", nom: "Mariage, divorce, nationalité, naissance", fr: 4, en: 3, vues: 16868,
    exemples: [["Acquérir la nationalité luxembourgeoise", "https://www.expat.com/fr/forum/europe/luxembourg/676970-acqurir-la-nationalit-luxembourgeoise.html"], ["Mariage au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/141473-mariage-au-luxembourg.html"], ["Registering a birth in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/314958-registering-a-birth-in-luxembourg.html"]],
    questions: [
      "Comment se marier au Luxembourg ?",
      "Comment divorcer au Luxembourg ?",
      "Combien de temps faut-il pour obtenir la nationalité ?",
      "Peut-on avoir la double nationalité ?"] },
  { id: "independant", nom: "Créer son activité", fr: 4, en: 0, vues: 1974,
    exemples: [["Impots profession libérale", "https://www.expat.com/fr/forum/europe/luxembourg/831922-impots-profession-liberale.html"], ["rentable d'ouvrir sa société au Luxembourg?", "https://www.expat.com/fr/forum/europe/luxembourg/794336-rentable-douvrir-sa-societe-au-luxembourg.html"], ["S'installer comme hypnotherapeute", "https://www.expat.com/fr/forum/europe/luxembourg/872331-sinstaller-comme-hypnotherapeute.html"]],
    questions: [
      "Comment créer ma société au Luxembourg ?",
      "Peut-on exercer une activité indépendante en plus d'un emploi salarié ?"] }
];
