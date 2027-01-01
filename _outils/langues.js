// Les mots de l'habillage, langue par langue, pour les fiches traduites (en/, pt/, de/, it/, es/).
// Le texte des fiches est dans traductions_<langue>.js. Pour ajouter une langue : une entrée
// ici, un fichier de traductions, puis son nom dans LANGUES (app/entete.js).
//
// L'ordre suit la population : au 1er janvier 2026, 88 300 Portugais, 25 500 Italiens et
// 12 100 Allemands vivent au Luxembourg (STATEC, page lue le 28 décembre 2026). L'espagnol
// ensuite : 951 Espagnols arrivés en 2024, cinquième nationalité parmi les arrivées (STATEC,
// « La population en chiffres 2025 », lu le 29 décembre 2026).
"use strict";
var PETIT = { fr: "Français", en: "English", pt: "Português", de: "Deutsch", it: "Italiano", es: "Español" };
module.exports = {
  NOMS: PETIT,
  // Le menu des pages traduites, dans l'ordre du menu français (app/entete.js). « Aide » y remplace
  // « S'informer » : la loi, les nouvelles et les données n'existent qu'en français.
  MENU: [
    ["demarches", "arrivee", "titre_sejour", "matricule", "papiers", "vehicule", "permis", "outil:lettres", "outil:echeances"],
    ["travail", "emploi", "outil:salaire", "contrat_travail", "conges", "outil:frontaliers", "chomage"],
    ["argent", "changements_2027", "cout_vie", "banque", "impots_classes", "declaration_impot", "deductions", "allocations", "outil:epargne", "outil:vie"],
    ["logement", "choisir_commune", "outil:communes", "recherche_logement", "bail", "outil:loyer", "demenager", "energie", "achat"],
    ["vivre", "ecole", "garde", "transport", "sante_pratique", "langues", "sorties"],
    ["aide", "outil:plan", "outil:questions", "coup_dur", "probleme_logement", "probleme_travail", "violences", "deces"]
  ],
  en: {
    familles: ["Paperwork", "Work", "Money", "Housing", "Daily life", "Help"],
    dits: ["One thing at a time, in the right order.", "Finding a job, signing, reading your payslip.", "Keep more, pay the right amount.", "Where to live, and at what price.", "Getting around, learning, going out.", "When something goes wrong."],
    locale: "en_GB", marque: ["Living", "in Luxembourg"], toutes: "All guides", accueilAria: "Living in Luxembourg, all guides in English", menu: "Main", choix: "Language", fil: "Breadcrumb",
    mois: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], date: function (j, m, a) { return j + " " + m + " " + a; }, lue: "read on",
    demande: ["Ask your question", "For example: how do I register my car?", "Ask"],
    questions: ["Common question", "Common questions"], cle: "Key points", sources: "Official sources", autresSources: function (n) { return "See the " + n + " other sources"; }, suite: "Read next", outils: "Useful tools",
    resume: "This page is our summary in English. The official pages are in another language, shown after each link: they alone are authoritative.",
    source: { fr: "in French", de: "in German", en: "in English" },
    pied: "Independent guide, not linked to the Luxembourg State. Only the official pages cited as sources are authoritative.", piedToutes: "All guides in English",
    index: { h1: "Moving to Luxembourg", ariane: "Guides in English",
      titre: function (n) { return "Moving to Luxembourg: " + n + " practical guides in English"; },
      desc: function (n) { return "Registering with your commune, renting a home, tax classes, schools, driving licence, car, healthcare: " + n + " practical guides to Luxembourg, each with its official sources."; },
      chapo: function (n) { return n + " practical guides: what to do, in what order, by when. Each one cites its official sources."; },
      outils: "Useful tools", outilsChapo: "They work out the answer for your own situation. The last two open the French site, but they are mostly figures and maps." },
    liens: [["Gross to net salary", "Monthly take-home pay from €3,000 to €12,000 gross, by tax class"], ["Rents and travel times", "All one hundred communes in one table you can sort"], ["Find my commune", "Your budget, your workplace, what matters to you: the communes ranked"], ["Maps", "Rents, prices, schools and population, commune by commune"]]
  },
  pt: {
    familles: ["Documentos", "Trabalho", "Dinheiro", "Habitação", "Dia a dia", "Ajuda"],
    dits: ["Uma coisa de cada vez, pela ordem certa.", "Procurar, assinar, perceber o recibo.", "Guardar mais, pagar o que é justo.", "Onde viver, e a que preço.", "Circular, aprender, sair.", "Quando algo corre mal."],
    locale: "pt_PT", marque: ["Viver", "no Luxemburgo"], toutes: "Todos os guias", accueilAria: "Viver no Luxemburgo, todos os guias em português", menu: "Principal", choix: "Idioma", fil: "Localização",
    mois: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], date: function (j, m, a) { return j + " de " + m + " de " + a; }, lue: "lida em",
    demande: ["Faça a sua pergunta", "Por exemplo: como matriculo o meu carro?", "Perguntar"],
    questions: ["Pergunta frequente", "Perguntas frequentes"], cle: "O essencial", sources: "Fontes oficiais", autresSources: function (n) { return "Ver as outras " + n + " fontes"; }, suite: "Ler a seguir", outils: "Ferramentas úteis",
    resume: "Esta página é o nosso resumo em português. As páginas oficiais estão noutra língua, indicada depois de cada ligação: só elas fazem fé.",
    source: { fr: "em francês", de: "em alemão", en: "em inglês" },
    pied: "Guia independente, sem ligação ao Estado luxemburguês. Só as páginas oficiais citadas como fontes fazem fé.", piedToutes: "Todos os guias em português",
    index: { h1: "Viver no Luxemburgo", ariane: "Guias em português",
      titre: function (n) { return "Viver no Luxemburgo: " + n + " guias práticos em português"; },
      desc: function (n) { return "Declarar a chegada, segurança social, procurar casa, ajuda em caso de dificuldades: " + n + " guias práticos em português, com as fontes oficiais do Luxemburgo."; },
      chapo: function (n) { return n + " guias práticos: o que fazer, por que ordem e até quando. Cada um resume em português páginas oficiais escritas noutra língua e indica a ligação."; },
      outils: "Ferramentas úteis", outilsChapo: "Calculam a resposta para a sua situação. As duas últimas abrem o site em francês, mas são sobretudo números e mapas." },
    liens: [["Do salário bruto ao líquido", "O que recebe por mês, de 3 000 a 12 000 € brutos, por classe de imposto"], ["Rendas e tempos de viagem", "As cem comunas num quadro que pode ordenar"], ["Encontrar a minha comuna", "O seu orçamento, o seu trabalho, o que conta para si: as comunas classificadas"], ["Mapas", "Rendas, preços, escolas e população, comuna a comuna"]]
  },
  de: {
    familles: ["Behörden", "Arbeit", "Geld", "Wohnen", "Alltag", "Hilfe"],
    dits: ["Eins nach dem anderen, in der richtigen Reihenfolge.", "Suchen, unterschreiben, die Lohnabrechnung verstehen.", "Mehr behalten, richtig zahlen.", "Wo man wohnt, und zu welchem Preis.", "Unterwegs sein, lernen, ausgehen.", "Wenn etwas schiefgeht."],
    locale: "de_DE", marque: ["Leben", "in Luxemburg"], toutes: "Alle Ratgeber", accueilAria: "Leben in Luxemburg, alle Ratgeber auf Deutsch", menu: "Hauptmenü", choix: "Sprache", fil: "Brotkrümelnavigation",
    mois: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], date: function (j, m, a) { return j + ". " + m + " " + a; }, lue: "gelesen am",
    demande: ["Stellen Sie Ihre Frage", "Zum Beispiel: Wie melde ich mein Auto an?", "Fragen"],
    questions: ["Häufige Frage", "Häufige Fragen"], cle: "Das Wichtigste", sources: "Offizielle Quellen", autresSources: function (n) { return n + " weitere Quellen anzeigen"; }, suite: "Weiterlesen", outils: "Nützliche Werkzeuge",
    resume: "Diese Seite ist unsere Zusammenfassung auf Deutsch. Die Sprache der offiziellen Seiten steht hinter jedem Link. Verbindlich sind nur die offiziellen Seiten.",
    source: { fr: "auf Französisch", de: "auf Deutsch", en: "auf Englisch" },
    pied: "Unabhängiger Ratgeber, ohne Verbindung zum luxemburgischen Staat. Verbindlich sind nur die als Quellen genannten offiziellen Seiten.", piedToutes: "Alle Ratgeber auf Deutsch",
    index: { h1: "Leben in Luxemburg", ariane: "Ratgeber auf Deutsch",
      titre: function (n) { return "Leben in Luxemburg: " + n + " praktische Ratgeber auf Deutsch"; },
      desc: function (n) { return "Anmeldung bei der Gemeinde, Sozialversicherung, Wohnungssuche, Hilfe in schwierigen Lagen: " + n + " praktische Ratgeber auf Deutsch, mit offiziellen Quellen aus Luxemburg."; },
      chapo: function (n) { return n + " praktische Ratgeber: was zu tun ist, in welcher Reihenfolge und bis wann. Jeder fasst offizielle Seiten auf Deutsch zusammen und verlinkt sie."; },
      outils: "Nützliche Werkzeuge", outilsChapo: "Sie geben die Antwort für Ihre eigene Lage. Die letzten zwei öffnen die französische Website, bestehen aber vor allem aus Zahlen und Karten." },
    liens: [["Vom Brutto zum Netto", "Was monatlich bleibt, von 3.000 bis 12.000 € brutto, nach Steuerklasse"], ["Mieten und Fahrzeiten", "Alle hundert Gemeinden in einer sortierbaren Tabelle"], ["Meine Gemeinde finden", "Ihr Budget, Ihr Arbeitsort, was Ihnen wichtig ist: die Gemeinden als Rangliste"], ["Karten", "Mieten, Preise, Schulen und Bevölkerung, Gemeinde für Gemeinde"]]
  },
  it: {
    familles: ["Pratiche", "Lavoro", "Soldi", "Casa", "Vita qui", "Aiuto"],
    dits: ["Una cosa alla volta, nell'ordine giusto.", "Cercare, firmare, capire la busta paga.", "Tenere di più, pagare il giusto.", "Dove vivere, e a che prezzo.", "Muoversi, imparare, uscire.", "Quando qualcosa va storto."],
    locale: "it_IT", marque: ["Vivere", "in Lussemburgo"], toutes: "Tutte le guide", accueilAria: "Vivere in Lussemburgo, tutte le guide in italiano", menu: "Principale", choix: "Lingua", fil: "Percorso",
    mois: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"], date: function (j, m, a) { return j + " " + m + " " + a; }, lue: "letta il",
    demande: ["Faccia la Sua domanda", "Per esempio: come immatricolo la mia auto?", "Chiedere"],
    questions: ["Domanda frequente", "Domande frequenti"], cle: "In breve", sources: "Fonti ufficiali", autresSources: function (n) { return "Vedere le altre " + n + " fonti"; }, suite: "Da leggere dopo", outils: "Strumenti utili",
    resume: "Questa pagina è il nostro riassunto in italiano. Le pagine ufficiali sono in un'altra lingua, indicata dopo ogni link: solo quelle fanno fede.",
    source: { fr: "in francese", de: "in tedesco", en: "in inglese" },
    pied: "Guida indipendente, senza legami con lo Stato lussemburghese. Fanno fede solo le pagine ufficiali citate come fonti.", piedToutes: "Tutte le guide in italiano",
    index: { h1: "Vivere in Lussemburgo", ariane: "Guide in italiano",
      titre: function (n) { return "Vivere in Lussemburgo: " + n + " guide pratiche in italiano"; },
      desc: function (n) { return "Dichiarare l'arrivo, previdenza sociale, cercare casa, aiuti in caso di difficoltà: " + n + " guide pratiche in italiano, con le fonti ufficiali del Lussemburgo."; },
      chapo: function (n) { return n + " guide pratiche: cosa fare, in che ordine ed entro quando. Ognuna riassume in italiano pagine ufficiali scritte in un'altra lingua e ne indica il link."; },
      outils: "Strumenti utili", outilsChapo: "Danno la risposta per la Sua situazione. Gli ultimi due aprono il sito in francese, ma sono soprattutto numeri e mappe." },
    liens: [["Dal lordo al netto", "Quanto resta al mese, da 3.000 a 12.000 € lordi, per classe d'imposta"], ["Affitti e tempi di viaggio", "I cento comuni in una tabella ordinabile"], ["Trovare il mio comune", "Il budget, il lavoro, ciò che conta per Lei: i comuni in classifica"], ["Mappe", "Affitti, prezzi, scuole e popolazione, comune per comune"]]
  },
  es: {
    familles: ["Trámites", "Trabajo", "Dinero", "Vivienda", "Vida diaria", "Ayuda"],
    dits: ["Una cosa a la vez, en el orden correcto.", "Buscar, firmar, entender la nómina.", "Guardar más, pagar lo justo.", "Dónde vivir, y a qué precio.", "Moverse, aprender, salir.", "Cuando algo va mal."],
    locale: "es_ES", marque: ["Vivir", "en Luxemburgo"], toutes: "Todas las guías", accueilAria: "Vivir en Luxemburgo, todas las guías en español", menu: "Principal", choix: "Idioma", fil: "Ruta",
    mois: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], date: function (j, m, a) { return j + " de " + m + " de " + a; }, lue: "leída el",
    demande: ["Haga su pregunta", "Por ejemplo: ¿cómo matriculo mi coche?", "Preguntar"],
    questions: ["Pregunta frecuente", "Preguntas frecuentes"], cle: "Lo esencial", sources: "Fuentes oficiales", autresSources: function (n) { return "Ver las otras " + n + " fuentes"; }, suite: "Leer después", outils: "Herramientas útiles",
    resume: "Esta página es nuestro resumen en español. Las páginas oficiales están en otro idioma, indicado después de cada enlace: solo ellas tienen valor oficial.",
    source: { fr: "en francés", de: "en alemán", en: "en inglés" },
    pied: "Guía independiente, sin relación con el Estado luxemburgués. Solo tienen valor oficial las páginas citadas como fuentes.", piedToutes: "Todas las guías en español",
    index: { h1: "Vivir en Luxemburgo", ariane: "Guías en español",
      titre: function (n) { return "Vivir en Luxemburgo: " + n + " guías prácticas en español"; },
      desc: function (n) { return "Declarar la llegada, seguridad social, buscar vivienda, trabajo e impuestos: " + n + " guías prácticas en español, con las fuentes oficiales de Luxemburgo."; },
      chapo: function (n) { return n + " guías prácticas: qué hacer, en qué orden y hasta cuándo. Cada una resume en español páginas oficiales escritas en otro idioma y da el enlace."; },
      outils: "Herramientas útiles", outilsChapo: "Dan la respuesta para su situación. Las dos últimas abren el sitio en francés, pero son sobre todo cifras y mapas." },
    liens: [["Del salario bruto al neto", "Lo que queda al mes, de 3.000 a 12.000 € brutos, por clase de impuesto"], ["Alquileres y tiempos de viaje", "Los cien municipios en una tabla que se puede ordenar"], ["Encontrar mi municipio", "Su presupuesto, su trabajo, lo que le importa: los municipios clasificados"], ["Mapas", "Alquileres, precios, escuelas y población, municipio a municipio"]]
  }
};
