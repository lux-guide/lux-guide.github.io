// De vraies questions en anglais, portugais, allemand et italien : la langue est-elle
// reconnue, et la bonne fiche s'ouvre-t-elle ? « null » : le guide doit dire qu'il ne
// sait pas. Puis toutes les questions françaises : aucune ne doit passer pour étrangère.
//   node _outils/questions_langues.js
"use strict";
var fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
require("../app/langues.js");
var L = globalThis.LANGUES;
var ATTENDU = {
  en: {
    "I lost my passport": "papiers", "I am moving back home, what do I need to do?": "quitter|demenager", "I had a car accident": "assurance_auto", "My bike was stolen": "assurance_habitation", "My phone bill is wrong, who can help?": "reclamation", "Do I need home insurance?": "assurance_habitation", "Can I vote as a foreigner?": "vote", "Where can I learn Luxembourgish?": "langues", "My mother needs a care home": "handicap", "How do I get a disabled parking card?": "handicap", "I am looking for a job": "emploi", "Is my degree recognised here?": "emploi", "I want a divorce": "separation", "My father died, what do I do?": "deces", "How much is the student grant?": "etudes", "How do we get married here?": "couple", "Is my internship paid?": "etudes", "I want to move out, how much notice?": "demenager|bail", "When do I get my deposit back?": "demenager|bail|probleme_logement", "How do I get internet at home?": "telecom", "Can I keep my mobile number?": "telecom", "How do I start my own company?": "independant", "Can I freelance on the side of my job?": "independant", "Can I see a specialist directly?": "sante_pratique", "When is the tax return due?": "declaration_impot", "How much deposit do I need to buy a house?": "achat", "How do I declare my cleaning lady?": "deductions", "Which pharmacy is open tonight?": "sante_pratique", "How much notice must I give to leave my flat?": "bail|probleme_logement|demenager", "What is the 705 sticker?": "vehicule", "Can my landlord come in without telling me?": "probleme_logement", "Is Good Friday a public holiday?": "conges", "How do I resign?": "contrat_travail", "When do I get my first salary?": "contrat_travail|impots_classes", "My boss does not pay me": "probleme_travail",
    "How do I register my car?": "vehicule", "What do I have to do when I arrive in Luxembourg?": "arrivee", "How many days of holiday do I get?": "conges",
    "My landlord won't give my deposit back": "bail", "Can my boss fire me while I am sick?": "maladie", "How long is parental leave?": "conge_parental",
    "I lost my job, how much benefit will I get?": "chomage", "How do I find a flat?": "recherche_logement", "Is the bus free?": "transport",
    "Can I use my foreign driving licence?": "permis", "How many days can I work from home if I live in France?": "frontalier", "How do I become a Luxembourg citizen?": "nationalite",
    "What tax class am I in if I am married?": "impots_classes", "How do I open a bank account?": "banque", "When can I retire?": "pension", "My husband hits me": "violences",
    "How do I enrol my child in school?": "ecole", "How much does a nursery cost?": "garde", "There is mould in my flat, who pays?": "probleme_logement", "I cannot pay my rent": "coup_dur",
    "Do I get child benefit?": "allocations", "My visa expires soon, how do I renew my residence permit?": "titre_sejour", "Where can I buy a parrot?": null, "What is the best pizza in town?": null
  },
  pt: {
    "Perdi a carteira com os documentos": "papiers", "Vou voltar para Portugal, o que devo fazer?": "quitter", "Tive um acidente de carro": "assurance_auto", "Preciso de seguro para a casa?": "assurance_habitation", "A fatura está errada, a quem posso reclamar?": "reclamation", "Posso votar no Luxemburgo?": "vote", "Onde posso aprender luxemburguês?": "langues", "Como pedir o cartão de invalidez?": "handicap", "Procuro trabalho no Luxemburgo": "emploi", "Quero divorciar-me": "separation", "O meu pai morreu, o que devo fazer?": "deces", "Quanto é a bolsa de estudo?": "etudes", "Queremos casar no Luxemburgo, o que é preciso?": "couple", "Quero mudar de casa, quanto tempo antes tenho de avisar?": "demenager|bail", "Quanto tempo demora a internet em casa?": "telecom", "Como abrir uma empresa no Luxemburgo?": "independant", "Posso trabalhar por conta própria?": "independant", "Qual é o meu número de matrícula nacional?": "matricule|arrivee", "O patrão não me paga": "probleme_travail|contrat_travail", "Posso receber a reforma em Portugal?": "pension", "Como me demito?": "contrat_travail", "Onde posso ter o bebé?": "sante_pratique", "Como declaro a empregada de limpeza?": "deductions", "O vizinho faz barulho à noite": "probleme_logement",
    "Como matriculo o meu carro?": "vehicule", "O que tenho de fazer quando chego ao Luxemburgo?": "arrivee", "Quantos dias de férias tenho?": "conges", "O senhorio não me devolve a caução": "bail",
    "Podem despedir-me quando estou de baixa?": "maladie", "Estou grávida, o que devo fazer?": "conge_parental", "Perdi o emprego, quanto vou receber?": "chomage", "Como encontro um apartamento?": "recherche_logement",
    "O autocarro é gratuito?": "transport", "A minha carta de condução portuguesa é válida?": "permis", "Quantos dias de teletrabalho posso fazer se moro em França?": "frontalier", "Como peço a nacionalidade luxemburguesa?": "nationalite",
    "Como abro uma conta no banco?": "banque", "Com que idade me posso reformar?": "pension", "O meu marido bate-me": "violences", "Como inscrevo o meu filho na escola?": "ecole", "Quanto custa a creche?": "garde",
    "Tenho bolor na casa, quem paga?": "probleme_logement", "Não consigo pagar a renda": "coup_dur", "Tenho direito ao abono de família?": "allocations", "Onde encontro um dentista ao domingo?": "sante_pratique",
    "Até quando posso entregar a declaração de impostos?": "declaration_impot", "Que entrada preciso para comprar uma casa?": "achat", "Sou brasileiro, preciso de visto?": "titre_sejour", "Onde posso comprar um papagaio?": null, "Qual é a melhor pizza da cidade?": null
  },
  de: {
    "Ich habe meinen Ausweis verloren": "papiers", "Ich ziehe weg aus Luxemburg, was muss ich tun?": "quitter", "Ich hatte einen Unfall mit dem Auto": "assurance_auto", "Mein Fahrrad wurde gestohlen": "assurance_habitation", "Meine Rechnung ist falsch, wo kann ich mich beschweren?": "reclamation", "Darf ich als Deutscher hier wählen?": "vote", "Wo kann ich Luxemburgisch lernen?": "langues", "Mein Vater braucht Pflege": "handicap", "Ich suche eine Arbeit": "emploi", "Ich will mich scheiden lassen": "separation", "Meine Mutter ist gestorben, was muss ich tun?": "deces", "Wie hoch ist die Studienbeihilfe?": "etudes", "Wir wollen heiraten, was brauchen wir?": "couple", "Ich will umziehen, welche Kündigungsfrist habe ich?": "demenager|bail", "Welcher Internetanbieter ist gut?": "telecom", "Wie werde ich selbstständig?": "independant", "Wann bekomme ich meine Kaution zurück?": "demenager|bail|probleme_logement", "Mein Nachbar ist nachts laut": "probleme_logement", "Mein Chef zahlt den Lohn nicht": "probleme_travail", "Wo zahle ich Steuern auf meine deutsche Rente?": "pension", "Wie kündige ich meinen Job?": "contrat_travail", "Kann ich meine Putzfrau anmelden?": "deductions", "Wie viele Punkte habe ich auf dem Führerschein?": "permis",
    "Wie melde ich mein Auto an?": "vehicule", "Was muss ich nach der Ankunft in Luxemburg tun?": "arrivee", "Wie viele Urlaubstage habe ich?": "conges", "Der Vermieter gibt mir die Kaution nicht zurück": "bail",
    "Darf mir mein Chef kündigen, wenn ich krank bin?": "maladie", "Ich bin schwanger, was muss ich tun?": "conge_parental", "Ich habe meinen Job verloren, wie viel Geld bekomme ich?": "chomage", "Wie finde ich eine Wohnung?": "recherche_logement",
    "Ist der Bus kostenlos?": "transport", "Ist mein deutscher Führerschein gültig?": "permis", "Wie viele Tage Homeoffice darf ich als Grenzgänger machen?": "frontalier", "Wie bekomme ich die luxemburgische Staatsangehörigkeit?": "nationalite",
    "Wie eröffne ich ein Bankkonto?": "banque", "Wann kann ich in Rente gehen?": "pension", "Mein Mann schlägt mich": "violences", "Wie melde ich mein Kind in der Schule an?": "ecole", "Was kostet die Kita?": "garde",
    "Ich habe Schimmel in der Wohnung, wer zahlt?": "probleme_logement", "Ich kann die Miete nicht zahlen": "coup_dur", "Bekomme ich Kindergeld?": "allocations", "Welche Apotheke hat heute Nacht auf?": "sante_pratique",
    "Bis wann muss ich die Steuererklärung abgeben?": "declaration_impot", "Wie viel Eigenkapital brauche ich für ein Haus?": "achat", "Wo kann ich einen Papagei kaufen?": null, "Was ist die beste Pizza der Stadt?": null
  },
  it: {
    "Ho perso il passaporto": "papiers", "Torno in Italia, cosa devo fare prima di partire?": "quitter", "Ho avuto un incidente con la macchina": "assurance_auto", "Mi hanno rubato la bicicletta": "assurance_habitation", "La fattura è sbagliata, a chi posso fare reclamo?": "reclamation", "Posso votare in Lussemburgo?": "vote", "Dove posso imparare il francese?": "langues", "Mia madre è disabile, che aiuti ci sono?": "handicap", "Cerco lavoro in Lussemburgo": "emploi", "Voglio divorziare": "separation", "È morto mio padre, cosa devo fare?": "deces", "Quanto è la borsa di studio?": "etudes", "Vogliamo sposarci in Lussemburgo, che documenti servono?": "couple", "Voglio traslocare, quanto preavviso devo dare?": "demenager|bail", "Come attivare internet a casa?": "telecom", "Come aprire la partita IVA in Lussemburgo?": "independant", "Quando mi restituiscono la cauzione?": "demenager|bail|probleme_logement", "Il vicino fa rumore di notte": "probleme_logement", "Il capo non mi paga lo stipendio": "probleme_travail", "Come mi dimetto?": "contrat_travail", "Posso ricevere la pensione in Italia?": "pension", "Come dichiaro la colf?": "deductions", "Quanti punti ha la patente?": "permis",
    "Come immatricolo la mia auto?": "vehicule", "Cosa devo fare quando arrivo in Lussemburgo?": "arrivee", "Quanti giorni di ferie ho?": "conges", "Il proprietario non mi restituisce la cauzione": "bail",
    "Possono licenziarmi quando sono in malattia?": "maladie", "Sono incinta, cosa devo fare?": "conge_parental", "Ho perso il lavoro, quanto riceverò?": "chomage", "Come trovo un appartamento?": "recherche_logement",
    "L'autobus è gratuito?": "transport", "La mia patente italiana è valida?": "permis", "Quanti giorni di telelavoro posso fare se abito in Francia?": "frontalier", "Come si ottiene la cittadinanza lussemburghese?": "nationalite",
    "Come apro un conto in banca?": "banque", "Quando posso andare in pensione?": "pension", "Mio marito mi picchia": "violences", "Come iscrivo mio figlio a scuola?": "ecole", "Quanto costa l'asilo nido?": "garde",
    "C'è la muffa in casa, chi paga?": "probleme_logement", "Non riesco a pagare l'affitto": "coup_dur", "Ho diritto agli assegni familiari?": "allocations", "Quale farmacia è aperta di notte?": "sante_pratique",
    "Entro quando devo fare la dichiarazione dei redditi?": "declaration_impot", "Che anticipo serve per comprare una casa?": "achat", "Dove posso comprare un pappagallo?": null, "Qual è la pizza migliore della città?": null
  }
};
var total = 0, bons = 0;
Object.keys(ATTENDU).forEach(function (l) {
  var T = require("./traductions_" + l + ".js"), I = L.indexer(l, JSON.parse(fs.readFileSync(path.join(R, l, "guide.json"), "utf8")));
  Object.keys(ATTENDU[l]).forEach(function (q) {
    var veut = ATTENDU[l][q], dite = L.detecter(q), r = L.chercher(l, I, q), a = r.sure ? Object.keys(T).filter(function (id) { return T[id].fichier === r.fiche.f; })[0] : null;
    total++;
    if (dite === l && (a === veut || (veut || "").split("|").indexOf(a) >= 0)) bons++;
    else console.log(l + " « " + q + " » : attendu " + veut + ", ouvert " + a + (r.question ? " (« " + r.question + " »)" : "") + (dite === l ? "" : ", langue lue : " + dite));
  });
});
// Les questions françaises de _outils/questions.js et de la base restent françaises.
var fr = (fs.readFileSync(path.join(__dirname, "questions.js"), "utf8").match(/^  "(?:[^"\\]|\\.)*"/gm) || []).map(function (x) { return JSON.parse(x.trim()); });
var perdues = fr.filter(function (q) { return L.detecter(q); });
perdues.forEach(function (q) { console.log("fr « " + q + " » : prise pour " + L.detecter(q)); });
console.log(bons + "/" + total + " questions en quatre langues, " + (fr.length - perdues.length) + "/" + fr.length + " questions françaises reconnues.");
process.exit(bons === total && !perdues.length ? 0 : 1);
