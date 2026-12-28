// Base de connaissances : vivre au Luxembourg.
// Contenu générique et anonyme. Aucune donnée personnelle.
// Rédaction originale, sources officielles citées par fiche. Vérification : août 2026.
//
// Corps d'une fiche : une chaîne = un paragraphe, { h: "..." } = un sous-titre.
// Étapes du parcours : { t: texte, fiche: identifiant, si: condition de profil }.

window.KB = {
  meta: { verifie: "2026-08", devise: "EUR", version: 3 },

  fiches: [
    {
      id: "arrivee",
      titre: "Les huit premiers jours",
      cat: "Administratif",
      resume: "Tout part de la commune. Sans cette déclaration, ni matricule, ni sécurité sociale, ni banque, ni école.",
      tags: ["arrivée", "commune", "déclaration", "déménagement", "premiers jours", "enregistrement", "biergercenter", "certificat de résidence"],
      corps: [
        "La première démarche après l'emménagement n'est ni la banque ni l'employeur : c'est la commune. Vous disposez de huit jours pour déclarer votre arrivée au bureau de la population, souvent appelé Biergercenter. Cette formalité, qui prend une vingtaine de minutes, conditionne littéralement tout le reste de votre installation.",
        "Elle produit en effet deux documents que l'on vous redemandera partout : le certificat de résidence et, pour les ressortissants de l'Union restant plus de trois mois, l'attestation d'enregistrement.",
        { h: "Trois délais, pas un seul" },
        "Le délai de huit jours vaut pour la déclaration d'arrivée au bureau de la population. Deux autres délais s'y ajoutent, et les manquer coûte plus cher que le premier.",
        "Un ressortissant de pays tiers dispose non pas de huit jours mais de trois jours à compter de son arrivée sur le territoire pour cette même déclaration. Le délai est court, et il court dès l'entrée, pas depuis l'emménagement.",
        "Ensuite, la déclaration d'arrivée ne suffit pas à elle seule. Un citoyen de l'Union qui reste plus de trois mois doit remplir, dans les quatre-vingt-dix jours de son arrivée, une déclaration d'enregistrement auprès de la même commune. Un ressortissant de pays tiers doit, lui, introduire une demande de titre de séjour au plus tard trois mois avant la fin de son visa D. Ce sont deux formalités distinctes de la première, avec leur propre échéance.",
        { h: "Le matricule, clé de tout le reste" },
        "Le certificat porte votre numéro d'identification national, communément appelé matricule. Ce numéro à treize chiffres suit une logique simple : votre date de naissance inversée, au format année, mois, jour, suivie de cinq chiffres. Il vous servira d'identifiant auprès de la sécurité sociale, de l'administration fiscale, de votre banque, de l'école et de la commune elle-même. Notez-le dès que vous l'avez, vous le taperez souvent.",
        { h: "Ce qu'il faut apporter" },
        "Prévoyez les originaux des pièces d'identité de chaque membre du foyer, le bail signé ou l'acte d'achat, et, selon votre situation familiale, les actes de naissance et de mariage. Certaines communes exigent des documents récents ou traduits : vérifiez leurs demandes avant de vous déplacer, cela évite un second rendez-vous.",
        "La plupart des communes fonctionnent désormais sur rendez-vous, à prendre en ligne. En période de rentrée, les créneaux partent vite, ce qui peut suffire à faire dépasser le délai de huit jours. Réservez avant même d'avoir les clés."
      ],
      aRetenir: [
        "Huit jours après l'emménagement, pas après la signature du bail. Trois jours seulement pour un ressortissant de pays tiers.",
        "Le matricule vient de la commune, pas de la sécurité sociale.",
        "Prendre rendez-vous en ligne avant l'arrivée."
      ],
      sources: [{ t: "Guichet.lu, déclaration d'arrivée et de départ à la commune (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/changement-adresse/depart-arrivee-commune.html" },
        { t: "Legilux, loi du 19 juin 2013 sur le registre des personnes physiques, article 21 (page lue le 26 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2013/06/19/n3/jo" }]
    },
    {
      id: "matricule",
      titre: "Sécurité sociale et remboursements",
      cat: "Sante",
      resume: "L'affiliation est automatique pour un salarié. Le système fonctionne par avance de frais.",
      tags: ["matricule", "cns", "sécurité sociale", "ccss", "carte", "affiliation", "remboursement", "médecin", "mutuelle"],
      corps: [
        "Une fois le matricule attribué, l'affiliation à la sécurité sociale se fait sans démarche de votre part si vous êtes salarié : c'est l'employeur qui déclare votre entrée au Centre commun de la sécurité sociale. Votre carte arrive ensuite par courrier, et sera demandée chez le médecin comme en pharmacie. Les travailleurs indépendants, eux, doivent déclarer eux-mêmes leur activité, dans un délai de huit jours.",
        { h: "Payer d'abord, être remboursé ensuite" },
        "Le principe surprend souvent les nouveaux arrivants : en règle générale, vous réglez la consultation intégralement, puis la Caisse nationale de santé vous rembourse 88 % du tarif officiel pour un adulte, 80 % pour une visite du médecin à domicile, et 100 % pour un enfant de moins de 18 ans. Si le médecin utilise le paiement immédiat direct, vous ne payez sur place que votre part. Ce remboursement suppose que la caisse dispose de vos coordonnées bancaires, communiquées lors de la première demande. Tout changement de compte doit ensuite être signalé par écrit, en mentionnant votre matricule.",
        "Concrètement, prévoyez une petite trésorerie les premières semaines, le temps que le circuit s'amorce. Une famille qui enchaîne les visites médicales à l'arrivée peut avancer plusieurs centaines d'euros avant le premier remboursement.",
        { h: "Faut-il une complémentaire ?" },
        "La couverture obligatoire laisse un reste à charge sur l'hospitalisation en chambre individuelle, les soins dentaires lourds et l'optique. Une assurance complémentaire privée est donc courante, proposée par les assureurs locaux comme par certaines mutuelles. Comparez les plafonds annuels plutôt que les seules cotisations : c'est là que les contrats se différencient réellement."
      ],
      aRetenir: [
        "Salarié : rien à faire, l'employeur s'en charge.",
        "Indépendant : déclaration au CCSS sous huit jours.",
        "Prévoir la trésorerie de l'avance de frais."
      ],
      sources: [
        { t: "Centre commun de la sécurité sociale", u: "https://ccss.public.lu/fr.html" },
        { t: "CNS, remboursement des soins médicaux (page lue le 26 décembre 2026)", u: "https://cns.public.lu/fr/assure/remboursements/prestations-remboursees/prestations-medicales/medecins.html" }
      ]
    },
    {
      id: "assurance_sante",
      titre: "La complémentaire santé",
      cat: "Sante",
      resume: "Facultative, mais elle couvre précisément ce que la caisse laisse de côté : chambre seule, dentaire et optique.",
      tags: ["complémentaire", "mutuelle", "santé", "hospitalisation", "dentaire", "optique", "carence", "cns", "assurance"],
      corps: [
        "L'assurance maladie obligatoire couvre l'essentiel des soins, mais laisse un reste à charge concentré sur trois postes : l'hospitalisation en chambre individuelle, les soins dentaires lourds et l'optique. C'est précisément ce que vient couvrir une complémentaire privée, proposée par les assureurs locaux comme par des mutuelles.",
        "Elle n'a rien d'obligatoire, et son utilité dépend de votre situation. Une personne jeune et sans besoin dentaire particulier peut s'en passer plusieurs années. Une famille avec des enfants à appareiller, ou toute personne attachée à la chambre seule en cas d'hospitalisation, l'amortit rapidement.",
        { h: "Le délai de carence, le point à vérifier en premier" },
        "La plupart des contrats prévoient un délai de carence, c'est-à-dire une période initiale pendant laquelle certaines garanties ne jouent pas encore, souvent plusieurs mois pour le dentaire et parfois davantage pour l'orthodontie. Souscrire à l'arrivée, avant d'en avoir besoin, évite de découvrir cette clause au mauvais moment. Certains contrats prévoient également des questionnaires médicaux ou des exclusions pour les affections antérieures : lisez cette partie avant de signer.",
        { h: "Comparer sur les plafonds, pas sur la cotisation" },
        "Deux contrats affichant la même cotisation mensuelle peuvent différer du simple au double sur ce qu'ils remboursent. Regardez le plafond annuel par poste, en particulier pour le dentaire et l'optique, le taux de remboursement de la chambre seule et sa durée maximale, et l'existence d'un plafond global tous postes confondus.",
        "Vérifiez également si le contrat couvre les soins reçus à l'étranger. C'est loin d'être anecdotique pour une famille récemment installée, qui continue souvent de consulter dans son pays d'origine les premières années.",
        { h: "Une particularité à connaître" },
        "Contrairement aux assurances habitation ou automobile, les complémentaires santé ne sont pas couvertes par le document d'information standardisé européen. Vous ne disposerez donc pas de la fiche synthétique de deux pages qui facilite la comparaison ailleurs : il faut lire les conditions générales et le tableau de garanties."
      ],
      aRetenir: [
        "Souscrire à l'arrivée, à cause des délais de carence.",
        "Comparer les plafonds par poste, pas la cotisation.",
        "Vérifier la couverture des soins reçus à l'étranger."
      ],
      sources: [{ t: "CNS, soins imprévus à l'étranger (page lue le 28 décembre 2026)", u: "https://cns.public.lu/fr/assure/droits-demarches/protection-sociale-etranger/soins-non-programmes-etranger.html" }, { t: "CNS, assurance des membres de famille (page lue le 28 décembre 2026)", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/famille/assurance-membres-famille.html" }, { t: "CNS, aides visuelles (page lue le 28 décembre 2026)", u: "https://cns.public.lu/fr/assure/remboursements/prestations-remboursees/aides-visuelles.html" }, 
        { t: "Caisse nationale de santé", u: "https://cns.public.lu/fr.html" },
        { t: "Commissariat aux assurances", u: "https://www.caa.lu/fr/accueil" }
      ]
    },
    {
      id: "administration",
      titre: "Comment fonctionne l'administration",
      cat: "Administratif",
      resume: "Petit pays, circuits courts et interlocuteurs accessibles. Mais le courrier et la présence physique restent la règle pour certaines démarches.",
      tags: ["administration", "démarches", "guichet", "délai", "rendez-vous", "courrier", "langue", "commune", "efficacité"],
      corps: [
        "L'administration luxembourgeoise surprend agréablement la plupart des nouveaux arrivants, en particulier ceux venus de grands pays. Le pays est petit, les circuits sont courts, et il n'est pas rare d'obtenir en une visite ce qui demanderait ailleurs plusieurs semaines et trois formulaires.",
        { h: "Ce qui va vite" },
        "Beaucoup de documents sont délivrés immédiatement au guichet : certificat de résidence, attestation d'enregistrement, copies conformes. Les communes fonctionnent largement sur rendez-vous, ce qui évite les files d'attente, et les agents répondent en français, en allemand, souvent en anglais.",
        "Les délais de traitement des dossiers plus lourds restent raisonnables, et surtout, les administrations sont joignables. Un appel ou un courriel obtient généralement une réponse d'une personne identifiable, ce qui change la nature des échanges : en cas de difficulté, il est presque toujours possible de parler à quelqu'un qui connaît le dossier.",
        { h: "Ce qui reste lent, ou papier" },
        "Tout n'est pas dématérialisé pour autant. Certaines démarches ne se traitent que par courrier postal ou en personne, l'enregistrement d'un permis de conduire étranger en étant l'exemple le plus courant. D'autres exigent un certificat obtenu ailleurs, ce qui crée des chaînes de dépendance : sans déclaration à la commune, pas de certificat de résidence, donc pas de chèque-service ni d'inscription scolaire.",
        "Ce sont ces enchaînements, plus que la lenteur des services, qui allongent une installation. D'où l'intérêt de connaître l'ordre des démarches, plutôt que de les entreprendre au fil de l'eau.",
        { h: "Trois réflexes utiles" },
        "Prenez rendez-vous en ligne dès que c'est possible, en particulier en période de rentrée, où les créneaux se remplissent plusieurs semaines à l'avance. Vérifiez la liste des pièces sur le site de votre commune, car elle varie d'une commune à l'autre pour une même démarche. Et gardez une trace écrite de ce qui vous est dit oralement : la qualité de l'accueil ne remplace pas un document daté."
      ],
      aRetenir: [
        "Beaucoup de documents sont délivrés immédiatement au guichet.",
        "Ce sont les enchaînements de démarches qui allongent l'installation, pas les délais.",
        "Prendre rendez-vous tôt, et vérifier la liste des pièces auprès de sa commune."
      ],
      sources: [{ t: "Guichet.lu", u: "https://guichet.public.lu/fr/citoyens.html" }]
    },
    {
      id: "luxtrust",
      titre: "LuxTrust et MyGuichet",
      cat: "Administratif",
      resume: "L'identité numérique qui ouvre les démarches en ligne. Bien moins chère si vous passez par votre banque.",
      tags: ["luxtrust", "myguichet", "certificat", "signature", "en ligne", "token", "identité numérique", "eid"],
      corps: [
        "LuxTrust est l'identité numérique la plus utilisée au Luxembourg. Elle donne accès à MyGuichet.lu, où se traitent la plupart des démarches administratives, et sert également à valider les opérations bancaires en ligne. Elle n'est pas la seule clé : MyGuichet.lu accepte aussi la carte d'identité électronique luxembourgeoise et les moyens d'identification eIDAS d'autres pays européens, et certaines démarches se font sans authentification.",
        { h: "L'obtenir au meilleur prix" },
        "Le chemin le moins coûteux passe par une banque luxembourgeoise, qui la fournit souvent gratuitement à ses clients. Sans compte local, il faut la commander en direct, et elle devient payante. C'est une raison de plus pour ouvrir le compte bancaire tôt : LuxTrust suit naturellement. La carte d'identité luxembourgeoise permet aussi de s'authentifier, à condition d'avoir activé ses certificats au moment de la demande de carte : ce n'est plus possible ensuite, et ils expirent après cinq ans.",
        { h: "Ce qui ne se fait pas en ligne" },
        "Ne présumez pas que tout est dématérialisé. L'enregistrement d'un permis de conduire étranger, par exemple, se traite exclusivement par courrier ou au guichet. À l'inverse, l'intérêt du portail dépasse le simple dépôt de dossier : il permet de suivre l'avancement d'une démarche, ce qu'un envoi postal ne permet pas."
      ],
      aRetenir: [
        "Ouvrir le compte bancaire d'abord, LuxTrust suit et coûte moins cher.",
        "Le portail permet de suivre l'état d'un dossier.",
        "Certaines démarches restent papier, dont le permis de conduire."
      ],
      sources: [{ t: "MyGuichet.lu", u: "https://guichet.public.lu/fr/citoyens/support/aide/myguichet.html" }, { t: "Guichet.lu, s'enregistrer sur MyGuichet.lu (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/support/aide/myguichet/enregistrement.html" }, { t: "Guichet.lu, demander une carte d'identité (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/papiers-identite/carte-identite/demande-carte-identite.html" }]
    },
    {
      id: "recherche_logement",
      titre: "Trouver un logement",
      cat: "Logement",
      resume: "Un marché tendu, où un dossier complet et une garantie déjà disponible font la différence.",
      tags: ["chercher", "logement", "recherche", "annonce", "agence", "visite", "dossier", "commune", "loyer"],
      corps: [
        "Le marché locatif est tendu, en particulier dans la capitale et sa première couronne. Les biens intéressants partent en quelques jours, et le candidat retenu n'est pas toujours celui qui paie le plus : c'est souvent celui dont le dossier est complet et immédiatement exploitable.",
        { h: "Préparer le dossier avant de visiter" },
        "Constituez à l'avance un dossier unique : pièces d'identité, contrat de travail ou promesse d'embauche, trois derniers bulletins de salaire, et coordonnées bancaires. Ajoutez, si vous l'avez déjà, la confirmation que votre banque peut émettre la garantie locative. C'est précisément le point qui bloque les candidats étrangers, et celui qui vous distinguera.",
        { h: "Où chercher" },
        "Les portails d'annonces généralistes concentrent l'essentiel de l'offre, mais une partie du marché circule par les agences, par les groupes d'expatriés et par le bouche-à-oreille des employeurs. Les grandes entreprises et les institutions disposent souvent d'un service ou d'un prestataire d'accompagnement : demandez-le, c'est fréquemment inclus dans le package d'embauche.",
        { h: "Élargir au-delà de la capitale" },
        "Le prix baisse nettement dès que l'on s'éloigne de Luxembourg-ville, mais la variable décisive n'est pas la distance : c'est la desserte. Une commune située à vingt kilomètres sur un axe ferroviaire peut être plus rapide d'accès qu'une commune à dix kilomètres mal reliée. Vérifiez les horaires réels depuis l'arrêt le plus proche, aux heures qui vous concernent, avant de vous décider.",
        "Anticipez enfin l'enchaînement des délais : ouverture du compte bancaire, puis garantie, puis signature, puis état des lieux. Entre la première visite et la remise des clés, comptez rarement moins de trois à quatre semaines."
      ],
      aRetenir: [
        "Dossier complet prêt avant la première visite.",
        "La garantie bancaire est le point bloquant des candidats étrangers.",
        "Juger une commune sur sa desserte, pas sur sa distance."
      ],
      sources: [{ t: "Police grand-ducale, fausses ventes et fausses locations (page lue le 28 décembre 2026)", u: "https://police.public.lu/fr/prevention/arnaques/fausses-ventes.html" }, { t: "Logement.lu, trouver un logement (page lue le 27 décembre 2026)", u: "https://logement.public.lu/fr/locataire/trouver-un-logement.html" }]
    },
    {
      id: "choisir_commune",
      titre: "Choisir sa commune",
      resume: "Le bon critère n'est pas la distance, mais votre mode de déplacement et les trajets que vous ferez tous les jours.",
      cat: "Logement",
      tags: ["commune", "quartier", "choisir", "distance", "bus", "train", "école", "trajet", "voiture", "transports"],
      corps: [
        "Beaucoup de nouveaux arrivants choisissent leur commune sur une carte, en traçant un rayon autour du lieu de travail. C'est le meilleur moyen de se tromper : deux communes situées à la même distance peuvent offrir des quotidiens radicalement différents selon la desserte et selon les trajets réellement effectués chaque jour.",
        { h: "Première question : voiture ou transports ?" },
        "Si vous vous déplacez en voiture, la distance pèse peu et vous pouvez élargir largement la zone de recherche, ce qui fait baisser le loyer de façon significative. Regardez alors le temps de trajet aux heures de pointe, et non le kilométrage : les axes vers la capitale saturent, et vingt kilomètres peuvent prendre quarante-cinq minutes le matin. Vérifiez aussi le stationnement, à la fois au logement et sur le lieu de travail, souvent cher et contingenté.",
        "Si vous comptez sur les transports publics, la logique s'inverse totalement. La gratuité ne sert à rien si aucune ligne ne passe. Ouvrez les horaires réels depuis l'arrêt le plus proche du logement visité, aux heures qui vous concernent, y compris le soir et le week-end. Une commune desservie toutes les dix minutes en semaine peut n'avoir qu'un bus par heure le samedi.",
        { h: "Deuxième question : les trajets contraints" },
        "Le trajet domicile-travail est rarement le plus contraignant pour une famille. Celui qui structure vraiment les journées, c'est l'école, et surtout la garde, parce qu'il a lieu deux fois par jour à heure fixe. Si les enfants sont scolarisés dans un établissement précis, une école européenne ou une section linguistique donnée, cherchez le logement autour de cette école, pas autour du bureau.",
        "Faites le test concrètement, avant de signer : simulez une journée complète, dépose à l'école, trajet vers le travail, retour, récupération à la garde. Si l'enchaînement ne tient pas sur le papier, il ne tiendra pas en pratique.",
        { h: "Les critères qu'on oublie" },
        "Repérez la distance à pied jusqu'à l'arrêt de bus ou à la gare, et pas seulement leur existence : dix minutes de marche sous la pluie deux fois par jour changent l'expérience. Vérifiez la présence d'un parking relais si vous combinez voiture et train. Regardez enfin les commerces de proximité, la crèche communale et le centre de recyclage, ces trois adresses que vous fréquenterez plus que vous ne le pensez.",
        "Un dernier réflexe utile : la commune est aussi votre guichet administratif pour l'enregistrement, le chèque-service et les inscriptions scolaires. Ses horaires d'ouverture et sa réactivité font partie du confort de vie."
      ],
      aRetenir: [
        "En voiture, élargir la zone et regarder le temps aux heures de pointe.",
        "En transports, vérifier les horaires réels depuis l'arrêt le plus proche.",
        "Chercher autour de l'école, pas autour du bureau."
      ],
      sources: [{ t: "mobiliteit.lu, horaires et itinéraires", u: "https://www.mobiliteit.lu/" }]
    },
    {
      id: "frontalier",
      titre: "Habiter en France, en Belgique ou en Allemagne",
      resume: "Près d'un salarié sur deux habite de l'autre côté. Le salaire reste imposé au Luxembourg, mais le télétravail, les soins et l'école suivent le pays de résidence.",
      cat: "Travail",
      tags: ["frontalier", "frontaliers", "frontière", "France", "Belgique", "Allemagne", "Thionville", "Metz", "Arlon", "Trèves", "Trier", "télétravail", "34 jours", "non-résident", "assimilation", "classe d'impôt", "convention fiscale", "double imposition", "taux effectif", "S1", "résidence", "habiter à l'étranger"],
      corps: [
        "Travailler au Luxembourg n'oblige pas à y habiter, et c'est le choix de près d'un salarié sur deux : plus de deux cent mille personnes franchissent la frontière chaque matin, de France surtout, puis de Belgique et d'Allemagne. Le loyer est la première raison, et l'écart est réel. Mais le choix ne se résume pas à un loyer, parce que passer la frontière déplace une partie de votre vie administrative dans le pays de résidence.",
        { h: "Votre salaire reste imposé au Luxembourg" },
        "Les conventions fiscales signées par le Luxembourg avec la France, la Belgique et l'Allemagne posent toutes la même règle : un salaire est imposable là où le travail est exercé. Un frontalier est donc imposé au Luxembourg sur son salaire luxembourgeois, avec la même retenue à la source qu'un résident, et la même fiche de retenue.",
        "Le pays de résidence n'impose pas ce salaire une seconde fois, mais il le prend en compte pour calculer le taux appliqué à vos autres revenus. C'est ce qu'on appelle le taux effectif : si vous avez un revenu locatif ou un salaire de conjoint dans votre pays de résidence, il sera imposé à un taux calculé comme si le salaire luxembourgeois s'y ajoutait. Vous devez donc déclarer ce salaire chez vous, même s'il n'y est pas imposé. Beaucoup de nouveaux frontaliers l'apprennent l'année suivante.",
        { h: "Marié, vous êtes en classe 1 sauf si vous demandez autre chose" },
        "Un couple marié qui habite hors du Luxembourg est rangé d'office en classe 1. Pour la classe 2, il faut demander l'assimilation fiscale aux résidents : elle s'obtient par la déclaration d'impôt, modèle 100, signée des deux conjoints, ou par la démarche en ligne sur MyGuichet. Le crédit d'impôt monoparental, lui aussi, n'est accordé à un non-résident qu'avec cette assimilation.",
        "L'assimilation est ouverte si l'un des deux conjoints remplit une condition : au moins 90 % de ses revenus mondiaux sont imposables au Luxembourg, ou ses revenus nets qui n'y sont pas imposés restent sous 13 000 euros. Pour les résidents de Belgique, il suffit aussi que plus de 50 % des revenus professionnels du ménage soient imposables au Luxembourg. En échange, les revenus étrangers du ménage entrent dans le calcul du taux appliqué au salaire luxembourgeois : ils n'y sont pas imposés, mais ils peuvent le relever.",
        { h: "Le télétravail a deux plafonds, et ce ne sont pas les mêmes" },
        "C'est le point qui surprend le plus, parce que deux règles différentes s'appliquent en même temps à la même journée passée à la maison.",
        "Le premier plafond est fiscal : 34 jours par an, le même pour les résidents de France, de Belgique et d'Allemagne. Tant qu'il n'est pas dépassé, le Luxembourg impose le salaire entier. Au-delà, il n'impose plus la part gagnée hors de son territoire. Le compte ne porte pas que sur le télétravail : un voyage d'affaires ou une formation hors du Luxembourg y entrent aussi, et une journée raccourcie compte pour un jour. C'est la règle du secteur privé ; la fonction publique a la sienne, qui dépend aussi de la nationalité.",
        "Le second plafond est social. Il décide de la caisse à laquelle vous cotisez, et il s'exprime en part du temps de travail, pas en jours. Un accord européen permet de rester affilié au Luxembourg tout en télétravaillant depuis chez soi, à condition de rester sous cette part et d'en faire la demande. La dépasser fait basculer toute votre sécurité sociale vers le pays de résidence : caisse maladie, allocations et retraite changent de pays en même temps.",
        "Retenez surtout que les deux seuils sont indépendants. On peut respecter l'un et dépasser l'autre, et les conséquences n'ont rien à voir. Le plafond social se vérifie auprès du Centre commun de la sécurité sociale : ce guide ne le recopie pas.",
        { h: "Santé, allocations, école : le quotidien suit la résidence" },
        "Vous cotisez à la sécurité sociale luxembourgeoise et vous êtes affilié à la Caisse nationale de santé. Pour vous soigner près de chez vous, vous demandez à la CNS le document S1, ou le formulaire BL1 si vous habitez en Belgique, qui vous inscrit auprès de la caisse de votre pays de résidence. Vous êtes alors couvert des deux côtés de la frontière, ce qui est utile le jour où un enfant est malade un mercredi.",
        "Les allocations familiales sont versées par la Caisse pour l'avenir des enfants, au titre de votre activité au Luxembourg. Si votre pays de résidence verse lui aussi une prestation pour le même enfant, les deux ne s'additionnent pas librement : les règles européennes désignent qui paie en premier, l'autre pays complétant la différence s'il est plus généreux.",
        "L'école relève entièrement du pays de résidence, avec son calendrier, ses langues et ses vacances. Une famille qui hésite entre les deux côtés compare donc deux systèmes scolaires, et pas seulement deux loyers. C'est souvent ce critère, et non le prix, qui tranche.",
        { h: "Ce que la frontière change dans le budget" },
        "Les niveaux de prix ne sont pas les mêmes des quatre côtés, et l'écart ne va pas toujours dans le même sens. Les indices d'Eurostat, publiés dans l'onglet Les communes en passant de l'autre côté de la frontière, montrent que l'alimentation, l'habillement et les télécommunications reviennent moins cher chez les voisins, tandis que l'énergie, les carburants et le tabac le sont au Luxembourg. Un ménage frontalier fait donc rarement tout du même côté.",
        "Le trajet, enfin, se mesure en temps et non en kilomètres. Les axes vers la capitale saturent le matin, et une commune à quarante kilomètres sur une ligne de train directe peut être plus proche, en temps, qu'une commune à vingt kilomètres sur l'autoroute. Les deux autres onglets de la famille Où habiter servent exactement à ce calcul."
      ],
      aRetenir: [
        "Le salaire reste imposé au Luxembourg, mais il se déclare aussi dans le pays de résidence, pour le taux appliqué au reste.",
        "Marié et non-résident : classe 1 d'office, classe 2 seulement en demandant l'assimilation aux résidents.",
        "Deux plafonds de télétravail coexistent, un fiscal de 34 jours par an et un social en part du temps : les conséquences ne sont pas les mêmes.",
        "Le document S1, ou BL1 pour la Belgique, ouvre les soins dans le pays de résidence, tout en restant affilié à la caisse luxembourgeoise.",
        "L'école suit le pays de résidence, les allocations se coordonnent entre les deux."
      ],
      sources: [{ t: "Douanes du Luxembourg, alcool et tabac achetés par un particulier (page lue le 28 décembre 2026)", u: "https://douanes.public.lu/dam-assets/fr/actualites/Dispositions-vente-particuliers-boissons-alcooliques-tabacs-manufactures.pdf" }, { t: "Service-Public.gouv.fr, rapporter du tabac (page lue le 28 décembre 2026)", u: "https://www.service-public.gouv.fr/particuliers/vosdroits/F804" }, 
        { t: "Guichet.lu, travail et emploi", u: "https://guichet.public.lu/fr/citoyens/travail.html" },
        { t: "Administration des contributions directes, conventions fiscales", u: "https://impotsdirects.public.lu/fr/conventions.html" },
        { t: "Administration des contributions directes, questions des non-résidents : classe d'impôt, assimilation, 34 jours (page du 22 décembre 2026, lue le 24 décembre 2026)", u: "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/non-residents.html" },
        { t: "Administration des contributions directes, télétravail", u: "https://impotsdirects.public.lu/fr/az/t/teletravail.html" },
        { t: "Centre commun de la sécurité sociale", u: "https://ccss.public.lu/fr.html" },
        { t: "CNS, frontaliers et formulaires S1 et BL1 (page lue le 26 décembre 2026)", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/frontaliers.html" },
        { t: "Caisse pour l'avenir des enfants, allocations", u: "https://cae.public.lu/fr/allocations.html" }
      ]
    },
    {
      id: "reclamation",
      titre: "Contester une facture ou un service",
      cat: "Quotidien",
      resume: "Écrivez d'abord au professionnel. La médiation, gratuite, vient ensuite, et l'organisme compétent dépend du secteur.",
      verifie: "2026-12-27",
      tags: ["réclamation", "litige", "médiation", "facture", "contester", "remboursement", "ilr", "consommateur", "preuve"],
      corps: [
        "Que le désaccord porte sur une facture de télécoms, une prestation d'énergie ou un service financier, la mécanique est toujours la même, et elle commence par un écrit.",
        { h: "Écrire d'abord, toujours" },
        "Tous les organismes de médiation demandent d'avoir d'abord contacté le professionnel. L'Institut luxembourgeois de régulation et le Commissariat aux assurances exigent une réclamation écrite, restée sans réponse ou suivie d'une réponse insatisfaisante, et un courriel compte comme un écrit pour le premier. Un échange téléphonique ne laisse aucune trace. Écrivez donc systématiquement, même après un appel, ne serait-ce que pour acter par écrit ce qui vous a été dit.",
        { h: "Vers qui se tourner ensuite" },
        "Pour les télécoms, l'électricité, le gaz et les services postaux, la médiation relève de l'Institut luxembourgeois de régulation, et elle est gratuite. Il conseille de laisser environ deux semaines au professionnel pour répondre.",
        "Pour une assurance, le Commissariat aux assurances propose une procédure gratuite si l'assureur n'a pas donné de réponse satisfaisante dans les 90 jours. La demande se fait dans l'année qui suit la réclamation. Pour une banque, l'organisme agréé est la Commission de surveillance du secteur financier.",
        "Pour les autres litiges de consommation, le service national du Médiateur de la consommation est compétent, et il est gratuit. Joignez toujours votre réclamation et l'éventuelle réponse du professionnel."
      ],
      aRetenir: [
        "Un appel téléphonique ne vaut pas réclamation écrite.",
        "Télécoms, électricité, gaz et poste : la médiation de l'ILR est gratuite.",
        "Assurance : le Commissariat aux assurances, après 90 jours sans réponse satisfaisante.",
        "Pour les autres litiges, le Médiateur de la consommation est compétent."
      ],
      sources: [
        { t: "ILR, service de médiation (page lue le 27 décembre 2026)", u: "https://www.ilr.lu/mediation/" },
        { t: "Commissariat aux assurances, résolution extrajudiciaire des litiges (page lue le 27 décembre 2026)", u: "https://www.caa.lu/fr/consommateurs/resolution-extrajudiciaire-des-litiges" },
        { t: "Guichet.lu, liste des organismes de médiation agréés, novembre 2022 (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/dam-assets/catalogue-pdf/reglement-extrajudiciaire/liste-entites-qualifiees/liste-entites-qualifiees-reglement-extraordinaire-litiges-consommation-fr.pdf" },
        { t: "Médiateur de la consommation", u: "https://www.mediateurconsommation.lu/" }
      ]
    },
    {
      id: "emmenagement",
      titre: "Emménager et meubler",
      cat: "Logement",
      resume: "Le logement se remet souvent sans luminaires montés, et les magasins de quatre pays sont à portée de voiture.",
      tags: ["emménagement", "meuble", "luminaire", "lumière", "déménagement", "achat", "frontière", "électroménager"],
      corps: [
        "Deux choses surprennent en emménageant ici, et aucune des deux ne relève du bon sens général : ce que le logement contient à la remise des clés, et le fait que les magasins des quatre pays soient à portée de voiture.",
        { h: "Le logement se loue souvent sans luminaires" },
        "Beaucoup de logements sont remis avec des fils qui pendent au plafond et aucun point lumineux monté. Ce n'est pas un défaut ni un oubli du bailleur, c'est l'usage courant ici, alors que dans plusieurs pays voisins une douille équipée reste en place. Prévoyez les luminaires et leur pose dès le premier jour, sans quoi les premières soirées se passent à la lampe de chantier. Le point est à vérifier à l'état des lieux, pas après.",
        { h: "Acheter de part et d'autre de la frontière" },
        "Les enseignes de mobilier et d'électroménager sont implantées des deux côtés de la frontière, et leurs promotions ne sont pas synchronisées d'un pays à l'autre. Sur un achat conséquent, comparer les prix dans les magasins voisins de Belgique, de France ou d'Allemagne vaut souvent le déplacement, à condition d'intégrer le coût de la livraison transfrontalière, parfois dissuasif."
      ],
      aRetenir: [
        "Comparer les prix des deux côtés de la frontière avant un achat conséquent.",
        "Prévoir les luminaires : ils sont rarement en place à la remise des clés."
      ],
      sources: [{ t: "Guichet.lu, bail à loyer", u: "https://guichet.public.lu/fr/citoyens/logement/location.html" }]
    },
    {
      id: "bail",
      titre: "Signer un bail",
      cat: "Logement",
      resume: "La réforme du 1er août 2024 a plafonné la caution à deux mois et partagé les frais d'agence.",
      tags: ["bail", "location", "caution", "garantie", "loyer", "agence", "préavis", "logement", "état des lieux"],
      corps: [
        "Le cadre juridique s'est nettement amélioré pour les locataires. La réforme du bail à loyer entrée en vigueur le 1er août 2024 a plafonné la garantie locative à deux mois de loyer, contre trois auparavant, et réparti les frais d'agence par moitié entre bailleur et locataire, alors qu'ils pesaient jusque-là entièrement sur le locataire. Sur un loyer de 2 000 euros, l'économie combinée dépasse facilement 3 000 euros à l'entrée dans les lieux.",
        { h: "La garantie bancaire, un piège de calendrier" },
        "La garantie prend le plus souvent la forme d'une garantie bancaire, que seule une banque luxembourgeoise émet en pratique. Un IBAN étranger, même européen, ne suffit généralement pas. Or l'ouverture d'un compte demande elle-même du temps et des justificatifs. Anticipez cette chaîne, sinon vous perdrez le logement au profit d'un candidat mieux préparé.",
        { h: "L'état des lieux décide de votre caution" },
        "Un état des lieux contradictoire, signé des deux parties, est obligatoire à l'entrée dès que le bailleur demande une garantie. C'est lui, comparé à celui de la sortie, qui déterminera la restitution de votre garantie deux ou trois ans plus tard. Photographiez systématiquement chaque pièce, y compris ce qui vous semble anodin, et conservez les relevés de compteurs. Ce quart d'heure d'effort vaut plusieurs milliers d'euros au moment du départ.",
        { h: "Lire les interdictions avant d'acheter des meubles" },
        "Beaucoup de baux interdisent, sans accord écrit du bailleur, les percements et modifications, la sous-location et la présence d'animaux. Vous éviterez d'acheter des meubles à fixer au mur que vous ne pourrez pas installer. Notez que ces clauses interdisent rarement de percer en soi : elles exigent un accord écrit, qu'un courriel suffit souvent à obtenir. En cas de désaccord sur le montant du loyer ou des charges, écrivez d'abord au bailleur : la commission des loyers de la commune peut être saisie un mois plus tard, et au plus tôt six mois après le début du bail. Les autres litiges relèvent du juge de paix jusqu'à 10 000 euros, du tribunal d'arrondissement au-delà."
      ],
      aRetenir: [
        "Caution : deux mois maximum depuis le 1er août 2024.",
        "Frais d'agence partagés par moitié.",
        "Photographier l'état des lieux d'entrée, sans exception."
      ],
      sources: [{ t: "Logement.lu, bail à loyer (page lue le 27 décembre 2026)", u: "https://logement.public.lu/fr/locataire/bail-loyer.html" },
        { t: "Guichet.lu, conclure un contrat de bail (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/conclure-contrat-bail-location.html" },
        { t: "Guichet.lu, état des lieux (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/etat-lieux-bail-loyer.html" },
        { t: "Guichet.lu, litige sur la fixation du loyer (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/regler-litige-fixation-loyer.html" }]
    },
    {
      id: "demenager",
      titre: "Changer de logement",
      cat: "Logement",
      resume: "Quitter son bail sans payer deux loyers, récupérer sa garantie, et déclarer sa nouvelle adresse dans les huit jours.",
      verifie: "2026-12",
      tags: ["déménager", "déménagement", "changer d'appartement", "résilier", "résiliation", "préavis", "bail", "caution", "garantie", "état des lieux de sortie", "nouvelle adresse", "changement d'adresse", "colocation"],
      corps: [
        "Vous vivez déjà ici et vous cherchez plus grand, moins cher ou mieux placé. La difficulté n'est pas la même qu'à l'arrivée : il faut caler la fin d'un bail sur le début d'un autre. Relisez donc votre contrat avant la première visite, c'est lui qui fixe votre calendrier.",
        { h: "Quand et comment donner son congé" },
        "La plupart des baux sont conclus pour une durée déterminée et se reconduisent tout seuls. Le locataire doit respecter le terme écrit au contrat : il annonce son départ avant l'échéance, en respectant le préavis, trois mois en général, davantage si le contrat le prévoit. Sans congé donné à temps, le bail continue. La lettre part en recommandé avec avis de réception.",
        "Pour partir plus tôt, la voie la plus simple est l'accord avec le propriétaire. En pratique, vous lui présentez un remplaçant, et il signe un nouveau bail avec lui. Mettez par écrit la date de sortie, l'état des lieux et la remise des clés, signés des deux côtés. En colocation, celui qui part seul prévient le propriétaire et les autres colocataires trois mois avant, et doit chercher un remplaçant.",
        { h: "Si c'est le propriétaire qui veut récupérer le logement" },
        "Il ne le peut que pour un motif grave et légitime : un besoin personnel, des loyers ou des obligations non respectés, ou de grands travaux. Pour un besoin personnel, le délai est de six mois, et vous avez trois mois après réception de la lettre pour demander une prolongation au juge de paix. La vente du logement, à elle seule, ne met pas fin au bail.",
        { h: "Récupérer sa garantie" },
        "L'état des lieux de sortie n'est pas imposé par la loi, mais il se compare à celui d'entrée : demandez-le, et prenez des photos datées. L'usure normale n'est pas à votre charge. Tant que vous gardez les clés, le loyer court.",
        "La garantie se rend en deux fois. Si l'état des lieux de sortie est conforme et qu'aucun loyer n'est dû, la moitié revient au plus tard un mois après la remise des clés, en mains propres ou par lettre recommandée avec avis de réception. Pour le solde, le propriétaire a un mois après la fin du bail pour demander les décomptes de charges, puis un mois après les avoir reçus. En copropriété, le délai peut courir jusqu'à l'approbation des comptes annuels de l'immeuble. Toute somme retenue doit être justifiée par des pièces. En cas de retard, envoyez une mise en demeure en recommandé avec avis de réception : à partir de là, la somme due augmente de 10 % du loyer mensuel pour chaque mois commencé en retard.",
        { h: "La nouvelle adresse" },
        "Déclarez-vous à la commune de votre nouveau logement dans les huit jours, même si vous restez dans la même commune. Elle se charge de vous radier de l'ancienne. La déclaration se fait au guichet ou sur MyGuichet, avec une pièce d'identité et en général un extrait du bail ou l'accord du propriétaire. Une seule déclaration peut couvrir le couple et les enfants mineurs.",
        "Le jour de la sortie, relevez les compteurs et envoyez l'index à votre fournisseur. Prévenez ensuite l'assurance habitation, la banque, l'employeur et l'opérateur internet."
      ],
      aRetenir: [
        "Lire l'échéance et le préavis du bail avant de visiter.",
        "Congé en recommandé avec avis de réception, trois mois avant en général.",
        "La moitié de la garantie rendue un mois après les clés, si tout est en ordre.",
        "Nouvelle adresse déclarée à la commune dans les huit jours."
      ],
      sources: [{ t: "SNCA, changer l'adresse de la carte grise (page lue le 28 décembre 2026)", u: "https://snca.public.lu/fr/vehicules/certificat-immatriculation/changement-adresse.html" }, { t: "Guichet.lu, résilier ou céder un bail (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/resiliation-bail.html" }, { t: "Ministère du Logement, loi du 21 septembre 2006 sur le bail à usage d'habitation, texte à jour (page lue le 27 décembre 2026)", u: "https://logement.public.lu/dam-assets/documents/legislation/lois/bl-loi-modifiee-du-21-09-2006.pdf" }, { t: "Guichet.lu, état des lieux (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/etat-lieux-bail-loyer.html" }, { t: "Guichet.lu, conclure un contrat de bail, partie « Garantie locative » (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/logement/location/contrat-litige/conclure-contrat-bail-location.html" }, { t: "Guichet.lu, déclarer un déménagement à la commune (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/changement-adresse/depart-arrivee-commune.html" }]
    },
    {
      id: "lire_adresse",
      titre: "Lire une adresse avant de signer",
      cat: "Logement",
      resume: "Crues, pluies fortes, bruit, projets de construction, patrimoine, parcelle : l'État publie ces cartes, et elles se lisent en quelques minutes avant de louer ou d'acheter.",
      verifie: "2026-12",
      tags: ["adresse", "avant de signer", "inondation", "zone inondable", "crue", "fortes pluies", "ruissellement", "bruit", "carte du bruit", "lden", "décibels", "rue calme", "pap", "plan d'aménagement particulier", "chantier", "patrimoine", "monument protégé", "cadastre", "parcelle", "géoportail", "risques"],
      corps: [
        "Une visite dure vingt minutes, un bail ou un prêt beaucoup plus longtemps. Ce que l'adresse subit ne se voit pas toujours ce jour-là : la rivière est basse, il ne pleut pas, la route est calme à quinze heures. L'État publie des cartes qui le disent, chacune sur sa page et sous un nom technique. Cette fiche les prend dans l'ordre, dit où les lire, et ce qu'elles ne disent pas.",
        { h: "L'eau : trois crues, et les pluies fortes" },
        "L'Administration de la gestion de l'eau cartographie trois scénarios de crue. La crue décennale a une chance sur dix de se produire chaque année. La crue centennale a une chance sur cent chaque année, soit environ une sur quatre en trente ans de prêt. La crue extrême est le scénario le plus large que l'administration cartographie. Une adresse peut être hors de la première zone et dans la troisième : les trois se lisent.",
        "Une quatrième carte ne suit pas les cours d'eau : celle des fortes pluies, c'est-à-dire le ruissellement d'un orage, loin de toute rivière, comme dans la vallée de l'Ernz en 2016 et au Mullerthal en 2018. C'est elle qui renseigne sur une adresse éloignée de l'eau.",
        { h: "Le bruit : ce que la carte mesure" },
        "Les cartes stratégiques du bruit sont établies par l'Administration de l'environnement, dans le cadre de la directive européenne 2002/49/CE. Celles que ce site affiche portent sur les grandes routes, de plus de trois millions de véhicules par an, sur toutes les routes de l'agglomération cartographiée, sur les grandes voies ferrées, de plus de trente mille trains par an, et sur l'aéroport, dont les couloirs d'approche survolent des quartiers que la distance ne laisse pas deviner. Leur millésime est 2021.",
        "L'indicateur s'appelle Lden, pour jour, soirée et nuit. C'est un niveau moyen sur l'année, où le bruit du soir et celui de la nuit comptent plus lourd que celui du jour : cinq décibels de pénalité le soir, dix la nuit. Les cartes commencent à 55 décibels.",
        { h: "La vie de la rue" },
        "Nous n'avons pas trouvé de carte officielle qui dise si une rue est animée ou calme. L'outil Comparer des logements compte ce qui se trouve autour de l'adresse, commerces, écoles, arrêts de bus, d'après OpenStreetMap. Le reste se vérifie sur place : revenir un soir de semaine et un samedi, à l'heure où l'on dort et à l'heure où l'on part travailler.",
        { h: "Ce qui va se construire, ce qui est protégé" },
        "Les plans d'aménagement particulier approuvés, les PAP, dessinent les périmètres où un quartier va se construire : des chantiers, puis des voisins. Un terrain libre en face du logement se regarde donc sur cette carte avant de compter sur la vue.",
        "La carte des sites et monuments protégés compte surtout pour qui achète : un immeuble protégé ne se transforme pas librement, et mieux vaut le savoir avant d'acheter pour rénover.",
        { h: "La parcelle" },
        "Le plan cadastral, tenu par l'Administration du cadastre et de la topographie, dessine les limites de chaque parcelle. Sur le géoportail national, une parcelle se cherche par l'adresse ou par son numéro, et un clic sur la carte en donne les attributs. C'est là que l'on compare ce qui a été montré pendant la visite, un jardin, un accès, un emplacement, avec les limites dessinées.",
        { h: "Où lire ces cartes" },
        "Dans ce site, l'outil Comparer des logements pose les cartes de l'eau, du bruit, des PAP, du patrimoine et des parcelles sur vos adresses. Elles s'allument une à une, un clic sur la carte dit si le point est dans la zone, et un bouton lit l'eau et le bruit à toutes les adresses enregistrées. Trois réponses sont possibles, jamais deux : dans la zone, hors zone, pas lu. Un service qui n'a pas répondu ne veut pas dire hors zone. Sur la parcelle, un clic donne le numéro et la surface que le cadastre publie : ce n'est pas une mesure de géomètre, et l'acte notarié fait foi.",
        "Les mêmes cartes sont publiées par l'État sur map.geoportail.lu, et chaque jeu de données a sa page sur data.public.lu, avec sa description et ses fichiers. Les liens figurent sous cette fiche, et la page Données publiques du site les rassemble tous. Avant un engagement, c'est la page officielle qui fait foi.",
        { h: "Ce que ces cartes ne disent pas" },
        "Une carte n'est pas une expertise du bâtiment. Elle dit que le terrain est dans une zone, pas que la cave a déjà été inondée, ni ce que valent les murs. Elle se complète par des questions au vendeur ou au bailleur, et par l'examen du logement lui-même.",
        "Sous 55 décibels, la carte du bruit est vide, et vide ne veut pas dire silencieux. Hors de l'agglomération cartographiée, elle ne mesure que les grandes routes, les grandes voies ferrées et l'aéroport : la route secondaire d'un village n'y figure pas. Et nulle part elle ne compte une rue de cafés ou une livraison matinale.",
        "Ce site n'affiche pas de carte de nuit. Le Lden mêle la journée, la soirée et la nuit en un seul chiffre : il ne dit pas à quelle heure le bruit tombe. La page des cartes stratégiques du bruit, sur data.public.lu, donne les fichiers à télécharger, carte de nuit comprise.",
        "Ce qui vient d'OpenStreetMap est saisi par des bénévoles : un commerce fermé peut y rester, un nouveau peut y manquer. Enfin, la lecture se fait au point exact où le géocodage a placé l'adresse, et au centre du quartier si vous n'avez donné qu'un quartier : en bord de zone, la couleur sur la carte en dit plus que la réponse."
      ],
      aRetenir: [
        "Lire les trois cartes de crue et celle des fortes pluies : une adresse peut être hors de l'une et dans l'autre.",
        "La carte du bruit commence à 55 décibels et, hors de l'agglomération, ne mesure que les grandes routes, le rail et l'aéroport : vide ne veut pas dire silencieux.",
        "Une carte situe le terrain, elle n'examine pas le bâtiment. La page officielle fait foi, et la rue se vérifie sur place, à plusieurs heures."
      ],
      sources: [
        { t: "Géoportail national, la carte officielle", u: "https://map.geoportail.lu" },
        { t: "Administration de la gestion de l'eau, zones inondables, crue décennale", u: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-10-year-flood-3/" },
        { t: "Administration de la gestion de l'eau, zones inondables, crue centennale", u: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-100-year-flood-3/" },
        { t: "Administration de la gestion de l'eau, zones inondables, crue extrême", u: "https://data.public.lu/fr/datasets/inspire-annex-iii-theme-natural-risk-zones-flood-hazard-maps-extreme-3/" },
        { t: "Administration de la gestion de l'eau, carte des dangers liés aux fortes pluies", u: "https://data.public.lu/fr/datasets/flashflood-hazard-map/" },
        { t: "Administration de l'environnement, cartes stratégiques du bruit", u: "https://data.public.lu/fr/datasets/environmental-noise-strategic-noise-maps/" },
        { t: "Directive 2002/49/CE relative à l'évaluation et à la gestion du bruit dans l'environnement", u: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32002L0049" },
        { t: "Géoportail, trouver une parcelle cadastrale", u: "https://www.geoportail.lu/fr/questions/trouver-une-parcelle-cadastrale/" }
      ]
    },
    {
      id: "assurance_habitation",
      titre: "Assurer son logement",
      cat: "Logement",
      resume: "Exigée avant la remise des clés, et à comparer sur les garanties plutôt que sur la prime.",
      tags: ["assurance", "habitation", "responsabilité civile", "dégât des eaux", "incendie", "franchise", "conditions générales", "locataire"],
      corps: [
        "L'attestation d'assurance est demandée avant la remise des clés, aussi bien par un bailleur que par une banque en cas d'achat. Ce n'est donc pas une formalité que l'on traite après l'emménagement : elle fait partie du dossier de signature, au même titre que la garantie locative.",
        { h: "Ce que couvre réellement un contrat" },
        "Le socle habituel réunit l'incendie, les dégâts des eaux, le vol, le bris de glace et la responsabilité civile, cette dernière couvrant les dommages causés à des tiers, y compris par les enfants. Les écarts entre contrats se logent rarement dans ce socle : ils se trouvent dans les plafonds d'indemnisation, les franchises, et les exclusions.",
        { h: "Les quatre points à comparer" },
        "Regardez d'abord la franchise, c'est-à-dire ce qui reste à votre charge à chaque sinistre. Regardez ensuite si les biens sont indemnisés en valeur à neuf ou après vétusté, ce qui change tout sur du mobilier récent. Vérifiez le plafond applicable aux objets de valeur, souvent bien plus bas que le plafond général. Vérifiez enfin les exclusions liées à l'absence prolongée du logement, fréquentes et rarement lues.",
        { h: "Les documents à réclamer avant de signer" },
        "Trois documents décrivent réellement le contrat, et le devis commercial n'en fait pas partie. Le premier est le document d'information standardisé sur le produit d'assurance, deux pages au format normé dans toute l'Union, qui résume garanties, exclusions et obligations. Il facilite la comparaison entre assureurs, mais il ne remplace rien : il est volontairement succinct.",
        "Les deux autres sont contractuels. Les conditions générales décrivent l'étendue des garanties, les franchises et les exclusions applicables à tous les assurés. Les conditions particulières précisent ce qui vous concerne, montants assurés et options retenues, et elles priment sur les conditions générales en cas de divergence. Demandez les trois, et lisez en priorité les exclusions : c'est la partie qui décide de ce qui sera refusé le jour du sinistre.",
        { h: "En cas d'achat" },
        "Le prêteur exigera en plus une assurance solde restant dû, qui rembourse le crédit en cas de décès. Elle n'est pas obligatoirement souscrite auprès de la banque prêteuse : mettre plusieurs assureurs en concurrence sur ce seul poste représente souvent plusieurs milliers d'euros sur la durée du prêt.",
        { h: "Résilier" },
        "La loi vous permet de résilier le contrat chaque année, avec un préavis de trente jours avant l'échéance de la prime. Envoyez une lettre recommandée, ou remettez la lettre contre récépissé."
      ],
      aRetenir: [
        "L'attestation est demandée avant la remise des clés.",
        "Comparer franchises, valeur à neuf, plafonds et exclusions.",
        "Exiger les conditions générales, pas seulement le devis."
      ],
      sources: [{ t: "Guichet.lu, porter plainte en ligne (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/justice/e-commissariat-police/plaintes/deposer-plainte.html" }, { t: "Commissariat aux assurances", u: "https://www.caa.lu/fr/accueil" }, { t: "Loi modifiée du 27 juillet 1997 sur le contrat d'assurance, articles 38 et 39 (texte lu le 27 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Loi_ContratAssurance_1997-07-27_coord_2025-11-25.pdf" }]
    },
    {
      id: "achat",
      titre: "Acheter un logement",
      cat: "Logement",
      resume: "Quotités de financement encadrées, et une TVA à 3 % qui n'est ni automatique ni illimitée.",
      tags: ["achat", "acheter", "prêt", "hypothèque", "quotité", "tva", "notaire", "immobilier", "primo-accédant"],
      corps: [
        "Le financement immobilier est encadré par des quotités maximales, fixées par la CSSF sur recommandation du Comité du risque systémique. Un primo-accédant peut financer jusqu'à 100 % de la valeur du bien pour sa résidence principale, contre 90 % pour un acquéreur déjà propriétaire de la sienne, que la banque peut porter à 100 % sous certaines conditions, et 80 % seulement pour un investissement locatif. Ces pourcentages portent sur la valeur du bien : les frais d'acte restent, dans tous les cas, à financer sur fonds propres.",
        { h: "La TVA à 3 % : conditionnelle et plafonnée" },
        "Le taux super-réduit de 3 %, au lieu de 17 %, est l'un des avantages les plus commentés du marché luxembourgeois. Il est aussi le plus mal compris. Il suppose d'abord une affectation à l'habitation principale pendant au moins deux ans, et l'accord préalable de l'Administration de l'enregistrement, d'où la mention « sous réserve d'acceptation » qui figure sur les annonces.",
        "Surtout, l'avantage est plafonné à 50 000 euros par logement. Comme l'écart entre 17 % et 3 % représente quatorze points, ce plafond couvre environ 357 000 euros de base hors taxe. Au-delà, la part restante repasse à 17 %. Sur un bien neuf à prix élevé, une fraction du prix supporte donc le taux plein, ce qui peut représenter plusieurs dizaines de milliers d'euros.",
        "La question à poser au promoteur est donc précise : le prix affiché intègre-t-il déjà cette part à 17 %, ou suppose-t-il 3 % sur la totalité ? Certaines annonces mentionnent honnêtement « TVA à 3 % et 17 % comprises », d'autres non. Un crédit d'impôt sur les droits d'enregistrement, connu sous le nom de Bëllegen Akt, existe par ailleurs pour l'acquisition d'une habitation principale. Il est de 45 000 euros par personne pour les actes signés depuis le 16 juillet 2026, par une loi du 18 décembre 2026, et de 40 000 euros pour les actes signés avant. Si votre acte est postérieur au 16 juillet et a été compté à 40 000 euros, la différence se demande à l'Administration de l'enregistrement, avec le formulaire publié sur Guichet.lu."
      ],
      aRetenir: [
        "Primo-accédant : jusqu'à 100 % de la valeur du bien, hors frais.",
        "Investissement locatif : 80 % maximum, donc 20 % d'apport.",
        "TVA à 3 % plafonnée à 50 000 euros d'avantage, puis 17 %."
      ],
      sources: [{ t: "Guichet.lu, vente d'un bien immobilier (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/fiscalite/immobilier/impots-taxes-plus-value/declaration-vente.html" }, { t: "Guichet.lu, impôt foncier (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/fiscalite/immobilier/impots-taxes-plus-value/impot-foncier.html" }, 
        { t: "Guichet.lu, TVA logement", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-indirectes/remboursement-tva-taux-reduit.html" },
        { t: "Comité du risque systémique, quotités (page lue le 27 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2020/11-novembre/18-comite-risque-cssf.html" }, { t: "Legilux, loi du 18 décembre 2026, Bëllegen Akt (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a676/jo" }, { t: "Guichet.lu, crédit d'impôt sur les actes notariés (page lue le 24 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-indirectes/credit-impot-actes-notaries.html" }, { t: "Gouvernement luxembourgeois, Bëllegen Akt porté à 45 000 euros, 17 décembre 2026 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/17-roth-bellegen-akt.html" }, { t: "Chambre des députés, séance du 17 décembre 2026, Bëllegen Akt (page lue le 24 décembre 2026)", u: "https://www.chd.lu/fr/seance-publique-17-decembre-2026-Bellegen-Akt" }
      ]
    },
    {
      id: "logement_abordable",
      titre: "Logement abordable et à coût modéré",
      cat: "Logement",
      resume: "Un prix sous le marché, en échange de plafonds de revenus et d'une revente encadrée.",
      tags: ["abordable", "coût modéré", "éligibilité", "plafond", "certificat", "social", "aide", "logabo"],
      corps: [
        "Des promoteurs publics commercialisent des logements à un prix inférieur au marché. L'accès suppose un certificat d'éligibilité délivré par le Guichet unique des aides au logement, valable pour l'année de son émission et au moins six mois. Deux conditions doivent être réunies simultanément, et la première élimine plus de candidats que la seconde.",
        { h: "Ne posséder aucun autre logement" },
        "Ni vous, ni aucune personne vivant sous votre toit, ne devez être propriétaire, usufruitier, emphytéote ou titulaire d'un droit d'habitation portant sur plus d'un tiers indivis d'un autre logement, au Luxembourg comme à l'étranger, au plus tard neuf mois après la remise des clés. C'est ce que dit la loi ; le site du ministère écrit « après la signature de l'acte notarié ». Dans le doute, comptez depuis l'acte, la date la plus proche. Un appartement conservé dans le pays d'origine, même loué, suffit à disqualifier tout le ménage.",
        { h: "Rester sous le plafond de revenus" },
        "Le revenu retenu est celui de l'ensemble de la communauté domestique, c'est-à-dire de toutes les personnes vivant dans le logement. Seuls les revenus des enfants à charge en sont exclus. Le Guichet unique des aides au logement fait le calcul : joignez tous les revenus, y compris ceux de l'étranger, et laissez-le trier.",
        "Les plafonds du tableau sont ceux de 2026. Aucun plafond propre à 2027 n'avait été trouvé au 24 décembre 2026 : vérifiez-les auprès du Guichet unique des aides au logement avant de déposer une demande.",
        "Une conséquence contre-intuitive mérite d'être signalée : héberger un parent âgé n'élève pas le plafond, qui ne progresse qu'avec les enfants à charge, mais ajoute ses revenus au calcul et importe son éventuel patrimoine immobilier dans la condition de non-propriété.",
        { h: "Une revente à prix encadré" },
        "Ces logements sont vendus avec un bail emphytéotique de 99 ans, pendant lequel le promoteur public garde un droit de rachat, inscrit dans l'acte notarié. Le prix de rachat part du prix que vous avez payé, moins les primes et avantages reçus. Il augmente avec l'indice du coût de la construction, puis diminue de l'usure et des dégâts éventuels. Autrement dit, il n'y a pas de plus-value de marché à espérer : c'est un logement pour habiter, pas un placement."
      ],
      tableaux: [{
        titre: "Plafonds de revenu annuel net du ménage",
        colonnes: ["Composition du ménage", "Vente abordable", "Vente à coût modéré"],
        lignes: [
          ["1 adulte sans enfant à charge", "61 422,07 €", "72 339,21 €"],
          ["Ménage sans enfant à charge", "92 137,91 €", "108 518,41 €"],
          ["Avec 1 enfant à charge", "116 708,66 €", "137 448,34 €"],
          ["Avec 2 enfants à charge", "141 279,41 €", "166 387,86 €"],
          ["Avec 3 enfants à charge", "165 850,16 €", "195 327,38 €"],
          ["Par enfant supplémentaire", "+ 18 425,66 €", "+ 21 699,84 €"]
        ]
      }],
      aRetenir: [
        "Un bien possédé à l'étranger disqualifie tout le ménage.",
        "Le plafond ne progresse qu'avec les enfants à charge.",
        "Revente à prix encadré : pour habiter, pas pour investir."
      ],
      sources: [{ t: "Logement.lu, certificat d'éligibilité (page lue le 28 décembre 2026)", u: "https://logement.public.lu/fr/proprietaire/obtenir-aide-achat-construction/certificat-eligibilite-logabo.html" }, { t: "Legilux, loi du 7 août 2023 sur le logement abordable, articles 7 à 10 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2023/08/07/a611/consolide/20261002" }]
    },
    {
      id: "impots_classes",
      titre: "Classes d'impôt",
      cat: "Impots",
      resume: "Trois classes seulement, 1, 1a et 2 : pas de classe 1b. À revenu égal, l'écart entre classe 1 et classe 2 dépasse souvent mille euros par mois.",
      tags: ["impôt", "classe", "1a", "barème", "splitting", "marié", "célibataire", "fiche de retenue", "imposition"],
      corps: [
        "Trois classes d'imposition coexistent, et trois seulement : il n'existe pas de classe 1b, ni de sous-classes du type 1a/1 ou 2/2, qui ont disparu en 2008. Votre classe pèse davantage sur votre net que bien des négociations salariales.",
        "La classe 2 s'applique aux époux et partenaires imposés collectivement, avec un mécanisme de splitting qui allège fortement l'impôt. Elle s'applique aussi, pendant une période transitoire de trois ans, aux personnes dont le mariage a été dissous par décès, par divorce ou par séparation.",
        "La classe 1a regroupe trois situations, à condition de ne pas relever de la classe 2 : les personnes veuves, les personnes qui bénéficient d'une modération d'impôt pour enfants, et les personnes ayant terminé leur soixante-quatrième année au début de l'année d'imposition. Elle applique un barème intermédiaire, dont l'avantage se réduit à mesure que le revenu augmente. Attention au deuxième cas : il ne se limite pas aux parents isolés, il vise toute personne qui bénéficie de la modération pour un enfant de son ménage.",
        "La classe 1 est la catégorie résiduelle : elle comprend les personnes qui n'appartiennent ni à la classe 1a, ni à la classe 2. C'est la classe de la plupart des célibataires sans enfant, et celle d'un couple dont le conjoint réside encore à l'étranger.",
        { h: "Quand les deux conjoints travaillent" },
        "C'est le cas le plus fréquent, et le plus mal compris. Un ménage imposé collectivement ne reçoit qu'une seule fiche de retenue principale, portée par usage par la rémunération la plus élevée et la plus stable. Le second salaire relève d'une fiche additionnelle, sur laquelle l'administration inscrit un taux fixe : 15 % en classe 2, 21 % en classe 1a, 33 % en classe 1.",
        "Point essentiel : ce taux ne dépend que de la classe d'impôt, jamais du revenu réel du ménage. Votre employeur ne connaît donc pas le salaire de votre conjoint, et ne peut pas le déduire du taux qui lui est communiqué. Il applique simplement ce que l'administration lui transmet, désormais par voie électronique.",
        "Conséquence directe : ce taux forfaitaire sous-prélève souvent, parfois de plusieurs milliers d'euros par an. L'écart apparaît à la déclaration commune, qui recalcule l'impôt réellement dû sur le revenu cumulé.",
        { h: "Ne pas tout laisser à la régularisation" },
        "Deux mécanismes évitent d'attendre la déclaration. Si le prélèvement est trop élevé, vous pouvez demander un taux réduit : la demande se fait par écrit, en joignant les fiches de salaire des trois derniers mois des deux conjoints. Si au contraire il est insuffisant, sachez qu'un taux plus élevé ne peut pas être inscrit sur une fiche additionnelle : le complément prend alors la forme d'avances trimestrielles fixées par l'administration.",
        "Autrement dit, la première année se solde généralement en une fois, puis le système se lisse par des avances. Anticipez ce solde initial, c'est la mauvaise surprise la plus courante des ménages à deux revenus.",
        { h: "Le cas fréquent du conjoint non résident" },
        "Un couple dont l'un des membres réside encore à l'étranger relève par défaut de la classe 1, nettement moins favorable. L'imposition collective peut être demandée ensemble, à condition que l'époux résident gagne au Luxembourg au moins 90 % des revenus professionnels du ménage pendant l'année. Elle mérite d'être étudiée chiffres en main : selon les revenus respectifs, elle peut représenter plusieurs milliers d'euros par an, dans un sens comme dans l'autre.",
        { h: "Deux mécanismes qui surprennent" },
        "À l'impôt calculé s'ajoute une contribution au fonds pour l'emploi de 7 %, portée à 9 % au-delà de 150 000 euros de revenu imposable en classe 1 et 1a, ou 300 000 euros en classe 2. Par ailleurs, les revenus étrangers exonérés au Luxembourg sont malgré tout retenus pour déterminer le taux appliqué aux revenus luxembourgeois : c'est le taux moyen mondial, qui explique souvent l'écart entre la simulation et la première déclaration.",
        "Vérifiez enfin que votre fiche de retenue d'impôt existe bien. Elle est émise d'office, sous une trentaine de jours ouvrables, et transmise à l'employeur par voie électronique : si rien n'arrive, contactez le bureau RTS. Sans fiche, l'employeur retient l'impôt selon la classe 1, sans descendre sous 33 %, et la régularisation vient plus tard.",
        { h: "Le barème de 2027, puis la classe unique en 2028" },
        "Jusqu'au 31 décembre 2026, le barème est celui en vigueur depuis 2025. À partir du 1er janvier 2027, la loi budgétaire du 18 décembre 2026 relève les tranches de revenu d'environ 2,5 %, sans changer les taux : en classe 1, la part non imposée passe de 13 230 à 13 565 euros par an. À salaire égal, l'impôt baisse donc un peu. Le simulateur de ce site connaît les deux barèmes et applique celui de l'année choisie.",
        "Les trois classes restent en place pendant toute l'année 2027. Une loi du 18 novembre 2026 les remplace par une classe unique à partir du 1er janvier 2028. Les couples mariés avant cette date pourront garder le tarif de la classe 2 pendant vingt-cinq ans, ou choisir l'imposition individuelle, de façon définitive."
      ],
      aRetenir: [
        "La classe 2 change tout à haut revenu.",
        "Pas de fiche de retenue après trente jours ouvrables : contacter le bureau RTS.",
        "Les revenus étrangers exonérés influencent quand même le taux."
      ],
      sources: [{ t: "Guichet.lu, fiche de retenue d'impôt (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/fiche-retenue-impot/demander-modifier-fiche-impot.html" }, { t: "Administration des contributions directes, barèmes", u: "https://impotsdirects.public.lu/fr/baremes.html" },
        { t: "ACD, classes d'impôt des contribuables résidents (page lue le 26 décembre 2026)", u: "https://impotsdirects.public.lu/fr/az/c/class_resid.html" },
        { t: "Legilux, loi du 18 décembre 2026, budget 2027 (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a673/jo" },
        { t: "Chambre des députés, projet de loi 8800, tarif 2027 (page lue le 24 décembre 2026)", u: "https://wdocs-pub.chd.lu/docs/Dossier_Projet_de_loi8800/20261007_Depot.pdf" },
        { t: "Legilux, loi du 18 novembre 2026, classe d'impôt unique (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a568/jo" },
        { t: "Gouvernement luxembourgeois, classe d'impôt unique à partir de 2028 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/10-octobre/28-roth-classe-impot.html" }]
    },
    {
      id: "deductions",
      titre: "Ce qui réduit votre impôt",
      cat: "Impots",
      resume: "Au-delà de la classe, plusieurs postes viennent en déduction : trajets, prévoyance, épargne-logement, garde d'enfants.",
      tags: ["déduction", "dépenses spéciales", "frais de déplacement", "épargne-logement", "prévoyance", "assurance", "impôt", "déclaration"],
      corps: [
        "Le net perçu chaque mois ne dit pas tout : une part de l'impôt se régularise à la déclaration, et plusieurs postes viennent en déduction. Les connaître change le résultat de plusieurs milliers d'euros pour un ménage.",
        { h: "Les forfaits appliqués d'office" },
        "Un forfait de frais d'obtention et un forfait de dépenses spéciales sont retenus automatiquement, sans justificatif. Ils constituent un plancher : si vos dépenses réelles les dépassent, vous avez intérêt à les déclarer au réel.",
        { h: "Les principaux postes déductibles" },
        "Les frais de déplacement entre domicile et lieu de travail sont déductibles selon un barème forfaitaire fondé sur la distance, ce qui concerne particulièrement ceux qui résident loin de leur employeur. Les intérêts d'un prêt pour l'habitation principale font l'objet d'un régime propre, détaillé dans une fiche dédiée.",
        "Viennent ensuite les cotisations de prévoyance vieillesse individuelle, les primes d'assurance vie et de responsabilité civile, les cotisations d'épargne-logement, et, pour les ménages avec enfants, les frais de garde. Chacun de ces postes obéit à son propre plafond, qui dépend parfois de la composition du foyer.",
        { h: "Les rentes versées" },
        "Une pension alimentaire versée à un ex-conjoint peut être déduite sous conditions, y compris lorsque le bénéficiaire réside à l'étranger. C'est un poste fréquemment oublié par les nouveaux arrivants, et souvent significatif.",
        "Les montants et plafonds de ces dispositifs évoluent régulièrement. Le simulateur de ce guide se concentre volontairement sur la retenue à la source, qui dépend de la classe et du barème ; pour l'optimisation de la déclaration, appuyez-vous sur les fiches officielles de l'administration, ou faites-vous accompagner la première année."
      ],
      aRetenir: [
        "Les forfaits sont un plancher, pas un plafond.",
        "Déplacements, prévoyance, épargne-logement et garde d'enfants sont déductibles.",
        "Se faire accompagner pour la première déclaration."
      ],
      sources: [{ t: "ACD, index des matières", u: "https://impotsdirects.public.lu/fr/az.html" }]
    },
    {
      id: "conseil_fiscal",
      titre: "Conseil fiscal : les leviers de la première année",
      cat: "Impots",
      resume: "Vérifier la classe d'impôt et la faire corriger, puis activer les déductions qui rapportent : 111bis relevé à 4 500 € en 2026, épargne-logement.",
      tags: ["conseil fiscal", "111bis", "prévoyance-vieillesse", "épargne-logement", "classe", "fiche de retenue", "rectification", "correction", "164 R", "bureau RTS", "optimisation", "déduction"],
      corps: [
        "La première année, quelques décisions simples pèsent plus sur l'impôt final que tout le reste. Cette fiche regroupe les leviers concrets, dans l'ordre où ils se présentent.",
        { h: "D'abord, vérifier la classe d'impôt, et la faire corriger si elle est fausse" },
        "La retenue mensuelle repose sur la fiche de retenue d'impôt. Pour un salarié qui commence à travailler au Luxembourg, elle est émise automatiquement par l'administration après l'affiliation au Centre commun de la sécurité sociale, faite par l'employeur, sous une trentaine de jours ouvrables : il n'y a pas de démarche à faire pour l'obtenir. La démarche, c'est de la vérifier. Pour un nouvel arrivant, la situation familiale est parfois mal reprise et la classe attribuée est alors erronée, ce qui arrive plus souvent qu'on ne le croit. Ni vous ni votre employeur n'avez le droit de corriger la fiche vous-mêmes.",
        "La modification se demande sans tarder au bureau RTS compétent pour votre commune, de préférence avec le formulaire 164 R. Tant que la fiche n'est pas corrigée, la retenue se fait sur la mauvaise classe ; l'écart se régularise ensuite, mais autant ne pas avancer cet argent des mois durant.",
        { h: "Le contrat de prévoyance-vieillesse, dit 111bis" },
        "Les primes versées à un contrat de prévoyance-vieillesse se déduisent jusqu'à 4 500 euros par an et par contribuable depuis le 1er janvier 2026, contre 3 200 euros auparavant. Le plafond vaut quel que soit l'âge, et chaque conjoint qui souscrit son propre contrat a le sien. En contrepartie, c'est une épargne longue : contrat d'au moins dix ans, épargne remboursable au plus tôt à 60 ans et au plus tard à 75 ans, en capital, en rente viagère ou en mixte. Le remboursement anticipé est exclu, sauf maladie grave ou invalidité.",
        { h: "L'épargne-logement" },
        "Les cotisations à un contrat d'épargne-logement se déduisent jusqu'à 1 344 euros par an et par personne du ménage lorsque le souscripteur a entre 18 et 40 ans au début de l'année, 672 euros au-delà. Le plafond se majore pour le conjoint imposé collectivement et pour chaque enfant donnant droit à une modération d'impôt : pour une famille, cela se multiplie vite. L'épargne doit financer l'habitation personnelle ; utilisée à autre chose avant dix ans, la déduction est reprise par imposition rectificative.",
        "La condition d'âge ci-dessus vaut pour les cotisations versées jusqu'au 31 décembre 2026. À partir de l'année d'imposition 2027, une loi du 18 novembre 2026 la supprime : le plafond est de 1 344 euros quel que soit l'âge.",
        { h: "Les autres leviers, déjà détaillés dans le guide" },
        "Les frais réels au-delà des forfaits, les primes d'assurance et les frais de garde sont détaillés dans la fiche « Ce qui réduit votre impôt ». Les intérêts d'un prêt pour l'habitation principale ont leur fiche propre, et le régime des impatriés la sienne. Pour un couple dont l'un travaille hors du Luxembourg, le choix d'imposition en classe 2 mérite un calcul, voir la fiche sur les classes d'impôt.",
        "Les plafonds cités ici sont ceux publiés par l'Administration des contributions directes et par Guichet.lu à la date de vérification de ce guide. Ils évoluent : avant de signer un contrat pour raison fiscale, la page officielle fait foi."
      ],
      aRetenir: [
        "Classe erronée : demander la correction au bureau RTS, formulaire 164 R, sans tarder.",
        "111bis : jusqu'à 4 500 € par an et par contribuable depuis 2026, épargne bloquée jusqu'à 60 ans au plus tôt.",
        "Épargne-logement : 1 344 € par personne jusqu'à 40 ans, 672 € ensuite, plafond multiplié par la taille du ménage. À partir de 2027, 1 344 € à tout âge."
      ],
      sources: [
        { t: "Guichet.lu, faire modifier la fiche de retenue d'impôt", u: "https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/fiche-retenue-impot/demander-modifier-fiche-impot.html" },
        { t: "ACD, prévoyance-vieillesse, plafond de 4 500 euros (page lue le 26 décembre 2026)", u: "https://impotsdirects.public.lu/fr/az/p/prevoyance_vieillesse.html" },
        { t: "Guichet.lu, contrat de prévoyance-vieillesse", u: "https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/depenses-deductibles/contrat-prevoyance-resident.html" },
        { t: "Legilux, loi du 18 novembre 2026, crédits d'impôt et épargne-logement (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a562/jo" },
        { t: "Chambre des députés, dossier 8775 (page lue le 24 décembre 2026)", u: "https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/8775_Dossier_Complet.pdf" },
        { t: "Guichet.lu, cotisations d'épargne-logement", u: "https://guichet.public.lu/fr/citoyens/fiscalite/immobilier/depenses-deductibles/epargne-logement-resident.html" }
      ]
    },
    {
      id: "impatries",
      titre: "Régime des impatriés",
      cat: "Impots",
      resume: "Réservé à des profils précis : la moitié de la rémunération brute exonérée, pendant neuf années au maximum.",
      verifie: "2026-12-26",
      tags: ["impatrié", "expatrié", "exonération", "régime", "prime", "avantage fiscal"],
      corps: [
        "Ce régime ne concerne qu'une minorité de nouveaux arrivants, mais son effet est considérable pour ceux qui y ont droit. Depuis le 1er janvier 2025, il exonère d'impôt 50 % de la rémunération brute annuelle totale, dans la limite de 400 000 euros de rémunération éligible. La différence avec l'ancien dispositif est importante : il ne s'agit plus d'une prime distincte, mais d'une exonération portant sur l'ensemble de la rémunération.",
        { h: "Qui peut en bénéficier" },
        "Le régime s'adresse aux personnes réellement venues de l'étranger pour occuper le poste. Il faut n'avoir été ni résident fiscal luxembourgeois, ni avoir exercé une activité au Luxembourg, ni avoir résidé à moins de cent cinquante kilomètres de la frontière, pendant les cinq années précédentes. Cette dernière condition exclut de fait une grande partie des candidats venus de Lorraine, de Wallonie ou de Sarre.",
        "S'y ajoute une condition de rémunération, avec un brut annuel fixe minimum de l'ordre de 75 000 euros hors avantages en nature. Côté employeur, le nombre d'impatriés ne doit pas dépasser 30 % de l'effectif, avec des assouplissements pour les entreprises récentes.",
        { h: "Deux effets que l'on oublie souvent" },
        "Premier effet : l'exonération augmente mécaniquement votre revenu net, ce qui peut vous faire dépasser des plafonds utilisés ailleurs, notamment pour l'accès au logement abordable ou à certaines aides. Un avantage fiscal peut donc fermer une autre porte.",
        "Second effet, plus structurant : le régime s'éteint. Il court sur l'année du début d'activité au Luxembourg, plus les huit suivantes, soit neuf années d'imposition au maximum. Un prêt immobilier sur vingt-cinq ou trente ans doit donc être calibré sur le revenu d'après le régime, pas sur celui d'aujourd'hui. C'est l'erreur la plus coûteuse que commettent les nouveaux arrivants bien rémunérés.",
        "Enfin, le bénéfice n'est pas automatique : il se demande via l'employeur, qui doit respecter des obligations déclaratives. Vérifiez son application sur vos premières fiches de paie."
      ],
      aRetenir: [
        "Conditions strictes, dont l'éloignement de la frontière les cinq années précédentes.",
        "Neuf années d'imposition au maximum, puis extinction.",
        "Bâtir tout crédit long sur le revenu d'après le régime."
      ],
      sources: [{ t: "Guichet.lu, régime fiscal des salariés hautement qualifiés (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/autres/exoneration-hautement-qualifie.html" }]
    },
    {
      id: "interets",
      titre: "Déduire les intérêts d'emprunt",
      cat: "Impots",
      resume: "Le plafond se multiplie par le nombre de personnes du ménage, ce qui change tout pour une famille.",
      verifie: "2026-12-26",
      tags: ["intérêts", "déduction", "emprunt", "crédit", "habitation", "plafond", "résidence principale", "impôt"],
      corps: [
        "Les intérêts d'un prêt finançant le logement que vous occupez sont déductibles, dans la catégorie des revenus provenant de la location de biens. Depuis l'année d'imposition 2024, le plafond annuel dépend de l'ancienneté de l'occupation : la déduction est intégrale l'année de fixation de la valeur locative et l'année suivante, puis limitée à 4 000 euros pendant quatre ans, à 3 000 euros pendant les cinq années suivantes, et à 2 000 euros ensuite.",
        { h: "L'élément décisif : la composition du ménage" },
        "Ces montants sont souvent cités seuls, ce qui donne une image fausse du dispositif. Le plafond est en réalité majoré de son propre montant pour le conjoint ou partenaire imposé collectivement, ainsi que pour chaque enfant ouvrant droit à une modération d'impôt. Pour un couple avec deux enfants, le plafond effectif est donc quadruplé : 16 000 euros par an, puis 12 000, puis 8 000.",
        "Sur un prêt de 800 000 euros à 4,3 %, les intérêts de la première année avoisinent 34 000 euros. Les deux premières années passent donc intégralement, mais dès la troisième, le plafond mord sur près de la moitié des intérêts. Le calcul mérite d'être fait avant de s'engager.",
        "Deux limites enfin : les subventions d'intérêts versées par l'État réduisent d'autant la dépense déductible, et les intérêts liés à une résidence secondaire ne sont pas déductibles."
      ],
      tableaux: [{
        titre: "Plafond annuel selon la composition du ménage",
        colonnes: ["Période", "1 personne", "Couple", "Couple et 2 enfants"],
        lignes: [
          ["Années 1 et 2", "intégral", "intégral", "intégral"],
          ["Années 3 à 6", "4 000 €", "8 000 €", "16 000 €"],
          ["Années 7 à 11", "3 000 €", "6 000 €", "12 000 €"],
          ["Ensuite", "2 000 €", "4 000 €", "8 000 €"]
        ]
      }],
      aRetenir: [
        "Le plafond se multiplie par le nombre de membres du ménage.",
        "Les deux premières années sont sans plafond.",
        "Résidence principale uniquement."
      ],
      sources: [{ t: "ACD, habitation personnelle du propriétaire", u: "https://impotsdirects.public.lu/fr/az/h/habit_pers.html" }]
    },
    {
      id: "independant",
      titre: "Exercer en indépendant",
      cat: "Travail",
      resume: "Déclaration au CCSS sous huit jours, dispense possible, et une autorisation d'établissement à vérifier avant de facturer.",
      tags: ["indépendant", "freelance", "ccss", "affiliation", "dispense", "accessoire", "autorisation", "entreprise"],
      corps: [
        "Le démarrage d'une activité indépendante se déclare au Centre commun de la sécurité sociale dans les huit jours, au moyen de la déclaration d'entrée pour travailleurs indépendants. Exercée à côté d'un emploi salarié, l'activité est dite accessoire : les cotisations sont alors calculées sur le revenu réel, mais avec un plancher fixé au tiers du salaire social minimum.",
        { h: "La dispense pour revenu insignifiant" },
        "Si le revenu tiré de l'activité ne dépasse pas ce tiers sur l'année, vous pouvez demander une dispense d'affiliation. Deux points méritent attention. D'abord, elle ne s'applique jamais d'office : elle se demande expressément, sur un formulaire distinct de la déclaration d'entrée. Ensuite, elle a une contrepartie écrite noir sur blanc : la personne dispensée n'est pas couverte contre les risques maladie, pension, accident et dépendance au titre de cette activité. Sans conséquence si vous êtes par ailleurs salarié, mais à mesurer sinon.",
        "Notez également qu'une dispense d'affiliation ne produit pas de numéro d'affiliation. Si un client exige ce numéro pour vous payer, la dispense n'est pas la bonne option. Enfin, si l'administration fiscale établit ensuite un revenu supérieur au seuil, l'affiliation devient obligatoire et rétroactive.",
        { h: "L'autorisation d'établissement, l'oubli classique" },
        "Beaucoup d'activités, dont le conseil et la formation dispensée à des tiers, exigent une autorisation d'établissement préalable. Facturer sans elle expose à des sanctions. Vérifiez ce point avant d'émettre la moindre facture, et non après : c'est le blocage le plus fréquent, et le plus long à régulariser."
      ],
      aRetenir: [
        "Huit jours après le début de l'activité.",
        "La dispense se demande sur un second formulaire.",
        "Vérifier l'autorisation d'établissement avant de facturer."
      ],
      sources: [ { t: "Guichet.lu, autorisation d'établissement (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/creation-developpement/autorisation-etablissement/autorisation-honorabilite/autorisation-etablissement.html" }, { t: "Guichet.lu, SARL (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/creation-developpement/forme-juridique/societe-capitaux/sarl.html" }, { t: "Guichet.lu, SARL-S (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/creation-developpement/forme-juridique/societe-capitaux/sarl-s.html" },{ t: "CCSS, s'affilier comme indépendant", u: "https://ccss.public.lu/fr/independants/commencer-arreter-activite/affilier.html" }]
    },
    {
      id: "allocations",
      titre: "Allocations familiales",
      cat: "Famille",
      resume: "Versées sans condition de nationalité, avec un supplément selon l'âge et une allocation de rentrée automatique.",
      verifie: "2026-12-26",
      tags: ["allocation", "familiale", "cae", "enfant", "rentrée scolaire", "aide", "prestation", "naissance"],
      corps: [
        "Les prestations familiales sont versées par la Caisse pour l'avenir des enfants, et elles sont dues pour tout enfant résidant au Luxembourg, sans condition de nationalité. C'est la résidence qui compte, pas le passeport, ce qui en fait l'une des aides les plus simples à obtenir pour un nouvel arrivant.",
        "Le montant de base s'élève à 315,04 euros par mois et par enfant, majoré de 23,81 euros au-delà de six ans et de 59,44 euros au-delà de douze ans, valeurs applicables au 1er juin 2026. S'y ajoute chaque année, en août, une allocation de rentrée scolaire de 115 euros pour un enfant de plus de six ans et de 235 euros au-delà de douze ans, versée automatiquement, sans aucune demande.",
        "Ces montants valent jusqu'au 31 décembre 2026. À partir du 1er janvier 2027, la loi du 10 novembre 2026 relève le montant de base et la majoration des douze ans et plus. Un enfant de moins de six ans reçoit alors 361,18 euros par mois, un enfant de six à onze ans 384,99 euros, un enfant de douze ans et plus 435,99 euros. L'allocation de rentrée d'août passe à 179,40 euros à partir de six ans et à 333,19 euros à partir de douze ans, et suit désormais l'indexation des salaires.",
        "Seule la demande initiale nécessite une démarche, auprès de la caisse, en ligne via MyGuichet ou par formulaire. Ces montants suivent l'indexation générale : ils sont revalorisés à chaque tranche indiciaire, ce qui explique qu'un montant lu il y a un an ne corresponde plus."
      ],
      tableaux: [{
        titre: "Montants par enfant, suppléments d'âge compris",
        colonnes: ["Situation", "Jusqu'au 31 décembre 2026", "À partir du 1er janvier 2027"],
        lignes: [
          ["Moins de 6 ans, par mois", "315,04 €", "361,18 €"],
          ["De 6 à 11 ans, par mois", "338,85 €", "384,99 €"],
          ["12 ans et plus, par mois", "374,48 €", "435,99 €"],
          ["Rentrée scolaire, dès 6 ans, en août", "115 €", "179,40 €"],
          ["Rentrée scolaire, dès 12 ans, en août", "235 €", "333,19 €"]
        ]
      }],
      aRetenir: [
        "Aucune condition de nationalité, seule la résidence compte.",
        "L'allocation de rentrée est automatique.",
        "Montants revalorisés à chaque tranche indiciaire.",
        "Hausse de 46,14 euros par mois et par enfant au 1er janvier 2027, de 61,51 euros à partir de douze ans."
      ],
      sources: [{ t: "Caisse pour l'avenir des enfants", u: "https://cae.public.lu/fr/allocations.html" },
        { t: "CAE, réforme de l'allocation familiale au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cae.public.lu/fr/actualites/2026/reform-alloc-fam.html" },
        { t: "Legilux, loi du 10 novembre 2026, prestations familiales (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/10/a548/jo" }]
    },
    {
      id: "conges",
      pages: [["lois/conventions.html", "Les conventions collectives, secteur par secteur"], ["lois/comparer.html", "Comparer avec la France et la Belgique"]],
      titre: "Congés et jours fériés",
      cat: "Travail",
      resume: "Vingt-six jours ouvrables de congé légal et onze jours fériés, souvent améliorés par convention collective.",
      tags: ["congé", "vacances", "jours fériés", "travail", "période d'essai", "préavis", "contrat", "salarié"],
      corps: [
        "Le congé annuel légal s'élève à vingt-six jours ouvrables par an. Le droit s'ouvre après trois mois de travail ininterrompu chez le même employeur, puis s'acquiert par douzièmes. Une semaine de congé compte au maximum pour cinq jours ouvrables, même si votre temps de travail est réparti sur davantage de jours. S'y ajoutent onze jours fériés légaux, que l'employeur peut partiellement remplacer par des fêtes locales ou professionnelles, à condition d'en respecter le total.",
        { h: "Un jour férié tombe un samedi ou un dimanche" },
        "Il n'est pas perdu. S'il tombe un dimanche, tout le monde reçoit un jour de congé à la place. S'il tombe un jour où votre contrat ne vous fait pas travailler, le samedi pour beaucoup de monde, vous recevez aussi un jour. Vous le prenez dans les trois mois. Si l'entreprise ne peut pas faire autrement, elle a jusqu'à la fin de l'année, et jusqu'à fin mars pour les fêtes de novembre et de décembre. Pour qui travaille du lundi au vendredi, 2027 donne ainsi cinq jours à récupérer : 1er mai et 25 décembre (samedi), 9 mai, 15 août et 26 décembre (dimanche).",
        "Vous ne travaillez pas le mercredi et le jour férié tombe un mercredi : la règle est la même. Si vous deviez travailler quatre heures ou moins ce jour-là, vous recevez une demi-journée en plus du salaire des heures prévues. Votre contrat ne peut pas supprimer ce droit.",
        "Ce n'est pas pareil chez les voisins. En France, un jour férié qui tombe un jour non travaillé est en général perdu, sauf si la convention collective prévoit mieux. En Belgique, il est remplacé par un autre jour.",
        { h: "Votre convention collective" },
        "Ces chiffres ne sont qu'un plancher. Les conventions collectives, très présentes dans la finance et les services, accordent fréquemment plusieurs jours supplémentaires. Avant de comparer deux offres d'emploi, vérifiez la convention applicable : l'écart peut atteindre une semaine entière.",
        { h: "Essai et préavis" },
        "La période d'essai doit être stipulée par écrit au plus tard au moment de l'entrée en service, et sa durée conditionne le préavis applicable pendant cette période. À la fin du contrat, retenez un point souvent ignoré : le congé reste dû pendant le préavis, même en cas de dispense de travail, et l'employeur ne peut pas vous imposer, sans votre accord, de solder vos jours à ce moment-là. Lisez bien la lettre : si elle subordonne la dispense de travail à la prise du congé et que vous restez chez vous, les juges peuvent y voir une acceptation tacite."
      ],
      aRetenir: [
        "Vingt-six jours ouvrables et onze jours fériés au minimum.",
        "Un jour férié qui tombe un samedi ou un dimanche se récupère.",
        "Droit ouvert après trois mois chez le même employeur.",
        "Vérifier la convention collective avant de comparer deux offres."
      ],
      sources: [{ t: "Guichet.lu, congé individuel de formation (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/formation-prof/conge-individuel-formation.html" }, { t: "Inspection du travail, congé à temps partiel (page lue le 28 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/conges/a/a4.html" }, { t: "Inspection du travail et des mines, jours fériés de 2025 à 2030 (page lue le 28 décembre 2026)", u: "https://itm.public.lu/fr/conditions-travail/conges/jours-feries.html" }, 
        { t: "Inspection du travail et des mines", u: "https://itm.public.lu/fr/conditions-travail/conges.html" },
        { t: "Code du travail, jours fériés (articles L. 232-1 à L. 232-14, lus le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/code/travail" },
        { t: "Service-Public.gouv.fr, jours fériés en France (page lue le 28 décembre 2026)", u: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2405" },
        { t: "SPF Emploi, jours fériés en Belgique (page lue le 28 décembre 2026)", u: "https://emploi.belgique.be/fr/themes/jours-feries-et-conges/jours-feries" },
        { t: "Guichet.lu, congé légal annuel", u: "https://guichet.public.lu/fr/citoyens/travail/conges-jours-feries/annuel/conge-legal-annuel.html" }
      ]
    },
    {
      id: "emploi",
      titre: "Chercher un emploi",
      cat: "Travail",
      resume: "Un marché très international, où les postes vacants doivent être déclarés au service public de l'emploi.",
      tags: ["emploi", "travail", "adem", "chômage", "recrutement", "cv", "candidature", "frontalier"],
      corps: [
        "L'Agence pour le développement de l'emploi est le service public de l'emploi. S'y inscrire ouvre l'accès à un accompagnement, à des formations et, sous conditions, à l'indemnisation. Un détail vaut à lui seul l'inscription : les employeurs sont légalement tenus de lui déclarer leurs postes vacants, ce qui en fait une source d'offres qui ne circulent pas toujours ailleurs.",
        "Le marché est profondément international. Une part considérable des salariés vient chaque jour de France, de Belgique et d'Allemagne, ce qui élargit d'autant la concurrence sur chaque poste, mais explique aussi que le multilinguisme soit un critère de sélection à part entière. Les secteurs les plus actifs restent la finance, les technologies, la logistique, la santé et les institutions européennes.",
        "Côté candidature, la présentation locale est sobre, en français ou en anglais selon l'employeur. Mentionnez explicitement votre niveau dans chaque langue, plutôt qu'une liste sans précision : c'est l'information que le recruteur cherche en premier, et son absence est souvent lue comme un aveu.",
        { h: "Les institutions européennes et l'État" },
        "Plus de 14 000 personnes travaillent à Luxembourg pour les institutions européennes. On y entre par un concours, par une inscription permanente pour un contrat, ou en répondant à une offre. Il faut être citoyen de l'Union et connaître deux de ses langues officielles.",
        "L'État luxembourgeois ouvre la plupart de ses postes aux citoyens de l'Union, mais demande le luxembourgeois, le français et l'allemand. La police, l'armée, la magistrature et, en principe, les ministères restent réservés aux Luxembourgeois.",
        { h: "Un diplôme obtenu à l'étranger" },
        "Deux démarches existent, à ne pas confondre. La reconnaissance académique inscrit votre diplôme d'études supérieures au registre des titres : elle permet de porter le titre et indique son niveau. La reconnaissance professionnelle sert aux métiers réglementés, avant l'autorisation d'exercer du ministère compétent. Chacune coûte 75 euros. Les diplômes de l'Université du Luxembourg et les BTS luxembourgeois sont reconnus d'office."
      ],
      aRetenir: [
        "L'inscription à l'ADEM ouvre des offres non publiées ailleurs.",
        "Préciser le niveau atteint dans chaque langue.",
        "Concurrence élargie aux régions frontalières."
      ],
      sources: [{ t: "Portail du Luxembourg, les institutions européennes (page lue le 28 décembre 2026)", u: "https://luxembourg.public.lu/fr/societe-et-culture/ouverture-internationale/institutions.html" }, { t: "ADEM, chiffres-clés du marché de l'emploi (page lue le 28 décembre 2026)", u: "https://data.public.lu/fr/datasets/chiffres-cles-de-ladem/" }, { t: "GovJobs, épreuve d'aptitude générale (page lue le 28 décembre 2026)", u: "https://govjobs.public.lu/fr/nous-rejoindre/epreuve-aptitude-generale/modalites-eag.html" }, { t: "GovJobs, langues et nationalité dans la fonction publique (page lue le 28 décembre 2026)", u: "https://govjobs.public.lu/fr/nous-rejoindre/conditions-admission/langues-et-nationalite.html" }, { t: "EPSO, concours prévus en 2027 (page lue le 28 décembre 2026)", u: "https://selection.eu-careers.europa.eu/en/upcoming-selection-procedures" }, { t: "EPSO, conditions pour travailler dans les institutions européennes (page lue le 28 décembre 2026)", u: "https://selection.eu-careers.europa.eu/en/selection-procedure/general-and-specific-eligibility-requirements" }, { t: "Ministère de l'Éducation nationale, devenir instituteur (page lue le 28 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/fondamental/personnel-ecoles/recrutement-instituteurs.html" }, { t: "Guichet.lu, reconnaissance académique d'un diplôme (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/etudes-superieures/reconnaissance-diplomes/inscription-registre-titres.html" }, { t: "Guichet.lu, reconnaissance professionnelle d'un diplôme (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/etudes-superieures/reconnaissance-diplomes/reconnaissance-titres-formation-etranger-profession-reglementee.html" }, { t: "ADEM, s'inscrire comme demandeur d'emploi (page lue le 27 décembre 2026)", u: "https://adem.public.lu/fr/demandeurs-demploi/sinscrire-a-ladem.html" }, { t: "ADEM, consulter les offres d'emploi (page lue le 27 décembre 2026)", u: "https://adem.public.lu/fr/demandeurs-demploi/consulter-offres-demploi.html" }, { t: "ADEM, déclarer un poste vacant (page lue le 27 décembre 2026)", u: "https://adem.public.lu/fr/employeurs/declarer-poste-vacant.html" }]
    },
    {
      id: "banque",
      titre: "Banque et moyens de paiement",
      cat: "Finances",
      resume: "Un compte local n'est pas obligatoire, mais il débloque la garantie locative et l'identité numérique.",
      tags: ["banque", "compte", "iban", "garantie", "virement", "sepa", "frais", "ouverture"],
      corps: [
        "Un IBAN européen suffit légalement pour recevoir un salaire et payer un loyer : refuser un compte d'un autre pays de la zone SEPA est interdit. En pratique, deux obstacles justifient malgré tout l'ouverture d'un compte luxembourgeois. Le premier est la garantie locative, que les banques étrangères n'émettent généralement pas. Le second est LuxTrust, souvent offert aux clients d'une banque locale et payant en direct.",
        "L'ouverture demande une pièce d'identité, un justificatif d'adresse et, le plus souvent, le contrat de travail. Les principaux acteurs de détail sont Spuerkeess, la banque de l'État, ainsi que BIL, BGL BNP Paribas, ING et la Banque Raiffeisen.",
        "Comparez les grilles tarifaires avant de choisir, car elles varient nettement d'un établissement à l'autre. Regardez non seulement les frais de tenue de compte, mais aussi le coût des cartes, celui des virements et les conditions d'exonération liées à la domiciliation du salaire."
      ],
      aRetenir: [
        "Un IBAN SEPA étranger ne peut pas être refusé pour le salaire.",
        "Compte local nécessaire en pratique pour la garantie locative.",
        "Ouvrir le compte avant de signer un bail."
      ],
      sources: [{ t: "luxembourg.public.lu, vivre au Luxembourg", u: "https://luxembourg.public.lu/fr/vivre.html" }]
    },
    {
      id: "cout_vie",
      titre: "Salaire, coût de la vie et indexation",
      cat: "Finances",
      resume: "Des salaires élevés, un logement cher, et une indexation automatique qui n'existe pas ailleurs.",
      tags: ["salaire", "coût de la vie", "index", "indexation", "ssm", "minimum", "tranche indiciaire", "treizième mois"],
      corps: [
        "Le Luxembourg applique une indexation automatique des salaires : dès que la moyenne de l'indice des prix sur six mois dépasse de 2,5 % le niveau de la tranche précédente, une nouvelle tranche indiciaire est déclenchée et l'ensemble des salaires, pensions et minima sociaux est revalorisé d'autant le mois suivant. Ce mécanisme, rare en Europe, explique que les montants légaux changent parfois en cours d'année et qu'une valeur trouvée en ligne soit vite obsolète.",
        "Le salaire social minimum figure parmi les plus élevés d'Europe et sert de référence à de nombreux plafonds sociaux et fiscaux, à commencer par le plafond cotisable, fixé à cinq fois son montant.",
        { h: "Ce qui change sur la fiche de paie en janvier 2027" },
        "Jusqu'au 31 décembre 2026, le salaire social minimum d'un salarié non qualifié à temps plein est de 2 771,33 euros brut par mois. À partir du 1er janvier 2027, il est relevé de 3,8 %, à 2 876,60 euros, par une loi du 18 décembre 2026. Un salarié qualifié ne peut pas gagner moins de 3 451,92 euros. Cette hausse s'ajoute à l'indexation, elle n'en fait pas partie. Tout ce qui se calcule sur ce salaire suit : le plafond cotisable, cinq fois ce salaire, passe de 13 856,63 à 14 383,01 euros par mois. Ce dernier montant est calculé ici, la sécurité sociale n'avait pas encore publié ses paramètres de 2027 au 24 décembre 2026.",
        "D'autres lignes bougent. Le crédit d'impôt CO2 passe de 216 à 240 euros par an jusqu'à 40 000 euros de salaire brut annuel, puis diminue jusqu'à 80 000 euros. Le crédit d'impôt salaire social minimum, réservé aux salaires de 1 800 à 3 600 euros brut par mois, passe de 81 à 179 euros par mois au plus à partir du 1er janvier 2027, puis à 200 euros à partir du 1er juillet 2027. Le crédit d'impôt conjoncture, rétabli pour la période du 1er juin au 31 décembre 2026, s'arrête à cette date. Enfin, le taux global de cotisation pour les soins de santé passe de 5,60 % à 5,85 % : la part prélevée sur votre salaire en 2027 n'était pas publiée au 24 décembre 2026. La fiche « Ce qui change au 1er janvier 2027 » réunit tous les montants.",
        { h: "Où part l'avantage salarial" },
        "Le logement absorbe l'essentiel de l'écart de rémunération avec les régions voisines, ce qui explique qu'une part importante des salariés choisisse de résider de l'autre côté de la frontière. En contrepartie, les transports publics sont gratuits et la fiscalité des ménages, en particulier en classe 2, se révèle souvent plus favorable que chez les voisins.",
        "Un dernier point à vérifier avant de signer : le treizième mois est fréquent mais n'a rien d'une obligation légale. Il dépend du contrat ou de la convention collective. Comparez donc les offres sur le brut annuel total, et non sur le salaire mensuel affiché."
      ],
      aRetenir: [
        "Indexation automatique à chaque 2,5 % d'inflation.",
        "Plafond cotisable : cinq fois le salaire social minimum.",
        "Comparer les offres sur le brut annuel, treizième mois compris."
      ],
      sources: [{ t: "STATEC, salaires au Luxembourg en 2022 (page lue le 28 décembre 2026)", u: "https://statistiques.public.lu/fr/publications/series/regards/2024/regards-09-24.html" }, { t: "Douanes, colis et envois (page lue le 28 décembre 2026)", u: "https://douanes.public.lu/fr/commerce-international/colis-envois/Colis_Envois.html" }, { t: "Guichet.lu, inscription à la Bibliothèque nationale (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/loisirs/culture/activites-culturelles-lux/inscription-bnl.html" }, { t: "STATEC, indice des prix et inflation (page lue le 27 décembre 2026)", u: "https://statistiques.public.lu/fr/donnees/themes/economie-finances/dossier-indice-prix-inflation.html" },
        { t: "CNAP, ce qui change au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cnap.public.lu/fr/actualites/2026/changements2027.html" },
        { t: "Legilux, loi du 18 décembre 2026, salaire social minimum (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a668/jo" },
        { t: "Legilux, loi du 18 décembre 2026, budget 2027 (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a673/jo" },
        { t: "Gouvernement luxembourgeois, budget 2027, 7 octobre 2026 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/10-octobre/07-roth-budget.html" },
        { t: "Legilux, loi du 18 novembre 2026, crédits d'impôt et épargne-logement (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a562/jo" },
        { t: "Chambre des députés, dossier 8775 (page lue le 24 décembre 2026)", u: "https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/8775_Dossier_Complet.pdf" },
        { t: "CNS, budget 2027 de l'assurance maladie-maternité (page lue le 24 décembre 2026)", u: "https://cns.public.lu/dam-assets/publications/decompte-annuel/budget-amm-2027.pdf" },
        { t: "Gouvernement luxembourgeois, comité quadripartite, 21 octobre 2026 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/10-octobre/21-comite-quadripartite.html" }]
    },
    {
      id: "changements_2027",
      titre: "Ce qui change au 1er janvier 2027",
      cat: "Finances",
      resume: "Salaire minimum, impôt, crédits d'impôt, allocations familiales, complément de vie chère : les montants d'avant et d'après, sur les lois publiées.",
      verifie: "2026-12-24",
      tags: ["2027", "nouveau", "changement", "janvier", "réforme", "salaire minimum", "barème", "crédit d'impôt", "complément de vie chère", "allocation", "congé parental", "bëllegen akt"],
      corps: [
        "Cette fiche rassemble ce qui est adopté et publié pour 2027, et rien d'autre. Chaque montant a été lu dans la loi ou sur la page de l'administration, le 24 décembre 2026. Ce qui n'est pas encore publié est dit comme tel, à la fin.",
        { h: "Sur la fiche de paie" },
        "Le salaire social minimum augmente de 3,8 %. Le plafond des cotisations, qui vaut cinq fois ce salaire, monte avec lui. Les tranches de l'impôt sont relevées d'environ 2,5 % sans que les taux changent : à salaire égal, l'impôt baisse un peu. Le crédit d'impôt CO2 passe de 216 à 240 euros par an. Le crédit d'impôt salaire social minimum fait plus que doubler, en deux temps, en janvier puis en juillet. Le crédit d'impôt conjoncture, lui, s'arrête le 31 décembre 2026. Vous n'avez rien à demander : l'employeur applique tout cela.",
        "Le simulateur de salaire net de ce site connaît les deux années. Vous pouvez déjà y choisir 2027.",
        { h: "Le complément de vie chère, à demander" },
        "C'est la nouveauté qui demande une démarche. Le complément de vie chère remplace l'allocation de vie chère et la prime énergie. Il s'adresse aux ménages à revenu modeste qui vivent au Luxembourg depuis au moins trois mois sans interruption. La demande se fait au Fonds national de solidarité, signée par tous les adultes du ménage. Elle ne se refait pas chaque année, et le versement a lieu par trimestre. Les bénéficiaires du Revis n'ont pas de demande à faire. La loi ne fixe pas de date limite. Vous êtes locataire ? La même demande peut servir pour la subvention de loyer : dites-le au Fonds, et joignez le bail et les preuves de paiement du loyer. Au 24 décembre 2026, Guichet.lu n'avait encore ni page ni formulaire.",
        "Le montant est entier jusqu'à une limite de revenu brut du ménage, puis il diminue, et il s'arrête à 1,4 fois cette limite. Le revenu retenu est la moyenne des deux mois les plus bas parmi les trois mois qui précèdent la demande. Les allocations familiales n'y entrent pas. À l'indice actuel, la limite est de 2 778,87 euros par mois pour une personne, plus 1 388,94 euros pour la deuxième et 833,38 euros pour chacune des suivantes. La loi la relève aussi avec le salaire social minimum : la limite de janvier sera donc un peu plus haute, son montant n'est pas encore publié.",
        "Attention à l'aide de 2026 : l'allocation de vie chère et la prime énergie se demandent au plus tard le 31 décembre 2026.",
        "Le Revis augmente aussi, d'environ 3,8 %, comme le salaire minimum. C'est ce que montrent les montants de la loi applicables au 1er janvier 2027.",
        { h: "Pour les familles" },
        "Les allocations familiales augmentent pour tous les enfants, sans démarche si vous les recevez déjà. Le minimum et le maximum de l'indemnité de congé parental suivent le salaire social minimum, et la caisse adapte les dossiers en cours.",
        { h: "Pour le logement et l'épargne" },
        "Le crédit d'impôt sur l'acte notarié, le Bëllegen Akt, est de 45 000 euros par personne, et cela dès les actes signés depuis le 16 juillet 2026. Si le vôtre a été compté à 40 000 euros, la différence se demande à l'Administration de l'enregistrement. La déduction d'épargne-logement est de 1 344 euros à tout âge. L'aide de l'État sur l'électricité et le gaz continue jusqu'au 31 décembre 2027.",
        { h: "Ce qui n'est pas encore connu, ou pas encore voté" },
        "Le taux global de cotisation pour les soins de santé passe de 5,60 à 5,85 %, mais la part prélevée sur le salaire n'était pas publiée au 24 décembre 2026. Les plafonds de revenu 2027 du logement abordable ne l'étaient pas non plus. La réforme du chèque-service accueil, le projet de loi 8686, était toujours en commission. Le doublement à 100 000 euros de l'avantage de TVA sur le logement attend l'accord de la Commission européenne : il reste de 50 000 euros.",
        "La classe d'impôt unique ne commence pas en 2027 : elle est votée pour le 1er janvier 2028."
      ],
      tableaux: [{
        titre: "Revenus et impôt",
        colonnes: ["Quoi", "En 2026", "En 2027"],
        lignes: [
          ["Salaire social minimum non qualifié, brut par mois", "2 771,33 €", "2 876,60 €"],
          ["Plafond des cotisations, brut par mois, calculé à cinq fois ce salaire", "13 856,63 €", "14 383,01 €"],
          ["Revenu annuel sans impôt, classe 1", "13 230 €", "13 565 €"],
          ["Crédit d'impôt CO2, au plus, par an", "216 €", "240 €"],
          ["Crédit d'impôt salaire social minimum, au plus, par mois", "81 €", "179 € jusqu'au 30 juin, 200 € ensuite"],
          ["Crédit d'impôt conjoncture", "de juin à décembre", "supprimé"],
          ["Pensions", "", "+ 2,3 % brut"]
        ]
      }, {
        titre: "Famille, logement, énergie",
        colonnes: ["Quoi", "En 2026", "En 2027"],
        lignes: [
          ["Allocation familiale, moins de 6 ans, par mois", "315,04 €", "361,18 €"],
          ["Allocation familiale, de 6 à 11 ans, par mois", "338,85 €", "384,99 €"],
          ["Allocation familiale, 12 ans et plus, par mois", "374,48 €", "435,99 €"],
          ["Congé parental à temps plein, brut par mois", "de 2 771,33 à 4 618,88 €", "de 2 876,60 à 4 794,34 €"],
          ["Bëllegen Akt, par personne", "40 000 €, puis 45 000 € pour les actes signés depuis le 16 juillet", "45 000 €"],
          ["Épargne-logement déductible, par an et par personne", "1 344 € de 18 à 40 ans, 672 € ensuite", "1 344 € à tout âge"],
          ["Subvention de l'électricité, sous 25 000 kWh par an", "4 centimes par kWh, d'août à décembre", "4 centimes par kWh, toute l'année"],
          ["Compensation sur le gaz des ménages", "15 centimes par m³, d'août à décembre", "15 centimes par m³, toute l'année"]
        ]
      }, {
        titre: "Complément de vie chère, montants entiers par an, à l'indice de décembre 2026",
        colonnes: ["Ménage", "Allocation de vie chère et prime énergie 2026", "Complément 2027"],
        lignes: [
          ["1 personne", "1 817 € + 600 €", "2 477,42 €"],
          ["2 personnes", "2 272 € + 750 €", "3 097,57 €"],
          ["3 personnes", "2 727 € + 900 €", "3 717,72 €"],
          ["4 personnes", "3 182 € + 1 050 €", "4 337,87 €"],
          ["5 personnes et plus", "3 637 € + 1 200 €", "4 958,02 €"],
          ["En plus, enfant de 4 ou 5 ans", "", "307,50 €"],
          ["En plus, enfant de 6 à 11 ans", "", "1 025,08 €"],
          ["En plus, de 12 à 29 ans, en cours de scolarité", "", "3 075,05 €"],
          ["En plus, première personne de 65 ans ou pensionnée", "2 400 € avec l'allocation, 1 200 € avec la prime seule", "2 460,06 €"],
          ["En plus, chaque autre personne de 65 ans ou pensionnée", "1 200 € ou 600 €", "1 230,08 €"]
        ]
      }],
      aRetenir: [
        "Demander l'allocation de vie chère et la prime énergie de 2026 avant le 31 décembre 2026.",
        "Demander le complément de vie chère au Fonds national de solidarité à partir de janvier 2027.",
        "Salaire, crédits d'impôt et allocations en cours s'adaptent sans démarche."
      ],
      sources: [
        { t: "Legilux, loi du 18 décembre 2026, salaire social minimum (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a668/jo" },
        { t: "Legilux, loi du 18 décembre 2026, budget 2027 (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a673/jo" },
        { t: "Legilux, loi du 18 novembre 2026, crédits d'impôt et épargne-logement (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a562/jo" },
        { t: "Legilux, loi du 18 décembre 2026, complément de vie chère (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a666/jo" },
        { t: "Guichet.lu, allocation de vie chère et prime énergie 2026 (page lue le 24 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/famille-education/revenus-modestes/allocation-vie-chere.html" },
        { t: "Legilux, loi du 10 novembre 2026, prestations familiales (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/10/a548/jo" },
        { t: "CAE, montants du congé parental (page lue le 24 décembre 2026)", u: "https://cae.public.lu/fr/conge-parental/informations-generales/montants.html" },
        { t: "CNAP, ce qui change au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cnap.public.lu/fr/actualites/2026/changements2027.html" },
        { t: "Legilux, loi du 18 décembre 2026, Bëllegen Akt (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a676/jo" },
        { t: "Guichet.lu, crédit d'impôt sur les actes notariés (page lue le 24 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-indirectes/credit-impot-actes-notaries.html" },
        { t: "Legilux, loi du 18 décembre 2026, contributions de l'État à l'électricité et au gaz (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a662/jo" },
        { t: "Gouvernement luxembourgeois, aides à l'énergie prolongées en 2027 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/16-roth-resilienzpak.html" },
        { t: "CNS, budget 2027 de l'assurance maladie-maternité (page lue le 24 décembre 2026)", u: "https://cns.public.lu/dam-assets/publications/decompte-annuel/budget-amm-2027.pdf" },
        { t: "Chambre des députés, dossier 8686, chèque-service accueil (page lue le 24 décembre 2026)", u: "https://www.chd.lu/fr/dossier/8686" },
        { t: "Accord tripartite de juin 2026, TVA logement (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/dam-assets/images-documents/actualites/2026/06-juin/08-accord-tripartite/docs/accord-tripartite-final-juin-2026.pdf" },
        { t: "Legilux, loi du 18 novembre 2026, classe d'impôt unique (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/11/18/a568/jo" }
      ]
    },
    {
      id: "ecole",
      titre: "Scolariser ses enfants",
      cat: "Famille",
      resume: "Trois voies possibles, et un choix qui se prépare bien avant le déménagement.",
      tags: ["école", "enfant", "scolarité", "européenne", "internationale", "publique", "inscription", "rentrée", "langue"],
      corps: [
        "C'est la démarche la plus longue et la plus contrainte de toute l'installation, et celle qu'il faut engager en premier, avant même la recherche de logement. Trois voies coexistent, très différentes.",
        { h: "L'école publique, gratuite et multilingue" },
        "Le luxembourgeois est la langue de communication au cycle 1, à partir de quatre ans. Aux cycles 2 à 4, l'enfant apprend à lire et à écrire en allemand ; le français commence à l'oral au cycle 2, puis à l'écrit au cycle 3. Une réforme, ALPHA, permet désormais aux parents de choisir l'allemand ou le français pour cet apprentissage. Elle commence au cycle 1.2 en 2026/2027, atteint le cycle 2.1 en 2027/2028 et s'étend à tout l'enseignement fondamental jusqu'en 2032/2033. L'école publique intègre remarquablement bien les enfants arrivés jeunes. Pour une arrivée plus tardive, en revanche, la barrière linguistique est réelle et doit être évaluée sans complaisance, en fonction de l'âge et du parcours de l'enfant.",
        { h: "Les écoles européennes et internationales" },
        "Les écoles européennes proposent un cursus par section linguistique menant au baccalauréat européen. L'accès est prioritaire pour les enfants de personnels des institutions européennes ; les autres familles sont admises selon les places disponibles et acquittent un minerval. Il existe par ailleurs six écoles européennes publiques, gratuites, avec des sections anglophone, francophone ou germanophone, très demandées. Enfin, des établissements privés proposent le baccalauréat international ou des cursus étrangers, avec des frais significatifs.",
        { h: "Anticiper, et emporter les bons papiers" },
        "L'inscription à la commune précède généralement l'inscription scolaire, et les places dans les sections les plus recherchées partent parfois un an à l'avance. Pour un enfant de plus de quatre ans qui arrive de l'étranger, prenez rendez-vous avec le Service de l'intégration et de l'accueil scolaires, le SIA : il informe et oriente les élèves jusqu'à 22 ans, et le rendez-vous est possible en visioconférence avant même l'arrivée. Vérifiez la disponibilité de la section linguistique visée, et pas seulement celle de l'établissement. Avant de quitter votre pays, demandez à l'école d'origine un certificat de radiation ainsi que les bulletins des dernières années, plus difficiles à obtenir une fois parti. À partir de douze ans, le ministère demande les bulletins des deux dernières années. La rentrée se situe à la mi-septembre : le 15 septembre en 2026 comme en 2027."
      ],
      aRetenir: [
        "Commencer par l'école, avant même le logement.",
        "Vérifier la section linguistique, pas seulement l'établissement.",
        "Récupérer certificat de radiation et bulletins avant de partir."
      ],
      sources: [
        { t: "Ministère de l'Éducation nationale, les langues à l'école (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/langues-ecole-luxembourgeoise.html" },
        { t: "Ministère de l'Éducation nationale, réforme ALPHA (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/fondamental/alpha-langue-alphabetisation.html" },
        { t: "Ministère de l'Éducation nationale, inscrire son enfant à l'école (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/scolarisation-eleves-etrangers/inscrire-enfant-ecole.html" },
        { t: "Guichet.lu, Service de l'intégration et de l'accueil scolaires (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/enseignement-secondaire/jeune-recemment-arrive-pays/service-scolarisation-enfants-etrangers.html" },
        { t: "Ministère de l'Éducation nationale, offre scolaire internationale (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/grands-dossiers/systeme-educatif/offre-internationale/fr.html" },
        { t: "Ministère de l'Éducation nationale, vacances scolaires (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/vacances-scolaires.html" },
        { t: "Écoles européennes", u: "https://www.eursc.eu/fr" }
      ]
    },
    {
      id: "garde",
      titre: "Garde d'enfants et chèque-service",
      cat: "Famille",
      resume: "Une aide de l'État qui réduit fortement le coût de la garde, à condition que la structure soit conventionnée.",
      tags: ["crèche", "garde", "chèque-service", "csa", "maison relais", "foyer de jour", "enfant"],
      corps: [
        "Le chèque-service accueil subventionne les heures de garde chez les prestataires conventionnés. Il concerne les enfants de moins de douze ans et s'obtient à la commune de résidence, ce qui suppose d'avoir déjà effectué la déclaration d'arrivée. Préparez les données de l'enfant et vos justificatifs de revenu. Un citoyen de l'Union qui travaille au Luxembourg sans y résider le demande par courrier à la Caisse pour l'avenir des enfants. Le tarif horaire restant à votre charge dépend du revenu du ménage et du rang de l'enfant dans la fratrie, et certaines heures d'encadrement ainsi que des repas sont pris en charge dans des limites définies.",
        "Un point de vigilance domine tous les autres : vérifiez que la structure est bien conventionnée. Toutes les crèches privées ne le sont pas, et l'écart de coût entre une place conventionnée et une place qui ne l'est pas se chiffre en centaines d'euros par mois.",
        "Une réforme du chèque-service, le projet de loi 8686, est en discussion. Elle visait d'abord le 1er janvier 2027, mais elle était toujours en commission à la Chambre des députés au 24 décembre 2026. Tant qu'elle n'est pas votée, les règles actuelles s'appliquent.",
        "Enfin, inscrivez-vous sur les listes d'attente très tôt, sans attendre d'avoir un logement définitif ni une date d'arrivée certaine. Dans les communes les plus demandées, les délais se comptent en mois, parfois davantage pour les tout-petits."
      ],
      aRetenir: [
        "Passer par la commune, après l'enregistrement.",
        "Vérifier le conventionnement avant de signer.",
        "S'inscrire sur les listes d'attente le plus tôt possible."
      ],
      sources: [{ t: "Guichet.lu, chèque-service accueil (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/parents/garde-enfants/cheque-service.html" },
        { t: "Chambre des députés, dossier 8686, réforme du chèque-service accueil (page lue le 24 décembre 2026)", u: "https://www.chd.lu/fr/dossier/8686" }]
    },
    {
      id: "sante_pratique",
      titre: "Se soigner au quotidien",
      cat: "Sante",
      resume: "Libre choix du médecin, aucun parcours de soins imposé, et un numéro unique pour les urgences.",
      tags: ["médecin", "urgence", "112", "pharmacie", "hôpital", "garde", "santé", "soins", "spécialiste"],
      corps: [
        "Le numéro d'urgence est le 112, gratuit et valable dans tout le pays depuis n'importe quel téléphone. Pour les soins courants, le système diffère nettement du modèle français : il n'existe ni médecin traitant obligatoire, ni parcours de soins imposé. Vous choisissez librement votre médecin et pouvez consulter un spécialiste directement, sans passer par un généraliste.",
        "Cette liberté a une contrepartie pratique : trouver un médecin qui accepte de nouveaux patients peut prendre du temps à l'arrivée. Lancez les recherches sans attendre d'en avoir besoin, en particulier pour un pédiatre ou un gynécologue.",
        "Pour les soirs et les week-ends, les pharmacies de garde et les maisons médicales de garde assurent la continuité des soins, avec des listes publiées en ligne et mises à jour quotidiennement. Repérez celle qui dessert votre commune dès l'installation.",
        { h: "Aider une personne âgée à rester chez elle" },
        "La commune organise ou coordonne les repas à domicile et renseigne sur le téléalarme, un bouton d'appel relié à un service d'aide jour et nuit. Ces deux services sont payants. Des réseaux de soins interviennent aussi à la maison. Si la personne a besoin d'aide chaque jour, demandez l'assurance dépendance.",
        "Le Senioren-Telefon, au 247 86000, renseigne les personnes âgées et leurs proches. C'est un service du ministère de la Famille."
      ],
      aRetenir: [
        "112 pour les urgences, gratuit.",
        "Aucun parcours de soins imposé, accès direct aux spécialistes.",
        "Chercher un médecin dès l'arrivée, avant d'en avoir besoin."
      ],
      sources: [{ t: "CNS, notice du médecin référent (page lue le 28 décembre 2026)", u: "https://cns.public.lu/dam-assets/publications/documentations/prestataires/medecin-referent/DMRDNE003FR.pdf" }, { t: "Portail Santé, dentistes de garde (page lue le 28 décembre 2026)", u: "https://santesecu.public.lu/fr/urgences-gardes/services-garde/medecins-dentistes.html" }, { t: "Portail Santé, pharmacies de garde (page lue le 28 décembre 2026)", u: "https://santesecu.public.lu/fr/urgences-gardes/services-garde/pharmacie.html" }, { t: "Portail Santé, gardes pour les enfants (page lue le 28 décembre 2026)", u: "https://santesecu.public.lu/fr/urgences-gardes/services-garde/maison-medicale-pediatrique.html" }, { t: "CNS, vaccination (page lue le 28 décembre 2026)", u: "https://cns.public.lu/fr/assure/remboursements/prestations-remboursees/vaccination.html" }, { t: "Portail Santé, maisons médicales de garde : adresses et horaires", u: "https://santesecu.public.lu/fr/urgences-gardes/services-garde/maisons-medicales.html" }, { t: "Guichet.lu, aides à domicile pour les personnes âgées ou dépendantes (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/aides-domicile/aides-personnes-agees-dependantes.html" }, { t: "Portail Santé", u: "https://sante.public.lu/fr.html" }, { t: "Guichet.lu, services d'urgence et de garde (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/services-urgence.html" }]
    },
    {
      id: "permis",
      titre: "Permis de conduire",
      cat: "Mobilite",
      resume: "Un permis européen est reconnu tant qu'il est valide, et l'enregistrer est facultatif et gratuit. Un permis d'un autre pays se transcrit dans les douze mois.",
      verifie: "2026-12-27",
      tags: ["permis", "conduire", "snca", "échange", "enregistrement", "voiture", "duplicata"],
      corps: [
        "Un permis délivré par un État de l'Espace économique européen est reconnu au Luxembourg tant qu'il est valide. L'enregistrement est facultatif, et l'échange aussi, sauf dans trois cas : ajout d'une catégorie, restriction inscrite sur le permis, ou restitution après une interdiction de conduire ou un retrait. L'un et l'autre sont possibles après 185 jours de résidence.",
        "Un permis délivré hors de l'Espace économique européen doit, lui, être transcrit en permis luxembourgeois. La demande se fait après 185 jours de résidence et dans les douze mois qui suivent l'installation. Passé ce délai, le permis étranger perd sa validité au Luxembourg et il faut réussir un examen de contrôle, théorique et pratique.",
        "L'enregistrement auprès de la Société nationale de circulation automobile présente néanmoins un intérêt concret : en cas de perte ou de vol, l'administration connaît l'existence et les données de votre permis, et peut délivrer rapidement un duplicata. Sans cet enregistrement, il faut repasser par l'autorité qui a délivré le titre, souvent depuis l'étranger, ce qui peut prendre des semaines.",
        "La demande se dépose par courrier postal auprès du service des permis de conduire, ou en personne à l'accueil de Guichet.lu. Elle ne se fait ni par courriel ni via MyGuichet : la seule démarche permis disponible en ligne est la prise de rendez-vous pour l'examen théorique. Joignez le formulaire de transcription, échange ou enregistrement, une photocopie recto verso lisible du permis et une copie d'une pièce d'identité valide : cela suffit pour l'enregistrement. L'échange et la transcription demandent en plus une photo d'identité et un bulletin n° 4 du casier judiciaire luxembourgeois de moins de trois mois. Pour la transcription, ajoutez un certificat médical et un extrait du casier judiciaire du pays d'origine, tous deux de moins de trois mois, et présentez un permis encore valide. L'enregistrement est gratuit, alors que l'échange et la transcription coûtent 30 euros."
      ],
      aRetenir: [
        "Permis européen reconnu tant qu'il est valide, sans obligation d'enregistrement.",
        "Enregistrement gratuit, par courrier ou au guichet.",
        "Permis d'un pays hors de l'Espace économique européen : transcription obligatoire dans les douze mois."
      ],
      sources: [{ t: "Guichet.lu, amende après un radar (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/infractions/payer-contester-avertissement-taxe.html" }, { t: "Guichet.lu, passer le permis de conduire (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/permis-conduire/obtention/permis-conduire.html" }, { t: "Guichet.lu, permis étranger (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/permis-conduire/international/transcription-enregistrement-permis.html" }]
    },
    // Fiche guidée, dans son propre fichier : app/fiches/vehicule.js
    window.FICHES.vehicule,
    {
      id: "assurance_auto",
      titre: "Assurer son véhicule",
      cat: "Mobilite",
      resume: "Obligatoire avant de rouler, et le relevé d'informations de votre ancien assureur vaut de l'argent.",
      tags: ["assurance", "auto", "voiture", "responsabilité civile", "bonus", "malus", "relevé d'informations", "franchise"],
      corps: [
        "L'assurance en responsabilité civile est obligatoire pour tout véhicule immatriculé, et l'attestation est exigée au moment de l'immatriculation. Elle doit donc être souscrite avant, et non après.",
        { h: "Le relevé d'information est un droit, pas une faveur" },
        "Le point qui pèse le plus sur la prime est votre historique de sinistres, et le document qui le porte s'appelle relevé d'information en France, attestation de sinistralité en Belgique, certificat bonus-malus au Luxembourg. C'est le même document. Depuis la directive européenne de 2021 sur l'assurance automobile, votre assureur doit vous le remettre dans les quinze jours de votre demande, et il couvre au moins les cinq dernières années. Un assureur d'un autre État membre doit en tenir compte comme il tiendrait compte d'un document national : la directive interdit de traiter différemment un conducteur selon sa nationalité ou son pays de résidence précédent.",
        "Réclamez-le avant de résilier. Après la résiliation il reste dû, mais il faut souvent relancer. Un contrat luxembourgeois se résilie chaque année, par lettre recommandée ou remise contre récépissé, trente jours avant l'échéance de la prime.",
        { h: "Si vous n'avez jamais eu de contrat à votre nom" },
        "C'est le cas de qui conduisait la voiture d'un parent, d'un conjoint ou d'un beau-parent sans être inscrit au contrat. Le relevé appartient au preneur d'assurance et ne nomme que les conducteurs désignés au contrat : celui de votre proche ne vous mentionne pas, et son bonus ne vous suit pas.",
        "Concrètement, vous entrez alors au degré neutre de l'échelle luxembourgeoise, celle qui va de -3 à 22 et dont le degré 11 correspond à la prime de base. Ce n'est pas bloquant : aucun relevé n'est exigé pour assurer ni pour immatriculer, il ne joue que sur le prix. Deux choses valent la peine d'être tentées : demander à l'assureur de votre proche une attestation écrite disant que vous conduisiez le véhicule sans sinistre, qu'un assureur luxembourgeois est libre d'accepter ou non, et vous faire inscrire comme conducteur désigné sur un contrat tant que vous roulez sans en avoir un à vous.",
        { h: "Ce qui distingue les contrats" },
        "Au-delà de la responsabilité civile obligatoire, les garanties dites tous risques couvrent aussi les dommages à votre propre véhicule. La comparaison utile porte sur quelques points précis : le montant des franchises, la présence d'une assistance dès le domicile ou seulement à partir d'une certaine distance, le prêt d'un véhicule de remplacement, et la couverture du bris de glace.",
        "Comme pour l'habitation, ces éléments figurent dans les conditions générales et non dans le devis. Réclamez le document d'information standardisé, les conditions générales et les conditions particulières : deux contrats au même prix peuvent différer nettement sur la franchise et sur l'assistance, c'est-à-dire précisément sur ce que vous constaterez le jour du sinistre."
      ],
      aRetenir: [
        "Assurance obligatoire avant l'immatriculation.",
        "Le relevé d'information se réclame dans les quinze jours, c'est un droit.",
        "Sans contrat à son nom, on entre au degré neutre, et rien n'est bloqué.",
        "Comparer franchises et assistance, pas seulement la prime."
      ],
      sources: [{ t: "Loi du 27 juillet 1997 sur le contrat d'assurance, articles 38 et 39 (page lue le 28 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Loi_ContratAssurance_1997-07-27_coord_2025-11-25.pdf" }, { t: "Guichet.lu, pneus d'hiver (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/vehicule-motorise/controle-technique-pneumatiques/pneus-hiver.html" }, { t: "Transports.lu, limites de vitesse (page lue le 28 décembre 2026)", u: "https://transports.public.lu/fr/conduire/code-de-la-route/respect-limitations-vitesse.html" }, { t: "Police, alcool au volant (page lue le 28 décembre 2026)", u: "https://police.public.lu/fr/legislation/code-de-la-route/alcool-au-volant.html" }, { t: "Police, que faire en cas d'accident ou de panne (page lue le 28 décembre 2026)", u: "https://police.public.lu/fr/prevention/securite-routiere/comportement-accident.html" }, { t: "Guichet.lu, dégât causé par un véhicule (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/degats-accidents/degat-vehicule.html" }, 
        { t: "Commissariat aux assurances", u: "https://www.caa.lu/fr/accueil" },
        { t: "Loi modifiée du 16 avril 2003 sur l'assurance obligatoire des véhicules (texte lu le 27 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Loi_RCVTA_2003-04-16_coord_2024-04-06.pdf" },
        { t: "Règlement grand-ducal du 11 novembre 2003, échelle bonus-malus (texte lu le 27 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Reglm_RCVTA_2003-11-11_coord_2024-04-06.pdf" },
        { t: "Loi modifiée du 27 juillet 1997 sur le contrat d'assurance, articles 38 et 39 (texte lu le 27 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Loi_ContratAssurance_1997-07-27_coord_2025-11-25.pdf" },
        { t: "Directive européenne 2021/2118, relevé de sinistres", u: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32021L2118" },
        { t: "France, contenu du relevé d'information, annexe à l'article A121-1", u: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051155686" }
      ]
    },
    {
      id: "transport",
      titre: "Transports publics gratuits",
      cat: "Mobilite",
      resume: "Gratuits dans tout le pays depuis mars 2020, mais une desserte très inégale selon les communes.",
      verifie: "2026-12-27",
      tags: ["transport", "bus", "train", "tram", "gratuit", "mobilité", "frontalier", "parking"],
      corps: [
        "Depuis le 1er mars 2020, les transports publics sont gratuits pour tous sur l'ensemble du territoire : bus, trams et trains en seconde classe, sans titre de transport à acheter. La gratuité bénéficie également aux frontaliers, mais uniquement sur la portion luxembourgeoise de leur trajet. Deux choses restent payantes : la première classe des trains et le trajet au-delà de la frontière.",
        "En première classe, comptez 3 euros pour deux heures, 6 euros la journée, 60 euros par mois ou 500 euros par an. Dans les bus transfrontaliers RegioZone, comptez 3 euros pour deux heures, 5 euros la journée, 40 euros par mois ou 360 euros par an. Le billet s'achète avant de monter, dans l'application CFL go ou aux automates des CFL. En train, la seconde classe reste gratuite jusqu'à Athus, Audun-le-Tiche et Volmerange-les-Mines.",
        "Cette gratuité pèse davantage qu'on ne le croit dans un budget familial, et peut légitimement remettre en cause l'achat d'une seconde voiture. Encore faut-il que la desserte suive : le réseau est dense autour de la capitale et le long des axes ferroviaires, mais nettement plus clairsemé dans les zones rurales, où la voiture reste souvent indispensable.",
        "Avant de choisir une commune, vérifiez donc concrètement les horaires depuis l'arrêt le plus proche, aux heures qui vous concernent, et pas seulement l'existence d'une ligne. Des parkings relais en périphérie, gratuits les premières 24 heures au Bouillon et à Kockelscheuer, permettent par ailleurs de combiner voiture et train, et d'éviter le stationnement en ville, cher et contraint."
      ],
      aRetenir: [
        "Gratuit dans tout le pays en seconde classe, sans titre de transport.",
        "Payants : la première classe et le trajet au-delà de la frontière.",
        "Vérifier la desserte réelle avant de choisir une commune.",
        "Peut remettre en cause l'achat d'une seconde voiture."
      ],
      sources: [{ t: "Ville de Luxembourg, parking relais du Bouillon (page lue le 28 décembre 2026)", u: "https://www.vdl.lu/en/getting-around/by-car/parkings-and-pr/bouillon" }, { t: "Ville de Luxembourg, parking relais de Kockelscheuer (page lue le 28 décembre 2026)", u: "https://www.vdl.lu/en/getting-around/by-car/parkings-and-pr/kockelscheuer" }, { t: "mobiliteit.lu, gratuité et tarifs (page lue le 27 décembre 2026)", u: "https://www.mobiliteit.lu/fr/tarifs-et-infos-pratiques/gratuite-et-tarifs/" }, { t: "mobiliteit.lu, frontaliers (page lue le 27 décembre 2026)", u: "https://www.mobiliteit.lu/fr/tarifs-et-infos-pratiques/frontaliers/" }, { t: "Règlement ministériel du 18 décembre 2025, tarifs des transports publics (texte lu le 27 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/rmin/2025/12/18/a626/jo" }]
    },
    {
      id: "telecom",
      titre: "Internet et téléphonie",
      cat: "Quotidien",
      resume: "Des délais très variables selon la saison, une solution provisoire à réclamer, et une médiation gratuite.",
      tags: ["internet", "fibre", "télécom", "mobile", "box", "opérateur", "ilr", "médiation", "litige", "délai"],
      corps: [
        "Les principaux opérateurs fixes sont POST, l'opérateur historique, ainsi qu'Orange, Tango, Eltrona et Luxembourg Online. La fibre couvre les localités principales, mais l'éligibilité se vérifie à l'adresse exacte, et non à la commune : dans l'ancien, le raccordement peut s'arrêter au pied de l'immeuble.",
        { h: "Des délais qui dépendent de la saison" },
        "Comptez deux à trois semaines entre la souscription et l'installation en période normale. Cette moyenne est trompeuse : les mois de forte mobilité, typiquement de juin à septembre, période des déménagements et des rentrées, allongent sensiblement les délais, parfois au-delà d'un mois. Les fins d'année et les périodes de congés produisent le même effet, pour une autre raison : le nombre de techniciens disponibles diminue.",
        "Si votre logement n'est pas encore raccordé, une intervention en deux passages peut être nécessaire, l'une pour amener la fibre, l'autre pour installer l'équipement. Chaque passage suppose votre présence, et un rendez-vous manqué peut être facturé. Faites confirmer par écrit la date et le créneau horaire, et signalez immédiatement toute particularité d'accès, comme un numéro de rue ou un nom d'interphone différent de celui du contrat.",
        { h: "Ne pas rester sans connexion" },
        "Réclamez systématiquement une solution 4G provisoire : plusieurs opérateurs en prêtent une pendant l'attente, mais rarement sans qu'on la demande. C'est le réflexe qui évite de commencer un télétravail sans connexion.",
        { h: "Choisir son offre" },
        "Les offres combinent souvent internet, ligne fixe et télévision, avec un engagement de douze à vingt-quatre mois. Une règle simple mérite d'être retenue : la montée en gamme est possible à tout moment, la descente rarement. Commencez donc petit, vous ajusterez ensuite. Prévoyez une pièce d'identité, le bail ou l'acte de propriété et vos coordonnées bancaires.",
        { h: "En cas de litige" },
        "Le service de médiation de l'Institut luxembourgeois de régulation est compétent pour les litiges avec un opérateur, et sa saisine est gratuite. Une condition est impérative : avoir adressé une réclamation écrite à l'opérateur et n'avoir obtenu aucune réponse, ou une réponse insatisfaisante. Un appel téléphonique, même suivi d'un refus explicite, ne remplit pas cette condition. Écrivez, et conservez la trace."
      ],
      aRetenir: [
        "Deux à trois semaines, mais davantage de juin à septembre.",
        "Réclamer la 4G provisoire, elle n'est pas proposée d'office.",
        "Litige : réclamation écrite d'abord, puis médiation gratuite."
      ],
      sources: [{ t: "Institut luxembourgeois de régulation, garder son numéro (page lue le 28 décembre 2026)", u: "https://www.ilr.lu/secteurs-activites/communications-electroniques/numerotation/portabilite-numeros/" }, { t: "ILR, service de médiation", u: "https://www.ilr.lu/mediation/" }]
    },
    {
      id: "langues",
      titre: "Langues et intégration",
      cat: "Quotidien",
      resume: "Trois langues administratives, l'anglais très présent au travail, et des cours publics pour adultes.",
      tags: ["langue", "luxembourgeois", "allemand", "français", "anglais", "cours", "intégration", "inl"],
      corps: [
        "Le pays fonctionne avec trois langues administratives. Le français domine dans l'administration et les commerces, l'allemand dans la presse et à l'école fondamentale, le luxembourgeois dans la vie sociale et associative. L'anglais s'est imposé dans les secteurs financier et européen, au point qu'il est possible d'y travailler durablement sans parler les trois autres.",
        "Cette souplesse a toutefois une limite nette : le luxembourgeois devient indispensable pour la naturalisation, ainsi que pour de nombreux emplois publics ou en contact avec le public. Si l'un ou l'autre figure dans vos projets, commencez tôt, car le niveau attendu demande du temps.",
        "L'Institut national des langues Luxembourg, l'INLL, propose des cours pour adultes en dix langues, dont le luxembourgeois, le français, l'allemand et l'anglais. Il organise aussi l'examen de luxembourgeois exigé pour la naturalisation : niveau B1 en compréhension orale, A2 en expression orale. Les communes et le Service de la formation des adultes proposent également des cours, parfois plus proches du domicile, avec l'avantage d'y rencontrer d'autres habitants du quartier."
      ],
      aRetenir: [
        "Trois langues administratives, plus l'anglais au travail.",
        "Le luxembourgeois conditionne la naturalisation.",
        "Cours pour adultes à l'INLL et dans les communes."
      ],
      sources: [{ t: "Guichet.lu, congé linguistique (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/formation-prof/conge-linguistique.html" }, 
        { t: "Ministère de l'Éducation nationale, Institut national des langues Luxembourg (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/formation-adultes/Institut-national-des-langues.html" },
        { t: "Institut national des langues Luxembourg, site officiel", u: "https://www.inll.lu/" },
        { t: "Ministère de l'Éducation nationale, formation des adultes (page lue le 27 décembre 2026)", u: "https://men.public.lu/fr/systeme-educatif/formation-adultes.html" }
      ]
    },
    {
      id: "nationalite",
      titre: "Nationalité luxembourgeoise",
      cat: "Administratif",
      resume: "La double nationalité est admise, mais la naturalisation suppose une résidence durable et une épreuve de langue.",
      verifie: "2026-12-26",
      tags: ["nationalité", "naturalisation", "citoyenneté", "double nationalité", "luxembourgeois", "résidence"],
      corps: [
        "Le Luxembourg admet la double nationalité : devenir luxembourgeois n'oblige pas à renoncer à sa nationalité d'origine. C'est une différence notable avec plusieurs pays voisins, et elle explique l'intérêt de nombreux résidents de longue durée pour la démarche.",
        "La voie principale est la naturalisation. Elle suppose d'être majeur et de résider légalement au Luxembourg depuis au moins cinq ans, la dernière année sans interruption. Il faut aussi réussir l'examen d'évaluation de la langue luxembourgeoise et avoir suivi le cours « Vivre ensemble au Grand-Duché de Luxembourg », ou réussi l'examen qui porte sur ce cours. La demande se dépose en personne à la commune de résidence, et la procédure est gratuite. D'autres voies existent selon la situation familiale, notamment pour les enfants nés au Luxembourg ou les personnes ayant un ascendant luxembourgeois.",
        "Une personne condamnée à une peine de prison d'une certaine durée peut se voir refuser la nationalité. Vérifiez les conditions sur la fiche officielle avant de réunir les pièces, et anticipez surtout le volet linguistique, de loin le plus long à préparer."
      ],
      aRetenir: [
        "Double nationalité admise.",
        "Examen de langue luxembourgeoise et cours « Vivre ensemble ».",
        "Cinq ans de résidence légale, la dernière année sans interruption."
      ],
      sources: [{ t: "Guichet.lu, naturalisation (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/nationalite-luxembourgeoise/acquisition-recouvrement/naturalisation.html" },
        { t: "Guichet.lu, conditions de langue et cours (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/nationalite-luxembourgeoise/acquisition-recouvrement/conditions-prealables.html" }]
    },
    {
      id: "dechets",
      titre: "Déchets et vie communale",
      cat: "Quotidien",
      resume: "La commune fournit les bacs, publie le calendrier et donne accès au centre de recyclage.",
      tags: ["déchets", "poubelle", "tri", "recyclage", "commune", "collecte", "environnement", "encombrants"],
      corps: [
        "La gestion des déchets relève entièrement de la commune : c'est elle qui fournit les bacs, publie le calendrier de collecte et donne accès au centre de recyclage. Le tri est poussé, avec des jours de collecte distincts pour les ordures ménagères, le papier et le carton, le verre, les emballages, les déchets organiques et les déchets verts.",
        "Les encombrants et les déchets spéciaux se déposent au centre de recyclage, souvent sur présentation d'un justificatif de domicile. Repérez son emplacement et ses horaires dès l'emménagement : c'est précisément le moment où l'on produit le plus de cartons et où l'on se débarrasse de mobilier.",
        "Plus largement, la commune est le guichet de quantité de services du quotidien : certificats, vignettes de stationnement résidentiel, inscriptions scolaires et périscolaires, chèque-service. Récupérer le calendrier de collecte et identifier son interlocuteur communal font partie des gestes qui évitent beaucoup de contrariétés les premières semaines."
      ],
      aRetenir: [
        "Tout passe par la commune.",
        "Repérer le centre de recyclage dès l'emménagement.",
        "Récupérer le calendrier de collecte."
      ],
      sources: [{ t: "Ville de Luxembourg, zones de stationnement payant (page lue le 28 décembre 2026)", u: "https://www.vdl.lu/en/getting-around/car/parking/paid-parking-zones" }, { t: "Ville de Luxembourg, vignette de résident (page lue le 28 décembre 2026)", u: "https://www.vdl.lu/en/getting-around/car/parking/residential-parking-permit" }, { t: "Guichet.lu, vignette de stationnement résidentiel (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/stationnement/vignette-stationnement-residentiel.html" }, { t: "Portail de l'environnement", u: "https://environnement.public.lu/fr.html" }]
    },

    // Douze fiches ajoutées le 22 décembre 2026 : la vie après l'installation (travail,
    // protection sociale, famille, vie civique, énergie). Chiffres relevés sur les
    // pages officielles citées, à cette date : chaque fiche porte « verifie ».
    {
      id: "pension",
      titre: "Retraite et pension de vieillesse",
      cat: "Travail",
      resume: "Dix ans d'assurance ouvrent le droit à 65 ans. Les années cotisées dans d'autres pays de l'Union comptent pour atteindre ce seuil.",
      verifie: "2026-12",
      tags: ["pension", "retraite", "cnap", "pension de vieillesse", "pension anticipée", "carrière", "totalisation", "achat rétroactif", "assurance volontaire", "réforme 2026", "âge de la retraite", "cotisation"],
      corps: [
        "Dans le secteur privé, la retraite relève du régime général, géré par la Caisse nationale d'assurance pension, la CNAP. Vous y cotisez automatiquement dès votre premier salaire luxembourgeois, sans aucune démarche. Ce que beaucoup de nouveaux arrivants ignorent, c'est qu'une carrière commencée ailleurs en Europe n'est pas perdue : elle se combine avec la carrière luxembourgeoise, selon des règles qu'il vaut mieux connaître bien avant le départ.",
        { h: "Les trois âges de départ" },
        "L'âge légal est fixé à 65 ans. À cet âge, la pension de vieillesse est accordée à condition de justifier d'un stage de 120 mois, soit dix ans, de périodes d'assurance obligatoire, continuée, facultative ou d'achat rétroactif. Rien n'est versé d'office : même si toutes les conditions sont réunies, il faut déposer une demande.",
        "Deux départs anticipés existent. À 57 ans, il faut 480 mois, soit quarante ans, de périodes d'assurance obligatoire uniquement, ce qui vise les carrières commencées très tôt. À 60 ans, il faut également 480 mois, mais les périodes complémentaires, par exemple les années d'études ou d'éducation des enfants, peuvent compléter le total, pourvu qu'au moins 120 mois correspondent à des périodes effectivement cotisées.",
        { h: "Ce que la réforme a changé" },
        "La réforme votée le 18 décembre 2025 n'a pas touché à l'âge légal de 65 ans ni au départ à 57 ans. Elle a relevé le taux de cotisation global de 24 % à 25,5 % au 1er janvier 2026, à parts égales entre le salarié, l'employeur et l'État, soit 8,5 % chacun. Vous l'avez vu sur votre fiche de salaire de janvier 2026.",
        "Elle a surtout allongé la durée exigée pour le départ anticipé à 60 ans. Des mois supplémentaires s'ajoutent aux 480 mois : un mois depuis le 1er juillet 2026, deux mois à partir du 1er janvier 2027, quatre en 2028, six en 2029 et huit à partir de 2030. Ces mois doivent être accomplis après avoir atteint à la fois 60 ans et 480 mois d'assurance. La personne qui totalise quarante années d'assurance obligatoire n'est pas concernée.",
        "Pour ceux qui touchent déjà une pension, la CNAP annonce une hausse de 2,3 % du montant brut à partir du 1er janvier 2027, appliquée sans démarche.",
        "Trois autres mesures méritent d'être connues. Les années d'études restent prises en compte à partir de 18 ans dans la limite de neuf années, mais la limite d'âge de 27 ans a disparu. Une pension progressive, qui permet de réduire son temps de travail tout en touchant une partie de sa pension avec l'accord de l'employeur, existe désormais dans le secteur privé. Enfin, un abattement fiscal dit de maintien dans la vie professionnelle récompense ceux qui continuent de travailler alors qu'ils pourraient déjà partir : il se demande sur MyGuichet.lu, avec un certificat de la CNAP.",
        { h: "Une carrière dans plusieurs pays" },
        "Si vous avez travaillé dans plusieurs pays de l'Union, chaque pays vous versera sa propre pension, calculée sur les seules années cotisées chez lui. Les périodes étrangères servent en revanche à ouvrir le droit : c'est le principe de la totalisation. Pour une pension luxembourgeoise, il faut au moins une année d'assurance au Luxembourg et dix ans en additionnant les périodes accomplies dans les autres États membres. En dessous d'un an, vos mois luxembourgeois ne donnent pas lieu à une pension luxembourgeoise : ils sont repris par l'autre pays.",
        "Les âges de départ diffèrent d'un pays à l'autre. Il est donc courant de toucher la part luxembourgeoise quelques années avant la part d'un autre pays, ou l'inverse, et de vivre une période avec une pension incomplète. Avec une carrière mixte, la CNAP recommande d'introduire la demande plusieurs mois avant la date de départ envisagée, le temps que les caisses étrangères transmettent leurs relevés.",
        { h: "Vérifier et compléter sa carrière" },
        "La CNAP envoie chaque année un extrait de carrière aux assurés qui n'ont pas encore de pension et qui ont cotisé au Luxembourg l'année précédente. Lisez-le : une période manquante se corrige facilement tant que les justificatifs existent, beaucoup moins vingt ans plus tard. Vous pouvez aussi demander une estimation du montant de votre future pension, par formulaire.",
        "Une interruption de carrière peut se combler. L'assurance continuée permet de cotiser volontairement après la fin d'un emploi, à condition d'avoir douze mois d'assurance obligatoire au cours des trois années précédentes et d'en faire la demande dans les six mois. L'achat rétroactif permet de racheter certaines périodes passées, notamment celles consacrées à la famille : il suppose au moins douze mois d'assurance obligatoire, de ne pas encore toucher de pension et de ne pas avoir dépassé 65 ans. Le délai de six mois de l'assurance continuée est celui que l'on manque le plus souvent, parce que personne ne vous le rappelle au moment où vous quittez votre emploi."
      ],
      aRetenir: [
        "Dix ans d'assurance pour une pension à 65 ans, et la demande n'est jamais automatique.",
        "Les années cotisées ailleurs dans l'Union ouvrent le droit, mais chaque pays paie sa part.",
        "Le départ à 60 ans exige des mois supplémentaires depuis juillet 2026, jusqu'à huit en 2030."
      ],
      sources: [{ t: "CNAP, calcul du montant brut de la pension (page lue le 27 décembre 2026)", u: "https://cnap.public.lu/fr/support/faq/montantpension/calculmontantbrutpension.html" }, { t: "CNAP, paiement sur un compte à l'étranger (page lue le 27 décembre 2026)", u: "https://cnap.public.lu/fr/support/faq/paiementpension/paiementetranger.html" }, { t: "CNAP, adaptation du régime de pension en 2026", u: "https://cnap.public.lu/fr/actualites/2026/informationsreforme202601.html" }, { t: "CNAP, ce qui change au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cnap.public.lu/fr/actualites/2026/changements2027.html" }, { t: "CNAP, pension de vieillesse à 65 ans : conditions d'attribution", u: "https://cnap.public.lu/fr/pensions/pension-vieillesse-65/pension-vieillesse-65.html" }, { t: "CNAP, carrière d'assurance dans l'Union européenne", u: "https://cnap.public.lu/fr/carriere-assurance/carriere-assurance-etranger/union-europeenne.html" }]
    },
    {
      id: "chomage",
      titre: "Perdre son emploi : chômage et ADEM",
      cat: "Travail",
      resume: "Le résident s'inscrit à l'ADEM et touche 80 % de son salaire brut, plafonné. Le frontalier est indemnisé par son pays de résidence.",
      verifie: "2026-12",
      tags: ["chômage", "adem", "licenciement", "perte d'emploi", "indemnité", "demandeur d'emploi", "allocations chômage", "frontalier", "u1", "inscription", "démission"],
      corps: [
        "Perdre son emploi au Luxembourg ne se gère pas de la même façon selon que vous y habitez ou non. Le résident s'adresse à l'Agence pour le développement de l'emploi, l'ADEM, qui l'inscrit comme demandeur d'emploi et verse l'indemnité de chômage complet. Le frontalier, lui, relève de l'organisme de son pays de résidence, même après des années de cotisations luxembourgeoises. C'est la première chose à comprendre, et la plus souvent mal comprise.",
        { h: "Qui a droit à l'indemnité" },
        "Il faut être domicilié au Luxembourg, avoir entre 16 et 64 ans, être apte au travail et disponible, et avoir travaillé au moins 26 semaines au cours des douze mois précédant l'inscription, à raison de seize heures par semaine au minimum. L'indemnité compense la perte d'un emploi que vous n'avez pas choisi de quitter : en cas de démission ou de licenciement pour faute grave, vous n'y avez en principe pas droit. Réfléchissez donc à deux fois avant de démissionner sans avoir signé ailleurs.",
        "L'inscription comme demandeur d'emploi vient en premier, la demande d'indemnité ensuite. Depuis le 1er juillet 2025, cette demande se dépose en ligne, et elle doit être introduite au plus tard dans les quatre semaines qui suivent la perte de l'emploi. Dans les faits, inscrivez-vous dès le lendemain de la fin du contrat : les jours perdus avant l'inscription ne sont pas rattrapés.",
        { h: "Combien, et pendant combien de temps" },
        "L'indemnité s'élève à 80 % du salaire brut moyen des trois mois qui précèdent le chômage, et à 85 % si vous avez un ou plusieurs enfants ouvrant droit à la modération d'impôt. Le treizième mois et les gratifications n'entrent pas dans le calcul. Les cotisations sociales et l'impôt sont ensuite retenus, comme sur un salaire.",
        "Le montant est plafonné à deux fois et demie le salaire social minimum, puis à deux fois ce salaire lorsque le chômage dépasse 182 jours sur une année, et à une fois et demie en cas de prolongation. Pour un cadre, la chute de revenu est donc bien plus forte que les 80 % affichés, et elle s'accentue après six mois. C'est la surprise la plus fréquente chez les salariés aux rémunérations élevées, qui ont intérêt à faire le calcul avant d'en avoir besoin.",
        "La durée d'indemnisation correspond au nombre de mois travaillés pendant la période de référence, dans la limite de douze mois. Des prolongations existent, notamment à partir de 50 ans pour les personnes qui justifient d'une longue affiliation à la sécurité sociale : six mois de plus avec vingt ans d'affiliation, neuf mois avec vingt-cinq ans, douze mois avec trente ans.",
        { h: "Vos obligations pendant le chômage" },
        "L'indemnité n'est pas un droit sans contrepartie. Vous devez rester disponible, vous présenter aux rendez-vous fixés par votre conseiller, répondre aux offres qui vous sont proposées et signaler toute reprise d'activité, même brève ou partielle. Un rendez-vous manqué sans motif ou un refus d'emploi jugé approprié peuvent entraîner une suspension. Prévenez également l'ADEM avant tout séjour à l'étranger.",
        { h: "Le cas des frontaliers" },
        "Si vous habitez en France, en Belgique ou en Allemagne, c'est l'organisme de votre pays de résidence qui vous indemnise, selon ses propres règles de taux et de durée, en tenant compte de vos derniers salaires luxembourgeois. Pour cela, il vous faut le formulaire U1, qui atteste vos périodes d'emploi au Luxembourg. Il est établi par l'ADEM à partir du certificat de travail rempli par votre dernier employeur, puis envoyé à votre domicile. Demandez ce certificat à l'employeur dès la fin du contrat, car tout retard de sa part retarde votre premier versement.",
        "Un frontalier peut s'inscrire en complément à l'ADEM pour être accompagné dans sa recherche d'un emploi au Luxembourg. Cette inscription ne donne droit à aucune indemnité luxembourgeoise. À l'inverse, un résident qui déménage de l'autre côté de la frontière pendant son chômage change de régime : renseignez-vous avant de signer un bail."
      ],
      aRetenir: [
        "S'inscrire à l'ADEM dès la fin du contrat, la demande d'indemnité se fait en ligne.",
        "80 % du brut, 85 % avec enfant, mais plafonné à 2,5 puis 2 fois le salaire social minimum.",
        "Le frontalier est indemnisé par son pays de résidence, avec le formulaire U1."
      ],
      sources: [{ t: "ADEM, demander l'indemnité de chômage complet en tant que salarié (page lue le 27 décembre 2026)", u: "https://adem.public.lu/fr/demandeurs-demploi/demander-indemnites-chomage/residents/salaries.html" }, { t: "Guichet.lu, indemnité de chômage complet en tant que salarié", u: "https://guichet.public.lu/fr/citoyens/travail/chomage/indemnites-chomage/residents/salarie.html" }, { t: "ADEM, frontaliers salariés", u: "https://adem.public.lu/fr/demandeurs-demploi/demander-indemnites-chomage/frontaliers/frontaliers-salaries.html" }]
    },
    {
      id: "contrat_travail",
      pages: [["lois/conventions.html", "Les conventions collectives, secteur par secteur"], ["lois/comparer.html", "Comparer avec la France et la Belgique"]],
      titre: "Contrat de travail, essai, préavis et licenciement",
      cat: "Travail",
      resume: "Le CDI est la règle. L'essai dure jusqu'à six mois, parfois douze, et le préavis dépend de l'ancienneté.",
      verifie: "2026-12",
      tags: ["contrat de travail", "cdi", "cdd", "période d'essai", "préavis", "licenciement", "démission", "indemnité de départ", "itm", "motifs", "droit du travail", "ancienneté"],
      corps: [
        "Le contrat à durée indéterminée est la forme normale de la relation de travail au Luxembourg. Le contrat à durée déterminée reste l'exception : il doit correspondre à une tâche précise et temporaire, ne peut dépasser 24 mois renouvellements compris, et ne peut être renouvelé que deux fois. Lorsque ces limites sont dépassées, le contrat est considéré comme un CDI. Dans tous les cas, exigez un contrat écrit et signé au plus tard le jour de votre entrée en service.",
        { h: "La période d'essai" },
        "L'essai n'existe que s'il est prévu par écrit dans le contrat. Sa durée minimale est de deux semaines. Sa durée maximale est de trois mois si votre niveau de formation n'atteint pas celui du certificat d'aptitude technique et professionnelle, le CATP, de six mois dans le cas général, et de douze mois lorsque le salaire mensuel brut atteint un seuil fixé à 536 euros à l'indice 100, soit environ 5 318 euros à l'indice en vigueur fin 2026. Dans un CDD, l'essai ne peut dépasser le quart de la durée du contrat. Il n'est pas renouvelable, mais une maladie le prolonge d'autant de jours que l'absence, un mois au plus.",
        "Pendant les deux premières semaines, ni vous ni l'employeur ne pouvez rompre l'essai, sauf faute grave. Ensuite, la rupture reste simple mais suppose un préavis : quatre jours par mois d'essai prévu au contrat, avec un minimum de quinze jours et un maximum d'un mois. Pour un essai de six mois, cela donne 24 jours. Le préavis doit se terminer au plus tard le dernier jour de l'essai : passé ce jour, vous êtes en contrat définitif, et l'employeur qui s'y prend trop tard doit suivre la procédure de licenciement ordinaire.",
        { h: "Préavis et indemnité de départ" },
        "Une fois l'essai passé, l'employeur qui licencie doit respecter un préavis de deux mois si vous avez moins de cinq ans d'ancienneté, de quatre mois entre cinq et dix ans, et de six mois à partir de dix ans. Le salarié qui démissionne doit la moitié : un mois, deux mois ou trois mois selon les mêmes paliers. Le préavis ne démarre pas le jour de la lettre : il court à partir du 15 du mois si la notification est faite avant cette date, et à partir du 1er du mois suivant si elle est faite après le 14. Une lettre envoyée le 16 fait donc perdre deux semaines.",
        "À partir de cinq ans d'ancienneté, le salarié licencié avec préavis a droit en plus à une indemnité de départ : un mois de salaire à partir de cinq ans, deux mois à partir de dix ans, trois mois à partir de quinze ans, six mois à partir de vingt ans, neuf mois à partir de vingt-cinq ans et douze mois à partir de trente ans. L'ancienneté s'apprécie à la fin du préavis. Dans une entreprise de moins de vingt salariés, l'employeur peut choisir de prolonger le préavis au lieu de verser cette indemnité. Elle n'est pas due en cas de licenciement pour faute grave, ni en cas de démission.",
        { h: "Contester un licenciement" },
        "La lettre de licenciement avec préavis n'a pas à indiquer de motifs, ce qui déroute beaucoup de salariés venus d'autres pays. C'est à vous de les demander, par lettre recommandée, dans le mois qui suit la notification. L'employeur dispose alors d'un mois pour vous répondre par lettre recommandée, en énonçant des motifs précis, réels et sérieux. S'il ne répond pas dans ce délai, le licenciement est abusif.",
        "Pour agir devant le tribunal du travail, vous disposez de trois mois. Ce délai court à partir de la notification du licenciement si vous n'avez pas demandé les motifs, à partir de la réponse de l'employeur s'il a répondu, ou à partir de l'expiration de son délai d'un mois s'il s'est tu. Une réclamation écrite adressée à l'employeur pendant ces trois mois interrompt le délai et en ouvre un nouveau, d'une année. Ces délais sont stricts : les laisser passer vous prive de tout recours, quelle que soit la solidité de votre dossier.",
        "L'Inspection du travail et des mines, l'ITM, renseigne gratuitement les salariés comme les employeurs sur leurs droits et contrôle l'application du droit du travail. Elle ne tranche pas les litiges individuels : seul le tribunal du travail peut déclarer un licenciement abusif et accorder des dommages et intérêts. Consultez aussi votre convention collective si votre secteur en a une, car elle peut prévoir des règles plus favorables que la loi."
      ],
      aRetenir: [
        "Essai de six mois au maximum dans le cas général, non renouvelable et écrit dans le contrat.",
        "Préavis de deux, quatre ou six mois pour l'employeur, la moitié pour le salarié.",
        "Demander les motifs par recommandé dans le mois, puis trois mois pour saisir le tribunal."
      ],
      sources: [{ t: "Guichet.lu, contrat à durée déterminée (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/ressources-humaines/contrat-convention/contrat-travail/duree-determinee.html" },  { t: "Legilux, Code du travail, articles L. 121-4, L. 124-3, L. 124-4 et L. 213-1 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2006/07/31/n2/consolide/20261219" }, { t: "Guichet.lu, voiture de société (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/voiture-societe-salarie/leasing.html" }, { t: "Contributions directes, chèques de repas (page lue le 28 décembre 2026)", u: "https://impotsdirects.public.lu/fr/archive/newsletter/2023/nl02102023.html" },{ t: "ITM, réagir à un salaire non payé (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/remuneration/a/a11.html" }, { t: "ITM, date de paiement du salaire (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/remuneration/a/a9.html" }, { t: "Guichet.lu, faillite de l'employeur, page en cours de mise à jour (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/travail/fin-contrat/faillite-employeur/indemnites-faillite-employeur.html" }, { t: "ITM, durée de la période d'essai (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/periode-essai/a/a3.html" }, { t: "ITM, période d'essai et maladie (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/periode-essai/a/a6.html" }, { t: "Guichet.lu, licenciement avec préavis", u: "https://guichet.public.lu/fr/entreprises/ressources-humaines/fin-relation-travail/licenciement-resiliation/licencier-preavis.html" }, { t: "ITM, préavis en cas de résiliation pendant la période d'essai", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/periode-essai/b/b3.html" }, { t: "Guichet.lu, demander les motifs d'un licenciement avec préavis", u: "https://guichet.public.lu/fr/citoyens/travail/fin-contrat/licenciement/motifs-licenciement.html" }]
    },
    {
      id: "handicap",
      titre: "Handicap et perte d'autonomie",
      cat: "Sante",
      verifie: "2026-12-28",
      resume: "Cartes d'invalidité, stationnement, transport à la demande, assurance dépendance : ce qui existe et où le demander.",
      tags: ["handicap", "carte d'invalidité", "carte de priorité", "mobilité réduite", "assurance dépendance", "aidant", "fauteuil roulant", "Adapto", "stationnement"],
      corps: [
        "Chaque aide a sa propre demande, et aucune n'arrive toute seule. Deux d'entre elles sont ouvertes aux frontaliers.",
        { h: "La carte d'invalidité ou de priorité" },
        "Elle est gratuite, pour les personnes atteintes d'une infirmité d'au moins 30 % qui habitent ou travaillent régulièrement au Luxembourg. La carte A va de 30 à 49 % d'invalidité physique, la carte B commence à 50 %. La carte C s'adresse à qui ne peut pas se déplacer sans une autre personne, et étend les droits à cette personne. La carte de priorité garantit une place assise et un passage prioritaire dans les files d'attente.",
        "Le formulaire s'envoie en deux exemplaires au ministère des Affaires intérieures, avec deux photos et une pièce d'identité. Un frontalier ajoute un certificat de travail. Pas besoin de certificat médical : le contrôle médical vous contacte ensuite. Avec une carte B ou C, vous ne payez pas la taxe sur votre voiture, à condition d'en faire la demande.",
        { h: "Se garer, se déplacer" },
        "La carte bleue de stationnement donne accès aux places réservées, au Luxembourg et dans toute l'Union. Elle se demande au ministère de la Mobilité, avec un certificat médical de moins de trois mois. Il faut habiter le pays, et le handicap doit en principe durer plus de six mois.",
        "Adapto est un transport gratuit sur réservation, dès 12 ans, pour qui habite le pays et ne peut définitivement pas prendre les transports publics. Une incapacité passagère, comme une jambe cassée, n'y donne pas droit.",
        { h: "L'assurance dépendance" },
        "Elle paie l'aide d'une autre personne pour se laver, aller aux toilettes, manger, s'habiller ou se déplacer. Il faut avoir besoin d'au moins trois heures et demie d'aide par semaine, pour plus de six mois. L'âge et les revenus ne comptent pas. L'aide vient d'un professionnel, payé directement par la Caisse nationale de santé, ou d'un proche, et une somme est alors versée chaque mois.",
        "Elle peut aussi prendre en charge du matériel et l'adaptation du logement, jusqu'à 35 000 euros. N'achetez rien avant l'accord : il n'y a pas de remboursement après coup.",
        "Envoyez le formulaire à la Caisse nationale de santé, avec le rapport de votre médecin, gratuit pour vous. Un évaluateur prend ensuite rendez-vous. En cas de refus, vous avez 40 jours pour faire opposition, par lettre recommandée.",
        "Un frontalier assuré au Luxembourg peut recevoir la somme mensuelle. Les soins et le matériel se demandent à la caisse de maladie du pays où il habite."
      ],
      aRetenir: [
        "Carte d'invalidité : gratuite, ouverte aussi aux frontaliers.",
        "Assurance dépendance : dès trois heures et demie d'aide par semaine, sans condition d'âge ni de revenu.",
        "Attendez l'accord avant d'acheter du matériel ou de faire des travaux."
      ],
      sources: [
        { t: "Guichet.lu, carte d'invalidité ou de priorité (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-commun/cartes-acces-priorite/carte-invalidite.html" },
        { t: "Guichet.lu, carte de stationnement (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/stationnement/carte-stationnement-handicapes.html" },
        { t: "Guichet.lu, service de transport Adapto (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/transport/transports-commun/cartes-acces-priorite/carte-mobilite-reduite-adapto.html" },
        { t: "Guichet.lu, taxe de voiture et handicap (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/leichte-sprache/transport/paiement-taxe-vehicule-automoteur.html" },
        { t: "CNS, assurance dépendance (page lue le 28 décembre 2026)", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/dependance.html" },
        { t: "Guichet.lu, demander l'assurance dépendance (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/assurance/assurance-dependance/prise-charge-dependance.html" }
      ]
    },
    {
      id: "violences",
      titre: "Violences : trouver de l'aide",
      cat: "Famille",
      verifie: "2026-12-28",
      resume: "Un numéro d'écoute jour et nuit, un centre d'accueil, et ce que la police peut faire.",
      tags: ["violence", "violence conjugale", "violence domestique", "victime", "agression", "viol", "harcèlement", "coups"],
      corps: [
        "En danger tout de suite, appelez la police au 113.",
        "Si quelqu'un regarde votre téléphone ou votre ordinateur, ouvrez cette page en navigation privée, ou effacez-la ensuite de l'historique du navigateur.",
        { h: "Parler à quelqu'un, jour et nuit" },
        "Le 20 60 10 60 est la ligne nationale pour les victimes de toutes les violences. Elle répond 24 heures sur 24, 7 jours sur 7, aux victimes et à leur entourage.",
        { h: "Se faire accueillir" },
        "Le Centre national pour victimes de violences est ouvert jour et nuit depuis mai 2026, au 3A, Val Sainte-Croix à Luxembourg. Il reçoit tout le monde, quels que soient l'âge et le genre. On y trouve une aide médicale, psychologique et juridique, et la police si vous le demandez. Des consultations juridiques gratuites y ont lieu chaque semaine.",
        { h: "Quitter ou garder le logement" },
        "Avec l'accord du procureur d'État, la police peut éloigner du domicile l'auteur des violences. En cas de divorce, le tribunal peut aussi fixer à tout moment qui garde le logement et où vivent les enfants.",
        "Si vous n'avez pas les moyens de payer un avocat, l'assistance judiciaire peut le prendre en charge. Quand la procédure vous oppose à votre conjoint, ses revenus ne sont pas comptés."
      ],
      aRetenir: [
        "Danger immédiat : 113.",
        "Écoute jour et nuit : 20 60 10 60.",
        "Accueil jour et nuit : Centre national pour victimes de violences, à Luxembourg."
      ],
      sources: [
        { t: "Gouvernement, Centre national pour victimes de violences, 4 mai 2026 (page lue le 28 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/05-mai/05-cnvv-anniversaire.html" },
        { t: "Gouvernement, violence domestique : numéros d'appel, 2020 (page lue le 28 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2020/11-novembre/10-bofferding-violence-domestique.html" },
        { t: "Gouvernement, rapport 2025 sur la lutte contre la violence (Pdf)", u: "https://gouvernement.lu/dam-assets/images-documents/actualites/2026/06-juin/26-backes-rapport-violence/document/rapport-violence-2025.pdf" },
        { t: "Guichet.lu, assistance judiciaire (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/justice/voies-recours-reglement-litiges/frais-avocat-justice/demander-assistance-judiciaire.html" }
      ]
    },
    {
      id: "probleme_travail",
      titre: "Un problème au travail",
      cat: "Travail",
      verifie: "2026-12-28",
      resume: "Harcèlement, grossesse, accident, dimanche travaillé, fiche de salaire absente : vos droits et à qui parler.",
      tags: ["harcèlement", "enceinte", "grossesse", "accident du travail", "accident de trajet", "dimanche", "fiche de salaire", "ITM", "délégation du personnel"],
      corps: [
        "Gardez une trace écrite de tout, avec les dates. Votre premier appui est la délégation du personnel, puis l'Inspection du travail et des mines, l'ITM.",
        { h: "Harcèlement moral" },
        "C'est une conduite qui, en se répétant, porte atteinte à votre dignité ou à votre santé. Prévenez l'employeur par écrit : il doit la faire cesser tout de suite, et sans que les mesures vous pénalisent. S'il ne fait rien, vous ou la délégation du personnel pouvez saisir l'ITM.",
        "Un licenciement en représailles est nul. Vous avez 15 jours pour demander au président du tribunal du travail de le constater.",
        { h: "Enceinte" },
        "L'employeur ne peut pas vous licencier dès que la grossesse est constatée par un médecin, et jusqu'à douze semaines après l'accouchement. Si la lettre arrive avant ce constat, vous avez huit jours pour envoyer un certificat par lettre recommandée. Ensuite, 15 jours pour demander au tribunal du travail d'annuler le licenciement.",
        { h: "Accident au travail ou en chemin" },
        "Prévenez l'employeur tout de suite. C'est lui qui déclare l'accident à l'Association d'assurance accident. S'il ne le fait pas, vous pouvez réclamer vous-même auprès d'elle, dans l'année. Le trajet normal entre le domicile et le travail est couvert, y compris le détour pour déposer un enfant ou pour un covoiturage régulier. Cela vaut aussi pour un frontalier assuré au Luxembourg.",
        { h: "Dimanche travaillé" },
        "Chaque heure du dimanche est majorée de 70 %. S'y ajoute un repos : une journée entière si vous avez travaillé plus de quatre heures, une demi-journée sinon. Exception : dans les hôtels, restaurants et cafés, ainsi que dans l'agriculture, la loi remplace cette majoration par deux jours de congé en plus, à partir de vingt dimanches travaillés dans l'année. Votre convention collective peut prévoir mieux.",
        { h: "Pas de fiche de salaire" },
        "L'employeur doit remettre chaque mois un décompte exact et détaillé : heures, taux et montants. À la fin du contrat, il a cinq jours pour remettre le dernier et payer ce qui reste dû."
      ],
      aRetenir: [
        "Enceinte et licenciée : 8 jours pour envoyer le certificat, 15 jours pour saisir le tribunal.",
        "Accident, même sur le trajet : prévenir l'employeur tout de suite.",
        "Dimanche : 70 % de plus et un repos, sauf dans l'hôtellerie, la restauration et l'agriculture."
      ],
      sources: [
        { t: "Legilux, Code du travail, articles L. 125-7, L. 231-6, L. 231-7, L. 246-2 à L. 246-7 et L. 337-1 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2006/07/31/n2/consolide/20261219" },
        { t: "Guichet.lu, déclarer un accident du travail ou de trajet (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/assurance/accident-maladie/risques-assures/declaration-accident-travail-trajet.html" },
        { t: "Guichet.lu, assistance judiciaire (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/justice/voies-recours-reglement-litiges/frais-avocat-justice/demander-assistance-judiciaire.html" }
      ]
    },
    {
      id: "probleme_logement",
      titre: "Un problème avec mon logement",
      cat: "Logement",
      verifie: "2026-12-28",
      resume: "Réparations refusées, moisissure, logement mis en vente, fin de bail, sous-location : ce que dit la loi au locataire.",
      tags: ["réparations", "moisissure", "humidité", "chauffage en panne", "vente du logement", "expulsion", "fin de bail", "sous-location", "juge de paix", "insalubre"],
      corps: [
        "Vous louez, et quelque chose ne va plus. La loi protège assez bien le locataire, à condition d'écrire et de continuer à payer le loyer : ne pas remplir ses obligations peut mettre fin au bail.",
        { h: "Réparations, humidité, chauffage" },
        "Le propriétaire doit livrer un logement en bon état et y faire toutes les réparations nécessaires pendant le bail. Seul le petit entretien courant est pour vous. Il répond aussi des défauts qui empêchent d'utiliser le logement, même s'il ne les connaissait pas.",
        "Prenez des photos, puis envoyez une lettre recommandée avec un délai précis. Si rien ne bouge, le juge de paix du lieu du logement peut trancher. Si des travaux urgents durent plus de quarante jours, le loyer baisse en proportion.",
        { h: "Le logement est vendu" },
        "La vente ne met pas fin à votre bail. Le nouveau propriétaire ne peut vous demander de partir que s'il veut y habiter, lui ou un proche. Il doit l'écrire par lettre recommandée dans les trois mois de l'achat, avec un délai de six mois. Vous pouvez demander au juge de paix de le prolonger, avec un départ au plus tard douze mois après la lettre.",
        { h: "Le bail arrive à sa fin" },
        "Vous n'avez pas à partir. Le bail continue tout seul, sans limite de durée. Le propriétaire ne peut y mettre fin que pour y loger lui-même ou un parent proche, si vous ne respectez pas vos obligations, ou pour un autre motif grave qu'il doit prouver.",
        { h: "Sous-louer, partager" },
        "Sous-louer est permis, sauf si votre bail l'interdit, ce qui est fréquent : relisez-le. Pour une vraie colocation, il faut l'accord du propriétaire et un pacte écrit entre colocataires. Tous répondent ensemble du loyer. Celui qui part donne trois mois de préavis et cherche un remplaçant."
      ],
      aRetenir: [
        "Écrire en recommandé, garder les preuves, continuer à payer le loyer.",
        "Vente ou fin du bail : vous n'avez pas à partir tout de suite.",
        "En cas de blocage : le juge de paix du lieu du logement."
      ],
      sources: [{ t: "Ministère du Logement, questions sur le bail (page lue le 28 décembre 2026)", u: "https://logement.public.lu/fr/proprietaire/logement-location/faq-bail-a-loyer.html" },  { t: "Legilux, loi du 28 novembre 2006 sur l'égalité de traitement (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2006/11/28/n1/jo" }, { t: "Gouvernement, Centre pour l'égalité de traitement (page lue le 28 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/articles/2008/09-septembre/10-jacobs-egalite.html" }, { t: "Legilux, Code pénal, article 561 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/code/penal/20170401" },
        { t: "Legilux, loi sur le bail à usage d'habitation, articles 2 à 2sexies, 12 et 19 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2006/09/21/n1/consolide/20261002" },
        { t: "Legilux, Code civil, articles 1717 à 1724 (page lue le 28 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/1804/03/21/n1/consolide/20261201" },
        { t: "Guichet.lu, assistance judiciaire (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/justice/voies-recours-reglement-litiges/frais-avocat-justice/demander-assistance-judiciaire.html" }
      ]
    },
    {
      id: "maladie",
      titre: "Arrêt maladie et incapacité de travail",
      cat: "Sante",
      resume: "Prévenir l'employeur le premier jour, certificat au plus tard le troisième. Le salaire est maintenu, puis la CNS prend le relais.",
      verifie: "2026-12-26",
      tags: ["arrêt maladie", "maladie", "incapacité de travail", "certificat médical", "cns", "congé maladie", "indemnité pécuniaire", "sorties", "licenciement", "78 semaines", "contrôle", "employeur"],
      corps: [
        "Tomber malade quand on est salarié au Luxembourg obéit à deux règles simples, dont le non-respect coûte cher. La première : vous devez avertir votre employeur le jour même de l'absence, par téléphone, par courriel ou par l'intermédiaire d'un proche. La seconde : un certificat médical doit lui parvenir au plus tard le troisième jour d'absence. Respectez les deux : c'est ce qui vous protège sans interruption contre le licenciement.",
        { h: "Le certificat et ses délais" },
        "Pour une absence d'un ou deux jours, l'information donnée le premier jour suffit au regard de la loi : le certificat n'est exigé qu'à partir du troisième jour, sauf si votre employeur le demande dès le premier. Dès que l'incapacité atteint trois jours ou plus, le certificat doit aussi être transmis à la Caisse nationale de santé avant la fin du troisième jour ouvré d'arrêt, le cachet de la poste faisant foi. Pour un arrêt qui commence un lundi, cela signifie un envoi au plus tard le mercredi.",
        "Le certificat comporte plusieurs volets : l'un est destiné à la caisse, un autre à l'employeur. Envoyez chaque volet à son destinataire sans attendre la fin de l'arrêt, et faites de même pour chaque prolongation. En cas d'hospitalisation en urgence, le délai pour remettre le certificat à l'employeur est porté à huit jours. Faites établir le certificat à temps : au-delà de deux jours de rétroactivité, la caisse ne le prend en compte qu'à partir de sa date. Un envoi en retard vous vaut un rappel, et une amende jusqu'à 750 euros est possible en cas de répétition.",
        { h: "Qui paie, et jusqu'à quand" },
        "Pendant la première phase, l'employeur continue de verser votre salaire complet. Cette continuation dure jusqu'à la fin du mois au cours duquel tombe votre 77e jour d'incapacité, compté sur une période de référence de dix-huit mois. Les jours se comptent en jours de calendrier, week-ends et jours fériés compris, et les arrêts successifs s'additionnent : plusieurs absences courtes pèsent autant qu'une longue.",
        "Passé ce seuil, la CNS prend le relais et vous verse directement une indemnité pécuniaire de maladie. Elle ne peut être inférieure au salaire social minimum ni dépasser cinq fois ce salaire. Le changement de payeur peut provoquer un décalage de quelques semaines dans vos rentrées d'argent, le temps que la caisse reçoive de l'employeur les données de salaire.",
        "Le droit à l'indemnité est limité à 78 semaines sur une période de référence de 104 semaines. À l'épuisement de ce droit, le contrat de travail prend fin automatiquement, sans licenciement ni préavis. Si votre arrêt se prolonge, n'attendez pas cette échéance pour examiner avec votre médecin et la caisse les autres voies possibles, comme une reprise progressive, un reclassement professionnel ou une pension d'invalidité.",
        { h: "La protection contre le licenciement" },
        "Si vous avez prévenu l'employeur le premier jour et remis le certificat au plus tard le troisième, il ne peut pas vous licencier pendant votre incapacité, dans la limite de 26 semaines à compter du premier jour d'arrêt. Un licenciement notifié pendant cette période est abusif. L'une des deux formalités suffit à déclencher la protection, avec une limite : si vous avez prévenu le premier jour mais que le certificat n'arrive pas dans les trois jours, vous n'êtes plus protégé au-delà de ces trois jours. Et un oubli de l'une ou de l'autre peut être retenu contre vous comme une négligence, parfois jusqu'à justifier un licenciement avec préavis. Au-delà de 26 semaines ininterrompues, l'employeur retrouve le droit de licencier.",
        { h: "Sorties et contrôles" },
        "Les règles de sortie sont plus strictes que dans les pays voisins, et elles s'imposent même si votre certificat a été établi à l'étranger. Aucune sortie n'est autorisée pendant les cinq premiers jours, hormis les exceptions prévues pour les soins et les repas. À partir du sixième jour, et seulement si le médecin l'a indiqué sur le certificat, vous pouvez sortir entre 10 heures et 12 heures et entre 14 heures et 18 heures.",
        "La CNS peut vous contrôler dès le premier jour, à votre domicile, entre 8 heures et 21 heures. Si vous séjournez à une autre adresse pendant l'arrêt, déclarez-la. Un séjour à l'étranger suppose une autorisation préalable de la caisse, accordée dans des cas limités et à demander au moins une semaine avant le départ. Partir se reposer dans sa famille sans autorisation expose à la suspension de l'indemnité, et c'est une erreur fréquente chez les expatriés."
      ],
      aRetenir: [
        "Enfant malade : 12 jours par enfant avant 4 ans, 18 jours de 4 à 12 ans, avec un certificat médical.",
        "Prévenir l'employeur le premier jour, certificat chez lui au plus tard le troisième.",
        "Salaire maintenu jusqu'à la fin du mois du 77e jour, puis indemnité versée par la CNS.",
        "Pas de sortie les cinq premiers jours, et pas de séjour à l'étranger sans accord de la CNS."
      ],
      sources: [{ t: "Guichet.lu, congé en cas de maladie de son enfant (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/travail/conges-jours-feries/situation-personnelle/conge-maladie-enfant.html" }, { t: "ITM, délai pour informer l'employeur de sa maladie (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/maladie/a/a1.html" }, { t: "ITM, l'employeur n'a pas été informé de la maladie (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/maladie/a/a7.html" }, { t: "CNS, déclaration d'incapacité de travail des salariés (page lue le 26 décembre 2026)", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/salaries-independants/declaration-incapacite-salarie.html" }, { t: "CNS, indemnité de maladie des salariés", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/salaries-independants/indemnite-maladie-salaries.html" }, { t: "CNS, sorties autorisées en maladie", u: "https://cns.public.lu/fr/assure/droits-demarches/dossiers-thematiques/salaries-independants/sorties-autorisees-maladie.html" }, { t: "Guichet.lu, déclaration d'une incapacité de travail", u: "https://guichet.public.lu/fr/citoyens/travail/conditions-travail/visite-medicale/incapacite-travail-reclassement/declaration-incapacite-travail.html" }]
    },
    {
      id: "conge_parental",
      titre: "Maternité, paternité et congé parental",
      cat: "Famille",
      resume: "Vingt semaines de maternité, dix jours de paternité, puis un congé parental indemnisé pour chaque parent. Tout se joue sur les délais.",
      verifie: "2026-12-26",
      tags: ["congé parental", "maternité", "congé de maternité", "paternité", "pappecongé", "naissance", "cae", "indemnité", "grossesse", "bébé", "mi-temps", "congé fractionné"],
      corps: [
        "L'arrivée d'un enfant ouvre trois droits distincts, gérés par trois interlocuteurs différents : le congé de maternité, indemnisé par la Caisse nationale de santé, le congé de paternité, payé par l'employeur, et le congé parental, indemnisé par la Caisse pour l'avenir des enfants, la CAE. Chacun a ses conditions et surtout ses délais de demande, bien plus longs qu'on ne l'imagine. C'est sur eux que les jeunes parents se font prendre.",
        { h: "Le congé de maternité" },
        "Il se compose d'un congé prénatal de huit semaines avant la date présumée de l'accouchement et d'un congé postnatal de douze semaines après la naissance. Si l'enfant naît plus tôt que prévu, les jours de congé prénatal non pris s'ajoutent au congé postnatal. S'il naît plus tard, le congé prénatal est prolongé sans que le postnatal soit raccourci.",
        "Pour être indemnisée, il faut avoir été affiliée à l'assurance maladie-maternité pendant au moins six mois au cours des douze mois précédant le congé. Une salariée arrivée au Luxembourg en cours de grossesse doit donc vérifier ce point, en sachant que les périodes d'assurance accomplies dans un autre pays de l'Union peuvent être prises en compte sur justificatif. Le certificat médical indiquant le terme prévu doit être établi par un médecin au cours des douze dernières semaines de la grossesse, puis envoyé à la CNS et à l'employeur. L'indemnité, versée directement par la caisse, correspond au salaire, dans la limite de cinq fois le salaire social minimum.",
        "Dès que l'employeur est informé de la grossesse par certificat médical, la salariée est protégée contre le licenciement, et cette protection se poursuit après la naissance. Informez-le donc par écrit, même si vous l'avez déjà dit de vive voix.",
        { h: "Les dix jours du second parent" },
        "Le congé de paternité, que l'on appelle couramment Pappecongé, est de dix jours. Il bénéficie au père comme à toute personne reconnue comme second parent, salarié ou indépendant. Vous devez informer votre employeur par écrit au moins deux mois avant les dates auxquelles vous comptez le prendre. À défaut, le congé doit être pris en une seule fois juste après la naissance, sauf accord avec l'employeur. Dans tous les cas, il se prend dans les deux mois qui suivent la naissance. Ce délai de prévenance surprend presque tout le monde : notez-le dès le début du troisième trimestre de la grossesse. Il ne s'applique pas si l'enfant naît deux mois avant le terme.",
        { h: "Le congé parental" },
        "Chaque parent dispose de son propre congé parental pour chaque enfant, et il ne peut pas le céder à l'autre. Il existe sous plusieurs formes : à plein temps pendant quatre ou six mois, à mi-temps pendant huit ou douze mois, ou fractionné, soit en quatre périodes d'un mois réparties sur vingt mois au maximum, soit à raison d'un jour par semaine pendant vingt mois. Le plein temps est un droit. Les formes à temps partiel et fractionnées supposent l'accord de l'employeur et dépendent de votre durée de travail.",
        "Pour y avoir droit, il faut être affilié à la sécurité sociale luxembourgeoise sans interruption depuis au moins douze mois avant le début du congé, sur la base d'un contrat d'au moins dix heures par semaine. Les interruptions tolérées ne dépassent pas sept jours au total. Un changement d'employeur n'interrompt pas l'affiliation s'il se fait sans trou, mais une arrivée récente dans le pays peut vous priver du premier congé.",
        "L'un des parents prend le premier congé parental directement à la suite du congé de maternité. Il doit le demander à son employeur, par lettre recommandée avec accusé de réception, au moins deux mois avant le début du congé de maternité. L'autre parent prend le second congé plus tard, en le commençant avant les six ans de l'enfant, ou douze ans en cas d'adoption, en prévenant son employeur au moins quatre mois avant le début souhaité. L'employeur ne peut pas refuser le premier congé demandé dans les délais, mais il peut reporter le second dans certains cas. La demande d'indemnité se dépose ensuite à la CAE : dans les quinze jours qui suivent la demande faite à l'employeur pour le premier congé, dans les quinze jours qui suivent sa réponse pour le second.",
        "L'indemnité est un revenu de remplacement, calculé sur la moyenne de vos revenus professionnels des douze mois qui précèdent le congé. Pour un plein temps, elle ne peut être inférieure au salaire social minimum ni dépasser cinq tiers de ce salaire, soit entre 2 771,33 et 4 618,88 euros brut par mois jusqu'au 31 décembre 2026. À partir du 1er janvier 2027, les deux limites passent à 2 876,60 et 4 794,34 euros, et la CAE adapte l'indemnité d'office, avec un premier versement majoré fin janvier. Les salaires élevés subissent donc une baisse sensible, qu'il faut chiffrer à l'avance. La CAE met un calculateur en ligne à votre disposition."
      ],
      aRetenir: [
        "Congé de paternité : prévenir l'employeur par écrit deux mois avant, sinon les dix jours se prennent d'un bloc juste après la naissance.",
        "Premier congé parental : demande deux mois avant le début du congé de maternité, quatre mois avant pour le second.",
        "Douze mois d'affiliation continue sont exigés, et l'indemnité est plafonnée à cinq tiers du salaire minimum."
      ],
      sources: [{ t: "CAE, revenu de remplacement du congé parental (page lue le 24 décembre 2026)", u: "https://cae.public.lu/fr/conge-parental/informations-generales/montants.html" }, { t: "CAE, hausse du salaire social minimum au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cae.public.lu/fr/actualites/2026/hausse-salaire-minim.html" }, { t: "CNAP, ce qui change au 1er janvier 2027 (page lue le 24 décembre 2026)", u: "https://cnap.public.lu/fr/actualites/2026/changements2027.html" }, { t: "Guichet.lu, grossesse et congé de maternité", u: "https://guichet.public.lu/fr/citoyens/travail/conges-jours-feries/situation-personnelle/conge-maternite.html" }, { t: "Guichet.lu, congé de paternité (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/situation-perso/conge-paternite.html" }, { t: "Guichet.lu, congé parental (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/travail/conges-jours-feries/situation-personnelle/conge-parental.html" }]
    },
    {
      id: "declaration_impot",
      titre: "Faire sa déclaration d'impôt",
      cat: "Impots",
      resume: "Beaucoup de salariés n'y sont pas obligés, mais y ont intérêt. Une seule date compte : le 31 décembre de l'année suivante.",
      verifie: "2026-12-26",
      tags: ["déclaration d'impôt", "impôts", "modèle 100", "décompte annuel", "modèle 163", "myguichet", "acd", "contributions", "remboursement d'impôt", "délai", "réclamation", "bulletin d'impôt"],
      corps: [
        "Au Luxembourg, l'impôt sur le salaire est retenu chaque mois par l'employeur, et pour beaucoup de salariés l'affaire s'arrête là. La déclaration annuelle n'est obligatoire que dans certains cas. Mais ne pas y être obligé ne veut pas dire ne pas y avoir intérêt : une grande partie des remboursements d'impôt ne sont jamais réclamés, simplement parce que personne ne les demande à votre place.",
        { h: "Qui est obligé de déclarer" },
        "Vous devez déposer une déclaration, sur le modèle 100, si votre revenu imposable dépasse 100 000 euros. Vous le devez aussi, à partir de 36 000 euros de revenu imposable, ou de 30 000 euros en classe 1a, lorsque vous cumulez plusieurs rémunérations soumises à retenue : deux employeurs, un salaire et une pension, ou deux conjoints imposés ensemble qui perçoivent chacun un salaire. Les couples à deux revenus sont donc très souvent concernés sans le savoir.",
        "Vous le devez encore, quel que soit le montant de vos salaires, si vous percevez plus de 600 euros nets par an de revenus qui n'ont pas subi de retenue à la source : loyers, bénéfice d'une activité indépendante, revenus étrangers. Enfin, vous devez toujours répondre si l'administration vous invite à déclarer.",
        { h: "Qui a intérêt à le faire" },
        "Si vous n'êtes pas obligé de déclarer, vous pouvez le faire volontairement pour obtenir la prise en compte de dépenses que la retenue mensuelle ignore : intérêts d'un prêt immobilier, cotisations d'assurance et de prévoyance vieillesse, épargne logement, dons, frais de garde d'enfants ou charges extraordinaires. L'année de votre arrivée ou de votre départ, un calcul annuel tourne presque toujours à votre avantage, puisque la retenue a été opérée comme si vous aviez gagné ce salaire toute l'année.",
        "Deux formulaires existent pour cela. Le décompte annuel, modèle 163, est une demande simplifiée de régularisation des retenues, réservée aux salariés et pensionnés qui ne déposent pas de déclaration. La déclaration modèle 100, plus complète, est nécessaire dès que votre situation comporte autre chose que des salaires. Dans les deux cas, si l'impôt recalculé est inférieur aux retenues, l'administration vous rembourse la différence.",
        { h: "Les délais à connaître" },
        "Depuis l'année d'imposition 2022, la déclaration doit être remise au plus tard le 31 décembre de l'année qui suit l'année concernée. L'ancienne échéance du 31 mars, encore citée un peu partout, n'a plus cours. Pour les revenus de 2025, les formulaires ont été ouverts en avril 2026 et la date limite est le 31 décembre 2026. Pour les revenus de 2026, la même règle conduit au 31 décembre 2027.",
        "Cette date n'a pas la même portée pour tout le monde. Si vous êtes obligé de déclarer, un retard vous expose à un supplément d'impôt ou à une astreinte. Si vous déclarez volontairement, c'est plus radical : une déclaration ou un décompte annuel remis après le 31 décembre n'est pas pris en compte, et aucune prolongation n'est possible. Le remboursement est alors définitivement perdu. N'attendez pas la dernière semaine de l'année.",
        { h: "Déposer, puis vérifier le bulletin" },
        "Le dépôt se fait en ligne sur MyGuichet.lu, à l'aide d'un assistant qui vous guide question par question et permet de joindre les justificatifs. Le formulaire papier reste accepté et s'envoie à votre bureau d'imposition. Rassemblez au préalable vos certificats annuels de salaire, les attestations fournies par votre banque et vos assureurs, et les justificatifs de vos revenus étrangers.",
        "Quelques mois plus tard, vous recevez un bulletin d'impôt qui fixe le montant définitif, avec un solde à payer ou à recevoir. Relisez-le ligne par ligne : une déduction oubliée ou une classe d'impôt erronée ne se corrige pas d'elle-même. Vous disposez de trois mois à compter de la notification du bulletin pour adresser une réclamation écrite au directeur des contributions. Sans réponse au bout de six mois, vous pouvez saisir le tribunal administratif. Passé le délai de trois mois, le bulletin devient définitif, même s'il contient une erreur manifeste."
      ],
      aRetenir: [
        "Obligatoire au-delà de 100 000 euros, ou dès 36 000 euros en cas de cumul de salaires.",
        "Date limite : le 31 décembre de l'année suivante, sans rattrapage pour une demande volontaire.",
        "Trois mois pour contester un bulletin d'impôt, par écrit auprès du directeur."
      ],
      sources: [{ t: "ACD, informations pour les résidents", u: "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/residents.html" }, { t: "Guichet.lu, régulariser l'impôt sur les salaires par décompte annuel", u: "https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/decompte/decompte-annuel-resident.html" }, { t: "ACD, délais des différentes voies de recours", u: "https://impotsdirects.public.lu/fr/az/d/delais/recours.html" }]
    },
    {
      id: "couple",
      titre: "Mariage et partenariat (PACS)",
      cat: "Famille",
      resume: "Deux statuts, deux calendriers fiscaux : le mariage ouvre la classe 2 dès la première année, le partenariat seulement après une année civile complète.",
      verifie: "2026-12",
      tags: ["mariage", "pacs", "partenariat", "se marier", "se pacser", "état civil", "classe 2", "imposition collective", "conjoint", "partenaire", "pacs étranger", "couple"],
      corps: [
        "Au Luxembourg, un couple peut officialiser sa situation de deux façons : le mariage civil ou la déclaration de partenariat, que tout le monde appelle PACS. Les deux se font à la commune, les deux sont ouverts quels que soient le sexe et la nationalité des intéressés, et les deux rapprochent les droits sociaux et fiscaux du couple. La différence qui surprend le plus les nouveaux arrivants tient au calendrier de l'impôt, très favorable aux mariés et nettement plus lent pour les partenaires.",
        { h: "Se marier : un dossier à déposer tôt" },
        "Le mariage se prépare auprès du service de l'état civil de la commune où l'un des deux futurs époux réside. Le dossier doit être déposé au plus tard un mois avant la date souhaitée, et il est conseillé de s'y présenter deux à trois mois à l'avance. Une fois les pièces réunies, la commune procède à une publication de dix jours, après laquelle le mariage doit être célébré dans les douze mois.",
        "Ce qui prend du temps, ce n'est pas la commune, ce sont les documents venus de l'étranger. Il faut notamment une copie intégrale de l'acte de naissance datant de moins de six mois et une preuve de célibat, qui prend pour un ressortissant étranger la forme d'un certificat de capacité matrimoniale. Tout document qui n'est rédigé ni en français, ni en allemand, ni en anglais doit être traduit par un traducteur assermenté. La liste exacte varie selon la nationalité et la commune : demandez-la avant de commander quoi que ce soit, car un acte périmé de quelques jours oblige à tout recommencer.",
        { h: "Le partenariat : simple, à condition d'habiter ensemble" },
        "La déclaration de partenariat se fait à deux, en personne, devant l'officier de l'état civil de la commune où vous avez votre domicile commun. Chaque partenaire doit résider légalement au Luxembourg et ne pas être déjà engagé dans un mariage ou un autre partenariat. L'officier vérifie les conditions, remet une attestation à chacun et transmet la déclaration au répertoire civil dans les trois jours. C'est l'inscription à ce répertoire qui rend le partenariat opposable aux tiers. Une convention réglant les questions patrimoniales peut être conclue à ce moment ou plus tard, elle n'est pas obligatoire. La déclaration donne droit à un jour de congé extraordinaire.",
        "Un partenariat conclu à l'étranger n'a pas besoin d'être refait. Si vous habitez ensemble légalement au Luxembourg, vous pouvez en demander l'inscription au répertoire civil, tenu par le Parquet général. Ce n'est pas une obligation légale, mais sans cette inscription votre partenariat n'est pas assimilé au partenariat luxembourgeois, et vous ne pouvez pas en faire valoir les effets sociaux et de droit du travail. Pour l'impôt, l'inscription n'est pas exigée : l'administration accepte un document de l'autorité étrangère qui atteste que le partenariat a existé toute l'année. Les documents délivrés par un autre État membre de l'Union sont acceptés sans apostille, ceux d'un pays tiers doivent être apostillés ou légalisés. Un mariage célébré à l'étranger se prouve, lui, par l'acte de mariage, que la commune demande dès la déclaration d'arrivée.",
        { h: "L'impôt : immédiat pour les mariés, différé pour les partenaires" },
        "Les époux résidents sont imposés collectivement en classe 2, et cela dès l'année du mariage : un couple marié en décembre relève de la classe 2 pour l'année entière. Les époux peuvent aussi opter ensemble pour une imposition individuelle, ce qui n'a d'intérêt que dans des situations particulières et mérite un calcul préalable.",
        "Pour les partenaires, rien n'est automatique. L'imposition collective n'est accordée que sur demande conjointe, et à deux conditions cumulatives : le partenariat doit avoir existé du 1er janvier au 31 décembre de l'année d'imposition, et vous devez avoir partagé un domicile commun pendant toute cette année. L'année de la déclaration de partenariat est donc toujours exclue, tout comme celle où il prend fin. Un couple qui se pacse en février 2026 ne pourra demander la classe 2 que pour l'année 2027, dans la déclaration déposée en 2028. La demande se fait dans la déclaration annuelle, signée par les deux partenaires.",
        "Deux autres effets valent d'être connus. Le partenaire survivant peut prétendre à une pension de survie comme un conjoint marié. En matière de droits de succession, en revanche, les partenaires ne sont traités comme des époux que si la déclaration de partenariat est inscrite depuis au moins trois ans au jour du décès. Un partenariat récent protège donc moins bien qu'on ne le croit, et un passage chez le notaire reste utile."
      ],
      aRetenir: [
        "Mariés : classe 2 dès l'année du mariage, quelle que soit la date.",
        "Partenaires : imposition collective sur demande, après une année civile complète de partenariat et de domicile commun.",
        "Un PACS étranger s'inscrit au répertoire civil pour produire ses effets sociaux au Luxembourg ; pour l'impôt, une attestation étrangère suffit."
      ],
      sources: [{ t: "Ministère de la Justice, questions sur le nom (page lue le 28 décembre 2026)", u: "https://mj.gouvernement.lu/dam-assets/services-aux-citoyens/faq-corrig.pdf" }, { t: "Guichet.lu, droits de succession (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/fiscalite/heritage-donation/succession/droits-succession-heritage.html" }, { t: "Guichet.lu, déclaration de partenariat (PACS)", u: "https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/partenariat-pacs/declaration-partenariat.html" }, { t: "Guichet.lu, inscription d'un partenariat étranger (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/partenariat-pacs/inscription-partenariat-etranger.html" }, { t: "Guichet.lu, préparation du mariage civil au Luxembourg", u: "https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/mariage/preparation-mariage.html" }, { t: "Administration des contributions directes, partenariat", u: "https://impotsdirects.public.lu/fr/az/p/partenariat.html" }]
    },
    {
      id: "etudes",
      titre: "Études supérieures et aides financières",
      cat: "Famille",
      resume: "L'aide de l'État se demande chaque semestre sur MyGuichet, avec une date limite ferme. Une demande tardive est refusée.",
      verifie: "2026-12",
      tags: ["études", "étudiant", "bourse", "aidefi", "cedies", "mengstudien", "prêt étudiant", "université", "frais d'inscription", "bourse de mobilité", "frontalier", "aide financière"],
      corps: [
        "Le Luxembourg finance les études supérieures par une aide que l'on appelle couramment AideFi, et que beaucoup de familles connaissent encore sous le nom de bourse Cedies. Elle ne dépend pas du pays où l'on étudie : un étudiant inscrit à Luxembourg, à Bruxelles, à Paris ou à Vienne peut y prétendre, pourvu que la formation soit reconnue et qu'il remplisse les conditions de rattachement au pays. Depuis l'année académique 2026/2027, le dispositif repose sur une nouvelle loi, celle du 6 juillet 2026, qui a modifié plusieurs règles.",
        { h: "Une aide en plusieurs morceaux" },
        "L'aide se compose de bourses, qui ne se remboursent pas, et d'un prêt. Pour 2026/2027, la bourse de base est de 1 289 euros par semestre, accordée d'office à tout étudiant éligible. La bourse de mobilité, de 1 686 euros par semestre, s'adresse à l'étudiant qui étudie hors de son pays de résidence et y paie un loyer. La bourse sur critères sociaux va de zéro à 2 500 euros par semestre selon le revenu imposable du ménage dont l'étudiant dépend. La bourse familiale ajoute 307 euros par semestre quand plusieurs enfants du même ménage suivent en même temps des études éligibles, versés en une seule fois au semestre d'été.",
        "S'y ajoutent la prise en charge des frais d'inscription, jusqu'à 3 800 euros par année académique, pour moitié en bourse et pour moitié en prêt, et un prêt étudiant de 3 250 euros par semestre à temps plein, garanti par l'État, à un taux qui ne dépasse pas 1,8 %. Le prêt n'est pas une obligation : vous pouvez accepter les bourses et le laisser de côté. Nouveauté de la réforme, une prime de réussite de 250 euros récompense l'achèvement d'un programme pour lequel l'aide a été perçue pendant au moins un semestre à partir de 2026/2027. Elle n'est pas versée d'office, il faut la demander.",
        { h: "Deux demandes par an, et des dates qui ne pardonnent pas" },
        "C'est le point qui fait perdre le plus d'argent. L'aide ne se renouvelle pas toute seule : il faut une demande par semestre, déposée sur MyGuichet par l'étudiant lui-même, avec ou sans LuxTrust ou carte d'identité électronique. Un parent peut s'en charger s'il a reçu un mandat numérique de l'étudiant. Pour 2026/2027, la demande du semestre d'hiver se déposait du 3 août au 30 novembre 2026, et celle du semestre d'été se dépose du 1er février au 31 mai 2027. Un créneau distinct, du 1er juin au 31 juillet 2027, sert à ajouter des frais d'inscription. Une demande arrivée après la date limite est refusée, sans rattrapage possible.",
        "La parade est simple : déposez dans les délais même si une pièce manque. Le dossier peut être complété dans les trois mois qui suivent la notification reçue sur MyGuichet, alors qu'une demande tardive ne peut pas être sauvée. Attention aussi aux habitudes : le calendrier a changé avec la réforme, et la date limite du semestre d'été n'est plus celle des années précédentes.",
        { h: "Résidents et enfants de frontaliers" },
        "L'étudiant qui réside au Luxembourg avec sa famille relève du cas simple. Celui qui n'y séjourne que pour ses études est en revanche considéré comme non-résident et doit en remplir les conditions. Pour l'enfant d'un travailleur frontalier, la règle la plus courante est la suivante : le parent doit travailler au Luxembourg, continuer à contribuer à l'entretien de l'étudiant, et y avoir travaillé au moins cinq ans cumulés au cours des dix années précédant la demande. D'autres voies existent, fondées sur une durée de travail plus longue ou sur la scolarité et le séjour de l'étudiant dans le pays.",
        "Les non-résidents doivent en outre demander l'aide de leur pays de résidence et joindre la réponse officielle, qu'elle soit positive ou négative. Un refus motivé par un dépôt tardif ou un dossier incomplet dans ce pays ne suffit pas : l'aide luxembourgeoise n'est alors pas accordée. Il faut donc tenir deux calendriers à la fois.",
        "Deux limites enfin. Si le revenu propre de l'étudiant dépasse en moyenne 80 % du salaire social minimum non qualifié pendant le semestre, l'aide n'est plus accordée que sous forme de prêt. Et depuis 2026/2027, les doctorats et les spécialisations médicales de troisième cycle ne sont plus éligibles. À l'Université du Luxembourg, les frais d'inscription restent modestes en comparaison internationale et sont identiques pour les étudiants étrangers, mais ils varient selon le programme : le montant figure sur la page de chaque formation."
      ],
      aRetenir: [
        "Une demande par semestre, sur MyGuichet, par l'étudiant lui-même.",
        "Passé la date limite, la demande est refusée : déposer à temps, compléter ensuite.",
        "Enfant de frontalier : cinq ans de travail du parent sur les dix dernières années, et une demande dans le pays de résidence."
      ],
      sources: [{ t: "Guichet.lu, visa D pour étudier (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/etudiant/etudiant-pays-tiers.html" }, { t: "Guichet.lu, travailler pendant ses études avec un titre de séjour étudiant (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/dam-assets/catalogue-formulaires/immigration/document/tiers/etudiant/travail-etudiant-pendant-etudes/travail-pendant-etudes-fr.pdf" },  { t: "Université du Luxembourg, se loger", u: "https://www.uni.lu/life-en/accommodation/" },{ t: "Guichet.lu, contrat d'étudiant pendant les vacances (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/travail/conditions-travail/contrat-jeunes-actifs/contrat-etudiant.html" }, { t: "MengStudien.lu, la composition de l'AideFi (page lue le 27 décembre 2026)", u: "https://mengstudien.public.lu/fr/aides-financieres/aidefi/composition.html" }, { t: "MengStudien.lu, questions fréquentes sur l'AideFi (page lue le 27 décembre 2026)", u: "https://mengstudien.public.lu/fr/aides-financieres/aidefi/faq.html" }, { t: "Guichet.lu, aide financière de l'État pour études supérieures (AideFi)", u: "https://guichet.public.lu/fr/citoyens/aides/famille-education/aides-etudes/aide-financiere.html" }, { t: "MengStudien.lu, aide financière de l'État, AideFi (page lue le 27 décembre 2026)", u: "https://mengstudien.public.lu/fr/aides-financieres/aidefi.html" }]
    },
    {
      id: "quitter",
      titre: "Quitter le Luxembourg",
      cat: "Administratif",
      resume: "Un départ se déclare à la commune au plus tard la veille. L'impôt, la voiture et la pension, eux, vous suivent encore longtemps.",
      verifie: "2026-12",
      tags: ["départ", "quitter", "déménager à l'étranger", "déclaration de départ", "partir", "expatriation", "résiliation", "impôt année de départ", "non-résident", "pension", "plaques", "retour au pays"],
      corps: [
        "On prépare son arrivée pendant des mois, et son départ en trois semaines. C'est une erreur de proportion : quitter le pays ferme certains dossiers en une signature, mais en laisse d'autres ouverts pendant un an ou plus, en particulier l'impôt. L'ordre des démarches compte autant qu'à l'arrivée.",
        { h: "La commune d'abord, comme à l'arrivée" },
        "Le départ se déclare à la commune de résidence, au plus tard la veille du jour où vous partez. La déclaration est signée par la personne qui la fait. Elle se fait aussi en ligne sur MyGuichet, avec authentification. Les modalités et les pièces demandées varient d'une commune à l'autre, vérifiez-les avant de vous déplacer. Cette déclaration vous sera redemandée ensuite, par exemple pour justifier la date de fin de résidence auprès d'une administration étrangère ou d'un assureur : conservez-en une copie.",
        "Un ressortissant de pays tiers qui part pour plus de six mois doit en outre restituer son titre de séjour luxembourgeois, en l'envoyant à la Direction générale de l'immigration.",
        { h: "L'impôt de l'année de départ" },
        "C'est le dossier qui reste ouvert le plus longtemps. Si vous partez en cours d'année, vous n'avez été résident qu'une partie de l'année, et l'imposition porte sur les revenus de cette période. La retenue à la source opérée sur votre salaire a été calculée comme si vous restiez douze mois : elle est donc souvent trop élevée, et la différence ne vous revient que si vous la réclamez, par une déclaration ou un décompte annuel. Le formulaire de déclaration prévoit une rubrique pour les contribuables résidents une partie de l'année seulement. Il est aussi possible de demander à être imposé comme si l'on avait été résident toute l'année, à condition de justifier de ses revenus annuels complets, ce qui est favorable dans certains cas et pas dans d'autres.",
        "La déclaration de l'année de départ se dépose au plus tard le 31 décembre de l'année suivante. Passé cette date, une déclaration qui n'était pas obligatoire n'est plus prise en compte, et le trop-perçu est perdu. Pensez donc à trois choses avant de partir : communiquer votre nouvelle adresse à votre bureau d'imposition, garder un compte bancaire capable de recevoir un remboursement, et conserver vos certificats de salaire. Si vous continuez à percevoir des revenus de source luxembourgeoise après le départ, un loyer ou un salaire par exemple, vous restez contribuable au Luxembourg comme non-résident pour ces revenus.",
        { h: "Sécurité sociale et pension : rien n'est perdu" },
        "Les années cotisées au Luxembourg restent acquises. Il n'y a rien à liquider au départ : le moment venu, vous demanderez votre pension auprès de l'organisme de votre pays de résidence, qui saisira la caisse luxembourgeoise pour la part qui la concerne. Un non-résident doit avoir travaillé au moins un an au Luxembourg pour toucher une pension luxembourgeoise. En deçà, les mois cotisés ne disparaissent pas, ils sont pris en compte par le ou les pays qui versent une prestation, selon les règles de coordination. Conservez votre matricule et vos derniers relevés, ils vous serviront dans vingt ans.",
        "Les allocations familiales dépendent du domicile de l'enfant au Luxembourg ou de l'activité d'un parent dans le pays. Le départ de la famille doit être signalé sans délai à la Caisse pour l'avenir des enfants, faute de quoi les montants versés à tort seront réclamés.",
        { h: "Logement, contrats et voiture" },
        "Résiliez le bail en respectant le préavis prévu au contrat, et faites coïncider l'état des lieux de sortie avec la fin réelle de l'occupation. Pour l'électricité et le gaz, relevez l'index du compteur le jour du départ et transmettez-le au fournisseur : le décompte final doit vous parvenir dans les six semaines qui suivent la résiliation. Internet, assurances et abonnements se résilient par écrit, avec la déclaration de départ comme justificatif lorsque le contrat prévoit une sortie anticipée en cas de déménagement à l'étranger.",
        "La voiture demande une démarche propre. L'exportation d'un véhicule immatriculé au Luxembourg doit être signalée à l'organisme chargé des immatriculations dans les cinq jours ouvrables, par une déclaration de mise hors circulation accompagnée des deux parties du certificat d'immatriculation. Sans cette démarche, vous restez redevable de la taxe sur les véhicules, et celle-ci n'est remboursée pour la période restante qu'après une mise hors circulation en règle. L'attestation d'exportation délivrée à cette occasion est le document que réclamera le pays où vous immatriculerez le véhicule. Prévenez enfin l'assureur, et demandez-lui votre attestation de sinistralité avant de clôturer le contrat."
      ],
      aRetenir: [
        "Déclaration de départ à la commune au plus tard la veille, copie à conserver.",
        "L'impôt de l'année de départ se régularise sur demande, jusqu'au 31 décembre de l'année suivante.",
        "Les droits à pension restent acquis et se demandent plus tard depuis le pays de résidence."
      ],
      sources: [{ t: "Guichet.lu, déclaration d'arrivée et de départ à la commune (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/changement-adresse/depart-arrivee-commune.html" }, { t: "Administration des contributions directes, informations pour les non-résidents", u: "https://impotsdirects.public.lu/fr/support/foire-aux-questions/faq-fr/non-residents.html" }, { t: "Guichet.lu, mise hors circulation définitive d'un véhicule", u: "https://guichet.public.lu/fr/citoyens/transport/transports-individuels/vehicule-motorise/vendre-retirer-vehicule/mise-hors-circulation-definitive.html" }]
    },
    {
      id: "papiers",
      titre: "Carte d'identité, passeport, papiers perdus",
      cat: "Administratif",
      verifie: "2026-12-27",
      resume: "Où les demander, combien cela coûte, et les gestes à faire tout de suite en cas de perte ou de vol.",
      tags: ["carte d'identité", "passeport", "perte", "vol", "portefeuille", "papiers", "police", "renouvellement"],
      corps: [
        "Le Luxembourg délivre une carte d'identité ou un passeport à ses ressortissants. Si vous avez une autre nationalité, c'est le consulat ou l'ambassade de votre pays qui renouvelle vos papiers, même quand vous habitez ici.",
        { h: "La carte d'identité luxembourgeoise" },
        "Elle est obligatoire à partir de 15 ans pour un Luxembourgeois qui réside au pays. Elle se demande en personne à la commune, à l'accueil de Guichet.lu, 33 avenue de la Gare à Luxembourg, ou dans son bus itinérant. Comptez 10 jours ouvrés, ou 3 jours en procédure accélérée.",
        { h: "Le passeport luxembourgeois" },
        "Il se demande à la commune et coûte 50 euros pour un adulte, avec une validité de 10 ans. Le délai est de 7 jours ouvrables, ou de 3 jours en urgence, pour 150 euros. Chaque enfant a son propre passeport. Certains pays exigent encore six mois de validité : vérifiez avant de réserver un voyage.",
        { h: "Papiers perdus ou volés" },
        "Déclarez la perte ou le vol à la police, dans un commissariat ou en ligne sur MyGuichet. Vous recevez une attestation, nécessaire pour refaire la carte. Prévenez aussi votre commune. Avec une carte luxembourgeoise, avertissez l'accueil de Guichet.lu, qui la suspend : vous avez 7 jours ouvrables pour la retrouver avant qu'elle soit annulée pour de bon.",
        "Si votre portefeuille contenait aussi vos cartes bancaires, appelez d'abord votre banque pour les bloquer."
      ],
      tableaux: [{ titre: "Prix et délais", colonnes: ["Document", "Prix", "Délai"], lignes: [["Carte d'identité, plus de 15 ans", "14 €", "10 jours ouvrés"], ["Carte d'identité, 4 à 15 ans", "10 €", "10 jours ouvrés"], ["Carte d'identité, moins de 4 ans", "5 €", "10 jours ouvrés"], ["Carte d'identité en accéléré", "45 €", "3 jours ouvrés"], ["Passeport d'adulte, 10 ans", "50 €", "7 jours ouvrables"], ["Passeport en urgence", "150 €, ou 90 € avant 4 ans", "3 jours ouvrables"]] }],
      aRetenir: [
        "Papiers perdus : police, puis commune, puis nouvelle demande.",
        "Étranger, renouvelez vos papiers auprès de votre consulat.",
        "Un enfant a son propre passeport."
      ],
      sources: [
        { t: "Guichet.lu, demander une carte d'identité (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/papiers-identite/carte-identite/demande-carte-identite.html" },
        { t: "Guichet.lu, perte ou vol de la carte d'identité (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/papiers-identite/carte-identite/perte-vol.html" },
        { t: "Guichet.lu, passeport d'un résident (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/citoyennete/papiers-identite/titre-voyage/passeport-biometrique-resident.html" }
      ]
    },
    {
      id: "coup_dur",
      titre: "Quand l'argent manque",
      cat: "Finances",
      verifie: "2026-12-27",
      resume: "Loyer en retard, dettes, pension alimentaire impayée : à qui s'adresser, et quelles aides existent.",
      tags: ["revis", "aide sociale", "office social", "dettes", "surendettement", "loyer impayé", "pension alimentaire", "difficultés", "revenu"],
      corps: [
        "N'attendez pas d'avoir plusieurs mois de retard. Le premier interlocuteur est l'office social de votre commune : il regarde à quoi vous avez droit, aide à remplir les demandes et peut avancer une aide si une prestation tarde.",
        { h: "L'office social" },
        "Toute personne qui séjourne légalement au Luxembourg a en principe droit à l'aide sociale. Elle peut prendre la forme d'un accompagnement, d'une aide financière ou matérielle, et au besoin d'un hébergement d'urgence. Un citoyen de l'Union qui n'a pas d'emploi n'a pas droit à l'aide en argent pendant ses trois premiers mois, ni tant qu'il cherche un premier emploi.",
        { h: "Le REVIS, revenu d'inclusion sociale" },
        "Il complète les revenus d'un ménage qui passe sous un seuil. Il faut en général avoir au moins 25 ans, habiter légalement au Luxembourg et être inscrit à l'ADEM si l'on peut travailler. Une personne d'un pays hors de l'Union doit en principe y avoir résidé cinq ans au cours des vingt dernières années. La demande se fait au Fonds national de solidarité.",
        { h: "Une pension alimentaire qui n'arrive pas" },
        "Si un jugement fixe la pension et que les moyens légaux n'ont rien donné, le Fonds national de solidarité peut avancer les sommes et les réclamer ensuite à l'autre parent. Il faut résider au Luxembourg depuis cinq ans sans interruption et être dans une situation économique difficile.",
        { h: "Trop de dettes" },
        "Une procédure de surendettement existe pour les particuliers domiciliés au Luxembourg. Elle commence par une phase amiable devant la Commission de médiation, puis passe devant le juge de paix si aucun accord n'est trouvé. Ne prenez pas de nouveau crédit entre-temps : cela peut vous en faire exclure."
      ],
      aRetenir: [
        "Premier réflexe : l'office social de votre commune.",
        "REVIS et pension alimentaire impayée : Fonds national de solidarité.",
        "Loyer en retard : écrivez au propriétaire et proposez un calendrier avant qu'il n'agisse."
      ],
      sources: [
        { t: "Guichet.lu, aide sociale et offices sociaux (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/famille-education/aides-sociales/aide-sociale.html" },
        { t: "Guichet.lu, REVIS (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/famille-education/revenus-modestes/revenu-inclusion-sociale-revis.html" },
        { t: "Guichet.lu, avance d'une pension alimentaire (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/famille-education/revenus-modestes/avance-recouvrement-pension-alimentaire.html" },
        { t: "Guichet.lu, surendettement d'un particulier (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/justice/surendettement/surendettement.html" }
      ]
    },
    {
      id: "separation",
      titre: "Se séparer ou divorcer",
      cat: "Famille",
      verifie: "2026-12-27",
      resume: "Deux formes de divorce, un avocat presque toujours nécessaire, et des mesures provisoires possibles dès le début.",
      tags: ["divorce", "séparation", "séparation de corps", "avocat", "garde des enfants", "juge aux affaires familiales", "médiation"],
      corps: [
        "Le Luxembourg connaît deux formes de divorce. Le choix dépend d'une seule question : êtes-vous d'accord sur tout ?",
        { h: "D'accord sur tout : le consentement mutuel" },
        "Aucune condition d'âge ni de durée du mariage. Un notaire fait l'inventaire et le partage des biens, s'il y en a. Un avocat à la Cour ou un notaire rédige ensuite une convention : logement de chacun, autorité parentale, résidence des enfants, contributions et pensions.",
        { h: "Pas d'accord : la rupture irrémédiable" },
        "L'un des conjoints, ou les deux, saisit le juge aux affaires familiales par un avocat à la Cour. Les époux sont convoqués dans les 15 jours qui suivent le dépôt des pièces, à une audience fixée au plus tard un mois et huit jours après. Les actes étrangers doivent être récents et traduits par un traducteur assermenté, et légalisés s'ils viennent d'une autorité étrangère.",
        { h: "En attendant le jugement" },
        "Le tribunal peut, à tout moment, fixer des mesures provisoires : qui garde le logement, où vivent les enfants, quelle pension est versée. Une médiation familiale est possible, et le juge peut accorder un délai d'un mois au plus pour s'y renseigner.",
        "La séparation de corps met fin à l'obligation de vivre ensemble, mais pas au mariage. Pensez aussi à l'impôt : un divorce change la classe, mais pas tout de suite."
      ],
      aRetenir: [
        "Accord complet : convention par avocat ou notaire.",
        "Désaccord : avocat à la Cour et juge aux affaires familiales.",
        "Des mesures provisoires peuvent protéger dès le début."
      ],
      sources: [
        { t: "Guichet.lu, divorce par consentement mutuel (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/separation-divorce/divorce-consentement-mutuel.html" },
        { t: "Guichet.lu, divorce pour rupture irrémédiable (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/vie-conjugale/separation-divorce/divorce-rupture-irremediable-relations-conjugales.html" }
      ]
    },
    {
      id: "deces",
      titre: "Après le décès d'un proche",
      cat: "Famille",
      verifie: "2026-12-27",
      resume: "Ce qui se fait dans les premiers jours, qui prévenir ensuite, et les aides qu'il faut demander.",
      tags: ["décès", "mort", "obsèques", "succession", "héritage", "pension de survie", "indemnité funéraire", "veuf", "veuve"],
      corps: [
        "Vous n'avez pas à tout faire seul : l'entreprise de pompes funèbres peut déclarer le décès à votre place.",
        { h: "Les premiers jours" },
        "Le médecin établit une attestation. Le décès se déclare à la commune où il a eu lieu, avec cette attestation et les papiers du défunt. La commune remet l'acte de décès et les permis pour le transport et l'inhumation. Demandez plusieurs exemplaires de l'acte : presque tous les organismes en veulent un.",
        "Un salarié a droit à un congé extraordinaire : 3 jours pour un conjoint, un partenaire, un parent, un beau-parent ou un enfant, 5 jours pour un enfant mineur, 1 jour pour un grand-parent, un petit-enfant, un frère ou une sœur.",
        { h: "Qui prévenir" },
        "La caisse de maladie, la caisse de pension, l'employeur, la banque, les assurances, l'école des enfants, et le consulat si la personne était étrangère. Pour la banque et pour un véhicule à son nom, un notaire doit établir un acte de notoriété.",
        { h: "Ce qu'il faut demander" },
        "L'indemnité funéraire est de 1 289,91 euros à l'indice actuel, dans la limite des frais payés. Envoyez les factures acquittées à la caisse de maladie du défunt, avec un extrait de l'acte de décès. La pension de survie du conjoint ou du partenaire n'est pas automatique : elle se demande à la Caisse nationale d'assurance pension, sous conditions.",
        { h: "La succession" },
        "La déclaration de succession se dépose à l'Administration de l'enregistrement dans les 6 mois d'un décès au Luxembourg. Le délai est de 8 mois si le décès a eu lieu dans un autre pays d'Europe, et plus long au-delà. Côté impôt, un veuf ou une veuve garde la classe 2 pendant trois ans, puis passe en classe 1a."
      ],
      aRetenir: [
        "Déclarer à la commune du lieu du décès, avec l'attestation du médecin.",
        "Pension de survie et indemnité funéraire : il faut les demander.",
        "Déclaration de succession : 6 mois pour un décès au Luxembourg."
      ],
      sources: [{ t: "Guichet.lu, faire une donation (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/fiscalite/heritage-donation/donation/faire-donation.html" }, 
        { t: "Guichet.lu, déclarer un décès (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/fin-vie/deces/declaration-deces.html" },
        { t: "Guichet.lu, congé extraordinaire (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/travail/conges-jours-feries/situation-personnelle/conge-extraordinaire.html" },
        { t: "Guichet.lu, indemnité funéraire (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/fin-vie/prestations-survivants/indemnite-funeraire.html" },
        { t: "Guichet.lu, pension de survie (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/fin-vie/prestations-survivants/pension-survie.html" },
        { t: "Guichet.lu, déclaration de succession (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/fin-vie/deces/declaration-succession.html" },
        { t: "Guichet.lu, impôt après le décès du conjoint (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/sante/fin-vie/deces/deces.html" }
      ]
    },
    {
      id: "titre_sejour",
      titre: "Venir d'un pays hors de l'Union",
      cat: "Administratif",
      verifie: "2026-12-27",
      resume: "Le visa avant le départ, le titre de séjour après l'arrivée, puis changer d'employeur, faire venir sa famille et renouveler.",
      tags: ["titre de séjour", "visa", "visa D", "pays tiers", "hors Union européenne", "carte bleue européenne", "regroupement familial", "immigration", "renouvellement", "résident de longue durée", "non européen"],
      corps: [
        "Cette fiche concerne les personnes qui n'ont pas la nationalité d'un pays de l'Union européenne, de l'Islande, du Liechtenstein, de la Norvège ou de la Suisse, et qui viennent pour plus de 90 jours. Tout se joue en deux temps, et l'ordre compte : une demande de visa faite depuis le Luxembourg est refusée, sauf cas exceptionnel, par exemple si vous y avez déjà un titre de séjour.",
        { h: "Avant de partir : le visa D" },
        "Demandez un visa de long séjour, le visa D, à l'ambassade du Luxembourg ou de Belgique. Précisez le titre voulu : salarié, étudiant, membre de famille. Il faut notamment un passeport, un casier judiciaire de moins de trois mois et, pour un emploi, le contrat signé et les diplômes. Comptez souvent plusieurs mois. L'employeur doit d'abord déclarer le poste à l'ADEM et obtenir un certificat qui l'autorise à recruter hors de l'Union.",
        { h: "En arrivant : trois démarches" },
        "Déclarez votre arrivée à la commune dans les 3 jours. Passez ensuite le contrôle médical : un examen chez un médecin et un dépistage de la tuberculose. Demandez enfin le titre de séjour, en ligne sur MyGuichet ou par courrier, au plus tard trois mois avant la fin de votre visa D. Le titre coûte 80 euros.",
        { h: "La carte bleue européenne" },
        "C'est le titre des emplois hautement qualifiés. Le contrat doit durer au moins six mois et prévoir un salaire annuel brut d'au moins 65 652 euros. Il faut aussi prouver ses qualifications.",
        { h: "Changer d'employeur, ou perdre son emploi" },
        "Avec un premier titre de salarié, vous ne pouvez pas changer d'employeur pendant les six premiers mois, sauf violation grave des conditions de travail. Ensuite, prévenez la Direction générale de l'immigration avant de changer : elle a 30 jours pour s'y opposer, et vous devez attendre ce délai. Une fois le titre renouvelé, cette démarche n'est plus nécessaire.",
        "Si vous perdez votre emploi, signalez-le aussi à l'immigration. Ne pas le faire peut coûter le titre de séjour.",
        { h: "Faire venir sa famille" },
        "Le conjoint ou le partenaire enregistré, âgé de plus de 18 ans, et les enfants célibataires de moins de 18 ans peuvent vous rejoindre. Il faut montrer un revenu stable et un logement adapté, avec un bail qui indique la surface. La demande se fait elle aussi à l'ambassade, avant le départ. Pour des parents à charge, il faut en principe 12 mois de séjour légal.",
        "Si vous êtes de la famille d'un citoyen de l'Union, d'autres règles s'appliquent.",
        { h: "Renouveler, puis rester" },
        "Demandez le renouvellement au plus tard deux mois avant la fin du titre. Le nouveau titre de salarié dure jusqu'à quatre ans. S'il expire pendant l'examen du dossier, vous pouvez rester et continuer à travailler en attendant la réponse. Après cinq ans de séjour légal sans interruption, vous pouvez demander le statut de résident de longue durée."
      ],
      tableaux: [{ titre: "Les délais à noter", colonnes: ["Démarche", "Quand"], lignes: [["Visa D", "Avant de partir, plusieurs mois à l'avance"], ["Déclaration d'arrivée à la commune", "Dans les 3 jours"], ["Demande de titre de séjour", "Au plus tard 3 mois avant la fin du visa D"], ["Changement d'employeur", "Prévenir, puis attendre 30 jours"], ["Renouvellement (salarié)", "Au plus tard 2 mois avant l'expiration"], ["Résident de longue durée", "Après 5 ans"]] }],
      aRetenir: [
        "Le visa D se demande avant de partir, pas depuis le Luxembourg.",
        "Commune dans les 3 jours, puis contrôle médical, puis titre de séjour.",
        "Nouvel employeur ou chômage : prévenir l'immigration."
      ],
      sources: [{ t: "ADEM, travailler quand on vient d'un pays hors de l'Union (page lue le 28 décembre 2026)", u: "https://adem.public.lu/fr/marche-emploi-luxembourg/international-dynamique/etranger.html" }, { t: "Guichet.lu, séjour de plus de 90 jours d'un citoyen de l'Union (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/immigration/union-euro/travail/sejour-travail.html" }, { t: "Guichet.lu, protection temporaire, Ukraine (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/cas-specifiques/ukraine/protection-temporaire.html" }, 
        { t: "Guichet.lu, visa D pour un salarié (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/salarie/salarie-pays-tiers.html" },
        { t: "Guichet.lu, premier titre de séjour (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/luxembourg/premier-titre-sejour.html" },
        { t: "Guichet.lu, carte bleue européenne (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/hautement-qualifie/salarie-hautement-qualifie.html" },
        { t: "Guichet.lu, regroupement familial (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/membre-famille/regroupement-familial.html" },
        { t: "Guichet.lu, renouveler un titre de salarié (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/luxembourg/renouvellement-sejour/titre-sejour/salarie/renouvellement-titre-salarie.html" },
        { t: "Guichet.lu, résident de longue durée (page lue le 27 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/immigration/vivre/luxembourg/apres-5-ans/ressortissant-tiers/statut-resident-longue-duree-ressortissant-pays-tiers.html" }
      ]
    },
    {
      id: "animaux",
      titre: "Chiens et animaux de compagnie",
      cat: "Quotidien",
      resume: "Un chien se déclare à la commune, avec puce, certificat vétérinaire et assurance. Une taxe annuelle suit, fixée par chaque commune.",
      verifie: "2026-12",
      tags: ["chien", "animaux", "animal de compagnie", "déclarer son chien", "taxe chien", "puce électronique", "vétérinaire", "laisse", "chien dangereux", "passeport européen", "rage", "chat"],
      corps: [
        "Arriver avec un chien, ou en adopter un sur place, crée une obligation que beaucoup découvrent par un courrier de la commune : au Luxembourg, tout chien doit être identifié, déclaré et assuré, et il donne lieu à une taxe annuelle. Rien de tout cela n'est compliqué, mais les pièces doivent être réunies dans un ordre précis.",
        { h: "Trois étapes, dans cet ordre" },
        "La première se passe chez le vétérinaire. Le chien doit porter une puce électronique, posée par un vétérinaire habilité au plus tard quatre mois après sa naissance, et ses données sont enregistrées dans une banque de données. Le vétérinaire établit ensuite un certificat qui mentionne la race, le sexe, la couleur de la robe, le numéro de la puce et la vaccination contre la rage en cours de validité.",
        "La deuxième est l'assurance. Vous devez pouvoir présenter une pièce attestant qu'un contrat de responsabilité civile couvre les dommages causés par le chien, conclu auprès d'un assureur agréé ou autorisé à opérer au Luxembourg. Beaucoup de contrats de responsabilité civile familiale l'incluent, mais pas tous, et un contrat étranger ne remplit pas forcément la condition : demandez une attestation écrite qui mentionne le chien.",
        "La troisième est la déclaration à la commune de résidence, muni du certificat vétérinaire et de l'attestation d'assurance. La loi fixe le délai à quatre mois à compter de la naissance du chien. La commune vous remet un récépissé, à garder précieusement : c'est la preuve de la déclaration, et le document qu'on vous demandera au prochain déménagement. Si vous arrivez de l'étranger avec un chien, vous avez un mois pour le déclarer : le plus simple est de le faire en même temps que votre propre déclaration d'arrivée.",
        { h: "La taxe et les changements de situation" },
        "Toutes les communes perçoivent une taxe annuelle sur les chiens. La loi fixe un minimum de dix euros, et chaque conseil communal détermine le montant réel, qui varie donc sensiblement d'une commune à l'autre. Les chiens d'assistance aux personnes aveugles ou handicapées et les chiens de sauvetage en sont exemptés. Le décès ou la perte du chien en cours d'année ne donne lieu à aucun remboursement.",
        "En cas de déménagement dans une autre commune, vous disposez d'un mois pour y déclarer le chien, en présentant le récépissé de l'ancienne. La taxe n'est due dans la nouvelle commune qu'à partir du 1er janvier suivant, à condition de prouver qu'elle a été payée dans la précédente. Le même délai d'un mois vaut pour la personne qui reprend un chien déjà déclaré.",
        { h: "Laisse et chiens soumis à un régime spécial" },
        "À l'intérieur des agglomérations, le chien doit être tenu en laisse. C'est aussi le cas dans les transports publics, les parties communes des immeubles, les parkings publics, les stations-service, les manifestations publiques, les terrains de sport et sur les pistes cyclables. Les communes peuvent délimiter des zones où il peut courir librement, mais ce sont des exceptions signalées, pas la règle. En dehors des agglomérations, le chien doit rester sous le contrôle de son détenteur. Les règlements communaux ajoutent souvent leurs propres dispositions sur les parcs, les aires de jeux et le ramassage des déjections.",
        "Quatre races sont classées comme susceptibles d'être dangereuses : le Staffordshire bull terrier, le Mastiff, l'American Staffordshire terrier et le Tosa, ainsi que les chiens qui leur sont assimilables par leur morphologie. Leur détention suppose une autorisation du ministre de l'Agriculture, à obtenir avant d'acquérir le chien, et des formalités supplémentaires : une formation théorique pour le détenteur, à suivre avant de demander l'autorisation, un cours de dressage sanctionné par un examen dont le diplôme vaut trois ans, et une seconde déclaration à la commune dans les dix-huit mois suivant la naissance. Ces chiens doivent être tenus en laisse en tout lieu, sauf dispense expresse inscrite dans le diplôme. Renseignez-vous avant d'acquérir ou de faire venir un tel chien, pas après.",
        { h: "Voyager avec son animal" },
        "Pour franchir une frontière au sein de l'Union avec un chien, un chat ou un furet, il faut un passeport européen pour animal de compagnie, délivré par un vétérinaire habilité, une puce électronique et une vaccination antirabique valide. La puce doit avoir été posée avant le vaccin. La première vaccination n'est possible qu'à partir de douze semaines, et il faut ensuite attendre au moins vingt et un jours avant de voyager. Un rappel fait en retard est traité comme une première vaccination, et le délai repart de zéro : c'est l'oubli qui fait annuler le plus de départs en vacances. Vers un pays hors de l'Union, les exigences sont plus lourdes et se vérifient plusieurs mois à l'avance."
      ],
      aRetenir: [
        "Puce, certificat vétérinaire, assurance, puis déclaration à la commune.",
        "Taxe annuelle fixée par la commune, dix euros au minimum, sans remboursement.",
        "En agglomération, la laisse est la règle."
      ],
      sources: [{ t: "Portail Santé, vétérinaires de garde (page lue le 28 décembre 2026)", u: "https://santesecu.public.lu/fr/urgences-gardes/services-garde/veterinaire.html" }, { t: "Guichet.lu, identification et déclaration d'un chien (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/animaux/detention-chien.html" }, { t: "Legilux, loi du 9 mai 2008 relative aux chiens", u: "https://legilux.public.lu/eli/etat/leg/loi/2008/05/09/n2/jo" }, { t: "Your Europe, voyager avec des animaux de compagnie dans l'Union", u: "https://europa.eu/youreurope/citizens/travel/carry/pets-and-other-animals/index_fr.htm" }]
    },
    {
      id: "metiers_sante",
      titre: "Travailler dans la santé",
      cat: "Travail",
      resume: "Aide-soignant, infirmier, médecin : faites d'abord reconnaître votre diplôme étranger, puis demandez l'autorisation d'exercer. Comptez 2 à 6 semaines pour une équivalence, 3 mois au plus.",
      verifie: "2026-12",
      tags: ["aide-soignant", "aide-soignante", "infirmier", "infirmière", "sage-femme", "médecin", "kinésithérapeute", "équivalence", "reconnaissance", "diplôme", "autorisation d'exercer", "hôpital", "soignant"],
      corps: [
        "Un métier de la santé ne s'exerce pas au Luxembourg sans autorisation du ministère de la Santé, même avec un diplôme et un contrat signé. La règle vaut pour l'aide-soignant, l'infirmier, la sage-femme, le kinésithérapeute, l'assistant social, le laborantin et une quinzaine d'autres métiers. Le parcours a deux temps : le diplôme, puis l'autorisation.",
        { h: "Premier temps : faire reconnaître le diplôme" },
        "Un diplôme luxembourgeois ne demande rien de plus. Un diplôme étranger doit être reconnu. Du niveau du bac ou en dessous, comme souvent pour un aide-soignant, la demande va au ministère de l'Éducation nationale. Au-dessus du bac, elle va au ministère de l'Enseignement supérieur. Elle coûte 75 euros dans les deux cas.",
        "À l'Éducation nationale, la réponse arrive en principe en 2 à 6 semaines une fois le dossier complet, et en 3 mois au plus. L'accord n'est pas automatique : on compare la durée et le contenu de votre formation. Le ministère peut demander un stage d'adaptation ou une épreuve, avec 300 euros de plus. Un refus n'est pas remboursé.",
        "Les infirmiers en soins généraux et les sages-femmes formés dans l'Union sautent cette étape si leur diplôme figure dans la liste de la directive européenne. Ils demandent directement l'autorisation.",
        { h: "Un diplôme obtenu hors de l'Union" },
        "C'est nettement plus difficile. Pour l'équivalence, le diplôme doit déjà être reconnu officiellement par un pays de l'Union, et il faut trois ans d'expérience dans ce pays. Pour un médecin aussi, la reconnaissance dans un autre pays de l'Union, avec le droit d'y exercer, vient d'abord. Il faut en plus un titre de séjour valable, ou une protection internationale.",
        { h: "Second temps : l'autorisation d'exercer" },
        "Elle se demande en ligne sur MyGuichet, même sans certificat LuxTrust. Elle coûte 75 euros, et 450 euros pour un médecin. Joignez la pièce d'identité, un casier judiciaire et une attestation de bonne santé de moins de trois mois, le diplôme et la décision de reconnaissance.",
        "La langue compte. Si votre langue maternelle n'est ni le français, ni l'allemand, ni le luxembourgeois, prouvez un niveau B2 en français ou en allemand : un diplôme obtenu dans cette langue, une expérience dans un pays où on la parle, ou un examen à l'Institut national des langues."
      ],
      aRetenir: ["D'abord la reconnaissance du diplôme, ensuite l'autorisation d'exercer.", "Infirmier ou sage-femme formé dans l'Union : souvent directement l'autorisation.", "Diplôme hors Union : il faut déjà l'avoir fait reconnaître dans un pays de l'Union."],
      sources: [
        { t: "Guichet.lu, autorisation d'exercer une profession de santé (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/creation-developpement/profession/autres-professions-liberales/profession-sante-reglementees.html" },
        { t: "Guichet.lu, équivalence de qualifications professionnelles (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/enseignement-secondaire/jeune-recemment-arrive-pays/reconnaissance-etudes/reconnaissance-equivalence-diplome.html" },
        { t: "Guichet.lu, reconnaissance d'un diplôme supérieur pour un métier réglementé (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/famille-education/etudes-superieures/reconnaissance-diplomes/reconnaissance-titres-formation-etranger-profession-reglementee.html" },
        { t: "Guichet.lu, médecin généraliste et médecin spécialiste (page lue le 28 décembre 2026)", u: "https://guichet.public.lu/fr/entreprises/sectoriel/sante/medecins/medecin-generaliste-specialiste.html" },
        { t: "Portail Santé, professions de santé réglementées (page lue le 28 décembre 2026)", u: "https://santesecu.public.lu/fr/espace-professionnel/departement-sante/professions-sante/demande-autorisation-exercer/professions-sante-reglementees.html" }
      ]
    },
    {
      id: "vote",
      titre: "Voter et participer",
      cat: "Administratif",
      resume: "Tout résident étranger peut voter aux communales, sans durée minimale de résidence. Une fois inscrit, le vote devient obligatoire.",
      verifie: "2026-12",
      tags: ["vote", "voter", "élections", "communales", "européennes", "législatives", "liste électorale", "inscription", "étranger", "droit de vote", "vote obligatoire", "je peux voter"],
      corps: [
        "Près de la moitié des habitants du pays n'ont pas la nationalité luxembourgeoise, et beaucoup ignorent qu'ils peuvent voter. Le droit existe pourtant, il est même large pour les élections communales. Il a deux particularités que l'on ne retrouve pas partout : il faut s'inscrire soi-même, et l'inscription vous engage.",
        { h: "Communales : ouvertes à tous les résidents" },
        "Les élections communales désignent le conseil de votre commune, celui qui décide des écoles, des crèches, de l'urbanisme et des taxes locales. Depuis une réforme adoptée en 2022, tout résident étranger peut y voter, qu'il soit citoyen de l'Union ou ressortissant d'un pays tiers, sans aucune durée minimale de résidence. L'ancienne condition de cinq ans a disparu. Il suffit d'avoir dix-huit ans le jour du scrutin, d'être domicilié au Luxembourg et, pour un ressortissant de pays tiers, de disposer d'un titre de séjour valable.",
        "L'inscription sur la liste électorale n'est pas automatique pour un étranger : elle se demande à la commune de résidence, ou en ligne sur MyGuichet. Elle doit être déposée au plus tard le cinquante-cinquième jour avant le scrutin, soit près de deux mois avant. C'est là que le droit se perd le plus souvent : l'intérêt pour l'élection naît pendant la campagne, alors que les listes sont déjà closes.",
        { h: "Une fois inscrit, voter est une obligation" },
        "Le vote est obligatoire au Luxembourg pour tout électeur inscrit, quelle que soit sa nationalité. Un étranger qui s'inscrit prend donc le même engagement qu'un Luxembourgeois, et il reste inscrit pour les scrutins suivants tant qu'il ne demande pas sa radiation. Sont excusés d'office les électeurs âgés de plus de soixante-quinze ans et ceux qui habitent, au moment de l'élection, une autre commune que celle où ils sont appelés à voter.",
        "Une abstention non justifiée est passible d'une amende, de 100 à 250 euros pour la première, et de 500 à 1 000 euros en cas de récidive dans les cinq ans. Un empêchement se signale par écrit, avec ses justificatifs, au procureur d'État. Et si vous savez à l'avance que vous serez absent, le vote par correspondance se demande à la commune, au plus tôt douze semaines et au plus tard vingt-cinq jours avant le scrutin, ou quarante jours si la convocation doit être envoyée à l'étranger : il n'existe pas de vote par procuration.",
        { h: "Européennes et législatives" },
        "Aux élections européennes, les citoyens d'un autre État membre de l'Union qui résident au Luxembourg peuvent voter pour les députés européens élus au Luxembourg, au nombre de six. Là encore il faut demander son inscription, avec la même échéance du cinquante-cinquième jour avant le scrutin, et la demande n'est à faire que pour la première participation. Ce choix exclut de voter aussi dans son pays d'origine pour le même scrutin. Les ressortissants de pays tiers n'ont pas ce droit.",
        "Les élections législatives, qui renouvellent la Chambre des députés, sont réservées aux personnes de nationalité luxembourgeoise âgées de dix-huit ans. Aucun résident étranger ne peut y participer, quelle que soit son ancienneté dans le pays. C'est l'une des raisons pratiques qui poussent à demander la nationalité, laquelle peut se cumuler avec celle d'origine côté luxembourgeois.",
        { h: "Le calendrier à venir" },
        "Les prochaines élections législatives sont attendues en 2028, cinq ans après celles d'octobre 2023. Les prochaines élections communales auront lieu en 2029, six ans après celles de juin 2023, et les élections européennes reviennent elles aussi en 2029, cinq ans après celles de juin 2024. Les dates exactes sont publiées sur le site officiel des élections : notez-les, puis remontez de cinquante-cinq jours pour connaître votre véritable échéance."
      ],
      aRetenir: [
        "Communales : tout résident étranger peut voter, sans durée minimale de résidence.",
        "S'inscrire au plus tard cinquante-cinq jours avant le scrutin.",
        "Une fois inscrit, le vote est obligatoire, sous peine d'amende."
      ],
      sources: [{ t: "Guichet.lu, s'inscrire sur les listes électorales pour les élections communales", u: "https://guichet.public.lu/fr/citoyens/citoyennete/elections/elections-communales/inscription-listes-electorales-communales.html" }, { t: "Site officiel des élections, élections communales", u: "https://elections.public.lu/fr/elections-communales.html" }, { t: "Site officiel des élections, conditions de l'électorat aux législatives", u: "https://elections.public.lu/fr/systeme-electoral/legislatives-mode-emploi/conditions.html" }, { t: "Legilux, loi électorale du 18 février 2003, article 90 (texte lu le 27 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2003/02/18/n2/jo" }]
    },
    {
      id: "energie",
      titre: "Électricité, gaz et aides à l'énergie",
      cat: "Logement",
      resume: "Vous choisissez votre fournisseur, pas votre réseau. Changer est gratuit, et les aides se demandent avant de commander les travaux.",
      verifie: "2026-12",
      tags: ["électricité", "gaz", "énergie", "fournisseur", "compteur", "facture", "changer de fournisseur", "klimabonus", "pompe à chaleur", "panneaux solaires", "voiture électrique", "passeport énergétique"],
      corps: [
        "En emménageant, on signe un contrat d'électricité à la hâte, souvent celui que l'ancien occupant avait, et on n'y revient plus. Le marché est pourtant ouvert, les règles protègent bien le client, et plusieurs aides de l'État tournent autour de l'énergie. Cette fiche traite des contrats et des aides. Pour les aides sous condition de revenu, comme la prime énergie, voyez la rubrique consacrée aux économies et avantages.",
        { h: "Fournisseur et gestionnaire de réseau : deux rôles" },
        "Deux acteurs interviennent, et les confondre fait perdre du temps. Le gestionnaire de réseau s'occupe du raccordement, du compteur, des relevés et de l'entretien des lignes. Il dépend de votre adresse et vous ne le choisissez pas. Le fournisseur vous vend l'énergie et vous envoie la facture, et celui-là se choisit librement. Une panne ou un problème de compteur concerne le premier, une question de prix ou de facture le second.",
        "Changer de fournisseur est gratuit, ne touche pas au raccordement et n'entraîne aucune coupure. Pour l'électricité, le gestionnaire de réseau a vingt-quatre heures au plus depuis le 1er janvier 2026 pour effectuer le changement, à partir du moment où il reçoit la demande. C'est en général le nouveau fournisseur qui se charge de résilier l'ancien contrat. Une seule réserve : un contrat à durée déterminée ne se résilie en principe pas avant son terme, et des pénalités peuvent s'appliquer. Le régulateur du secteur met en ligne un comparateur officiel des offres, à préférer aux comparaisons faites par les fournisseurs eux-mêmes.",
        { h: "Emménager et déménager" },
        "Si vous entrez dans un logement sans avoir choisi de fournisseur, vous n'êtes pas privé de courant : vous êtes alimenté par le fournisseur par défaut. Cette solution de secours est généralement plus chère, et elle est limitée à six mois pour un particulier. Ensuite, sans contrat, la fourniture s'arrête, sauf si vous démontrez qu'aucun fournisseur ne vous a accepté. Mieux vaut donc conclure un contrat dès la remise des clés.",
        "Le jour d'un déménagement, relevez vous-même l'index du compteur, photographiez-le et transmettez-le à votre fournisseur. C'est ce chiffre qui sépare votre consommation de celle du suivant. Le décompte final doit vous parvenir dans les six semaines suivant la résiliation. Sans relevé daté, la répartition se fait par estimation, rarement à votre avantage.",
        { h: "Ce que l'État prend en charge en 2026 et en 2027" },
        "Une partie de votre facture d'électricité est aujourd'hui payée par le budget de l'État, sans démarche de votre part. Depuis le 1er janvier 2026, et pour au moins trois ans, l'État finance une part importante des frais de réseau, et il prend en charge pour les ménages la contribution qui finançait auparavant les énergies renouvelables. S'y ajoute une subvention de 4 centimes par kilowattheure, toutes taxes comprises, pour les clients résidentiels consommant moins de 25 000 kilowattheures par an, appliquée du 1er août au 31 décembre 2026. Pour le gaz, une compensation de 15 centimes par mètre cube s'applique aux ménages sur la même période.",
        "Ces deux subventions sont temporaires. Une loi du 18 décembre 2026 les prolonge, aux mêmes montants, du 1er janvier au 31 décembre 2027. Rien n'est prévu au-delà de cette date à ce jour. Toutes ces aides apparaissent directement sur la facture : si vous comparez des offres, vérifiez que les prix affichés sont présentés sur la même base.",
        { h: "Rénovation, voiture électrique et passeport énergétique" },
        "Le régime Klimabonus subventionne la rénovation énergétique et les installations à énergie renouvelable. À titre d'ordre de grandeur, dans une maison individuelle, remplacer une chaudière fossile ou un chauffage électrique direct est aidé à hauteur de 10 000 euros pour une pompe à chaleur air-eau et de 12 000 euros pour une pompe géothermique. Chaque montant est majoré de 2 000 euros pour les commandes passées entre le 1er janvier 2026 et le 30 juin 2027, si la facture est établie au plus tard le 31 décembre 2028. Sans remplacement de ce type, l'aide est de 6 000 et de 8 000 euros. Une installation photovoltaïque est aidée selon sa puissance, jusqu'à 10 000 euros. La règle qui fait perdre le plus d'aides est une règle d'ordre : pour une rénovation, l'accord de principe se demande avant le début des travaux. À partir du 1er janvier 2027, une entreprise inscrite au registre prévu peut déduire l'aide directement de sa facture. L'agence publique de conseil en énergie oriente les particuliers et propose un simulateur des aides.",
        "Pour la mobilité, le régime d'aides a été prolongé pour les véhicules achetés ou pris en leasing jusqu'au 30 juin 2030. Une voiture entièrement électrique donne droit à 6 000 euros si elle consomme au plus 160 Wh par kilomètre, à 3 000 euros jusqu'à 180 Wh, ou jusqu'à 200 Wh si sa puissance ne dépasse pas 150 kW. Une voiture électrique d'occasion d'au moins trois ans, jamais immatriculée à l'étranger, donne droit à 1 500 euros. Une borne de recharge à domicile est aidée pour la moitié de son prix hors taxe, dans la limite de 750 euros, ou de 1 200 euros pour une borne intelligente. Dans un immeuble collectif, une borne simple n'est aidée que si un système collectif la gère. L'aide pour un vélo, classique ou à assistance électrique, couvre la moitié du prix hors taxe dans la limite de 600 euros, mais elle est réservée aux personnes qui bénéficient de l'allocation de vie chère ou de la prime énergie l'année de l'achat. Or ces deux aides sont remplacées au 1er janvier 2027 par un complément de vie chère, et la loi du 8 décembre 2026 ne dit pas si ce complément ouvrira droit à l'aide au vélo. À partir du 1er janvier 2027, les concessionnaires participants peuvent déduire directement l'aide de la facture d'un véhicule neuf.",
        "Dernier document à connaître, le certificat de performance énergétique, appelé passeport énergétique. Il classe un logement de A+ à I, vaut dix ans, et le vendeur ou le bailleur doit communiquer les classes qu'il indique, qui figurent aussi dans les annonces. Demandez-le avant de signer un bail : entre deux logements au même loyer, c'est lui qui annonce l'écart de charges de chauffage."
      ],
      aRetenir: [
        "Le fournisseur se choisit et se change gratuitement, le gestionnaire de réseau dépend de l'adresse.",
        "Relever et photographier le compteur le jour de l'entrée et de la sortie.",
        "Rénovation aidée : demander l'accord de principe avant de commencer les travaux."
      ],
      sources: [{ t: "Gouvernement luxembourgeois, coût annuel de l'électricité en 2026, 2 décembre 2025 (page lue le 28 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2025/12-decembre/02-delles-aides-electricite.html" }, { t: "Institut luxembourgeois de régulation, foire aux questions électricité", u: "https://www.ilr.lu/faq/electricite/" }, { t: "Ministère de l'Économie, aides étatiques pour alléger la facture d'électricité", u: "https://meco.gouvernement.lu/fr/domaines-activites/energie/marches-de-lenergie/subvention-electricite.html" }, { t: "Gouvernement luxembourgeois, aides à l'énergie prolongées en 2027, 16 décembre 2026 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/16-roth-resilienzpak.html" }, { t: "Avenant à l'accord tripartite du 29 octobre 2026 (page lue le 24 décembre 2026)", u: "https://gouvernement.lu/dam-assets/images-documents/actualites/2026/10-octobre/29-suivi-tripartite/docs/avenant-accord-tripartite-29-oct-2026.pdf" }, { t: "Legilux, loi du 18 décembre 2026, contributions de l'État à l'électricité et au gaz (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a662/jo" }, { t: "Legilux, loi du 18 décembre 2026, complément de vie chère (page lue le 24 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/18/a666/jo" }, { t: "Guichet.lu, aide financière pour les installations techniques, Klimabonus régime 2026 (page lue le 26 décembre 2026)", u: "https://guichet.public.lu/fr/citoyens/aides/logement-construction/klimabonus-2026/aide-installations-techniques.html" }, { t: "Gouvernement luxembourgeois, Klimabonus Mobilitéit 2026-2030, communiqué du 11 novembre 2026 (page lue le 27 décembre 2026)", u: "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/11-novembre/11-wilmes-klimabonus.html" }, { t: "Legilux, loi du 8 décembre 2026, aides aux véhicules à zéro émission et aux cycles (texte lu le 27 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/08/a635/jo" }, { t: "Legilux, loi du 8 décembre 2026, aides aux bornes de recharge (texte lu le 27 décembre 2026)", u: "https://legilux.public.lu/eli/etat/leg/loi/2026/12/08/a603/jo" }, { t: "ILR, loi du 1er août 2007 sur le marché de l'électricité, texte coordonné au 7 avril 2026 (texte lu le 27 décembre 2026)", u: "https://www.ilr.lu/cadre-legal/texte-coordonne-inofficiel-de-la-loi-du-1er-aout-2007/" }]
    }
  ],

  // `une` : les trois questions montrées d'abord dans chaque thème.
  faq: [
    { q: "Un jour férié tombe un samedi : est-ce que je le récupère ?", a: "Au Luxembourg, oui. Si vous ne travaillez pas le samedi, vous avez droit à un jour de congé à la place, à prendre dans les trois mois. Pour les fêtes de novembre et de décembre, l'entreprise peut aller jusqu'à fin mars si elle ne peut pas faire autrement. Pour un jour férié qui tombe un dimanche, c'est pareil. En France, il est en général perdu, sauf convention collective plus favorable. En Belgique, il est remplacé.", fiche: "conges", mots: "ferie samedi dimanche week-end weekend recuperer rattraper compensatoire perdu noel 26 decembre 1er mai" },
    { q: "Qu'est-ce qu'une convention collective, et comment savoir si j'en ai une ?", a: "C'est un accord entre employeurs et syndicats qui fixe les salaires, les congés et les primes d'une entreprise ou d'un métier. Si votre employeur l'a signée, elle vaut pour tout le personnel concerné, même sans être syndiqué. Certaines sont rendues obligatoires pour tout un secteur : banque, assurance, bâtiment, nettoyage, hôpitaux. Demandez à votre délégation du personnel ou au service du personnel, et regardez notre page « Conventions collectives », dans la rubrique « Ce que dit la loi ».", fiche: "conges", mots: "convention collective cct secteur branche accord syndicat obligation generale laquelle s'applique metier" },
    { q: "Comment trouver un logement étudiant au Luxembourg ?", a: "L'Université du Luxembourg loue des chambres à ses étudiants, mais les places sont limitées et non garanties. Regardez les conditions, les prix et les dates sur son site, avant de signer ailleurs. Cherchez en même temps une colocation ou une chambre dans le privé, aussi près d'une gare : bus, trams et trains sont gratuits.", fiche: "etudes", mots: "logement étudiant chambre résidence universitaire kot studio colocation campus belval" },
    { q: "Comment créer ma société au Luxembourg ?", a: "Demandez d'abord l'autorisation d'établissement, sur MyGuichet.lu. Ensuite, deux formes courantes : la SARL, devant notaire, avec 12 000 euros de capital au moins, ou la SARL-S, dès 1 euro et sans notaire. La House of Entrepreneurship conseille avant de se lancer. Hors Union, il faut aussi une autorisation de séjour pour indépendant.", fiche: "independant", mots: "créer société entreprise sarl sarl-s monter boîte ouvrir commerce business micro entreprise auto entrepreneur ouvrir" },
    { q: "Puis-je avoir deux emplois en même temps ?", a: "Oui, en dehors de vos heures de travail. Une clause du contrat ne peut l'interdire que pour un motif objectif, comme un conflit d'intérêts, la confidentialité ou la santé. Si le total dépasse 40 heures par semaine, vous devez le déclarer à l'Inspection du travail et des mines.", fiche: "contrat_travail", mots: "deux emplois second emploi deuxième travail cumul cumuler double" },
    { q: "Je veux changer de travail, comment démissionner ?", a: "Envoyez une lettre recommandée, ou faites signer le double par l'employeur. Le préavis est d'un mois avant cinq ans d'ancienneté, deux mois entre cinq et dix ans, trois mois après. Il commence le 15 du mois ou le 1er du mois suivant. Signez le nouveau contrat avant.", fiche: "contrat_travail", mots: "changer travail emploi démission démissionner quitter patron préavis" },
    { q: "Comment est imposée une voiture de société ?", a: "Si vous l'utilisez aussi en privé, trajet du travail compris, c'est un avantage ajouté au salaire : impôt et cotisations. Il vaut chaque mois entre 0,5 % et 2 % du prix neuf, selon le moteur et le CO2. À 1,5 %, une voiture de 29 000 euros ajoute 435 euros au salaire imposable. Un carnet de bord est l'autre méthode.", fiche: "contrat_travail", mots: "voiture société fonction service leasing avantage nature imposition impôt" },
    { q: "Combien vaut un chèque-repas ?", a: "Jusqu'à 15 euros. Vous payez 2,80 euros, et l'employeur jusqu'à 12,20 euros sans impôt pour vous. Il sert au restaurant et pour acheter à manger. L'employeur n'en donne pas toujours : regardez votre contrat.", fiche: "contrat_travail", mots: "chèque-repas chèques-repas chèque repas ticket restaurant tickets" },
    { q: "On me refuse un logement à cause de mon origine, que faire ?", a: "C'est interdit : la loi du 28 novembre 2006 couvre aussi le logement. Gardez les annonces et les messages. Le Centre pour l'égalité de traitement informe et conseille les victimes.", fiche: "probleme_logement", mots: "discrimination discriminé refuse logement origine race couleur religion handicap racisme étranger" },
    { q: "Mon voisin fait du bruit la nuit, que faire ?", a: "Parlez-lui d'abord, puis prévenez le propriétaire ou le syndic. Si cela continue, appelez la police pendant le bruit : le tapage nocturne est puni d'une amende par le Code pénal. Notez les dates et les heures. Le règlement de votre commune peut ajouter des horaires.", fiche: "probleme_logement", mots: "voisin bruit bruyant nuit tapage nocturne musique fête" },
    { q: "Mon permis vient d'un pays hors d'Europe, est-il valable ?", a: "Oui, les douze premiers mois. Dans ce délai, et après 185 jours de résidence, faites-le transcrire en permis luxembourgeois : 30 euros, sans examen pour une voiture ou une moto. Passé douze mois, il n'est plus valable ici et il faut réussir un examen.", fiche: "permis", mots: "permis conduire marocain tunisien algérien brésilien turc américain suisse anglais britannique indien étranger hors europe échanger transcrire" },
    { q: "Comment vendre ma voiture au Luxembourg ?", a: "Signez un contrat de vente avec l'acheteur, puis prévenez la SNCA dans les cinq jours ouvrables, en ligne sur MyGuichet.lu, par courrier recommandé ou au guichet. Si l'acheteur l'immatricule à l'étranger, demandez une attestation d'exportation : 19,80 euros.", fiche: "vehicule", mots: "vendre vente voiture auto vends acheteur occasion" },
    { q: "Je subis des violences à la maison, qui appeler ?", a: "En danger, la police au 113. Pour parler et être orienté, le 20 60 10 60 répond jour et nuit aux victimes et à leur entourage. Le Centre national pour victimes de violences, à Luxembourg, accueille aussi jour et nuit.", fiche: "violences", mots: "violence conjugale domestique numéro frappe bat battue agression aide victime" },
    { q: "Suis-je protégée contre le licenciement si je suis enceinte ?", a: "Oui, dès que la grossesse est constatée par un médecin et jusqu'à douze semaines après l'accouchement. Si la lettre est arrivée avant, envoyez un certificat en recommandé dans les huit jours. Vous avez ensuite 15 jours pour demander au tribunal du travail d'annuler le licenciement.", fiche: "probleme_travail", mots: "enceinte grossesse licenciée licenciement virée renvoyée" },
    { q: "Que faire après un accident du travail ou de trajet ?", a: "Prévenez votre employeur tout de suite : c'est lui qui déclare l'accident à l'Association d'assurance accident. S'il ne le fait pas, vous pouvez réclamer vous-même dans l'année. Le trajet normal entre la maison et le travail est couvert, pour un frontalier aussi.", fiche: "probleme_travail", mots: "accident travail trajet route blessé frontalier" },
    { q: "Où garer ma voiture près de chez moi ?", a: "Beaucoup de quartiers sont réservés aux riverains. Demandez une vignette de stationnement à votre commune, avec la carte grise : elle marche aussi pour une voiture de société. Le prix change d'une commune à l'autre : dans la capitale, la première est gratuite, la deuxième coûte 60 euros par an. Sans vignette, comptez de 0,50 à 2 euros l'heure, de 8 h à 18 h. Pour aller en ville, laissez la voiture dans un parking relais, puis prenez le bus ou le tram, gratuits. Au Bouillon et à Kockelscheuer, les premières 24 heures sont gratuites, puis c'est 10 euros par jour.", fiche: "dechets", mots: "garer stationner stationnement parking place vignette riverain residentiel voiture luxembourg ville" },
    { q: "Peut-on vivre au Luxembourg sans voiture ?", a: "Oui, dans la capitale, autour d'elle et le long des lignes de train : bus, trams et trains sont gratuits en seconde classe. À la campagne, c'est plus difficile. Avant de choisir un logement, regardez les horaires à l'arrêt le plus proche, aux heures où vous en avez besoin.", fiche: "transport", mots: "sans voiture auto permis bus train tram campagne vivre" },
    { q: "Un étudiant étranger peut-il travailler pendant ses études ?", a: "Avec un titre de séjour étudiant, oui : 15 heures par semaine en moyenne sur un mois. Pendant les vacances scolaires, cette limite ne s'applique pas. Les stages prévus par les études ne demandent pas d'autre autorisation. Si vous êtes citoyen de l'Union, vous n'avez pas besoin de ce titre.", fiche: "etudes", mots: "visa etudiant travailler job heures semaine titre sejour emploi etudes" },
    { q: "Combien coûte l'électricité au Luxembourg ?", a: "Comptez environ 1 000 euros par an pour un ménage qui consomme 3 900 kWh : c'était l'estimation du gouvernement pour 2026, à 25,8 centimes le kWh, aides de base comprises. Une aide de plus, 4 centimes par kWh, est déduite depuis août 2026 et toute l'année 2027. Le prix dépend du fournisseur : comparez, changer est gratuit.", fiche: "energie", mots: "prix cout tarif kwh facture courant electricite cher combien" },
    { q: "Quel impôt quand je vends ma maison ou mon appartement ?", a: "Aucun si c'est votre résidence principale, mais la vente se déclare quand même. Pour un autre bien vendu dans les cinq ans après l'achat, le gain est imposé comme un revenu, jusqu'à 42 %. Après cinq ans, 21 % au plus, et 50 000 euros de gain sont exemptés, 100 000 pour un couple imposé ensemble.", fiche: "achat", mots: "impot vente vendre maison appartement plus-value plus value immobilier speculation" },
    { q: "Je viens d'Ukraine, comment être protégé au Luxembourg ?", a: "Demandez la protection temporaire. Prenez rendez-vous en ligne sur MyGuichet, puis venez avec vos papiers d'identité au Guichet unique Ukraine, 12-14 avenue Emile Reuter à Luxembourg, ouvert le jeudi matin. Elle s'adresse surtout à ceux qui vivaient en Ukraine avant le 24 février 2022. Si vous travaillez, vous pouvez ensuite demander un titre de séjour de salarié.", fiche: "titre_sejour", mots: "ukrainien ukrainienne ukraine refugie refugiee guerre protection temporaire" },
    { q: "Une donation, combien ça coûte et qui s'en occupe ?", a: "Une donation passée devant un notaire luxembourgeois paie des droits, plus élevés quand le lien de famille est éloigné : 4,8 % entre époux, par exemple. Pour une maison ou un terrain au Luxembourg, le notaire est obligatoire, et 1 % s'ajoute. Demandez-lui le calcul avant de signer.", fiche: "deces", mots: "donation donner don heritage enfants declarer notaire droits argent maison" },
    { q: "Où se faire vacciner, et est-ce remboursé ?", a: "Chez votre médecin ou le pédiatre. Le vaccin contre la grippe est payé en entier à partir de 65 ans, pendant une grossesse ou avec certaines maladies chroniques. Les autres vaccins recommandés, comme la coqueluche, sont pris en charge par le programme national.", fiche: "sante_pratique", mots: "vacciner vaccin vaccination grippe enfant bebe rappel gratuit" },
    { q: "Y a-t-il une bibliothèque gratuite ?", a: "Oui, la Bibliothèque nationale, à Luxembourg. L'inscription est gratuite dès 14 ans, en ligne sur MyGuichet, et vaut deux ans. Vous pouvez emprunter des livres et lire en ligne si vous habitez au Luxembourg ou dans une région voisine.", fiche: "cout_vie", mots: "bibliotheque livre livres emprunter lire ebook gratuite mediatheque" },
    { q: "Combien coûte le permis de conduire ?", a: "Un timbre fiscal de 30 euros, plus l'auto-école, qui fixe ses prix : demandez plusieurs devis. Pour une voiture, il faut au moins 12 leçons de théorie et 16 de conduite, d'une heure chacune. Un examen pratique raté oblige à en reprendre 8 : demandez aussi le prix de la leçon seule.", fiche: "permis", mots: "passer permis conduire prix cout lecon lecons voiture combien cher" },
    { q: "Faut-il une vignette pour rouler en Allemagne ?", a: "Pas pour entrer dans le pays, mais pour circuler dans certaines villes, oui. Un panneau « Umwelt Zone » les signale : il faut alors une pastille de couleur sur le pare-brise, sinon l'amende est de 80 euros. Elle coûte de 5 à 10 euros dans un garage ou un centre de contrôle allemand, avec la carte grise, et vaut dans toute l'Allemagne.", fiche: "vehicule", mots: "vignette allemagne allemande pastille umweltplakette umweltzone verte rouler ecologique" },
    { q: "Change-t-on de nom après le mariage ?", a: "Pas officiellement : chacun garde son nom. Vous pouvez utiliser celui de votre conjoint dans la vie de tous les jours, et faire ajouter « époux de » ou « épouse de » sur vos papiers à la commune. Pour vraiment changer de nom, un Luxembourgeois s'adresse au ministère de la Justice ; les autres, à leur pays d'origine.", fiche: "couple", mots: "nom famille changer mariage marier marie mariee" },
    { q: "C'est quoi la fiche de retenue d'impôt ?", a: "C'est la carte d'impôt : elle indique à votre employeur votre classe et le taux à retenir sur le salaire. Elle part toute seule quand vous commencez un emploi, et arrive en trente jours ouvrables environ, par la poste ou sur MyGuichet. Rien reçu après ce délai ? Contactez le bureau RTS de votre commune et prévenez votre employeur.", fiche: "impots_classes", mots: "carte impot fiche retenue employeur recevoir recu rts" },
    { q: "Pourquoi mon salaire net est-il plus bas que le brut ?", a: "L'employeur retient les cotisations pour la santé, la retraite et la dépendance, puis l'impôt. Votre classe d'impôt change beaucoup le résultat : vérifiez-la sur votre fiche de retenue. Notre calcul du salaire net montre chaque ligne.", fiche: "impots_classes", mots: "salaire net brut bas paie payer retenue cotisations fiche" },
    { q: "Comment payer une amende de radar ?", a: "En ligne, par Payconiq, par virement ou dans un commissariat, sous 45 jours. Le montant va de 49 à 145 euros. Vous pouvez aussi contester dans ce délai, par exemple si un autre conduisait. Sans réponse, une lettre recommandée vous donne encore 45 jours.", fiche: "permis", mots: "amende radar flash flashe vitesse contravention pv avertissement taxe contester police exces" },
    { q: "Que vais-je payer sur un colis venu de loin ?", a: "Aucun droit de douane s'il vient de l'Union ; l'alcool et le tabac ont leurs propres taxes. D'un pays hors de l'Union : la TVA, plus 3 euros de douane par type d'article si l'envoi vaut 150 euros au plus, plus 2 euros de frais de traitement par type d'article, qui ne sont pas rendus si vous renvoyez l'achat. Au-dessus de 150 euros, la douane dépend du produit.", fiche: "cout_vie", mots: "colis douane taxe achat internet ligne commande chine amerique angleterre envoi livraison importer" },
    { q: "Je n'arrive plus à payer mes factures, qui peut m'aider ?", a: "L'office social de votre commune, sans attendre plusieurs mois de retard. Il regarde vos droits et peut accorder une aide. Si les dettes s'accumulent, une procédure de surendettement existe pour les habitants : elle cherche d'abord un accord avec ceux à qui vous devez de l'argent. Ne prenez pas de nouveau crédit entre-temps.", fiche: "coup_dur", mots: "payer factures facture dettes dette argent aide retard loyer difficulte surendettement fin mois" },
    { q: "Comment se marier au Luxembourg ?", a: "À la commune où l'un de vous habite. Déposez le dossier au moins un mois avant, et allez-y deux à trois mois à l'avance : les papiers de l'étranger prennent du temps. Il faut notamment un acte de naissance de moins de six mois et une preuve que vous n'êtes pas déjà marié.", fiche: "couple", mots: "marier mariage civil commune dossier papiers documents" },
    { q: "Faut-il une assurance pour louer un logement ?", a: "En pratique, oui : le propriétaire demande l'attestation avant de donner les clés. Elle couvre l'incendie, l'eau, le vol et les dégâts causés aux autres. Comparez ce qui reste à votre charge et ce qui est exclu, pas seulement le prix.", fiche: "assurance_habitation", mots: "assurance louer location locataire obligatoire appartement habitation" },
    { q: "Où un frontalier paie-t-il ses impôts ?", a: "L'impôt sur votre salaire est payé au Luxembourg, là où vous travaillez. Vous déclarez aussi ce salaire dans votre pays : il sert à calculer le taux de vos autres revenus. Au-delà de 34 jours de travail par an hors du Luxembourg, la part gagnée hors du pays n'y est plus imposée.", fiche: "frontalier", mots: "travaille habite france belgique allemagne paie paye payer impots impot declarer frontalier" },
    { q: "Combien est remboursé un rendez-vous chez le médecin ?", a: "88 % du tarif officiel pour un adulte, 100 % avant 18 ans, 80 % si le médecin vient chez vous. En général, vous payez tout, puis la CNS vous rembourse. Si le médecin propose le paiement immédiat direct, vous ne payez que votre part.", fiche: "assurance_sante", mots: "medecin docteur consultation remboursement rembourser cns part prix generaliste" },
    { q: "On m'a volé mon vélo ou mon téléphone, que faire ?", a: "Portez plainte vite, sur MyGuichet ou dans un commissariat. En ligne, c'est possible si vous ne connaissez pas le voleur et s'il n'y a eu ni violence ni blessé. Joignez une photo ou la facture. Pour votre assurance, attendez la copie du procès-verbal envoyée par le Parquet : c'est le seul papier qu'elle accepte.", fiche: "assurance_habitation", mots: "vole velo telephone vol voleur plainte police cambriole ordinateur sac bijoux" },
    { q: "J'ai mal aux dents la nuit ou le week-end, qui appeler ?", a: "Votre dentiste d'abord. S'il est fermé, appelez le 112 : il peut vous envoyer vers le dentiste de garde. Une dent cassée dans un accident se soigne à l'hôpital de garde.", fiche: "sante_pratique", mots: "dent dents dentiste urgence nuit week-end dimanche garde mal rage" },
    { q: "Quelle pharmacie est ouverte la nuit ?", a: "Une pharmacie de garde, ouverte de 8 heures jusqu'au lendemain 8 heures. La liste du jour est sur le site du Syndicat des pharmaciens luxembourgeois, que donne le Portail Santé.", fiche: "sante_pratique", mots: "pharmacie garde ouverte nuit dimanche week-end medicament ferie" },
    { q: "Mon animal est malade la nuit ou le dimanche, où aller ?", a: "Chez un vétérinaire de garde : le service dure de 8 heures jusqu'au lendemain 8 heures. Le Portail Santé renvoie vers l'association des vétérinaires, qui dit qui est de garde.", fiche: "animaux", mots: "veterinaire garde chien chat malade nuit dimanche urgence animal" },
    { q: "Combien de cigarettes et d'alcool puis-je rapporter du Luxembourg ?", a: "Pour votre usage personnel, les taxes sont déjà payées à l'achat. Les douanes regardent surtout si vous achetez pour revendre. Leurs repères par personne : 800 cigarettes ou 1 kg de tabac, 10 litres d'alcool fort, 90 litres de vin, 110 litres de bière. Même en dessous, gardez le ticket : en France, un contrôle peut porter sur d'autres indices.", fiche: "frontalier", mots: "tabac cigarette cartouche alcool biere vin ramener rapporter douane france belgique allemagne combien frontiere" },
    { q: "Je pars vivre dans un autre pays, que faire avant de quitter le Luxembourg ?", a: "Déclarez votre départ à la commune, au plus tard la veille. Résiliez le bail, l'électricité, internet et les assurances. Donnez votre nouvelle adresse au bureau d'imposition : une partie de l'impôt vous revient souvent, si vous la demandez. Signalez l'export de la voiture dans les cinq jours ouvrables.", fiche: "quitter", mots: "pars partir vivre quitter depart belgique france allemagne etranger demenager pays retour" },
    { q: "Quels sont les jours fériés au Luxembourg ?", a: "Il y en a onze. En 2027 : 1er janvier, 29 mars (lundi de Pâques), 1er mai, 6 mai (Ascension), 9 mai (journée de l'Europe), 17 mai (lundi de Pentecôte), 23 juin (fête nationale), 15 août, 1er novembre, 25 et 26 décembre. Si la fête tombe un jour où vous ne travaillez pas, vous avez un jour à la place.", fiche: "conges", mots: "jours feries ferie liste dates calendrier 2027 fete nationale paques ascension pentecote" },
    { q: "Combien d'heures travaille-t-on par semaine ?", a: "40 heures à temps plein, d'après la loi. Votre contrat ou votre convention collective peut prévoir moins. Au-delà, ce sont des heures supplémentaires.", fiche: "contrat_travail", mots: "heures semaine horaire temps plein duree travail 40" },
    { q: "Mon CDD se termine, que se passe-t-il ?", a: "Il s'arrête à la date prévue. Il peut être renouvelé deux fois, sans dépasser 24 mois en tout. Pour vous reprendre en CDD au même poste, l'employeur doit attendre un tiers de la durée du contrat. S'il ne respecte pas ces règles, le contrat devient un CDI.", fiche: "contrat_travail", mots: "cdd fin termine renouveler renouvellement duree determinee cdi contrat" },
    { q: "Les pneus d'hiver sont-ils obligatoires ?", a: "Oui dès qu'il y a de la neige, de la glace ou du verglas, sans date fixe, et aussi pour une voiture étrangère. Les pneus toutes saisons marqués M+S conviennent. Il en faut quatre. Sinon, l'amende est de 74 euros.", fiche: "assurance_auto", mots: "pneus pneu neige hiver verglas voiture obligatoire quatre saisons" },
    { q: "Quelles sont les limites de vitesse ?", a: "130 km/h sur autoroute, 110 quand il pleut, 90 hors des villes et villages, 50 dedans, 30 dans les zones 30 et les rues cyclables, 20 dans les zones de rencontre. Un panneau peut dire autre chose.", fiche: "assurance_auto", mots: "vitesse limite limitation autoroute ville rouler radar 130 90 50" },
    { q: "Combien d'alcool peut-on boire avant de conduire ?", a: "La limite est de 0,5 gramme par litre de sang, et de 0,2 pour un jeune conducteur en période de stage. Au-dessus : 145 euros et 2 points au moins. À partir de 1,2 gramme : tribunal, 6 points et jusqu'à trois ans de prison. Le plus sûr est de ne pas boire.", fiche: "assurance_auto", mots: "alcool volant conduire boire verre limite taux alcootest police" },
    { q: "Je déménage, faut-il changer l'adresse de la carte grise ?", a: "Oui, dans le mois. Le plus simple : apportez la carte grise à la commune quand vous déclarez votre nouvelle adresse. Vous pouvez aussi aller à la SNCA ou l'envoyer par courrier. Un nouveau certificat vous est donné.", fiche: "demenager", mots: "carte grise adresse changer voiture snca immatriculation demenagement" },
    { q: "Le chauffage ou une fuite d'eau, qui paie la réparation ?", a: "Le propriétaire, pour le toit, le chauffage, les sanitaires, les tuyaux et tout ce qui est usé par le temps. Le locataire paie les petites réparations et l'entretien courant. Prévenez le propriétaire tout de suite par écrit, avec des photos. S'il y a des dégâts, prévenez aussi votre assurance.", fiche: "probleme_logement", mots: "fuite eau chauffage panne chaudiere reparation reparer payer tuyau toit robinet" },
    { q: "Comment faire un PACS au Luxembourg ?", a: "Allez à deux, en personne, à la commune où vous habitez ensemble. Il faut résider légalement au Luxembourg et n'être ni marié ni déjà pacsé. Chacun reçoit une attestation. L'impôt à deux ne vient qu'après une année civile entière de PACS et d'adresse commune.", fiche: "couple", mots: "pacser pacs partenariat declaration commune" },
    { q: "Quand sont les vacances scolaires ?", a: "Pour 2026-2027 : Noël du 19 décembre au 3 janvier, carnaval du 6 au 14 février, Pâques du 27 mars au 11 avril, Pentecôte du 29 mai au 6 juin, été du 16 juillet au 14 septembre 2027. La Toussaint suivante va du 30 octobre au 7 novembre 2027.", fiche: "ecole", mots: "vacances scolaires dates calendrier noel carnaval paques pentecote ete toussaint conge ecole rentree" },
    { q: "C'est quoi un médecin référent ou médecin traitant ?", a: "C'est le médecin que vous voyez en premier : il tient votre dossier et vous envoie chez un spécialiste si besoin. Vous le choisissez librement, avec son accord. Remplissez ensemble la déclaration, il l'envoie à la CNS, qui vous confirme la date de début.", fiche: "sante_pratique", mots: "medecin traitant referent declarer declaration choisir avoir" },
    { q: "Mon enfant a 18 ans, est-il encore assuré avec moi ?", a: "Oui, jusqu'à 29 ans compris, si ses ressources restent sous le minimum garanti pour une personne seule. À partir de 30 ans, seulement s'il fait des études supérieures et si la CNS l'accepte. Pour un enfant majeur, ce n'est pas automatique : contactez la CNS.", fiche: "assurance_sante", mots: "fils fille majeur 18 ans 20 ans 25 ans assure coassure coassurance cns maladie encore parent" },
    { q: "Suis-je couvert si je tombe malade en vacances à l'étranger ?", a: "Oui dans l'Union européenne, en Norvège, en Islande, au Liechtenstein et en Suisse, ainsi qu'en Macédoine, au Monténégro, en Serbie et au Royaume-Uni, avec la carte européenne d'assurance maladie. Vérifiez sa date avant de partir et commandez-la au moins trois semaines avant. S'il est trop tard, demandez un certificat provisoire sur MyGuichet. Pour les autres pays, regardez avant le départ ce que la CNS prend en charge.", fiche: "assurance_sante", mots: "vacances voyage etranger couvert carte europeenne malade partir pars hopital assurance" },
    { q: "Comment résilier mon assurance auto ou habitation ?", a: "Une fois par an, à la date anniversaire du contrat, avec une lettre recommandée envoyée au moins trente jours avant. Si l'avis de prime n'indique pas la date limite, vous pouvez encore résilier jusqu'à soixante jours après l'échéance. Pour la voiture, souscrivez la nouvelle assurance avant de quitter l'ancienne : elle est obligatoire.", fiche: "assurance_auto", mots: "resilier resiliation changer assurance assureur auto voiture habitation preavis echeance quitter arreter" },
    { q: "Puis-je garder mon numéro de téléphone si je change d'opérateur ?", a: "Oui, fixe ou mobile, entre opérateurs du Luxembourg. Demandez-le au nouvel opérateur. Ce droit concerne les numéros luxembourgeois, pas un numéro français, belge ou allemand.", fiche: "telecom", mots: "garder conserver numero telephone portable mobile operateur francais belge changer portabilite" },
    { q: "Combien de temps faut-il pour obtenir un titre de séjour ?", a: "Le plus souvent plusieurs mois. Le délai dépend du motif : travail, études, famille. Déposez un dossier complet, avant de venir au Luxembourg.", fiche: "titre_sejour", mots: "temps delai attendre attente carte sejour visa duree combien mois reponse" },
    { q: "Peut-on trouver un travail sans parler français ?", a: "Oui, dans certains métiers. L'anglais est très présent dans les entreprises internationales. Beaucoup de postes demandent pourtant le français ou l'allemand, et la fonction publique souvent les trois langues du pays. L'Institut national des langues et les communes proposent des cours pour adultes.", fiche: "langues", mots: "trouver travail emploi travailler sans parler francais allemand anglais langue" },
    { q: "Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?", a: "Pas d'office. Demandez l'équivalence au ministère de l'Éducation nationale : 75 euros, réponse en 2 à 6 semaines en principe, 3 mois au plus. Un stage ou une épreuve peut être exigé, pour 300 euros de plus. Demandez ensuite l'autorisation d'exercer au ministère de la Santé, 75 euros aussi.", fiche: "metiers_sante", mots: "reconnaissance equivalence homologation validation diplome aide soignante soignant francais belge examen stage adaptation" },
    { q: "Je suis infirmier ou infirmière, comment travailler au Luxembourg ?", a: "Demandez l'autorisation d'exercer sur MyGuichet, pour 75 euros. Si votre diplôme vient de l'Union et figure dans la liste européenne, vous n'avez pas à le faire reconnaître avant. Sinon, la reconnaissance passe d'abord. Il faut aussi parler français, allemand ou luxembourgeois.", fiche: "metiers_sante", mots: "infirmiere infirmier travailler exercer diplome hopital nurse emploi" },
    { q: "Mon diplôme de santé vient d'un pays hors de l'Union, puis-je exercer ?", a: "C'est possible, mais difficile. Le diplôme doit déjà être reconnu par un pays de l'Union, et l'équivalence demande trois ans d'expérience dans ce pays. Il faut aussi un titre de séjour valable et, en général, un niveau B2 en français ou en allemand.", fiche: "metiers_sante", mots: "aide soignante infirmiere medecin diplome algerien marocain tunisien camerounais africain hors union pays tiers sante soignant" },
    { q: "Comment exercer comme médecin au Luxembourg ?", a: "Demandez l'autorisation d'exercer au ministère de la Santé, sur MyGuichet, pour 450 euros. Un diplôme obtenu hors de l'Union doit d'abord être reconnu dans un autre pays de l'Union, avec le droit d'y exercer. Prouvez un niveau B2 en français ou en allemand si aucune langue du pays n'est votre langue maternelle.", fiche: "metiers_sante", mots: "voulant algerien marocain tunisien medecin generaliste specialiste docteur exercer installer diplome travailler" },
    { q: "Peut-on immigrer au Luxembourg sans contrat de travail ?", a: "Pour y travailler comme salarié en venant d'un pays hors de l'Union, non : la demande de visa exige un contrat signé. D'autres titres existent, pour les études ou la famille. Un citoyen de l'Union peut venir librement, mais au-delà de 90 jours il doit travailler, étudier, ou avoir des ressources suffisantes et une assurance maladie.", fiche: "titre_sejour", mots: "immigrer venir installer sans emploi sans contrat travail chercher travail immigration" },
    { q: "Avec un titre de séjour d'un autre pays de l'Union, puis-je travailler au Luxembourg ?", a: "Pas directement, en règle générale. Il faut un contrat et un visa D luxembourgeois, à demander avant la fin de votre titre actuel : le dossier prend souvent plusieurs mois. Si le titre expire avant la réponse, vous devez attendre dans votre pays d'origine.", fiche: "titre_sejour", mots: "titre sejour italien francais espagnol portugais belge allemand carte residence autre pays schengen travailler" },
    { q: "Comment obtenir un visa pour étudier au Luxembourg ?", a: "Il faut d'abord être admis dans un établissement d'enseignement supérieur du pays. Demandez ensuite un visa D étudiant à une ambassade du Luxembourg ou de Belgique, avant de venir. Prouvez aussi des ressources mensuelles d'au moins 80 % du revenu d'inclusion sociale : bourse, prêt, compte bancaire ou prise en charge.", fiche: "etudes", mots: "visa etudiant etudier etudes venir afrique cameroun maroc tunisie algerie senegal pays tiers inscription" },
    { q: "Quel est un bon salaire au Luxembourg ?", a: "La moitié des salariés à temps plein gagnait moins de 58 126 euros brut par an en 2022, primes et treizième mois compris : c'est le dernier chiffre officiel. Le minimum légal est de 2 876,60 euros brut par mois à partir du 1er janvier 2027. Calculez votre net, puis retirez le loyer de la commune visée.", fiche: "cout_vie", mots: "bon salaire moyen median vivre correct offre salariale combien gagner suffisant decent" },
    { q: "Comment repérer une fausse annonce de logement ?", a: "Un prix trop beau, un logement qu'on ne peut pas visiter et une somme à verser pour réserver : la police décrit exactement cette arnaque, et elle vise surtout les gens encore à l'étranger. Ne payez rien avant d'avoir visité et signé, et coupez le contact au moindre doute.", fiche: "recherche_logement", mots: "arnaque annonce fausse logement location appartement proprietaire escroquerie fraude eviter reserver acompte" },
    { q: "Quelle école choisir : publique, européenne ou privée ?", a: "L'école publique est gratuite et se fait en luxembourgeois, allemand et français : elle convient bien aux enfants arrivés jeunes. Six écoles européennes publiques, gratuites aussi, ont des sections en français, en anglais ou en allemand, mais elles sont très demandées. Les écoles privées ont des frais élevés.", fiche: "ecole", mots: "quelle ecole choisir choix enfants francaise europeenne internationale privee publique luxembourgeoise meilleure" },
    { q: "Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?", a: "Le loyer est plus bas de l'autre côté, et le salaire reste imposé au Luxembourg. En échange, vous avez le trajet, deux administrations, des plafonds de télétravail, et le chômage est payé par votre pays. Un couple marié est aussi en classe 1, sauf demande. Comparez avec un vrai loyer et un vrai temps de trajet.", fiche: "frontalier", mots: "avantageux avantage interessant etre frontalier habiter vivre france belgique allemagne travailler luxembourg vaut coup choisir" },
    { q: "Comment travailler comme enseignant au Luxembourg ?", a: "Pour être instituteur de l'école publique : un diplôme d'enseignant reconnu et inscrit au registre des titres, des épreuves préliminaires, un concours, puis un stage. Un diplôme étranger peut convenir s'il prépare à ce métier. Les langues du pays pèsent lourd : lisez les épreuves avant de vous inscrire.", fiche: "emploi", mots: "enseigner enseignant professeur prof instituteur ecole mathematiques francais anglais" },
    { q: "Quel CV faire pour le Luxembourg ?", a: "Un CV sobre, en français ou en anglais selon l'employeur. Écrivez votre niveau dans chaque langue : c'est ce que le recruteur cherche en premier.", fiche: "emploi", mots: "cv curriculum lettre motivation modele candidature" },
    { q: "Comment rencontrer du monde au Luxembourg ?", a: "Les cours de langue de votre commune sont un bon début : on y croise des gens du quartier. Une association, un club de sport ou du bénévolat font le même effet. Quelques phrases de luxembourgeois aident : c'est la langue de la vie associative.", fiche: "langues", mots: "amis rencontrer rencontres faire connaissance gens sortir solitude club association benevolat" },
    { q: "Je travaille à temps partiel, combien de jours de congé ai-je ?", a: "Le congé se compte en proportion de vos heures. Divisez vos heures par semaine par 5, puis multipliez par 26 : pour 20 heures par semaine, cela fait 104 heures de congé par an. Une convention collective peut donner plus.", fiche: "conges", mots: "mi temps partiel 20 heures combien conges conge jours vacances calcul" },
    { q: "Puis-je avoir un congé pour suivre une formation ?", a: "Oui, dans le privé, après 6 mois chez le même employeur : 80 jours payés sur toute la carrière, 20 au plus en deux ans. La formation n'a pas besoin d'être liée à votre poste. Faites remplir l'avis de l'employeur et envoyez la demande au ministère deux mois avant. L'employeur peut reporter le congé une fois, pas le refuser.", fiche: "conges", mots: "reprendre etudes formation continue apprendre changer metier reconversion cours examen conge individuel" },
    { q: "Puis-je apprendre le luxembourgeois pendant mes heures de travail ?", a: "Oui, avec le congé linguistique : jusqu'à 200 heures payées, en deux tranches de 80 à 120 heures, après 6 mois chez le même employeur. L'employeur donne son avis et peut demander un report. Envoyez la demande au ministère du Travail avant le début des cours.", fiche: "langues", mots: "conge linguistique apprendre luxembourgeois pendant travail cours paye employeur" },
    { q: "Mon conjoint peut-il travailler avec un titre de séjour « membre de famille » ?", a: "Oui, comme salarié ou à son compte, sans demander d'autorisation de travail en plus. C'est ce que précise le service public de l'emploi.", fiche: "titre_sejour", mots: "femme mari epouse epoux conjoint partenaire travailler visa famille membre expatrie suivre droit travail" },
    { q: "Comment travailler pour les institutions européennes à Luxembourg ?", a: "Trois portes : un concours EPSO pour devenir fonctionnaire, une inscription permanente pour un contrat, ou une offre directe. Il faut être citoyen de l'Union et connaître deux de ses langues officielles. La page « Trouver du travail » donne les concours de 2027 et les offres ouvertes à Luxembourg.", fiche: "emploi", mots: "institution europeenne europe union commission parlement cour justice bei epso concours europeen fonctionnaire dates calendrier 2027 kirchberg eurostat cast" },
    { q: "Faut-il être luxembourgeois pour travailler dans la fonction publique ?", a: "Pas toujours. La plupart des postes de l'État sont ouverts aux citoyens de l'Union. La police, l'armée, la magistrature et, en principe, les ministères sont réservés aux Luxembourgeois. Il faut surtout connaître le luxembourgeois, le français et l'allemand : B2 dans une langue, B1 dans les deux autres.", fiche: "emploi", mots: "fonctionnaire etat nationalite luxembourgeoise poste public govjobs commune ministere etranger employe" },
    { q: "Comment se passe le recrutement dans la fonction publique ?", a: "Vous postulez à une offre de GovJobs, sur MyGuichet. Vous passez ensuite l'épreuve d'aptitude générale, en français ou en allemand, un jour ouvrable de votre choix. Puis vient l'épreuve du service qui recrute, et enfin la vérification des langues. L'épreuve d'aptitude réussie vaut un an.", fiche: "emploi", mots: "examen concours epreuve aptitude generale eag etat fonctionnaire govjobs etapes test" },
    { q: "Quels métiers recrutent le plus au Luxembourg ?", a: "Sur un an, jusqu'à fin novembre 2026, les employeurs ont surtout cherché des informaticiens, des comptables, des agents de nettoyage, du personnel de cuisine et des secrétaires. Les infirmiers, les éducateurs et les juristes figurent parmi les vingt métiers en pénurie. La page « Trouver du travail » donne le nombre d'offres pour votre métier.", fiche: "emploi", mots: "metier recrute recrutent penurie secteur secteurs demande recherche profils porteur embauche plus" },
    { q: "Quel travail trouver sans diplôme au Luxembourg ?", a: "Le nettoyage, la cuisine, la plonge, la mise en rayon et les espaces verts comptent des centaines d'offres par an. L'État embauche aussi des salariés sans formation demandée. La concurrence est forte dans le nettoyage : inscrivez-vous à l'ADEM et précisez les langues que vous parlez.", fiche: "emploi", mots: "sans diplome qualification experience non qualifie job manuel femme menage plonge" },
    { q: "J'ai eu un accident de voiture, que faire ?", a: "Mettez un gilet, les feux de détresse et le triangle. Un blessé : appelez le 112, sans le déplacer. Sinon, prenez des photos, dégagez la route et remplissez un constat amiable avec l'autre conducteur ; s'il refuse, appelez la police au 113. Prévenez vite votre assureur. Si vous avez abîmé la voiture ou le bien de quelqu'un, vous devez le déclarer à la police : contactez-la d'abord, la suite peut se faire sur MyGuichet s'il n'y a pas de blessé. Accident sur le trajet du travail : prévenez aussi votre employeur.", fiche: "assurance_auto", mots: "accident route circulation constat amiable accrochage collision sinistre degat garage" },
    { q: "Quel médecin voir le soir ou le dimanche ?", a: "Une maison médicale de garde, sans rendez-vous : à Luxembourg, Belvaux ou Ettelbruck, de 20 h à minuit en semaine, dès 8 h le week-end et les jours fériés. Après minuit, appelez le 112. Pour un enfant : la maison médicale pédiatrique, à la Kannerklinik de Luxembourg, de 19 h à 22 h en semaine, de 9 h à 21 h le week-end. En danger immédiat, le 112.", fiche: "sante_pratique", mots: "medecin docteur appeler nuit week-end samedi garde maison medicale ouvert urgence ferie" },
    { q: "Les lunettes sont-elles remboursées ?", a: "En partie. La caisse de maladie paie jusqu'à 30 euros pour la monture et un tarif fixe pour les verres, tous les trois ans. Plus tôt si votre vue change assez, et sans délai avant 18 ans. Demandez à l'opticien les montures à 30 euros. Une complémentaire santé peut couvrir le reste.", fiche: "assurance_sante", mots: "lunette remboursement remboursees verres monture opticien lentilles vue ophtalmologue" },
    { q: "Comment trouver un travail au Luxembourg ?", a: "Inscrivez-vous à l'ADEM, le service public de l'emploi : les employeurs doivent lui déclarer leurs postes libres. Écrivez votre CV en français ou en anglais selon l'employeur, avec votre niveau dans chaque langue. La santé, la finance, la logistique et l'informatique recrutent beaucoup.", fiche: "emploi", mots: "chercher emploi job boulot recherche offre cv candidature embauche" },
    { q: "Je suis enceinte, que dois-je faire ?", a: "Prévenez votre employeur par écrit, avec un certificat médical : vous êtes alors protégée contre le licenciement. Dans les douze dernières semaines, envoyez à la CNS et à l'employeur le certificat qui donne la date prévue. Regardez tout de suite les conditions du congé de maternité et du congé parental, leurs délais sont longs.", fiche: "conge_parental", mots: "enceinte grossesse bebe attends demarches faire accoucher accouchement grossesse maternite" },
    { q: "Où jeter un vieux canapé ou un meuble ?", a: "Au centre de recyclage de votre commune, souvent avec un justificatif de domicile. Certaines communes viennent aussi chercher les encombrants : demandez-lui les dates.", fiche: "dechets", mots: "jeter canape meuble matelas encombrant electromenager frigo dechetterie decharge debarrasser" },
    { q: "Comment sont payées les heures supplémentaires ?", a: "En repos d'abord : une heure et demie de repos payé pour chaque heure en plus. Si ce n'est pas possible, ou si vous partez avant, chaque heure est payée 40 % de plus, sans impôt. Une convention collective peut donner davantage : 50 % dans les banques et les assurances. Les cadres supérieurs n'y ont pas droit.", fiche: "contrat_travail", mots: "heure supplementaire sup payee combien majoration recuperation recuperer" },
    { q: "Combien de jours de congé pour un mariage ou un déménagement ?", a: "Trois jours pour votre mariage, un jour pour votre partenariat, un jour pour le mariage d'un enfant. Deux jours pour un déménagement, une fois tous les trois ans chez le même employeur. Ces jours sont payés et s'ajoutent à vos congés.", fiche: "conges", mots: "marier pacs demenager conge extraordinaire special jours" },
    { q: "La prime de Noël ou le 13e mois est-il obligatoire ?", a: "Pas par la loi. Il dépend de votre contrat ou de votre convention collective : beaucoup de secteurs en prévoient un. La page « Conventions collectives » le dit secteur par secteur.", fiche: "cout_vie", mots: "prime noel treizieme mois fin annee gratification obligatoire bonus" },
    { q: "Qui paie l'impôt foncier, le locataire ou le propriétaire ?", a: "Le propriétaire, et il ne peut pas le mettre dans vos charges. Il est dû par la personne à qui le bien appartient au 1er janvier. La commune en fixe le taux.", fiche: "achat", mots: "taxe fonciere habitation impot foncier maison appartement locataire" },
    { q: "Mon secteur a-t-il un salaire minimum plus élevé que la loi ?", a: "Dans certains secteurs, oui : la convention collective fixe un salaire de départ. C'est le cas dans les soins, les hôpitaux, les banques, les assurances, les autobus, les transports, le bâtiment, le nettoyage et les pharmacies. Un infirmier qui débute touche environ 5 600 euros brut par mois fin 2026, primes et nuits en plus. La page « Conventions collectives » donne les montants par mois. Votre employeur ne peut pas payer moins que ce minimum, ni moins que le salaire minimum légal.", fiche: "contrat_travail", mots: "salaire de depart debutant bareme grille secteur branche banque assurance chauffeur nettoyage pharmacie batiment convention infirmier infirmiere aide soignant educateur hopital gagne" },
    { q: "Le travail de nuit est-il payé plus cher ?", a: "Oui si une convention collective s'applique : au moins 15 % de plus. Selon le secteur, c'est davantage : 20 % dans le nettoyage, 25 % dans les soins, 30 % dans les banques et les assurances. Dans les hôtels, cafés et restaurants, la loi ajoute 25 % entre 1 h et 6 h. Sans convention, regardez votre contrat. La page « Conventions collectives » donne le taux de chaque secteur.", fiche: "contrat_travail", mots: "travailler la nuit heures de nuit supplement majoration prime equipe poste horaire" },
    { q: "Combien suis-je payé si je travaille le dimanche ?", a: "70 % de plus pour chaque heure. S'y ajoute un repos : une journée si vous avez travaillé plus de quatre heures, une demi-journée sinon. Dans les hôtels, restaurants, cafés et l'agriculture, c'est autre chose : deux jours de congé en plus, à partir de vingt dimanches dans l'année.", fiche: "probleme_travail", mots: "dimanche payé majoration travaille paie" },
    { q: "Je subis un harcèlement au travail, que faire ?", a: "Notez les faits et les dates, et prévenez l'employeur par écrit : il doit faire cesser le harcèlement immédiatement. Parlez-en à la délégation du personnel. Si rien ne change, saisissez l'Inspection du travail et des mines.", fiche: "probleme_travail", mots: "harcèlement moral collègue chef patron pression harceler harcele dispute insulte" },
    { q: "Mon employeur ne me donne pas de fiche de salaire", a: "La loi l'oblige à vous remettre chaque mois un décompte détaillé : heures, taux et montants. Réclamez-le par écrit. S'il refuse, adressez-vous à l'Inspection du travail et des mines.", fiche: "probleme_travail", mots: "fiche salaire décompte bulletin paie donne pas" },
    { q: "Le propriétaire refuse de faire des réparations, que faire ?", a: "La loi l'oblige à faire toutes les réparations nécessaires, sauf le petit entretien. Envoyez une lettre recommandée avec des photos et un délai. Continuez à payer le loyer. S'il ne bouge pas, saisissez le juge de paix du lieu du logement.", fiche: "probleme_logement", mots: "réparations refuse moisissure humidité chauffage panne fuite insalubre bailleur appartement" },
    { q: "Mon logement est vendu, dois-je partir ?", a: "Non, la vente ne met pas fin au bail. Le nouveau propriétaire peut le résilier seulement pour y habiter, lui ou un proche. Il doit l'écrire en recommandé dans les trois mois de l'achat, avec six mois de délai.", fiche: "probleme_logement", mots: "vendre vente vendu propriétaire appartement loue acheteur" },
    { q: "Mon bail arrive à sa fin, dois-je partir ?", a: "Non. Il continue tout seul, sans limite de durée. Le propriétaire peut y mettre fin seulement pour y loger lui-même ou un parent proche, si vous ne respectez pas vos obligations, ou pour un motif grave qu'il prouve.", fiche: "probleme_logement", mots: "bail termine fin durée déterminée expire renouvellement partir" },
    { q: "Puis-je sous-louer mon logement ou une chambre ?", a: "Oui, sauf si votre bail l'interdit, ce qui est fréquent. Relisez-le et demandez l'accord du propriétaire par écrit.", fiche: "probleme_logement", mots: "sous-louer sous-location chambre airbnb" },
    { q: "Comment avoir un avocat gratuit ?", a: "Demandez l'assistance judiciaire au bâtonnier de l'Ordre des avocats, à Luxembourg ou à Diekirch. La demande est gratuite. Il faut des revenus au niveau du Revis, avec des exceptions selon votre situation. Un mineur peut l'obtenir quels que soient les revenus de ses parents.", fiche: "coup_dur", mots: "avocat gratuit assistance judiciaire justice procès payer" },
    { q: "Comment faire venir mes parents au Luxembourg ?", a: "Citoyen de l'Union : vos parents ont un droit de séjour s'ils sont à votre charge. Citoyen d'un autre pays : le ministre peut l'accorder s'ils sont à votre charge et sans soutien familial chez eux. Le dossier doit donc prouver cette dépendance.", fiche: "couple", mots: "parents mère père ascendants regroupement familial venir famille" },
    { q: "Les soins chez le dentiste sont-ils remboursés ?", a: "Oui : 88 % du tarif officiel pour un adulte, 100 % avant 18 ans. Le détartrage est remboursé deux fois par an. Les prothèses et l'orthodontie suivent d'autres règles, avec un devis : demandez avant de commencer.", fiche: "assurance_sante", mots: "dentiste dentaire dents remboursement détartrage couronne" },
    { q: "Combien dure le congé de maternité ?", a: "Vingt semaines en général : huit avant la date prévue de l'accouchement, douze après. Si l'enfant arrive en avance, les jours non pris s'ajoutent après.", fiche: "conge_parental", mots: "maternité enceinte accouchement durée semaines" },
    { q: "Comment obtenir une carte d'invalidité ?", a: "Elle est gratuite, à partir de 30 % d'infirmité, pour qui habite ou travaille au Luxembourg. Envoyez le formulaire en deux exemplaires au ministère des Affaires intérieures, avec deux photos et une pièce d'identité. Pas besoin de certificat médical : le contrôle médical vous contacte ensuite.", fiche: "handicap", mots: "handicapé handicap carte priorité invalide fauteuil" },
    { q: "Comment demander l'assurance dépendance ?", a: "Envoyez le formulaire à la Caisse nationale de santé, avec le rapport de votre médecin, gratuit pour vous. Il faut avoir besoin d'au moins trois heures et demie d'aide par semaine, pour plus de six mois. Un évaluateur prend ensuite rendez-vous.", fiche: "handicap", mots: "dépendant aidant soins aide quotidien autonomie parent mère père laver manger habiller seule seul" },
    { q: "Prêt à taux fixe ou à taux variable ?", a: "Avec un taux fixe, la mensualité ne bouge pas pendant la période prévue. Avec un taux variable, elle suit le marché, à la hausse comme à la baisse. La loi oblige la banque à vous expliquer les deux par écrit. Demandez la fiche européenne d'information, la FISE : elle a la même forme partout et permet de comparer les banques.", fiche: "achat", mots: "emprunt immobilier hypothécaire crédit banque intérêt" },
    { q: "Puis-je rembourser mon prêt immobilier plus tôt ?", a: "Oui, à tout moment, en partie ou en entier. La banque peut demander une indemnité, mais pas de pénalité. Si vous avez habité le logement au moins deux ans, l'indemnité ne dépasse pas six mois d'intérêts sur la somme remboursée. Ce plafond vaut jusqu'à 450 000 euros remboursés. C'est l'article L. 226-20 du Code de la consommation.", fiche: "achat", mots: "remboursement anticipé crédit emprunt hypothécaire indemnité pénalité solder avant" },
    { q: "Le propriétaire peut-il demander plusieurs mois de loyer d'avance ?", a: "La loi interdit de lier la signature du bail au paiement d'autre chose que le loyer. S'y ajoutent seulement la garantie, deux mois de loyer au plus, et la moitié des frais d'agence s'il y en a une. Elle ne dit rien de précis sur le loyer payé d'avance : en cas de doute, demandez conseil avant de payer. C'est l'article 5 de la loi sur le bail.", fiche: "bail", mots: "avance trois mois premier mois payer entrée signature" },
    { q: "Quelles différences entre la loi du Luxembourg, de la France et de la Belgique ?", a: "Pour le travail : 40 heures par semaine au Luxembourg, 35 en France, 38 en Belgique. Du lundi au vendredi, le congé payé est de 26 jours par an au Luxembourg, de 25 en France et de 20 en Belgique. La page « Comparer », dans la rubrique « Ce que dit la loi », met en regard seize règles, chacune avec sa source.", fiche: "contrat_travail", mots: "comparer comparaison pays loi différence française belge" },
    { q: "Quel est le salaire d'un job d'été ?", a: "Au moins 80 % du salaire minimum prévu pour l'âge de l'étudiant. Le contrat est réservé aux 15 à 27 ans, pendant les vacances scolaires, pour 2 mois ou 346 heures par an au plus. Il doit être écrit et signé au plus tard le premier jour. L'étudiant ne cotise ni pour la maladie ni pour la pension.", fiche: "etudes", mots: "étudiant élève vacances travail contrat job été vacances scolaires" },
    { q: "Combien vais-je toucher de pension ?", a: "La pension additionne deux parts : l'une dépend du nombre d'années d'assurance, 40 au plus, l'autre des salaires sur lesquels vous avez cotisé. Seule la caisse de pension, la CNAP, connaît votre carrière : demandez-lui un calcul. Elle répond au (+352) 22 41 41 - 6500.", fiche: "pension", mots: "montant calcul retraite estimation toucher" },
    { q: "Puis-je toucher ma pension luxembourgeoise à l'étranger ?", a: "Oui. La CNAP peut verser la pension sur le compte bancaire de votre choix, à l'étranger aussi. Un virement international peut prendre plusieurs jours. Prévenez-la si vous changez d'adresse.", fiche: "pension", mots: "compte étranger retraite partir vivre versement quitter" },
    { q: "Quelles aides pour une personne âgée à la maison ?", a: "Repas à domicile, téléalarme et soins à la maison : renseignez-vous d'abord à la commune. Si la personne a besoin d'aide chaque jour, demandez l'assurance dépendance. Le Senioren-Telefon, au 247 86000, répond aux familles.", fiche: "sante_pratique", mots: "parent âgé senior vieux dépendance domicile" },
    { q: "Quelles aides pour un parent qui élève seul ses enfants ?", a: "Plusieurs se cumulent : la classe d'impôt 1a et le crédit d'impôt monoparental, le chèque-service pour la garde, la subvention de loyer selon les revenus. Si l'autre parent ne paie pas la pension, le Fonds national de solidarité peut l'avancer. L'office social de la commune fait le point avec vous.", fiche: "coup_dur", mots: "mère père célibataire monoparental aides seul seule" },
    { q: "Quel salaire faut-il pour vivre au Luxembourg ?", a: "Tout dépend de la commune et de la famille : le loyer pèse le plus. L'outil « Mon budget » part de votre salaire brut et calcule ce qui reste après l'impôt, le loyer et les dépenses. À titre de repère, le salaire minimum non qualifié est de 2 876,60 euros brut par mois à partir du 1er janvier 2027.", fiche: "cout_vie", mots: "revenu suffisant vivre famille enfants combien gagner coût 3500 3000 4000 5000 brut euros bien" },
    { q: "Quels frais s'ajoutent au prix d'achat d'un logement ?", a: "Les frais d'acte : droits d'enregistrement et de transcription, et honoraires du notaire. Le Bëllegen Akt en efface une partie pour une habitation principale. Le simulateur, onglet emprunt, les ajoute au plan de financement. Une banque ne les prête en général pas : prévoyez votre épargne.", fiche: "achat", mots: "frais notaire acte acheter combien coût" },
    { q: "Mon loyer est-il trop cher selon la loi ?", a: "Le loyer d'une année ne peut pas dépasser 5 % du capital investi par le propriétaire, réévalué puis diminué de l'usure. C'est à lui de prouver ce montant. La page « Mon loyer dépasse-t-il le plafond légal ? » fait le calcul et indique comment contester.", fiche: "bail", mots: "plafond maximal légal limite cher élevé abusif contester" },
    { q: "Je ne suis pas européen, comment obtenir un titre de séjour ?", a: "En deux temps. Demandez d'abord un visa D à l'ambassade du Luxembourg ou de Belgique, avant de partir. Une fois sur place : commune dans les 3 jours, contrôle médical, puis demande de titre au plus tard trois mois avant la fin du visa. Le titre coûte 80 euros.", fiche: "titre_sejour", mots: "cameroun maroc tunisie algerie senegal inde bresil séjour visa pays tiers marocain tunisien algérien indien brésilien turc américain britannique étranger hors union venir vivre permis travail avoir obtenir visa travailler camerounais senegalais africain ivoirien" },
    { q: "Comment faire venir ma famille au Luxembourg ?", a: "Si vous venez d'un pays hors de l'Union, votre conjoint et vos enfants de moins de 18 ans peuvent demander un visa de regroupement familial, avant de partir. Il faut un revenu stable et un logement adapté. Si vous êtes citoyen de l'Union, d'autres règles s'appliquent.", fiche: "titre_sejour", mots: "regroupement familial femme mari épouse conjoint enfants rejoindre venir" },
    { q: "Qu'est-ce que la carte bleue européenne ?", a: "Le titre de séjour des emplois hautement qualifiés, pour les personnes d'un pays hors de l'Union. Il faut un contrat d'au moins six mois, un salaire annuel brut d'au moins 65 652 euros et la preuve de ses qualifications.", fiche: "titre_sejour", mots: "blue card hautement qualifié séjour" },
    { q: "Puis-je changer d'employeur avec un titre de séjour ?", a: "Avec un premier titre de salarié, pas pendant les six premiers mois. Ensuite, prévenez l'immigration et attendez 30 jours : sans opposition, vous pouvez changer. Une fois le titre renouvelé, cette démarche n'est plus nécessaire. La carte bleue a ses propres règles.", fiche: "titre_sejour", mots: "changer travail patron entreprise séjour" },
    { q: "Quand renouveler mon titre de séjour ?", a: "Au plus tard deux mois avant sa date d'expiration, en ligne sur MyGuichet ou par courrier. Pour un salarié, le nouveau titre dure jusqu'à quatre ans. S'il expire pendant l'examen du dossier, vous pouvez rester et continuer à travailler.", fiche: "titre_sejour", mots: "renouvellement expire expiration prolonger séjour" },
    { q: "Mon diplôme étranger est-il reconnu au Luxembourg ?", a: "Pas toujours d'office. Pour porter le titre, inscrivez un diplôme d'études supérieures au registre des titres de formation : 75 euros par diplôme. Pour une profession réglementée, il faut une reconnaissance professionnelle, puis une autorisation d'exercer. Les deux demandes sont distinctes.", fiche: "emploi", mots: "diplôme reconnaissance équivalence homologation étudier profession réglementée faire reconnaitre" },
    { q: "Mon employeur ne me paie pas mon salaire, que faire ?", a: "Le salaire est dû au plus tard le dernier jour du mois. Envoyez une mise en demeure en recommandé, avec un délai de 8 ou 15 jours. Sans paiement, portez plainte à l'Inspection du travail, l'ITM, ou saisissez le tribunal du travail. Vous avez trois ans pour réclamer.", fiche: "contrat_travail", mots: "salaire impayé patron retard payer paie pas" },
    { q: "Que se passe-t-il si mon entreprise fait faillite ?", a: "Le contrat s'arrête tout de suite, sauf si l'activité continue. Sous conditions, vous gardez le salaire du mois de la faillite et du mois suivant, plus une indemnité égale à la moitié du préavis. Pour les sommes impayées, déposez une déclaration de créance au tribunal d'arrondissement.", fiche: "contrat_travail", mots: "faillite employeur ferme créance" },
    { q: "Qui peut garder mon enfant avant et après l'école ?", a: "Les maisons relais, les crèches et les assistants parentaux. Le chèque-service accueil réduit le prix chez les prestataires conventionnés, pour les enfants de moins de douze ans. Il se demande à votre commune. Inscrivez-vous tôt : les listes d'attente se comptent souvent en mois.", fiche: "garde", mots: "garderie périscolaire maison relais soir garder après école" },
    { q: "Comment trouver un médecin ou un pédiatre ?", a: "Vous choisissez librement votre médecin, et vous pouvez voir un spécialiste sans passer par un généraliste. Les places pour de nouveaux patients sont parfois rares : cherchez dès votre arrivée, surtout pour un pédiatre ou un gynécologue. En urgence, le 112 est gratuit.", fiche: "sante_pratique", mots: "pédiatre docteur généraliste trouver chercher gynécologue" },
    { q: "Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?", a: "Prenez rendez-vous avec le Service de l'intégration et de l'accueil scolaires, le SIA : il oriente les élèves qui arrivent de l'étranger, même en visioconférence avant l'arrivée. Le luxembourgeois domine à partir de quatre ans, puis viennent l'allemand et le français. Des écoles publiques européennes existent aussi.", fiche: "ecole", mots: "enfants langue parlent anglais accueil" },
    { q: "Le train est-il gratuit depuis Thionville, Arlon ou Trèves ?", a: "Seulement sur la partie luxembourgeoise du trajet, en seconde classe. Vous payez la partie située hors du pays. Les trains de seconde classe restent gratuits jusqu'à Athus, Audun-le-Tiche et Volmerange-les-Mines.", fiche: "transport", mots: "frontalier frontière gratuit metz france belgique allemagne" },
    { q: "Je suis frontalier, puis-je voir un médecin dans mon pays ?", a: "Oui. Demandez à la CNS le document S1, ou le formulaire BL1 si vous habitez en Belgique. Il vous inscrit à la caisse de votre pays de résidence : vous êtes alors couvert des deux côtés de la frontière.", fiche: "frontalier", mots: "rembourser remboursement médecin habite france allemagne belgique soigner" },
    { q: "Un étudiant qui travaille garde-t-il son aide financière ?", a: "Oui, jusqu'à une limite. Si son revenu dépasse en moyenne 80 % du salaire social minimum non qualifié pendant le semestre, l'aide n'est plus versée que sous forme de prêt.", fiche: "etudes", mots: "travailler job étudiant étudier emploi salaire" },
    { q: "Combien coûtent les frais d'inscription à l'université ?", a: "Ils varient selon le programme, et l'Université du Luxembourg demande la même somme aux étudiants étrangers. L'aide de l'État prend en charge jusqu'à 3 800 euros de frais par année, pour moitié en bourse et pour moitié en prêt.", fiche: "etudes", mots: "coûte prix inscription université" },
    { q: "Je viens d'être licencié, que faire en premier ?", a: "Inscrivez-vous à l'ADEM dès le lendemain de la fin du contrat : la demande d'indemnité se fait dans les quatre semaines. Vous pouvez aussi demander par écrit les motifs du licenciement, une lettre prête est sur le site. Un frontalier s'inscrit dans son pays de résidence.", fiche: "chomage", mots: "licenciement viré perdu emploi travail démarches" },
    { q: "Le propriétaire ne me rend pas ma garantie locative, que faire ?", a: "La première moitié est due au plus tard un mois après la remise des clés, si l'état des lieux de sortie est conforme et qu'aucun loyer n'est dû. Passé ce délai, envoyez une mise en demeure en recommandé : la lettre est prête sur le site. Sans réponse, la justice de paix tranche.", fiche: "bail", mots: "caution rendre récupérer bloquée retard" },
    { q: "J'ai perdu mon portefeuille ou mes papiers, que faire ?", a: "Appelez d'abord votre banque pour bloquer les cartes. Déclarez ensuite la perte ou le vol à la police, au commissariat ou sur MyGuichet : l'attestation reçue sert à refaire vos papiers. Prévenez aussi votre commune. Étranger, adressez-vous à votre consulat pour une nouvelle carte ou un passeport.", fiche: "papiers", mots: "perte vol portefeuille carte papiers" },
    { q: "Comment obtenir ou renouveler une carte d'identité ?", a: "Un Luxembourgeois la demande en personne à sa commune ou à l'accueil de Guichet.lu. Elle coûte 14 euros à partir de 15 ans et arrive en 10 jours ouvrés, ou en 3 jours pour 45 euros. Si vous avez une autre nationalité, c'est votre consulat qui délivre la vôtre.", fiche: "papiers", mots: "refaire carte identité perdue" },
    { q: "Comment faire un passeport ?", a: "Un Luxembourgeois le demande au bureau de la population de sa commune. Il coûte 50 euros pour un adulte et arrive en 7 jours ouvrables, ou en 3 jours pour 150 euros. Si vous avez une autre nationalité, adressez-vous à votre consulat.", fiche: "papiers", mots: "refaire renouveler passeport enfant prix" },
    { q: "Je n'arrive plus à payer mon loyer, qui peut m'aider ?", a: "L'office social de votre commune : il vérifie vos droits, aide à faire les demandes et peut avancer une aide. Prévenez aussi le propriétaire et proposez un calendrier de paiement par écrit. Regardez enfin si vous avez droit à la subvention de loyer.", fiche: "coup_dur", mots: "loyer impayé retard difficulté argent aide payer" },
    { q: "Qu'est-ce que le REVIS et qui y a droit ?", a: "Le revenu d'inclusion sociale complète les revenus d'un ménage sous un certain seuil. Il faut en général avoir au moins 25 ans, habiter légalement au Luxembourg et être inscrit à l'ADEM si l'on peut travailler. La demande se fait au Fonds national de solidarité.", fiche: "coup_dur", mots: "revis rmg minimum social revenu" },
    { q: "L'autre parent ne paie pas la pension alimentaire, que faire ?", a: "Si un jugement la fixe et que la saisie n'a rien donné, le Fonds national de solidarité peut avancer les sommes, puis les réclamer à l'autre parent. Il faut habiter au Luxembourg depuis cinq ans sans interruption et être dans une situation économique difficile.", fiche: "coup_dur", mots: "pension alimentaire impayée père mère enfant" },
    { q: "J'ai trop de dettes, existe-t-il une procédure ?", a: "Oui, la procédure de surendettement, pour les particuliers domiciliés au Luxembourg. Elle commence à l'amiable devant la Commission de médiation, puis passe devant le juge de paix sans accord. Évitez tout nouveau crédit pendant ce temps.", fiche: "coup_dur", mots: "dettes surendettement crédit faillite" },
    { q: "Comment divorcer au Luxembourg ?", a: "Si vous êtes d'accord sur tout, un avocat ou un notaire rédige une convention de divorce par consentement mutuel. Sinon, un avocat à la Cour saisit le juge aux affaires familiales. Le tribunal peut fixer des mesures provisoires pour le logement, les enfants et les pensions.", fiche: "separation", mots: "divorce séparation avocat" },
    { q: "Un proche est décédé, que faut-il faire ?", a: "Déclarez le décès à la commune où il a eu lieu, avec l'attestation du médecin. Les pompes funèbres peuvent le faire pour vous. Demandez plusieurs exemplaires de l'acte, puis prévenez la caisse de maladie, la caisse de pension, l'employeur et la banque.", fiche: "deces", mots: "mort décès déclarer proche" },
    { q: "Combien de jours de congé pour un décès ?", a: "Trois jours pour un conjoint, un partenaire, un parent, un beau-parent ou un enfant. Cinq jours pour un enfant mineur. Un jour pour un grand-parent, un petit-enfant, un frère ou une sœur. Ces jours ne se retirent pas de vos congés ordinaires.", fiche: "deces", mots: "congé extraordinaire décès enterrement jours" },
    { q: "Mon enfant est malade, puis-je rester à la maison ?", a: "Oui, avec un certificat médical, si personne d'autre ne peut le garder. Chaque parent dispose de 12 jours par enfant de moins de 4 ans, puis de 18 jours de 4 à 12 ans. De 13 à 17 ans, ce sont 5 jours, seulement si l'enfant est hospitalisé. Les deux parents ne peuvent pas les prendre en même temps.", fiche: "maladie", mots: "congé raisons familiales enfant malade garder" },
    { q: "Mon propriétaire augmente le loyer, en a-t-il le droit ?", a: "Oui, mais une hausse ne peut pas dépasser 10 %. Si elle vous paraît trop forte, écrivez-lui d'abord. Sans accord après un mois, la commission des loyers de la commune peut être saisie, au plus tôt six mois après le début du bail.", fiche: "bail", mots: "hausse augmentation loyer droit limite" },
    { q: "Qui paie les frais d'agence d'une location ?", a: "Le propriétaire et le locataire, par moitié chacun, depuis le 1er août 2024.", fiche: "bail", mots: "frais agence location payer locataire" },
    { q: "Combien d'apport faut-il pour acheter un logement ?", a: "Pour un premier achat, une banque peut financer jusqu'à 100 % de la valeur du bien. Elle n'y est pas obligée, et les frais d'acte restent à payer avec votre épargne. Si vous êtes déjà propriétaire, la limite est de 90 %. Pour un logement à louer, elle est de 80 %.", fiche: "achat", mots: "apport achat appartement maison prêt épargne" },
    { q: "C'est quoi le Bëllegen Akt ?", a: "Un crédit d'impôt sur les frais d'acte quand vous achetez votre habitation principale. Il est de 45 000 euros par personne pour un acte signé depuis le 16 juillet 2026, et de 40 000 euros avant cette date.", fiche: "achat", mots: "bellegen akt aides état acheter frais notaire droits enregistrement" },
    { q: "Quelle classe d'impôt pour un parent seul ?", a: "La classe 1a, si l'enfant fait partie de votre ménage. Le crédit d'impôt monoparental peut s'y ajouter, sur demande. Un frontalier doit d'abord demander l'assimilation aux résidents pour y avoir droit.", fiche: "impots_classes", mots: "monoparental célibataire impôt" },
    { q: "Faut-il un relevé d'information pour assurer sa voiture au Luxembourg ?", a: "Il n'est pas exigé, ni pour assurer ni pour immatriculer : il ne joue que sur le prix. Si vous avez eu un contrat à votre nom, réclamez-le, c'est un droit : votre assureur doit le fournir dans les quinze jours et il couvre au moins cinq ans. Sans contrat à votre nom, il n'y a rien à demander, et vous entrez au degré neutre de l'échelle luxembourgeoise, le degré 11 sur une échelle qui va de -3 à 22.", fiche: "assurance_auto" },
    { q: "J'ai conduit la voiture d'un proche sans être inscrit au contrat, est-ce que ça compte ?", a: "Pas automatiquement. Le relevé appartient au preneur d'assurance et ne nomme que les conducteurs désignés au contrat : celui de votre proche ne vous mentionne pas. Vous pouvez demander à son assureur une attestation écrite disant que vous conduisiez sans sinistre, mais aucun assureur luxembourgeois n'est tenu de l'accepter. Se faire inscrire comme conducteur désigné évite le problème pour la suite.", fiche: "assurance_auto" },
    { q: "La carte grise n'est pas au nom du vendeur, est-ce bloquant ?", a: "Non, et un acte de vente règle la question. Un contrat signé des deux parties, daté, désignant le véhicule par son numéro de châssis, établit la propriété ; quand le certificat est à un troisième nom, demandez la chaîne complète des actes, de la personne inscrite jusqu'à vous. Sans aucune preuve, la SNCA vous inscrit comme titulaire, mais le certificat porte la mention que le titulaire n'est pas identifié comme propriétaire.", fiche: "vehicule" },
    { q: "Faut-il repasser le contrôle technique en arrivant au Luxembourg ?", a: "Pas si le contrôle étranger est encore valable. Un certificat passé dans un autre État membre ou en Suisse reste valable, mais sa durée devient celle du droit luxembourgeois : premier contrôle quatre ans après la première mise en circulation, deuxième deux ans après, puis chaque année.", fiche: "vehicule" },
    { une: 1, q: "Dans quel délai immatriculer un véhicule qu'on amène avec soi ?", a: "Dans les six mois de la déclaration d'arrivée à la commune. Avant la SNCA, il faut le numéro d'immatriculation, l'assurance luxembourgeoise et la vignette 705 des douanes, cette dernière étant exigée même quand aucune TVA n'est due.", fiche: "vehicule" },
    { q: "Puis-je travailler au Luxembourg et habiter en France, en Belgique ou en Allemagne ?", a: "Oui, et près d'un salarié sur deux le fait. Le salaire reste imposé au Luxembourg, là où le travail est exercé, mais il doit aussi être déclaré dans le pays de résidence, où il sert à calculer le taux appliqué à vos autres revenus. La santé, les allocations et l'école suivent des règles de coordination entre les deux pays.", fiche: "frontalier", mots: "vivre france travailler luxembourg residence" },
    { q: "Je suis marié et j'habite hors du Luxembourg, quelle est ma classe d'impôt ?", a: "La classe 1, d'office. La classe 2 suppose de demander l'assimilation fiscale aux résidents, dans la déclaration d'impôt. Elle est ouverte si l'un des deux conjoints a au moins 90 % de ses revenus mondiaux imposables au Luxembourg, ou moins de 13 000 euros de revenus qui n'y sont pas imposés ; pour les résidents de Belgique, aussi quand plus de 50 % des revenus professionnels du ménage sont imposables au Luxembourg. Les revenus étrangers du ménage servent alors à calculer le taux.", fiche: "frontalier" },
    { q: "Combien de jours de télétravail un frontalier peut-il faire ?", a: "Deux plafonds différents s'appliquent en même temps, et ils ne se ressemblent pas. Le plafond fiscal est de 34 jours par an dans le secteur privé, que vous habitiez en France, en Belgique ou en Allemagne : au-delà, le Luxembourg n'impose plus la part du salaire gagnée hors de son territoire. Tous les jours travaillés hors du Luxembourg comptent, pas seulement le télétravail. Le plafond social se compte en part du temps de travail et décide de la caisse à laquelle vous cotisez : il se vérifie auprès du Centre commun de la sécurité sociale.", fiche: "frontalier" },
    { q: "Qu'est-ce qui coûte moins cher de l'autre côté de la frontière ?", a: "D'après les indices de niveau des prix d'Eurostat, l'alimentation, l'habillement et les télécommunications reviennent moins cher chez les trois voisins, tandis que l'énergie, les carburants et le tabac sont moins chers au Luxembourg. L'onglet Les communes publie le détail par catégorie, en passant de l'autre côté de la frontière.", fiche: "frontalier" },
    { q: "Sur quels critères choisir sa commune ?", a: "Pas sur la distance. En voiture, élargissez la zone et regardez le temps aux heures de pointe. En transports, vérifiez les horaires réels depuis l'arrêt le plus proche, y compris le week-end. Et cherchez autour de l'école, pas autour du bureau.", fiche: "choisir_commune" },
    { q: "Vers qui se tourner en cas de litige avec un professionnel ?", a: "Pour les télécoms, l'électricité, le gaz et la poste, l'Institut luxembourgeois de régulation. Pour une assurance, le Commissariat aux assurances. Pour les autres litiges de consommation, le service national du Médiateur de la consommation. Ces médiations sont gratuites. Écrivez d'abord au professionnel et gardez la trace : un appel téléphonique ne suffit pas.", fiche: "reclamation" },
    { q: "Une complémentaire santé est-elle utile ?", a: "Elle est facultative et couvre surtout la chambre seule, le dentaire et l'optique. Si vous en prenez une, souscrivez dès l'arrivée : la plupart des contrats prévoient des délais de carence de plusieurs mois sur ces postes.", fiche: "assurance_sante" },
    { q: "Comment comparer deux contrats d'assurance ?", a: "Sur les exclusions et les franchises, pas sur la prime. Demandez le document d'information standardisé de deux pages, les conditions générales et les conditions particulières : un devis ne dit rien de ce qui sera refusé le jour du sinistre.", fiche: "assurance_habitation" },
    { q: "Comment l'impôt est-il prélevé quand on est deux à travailler ?", a: "Au premier salaire s'applique la classe du ménage, au second un taux fixe. Le taux inscrit sur la fiche additionnelle du second salaire ne dépend que de la classe d'impôt : 15 % en classe 2, 21 % en classe 1a, 33 % en classe 1. Il ne contient aucune information sur le revenu du ménage.", fiche: "impots_classes" },
    { q: "Pourquoi la déclaration se solde-t-elle souvent par un montant à payer ?", a: "Parce que le taux forfaitaire appliqué au second salaire sous-prélève souvent. La déclaration commune recalcule l'impôt réellement dû sur le revenu cumulé. Les années suivantes, l'administration lisse l'écart par des avances trimestrielles.", fiche: "impots_classes" },
    { q: "Les délais d'arrivée sont-ils les mêmes hors Union européenne ?", a: "Non, le délai est plus court. La déclaration d'arrivée à la commune doit être faite dans les trois jours de votre entrée sur le territoire, et non dans les huit jours. Vous devez ensuite introduire une demande de titre de séjour au plus tard trois mois avant la fin de votre visa D.", fiche: "arrivee" },
    { q: "La déclaration à la commune suffit-elle ?", a: "Non, une seconde formalité suit. Un citoyen de l'Union qui reste plus de trois mois doit remplir une déclaration d'enregistrement auprès de la commune dans les quatre-vingt-dix jours de son arrivée. Un ressortissant de pays tiers doit demander son titre de séjour au plus tard trois mois avant la fin de son visa D. Ce sont des démarches distinctes de la déclaration d'arrivée, avec leur propre échéance.", fiche: "arrivee" },
    { q: "Un compte bancaire étranger peut-il servir à recevoir le salaire ?", a: "Oui, un IBAN de la zone SEPA ne peut pas être refusé pour le versement d'un salaire ou le paiement d'un loyer. En pratique, deux choses poussent quand même à ouvrir un compte local : la garantie locative, que les banques étrangères n'émettent généralement pas, et LuxTrust, souvent offert aux clients d'une banque luxembourgeoise.", fiche: "banque" },
    { une: 1, q: "Que faut-il pour ouvrir un compte bancaire ?", a: "Une pièce d'identité, un justificatif d'adresse et, le plus souvent, le contrat de travail. Comparez les grilles tarifaires avant de choisir : elles varient nettement d'un établissement à l'autre, sur les frais de tenue de compte comme sur le coût des cartes et des virements.", fiche: "banque", mots: "quelle banque choisir meilleure ouvrir compte" },
    { une: 1, q: "Qui déclare l'entrée à la sécurité sociale ?", a: "L'employeur, si vous êtes salarié : il déclare votre entrée au Centre commun de la sécurité sociale, sans démarche de votre part. Votre carte arrive ensuite par courrier. Les travailleurs indépendants, eux, déclarent leur activité eux-mêmes, dans un délai de huit jours.", fiche: "matricule" },
    { une: 1, q: "Le luxembourgeois est-il nécessaire pour travailler ?", a: "Cela dépend du poste. Trois langues sont administratives, le français, l'allemand et le luxembourgeois, et l'anglais est très présent dans les entreprises internationales. En revanche, les postes de la fonction publique demandent souvent les trois langues du pays.", fiche: "langues", mots: "anglais parle seulement langue" },
    { une: 1, q: "Combien de temps faut-il pour obtenir la nationalité ?", a: "La naturalisation suppose cinq ans de résidence légale, la dernière année sans interruption, et un examen de langue. Le volet linguistique est le plus long à préparer, ce qui vaut de commencer les cours dès la première année si la naturalisation vous intéresse, sans attendre d'y être contraint.", fiche: "nationalite", mots: "devenir luxembourgeois naturalisation demander passeport" },
    { une: 1, q: "Le salaire luxembourgeois compense-t-il le coût de la vie ?", a: "Comparez sur le brut annuel, treizième mois compris, et intégrez le logement dès le début du calcul : c'est lui qui absorbe l'essentiel de l'écart de salaire avec les régions voisines. Le salaire social minimum figure parmi les plus élevés d'Europe et sert de référence à de nombreux plafonds sociaux et fiscaux.", fiche: "cout_vie" },
    { une: 1, q: "Dans quel délai faut-il se déclarer à la commune ?", a: "Dans les huit jours suivant l'emménagement. Cette déclaration produit le certificat de résidence et le matricule, indispensables à toute la suite. Prenez rendez-vous en ligne avant même d'avoir les clés.", fiche: "arrivee" },
    { une: 1, q: "Comment obtient-on le matricule ?", a: "Il est attribué lors de l'enregistrement à la commune et figure sur le certificat de résidence, sous la mention numéro d'identification. Il compte treize chiffres : votre date de naissance inversée, suivie de cinq chiffres.", fiche: "arrivee" },
    { q: "Un compte bancaire luxembourgeois est-il obligatoire ?", a: "Pas légalement : un IBAN européen suffit pour le salaire et le loyer. En pratique, un compte local reste nécessaire pour émettre une garantie locative, et il rend LuxTrust souvent gratuit.", fiche: "banque" },
    { une: 1, q: "Quelle garantie locative un bailleur peut-il demander ?", a: "Deux mois de loyer au maximum depuis la réforme du 1er août 2024, contre trois auparavant. Les frais d'agence sont par ailleurs partagés par moitié entre bailleur et locataire.", fiche: "bail" },
    { une: 1, q: "Comment se cherche un logement au Luxembourg ?", a: "En préparant le dossier complet avant la première visite, et surtout en ayant déjà la capacité d'émettre une garantie bancaire. C'est ce point, plus que le loyer proposé, qui départage les candidats.", fiche: "recherche_logement" },
    { q: "Comment savoir si une adresse est en zone inondable au Luxembourg ?", a: "L'Administration de la gestion de l'eau publie trois cartes de crue, décennale, centennale et extrême, et une carte des fortes pluies pour le ruissellement loin des rivières. Elles se lisent sur le géoportail national et dans l'outil Comparer des logements de ce site, qui répond pour chaque adresse : dans la zone, hors zone, ou pas lu quand le service n'a pas répondu.", fiche: "lire_adresse" },
    { q: "Une adresse hors de la carte du bruit est-elle au calme ?", a: "Pas forcément. Les cartes stratégiques du bruit commencent à 55 décibels, en Lden. Hors de l'agglomération cartographiée, elles ne mesurent que les grandes routes, les grandes voies ferrées et l'aéroport, et nulle part elles ne comptent une rue de cafés : la rue se vérifie sur place, un soir de semaine et un samedi.", fiche: "lire_adresse" },
    { q: "Que vérifier autour d'un logement avant de louer ou d'acheter ?", a: "L'eau et le bruit d'abord, puis les plans d'aménagement particulier approuvés, qui annoncent des chantiers et des voisins, les sites et monuments protégés, parce qu'un immeuble protégé ne se transforme pas librement, et la parcelle sur le plan cadastral du géoportail. Une carte situe le terrain, elle n'examine pas le bâtiment.", fiche: "lire_adresse" },
    { une: 1, q: "Quel préavis pour quitter mon appartement ?", a: "Trois mois en général, davantage si le bail le prévoit, par lettre recommandée avec avis de réception. Un bail à durée déterminée se quitte à son échéance : sans congé donné à temps, il se reconduit. Pour partir plus tôt, cherchez un accord écrit avec le propriétaire, en lui présentant un remplaçant.", fiche: "demenager", mots: "avance prevenir quitter appart appartement location bail preavis conge resilier partir temps" },
    { q: "Sous quel délai le propriétaire doit-il rendre la garantie locative ?", a: "La moitié dans le mois qui suit la remise des clés, si l'état des lieux de sortie est conforme et qu'aucun loyer n'est dû. Pour le solde, il a un mois après la fin du bail pour demander les décomptes de charges, puis un mois après leur réception ; en copropriété, le délai peut courir jusqu'à l'approbation des comptes de l'immeuble. Ce qu'il retient doit être justifié par des pièces. Après une mise en demeure en recommandé, chaque mois de retard commencé ajoute 10 % du loyer mensuel.", fiche: "demenager" },
    { q: "Le propriétaire peut-il me demander de partir ?", a: "Seulement pour un motif grave et légitime : un besoin personnel, des obligations non respectées ou de grands travaux. Pour un besoin personnel, le délai est de six mois, et une prolongation se demande au juge de paix dans les trois mois après réception de la lettre. La vente du logement ne suffit pas.", fiche: "demenager", mots: "proprio proprietaire bailleur virer expulser expulsion partir quitter logement dehors resilier" },
    { q: "Je déménage à l'intérieur du Luxembourg, que déclarer ?", a: "Votre nouvelle adresse, à la commune du nouveau logement, dans les huit jours, au guichet ou sur MyGuichet. Elle vous radie elle-même de l'ancienne commune. Prévoyez une pièce d'identité et un extrait du bail ou l'accord du propriétaire.", fiche: "demenager", mots: "changer commune demenagement adresse nouvelle declarer" },
    { q: "À quel moment souscrire l'assurance habitation ?", a: "Avant la remise des clés : l'attestation fait partie du dossier de signature. Comparez sur les franchises, la valeur à neuf et les exclusions, en exigeant les conditions générales et pas seulement le devis.", fiche: "assurance_habitation" },
    { une: 1, q: "Un permis de conduire européen reste-t-il valable ?", a: "Oui, tant qu'il est valide, et sans obligation de l'enregistrer. L'échange n'est obligatoire que dans quelques cas, comme l'ajout d'une catégorie. L'enregistrement, gratuit et possible après 185 jours de résidence, aide à obtenir vite un duplicata. Un permis délivré hors de l'Espace économique européen doit en revanche être transcrit dans les douze mois de l'installation.", fiche: "permis" },
    { q: "Comment s'immatricule un véhicule importé ?", a: "Cela dépend de votre cas. Import : numéro et plaques, assurance, droit de chancellerie de 50 euros, vignette 705 des douanes, puis rendez-vous à la SNCA avec un contrôle technique valable. Achat chez un professionnel : il s'en charge. Achat entre particuliers : la démarche vous incombe, avec les deux parties du certificat.", fiche: "vehicule" },
    { une: 1, q: "Les transports publics sont-ils vraiment gratuits ?", a: "Oui, depuis mars 2020, sur tout le territoire et pour tous, y compris les frontaliers sur la portion luxembourgeoise. Restent payants la première classe des trains et le trajet au-delà de la frontière.", fiche: "transport" },
    { q: "Qu'est-ce que le régime des impatriés ?", a: "Une exonération portant sur la moitié de la rémunération brute, pendant neuf années au maximum. Attention, les conditions sont strictes : il faut notamment ne pas avoir résidé à moins de 150 km de la frontière durant les cinq années précédentes.", fiche: "impatries" },
    { q: "Existe-t-il une classe d'impôt 1b ?", a: "Non. Il n'existe que trois classes, 1, 1a et 2. Les sous-classes du type 1a/1, 1a/2 ou 2/3 ont disparu en 2008, quand la modération d'impôt pour enfant a cessé d'agir directement sur la classe.", fiche: "impots_classes" },
    { q: "Qui relève de la classe 1a ?", a: "Trois situations, à condition de ne pas relever de la classe 2 : les personnes veuves, celles qui bénéficient d'une modération d'impôt pour enfants, et celles ayant terminé leur soixante-quatrième année au début de l'année d'imposition. Le deuxième cas ne se limite pas aux parents isolés.", fiche: "impots_classes" },
    { q: "Un divorce ou un décès fait-il changer de classe d'impôt immédiatement ?", a: "Non. Une période transitoire de trois ans maintient en classe 2 les personnes divorcées, séparées, ou dont le mariage a été dissous par décès. Le basculement en classe 1 ou 1a intervient ensuite, selon la situation.", fiche: "impots_classes" },
    { q: "Le régime des impatriés dépend-il de la classe d'impôt ?", a: "Non. Le régime porte sur la rémunération, pas sur la classe : il s'applique quelle que soit la classe d'impôt. Le tableau de comparaison du simulateur affiche le gain pour les trois classes, parce qu'un célibataire nouvellement arrivé relève le plus souvent de la classe 1 et que c'est là que le régime change le plus le net.", fiche: "impatries" },
    { une: 1, q: "Quelle différence entre classe 1 et classe 2 ?", a: "La classe 2 applique le splitting aux couples imposés collectivement, ce qui allège fortement l'impôt à revenu égal. À haut revenu, l'écart dépasse souvent mille euros par mois. Le simulateur le chiffre précisément.", fiche: "impots_classes" },
    { q: "Qu'est-ce qui se déduit des impôts ?", a: "Au-delà des forfaits appliqués d'office : les frais de déplacement, les cotisations de prévoyance, les primes d'assurance, l'épargne-logement, les frais de garde et, sous conditions, les pensions alimentaires versées.", fiche: "deductions" },
    { q: "Comment faire corriger une classe d'impôt inexacte ?", a: "Cela arrive, surtout la première année. Ni vous ni l'employeur ne pouvez corriger la fiche de retenue : demandez la modification au bureau RTS compétent pour votre commune, de préférence avec le formulaire 164 R, sans attendre.", fiche: "conseil_fiscal" },
    { q: "Comment obtient-on sa fiche de retenue d'impôt ?", a: "Sans démarche : pour un salarié, elle est émise automatiquement par l'administration après l'affiliation à la sécurité sociale, faite par l'employeur, sous une trentaine de jours ouvrables. La démarche utile, c'est de vérifier la classe inscrite dès réception.", fiche: "conseil_fiscal" },
    { q: "Les intérêts d'un prêt immobilier sont-ils déductibles ?", a: "Oui, pour l'habitation principale. La déduction est intégrale les deux premières années, puis plafonnée. Surtout, le plafond est multiplié par le nombre de membres du ménage, conjoint et enfants compris.", fiche: "interets" },
    { q: "Quelle part du prix une banque finance-t-elle ?", a: "Jusqu'à 100 % pour un primo-accédant en résidence principale, 90 % pour un acquéreur déjà propriétaire, et 80 % pour un investissement locatif. Les frais d'acte restent à financer sur fonds propres.", fiche: "achat" },
    { q: "La TVA sur un logement neuf est-elle toujours de 3 % ?", a: "Non. Le taux de 3 % suppose une affectation en habitation principale pendant deux ans et l'accord préalable de l'administration, et l'avantage est plafonné à 50 000 euros par logement. Au-delà, la part restante repasse à 17 %.", fiche: "achat" },
    { q: "Qui peut prétendre à un logement à coût modéré ?", a: "Il faut rester sous un plafond de revenu net du ménage et ne posséder aucun autre logement, au Luxembourg comme à l'étranger, au plus tard neuf mois après la remise des clés. Cette dernière condition vise aussi toutes les personnes vivant avec vous.", fiche: "logement_abordable" },
    { q: "Peut-on exercer une activité indépendante en plus d'un emploi salarié ?", a: "Déclarez-la au CCSS dans les huit jours. Si le revenu reste sous le tiers du salaire social minimum, demandez expressément la dispense pour revenu insignifiant. Vérifiez surtout si votre activité exige une autorisation d'établissement.", fiche: "independant" },
    { une: 1, q: "Comment se fait l'inscription à l'école ?", a: "Commencez par là, avant même le logement. L'enregistrement à la commune précède l'inscription scolaire, et les sections les plus demandées se remplissent parfois un an à l'avance.", fiche: "ecole", mots: "inscrire enfant ecole annee cours rentree" },
    { une: 1, q: "Qu'est-ce qui change au 1er janvier 2027 au Luxembourg ?", a: "Le salaire social minimum passe à 2 876,60 euros, les tranches d'impôt sont relevées, le crédit d'impôt CO2 passe à 240 euros par an et les allocations familiales augmentent. Un complément de vie chère, à demander au Fonds national de solidarité, remplace l'allocation de vie chère et la prime énergie.", fiche: "changements_2027" },
    { une: 1, q: "Existe-t-il une aide pour la crèche ?", a: "Oui, le chèque-service accueil, obtenu à la commune après l'enregistrement. Il subventionne les heures de garde chez les prestataires conventionnés, avec un reste à charge fonction du revenu.", fiche: "garde" },
    { une: 1, q: "Quel est le montant des allocations familiales ?", a: "315,04 euros par mois et par enfant, plus 23,81 euros au-delà de six ans et 59,44 euros au-delà de douze ans, montants en vigueur du 1er juin au 31 décembre 2026. À partir du 1er janvier 2027, un enfant reçoit 361,18 euros par mois avant six ans, 384,99 euros de six à onze ans et 435,99 euros à partir de douze ans. L'allocation de rentrée, versée automatiquement en août, passe de 115 à 179,40 euros, et de 235 à 333,19 euros à partir de douze ans.", fiche: "allocations" },
    { une: 1, q: "Combien de jours de congé donne la loi ?", a: "Vingt-six jours ouvrables de congé légal par an, plus onze jours fériés. Le droit s'ouvre après trois mois chez le même employeur, et les conventions collectives accordent souvent davantage.", fiche: "conges" },
    { une: 1, q: "Combien de temps pour avoir internet ?", a: "Deux à trois semaines en période normale, mais nettement plus de juin à septembre, saison des déménagements. Réclamez une solution 4G provisoire : plusieurs opérateurs en prêtent une, rarement sans qu'on la demande.", fiche: "telecom" },
    { q: "Faut-il apprendre le luxembourgeois ?", a: "Pas pour travailler : l'anglais et le français suffisent dans beaucoup de secteurs. En revanche, oui pour la naturalisation et pour de nombreux emplois publics. L'Institut national des langues Luxembourg et les communes proposent des cours pour adultes.", fiche: "langues" },
    { une: 1, q: "Quel numéro d'urgence appeler ?", a: "Le 112, gratuit et valable partout. Pour les soins courants, il n'existe ni médecin traitant obligatoire ni parcours de soins : vous consultez directement le spécialiste de votre choix.", fiche: "sante_pratique" },
    { une: 1, q: "Comment fonctionne le tri des déchets ?", a: "Tout passe par la commune : elle fournit les bacs, publie le calendrier de collecte et donne accès au centre de recyclage. Récupérez ce calendrier dès l'emménagement.", fiche: "dechets" },
    { q: "Peut-on avoir la double nationalité ?", a: "Oui, le Luxembourg l'admet. La naturalisation suppose cinq ans de résidence légale, un examen de langue luxembourgeoise et le cours « Vivre ensemble au Grand-Duché de Luxembourg ». Anticipez le volet linguistique.", fiche: "nationalite" },
    { q: "Qu'est-ce que l'indexation des salaires ?", a: "Un mécanisme automatique : dès que la moyenne de l'indice des prix sur six mois dépasse de 2,5 % le niveau de la tranche précédente, une nouvelle tranche indiciaire est déclenchée et les salaires, pensions et minima sont revalorisés d'autant.", fiche: "cout_vie" },
    { q: "À quel âge peut-on partir à la retraite au Luxembourg ?", a: "L'âge légal est de 65 ans, avec au moins dix ans d'assurance. Un départ anticipé est possible à 57 ans avec quarante années de cotisations obligatoires, ou à 60 ans avec quarante années en comptant les périodes complémentaires. Le départ à 60 ans exige des mois supplémentaires : un depuis le 1er juillet 2026, deux à partir du 1er janvier 2027, et jusqu'à huit en 2030.", fiche: "pension" },
    { q: "J'ai travaillé en France puis au Luxembourg, est-ce que mes années françaises comptent ?", a: "Oui, pour ouvrir le droit : les périodes accomplies dans un autre pays de l'Union s'additionnent à vos périodes luxembourgeoises. En revanche chaque pays calcule et verse sa propre pension, sur les seules années cotisées chez lui. Il faut au moins une année d'assurance au Luxembourg pour y obtenir une pension.", fiche: "pension" },
    { q: "Où voir mon relevé de carrière pour la pension ?", a: "La CNAP envoie chaque année un extrait de carrière aux assurés qui ont cotisé au Luxembourg l'année précédente et ne touchent pas encore de pension. Vérifiez-le et signalez toute période manquante. Vous pouvez aussi demander à la caisse une estimation du montant de votre future pension.", fiche: "pension" },
    { une: 1, q: "Combien touche-t-on au chômage au Luxembourg ?", a: "L'indemnité représente 80 % du salaire brut moyen des trois derniers mois, ou 85 % si vous avez un enfant à charge. Elle est plafonnée à deux fois et demie le salaire social minimum, puis à deux fois ce salaire après 182 jours. Elle est versée pendant une durée égale aux mois travaillés, dans la limite de douze mois.", fiche: "chomage" },
    { q: "Je suis frontalier et je viens d'être licencié au Luxembourg, qui me verse le chômage ?", a: "C'est l'organisme de votre pays de résidence, selon ses propres règles, et non l'ADEM. Il vous faut le formulaire U1, que l'ADEM établit à partir du certificat de travail rempli par votre dernier employeur. Vous pouvez vous inscrire en complément à l'ADEM pour la recherche d'emploi, sans indemnité.", fiche: "chomage", mots: "frontalier perds perdre travail licencie chomage france travail onem agentur inscription" },
    { q: "Ai-je droit au chômage si je démissionne ?", a: "En principe non. L'indemnité de chômage complet vise la perte involontaire d'emploi, et la démission comme le licenciement pour faute grave l'excluent en règle générale. Mieux vaut avoir signé un nouveau contrat avant de quitter l'ancien.", fiche: "chomage" },
    { q: "Quelle est la durée de la période d'essai au Luxembourg ?", a: "Deux semaines au minimum et six mois au maximum dans le cas général. Le maximum est de trois mois en dessous d'un certain niveau de formation, et de douze mois pour les salaires élevés. L'essai doit être écrit dans le contrat et ne peut pas être renouvelé.", fiche: "contrat_travail" },
    { une: 1, q: "Quel préavis pour démissionner d'un CDI ?", a: "Un mois si vous avez moins de cinq ans d'ancienneté, deux mois entre cinq et dix ans, trois mois au-delà. Le préavis commence le 15 du mois si votre lettre est notifiée avant cette date, sinon le 1er du mois suivant. L'employeur qui licencie doit le double.", fiche: "contrat_travail" },
    { q: "Mon employeur m'a licencié sans donner de raison, est-ce légal ?", a: "Oui, la lettre de licenciement avec préavis n'a pas à contenir les motifs. Vous devez les demander par lettre recommandée dans le mois, et l'employeur a un mois pour répondre avec précision. S'il ne répond pas, le licenciement est abusif, et vous avez trois mois pour saisir le tribunal du travail.", fiche: "contrat_travail" },
    { une: 1, q: "Faut-il un certificat médical pour un seul jour de maladie ?", a: "La loi impose de prévenir l'employeur le premier jour, et de lui remettre un certificat au plus tard le troisième jour d'absence. Pour un ou deux jours, l'information donnée le jour même suffit donc en principe. Votre employeur peut toutefois exiger un certificat dès le premier jour.", fiche: "maladie", mots: "arret certificat jours sans combien" },
    { q: "Peut-on être licencié pendant un arrêt maladie ?", a: "Non, pendant 26 semaines à compter du début de l'arrêt, si l'employeur a été averti le premier jour ou s'il a reçu le certificat au plus tard le troisième. Faites les deux : sans certificat dans les trois jours, la protection s'arrête après ces trois jours. Au-delà de 26 semaines, l'employeur peut de nouveau licencier.", fiche: "maladie" },
    { q: "Ai-je le droit de sortir ou de partir à l'étranger pendant un arrêt maladie ?", a: "Aucune sortie n'est permise les cinq premiers jours. Ensuite, si le médecin l'a autorisé sur le certificat, vous pouvez sortir de 10 à 12 heures et de 14 à 18 heures. Un séjour à l'étranger exige une autorisation préalable de la CNS, demandée au moins une semaine avant le départ.", fiche: "maladie" },
    { q: "Combien de temps dure le congé parental et combien est-il payé ?", a: "À plein temps, il dure quatre ou six mois. Il existe aussi à mi-temps sur huit ou douze mois, et sous forme fractionnée sur vingt mois avec l'accord de l'employeur. L'indemnité remplace votre revenu, entre le salaire social minimum et cinq tiers de ce salaire pour un plein temps.", fiche: "conge_parental" },
    { q: "Quand faut-il demander le congé parental à son employeur ?", a: "Pour le premier congé, pris juste après le congé de maternité, la demande doit arriver au moins deux mois avant le début du congé de maternité. Pour le second, au moins quatre mois avant la date de début souhaitée. Dans les deux cas, par lettre recommandée avec accusé de réception.", fiche: "conge_parental" },
    { q: "Combien de jours de congé de paternité au Luxembourg ?", a: "Dix jours, pour le père ou la personne reconnue comme second parent. Il faut prévenir l'employeur par écrit au moins deux mois à l'avance. Sans cette information dans le délai, les dix jours doivent être pris en une seule fois juste après la naissance, sauf accord avec l'employeur.", fiche: "conge_parental" },
    { une: 1, q: "Suis-je obligé de faire une déclaration d'impôt au Luxembourg ?", a: "Oui si votre revenu imposable dépasse 100 000 euros, s'il dépasse 36 000 euros avec plusieurs salaires ou pensions dans le foyer, ou si vous avez plus de 600 euros de revenus sans retenue à la source, comme des loyers. Dans les autres cas elle est facultative, mais souvent avantageuse.", fiche: "declaration_impot" },
    { une: 1, q: "Quelle est la date limite pour la déclaration d'impôt ?", a: "Le 31 décembre de l'année qui suit l'année d'imposition, depuis les revenus de 2022. L'ancienne date du 31 mars ne s'applique plus. Attention : une déclaration volontaire ou un décompte annuel déposé après cette date n'est pas traité.", fiche: "declaration_impot" },
    { q: "Comment récupérer un trop-payé d'impôt sur mon salaire ?", a: "En demandant un décompte annuel, modèle 163, ou en déposant une déclaration modèle 100, sur MyGuichet.lu ou sur papier. C'est utile surtout si vous n'avez travaillé qu'une partie de l'année ou si vous avez des dépenses déductibles. La demande doit être faite avant le 31 décembre de l'année suivante.", fiche: "declaration_impot" },
    { q: "On vient de se pacser, est-ce qu'on passe tout de suite en classe 2 ?", a: "Non. L'imposition collective des partenaires n'est accordée que sur demande conjointe, et seulement si le partenariat et le domicile commun ont existé du 1er janvier au 31 décembre de l'année d'imposition. L'année de la déclaration de partenariat est donc toujours exclue. Les époux, eux, relèvent de la classe 2 dès l'année du mariage.", fiche: "couple" },
    { q: "Mon PACS français ou ma cohabitation légale belge est-il reconnu au Luxembourg ?", a: "Il n'a pas à être refait, mais il doit être inscrit au répertoire civil, tenu par le Parquet général, pour être assimilé au partenariat luxembourgeois. L'inscription n'est pas obligatoire, mais sans elle vous ne pouvez pas faire valoir les effets sociaux et de droit du travail. Pour l'imposition collective, une attestation de l'autorité étrangère suffit. Les documents d'un autre État membre de l'Union sont acceptés sans apostille.", fiche: "couple" },
    { q: "Combien de temps à l'avance faut-il déposer un dossier de mariage à la commune ?", a: "Au plus tard un mois avant la date souhaitée, et il est conseillé de s'y prendre deux à trois mois avant. L'acte de naissance doit dater de moins de six mois. Ce sont les documents venus de l'étranger et leurs traductions qui allongent les délais, pas la commune.", fiche: "couple" },
    { q: "Quelle est la date limite pour demander la bourse d'études (AideFi) ?", a: "Il y a une demande par semestre. Pour l'année 2026/2027, le semestre d'hiver se demandait du 3 août au 30 novembre 2026, et le semestre d'été se demande du 1er février au 31 mai 2027. Une demande tardive est refusée, mais un dossier déposé à temps peut être complété ensuite.", fiche: "etudes" },
    { q: "Mon enfant a-t-il droit à la bourse luxembourgeoise si je suis frontalier ?", a: "Oui, sous conditions. Dans le cas le plus courant, vous devez travailler au Luxembourg, contribuer à son entretien et y avoir travaillé au moins cinq ans cumulés au cours des dix années précédant la demande. Il doit aussi demander l'aide de son pays de résidence et joindre la réponse officielle, positive ou négative.", fiche: "etudes" },
    { q: "Combien touche un étudiant avec l'aide de l'État luxembourgeois ?", a: "Pour 2026/2027, la bourse de base est de 1 289 euros par semestre. S'y ajoutent selon la situation une bourse de mobilité de 1 686 euros, une bourse sur critères sociaux jusqu'à 2 500 euros et une bourse familiale de 307 euros, toujours par semestre. Un prêt garanti par l'État de 3 250 euros par semestre est proposé en plus, sans obligation de l'accepter.", fiche: "etudes", mots: "pret etudiant emprunt bourse" },
    { q: "Que faut-il faire à la commune quand on quitte le Luxembourg ?", a: "Une déclaration de départ, à la commune de résidence, au plus tard la veille du départ. Elle se fait à la commune ou en ligne sur MyGuichet. Gardez-en une copie, elle sert de justificatif pour résilier des contrats et prouver la date de fin de résidence.", fiche: "quitter" },
    { q: "Est-ce que je récupère mes impôts si je pars du Luxembourg en cours d'année ?", a: "Souvent en partie, mais seulement si vous le demandez. La retenue sur salaire est calculée comme si vous restiez toute l'année, elle est donc fréquemment trop élevée pour une année incomplète. La régularisation passe par une déclaration ou un décompte annuel, à déposer au plus tard le 31 décembre de l'année suivante.", fiche: "quitter" },
    { q: "Est-ce que je perds ma retraite luxembourgeoise si je quitte le pays ?", a: "Non, les périodes cotisées restent acquises. La pension se demandera le moment venu auprès de l'organisme de votre pays de résidence, qui saisira la caisse luxembourgeoise. Il faut au moins un an de travail au Luxembourg pour une pension luxembourgeoise, et en deçà les mois cotisés sont pris en compte par les autres pays selon les règles de coordination.", fiche: "quitter" },
    { q: "Comment déclarer son chien au Luxembourg ?", a: "Faites d'abord poser une puce électronique et établir un certificat par un vétérinaire, puis procurez-vous une attestation d'assurance responsabilité civile couvrant le chien. Avec ces deux pièces, déclarez le chien à votre commune de résidence, qui vous remet un récépissé. La loi fixe le délai à quatre mois à compter de la naissance du chien, et à un mois quand vous arrivez de l'étranger avec lui.", fiche: "animaux" },
    { q: "Combien coûte la taxe sur les chiens ?", a: "Elle dépend de la commune. La loi impose un minimum de dix euros par an, et chaque conseil communal fixe le montant réel, qui peut être nettement plus élevé. Elle n'est pas remboursée si le chien meurt ou est perdu en cours d'année.", fiche: "animaux" },
    { q: "Mon chien doit-il être tenu en laisse au Luxembourg ?", a: "Oui à l'intérieur des agglomérations, sauf dans les zones de liberté que certaines communes délimitent. En dehors, il doit rester sous votre contrôle. Les chiens classés comme susceptibles d'être dangereux doivent être tenus en laisse partout, sauf dispense inscrite dans leur diplôme de dressage.", fiche: "animaux" },
    { q: "Je suis étranger, est-ce que je peux voter au Luxembourg ?", a: "Aux élections communales, oui, quelle que soit votre nationalité et sans durée minimale de résidence. Aux européennes, oui si vous êtes citoyen d'un autre État membre de l'Union. Les législatives sont réservées aux Luxembourgeois.", fiche: "vote", mots: "voter vote elections communales europeennes etranger" },
    { q: "Jusqu'à quand peut-on s'inscrire sur les listes électorales ?", a: "Au plus tard le cinquante-cinquième jour avant le scrutin, pour les communales comme pour les européennes. La demande se fait à la commune de résidence ou en ligne. L'inscription vaut ensuite pour les scrutins suivants, tant que vous ne demandez pas votre radiation.", fiche: "vote" },
    { q: "Le vote est-il vraiment obligatoire pour un étranger inscrit ?", a: "Oui, l'obligation vaut pour tout électeur inscrit, quelle que soit sa nationalité. Une abstention non justifiée est passible d'une amende de 100 à 250 euros, et de 500 à 1 000 euros en cas de récidive dans les cinq ans. Les électeurs de plus de soixante-quinze ans sont excusés d'office, et le vote par correspondance permet de voter en cas d'absence.", fiche: "vote" },
    { q: "Peut-on changer de fournisseur d'électricité, et est-ce payant ?", a: "Oui, librement et gratuitement. Le changement ne touche pas au raccordement, le gestionnaire de réseau l'effectue en vingt-quatre heures au plus pour l'électricité depuis le 1er janvier 2026, et le nouveau fournisseur se charge en général de résilier l'ancien contrat. Seul un contrat à durée déterminée peut prévoir des pénalités en cas de sortie avant son terme.", fiche: "energie" },
    { q: "Y a-t-il encore une prime pour acheter une voiture électrique ?", a: "Oui. Le régime a été prolongé pour les véhicules achetés ou pris en leasing jusqu'au 30 juin 2030, avec une aide de 6 000 ou 3 000 euros selon la consommation du modèle, et de 1 500 euros pour une occasion d'au moins trois ans. L'aide pour les vélos est en revanche réservée aux personnes qui touchent l'allocation de vie chère ou la prime énergie, deux aides remplacées au 1er janvier 2027 par un complément de vie chère : la loi ne dit pas si celui-ci y donnera droit.", fiche: "energie" },
    { q: "Que faire avec le compteur d'électricité quand on déménage ?", a: "Relevez l'index le jour même, photographiez-le et transmettez-le à votre fournisseur. Le décompte final doit vous parvenir dans les six semaines suivant la résiliation. Dans le nouveau logement, concluez un contrat rapidement : à défaut, vous êtes alimenté par le fournisseur par défaut, généralement plus cher et limité à six mois.", fiche: "energie" }
  ],

  // Parcours : chaque étape peut renvoyer vers une fiche, et ne s'afficher
  // que si le profil correspond. Conditions possibles :
  //   enfants: true       le foyer a des enfants
  //   vehicule: true      un véhicule accompagne le déménagement
  //   logement: "Louer" | "Acheter"
  //   statut: "Independant" | "Salarie"
  timeline: [
    { phase: "Avant le départ", items: [
      { t: "Contacter les écoles : la démarche la plus longue, à engager avant la recherche de logement.", fiche: "ecole", si: { enfants: true } },
      { t: "Demander à l'école d'origine le certificat de radiation et les bulletins des dernières années.", fiche: "ecole", si: { enfants: true } },
      { t: "S'inscrire sur les listes d'attente des crèches, sans attendre d'avoir un logement.", fiche: "garde", si: { enfants: true } },
      { t: "Vérifier la validité des passeports et pièces d'identité de tout le foyer.", fiche: "arrivee" },
      { t: "Rassembler les actes de naissance et de mariage, récents et traduits si nécessaire.", fiche: "arrivee" },
      { t: "Définir ses critères de commune selon son mode de déplacement et les trajets quotidiens.", fiche: "choisir_commune" },
      { t: "Préparer le dossier de location complet avant la première visite.", fiche: "recherche_logement", si: { logement: "Louer" } },
      { t: "Lire l'adresse retenue sur les cartes officielles avant de signer : crues, pluies fortes, bruit, projets autour.", fiche: "lire_adresse" },
      { t: "Mesurer la cabine d'ascenseur et les portes avant de commander des meubles.", fiche: "emmenagement" },
      { t: "Étudier les quotités de financement et la règle de TVA avant de faire une offre.", fiche: "achat", si: { logement: "Acheter" } },
      { t: "Demander à son assureur automobile un relevé d'informations, pour transférer le bonus.", fiche: "assurance_auto", si: { vehicule: true } },
      { t: "Vérifier si le régime des impatriés peut s'appliquer, avant la signature du contrat de travail.", fiche: "impatries" }
    ]},
    { phase: "Semaine 1", items: [
      { t: "Déclarer son arrivée à la commune, dans les huit jours.", fiche: "arrivee" },
      { t: "Récupérer le certificat de résidence et noter le matricule.", fiche: "arrivee" },
      { t: "Ouvrir un compte bancaire local et demander LuxTrust dans la foulée.", fiche: "banque" },
      { t: "Souscrire l'assurance habitation, exigée avant la remise des clés.", fiche: "assurance_habitation" },
      { t: "Souscrire internet et réclamer une solution 4G provisoire.", fiche: "telecom" },
      { t: "Repérer le calendrier de collecte des déchets et le centre de recyclage.", fiche: "dechets" }
    ]},
    { phase: "Mois 1", items: [
      { t: "Vérifier l'affiliation à la sécurité sociale, faite par l'employeur pour un salarié.", fiche: "matricule" },
      { t: "Attendre la fiche de retenue d'impôt : elle est émise automatiquement après l'affiliation à la sécurité sociale, sous une trentaine de jours ouvrables.", fiche: "impots_classes" },
      { t: "Vérifier la classe inscrite sur la fiche de retenue dès réception, et demander la correction au bureau RTS (formulaire 164 R) si elle est erronée.", fiche: "conseil_fiscal" },
      { t: "Demander les allocations familiales à la Caisse pour l'avenir des enfants.", fiche: "allocations", si: { enfants: true } },
      { t: "Demander le chèque-service accueil à la commune.", fiche: "garde", si: { enfants: true } },
      { t: "Chercher un médecin et un pédiatre, avant d'en avoir besoin.", fiche: "sante_pratique" },
      { t: "Étudier une complémentaire santé, à souscrire tôt à cause des délais de carence.", fiche: "assurance_sante" },
      { t: "Déclarer l'activité indépendante au CCSS, dans les huit jours.", fiche: "independant", si: { statut: "Independant" } }
    ]},
    { phase: "Mois 2 et 3", items: [
      { t: "Assurer le véhicule, préalable obligatoire à l'immatriculation.", fiche: "assurance_auto", si: { vehicule: true } },
      { t: "Immatriculer le véhicule selon votre cas : import, achat professionnel ou entre particuliers.", fiche: "vehicule", si: { vehicule: true } },
      { t: "Vérifier l'application du régime des impatriés sur les fiches de paie.", fiche: "impatries" },
      { t: "Résilier les contrats restés actifs dans le pays de départ.", fiche: "telecom" },
      { t: "Se renseigner sur les cours de langue proposés par la commune.", fiche: "langues" }
    ]},
    { phase: "Première année", items: [
      { t: "Préparer la première déclaration d'impôt et vérifier la classe appliquée.", fiche: "impots_classes" },
      { t: "Recenser les postes déductibles : déplacements, prévoyance, garde, épargne-logement.", fiche: "deductions" },
      { t: "En couple avec un conjoint non résident, étudier l'imposition collective.", fiche: "impots_classes" },
      { t: "Réévaluer les contrats souscrits dans l'urgence : télécoms, assurances, banque.", fiche: "assurance_habitation" },
      { t: "Contester par écrit toute facturation anormale, avant qu'elle ne devienne définitive.", fiche: "reclamation" },
      { t: "Envisager des cours de luxembourgeois si la naturalisation fait partie des projets.", fiche: "nationalite" },
      { t: "Déposer la déclaration d'impôt ou le décompte annuel avant le 31 décembre de l'année suivante.", fiche: "declaration_impot" },
      { t: "S'inscrire sur les listes électorales de la commune : aucune durée de résidence n'est exigée.", fiche: "vote" },
      { t: "Après 185 jours de résidence : enregistrer un permis européen, facultatif et gratuit, ou faire transcrire un permis d'un autre pays, obligatoire dans les douze mois.", fiche: "permis", si: { vehicule: true } },
      { t: "Déclarer le chien à la commune dans le mois de l'arrivée, avec puce, certificat vétérinaire et assurance.", fiche: "animaux" }
    ]}
  ]
};
