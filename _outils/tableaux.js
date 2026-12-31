// Les tableaux comparatifs posés au bout du texte d'une fiche, en six langues (comparatif() dans
// pages.js). Une case { rien } dit que la page officielle ne donne pas la réponse ; { v, t }, un
// montant en grand. Les chiffres doivent être les mêmes dans chaque langue, la fabrication le vérifie.
//
// garde : Guichet.lu, garde en structure d'accueil, garde à domicile, chèque-service accueil,
// agrément d'assistance parentale (pages lues le 31 décembre 2026).
var TABLEAUX = { garde: { ic: ["bebe", "calendrier", "famille", "euro", "plus", "langues", "tel"], tel: "26 20 27 94 1",
  fr: { titre: "Quatre façons de faire garder son enfant", comparer: "Comparer",
    cols: [["La crèche", "ou mini-crèche"], ["L'assistant parental", "chez lui"], ["La maison relais", "autour de l'école"], ["Chez vous", "une personne employée"]],
    note: "L'aide et les heures gratuites ne jouent que chez un prestataire du chèque-service. Ce qui dépasse le plafond de l'État reste à payer.",
    lignes: [
      ["L'âge", ["Jusqu'à 4 ans, ou de 3 à 12 ans si l'enfant va à l'école", "De 0 à 12 ans", "Les enfants qui vont à l'école", {"rien": "Pas de limite indiquée"}]],
      ["Les horaires", [{"rien": "Non indiqués : à demander à la crèche"}, "À fixer ensemble, de jour ou de nuit", "Hors des heures de classe, selon la commune", "Fixés dans le contrat de travail"]],
      ["Combien d'enfants", ["11 au plus dans une mini-crèche", "5 au plus à la fois, dont 2 de moins de 2 ans", {"rien": "Non indiqué"}, "Les vôtres"]],
      ["L'État paie, par heure", [{"v": "7 €", "t": "au plus"}, {"v": "5,40 €", "t": "au plus"}, {"v": "7 €", "t": "au plus"}, {"rien": "Pas de chèque-service"}]],
      ["Heures gratuites", ["20 heures par semaine entre 1 et 4 ans, 46 semaines par an", "Les semaines d'école, de 7 h à 19 h, à l'âge de l'école obligatoire", "Les semaines d'école, de 7 h à 19 h, à l'âge de l'école obligatoire", {"rien": "Aucune"}]],
      ["Les langues", ["Luxembourgeois et français dès 1 an", "Pas de programme à deux langues", {"rien": "Non indiqué"}, "Celles de la personne"]],
      ["À qui s'adresser", ["La crèche elle-même", "L'agence Dageselteren, le matin : {tel}", "Votre commune", "Déclaration au CCSS dans les 8 jours"]]
    ] },
  en: { titre: "Four ways to have your child looked after", comparer: "Compare",
    cols: [["Nursery", "crèche or mini-crèche"], ["Childminder", "assistant parental, at their home"], ["Maison relais", "around school hours"], ["At your home", "someone you employ"]],
    note: "The help and the free hours only apply with an approved chèque-service provider. Anything above the State's limit is yours to pay.",
    lignes: [
      ["Age", ["Up to 4, or from 3 to 12 if the child is at school", "From 0 to 12", "Children who go to school", {"rien": "No limit stated"}]],
      ["Hours", [{"rien": "Not stated: ask the nursery"}, "To agree together, day or night", "Outside class, depending on the commune", "Set in the employment contract"]],
      ["How many children", ["11 at most in a mini-crèche", "5 at most at a time, of whom 2 under the age of 2", {"rien": "Not stated"}, "Yours"]],
      ["The State pays, per hour", [{"v": "€7", "t": "at most"}, {"v": "€5.40", "t": "at most"}, {"v": "€7", "t": "at most"}, {"rien": "No chèque-service"}]],
      ["Free hours", ["20 hours a week between ages 1 and 4, 46 weeks a year", "In school weeks, from 7:00 to 19:00, at compulsory school age", "In school weeks, from 7:00 to 19:00, at compulsory school age", {"rien": "None"}]],
      ["Languages", ["Luxembourgish and French from age 1", "No two-language programme", {"rien": "Not stated"}, "Those of the person"]],
      ["Who to ask", ["The nursery itself", "The Dageselteren agency, mornings: {tel}", "Your commune", "Declare to the CCSS within 8 days"]]
    ] },
  pt: { titre: "Quatro formas de deixar o seu filho ao cuidado de alguém", comparer: "Comparar",
    cols: [["A creche", "ou mini-crèche"], ["A ama", "assistant parental, em casa dela"], ["A maison relais", "à volta da escola"], ["Em sua casa", "uma pessoa empregada"]],
    note: "A ajuda e as horas gratuitas só valem num prestador do chèque-service. O que passar do limite do Estado fica a seu cargo.",
    lignes: [
      ["A idade", ["Até aos 4 anos, ou dos 3 aos 12 se a criança já anda na escola", "Dos 0 aos 12 anos", "As crianças que andam na escola", {"rien": "Sem limite indicado"}]],
      ["Os horários", [{"rien": "Não indicados: pergunte à creche"}, "A combinar, de dia ou de noite", "Fora das aulas, conforme a comuna", "Fixados no contrato de trabalho"]],
      ["Quantas crianças", ["11 no máximo numa mini-crèche", "5 no máximo ao mesmo tempo, das quais 2 com menos de 2 anos", {"rien": "Não indicado"}, "As suas"]],
      ["O Estado paga, por hora", [{"v": "7 €", "t": "no máximo"}, {"v": "5,40 €", "t": "no máximo"}, {"v": "7 €", "t": "no máximo"}, {"rien": "Sem chèque-service"}]],
      ["Horas gratuitas", ["20 horas por semana entre 1 e 4 anos, 46 semanas por ano", "Nas semanas de escola, das 7 h às 19 h, na idade da escola obrigatória", "Nas semanas de escola, das 7 h às 19 h, na idade da escola obrigatória", {"rien": "Nenhuma"}]],
      ["As línguas", ["Luxemburguês e francês a partir de 1 ano", "Sem programa em duas línguas", {"rien": "Não indicado"}, "As da pessoa"]],
      ["A quem se dirigir", ["A própria creche", "A agência Dageselteren, de manhã: {tel}", "A sua comuna", "Declaração ao CCSS no prazo de 8 dias"]]
    ] },
  de: { titre: "Vier Wege, Ihr Kind betreuen zu lassen", comparer: "Vergleichen",
    cols: [["Die Krippe", "Crèche oder Mini-Crèche"], ["Tagesmutter, Tagesvater", "assistant parental, bei sich zu Hause"], ["Die Maison relais", "rund um die Schule"], ["Bei Ihnen", "eine angestellte Person"]],
    note: "Die Hilfe und die kostenlosen Stunden gelten nur bei einem Anbieter des Chèque-service. Was über der Grenze des Staates liegt, zahlen Sie.",
    lignes: [
      ["Alter", ["Bis 4 Jahre, oder von 3 bis 12 Jahren, wenn das Kind zur Schule geht", "Von 0 bis 12 Jahren", "Kinder, die zur Schule gehen", {"rien": "Keine Grenze angegeben"}]],
      ["Zeiten", [{"rien": "Nicht angegeben: die Krippe fragen"}, "Gemeinsam festlegen, tags oder nachts", "Außerhalb des Unterrichts, je nach Gemeinde", "Im Arbeitsvertrag festgelegt"]],
      ["Wie viele Kinder", ["Höchstens 11 in einer Mini-Crèche", "Höchstens 5 gleichzeitig, davon 2 unter 2 Jahren", {"rien": "Nicht angegeben"}, "Ihre eigenen"]],
      ["Der Staat zahlt, pro Stunde", [{"v": "7 €", "t": "höchstens"}, {"v": "5,40 €", "t": "höchstens"}, {"v": "7 €", "t": "höchstens"}, {"rien": "Kein Chèque-service"}]],
      ["Kostenlose Stunden", ["20 Stunden pro Woche zwischen 1 und 4 Jahren, 46 Wochen im Jahr", "In den Schulwochen von 7 bis 19 Uhr, im Schulpflichtalter", "In den Schulwochen von 7 bis 19 Uhr, im Schulpflichtalter", {"rien": "Keine"}]],
      ["Sprachen", ["Luxemburgisch und Französisch ab 1 Jahr", "Kein zweisprachiges Programm", {"rien": "Nicht angegeben"}, "Die der Person"]],
      ["An wen wenden", ["Die Krippe selbst", "Die Agentur Dageselteren, vormittags: {tel}", "Ihre Gemeinde", "Meldung beim CCSS binnen 8 Tagen"]]
    ] },
  it: { titre: "Quattro modi per far custodire il proprio figlio", comparer: "Confronta",
    cols: [["Il nido", "crèche o mini-crèche"], ["L'assistente parentale", "a casa sua"], ["La maison relais", "intorno alla scuola"], ["A casa vostra", "una persona assunta"]],
    note: "L'aiuto e le ore gratuite valgono solo presso una struttura dello chèque-service. Ciò che supera il limite dello Stato resta a vostro carico.",
    lignes: [
      ["L'età", ["Fino a 4 anni, o da 3 a 12 anni se il bambino va a scuola", "Da 0 a 12 anni", "I bambini che vanno a scuola", {"rien": "Nessun limite indicato"}]],
      ["Gli orari", [{"rien": "Non indicati: chiedere al nido"}, "Da concordare, di giorno o di notte", "Fuori dalle lezioni, secondo il comune", "Fissati nel contratto di lavoro"]],
      ["Quanti bambini", ["Al massimo 11 in una mini-crèche", "Al massimo 5 alla volta, di cui 2 sotto i 2 anni", {"rien": "Non indicato"}, "I vostri"]],
      ["Lo Stato paga, all'ora", [{"v": "7 €", "t": "al massimo"}, {"v": "5,40 €", "t": "al massimo"}, {"v": "7 €", "t": "al massimo"}, {"rien": "Niente chèque-service"}]],
      ["Ore gratuite", ["20 ore a settimana tra 1 e 4 anni, 46 settimane all'anno", "Nelle settimane di scuola, dalle 7 alle 19, in età di scuola dell'obbligo", "Nelle settimane di scuola, dalle 7 alle 19, in età di scuola dell'obbligo", {"rien": "Nessuna"}]],
      ["Le lingue", ["Lussemburghese e francese da 1 anno", "Nessun programma in due lingue", {"rien": "Non indicato"}, "Quelle della persona"]],
      ["A chi rivolgersi", ["Il nido stesso", "L'agenzia Dageselteren, la mattina: {tel}", "Il vostro comune", "Dichiarazione al CCSS entro 8 giorni"]]
    ] },
  es: { titre: "Cuatro formas de dejar a su hijo al cuidado de alguien", comparer: "Comparar",
    cols: [["La guardería", "crèche o mini-crèche"], ["Cuidador en su casa", "assistant parental"], ["La maison relais", "alrededor de la escuela"], ["En casa de usted", "una persona empleada"]],
    note: "La ayuda y las horas gratuitas solo valen con un proveedor del chèque-service. Lo que supere el límite del Estado corre a su cargo.",
    lignes: [
      ["La edad", ["Hasta los 4 años, o de 3 a 12 si el niño va a la escuela", "De 0 a 12 años", "Los niños que van a la escuela", {"rien": "Sin límite indicado"}]],
      ["Los horarios", [{"rien": "No indicados: pregunte a la guardería"}, "A convenir, de día o de noche", "Fuera de clase, según el municipio", "Fijados en el contrato de trabajo"]],
      ["Cuántos niños", ["11 como máximo en una mini-crèche", "5 como máximo a la vez, de ellos 2 de menos de 2 años", {"rien": "No indicado"}, "Los suyos"]],
      ["El Estado paga, por hora", [{"v": "7 €", "t": "como máximo"}, {"v": "5,40 €", "t": "como máximo"}, {"v": "7 €", "t": "como máximo"}, {"rien": "Sin chèque-service"}]],
      ["Horas gratuitas", ["20 horas por semana entre 1 y 4 años, 46 semanas al año", "En semanas de escuela, de 7 h a 19 h, en edad de escuela obligatoria", "En semanas de escuela, de 7 h a 19 h, en edad de escuela obligatoria", {"rien": "Ninguna"}]],
      ["Los idiomas", ["Luxemburgués y francés desde 1 año", "Sin programa en dos idiomas", {"rien": "No indicado"}, "Los de la persona"]],
      ["A quién dirigirse", ["La propia guardería", "La agencia Dageselteren, por la mañana: {tel}", "Su municipio", "Declaración al CCSS en 8 días"]]
    ] }
} };
module.exports = TABLEAUX;
