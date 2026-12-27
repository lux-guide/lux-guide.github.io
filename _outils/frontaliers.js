// Le texte de la page frontaliers/, lu par _outils/pages.js. Toutes les pages citées
// dans SOURCES ont été lues le 27 décembre 2026. [titre, adresse].
"use strict";
var G = "https://guichet.public.lu/fr/citoyens/", CAE = "https://cae.public.lu/fr/", ACD = "https://impotsdirects.public.lu/fr/";
exports.SOURCES = [
  ["ACD, questions des non-résidents", ACD + "support/foire-aux-questions/faq-fr/non-residents.html"],
  ["CCSS, accord-cadre sur le télétravail", "https://ccss.public.lu/fr/employeurs/secteur-prive/activite-etranger/accord-teletravail.html"],
  ["CCSS, notice et exemples sur le télétravail", "https://ccss.public.lu/fr/employeurs/secteur-prive/activite-etranger/accord-teletravail/notice-teletravail.html"],
  ["CNS, dossier frontaliers", "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/frontaliers.html"],
  ["CAE, règles de priorité entre pays", CAE + "allocations/frontalier/regles-de-priorite.html"],
  ["CAE, paiement du complément différentiel", CAE + "allocations/frontalier/paiement-complement-differentiel.html"],
  ["CAE, demande dans le pays de résidence", CAE + "allocations/frontalier/demande-prestation-a-introduire-pays-residence.html"],
  ["Guichet.lu, chèque-service accueil", G + "famille-education/parents/garde-enfants/cheque-service.html"],
  ["mobiliteit.lu, venir depuis la France, la Belgique ou l'Allemagne", "https://www.mobiliteit.lu/fr/frontaliers/"]
];
exports.PAYS = [["fr", "J'habite en France"], ["be", "J'habite en Belgique"], ["de", "J'habite en Allemagne"]];
// Un paragraphe, une liste (tableau), ou { fr, be, de } : la règle de chaque pays.
exports.SECTIONS = [
  { id: "essentiel", titre: "L'essentiel", corps: [[
    "<b>Le salaire</b> est imposé au Luxembourg, et vous le déclarez aussi dans votre pays de résidence.",
    "<b>Le télétravail</b> a deux plafonds : 34 jours par an pour l'impôt, moins de 50 % du temps pour la sécurité sociale.",
    "<b>Les soins</b> se remboursent des deux côtés, une fois inscrit dans une caisse de votre pays.",
    "<b>Les allocations</b> se demandent dans les deux pays.",
    "<b>Le chômage</b>, lui, est payé par le pays où vous habitez."]] },
  { id: "teletravail", titre: "Télétravailler sans mauvaise surprise", calcul: true, corps: [
    "Les deux plafonds se comptent séparément : on peut respecter l'un et dépasser l'autre. Un jour de télétravail par semaine dépasse déjà 34 jours dans l'année.", [
    "<b>Impôt, 34 jours par an.</b> Le même seuil pour les trois pays, dans le privé. Une formation ou un voyage d'affaires hors du Luxembourg compte aussi, même si la journée est courte.",
    "<b>Sécurité sociale, moins de 50 %.</b> Entre 25 % et moins de 50 % du temps de travail, un accord signé par les trois voisins permet de rester affilié au Luxembourg. Il faut télétravailler seulement dans votre pays, et n'avoir pas d'autre activité habituelle ailleurs.",
    "<b>C'est l'employeur qui déclare</b> le télétravail au Centre commun de la sécurité sociale, quel que soit le pourcentage. Vérifiez qu'il l'a fait : une demande ne remonte pas à plus de trois mois."],
    "La fonction publique a d'autres règles fiscales, selon la nationalité et le pays."] },
  { id: "impot", titre: "L'impôt", corps: [[
    "<b>Mariés, vous êtes en classe 1</b> tant que vous ne demandez pas l'assimilation aux résidents.",
    "<b>L'assimilation</b> donne droit aux mêmes classes, déductions et crédits qu'un résident : intérêts d'un prêt immobilier, prévoyance, crédit monoparental. En échange, vos revenus étrangers relèvent le taux.",
    "<b>Elle se demande</b> dans la déclaration, modèle 100 ou MyGuichet, au plus tard le 31 décembre de l'année suivante. Ce délai ne se prolonge pas."],
    { fr: "Il faut que 90 % des revenus mondiaux de l'un des conjoints soient imposables au Luxembourg, ou que ses revenus imposés ailleurs restent sous 13 000 euros par an.",
      de: "Il faut que 90 % des revenus mondiaux de l'un des conjoints soient imposables au Luxembourg, ou que ses revenus imposés ailleurs restent sous 13 000 euros par an.",
      be: "Une seule de ces trois conditions suffit : 90 % des revenus mondiaux de l'un des conjoints imposables au Luxembourg, moins de 13 000 euros de revenus imposés ailleurs, ou plus de 50 % des revenus professionnels du ménage imposables au Luxembourg."}],
    liens: [["../#fiche/frontalier", "Le détail de la règle fiscale"], ["../#simulateur", "Calculer son salaire net"]] },
  { id: "sante", titre: "Se soigner des deux côtés", corps: [
    "Vous êtes assuré à la Caisse nationale de santé, la CNS. Au Luxembourg, elle vous rembourse comme un résident. Chez vous, c'est la caisse locale qui rembourse, à ses tarifs.",
    { fr: "Dans le Grand Est, la CNS envoie elle-même le document S072 à votre CPAM : en principe, vous n'avez rien à faire. Dans un autre département, ou en intérim, vous recevez ou demandez le formulaire S1 et le remettez à la CPAM. Rien reçu après 15 jours ? Commandez-le sur le site de la CNS.",
      be: "Choisissez une mutuelle et remettez-lui le formulaire BL1, que la CNS vous envoie. Rien reçu après 15 jours ? Commandez-le sur le site de la CNS. Pour des soins reçus en Belgique, la CNS ajoute un remboursement complémentaire, jusqu'au taux moyen luxembourgeois, 93,9 % actuellement.",
      de: "Choisissez une caisse d'assurance maladie (gesetzliche Krankenkasse) et remettez-lui le formulaire S1, que la CNS vous envoie. Rien reçu après 15 jours ? Commandez-le sur le site de la CNS." },
    "<b>En arrêt maladie</b>, envoyez l'original du certificat à la CNS avant la fin du troisième jour ouvré. Notez-y votre numéro d'identification à 13 chiffres. Prévenez aussi l'employeur dès le premier jour."],
    liens: [["../fiches/sante-pratique.html", "La santé au Luxembourg"]] },
  { id: "famille", titre: "Les enfants", corps: [
    "Le pays du travail passe avant celui de la résidence. Déposez une demande dans les deux pays : la Caisse pour l'avenir des enfants, la CAE, a besoin de l'attestation de votre pays.", [
    "<b>Un seul parent travaille, et c'est au Luxembourg :</b> le Luxembourg paie en premier, chaque mois.",
    "<b>L'autre parent travaille chez vous :</b> votre pays paie en premier. Si le Luxembourg verse plus, il ajoute la différence deux fois par an, vers fin juillet et fin janvier.",
    "<b>La crèche ou le foyer au Luxembourg :</b> un citoyen de l'Union qui travaille ici peut demander le chèque-service à la CAE.",
    "<b>Les études :</b> l'aide de l'État est ouverte aux enfants de frontaliers, sous conditions."],
    { fr: "Avec un seul enfant de plus de 3 ans, la France ne verse rien : le Luxembourg paie alors chaque mois, même si l'autre parent travaille en France. Au deuxième enfant, la France redevient prioritaire. Prévenez les deux caisses.",
      be: "Si l'autre parent travaille en Allemagne, un dossier s'ouvre dans les deux pays d'emploi, le Luxembourg et l'Allemagne.",
      de: "Demandez l'attestation de paiement, ou de non-paiement, à la caisse allemande qui verse les allocations : la CAE la réclame pour calculer la différence." }],
    liens: [["../fiches/allocations.html", "Les allocations familiales"], ["../fiches/etudes.html", "L'aide pour études supérieures"]] },
  { id: "trajet", titre: "Venir travailler", corps: [
    "Bus, tram et train de deuxième classe sont gratuits à partir du premier arrêt luxembourgeois. Pour la partie hors du pays, le billet RegioZone coûte 3 euros les deux heures, 5 euros la journée, 40 euros le mois ou 360 euros l'année. Il s'achète avant de monter, dans l'application CFL go ou à un distributeur : le bus n'en vend plus.",
    { fr: "En train, la deuxième classe reste gratuite au départ d'Audun-le-Tiche et de Volmerange-les-Mines. Les parkings relais de Metzange et de Roussy-le-Village sont desservis par les lignes 502, 504 et 506.",
      be: "En train, la deuxième classe reste gratuite au départ d'Athus. Les lignes de bus du TEC (E67, E68, 24, 83, 84) ont leur propre tarif.",
      de: "La ligne Saarbrücken Express a son tarif : 5 euros les deux heures, 9 euros la journée, 85 euros le mois." }],
    liens: [["../#cartes", "Comparer les communes voisines"], ["../fiches/transport.html", "Les transports"]] },
  { id: "chomage", titre: "Perdre son emploi", corps: [
    "Vous vous inscrivez dans votre pays, qui vous indemnise selon ses règles. Demandez tout de suite à l'employeur le certificat de travail de l'ADEM : il sert à établir le formulaire U1, qui prouve vos mois travaillés au Luxembourg.",
    "Vous pouvez aussi vous inscrire à l'ADEM pour retrouver un emploi ici, sans indemnité luxembourgeoise."],
    liens: [["../fiches/chomage.html", "Le chômage"], ["../lettres/#motifs-licenciement", "Lettre : demander les motifs du licenciement"]] }
];
