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
  }
};
