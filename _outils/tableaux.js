// Les tableaux comparatifs posés au bout du texte d'une fiche, en six langues (comparatif() dans
// pages.js). Une case { rien } dit que la page officielle ne donne pas la réponse ; { v, t }, un
// montant en grand. Les chiffres doivent être les mêmes dans chaque langue, la fabrication le vérifie.
//
// garde : Guichet.lu, garde en structure d'accueil, garde à domicile, chèque-service accueil,
// agrément d'assistance parentale (pages lues le 31 décembre 2026).
//
// assurance_auto : pages et brochures d'AXA (tableau des garanties, 2026-05), Baloise (Drive, 11-26),
// Foyer (brochure mobilité 26) et LALUX (easyPROTECT Auto, 01/2025), lues le 31 décembre 2026.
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
