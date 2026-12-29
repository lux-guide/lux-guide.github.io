// La même question, dite autrement. app/langues.js compare ce que la personne écrit à chaque
// façon de dire, et répond avec la question d'origine.
//   <langue> : { "la question de la fiche, mot pour mot" : ["autre façon", …] }
// _outils/pages.js s'arrête si une question d'ici n'existe plus.
"use strict";
module.exports = {
  en: {
    "Where can I charge my electric car in town?": ["where can I charge my tesla", "public charging station price"],
    "Who do I tell about a hole in the road or a broken street light?": ["there is a pothole in my street", "report a pothole"],
    "My flight is cancelled or late. What am I entitled to?": ["my flight was delayed 5 hours", "flight compensation"],
    "Can I mow my lawn on a Sunday?": ["can I drill on Sunday", "noise on Sunday drilling"],
    "What do I do with old medicines?": ["what to do with expired medicine", "throw away medication"],
    "I hear a siren or my phone rings very loudly. What should I do?": ["why is there a siren", "emergency alert on my phone"],
    "Another country asks me for an apostille. Where do I get it?": ["I need an apostille"],
    "My home has been sold. Do I have to leave?": ["my landlord wants to sell the flat, do I have to leave"],
    "The landlord refuses to do repairs. What can I do?": ["there is mould in the bathroom", "mould damp in my flat"],
    "Where can I park near my home?": ["how do I get a resident parking permit"],
    "The baby is here, what should I do first?": ["how do I register my newborn", "register a birth"],
    "Is public transport really free?": ["do I need a ticket for the bus or tram"],
    "My licence comes from outside Europe. Is it valid?": ["Do I need to change my foreign driving licence", "exchange licence India USA Brazil Morocco Turkey"],
    "Am I protected against dismissal if I am pregnant?": ["I have been fired while pregnant", "my boss dismissed me because I am pregnant"],
    "How long do I have to register with the commune?": ["how long can I stay without registering"],
    "How can I bring my family to Luxembourg?": ["my wife is joining me from Brazil", "my husband wants to join me here", "bring my husband and children here", "family visa for my wife"],
    "How much do you get when a child is born?": ["is there a baby bonus", "money for a new baby"]
  },
  pt: {
    "A quem comunico um buraco na estrada ou um candeeiro partido?": ["buraco na rua"],
    "Quem tem de tirar a neve do passeio?": ["quem limpa a neve"],
    "O que faço aos medicamentos velhos?": ["medicamentos fora de prazo", "deitar fora remédios"],
    "Outro país pede-me uma apostila. Onde a obtenho?": ["preciso de uma apostila"],
    "Posso cortar a relva ao domingo?": ["posso fazer barulho ao domingo"],
    "A minha casa foi vendida. Tenho de sair?": ["o senhorio quer vender a casa, tenho de sair"],
    "Os transportes públicos são mesmo gratuitos?": ["o autocarro é grátis", "preciso de bilhete para o autocarro ou o elétrico"],
    "O bebé nasceu. O que faço primeiro?": ["como registo o meu bebé", "registar o nascimento"],
    "Como pago uma multa de radar?": ["fui multado por excesso de velocidade", "recebi uma multa"],
    "O patrão não me paga o salário. O que faço?": ["o meu patrão não me pagou", "salário em atraso", "não recebi o ordenado este mês"],
    "O senhorio não me devolve a caução. O que faço?": ["como recebo a caução de volta", "recuperar a caução"],
    "Como trazer os meus pais para o Luxemburgo?": ["trazer a minha mãe para viver comigo", "trazer o meu pai"],
    "Fui despedido. O que faço primeiro?": ["como me inscrevo no centro de emprego", "inscrever no desemprego ADEM", "perdi o emprego"],
    "Quanto paga o Estado pela creche?": ["quanto custa a creche"]
  },
  de: {
    "Darf ich als Ausländer in Luxemburg wählen?": ["Darf ich als Deutscher hier wählen"],
    "Wo kann ich mein Elektroauto in der Stadt laden?": ["wo kann ich mein auto laden", "Ladestation Elektroauto"],
    "Wem melde ich ein Loch in der Straße oder eine kaputte Straßenlampe?": ["Schlagloch in der Straße"],
    "Wohin mit alten Medikamenten?": ["abgelaufene Medikamente entsorgen"],
    "Ein anderes Land verlangt eine Apostille. Wo bekomme ich sie?": ["Apostille für Geburtsurkunde"],
    "Ich höre eine Sirene oder mein Handy klingelt sehr laut. Was tun?": ["warum heult die Sirene"],
    "Ich habe eine Katze oder einen Hund gefunden oder verloren. Was tun?": ["meine Katze ist weg", "mein Hund ist weggelaufen"],
    "Meine Wohnung wurde verkauft. Muss ich ausziehen?": ["der Vermieter will die Wohnung verkaufen, muss ich raus"],
    "Sind Bus und Bahn wirklich kostenlos?": ["brauche ich eine Fahrkarte für Bus oder Tram"],
    "Das Baby ist da. Was zuerst?": ["wie melde ich mein Baby an", "Geburt anmelden"],
    "Wie bezahle ich einen Blitzer?": ["ich habe einen Strafzettel bekommen", "ich wurde geblitzt"],
    "Mein Arbeitgeber zahlt meinen Lohn nicht. Was tun?": ["mein Chef zahlt mir kein Gehalt", "Gehalt kommt nicht", "ich habe meinen Lohn nicht bekommen"],
    "Der Vermieter gibt meine Kaution nicht zurück. Was tun?": ["wie bekomme ich meine Kaution zurück"],
    "Wie lasse ich eine falsche Steuerklasse korrigieren?": ["wie wechsle ich die Steuerklasse", "Steuerklasse ändern"],
    "Wird mein ausländischer Abschluss in Luxemburg anerkannt?": ["wird mein Diplom anerkannt", "Anerkennung Zeugnis Studium"],
    "Mir wurde gekündigt. Was tue ich zuerst?": ["wo melde ich mich arbeitslos", "ich habe meinen Job verloren"],
    "Wie viel zahlt der Staat für die Kita?": ["was kostet eine Kinderkrippe", "was kostet die Kita"]
  },
  it: {
    "Dove ricarico l'auto elettrica in città?": ["dove caricare la macchina elettrica"],
    "Chi deve togliere la neve dal marciapiede?": ["chi spala la neve"],
    "Cosa faccio dei vecchi medicinali?": ["medicine scadute", "buttare via le medicine"],
    "Un altro paese mi chiede un'apostille. Dove la ottengo?": ["mi serve un'apostille"],
    "La mia casa è stata venduta. Devo andarmene?": ["il padrone di casa vuole vendere, devo andarmene"],
    "I trasporti pubblici sono davvero gratis?": ["l'autobus è gratis", "serve il biglietto per il tram"],
    "Il bambino è nato. Cosa faccio per prima cosa?": ["come registro il mio neonato", "registrare la nascita"],
    "Come si paga una multa dell'autovelox?": ["ho preso una multa"],
    "Il datore di lavoro non mi paga lo stipendio. Cosa faccio?": ["il capo non mi ha pagato lo stipendio", "non ho ricevuto lo stipendio"],
    "Il proprietario non mi restituisce la cauzione. Cosa faccio?": ["come riavere la cauzione", "riprendere la cauzione"],
    "Come far venire i miei genitori in Lussemburgo?": ["portare qui i miei genitori", "portare mia madre a vivere con me"],
    "Sono stato licenziato. Cosa faccio per prima cosa?": ["come mi iscrivo alla disoccupazione", "ho perso il lavoro"],
    "Quanto paga lo Stato per l'asilo nido?": ["quanto costa l'asilo nido"]
  },
  es: {
    "¿A quién aviso de un bache o de una farola rota?": ["hay un bache en mi calle"],
    "¿Qué hago con los medicamentos viejos?": ["medicinas caducadas", "tirar medicamentos"],
    "Otro país me pide una apostilla. ¿Dónde la consigo?": ["necesito una apostilla"],
    "¿Puedo cortar el césped en domingo?": ["puedo hacer ruido el domingo"],
    "Han vendido mi vivienda. ¿Tengo que irme?": ["el dueño quiere vender el piso, tengo que irme"],
    "¿El transporte público es de verdad gratis?": ["el autobús es gratis", "necesito billete para el tranvía"],
    "Ha nacido el bebé. ¿Qué hago primero?": ["cómo registro a mi bebé", "registrar el nacimiento"],
    "¿Cómo pago una multa de radar?": ["me han puesto una multa"],
    "Vuelvo a España o me voy a otro país: ¿qué hacer antes de irme?": ["dejar Luxemburgo"],
    "La empresa no me paga el salario. ¿Qué hago?": ["mi jefe no me ha pagado el sueldo", "no he cobrado este mes", "me deben el sueldo"],
    "El propietario no me devuelve la fianza. ¿Qué hago?": ["cómo recupero la fianza"],
    "¿Cómo traer a mis padres a Luxemburgo?": ["traer a mi madre a vivir conmigo"],
    "Me han despedido. ¿Qué hago primero?": ["cómo me apunto al paro", "inscribirme en el paro", "he perdido el trabajo"],
    "¿Cuánto paga el Estado por la guardería?": ["cuánto cuesta la guardería"]
  }
};
