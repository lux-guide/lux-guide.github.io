// Les tableaux comparatifs posés au bout du texte d'une fiche, en six langues (comparatif() dans
// pages.js). Une case { rien } dit que la page officielle ne donne pas la réponse ; { v, t }, un
// montant en grand. Les chiffres doivent être les mêmes dans chaque langue, la fabrication le vérifie.
//
// garde : Guichet.lu, garde en structure d'accueil, garde à domicile, chèque-service accueil,
// agrément d'assistance parentale (pages lues le 31 décembre 2026).
//
// assurance_auto : pages et brochures d'AXA (tableau des garanties, 2026-05), Baloise (Drive, 11-26),
// Foyer (brochure mobilité 26) et LALUX (easyPROTECT Auto, 01/2025), lues le 31 décembre 2026.
// banque : tarifs de BIL (1er novembre 2026), POST (1er février 2026), Raiffeisen (1er novembre 2026) et
// Spuerkeess (1er janvier 2027), lus le 1er janvier 2027. Total par an = compte + une carte de débit :
// BIL 12 x 3,50 (ou 5) ; POST 12 x 5 ; Raiffeisen 4 x 5 + 20 ; Spuerkeess 12 x 3,50, carte comprise.
// ING n'y est pas : elle ferme les comptes des particuliers (sa page lue le 1er janvier 2027).
// BGL refuse la lecture automatique et le comparateur de la CSSF donne des tarifs de janvier 2025 : ne pas
// reprendre ses montants tant que sa date n'a pas changé. À relire au plus tard en novembre.
// Ordre alphabétique et mêmes lignes pour tous. Si un assureur payait un jour pour y être, le dire.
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
},
banque: { ic: ["euro", "cadeau", "reseau", "billet", "avion", "portefeuille", "alerte", "famille", "calendrier"],
  liens: ["https://www.bil.com/fr/a-propos/documentation/brochures.html", "https://www.post.lu/fr/particuliers/finance/les-packs-eboo", "https://www.raiffeisen.lu/fr/services/tarifs-et-taux", "https://www.spuerkeess.lu/fr/tarifs/"],
  fr: { titre: "Quatre banques côte à côte", comparer: "Comparer",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "tarif standard"], ["Spuerkeess", "Zebra"]],
    note: "Par ordre alphabétique, pour un client ordinaire, d'après les tarifs publiés par chaque banque. Aucune banque ne paie pour être ici. Le total par an est notre calcul. ING n'y est pas : elle quitte la banque de détail au Luxembourg et ferme les comptes des particuliers. BGL BNP Paribas manque : nous n'avons pas pu lire ses tarifs actuels. La CSSF, qui surveille les banques, tient aussi un comparateur gratuit, frais-compte-paiement.lu ; regardez la date affichée, ses tarifs étaient ceux de janvier 2025 le jour de notre lecture.",
    lignes: [
      ["Compte et carte de débit, par an", [{"v": "42 €", "t": "si 1 500 € de revenus arrivent chaque mois, sinon 60 €"}, {"v": "60 €", "t": "sans condition de revenus"}, {"v": "40 €", "t": "sans condition de revenus"}, {"v": "42 €", "t": "sans condition de revenus"}]],
      ["Comment payer moins", ["Gratuit 12 mois si vous devenez client en ligne, et ensuite avec 25 000 € placés", "48 € avec le pack Basic, sans carte", "Les membres peuvent payer la carte avec leurs points", {"rien": "Pas d'autre réduction indiquée"}]],
      ["Virement en ligne vers une autre banque", ["Gratuit", "Gratuit", "5 gratuits par mois, puis 0,75 € ; gratuit vers POST", "Gratuit"]],
      ["Retirer des euros", ["Réseau Bancomat au Luxembourg : 5 gratuits, puis 2,50 €. Ailleurs : 2,50 €", "Gratuit partout dans le monde, sauf frais du distributeur", "Gratuit sur Bancomat et POST. Ailleurs dans l'Union : 1,50 €", "Gratuit sur Bancomat. Ailleurs dans l'Union : 1 gratuit par mois, puis 2 €"]],
      ["Payer dans une autre monnaie", ["0,90 € et 2,25 % du montant", "Gratuit, dans toutes les monnaies", "De 0,40 à 1,25 % du montant, et 1,50 € hors de l'Union", "1 € et 2,01 % du montant au plus"]],
      ["Carte de crédit Visa Classic, par an", [{"v": "24 €", "t": ""}, {"v": "60 €", "t": "ou le pack M, 96 € en tout avec le compte et les deux cartes"}, {"v": "22 €", "t": ""}, {"v": "24 €", "t": "ou gratuite si vous la prenez à la place de la carte de débit"}]],
      ["Carte de débit perdue", [{"v": "18 €", "t": ""}, {"v": "0 €", "t": "carte remplacée sans frais"}, {"v": "10 €", "t": ""}, {"v": "12 €", "t": ""}]],
      ["Pour les jeunes", ["Gratuit de 12 à 17 ans ; offre Gold gratuite de 18 à 27 ans", "Gratuit jusqu'à la veille de vos 26 ans", "Gratuit de 12 à 18 ans, et jusqu'à 30 ans pour les étudiants", "Gratuit jusqu'à 30 ans pour les étudiants ; 24 mois si vous travaillez"]],
      ["Tarif valable depuis", ["Novembre 2026", "Février 2026", "Novembre 2026", "Janvier 2027"]]
    ] },
  en: { titre: "Four banks side by side", comparer: "Compare",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "standard price"], ["Spuerkeess", "Zebra"]],
    note: "In alphabetical order, for an ordinary customer, from each bank's published price list. No bank pays to be here. The yearly total is our own sum. ING is not here: it is leaving retail banking in Luxembourg and closing private customers' accounts. BGL BNP Paribas is missing: we could not read its current prices. The CSSF, which supervises the banks, also runs a free comparison site, frais-compte-paiement.lu; check the date shown, its prices were those of January 2025 on the day we looked.",
    lignes: [
      ["Account and debit card, per year", [{"v": "€42", "t": "if €1,500 of income arrives every month, otherwise €60"}, {"v": "€60", "t": "no income condition"}, {"v": "€40", "t": "no income condition"}, {"v": "€42", "t": "no income condition"}]],
      ["How to pay less", ["Free for 12 months if you join online, and after that with €25,000 in assets", "€48 with the Basic pack, without a card", "Members can pay for the card with their points", {"rien": "No other discount stated"}]],
      ["Online transfer to another bank", ["Free", "Free", "5 free a month, then €0.75; free to POST", "Free"]],
      ["Withdrawing euros", ["Bancomat network in Luxembourg: 5 free, then €2.50. Elsewhere: €2.50", "Free worldwide, except fees charged by the machine", "Free at Bancomat and POST. Elsewhere in the EU: €1.50", "Free at Bancomat. Elsewhere in the EU: 1 free a month, then €2"]],
      ["Paying in another currency", ["€0.90 plus 2.25% of the amount", "Free, in every currency", "0.40 to 1.25% of the amount, plus €1.50 outside the EU", "€1 plus 2.01% of the amount at most"]],
      ["Visa Classic credit card, per year", [{"v": "€24", "t": ""}, {"v": "€60", "t": "or pack M, €96 in all with the account and both cards"}, {"v": "€22", "t": ""}, {"v": "€24", "t": "or free if you take it instead of the debit card"}]],
      ["Lost debit card", [{"v": "€18", "t": ""}, {"v": "€0", "t": "card replaced free of charge"}, {"v": "€10", "t": ""}, {"v": "€12", "t": ""}]],
      ["For young people", ["Free from 12 to 17; Gold package free from 18 to 27", "Free until the day before you turn 26", "Free from 12 to 18, and up to 30 for students", "Free up to 30 for students; 24 months if you work"]],
      ["Prices valid since", ["November 2026", "February 2026", "November 2026", "January 2027"]]
    ] },
  pt: { titre: "Quatro bancos lado a lado", comparer: "Comparar",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "preço normal"], ["Spuerkeess", "Zebra"]],
    note: "Por ordem alfabética, para um cliente comum, segundo os preços publicados por cada banco. Nenhum banco paga para estar aqui. O total por ano é um cálculo nosso. O ING não está aqui: deixa a banca de retalho no Luxemburgo e fecha as contas dos particulares. Falta o BGL BNP Paribas: não conseguimos ler os seus preços atuais. A CSSF, que vigia os bancos, tem também um comparador gratuito, frais-compte-paiement.lu; veja a data indicada, os preços eram os de janeiro de 2025 no dia da nossa leitura.",
    lignes: [
      ["Conta e cartão de débito, por ano", [{"v": "42 €", "t": "se entrarem 1 500 € de rendimentos por mês, senão 60 €"}, {"v": "60 €", "t": "sem condição de rendimentos"}, {"v": "40 €", "t": "sem condição de rendimentos"}, {"v": "42 €", "t": "sem condição de rendimentos"}]],
      ["Como pagar menos", ["Grátis 12 meses se se tornar cliente online, e depois com 25 000 € aplicados", "48 € com o pack Basic, sem cartão", "Os membros podem pagar o cartão com os seus pontos", {"rien": "Nenhum outro desconto indicado"}]],
      ["Transferência online para outro banco", ["Grátis", "Grátis", "5 grátis por mês, depois 0,75 €; grátis para a POST", "Grátis"]],
      ["Levantar euros", ["Rede Bancomat no Luxemburgo: 5 grátis, depois 2,50 €. Noutro lado: 2,50 €", "Grátis em todo o mundo, salvo taxas da própria caixa", "Grátis na Bancomat e na POST. Noutro lado na União: 1,50 €", "Grátis na Bancomat. Noutro lado na União: 1 grátis por mês, depois 2 €"]],
      ["Pagar noutra moeda", ["0,90 € mais 2,25 % do valor", "Grátis, em todas as moedas", "De 0,40 a 1,25 % do valor, mais 1,50 € fora da União", "1 € mais 2,01 % do valor no máximo"]],
      ["Cartão de crédito Visa Classic, por ano", [{"v": "24 €", "t": ""}, {"v": "60 €", "t": "ou o pack M, 96 € no total com a conta e os dois cartões"}, {"v": "22 €", "t": ""}, {"v": "24 €", "t": "ou grátis se o escolher em vez do cartão de débito"}]],
      ["Cartão de débito perdido", [{"v": "18 €", "t": ""}, {"v": "0 €", "t": "cartão substituído sem custos"}, {"v": "10 €", "t": ""}, {"v": "12 €", "t": ""}]],
      ["Para os jovens", ["Grátis dos 12 aos 17 anos; oferta Gold grátis dos 18 aos 27", "Grátis até à véspera dos 26 anos", "Grátis dos 12 aos 18 anos, e até aos 30 para estudantes", "Grátis até aos 30 anos para estudantes; 24 meses se trabalha"]],
      ["Preços válidos desde", ["Novembro de 2026", "Fevereiro de 2026", "Novembro de 2026", "Janeiro de 2027"]]
    ] },
  de: { titre: "Vier Banken nebeneinander", comparer: "Vergleichen",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "Standard­tarif"], ["Spuerkeess", "Zebra"]],
    note: "In alphabetischer Reihenfolge, für normale Kunden, nach den veröffentlichten Preisen jeder Bank. Keine Bank zahlt, um hier zu stehen. Die Summe pro Jahr haben wir selbst berechnet. ING fehlt: Die Bank zieht sich in Luxemburg aus dem Privatkundengeschäft zurück und schließt diese Konten. BGL BNP Paribas fehlt: Wir konnten die aktuellen Preise nicht lesen. Die CSSF, die Aufsicht über die Banken, hat auch einen kostenlosen Vergleich, frais-compte-paiement.lu; achten Sie auf das angezeigte Datum, am Tag unserer Prüfung galten die Preise vom Januar 2025.",
    lignes: [
      ["Konto und Debitkarte, pro Jahr", [{"v": "42 €", "t": "wenn jeden Monat 1.500 € Einkommen eingehen, sonst 60 €"}, {"v": "60 €", "t": "ohne Einkommens­bedingung"}, {"v": "40 €", "t": "ohne Einkommens­bedingung"}, {"v": "42 €", "t": "ohne Einkommens­bedingung"}]],
      ["Weniger zahlen", ["12 Monate kostenlos, wenn Sie online Kunde werden, danach mit 25.000 € Vermögen", "48 € mit dem Paket Basic, ohne Karte", "Mitglieder können die Karte mit ihren Punkten bezahlen", {"rien": "Kein anderer Rabatt angegeben"}]],
      ["Online-Über­weisung an eine andere Bank", ["Kostenlos", "Kostenlos", "5 pro Monat kostenlos, dann 0,75 €; an POST kostenlos", "Kostenlos"]],
      ["Euro abheben", ["Bancomat-Netz in Luxemburg: 5 kostenlos, dann 2,50 €. Anderswo: 2,50 €", "Weltweit kostenlos, außer Gebühren des Automaten", "Bei Bancomat und POST kostenlos. Anderswo in der EU: 1,50 €", "Bei Bancomat kostenlos. Anderswo in der EU: 1 pro Monat kostenlos, dann 2 €"]],
      ["In einer anderen Währung zahlen", ["0,90 € und 2,25 % des Betrags", "Kostenlos, in allen Währungen", "0,40 bis 1,25 % des Betrags, und 1,50 € außerhalb der EU", "1 € und höchstens 2,01 % des Betrags"]],
      ["Kreditkarte Visa Classic, pro Jahr", [{"v": "24 €", "t": ""}, {"v": "60 €", "t": "oder Paket M, 96 € insgesamt mit Konto und beiden Karten"}, {"v": "22 €", "t": ""}, {"v": "24 €", "t": "oder kostenlos, wenn Sie sie statt der Debitkarte nehmen"}]],
      ["Debitkarte verloren", [{"v": "18 €", "t": ""}, {"v": "0 €", "t": "Karte wird kostenlos ersetzt"}, {"v": "10 €", "t": ""}, {"v": "12 €", "t": ""}]],
      ["Für junge Leute", ["Kostenlos von 12 bis 17 Jahren; Gold-Angebot kostenlos von 18 bis 27", "Kostenlos bis zum Tag vor dem 26. Geburtstag", "Kostenlos von 12 bis 18 Jahren, und für Studierende bis 30", "Kostenlos bis 30 Jahre für Studierende; 24 Monate, wenn Sie arbeiten"]],
      ["Preise gültig seit", ["November 2026", "Februar 2026", "November 2026", "Januar 2027"]]
    ] },
  it: { titre: "Quattro banche a confronto", comparer: "Confrontare",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "tariffa standard"], ["Spuerkeess", "Zebra"]],
    note: "In ordine alfabetico, per un cliente comune, secondo i prezzi pubblicati da ogni banca. Nessuna banca paga per essere qui. Il totale all'anno è un nostro calcolo. ING non c'è: lascia la banca al dettaglio in Lussemburgo e chiude i conti dei privati. Manca BGL BNP Paribas: non abbiamo potuto leggere i suoi prezzi attuali. La CSSF, che vigila sulle banche, ha anche un comparatore gratuito, frais-compte-paiement.lu; guardi la data indicata, i prezzi erano quelli di gennaio 2025 il giorno della nostra lettura.",
    lignes: [
      ["Conto e carta di debito, all'anno", [{"v": "42 €", "t": "se arrivano 1.500 € di reddito ogni mese, altrimenti 60 €"}, {"v": "60 €", "t": "senza condizioni di reddito"}, {"v": "40 €", "t": "senza condizioni di reddito"}, {"v": "42 €", "t": "senza condizioni di reddito"}]],
      ["Come pagare meno", ["Gratis 12 mesi se diventa cliente online, e poi con 25.000 € di patrimonio", "48 € con il pacchetto Basic, senza carta", "I membri possono pagare la carta con i loro punti", {"rien": "Nessun altro sconto indicato"}]],
      ["Bonifico online verso un'altra banca", ["Gratis", "Gratis", "5 gratis al mese, poi 0,75 €; gratis verso POST", "Gratis"]],
      ["Prelevare euro", ["Rete Bancomat in Lussemburgo: 5 gratis, poi 2,50 €. Altrove: 2,50 €", "Gratis in tutto il mondo, tranne le spese dello sportello", "Gratis da Bancomat e POST. Altrove nell'Unione: 1,50 €", "Gratis da Bancomat. Altrove nell'Unione: 1 gratis al mese, poi 2 €"]],
      ["Pagare in un'altra valuta", ["0,90 € più il 2,25 % dell'importo", "Gratis, in tutte le valute", "Da 0,40 a 1,25 % dell'importo, più 1,50 € fuori dall'Unione", "1 € più il 2,01 % dell'importo al massimo"]],
      ["Carta di credito Visa Classic, all'anno", [{"v": "24 €", "t": ""}, {"v": "60 €", "t": "o il pacchetto M, 96 € in tutto con il conto e le due carte"}, {"v": "22 €", "t": ""}, {"v": "24 €", "t": "o gratis se la sceglie al posto della carta di debito"}]],
      ["Carta di debito persa", [{"v": "18 €", "t": ""}, {"v": "0 €", "t": "carta sostituita senza spese"}, {"v": "10 €", "t": ""}, {"v": "12 €", "t": ""}]],
      ["Per i giovani", ["Gratis da 12 a 17 anni; offerta Gold gratis da 18 a 27", "Gratis fino al giorno prima dei 26 anni", "Gratis da 12 a 18 anni, e fino a 30 per gli studenti", "Gratis fino a 30 anni per gli studenti; 24 mesi se lavora"]],
      ["Prezzi validi da", ["Novembre 2026", "Febbraio 2026", "Novembre 2026", "Gennaio 2027"]]
    ] },
  es: { titre: "Cuatro bancos frente a frente", comparer: "Comparar",
    cols: [["BIL", "BIL Digital"], ["POST", "eboo S"], ["Raiffeisen", "tarifa normal"], ["Spuerkeess", "Zebra"]],
    note: "Por orden alfabético, para un cliente corriente, según las tarifas publicadas por cada banco. Ningún banco paga por estar aquí. El total por año es un cálculo nuestro. ING no está: deja la banca minorista en Luxemburgo y cierra las cuentas de los particulares. Falta BGL BNP Paribas: no hemos podido leer sus tarifas actuales. La CSSF, que vigila los bancos, tiene también un comparador gratuito, frais-compte-paiement.lu; mire la fecha indicada, sus tarifas eran las de enero de 2025 el día de nuestra lectura.",
    lignes: [
      ["Cuenta y tarjeta de débito, por año", [{"v": "42 €", "t": "si entran 1.500 € de ingresos cada mes; si no, 60 €"}, {"v": "60 €", "t": "sin condición de ingresos"}, {"v": "40 €", "t": "sin condición de ingresos"}, {"v": "42 €", "t": "sin condición de ingresos"}]],
      ["Cómo pagar menos", ["Gratis 12 meses si se hace cliente en línea, y después con 25.000 € de patrimonio", "48 € con el paquete Basic, sin tarjeta", "Los socios pueden pagar la tarjeta con sus puntos", {"rien": "Ningún otro descuento indicado"}]],
      ["Transferencia en línea a otro banco", ["Gratis", "Gratis", "5 gratis al mes, luego 0,75 €; gratis hacia POST", "Gratis"]],
      ["Sacar euros", ["Red Bancomat en Luxemburgo: 5 gratis, luego 2,50 €. En otro sitio: 2,50 €", "Gratis en todo el mundo, salvo gastos del cajero", "Gratis en Bancomat y POST. En otro sitio de la Unión: 1,50 €", "Gratis en Bancomat. En otro sitio de la Unión: 1 gratis al mes, luego 2 €"]],
      ["Pagar en otra moneda", ["0,90 € más el 2,25 % del importe", "Gratis, en todas las monedas", "De 0,40 a 1,25 % del importe, más 1,50 € fuera de la Unión", "1 € más el 2,01 % del importe como máximo"]],
      ["Tarjeta de crédito Visa Classic, por año", [{"v": "24 €", "t": ""}, {"v": "60 €", "t": "o el paquete M, 96 € en total con la cuenta y las dos tarjetas"}, {"v": "22 €", "t": ""}, {"v": "24 €", "t": "o gratis si la elige en lugar de la tarjeta de débito"}]],
      ["Tarjeta de débito perdida", [{"v": "18 €", "t": ""}, {"v": "0 €", "t": "tarjeta sustituida sin gastos"}, {"v": "10 €", "t": ""}, {"v": "12 €", "t": ""}]],
      ["Para los jóvenes", ["Gratis de 12 a 17 años; oferta Gold gratis de 18 a 27", "Gratis hasta la víspera de los 26 años", "Gratis de 12 a 18 años, y hasta los 30 para estudiantes", "Gratis hasta los 30 años para estudiantes; 24 meses si trabaja"]],
      ["Tarifas válidas desde", ["Noviembre de 2026", "Febrero de 2026", "Noviembre de 2026", "Enero de 2027"]]
    ] }
},
assurance_auto: { ic: ["contrat", "bouclier", "outil", "soin", "voiture", "euro", "cle", "cadeau", "hausse", "repere"],
  liens: ["https://axa.lu/fr/particuliers/assurance-auto", "https://www.baloise.lu/fr/particuliers/mon-assurance-luxembourg/assurance-auto.html", "https://www.foyer.lu/fr/particuliers/assurance-vehicule/assurance-auto/", "https://www.lalux.lu/fr/particuliers/assurances/easyprotect-auto"],
  fr: { titre: "Quatre assureurs auto côte à côte", comparer: "Comparer",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "Par ordre alphabétique, d'après les pages et brochures des assureurs. Il existe d'autres assureurs, et aucun de ces quatre ne publie ses prix : demandez au moins deux devis, avec la franchise écrite.",
    lignes: [
      ["Les formules", ["3 : Active, Active + Mini Casco, Privilège", "2 : Essentielle, Intégrale", "5, dont le détail se demande à un agent", "3 : Sécurité, Confort, Performance"]],
      ["Compris dès la première formule", ["Responsabilité civile, protection juridique de base, assistance après un accident", "Responsabilité civile, défense et recours, blessures du conducteur, assistance", "Responsabilité civile ; le reste dépend de la formule", "Responsabilité civile, défense et recours, assistance"]],
      ["Dépannage après une panne", ["En option", "Compris", "En option", "Compris"]],
      ["Vos blessures de conducteur", ["En option", "Compris", "En option", "En option"]],
      ["Les dégâts à votre voiture, même en tort", ["Avec Privilège", "Avec Intégrale", "Selon la formule", "Avec Confort ou Performance"]],
      ["La franchise", [{"rien": "Non indiquée"}, {"rien": "Non indiquée"}, "Avec ou sans, selon la formule", "Aucune dès Confort ; des règles à part pour un permis récent"]],
      ["Une voiture de remplacement", ["Dès Active + Mini Casco ; durée non indiquée", "En option, 30, 45 ou 60 jours au plus", "En option, de 5 à 15 jours ; de 30 à 60 si elle est volée ou irréparable", "Dès Confort, 15 jours au plus après un accident, 60 après un vol"]],
      ["Voiture neuve détruite ou volée", ["Prix d'achat remboursé pendant 3 ans, dès Active + Mini Casco", "En option ; durée non indiquée", "En option, jusqu'à ses 3 ans", "En option, pendant 3 ans"]],
      ["Garder son bonus après un sinistre", ["En option avec Privilège", "En option avec Intégrale", "En option", "Compris dans Performance"]],
      ["Un taxi si vous ne pouvez plus conduire", ["3 retours par an, dès Active + Mini Casco", "2 par an, en option", "3 par an, formules Gold et Zen", "3 trajets, compris dans Performance, sinon en option"]]
    ] },
  en: { titre: "Four car insurers side by side", comparer: "Compare",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "In alphabetical order, from the insurers' own pages and brochures. There are other insurers, and none of these four publishes its prices: ask for at least two quotes, with the excess in writing.",
    lignes: [
      ["Packages", ["3: Active, Active + Mini Casco, Privilège", "2: Essentielle, Intégrale", "5; ask an agent for the details", "3: Sécurité, Confort, Performance"]],
      ["Included from the first package", ["Third-party liability, basic legal cover, help after an accident", "Third-party liability, legal defence, driver's injuries, roadside help", "Third-party liability; the rest depends on the package", "Third-party liability, legal defence, roadside help"]],
      ["Help after a breakdown", ["Optional", "Included", "Optional", "Included"]],
      ["Your own injuries as driver", ["Optional", "Included", "Optional", "Optional"]],
      ["Damage to your car, even if you are at fault", ["With Privilège", "With Intégrale", "Depends on the package", "With Confort or Performance"]],
      ["The excess (franchise)", [{"rien": "Not stated"}, {"rien": "Not stated"}, "With or without, depending on the package", "None from Confort; separate rules for a recent licence"]],
      ["A replacement car", ["From Active + Mini Casco; length not stated", "Optional, 30, 45 or 60 days at most", "Optional, 5 to 15 days; 30 to 60 if it is stolen or beyond repair", "From Confort, 15 days at most after an accident, 60 after a theft"]],
      ["New car destroyed or stolen", ["Purchase price refunded for 3 years, from Active + Mini Casco", "Optional; length not stated", "Optional, until it is 3 years old", "Optional, for 3 years"]],
      ["Keeping your bonus after a claim", ["Optional with Privilège", "Optional with Intégrale", "Optional", "Included in Performance"]],
      ["A taxi if you can no longer drive", ["3 rides home a year, from Active + Mini Casco", "2 a year, optional", "3 a year, Gold and Zen packages", "3 rides, included in Performance, otherwise optional"]]
    ] },
  pt: { titre: "Quatro seguradoras de automóvel lado a lado", comparer: "Comparar",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "Por ordem alfabética, segundo as páginas e brochuras das seguradoras. Há outras seguradoras, e nenhuma destas quatro publica os preços: peça pelo menos dois orçamentos, com a franquia por escrito.",
    lignes: [
      ["As fórmulas", ["3: Active, Active + Mini Casco, Privilège", "2: Essentielle, Intégrale", "5; peça os pormenores a um agente", "3: Sécurité, Confort, Performance"]],
      ["Incluído desde a primeira fórmula", ["Responsabilidade civil, proteção jurídica de base, assistência após um acidente", "Responsabilidade civil, defesa jurídica, ferimentos do condutor, assistência", "Responsabilidade civil; o resto depende da fórmula", "Responsabilidade civil, defesa jurídica, assistência"]],
      ["Ajuda em caso de avaria", ["Em opção", "Incluído", "Em opção", "Incluído"]],
      ["Os seus ferimentos como condutor", ["Em opção", "Incluído", "Em opção", "Em opção"]],
      ["Danos no seu carro, mesmo com culpa", ["Com Privilège", "Com Intégrale", "Conforme a fórmula", "Com Confort ou Performance"]],
      ["A franquia", [{"rien": "Não indicada"}, {"rien": "Não indicada"}, "Com ou sem, conforme a fórmula", "Nenhuma a partir de Confort; regras próprias para uma carta recente"]],
      ["Um carro de substituição", ["A partir de Active + Mini Casco; duração não indicada", "Em opção, 30, 45 ou 60 dias no máximo", "Em opção, de 5 a 15 dias; de 30 a 60 se for roubado ou irreparável", "A partir de Confort, 15 dias no máximo após um acidente, 60 após um roubo"]],
      ["Carro novo destruído ou roubado", ["Preço de compra reembolsado durante 3 anos, a partir de Active + Mini Casco", "Em opção; duração não indicada", "Em opção, até aos 3 anos do carro", "Em opção, durante 3 anos"]],
      ["Manter o bónus depois de um sinistro", ["Em opção com Privilège", "Em opção com Intégrale", "Em opção", "Incluído em Performance"]],
      ["Um táxi se já não puder conduzir", ["3 regressos por ano, a partir de Active + Mini Casco", "2 por ano, em opção", "3 por ano, fórmulas Gold e Zen", "3 viagens, incluídas em Performance, senão em opção"]]
    ] },
  de: { titre: "Vier Autoversicherer nebeneinander", comparer: "Vergleichen",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "In alphabetischer Reihenfolge, nach den Seiten und Broschüren der Versicherer. Es gibt weitere Versicherer, und keiner dieser vier veröffentlicht seine Preise: Holen Sie mindestens zwei Angebote ein, mit schriftlicher Selbstbeteiligung.",
    lignes: [
      ["Die Pakete", ["3: Active, Active + Mini Casco, Privilège", "2: Essentielle, Intégrale", "5; Einzelheiten beim Agenten erfragen", "3: Sécurité, Confort, Performance"]],
      ["Schon im ersten Paket enthalten", ["Haftpflicht, einfacher Rechtsschutz, Hilfe nach einem Unfall", "Haftpflicht, Rechtsverteidigung, Verletzungen des Fahrers, Pannenhilfe", "Haftpflicht; der Rest hängt vom Paket ab", "Haftpflicht, Rechtsverteidigung, Pannenhilfe"]],
      ["Hilfe bei einer Panne", ["Als Option", "Enthalten", "Als Option", "Enthalten"]],
      ["Ihre Verletzungen als Fahrer", ["Als Option", "Enthalten", "Als Option", "Als Option"]],
      ["Schäden am eigenen Auto, auch bei eigener Schuld", ["Mit Privilège", "Mit Intégrale", "Je nach Paket", "Mit Confort oder Performance"]],
      ["Die Selbstbeteiligung (franchise)", [{"rien": "Nicht angegeben"}, {"rien": "Nicht angegeben"}, "Mit oder ohne, je nach Paket", "Keine ab Confort; eigene Regeln bei neuem Führerschein"]],
      ["Ein Ersatzwagen", ["Ab Active + Mini Casco; Dauer nicht angegeben", "Als Option, höchstens 30, 45 oder 60 Tage", "Als Option, 5 bis 15 Tage; 30 bis 60, wenn es gestohlen oder irreparabel ist", "Ab Confort, höchstens 15 Tage nach einem Unfall, 60 nach einem Diebstahl"]],
      ["Neuwagen zerstört oder gestohlen", ["Kaufpreis wird 3 Jahre lang erstattet, ab Active + Mini Casco", "Als Option; Dauer nicht angegeben", "Als Option, bis das Auto 3 Jahre alt ist", "Als Option, 3 Jahre lang"]],
      ["Den Bonus nach einem Schaden behalten", ["Als Option mit Privilège", "Als Option mit Intégrale", "Als Option", "In Performance enthalten"]],
      ["Ein Taxi, wenn Sie nicht mehr fahren können", ["3 Heimfahrten pro Jahr, ab Active + Mini Casco", "2 pro Jahr, als Option", "3 pro Jahr, Pakete Gold und Zen", "3 Fahrten, in Performance enthalten, sonst als Option"]]
    ] },
  it: { titre: "Quattro assicuratori auto a confronto", comparer: "Confronta",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "In ordine alfabetico, secondo le pagine e gli opuscoli degli assicuratori. Ce ne sono altri, e nessuno di questi quattro pubblica i prezzi: chieda almeno due preventivi, con la franchigia per iscritto.",
    lignes: [
      ["Le formule", ["3: Active, Active + Mini Casco, Privilège", "2: Essentielle, Intégrale", "5; i dettagli si chiedono a un agente", "3: Sécurité, Confort, Performance"]],
      ["Compreso dalla prima formula", ["Responsabilità civile, tutela legale di base, assistenza dopo un incidente", "Responsabilità civile, difesa legale, ferite del conducente, assistenza", "Responsabilità civile; il resto dipende dalla formula", "Responsabilità civile, difesa legale, assistenza"]],
      ["Aiuto in caso di guasto", ["In opzione", "Compreso", "In opzione", "Compreso"]],
      ["Le Sue ferite come conducente", ["In opzione", "Compreso", "In opzione", "In opzione"]],
      ["I danni alla Sua auto, anche se ha torto", ["Con Privilège", "Con Intégrale", "Secondo la formula", "Con Confort o Performance"]],
      ["La franchigia", [{"rien": "Non indicata"}, {"rien": "Non indicata"}, "Con o senza, secondo la formula", "Nessuna da Confort in su; regole a parte per una patente recente"]],
      ["Un'auto sostitutiva", ["Da Active + Mini Casco; durata non indicata", "In opzione, al massimo 30, 45 o 60 giorni", "In opzione, da 5 a 15 giorni; da 30 a 60 se è rubata o irreparabile", "Da Confort, al massimo 15 giorni dopo un incidente, 60 dopo un furto"]],
      ["Auto nuova distrutta o rubata", ["Prezzo d'acquisto rimborsato per 3 anni, da Active + Mini Casco", "In opzione; durata non indicata", "In opzione, fino ai 3 anni dell'auto", "In opzione, per 3 anni"]],
      ["Conservare il bonus dopo un sinistro", ["In opzione con Privilège", "In opzione con Intégrale", "In opzione", "Compreso in Performance"]],
      ["Un taxi se non può più guidare", ["3 rientri all'anno, da Active + Mini Casco", "2 all'anno, in opzione", "3 all'anno, formule Gold e Zen", "3 corse, comprese in Performance, altrimenti in opzione"]]
    ] },
  es: { titre: "Cuatro aseguradoras de coche, una al lado de otra", comparer: "Comparar",
    cols: [["AXA", "OptiDrive"], ["Baloise", "Drive"], ["Foyer", "mobilé, moov"], ["LALUX", "easyPROTECT Auto"]],
    note: "Por orden alfabético, según las páginas y folletos de las aseguradoras. Hay otras aseguradoras, y ninguna de estas cuatro publica sus precios: pida al menos dos presupuestos, con la franquicia por escrito.",
    lignes: [
      ["Las fórmulas", ["3: Active, Active + Mini Casco, Privilège", "2: Essentielle, Intégrale", "5; pida los detalles a un agente", "3: Sécurité, Confort, Performance"]],
      ["Incluido desde la primera fórmula", ["Responsabilidad civil, protección jurídica básica, asistencia tras un accidente", "Responsabilidad civil, defensa jurídica, lesiones del conductor, asistencia", "Responsabilidad civil; el resto depende de la fórmula", "Responsabilidad civil, defensa jurídica, asistencia"]],
      ["Ayuda en caso de avería", ["Opcional", "Incluido", "Opcional", "Incluido"]],
      ["Sus lesiones como conductor", ["Opcional", "Incluido", "Opcional", "Opcional"]],
      ["Los daños a su coche, aunque tenga la culpa", ["Con Privilège", "Con Intégrale", "Según la fórmula", "Con Confort o Performance"]],
      ["La franquicia", [{"rien": "No indicada"}, {"rien": "No indicada"}, "Con o sin, según la fórmula", "Ninguna desde Confort; reglas aparte para un permiso reciente"]],
      ["Un coche de sustitución", ["Desde Active + Mini Casco; duración no indicada", "Opcional, 30, 45 o 60 días como máximo", "Opcional, de 5 a 15 días; de 30 a 60 si es robado o irreparable", "Desde Confort, 15 días como máximo tras un accidente, 60 tras un robo"]],
      ["Coche nuevo destruido o robado", ["Precio de compra reembolsado durante 3 años, desde Active + Mini Casco", "Opcional; duración no indicada", "Opcional, hasta los 3 años del coche", "Opcional, durante 3 años"]],
      ["Conservar el bonus tras un siniestro", ["Opcional con Privilège", "Opcional con Intégrale", "Opcional", "Incluido en Performance"]],
      ["Un taxi si ya no puede conducir", ["3 regresos al año, desde Active + Mini Casco", "2 al año, opcional", "3 al año, fórmulas Gold y Zen", "3 trayectos, incluidos en Performance; si no, opcional"]]
    ] }
} };
module.exports = TABLEAUX;
