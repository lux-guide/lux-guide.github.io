// Le graphe du guide : ce qui va avec quoi, et pourquoi.
//
// C'est un multigraphe : deux sujets peuvent être liés de plusieurs façons à la fois (acheter
// vient avant l'assurance de la maison, et change aussi l'impôt). Un lien a donc toujours un type.
// Les nœuds : les fiches, les moments de la vie, les organismes, les outils, les lettres, les lois.
// Il sert au bloc « Autour de cette démarche » de chaque fiche, à la page « Plan du guide » et à
// graphe.json, le tout en six langues, fabriqué par _outils/pages.js.
//
// Aucun lien n'est inventé. À droite de chaque lien, un mot-preuve : il doit se trouver dans le
// texte français d'une des deux fiches, sinon la fabrication s'arrête. Quand une fiche change et
// que le mot disparaît, on relit le lien au lieu de le laisser mentir.
"use strict";

// Les types, dans l'ordre où une fiche les montre. [de A vers B, de B vers A]
//   avant  : A se fait avant B            ouvre  : A donne droit à B, ou le rend possible
//   change : A modifie B                  mal    : si A se passe mal, on lit B
//   aussi  : les deux se lisent ensemble (sans sens)
var LIENS = {
  avant: [
    "titre_sejour > arrivee : titre de séjour", "arrivee > matricule : matricule", "arrivee > banque : banque", "arrivee > garde : déclaration d'arrivée",
    "arrivee > ecole : inscription à la commune", "arrivee > permis : 185 jours", "arrivee > vehicule : déclaration d'arrivée", "arrivee > animaux : chien",
    "choisir_commune > recherche_logement : trajet", "recherche_logement > bail : garantie", "lire_adresse > bail : bail", "banque > bail : garantie bancaire",
    "bail > assurance_habitation : locataire", "bail > emmenagement : bail", "emmenagement > energie : (?:énergie|électricité|luminaires)", "emmenagement > telecom : internet", "emmenagement > dechets : (?:poubelle|déchets)",
    "demenager > emmenagement : (?:meubles|déménage)", "banque > achat : (?:banque|prêt)", "lire_adresse > achat : (?:acheter|achat)", "achat > assurance_habitation : (?:propriétaire|prêt)",
    "emploi > contrat_travail : contrat", "metiers_sante > emploi : (?:infirmi|soignant)", "assurance_auto > vehicule : (?:attestation|carte verte|assurance)",
    "impots_classes > conseil_fiscal : classe", "conseil_fiscal > deductions : déduc", "deductions > declaration_impot : déclaration", "luxtrust > declaration_impot : (?:MyGuichet|LuxTrust)",
    "langues > nationalite : luxembourgeois", "ecole > etudes : (?:études|diplôme)", "conge_parental > garde : (?:crèche|garde)", "chomage > emploi : ADEM", "papiers > quitter : (?:passeport|carte d'identité|commune)"
  ],
  ouvre: [
    "matricule > sante_pratique : CNS", "matricule > maladie : CNS", "matricule > pension : (?:cotis|CNAP)", "contrat_travail > conges : congé", "contrat_travail > chomage : chômage", "emploi > impatries : (?:impatri|recrut)",
    "arrivee > allocations : résid", "arrivee > vote : commune", "achat > interets : intérêts", "banque > luxtrust : LuxTrust", "conge_parental > allocations : allocation", "etudes > allocations : allocation",
    "vote > nationalite : nationalité", "maladie > handicap : (?:invalidité|reclassement|handicap)", "deces > pension : (?:pension|survie)"
  ],
  change: [
    "couple > impots_classes : (?:classe|impos)", "couple > declaration_impot : (?:déclar|impos)", "separation > impots_classes : classe", "separation > allocations : allocation", "separation > probleme_logement : (?:bail|logement)",
    "deces > impots_classes : (?:veu|décès)", "achat > declaration_impot : (?:intérêts|prêt)", "independant > declaration_impot : (?:indépendant|bénéfice)", "independant > matricule : (?:affiliation|sécurité sociale)",
    "demenager > vehicule : (?:adresse|carte grise|immatricul)", "demenager > energie : (?:compteur|fournisseur)", "demenager > animaux : (?:chien|commune)", "impatries > impots_classes : impôt", "frontalier > chomage : chômage", "frontalier > allocations : allocation",
    "changements_2027 > impots_classes : barème", "changements_2027 > allocations : allocation", "changements_2027 > energie : (?:énergie|électricité)", "cout_vie > choisir_commune : loyer",
    "quitter > pension : pension", "quitter > vehicule : (?:voiture|immatricul|plaques)", "handicap > declaration_impot : (?:impôt|abattement)", "pension > declaration_impot : (?:pension|abattement)"
  ],
  mal: [
    "bail > probleme_logement : (?:propriétaire|commission des loyers)", "demenager > probleme_logement : propriétaire", "contrat_travail > probleme_travail : (?:licenci|tribunal)", "maladie > probleme_travail : (?:licenci|certificat)", "probleme_travail > chomage : (?:licenci|chômage)",
    "couple > separation : (?:sépar|divorce|dissol)", "separation > violences : violen", "chomage > coup_dur : (?:chômage|aide|REVIS)", "cout_vie > coup_dur : (?:aide|vie chère)", "probleme_logement > coup_dur : (?:loyer|office social)",
    "telecom > reclamation : (?:opérateur|contrat|médiat)", "energie > reclamation : (?:fournisseur|facture|ILR)", "sante_pratique > reclamation : (?:médiat|réclam)", "assurance_auto > reclamation : assur", "assurance_habitation > reclamation : assur", "administration > reclamation : (?:réclam|médiat|ombuds)", "banque > coup_dur : (?:dette|compte)"
  ],
  aussi: [
    "arrivee > administration : commune", "garde > ecole : (?:enfant|école)", "ecole > langues : langue", "transport > choisir_commune : (?:train|bus|tram|transport)", "transport > frontalier : (?:train|frontière)", "sorties > langues : (?:langue|club|associ)", "sorties > garde : enfant",
    "logement_abordable > achat : (?:abordable|achat|acheter)", "logement_abordable > recherche_logement : (?:abordable|social)", "handicap > emploi : (?:travail|emploi)", "administration > luxtrust : MyGuichet", "papiers > administration : commune", "papiers > nationalite : (?:passeport|nationalité)", "independant > emploi : activité",
    "metiers_sante > sante_pratique : (?:médecin|soin)", "assurance_sante > sante_pratique : (?:dentaire|soins)", "assurance_sante > deductions : (?:assurance|cotisation)", "titre_sejour > emploi : (?:employeur|travail)", "pension > deductions : (?:pension|prévoyance|retraite)", "dechets > animaux : (?:commune|déchets)", "permis > vehicule : (?:voiture|permis)", "changements_2027 > cout_vie : (?:prix|salaire)"
  ]
};

// Les moments de la vie, et les fiches à lire dans l'ordre. f, t : l'icône et la couleur.
// Une lettre (app/lettres.js) est déjà dans la colonne de sa fiche ; ici, les autres fiches où elle sert.
var LETTRES = {
  "conge-bail": "demenager bail", "depart-accord": "demenager bail probleme_logement", "quitter-colocation": "demenager bail", garantie: "bail demenager probleme_logement",
  "hausse-loyer": "bail probleme_logement", "contester-loyer": "bail probleme_logement", "salaire-impaye": "contrat_travail probleme_travail coup_dur", demission: "contrat_travail emploi",
  "motifs-licenciement": "chomage probleme_travail contrat_travail", "certificat-travail": "chomage contrat_travail", "conge-parental": "conge_parental",
  "contester-facture": "reclamation telecom energie", "resilier-assurance": "assurance_auto assurance_habitation", "resilier-abonnement": "cout_vie reclamation"
};
// Un délai (app/echeances.js) porte sa fiche ; ici, les autres fiches où il compte.
var DELAIS = { conge: "demenager", garantie: "demenager", resilier: "assurance_auto", chomage: "emploi", declarer: "conge_parental", voiture: "arrivee" };
var MOMENTS = [
  ["arriver", "avion", "demarches", "titre_sejour arrivee matricule banque impots_classes conseil_fiscal", { fr: "J'arrive au Luxembourg", en: "I am moving to Luxembourg", pt: "Vou chegar ao Luxemburgo", de: "Ich ziehe nach Luxemburg", it: "Arrivo in Lussemburgo", es: "Llego a Luxemburgo" }],
  ["louer", "cle", "logement", "choisir_commune recherche_logement lire_adresse bail assurance_habitation emmenagement", { fr: "Je cherche à louer", en: "I want to rent", pt: "Quero arrendar", de: "Ich suche eine Mietwohnung", it: "Cerco casa in affitto", es: "Busco piso de alquiler" }],
  ["acheter", "maison", "logement", "choisir_commune lire_adresse logement_abordable achat interets assurance_habitation", { fr: "Je veux acheter", en: "I want to buy", pt: "Quero comprar casa", de: "Ich möchte kaufen", it: "Voglio comprare casa", es: "Quiero comprar" }],
  ["demenager", "carton", "logement", "demenager recherche_logement bail emmenagement energie dechets", { fr: "Je déménage", en: "I am moving home", pt: "Vou mudar de casa", de: "Ich ziehe um", it: "Cambio casa", es: "Me mudo" }],
  ["travailler", "mallette", "travail", "langues emploi contrat_travail impots_classes conges", { fr: "Je cherche du travail", en: "I am looking for a job", pt: "Procuro trabalho", de: "Ich suche Arbeit", it: "Cerco lavoro", es: "Busco trabajo" }],
  ["entreprendre", "outil", "travail", "independant matricule declaration_impot pension", { fr: "Je me mets à mon compte", en: "I am going self-employed", pt: "Vou trabalhar por conta própria", de: "Ich mache mich selbstständig", it: "Mi metto in proprio", es: "Me hago autónomo" }],
  ["frontalier", "frontiere", "travail", "frontalier contrat_travail impots_classes chomage allocations", { fr: "Je suis frontalier", en: "I am a cross-border worker", pt: "Sou fronteiriço", de: "Ich bin Grenzgänger", it: "Sono frontaliere", es: "Soy trabajador fronterizo" }],
  ["enfant", "bebe", "vivre", "conge_parental allocations garde ecole", { fr: "Un bébé arrive", en: "A baby is on the way", pt: "Vem aí um bebé", de: "Ein Baby kommt", it: "Arriva un bambino", es: "Viene un bebé" }],
  ["couple", "anneaux", "vivre", "couple impots_classes declaration_impot achat", { fr: "On se marie ou on se pacse", en: "We are getting married or registering", pt: "Vamos casar ou viver em parceria", de: "Wir heiraten oder tragen uns ein", it: "Ci sposiamo o ci uniamo", es: "Nos casamos o nos registramos" }],
  ["voiture", "voiture", "demarches", "permis assurance_auto vehicule transport", { fr: "J'ai une voiture", en: "I have a car", pt: "Tenho carro", de: "Ich habe ein Auto", it: "Ho un'auto", es: "Tengo coche" }],
  ["malade", "soin", "vivre", "maladie sante_pratique assurance_sante handicap", { fr: "Je suis malade", en: "I am ill", pt: "Estou doente", de: "Ich bin krank", it: "Sono malato", es: "Estoy enfermo" }],
  ["chomage", "parapluie", "travail", "probleme_travail chomage emploi coup_dur", { fr: "Je perds mon emploi", en: "I am losing my job", pt: "Perco o emprego", de: "Ich verliere meine Arbeit", it: "Perdo il lavoro", es: "Pierdo el trabajo" }],
  ["separation", "separer", "aide", "separation violences impots_classes allocations coup_dur", { fr: "On se sépare", en: "We are separating", pt: "Vamos separar-nos", de: "Wir trennen uns", it: "Ci separiamo", es: "Nos separamos" }],
  ["retraite", "pousse", "argent", "pension deductions declaration_impot", { fr: "Je prépare ma retraite", en: "I am planning my retirement", pt: "Preparo a reforma", de: "Ich plane meine Rente", it: "Preparo la pensione", es: "Preparo la jubilación" }],
  ["deces", "fleur", "aide", "deces pension impots_classes", { fr: "Un proche est mort", en: "Someone close has died", pt: "Morreu alguém próximo", de: "Ein Angehöriger ist gestorben", it: "È morta una persona cara", es: "Ha muerto un ser querido" }],
  ["partir", "sortie", "demarches", "quitter demenager vehicule pension", { fr: "Je quitte le Luxembourg", en: "I am leaving Luxembourg", pt: "Vou deixar o Luxemburgo", de: "Ich verlasse Luxemburg", it: "Lascio il Lussemburgo", es: "Me voy de Luxemburgo" }]
];

// Qui s'en occupe. Trouvé dans le texte de la fiche : deux mentions au moins, trois organismes au plus.
var ORGANISMES = [
  ["commune", "La commune", /\b(?:à|dans|de) (?:la|votre) (?:nouvelle )?commune\b|(?<=[.,:;] |^)la commune\b|administration communale/gim, "../communes/", { fr: "l'administration de votre lieu de vie", en: "your town hall", pt: "a câmara do lugar onde vive", de: "Ihre Gemeindeverwaltung", it: "il Suo municipio", es: "su ayuntamiento" }],
  ["guichet", "Guichet.lu", /Guichet\.lu|MyGuichet/g, "https://guichet.public.lu/", { fr: "les démarches de l'État, en ligne", en: "state procedures, online", pt: "os serviços do Estado, em linha", de: "Behördengänge des Staates, online", it: "le pratiche dello Stato, in linea", es: "los trámites del Estado, en línea" }],
  ["ccss", "CCSS", /\bCCSS\b|Centre commun de la sécurité sociale/g, "https://ccss.public.lu/", { fr: "l'affiliation à la sécurité sociale", en: "social security registration", pt: "a inscrição na segurança social", de: "Anmeldung zur Sozialversicherung", it: "l'iscrizione alla sicurezza sociale", es: "el alta en la seguridad social" }],
  ["cns", "CNS", /\bCNS\b|Caisse nationale de santé/g, "https://cns.public.lu/", { fr: "la caisse de maladie", en: "the health fund", pt: "a caixa de saúde", de: "die Krankenkasse", it: "la cassa malattia", es: "la caja de enfermedad" }],
  ["cae", "CAE", /\bCAE\b|Caisse pour l'avenir des enfants/g, "https://cae.public.lu/", { fr: "les allocations et le congé parental", en: "child benefit and parental leave", pt: "os abonos e a licença parental", de: "Kindergeld und Elternzeit", it: "gli assegni e il congedo parentale", es: "las prestaciones y el permiso parental" }],
  ["cnap", "CNAP", /\bCNAP\b|Caisse nationale d'assurance pension/g, "https://cnap.public.lu/", { fr: "les pensions du secteur privé", en: "private sector pensions", pt: "as pensões do setor privado", de: "Renten der Privatwirtschaft", it: "le pensioni del settore privato", es: "las pensiones del sector privado" }],
  ["acd", "ACD", /\bACD\b|contributions directes|bureau d'imposition|bureau RTS/g, "https://impotsdirects.public.lu/", { fr: "l'administration des impôts", en: "the tax office", pt: "a administração fiscal", de: "die Steuerverwaltung", it: "l'amministrazione fiscale", es: "la administración de impuestos" }],
  ["adem", "ADEM", /\bADEM\b/g, "https://adem.public.lu/", { fr: "l'agence pour l'emploi", en: "the employment agency", pt: "a agência de emprego", de: "die Arbeitsagentur", it: "l'agenzia per l'impiego", es: "la agencia de empleo" }],
  ["itm", "ITM", /\bITM\b|Inspection du travail/g, "https://itm.public.lu/", { fr: "l'inspection du travail", en: "the labour inspectorate", pt: "a inspeção do trabalho", de: "die Gewerbeaufsicht", it: "l'ispettorato del lavoro", es: "la inspección de trabajo" }],
  ["snca", "SNCA", /\bSNCA\b|Société nationale de circulation automobile/g, "https://snca.public.lu/", { fr: "les permis et les cartes grises", en: "licences and car registration", pt: "as cartas e as matrículas", de: "Führerscheine und Zulassungen", it: "patenti e immatricolazioni", es: "permisos y matriculaciones" }],
  ["snct", "SNCT", /\bSNCT\b|contrôle technique/g, "https://www.snct.lu/", { fr: "le contrôle technique", en: "the vehicle inspection", pt: "a inspeção técnica", de: "die Fahrzeugprüfung", it: "la revisione", es: "la inspección técnica" }],
  ["ilr", "ILR", /\bILR\b|Institut luxembourgeois de régulation/g, "https://www.ilr.lu/", { fr: "le régulateur de l'énergie et des télécoms", en: "the energy and telecoms regulator", pt: "o regulador da energia e das telecomunicações", de: "die Aufsicht für Energie und Telekom", it: "il regolatore di energia e telecomunicazioni", es: "el regulador de la energía y las telecomunicaciones" }],
  ["police", "Police", /\b[Pp]olice (?!d'assurance|habitation|auto)(?=[a-zé,.:;])|\ble 113\b/g, "https://police.public.lu/", { fr: "le 113 en cas d'urgence", en: "call 113 in an emergency", pt: "113 em caso de urgência", de: "113 im Notfall", it: "il 113 in caso di emergenza", es: "el 113 en caso de urgencia" }]
];

// Les outils du site et les textes de loi qui servent à une fiche.
var OUTILS = {
  salaire: "impots_classes contrat_travail emploi", communes: "choisir_commune recherche_logement demenager transport", loyer: "bail probleme_logement",
  echeances: "arrivee demenager conge_parental chomage etudes declaration_impot allocations pension coup_dur", frontaliers: "frontalier", epargne: "pension deductions", vie: "deductions", acte: "vehicule"
};
var LOIS = {
  bail: "bail demenager probleme_logement", travail: "contrat_travail conges probleme_travail conge_parental maladie", nationalite: "nationalite", civil: "couple separation deces", partenariat: "couple",
  immigration: "titre_sejour", etudes: "etudes", assurance: "assurance_habitation assurance_auto", "logement-abordable": "logement_abordable", revis: "coup_dur", "subvention-loyer": "coup_dur recherche_logement", consommation: "reclamation", copropriete: "achat"
};

// Les mots de l'habillage. t : [A vers B, B vers A] pour chaque type.
var MOTS = {
  fr: { titre: "Autour de cette démarche", ici: "Vous êtes ici", plan: "Voir tout le plan du guide", t: { avant: ["Ensuite", "À faire avant"], ouvre: ["Cela donne droit à", "C'est possible grâce à"], change: ["Cela change aussi", "Cela dépend de"], mal: ["Si ça se passe mal", "Le point de départ"], aussi: ["À lire avec", "À lire avec"], org: ["Qui s'en occupe"], outil: ["Pour calculer ou préparer"], lettre: ["Lettres prêtes"], delai: ["Les délais"], loi: ["Ce que dit la loi"] },
    legende: { avant: "à faire avant", ouvre: "donne droit à", change: "modifie", mal: "si ça se passe mal", aussi: "à lire ensemble" },
    fichier: "plan/index", h1: "Plan du guide", seo: "Plan du guide : toutes les démarches au Luxembourg, reliées entre elles", court: "Toutes les démarches et ce qui les relie",
    chapo: "Choisissez ce qui vous arrive, ou touchez un sujet : le plan montre ce qu'il faut faire avant, ce qui suit et ce que cela change.", moments: "Que vous arrive-t-il ?", carte: "Tous les sujets, par thème", ouvrir: "Lire cette fiche", vide: "Touchez un sujet pour voir ses liens.", tout: "Fermer", ordre: "À lire dans cet ordre", texte: "#n sujets, #l liens. Chaque lien vient du texte des fiches." },
  en: { titre: "What goes with this", ici: "You are here", plan: "See the whole guide map", t: { avant: ["Next", "Do this first"], ouvre: ["This gives you", "Possible thanks to"], change: ["This also changes", "This depends on"], mal: ["If it goes wrong", "Where it starts"], aussi: ["Read together with", "Read together with"], org: ["Who deals with it"], outil: ["To work it out or prepare"], lettre: ["Letters ready to send"], delai: ["Deadlines"], loi: ["What the law says"] },
    legende: { avant: "comes first", ouvre: "gives you", change: "changes", mal: "if it goes wrong", aussi: "read together" },
    fichier: "guide-map", h1: "Guide map", seo: "Guide map: every procedure in Luxembourg and how they connect", court: "Every procedure and what connects them",
    chapo: "Choose what is happening to you, or tap a topic: the map shows what to do first, what comes next and what it changes.", moments: "What is happening?", carte: "All topics, by theme", ouvrir: "Read this guide", vide: "Tap a topic to see its links.", tout: "Close", ordre: "Read in this order", texte: "#n topics, #l links. Every link comes from the text of the guides." },
  pt: { titre: "O que está ligado a isto", ici: "Está aqui", plan: "Ver o mapa completo do guia", t: { avant: ["A seguir", "A fazer antes"], ouvre: ["Isto dá direito a", "Possível graças a"], change: ["Isto também altera", "Isto depende de"], mal: ["Se correr mal", "O ponto de partida"], aussi: ["Ler em conjunto com", "Ler em conjunto com"], org: ["Quem trata disto"], outil: ["Para calcular ou preparar"], lettre: ["Cartas prontas"], delai: ["Os prazos"], loi: ["O que diz a lei"] },
    legende: { avant: "a fazer antes", ouvre: "dá direito a", change: "altera", mal: "se correr mal", aussi: "ler em conjunto" },
    fichier: "mapa-do-guia", h1: "Mapa do guia", seo: "Mapa do guia: todas as formalidades no Luxemburgo e como se ligam", court: "Todas as formalidades e o que as liga",
    chapo: "Escolha o que lhe está a acontecer, ou toque num tema: o mapa mostra o que fazer antes, o que vem a seguir e o que isso altera.", moments: "O que lhe está a acontecer?", carte: "Todos os temas", ouvrir: "Ler esta ficha", vide: "Toque num tema para ver as ligações.", tout: "Fechar", ordre: "A ler por esta ordem", texte: "#n temas, #l ligações. Cada ligação vem do texto das fichas." },
  de: { titre: "Was damit zusammenhängt", ici: "Sie sind hier", plan: "Die ganze Ratgeber-Karte ansehen", t: { avant: ["Danach", "Zuerst erledigen"], ouvre: ["Das ermöglicht", "Möglich durch"], change: ["Das ändert auch", "Das hängt ab von"], mal: ["Wenn es schiefgeht", "Wo es anfängt"], aussi: ["Dazu passt", "Dazu passt"], org: ["Wer zuständig ist"], outil: ["Zum Rechnen oder Vorbereiten"], lettre: ["Fertige Briefe"], delai: ["Fristen"], loi: ["Was das Gesetz sagt"] },
    legende: { avant: "kommt zuerst", ouvre: "ermöglicht", change: "ändert", mal: "wenn es schiefgeht", aussi: "gehört zusammen" },
    fichier: "ratgeber-karte", h1: "Ratgeber-Karte", seo: "Ratgeber-Karte: alle Behördengänge in Luxemburg und wie sie zusammenhängen", court: "Alle Schritte und was sie verbindet",
    chapo: "Wählen Sie, was bei Ihnen gerade ansteht, oder tippen Sie auf ein Thema: Die Karte zeigt, was zuerst kommt, was danach folgt und was sich dadurch ändert.", moments: "Was steht bei Ihnen an?", carte: "Alle Themen", ouvrir: "Diesen Ratgeber lesen", vide: "Tippen Sie auf ein Thema, um die Verbindungen zu sehen.", tout: "Schließen", ordre: "In dieser Reihenfolge lesen", texte: "#n Themen, #l Verbindungen. Jede Verbindung stammt aus dem Text der Ratgeber." },
  it: { titre: "Che cosa è collegato", ici: "Lei è qui", plan: "Vedere tutta la mappa della guida", t: { avant: ["Poi", "Da fare prima"], ouvre: ["Questo dà diritto a", "Possibile grazie a"], change: ["Questo cambia anche", "Questo dipende da"], mal: ["Se va male", "Il punto di partenza"], aussi: ["Da leggere insieme a", "Da leggere insieme a"], org: ["Chi se ne occupa"], outil: ["Per calcolare o preparare"], lettre: ["Lettere pronte"], delai: ["Le scadenze"], loi: ["Che cosa dice la legge"] },
    legende: { avant: "da fare prima", ouvre: "dà diritto a", change: "cambia", mal: "se va male", aussi: "da leggere insieme" },
    fichier: "mappa-della-guida", h1: "Mappa della guida", seo: "Mappa della guida: tutte le pratiche in Lussemburgo e come si collegano", court: "Tutte le pratiche e che cosa le collega",
    chapo: "Scelga che cosa Le succede, o tocchi un tema: la mappa mostra che cosa fare prima, che cosa viene dopo e che cosa cambia.", moments: "Che cosa Le succede?", carte: "Tutti i temi", ouvrir: "Leggere questa scheda", vide: "Tocchi un tema per vedere i collegamenti.", tout: "Chiudere", ordre: "Da leggere in quest'ordine", texte: "#n temi, #l collegamenti. Ogni collegamento viene dal testo delle schede." },
  es: { titre: "Lo que va con esto", ici: "Está aquí", plan: "Ver todo el mapa de la guía", t: { avant: ["Después", "Hacer antes"], ouvre: ["Esto da derecho a", "Posible gracias a"], change: ["Esto también cambia", "Esto depende de"], mal: ["Si sale mal", "El punto de partida"], aussi: ["Leer junto con", "Leer junto con"], org: ["Quién se ocupa"], outil: ["Para calcular o preparar"], lettre: ["Cartas listas"], delai: ["Los plazos"], loi: ["Lo que dice la ley"] },
    legende: { avant: "se hace antes", ouvre: "da derecho a", change: "cambia", mal: "si sale mal", aussi: "leer juntos" },
    fichier: "mapa-de-la-guia", h1: "Mapa de la guía", seo: "Mapa de la guía: todos los trámites en Luxemburgo y cómo se conectan", court: "Todos los trámites y lo que los une",
    chapo: "Elija lo que le pasa, o toque un tema: el mapa muestra qué hacer antes, qué viene después y qué cambia.", moments: "¿Qué le pasa?", carte: "Todos los temas", ouvrir: "Leer esta ficha", vide: "Toque un tema para ver sus enlaces.", tout: "Cerrar", ordre: "Leer en este orden", texte: "#n temas, #l enlaces. Cada enlace viene del texto de las fichas." }
};

// Les noms courts des sujets dont le titre, coupé à la virgule, dirait autre chose.
var COURTS = {
  frontalier: { fr: "Habiter de l'autre côté", en: "Living across the border", pt: "Viver do outro lado", de: "Jenseits der Grenze wohnen", it: "Abitare oltre confine", es: "Vivir al otro lado" },
  conge_parental: { fr: "Maternité et congé parental", en: "Maternity and parental leave", pt: "Maternidade e licença parental", de: "Mutterschutz und Elternzeit", it: "Maternità e congedo parentale", es: "Maternidad y permiso parental" },
  papiers: { fr: "Carte d'identité et passeport", en: "Identity card and passport", pt: "Identidade e passaporte", de: "Personalausweis und Pass", it: "Carta d'identità e passaporto", es: "Identidad y pasaporte" },
  sante_pratique: { fr: "Se soigner au quotidien", en: "Doctors and pharmacies", pt: "Médicos e farmácias", de: "Ärzte und Apotheken", it: "Medici e farmacie", es: "Médicos y farmacias" },
  assurance_sante: { fr: "La complémentaire santé", en: "Health insurance", pt: "O que a saúde custa", de: "Was Gesundheit kostet", it: "Quanto costa curarsi", es: "Lo que cuesta la salud" },
  garde: { fr: "Crèche et chèque-service", en: "Childcare", pt: "Creche e chèque-service", de: "Kinderbetreuung", it: "Asilo nido e custodia", es: "Guardería y cuidado" },
  dechets: { fr: "Déchets et vie communale", en: "Waste and recycling", pt: "Lixo e reciclagem", de: "Müll und Recycling", it: "Rifiuti e riciclo", es: "Basura y reciclaje" },
  violences: { fr: "Violences", en: "Violence", pt: "Violência", de: "Gewalt", it: "Violenza", es: "Violencia" },
  cout_vie: { fr: "Salaires et coût de la vie", en: "Pay and cost of living", pt: "Salário e custo de vida", de: "Gehalt und Lebenskosten", it: "Stipendio e costo della vita", es: "Salario y coste de la vida" },
  energie: { fr: "Électricité et gaz", en: "Electricity and gas", pt: "Eletricidade e gás", de: "Strom und Gas", it: "Elettricità e gas", es: "Electricidad y gas" },
  changements_2027: { fr: "Ce qui change en 2027", en: "What changed in 2027", pt: "O que mudou em 2027", de: "Neu seit Januar 2027", it: "Novità del 2027", es: "Novedades de 2027" }, conseil_fiscal: { fr: "Première année d'impôt" }
};
var TYPES = ["avant", "ouvre", "change", "mal", "aussi"];

// Le graphe complet, vérifié contre les fiches françaises.
function construire(KB) {
  var texte = {}, fautes = [], liens = [], vus = {};
  KB.fiches.forEach(function (f) {
    texte[f.id] = [f.titre, f.resume].concat((f.corps || []).map(function (p) { return p.h || p; }), f.aRetenir || [], KB.faq.filter(function (q) { return q.fiche === f.id; }).map(function (q) { return q.q + " " + q.a; })).join("\n");
  });
  function connue(id, ou) { if (!texte[id]) fautes.push("fiche inconnue « " + id + " » dans " + ou); return texte[id]; }
  TYPES.forEach(function (t) {
    LIENS[t].forEach(function (x) {
      var m = x.match(/^(\w+) > (\w+) : (.+)$/);
      if (!m) { fautes.push("lien illisible : " + x); return; }
      if (!connue(m[1], x) || !connue(m[2], x)) return;
      if (vus[t + m[1] + m[2]]) fautes.push("lien en double : " + x);
      vus[t + m[1] + m[2]] = 1;
      if (!new RegExp(m[3], "i").test(texte[m[1]]) && !new RegExp(m[3], "i").test(texte[m[2]])) fautes.push("mot-preuve absent des deux fiches : " + x);
      liens.push([m[1], t, m[2]]);
    });
  });
  // « Avant » a un sens : une boucle voudrait dire que rien ne vient en premier.
  var suite = {}; liens.forEach(function (l) { if (l[1] === "avant") (suite[l[0]] = suite[l[0]] || []).push(l[2]); });
  Object.keys(suite).forEach(function (d) { (function aller(x, c) { (suite[x] || []).forEach(function (y) { if (y === d) fautes.push("boucle : " + c.concat(y).join(" > ")); else if (c.indexOf(y) < 0) aller(y, c.concat(y)); }); })(d, [d]); });
  MOMENTS.forEach(function (m) { m[3].split(" ").forEach(function (id) { connue(id, "moment " + m[0]); }); });
  [OUTILS, LOIS, LETTRES, DELAIS].forEach(function (o) { Object.keys(o).forEach(function (k) { o[k].split(" ").forEach(function (id) { connue(id, k); }); }); });
  KB.fiches.forEach(function (f) { if (!liens.some(function (l) { return l[0] === f.id || l[2] === f.id; })) fautes.push("fiche sans aucun lien : " + f.id); });
  var org = {};
  KB.fiches.forEach(function (f) {
    org[f.id] = ORGANISMES.map(function (o) { return [o[0], (texte[f.id].match(o[2]) || []).length]; }).filter(function (x) { return x[1] >= 2; })
      .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3).map(function (x) { return x[0]; });
  });
  if (fautes.length) throw new Error("_outils/graphe.js :\n  " + fautes.join("\n  "));
  function de(o, id) { return Object.keys(o).filter(function (k) { return o[k].split(" ").indexOf(id) >= 0; }); }
  return {
    liens: liens, org: org,
    outils: function (id) { return de(OUTILS, id); }, lois: function (id) { return de(LOIS, id); }, lettres: function (id) { return de(LETTRES, id); }, delais: function (id) { return de(DELAIS, id); },
    // Les voisins d'une fiche : { avant: [[suivantes], [précédentes]], … }
    autour: function (id) {
      var r = {}; TYPES.forEach(function (t) { r[t] = [[], []]; });
      liens.forEach(function (l) { if (l[0] === id) r[l[1]][0].push(l[2]); if (l[2] === id) r[l[1]][1].push(l[0]); });
      r.aussi = [r.aussi[0].concat(r.aussi[1]), []];
      return r;
    }
  };
}
module.exports = { TYPES: TYPES, MOMENTS: MOMENTS, ORGANISMES: ORGANISMES, MOTS: MOTS, COURTS: COURTS, construire: construire };
