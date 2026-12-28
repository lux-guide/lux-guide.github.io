// Ce que les gens demandent sur les forums, compté par thème. Lu par _outils/pages.js (page questions/).
// Relevé du 28 décembre 2026 : les listes complètes des forums Luxembourg d'Expat.com, en français
// (285 sujets) et en anglais (173). Chaque sujet a été rangé à la main d'après son titre, dans un seul thème.
// 60 sujets sans question reconnaissable (présentations, annonces du forum, titres vagues) sont écartés.
// Rien n'est copié des messages : seulement des titres, avec leur lien, et des nombres.
// « questions » : des titres exacts de app/kb.js. La réponse vient de là, jamais d'ici.
// « plus » : les autres titres du même thème, repliés sur la page. « documents » : [nom, adresse, à quoi ça sert].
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
      "Quelle est la durée de la période d'essai au Luxembourg ?"],
    plus: [
      "Mon employeur peut-il changer mes horaires sans mon accord ?",
      "Mon planning change au dernier moment, est-ce permis ?",
      "J'ai signé un contrat mais je ne veux plus commencer, que faire ?",
      "Je suis épuisé par mon travail, je pense au burn-out : que faire ?",
      "Après un long arrêt, puis-je reprendre le travail petit à petit ?"],
    documents: [
      ["Reprise progressive du travail (formulaire CNS)", "https://cns.public.lu/dam-assets/formulaires/prestations-en-especes/RPTRT-FR-.pdf", "Votre médecin et votre employeur le remplissent avec vous avant la reprise."],
      ["Burn-out : page de l'Inspection du travail", "https://itm.public.lu/fr/securite-sante-travail/prevention-risques-psychosociaux/burn-out.html", "Vous y reconnaissez les signes et voyez à qui parler."],
      ["Modification d'un contrat de travail (Guichet.lu, 2016)", "https://guichet.public.lu/fr/entreprises/ressources-humaines/contrat-convention/contrat-travail/modification.html", "Vous y voyez ce que l'employeur peut changer seul ou non."]] },
  { id: "sejour", nom: "Visa, titre de séjour, immigration", fr: 40, en: 24, vues: 66672,
    exemples: [["Work Permit Timeline", "https://www.expat.com/en/forum/europe/luxembourg/595596-work-permit-timeline.html"], ["un marocain peut-il travailler au Luxembourg?", "https://www.expat.com/fr/forum/europe/luxembourg/315671-un-marocain-peut-il-travailler-au-luxembourg.html"], ["Tunisien voulant travailler au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/71926-tunisien-voulant-travailler-au-luxembourg.html"]],
    questions: [
      "Je ne suis pas européen, comment obtenir un titre de séjour ?",
      "Peut-on immigrer au Luxembourg sans contrat de travail ?",
      "Avec un titre de séjour d'un autre pays de l'Union, puis-je travailler au Luxembourg ?",
      "Combien de temps faut-il pour obtenir un titre de séjour ?",
      "Comment faire venir ma famille au Luxembourg ?",
      "Puis-je changer d'employeur avec un titre de séjour ?"],
    plus: [
      "Venu avec un visa de touriste, puis-je chercher du travail et rester ?",
      "Comment inviter un proche qui a besoin d'un visa ?",
      "Quels examens médicaux pour obtenir mon titre de séjour ?",
      "Mon partenaire n'est pas européen et nous ne sommes pas mariés, peut-il venir ?",
      "Mon visa est refusé, comment faire un recours ?",
      "Après cinq ans ici, comment obtenir un titre de séjour de longue durée ?"],
    documents: [
      ["Engagement de prise en charge (formulaire)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/docs-communs/engagement-prise-charge-financiere/engagement-prise-charge.pdf", "Vous le remplissez pour inviter un proche qui a besoin d'un visa."],
      ["Constatation d'une relation durable (formulaire)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/docs-communs/reconnaissance-relation-durable/reconnaissance-relation-durable.pdf", "Il sert à faire venir un partenaire non marié et donne la liste des preuves à joindre."],
      ["Délais de traitement des demandes de séjour (version 2017)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/docs-communs/delais-traitements/delais-traitements-fr.pdf", "Vous y voyez le délai maximal pour chaque type de titre et quoi faire sans réponse."],
      ["Statut de résident de longue durée", "https://guichet.public.lu/fr/citoyens/immigration/vivre/luxembourg/apres-5-ans/ressortissant-tiers/statut-resident-longue-duree-ressortissant-pays-tiers.html", "Vous y préparez votre dossier après cinq ans de séjour."]] },
  { id: "soin", nom: "Travailler dans la santé", fr: 31, en: 20, vues: 76412,
    exemples: [["Reconnaissance diplôme Aide Soignante", "https://www.expat.com/fr/forum/europe/luxembourg/921992-reconnaissance-diplome-aide-soignante.html"], ["Diplôme d'aide soignant", "https://www.expat.com/fr/forum/europe/luxembourg/444637-diplome-daide-soignant.html"], ["ETUDES INFIRMIERS AU LUXEMBOURG", "https://www.expat.com/fr/forum/europe/luxembourg/67709-etudes-infirmiers-au-luxembourg.html"]],
    questions: [
      "Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?",
      "Je suis infirmier ou infirmière, comment travailler au Luxembourg ?",
      "Mon diplôme de santé vient d'un pays hors de l'Union, puis-je exercer ?",
      "Comment exercer comme médecin au Luxembourg ?"],
    plus: [
      "Je suis pharmacien ou dentiste, comment exercer au Luxembourg ?",
      "Mon diplôme de soignant est jugé différent : stage ou examen ?",
      "Quelle formation d'infirmier au Luxembourg ?",
      "Quels papiers préparer pour mon dossier de diplôme de soignant ?"],
    documents: [
      ["Autorisation d'exercer une profession de santé", "https://santesecu.public.lu/fr/espace-professionnel/departement-sante/professions-sante/demande-autorisation-exercer.html", "Vous y trouvez la démarche du ministère pour exercer votre métier de soin."],
      ["Équivalence d'un diplôme (Guichet.lu)", "https://guichet.public.lu/fr/citoyens/famille-education/enseignement-secondaire/jeune-recemment-arrive-pays/reconnaissance-etudes/reconnaissance-equivalence-diplome.html", "Vous y vérifiez les papiers à fournir avant d'envoyer votre dossier."],
      ["Formations de santé au Luxembourg (2024)", "https://mengstudien.public.lu/fr/actualites/2024/mai/luxembourg-professions-de-sante.html", "Vous y comparez les formations du lycée technique et de l'université, avec leur durée."]] },
  { id: "installer", nom: "S'installer : par où commencer", fr: 25, en: 21, vues: 213991,
    exemples: [["Living in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/6332-living-in-luxembourg.html"], ["Should i move to Luxembourg from Atalnta, GA???  what's it like?", "https://www.expat.com/en/forum/europe/luxembourg/127617-should-i-move-to-luxembourg-from-atalnta-ga-whats-it-like.html"], ["Moving to Luxembourg -yes or no", "https://www.expat.com/en/forum/europe/luxembourg/88447-moving-to-luxembourg-yes-or-no.html"]],
    questions: [
      "Dans quel délai faut-il se déclarer à la commune ?",
      "Comment obtient-on le matricule ?",
      "Que faut-il pour ouvrir un compte bancaire ?",
      "Sur quels critères choisir sa commune ?"],
    plus: [
      "Dans quel ordre faire les démarches en arrivant ?",
      "Je suis hébergé chez quelqu'un, puis-je me déclarer à la commune ?",
      "Mon conjoint ne travaille pas, a-t-il l'assurance maladie avec moi ?",
      "Je n'ai pas de travail, comment avoir une assurance maladie ?",
      "J'habite au Luxembourg mais je travaille dans un pays voisin, où suis-je assuré ?"],
    documents: [
      ["S'installer au Luxembourg, guide officiel", "https://luxembourg.public.lu/fr/vivre/s-installer/installer-au-luxembourg.html", "Pour voir toutes les étapes de l'arrivée sur une seule page."],
      ["Just Arrived, le guide des nouveaux arrivants (PDF)", "https://luxembourg.public.lu/dam-assets/publications/just-arrived/just-arrived-fr.pdf", "Un guide à garder sur son téléphone. Il date de 2023 et 2024 : revérifiez les montants."],
      ["Déclarer son déménagement, en langage facile", "https://guichet.public.lu/fr/leichte-sprache/vie-luxembourg/declarer-son-demenagement.html", "La démarche de la commune expliquée avec des mots très simples."],
      ["Notice de l'assurance maladie volontaire (PDF)", "https://ccss.public.lu/dam-assets/formulaires/fr/ccss-instructions-admission-assurance-volontaire-maladie-FR.pdf", "Pour remplir la demande si vous n'êtes assuré par personne."]] },
  { id: "logement", nom: "Se loger et choisir où vivre", fr: 22, en: 9, vues: 120173,
    exemples: [["Louer un appartement ou une maison au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/100048-louer-un-appartement-ou-une-maison-au-luxembourg.html"], ["Achat immobilier au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/108041-achat-immobilier-au-luxembourg.html"], ["Je recherche un logement à Luxembourg et commence à paniquer", "https://www.expat.com/fr/forum/europe/luxembourg/23623-je-recherche-un-logement-luxembourg-et-commence-paniquer.html"]],
    questions: [
      "Comment se cherche un logement au Luxembourg ?",
      "Comment repérer une fausse annonce de logement ?",
      "Quelle garantie locative un bailleur peut-il demander ?",
      "Qui paie les frais d'agence d'une location ?",
      "Combien d'apport faut-il pour acheter un logement ?"],
    plus: [
      "Combien paient vraiment les locataires ?",
      "Mon loyer est trop lourd, l'État peut-il m'aider ?",
      "Je n'ai pas l'argent pour la garantie locative, que faire ?",
      "En colocation, dois-je payer si un colocataire ne paie plus ?",
      "Un logement meublé peut-il coûter beaucoup plus cher ?",
      "Mon propriétaire peut-il interdire un animal ?",
      "J'ai signé un compromis de vente, puis-je changer d'avis ?",
      "Existe-t-il une prime de l'État pour acheter son logement ?",
      "Puis-je partir avant la fin de mon bail ?"],
    documents: [
      ["Simulateur de subvention de loyer", "https://guichet.public.lu/fr/citoyens/outils/subvention-loyer.html", "Pour savoir si l'État peut payer une partie de votre loyer."],
      ["Simulateur de garantie locative", "https://guichet.public.lu/fr/citoyens/outils/garantie-locative.html", "Pour estimer l'aide de l'État pour la garantie demandée par le propriétaire."],
      ["Simulateur des aides pour acheter", "https://guichet.public.lu/fr/citoyens/outils/simulateur-aide-individuelles-au-logement.html", "Pour estimer vos aides avant de voir la banque."],
      ["Formulaire de subvention de loyer (PDF)", "https://logement.public.lu/dam-assets/documents/aides-individuelles/formulaires1/location/fr/FORM-SL-FR.pdf", "Le formulaire à remplir et à envoyer au Guichet unique des aides au logement."],
      ["Loyers annoncés par commune", "https://logement.public.lu/fr/observatoire-habitat/prix-de-location/loyers-annonces-logements.html", "Pour comparer les communes et voir si un loyer est trop élevé."],
      ["Le plafond légal du loyer (PDF)", "https://logement.public.lu/dam-assets/documents/publications/bail/Brochure-capital-investi-Calcul-du-plafond-legal-du-loyer.pdf", "Pour calculer le loyer le plus haut que votre propriétaire peut demander."]] },
  { id: "rencontres", nom: "Rencontrer du monde, parler les langues", fr: 12, en: 19, vues: 175377,
    exemples: [["How to make friends in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/6537-how-to-make-friends-in-luxembourg.html"], ["Language Exchange in Lux", "https://www.expat.com/en/forum/europe/luxembourg/71757-language-exchange-in-lux.html"], ["Music in luxembourgish language", "https://www.expat.com/en/forum/europe/luxembourg/44456-music-in-luxembourgish-language.html"]],
    questions: [
      "Comment rencontrer du monde au Luxembourg ?",
      "Faut-il apprendre le luxembourgeois ?"],
    plus: [
      "Qu'est-ce que le Biergerpakt, et à quoi me sert-il ?",
      "Comment apprendre le luxembourgeois gratuitement en ligne ?",
      "Existe-t-il des cours de luxembourgeois en groupe à Luxembourg-Ville ?",
      "Un adulte qui lit ou écrit mal peut-il prendre des cours gratuits ?"],
    documents: [
      ["Biergerpakt, le pacte citoyen", "https://guichet.public.lu/fr/citoyens/citoyennete/vivre-ensemble/pacte-citoyen.html", "Pour s'inscrire au programme et voir ce qu'il propose."],
      ["Bienvenue à Luxembourg-Ville (en anglais)", "https://www.vdl.lu/en/living/welcome-luxembourg-city", "Pour trouver l'agenda des sorties et l'application entre voisins conseillée par la Ville."],
      ["Institut national des langues", "https://men.public.lu/fr/systeme-educatif/formation-adultes/Institut-national-des-langues.html", "Pour trouver un cours de langue ou un examen officiel."],
      ["Bénévolat au Luxembourg", "https://luxembourg.public.lu/fr/vivre/qualite-de-vie/benevolat-service-volontaire.html", "Pour comprendre comment donner un peu de temps et rencontrer des gens."]] },
  { id: "ecole", nom: "École et crèche", fr: 23, en: 6, vues: 103468,
    exemples: [["Scolarisation des enfants dans le systeme luxembourgeois", "https://www.expat.com/fr/forum/europe/luxembourg/216796-scolarisation-des-enfants-dans-le-systeme-luxembourgeois.html"], ["école luxembourgeoise", "https://www.expat.com/fr/forum/europe/luxembourg/276099-cole-luxembourgeoise.html"], ["Scolarisation au Luxembourg d'enfants français", "https://www.expat.com/fr/forum/europe/luxembourg/54635-scolarisation-au-luxembourg-denfants-franais.html"]],
    questions: [
      "Quelle école choisir : publique, européenne ou privée ?",
      "Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?",
      "Comment se fait l'inscription à l'école ?",
      "Existe-t-il une aide pour la crèche ?"],
    plus: [
      "À quel âge l'école est-elle obligatoire ?",
      "Mon enfant peut-il aller à l'école dans une autre commune ?",
      "Est-il facile d'avoir une place en école européenne publique ?",
      "Mon ado arrive au Luxembourg, dans quelle classe ira-t-il ?",
      "Je ne comprends pas l'enseignant de mon enfant, qui peut traduire ?",
      "La garde avant et après l'école est-elle payante ?",
      "Combien l'État paie-t-il pour la crèche ?",
      "Je suis frontalier, ai-je droit au chèque-service pour la crèche ?",
      "Comment employer une nounou ou une baby-sitter à la maison ?"],
    documents: [
      ["Bienvenue à l'école luxembourgeoise (PDF)", "https://men.public.lu/dam-assets/catalogue-publications/scolarisation-des-eleves-etrangers/informations-generales/brochure-bienvenue-ecole-fr.pdf", "Pour comprendre toute l'école, de 3 ans au lycée, quand on arrive de l'étranger."],
      ["Inscrire un enfant qui arrive de l'étranger", "https://men.public.lu/fr/systeme-educatif/scolarisation-eleves-etrangers/inscrire-enfant-ecole.html", "Pour prendre rendez-vous avec le service qui trouve la bonne classe."],
      ["Médiateurs interculturels", "https://men.public.lu/fr/systeme-educatif/scolarisation-eleves-etrangers/se-faire-aider-mediateurs-interculturels.html", "Pour demander un interprète gratuit pour un rendez-vous à l'école."],
      ["Barème 2026 du chèque-service accueil (PDF)", "https://guichet.public.lu/dam-assets/catalogue-pdf/famille/parents/garde-enfants/cheque-service/bareme-csa.pdf", "Pour trouver votre prix par heure de crèche selon vos revenus."],
      ["Chèque-service pour les frontaliers, formulaire (PDF)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/garde-enfants/cheque-service-non-resident/demande-adhesion-cheque-service-fr.pdf", "Le formulaire à envoyer à la CAE si vous habitez hors du Luxembourg."],
      ["Calendrier des vacances scolaires", "https://men.public.lu/fr/vacances-scolaires.html", "Pour poser vos congés et prévoir la garde."]] },
  { id: "quotidien", nom: "Santé, téléphone, animaux, vie pratique", fr: 13, en: 11, vues: 62241,
    exemples: [["Accoucher au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/129895-accoucher-au-luxembourg.html"], ["Formalities to bring your pet in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/103005-formalities-to-bring-your-pet-in-luxembourg.html"], ["Indian grocery shops in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/254869-indian-grocery-shops-in-luxembourg.html"]],
    questions: [
      "Comment trouver un médecin ou un pédiatre ?",
      "Je suis enceinte, que dois-je faire ?",
      "Combien de temps pour avoir internet ?",
      "Comment déclarer son chien au Luxembourg ?",
      "Une complémentaire santé est-elle utile ?"],
    plus: [
      "Où accoucher au Luxembourg ?",
      "Combien coûte un séjour à l'hôpital ?",
      "Ai-je droit à une sage-femme à domicile après la naissance ?",
      "Combien touche-t-on à la naissance d'un enfant ?",
      "Les vaccins sont-ils obligatoires ?",
      "Une séance chez le psy est-elle remboursée ?",
      "Comment comparer les offres d'internet et de téléphone ?",
      "Mon chien ou mon chat vient d'un pays hors de l'Union européenne, que faut-il ?",
      "Où garer ma voiture sans payer cher à Luxembourg-Ville ?"],
    documents: [
      ["Carnet de maternité, partie informations (PDF)", "https://santesecu.public.lu/dam-assets/fr/publications/c/carnet-maternite-2022/carnetdematernite-partie-informations.pdf", "Pour suivre la grossesse mois par mois et trouver les bons contacts."],
      ["Allocation de naissance, formulaire (PDF)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/aides-financiaires/document/allocation-naissance/allocation-naissance-fr.pdf", "Le formulaire à remplir pour toucher l'aide à la naissance."],
      ["Calendrier et informations sur les vaccins", "https://santesecu.public.lu/fr/espace-citoyen/departement-sante/vaccination.html", "Pour savoir quel vaccin faire et à quel âge."],
      ["Comparer internet et mobile, page de l'ILR", "https://www.ilr.lu/publications/24224/", "Pour ouvrir le comparateur public et choisir un abonnement."]] },
  { id: "argent", nom: "Salaire, impôts, coût de la vie", fr: 14, en: 4, vues: 139164,
    exemples: [["Bien se loger et vivre au luxembourg + salaire moyen.", "https://www.expat.com/fr/forum/europe/luxembourg/56272-bien-se-loger-et-vivre-au-luxembourg-salaire-moyen.html"], ["Bon salaire au Luxembourg ?", "https://www.expat.com/fr/forum/europe/luxembourg/157112-bon-salaire-au-luxembourg.html"], ["Cost of living in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/3745-cost-of-living-in-luxembourg.html"]],
    questions: [
      "Quel est un bon salaire au Luxembourg ?",
      "Quel salaire faut-il pour vivre au Luxembourg ?",
      "Quelle différence entre classe 1 et classe 2 ?",
      "Pourquoi mon salaire net est-il plus bas que le brut ?",
      "Le salaire luxembourgeois compense-t-il le coût de la vie ?"],
    plus: [
      "Je vis au Luxembourg avec une pension française, belge ou allemande : où payer l'impôt ?",
      "Je ne suis pas d'accord avec mon bulletin d'impôt, que faire ?",
      "Acheter un logement à deux sans être mariés, à quoi faire attention ?"],
    documents: [
      ["Formulaires d'impôt des particuliers", "https://impotsdirects.public.lu/fr/formulaires/pers_physiques.html", "Vous y téléchargez la déclaration, le modèle 100, et les autres formulaires."],
      ["Calcul en ligne du taux d'imposition", "https://impotsdirects.public.lu/fr/baremes/personnes-physiques.html", "C'est le point d'entrée officiel pour estimer votre taux d'impôt."],
      ["Contester une décision des impôts", "https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/paiement-impot/contester-decision-acd.html", "Vous y lancez une réclamation en ligne contre un bulletin d'impôt."],
      ["Convention fiscale entre la France et le Luxembourg", "https://impotsdirects.public.lu/dam-assets/fr/conventions/conv-neg/condi-lu-fr-signee20180320.pdf", "Vous y vérifiez quel pays impose une pension ou un salaire (articles 14, 17 et 18)."]] },
  { id: "etudes", nom: "Étudier et faire un stage", fr: 14, en: 1, vues: 17777,
    exemples: [["Comment avoir un visa pour  études au Luxembourg étant au Cameroun", "https://www.expat.com/fr/forum/europe/luxembourg/457537-comment-avoir-un-visa-pour-etudes-au-luxembourg-etant-au-cameroun.html"], ["Studying master degree and getting a job after education", "https://www.expat.com/en/forum/europe/luxembourg/702742-studying-master-degree-and-getting-a-job-after-education.html"], ["Vivre et etudier au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/718139-vivre-et-etudier-au-luxembourg.html"]],
    questions: [
      "Comment obtenir un visa pour étudier au Luxembourg ?",
      "Combien coûtent les frais d'inscription à l'université ?",
      "Un étudiant étranger peut-il travailler pendant ses études ?",
      "Comment trouver un logement étudiant au Luxembourg ?"],
    plus: [
      "Mon stage doit-il être payé ?",
      "Étudiant non européen, puis-je rester après mon diplôme pour chercher un emploi ?",
      "Je viens d'un pays hors Europe, comment faire un stage au Luxembourg ?",
      "Mon bac étranger est-il valable au Luxembourg ?"],
    documents: [
      ["Stages : règles et salaire", "https://guichet.public.lu/fr/citoyens/travail/conditions-travail/contrat-jeunes-actifs/convention-stage.html", "Vous y vérifiez si votre stage doit être payé et ce que la convention doit contenir."],
      ["Travailler après ses études (formulaire, non-Européens)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/tiers/etudiant/travail-etudiant-apres-etudes/travail-apres-etudes-fr.pdf", "Vous le consultez pour préparer le passage du titre d'étudiant à un emploi."],
      ["Équivalence du bac étranger", "https://guichet.public.lu/fr/citoyens/famille-education/enseignement-secondaire/jeune-recemment-arrive-pays/reconnaissance-etudes/reconnaissance-bac-maturite.html", "Vous y voyez si votre pays est dans la liste et vous déposez la demande."]] },
  { id: "frontalier", nom: "Habiter de l'autre côté de la frontière", fr: 7, en: 3, vues: 25210,
    exemples: [["Vivre au Luxembourg et travailler en France", "https://www.expat.com/fr/forum/europe/luxembourg/402882-vivre-au-luxembourg-et-travailler-en-france.html"], ["Working in Luxembourg, living in Luxembourg or France?? Help me!!", "https://www.expat.com/en/forum/europe/luxembourg/150820-working-in-luxembourg-living-in-luxembourg-or-france-help-me.html"], ["Vivre et travailler au Luxembourg ou juste y travailler ?", "https://www.expat.com/fr/forum/europe/luxembourg/327317-vivre-et-travailler-au-luxembourg-ou-juste-y-travailler.html"]],
    questions: [
      "Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?",
      "Puis-je travailler au Luxembourg et habiter en France, en Belgique ou en Allemagne ?",
      "Où un frontalier paie-t-il ses impôts ?",
      "Combien de jours de télétravail un frontalier peut-il faire ?"],
    plus: [
      "Je travaille au Luxembourg et mon conjoint dans notre pays : comment sommes-nous imposés ?",
      "J'ai un emploi au Luxembourg et un petit travail dans mon pays : quelle sécurité sociale ?",
      "J'habite en France, en Belgique ou en Allemagne sans être européen : puis-je travailler au Luxembourg ?"],
    documents: [
      ["Questions fréquentes sur l'impôt des non-résidents", "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/non-residents.html", "Vous y comparez l'impôt avec et sans la demande d'être traité comme un résident."],
      ["Travailler dans plusieurs pays (CCSS)", "https://ccss.public.lu/fr/employeurs/secteur-prive/activite-etranger/art13.html", "Vous y vérifiez quel pays vous assure si vous avez deux emplois."],
      ["Autorisation de travail du frontalier non européen (notice)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/tiers/frontalier/autorisation-travail-note/autorisation-travail-frontalier-tiers-note-fr.pdf", "Vous y trouvez les pièces à joindre à la demande."]] },
  { id: "papiers", nom: "Mariage, divorce, nationalité, naissance", fr: 4, en: 3, vues: 16868,
    exemples: [["Acquérir la nationalité luxembourgeoise", "https://www.expat.com/fr/forum/europe/luxembourg/676970-acqurir-la-nationalit-luxembourgeoise.html"], ["Mariage au Luxembourg", "https://www.expat.com/fr/forum/europe/luxembourg/141473-mariage-au-luxembourg.html"], ["Registering a birth in Luxembourg", "https://www.expat.com/en/forum/europe/luxembourg/314958-registering-a-birth-in-luxembourg.html"]],
    questions: [
      "Comment se marier au Luxembourg ?",
      "Comment divorcer au Luxembourg ?",
      "Combien de temps faut-il pour obtenir la nationalité ?",
      "Peut-on avoir la double nationalité ?"],
    plus: [
      "Comment contester une amende de la route ?",
      "Mon enfant naît au Luxembourg : où et quand le déclarer ?",
      "Peut-on devenir luxembourgeois sans réussir l'examen de langue ?",
      "L'examen de luxembourgeois pour la nationalité, quel niveau et quel prix ?",
      "Je me suis marié à l'étranger, comment le faire reconnaître ici ?",
      "Comment obtenir un extrait de casier judiciaire ?"],
    documents: [
      ["Nationalité par option : schéma pour trouver votre cas", "https://guichet.public.lu/dam-assets/catalogue-pdf/citoyens/citoyennete/nationalite-luxembourgeoise/acquisition-recouvrement/option/schema-decisionnel-fr.pdf", "Vous suivez les flèches pour savoir si un des cas s'applique à vous."],
      ["Extrait de casier judiciaire", "https://guichet.public.lu/fr/citoyens/justice/certificats-copies-actes-casier-judiciaire/extrait-casier-judiciaire/casier-judiciaire-pers-physique.html", "Vous y demandez votre extrait gratuitement, en ligne ou par courrier."],
      ["Contester une amende de radar", "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/infractions/payer-contester-avertissement-taxe.html", "Vous y payez l'amende ou vous la contestez en ligne."]] },
  { id: "independant", nom: "Créer son activité", fr: 4, en: 0, vues: 1974,
    exemples: [["Impots profession libérale", "https://www.expat.com/fr/forum/europe/luxembourg/831922-impots-profession-liberale.html"], ["rentable d'ouvrir sa société au Luxembourg?", "https://www.expat.com/fr/forum/europe/luxembourg/794336-rentable-douvrir-sa-societe-au-luxembourg.html"], ["S'installer comme hypnotherapeute", "https://www.expat.com/fr/forum/europe/luxembourg/872331-sinstaller-comme-hypnotherapeute.html"]],
    questions: [
      "Comment créer ma société au Luxembourg ?",
      "Peut-on exercer une activité indépendante en plus d'un emploi salarié ?"],
    plus: [
      "Existe-t-il un statut de micro-entrepreneur au Luxembourg ?",
      "Combien coûtent les cotisations sociales quand on est indépendant ?",
      "Comment un indépendant paie-t-il ses impôts ?",
      "Au chômage, puis-je créer mon entreprise et garder mes indemnités ?"],
    documents: [
      ["Demande d'autorisation d'établissement (formulaire)", "https://guichet.public.lu/dam-assets/catalogue-formulaires/autorisation-etablissement/demande-autorisation-etablissement/demande-autorisation-etablissement-fr.pdf", "Vous le remplissez avant de lancer la plupart des activités."],
      ["Créer son entreprise, étape par étape", "https://guichet.public.lu/fr/citoyens/life-event/travail/creation-entreprise.html", "Vous y suivez les démarches dans l'ordre."],
      ["StartYourBusiness (ADEM)", "https://adem.public.lu/fr/demandeurs-demploi/Creer-ou-reprendre-une-entreprise/start-your-business.html", "Un accompagnement pour les demandeurs d'emploi qui veulent se lancer."]] }
];
