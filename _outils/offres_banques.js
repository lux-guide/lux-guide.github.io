// Les offres ponctuelles des banques, posées sur la fiche « banque » par _outils/pages.js.
// Une offre n'entre ici que si sa page a été lue, avec son début et sa fin. Passé `fin`, elle
// disparaît seule de la page ; `node _outils/pages.js` rappelle alors de l'enlever d'ici.
// `debut` absent : la banque ne donne que la fin. Les deux absents : la banque n'annonce pas de date, et la page le dit.
// `vu` : dernier passage sur les sites des banques, à refaire chaque semaine (voir LISEZ-MOI).
// Aucune banque ne paie pour y être ; si cela changeait, la page devrait le dire.
// Le site de BGL refuse la lecture automatique : ses offres n'y sont donc pas.
module.exports = {
  vu: "2027-01-01",
  mots: {
    fr: { titre: "Les offres du moment", intro: "Lues sur le site de chaque banque le {vu}. Une offre finie disparaît d'ici. Aucune banque ne paie pour y être.", debut: "Début", fin: "Fin", sans: "Pas de date de fin annoncée", lien: "Lire l'offre", dans: ["Commence demain", "Commence dans # jours"], reste: ["Dernier jour", "Encore 1 jour", "Encore # jours"] },
    en: { titre: "Current offers", intro: "Read on each bank's website on {vu}. An offer that is over disappears from here. No bank pays to be listed.", debut: "Starts", fin: "Ends", sans: "No end date announced", lien: "Read the offer, in French", dans: ["Starts tomorrow", "Starts in # days"], reste: ["Last day", "1 day left", "# days left"] },
    pt: { titre: "Ofertas do momento", intro: "Lidas no site de cada banco em {vu}. Uma oferta terminada desaparece daqui. Nenhum banco paga para estar aqui.", debut: "Início", fin: "Fim", sans: "Sem data de fim anunciada", lien: "Ler a oferta, em francês", dans: ["Começa amanhã", "Começa em # dias"], reste: ["Último dia", "Falta 1 dia", "Faltam # dias"] },
    de: { titre: "Aktuelle Angebote", intro: "Gelesen auf der Website jeder Bank am {vu}. Ein abgelaufenes Angebot verschwindet von hier. Keine Bank zahlt, um hier zu stehen.", debut: "Beginn", fin: "Ende", sans: "Kein Enddatum angegeben", lien: "Angebot lesen, auf Französisch", dans: ["Beginnt morgen", "Beginnt in # Tagen"], reste: ["Letzter Tag", "Noch 1 Tag", "Noch # Tage"] },
    it: { titre: "Le offerte del momento", intro: "Lette sul sito di ogni banca il {vu}. Un'offerta finita sparisce da qui. Nessuna banca paga per esserci.", debut: "Inizio", fin: "Fine", sans: "Nessuna data di fine annunciata", lien: "Leggere l'offerta, in francese", dans: ["Comincia domani", "Comincia tra # giorni"], reste: ["Ultimo giorno", "Ancora 1 giorno", "Ancora # giorni"] },
    es: { titre: "Ofertas del momento", intro: "Leídas en el sitio de cada banco el {vu}. Una oferta terminada desaparece de aquí. Ningún banco paga por estar aquí.", debut: "Inicio", fin: "Fin", sans: "Sin fecha de fin anunciada", lien: "Leer la oferta, en francés", dans: ["Empieza mañana", "Empieza en # días"], reste: ["Último día", "Queda 1 día", "Quedan # días"] }
  },
  offres: [
    { debut: "2026-12-18", fin: "2027-01-03", lien: "https://survey.bil.com/grand-concours-fin-dannee-bil",
      fr: ["BIL", "Concours de fin d'année", "Plus de 5 000 € de cadeaux, dont un voyage et un téléphone. Il faut être déjà client et majeur, et remplir un formulaire. Il y a 7 gagnants."],
      en: ["BIL", "Year-end contest", "More than €5,000 in gifts, including a trip and a phone. You must already be a customer, be an adult, and fill in a form. There are 7 winners."],
      pt: ["BIL", "Concurso de fim de ano", "Mais de 5 000 € em presentes, entre eles uma viagem e um telefone. É preciso já ser cliente e maior de idade, e preencher um formulário. Há 7 vencedores."],
      de: ["BIL", "Gewinnspiel zum Jahresende", "Geschenke für mehr als 5.000 €, darunter eine Reise und ein Telefon. Sie müssen schon Kunde und volljährig sein und ein Formular ausfüllen. Es gibt 7 Gewinne."],
      it: ["BIL", "Concorso di fine anno", "Più di 5.000 € di regali, tra cui un viaggio e un telefono. Bisogna essere già clienti e maggiorenni, e compilare un modulo. I vincitori sono 7."],
      es: ["BIL", "Concurso de fin de año", "Más de 5.000 € en regalos, entre ellos un viaje y un teléfono. Hay que ser ya cliente y mayor de edad, y rellenar un formulario. Hay 7 ganadores."] },
    { debut: "2026-12-01", fin: "2027-01-31", lien: "https://www.spuerkeess.lu/fr/axxess/",
      fr: ["Spuerkeess", "200 € à gagner", "Un tirage au sort entre les personnes de 18 à 29 ans qui ouvrent un compte d'épargne Axxess. Il y a 5 gagnants : ne choisissez pas votre banque pour cela."],
      en: ["Spuerkeess", "€200 to win", "A prize draw among people aged 18 to 29 who open an Axxess savings account. There are 5 winners: do not choose your bank for this."],
      pt: ["Spuerkeess", "200 € para ganhar", "Um sorteio entre as pessoas de 18 a 29 anos que abrem uma conta poupança Axxess. Há 5 vencedores: não escolha o seu banco por isto."],
      de: ["Spuerkeess", "200 € zu gewinnen", "Eine Verlosung unter allen von 18 bis 29 Jahren, die ein Axxess-Sparkonto eröffnen. Es gibt 5 Gewinne: Wählen Sie Ihre Bank nicht deswegen."],
      it: ["Spuerkeess", "200 € da vincere", "Un'estrazione tra le persone da 18 a 29 anni che aprono un conto di risparmio Axxess. I vincitori sono 5: non scelga la banca per questo."],
      es: ["Spuerkeess", "200 € por ganar", "Un sorteo entre las personas de 18 a 29 años que abren una cuenta de ahorro Axxess. Hay 5 ganadores: no elija su banco por esto."] },
    { debut: "2027-01-14", fin: "2027-01-22", lien: "https://www.spuerkeess.lu/fr/housing-bond/",
      fr: ["État, dans les banques", "Housing Bond", "Prêter à l'État pendant 3 ans, à partir de 1 000 €. Le taux est annoncé le premier jour, à 14 heures. La vente s'arrête plus tôt si tout est vendu."],
      en: ["State, through the banks", "Housing Bond", "Lend to the State for 3 years, from €1,000. The rate is announced on the first day, at 14:00. The sale stops earlier if everything is sold."],
      pt: ["Estado, nos bancos", "Housing Bond", "Emprestar ao Estado por 3 anos, a partir de 1 000 €. A taxa é anunciada no primeiro dia, às 14 horas. A venda acaba mais cedo se tudo for vendido."],
      de: ["Staat, über die Banken", "Housing Bond", "Dem Staat für 3 Jahre Geld leihen, ab 1.000 €. Der Zinssatz wird am ersten Tag um 14 Uhr bekannt gegeben. Der Verkauf endet früher, wenn alles verkauft ist."],
      it: ["Stato, tramite le banche", "Housing Bond", "Prestare allo Stato per 3 anni, a partire da 1.000 €. Il tasso è annunciato il primo giorno, alle 14. La vendita finisce prima se tutto è venduto."],
      es: ["Estado, en los bancos", "Housing Bond", "Prestar al Estado durante 3 años, a partir de 1.000 €. El tipo se anuncia el primer día, a las 14 horas. La venta acaba antes si se vende todo."] },
    { fin: "2027-12-31", lien: "https://www.post.lu/fr/particuliers/promos",
      fr: ["POST Finance", "Gratuit avant 26 ans", "Le pack eboo S, avec un compte et une carte Visa Debit, est gratuit jusqu'à la veille de vos 26 ans. Ensuite, il coûte 5 € par mois."],
      en: ["POST Finance", "Free before age 26", "The eboo S pack, with an account and a Visa Debit card, is free until the day before you turn 26. After that, it costs €5 a month."],
      pt: ["POST Finance", "Grátis antes dos 26 anos", "O pack eboo S, com uma conta e um cartão Visa Debit, é grátis até à véspera dos seus 26 anos. Depois, custa 5 € por mês."],
      de: ["POST Finance", "Kostenlos unter 26", "Das Paket eboo S mit Konto und Visa Debit ist bis zum Tag vor Ihrem 26. Geburtstag kostenlos. Danach kostet es 5 € im Monat."],
      it: ["POST Finance", "Gratis prima dei 26 anni", "Il pacchetto eboo S, con un conto e una carta Visa Debit, è gratis fino al giorno prima dei Suoi 26 anni. Poi costa 5 € al mese."],
      es: ["POST Finance", "Gratis antes de los 26 años", "El paquete eboo S, con una cuenta y una tarjeta Visa Debit, es gratis hasta la víspera de sus 26 años. Después, cuesta 5 € al mes."] },
    { lien: "https://www.raiffeisen.lu/fr/welcome-offer",
      fr: ["Raiffeisen", "12 mois gratuits", "Pour les nouveaux clients qui achètent une part de 25 € : le compte, une Visa Debit et une Visa Gold. Après un an, la formule Opera Plus coûte 10,75 € par mois."],
      en: ["Raiffeisen", "12 months free", "For new customers who buy a €25 share: the account, a Visa Debit and a Visa Gold. After a year, the Opera Plus package costs €10.75 a month."],
      pt: ["Raiffeisen", "12 meses grátis", "Para novos clientes que compram uma quota de 25 €: a conta, um Visa Debit e um Visa Gold. Depois de um ano, o pacote Opera Plus custa 10,75 € por mês."],
      de: ["Raiffeisen", "12 Monate kostenlos", "Für neue Kunden, die einen Anteil für 25 € kaufen: das Konto, eine Visa Debit und eine Visa Gold. Nach einem Jahr kostet das Paket Opera Plus 10,75 € im Monat."],
      it: ["Raiffeisen", "12 mesi gratis", "Per i nuovi clienti che comprano una quota da 25 €: il conto, una Visa Debit e una Visa Gold. Dopo un anno, il pacchetto Opera Plus costa 10,75 € al mese."],
      es: ["Raiffeisen", "12 meses gratis", "Para nuevos clientes que compran una participación de 25 €: la cuenta, una Visa Debit y una Visa Gold. Después de un año, el paquete Opera Plus cuesta 10,75 € al mes."] }
  ]
};
