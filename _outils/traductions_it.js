// Les résumés en italien. Même forme que traductions_en.js, sauf la faq : [question française, question, réponse],
// et seulement les questions qui comptent le plus. Les empreintes sont à part : après relecture,
// node _outils/pages.js --relu it <fiche>. Le texte français fait foi.
"use strict";
module.exports = {
  arrivee: {
    fichier: "arrivo", titre: "I primi otto giorni", seo: "Trasferirsi in Lussemburgo: cosa fare nei primi otto giorni", theme: "Ambientarsi",
    resume: "Tutto parte dal comune. Senza questa dichiarazione non ci sono numero di identificazione, previdenza sociale, banca né scuola.",
    corps: [
      "Il primo passo dopo il trasloco non è la banca né il datore di lavoro: è il comune (commune). Ha otto giorni per dichiarare il Suo arrivo all'ufficio anagrafe, spesso chiamato Biergercenter. Ci vogliono circa venti minuti, e tutto il resto dipende da questo.",
      "Riceverà due documenti che Le chiederanno ovunque: il certificato di residenza (certificat de résidence) e, per i cittadini dell'Unione europea che restano più di tre mesi, l'attestato di registrazione (attestation d'enregistrement).",
      { h: "Tre scadenze, non una sola" },
      "Gli otto giorni valgono per la dichiarazione di arrivo all'ufficio anagrafe. Ci sono altre due scadenze, e mancarle costa più caro della prima.",
      "Chi non è cittadino dell'Unione europea non ha otto giorni ma tre, dal giorno dell'arrivo nel Paese, per fare questa stessa dichiarazione. Il termine è breve e parte dall'ingresso, non dal trasloco.",
      "Poi, la dichiarazione di arrivo da sola non basta. Un cittadino dell'Unione europea che resta più di tre mesi deve compilare una dichiarazione di registrazione presso lo stesso comune, entro novanta giorni dall'arrivo. Chi non è cittadino dell'Unione europea deve chiedere il permesso di soggiorno (titre de séjour) al più tardi tre mesi prima della fine del visto D. Sono due pratiche distinte dalla prima, ognuna con la sua scadenza.",
      { h: "La matricule, la chiave di tutto" },
      "Il certificato riporta il Suo numero di identificazione nazionale, la matricule. Ha tredici cifre: la data di nascita al contrario, cioè anno, mese, giorno, seguita da cinque cifre. Le servirà per la previdenza sociale, il fisco, la banca, la scuola e il comune. La annoti subito: la scriverà spesso.",
      { h: "Cosa portare" },
      "Porti gli originali dei documenti d'identità di ogni persona della famiglia, il contratto d'affitto firmato o l'atto di acquisto e, secondo la Sua situazione, gli atti di nascita e di matrimonio. Alcuni comuni chiedono documenti recenti o tradotti: verifichi prima di andare, per evitare un secondo appuntamento.",
      "La maggior parte dei comuni riceve ormai su appuntamento, da prendere online. All'inizio dell'anno scolastico i posti finiscono in fretta, e questo può bastare a superare gli otto giorni. Prenoti ancora prima di avere le chiavi."],
    aRetenir: ["Otto giorni dopo il trasloco, non dopo la firma del contratto. Solo tre giorni per chi non è cittadino dell'Unione europea.", "La matricule viene dal comune, non dalla previdenza sociale.", "Prendere appuntamento online prima dell'arrivo."],
    faq: [
      ["Dans quel ordre faire les démarches en arrivant ?", "In che ordine fare le pratiche all'arrivo?", "Cominci dal comune: il certificato di residenza Le sarà chiesto ovunque. Poi viene la banca, quindi il nido o la scuola. All'assicurazione malattia La iscrive il datore di lavoro. Se porta la Sua auto, ha 6 mesi per immatricolarla qui."],
      ["Je suis hébergé chez quelqu'un, puis-je me déclarer à la commune ?", "Sono ospite da qualcuno. Posso dichiararmi al comune?", "Sì. Deve dimostrare che abita davvero lì, per esempio con l'accordo scritto del proprietario o di chi occupa la casa. I documenti richiesti cambiano da un comune all'altro: telefoni prima di andare."],
      ["Comment obtient-on le matricule ?", "Come si ottiene la matricule?", "Viene assegnata con la registrazione in comune e si trova sul certificato di residenza, come numero di identificazione. Ha tredici cifre: la data di nascita al contrario, seguita da cinque cifre."]]
  },
  matricule: {
    fichier: "previdenza-sociale", titre: "Previdenza sociale e rimborsi", seo: "Previdenza sociale in Lussemburgo: iscrizione e rimborso delle visite", theme: "Ambientarsi",
    resume: "Per un dipendente l'iscrizione è automatica. In genere si paga prima e si viene rimborsati dopo.",
    corps: [
      "Una volta assegnata la matricule, se è dipendente non deve fare nulla: è il datore di lavoro a dichiarare il Suo ingresso al Centre commun de la sécurité sociale (CCSS). La tessera arriva poi per posta e Le sarà chiesta dal medico e in farmacia. I lavoratori autonomi devono invece dichiarare da soli la loro attività, entro otto giorni.",
      { h: "Prima pagare, poi il rimborso" },
      "È una sorpresa per molti: in genere paga la visita per intero, poi la Caisse nationale de santé (CNS) Le rimborsa l'88% della tariffa ufficiale per un adulto, l'80% per una visita a domicilio e il 100% per un bambino sotto i 18 anni. Se il medico usa il pagamento immediato diretto (paiement immédiat direct), paga solo la Sua parte. Per il rimborso la cassa ha bisogno delle Sue coordinate bancarie, da indicare con la prima richiesta. Se cambia conto, lo comunichi per iscritto indicando la matricule.",
      "In pratica, tenga da parte un po' di denaro per le prime settimane. Una famiglia con più visite all'arrivo può anticipare qualche centinaio di euro prima del primo rimborso.",
      { h: "Serve un'assicurazione complementare?" },
      "L'assicurazione obbligatoria lascia una parte a Suo carico per la camera singola in ospedale, le cure dentistiche importanti e gli occhiali. Per questo è frequente un'assicurazione privata complementare, di un assicuratore locale o di una mutua. Confronti i massimali annui e non solo il premio: è lì che i contratti sono davvero diversi."],
    aRetenir: ["Dipendente: nulla da fare, ci pensa il datore di lavoro.", "Autonomo: dichiarazione al CCSS entro otto giorni.", "Prevedere il denaro da anticipare."],
    faq: [["Qui déclare l'entrée à la sécurité sociale ?", "Chi mi iscrive alla previdenza sociale?", "Il datore di lavoro, se è dipendente: dichiara il Suo ingresso al Centre commun de la sécurité sociale, senza che Lei debba fare nulla. La tessera arriva poi per posta. I lavoratori autonomi dichiarano da soli la loro attività, entro otto giorni."]]
  },
  recherche_logement: {
    fichier: "trovare-casa", titre: "Trovare casa", seo: "Affittare casa in Lussemburgo: prezzi, documenti e truffe da evitare", theme: "Casa",
    resume: "L'offerta è scarsa. Documenti completi e una garanzia già pronta fanno la differenza.",
    corps: [
      "Le case in affitto sono poche, soprattutto nella capitale e nei dintorni. Le migliori spariscono in pochi giorni, e non vince sempre chi paga di più: spesso è chi ha i documenti completi e pronti.",
      { h: "Preparare i documenti prima di visitare" },
      "Raccolga tutto in anticipo: documenti d'identità, contratto di lavoro o promessa di assunzione, le ultime tre buste paga e le coordinate bancarie. Se l'ha già, aggiunga la conferma che la Sua banca può rilasciare la garanzia d'affitto. È proprio il punto che blocca i candidati stranieri, ed è quello che La distinguerà.",
      { h: "Dove cercare" },
      "Gran parte dell'offerta è sui portali di annunci, ma una parte passa dalle agenzie, dai gruppi di stranieri e dal passaparola sul lavoro. Le grandi aziende e le istituzioni hanno spesso un servizio che aiuta a cercare casa: lo chieda, di frequente è compreso nell'assunzione.",
      { h: "Cercare anche fuori dalla capitale" },
      "Il prezzo scende molto allontanandosi da Lussemburgo città, ma non conta la distanza: contano i collegamenti. Un comune a venti chilometri su una linea ferroviaria può essere più rapido di uno a dieci chilometri mal collegato. Prima di decidere, controlli gli orari reali dalla fermata più vicina, alle ore che La riguardano.",
      "Metta in conto anche i tempi in sequenza: apertura del conto, poi garanzia, poi firma, poi verbale di consegna. Tra la prima visita e le chiavi passano raramente meno di tre o quattro settimane."],
    aRetenir: ["Documenti completi prima della prima visita.", "La garanzia bancaria è ciò che blocca di più i candidati stranieri.", "Giudicare un comune dai collegamenti, non dalla distanza."],
    faq: [
      ["Comment repérer une fausse annonce de logement ?", "Come riconoscere un annuncio falso?", "Un prezzo troppo bello, una casa che non si può visitare e una somma da versare per prenotare: la polizia descrive proprio questa truffa, che colpisce soprattutto chi è ancora all'estero. Non paghi nulla prima di aver visitato e firmato, e interrompa i contatti al minimo dubbio."],
      ["Combien paient vraiment les locataires ?", "Quanto pagano davvero gli inquilini?", "Più della metà degli affitti di appartamenti va da 1.000 a 1.750 € al mese. A Lussemburgo città l'affitto mediano è di 25,56 € al m². L'est e il nord del Paese costano molto meno. Attenzione prima di cambiare casa: i contratti recenti costano molto più di quelli vecchi."],
      ["Où trouver une colocation au Luxembourg ?", "Dove trovare una stanza in una casa condivisa?", "Il portale ufficiale Luxembourg.lu consiglia Appartager.lu, un sito di annunci. Alcuni annunci possono essere a pagamento. Visiti prima di pagare qualsiasi cosa. Prima di firmare, chieda se c'è un solo contratto per tutti o un contratto per stanza: con un solo contratto, ognuno può dover pagare la parte degli altri."]]
  },
  coup_dur: {
    fichier: "quando-mancano-i-soldi", titre: "Quando mancano i soldi", seo: "Aiuti in Lussemburgo quando mancano i soldi: affitto, debiti, cibo, alloggio", theme: "In caso di difficoltà",
    resume: "Affitto in ritardo, debiti, assegno di mantenimento non pagato: a chi rivolgersi e quali aiuti esistono.",
    corps: [
      "Non aspetti di avere diversi mesi di ritardo. Il primo contatto è il servizio sociale del Suo comune, l'office social: vede a cosa ha diritto, aiuta a compilare le domande e può anticipare un aiuto se una prestazione tarda.",
      { h: "L'office social" },
      "Chi soggiorna legalmente in Lussemburgo ha in linea di principio diritto all'aiuto sociale. Può essere un accompagnamento, un aiuto in denaro o in beni e, se serve, un alloggio d'emergenza. Un cittadino dell'Unione europea senza lavoro non ha diritto all'aiuto in denaro nei primi tre mesi, né finché cerca un primo impiego.",
      { h: "Il REVIS, reddito di inclusione sociale" },
      "Integra i redditi di una famiglia che scende sotto una certa soglia. In genere bisogna avere almeno 25 anni, abitare legalmente in Lussemburgo ed essere iscritti all'ADEM, l'ufficio del lavoro, se si può lavorare. Chi viene da un Paese fuori dall'Unione europea deve in linea di principio aver vissuto qui cinque anni negli ultimi venti. La domanda si fa al Fonds national de solidarité.",
      { h: "Un assegno di mantenimento che non arriva" },
      "Se una sentenza fissa l'assegno e i mezzi legali non hanno dato risultati, il Fonds national de solidarité può anticipare le somme e poi chiederle all'altro genitore. Bisogna abitare in Lussemburgo da cinque anni senza interruzione ed essere in una situazione economica difficile.",
      { h: "Troppi debiti" },
      "Esiste una procedura di sovraindebitamento per i privati che abitano in Lussemburgo. Comincia con un tentativo di accordo davanti alla commissione di mediazione, poi passa al giudice di pace se non c'è accordo. Nel frattempo non chieda nuovi crediti: può essere escluso dalla procedura."],
    aRetenir: ["Primo passo: l'office social del Suo comune.", "REVIS e assegno di mantenimento non pagato: Fonds national de solidarité.", "Affitto in ritardo: scriva al proprietario e proponga un piano di pagamento prima che agisca."],
    faq: [
      ["Je n'ai nulle part où dormir ce soir, où aller ?", "Non ho un posto dove dormire stanotte. Dove posso andare?", "In inverno, dal 15 novembre al 15 aprile, un centro d'emergenza al Findel accoglie gli adulti senza casa, con un letto e i pasti. Lo scorso inverno ci si iscriveva sul posto dalle 11:30 alle 16, e le porte erano aperte dalle 19 alle 23. Chiami il 621 148 508 per verificare. Nel resto dell'anno, l'office social del Suo comune può trovare un alloggio d'emergenza."],
      ["Je n'ai plus d'argent pour manger, où trouver de l'aide ?", "Non ho più soldi per mangiare. Dove trovo aiuto?", "Vada all'office social del Suo comune: può darLe accesso a un negozio alimentare sociale. A Lussemburgo città si pagano 2 euro con una tessera dell'office social. Se vive per strada, la Croce Rossa serve zuppa e pasti caldi al 1a, rue Willy Goergen."],
      ["Je n'arrive plus à payer mon loyer, qui peut m'aider ?", "Non riesco più a pagare l'affitto. Chi può aiutarmi?", "L'office social del Suo comune: verifica i Suoi diritti, aiuta con le domande e può anticipare un aiuto. Avvisi anche il proprietario e proponga per iscritto un piano di pagamento. Controlli infine se ha diritto al sussidio per l'affitto."],
      ["Comment avoir un avocat gratuit ?", "Come avere un avvocato gratuito?", "Chieda il gratuito patrocinio (assistance judiciaire) al presidente dell'Ordine degli avvocati, a Lussemburgo o a Diekirch. La domanda è gratuita. Il reddito deve essere al livello del REVIS, con eccezioni secondo la situazione. Un minore può ottenerlo qualunque sia il reddito dei genitori."],
      ["J'ai trop de dettes, existe-t-il une procédure ?", "Ho troppi debiti. Esiste una procedura?", "Sì, la procedura di sovraindebitamento, per i privati che abitano in Lussemburgo. Comincia con un tentativo di accordo davanti alla commissione di mediazione, poi passa al giudice di pace se non c'è accordo. Eviti ogni nuovo credito in questo periodo."]]
  },
  bail: {
    fichier: "contratto-di-affitto", titre: "Firmare un contratto d'affitto", seo: "Contratto d'affitto in Lussemburgo: cauzione, agenzia, verbale di consegna", theme: "Casa",
    resume: "Dal 1º agosto 2024 la cauzione è al massimo di due mesi e le spese d'agenzia sono divise.",
    corps: [
      "Oggi gli inquilini sono più protetti. Dalla riforma del 1º agosto 2024 la cauzione (garantie locative) non può superare due mesi di affitto, contro i tre di prima. Le spese d'agenzia si dividono a metà tra proprietario e inquilino, mentre prima le pagava tutte l'inquilino. Con un affitto di 2.000 euro, il risparmio supera facilmente 3.000 euro all'ingresso.",
      { h: "La garanzia bancaria: attenzione ai tempi" },
      "La cauzione è quasi sempre una garanzia bancaria, che in pratica rilascia solo una banca lussemburghese. Un IBAN straniero, anche europeo, di solito non basta. E anche aprire un conto richiede tempo e documenti. Si muova presto, altrimenti perderà la casa a favore di qualcuno più preparato.",
      { h: "Il verbale di consegna decide la Sua cauzione" },
      "Se il proprietario chiede una garanzia, all'ingresso è obbligatorio un verbale di consegna (état des lieux) fatto insieme e firmato da entrambi. Confrontato con quello di uscita, deciderà se riavrà la garanzia due o tre anni dopo. Fotografi ogni stanza, anche ciò che sembra senza importanza, e conservi le letture dei contatori. Questo quarto d'ora vale diverse migliaia di euro quando lascerà la casa.",
      { h: "Leggere i divieti prima di comprare i mobili" },
      "Molti contratti vietano, senza accordo scritto del proprietario, di forare i muri e fare modifiche, di subaffittare e di tenere animali. Così eviterà di comprare mobili da parete che non potrà montare. Raramente è vietato forare: serve un accordo scritto, e spesso basta un'e-mail. Se non è d'accordo sull'affitto o sulle spese, scriva prima al proprietario: un mese dopo può rivolgersi alla commissione degli affitti del comune (commission des loyers), e non prima di sei mesi dall'inizio del contratto. Per le altre liti è competente il giudice di pace fino a 10.000 euro, il tribunale circondariale oltre."],
    aRetenir: ["Cauzione: due mesi al massimo dal 1º agosto 2024.", "Spese d'agenzia divise a metà.", "Fotografare tutto all'ingresso, senza eccezioni."],
    faq: [
      ["Mon loyer est trop lourd, l'État peut-il m'aider ?", "L'affitto è troppo alto per me. Lo Stato può aiutarmi?", "Sì, da 10 a 520 € al mese. L'affitto senza spese deve superare il 25% del reddito netto della famiglia. Questo reddito non deve superare 45.473,65 € all'anno per una persona sola, o 86.396,09 € con un figlio. La domanda si fa in qualsiasi momento, e va rifatta se cambia casa."],
      ["Je n'ai pas l'argent pour la garantie locative, que faire ?", "Non ho i soldi per la cauzione. Cosa posso fare?", "Lo Stato può fare da garante per Lei presso il proprietario. In cambio, Lei risparmia la somma in 3 anni. Chieda l'attestato prima di firmare: vale 3 mesi e rassicura il proprietario. Servono redditi regolari da almeno 3 mesi."],
      ["Le propriétaire ne me rend pas ma garantie locative, que faire ?", "Il proprietario non mi restituisce la cauzione. Cosa faccio?", "La prima metà è dovuta al più tardi un mese dopo la consegna delle chiavi, se il verbale di uscita è regolare e non ci sono affitti da pagare. Dopo questo termine, mandi una messa in mora per raccomandata: una lettera pronta è sul sito, in francese. Senza risposta, decide il giudice di pace."],
      ["Mon propriétaire augmente le loyer, en a-t-il le droit ?", "Il proprietario aumenta l'affitto. Può farlo?", "Sì, ma l'aumento non può superare il 10%. Se Le sembra troppo, gli scriva prima. Senza accordo dopo un mese, può rivolgersi alla commissione degli affitti del comune, non prima di sei mesi dall'inizio del contratto."],
      ["En colocation, dois-je payer si un colocataire ne paie plus ?", "Condivido la casa. Devo pagare se un altro non paga più?", "Sì, se avete firmato tutti lo stesso contratto: il proprietario può chiedere tutto l'affitto a uno solo di voi. Con un contratto per stanza, ognuno deve solo la sua parte. Scrivete un accordo tra voi e fate un verbale quando qualcuno se ne va."]]
  },
  chomage: {
    fichier: "disoccupazione", titre: "Perdere il lavoro: disoccupazione e ADEM", seo: "Indennità di disoccupazione in Lussemburgo: a chi spetta, quanto e come chiederla", theme: "Lavoro",
    resume: "Chi abita in Lussemburgo si iscrive all'ADEM e riceve l'80% dello stipendio lordo, con un tetto. Il frontaliero è pagato dal Paese in cui abita.",
    corps: [
      "Perdere il lavoro in Lussemburgo non si gestisce allo stesso modo se ci abita oppure no. Chi abita qui si rivolge all'ADEM, l'ufficio del lavoro, che lo iscrive e paga l'indennità di disoccupazione. Il frontaliero dipende invece dall'ente del Paese in cui abita, anche dopo anni di contributi in Lussemburgo. È la prima cosa da capire, e la più spesso fraintesa.",
      { h: "A chi spetta" },
      "Bisogna abitare in Lussemburgo, avere tra 16 e 64 anni, essere in grado di lavorare e disponibili, e aver lavorato almeno 26 settimane nei dodici mesi prima dell'iscrizione, per almeno sedici ore a settimana. L'indennità è per chi perde il lavoro senza volerlo: in caso di dimissioni o di licenziamento per colpa grave, di regola non spetta. Ci pensi bene prima di dimettersi senza un altro contratto firmato.",
      "Prima ci si iscrive come persona in cerca di lavoro, poi si chiede l'indennità. Dal 1º luglio 2025 la domanda si fa online, al più tardi quattro settimane dopo la perdita del lavoro. In pratica, si iscriva già il giorno dopo la fine del contratto: i giorni persi prima dell'iscrizione non si recuperano.",
      { h: "Quanto e per quanto tempo" },
      "L'indennità è pari all'80% dello stipendio lordo medio dei tre mesi prima della disoccupazione, e all'85% se ha uno o più figli che danno diritto alla riduzione d'imposta. La tredicesima e le gratifiche non contano. Poi si tolgono i contributi e l'imposta, come su uno stipendio.",
      "C'è un tetto: due volte e mezza il salario sociale minimo, poi due volte quando la disoccupazione supera 182 giorni in un anno, e una volta e mezza in caso di proroga. Per chi guadagnava bene, il calo è quindi molto più forte dell'80% annunciato, e aumenta dopo sei mesi. Faccia il calcolo prima di averne bisogno.",
      "Dura tanti mesi quanti ne ha lavorati nel periodo di riferimento, fino a dodici mesi. Esistono proroghe, soprattutto dai 50 anni per chi è stato assicurato a lungo: sei mesi in più con vent'anni di assicurazione, nove mesi con venticinque anni, dodici mesi con trent'anni.",
      { h: "I Suoi obblighi" },
      "L'indennità comporta dei doveri. Deve restare disponibile, presentarsi agli appuntamenti del consulente, rispondere alle offerte proposte e segnalare ogni nuovo lavoro, anche breve o parziale. Un appuntamento mancato senza motivo o il rifiuto di un lavoro adeguato possono portare a una sospensione. Avvisi l'ADEM anche prima di ogni soggiorno all'estero.",
      { h: "Se è frontaliero" },
      "Se abita in Francia, in Belgio o in Germania, La paga l'ente del Suo Paese di residenza, secondo le sue regole su importo e durata, tenendo conto degli ultimi stipendi lussemburghesi. Per questo serve il modulo U1, che attesta i periodi di lavoro in Lussemburgo. Lo prepara l'ADEM a partire dal certificato di lavoro compilato dall'ultimo datore di lavoro, e lo manda a casa Sua. Chieda quel certificato subito dopo la fine del contratto: ogni ritardo del datore di lavoro ritarda il Suo primo pagamento.",
      "Un frontaliero può anche iscriversi all'ADEM per farsi aiutare a cercare lavoro in Lussemburgo, ma questa iscrizione non dà diritto a un'indennità lussemburghese. Al contrario, chi abita qui e si trasferisce oltre confine durante la disoccupazione cambia regime: si informi prima di firmare un contratto d'affitto."],
    aRetenir: ["Iscriversi all'ADEM subito dopo la fine del contratto; l'indennità si chiede online.", "80% del lordo, 85% con figli, ma con un tetto di 2,5 e poi 2 volte il salario sociale minimo.", "Il frontaliero è pagato dal Paese in cui abita, con il modulo U1."],
    faq: [
      ["Je viens d'être licencié, que faire en premier ?", "Sono stato licenziato. Cosa faccio per prima cosa?", "Si iscriva all'ADEM già il giorno dopo la fine del contratto: l'indennità si chiede entro quattro settimane. Può anche chiedere per iscritto i motivi del licenziamento: una lettera pronta è sul sito, in francese. Il frontaliero si iscrive nel Paese in cui abita."],
      ["Combien touche-t-on au chômage au Luxembourg ?", "Quanto si riceve di disoccupazione in Lussemburgo?", "L'indennità è pari all'80% dello stipendio lordo medio degli ultimi tre mesi, o all'85% con un figlio a carico. Il tetto è di due volte e mezza il salario sociale minimo, poi di due volte dopo 182 giorni. Si riceve per tanti mesi quanti ne ha lavorati, fino a dodici."],
      ["Ai-je droit au chômage si je démissionne ?", "Ho diritto alla disoccupazione se mi dimetto?", "Di regola no. L'indennità è per chi perde il lavoro senza volerlo: le dimissioni e il licenziamento per colpa grave in genere la escludono. Meglio firmare un nuovo contratto prima di lasciare il vecchio."],
      ["Je suis frontalier et je viens d'être licencié au Luxembourg, qui me verse le chômage ?", "Sono frontaliero e sono stato licenziato in Lussemburgo. Chi mi paga?", "L'ente del Paese in cui abita, secondo le sue regole, e non l'ADEM. Serve il modulo U1, che l'ADEM prepara a partire dal certificato di lavoro dell'ultimo datore di lavoro. Può anche iscriversi all'ADEM per cercare lavoro, ma senza indennità."]]
  }
};
