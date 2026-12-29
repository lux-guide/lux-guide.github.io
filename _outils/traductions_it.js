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
      ["Combien paient vraiment les locataires ?", "Quanto pagano davvero gli inquilini?", "Più della metà degli affitti di appartamenti va da 1.000 a 1.750 € al mese. A Lussemburgo città l'affitto mediano è di 25,56 € al m². L'est e il nord del Paese costano molto meno. Attenzione prima di cambiare casa: i contratti recenti costano molto più di quelli vecchi."],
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
      ["Mon loyer est trop lourd, l'État peut-il m'aider ?", "L'affitto è troppo alto per me. Lo Stato può aiutarmi?", "Sì, da 10 a 520 € al mese. L'affitto senza spese deve superare il 25% del reddito netto della famiglia. Questo reddito non deve superare 45.473,65 € all'anno per una persona sola, o 86.396,09 € con un figlio. La domanda si fa in qualsiasi momento, e va rifatta se cambia casa."],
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
  },
  allocations: {
    fichier: "assegni-familiari", titre: "Assegni familiari", seo: "Assegni familiari in Lussemburgo: importi 2026 e 2027", theme: "Famiglia",
    resume: "Si ricevono qualunque sia la nazionalità, con un supplemento secondo l'età e un assegno automatico per il rientro a scuola.",
    corps: [
      "Gli assegni familiari sono pagati dalla Caisse pour l'avenir des enfants (CAE) per ogni bambino che abita in Lussemburgo, qualunque sia la nazionalità. Conta la residenza, non il passaporto. Per chi è appena arrivato è quindi uno degli aiuti più semplici da ottenere.",
      "L'importo di base è di 315,04 euro al mese per bambino, più 23,81 euro dai sei anni e 59,44 euro dai dodici anni, valori in vigore dal 1º giugno 2026. Ogni anno, in agosto, si aggiunge un assegno per il rientro a scuola di 115 euro dai sei anni e di 235 euro dai dodici anni, versato automaticamente, senza domanda.",
      "Questi importi valgono fino al 31 dicembre 2026. Dal 1º gennaio 2027 la legge del 10 novembre 2026 aumenta l'importo di base e il supplemento dai dodici anni. Un bambino sotto i sei anni riceve allora 361,18 euro al mese, dai sei agli undici anni 384,99 euro, dai dodici anni 435,99 euro. L'assegno di agosto sale a 179,40 euro dai sei anni e a 333,19 euro dai dodici anni, e d'ora in poi segue l'indicizzazione degli stipendi.",
      "Solo la prima domanda spetta a Lei, presso la CAE, online su MyGuichet o con un modulo. Gli importi aumentano a ogni indicizzazione: per questo una cifra letta un anno fa non è più giusta."],
    aRetenir: ["Nessuna condizione di nazionalità: conta solo la residenza.", "L'assegno per il rientro a scuola è automatico.", "Gli importi aumentano a ogni indicizzazione.", "46,14 euro in più al mese per bambino dal 1º gennaio 2027, 61,51 euro in più dai dodici anni."],
    faq: [["Combien touche-t-on à la naissance d'un enfant ?", "Quanto si riceve alla nascita di un bambino?", "1.740,09 €, in 3 parti da 580,03 €. Bisogna fare gli esami previsti durante la gravidanza, dopo il parto e, per il bambino, fino a 2 anni. Chieda ogni parte entro un anno. Anche una frontaliera che lavora qui può averne diritto, se il suo Paese non versa lo stesso aiuto."]]
  },
  garde: {
    fichier: "asilo-nido", titre: "Asilo nido, custodia dei bambini e chèque-service", seo: "Asilo nido in Lussemburgo: aiuto dello Stato, prezzi e iscrizione", theme: "Famiglia",
    resume: "Lo Stato riduce molto il costo della custodia, a condizione che la struttura sia convenzionata.",
    corps: [
      "Lo chèque-service accueil è un aiuto dello Stato che abbassa il prezzo delle ore di custodia presso le strutture convenzionate. Riguarda i bambini sotto i dodici anni e si chiede al comune di residenza, quindi dopo aver dichiarato l'arrivo. Prepari i dati del bambino e i documenti sul reddito. Un cittadino dell'Unione europea che lavora in Lussemburgo senza abitarci lo chiede per posta alla Caisse pour l'avenir des enfants. Quanto resta da pagare all'ora dipende dal reddito della famiglia e dal posto del bambino tra i fratelli. Alcune ore e i pasti sono coperti entro certi limiti.",
      "La cosa più importante: verifichi che la struttura sia davvero convenzionata (conventionnée). Non tutti gli asili privati lo sono, e la differenza di prezzo è di centinaia di euro al mese.",
      "È in discussione una riforma dello chèque-service, il progetto di legge 8686. Era prevista per il 1º gennaio 2027, ma al 24 dicembre 2026 era ancora in commissione al Parlamento. Finché non è votata, valgono le regole attuali.",
      "Si iscriva molto presto alle liste d'attesa, senza aspettare la casa definitiva né una data di arrivo sicura. Nei comuni più richiesti si aspettano mesi, a volte di più per i più piccoli."],
    aRetenir: ["Passare dal comune, dopo la registrazione.", "Verificare che la struttura sia convenzionata prima di firmare.", "Iscriversi alle liste d'attesa il prima possibile."],
    faq: [
      ["Combien l'État paie-t-il pour la crèche ?", "Quanto paga lo Stato per l'asilo nido?", "Fino a 7 € all'ora al nido e 5,40 € presso un assistente familiare riconosciuto (assistant parental), per 60 ore a settimana al massimo. Il resto lo paga Lei, secondo il reddito e il numero di figli. Chieda il prezzo esatto prima di firmare, perché il nido può chiedere più di questo tetto."],
      ["La garde avant et après l'école est-elle payante ?", "La custodia prima e dopo la scuola si paga?", "No. Nelle settimane di scuola è gratuita per i bambini che vanno già a scuola, dal lunedì al venerdì dalle 7 alle 19, nelle maisons relais. Se il prezzo supera il tetto dello Stato, si paga la differenza. Durante le vacanze si paga secondo il reddito, con lo chèque-service accueil."],
      ["Je suis frontalier, ai-je droit au chèque-service pour la crèche ?", "Sono frontaliero. Ho diritto allo chèque-service?", "Sì, se lavora in Lussemburgo, abita nell'Unione europea e riceve gli assegni familiari lussemburghesi per il bambino. La domanda si manda per posta alla CAE. La rinnovi prima della scadenza, altrimenti paga il prezzo pieno."],
      ["Comment employer une nounou ou une baby-sitter à la maison ?", "Come assumere una tata o una baby-sitter a casa?", "La dichiari entro 8 giorni su MyGuichet, firmi un contratto scritto e paghi almeno il salario minimo. Il CCSS calcola per Lei i contributi e l'imposta. Se il bambino è malato, il servizio Krank Kanner Doheem può mandare qualcuno a casa: si iscriva prima di averne bisogno."]]
  },
  contrat_travail: {
    fichier: "contratto-di-lavoro", titre: "Contratto di lavoro, periodo di prova e licenziamento", seo: "Contratto di lavoro in Lussemburgo: prova, preavviso, licenziamento", theme: "Lavoro",
    resume: "Il contratto a tempo indeterminato è la regola. La prova dura fino a sei mesi, a volte dodici, e il preavviso dipende dall'anzianità.",
    corps: [
      "In Lussemburgo la norma è il contratto a tempo indeterminato (CDI). Il contratto a termine (CDD) è l'eccezione: deve servire a un compito preciso e temporaneo, non può superare 24 mesi rinnovi compresi, e si può rinnovare solo due volte. Se questi limiti sono superati, vale come contratto a tempo indeterminato. In ogni caso, pretenda un contratto scritto e firmato, al più tardi il giorno in cui inizia.",
      { h: "Il periodo di prova" },
      "La prova esiste solo se è scritta nel contratto. Dura almeno due settimane. Al massimo dura tre mesi se la Sua formazione è inferiore al certificato di attitudine tecnica e professionale (CATP), sei mesi nel caso generale, e dodici mesi quando lo stipendio lordo mensile raggiunge 536 euro all'indice 100, cioè circa 5.318 euro all'indice di fine 2026. In un contratto a termine non può superare un quarto della durata. Non si rinnova, ma una malattia la prolunga dei giorni di assenza, un mese al massimo.",
      "Nelle prime due settimane né Lei né il datore di lavoro potete interrompere la prova, salvo colpa grave. Poi è semplice, ma con un preavviso: quattro giorni per ogni mese di prova previsto, con un minimo di quindici giorni e un massimo di un mese. Per sei mesi di prova sono 24 giorni. Il preavviso deve finire al più tardi l'ultimo giorno della prova: dopo, il contratto è definitivo, e il datore di lavoro in ritardo deve seguire la normale procedura di licenziamento.",
      { h: "Preavviso e indennità" },
      "Finita la prova, il datore di lavoro che licenzia deve dare due mesi di preavviso se Lei ha meno di cinque anni di anzianità, quattro mesi tra cinque e dieci anni, sei mesi dai dieci anni. Chi si dimette deve la metà: uno, due o tre mesi. Il preavviso non parte il giorno della lettera: parte dal 15 del mese se la lettera è notificata prima di quella data, e dal 1º del mese seguente se è notificata dopo il 14. Una lettera spedita il 16 fa quindi perdere due settimane.",
      "Dai cinque anni di anzianità, chi è licenziato con preavviso ha diritto anche a un'indennità: un mese di stipendio dai cinque anni, due dai dieci, tre dai quindici, sei dai venti, nove dai venticinque e dodici dai trent'anni. L'anzianità si calcola alla fine del preavviso. In un'impresa con meno di venti dipendenti, il datore di lavoro può scegliere di allungare il preavviso invece di pagare. L'indennità non spetta in caso di colpa grave né di dimissioni.",
      { h: "Contestare un licenziamento" },
      "La lettera di licenziamento con preavviso non deve indicare i motivi, cosa che sorprende molti. È Lei che deve chiederli, per raccomandata, nel mese successivo alla notifica. Il datore di lavoro ha poi un mese per rispondere per raccomandata, con motivi precisi, reali e seri. Se non risponde in tempo, il licenziamento è abusivo.",
      "Per andare al tribunale del lavoro ha tre mesi. Partono dal licenziamento se non ha chiesto i motivi, dalla risposta del datore di lavoro se ha risposto, o dalla fine del suo termine di un mese se è rimasto in silenzio. Un reclamo scritto al datore di lavoro durante questi tre mesi apre un nuovo termine, di un anno. Questi termini sono rigidi: se li lascia passare, perde ogni ricorso, anche con ottime ragioni.",
      "L'Ispettorato del lavoro (ITM) informa gratis lavoratori e datori di lavoro e controlla il rispetto della legge. Non decide le liti individuali: solo il tribunale del lavoro può dichiarare abusivo un licenziamento e accordare un risarcimento. Guardi anche se il Suo settore ha un contratto collettivo, che può essere migliore della legge."],
    aRetenir: ["Prova: sei mesi al massimo nel caso generale, non rinnovabile e scritta nel contratto.", "Preavviso: due, quattro o sei mesi per il datore di lavoro, la metà per il lavoratore.", "Chiedere i motivi per raccomandata entro un mese, poi tre mesi per andare in tribunale."],
    faq: [
      ["Puis-je avoir deux emplois en même temps ?", "Posso avere due lavori allo stesso tempo?", "Sì, fuori dal Suo orario di lavoro. Il contratto può vietarlo solo per un motivo oggettivo, come un conflitto di interessi, la riservatezza o la salute. Se il totale supera 40 ore a settimana, deve dichiararlo all'Ispettorato del lavoro (ITM)."],
      ["Mon employeur ne me paie pas mon salaire, que faire ?", "Il datore di lavoro non mi paga lo stipendio. Cosa faccio?", "Lo stipendio è dovuto al più tardi l'ultimo giorno del mese. Mandi una messa in mora per raccomandata, con un termine di 8 o 15 giorni. Se non paga, si rivolga all'Ispettorato del lavoro (ITM) o al tribunale del lavoro. Ha tre anni per chiedere i soldi."],
      ["Que risque-t-on à travailler au noir ?", "Cosa si rischia a lavorare in nero?", "Una multa da 251 a 5.000 €, per chi lavora e per chi fa lavorare. Se si ripete entro cinque anni, è possibile il carcere. E senza dichiarazione non ha contributi per la pensione né disoccupazione. Il datore di lavoro non L'ha dichiarata? Chiami l'ITM al 247-76100."],
      ["Dans quelle langue doit être mon contrat de travail ?", "In che lingua deve essere il contratto?", "In una lingua che Lei e il datore di lavoro capite: il francese non è obbligatorio. Un contratto in una lingua che non capisce può essere annullato. Non firmi in fretta: chieda una traduzione, o almeno che Le spieghino lo stipendio, gli orari e la prova."],
      ["Comment sont payées les heures supplémentaires ?", "Come si pagano gli straordinari?", "Prima di tutto in riposo: un'ora e mezza di riposo pagato per ogni ora in più. Se non è possibile, o se va via prima, ogni ora è pagata il 40% in più, senza imposta. Un contratto collettivo può dare di più: il 50% nelle banche e nelle assicurazioni. I dirigenti non ne hanno diritto."],
      ["Je veux changer de travail, comment démissionner ?", "Voglio cambiare lavoro. Come mi dimetto?", "Mandi una raccomandata, o faccia firmare la copia al datore di lavoro. Il preavviso è di un mese sotto i cinque anni di anzianità, due mesi tra cinque e dieci anni, tre mesi dopo. Parte dal 15 del mese o dal 1º del mese seguente. Firmi prima il nuovo contratto."],
      ["Mon CDD se termine, que se passe-t-il ?", "Il mio contratto a termine finisce. Che succede?", "Finisce alla data prevista. Si può rinnovare due volte, senza superare 24 mesi in tutto. Per riassumerLa a termine nello stesso posto, il datore di lavoro deve aspettare un terzo della durata del contratto. Se non rispetta queste regole, il contratto diventa a tempo indeterminato."]]
  },
  ecole: {
    fichier: "scuola", titre: "Iscrivere i figli a scuola", seo: "Scuola in Lussemburgo: pubblica, europea o privata, lingue e iscrizione", theme: "Famiglia",
    resume: "Tre strade possibili, e una scelta che si prepara molto prima del trasloco.",
    corps: [
      "È il passo più lungo di tutto l'arrivo, e il primo da avviare, ancora prima di cercare casa. Ci sono tre strade, molto diverse.",
      { h: "La scuola pubblica, gratuita e in più lingue" },
      "Nel ciclo 1, dai quattro anni, si parla lussemburghese. Nei cicli da 2 a 4 il bambino impara a leggere e scrivere in tedesco; il francese comincia a voce nel ciclo 2 e per iscritto nel ciclo 3. Una riforma, ALPHA, permette ora ai genitori di scegliere il tedesco o il francese per imparare a leggere. Comincia nel ciclo 1.2 nel 2026/2027, arriva al ciclo 2.1 nel 2027/2028 e a tutta la scuola fondamentale entro il 2032/2033. La scuola pubblica integra molto bene i bambini arrivati piccoli. Per chi arriva più tardi la barriera della lingua è reale: la valuti con sincerità, secondo l'età e il percorso di Suo figlio.",
      { h: "Le scuole europee e internazionali" },
      "Le scuole europee insegnano per sezione linguistica fino al baccalaureato europeo. I figli del personale delle istituzioni europee hanno la precedenza; le altre famiglie entrano se ci sono posti e pagano una retta. Ci sono poi sei scuole europee pubbliche, gratuite, con sezioni in inglese, francese o tedesco, molto richieste. Infine, scuole private offrono il baccalaureato internazionale o programmi stranieri, con costi elevati.",
      { h: "Muoversi presto, con i documenti giusti" },
      "Di solito ci si registra prima al comune e poi si iscrive il bambino a scuola. Nelle sezioni più richieste i posti finiscono a volte un anno prima. Per un bambino di più di quattro anni che arriva dall'estero, prenda appuntamento con il servizio di integrazione e accoglienza scolastica, il SIA: orienta gli alunni fino a 22 anni, anche in videochiamata prima dell'arrivo. Verifichi i posti nella sezione linguistica che vuole, non solo nella scuola. Prima di partire, chieda alla scuola di origine un certificato di uscita e le pagelle degli ultimi anni, più difficili da avere dopo. Dai dodici anni il ministero chiede le pagelle degli ultimi due anni. La scuola comincia a metà settembre: il 15 settembre, nel 2026 come nel 2027."],
    aRetenir: ["Cominciare dalla scuola, ancora prima della casa.", "Verificare la sezione linguistica, non solo la scuola.", "Farsi dare certificato di uscita e pagelle prima di partire."],
    faq: [
      ["Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?", "Mio figlio non parla né francese né lussemburghese. Come va a scuola?", "Prenda appuntamento con il SIA, che orienta gli alunni in arrivo dall'estero, anche in videochiamata prima dell'arrivo. Dai quattro anni prevale il lussemburghese, poi vengono il tedesco e il francese. Esistono anche scuole pubbliche europee."],
      ["Quelle école choisir : publique, européenne ou privée ?", "Quale scuola scegliere: pubblica, europea o privata?", "La scuola pubblica è gratuita e si fa in lussemburghese, tedesco e francese: va bene per i bambini arrivati piccoli. Sei scuole europee pubbliche, anche loro gratuite, hanno sezioni in francese, inglese o tedesco, ma sono molto richieste. Le scuole private costano molto."],
      ["À quel âge l'école est-elle obligatoire ?", "Da che età la scuola è obbligatoria?", "Dai 4 anni, se Suo figlio li compie prima del 1º settembre, e fino a 18 anni. Dai 3 anni può andare all'educazione precoce, che non è obbligatoria. Il comune Le scrive prima del 15 aprile: passi poi in segreteria per completare l'iscrizione."],
      ["Mon ado arrive au Luxembourg, dans quelle classe ira-t-il ?", "Mio figlio adolescente arriva in Lussemburgo. In che classe va?", "Dai 12 anni il SIA verifica le sue conoscenze e propone una classe. Ci sono classi di accoglienza con molto francese, e classi in francese o in inglese. Chiami il 247-76570 e porti le pagelle degli ultimi due anni."],
      ["Mon enfant est harcelé à l'école, que faire ?", "Mio figlio è vittima di bullismo a scuola. Cosa faccio?", "Lo ascolti e gli dica che non è colpa sua. Ne parli poi con l'insegnante o, al liceo, con il SePAS, gli psicologi della scuola. Anche il CePAS riceve le famiglie, gratis e in modo riservato. I bambini possono chiamare il 116 111 senza dire il nome. In caso di pericolo immediato, chiami la polizia."]]
  },
  impots_classes: {
    fichier: "classi-di-imposta", titre: "Classi d'imposta", seo: "Classi d'imposta in Lussemburgo: 1, 1a e 2, coppie e secondo stipendio", theme: "Soldi e tasse",
    resume: "Le classi sono solo tre: 1, 1a e 2. A parità di reddito, la differenza tra classe 1 e classe 2 supera spesso mille euro al mese.",
    corps: [
      "Ci sono tre classi d'imposta, e solo tre: non esiste una classe 1b, né sottoclassi come 1a/1 o 2/2, sparite nel 2008. La Sua classe pesa sullo stipendio netto più di molte trattative con il datore di lavoro.",
      "La classe 2 vale per i coniugi e i partner tassati insieme: il reddito si divide per due (splitting), e l'imposta scende molto. Vale anche per tre anni dopo la morte del coniuge, un divorzio o una separazione.",
      "La classe 1a riunisce tre situazioni, per chi non è in classe 2: le persone vedove, chi ha una riduzione d'imposta per figli, e chi ha compiuto sessantaquattro anni all'inizio dell'anno fiscale. L'imposta sta in mezzo alle altre due, e il vantaggio si riduce quando il reddito sale. Attenzione al secondo caso: non riguarda solo i genitori soli, ma chiunque abbia la riduzione per un figlio che vive in casa.",
      "La classe 1 è per tutti gli altri: la maggior parte dei single senza figli, e anche una coppia in cui uno dei due vive ancora all'estero.",
      { h: "Quando lavorano tutti e due" },
      "È il caso più frequente e il meno capito. Una coppia tassata insieme riceve una sola scheda d'imposta principale (fiche de retenue), di solito per lo stipendio più alto e più stabile. Il secondo stipendio ha una scheda aggiuntiva con un'aliquota fissa: 15% in classe 2, 21% in classe 1a, 33% in classe 1.",
      "Il punto essenziale: questa aliquota dipende solo dalla classe, mai dal reddito reale della coppia. Il Suo datore di lavoro non conosce quindi lo stipendio del coniuge e non può ricavarlo dall'aliquota. Applica solo ciò che l'amministrazione gli trasmette, ormai per via elettronica.",
      "La conseguenza: questa aliquota fissa trattiene spesso troppo poco, a volte per diverse migliaia di euro all'anno. La differenza emerge con la dichiarazione comune, che ricalcola l'imposta sul reddito totale.",
      { h: "Non lasciare tutto al conguaglio" },
      "Se Le trattengono troppo, può chiedere un'aliquota più bassa, per iscritto, con le buste paga degli ultimi tre mesi di entrambi. Se trattengono troppo poco, sulla scheda aggiuntiva non si può scrivere un'aliquota più alta: l'amministrazione chiede allora anticipi ogni tre mesi.",
      "In altre parole, il primo anno la differenza si paga di solito in una volta, poi si distribuisce con gli anticipi. Metta da parte dei soldi: è la brutta sorpresa più comune delle coppie con due stipendi.",
      { h: "Se il coniuge vive all'estero" },
      "Una coppia in cui uno dei due vive ancora all'estero è automaticamente in classe 1, molto meno favorevole. Si può chiedere insieme la tassazione comune, se chi abita qui guadagna in Lussemburgo almeno il 90% dei redditi da lavoro della coppia nell'anno. Faccia i conti prima: può valere diverse migliaia di euro all'anno, in un senso o nell'altro.",
      { h: "Due cose che sorprendono" },
      "All'imposta si aggiunge un contributo al fondo per l'occupazione del 7%, che sale al 9% oltre 150.000 euro di reddito imponibile nelle classi 1 e 1a, o 300.000 euro in classe 2. Inoltre, i redditi esteri esenti in Lussemburgo contano comunque per calcolare l'aliquota sui redditi lussemburghesi. È spesso il motivo della differenza tra la simulazione e la prima dichiarazione.",
      "Verifichi infine che la Sua scheda d'imposta esista davvero. È emessa d'ufficio, in circa trenta giorni lavorativi, e trasmessa al datore di lavoro per via elettronica: se non arriva niente, contatti l'ufficio RTS. Senza scheda, il datore di lavoro trattiene l'imposta secondo la classe 1, mai sotto il 33%, e il conguaglio arriva più tardi.",
      { h: "Le tabelle del 2027, poi una classe unica nel 2028" },
      "Fino al 31 dicembre 2026 valgono le tabelle in vigore dal 2025. Dal 1º gennaio 2027 la legge di bilancio del 18 dicembre 2026 alza gli scaglioni di circa il 2,5%, senza cambiare le aliquote: in classe 1 la parte non tassata passa da 13.230 a 13.565 euro all'anno. A parità di stipendio, l'imposta scende quindi un po'. Il simulatore di questo sito conosce entrambe le tabelle.",
      "Le tre classi restano per tutto il 2027. Una legge del 18 novembre 2026 le sostituisce con una classe unica dal 1º gennaio 2028. Le coppie sposate prima di quella data potranno tenere la tariffa della classe 2 per venticinque anni, o scegliere la tassazione individuale, in modo definitivo."],
    aRetenir: ["Con un reddito alto, la classe 2 cambia tutto.", "Nessuna scheda d'imposta dopo trenta giorni lavorativi: contattare l'ufficio RTS.", "I redditi esteri esenti influiscono comunque sull'aliquota."],
    faq: [
      ["C'est quoi la fiche de retenue d'impôt ?", "Che cos'è la scheda d'imposta (fiche de retenue)?", "Indica al datore di lavoro la Sua classe e l'aliquota da trattenere sullo stipendio. Parte da sola quando inizia un lavoro e arriva in circa trenta giorni lavorativi, per posta o su MyGuichet. Non ha ricevuto niente? Contatti l'ufficio RTS competente per il Suo comune e avvisi il datore di lavoro."],
      ["Quelle classe d'impôt pour un parent seul ?", "Quale classe per un genitore solo?", "La classe 1a, se il figlio vive con Lei. Su richiesta può aggiungersi un credito d'imposta per genitori soli. Un frontaliero deve prima chiedere l'assimilazione ai residenti."],
      ["Pourquoi la déclaration se solde-t-elle souvent par un montant à payer ?", "Perché dopo la dichiarazione spesso c'è da pagare?", "Perché l'aliquota fissa sul secondo stipendio trattiene spesso troppo poco. La dichiarazione comune ricalcola l'imposta sul reddito totale. Negli anni seguenti l'amministrazione distribuisce la differenza con anticipi ogni tre mesi."],
      ["Un divorce ou un décès fait-il changer de classe d'impôt immédiatement ?", "Un divorzio o un decesso cambia subito la classe?", "No. Per tre anni le persone divorziate, separate o vedove restano in classe 2. Poi passano in classe 1 o 1a, secondo la situazione."]]
  },
  nationalite: {
    fichier: "cittadinanza-lussemburghese", titre: "Cittadinanza lussemburghese", seo: "Cittadinanza lussemburghese: condizioni, esame di lingua, doppia cittadinanza", theme: "Ambientarsi",
    resume: "Si possono avere due cittadinanze, ma bisogna abitare qui da diversi anni e superare un esame di lingua.",
    corps: [
      "Il Lussemburgo ammette la doppia cittadinanza: per diventare lussemburghese non deve rinunciare alla cittadinanza d'origine. È una differenza importante rispetto ad altri Paesi, e spiega l'interesse di molte persone che abitano qui da tempo.",
      "La strada principale è la naturalizzazione. Bisogna essere maggiorenni e abitare legalmente in Lussemburgo da almeno cinque anni, l'ultimo senza interruzioni. Bisogna anche superare l'esame di lussemburghese e aver seguito il corso « Vivre ensemble au Grand-Duché de Luxembourg », o superato l'esame su questo corso. La domanda si presenta di persona al comune di residenza, e la procedura è gratuita. Esistono altre strade secondo la famiglia, per esempio per i bambini nati in Lussemburgo o per chi ha un antenato lussemburghese.",
      "Chi è stato condannato a una pena detentiva di una certa durata può vedersi rifiutare la cittadinanza. Verifichi le condizioni sulla pagina ufficiale prima di raccogliere i documenti, e cominci presto con la lingua: è la parte più lunga da preparare."],
    aRetenir: ["Doppia cittadinanza ammessa.", "Esame di lussemburghese e corso « Vivre ensemble ».", "Cinque anni di residenza legale, l'ultimo senza interruzioni."],
    faq: [
      ["L'examen de luxembourgeois pour la nationalité, quel niveau et quel prix ?", "Che livello e che prezzo ha l'esame di lussemburghese?", "L'iscrizione costa 75 euro, che possono essere rimborsati a certe condizioni. Serve il livello A2 per parlare e B1 per capire. Bisogna avere la metà dei punti nella parte orale, o in media nelle due prove. Si iscriva sul sito dell'istituto di lingue (INLL) e segua anche il corso « Vivre ensemble », che è gratuito."],
      ["Peut-on devenir luxembourgeois sans réussir l'examen de langue ?", "Si può diventare lussemburghesi senza superare l'esame di lingua?", "Sì, in certi casi: dopo 20 anni di residenza basta un corso di lussemburghese di 24 ore. Altri casi: sette anni di scuola in Lussemburgo, o un genitore o un nonno lussemburghese. Chi è sposato con una persona lussemburghese deve fare l'esame, ma senza una durata minima di residenza se abita qui. La domanda si fa al comune."],
      ["Mon enfant est né au Luxembourg, est-il luxembourgeois ?", "Mio figlio è nato in Lussemburgo. È lussemburghese?", "Sì, dalla nascita, se uno dei genitori è lussemburghese o è nato qui a sua volta. Altrimenti lo diventa da solo a 18 anni, a due condizioni: aver abitato qui legalmente negli ultimi 5 anni, e avere un genitore che alla nascita abitava qui legalmente da almeno 12 mesi."]]
  },
  probleme_travail: {
    fichier: "problema-sul-lavoro", titre: "Un problema sul lavoro", seo: "Problemi sul lavoro in Lussemburgo: mobbing, gravidanza, infortunio, domenica", theme: "In caso di difficoltà",
    resume: "Mobbing, gravidanza, infortunio, lavoro di domenica, busta paga mancante: i Suoi diritti e con chi parlare.",
    corps: [
      "Tenga traccia scritta di tutto, con le date. Si rivolga prima alla delegazione del personale, poi all'Ispettorato del lavoro, l'ITM.",
      { h: "Mobbing" },
      "È un comportamento che si ripete e che ferisce la Sua dignità o la Sua salute. Avvisi il datore di lavoro per iscritto: deve farlo cessare subito, senza che le misure La penalizzino. Se non fa niente, Lei o la delegazione del personale potete rivolgervi all'ITM.",
      "Un licenziamento per ritorsione è nullo. Ha 15 giorni per chiedere al presidente del tribunale del lavoro di dichiararlo.",
      { h: "Incinta" },
      "Il datore di lavoro non può licenziarLa da quando un medico accerta la gravidanza e fino a dodici settimane dopo il parto. Se la lettera arriva prima di questo accertamento, ha otto giorni per mandare un certificato per raccomandata. Poi 15 giorni per chiedere al tribunale del lavoro di annullare il licenziamento.",
      { h: "Infortunio sul lavoro o nel tragitto" },
      "Avvisi subito il datore di lavoro. È lui che dichiara l'infortunio all'assicurazione infortuni, l'Association d'assurance accident. Se non lo fa, può rivolgersi direttamente a essa, entro un anno. Il tragitto normale tra casa e lavoro è coperto, compresa la deviazione per accompagnare un figlio o per un passaggio condiviso regolare. Vale anche per un frontaliero assicurato in Lussemburgo.",
      { h: "Lavoro di domenica" },
      "Ogni ora di domenica è pagata il 70% in più. Si aggiunge un riposo: una giornata intera se ha lavorato più di quattro ore, mezza giornata altrimenti. Eccezione: negli alberghi, ristoranti e bar, e in agricoltura, la legge sostituisce la maggiorazione con due giorni di ferie in più, a partire da venti domeniche lavorate nell'anno. Il Suo contratto collettivo può essere migliore.",
      { h: "Niente busta paga" },
      "Il datore di lavoro deve dare ogni mese un conteggio esatto e dettagliato: ore, tariffe e importi. Alla fine del contratto ha cinque giorni per consegnare l'ultimo e pagare quanto resta."],
    aRetenir: ["Incinta e licenziata: 8 giorni per mandare il certificato, 15 giorni per andare in tribunale.", "Infortunio, anche nel tragitto: avvisare subito il datore di lavoro.", "Domenica: il 70% in più e un riposo, tranne in alberghi, ristorazione e agricoltura."],
    faq: [
      ["Je subis un harcèlement au travail, que faire ?", "Subisco mobbing sul lavoro. Cosa faccio?", "Annoti i fatti e le date, e avvisi il datore di lavoro per iscritto: deve farlo cessare immediatamente. Ne parli con la delegazione del personale. Se niente cambia, si rivolga all'Ispettorato del lavoro (ITM)."],
      ["Suis-je protégée contre le licenciement si je suis enceinte ?", "Sono incinta. Possono licenziarmi?", "No, da quando un medico accerta la gravidanza e fino a dodici settimane dopo il parto. Se la lettera è arrivata prima, mandi un certificato per raccomandata entro otto giorni. Ha poi 15 giorni per chiedere al tribunale del lavoro di annullare il licenziamento."],
      ["Que faire après un accident du travail ou de trajet ?", "Cosa fare dopo un infortunio sul lavoro o nel tragitto?", "Avvisi subito il datore di lavoro: è lui che dichiara l'infortunio all'assicurazione. Se non lo fa, può farlo Lei entro un anno. Il tragitto normale tra casa e lavoro è coperto, anche per un frontaliero."]]
  },
  maladie: {
    fichier: "malattia", titre: "Assenza per malattia", seo: "Malattia in Lussemburgo: certificato, termini, stipendio e uscite", theme: "Lavoro",
    resume: "Avvisi il datore di lavoro il primo giorno e consegni il certificato entro il terzo. Lo stipendio continua, poi paga la CNS.",
    corps: [
      "Quando ci si ammala valgono due regole semplici, e non rispettarle costa caro. La prima: avvisi il datore di lavoro il giorno stesso, per telefono, e-mail o tramite una persona vicina. La seconda: il certificato medico deve arrivargli al più tardi il terzo giorno di assenza. Le rispetti entrambe: è ciò che La protegge senza interruzioni dal licenziamento.",
      { h: "Il certificato e i termini" },
      "Per uno o due giorni la legge chiede solo l'avviso del primo giorno: il certificato è obbligatorio dal terzo giorno, a meno che il datore di lavoro lo chieda già dal primo. Da tre giorni in poi, il certificato va mandato anche alla cassa malattia, la Caisse nationale de santé (CNS), entro la fine del terzo giorno lavorativo di assenza; fa fede il timbro postale. Se l'assenza comincia di lunedì, lo spedisca entro mercoledì.",
      "Il certificato ha più parti: una per la cassa, una per il datore di lavoro. Le mandi senza aspettare la fine dell'assenza, e faccia lo stesso a ogni prolungamento. In caso di ricovero urgente ha otto giorni per consegnarlo al datore di lavoro. Vada dal medico in tempo: se la data è retroattiva di più di due giorni, la cassa conta solo dal giorno del certificato. Un invio in ritardo porta a un richiamo, e a una multa fino a 750 euro se si ripete.",
      { h: "Chi paga, e fino a quando" },
      "All'inizio il datore di lavoro continua a versare lo stipendio intero, fino alla fine del mese in cui cade il 77º giorno di malattia, contato su un periodo di diciotto mesi. Contano tutti i giorni di calendario, anche fine settimana e festivi, e le assenze si sommano: tante brevi pesano come una lunga.",
      "Poi paga la CNS, direttamente a Lei. L'indennità non può essere inferiore al salario sociale minimo né superare cinque volte quel salario. Al cambio, i soldi possono arrivare con qualche settimana di ritardo, finché la cassa riceve i dati dello stipendio.",
      "Il diritto è limitato a 78 settimane su un periodo di 104 settimane. Quando finisce, il contratto termina automaticamente, senza licenziamento né preavviso. Se la malattia si prolunga, non aspetti quella data: veda con il medico e la cassa altre soluzioni, come un rientro graduale, una ricollocazione o una pensione d'invalidità.",
      { h: "La protezione dal licenziamento" },
      "Se ha avvisato il primo giorno e consegnato il certificato entro il terzo, il datore di lavoro non può licenziarLa durante la malattia, per 26 settimane al massimo dal primo giorno. Un licenziamento in questo periodo è abusivo. Basta una delle due cose per avere la protezione, con un limite: se il certificato non arriva entro tre giorni, la protezione finisce dopo quei tre giorni. E dimenticarne una può essere considerato una negligenza, a volte fino a giustificare un licenziamento con preavviso. Dopo 26 settimane senza interruzione, il datore di lavoro può di nuovo licenziare.",
      { h: "Uscite e controlli" },
      "Le regole sono severe e valgono anche con un certificato fatto all'estero. Nei primi cinque giorni non si può uscire, salvo i casi previsti per le cure e i pasti. Dal sesto giorno, e solo se il medico l'ha scritto sul certificato, può uscire tra le 10 e le 12 e tra le 14 e le 18.",
      "La CNS può controllarLa a casa dal primo giorno, tra le 8 e le 21. Se sta a un altro indirizzo, lo dichiari. Per andare all'estero serve un'autorizzazione della cassa, data solo in certi casi. La CNS la vuole almeno una settimana prima della partenza, Guichet.lu scrive tre settimane: calcoli tre settimane. Andare a riposare in famiglia senza autorizzazione può far perdere l'indennità: è un errore frequente."],
    aRetenir: ["Figlio malato: 12 giorni per bambino sotto i 4 anni, 18 giorni dai 4 ai 12 anni, con certificato medico.", "Avvisare il datore di lavoro il primo giorno, certificato entro il terzo.", "Stipendio fino alla fine del mese del 77º giorno, poi paga la CNS.", "Nessuna uscita nei primi cinque giorni, e niente estero senza accordo della CNS."],
    faq: [
      ["Mon enfant est malade, puis-je rester à la maison ?", "Mio figlio è malato. Posso restare a casa?", "Sì, con un certificato medico, se nessun altro può occuparsene. Ogni genitore ha 12 giorni per bambino sotto i 4 anni, poi 18 giorni dai 4 ai 12 anni. Dai 13 ai 17 anni sono 5 giorni, solo se il bambino è ricoverato. I due genitori non possono prenderli insieme."],
      ["Peut-on être licencié pendant un arrêt maladie ?", "Possono licenziarmi durante la malattia?", "No, per 26 settimane dall'inizio, se il datore di lavoro è stato avvisato il primo giorno o ha ricevuto il certificato entro il terzo. Faccia entrambe le cose: senza certificato entro tre giorni, la protezione finisce dopo quei tre giorni."],
      ["Ai-je le droit de sortir ou de partir à l'étranger pendant un arrêt maladie ?", "Posso uscire o andare in Italia durante la malattia?", "All'estero solo con l'autorizzazione della CNS. La chieda tre settimane prima: la CNS scrive almeno una settimana, Guichet.lu tre. In Lussemburgo non può uscire nei primi cinque giorni. Poi, se il medico l'ha autorizzato sul certificato, dalle 10 alle 12 e dalle 14 alle 18."],
      ["Je suis épuisé par mon travail, je pense au burn-out : que faire ?", "Sono esaurito dal lavoro, penso al burnout. Cosa faccio?", "Ne parli prima con il medico: solo lui può valutare e decidere un'assenza. Avvisi il datore di lavoro il giorno stesso, poi mandi il certificato alla CNS e al datore di lavoro entro il terzo giorno. La pagina dell'Ispettorato del lavoro descrive i segnali e dice con chi parlare, in francese."]]
  },
  frontalier: {
    fichier: "frontaliero", titre: "Abitare in Francia, in Belgio o in Germania", seo: "Frontaliero in Lussemburgo: tasse, telelavoro, salute, assegni", theme: "Ambientarsi",
    resume: "Quasi un lavoratore su due abita oltre confine. Lo stipendio è tassato in Lussemburgo, ma telelavoro, cure e scuola seguono il Paese in cui si abita.",
    corps: [
      "Lavorare in Lussemburgo non obbliga ad abitarci, e quasi un lavoratore su due sceglie così: più di duecentomila persone passano il confine ogni mattina, soprattutto dalla Francia, poi dal Belgio e dalla Germania. L'affitto è il primo motivo, e la differenza è reale. Ma passare il confine sposta anche una parte della Sua vita amministrativa.",
      { h: "Lo stipendio è tassato in Lussemburgo" },
      "Gli accordi fiscali con Francia, Belgio e Germania dicono tutti la stessa cosa: uno stipendio si tassa dove si lavora. Il frontaliero paga quindi le imposte in Lussemburgo sullo stipendio lussemburghese, con la stessa trattenuta di un residente.",
      "Il Paese in cui abita non tassa questo stipendio una seconda volta, ma ne tiene conto per calcolare l'aliquota sugli altri redditi, come un affitto che incassa o lo stipendio del coniuge. Deve quindi dichiararlo anche lì, pur senza pagarci le imposte. Molti lo scoprono l'anno dopo.",
      { h: "Sposato: classe 1, a meno che chieda altro" },
      "Una coppia sposata che abita fuori dal Lussemburgo finisce automaticamente in classe 1. Per la classe 2 bisogna chiedere l'assimilazione fiscale ai residenti, con la dichiarazione dei redditi, modello 100, firmata da entrambi, o su MyGuichet. Anche il credito d'imposta per genitori soli si ottiene solo con questa assimilazione.",
      "È possibile se uno dei due coniugi rispetta una condizione: almeno il 90% dei suoi redditi mondiali è tassabile in Lussemburgo, o i suoi redditi netti non tassati qui restano sotto 13.000 euro. Per chi abita in Belgio basta anche che più del 50% dei redditi professionali della coppia sia tassabile in Lussemburgo. In cambio, i redditi esteri entrano nel calcolo dell'aliquota: non sono tassati qui, ma possono alzarla.",
      { h: "Il telelavoro ha due limiti diversi" },
      "È il punto che sorprende di più: due regole diverse valgono insieme per la stessa giornata passata a casa.",
      "Il primo limite è fiscale: 34 giorni all'anno, uguale per Francia, Belgio e Germania. Fino a lì il Lussemburgo tassa tutto lo stipendio. Oltre, non tassa più la parte guadagnata fuori. Non conta solo il telelavoro: anche un viaggio di lavoro o un corso fuori dal Lussemburgo contano, e una giornata incompleta vale un giorno. È la regola del settore privato; la funzione pubblica ha la sua.",
      "Il secondo limite è sociale. Decide in quale Paese versa i contributi, e si misura in parte del tempo di lavoro, non in giorni. Un accordo europeo permette di restare assicurati in Lussemburgo lavorando da casa, se si resta sotto questa parte e si fa la domanda. Se la supera, tutto passa al Paese in cui abita: cassa malattia, assegni e pensione insieme.",
      "I due limiti sono indipendenti: si può rispettarne uno e superare l'altro. Il limite sociale si verifica presso il Centre commun de la sécurité sociale (CCSS): questa guida non lo riporta.",
      { h: "Salute, assegni, scuola" },
      "Lei versa i contributi in Lussemburgo ed è iscritto alla Caisse nationale de santé (CNS). Per curarsi vicino a casa, chieda alla CNS il documento S1, o il modulo BL1 se abita in Belgio, che La iscrive alla cassa del Suo Paese di residenza. È così coperto dai due lati del confine.",
      "Gli assegni familiari sono pagati dalla Caisse pour l'avenir des enfants, perché lavora in Lussemburgo. Se anche il Paese in cui abita paga per lo stesso bambino, i due non si sommano liberamente: le regole europee dicono chi paga per primo, e l'altro Paese completa la differenza se è più generoso.",
      "La scuola è quella del Paese in cui abita, con il suo calendario, le sue lingue e le sue vacanze. Una famiglia confronta quindi due scuole, e non solo due affitti. Spesso è questo a decidere.",
      { h: "Cosa cambia nel bilancio" },
      "Secondo gli indici di Eurostat, alimentari, abbigliamento e telecomunicazioni costano meno nei Paesi vicini, mentre energia, carburanti e tabacco costano meno in Lussemburgo.",
      "Il tragitto si misura in tempo, non in chilometri. Le strade verso la capitale sono piene al mattino, e un paese a quaranta chilometri con un treno diretto può essere più vicino, in tempo, di uno a venti chilometri in autostrada."],
    aRetenir: ["Lo stipendio è tassato in Lussemburgo, ma si dichiara anche nel Paese in cui abita.", "Sposato e non residente: classe 1 automatica, classe 2 solo su domanda.", "Due limiti per il telelavoro: uno fiscale di 34 giorni all'anno, uno sociale in parte del tempo.", "Il documento S1, o BL1 per il Belgio, apre le cure nel Paese in cui abita.", "La scuola segue il Paese in cui abita, gli assegni si coordinano tra i due."],
    faq: [
      ["Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?", "Meglio abitare in Lussemburgo o oltre confine?", "Oltre confine l'affitto è più basso, e lo stipendio resta tassato in Lussemburgo. In cambio ha il tragitto, due amministrazioni, i limiti del telelavoro, e la disoccupazione la paga il Suo Paese di residenza. Una coppia sposata è anche in classe 1, salvo domanda. Confronti con un affitto e un tempo di viaggio reali."],
      ["Je suis frontalier, puis-je voir un médecin dans mon pays ?", "Sono frontaliero. Posso andare dal medico dove abito?", "Sì. Chieda alla CNS il documento S1, o il modulo BL1 se abita in Belgio. La iscrive alla cassa del Paese in cui abita: è coperto dai due lati del confine."],
      ["J'habite en France : dois-je déclarer mon compte luxembourgeois ?", "Abito in Francia. Devo dichiarare il conto lussemburghese?", "Sì, ogni anno, insieme ai redditi. Serve una dichiarazione per ogni conto aperto, usato o chiuso all'estero: è il modulo 3916. Si dichiara anche un'assicurazione sulla vita lussemburghese."]]
  },
  assurance_sante: {
    fichier: "assicurazione-sanitaria", titre: "Quanto costa curarsi, e l'assicurazione complementare", seo: "Salute in Lussemburgo: rimborsi, dentista, occhiali, assicurazione complementare", theme: "Salute",
    resume: "La complementare è facoltativa, ma copre proprio ciò che la cassa non paga: camera singola, dentista e occhiali.",
    corps: [
      "L'assicurazione malattia obbligatoria copre l'essenziale, ma lascia una parte a carico in tre casi: la camera singola in ospedale, le cure dentistiche costose e gli occhiali. È ciò che copre un'assicurazione complementare privata, proposta dagli assicuratori e dalle mutue.",
      "Non è obbligatoria, e dipende dalla Sua situazione. Una persona giovane senza problemi ai denti può farne a meno per anni. Una famiglia con figli che hanno bisogno dell'apparecchio, o chi tiene alla camera singola, la ammortizza in fretta.",
      { h: "Il periodo di attesa, la prima cosa da verificare" },
      "Quasi tutti i contratti hanno un periodo di attesa (délai de carence) in cui certe garanzie non valgono ancora: spesso diversi mesi per il dentista, a volte di più per gli apparecchi. Firmi all'arrivo, prima di averne bisogno. Alcuni contratti chiedono anche un questionario medico o escludono le malattie precedenti: legga questa parte prima di firmare.",
      { h: "Confrontare i tetti, non il prezzo" },
      "Due contratti con lo stesso prezzo possono rimborsare l'uno il doppio dell'altro. Guardi il tetto annuale per tipo di cura, soprattutto dentista e occhiali, quanto paga della camera singola e per quanto tempo, e se c'è un tetto totale.",
      "Verifichi anche se copre le cure all'estero. È importante per una famiglia appena arrivata, che nei primi anni va spesso ancora dal medico nel proprio Paese.",
      { h: "Una particolarità" },
      "A differenza delle assicurazioni per la casa o l'auto, per la complementare sanitaria non esiste la scheda europea standard di due pagine che aiuta a confrontare. Bisogna leggere le condizioni generali e la tabella delle garanzie."],
    aRetenir: ["Firmare all'arrivo, per via dei periodi di attesa.", "Confrontare i tetti per tipo di cura, non il prezzo.", "Verificare la copertura delle cure all'estero."],
    faq: [
      ["Combien est remboursé un rendez-vous chez le médecin ?", "Quanto viene rimborsata una visita medica?", "L'88% della tariffa ufficiale per un adulto, il 100% sotto i 18 anni, l'80% se il medico viene a casa. Di solito si paga tutto e poi la CNS rimborsa. Se il medico propone il pagamento immediato diretto, paga solo la Sua parte."],
      ["Les soins chez le dentiste sont-ils remboursés ?", "Il dentista è rimborsato?", "Sì: l'88% della tariffa ufficiale per un adulto, il 100% sotto i 18 anni. La pulizia è rimborsata due volte all'anno. Protesi e apparecchi seguono altre regole, con un preventivo: chieda prima di cominciare."],
      ["Mon conjoint ne travaille pas, a-t-il l'assurance maladie avec moi ?", "Il mio coniuge non lavora. È assicurato con me?", "Sì, senza pagare di più, se siete sposati o partner registrati e se non ha una sua assicurazione. Ma non è automatico: lo chieda alla CNS, al (+352) 2757-1 o con il modulo di contatto. Se è frontaliero, decidono le regole del Paese in cui abita."],
      ["Je n'ai pas de travail, comment avoir une assurance maladie ?", "Non ho un lavoro. Come mi assicuro?", "Veda prima se il coniuge può assicurarLa gratis. Altrimenti chieda l'assicurazione volontaria al CCSS: costa 155,19 € al mese. Se ha appena perso l'assicurazione, faccia la domanda entro 3 mesi. Se non è mai stato assicurato qui, le cure dei primi 3 mesi non sono rimborsate."],
      ["Combien coûte un séjour à l'hôpital ?", "Quanto costa un ricovero?", "In camera normale paga 26,79 € al giorno, per 30 giorni all'anno al massimo. È gratis sotto i 18 anni, e per i primi 12 giorni di un parto. In camera singola il supplemento è a Suo carico, e i medici possono chiedere il 66% in più."],
      ["Suis-je couvert si je tombe malade en vacances à l'étranger ?", "Sono coperto se mi ammalo in vacanza in Italia?", "Sì nell'Unione europea, in Norvegia, Islanda, Liechtenstein e Svizzera, e anche in Macedonia, Montenegro, Serbia e Regno Unito, con la tessera europea di assicurazione malattia. Controlli la data prima di partire e la ordini almeno tre settimane prima. Per gli altri Paesi, veda prima cosa paga la CNS."]]
  },
  banque: {
    fichier: "banca", titre: "Banca e pagamenti", seo: "Aprire un conto in Lussemburgo: documenti, cauzione e LuxTrust", theme: "Soldi e tasse",
    resume: "Un conto lussemburghese non è obbligatorio, ma aiuta per la cauzione della casa e per l'identità digitale.",
    corps: [
      "Per legge basta un IBAN europeo per ricevere lo stipendio e pagare l'affitto: è vietato rifiutare un conto di un altro Paese dell'area SEPA. In pratica, due motivi spingono comunque ad aprire un conto lussemburghese. Il primo è la cauzione della casa, che le banche straniere di solito non garantiscono. Il secondo è LuxTrust, la chiave digitale per i servizi dello Stato, spesso gratuita per i clienti di una banca locale e a pagamento se chiesta direttamente.",
      "Per aprire il conto servono un documento d'identità, una prova dell'indirizzo e, quasi sempre, il contratto di lavoro. Le banche principali sono Spuerkeess, la banca dello Stato, BIL, BGL BNP Paribas, ING e Banque Raiffeisen.",
      "Confronti i prezzi prima di scegliere, perché cambiano molto da una banca all'altra. Guardi il costo del conto, delle carte e dei bonifici, e se diventa più conveniente accreditando lo stipendio."],
    aRetenir: ["Un IBAN SEPA straniero non può essere rifiutato per lo stipendio.", "In pratica il conto locale serve per la cauzione della casa.", "Aprire il conto prima di firmare un contratto d'affitto."],
    faq: [
      ["Je me suis fait arnaquer sur internet, que faire ?", "Mi hanno truffato su internet. Cosa faccio?", "Presto, blocchi la carta: 49 10 10, poi chiami la banca. Cambi le password. Se qualcuno ha avuto accesso al Suo computer, stacchi internet ed elimini il programma che Le ha fatto installare. Conservi i messaggi, i numeri e l'indirizzo del sito, e sporga denuncia alla polizia, anche per una piccola somma."],
      ["J'ai signé un crédit à la consommation, puis-je changer d'avis ?", "Ho firmato un credito al consumo. Posso ripensarci?", "Sì, per 14 giorni, senza dare motivi. Scriva per raccomandata per avere una prova, e restituisca i soldi ricevuti. Dopo questo termine può sempre rimborsare prima, in tutto o in parte. Prima di firmare, confronti il tasso annuo tutto compreso di più banche."]]
  },
  transport: {
    fichier: "trasporti-gratuiti", titre: "Trasporti pubblici gratuiti", seo: "Trasporti gratuiti in Lussemburgo: cosa si paga e cosa no", theme: "Spostarsi",
    resume: "Gratuiti in tutto il Paese da marzo 2020, ma non tutti i comuni sono ben collegati.",
    corps: [
      "Dal 1º marzo 2020 autobus, tram e treni in seconda classe sono gratuiti per tutti, in tutto il Paese, senza biglietto. Vale anche per i frontalieri, ma solo sulla parte lussemburghese del tragitto. Due cose restano a pagamento: la prima classe dei treni e il tragitto oltre confine.",
      "La prima classe costa 3 euro per due ore, 6 euro al giorno, 60 euro al mese o 500 euro all'anno. Sugli autobus transfrontalieri RegioZone, conti 3 euro per due ore, 5 euro al giorno, 40 euro al mese o 360 euro all'anno. Il biglietto si compra prima di salire, nell'app CFL go o alle macchinette delle CFL. In treno, la seconda classe resta gratuita fino ad Athus, Audun-le-Tiche e Volmerange-les-Mines.",
      "Per una famiglia il risparmio è notevole, e può far rinunciare a una seconda auto. Ma servono i collegamenti: la rete è fitta intorno alla capitale e lungo le linee ferroviarie, molto meno in campagna, dove l'auto è spesso indispensabile.",
      "Prima di scegliere un comune, guardi gli orari della fermata più vicina alle ore che Le servono, e non solo se c'è una linea. I parcheggi all'ingresso della città (P+R), gratuiti nelle prime 24 ore al Bouillon e a Kockelscheuer, permettono di combinare auto e mezzi pubblici."],
    aRetenir: ["Gratuito in tutto il Paese in seconda classe, senza biglietto.", "A pagamento: la prima classe e il tragitto oltre confine.", "Verificare i collegamenti reali prima di scegliere un comune.", "Può evitare l'acquisto di una seconda auto."],
    faq: [["Les transports publics sont-ils vraiment gratuits ?", "I trasporti pubblici sono davvero gratis?", "Sì, da marzo 2020, in tutto il Paese e per tutti, anche per i frontalieri sulla parte lussemburghese del tragitto. Restano a pagamento la prima classe dei treni e il tragitto oltre il confine."],
      ["Peut-on vivre au Luxembourg sans voiture ?", "Si può vivere in Lussemburgo senza auto?", "Sì, nella capitale, nei dintorni e lungo le linee ferroviarie. In campagna è più difficile. Prima di scegliere casa, guardi gli orari della fermata più vicina alle ore che Le servono."],
      ["Où garer ma voiture sans payer cher à Luxembourg-Ville ?", "Dove parcheggiare a poco prezzo a Lussemburgo città?", "Lasci l'auto in un P+R all'ingresso della città e prosegua in autobus o tram, che sono gratuiti. Al P+R Bouillon le prime 24 ore sono gratis, poi 10 € al giorno. In centro una giornata può costare fino a 28 €."]]
  },
  permis: {
    fichier: "patente", titre: "Patente di guida", seo: "Patente in Lussemburgo: riconoscimento, conversione, punti e multe", theme: "Spostarsi",
    resume: "Una patente europea vale finché è valida. Una patente di un altro Paese va convertita entro dodici mesi.",
    corps: [
      "Una patente rilasciata nello Spazio economico europeo, come quella italiana, è riconosciuta in Lussemburgo finché è valida. Registrarla è facoltativo, e anche cambiarla, salvo in tre casi: aggiunta di una categoria, restrizione scritta sulla patente, o restituzione dopo un divieto di guida o un ritiro. Le due cose sono possibili dopo 185 giorni di residenza.",
      "Una patente rilasciata fuori dallo Spazio economico europeo va invece convertita in patente lussemburghese (transcription). La domanda si fa dopo 185 giorni di residenza ed entro dodici mesi dall'arrivo. Passato questo termine, la patente straniera non vale più in Lussemburgo e bisogna superare un esame, teorico e pratico.",
      "Registrare la patente europea alla SNCA, il servizio della circolazione, ha un vantaggio: se la perde o gliela rubano, riceve presto un duplicato. Senza registrazione deve rivolgersi all'autorità che l'ha rilasciata, e possono volerci settimane.",
      "La domanda si fa per posta al servizio patenti, o di persona allo sportello di Guichet.lu, non per e-mail né su MyGuichet. Alleghi il modulo, una copia leggibile fronte e retro della patente e una copia di un documento valido: basta per la registrazione. Per il cambio e la conversione servono anche una foto e un casellario giudiziale lussemburghese (bulletin n° 4) di meno di tre mesi. Per la conversione aggiunga un certificato medico e il casellario del Paese d'origine, entrambi di meno di tre mesi, e la patente deve essere ancora valida. La registrazione è gratuita; cambio e conversione costano 30 euro."],
    aRetenir: ["Patente europea riconosciuta finché è valida, senza obbligo di registrazione.", "Registrazione gratuita, per posta o allo sportello.", "Patente di un Paese fuori dallo Spazio economico europeo: conversione obbligatoria entro dodici mesi."],
    faq: [
      ["Combien de points sur mon permis, et comment en récupérer ?", "Quanti punti ha la patente, e come si recuperano?", "Ha 12 punti. Senza nuove infrazioni per 3 anni li riavrà tutti. Può anche seguire un corso di un giorno a Colmar-Berg: restituisce 3 punti, una volta ogni 3 anni. Il saldo è su MyGuichet. A zero, non può guidare per 12 mesi."],
      ["Comment payer une amende de radar ?", "Come si paga una multa dell'autovelox?", "Online, con Payconiq, con bonifico o in un commissariato, entro 45 giorni. L'importo va da 49 a 145 euro. Entro questo termine può anche contestare, per esempio se guidava un altro. Senza risposta, una raccomandata Le dà altri 45 giorni."]]
  },
  probleme_logement: {
    fichier: "problema-con-la-casa", titre: "Un problema con la casa in affitto", seo: "Problemi con l'affitto in Lussemburgo: riparazioni, muffa, vendita, fine contratto", theme: "In caso di difficoltà",
    resume: "Riparazioni rifiutate, muffa, casa in vendita, fine del contratto, subaffitto: cosa dice la legge all'inquilino.",
    corps: [
      "È in affitto, e qualcosa non va più. La legge protegge abbastanza bene l'inquilino, a condizione di scrivere e di continuare a pagare l'affitto: non rispettare i propri obblighi può far finire il contratto.",
      { h: "Riparazioni, umidità, riscaldamento" },
      "Il proprietario deve consegnare la casa in buono stato e fare tutte le riparazioni necessarie durante il contratto. Solo la piccola manutenzione spetta a Lei. Risponde anche dei difetti che impediscono di usare la casa, pure se non li conosceva.",
      "Faccia delle foto, poi mandi una raccomandata con un termine preciso. Se non si muove niente, può decidere il giudice di pace del luogo della casa. Se dei lavori urgenti durano più di quaranta giorni, l'affitto si riduce in proporzione.",
      { h: "La casa viene venduta" },
      "La vendita non mette fine al contratto. Il nuovo proprietario può chiederLe di andare via solo se vuole abitarci, lui o un familiare. Deve scriverlo per raccomandata entro tre mesi dall'acquisto, con un termine di sei mesi. Può chiedere al giudice di pace di prolungarlo, con partenza al più tardi dodici mesi dopo la lettera.",
      { h: "Il contratto arriva alla fine" },
      "Non deve andare via. Il contratto continua da solo, senza limite di durata. Il proprietario può mettervi fine solo per abitarci lui o un parente stretto, se Lei non rispetta i Suoi obblighi, o per un altro motivo grave che deve provare.",
      { h: "Subaffittare, condividere" },
      "Subaffittare è permesso, a meno che il contratto lo vieti, cosa frequente: lo rilegga. Per una vera coabitazione servono l'accordo del proprietario e un patto scritto tra coinquilini. Tutti rispondono insieme dell'affitto. Chi se ne va dà tre mesi di preavviso e cerca un sostituto."],
    aRetenir: ["Scrivere per raccomandata, conservare le prove, continuare a pagare l'affitto.", "Vendita o fine del contratto: non deve andare via subito.", "Se tutto è bloccato: il giudice di pace del luogo della casa."],
    faq: [["Mon logement est vendu, dois-je partir ?", "La mia casa è stata venduta. Devo andarmene?", "No, la vendita non mette fine al contratto. Il nuovo proprietario può disdirlo solo per abitarci lui o un parente stretto. Deve scriverlo per raccomandata entro tre mesi dall'acquisto, con sei mesi di preavviso."],
      ["Le chauffage ou une fuite d'eau, qui paie la réparation ?", "Riscaldamento o perdita d'acqua: chi paga?", "Il proprietario, per il tetto, il riscaldamento, i sanitari, i tubi e tutto ciò che è consumato dal tempo. L'inquilino paga le piccole riparazioni e la manutenzione. Avvisi subito il proprietario per iscritto, con delle foto. Se ci sono danni, avvisi anche la Sua assicurazione."],
      ["Mon propriétaire peut-il entrer chez moi sans prévenir ?", "Il proprietario può entrare senza avvisare?", "No. Può tenere una copia delle chiavi, ma solo per un'urgenza, come un incendio o una grossa perdita. Per una visita o dei lavori prende appuntamento con Lei. Non può nemmeno tagliarLe l'acqua, la luce o il riscaldamento."],
      ["Mon voisin fait du bruit la nuit, que faire ?", "Il vicino fa rumore di notte. Cosa faccio?", "Prima gli parli, poi avvisi il proprietario o l'amministratore. Se continua, chiami la polizia durante il rumore: il disturbo notturno è punito con una multa. Annoti giorni e ore."],
      ["Puis-je tondre ma pelouse le dimanche ?", "Posso tagliare l'erba di domenica?", "Dipende dal comune: legga il suo regolamento di polizia. Nella città di Lussemburgo, le macchine rumorose sono permesse la domenica e nei giorni festivi dalle 10 alle 12 e dalle 14 alle 18. Negli altri giorni sono vietate dalle 21 alle 8."],
      ["Qui doit enlever la neige du trottoir ?", "Chi deve togliere la neve dal marciapiede?", "Nella città di Lussemburgo, chi occupa l'edificio, inquilini compresi. Liberi il marciapiede, o metta sale o sabbia. In un condominio sono tutti responsabili, salvo se avete scelto qualcuno. Se vive da solo e ha più di 65 anni, la Città può farlo per 50 euro a stagione. Altrove, chieda al comune."]]
  },
  violences: {
    fichier: "violenza", titre: "Violenza: trovare aiuto", seo: "Violenza domestica in Lussemburgo: numeri di aiuto, giorno e notte", theme: "In caso di difficoltà",
    resume: "Un numero di ascolto giorno e notte, un centro di accoglienza, e cosa può fare la polizia.",
    corps: [
      "In pericolo immediato, chiami la polizia: 113.",
      "Se qualcuno guarda il Suo telefono o il Suo computer, apra questa pagina in navigazione privata, o la cancelli poi dalla cronologia.",
      { h: "Parlare con qualcuno, giorno e notte" },
      "Il 20 60 10 60 è la linea nazionale per le vittime di ogni violenza. Risponde 24 ore su 24, 7 giorni su 7, alle vittime e a chi sta loro vicino.",
      { h: "Farsi accogliere" },
      "Il Centre national pour victimes de violences è aperto giorno e notte da maggio 2026, al 3A, Val Sainte-Croix a Lussemburgo. Accoglie tutti, qualunque siano l'età e il genere. Offre aiuto medico, psicologico e giuridico, e la polizia se la chiede. Ogni settimana ci sono consulenze legali gratuite.",
      { h: "Lasciare o tenere la casa" },
      "Con l'accordo del procuratore, la polizia può allontanare da casa chi è violento. In caso di divorzio, il tribunale può anche decidere in qualsiasi momento chi tiene la casa e dove vivono i figli.",
      "Se non può pagare un avvocato, può pagarlo l'assistenza giudiziaria. Quando la causa è contro il coniuge, i suoi redditi non contano."],
    aRetenir: ["Pericolo immediato: 113.", "Ascolto giorno e notte: 20 60 10 60.", "Accoglienza giorno e notte: Centre national pour victimes de violences, a Lussemburgo."],
    faq: [
      ["Je subis des violences à la maison, qui appeler ?", "Subisco violenza in casa. Chi chiamo?", "In pericolo, la polizia: 113. Per parlare ed essere orientati, il 20 60 10 60 risponde giorno e notte alle vittime e a chi sta loro vicino. Anche il Centre national pour victimes de violences, a Lussemburgo, accoglie giorno e notte."]]
  },
  conges: {
    fichier: "ferie-e-festivi", titre: "Ferie e giorni festivi", seo: "Ferie e festivi in Lussemburgo: 26 giorni, 11 festivi e come recuperarli", theme: "Lavoro",
    resume: "Ventisei giorni lavorativi di ferie e undici festivi, spesso di più con un contratto collettivo.",
    corps: [
      "La legge dà ventisei giorni lavorativi di ferie all'anno. Il diritto comincia dopo tre mesi senza interruzione presso lo stesso datore di lavoro, e matura un dodicesimo al mese. Una settimana di ferie conta al massimo cinque giorni lavorativi, anche se lavora più giorni. Si aggiungono undici festivi, che il datore di lavoro può in parte sostituire con feste locali o professionali, purché il totale resti uguale.",
      { h: "Un festivo cade di sabato o di domenica" },
      "Non si perde. Se cade di domenica, tutti ricevono un giorno di ferie al suo posto. Se cade in un giorno in cui il contratto non La fa lavorare, il sabato per molti, riceve anche Lei un giorno. Lo prende entro tre mesi. Se l'impresa non può fare altrimenti, ha tempo fino a fine anno, e fino a fine marzo per i festivi di novembre e dicembre. Per chi lavora dal lunedì al venerdì, il 2027 dà così cinque giorni da recuperare: 1º maggio e 25 dicembre (sabato), 9 maggio, 15 agosto e 26 dicembre (domenica).",
      "Se non lavora il mercoledì e il festivo cade di mercoledì, la regola è la stessa. Se quel giorno doveva lavorare quattro ore o meno, riceve mezza giornata oltre allo stipendio delle ore previste. Il contratto non può togliere questo diritto.",
      "Nei Paesi vicini è diverso. In Francia un festivo in un giorno non lavorato di solito si perde, salvo un contratto collettivo migliore. In Belgio è sostituito da un altro giorno.",
      { h: "Il Suo contratto collettivo" },
      "Queste cifre sono solo il minimo. I contratti collettivi, frequenti nella finanza e nei servizi, danno spesso diversi giorni in più. Prima di confrontare due offerte di lavoro, veda quale si applica: la differenza può arrivare a una settimana intera.",
      { h: "Prova e preavviso" },
      "Il periodo di prova deve essere scritto al più tardi quando si inizia. Alla fine del contratto, ricordi: le ferie spettano anche durante il preavviso, pure se è dispensato dal lavoro, e il datore di lavoro non può obbligarLa a usarle allora senza il Suo accordo. Legga bene la lettera: se La dispensa dal lavoro a condizione di prendere le ferie e Lei resta a casa, i giudici possono vederci un accordo tacito."],
    aRetenir: ["Ventisei giorni lavorativi e undici festivi come minimo.", "Un festivo di sabato o di domenica si recupera.", "Diritto dopo tre mesi presso lo stesso datore di lavoro.", "Verificare il contratto collettivo prima di confrontare due offerte."],
    faq: [
      ["Quels sont les jours fériés au Luxembourg ?", "Quali sono i giorni festivi in Lussemburgo?", "Sono undici. Nel 2027: 1º gennaio, 29 marzo (lunedì dell'Angelo), 1º maggio, 6 maggio (Ascensione), 9 maggio (Giornata dell'Europa), 17 maggio (lunedì di Pentecoste), 23 giugno (festa nazionale), 15 agosto, 1º novembre, 25 e 26 dicembre."],
      ["Mon employeur peut-il refuser mes dates de congé ?", "Il datore di lavoro può rifiutare le mie date di ferie?", "Sì, ma solo per un buon motivo: l'impresa ha bisogno di Lei in quel periodo, un collega ha chiesto le stesse date per un motivo giustificato, o ha avuto troppe assenze ingiustificate. La malattia non conta. Chieda per iscritto e presto. I giorni non presi per esigenze di servizio valgono fino al 31 marzo dell'anno dopo."],
      ["Combien de jours de congé pour un mariage ou un déménagement ?", "Quanti giorni per un matrimonio o un trasloco?", "Tre giorni per il Suo matrimonio, un giorno per la Sua unione registrata, un giorno per il matrimonio di un figlio. Due giorni per un trasloco, una volta ogni tre anni presso lo stesso datore di lavoro. Sono pagati e si aggiungono alle ferie."],
      ["Je travaille à temps partiel, combien de jours de congé ai-je ?", "Lavoro part-time. Quante ferie ho?", "Le ferie si contano in base alle ore. Divida le ore settimanali per 5 e moltiplichi per 26: per 20 ore a settimana sono 104 ore di ferie all'anno. Un contratto collettivo può dare di più."]]
  },
  conge_parental: {
    fichier: "maternita-e-congedo-parentale", titre: "Maternità, paternità e congedo parentale", seo: "Maternità e congedo parentale in Lussemburgo: durata, termini, importi", theme: "Famiglia",
    resume: "Venti settimane di maternità, dieci giorni di paternità, poi un congedo parentale pagato per ciascun genitore. Tutto dipende dai termini.",
    corps: [
      "L'arrivo di un figlio dà tre diritti distinti, con tre uffici diversi: la maternità, pagata dalla Caisse nationale de santé (CNS), la paternità, pagata dal datore di lavoro, e il congedo parentale, pagato dalla Caisse pour l'avenir des enfants (CAE). Ognuno ha i suoi termini, molto più lunghi di quanto si immagini. È lì che i genitori sbagliano.",
      { h: "La maternità" },
      "Sono otto settimane prima della data prevista del parto e dodici settimane dopo la nascita. Se il bambino nasce prima, i giorni non presi si aggiungono dopo. Se nasce più tardi, la parte prima del parto si allunga senza accorciare l'altra.",
      "Per essere pagata, deve essere stata assicurata contro la malattia per almeno sei mesi nei dodici mesi prima del congedo. Chi arriva in Lussemburgo già incinta lo verifichi: i periodi in un altro Paese dell'Unione possono contare, con le prove. Il certificato con la data prevista si fa nelle ultime dodici settimane di gravidanza e si manda alla CNS e al datore di lavoro. La cassa paga l'equivalente dello stipendio, fino a cinque volte il salario sociale minimo.",
      "Dal momento in cui il datore di lavoro è informato della gravidanza con un certificato medico, non può licenziarLa, e la protezione continua dopo la nascita. Lo informi quindi per iscritto, anche se gliel'ha già detto.",
      { h: "I dieci giorni dell'altro genitore" },
      "La paternità (Pappecongé) è di dieci giorni, per il padre o per chi è riconosciuto come secondo genitore, dipendente o autonomo. Avvisi il datore di lavoro per iscritto almeno due mesi prima delle date che vuole. Altrimenti i giorni si prendono tutti insieme subito dopo la nascita, salvo accordo. In ogni caso si prendono entro due mesi dalla nascita. Lo annoti già all'inizio del terzo trimestre di gravidanza. Il termine non vale se il bambino nasce due mesi prima.",
      { h: "Il congedo parentale" },
      "Ogni genitore ha il suo congedo per ogni figlio, e non può cederlo all'altro. Può essere a tempo pieno per quattro o sei mesi, a metà tempo per otto o dodici mesi, o frazionato: quattro periodi di un mese in venti mesi al massimo, o un giorno a settimana per venti mesi. Il tempo pieno è un diritto. Le altre forme richiedono l'accordo del datore di lavoro e dipendono dal Suo orario.",
      "Bisogna essere iscritti alla sicurezza sociale lussemburghese senza interruzione da almeno dodici mesi prima del congedo, con un contratto di almeno dieci ore a settimana. Le interruzioni non devono superare sette giorni in tutto. Cambiare datore di lavoro senza vuoti non conta come interruzione, ma chi è arrivato da poco può perdere il primo congedo.",
      "Uno dei genitori prende il primo congedo subito dopo la maternità. Lo chiede al datore di lavoro per raccomandata con ricevuta di ritorno, almeno due mesi prima dell'inizio della maternità. L'altro prende il secondo più tardi, iniziando prima dei sei anni del bambino, o dei dodici in caso di adozione, e avvisa il datore di lavoro almeno quattro mesi prima. Il datore di lavoro non può rifiutare il primo congedo chiesto in tempo, ma può rinviare il secondo in certi casi. Poi si chiede il pagamento alla CAE: entro quindici giorni dalla domanda al datore di lavoro per il primo, entro quindici giorni dalla sua risposta per il secondo.",
      "L'indennità si calcola sulla media dei redditi da lavoro dei dodici mesi prima del congedo. A tempo pieno va dal salario sociale minimo a cinque terzi di quel salario: tra 2.771,33 e 4.618,88 euro lordi al mese fino al 31 dicembre 2026. Dal 1º gennaio 2027 passa a 2.876,60 e 4.794,34 euro, e la CAE adegua l'importo da sola, con il primo versamento più alto a fine gennaio. Chi guadagna bene perde parecchio: faccia i conti prima, con il calcolatore della CAE."],
    aRetenir: ["Paternità: avvisare per iscritto due mesi prima, altrimenti i dieci giorni si prendono insieme subito dopo la nascita.", "Primo congedo parentale: domanda due mesi prima della maternità, quattro mesi prima per il secondo.", "Servono dodici mesi continui di contributi, e l'indennità ha un tetto di cinque terzi del salario minimo."],
    faq: [["Je suis enceinte, que dois-je faire ?", "Sono incinta. Cosa devo fare?", "Avvisi il datore di lavoro per iscritto, con un certificato medico: è così protetta dal licenziamento. Nelle ultime dodici settimane, mandi alla CNS e al datore di lavoro il certificato con la data prevista. Guardi subito le condizioni della maternità e del congedo parentale: i termini sono lunghi."],
      ["Mon enfant naît au Luxembourg : où et quand le déclarer ?", "Mio figlio nasce in Lussemburgo. Dove lo dichiaro?", "Al comune in cui è nato, entro 10 giorni secondo Guichet.lu. Un altro sito ufficiale scrive 5 giorni: non aspetti. Dopo il termine serve una sentenza. Se non siete sposati, portate i documenti di entrambi. I frontalieri fanno lo stesso in Lussemburgo, poi si rivolgono al loro consolato."],
      ["Bébé est né, quelles démarches faire en premier ?", "Il bambino è nato. Cosa faccio per prima cosa?", "Prima il comune in cui è nato, nei giorni seguenti: fa l'atto di nascita. Poi avvisi il datore di lavoro, la CNS e la cassa degli assegni familiari. Se l'altro genitore vuole un congedo parentale più tardi, lo chiede al datore di lavoro 4 mesi prima."],
      ["Comment devenir famille d'accueil pour un enfant ?", "Come divento famiglia affidataria di un bambino?", "Bisogna essere maggiorenni, vivere in Lussemburgo, avere un reddito stabile e parlare francese, tedesco o lussemburghese. Segue una preparazione di 30 ore al massimo, poi 54 ore di formazione. In seguito la accompagna un servizio specializzato. Può accogliere al massimo 4 bambini nello stesso momento. Chiami un servizio di affido, come Arcus o la Croce Rossa, poi compili la domanda su Guichet.lu."]]
  },
  pension: {
    fichier: "pensione", titre: "Pensione", seo: "Pensione in Lussemburgo: età, anni in altri Paesi, domanda e importo", theme: "Soldi e tasse",
    resume: "Con dieci anni di assicurazione si ha diritto a 65 anni. Gli anni in altri Paesi dell'Unione contano per arrivarci.",
    corps: [
      "Nel settore privato la pensione è gestita dalla Caisse nationale d'assurance pension, la CNAP. I contributi partono automaticamente dal primo stipendio lussemburghese. Molti non sanno che gli anni lavorati altrove in Europa, come in Italia, non sono persi: si combinano con quelli lussemburghesi, secondo regole che è meglio conoscere presto.",
      { h: "Le tre età" },
      "L'età legale è 65 anni, con almeno 120 mesi, cioè dieci anni di assicurazione. Niente è automatico: bisogna fare domanda.",
      "Si può uscire prima in due casi. A 57 anni servono 480 mesi, quarant'anni, di sola assicurazione obbligatoria. A 60 anni servono sempre 480 mesi, ma contano anche altri periodi, come gli studi o l'educazione dei figli, purché almeno 120 mesi siano di contributi effettivi.",
      { h: "Cosa ha cambiato la riforma" },
      "La riforma votata il 18 dicembre 2025 non ha toccato i 65 anni né l'uscita a 57 anni. Ha portato i contributi dal 24% al 25,5% dal 1º gennaio 2026, in parti uguali tra lavoratore, datore di lavoro e Stato: 8,5% ciascuno.",
      "Ha soprattutto allungato l'uscita a 60 anni. Ai 480 mesi si aggiungono altri mesi: uno dal 1º luglio 2026, due dal 1º gennaio 2027, quattro nel 2028, sei nel 2029 e otto dal 2030. Vanno compiuti dopo aver raggiunto insieme i 60 anni e i 480 mesi di assicurazione. Chi ha quarant'anni di assicurazione obbligatoria non è toccato.",
      "Per chi riceve già una pensione, la CNAP annuncia un aumento del 2,3% dell'importo lordo dal 1º gennaio 2027, senza domanda.",
      "Altre tre misure. Gli anni di studio contano dai 18 anni, fino a nove anni, e il limite dei 27 anni è sparito. Nel privato esiste ora una pensione progressiva: si lavora meno e si riceve già una parte della pensione, con l'accordo del datore di lavoro. E chi continua a lavorare quando potrebbe già uscire ha una riduzione fiscale: si chiede su MyGuichet, con un certificato della CNAP.",
      { h: "Una carriera in più Paesi" },
      "Ogni Paese dell'Unione paga la propria pensione, solo per gli anni di contributi versati lì. I periodi all'estero contano però per avere il diritto. Per una pensione lussemburghese servono almeno un anno di assicurazione in Lussemburgo e dieci anni in tutto con gli altri Paesi dell'Unione. Sotto un anno, i mesi lussemburghesi sono ripresi dall'altro Paese.",
      "Le età cambiano da un Paese all'altro. È quindi comune ricevere la parte lussemburghese qualche anno prima dell'altra, o il contrario, e vivere un periodo con una pensione incompleta. La CNAP consiglia di fare domanda diversi mesi prima, per dare tempo alle casse estere di mandare i dati.",
      { h: "Verificare e completare la carriera" },
      "Ogni anno la CNAP manda un estratto di carriera a chi ha versato in Lussemburgo l'anno prima e non ha ancora una pensione. Lo legga: un periodo mancante si corregge facilmente finché ci sono le prove, molto meno vent'anni dopo. Può anche chiedere una stima dell'importo.",
      "Un vuoto si può colmare. L'assicurazione continuata permette di versare per conto proprio dopo la fine di un lavoro, se ha dodici mesi di assicurazione obbligatoria nei tre anni precedenti e fa domanda entro sei mesi. L'acquisto retroattivo permette di recuperare certi periodi, soprattutto quelli dedicati alla famiglia: servono almeno dodici mesi di assicurazione obbligatoria, non ricevere ancora una pensione e non aver superato i 65 anni. Il termine di sei mesi è quello che si perde più spesso, perché nessuno lo ricorda quando si lascia il lavoro."],
    aRetenir: ["Dieci anni di assicurazione per la pensione a 65 anni, e la domanda non è mai automatica.", "Gli anni in altri Paesi dell'Unione danno il diritto, ma ogni Paese paga la sua parte.", "L'uscita a 60 anni richiede mesi in più da luglio 2026, fino a otto nel 2030."],
    faq: [
      ["Puis-je toucher ma pension luxembourgeoise à l'étranger ?", "Posso ricevere la pensione lussemburghese in Italia?", "Sì. La CNAP può versarla sul conto bancario che preferisce, anche all'estero. Un bonifico internazionale può richiedere diversi giorni. La avvisi se cambia indirizzo."],
      ["Je pars bientôt à la retraite, quelles démarches faire ?", "Vado presto in pensione. Cosa devo fare?", "La pensione non arriva da sola: bisogna chiederla. In Lussemburgo scriva alla CNAP da 2 a 6 mesi prima della data voluta, o almeno 6 mesi prima se ha lavorato anche all'estero. Un frontaliero passa di regola dalla cassa del Paese in cui abita, che avvisa il Lussemburgo."],
      ["Puis-je travailler en touchant ma pension ?", "Posso lavorare e ricevere la pensione?", "Sì. Con la pensione di vecchiaia dai 65 anni può lavorare senza che diminuisca. Con una pensione anticipata, prima dei 65 anni, valgono altre regole: chieda alla CNAP prima di firmare un contratto."],
      ["Combien vais-je toucher de pension ?", "Quanto riceverò?", "La pensione somma due parti: una dipende dagli anni di assicurazione, 40 al massimo, l'altra dagli stipendi su cui ha versato. Solo la CNAP conosce la Sua carriera: chieda un calcolo, al (+352) 22 41 41 - 6500."]]
  },
  sante_pratique: {
    fichier: "medico-e-emergenze", titre: "Medico, farmacia ed emergenze", seo: "Medico in Lussemburgo: 112, guardia medica, farmacia di turno, parto", theme: "Salute",
    resume: "Libera scelta del medico, nessun medico di base obbligatorio e un numero unico per le emergenze.",
    corps: [
      "Il numero di emergenza è il 112, gratuito in tutto il Paese e da qualsiasi telefono. Per il resto il sistema è libero: non c'è un medico di base obbligatorio. Sceglie il Suo medico e può andare direttamente da uno specialista.",
      "Questa libertà ha un lato difficile: trovare un medico che accetti nuovi pazienti può richiedere tempo. Cerchi prima di averne bisogno, soprattutto un pediatra o un ginecologo.",
      "La sera e nel fine settimana ci sono farmacie di turno e centri di guardia medica (maisons médicales de garde), con elenchi pubblicati online e aggiornati ogni giorno. Veda subito quale serve il Suo comune.",
      { h: "Aiutare una persona anziana a restare a casa" },
      "Il comune organizza o coordina i pasti a domicilio e informa sul téléalarme, un pulsante collegato a un servizio di aiuto giorno e notte. Entrambi sono a pagamento. Ci sono anche reti di cure a domicilio. Se la persona ha bisogno di aiuto ogni giorno, chieda l'assicurazione dipendenza (assurance dépendance).",
      "Il Senioren-Telefon, 247 86000, informa gli anziani e le famiglie. È un servizio del Ministero della Famiglia."],
    aRetenir: ["112 per le emergenze, gratuito.", "Si va direttamente dallo specialista.", "Cercare un medico appena arrivati, prima di averne bisogno."],
    faq: [
      ["Quel médecin voir le soir ou le dimanche ?", "Quale medico la sera o la domenica?", "Una maison médicale de garde, senza appuntamento: a Lussemburgo, Belvaux o Ettelbruck, dalle 20 a mezzanotte nei giorni feriali, dalle 8 nel fine settimana e nei festivi. Dopo mezzanotte, chiami il 112. Per un bambino: quella pediatrica, alla Kannerklinik di Lussemburgo, dalle 19 alle 22 nei giorni feriali, dalle 9 alle 21 nel fine settimana. In pericolo immediato, il 112."],
      ["Quelle pharmacie est ouverte la nuit ?", "Quale farmacia è aperta di notte?", "Una farmacia di turno, aperta dalle 8 alle 8 del giorno dopo. L'elenco del giorno è sul sito del sindacato dei farmacisti, indicato dal Portail Santé."],
      ["Faut-il passer par un généraliste pour voir un spécialiste ?", "Serve l'impegnativa per lo specialista?", "No. Può prendere appuntamento direttamente. In genere la CNS rimborsa l'88% agli adulti e il 100% ai bambini. La CNS consiglia comunque di vedere prima un medico generico o un pediatra."],
      ["Où accoucher au Luxembourg ?", "Dove partorire in Lussemburgo?", "Ci sono 4 maternità, e la scelta è libera. Due sono a Lussemburgo città, la clinica Bohler e la maternità del CHL. Le altre sono al CHEM di Esch e al CHdN, nel nord. Può anche tornare a casa molto presto dopo il parto, o partorire a casa."]]
  },
  declaration_impot: {
    fichier: "dichiarazione-dei-redditi", titre: "La dichiarazione dei redditi", seo: "Dichiarazione dei redditi in Lussemburgo: chi deve farla, scadenza, rimborso", theme: "Soldi e tasse",
    resume: "Molti dipendenti non sono obbligati, ma conviene. Conta una sola data: il 31 dicembre dell'anno dopo.",
    corps: [
      "In Lussemburgo il datore di lavoro trattiene l'imposta sullo stipendio ogni mese, e per molti finisce lì. La dichiarazione annuale è obbligatoria solo in certi casi. Ma può convenire: molti rimborsi non vengono mai chiesti, perché nessuno lo fa al posto Suo.",
      { h: "Chi è obbligato" },
      "Deve presentare la dichiarazione, modello 100, se il reddito imponibile supera 100.000 euro. Anche a partire da 36.000 euro, o da 30.000 euro in classe 1a, quando somma più redditi con ritenuta: due datori di lavoro, uno stipendio e una pensione, o due coniugi tassati insieme che ricevono ciascuno uno stipendio. Le coppie con due stipendi sono quindi spesso obbligate senza saperlo.",
      "È obbligato anche, qualunque sia lo stipendio, se ha più di 600 euro netti all'anno di redditi senza ritenuta: affitti, lavoro autonomo, redditi esteri. E deve sempre rispondere se il fisco Le chiede una dichiarazione.",
      { h: "A chi conviene" },
      "Se non è obbligato, può dichiarare volontariamente per far contare spese che la ritenuta mensile ignora: interessi di un mutuo, assicurazioni e previdenza per la vecchiaia, risparmio casa, donazioni, custodia dei figli o spese straordinarie. Nell'anno in cui arriva o parte, il calcolo annuale è quasi sempre a Suo favore, perché l'imposta è stata trattenuta come se avesse guadagnato quello stipendio tutto l'anno.",
      "Ci sono due moduli. Il conguaglio annuale (décompte annuel), modello 163, è una domanda semplice, per dipendenti e pensionati che non presentano la dichiarazione. La dichiarazione, modello 100, è più completa e serve appena c'è altro oltre agli stipendi. In entrambi i casi, se ha pagato troppo, il fisco Le rimborsa la differenza.",
      { h: "Le scadenze" },
      "Dall'anno fiscale 2022 la dichiarazione va consegnata al più tardi il 31 dicembre dell'anno successivo. La vecchia scadenza del 31 marzo, ancora citata un po' ovunque, non vale più. Per i redditi del 2025 i moduli sono stati aperti ad aprile 2026 e la scadenza è il 31 dicembre 2026. Per quelli del 2026 è il 31 dicembre 2027.",
      "Se è obbligato, un ritardo può costare un supplemento d'imposta o una penale. Se dichiara volontariamente è più severo: una domanda arrivata dopo il 31 dicembre non conta, senza proroghe possibili. Il rimborso è perso. Non aspetti l'ultima settimana dell'anno.",
      { h: "Presentare, poi verificare" },
      "Si presenta online su MyGuichet.lu, con un assistente che guida domanda per domanda e permette di allegare i documenti. La carta è ancora accettata e si manda al Suo ufficio imposte. Prepari prima i certificati annuali di stipendio, i documenti della banca e delle assicurazioni e le prove dei redditi esteri.",
      "Qualche mese dopo riceve l'avviso d'imposta (bulletin d'impôt), con una somma da pagare o da ricevere. Lo legga riga per riga: una deduzione dimenticata o una classe sbagliata non si correggono da sole. Ha tre mesi per un reclamo scritto al direttore delle imposte. Senza risposta dopo sei mesi, può rivolgersi al tribunale amministrativo. Passati i tre mesi, l'avviso è definitivo, anche con un errore evidente."],
    aRetenir: ["Obbligatoria oltre 100.000 euro, o da 36.000 euro con più stipendi.", "Scadenza: il 31 dicembre dell'anno dopo, senza seconda possibilità per una domanda volontaria.", "Tre mesi per contestare l'avviso d'imposta, per iscritto, presso il direttore."],
    faq: [
      ["Comment récupérer un trop-payé d'impôt sur mon salaire ?", "Come recupero le imposte pagate in più?", "Chieda un conguaglio annuale, modello 163, o presenti una dichiarazione modello 100, su MyGuichet.lu o su carta. Serve soprattutto se ha lavorato solo una parte dell'anno o se ha spese deducibili. La domanda va fatta prima del 31 dicembre dell'anno dopo."],
      ["Suis-je obligé de faire une déclaration d'impôt au Luxembourg ?", "Sono obbligato a fare la dichiarazione?", "Sì, se il reddito imponibile supera 100.000 euro, se supera 36.000 euro con più stipendi o pensioni in famiglia, o se ha più di 600 euro di redditi senza ritenuta, come gli affitti. Negli altri casi è facoltativa, ma spesso conviene."],
      ["Je ne suis pas d'accord avec mon bulletin d'impôt, que faire ?", "Non sono d'accordo con l'avviso d'imposta. Cosa faccio?", "Ha tre mesi da quando lo riceve per un reclamo, su MyGuichet, per posta o a mano. Per un semplice errore, chieda prima una correzione al Suo ufficio imposte. Paghi comunque nell'attesa. Senza risposta dopo sei mesi, può andare al Tribunale amministrativo, con o senza avvocato."]]
  },
  deductions: {
    fichier: "detrazioni-fiscali", titre: "Cosa riduce le Sue imposte", seo: "Deduzioni fiscali in Lussemburgo: tragitti, previdenza, custodia dei figli", theme: "Soldi e tasse",
    resume: "Oltre alla classe, diverse spese si deducono: tragitti, previdenza, risparmio casa, custodia dei figli.",
    corps: [
      "Il netto di ogni mese non dice tutto: una parte dell'imposta si regola con la dichiarazione, e diverse spese si possono dedurre. Per una famiglia, conoscerle può cambiare il risultato di diverse migliaia di euro.",
      { h: "Gli importi applicati da soli" },
      "Un importo fisso per le spese di lavoro e uno per le spese speciali contano automaticamente, senza prove. Sono un minimo: se le Sue spese reali sono più alte, conviene dichiararle.",
      { h: "Le spese principali" },
      "I tragitti tra casa e lavoro si deducono secondo una tabella basata sulla distanza, il che conta soprattutto per chi abita lontano. Gli interessi del mutuo per la casa in cui abita hanno regole proprie.",
      "Contano anche la previdenza individuale per la vecchiaia, le assicurazioni sulla vita e di responsabilità civile, il risparmio casa e, per chi ha figli, la custodia. Ogni voce ha il suo limite, che a volte dipende dalla famiglia.",
      { h: "Gli assegni che versa" },
      "Un assegno di mantenimento versato a un ex coniuge si può dedurre a certe condizioni, anche se la persona vive all'estero. Chi arriva spesso lo dimentica, e può essere una somma importante.",
      "Importi e limiti cambiano regolarmente. Il simulatore di questa guida tratta solo la ritenuta mensile. Per la dichiarazione, usi le pagine ufficiali del fisco, o si faccia aiutare il primo anno."],
    aRetenir: ["Gli importi fissi sono un minimo, non un massimo.", "Tragitti, previdenza, risparmio casa e custodia dei figli sono deducibili.", "Farsi aiutare per la prima dichiarazione."],
    faq: [
      ["Comment déclarer une femme de ménage ?", "Come dichiaro una collaboratrice domestica?", "Su MyGuichet, o con un modulo di carta, entro 8 giorni dal primo giorno. Indica lo stipendio netto: il CCSS calcola il resto e Le manda la fattura. Paga i contributi e un'imposta del 10%. La persona è così coperta in caso di malattia o infortunio sul lavoro."]]
  },
  achat: {
    fichier: "comprare-casa", titre: "Comprare casa", seo: "Comprare casa in Lussemburgo: anticipo, Bëllegen Akt, IVA al 3%, mutuo", theme: "Casa",
    resume: "Quanto può finanziare la banca, e un'IVA al 3% che non è né automatica né illimitata.",
    corps: [
      "I mutui hanno limiti fissati dalla CSSF. Chi compra per la prima volta e va ad abitarci può finanziare fino al 100% del valore. Chi ha già la propria casa, il 90%, che la banca può portare al 100% a certe condizioni. Per affittarla, solo l'80%. Queste percentuali riguardano il valore della casa: le spese dell'atto si pagano sempre di tasca propria.",
      { h: "L'IVA al 3%: con condizioni e con un tetto" },
      "Per una casa nuova, il 3% invece del 17% è un grande vantaggio, spesso capito male. Bisogna abitarci almeno due anni e avere prima l'accordo dell'Administration de l'enregistrement. Per questo gli annunci scrivono « sous réserve d'acceptation ».",
      "Soprattutto, il vantaggio ha un tetto di 50.000 euro per casa. Copre circa 357.000 euro senza IVA. Oltre, il resto torna al 17%. Su una casa nuova cara sono facilmente decine di migliaia di euro.",
      "Chieda quindi al costruttore: il prezzo comprende già la parte al 17%, o conta il 3% su tutto? Esiste inoltre un credito d'imposta sulle spese di registro, il Bëllegen Akt, per chi compra la casa in cui abiterà. È di 45.000 euro a persona per gli atti firmati dal 16 luglio 2026, con una legge del 18 dicembre 2026, e di 40.000 euro per quelli precedenti. Se il Suo atto è successivo al 16 luglio ed è stato contato a 40.000 euro, chieda la differenza all'Administration de l'enregistrement, con il modulo su Guichet.lu."],
    aRetenir: ["Prima casa: fino al 100% del valore, senza le spese.", "Per affittare: massimo 80%, quindi 20% di anticipo.", "IVA al 3% fino a 50.000 euro di vantaggio, poi 17%."],
    faq: [
      ["Quels frais s'ajoutent au prix d'achat d'un logement ?", "Quali spese si aggiungono al prezzo?", "Quelle dell'atto: imposte di registro e di trascrizione, e il notaio. Il Bëllegen Akt ne copre una parte se va ad abitarci. In genere una banca non le finanzia: preveda dei risparmi."],
      ["J'ai signé un compromis de vente, puis-je changer d'avis ?", "Ho firmato un compromesso. Posso cambiare idea?", "Di regola no: la firma La impegna. Ritirarsi costa quasi sempre il 10% del prezzo. Prima di firmare, faccia aggiungere una clausola che annulla la vendita se la banca rifiuta il mutuo, con almeno 4-6 settimane per ottenerlo."],
      ["Existe-t-il une prime de l'État pour acheter son logement ?", "C'è un aiuto dello Stato per comprare casa?", "Sì, da 500 a 10.000 €, e di più per un appartamento o una casa a schiera. Il reddito annuo non deve superare 52.233,65 € per una persona sola, o 99.239,18 € con un figlio. Lo chieda entro un anno dall'atto."],
      ["Quel impôt quand je vends ma maison ou mon appartement ?", "Quali imposte se vendo la casa?", "Nessuna se è la Sua abitazione principale, ma la vendita si dichiara lo stesso. Per un altro immobile venduto entro cinque anni dall'acquisto, il guadagno è tassato come un reddito, fino al 42%. Dopo cinque anni, al massimo il 21%, e 50.000 euro di guadagno sono esenti, 100.000 per una coppia tassata insieme."]]
  },
  vehicule: {
    fichier: "immatricolare-auto", titre: "Immatricolare l'auto", seo: "Immatricolare un'auto estera in Lussemburgo, passo per passo", theme: "Spostarsi",
    resume: "Un ordine da rispettare, un documento a ogni passo, e sei mesi dalla dichiarazione di arrivo per finire.",
    corps: [
      { l: ["Termine: 6 mesi dopo la dichiarazione di arrivo in comune.", "Costo: 50 € di tassa (droit de chancellerie), senza contare targhe e revisione.", "Dove: alla SNCA, su appuntamento e con le targhe già fatte."] },
      { h: "La Sua situazione" },
      { l: ["L'auto viene da un Paese dell'Unione: segua tutti i passi qui sotto.", "Compra un usato già immatricolato in Lussemburgo: il venditore Le dà le due parti del certificato di immatricolazione e un documento che vale come fattura. Assicura l'auto e la immatricola a Suo nome alla SNCA, con appuntamento, la marca da 50 € e la revisione valida.", "Compra un'auto nuova da un concessionario: la immatricola lui. A Lei resta solo l'assicurazione."] },
      { h: "I cinque passi" },
      "In quest'ordine: ogni passo dà un documento che serve al successivo, e la SNCA rifiuta una pratica incompleta.",
      { h: "1. Prenotare un numero e far fare le targhe" },
      "Scelga un numero della serie in corso o uno personalizzato. Appena confermato, faccia fare le targhe da un produttore autorizzato in Lussemburgo: servono all'appuntamento. Si prenota su MyGuichet.lu, o a nplaques@snca.lu, (+352) 26 62 64 00. La serie in corso non costa di più; un numero personalizzato costa 200 €.",
      { h: "2. Assicurare l'auto" },
      "Serve una responsabilità civile presso un assicuratore autorizzato in Lussemburgo. Il certificato fa parte della pratica: l'assicurazione viene prima dell'appuntamento.",
      { h: "3. Pagare la tassa" },
      "Paghi 50 € a uno sportello dell'AED o con bonifico a AED-GUICHET UNIQUE-TIMBRES, IBAN LU76 0019 5955 4404 7000, BIC BCEELULL. La marca si vende anche alla SNCA, con 3 € in più.",
      "Nella causale scriva: cognome, nome, motivo, numero di targa e numero di telaio. Molte banche tagliano verso i cinquanta caratteri: tolga le parole inutili, per esempio COGNOME NOME TIMBRE IMMAT seguito dai due numeri.",
      { h: "4. Ottenere la vignetta 705 alla dogana" },
      "La vignetta 705 è obbligatoria per ogni veicolo che viene da un altro Paese dell'Unione, anche senza IVA da pagare. Bisogna portare l'auto se ha più di sei mesi e più di 6.000 km. Porti il certificato di immatricolazione estero, la fattura o il contratto di vendita e un documento d'identità.",
      { l: ["Dogana di Luxembourg-Howald, 1 rue in Bouler (Croix de Gasperich), L-1350 Luxembourg, (+352) 281 84 499", "Guichet Accises Nord, 67 avenue des Alliés, L-9012 Ettelbruck, (+352) 28 18 44 11", "Dal lunedì al venerdì, dalle 8 alle 17"] },
      { h: "5. Consegnare la pratica alla SNCA" },
      "Su appuntamento, nel centro che preferisce. Prima verifichi che la revisione sia ancora valida secondo le regole lussemburghesi. Porti la pratica completa e le targhe. Esce con il certificato a Suo nome e una vignetta fiscale provvisoria di 30 giorni. La dogana Le manda poi la fattura del bollo.",
      { l: ["Sandweiler, 11 rue de Luxembourg, L-5230 Sandweiler", "Esch-sur-Alzette, 22 rue Jos Kieffer, L-4176 Esch-sur-Alzette", "Fridhaff, 8 rue Fridhaff, L-9379 Diekirch", "(+352) 26 62 64 00, dal lunedì al venerdì, dalle 7:30 alle 16:30"] },
      { h: "La Sua pratica" },
      "Un documento decide cosa ci sarà scritto: la fattura o il contratto di vendita. Senza, è registrato come intestatario (titulaire), non come proprietario (propriétaire).",
      { l: ["Modulo « Demande en obtention d'un certificat d'immatriculation », firmato", "Tassa: la marca o la prova del bonifico", "Certificato di assicurazione valido", "Vignetta 705", "Certificato di immatricolazione estero completo: nell'Unione ha in genere due parti", "Certificato di conformità europeo, se la prima immatricolazione è successiva al 1º febbraio 2016", "Revisione valida, se il veicolo la richiede", "Fattura o contratto di vendita", "Documento d'identità. Se va qualcuno al posto Suo: una delega scritta e una copia del Suo documento", "Targhe lussemburghesi, fatte prima dell'appuntamento"] },
      { h: "Cosa deve darLe il venditore" },
      "In Lussemburgo la procedura è uguale per tutti. Cambiano i documenti del venditore e quello che deve fare nel suo Paese.",
      { l: ["Francia. Riceve: il certificato (carte grise) barrato con « vendu le », data, ora e firma; il certificato di cessione, Cerfa 15776, in due copie; il codice di cessione; un certificato di situazione amministrativa di meno di 15 giorni; la revisione, di meno di 6 mesi, se l'auto ha più di 4 anni. Il venditore dichiara la vendita online entro 15 giorni.", "Belgio. Riceve: le due parti del certificato di immatricolazione; il certificato di conformità; il Car-Pass obbligatorio, con i chilometri; la revisione per la vendita. Il venditore tiene la targa, che è personale, e la fa annullare dalla DIV.", "Germania. Riceve: le due parti, Zulassungsbescheinigung Teil I e Teil II; il rapporto dell'ultima revisione. Il venditore restituisce le targhe tedesche, o chiede una targa di esportazione per venire fin qui."] },
      { h: "Quanto costa" },
      { l: ["Tassa: 50 €", "Marca comprata alla SNCA: + 3 €", "Numero della serie in corso: nessun costo in più", "Numero personalizzato: + 200 €", "Trasferimento di un numero personalizzato: + 24 €", "Targhe: prezzo del produttore", "Revisione in Lussemburgo, se serve: 98,50 €, cioè 77 € per un'auto più 21,50 € per un veicolo importato (SNCT, prezzi al 2 maggio 2025)", "IVA: 17%, solo se l'auto è nuova per il fisco: al massimo sei mesi, o al massimo 6.000 km", "Bollo: dipende dall'auto, fatturato dalla dogana"] },
      { h: "Casi particolari" },
      "Il certificato non è a nome del venditore. Un contratto di vendita firmato da entrambi, con data e numero di telaio, prova la proprietà. Anche una fattura di un concessionario. Se c'è un altro nome, chieda tutti i contratti: quello tra la persona registrata e il Suo venditore, poi il Suo.",
      "Revisione fatta all'estero. Vale se viene da un altro Paese dell'Unione o dalla Svizzera, ma per la durata della legge lussemburghese: la prima 4 anni dopo la prima immatricolazione, la seconda 2 anni dopo, poi ogni anno. La cosa più semplice è farla nel Paese d'origine prima di consegnare la pratica. Un centro lussemburghese può rifiutare un'auto con targhe estere: è successo a settembre 2026.",
      "Guidare prima dell'immatricolazione. Con targhe che portano il Suo futuro numero e l'assicurazione, può andare fino al luogo dell'immatricolazione, in officina o alla revisione."],
    aRetenir: ["L'ordine: numero e targhe, assicurazione, tassa, vignetta 705, SNCA.", "Far fare le targhe prima dell'appuntamento alla SNCA.", "La vignetta 705 è obbligatoria anche senza IVA da pagare.", "Senza contratto di vendita, è intestatario, non proprietario.", "Sei mesi dopo la dichiarazione di arrivo."],
    faq: [["Dans quel délai immatriculer un véhicule qu'on amène avec soi ?", "Quanto tempo ho per immatricolare la mia auto?", "Sei mesi dalla dichiarazione di arrivo in comune. Prima della SNCA servono il numero di targa, un'assicurazione lussemburghese e la vignetta 705 della dogana, obbligatoria anche senza IVA da pagare."],
      ["Comment vendre ma voiture au Luxembourg ?", "Come vendo la mia auto in Lussemburgo?", "Firmi un contratto di vendita con il compratore, poi avvisi la SNCA entro cinque giorni lavorativi, su MyGuichet.lu, per raccomandata o allo sportello. Se l'auto va all'estero, chieda un certificato di esportazione: 19,80 euro."],
      ["Où recharger ma voiture électrique en ville ?", "Dove ricarico l'auto elettrica in città?", "Alle colonnine pubbliche Chargy, o SuperChargy per una ricarica rapida. Il prezzo cambia secondo la carta o l'applicazione che usa: confronti prima su ChargeCheck.lu, è gratuito. Può anche pagare direttamente alla colonnina, senza abbonamento. Il prezzo deve esserle indicato chiaramente prima di iniziare."]]
  },
  demenager: {
    fichier: "cambiare-casa", titre: "Cambiare casa", seo: "Cambiare casa in Lussemburgo: disdetta, cauzione, nuovo indirizzo", theme: "Casa",
    resume: "Lasciare il contratto senza pagare due affitti, riavere la cauzione e dichiarare il nuovo indirizzo entro otto giorni.",
    corps: [
      "Vive già qui e cerca una casa più grande, meno cara o in una zona migliore. La difficoltà non è quella dell'arrivo: bisogna far combaciare la fine di un contratto con l'inizio di un altro. Rilegga dunque il contratto prima della prima visita: è lui che fissa il calendario.",
      { h: "Quando e come dare disdetta" },
      "Durante il primo periodo del contratto, uno, due o tre anni per esempio, può andarsene solo alla data di fine scritta nel contratto, con tre mesi di preavviso. Passato quel periodo, il contratto continua senza data di fine: può allora andarsene quando vuole, sempre con tre mesi di preavviso. Se il contratto prevede un rinnovo ogni anno, dia disdetta tre mesi prima dell'anniversario quando è possibile: il Ministero dell'Alloggio descrive ancora questa clausola, e così evita discussioni. La lettera parte per raccomandata con avviso di ricevimento.",
      "Per andarsene prima della fine di quel primo periodo, la via più semplice è l'accordo con il proprietario. In pratica gli presenta una persona al Suo posto, che firma con lui un nuovo contratto. Mettete per iscritto la data di uscita, il verbale e la consegna delle chiavi, con la firma di entrambi. In una casa condivisa, chi parte da solo avvisa il proprietario e gli altri tre mesi prima, e deve cercare un sostituto.",
      { h: "Se è il proprietario a volere la casa" },
      "Può farlo solo per un motivo grave e legittimo: un bisogno personale, affitti o obblighi non rispettati, o grandi lavori. Per un bisogno personale il termine è di sei mesi, e Lei ha tre mesi dopo aver ricevuto la lettera per chiedere una proroga al giudice di pace. La vendita della casa, da sola, non mette fine al contratto.",
      { h: "Riavere la cauzione" },
      "La legge non impone il verbale di uscita (état des lieux de sortie), ma si confronta con quello di entrata: lo chieda, e scatti foto con la data. L'usura normale non è a Suo carico. Finché tiene le chiavi, l'affitto continua a correre.",
      "La cauzione torna in due volte. Se il verbale di uscita è in regola e non ci sono affitti da pagare, metà torna al massimo un mese dopo la consegna delle chiavi, a mano o per raccomandata con avviso di ricevimento. Per il resto, il proprietario ha un mese dopo la fine del contratto per chiedere i conti delle spese, poi un mese dopo averli ricevuti. In un condominio il termine può arrivare fino all'approvazione dei conti annuali. Ogni somma trattenuta va giustificata con documenti. In caso di ritardo, mandi una messa in mora (mise en demeure) per raccomandata con avviso di ricevimento: da quel momento la somma cresce del 10 % dell'affitto mensile per ogni mese di ritardo iniziato.",
      { h: "Il nuovo indirizzo" },
      "Si registri presso il comune della nuova casa entro otto giorni, anche se resta nello stesso comune. Sarà il comune a cancellarLa da quello vecchio. Si fa allo sportello o su MyGuichet, con un documento d'identità e di solito un estratto del contratto o l'accordo del proprietario. Una sola dichiarazione può valere per la coppia e i figli minorenni.",
      "Il giorno dell'uscita, legga i contatori e mandi i numeri al fornitore. Avvisi poi l'assicurazione della casa, la banca, il datore di lavoro e l'operatore internet."
    ],
    aRetenir: ["Primo periodo: uscire alla data di fine. Dopo: quando vuole, con tre mesi di preavviso.", "Disdetta per raccomandata con avviso di ricevimento, di solito tre mesi prima.", "Metà della cauzione un mese dopo le chiavi, se tutto è in regola.", "Nuovo indirizzo dichiarato al comune entro otto giorni."],
    faq: [["Je déménage, faut-il changer l'adresse de la carte grise ?", "Cambio casa: devo cambiare l'indirizzo sul libretto dell'auto?", "Sì, entro un mese. Il più semplice: porti il libretto (carte grise) al comune quando dichiara il nuovo indirizzo. Può anche andare alla SNCA o spedirlo per posta. Riceve un nuovo certificato."],
      ["Puis-je partir avant la fin de mon bail ?", "Posso andarmene prima della fine del contratto?", "Durante il primo periodo, solo con l'accordo del proprietario o se una clausola lo permette, per esempio per un trasferimento all'estero. Proponga un sostituto: spesso è ciò che sblocca l'accordo. Dopo, se ne va quando vuole, con tre mesi di preavviso."],
      ["Quel préavis pour quitter mon appartement ?", "Quanto preavviso devo dare per lasciare l'appartamento?", "Tre mesi, per raccomandata con avviso di ricevimento. Durante il primo periodo se ne va solo alla data di fine scritta, salvo accordo del proprietario o clausola prevista. Dopo, il contratto non ha più una data di fine: se ne va quando vuole, con questi tre mesi."],
      ["Sous quel délai le propriétaire doit-il rendre la garantie locative ?", "Entro quando il proprietario deve restituire la cauzione?", "Metà nel mese dopo la consegna delle chiavi, se il verbale di uscita è in regola e non ci sono affitti da pagare. Per il resto ha un mese per chiedere i conti delle spese, poi un mese dopo averli ricevuti. Dopo una messa in mora per raccomandata, ogni mese di ritardo iniziato aggiunge il 10 % dell'affitto mensile."],
      ["Le propriétaire peut-il me demander de partir ?", "Il proprietario può chiedermi di andarmene?", "Solo per un motivo grave e legittimo: un bisogno personale, obblighi non rispettati o grandi lavori. Per un bisogno personale il termine è di sei mesi, e può chiedere una proroga al giudice di pace entro tre mesi dal ricevimento della lettera. Vendere la casa non basta."]]
  },
  telecom: {
    fichier: "internet-e-telefono", titre: "Internet e telefono", seo: "Internet e telefono in Lussemburgo: tempi, confronto, reclami", theme: "Casa",
    resume: "Tempi che cambiano molto con la stagione, una soluzione provvisoria da chiedere e una mediazione gratuita.",
    corps: [
      "I principali operatori di rete fissa sono POST, l'operatore storico, insieme a Orange, Tango, Eltrona e Luxembourg Online. La fibra copre le località principali, ma si verifica all'indirizzo esatto e non per comune: negli edifici vecchi il collegamento può fermarsi all'ingresso.",
      { h: "Tempi che dipendono dalla stagione" },
      "Calcoli da due a tre settimane tra la richiesta e l'installazione in un periodo normale. Questa media inganna: nei mesi in cui molti traslocano, di solito da giugno a settembre, i tempi si allungano parecchio, a volte oltre un mese. A fine anno e durante le vacanze succede lo stesso, perché ci sono meno tecnici.",
      "Se la casa non è ancora collegata, possono servire due visite, una per portare la fibra e l'altra per installare l'apparecchio. Deve essere presente ogni volta, e un appuntamento mancato può essere fatturato. Si faccia confermare per iscritto giorno e ora, e segnali subito se il numero civico o il nome sul citofono è diverso dal contratto.",
      { h: "Non restare senza connessione" },
      "Chieda sempre una soluzione 4G provvisoria: diversi operatori ne prestano una durante l'attesa, ma raramente se non la si chiede.",
      { h: "Scegliere l'offerta" },
      "Le offerte uniscono spesso internet, telefono fisso e televisione, con un vincolo da dodici a ventiquattro mesi. Una regola semplice: si può passare a un'offerta più grande in qualsiasi momento, raramente a una più piccola. Cominci dunque in piccolo. Prepari un documento d'identità, il contratto d'affitto o l'atto di proprietà e i dati bancari.",
      { h: "In caso di lite" },
      "Il servizio di mediazione dell'autorità di regolazione (Institut luxembourgeois de régulation, ILR) si occupa delle liti con un operatore, ed è gratuito. C'è una condizione: aver mandato all'operatore un reclamo scritto e non aver ricevuto risposta, o averne ricevuta una insoddisfacente. Una telefonata non basta. Scriva, e conservi una copia."
    ],
    aRetenir: ["Da due a tre settimane, di più da giugno a settembre.", "Chiedere il 4G provvisorio: non viene proposto spontaneamente.", "Lite: prima un reclamo scritto, poi la mediazione gratuita."],
    faq: [["Puis-je garder mon numéro de téléphone si je change d'opérateur ?", "Posso tenere il mio numero se cambio operatore?", "Sì, fisso o cellulare, tra operatori del Lussemburgo. Lo chieda al nuovo operatore. Questo diritto vale per i numeri lussemburghesi, non per un numero francese, belga, tedesco o italiano."],
      ["Comment comparer les offres d'internet et de téléphone ?", "Come confrontare le offerte di internet e telefono?", "Vada su SmartCompare.lu, un confronto gratuito e neutrale dell'autorità pubblica del settore. Per misurare la velocità della linea usi Checkmynet.lu. Prima della firma, l'operatore deve darLe un riassunto del contratto: guardi la durata e le condizioni per uscirne."],
      ["Combien de temps pour avoir internet ?", "Quanto tempo ci vuole per avere internet?", "Da due a tre settimane in un periodo normale, ma parecchio di più da giugno a settembre. Chieda una soluzione 4G provvisoria: diversi operatori ne prestano una, raramente se non la si chiede."],
      ["Comment résilier mon contrat internet ou de téléphone ?", "Come disdico il contratto internet o del telefono?", "Guardi prima quando finisce il suo impegno, 24 mesi al massimo: l'operatore deve avvisarla un mese prima. Poi può andarsene quando vuole, con un mese di preavviso. Se l'operatore cambia il contratto a suo svantaggio, per esempio aumentando il prezzo, può andarsene senza spese. Paga solo il telefono o il modem che tiene."]]
  },
  independant: {
    fichier: "lavorare-in-proprio", titre: "Lavorare in proprio", seo: "Lavorare in proprio in Lussemburgo: autorizzazione, CCSS, IVA", theme: "Lavoro",
    resume: "Dichiararsi al CCSS entro otto giorni, chiedere l'esonero se guadagna poco, e verificare l'autorizzazione prima di fatturare.",
    corps: [
      "L'inizio di un'attività in proprio si dichiara al CCSS, l'ente dei contributi, entro otto giorni, con la dichiarazione di entrata per lavoratori autonomi. Se la svolge accanto a un lavoro dipendente, l'attività è secondaria: i contributi si calcolano sul reddito reale, ma con un minimo pari a un terzo del salario minimo.",
      { h: "L'esonero per un reddito molto basso" },
      "Se il reddito dell'attività non supera quel terzo nell'anno, può chiedere di non essere iscritto. Due punti contano. Primo, non è mai automatico: si chiede su un modulo diverso dalla dichiarazione di entrata. Secondo, ha un prezzo: chi è esonerato non è coperto per malattia, pensione, infortunio e non autosufficienza per questa attività. Non cambia nulla se ha anche un lavoro dipendente, altrimenti ci pensi bene.",
      "L'esonero non dà nemmeno un numero di iscrizione. Se un cliente chiede quel numero per pagare, non è la scelta giusta. E se il fisco accerta poi un reddito sopra la soglia, l'iscrizione diventa obbligatoria, con effetto retroattivo.",
      { h: "L'autorizzazione di stabilimento, la dimenticanza classica" },
      "Molte attività, tra cui la consulenza e la formazione per altri, richiedono prima un'autorizzazione (autorisation d'établissement). Fatturare senza espone a sanzioni. Lo verifichi prima della prima fattura, non dopo: è il problema più frequente e il più lungo da sistemare."
    ],
    aRetenir: ["Otto giorni dopo l'inizio dell'attività.", "L'esonero si chiede su un secondo modulo.", "Verificare l'autorizzazione prima di fatturare."],
    faq: [["Comment créer ma société au Luxembourg ?", "Come aprire una società in Lussemburgo?", "Chieda prima l'autorizzazione di stabilimento, su MyGuichet.lu. Poi ci sono due forme comuni: la SARL, dal notaio, con almeno 12.000 euro di capitale, o la SARL-S, da 1 euro e senza notaio. La House of Entrepreneurship consiglia prima di iniziare. Da fuori dell'Unione serve anche un permesso di soggiorno per lavoratori autonomi."],
      ["Existe-t-il un statut de micro-entrepreneur au Luxembourg ?", "Esiste un regime come la partita IVA forfettaria?", "Non abbiamo trovato un regime con quel nome. Il più vicino è l'impresa individuale (entreprise individuelle): nessun capitale minimo, ma risponde dei debiti con i Suoi beni. Di solito serve un'autorizzazione, da 50 euro. Sotto 50.000 euro di vendite all'anno può non fatturare l'IVA."],
      ["Combien coûtent les cotisations sociales quand on est indépendant ?", "Quanto costano i contributi per chi lavora in proprio?", "Calcoli circa il 25 % del reddito professionale, di cui il 17 % per la pensione. All'inizio si calcolano sul salario minimo, 2.771,33 euro al mese. Vengono ricalcolati dopo l'avviso d'imposta: se guadagna di più, paga un complemento. Metta da parte del denaro, o avvisi il CCSS appena il reddito cambia."],
      ["Comment un indépendant paie-t-il ses impôts ?", "Come paga le tasse chi lavora in proprio?", "Nulla è trattenuto prima: presenta una dichiarazione ogni anno. Il fisco può poi chiedere acconti quattro volte all'anno, il 10 marzo, il 10 giugno, il 10 settembre e il 10 dicembre. Se il reddito cala, può chiedere di ridurli. Un ritardo costa lo 0,6 % al mese: in caso di difficoltà, chieda più tempo prima della data."]]
  },
  etudes: {
    fichier: "universita-e-borse", titre: "Università e borse di studio", seo: "Studiare in Lussemburgo: borsa AideFi, scadenze, visto e stage", theme: "Famiglia",
    resume: "L'aiuto dello Stato si chiede ogni semestre su MyGuichet, con una scadenza ferma. Una domanda in ritardo è respinta.",
    corps: [
      "Il Lussemburgo sostiene gli studi superiori con un aiuto chiamato AideFi, che molte famiglie conoscono ancora come borsa Cedies. Non dipende dal Paese in cui si studia: chi è iscritto in Lussemburgo, a Bruxelles, a Milano o a Vienna può averlo, se il corso è riconosciuto e se rispetta le condizioni di legame con il Paese. Dall'anno 2026/2027 vale una nuova legge, del 6 luglio 2026, che ha cambiato diverse regole.",
      { h: "Un aiuto in più parti" },
      "Ci sono borse, che non si restituiscono, e un prestito. Per il 2026/2027 la borsa di base è di 1.289 euro a semestre, data a tutti gli studenti che ne hanno diritto. La borsa di mobilità, di 1.686 euro a semestre, è per chi studia fuori dal Paese in cui risiede e vi paga un affitto. La borsa per criteri sociali va da zero a 2.500 euro a semestre, secondo il reddito imponibile della famiglia. La borsa familiare aggiunge 307 euro a semestre quando più figli della stessa famiglia studiano nello stesso momento, versati in una volta nel semestre estivo.",
      "Si aggiungono le tasse di iscrizione, coperte fino a 3.800 euro per anno accademico, metà in borsa e metà in prestito, e un prestito di 3.250 euro a semestre a tempo pieno, garantito dallo Stato, con un tasso massimo dell'1,8 %. Il prestito non è obbligatorio: può accettare solo le borse. Una novità: un premio di 250 euro per chi termina un corso per cui ha ricevuto l'aiuto almeno un semestre a partire dal 2026/2027. Bisogna chiederlo.",
      { h: "Due domande all'anno, con date ferme" },
      "È qui che si perde più denaro. L'aiuto non si rinnova da solo: serve una domanda a semestre, presentata su MyGuichet dallo studente stesso, con o senza LuxTrust. Un genitore può farlo con un mandato digitale dello studente. Per il 2026/2027 il semestre invernale si chiedeva dal 3 agosto al 30 novembre 2026, e quello estivo si chiede dal 1º febbraio al 31 maggio 2027. Dal 1º giugno al 31 luglio 2027 si possono aggiungere tasse di iscrizione. Una domanda dopo la scadenza è respinta, senza rimedio.",
      "La soluzione è semplice: presenti la domanda in tempo anche se manca un documento. Si può completare nei tre mesi dopo la notifica ricevuta su MyGuichet. Attenzione alle abitudini: il calendario è cambiato, e la scadenza del semestre estivo non è più quella degli anni scorsi.",
      { h: "Residenti e figli di frontalieri" },
      "Lo studente che vive in Lussemburgo con la famiglia è il caso semplice. Chi ci sta solo per studiare è considerato non residente. Per il figlio di un lavoratore frontaliero la regola più comune è questa: il genitore deve lavorare in Lussemburgo, continuare a mantenere lo studente, e avervi lavorato almeno cinque anni in tutto nei dieci anni prima della domanda. Ci sono altre vie, basate su un lavoro più lungo o sulla scuola e sul soggiorno dello studente nel Paese.",
      "I non residenti devono anche chiedere l'aiuto del Paese in cui vivono e allegare la risposta ufficiale, positiva o negativa. Un rifiuto per ritardo o domanda incompleta in quel Paese non basta. I calendari da seguire sono quindi due.",
      "Due limiti, infine. Se il reddito dello studente supera in media l'80 % del salario minimo non qualificato durante il semestre, l'aiuto è dato solo come prestito. E dal 2026/2027 i dottorati e le specializzazioni mediche del terzo ciclo non danno più diritto. All'Università del Lussemburgo le tasse sono uguali per gli studenti stranieri e variano secondo il corso."
    ],
    aRetenir: ["Una domanda a semestre, su MyGuichet, fatta dallo studente stesso.", "Dopo la scadenza è respinta: presentare in tempo, completare dopo.", "Figlio di frontaliero: cinque anni di lavoro del genitore negli ultimi dieci, e una domanda nel Paese di residenza."],
    faq: [["Un étudiant étranger peut-il travailler pendant ses études ?", "Uno studente straniero può lavorare durante gli studi?", "Con un permesso di soggiorno per studio, sì: 15 ore a settimana in media su un mese. Durante le vacanze scolastiche questo limite non vale. Se è cittadino dell'Unione, non ha bisogno di questo permesso."],
      ["Mon stage doit-il être payé ?", "Lo stage deve essere pagato?", "Uno stage richiesto dalla scuola è pagato da quattro settimane in su: almeno il 30 % del salario minimo, circa 831 euro lordi al mese. Uno stage volontario è pagato il 40 % da quattro a dodici settimane, poi il 75 %: circa 1.108 e 2.078 euro. Serve sempre un accordo scritto."],
      ["Mon bac étranger est-il valable au Luxembourg ?", "Il mio diploma di maturità è valido in Lussemburgo?", "Si chiede un'equipollenza al Ministero dell'Istruzione. Costa 75 o 125 euro secondo il diploma e non è automatica. Di solito servono dodici anni di scuola superati. Le condizioni cambiano secondo il Paese: guardi l'elenco su Guichet prima di pagare."],
      ["Comment faire un apprentissage au Luxembourg ?", "Come fare un apprendistato in Lussemburgo?", "Si iscriva prima all'orientamento professionale dell'ADEM, anche se ha già trovato un'azienda. Bisogna avere 15 anni, e il contratto si firma tra il 16 luglio e il 1º novembre. Anche un adulto può farlo: la domanda si presenta tra il 2 maggio e il 15 settembre."],
      ["Quel est le salaire d'un job d'été ?", "Quanto si guadagna con un lavoro estivo?", "Almeno l'80 % del salario minimo previsto per l'età. Il contratto è per chi ha da 15 a 27 anni, durante le vacanze scolastiche, al massimo 2 mesi o 346 ore all'anno. Deve essere scritto e firmato al più tardi il primo giorno."],
      ["Combien touche un étudiant avec l'aide de l'État luxembourgeois ?", "Quanto riceve uno studente dallo Stato lussemburghese?", "Per il 2026/2027 la borsa di base è di 1.289 euro a semestre. Secondo la situazione si aggiungono una borsa di mobilità di 1.686 euro, una borsa sociale fino a 2.500 euro e una borsa familiare di 307 euro, sempre a semestre. C'è inoltre un prestito di 3.250 euro a semestre, senza obbligo di accettarlo."]]
  },
  couple: {
    fichier: "matrimonio-e-unione", titre: "Matrimonio e unione registrata (PACS)", seo: "Sposarsi o fare un PACS in Lussemburgo: documenti e tasse", theme: "Famiglia",
    resume: "Due forme, due calendari fiscali: il matrimonio dà la classe 2 dal primo anno, l'unione solo dopo un anno civile completo.",
    corps: [
      "In Lussemburgo una coppia può rendere ufficiale la situazione in due modi: il matrimonio civile o la dichiarazione di unione, che tutti chiamano PACS. Entrambi si fanno in comune e sono aperti a tutti, qualunque siano il sesso e la nazionalità. La differenza che sorprende di più è il calendario delle tasse, molto favorevole agli sposati e più lento per i partner.",
      { h: "Sposarsi: presentare i documenti presto" },
      "Il matrimonio si prepara allo stato civile del comune in cui vive uno dei due. I documenti vanno presentati al più tardi un mese prima della data scelta, e si consiglia di andarci due o tre mesi prima. Poi il comune pubblica un avviso per dieci giorni, e il matrimonio deve avvenire entro dodici mesi.",
      "A richiedere tempo sono i documenti dall'estero. Servono un atto di nascita integrale di meno di sei mesi e una prova di stato libero, che per uno straniero è un certificato di capacità matrimoniale. Ogni documento che non è in francese, tedesco o inglese va tradotto da un traduttore giurato. L'elenco esatto cambia secondo la nazionalità e il comune: lo chieda prima di ordinare qualsiasi cosa.",
      { h: "L'unione: semplice, se vivete insieme" },
      "La dichiarazione si fa in due, di persona, nel comune della vostra casa comune. Ognuno deve risiedere legalmente in Lussemburgo e non essere già sposato o in un'altra unione. L'ufficiale dà un certificato a ciascuno e trasmette la dichiarazione al registro civile entro tre giorni. È questa iscrizione che rende l'unione valida verso gli altri. Un accordo sui beni si può fare allora o più tardi, e non è obbligatorio. La dichiarazione dà diritto a un giorno di congedo straordinario.",
      "Un'unione fatta all'estero non va rifatta. Se vivete insieme legalmente in Lussemburgo, potete chiederne l'iscrizione al registro civile (répertoire civil), tenuto dal Parquet général. Non è un obbligo, ma senza non potete far valere gli effetti sociali e di diritto del lavoro. Per le tasse non è richiesta: basta un documento dell'autorità straniera che prova che l'unione è esistita tutto l'anno. I documenti di un altro Stato dell'Unione sono accettati senza apostille, quelli di altri Paesi devono avere l'apostille o la legalizzazione. Un matrimonio fatto all'estero si prova con l'atto di matrimonio, che il comune chiede già alla dichiarazione di arrivo.",
      { h: "Le tasse: subito per gli sposati, più tardi per i partner" },
      "I coniugi residenti sono tassati insieme in classe 2 dall'anno del matrimonio: chi si sposa a dicembre è in classe 2 per tutto l'anno. Possono anche scegliere insieme la tassazione individuale, che conviene solo in casi particolari e va calcolata prima.",
      "Per i partner nulla è automatico. La tassazione congiunta è data solo su domanda di entrambi, con due condizioni: l'unione è esistita dal 1º gennaio al 31 dicembre dell'anno in questione, e avete vissuto nella stessa casa per tutto quell'anno. L'anno della dichiarazione è quindi sempre escluso, come quello in cui finisce. Chi fa il PACS a febbraio 2026 può chiedere la classe 2 solo per il 2027, nella dichiarazione presentata nel 2028 e firmata da entrambi.",
      "Altri due effetti. Il partner superstite può chiedere una pensione di reversibilità come un coniuge. Per le successioni, invece, i partner sono trattati come sposi solo se la dichiarazione è iscritta da almeno tre anni il giorno della morte. Un incontro con il notaio resta utile."
    ],
    aRetenir: ["Sposati: classe 2 dall'anno del matrimonio, qualunque sia la data.", "Partner: tassazione congiunta su domanda, dopo un anno civile completo di unione e di casa comune.", "Un'unione straniera si iscrive al registro civile per avere effetti sociali; per le tasse basta un certificato straniero."],
    faq: [["Comment se marier au Luxembourg ?", "Come sposarsi in Lussemburgo?", "Nel comune in cui vive uno dei due. Presenti i documenti almeno un mese prima, e ci vada due o tre mesi prima: le carte dall'estero richiedono tempo. Servono un atto di nascita di meno di sei mesi e una prova che non è già sposato."],
      ["Comment faire un PACS au Luxembourg ?", "Come fare un PACS in Lussemburgo?", "Andate in due, di persona, nel comune in cui vivete insieme. Bisogna risiedere legalmente in Lussemburgo e non essere né sposati né in un'altra unione. Ognuno riceve un certificato. La tassazione a due arriva solo dopo un anno civile completo."],
      ["Je me suis marié à l'étranger, comment le faire reconnaître ici ?", "Mi sono sposato all'estero: come farlo riconoscere qui?", "Andate insieme in comune con l'atto di matrimonio, autenticato secondo le regole del Paese in cui vi siete sposati. Se non è in francese, tedesco o inglese, lo faccia tradurre. Avvisi poi il datore di lavoro, la CNS e il fisco se la Sua situazione cambia."],
      ["Comment faire venir mes parents au Luxembourg ?", "Come far venire i miei genitori in Lussemburgo?", "Cittadino dell'Unione: i Suoi genitori hanno diritto di soggiorno se sono a Suo carico. Cittadino di un altro Paese: il ministro può concederlo se sono a Suo carico e senza sostegno familiare nel loro Paese. I documenti devono provare questa dipendenza."],
      ["Change-t-on de nom après le mariage ?", "Si cambia nome dopo il matrimonio?", "Ufficialmente no: ognuno tiene il proprio. Può usare quello del coniuge nella vita di tutti i giorni e far aggiungere in comune « époux de » o « épouse de » sui Suoi documenti. Per cambiare davvero nome, un lussemburghese si rivolge al Ministero della Giustizia; gli altri, al Paese d'origine."]]
  },
  emploi: {
    fichier: "cercare-lavoro", titre: "Cercare lavoro", seo: "Lavorare in Lussemburgo: ADEM, curriculum, lingue e diplomi", theme: "Lavoro",
    resume: "Un mercato molto internazionale, dove i posti liberi vanno dichiarati al servizio pubblico per l'impiego.",
    corps: [
      "L'ADEM (Agence pour le développement de l'emploi) è il servizio pubblico per l'impiego. Iscriversi dà accesso a un accompagnamento, a corsi e, a certe condizioni, all'indennità di disoccupazione. Basta un dettaglio per convincersi: i datori di lavoro sono tenuti per legge a dichiararle i posti liberi, e così ha offerte che non sempre girano altrove.",
      "Il mercato è molto internazionale. Una gran parte dei dipendenti arriva ogni giorno dalla Francia, dal Belgio e dalla Germania. C'è quindi più concorrenza per ogni posto, e parlare più lingue è un vero criterio di scelta. I settori più attivi sono la finanza, la tecnologia, la logistica, la sanità e le istituzioni europee.",
      "La candidatura è sobria, in francese o in inglese secondo il datore di lavoro. Scriva il Suo livello in ogni lingua, e non un elenco senza dettagli: è la prima cosa che il selezionatore cerca.",
      { h: "Le istituzioni europee e lo Stato" },
      "Più di 14.000 persone lavorano in Lussemburgo per le istituzioni europee. Ci si entra con un concorso, con un'iscrizione permanente per un contratto, o rispondendo a un'offerta. Bisogna essere cittadini dell'Unione e conoscere due delle sue lingue ufficiali.",
      "Lo Stato lussemburghese apre la maggior parte dei posti ai cittadini dell'Unione, ma chiede il lussemburghese, il francese e il tedesco. La polizia, l'esercito, la magistratura e, in linea di principio, i ministeri restano riservati ai lussemburghesi.",
      { h: "Un titolo di studio ottenuto all'estero" },
      "Ci sono due procedure da non confondere. Il riconoscimento accademico iscrive il Suo titolo universitario nel registro dei titoli: permette di usare il titolo e ne indica il livello. Il riconoscimento professionale serve per le professioni regolamentate, prima dell'autorizzazione del ministero competente. Ognuno costa 75 euro. I titoli dell'Università del Lussemburgo e i BTS lussemburghesi sono riconosciuti automaticamente."
    ],
    aRetenir: ["L'iscrizione all'ADEM dà accesso a offerte non pubblicate altrove.", "Indicare il livello raggiunto in ogni lingua.", "Più concorrenza per via delle regioni vicine."],
    faq: [["Comment trouver un travail au Luxembourg ?", "Come trovare lavoro in Lussemburgo?", "Si iscriva all'ADEM, il servizio pubblico per l'impiego: i datori di lavoro devono dichiararle i posti liberi. Scriva il curriculum in francese o in inglese secondo il datore di lavoro, con il Suo livello in ogni lingua. Sanità, finanza, logistica e informatica assumono molto."],
      ["Quel travail trouver sans diplôme au Luxembourg ?", "Che lavoro si trova senza diploma in Lussemburgo?", "Le pulizie, la cucina, il lavaggio dei piatti, gli scaffali e il verde pubblico hanno centinaia di offerte all'anno. Anche lo Stato assume persone senza formazione richiesta. Nelle pulizie la concorrenza è forte: si iscriva all'ADEM e indichi le lingue che parla."],
      ["Quel CV faire pour le Luxembourg ?", "Che curriculum fare per il Lussemburgo?", "Un curriculum sobrio, in francese o in inglese secondo il datore di lavoro. Scriva il Suo livello in ogni lingua: è la prima cosa che il selezionatore cerca."],
      ["Quels métiers recrutent le plus au Luxembourg ?", "Quali mestieri sono più richiesti in Lussemburgo?", "In un anno, fino alla fine di novembre 2026, i datori di lavoro hanno cercato soprattutto informatici, contabili, addetti alle pulizie, personale di cucina e segretari. Infermieri, educatori e giuristi sono tra i venti mestieri in cui manca personale."],
      ["Mon diplôme étranger est-il reconnu au Luxembourg ?", "Il mio titolo di studio straniero è riconosciuto?", "Non sempre automaticamente. Per usare il titolo, iscriva un titolo universitario nel registro dei titoli: 75 euro per titolo. Per una professione regolamentata serve un riconoscimento professionale e poi un'autorizzazione. Sono due domande distinte."],
      ["Faut-il être luxembourgeois pour travailler dans la fonction publique ?", "Bisogna essere lussemburghesi per lavorare nel pubblico?", "Non sempre. La maggior parte dei posti è aperta ai cittadini dell'Unione, tranne la polizia, l'esercito, la magistratura e, in linea di principio, i ministeri. Bisogna soprattutto conoscere il lussemburghese, il francese e il tedesco: B2 in una lingua, B1 nelle altre due."]]
  },
  separation: {
    fichier: "separazione-e-divorzio", titre: "Separazione e divorzio", seo: "Divorzio in Lussemburgo: le due forme, avvocato, casa e figli", theme: "In caso di difficoltà",
    resume: "Due forme di divorzio, un avvocato quasi sempre necessario, e misure provvisorie possibili fin dall'inizio.",
    corps: [
      "Il Lussemburgo conosce due forme di divorzio. La scelta dipende da una sola domanda: siete d'accordo su tutto?",
      { h: "D'accordo su tutto: il mutuo consenso" },
      "Non ci sono condizioni di età né di durata del matrimonio. Un notaio fa l'inventario e la divisione dei beni, se ce ne sono. Poi un avvocato (avocat à la Cour) o un notaio scrive un accordo: la casa di ciascuno, l'autorità parentale, dove vivono i figli, i contributi e gli assegni.",
      { h: "Senza accordo: la rottura irrimediabile" },
      "Uno dei coniugi, o entrambi, si rivolge al giudice della famiglia tramite un avvocato (avocat à la Cour). Sono convocati entro 15 giorni dal deposito dei documenti, a un'udienza fissata al più tardi un mese e otto giorni dopo. Gli atti stranieri devono essere recenti e tradotti da un traduttore giurato, e legalizzati se vengono da un'autorità straniera.",
      { h: "In attesa della sentenza" },
      "Il tribunale può fissare in ogni momento misure provvisorie: chi resta nella casa, dove vivono i figli, quale assegno si versa. Una mediazione familiare è possibile, e il giudice può dare fino a un mese per informarsi.",
      "La separazione personale (séparation de corps) mette fine all'obbligo di vivere insieme, ma non al matrimonio. Pensi anche alle tasse: un divorzio cambia la classe, ma non subito."
    ],
    aRetenir: ["Accordo completo: un accordo scritto da avvocato o notaio.", "Disaccordo: avvocato e giudice della famiglia.", "Misure provvisorie possono proteggere fin dall'inizio."],
    faq: [["Qui garde le logement en cas de divorce ?", "Chi tiene la casa in caso di divorzio?", "Se è sposato e vive con Lei un figlio di meno di 12 anni, può chiedere al giudice di restare nella casa. È possibile anche se appartiene all'altro, per due anni al massimo, versandogli un'indennità. Durante la procedura, il giudice può anche decidere chi abita dove."],
      ["Comment divorcer au Luxembourg ?", "Come divorziare in Lussemburgo?", "Se siete d'accordo su tutto, un avvocato o un notaio scrive un accordo di divorzio per mutuo consenso. Altrimenti un avvocato si rivolge al giudice della famiglia. Il tribunale può fissare misure provvisorie per la casa, i figli e gli assegni."]]
  },
  deces: {
    fichier: "dopo-un-decesso", titre: "Dopo la morte di un familiare", seo: "Decesso in Lussemburgo: cosa fare, permessi, aiuti e successione", theme: "In caso di difficoltà",
    resume: "Cosa si fa nei primi giorni, chi avvisare dopo, e gli aiuti che bisogna chiedere.",
    corps: [
      "Non deve fare tutto da solo: l'impresa di pompe funebri può dichiarare il decesso al Suo posto.",
      { h: "I primi giorni" },
      "Il medico rilascia un certificato. Il decesso si dichiara nel comune in cui è avvenuto, con questo certificato e i documenti della persona. Il comune consegna l'atto di morte e i permessi per il trasporto e la sepoltura. Chieda più copie dell'atto: quasi tutti gli uffici ne vogliono una.",
      "Un dipendente ha diritto a un congedo straordinario: 3 giorni per un coniuge, un partner, un genitore, un suocero o un figlio, 5 giorni per un figlio minorenne, 1 giorno per un nonno, un nipote, un fratello o una sorella.",
      { h: "Chi avvisare" },
      "La cassa malattia, la cassa pensioni, il datore di lavoro, la banca, le assicurazioni, la scuola dei figli, e il consolato se la persona era straniera. Per la banca e per un veicolo a suo nome, un notaio deve preparare un atto che prova chi sono gli eredi (acte de notoriété).",
      { h: "Cosa bisogna chiedere" },
      "L'indennità funeraria (indemnité funéraire) è di 1.289,91 euro all'indice attuale, nel limite delle spese pagate. Mandi le fatture pagate alla cassa malattia della persona, con un estratto dell'atto di morte. La pensione di reversibilità del coniuge o del partner non è automatica: si chiede alla cassa nazionale delle pensioni, a certe condizioni.",
      { h: "La successione" },
      "La dichiarazione di successione si presenta all'Administration de l'enregistrement entro 6 mesi da un decesso in Lussemburgo. Il termine è di 8 mesi se il decesso è avvenuto in un altro Paese d'Europa, e più lungo oltre. Per le tasse, un vedovo o una vedova tiene la classe 2 per tre anni, poi passa in classe 1a."
    ],
    aRetenir: ["Dichiarare nel comune del decesso, con il certificato del medico.", "Pensione di reversibilità e indennità funeraria: bisogna chiederle.", "Dichiarazione di successione: 6 mesi per un decesso in Lussemburgo."],
    faq: [["Un proche est décédé, que faut-il faire ?", "È morto un familiare: cosa devo fare?", "Dichiari il decesso nel comune in cui è avvenuto, con il certificato del medico. Le pompe funebri possono farlo per Lei. Chieda più copie dell'atto, poi avvisi la cassa malattia, la cassa pensioni, il datore di lavoro e la banca."],
      ["Combien de jours de congé pour un décès ?", "Quanti giorni di permesso per un lutto?", "Tre giorni per un coniuge, un partner, un genitore, un suocero o un figlio. Cinque giorni per un figlio minorenne. Un giorno per un nonno, un nipote, un fratello o una sorella. Questi giorni non si tolgono dalle ferie ordinarie."],
      ["Qui aide à payer un enterrement ?", "Chi aiuta a pagare un funerale?", "La cassa malattia della persona versa al massimo 1.289,91 euro a chi ha pagato. Le mandi le fatture pagate e un estratto dell'atto di morte. L'importo copre la bara, il trasporto, la tomba, la cremazione e le tasse del comune. Chieda due preventivi e le tariffe del Suo comune."],
      ["Mes enfants paieront-ils un impôt sur mon héritage ?", "I miei figli pagheranno una tassa sulla mia eredità?", "Non sulla parte che la legge dà loro: l'aliquota è dello 0 %. Se un testamento dà a uno più della sua parte, paga il 2,5 o il 5 % su quello che riceve in più. Anche senza tasse, bisogna presentare una dichiarazione, entro 6 mesi se il decesso avviene in Lussemburgo."],
      ["Comment faire un testament ?", "Come fare testamento?", "Il più semplice: lo scriva tutto a mano, con data e firma. Scritto al computer non vale nulla. Perché si ritrovi, lo iscriva nel registro delle ultime volontà: 10 € online, 20 € su carta. Può anche farlo da un notaio."]]
  },
  handicap: {
    fichier: "disabilita-e-assistenza", titre: "Disabilità e non autosufficienza", seo: "Disabilità in Lussemburgo: tessere, parcheggio, assistenza", theme: "Salute",
    resume: "Tessere d'invalidità, parcheggio, trasporto su prenotazione, assicurazione dipendenza: cosa esiste e dove chiederlo.",
    corps: [
      "Ogni aiuto ha la sua domanda, e nessuno arriva da solo. Due sono aperti anche ai frontalieri.",
      { h: "La tessera d'invalidità o di priorità" },
      "È gratuita, per chi ha un'invalidità di almeno il 30 % e vive o lavora regolarmente in Lussemburgo. La tessera A va dal 30 al 49 % di invalidità fisica, la tessera B comincia dal 50 %. La tessera C è per chi non può spostarsi senza un'altra persona, e dà gli stessi diritti a quella persona. La tessera di priorità garantisce un posto a sedere e la precedenza nelle file.",
      "Il modulo si manda in due copie al ministère des Affaires intérieures, con due foto e un documento d'identità. Un frontaliero aggiunge un certificato di lavoro. Non serve un certificato medico: il controllo medico La contatta dopo. Con una tessera B o C non paga la tassa sull'auto, se lo chiede.",
      { h: "Parcheggiare e spostarsi" },
      "La tessera blu di parcheggio dà accesso ai posti riservati, in Lussemburgo e in tutta l'Unione. Si chiede al Ministero della Mobilità, con un certificato medico di meno di tre mesi. Bisogna vivere nel Paese, e la disabilità deve in linea di principio durare più di sei mesi.",
      "Adapto è un trasporto gratuito su prenotazione, dai 12 anni, per chi vive nel Paese e non può in modo definitivo usare i trasporti pubblici. Un problema passeggero, come una gamba rotta, non dà diritto.",
      { h: "L'assicurazione dipendenza" },
      "L'assicurazione dipendenza (assurance dépendance) paga l'aiuto di un'altra persona per lavarsi, andare in bagno, mangiare, vestirsi o muoversi. Bisogna aver bisogno di almeno tre ore e mezza di aiuto a settimana, per più di sei mesi. L'età e il reddito non contano. L'aiuto viene da un professionista, pagato direttamente dalla CNS, o da un familiare, e allora ogni mese è versata una somma.",
      "Può anche pagare apparecchi e l'adattamento della casa, fino a 35.000 euro. Non compri nulla prima dell'accordo: dopo non c'è rimborso.",
      "Mandi il modulo alla CNS, con la relazione del Suo medico, gratuita per Lei. Un valutatore prende poi appuntamento. In caso di rifiuto ha 40 giorni per opporsi, per raccomandata.",
      "Un frontaliero assicurato in Lussemburgo può ricevere la somma mensile. Le cure e gli apparecchi si chiedono alla cassa malattia del Paese in cui vive."
    ],
    aRetenir: ["Tessera d'invalidità: gratuita, anche per i frontalieri.", "Assicurazione dipendenza: da tre ore e mezza di aiuto a settimana, senza condizioni di età o di reddito.", "Aspetti l'accordo prima di comprare apparecchi o fare lavori."],
    faq: [["Mon parent âgé ne peut plus vivre seul, quelles solutions ?", "Mio padre o mia madre non può più vivere da solo: che soluzioni ci sono?", "Prima un aiuto a casa: l'assicurazione dipendenza può pagare cure e ore di aiuto. Se serve una struttura, ci sono case per anziani e alloggi assistiti, dove si tiene la propria casa. Chieda più prezzi e si iscriva a più liste. Se la pensione non basta, lo Stato può pagarne una parte."],
      ["La maison de retraite est trop chère, existe-t-il une aide ?", "La casa di riposo è troppo cara: c'è un aiuto?", "Sì, il complemento per persone anziane, versato dal fondo nazionale di solidarietà (FNS). Aiuta a pagare una struttura o un alloggio assistito, se sono autorizzati, quando il reddito non basta. L'importo dipende dal prezzo della camera e dalle risorse della persona e del coniuge. Lo chieda appena ha un posto."],
      ["Comment obtenir une carte d'invalidité ?", "Come ottenere una tessera d'invalidità?", "È gratuita, dal 30 % di invalidità, per chi vive o lavora in Lussemburgo. Mandi il modulo in due copie al ministère des Affaires intérieures, con due foto e un documento d'identità. Non serve un certificato medico."],
      ["Comment demander l'assurance dépendance ?", "Come chiedere l'assicurazione dipendenza?", "Mandi il modulo alla CNS, con la relazione del Suo medico, gratuita per Lei. Bisogna aver bisogno di almeno tre ore e mezza di aiuto a settimana, per più di sei mesi. Un valutatore prende poi appuntamento."]]
  },
  langues: {
    fichier: "imparare-le-lingue", titre: "Lingue e integrazione", seo: "Lingue in Lussemburgo: quali servono e dove seguire corsi", theme: "Ambientarsi",
    resume: "Tre lingue amministrative, molto inglese al lavoro, e corsi pubblici per adulti.",
    corps: [
      "Il Paese funziona con tre lingue amministrative. Il francese domina negli uffici e nei negozi, il tedesco nella stampa e nella scuola elementare, il lussemburghese nella vita sociale e nelle associazioni. L'inglese si è imposto nella finanza e nelle istituzioni europee, al punto che ci si può lavorare a lungo senza parlare le altre tre.",
      "C'è però un limite netto: il lussemburghese è indispensabile per la naturalizzazione e per molti impieghi pubblici o a contatto con il pubblico. Se è nei Suoi progetti, cominci presto: raggiungere il livello richiede tempo.",
      "L'istituto nazionale delle lingue, INLL, offre corsi per adulti in dieci lingue, tra cui lussemburghese, francese, tedesco e inglese. Organizza anche l'esame di lussemburghese richiesto per la naturalizzazione: livello B1 nell'ascolto, A2 nel parlato. Anche i comuni e il servizio di formazione degli adulti offrono corsi, a volte più vicini a casa."
    ],
    aRetenir: ["Tre lingue amministrative, più l'inglese al lavoro.", "La naturalizzazione dipende dal lussemburghese.", "Corsi per adulti all'INLL e nei comuni."],
    faq: [["Peut-on trouver un travail sans parler français ?", "Posso trovare lavoro senza parlare francese?", "Sì, in certi mestieri. L'inglese è molto presente nelle imprese internazionali. Molti posti chiedono però il francese o il tedesco, e il pubblico impiego spesso le tre lingue del Paese."],
      ["Comment apprendre le luxembourgeois gratuitement en ligne ?", "Come imparare il lussemburghese gratis online?", "Usi LLO.LU, il sito dello Stato, al computer o sul telefono. È gratuito e funziona in francese, tedesco, inglese o lussemburghese. Un test facoltativo Le dice da quale livello cominciare."],
      ["Puis-je apprendre le luxembourgeois pendant mes heures de travail ?", "Posso imparare il lussemburghese durante l'orario di lavoro?", "Sì, con il congedo linguistico (congé linguistique): fino a 200 ore pagate, in due parti da 80 a 120 ore, dopo 6 mesi presso lo stesso datore di lavoro. Mandi la domanda al Ministero del Lavoro prima dell'inizio del corso."],
      ["Un adulte qui lit ou écrit mal peut-il prendre des cours gratuits ?", "Un adulto che legge o scrive male può seguire corsi gratuiti?", "Sì, lo Stato offre corsi gratuiti per leggere, scrivere, calcolare e usare un computer. Ci sono in francese, tedesco, portoghese o lussemburghese, da 2 a 6 ore a settimana. Si può cominciare durante l'anno. Chiami l'80 02 99 99: è gratuito e anonimo."],
      ["Comment rencontrer du monde au Luxembourg ?", "Come conoscere gente in Lussemburgo?", "I corsi di lingua del Suo comune sono un buon inizio: si incontra gente del quartiere. Un'associazione, un club sportivo o il volontariato hanno lo stesso effetto. Qualche frase in lussemburghese aiuta: è la lingua delle associazioni."]]
  },
  vote: {
    fichier: "votare", titre: "Votare e partecipare", seo: "Votare in Lussemburgo da stranieri: elezioni comunali e scadenze", theme: "Ambientarsi",
    resume: "Ogni residente straniero può votare alle comunali, senza durata minima di residenza. Una volta iscritti, il voto è obbligatorio.",
    corps: [
      "Quasi la metà degli abitanti non ha la nazionalità lussemburghese, e molti non sanno di poter votare. Il diritto esiste, ed è ampio per le elezioni comunali. Ma bisogna iscriversi da soli, e l'iscrizione è un impegno.",
      { h: "Comunali: aperte a tutti i residenti" },
      "Le elezioni comunali scelgono il consiglio del Suo comune, che decide su scuole, asili, urbanistica e tasse locali. Da una riforma del 2022, ogni residente straniero può votare, dell'Unione o di fuori, senza durata minima di residenza. La vecchia condizione di cinque anni è sparita. Basta avere diciotto anni il giorno del voto, vivere in Lussemburgo e, se viene da fuori dell'Unione, avere un permesso di soggiorno valido.",
      "L'iscrizione non è automatica per uno straniero: si chiede al comune o su MyGuichet, al più tardi 55 giorni prima del voto, quasi due mesi prima. È qui che il diritto si perde più spesso: l'interesse nasce durante la campagna, quando le liste sono già chiuse.",
      { h: "Una volta iscritti, votare è un obbligo" },
      "Il voto è obbligatorio per tutti gli iscritti, qualunque sia la nazionalità. L'iscrizione vale per le elezioni seguenti finché non chiede la cancellazione. Sono scusati gli elettori con più di 75 anni e chi, al momento del voto, vive in un altro comune.",
      "Non votare senza motivo può costare una multa, da 100 a 250 euro la prima volta, e da 500 a 1.000 euro se succede di nuovo entro cinque anni. Se non può votare, lo scriva al procuratore di Stato (procureur d'État), con le prove. Se sa che sarà assente, chieda al comune il voto per corrispondenza, al più presto dodici settimane e al più tardi 25 giorni prima, o 40 giorni se i documenti vanno spediti all'estero: il voto per procura non esiste.",
      { h: "Europee e legislative" },
      "Alle elezioni europee, i cittadini di un altro Stato dell'Unione che vivono in Lussemburgo possono votare per i sei deputati eletti qui. Anche qui bisogna iscriversi, con la stessa scadenza, e solo la prima volta. Chi vota qui non può votare anche nel Paese d'origine per la stessa elezione. I cittadini di Paesi fuori dall'Unione non hanno questo diritto.",
      "Le elezioni legislative, per la Camera dei deputati, sono riservate a chi ha la nazionalità lussemburghese e diciotto anni. È una delle ragioni pratiche per chiedere la nazionalità, che da parte lussemburghese si può cumulare con quella d'origine.",
      { h: "Le prossime date" },
      "Le prossime legislative sono attese nel 2028, cinque anni dopo quelle di ottobre 2023. Le prossime comunali saranno nel 2029, sei anni dopo quelle di giugno 2023, e anche le europee tornano nel 2029, cinque anni dopo quelle di giugno 2024. Le date esatte sono sul sito ufficiale delle elezioni."
    ],
    aRetenir: ["Comunali: ogni residente straniero può votare, senza durata minima di residenza.", "Iscriversi al più tardi 55 giorni prima del voto.", "Una volta iscritti, il voto è obbligatorio, con multa per chi non vota."],
    faq: [["Je suis étranger, est-ce que je peux voter au Luxembourg ?", "Sono straniero: posso votare in Lussemburgo?", "Alle comunali sì, qualunque sia la nazionalità e senza durata minima di residenza. Alle europee sì, se è cittadino di un altro Stato dell'Unione. Le legislative sono riservate ai lussemburghesi."],
      ["Jusqu'à quand peut-on s'inscrire sur les listes électorales ?", "Fino a quando ci si può iscrivere per votare?", "Al più tardi 55 giorni prima del voto, per le comunali e per le europee. Si chiede al comune o online. L'iscrizione vale poi per le elezioni seguenti."],
      ["Le vote est-il vraiment obligatoire pour un étranger inscrit ?", "Il voto è davvero obbligatorio per uno straniero iscritto?", "Sì, qualunque sia la nazionalità. Non votare senza motivo può costare da 100 a 250 euro, e da 500 a 1.000 euro se succede di nuovo entro cinque anni. Chi ha più di 75 anni è scusato."]]
  },
  reclamation: {
    fichier: "reclami", titre: "Contestare una fattura o un servizio", seo: "Reclami in Lussemburgo: contestare una fattura, mediazione gratis", theme: "In caso di difficoltà",
    resume: "Scriva prima all'impresa. La mediazione, gratuita, viene dopo, e l'ente dipende dal settore.",
    corps: [
      "Che si tratti di una fattura del telefono, dell'energia o di un servizio finanziario, funziona sempre allo stesso modo, e comincia per iscritto.",
      { h: "Prima scrivere, sempre" },
      "Tutti gli enti di mediazione chiedono di contattare prima l'impresa. L'autorità di regolazione (ILR) e quella delle assicurazioni (Commissariat aux assurances) esigono un reclamo scritto, rimasto senza risposta o con una risposta insoddisfacente. Per la prima vale anche un'e-mail. Una telefonata non lascia traccia: scriva anche dopo una chiamata.",
      { h: "A chi rivolgersi dopo" },
      "Per telecomunicazioni, elettricità, gas e posta, la mediazione è dell'ILR ed è gratuita. Consiglia di lasciare circa due settimane all'impresa per rispondere.",
      "Per un'assicurazione, il Commissariat aux assurances offre una procedura gratuita se l'assicuratore non ha dato una risposta soddisfacente entro 90 giorni. La domanda si fa entro un anno dal reclamo. Per una banca, l'ente è la CSSF.",
      "Per le altre liti di consumo c'è il servizio nazionale del mediatore del consumo (Médiateur de la consommation), anch'esso gratuito. Alleghi sempre il reclamo e l'eventuale risposta."
    ],
    aRetenir: ["Una telefonata non vale come reclamo scritto.", "Telecomunicazioni, elettricità, gas e posta: la mediazione dell'ILR è gratuita.", "Assicurazioni: il Commissariat aux assurances, dopo 90 giorni senza risposta soddisfacente.", "Per le altre liti, il Médiateur de la consommation."],
    faq: [["Je ne suis pas d'accord avec une décision de l'administration, que faire ?", "Non sono d'accordo con una decisione di un ufficio pubblico: cosa fare?", "Scriva all'ufficio che ha deciso, con le Sue ragioni e le prove: è gratuito e senza avvocato. Lo faccia presto, entro tre mesi, per conservare il diritto di andare al tribunale amministrativo. Anche l'Ombudsman aiuta gratis, ma chiamarlo non ferma questo termine. Per le tasse e certe autorizzazioni il termine è diverso: legga la fine della lettera."],
      ["Vers qui se tourner en cas de litige avec un professionnel ?", "A chi rivolgersi in caso di lite con un'impresa?", "Telecomunicazioni, elettricità, gas e posta: l'ILR. Un'assicurazione: il Commissariat aux assurances. Altre liti di consumo: il Médiateur de la consommation. È gratuito. Scriva prima all'impresa e conservi una copia."],
      ["Mon vol est annulé ou en retard, à quoi ai-je droit ?", "Il mio volo è cancellato o in ritardo. A cosa ho diritto?", "Volo cancellato: sceglie tra il rimborso e un altro volo. Se è stato avvisato meno di 2 settimane prima, ha anche diritto a 250, 400 o 600 euro secondo la distanza, salvo circostanze straordinarie. Lo stesso vale per un ritardo di 3 ore o più. Scriva prima alla compagnia. Senza una buona risposta dopo 2 mesi, si rivolga alla protezione dei consumatori (Direction de la protection des consommateurs) se partiva dal Lussemburgo."]]
  },
  assurance_habitation: {
    fichier: "assicurazione-casa", titre: "Assicurare la casa", seo: "Assicurazione casa in Lussemburgo: quando farla, cosa confrontare", theme: "Casa",
    resume: "Richiesta prima della consegna delle chiavi, e da confrontare sulle garanzie più che sul prezzo.",
    corps: [
      "Il certificato di assicurazione è chiesto prima della consegna delle chiavi, da un proprietario come da una banca in caso di acquisto. Fa parte dei documenti della firma, come la cauzione.",
      { h: "Cosa copre davvero un contratto" },
      "La base abituale unisce incendio, danni d'acqua, furto, rottura di vetri e responsabilità civile, che copre i danni causati ad altri, anche dai figli. Le differenze sono soprattutto nei massimali, nelle franchigie e nelle esclusioni.",
      { h: "I quattro punti da confrontare" },
      "Guardi prima la franchigia, cioè la parte a Suo carico per ogni danno. Poi se i beni sono pagati al valore a nuovo o tolta l'usura. Verifichi il massimale per gli oggetti di valore, spesso molto più basso. Infine le esclusioni quando la casa resta vuota a lungo.",
      { h: "I documenti da chiedere prima di firmare" },
      "Tre documenti descrivono il contratto, e il preventivo non è tra questi. Il primo è il documento informativo standard, due pagine con lo stesso formato in tutta l'Unione. Le condizioni generali descrivono garanzie, franchigie ed esclusioni per tutti. Le condizioni particolari dicono ciò che riguarda Lei, e prevalgono in caso di differenza. Li chieda tutti e tre e legga prima le esclusioni.",
      { h: "Se compra" },
      "La banca chiederà anche un'assicurazione sul debito residuo (assurance solde restant dû), che rimborsa il prestito in caso di morte. Non è obbligato a farla presso la banca che presta: confrontare più assicuratori fa spesso risparmiare diverse migliaia di euro.",
      { h: "Disdire" },
      "La legge permette di disdire il contratto ogni anno, con trenta giorni di preavviso prima della scadenza del premio. Mandi una raccomandata, o consegni la lettera contro ricevuta."
    ],
    aRetenir: ["Il certificato è chiesto prima della consegna delle chiavi.", "Confrontare franchigie, valore a nuovo, massimali ed esclusioni.", "Chiedere le condizioni generali, non solo il preventivo."],
    faq: [["Faut-il une assurance pour louer un logement ?", "Serve un'assicurazione per affittare una casa?", "In pratica sì: il proprietario chiede il certificato prima di dare le chiavi. Copre incendio, acqua, furto e danni causati ad altri. Confronti ciò che resta a Suo carico e ciò che è escluso, non solo il prezzo."],
      ["On m'a volé mon vélo ou mon téléphone, que faire ?", "Mi hanno rubato la bicicletta o il telefono: cosa fare?", "Faccia presto denuncia, su MyGuichet o in un commissariato. Online è possibile se non conosce il ladro e se non ci sono stati violenza né feriti. Alleghi una foto o la fattura. Per l'assicurazione aspetti la copia del verbale mandata dal Parquet: è l'unico documento che accetta."]]
  },
  assurance_auto: {
    fichier: "assicurazione-auto", titre: "Assicurare l'auto", seo: "Assicurazione auto in Lussemburgo: bonus, incidente, velocità", theme: "Spostarsi",
    resume: "Obbligatoria prima di guidare, e lo storico del vecchio assicuratore vale denaro.",
    corps: [
      "L'assicurazione di responsabilità civile è obbligatoria per ogni veicolo immatricolato, e il certificato è chiesto all'immatricolazione. Si fa quindi prima, non dopo.",
      { h: "Lo storico dei sinistri è un diritto" },
      "Ciò che pesa di più sul prezzo è il Suo storico. Il documento si chiama relevé d'information in Francia, attestation de sinistralité in Belgio e certificat bonus-malus in Lussemburgo: è lo stesso. Dalla direttiva europea del 2021, il Suo assicuratore deve darglielo entro quindici giorni, e copre almeno gli ultimi cinque anni. Un assicuratore di un altro Stato dell'Unione deve tenerne conto come di un documento nazionale.",
      "Lo chieda prima di disdire. Un contratto lussemburghese si disdice ogni anno, per raccomandata o contro ricevuta, trenta giorni prima della scadenza del premio.",
      { h: "Se non ha mai avuto un contratto a Suo nome" },
      "È il caso di chi guidava l'auto di un familiare senza essere iscritto nel contratto. Lo storico è del titolare e nomina solo i conducenti iscritti: quello del Suo familiare non parla di Lei.",
      "Comincia allora dal grado neutro della scala lussemburghese, che va da -3 a 22 e dove il grado 11 è il prezzo di base. Non blocca nulla: conta solo per il prezzo. Può chiedere all'assicuratore del familiare una dichiarazione scritta che guidava senza sinistri, che un assicuratore lussemburghese è libero di accettare o no, e farsi iscrivere come conducente in un contratto.",
      { h: "Cosa distingue i contratti" },
      "Oltre alla responsabilità civile obbligatoria, la copertura completa (tous risques) paga anche i danni alla propria auto. Confronti la franchigia, l'assistenza da casa o solo da una certa distanza, l'auto sostitutiva e la rottura dei vetri. Tutto ciò è nelle condizioni generali, non nel preventivo."
    ],
    aRetenir: ["Assicurazione obbligatoria prima dell'immatricolazione.", "Lo storico va dato entro quindici giorni: è un diritto.", "Senza contratto a Suo nome si parte dal grado neutro, e nulla è bloccato.", "Confrontare franchigia e assistenza, non solo il prezzo."],
    faq: [["J'ai eu un accident de voiture, que faire ?", "Ho avuto un incidente in auto: cosa fare?", "Indossi il giubbotto, accenda le quattro frecce e metta il triangolo. Se c'è un ferito chiami il 112, senza spostarlo. Altrimenti scatti foto, liberi la strada e compili la constatazione amichevole (constat amiable) con l'altro conducente; se rifiuta, chiami la polizia al 113. Avvisi presto l'assicuratore. Se ha danneggiato l'auto o i beni di qualcuno, deve dichiararlo alla polizia. Incidente nel tragitto di lavoro: avvisi anche il datore di lavoro."],
      ["Les pneus d'hiver sont-ils obligatoires ?", "Le gomme invernali sono obbligatorie?", "Sì, appena c'è neve o ghiaccio, senza data fissa, anche per un'auto straniera. Vanno bene le quattro stagioni con la sigla M+S. Ne servono quattro. Altrimenti la multa è di 74 euro."],
      ["Quelles sont les limites de vitesse ?", "Quali sono i limiti di velocità?", "130 km/h in autostrada, 110 con la pioggia, 90 fuori dai centri abitati, 50 dentro, 30 nelle zone 30 e nelle strade ciclabili, 20 nelle zone d'incontro. Un cartello può dire altro."],
      ["Combien d'alcool peut-on boire avant de conduire ?", "Quanto alcol si può bere prima di guidare?", "Il limite è di 0,5 grammi per litro di sangue, e di 0,2 per un neopatentato nel periodo di prova. Oltre: almeno 145 euro e 2 punti. Da 1,2 grammi: tribunale, 6 punti e fino a tre anni di carcere. Il più sicuro è non bere."],
      ["Comment résilier mon assurance auto ou habitation ?", "Come disdire l'assicurazione dell'auto o della casa?", "Una volta all'anno, all'anniversario del contratto, con una raccomandata spedita almeno trenta giorni prima. Se l'avviso del premio non indica la data limite, può ancora disdire fino a sessanta giorni dopo la scadenza. Per l'auto, faccia la nuova assicurazione prima di lasciare la vecchia."]]
  },
  quitter: {
    fichier: "lasciare-il-lussemburgo", titre: "Lasciare il Lussemburgo", seo: "Lasciare il Lussemburgo: comune, tasse, pensione e auto", theme: "Ambientarsi",
    resume: "La partenza si dichiara al comune al più tardi il giorno prima. Tasse, auto e pensione La seguono ancora a lungo.",
    corps: [
      "Lasciare il Paese chiude alcune pratiche con una firma, ma ne lascia altre aperte per un anno o più, soprattutto le tasse. L'ordine conta quanto all'arrivo.",
      { h: "Prima il comune, come all'arrivo" },
      "Dichiari la partenza al Suo comune, al più tardi il giorno prima, allo sportello o su MyGuichet. I documenti richiesti cambiano da un comune all'altro. Conservi una copia: servirà per disdire contratti e provare la data di fine residenza.",
      "Un cittadino di un Paese fuori dall'Unione che parte per più di sei mesi deve anche restituire il permesso di soggiorno, spedendolo alla Direction générale de l'immigration.",
      { h: "Le tasse dell'anno di partenza" },
      "Se parte durante l'anno, è stato residente solo una parte. La trattenuta sullo stipendio è calcolata come se restasse dodici mesi: è spesso troppo alta, e la differenza torna solo se la chiede, con una dichiarazione o un conguaglio annuale (décompte annuel). Può anche chiedere di essere tassato come se fosse stato residente tutto l'anno, provando il reddito completo, il che conviene in certi casi e in altri no.",
      "La scadenza è il 31 dicembre dell'anno seguente. Dopo, una dichiarazione che non era obbligatoria non conta più, e il denaro è perso. Prima di partire dia il nuovo indirizzo all'ufficio delle imposte, tenga un conto che possa ricevere un rimborso, e conservi i certificati di stipendio. Se continua a ricevere redditi dal Lussemburgo, un affitto o uno stipendio per esempio, resta contribuente qui come non residente per quei redditi.",
      { h: "Sicurezza sociale e pensione: nulla è perso" },
      "Gli anni di contributi in Lussemburgo restano Suoi. A suo tempo chiederà la pensione all'ente del Paese in cui vive, che contatta la cassa lussemburghese. Bisogna aver lavorato almeno un anno in Lussemburgo per avere una pensione lussemburghese. Sotto, i mesi contano negli altri Paesi. Conservi la matricola e gli ultimi estratti.",
      "Gli assegni familiari dipendono dal fatto che il figlio viva in Lussemburgo o che un genitore ci lavori. Avvisi subito la Caisse pour l'avenir des enfants, altrimenti dovrà restituire quanto ricevuto in più.",
      { h: "Casa, contratti e auto" },
      "Disdica l'affitto con il preavviso previsto e faccia il verbale di uscita il giorno in cui lascia davvero la casa. Quel giorno legga i contatori di luce e gas: il conto finale deve arrivare entro sei settimane. Internet, assicurazioni e abbonamenti si disdicono per iscritto.",
      "L'esportazione di un'auto immatricolata in Lussemburgo va dichiarata entro cinque giorni lavorativi, con le due parti del certificato di immatricolazione. Altrimenti continua a dovere la tassa sull'auto. Il certificato di esportazione è il documento che chiederà l'altro Paese. Chieda anche lo storico al Suo assicuratore prima di chiudere il contratto."
    ],
    aRetenir: ["Dichiarare la partenza al comune al più tardi il giorno prima, e conservare una copia.", "Le tasse dell'anno di partenza si regolano su domanda, entro il 31 dicembre dell'anno seguente.", "I diritti alla pensione restano e si chiedono più tardi dal Paese di residenza."],
    faq: [["Je pars vivre dans un autre pays, que faire avant de quitter le Luxembourg ?", "Vado a vivere in un altro Paese: cosa fare prima di partire?", "Dichiari la partenza al comune, al più tardi il giorno prima. Disdica l'affitto, la luce, internet e le assicurazioni. Dia il nuovo indirizzo all'ufficio delle imposte: una parte delle tasse spesso torna, se la chiede. Dichiari l'esportazione dell'auto entro cinque giorni lavorativi."],
      ["Est-ce que je récupère mes impôts si je pars du Luxembourg en cours d'année ?", "Recupero le tasse se parto durante l'anno?", "Spesso in parte, ma solo se lo chiede. La trattenuta è calcolata come se restasse tutto l'anno. Il conguaglio passa da una dichiarazione o da un décompte annuel, entro il 31 dicembre dell'anno seguente."],
      ["Est-ce que je perds ma retraite luxembourgeoise si je quitte le pays ?", "Perdo la pensione lussemburghese se lascio il Paese?", "No, i periodi di contributi restano Suoi. La pensione si chiede a suo tempo all'ente del Paese in cui vive. Serve almeno un anno di lavoro in Lussemburgo per una pensione lussemburghese; sotto, i mesi contano negli altri Paesi."]]
  },
  papiers: {
    fichier: "documenti-di-identita", titre: "Carta d'identità, passaporto e documenti persi", seo: "Documenti persi in Lussemburgo: cosa fare, costi e tempi", theme: "Ambientarsi",
    resume: "Dove chiederli, quanto costano, e cosa fare subito in caso di perdita o furto.",
    corps: [
      "Il Lussemburgo rilascia carta d'identità e passaporto ai propri cittadini. Se ha un'altra nazionalità, è il consolato o l'ambasciata del Suo Paese a rinnovare i documenti, anche se vive qui.",
      { h: "La carta d'identità lussemburghese" },
      "È obbligatoria dai 15 anni per un lussemburghese che vive nel Paese. Si chiede di persona al comune, all'accoglienza di Guichet.lu, 33 avenue de la Gare a Lussemburgo, o sul suo autobus itinerante. Calcoli 10 giorni lavorativi, o 3 giorni con la procedura rapida.",
      { h: "Il passaporto lussemburghese" },
      "Si chiede al comune, costa 50 euro per un adulto e vale 10 anni. Ci vogliono 7 giorni lavorativi, o 3 giorni in urgenza, per 150 euro. Ogni bambino ha il suo passaporto. Certi Paesi esigono ancora sei mesi di validità.",
      { h: "Documenti persi o rubati" },
      "Dichiari la perdita o il furto alla polizia, in un commissariato o su MyGuichet. Riceve un certificato, necessario per rifare i documenti. Avvisi anche il comune. Con una carta lussemburghese, avvisi Guichet.lu, che la sospende: ha 7 giorni lavorativi per ritrovarla prima che sia annullata.",
      "Se nel portafoglio c'erano anche le carte bancarie, chiami prima la banca per bloccarle."
    ],
    aRetenir: ["Documenti persi: polizia, poi comune, poi nuova domanda.", "Gli stranieri rinnovano i documenti al loro consolato.", "Un bambino ha il suo passaporto."],
    faq: [["J'ai perdu mon portefeuille ou mes papiers, que faire ?", "Ho perso il portafoglio o i documenti: cosa fare?", "Chiami prima la banca per bloccare le carte. Poi dichiari la perdita o il furto alla polizia, in commissariato o su MyGuichet: il certificato serve per rifare i documenti. Avvisi anche il comune. Per una nuova carta o un passaporto, si rivolga al Suo consolato."],
      ["Comment obtenir un extrait de casier judiciaire ?", "Come ottenere un certificato penale?", "È gratuito: su MyGuichet, per e-mail, per posta o sul posto. Il bollettino n. 3 è il più comune. Il n. 5 serve per lavorare con i bambini. Se non è lussemburghese, mostra solo le condanne in Lussemburgo: possono chiederLe anche quello del Suo Paese."],
      ["Où faire traduire un document officiel ?", "Dove far tradurre un documento ufficiale?", "Da un traduttore giurato: gli uffici di solito accettano solo quelli. Il Ministero della Giustizia pubblica i nomi, lingua per lingua. Chieda il prezzo a più di uno. Prima di pagare, verifichi se serve: un documento in francese, tedesco o inglese è spesso accettato così com'è."],
      ["Où faire légaliser une signature ?", "Dove faccio autenticare una firma?", "Al suo comune o da un notaio. Vada di persona con la carta d'identità o il passaporto, e firmi sul posto: un foglio già firmato è rifiutato. Il comune chiede una piccola tassa. È anche lì che si firma l'autorizzazione per un bambino che viaggia senza i genitori."],
      ["Un autre pays me demande une apostille, où l'obtenir ?", "Un altro paese mi chiede un'apostille. Dove la ottengo?", "Per un documento fatto in Lussemburgo: allo sportello dei passaporti e delle legalizzazioni, oppure online su MyGuichet. Costa 20 euro. Nell'Unione europea, un atto di nascita o di matrimonio lussemburghese non ne ha bisogno. Per un documento fatto all'estero, si rivolga al paese che l'ha emesso."]]
  },
  administration: {
    fichier: "uffici-pubblici", titre: "Come funzionano gli uffici pubblici", seo: "Uffici pubblici in Lussemburgo: cosa è rapido e cosa è su carta", theme: "Ambientarsi",
    resume: "Un Paese piccolo, con persone raggiungibili. Ma la posta e la presenza restano la regola per certe pratiche.",
    corps: [
      "Gli uffici pubblici del Lussemburgo sorprendono in bene la maggior parte di chi arriva. Il Paese è piccolo, e in una visita si ottiene spesso ciò che altrove richiederebbe diverse settimane e tre moduli.",
      { h: "Cosa è rapido" },
      "Molti documenti sono dati subito allo sportello: certificato di residenza, attestato di registrazione, copie autenticate. I comuni lavorano soprattutto su appuntamento, il che evita le code, e rispondono in francese, in tedesco e spesso in inglese. A una telefonata o a un'e-mail risponde di solito una persona che conosce la pratica.",
      { h: "Cosa resta lento, o su carta" },
      "Non tutto è online. Certe pratiche si fanno solo per posta o di persona, come la registrazione di una patente straniera. Altre chiedono un certificato ottenuto altrove: senza dichiarazione al comune, niente certificato di residenza, quindi né chèque-service né iscrizione a scuola. Sono queste catene, più della lentezza, ad allungare l'arrivo. Conoscere l'ordine dei passi aiuta molto.",
      { h: "Tre abitudini utili" },
      "Prenoti online appena possibile, soprattutto all'inizio dell'anno scolastico. Verifichi l'elenco dei documenti sul sito del Suo comune, perché cambia da uno all'altro. E tenga per iscritto ciò che Le dicono: la gentilezza non sostituisce un documento con la data."
    ],
    aRetenir: ["Molti documenti sono dati subito allo sportello.", "È la catena delle pratiche a richiedere tempo, non la loro durata.", "Prenotare presto, e verificare i documenti presso il comune."],
    faq: [["À qui signaler un trou dans la route ou un lampadaire cassé ?", "A chi segnalo una buca nella strada o un lampione rotto?", "Al suo comune. Nella capitale, usi lo strumento Report-It su vdl.lu: la tengono informata del seguito. Può anche chiamare il 4796-3640. La Città cerca di riparare in 48 ore e avvisa il servizio giusto se la strada non è sua."],
      ["J'entends une sirène ou mon téléphone sonne très fort, que faire ?", "Sento una sirena o il telefono suona molto forte. Cosa faccio?", "Forse è una prova: le sirene si provano una volta al mese, di lunedì. Un messaggio di prova lo dice, e non deve fare nulla. Altrimenti legga il messaggio ricevuto e faccia quello che chiede. Tutti gli avvisi sono anche su lu-alert.lu e nell'applicazione gratuita LU-Alert, dove sceglie i luoghi da seguire."]]
  },
  luxtrust: {
    fichier: "luxtrust-e-myguichet", titre: "LuxTrust e MyGuichet", seo: "LuxTrust e MyGuichet: come avere l'accesso online in Lussemburgo", theme: "Ambientarsi",
    resume: "L'identità digitale che apre i servizi online. Molto meno cara passando dalla banca.",
    corps: [
      "LuxTrust è l'identità digitale più usata in Lussemburgo. Dà accesso a MyGuichet.lu, dove si fa la maggior parte delle pratiche, e serve anche a confermare le operazioni bancarie. Non è l'unica chiave: MyGuichet.lu accetta anche la carta d'identità elettronica lussemburghese e l'identificazione eIDAS di altri Paesi europei, e certe pratiche non chiedono accesso.",
      { h: "Averla al prezzo migliore" },
      "La via meno cara è una banca lussemburghese, che spesso la dà gratis ai clienti. Senza un conto qui si ordina direttamente, e si paga. È una ragione in più per aprire presto il conto. Funziona anche la carta d'identità lussemburghese, se i certificati sono stati attivati al momento della domanda: dopo non è più possibile, e scadono dopo cinque anni.",
      { h: "Cosa non si fa online" },
      "Non tutto è online. La registrazione di una patente straniera, per esempio, si fa solo per posta o allo sportello. In compenso il portale permette di seguire una pratica, cosa che una lettera non permette."
    ],
    aRetenir: ["Aprire prima il conto in banca: LuxTrust segue e costa meno.", "Il portale permette di seguire lo stato di una pratica.", "Certe pratiche restano su carta, tra cui la patente."],
    faq: []
  },
  emmenagement: {
    fichier: "entrare-in-casa", titre: "Entrare in casa e arredare", seo: "Entrare in una casa in Lussemburgo: lampade, mobili, piccoli lavori", theme: "Casa",
    resume: "La casa è spesso consegnata senza lampade, e i negozi di quattro Paesi sono raggiungibili in auto.",
    corps: [
      "Due cose sorprendono chi entra in una casa qui: cosa contiene alla consegna delle chiavi, e i negozi di quattro Paesi raggiungibili in auto.",
      { h: "Molte case si affittano senza lampade" },
      "Molte case sono consegnate con i fili al soffitto e nessuna luce montata. Non è un difetto né una dimenticanza, è l'uso qui. Preveda le lampade e il montaggio dal primo giorno, e verifichi il punto nel verbale di entrata, non dopo.",
      { h: "Comprare dalle due parti del confine" },
      "Le catene di mobili ed elettrodomestici hanno negozi dalle due parti del confine, e le promozioni non coincidono. Per una spesa importante conviene spesso confrontare in Belgio, in Francia o in Germania, contando il costo della consegna oltre confine."
    ],
    aRetenir: ["Confrontare i prezzi dalle due parti del confine prima di una spesa importante.", "Prevedere le lampade: raramente sono montate alla consegna delle chiavi."],
    faq: [["Faut-il un permis pour un abri de jardin ou de petits travaux ?", "Serve un permesso per una casetta da giardino o piccoli lavori?", "Chieda sempre al comune prima di cominciare: è lui che fissa l'elenco dei piccoli lavori senza permesso. A gennaio 2025 il Ministero dell'Alloggio ha annunciato che le casette sotto i 12 m² non avrebbero più bisogno di nulla, e quelle da 12 a 20 m² solo di una dichiarazione. Non abbiamo potuto verificare che la regola valga già ovunque."]]
  },
  animaux: {
    fichier: "cani-e-animali", titre: "Cani e altri animali", seo: "Avere un cane in Lussemburgo: registrazione, tassa, guinzaglio", theme: "Famiglia",
    resume: "Un cane si dichiara al comune, con microchip, certificato del veterinario e assicurazione. Segue una tassa annuale, fissata da ogni comune.",
    corps: [
      "In Lussemburgo ogni cane deve essere identificato, dichiarato e assicurato, e paga una tassa annuale. Non è complicato, ma i documenti si raccolgono in un ordine preciso.",
      { h: "Tre passi, in quest'ordine" },
      "Prima il veterinario. Il cane deve avere un microchip, messo da un veterinario autorizzato al più tardi quattro mesi dopo la nascita. Il veterinario rilascia un certificato con razza, sesso, colore, numero del microchip e vaccino contro la rabbia valido.",
      "Poi l'assicurazione. Serve una prova che un contratto di responsabilità civile, con un assicuratore autorizzato in Lussemburgo, copre i danni causati dal cane. Molti contratti familiari lo includono, ma non tutti: chieda un certificato che nomini il cane.",
      "Infine la dichiarazione al comune, con i due certificati. La legge dà quattro mesi dalla nascita. Il comune dà una ricevuta da conservare. Se arriva dall'estero con un cane, ha un mese per dichiararlo: il più semplice è farlo insieme alla Sua dichiarazione di arrivo.",
      { h: "La tassa e i cambiamenti" },
      "Tutti i comuni chiedono una tassa annuale. La legge fissa un minimo di dieci euro, e ogni comune decide l'importo reale. I cani di assistenza e di salvataggio sono esenti. Se il cane muore o si perde durante l'anno, non si rimborsa nulla.",
      "Se cambia comune, ha un mese per dichiarare il cane nel nuovo, con la ricevuta del vecchio. La tassa si paga lì solo dal 1º gennaio seguente, se prova di averla pagata nel precedente. Lo stesso termine vale per chi prende un cane già dichiarato.",
      { h: "Guinzaglio e cani con regole speciali" },
      "Nei centri abitati il cane va al guinzaglio, e anche sui trasporti pubblici, nelle parti comuni degli edifici, nei parcheggi pubblici, nelle stazioni di servizio, sui campi sportivi e sulle piste ciclabili. Fuori deve restare sotto controllo.",
      "Quattro razze sono considerate potenzialmente pericolose: Staffordshire bull terrier, Mastiff, American Staffordshire terrier e Tosa, e i cani simili. Serve un'autorizzazione del ministro dell'Agricoltura prima di prendere il cane, una formazione, un corso con esame il cui diploma vale tre anni, e una seconda dichiarazione entro diciotto mesi dalla nascita. Si informi prima di prendere o portare qui un cane così.",
      { h: "Viaggiare con l'animale" },
      "Per passare un confine nell'Unione con un cane, un gatto o un furetto servono un passaporto europeo per animali, un microchip e un vaccino contro la rabbia valido. Il microchip va messo prima del vaccino. Il primo vaccino è possibile solo dalle dodici settimane, e poi bisogna aspettare almeno ventuno giorni. Un richiamo in ritardo conta come primo vaccino, e l'attesa ricomincia. Per i Paesi fuori dall'Unione si informi diversi mesi prima."
    ],
    aRetenir: ["Microchip, certificato del veterinario, assicurazione, poi dichiarazione al comune.", "Tassa annuale fissata dal comune, almeno dieci euro, senza rimborso.", "Nei centri abitati il guinzaglio è la regola."],
    faq: [["Comment déclarer son chien au Luxembourg ?", "Come dichiarare il cane in Lussemburgo?", "Faccia mettere un microchip e rilasciare un certificato dal veterinario, poi si procuri un certificato di responsabilità civile che copra il cane. Con questi due documenti lo dichiari al Suo comune, che Le dà una ricevuta. Ha quattro mesi dalla nascita, e un mese se arriva dall'estero con lui."],
      ["Mon animal est malade la nuit ou le dimanche, où aller ?", "Il mio animale sta male di notte o di domenica: dove andare?", "Da un veterinario di guardia: il servizio dura dalle 8 alle 8 del giorno dopo. Il Portail Santé rimanda all'associazione dei veterinari, che dice chi è di guardia."],
      ["Mon chien ou mon chat vient d'un pays hors de l'Union européenne, que faut-il ?", "Il mio cane o gatto viene da fuori dell'Unione: cosa serve?", "Un microchip, un vaccino contro la rabbia fatto almeno 21 giorni prima della partenza, e un certificato del veterinario ufficiale. Per certi Paesi serve anche un esame del sangue e poi 3 mesi di attesa: cominci presto. Un animale senza documenti in regola può essere sequestrato."],
      ["J'ai trouvé ou perdu un chat ou un chien, que faire ?", "Ho trovato o perso un gatto o un cane. Cosa faccio?", "Faccia leggere il microchip da un veterinario o in un rifugio: cani e gatti devono essere identificati, e il microchip porta al proprietario. Se è ferito o in pericolo, chiami il 112. Se ha perso il suo, avvisi i rifugi, i veterinari e la polizia. Anche l'associazione Sichhënn.lu aiuta a cercare."]]
  },
  dechets: {
    fichier: "rifiuti-e-parcheggio", titre: "Rifiuti, riciclo e parcheggio", seo: "Raccolta differenziata in Lussemburgo e parcheggio residenti", theme: "Casa",
    resume: "Il comune fornisce i bidoni, pubblica il calendario e dà accesso al centro di riciclo.",
    corps: [
      "I rifiuti sono compito del comune: fornisce i bidoni, pubblica il calendario della raccolta e dà accesso al centro di riciclo. Si separa molto, con giorni diversi per i rifiuti domestici, carta e cartone, vetro, imballaggi, organico e verde.",
      "Gli oggetti ingombranti e i rifiuti speciali si portano al centro di riciclo, spesso con una prova di indirizzo. Guardi dov'è e quando apre appena entra in casa.",
      "Il comune si occupa anche di molti servizi quotidiani: certificati, permessi di parcheggio per residenti, iscrizioni a scuola e al doposcuola, chèque-service."
    ],
    aRetenir: ["Tutto passa dal comune.", "Trovare il centro di riciclo appena si entra in casa.", "Procurarsi il calendario della raccolta."],
    faq: [["Où garer ma voiture près de chez moi ?", "Dove parcheggiare vicino a casa?", "Molti quartieri sono riservati ai residenti. Chieda un permesso (vignette) al comune, con il libretto dell'auto: vale anche per un'auto aziendale. Il prezzo cambia: nella capitale il primo è gratuito, il secondo costa 60 euro all'anno. Senza permesso calcoli da 0,50 a 2 euro l'ora, dalle 8 alle 18. Per andare in centro lasci l'auto in un parcheggio di interscambio (P+R) e prenda autobus o tram, gratuiti. A Bouillon e a Kockelscheuer le prime 24 ore sono gratuite, poi sono 10 euro al giorno."],
      ["Où jeter un vieux canapé ou un meuble ?", "Dove buttare un vecchio divano o un mobile?", "Al centro di riciclo del comune, spesso con una prova di indirizzo. Certi comuni ritirano anche gli ingombranti a casa: chieda le date."],
      ["Que faire des vieux médicaments ?", "Cosa faccio dei vecchi medicinali?", "Li riporti al farmacista. Può anche lasciarli gratis al centro di riciclaggio della capitale, o alla SuperDrecksKëscht quando passa. Non li getti nella spazzatura, nel lavandino o nel gabinetto."]]
  },
  choisir_commune: {
    fichier: "scegliere-dove-vivere", titre: "Scegliere dove vivere", seo: "Dove vivere in Lussemburgo: come scegliere il comune giusto", theme: "Casa",
    resume: "Il criterio giusto non è la distanza, ma come si sposta e i tragitti di ogni giorno.",
    corps: [
      "Molti scelgono il comune sulla mappa, con un cerchio attorno al lavoro. È il modo migliore di sbagliare: due comuni alla stessa distanza possono offrire vite quotidiane molto diverse.",
      { h: "Prima domanda: auto o trasporti?" },
      "In auto la distanza pesa poco e può allargare la zona, il che abbassa molto l'affitto. Guardi il tempo nelle ore di punta, non i chilometri: venti chilometri possono richiedere quarantacinque minuti la mattina. Verifichi anche il parcheggio, a casa e al lavoro.",
      "Con i trasporti è il contrario. Che siano gratuiti non serve se non passa nessuna linea. Guardi gli orari reali dalla fermata più vicina, alle ore che La riguardano, anche la sera e nel fine settimana. Un comune con un autobus ogni dieci minuti in settimana può averne uno all'ora il sabato.",
      { h: "Seconda domanda: i tragitti a orario fisso" },
      "Per una famiglia è la scuola a organizzare la giornata, e soprattutto il nido o il doposcuola, due volte al giorno a ora fissa. Se i figli vanno in una scuola precisa, cerchi casa attorno a quella, non all'ufficio. Prima di firmare simuli una giornata intera: se non funziona sulla carta, non funzionerà nella pratica.",
      { h: "Ciò che si dimentica" },
      "Guardi la distanza a piedi dalla fermata, un parcheggio di interscambio se unisce auto e treno, i negozi vicini, il nido comunale e il centro di riciclo. Il comune è anche il Suo sportello per la registrazione, lo chèque-service e la scuola: i suoi orari contano."
    ],
    aRetenir: ["In auto, allargare la zona e guardare il tempo nelle ore di punta.", "Con i trasporti, verificare gli orari reali dalla fermata più vicina.", "Cercare attorno alla scuola, non all'ufficio."],
    faq: [["Sur quels critères choisir sa commune ?", "Come scegliere il comune dove vivere?", "Non per la distanza. In auto, allarghi la zona e guardi il tempo nelle ore di punta. Con i trasporti, verifichi gli orari reali, anche nel fine settimana. E cerchi attorno alla scuola, non all'ufficio."]]
  },
  lire_adresse: {
    fichier: "verificare-un-indirizzo", titre: "Verificare un indirizzo prima di firmare", seo: "Zone alluvionali, rumore e cantieri in Lussemburgo, per indirizzo", theme: "Casa",
    resume: "Piene, piogge forti, rumore, progetti di costruzione, patrimonio, terreno: lo Stato pubblica queste mappe, e si leggono in pochi minuti.",
    corps: [
      "Una visita dura venti minuti, un contratto o un mutuo molto di più. Ciò che un indirizzo subisce non si vede sempre quel giorno. Lo Stato pubblica mappe che lo dicono.",
      { h: "L'acqua: tre piene, e le piogge forti" },
      "L'amministrazione dell'acqua (Administration de la gestion de l'eau) disegna tre scenari. La piena decennale ha una probabilità su dieci ogni anno. Quella centennale una su cento, cioè circa una su quattro durante un mutuo di trent'anni. La piena estrema è lo scenario più ampio. Un indirizzo può essere fuori dalla prima zona e dentro la terza: le legga tutte e tre.",
      "Una quarta mappa mostra le piogge forti, l'acqua che scorre a terra in un temporale, lontano da ogni fiume, come nella valle dell'Ernz nel 2016 e al Mullerthal nel 2018.",
      { h: "Il rumore: cosa misura la mappa" },
      "Le mappe del rumore sono fatte dall'Administration de l'environnement, secondo la direttiva europea 2002/49/CE. Mostrano le grandi strade, tutte le strade dell'area urbana mappata, le grandi linee ferroviarie e l'aeroporto. Sono del 2021. L'indicatore si chiama Lden: una media dell'anno in cui la sera e la notte pesano più del giorno. Le mappe cominciano a 55 decibel.",
      { h: "La vita della strada" },
      "Non abbiamo trovato una mappa ufficiale che dica se una strada è animata o tranquilla. Torni una sera in settimana e un sabato, all'ora in cui si dorme e a quella in cui si esce per andare al lavoro.",
      { h: "Cosa si costruirà, cosa è protetto, il terreno" },
      "I piani approvati (plans d'aménagement particulier, PAP) mostrano dove sorgerà un quartiere: cantieri, poi vicini. La mappa dei siti e monumenti protetti conta per chi compra, perché un edificio protetto non si trasforma liberamente. La mappa catastale mostra i confini di ogni terreno: li confronti con ciò che ha visto nella visita.",
      { h: "Dove leggere queste mappe" },
      "In questo sito, lo strumento Comparer des logements (in francese) mette queste mappe sui Suoi indirizzi. Le risposte possibili sono tre: nella zona, fuori zona, non letto. Un servizio che non ha risposto non vuol dire fuori zona. Le stesse mappe sono su map.geoportail.lu. Prima di impegnarsi, fa fede la pagina ufficiale.",
      { h: "Cosa le mappe non dicono" },
      "Una mappa non esamina l'edificio: non dice se la cantina si è già allagata. Faccia domande al venditore o al proprietario. Sotto i 55 decibel la mappa del rumore è vuota, e vuoto non vuol dire silenzioso: una strada secondaria o una via di bar non compaiono."
    ],
    aRetenir: ["Leggere le tre mappe delle piene e quella delle piogge forti: un indirizzo può essere fuori da una e dentro un'altra.", "La mappa del rumore comincia a 55 decibel: vuoto non vuol dire silenzioso.", "Una mappa situa il terreno, non esamina l'edificio. La strada si verifica sul posto, a più ore."],
    faq: [["Comment savoir si une adresse est en zone inondable au Luxembourg ?", "Come sapere se un indirizzo è in zona alluvionale?", "L'amministrazione dell'acqua pubblica tre mappe delle piene, decennale, centennale ed estrema, e una delle piogge forti. Sono sul geoportale nazionale e nello strumento Comparer des logements di questo sito, che risponde per ogni indirizzo: nella zona, fuori zona, o non letto."],
      ["Que vérifier autour d'un logement avant de louer ou d'acheter ?", "Cosa verificare attorno a una casa prima di affittare o comprare?", "Prima l'acqua e il rumore, poi i piani di costruzione approvati, i monumenti protetti e il terreno sulla mappa catastale. Una mappa situa il terreno, non esamina l'edificio."]]
  },
  logement_abordable: {
    fichier: "casa-a-prezzo-accessibile", titre: "Comprare casa a prezzo accessibile", seo: "Casa a prezzo accessibile in Lussemburgo: limiti di reddito", theme: "Casa",
    resume: "Un prezzo sotto il mercato, in cambio di limiti di reddito e di una rivendita controllata.",
    corps: [
      "Promotori pubblici vendono case sotto il prezzo di mercato. Serve un certificato dello sportello degli aiuti all'alloggio (Guichet unique des aides au logement), valido per l'anno in cui è rilasciato e almeno sei mesi. Le condizioni sono due, insieme, e la prima esclude più persone della seconda.",
      { h: "Non avere un'altra casa" },
      "Né Lei, né chi vive con Lei può avere più di un terzo di un'altra casa, in Lussemburgo o all'estero, al più tardi nove mesi dopo la consegna delle chiavi. Così dice la legge; il sito del ministero conta dall'atto notarile. Nel dubbio, conti dall'atto. Un appartamento tenuto in Italia, anche affittato, basta a escludere tutta la famiglia.",
      { h: "Restare sotto il limite di reddito" },
      "Conta il reddito di tutte le persone che vivono nella casa, tranne quello dei figli a carico. Alleghi tutti i redditi, anche quelli dall'estero: è il Guichet unique che fa il calcolo.",
      "Limiti del reddito netto annuo, per la vendita accessibile (vente abordable), poi per quella a costo moderato (vente à coût modéré):",
      { l: ["1 adulto senza figli a carico: 61.422,07 €, poi 72.339,21 €", "Nucleo senza figli a carico: 92.137,91 €, poi 108.518,41 €", "Con 1 figlio a carico: 116.708,66 €, poi 137.448,34 €", "Con 2 figli a carico: 141.279,41 €, poi 166.387,86 €", "Con 3 figli a carico: 165.850,16 €, poi 195.327,38 €", "Per ogni figlio in più: altri 18.425,66 €, poi altri 21.699,84 €"] },
      "Sono i limiti del 2026. Al 24 dicembre 2026 non avevamo trovato limiti propri al 2027: li verifichi prima di fare domanda.",
      "Accogliere un genitore anziano non alza il limite, che sale solo con i figli a carico, ma aggiunge il suo reddito al calcolo, e anche l'eventuale casa che possiede.",
      { h: "Una rivendita a prezzo controllato" },
      "Queste case si vendono con un diritto sul terreno (bail emphytéotique) di 99 anni, durante il quale il promotore pubblico può riacquistare. Il prezzo parte da quanto ha pagato, meno gli aiuti ricevuti, sale con l'indice del costo di costruzione e scende con l'usura. Non si aspetti un guadagno di mercato: è una casa per viverci, non un investimento."
    ],
    aRetenir: ["Una casa all'estero esclude tutta la famiglia.", "Il limite sale solo con i figli a carico.", "Rivendita a prezzo controllato: per abitare, non per investire."],
    faq: [["Qui peut prétendre à un logement à coût modéré ?", "Chi può comprare una casa a costo moderato?", "Bisogna restare sotto un limite di reddito netto e non avere un'altra casa, in Lussemburgo o all'estero, al più tardi nove mesi dopo la consegna delle chiavi. Vale anche per tutte le persone che vivono con Lei."]]
  },
  conseil_fiscal: {
    fichier: "tasse-primo-anno", titre: "Le tasse del primo anno: cosa fare", seo: "Primo anno in Lussemburgo: classe d'imposta, 111bis, risparmio", theme: "Soldi e tasse",
    resume: "Verificare la classe d'imposta e farla correggere, poi usare le deduzioni che rendono: 111bis a 4.500 € dal 2026 e risparmio per la casa.",
    corps: [
      "Il primo anno, poche decisioni semplici pesano sulle tasse più di tutto il resto.",
      { h: "Prima, verificare la classe d'imposta" },
      "La trattenuta mensile dipende dalla scheda d'imposta (fiche de retenue d'impôt). Per chi comincia a lavorare qui, l'amministrazione la emette da sola dopo l'iscrizione alla sicurezza sociale fatta dal datore di lavoro, in circa trenta giorni lavorativi: non va chiesta. Va però verificata, perché la situazione familiare a volte è registrata male. Né Lei né il datore di lavoro potete correggerla.",
      "Chieda subito la modifica all'ufficio RTS del Suo comune, di preferenza con il modulo 164 R. La differenza si regola dopo, ma è meglio non anticipare quel denaro per mesi.",
      { h: "Il contratto di previdenza, detto 111bis" },
      "I versamenti a un contratto di previdenza (prévoyance-vieillesse) si deducono fino a 4.500 euro all'anno per contribuente dal 1º gennaio 2026, contro 3.200 euro prima. Il limite è uguale a ogni età, e ogni coniuge con un proprio contratto ha il suo. In cambio il denaro è bloccato a lungo: contratto di almeno dieci anni, pagamento tra i 60 e i 75 anni, in capitale, in rendita o misto. Non si può ritirare prima, salvo malattia grave o invalidità.",
      { h: "Il risparmio per la casa" },
      "I versamenti a un contratto di risparmio per la casa (épargne-logement) si deducono fino a 1.344 euro all'anno per persona della famiglia se il titolare ha tra 18 e 40 anni all'inizio dell'anno, 672 euro oltre. Il limite aumenta con il coniuge tassato insieme e con ogni figlio. Il denaro deve servire alla propria casa: se è usato per altro prima di dieci anni, la deduzione viene ripresa.",
      "Questa condizione d'età vale fino al 31 dicembre 2026. Dall'anno d'imposta 2027 una legge del 18 novembre 2026 la elimina: il limite è di 1.344 euro a ogni età.",
      { h: "Il resto" },
      "Spese reali, assicurazioni, custodia dei figli e interessi del mutuo hanno ciascuno la propria guida. Per una coppia in cui uno lavora fuori dal Lussemburgo, la scelta della classe 2 merita un calcolo: veda la guida sulle classi d'imposta. I limiti cambiano: prima di firmare un contratto per ragioni fiscali, fa fede la pagina ufficiale."
    ],
    aRetenir: ["Classe sbagliata: chiedere subito la correzione all'ufficio RTS, modulo 164 R.", "111bis: fino a 4.500 € all'anno per contribuente dal 2026, denaro bloccato almeno fino a 60 anni.", "Risparmio per la casa: 1.344 € a persona fino a 40 anni, 672 € dopo. Dal 2027, 1.344 € a ogni età."],
    faq: [["Comment faire corriger une classe d'impôt inexacte ?", "Come far correggere una classe d'imposta sbagliata?", "Succede, soprattutto il primo anno. Né Lei né il datore di lavoro potete correggere la scheda: chieda la modifica all'ufficio RTS del Suo comune, di preferenza con il modulo 164 R, senza aspettare."],
      ["Comment obtient-on sa fiche de retenue d'impôt ?", "Come si ottiene la scheda d'imposta?", "Senza fare nulla: l'amministrazione la emette dopo l'iscrizione alla sicurezza sociale fatta dal datore di lavoro, in circa trenta giorni lavorativi. Ciò che serve è verificare la classe appena arriva."]]
  },
  impatries: {
    fichier: "regime-degli-impatriati", titre: "Il regime fiscale degli impatriati", seo: "Impatriati in Lussemburgo: metà dello stipendio senza tasse", theme: "Soldi e tasse",
    resume: "Solo per profili precisi: metà dello stipendio lordo esente da imposta, per nove anni al massimo.",
    corps: [
      "Questo regime riguarda solo una minoranza, ma l'effetto è notevole. Dal 1º gennaio 2025, il 50 % dello stipendio lordo annuo è esente da imposta, fino a 400.000 euro di stipendio. Non è più un premio a parte: vale per tutto lo stipendio.",
      { h: "Chi può averne diritto" },
      "È per chi viene davvero dall'estero per quel posto. Nei cinque anni prima non deve essere stato residente fiscale in Lussemburgo, né averci lavorato, né aver vissuto a meno di centocinquanta chilometri dal confine. Serve anche uno stipendio fisso lordo di circa 75.000 euro all'anno, senza benefici in natura. Nell'impresa gli impatriati non possono superare il 30 % del personale, con regole più leggere per le imprese recenti.",
      { h: "Due effetti che si dimenticano" },
      "Il reddito netto sale, e può superare limiti usati altrove, per esempio per la casa a prezzo accessibile o per certi aiuti.",
      "E il regime finisce. Vale per l'anno in cui comincia a lavorare qui più gli otto seguenti, cioè nove anni al massimo. Un mutuo di venticinque o trent'anni va calcolato sul reddito dopo il regime, non su quello di oggi.",
      "Non è automatico: si chiede tramite il datore di lavoro, che ha dichiarazioni da fare. Lo verifichi sulle prime buste paga."
    ],
    aRetenir: ["Condizioni strette, tra cui aver vissuto lontano dal confine nei cinque anni prima.", "Nove anni al massimo, poi finisce.", "Calcolare un mutuo lungo sul reddito dopo il regime."],
    faq: [["Qu'est-ce que le régime des impatriés ?", "Cos'è il regime degli impatriati?", "Metà dello stipendio lordo esente da imposta, per nove anni al massimo. Le condizioni sono strette: per esempio, non aver vissuto a meno di 150 km dal confine nei cinque anni prima."]]
  },
  interets: {
    fichier: "dedurre-interessi-mutuo", titre: "Dedurre gli interessi del mutuo", seo: "Interessi del mutuo in Lussemburgo: quanto si può dedurre", theme: "Soldi e tasse",
    resume: "Il limite si moltiplica per il numero di persone della famiglia, e questo cambia tutto.",
    corps: [
      "Gli interessi del mutuo per la casa in cui vive sono deducibili. Dall'anno d'imposta 2024 il limite dipende da quanto tempo ci abita: deduzione completa nell'anno in cui è fissato il valore locativo e in quello seguente, poi 4.000 euro all'anno per quattro anni, 3.000 euro per i cinque seguenti, e 2.000 euro dopo.",
      { h: "Ciò che decide: chi vive in casa" },
      "Il limite si aggiunge di nuovo per il coniuge o partner tassato insieme e per ogni figlio che dà diritto a una riduzione d'imposta. Per una coppia con due figli è quindi quattro volte più alto: 16.000 euro all'anno, poi 12.000, poi 8.000.",
      { l: ["Anni 1 e 2: senza limite", "Anni da 3 a 6: 4.000 € per una persona, 8.000 € per una coppia, 16.000 € per una coppia con 2 figli", "Anni da 7 a 11: 3.000 €, 6.000 € e 12.000 €", "Dopo: 2.000 €, 4.000 € e 8.000 €"] },
      "Su un mutuo di 800.000 euro al 4,3 %, gli interessi del primo anno sono circa 34.000 euro. I primi due anni passano per intero, ma dal terzo il limite taglia quasi metà degli interessi. Faccia i conti prima di impegnarsi.",
      "I contributi dello Stato sugli interessi si tolgono dalla spesa, e gli interessi di una seconda casa non sono deducibili."
    ],
    aRetenir: ["Il limite si moltiplica per il numero di persone della famiglia.", "I primi due anni sono senza limite.", "Solo per la casa principale."],
    faq: [["Les intérêts d'un prêt immobilier sont-ils déductibles ?", "Gli interessi del mutuo sono deducibili?", "Sì, per la casa principale. La deduzione è completa i primi due anni, poi ha un limite, che si moltiplica per il numero di persone della famiglia, coniuge e figli compresi."]]
  },
  metiers_sante: {
    fichier: "lavorare-nella-sanita", titre: "Lavorare nella sanità", seo: "Infermiere, OSS o medico in Lussemburgo: titolo e licenza", theme: "Lavoro",
    resume: "Operatore sanitario, infermiere, medico: prima il riconoscimento del titolo straniero, poi l'autorizzazione a esercitare. Calcoli da 2 a 6 settimane per un'equivalenza, 3 mesi al massimo.",
    corps: [
      "Una professione sanitaria non si esercita in Lussemburgo senza autorizzazione del Ministero della Salute, nemmeno con un titolo e un contratto firmato. Vale per operatori sanitari, infermieri, ostetriche, fisioterapisti, assistenti sociali, tecnici di laboratorio e altre professioni. I passi sono due: il titolo, poi l'autorizzazione.",
      { h: "Primo passo: far riconoscere il titolo" },
      "Un titolo lussemburghese non richiede altro. Uno straniero va riconosciuto. Fino al livello della maturità, come spesso per un operatore, la domanda va al Ministero dell'Istruzione. Sopra, a quello dell'Insegnamento superiore. Costa 75 euro in entrambi i casi.",
      "All'Istruzione la risposta arriva di norma in 2 a 6 settimane con la pratica completa, e in 3 mesi al massimo. Non è automatico: si confrontano durata e contenuto della formazione. Possono chiedere un tirocinio di adattamento o una prova, per altri 300 euro. Un rifiuto non è rimborsato.",
      "Gli infermieri di cure generali e le ostetriche formati nell'Unione saltano questo passo se il titolo è nell'elenco della direttiva europea. Chiedono direttamente l'autorizzazione.",
      { h: "Un titolo ottenuto fuori dall'Unione" },
      "È molto più difficile. Il titolo deve essere già riconosciuto in un Paese dell'Unione, con tre anni di esperienza in quel Paese. Anche per un medico viene prima il riconoscimento in un altro Paese dell'Unione, con il diritto di esercitarvi. Serve inoltre un permesso di soggiorno valido o una protezione internazionale.",
      { h: "Secondo passo: l'autorizzazione a esercitare" },
      "Si chiede su MyGuichet, anche senza LuxTrust. Costa 75 euro, e 450 euro per un medico. Alleghi il documento d'identità, un certificato penale e uno di buona salute di meno di tre mesi, il titolo e la decisione di riconoscimento.",
      "La lingua conta. Se la Sua lingua madre non è il francese, il tedesco o il lussemburghese, provi il livello B2 in francese o in tedesco: un titolo in quella lingua, un'esperienza in un Paese dove si parla, o un esame all'Institut national des langues."
    ],
    aRetenir: ["Prima il riconoscimento del titolo, poi l'autorizzazione a esercitare.", "Infermiere o ostetrica formati nell'Unione: spesso direttamente l'autorizzazione.", "Titolo fuori dall'Unione: deve essere già riconosciuto in un Paese dell'Unione."],
    faq: [["Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?", "Il mio titolo di operatore sanitario è riconosciuto?", "Non automaticamente. Chieda l'equivalenza al Ministero dell'Istruzione: 75 euro, risposta di norma in 2 a 6 settimane, 3 mesi al massimo. Possono esigere un tirocinio o una prova, per altri 300 euro. Poi chieda l'autorizzazione a esercitare al Ministero della Salute, anch'essa 75 euro."],
      ["Je suis infirmier ou infirmière, comment travailler au Luxembourg ?", "Sono infermiere o infermiera: come lavorare in Lussemburgo?", "Chieda l'autorizzazione a esercitare su MyGuichet, per 75 euro. Se il titolo viene dall'Unione ed è nell'elenco europeo, non deve farlo riconoscere prima. Altrimenti il riconoscimento viene prima. Bisogna anche parlare francese, tedesco o lussemburghese."],
      ["Comment exercer comme médecin au Luxembourg ?", "Come esercitare come medico in Lussemburgo?", "Chieda l'autorizzazione al Ministero della Salute, su MyGuichet, per 450 euro. Un titolo ottenuto fuori dall'Unione va prima riconosciuto in un altro Paese dell'Unione, con il diritto di esercitarvi. Provi il livello B2 in francese o in tedesco se nessuna lingua del Paese è la Sua lingua madre."]]
  }
};
