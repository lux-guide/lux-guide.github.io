// L'accueil de chaque langue (en/, pt/, de/, it/, es/) : la carte, « Par où commencer ? »
// et ce qui change en ce moment. Le sommaire des guides, dessous, vient de pages.js.
//
// SITUATIONS : la phrase est ici, le nom des portes vient du guide ou de l'outil
// traduit. Une fiche absente d'une langue (le titre de séjour en allemand et en italien)
// disparaît de sa liste, sans lien mort.
// nouvelles : la clé est l'id de actualites/nouvelles.json. pages.js échoue si un chiffre
// du français manque ; une nouvelle pas encore traduite est seulement signalée.
"use strict";
var SITUATIONS = [
  ["arriver", "arrivee", "titre_sejour", "matricule", "banque", "outil:salaire"],
  ["habiter", "choisir_commune", "outil:communes", "recherche_logement", "lire_adresse", "bail"],
  ["emploi", "emploi", "contrat_travail", "outil:salaire", "chomage"],
  ["demenager", "demenager", "outil:communes", "outil:loyer", "emmenagement"],
  ["moins", "deductions", "declaration_impot", "outil:epargne", "allocations"],
  ["reste", "outil:salaire", "impots_classes", "conseil_fiscal", "allocations"],
  ["frontalier", "outil:frontaliers", "frontalier", "chomage", "etudes"],
  ["probleme", "violences", "probleme_logement", "probleme_travail", "coup_dur", "outil:lettres"]
];
module.exports = {
  SITUATIONS: SITUATIONS,
  en: {
    situations: { titre: "Where do I start?", arriver: "I am moving here soon", habiter: "I am looking for a place to live", emploi: "I am looking for a job", demenager: "I live here and want to move", moins: "I want to pay less tax", reste: "What will I have left each month?", frontalier: "I work here and live across the border", probleme: "I have a problem and need help" },
    nouvelles: { titre: "What is changing now", jusqu: "Until", source: "official page, in French",
      "vie-chere-2026": ["Cost-of-living allowance 2026: apply before 31 December", "From €1,817 to €3,637 depending on household size, for modest incomes; the energy bonus is requested with it. Send the complete application by Thursday 31 December 2026 to the National Solidarity Fund (FNS)."],
      "vie-chere-2027": ["One single cost-of-living supplement from 2027", "It replaces the cost-of-living allowance and the energy bonus: from €2,477 to €4,958 a year depending on household size, plus a supplement per child."],
      "energie-2027": ["Electricity, gas, heating oil: the aid continues in 2027", "Throughout 2027 the State keeps paying 4 cents per kWh of electricity below 25,000 kWh a year, 15 cents per cubic metre of gas and 15 cents per litre of heating oil."],
      "declaration-2025": ["2025 tax return: the last day is 31 December", "The return for 2025 income must reach the tax office (ACD) by Thursday 31 December 2026."] },
    carte: { titre: "Travel time to the capital, by public transport", capitale: "the capital", plus: "and more", source: function (d) { return "Calculated by this site from official timetables (data.public.lu), " + d + ", arriving before 8:30."; }, vers: "To the capital", ici: "you are there", absent: "not found", loyer: "Advertised rent", nonPublie: "not published", mois: " a month", note: function (a) { return "A flat, adverts " + a + ", Observatoire de l'Habitat"; }, ouvrir: "Open the commune's page (in French)", table: "Rents and travel times, in a table" }
  },
  pt: {
    situations: { titre: "Por onde começar?", arriver: "Vou chegar em breve", habiter: "Procuro onde morar", emploi: "Procuro trabalho", demenager: "Moro cá e quero mudar de casa", moins: "Quero pagar menos impostos", reste: "Quanto me sobra ao fim do mês?", frontalier: "Trabalho cá e moro do outro lado da fronteira", probleme: "Tenho um problema e preciso de ajuda" },
    nouvelles: { titre: "O que está a mudar", jusqu: "Até", source: "página oficial, em francês",
      "vie-chere-2026": ["Subsídio de custo de vida 2026: peça até 31 de dezembro", "Vai de 1 817 a 3 637 euros conforme o tamanho do agregado, para rendimentos modestos, e o prémio de energia pede-se ao mesmo tempo. Envie o pedido completo até quinta-feira, 31 de dezembro de 2026, ao Fundo Nacional de Solidariedade (FNS)."],
      "vie-chere-2027": ["Um só complemento de custo de vida a partir de 2027", "Substitui o subsídio de custo de vida e o prémio de energia: de 2 477 a 4 958 euros por ano conforme o tamanho do agregado, mais um suplemento por filho."],
      "energie-2027": ["Eletricidade, gás, gasóleo de aquecimento: as ajudas continuam em 2027", "Durante todo o ano de 2027, o Estado mantém 4 cêntimos por kWh de eletricidade abaixo de 25 000 kWh por ano, 15 cêntimos por metro cúbico de gás e 15 cêntimos por litro de gasóleo de aquecimento."],
      "declaration-2025": ["Declaração de impostos de 2025: último dia, 31 de dezembro", "A declaração dos rendimentos de 2025 tem de chegar às Finanças (ACD) até quinta-feira, 31 de dezembro de 2026."] },
    carte: { titre: "Tempo de trajeto até à capital, em transporte público", capitale: "a capital", plus: "e mais", source: function (d) { return "Cálculo do site com os horários oficiais (data.public.lu), " + d + ", chegada antes das 8h30."; }, vers: "Até à capital", ici: "está lá", absent: "não encontrado", loyer: "Renda anunciada", nonPublie: "não publicada", mois: " por mês", note: function (a) { return "Um apartamento, anúncios " + a + ", Observatoire de l'Habitat"; }, ouvrir: "Abrir a página da comuna (em francês)", table: "Rendas e trajetos, numa tabela" }
  },
  de: {
    situations: { titre: "Wo fange ich an?", arriver: "Ich ziehe bald hierher", habiter: "Ich suche einen Wohnort", emploi: "Ich suche Arbeit", demenager: "Ich wohne hier und will umziehen", moins: "Ich will weniger Steuern zahlen", reste: "Was bleibt mir am Monatsende?", frontalier: "Ich arbeite hier und wohne jenseits der Grenze", probleme: "Ich habe ein Problem und brauche Hilfe" },
    nouvelles: { titre: "Was sich gerade ändert", jusqu: "Bis", source: "offizielle Seite, auf Französisch",
      "vie-chere-2026": ["Teuerungszulage 2026: bis 31. Dezember beantragen", "Je nach Haushaltsgröße 1.817 bis 3.637 Euro, für bescheidene Einkommen; die Energieprämie wird gleich mit beantragt. Der vollständige Antrag geht bis spätestens Donnerstag, 31. Dezember 2026, an den Nationalen Solidaritätsfonds (FNS)."],
      "vie-chere-2027": ["Ab 2027 nur noch eine Teuerungszulage", "Sie ersetzt die bisherige Teuerungszulage und die Energieprämie: 2.477 bis 4.958 Euro im Jahr je nach Haushaltsgröße, dazu ein Zuschlag pro Kind."],
      "energie-2027": ["Strom, Gas, Heizöl: Die Hilfen laufen 2027 weiter", "Das ganze Jahr 2027 übernimmt der Staat 4 Cent pro kWh Strom unter 25.000 kWh im Jahr, 15 Cent pro Kubikmeter Gas und 15 Cent pro Liter Heizöl."],
      "declaration-2025": ["Steuererklärung 2025: letzter Tag ist der 31. Dezember", "Die Erklärung für die Einkünfte von 2025 muss bis spätestens Donnerstag, 31. Dezember 2026, beim Steueramt (ACD) sein."] },
    carte: { titre: "Fahrzeit in die Hauptstadt mit Bus und Bahn", capitale: "die Hauptstadt", plus: "und mehr", source: function (d) { return "Eigene Berechnung nach den offiziellen Fahrplänen (data.public.lu), " + d + ", Ankunft vor 8:30 Uhr."; }, vers: "In die Hauptstadt", ici: "Sie sind dort", absent: "nicht gefunden", loyer: "Angebotsmiete", nonPublie: "nicht veröffentlicht", mois: " im Monat", note: function (a) { return "Eine Wohnung, Anzeigen " + a + ", Observatoire de l'Habitat"; }, ouvrir: "Seite der Gemeinde öffnen (auf Französisch)", table: "Mieten und Fahrzeiten als Tabelle" }
  },
  it: {
    situations: { titre: "Da dove comincio?", arriver: "Arrivo tra poco", habiter: "Cerco dove abitare", emploi: "Cerco lavoro", demenager: "Abito qui e voglio cambiare casa", moins: "Voglio pagare meno tasse", reste: "Quanto mi resta a fine mese?", frontalier: "Lavoro qui e abito oltre confine", probleme: "Ho un problema e cerco aiuto" },
    nouvelles: { titre: "Che cosa cambia adesso", jusqu: "Fino al", source: "pagina ufficiale, in francese",
      "vie-chere-2026": ["Assegno carovita 2026: da chiedere entro il 31 dicembre", "Va da 1.817 a 3.637 euro secondo il numero di persone in casa, per i redditi modesti, e il premio energia si chiede insieme. La domanda completa va spedita entro giovedì 31 dicembre 2026 al Fondo nazionale di solidarietà (FNS)."],
      "vie-chere-2027": ["Dal 2027 un solo aiuto contro il carovita", "Sostituisce l'assegno carovita e il premio energia: da 2.477 a 4.958 euro all'anno secondo il numero di persone in casa, più un supplemento per ogni figlio."],
      "energie-2027": ["Elettricità, gas, gasolio: gli aiuti continuano nel 2027", "Per tutto il 2027 lo Stato mantiene 4 centesimi per kWh di elettricità sotto i 25.000 kWh all'anno, 15 centesimi per metro cubo di gas e 15 centesimi per litro di gasolio da riscaldamento."],
      "declaration-2025": ["Dichiarazione dei redditi 2025: ultimo giorno, il 31 dicembre", "La dichiarazione per i redditi del 2025 deve arrivare all'ufficio delle imposte (ACD) entro giovedì 31 dicembre 2026."] },
    carte: { titre: "Tempo di viaggio fino alla capitale, con i mezzi pubblici", capitale: "la capitale", plus: "e oltre", source: function (d) { return "Calcolo del sito dagli orari ufficiali (data.public.lu), " + d + ", arrivo prima delle 8:30."; }, vers: "Fino alla capitale", ici: "è già lì", absent: "non trovato", loyer: "Affitto negli annunci", nonPublie: "non pubblicato", mois: " al mese", note: function (a) { return "Un appartamento, annunci " + a + ", Observatoire de l'Habitat"; }, ouvrir: "Aprire la pagina del comune (in francese)", table: "Affitti e tragitti, in una tabella" }
  },
  es: {
    situations: { titre: "¿Por dónde empiezo?", arriver: "Llego dentro de poco", habiter: "Busco dónde vivir", emploi: "Busco trabajo", demenager: "Vivo aquí y quiero mudarme", moins: "Quiero pagar menos impuestos", reste: "¿Cuánto me queda a fin de mes?", frontalier: "Trabajo aquí y vivo al otro lado de la frontera", probleme: "Tengo un problema y necesito ayuda" },
    nouvelles: { titre: "Lo que cambia ahora", jusqu: "Hasta el", source: "página oficial, en francés",
      "vie-chere-2026": ["Ayuda por el coste de la vida 2026: pídala antes del 31 de diciembre", "Va de 1.817 a 3.637 euros según el tamaño del hogar, para ingresos modestos, y la prima de energía se pide a la vez. Envíe la solicitud completa como muy tarde el jueves 31 de diciembre de 2026 al Fondo Nacional de Solidaridad (FNS)."],
      "vie-chere-2027": ["Un solo complemento por el coste de la vida desde 2027", "Sustituye a la ayuda por el coste de la vida y a la prima de energía: de 2.477 a 4.958 euros al año según el tamaño del hogar, más un suplemento por hijo."],
      "energie-2027": ["Electricidad, gas, gasóleo: las ayudas siguen en 2027", "Durante todo 2027, el Estado mantiene 4 céntimos por kWh de electricidad por debajo de 25.000 kWh al año, 15 céntimos por metro cúbico de gas y 15 céntimos por litro de gasóleo de calefacción."],
      "declaration-2025": ["Declaración de impuestos de 2025: último día, el 31 de diciembre", "La declaración de los ingresos de 2025 debe llegar a la oficina de impuestos (ACD) como muy tarde el jueves 31 de diciembre de 2026."] },
    carte: { titre: "Tiempo de viaje a la capital, en transporte público", capitale: "la capital", plus: "y más", source: function (d) { return "Cálculo del sitio con los horarios oficiales (data.public.lu), " + d + ", llegada antes de las 8:30."; }, vers: "A la capital", ici: "ya está allí", absent: "no encontrado", loyer: "Alquiler anunciado", nonPublie: "no publicado", mois: " al mes", note: function (a) { return "Un piso, anuncios " + a + ", Observatoire de l'Habitat"; }, ouvrir: "Abrir la página del municipio (en francés)", table: "Alquileres y trayectos, en una tabla" }
  }
};
