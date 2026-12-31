// Les schémas des fiches. Un schéma doit faire voir ce que le texte oblige à reconstruire : une
// suite de délais, qui paie quand, un rapport entre deux durées. Pas de décoration, et aucun
// chiffre nouveau : tout ce qui est ici est déjà dans la fiche, avec sa source.
//   h     : le schéma se place juste après ce sous-titre (1 = le premier ; 0 = après le chapeau)
//   type  : "frise"  des périodes qui se suivent ; p = leur longueur relative
//           "etapes" des choses à faire, dans l'ordre
//           "barres" des valeurs à comparer ; v = les valeurs, une par série
//   fr, en, pt, de, it, es : t = le titre, i = les lignes, s = les séries, n = une note.
// Les mêmes chiffres sont exigés dans les six langues (_outils/pages.js s'arrête sinon).
module.exports = {
  maladie: [
    { h: 1, type: "etapes", ic: ["tel", "lettre", "valise"],
      fr: { t: "Les trois premiers jours", i: [["Jour 1", "Prévenez l'employeur", "Par téléphone, courriel ou un proche"], ["Jour 3 au plus tard", "Envoyez le certificat", "Un volet à l'employeur, un à la CNS"], ["Ensuite", "Vous êtes protégé", "Pas de licenciement pendant 26 semaines"]] },
      en: { t: "The first three days", i: [["Day 1", "Tell your employer", "By phone, email or through someone close"], ["Day 3 at the latest", "Send the certificate", "One part to the employer, one to the CNS"], ["After that", "You are protected", "No dismissal for 26 weeks"]] },
      pt: { t: "Os três primeiros dias", i: [["Dia 1", "Avise o empregador", "Por telefone, e-mail ou através de um familiar"], ["Dia 3, o mais tardar", "Envie o atestado", "Uma parte ao empregador, outra à CNS"], ["Depois", "Está protegido", "Sem despedimento durante 26 semanas"]] },
      de: { t: "Die ersten drei Tage", i: [["Tag 1", "Arbeitgeber informieren", "Per Telefon, E-Mail oder über Angehörige"], ["Spätestens Tag 3", "Attest schicken", "Ein Teil an den Arbeitgeber, einer an die CNS"], ["Danach", "Sie sind geschützt", "Keine Kündigung während 26 Wochen"]] },
      it: { t: "I primi tre giorni", i: [["Giorno 1", "Avvisi il datore di lavoro", "Per telefono, e-mail o tramite un familiare"], ["Giorno 3 al più tardi", "Invii il certificato", "Una parte al datore di lavoro, una alla CNS"], ["Poi", "È protetto", "Nessun licenziamento per 26 settimane"]] },
      es: { t: "Los tres primeros días", i: [["Día 1", "Avise a su empleador", "Por teléfono, correo o a través de un familiar"], ["Día 3 como muy tarde", "Envíe el certificado", "Una parte al empleador, otra a la CNS"], ["Después", "Está protegido", "Sin despido durante 26 semanas"]] } },
    { h: 2, type: "frise", p: [3, 4, 1.6],
      fr: { t: "Qui vous paie, au fil de l'arrêt", i: [["Dès le 1er jour", "Votre employeur", "Salaire complet, jusqu'à la fin du mois du 77e jour"], ["Ensuite", "La CNS", "Entre 1 et 5 fois le salaire minimum"], ["Après 78 semaines", "Fin de l'indemnité", "Le contrat s'arrête aussi"]] },
      en: { t: "Who pays you during your sick leave", i: [["From day 1", "Your employer", "Full salary, until the end of the month of the 77th day"], ["Then", "The CNS", "Between 1 and 5 times the minimum wage"], ["After 78 weeks", "The benefit ends", "The contract ends too"]] },
      pt: { t: "Quem lhe paga ao longo da baixa", i: [["Desde o dia 1", "O empregador", "Salário completo, até ao fim do mês do 77.º dia"], ["Depois", "A CNS", "Entre 1 e 5 vezes o salário mínimo"], ["Após 78 semanas", "Fim do subsídio", "O contrato também termina"]] },
      de: { t: "Wer Sie während der Krankheit bezahlt", i: [["Ab Tag 1", "Ihr Arbeitgeber", "Voller Lohn, bis zum Ende des Monats mit dem 77. Tag"], ["Danach", "Die CNS", "Zwischen dem 1- und 5-Fachen des Mindestlohns"], ["Nach 78 Wochen", "Ende des Krankengelds", "Auch der Vertrag endet"]] },
      it: { t: "Chi La paga durante la malattia", i: [["Dal giorno 1", "Il datore di lavoro", "Stipendio completo, fino alla fine del mese del 77° giorno"], ["Poi", "La CNS", "Tra 1 e 5 volte il salario minimo"], ["Dopo 78 settimane", "Fine dell'indennità", "Finisce anche il contratto"]] },
      es: { t: "Quién le paga durante la baja", i: [["Desde el día 1", "Su empleador", "Salario completo, hasta el final del mes del día 77"], ["Después", "La CNS", "Entre 1 y 5 veces el salario mínimo"], ["Tras 78 semanas", "Fin de la prestación", "El contrato también termina"]] } }
  ],
  contrat_travail: [
    { h: 2, type: "barres", v: [[1, 2], [2, 4], [3, 6]],
      fr: { t: "Le préavis, selon votre ancienneté", u: ["mois", "mois"], s: ["Vous démissionnez", "L'employeur vous licencie"], i: ["Moins de 5 ans", "De 5 à 10 ans", "10 ans et plus"] },
      en: { t: "Notice, by length of service", u: ["month", "months"], s: ["You resign", "The employer dismisses you"], i: ["Under 5 years", "5 to 10 years", "10 years or more"] },
      pt: { t: "O aviso prévio, segundo a antiguidade", u: ["mês", "meses"], s: ["Demite-se", "O empregador despede-o"], i: ["Menos de 5 anos", "De 5 a 10 anos", "10 anos ou mais"] },
      de: { t: "Die Kündigungsfrist nach Betriebszugehörigkeit", u: ["Monat", "Monate"], s: ["Sie kündigen", "Der Arbeitgeber kündigt"], i: ["Unter 5 Jahren", "5 bis 10 Jahre", "Ab 10 Jahren"] },
      it: { t: "Il preavviso, secondo l'anzianità", u: ["mese", "mesi"], s: ["Lei si dimette", "Il datore di lavoro La licenzia"], i: ["Meno di 5 anni", "Da 5 a 10 anni", "10 anni e più"] },
      es: { t: "El preaviso, según la antigüedad", u: ["mes", "meses"], s: ["Usted dimite", "El empleador le despide"], i: ["Menos de 5 años", "De 5 a 10 años", "10 años o más"] } }
  ],
  conge_parental: [
    { h: 1, type: "frise", p: [8, 12, 9],
      fr: { t: "De la fin de la grossesse au congé parental", i: [["8 semaines", "Avant la naissance", "Congé prénatal, payé par la CNS"], ["12 semaines", "Après la naissance", "Congé postnatal, payé par la CNS"], ["Juste après", "Premier congé parental", "Pour un des deux parents, payé par la CAE"]], n: "À demander 2 mois avant : le congé du second parent, 10 jours, et le premier congé parental, avant le début du congé de maternité." },
      en: { t: "From late pregnancy to parental leave", i: [["8 weeks", "Before the birth", "Prenatal leave, paid by the CNS"], ["12 weeks", "After the birth", "Postnatal leave, paid by the CNS"], ["Right after", "First parental leave", "For one of the two parents, paid by the CAE"]], n: "Ask 2 months ahead: for the second parent's leave, 10 days, and for the first parental leave, before maternity leave starts." },
      pt: { t: "Do fim da gravidez à licença parental", i: [["8 semanas", "Antes do parto", "Licença pré-natal, paga pela CNS"], ["12 semanas", "Depois do parto", "Licença pós-natal, paga pela CNS"], ["Logo a seguir", "Primeira licença parental", "Para um dos dois pais, paga pela CAE"]], n: "A pedir 2 meses antes: a licença do segundo progenitor, 10 dias, e a primeira licença parental, antes do início da licença de maternidade." },
      de: { t: "Vom Ende der Schwangerschaft zur Elternzeit", i: [["8 Wochen", "Vor der Geburt", "Mutterschutz, bezahlt von der CNS"], ["12 Wochen", "Nach der Geburt", "Mutterschutz, bezahlt von der CNS"], ["Direkt danach", "Erste Elternzeit", "Für einen der beiden Eltern, bezahlt von der CAE"]], n: "2 Monate vorher beantragen: den Urlaub des zweiten Elternteils, 10 Tage, und die erste Elternzeit, vor Beginn des Mutterschutzes." },
      it: { t: "Dalla fine della gravidanza al congedo parentale", i: [["8 settimane", "Prima della nascita", "Congedo prenatale, pagato dalla CNS"], ["12 settimane", "Dopo la nascita", "Congedo postnatale, pagato dalla CNS"], ["Subito dopo", "Primo congedo parentale", "Per uno dei due genitori, pagato dalla CAE"]], n: "Da chiedere 2 mesi prima: il congedo del secondo genitore, 10 giorni, e il primo congedo parentale, prima dell'inizio del congedo di maternità." },
      es: { t: "Del final del embarazo al permiso parental", i: [["8 semanas", "Antes del parto", "Permiso prenatal, pagado por la CNS"], ["12 semanas", "Después del parto", "Permiso posnatal, pagado por la CNS"], ["Justo después", "Primer permiso parental", "Para uno de los dos padres, pagado por la CAE"]], n: "Pídalos 2 meses antes: el permiso del segundo progenitor, 10 días, y el primer permiso parental, antes de que empiece el permiso de maternidad." } }
  ],
  arrivee: [
    { h: 1, type: "etapes", ic: ["globe", "maison", "lettre"],
      fr: { t: "Trois délais, qui comptent dès l'arrivée", i: [["3 jours", "Vous venez de hors de l'Union", "Déclaration d'arrivée à la commune"], ["8 jours", "Vous êtes citoyen de l'Union", "Déclaration d'arrivée à la commune"], ["90 jours", "Citoyen de l'Union, vous restez", "Déclaration d'enregistrement, à la même commune"]] },
      en: { t: "Three deadlines, counted from your arrival", i: [["3 days", "You come from outside the EU", "Declare your arrival at the commune"], ["8 days", "You are an EU citizen", "Declare your arrival at the commune"], ["90 days", "EU citizen, you are staying", "Registration declaration, at the same commune"]] },
      pt: { t: "Três prazos, a contar da chegada", i: [["3 dias", "Vem de fora da União", "Declaração de chegada na comuna"], ["8 dias", "É cidadão da União", "Declaração de chegada na comuna"], ["90 dias", "Cidadão da União, vai ficar", "Declaração de registo, na mesma comuna"]] },
      de: { t: "Drei Fristen, ab der Ankunft", i: [["3 Tage", "Sie kommen von außerhalb der EU", "Ankunft bei der Gemeinde melden"], ["8 Tage", "Sie sind EU-Bürger", "Ankunft bei der Gemeinde melden"], ["90 Tage", "EU-Bürger, Sie bleiben", "Anmeldebescheinigung, bei derselben Gemeinde"]] },
      it: { t: "Tre scadenze, dall'arrivo", i: [["3 giorni", "Viene da fuori dell'Unione", "Dichiarazione di arrivo al comune"], ["8 giorni", "È cittadino dell'Unione", "Dichiarazione di arrivo al comune"], ["90 giorni", "Cittadino dell'Unione, resta", "Dichiarazione di registrazione, allo stesso comune"]] },
      es: { t: "Tres plazos, desde la llegada", i: [["3 días", "Viene de fuera de la Unión", "Declaración de llegada en el ayuntamiento"], ["8 días", "Es ciudadano de la Unión", "Declaración de llegada en el ayuntamiento"], ["90 días", "Ciudadano de la Unión, se queda", "Declaración de registro, en el mismo ayuntamiento"]] } }
  ],
  achat: [
    { h: 0, type: "barres", v: [[100], [90], [80]], max: 100,
      fr: { t: "La part du prix que la banque peut prêter", u: ["%", "%"], i: ["Premier achat, pour y habiter", "Déjà propriétaire, pour y habiter", "Pour louer"], n: "Les frais d'acte s'ajoutent toujours : ils se paient avec votre argent." },
      en: { t: "The share of the price a bank can lend", u: ["%", "%"], i: ["First purchase, to live in", "Already an owner, to live in", "To rent out"], n: "Deed costs always come on top: you pay them with your own money." },
      pt: { t: "A parte do preço que o banco pode emprestar", u: ["%", "%"], i: ["Primeira compra, para habitar", "Já proprietário, para habitar", "Para arrendar"], n: "As despesas de escritura somam-se sempre: pagam-se com o seu dinheiro." },
      de: { t: "Der Anteil des Preises, den die Bank leihen kann", u: ["%", "%"], i: ["Erster Kauf, zum Wohnen", "Schon Eigentümer, zum Wohnen", "Zum Vermieten"], n: "Die Kaufnebenkosten kommen immer dazu: Sie zahlen sie mit eigenem Geld." },
      it: { t: "La parte del prezzo che la banca può prestare", u: ["%", "%"], i: ["Primo acquisto, per abitarci", "Già proprietario, per abitarci", "Per affittare"], n: "Le spese dell'atto si aggiungono sempre: si pagano con i propri soldi." },
      es: { t: "La parte del precio que el banco puede prestar", u: ["%", "%"], i: ["Primera compra, para vivir", "Ya propietario, para vivir", "Para alquilar"], n: "Los gastos de escritura se suman siempre: se pagan con su dinero." } }
  ],
  chomage: [
    { h: 2, type: "barres", v: [[2.5], [2], [1.5]],
      fr: { t: "Le plafond, en salaires minimums, baisse avec le temps", u: ["×", "×"], i: ["Les 182 premiers jours", "Après 182 jours", "En cas de prolongation"], n: "En dessous du plafond, vous touchez 80 % de votre salaire brut moyen, 85 % avec un enfant." },
      en: { t: "The ceiling, in minimum wages, falls over time", u: ["×", "×"], i: ["First 182 days", "After 182 days", "If extended"], n: "Below the ceiling, you get 80% of your average gross salary, 85% with a child." },
      pt: { t: "O limite, em salários mínimos, baixa com o tempo", u: ["×", "×"], i: ["Os primeiros 182 dias", "Após 182 dias", "Em caso de prolongamento"], n: "Abaixo do limite, recebe 80 % do seu salário bruto médio, 85 % com um filho." },
      de: { t: "Die Obergrenze, in Mindestlöhnen, sinkt mit der Zeit", u: ["×", "×"], i: ["Die ersten 182 Tage", "Nach 182 Tagen", "Bei Verlängerung"], n: "Unter der Obergrenze erhalten Sie 80 % Ihres durchschnittlichen Bruttolohns, mit Kind 85 %." },
      it: { t: "Il tetto, in salari minimi, scende con il tempo", u: ["×", "×"], i: ["I primi 182 giorni", "Dopo 182 giorni", "In caso di proroga"], n: "Sotto il tetto riceve l'80 % del Suo stipendio lordo medio, l'85 % con un figlio." },
      es: { t: "El límite, en salarios mínimos, baja con el tiempo", u: ["×", "×"], i: ["Los primeros 182 días", "Después de 182 días", "En caso de prórroga"], n: "Por debajo del límite, cobra el 80 % de su salario bruto medio, el 85 % con un hijo." } }
  ]
};
