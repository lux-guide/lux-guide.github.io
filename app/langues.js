// Répondre dans la langue de la question : anglais, portugais, allemand, italien, espagnol.
//
// Les réponses viennent des fiches traduites, dans <langue>/guide.json (fabriqué par
// _outils/pages.js), chargé seulement quand quelqu'un pose une question. Rien de ce qui
// est écrit ne quitte l'appareil. Sert à deux endroits : le sommaire de chaque langue
// (la boîte #demande), et le guide de l'accueil, qui reconnaît la langue.
// Vérifié par _outils/questions_langues.js.
(function (w) {
  "use strict";
  // Les petits mots de chaque langue : ils disent la langue, et ne comptent pas pour le sujet.
  var PETITS = {
    fr: "le la les l un une des de du d au aux et ou a en pour dans sur par avec est sont il elle je j tu nous vous ils que qu qui quoi comment quand combien dois doit puis peux peut mon ma mes mais ce cette ces son sa ses y n ne pas plus s se si faut quel quelle quels quelles c ai suis etre avoir faire fait me moi mon votre notre leur chez sans sous apres avant pourquoi on t m cela ca trop au",
    en: "the i my how much many do does did can could is are am be a an to where when what which who why in on of for and or it its me we you your our they need have has had must should would will want get if with without from at not no this that there any some by about after before as luxembourg won don didn doesn t s give gives back today he she me us so just tonight tomorrow",
    pt: "o a os as um uma de do da dos das no na nos nas em e ou que como quanto quanta quantos quantas onde quando qual quais quem posso pode devo tenho tem ter meu minha meus minhas eu me nao se para por com sem ao aos sou estou esta e ser fazer faco foi ha isso este esta mais preciso quero porque depois antes luxemburgo peco pedir hoje vou ja ate minha me te lhe queremos quer precisamos temos podemos vale pena",
    de: "der die das den dem des ein eine einen einem einer ich du er sie es wir ihr mein meine meinen meinem meiner wie viel viele wo wann was wer warum welche welcher welches ist sind bin war hat habe haben kann muss darf soll will mochte und oder zu zum zur im in an am auf fur von vom mit ohne nicht kein keine bei nach aus um wenn man mir mich sich noch vor bekomme brauche mache machen tun luxemburg heute gibt jetzt schon wollen brauchen konnen mussen duerfen durfen sollen uns unser unsere",
    it: "il l d c lo la i gli le un uno una di del della dei delle dello al alla ai alle da dal dalla in nel nella nei e ed o che come quanto quanta quanti quante dove quando quale quali chi posso puo devo ho ha avere mio mia miei mie io mi non si per con senza su sul sono sei essere fare faccio cosa questo questa piu voglio serve perche dopo prima lussemburgo oggi adesso entro ci mi ti gia vogliamo dobbiamo possiamo abbiamo servono",
    es: "el la los las lo un una unos unas de del al a en y e o u que como cuanto cuanta cuantos cuantas donde cuando cual cuales quien puedo puede debo tengo llevo llevamos tiene tener hay mi mis su sus yo me no si se por para con sin sobre es son soy estoy esta este esto eso ser estar hacer hago fue ha he mas quiero necesito porque despues antes luxemburgo hoy ya hasta muy le nos les han hemos he queremos podemos tenemos necesitamos pasa vamos voy va vais"
  };
  // Des mots courants, qui disent la langue mais comptent aussi pour le sujet.
  var SIGNES = {
    en: "surgery apprenticeship at sick while unemployed baby bleach drank someone calling hearing price physiotherapist reimbursed probation during summoned fired smell buying repaint grandparents fireworks shops doubled contract written become driver leave share non-compete compete medical travel widow homeless address yells shouts inspection price museums drugs takes really free transport bus got fine ticket salary salaries calculator earn was stolen lost bike phone bill wrong work job home house flat rent landlord pay tax school child children husband wife money car doctor help find open register holiday salary boss neighbour",
    pt: "analises sangue doente desemprego aprendizagem bebeu lixivia alguem segue aparelho auditivo fisioterapeuta reembolso gas convocatoria cheira despedido comprar carro usado agredido fui guardar recibos velocidade excesso lojas ferias domingo artificio preco condominio condomínio teste preço fatura admissao viuva pensao abrigo morada autocarro noturno cortar luz vao almoco avariou inquilino inspecao museus gratuitos ganho brutos liquido recebo abrir empresa salario trabalhar votar apartamento bicicleta quero despedir preciso aprender pagar divorcio divorciar morreu mae pai bolsa estudo estudar casar consigo perdi emprego trabalho casa renda senhorio carro filho filha filhos marido mulher dinheiro escola imposto impostos medico autocarro comboio custa carta creche ajuda ferias receber vizinho patrao noite demito demitir faz",
    de: "laborergebnisse sehen ausland lehre jahren werde gestalkt horgerat kosten physiotherapie krankenkasse kaufen kundigung probezeit gebrauchtwagen riecht brennt gericht aufbewahren streichen auszug lohnzettel mietvertrag krankschreibung verlangern supermarkt sonntag silvester feuerwerk offen umsonst probearbeiten arbeite vertrag taxifahrer werden arbeiten samstags wasserrechnung hoch pflicht wettbewerbsverbot arbeitsvertrag einstellungsuntersuchung witwenrente beantragen obdachlos adresse strom abgestellt vaterschaft anerkennen unverheiratet gehalt frankreich technische kontrolle preis kuhlschrank kaputt mieter museen kostenlose ausflug drogen nimmt wird diplom anerkannt wurde gestohlen verloren fahrrad braucht pflege vater mutter arbeit wohnung miete vermieter zahlen geld kind kinder schule steuer steuern auto arzt hilfe krank urlaub mann frau kostet kostenlos schwanger nachbar chef lohn rente",
    it: "risultati esami sangue operare germania apprendistato anni apparecchio acustico fisioterapista rimborso tribunale convocazione odore incendio cucina aggredito strada tasse vendite ridipingere conservare malattia prolungare negozi domenica capodanno fuochi spese troppo condominiali diventare tassista tasse sugli cambiare bolletta acqua sulla assunzione comprare pagato meno senza casa indirizzo staccano prezzo revisione pausa pranzo musei gratuiti davvero guadagno lordi netto stipendio salario lordo mettermi proprio malato neonato appartamento bicicletta aprire internet dichiaro trovo licenziato licenziata lavorare pagare divorzio divorziare morto morta padre madre borsa studio studiare sposarsi riesco lavoro casa affitto proprietario soldi figlio figlia figli scuola tasse auto medico aiuto marito moglie costa andare diritto assegni ferie gratuito patente pensione vicino notte capo stipendio",
    es: "operarme alemania audifono precio fisioterapeuta reembolso gas comprar coche usado huele citacion fuego agredieron cuanto tiempo facturas medica prolongar tiendas abiertas nochevieja petardos enfermo competencia viudedad pension hogar direccion cortar luz van museos gano brutos neto salario baja enfermedad enfermo llevo sueldo cobro cobrar bruto pagar paga divorcio divorciarme murio madre padre beca estudios estudiar casarme perdi perdido empleo trabajo trabajar trabajando casa piso vivienda alquiler alquilar dueno propietario coche hijo hija hijos hijas marido mujer dinero escuela colegio impuesto impuestos medico autobus tren cuesta permiso carnet guarderia ayuda ayudas vacaciones vecino jefe empresa noche despedido despedida despedir dimitir paro jubilarme fianza abrir cuenta buscar encontrar encuentro aprender embarazada enfermo enferma multa ciudadano espanol espanola hablo habla vivo vivir autonomo autonoma tarjeta aparcamiento discapacitado discapacitados hacerme montar becas padres boda idioma idiomas votar reclamar reclamacion seguro mudarme mudo basura perro robado robaron ordenador hipoteca nevera"
  };
  var FINS = {
    en: /(ations?|ments?|ings?|ed|ies|es|s|ly|e|y)$/, pt: /(coes|cao|mentos?|ados?|adas?|idos?|idas?|ar|er|ir|os|as|es|o|a|e|s)$/,
    de: /(ungen|ung|ern|en|er|es|em|e|n|s|t)$/, it: /(zioni|zione|menti|mento|are|ere|ire|at[oaie]|ut[oaie]|i|o|a|e)$/,
    es: /(ciones|cion|mientos?|ad[oa]s?|id[oa]s?|ando|iendo|arme|erme|irme|ar|er|ir|os|as|es|o|a|e|s)$/
  };
  var DIT = {
    en: { entree: "Get the answer in English", proche: "Closest question", fiche: "From the guide", lire: "Read the guide", aussi: "See also", rien: "The guide has no sure answer to that question. Try one or two simple words, or look through the guides.", toutes: "All guides in English", attente: "Searching…", panne: "The answers could not be loaded. Check your connection and try again.", officiel: ["Guichet.lu, official procedures (in English)", "https://guichet.public.lu/en/citoyens.html"] },
    pt: { entree: "Ver a resposta em português", proche: "Pergunta mais próxima", fiche: "Segundo o guia", lire: "Ler o guia", aussi: "Ver também", rien: "O guia não tem uma resposta segura para esta pergunta. Tente uma ou duas palavras simples, ou veja a lista dos guias.", toutes: "Todos os guias em português", attente: "A procurar…", panne: "Não foi possível carregar as respostas. Verifique a ligação e tente outra vez.", officiel: ["Guichet.lu, site oficial (em francês)", "https://guichet.public.lu/fr/citoyens.html"] },
    de: { entree: "Antwort auf Deutsch anzeigen", proche: "Ähnlichste Frage", fiche: "Aus dem Ratgeber", lire: "Ratgeber lesen", aussi: "Siehe auch", rien: "Der Ratgeber hat keine sichere Antwort auf diese Frage. Versuchen Sie ein oder zwei einfache Wörter, oder sehen Sie die Liste durch.", toutes: "Alle Ratgeber auf Deutsch", attente: "Suche läuft…", panne: "Die Antworten konnten nicht geladen werden. Prüfen Sie die Verbindung und versuchen Sie es noch einmal.", officiel: ["Guichet.lu, amtliche Website (auf Deutsch)", "https://guichet.public.lu/de/citoyens.html"] },
    it: { entree: "Vedere la risposta in italiano", proche: "Domanda più vicina", fiche: "Dalla guida", lire: "Leggere la guida", aussi: "Vedi anche", rien: "La guida non ha una risposta sicura a questa domanda. Provi con una o due parole semplici, o guardi l'elenco delle guide.", toutes: "Tutte le guide in italiano", attente: "Ricerca in corso…", panne: "Impossibile caricare le risposte. Controlli la connessione e riprovi.", officiel: ["Guichet.lu, sito ufficiale (in francese)", "https://guichet.public.lu/fr/citoyens.html"] },
    es: { entree: "Ver la respuesta en español", proche: "Pregunta más parecida", fiche: "Según la guía", lire: "Leer la guía", aussi: "Ver también", rien: "La guía no tiene una respuesta segura a esta pregunta. Pruebe con una o dos palabras sencillas, o mire la lista de las guías.", toutes: "Todas las guías en español", attente: "Buscando…", panne: "No se han podido cargar las respuestas. Compruebe la conexión e inténtelo de nuevo.", officiel: ["Guichet.lu, sitio oficial (en francés)", "https://guichet.public.lu/fr/citoyens.html"] }
  };
  var LISTES = {};
  var LUS = {};
  Object.keys(PETITS).forEach(function (l) {
    LISTES[l] = {}; LUS[l] = {};
    PETITS[l].split(" ").forEach(function (m) { LISTES[l][m] = LUS[l][m] = 1; });
    (SIGNES[l] || "").split(" ").forEach(function (m) { if (m) LUS[l][m] = 1; });
  });

  function mots(t) {
    return String(t || "").toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
  }

  // La langue, d'après les petits mots. Un mot partagé par plusieurs langues compte moins.
  // Le français l'emporte dès qu'il y a doute : c'est la langue du site.
  function detecter(q) {
    var m = mots(q), pts = {}, net = {}, VOISINES = { pt: 1, it: 1, es: 1 };
    Object.keys(LUS).forEach(function (l) { pts[l] = 0; net[l] = 0; });
    // pts départage les langues. net dit si la phrase est étrangère : un mot commun au portugais,
    // à l'italien et à l'espagnol n'est pas un doute sur ce point, un mot commun au français l'est.
    m.forEach(function (x) {
      var ou = Object.keys(LUS).filter(function (l) { return LUS[l][x]; });
      ou.forEach(function (l) {
        pts[l] += 1 / ou.length;
        net[l] += 1 / ou.filter(function (x) { return x === l || !VOISINES[l] || !VOISINES[x]; }).length;
      });
    });
    // « O que é a LuxTrust? » : que des petits mots partagés, mais la tournure n'existe qu'en portugais.
    if (/^o que (e|sao) /.test(m.join(" "))) { pts.pt += 1; net.pt++; }
    // « ¿ » et « ñ » n'existent qu'en espagnol ; le portugais et l'italien partagent presque tout le reste.
    if (/[¿¡ñ]/i.test(q)) { pts.es += 2; net.es += 2; }
    var l = Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; })[0];
    return l !== "fr" && net[l] >= 1.5 && net[l] > net.fr + .5 ? l : null;
  }

  // Ne pas pouvoir payer n'est pas demander combien on paie : la négation change le sujet.
  var PHRASES = { en: [/\b(can ?t|cannot|can not|unable to|don ?t have (enough )?money to) (pay|afford)\b/, " debt "], pt: [/\bnao (consigo|posso|tenho dinheiro para) (mais )?pagar\b/, " dividas "],
    de: [/\b(nicht|kein geld)\b.*\b(be)?zahlen\b/, " schulden "], it: [/\bnon (riesco|posso) (piu )?(a )?pagare\b/, " debiti "], es: [/\bno (puedo|tengo dinero para) pagar\b/, " deudas "] };
  function racines(l, t) {
    var brut = mots(t).join(" "); if (PHRASES[l][0].test(brut)) t += PHRASES[l][1];
    // Un montant (« 5000 brut ») ne dit pas le sujet, et aucun texte ne porte le même.
    return mots(t).filter(function (m) { return m.length > 1 && !LISTES[l][m] && !/^\d{4,}$/.test(m); }).map(function (m) {
      if (m.length < 4) return m;
      var r = m.replace(FINS[l], "");
      return r.length > 2 ? r : m;
    });
  }

  function indexer(l, guide) {
    var df = {}, n = 0;
    function doc(champs) {
      var p = {};
      champs.forEach(function (c) { racines(l, c[0]).forEach(function (r) { if (!(p[r] >= c[1])) p[r] = c[1]; }); });
      Object.keys(p).forEach(function (r) { df[r] = (df[r] || 0) + 1; }); n++;
      return p;
    }
    var I = { fiches: [], faq: [] };
    guide.forEach(function (f) {
      I.fiches.push({ f: f, p: doc([[f.t + " " + f.m, 1], [f.r + " " + f.q.map(function (x) { return x[0]; }).join(" "), .7], [f.c.join(" ") + " " + f.k.join(" "), .45]]) });
      f.q.forEach(function (x) { I.faq.push({ f: f, q: x, titre: racines(l, x[0]), p: doc([[x[0], 1], [f.t + " " + f.m, .6], [x[1], .4]]) }); });
      // La même question dite autrement (_outils/autres_mots.js) : on compare à cette
      // phrase-là, on affiche la question d'origine.
      Object.keys(f.a || {}).forEach(function (i) { var x = f.q[i]; f.a[i].forEach(function (t) { I.faq.push({ f: f, q: x, titre: racines(l, t), p: doc([[t, 1], [x[0], .8], [f.t + " " + f.m, .6], [x[1], .4]]) }); }); });
    });
    I.poids = function (r) { return Math.log(1 + n / ((df[r] || 0) + .5)); };
    return I;
  }
  // Le même mot, ou le début du même mot ; en allemand, aussi une partie d'un mot composé.
  function present(l, p, t) {
    var v = p[t] || 0;
    if (t.length < 4) return v;
    for (var k in p) {
      if (p[k] * .8 <= v || k.length < 4) continue;
      if (k.indexOf(t) === 0 || (t.indexOf(k) === 0 && (l === "de" || t.length - k.length < 4)) || (l === "de" && t.length > 4 && k.indexOf(t) > 0)) v = p[k] * .8;
    }
    return v;
  }
  function couverture(l, I, p, termes) {
    var a = 0, b = 0;
    termes.forEach(function (t) { var x = I.poids(t); a += x * present(l, p, t); b += x; });
    return b ? a / b : 0;
  }

  // { sure, question, texte, fiche, aussi } : la question voisine, sinon la fiche, sinon rien.
  function chercher(l, I, q) {
    var termes = racines(l, q).filter(function (t, i, a) { return a.indexOf(t) === i; });
    if (!termes.length) return { sure: false, aussi: [] };
    var fiches = I.fiches.map(function (d) { return { f: d.f, s: couverture(l, I, d.p, termes) }; }).sort(function (a, b) { return b.s - a.s; });
    var faq = I.faq.map(function (d) {
      var communs = d.titre.filter(function (r) { var o = {}; o[r] = 1; return termes.some(function (t) { return present(l, o, t); }); }).length;
      var c = communs ? couverture(l, I, d.p, termes) : 0;
      return { d: d, part: communs / d.titre.length, s: c >= .6 && communs / d.titre.length >= .4 ? c + .25 * communs / d.titre.length : 0 };
    }).sort(function (a, b) { return b.s - a.s; })[0];
    var aussi = function (moins) { return fiches.filter(function (x) { return x.f !== moins && x.s >= .35; }).slice(0, 2).map(function (x) { return x.f; }); };
    // « Quelle est ma classe, je suis marié ? » n'est pas « je suis marié et j'habite hors du
    // pays » : quand une autre fiche couvre tout, une question voisine à moitié ne passe pas.
    if (faq && faq.part < .65 && faq.d.f !== fiches[0].f && fiches[0].s >= .9) faq = null;
    if (faq && faq.s >= .72 && faq.s >= fiches[0].s) return { sure: true, question: faq.d.q[0], texte: faq.d.q[1], fiche: faq.d.f, aussi: aussi(faq.d.f) };
    if (fiches[0].s >= .5) return { sure: true, texte: fiches[0].f.r, points: fiches[0].f.k.slice(0, 3), fiche: fiches[0].f, aussi: aussi(fiches[0].f) };
    return { sure: false, aussi: aussi(null) };
  }

  // ---------- « 3500 brut, combien net ? » ----------
  // Les classes 1, 1a et 2, et les phrases autour. Le calcul est celui du simulateur français.
  var NET = {
    en: { brut: /\bgross\b|\bbefore tax\b/, an: /\b(year|yearly|annual|annually|annum)\b/, mois: /\b(month|monthly)\b/, avis: /\b(good|enough|decent|ok|live|living|rent|minimum)\b/, sep: ",",
      page: "gross-to-net-salary", classe: "Class", mot: "net a month", titre: function (m, an) { return "€" + m + " gross a month" + ", " + an + " rules"; }, note: "This is the tax and contributions on that salary alone, for 12 salaries a year. The calculator shows each line." },
    pt: { brut: /\bbrut[oa]s?\b/, an: /\b(ano|anual|anuais)\b/, mois: /\b(mes|mensal|mensais)\b/, avis: /\b(bom|boa|chega|suficiente|viver|renda|minimo)\b/, sep: "\u00a0",
      page: "salario-liquido", classe: "Classe", mot: "líquidos por mês", titre: function (m, an) { return m + "\u00a0€ brutos por mês, regras de " + an; }, note: "São o imposto e os descontos só sobre esse salário, com 12 salários por ano. A calculadora mostra cada linha." },
    de: { brut: /\bbrutto\w*/, an: /\b(jahr|jahrlich|jahresgehalt|jahresbrutto|im jahr)\b/, mois: /\b(monat|monatlich)\b/, avis: /\b(gut|gutes|genug|reicht|reichen|leben|miete|mindestlohn)\b/, sep: ".",
      page: "brutto-netto-rechner", classe: "Klasse", mot: "netto im Monat", titre: function (m, an) { return m + "\u00a0€ brutto im Monat, Regeln von " + an; }, note: "Gerechnet sind Steuer und Beiträge nur auf dieses Gehalt, bei 12 Gehältern im Jahr. Der Rechner zeigt jede Zeile." },
    it: { brut: /\blord[oiae]\b/, an: /\b(anno|annuo|annui|annuale|annuali)\b/, mois: /\b(mese|mensile|mensili)\b/, avis: /\b(buono|buon|basta|bastano|sufficiente|vivere|affitto|minimo)\b/, sep: ".",
      page: "stipendio-netto", classe: "Classe", mot: "netti al mese", titre: function (m, an) { return m + "\u00a0€ lordi al mese, regole del " + an; }, note: "Sono imposta e contributi solo su questo stipendio, con 12 stipendi all'anno. Il calcolatore mostra ogni riga." },
    es: { brut: /\bbrut[oa]s?\b/, an: /\b(ano|anual|anuales)\b/, mois: /\b(mes|mensual|mensuales)\b/, avis: /\b(bueno|buen|basta|suficiente|vivir|alquiler|minimo)\b/, sep: ".",
      page: "salario-neto", classe: "Clase", mot: "netos al mes", titre: function (m, an) { return m + "\u00a0€ brutos al mes, reglas de " + an; }, note: "Son el impuesto y las cotizaciones solo de ese sueldo, con 12 pagas al año. La calculadora muestra cada línea." }
  };
  // Le brut par mois demandé, ou 0. Sans précision, au-dessus de 10 000 on parle d'une année.
  function brutDemande(l, q) {
    var N = NET[l], t = mots(q).join(" "), m = String(q).replace(/(\d)[\s.,'’](\d{3})(?!\d)/g, "$1$2").match(/\d{4,7}/);
    if (!m || !N.brut.test(t) || N.avis.test(t)) return 0;
    var n = parseInt(m[0], 10);
    // « gross salary in 2027 » : une année, sauf si une somme en euros la suit.
    if (n >= 2020 && n <= 2039 && !/(€|euros?|gross|brut|lord)/i.test(String(q).slice(m.index + 4, m.index + 14))) return 0;
    if (N.an.test(t) || (n >= 10000 && !N.mois.test(t))) n = n / 12;
    return n >= 500 && n <= 100000 ? n : 0;
  }
  function script(u) {
    return new Promise(function (oui, non) { var s = document.createElement("script"); s.src = u; s.onload = oui; s.onerror = non; document.head.appendChild(s); });
  }
  // Les règles de l'impôt pèsent 33 ko : elles ne se chargent que pour cette question.
  // _outils/pages.js vérifie que ces deux versions sont celles de l'accueil.
  function calcul(racine) {
    return w.SIM ? Promise.resolve() : script(racine + "app/bareme.js?v=40").then(function () { return script(racine + "app/simulateur.js?v=42"); });
  }
  // La même forme que chercher(), ou null.
  function salaire(l, I, q, racine) {
    var n = brutDemande(l, q), N = NET[l], f = I.fiches.filter(function (d) { return d.f.f === N.page; })[0];
    if (!n || !f) return Promise.resolve(null);
    return calcul(racine).then(function () {
      function eu(x) { var s = String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, N.sep); return l === "en" ? "€" + s : s + "\u00a0€"; }
      var m = eu(n).replace(/€|\u00a0€/g, "").trim();
      return { sure: true, calcul: true, question: N.titre(m, w.SIM.annee()), texte: N.note, fiche: f.f, aussi: [],
        points: w.SIM.comparatif(n * 12, 12).map(function (c) { return N.classe + " " + c.label.replace(/\D*(\w+)$/, "$1") + ": " + eu(c.res.netMensuel) + " " + N.mot; }) };
    }).catch(function () { return null; }); // sans réseau, la fiche répond
  }
  function repondre(l, I, q, racine) { return salaire(l, I, q, racine).then(function (r) { return r || chercher(l, I, q); }); }

  var GUIDES = {};
  function charger(l, racine) {
    if (!GUIDES[l]) GUIDES[l] = fetch(racine + l + "/guide.json").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (g) { return indexer(l, g); }).catch(function (e) { delete GUIDES[l]; throw e; });
    return GUIDES[l];
  }

  w.LANGUES = {
    detecter: detecter, indexer: indexer, chercher: chercher, brutDemande: brutDemande, DIT: DIT,
    // Pour le guide de l'accueil : une réponse de la même forme que celles de CHAT.
    repondre: function (q, l, racine) {
      return charger(l, racine).then(function (I) {
       return repondre(l, I, q, racine).then(function (r) {
        var D = DIT[l], de = function (f) { return { t: f.t, u: racine + l + "/" + f.f + ".html" }; };
        // liens : des boutons, qui portent le nom du guide dans la langue.
        if (!r.sure) return { texte: D.rien, langue: l, fiches: [], sources: [{ t: D.officiel[0], u: D.officiel[1] }], liens: r.aussi.map(de).concat([{ t: D.toutes, u: racine + l + "/" }]) };
        return { texte: (r.calcul ? r.question + "\n" : r.question ? D.proche + ": « " + r.question + " »\n" : D.fiche + " « " + r.fiche.t + " »: ") + r.texte + (r.points ? "\n\n" + r.points.map(function (x) { return "- " + x; }).join("\n") : ""),
          langue: l, fiches: [], sources: [], liens: [r.fiche].concat(r.aussi).map(de) };
       });
      });
    }
  };

  // ---------- La boîte du sommaire ----------
  var boite = typeof document !== "undefined" && document.getElementById("demande");
  if (!boite) return;
  var l = document.documentElement.lang, D = DIT[l], champ = boite.querySelector("input"), sortie = document.getElementById("reponse");
  function el(n, texte, c) { var e = document.createElement(n); if (texte) e.textContent = texte; if (c) e.className = c; return e; }
  function lien(t, u) { var a = el("a", t); a.href = u; return a; }
  champ.addEventListener("focus", function () { charger(l, "../").catch(function () { /* dit à l'envoi */ }); });
  boite.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = champ.value.trim();
    if (!q) return champ.focus();
    sortie.textContent = D.attente;
    charger(l, "../").then(function (I) { return repondre(l, I, q, "../"); }).then(function (r) {
      var p;
      sortie.textContent = "";
      if (!r.sure) {
        sortie.appendChild(el("p", D.rien));
        p = el("p"); p.appendChild(lien(D.officiel[0], D.officiel[1])); sortie.appendChild(p);
      } else {
        sortie.appendChild(el("p", r.question && !r.calcul ? D.proche : D.fiche, "hint"));
        sortie.appendChild(el("h3", r.question || r.fiche.t));
        sortie.appendChild(el("p", r.texte));
        if (r.points) { var ul = el("ul"); r.points.forEach(function (x) { ul.appendChild(el("li", x)); }); sortie.appendChild(ul); }
        p = el("p"); p.appendChild(lien(r.question ? D.lire + " « " + r.fiche.t + " »" : D.lire, r.fiche.f + ".html")); sortie.appendChild(p);
      }
      if (r.aussi.length) {
        p = el("p", D.aussi + ": ", "hint");
        r.aussi.forEach(function (f, i) { if (i) p.appendChild(document.createTextNode(", ")); p.appendChild(lien(f.t, f.f + ".html")); });
        sortie.appendChild(p);
      }
    }).catch(function () { sortie.textContent = D.panne; });
  });
})(typeof window !== "undefined" ? window : globalThis);
