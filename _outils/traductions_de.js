// Les résumés en allemand. Même forme que traductions_en.js, sauf la faq : [question française, question, réponse],
// et seulement les questions qui comptent le plus. Les empreintes sont à part : après relecture,
// node _outils/pages.js --relu de <fiche>. Le texte français fait foi.
"use strict";
module.exports = {
  arrivee: {
    fichier: "ankunft", titre: "Die ersten acht Tage", seo: "Umzug nach Luxemburg: Was in den ersten acht Tagen zu tun ist", theme: "Ankommen",
    resume: "Alles beginnt bei der Gemeinde. Ohne diese Anmeldung gibt es keine Identifikationsnummer, keine Sozialversicherung, kein Konto und keine Schule.",
    corps: [
      "Der erste Schritt nach dem Einzug ist weder die Bank noch der Arbeitgeber, sondern die Gemeinde. Sie haben acht Tage Zeit, um Ihre Ankunft beim Einwohneramt zu melden, oft Biergercenter genannt. Das dauert etwa zwanzig Minuten, und alles Weitere hängt davon ab.",
      "Sie erhalten zwei Dokumente, die man überall von Ihnen verlangen wird: die Wohnsitzbescheinigung (certificat de résidence) und, für EU-Bürger, die länger als drei Monate bleiben, die Anmeldebescheinigung (attestation d'enregistrement).",
      { h: "Drei Fristen, nicht nur eine" },
      "Die Frist von acht Tagen gilt für die Ankunftserklärung beim Einwohneramt. Dazu kommen zwei weitere Fristen, und sie zu versäumen kostet mehr als bei der ersten.",
      "Wer nicht aus der EU kommt, hat für dieselbe Erklärung nicht acht, sondern nur drei Tage ab der Ankunft im Land. Die Frist ist kurz, und sie läuft ab der Einreise, nicht ab dem Einzug.",
      "Die Ankunftserklärung allein genügt nicht. EU-Bürger, die länger als drei Monate bleiben, müssen innerhalb von neunzig Tagen nach der Ankunft bei derselben Gemeinde eine Anmeldeerklärung ausfüllen. Wer nicht aus der EU kommt, muss spätestens drei Monate vor Ablauf des D-Visums einen Aufenthaltstitel (titre de séjour) beantragen. Beides ist vom ersten Schritt getrennt und hat eine eigene Frist.",
      { h: "Die Matricule, der Schlüssel zu allem" },
      "Auf der Bescheinigung steht Ihre nationale Identifikationsnummer, die Matricule. Sie hat dreizehn Ziffern: Ihr Geburtsdatum rückwärts, also Jahr, Monat, Tag, gefolgt von fünf Ziffern. Sie brauchen sie bei der Sozialversicherung, beim Steueramt, bei der Bank, in der Schule und bei der Gemeinde. Notieren Sie sie sofort, Sie werden sie oft eingeben.",
      { h: "Was Sie mitbringen" },
      "Nehmen Sie die Originale der Ausweise aller Personen im Haushalt mit, den unterschriebenen Mietvertrag oder die Kaufurkunde und je nach Familie Geburts- und Heiratsurkunden. Manche Gemeinden verlangen neue oder übersetzte Dokumente: Fragen Sie vorher nach, das erspart einen zweiten Termin.",
      "Die meisten Gemeinden arbeiten inzwischen mit Terminen, die man online bucht. Zum Schulbeginn sind sie schnell vergeben, und schon dadurch kann die Frist von acht Tagen verstreichen. Buchen Sie, noch bevor Sie die Schlüssel haben."],
    aRetenir: ["Acht Tage nach dem Einzug, nicht nach der Unterschrift des Mietvertrags. Nur drei Tage, wenn Sie nicht aus der EU kommen.", "Die Matricule kommt von der Gemeinde, nicht von der Sozialversicherung.", "Den Termin vor der Ankunft online buchen."],
    faq: [
      ["Dans quel ordre faire les démarches en arrivant ?", "In welcher Reihenfolge erledige ich alles nach der Ankunft?", "Beginnen Sie bei der Gemeinde: Die Wohnsitzbescheinigung wird überall sonst verlangt. Danach kommt die Bank, dann die Kita oder die Schule. Bei der Krankenversicherung meldet Sie Ihr Arbeitgeber an. Wenn Sie Ihr Auto mitbringen, haben Sie 6 Monate Zeit, es hier zuzulassen."],
      ["Je suis hébergé chez quelqu'un, puis-je me déclarer à la commune ?", "Ich wohne bei jemandem. Kann ich mich bei der Gemeinde anmelden?", "Ja. Sie müssen nachweisen, dass Sie wirklich dort wohnen, zum Beispiel mit der schriftlichen Zustimmung des Eigentümers oder Bewohners. Welche Unterlagen verlangt werden, ist von Gemeinde zu Gemeinde verschieden: Rufen Sie vorher an."],
      ["Comment obtient-on le matricule ?", "Wie bekomme ich die Matricule?", "Sie wird bei der Anmeldung in der Gemeinde vergeben und steht als Identifikationsnummer auf der Wohnsitzbescheinigung. Sie hat dreizehn Ziffern: Ihr Geburtsdatum rückwärts, gefolgt von fünf Ziffern."]]
  },
  matricule: {
    fichier: "sozialversicherung", titre: "Sozialversicherung und Erstattung", seo: "Sozialversicherung in Luxemburg: Anmeldung und Erstattung von Arztkosten", theme: "Ankommen",
    resume: "Arbeitnehmer werden automatisch angemeldet. In der Regel zahlt man zuerst und bekommt das Geld dann zurück.",
    corps: [
      "Sobald Sie Ihre Matricule haben, müssen Sie als Arbeitnehmer nichts tun: Der Arbeitgeber meldet Sie beim Centre commun de la sécurité sociale (CCSS) an. Ihre Karte kommt danach per Post und wird beim Arzt und in der Apotheke verlangt. Selbstständige müssen ihre Tätigkeit selbst anmelden, innerhalb von acht Tagen.",
      { h: "Erst zahlen, dann Geld zurück" },
      "Das überrascht viele: In der Regel zahlen Sie den Arztbesuch ganz, danach erstattet Ihnen die Caisse nationale de santé (CNS) 88 % des offiziellen Tarifs für Erwachsene, 80 % bei einem Hausbesuch und 100 % für Kinder unter 18 Jahren. Nutzt der Arzt die Direktabrechnung (paiement immédiat direct), zahlen Sie vor Ort nur Ihren Anteil. Für die Erstattung braucht die Kasse Ihre Bankverbindung, die Sie beim ersten Antrag angeben. Ein neues Konto müssen Sie schriftlich melden, mit Ihrer Matricule.",
      "Legen Sie für die ersten Wochen etwas Geld zurück. Eine Familie mit mehreren Arztbesuchen nach der Ankunft kann einige hundert Euro vorstrecken, bevor die erste Erstattung kommt.",
      { h: "Brauche ich eine Zusatzversicherung?" },
      "Die Pflichtversicherung deckt nicht alles beim Einzelzimmer im Krankenhaus, bei größeren Zahnbehandlungen und bei Brillen. Eine private Zusatzversicherung ist deshalb üblich, bei örtlichen Versicherern oder bei Krankenkassen auf Gegenseitigkeit. Vergleichen Sie die jährlichen Höchstbeträge und nicht nur den Beitrag: Dort liegen die echten Unterschiede."],
    aRetenir: ["Arbeitnehmer: nichts zu tun, der Arbeitgeber kümmert sich darum.", "Selbstständige: Anmeldung beim CCSS innerhalb von acht Tagen.", "Geld einplanen, um die Kosten vorzustrecken."],
    faq: [["Qui déclare l'entrée à la sécurité sociale ?", "Wer meldet mich bei der Sozialversicherung an?", "Der Arbeitgeber, wenn Sie Arbeitnehmer sind: Er meldet Sie beim Centre commun de la sécurité sociale an, Sie müssen nichts tun. Ihre Karte kommt danach per Post. Selbstständige melden ihre Tätigkeit selbst an, innerhalb von acht Tagen."]]
  },
  recherche_logement: {
    fichier: "wohnung-finden", titre: "Eine Wohnung finden", seo: "Wohnung mieten in Luxemburg: Mietpreise, Unterlagen, Betrug erkennen", theme: "Wohnen",
    resume: "Der Markt ist angespannt. Vollständige Unterlagen und eine schon zugesagte Garantie machen den Unterschied.",
    corps: [
      "Der Mietmarkt ist angespannt, vor allem in der Hauptstadt und im Umland. Gute Wohnungen sind in wenigen Tagen weg, und es gewinnt nicht immer, wer am meisten zahlt: Oft ist es, wer vollständige Unterlagen sofort vorlegen kann.",
      { h: "Unterlagen vor der Besichtigung vorbereiten" },
      "Stellen Sie vorher alles zusammen: Ausweise, Arbeitsvertrag oder Einstellungszusage, die drei letzten Gehaltsabrechnungen und Ihre Bankverbindung. Legen Sie, wenn Sie sie schon haben, die Bestätigung bei, dass Ihre Bank die Mietgarantie stellen kann. Genau daran scheitern Bewerber aus dem Ausland oft, und genau das hebt Sie ab.",
      { h: "Wo Sie suchen" },
      "Der größte Teil des Angebots steht in den Anzeigenportalen, ein Teil läuft aber über Agenturen, über Gruppen von Zugezogenen und über Kollegen. Große Unternehmen und Institutionen haben oft einen Dienst, der bei der Suche hilft: Fragen Sie danach, das ist häufig Teil des Einstellungspakets.",
      { h: "Auch außerhalb der Hauptstadt suchen" },
      "Je weiter weg von Luxemburg-Stadt, desto niedriger der Preis. Entscheidend ist aber nicht die Entfernung, sondern die Verbindung. Eine Gemeinde in zwanzig Kilometern Entfernung an einer Bahnlinie kann schneller erreichbar sein als eine in zehn Kilometern mit schlechter Anbindung. Prüfen Sie die echten Abfahrtszeiten an der nächsten Haltestelle zu Ihren Zeiten, bevor Sie sich entscheiden.",
      "Planen Sie auch die Abfolge ein: Konto eröffnen, dann Garantie, dann Unterschrift, dann Übergabeprotokoll. Zwischen der ersten Besichtigung und den Schlüsseln liegen selten weniger als drei bis vier Wochen."],
    aRetenir: ["Vollständige Unterlagen vor der ersten Besichtigung.", "An der Bankgarantie scheitern Bewerber aus dem Ausland am häufigsten.", "Eine Gemeinde nach der Verbindung beurteilen, nicht nach der Entfernung."],
    faq: [
      ["Comment repérer une fausse annonce de logement ?", "Woran erkenne ich eine falsche Wohnungsanzeige?", "Ein zu guter Preis, eine Wohnung, die man nicht besichtigen kann, und Geld für die Reservierung: Genau so beschreibt die Polizei diesen Betrug, und er trifft vor allem Menschen, die noch im Ausland sind. Zahlen Sie nichts, bevor Sie besichtigt und unterschrieben haben, und brechen Sie beim kleinsten Zweifel den Kontakt ab."],
      ["Combien paient vraiment les locataires ?", "Wie viel zahlen Mieter wirklich?", "Mehr als die Hälfte der Wohnungsmieten liegt zwischen 1.000 und 1.750 € im Monat. In Luxemburg-Stadt beträgt die mittlere Miete 25,56 € pro m². Der Osten und der Norden des Landes sind deutlich billiger. Achtung vor einem Umzug: Neue Verträge kosten deutlich mehr als alte."],
      ["Où trouver une colocation au Luxembourg ?", "Wo finde ich ein WG-Zimmer?", "Das offizielle Portal Luxembourg.lu empfiehlt Appartager.lu, eine Anzeigenseite. Manche Anzeigen können kostenpflichtig sein. Besichtigen Sie, bevor Sie irgendetwas zahlen. Fragen Sie vor der Unterschrift, ob es einen Vertrag für alle oder einen Vertrag pro Zimmer gibt: Bei einem gemeinsamen Vertrag muss jeder unter Umständen den Anteil der anderen zahlen."]]
  },
  coup_dur: {
    fichier: "wenn-das-geld-fehlt", titre: "Wenn das Geld fehlt", seo: "Hilfe in Luxemburg, wenn das Geld fehlt: Miete, Schulden, Essen, Unterkunft", theme: "In schwierigen Lagen",
    resume: "Mietrückstand, Schulden, ausbleibender Unterhalt: an wen Sie sich wenden und welche Hilfen es gibt.",
    corps: [
      "Warten Sie nicht, bis Sie mehrere Monate im Rückstand sind. Die erste Anlaufstelle ist das Sozialamt Ihrer Gemeinde, das Office social: Es prüft, was Ihnen zusteht, hilft bei den Anträgen und kann Geld vorstrecken, wenn eine Leistung auf sich warten lässt.",
      { h: "Das Office social" },
      "Wer sich legal in Luxemburg aufhält, hat grundsätzlich Anspruch auf Sozialhilfe. Das kann Begleitung sein, Geld oder Sachleistungen und bei Bedarf eine Notunterkunft. EU-Bürger ohne Arbeit haben in den ersten drei Monaten keinen Anspruch auf Geld, auch nicht, solange sie eine erste Stelle suchen.",
      { h: "Der REVIS, das Einkommen zur sozialen Eingliederung" },
      "Er ergänzt das Einkommen eines Haushalts, der unter einer bestimmten Grenze liegt. In der Regel muss man mindestens 25 Jahre alt sein, legal in Luxemburg wohnen und beim Arbeitsamt ADEM gemeldet sein, wenn man arbeiten kann. Wer aus einem Land außerhalb der EU kommt, muss grundsätzlich in den letzten zwanzig Jahren fünf Jahre hier gelebt haben. Der Antrag geht an den Fonds national de solidarité.",
      { h: "Unterhalt, der nicht kommt" },
      "Wenn ein Urteil den Unterhalt festlegt und die rechtlichen Mittel nichts gebracht haben, kann der Fonds national de solidarité das Geld vorstrecken und es dann vom anderen Elternteil zurückfordern. Sie müssen seit fünf Jahren ohne Unterbrechung in Luxemburg wohnen und in einer schwierigen finanziellen Lage sein.",
      { h: "Zu viele Schulden" },
      "Für Privatpersonen mit Wohnsitz in Luxemburg gibt es ein Überschuldungsverfahren. Es beginnt mit einem Einigungsversuch vor der Vermittlungskommission und geht ohne Einigung an den Friedensrichter. Nehmen Sie in dieser Zeit keinen neuen Kredit auf: Das kann Sie vom Verfahren ausschließen."],
    aRetenir: ["Erster Schritt: das Office social Ihrer Gemeinde.", "REVIS und ausbleibender Unterhalt: Fonds national de solidarité.", "Mietrückstand: Schreiben Sie dem Vermieter und schlagen Sie einen Zahlungsplan vor, bevor er etwas unternimmt."],
    faq: [
      ["Je n'ai nulle part où dormir ce soir, où aller ?", "Ich weiß nicht, wo ich heute Nacht schlafen soll. Wohin kann ich gehen?", "Im Winter, vom 15. November bis zum 15. April, nimmt eine Notunterkunft auf dem Findel obdachlose Erwachsene auf, mit Bett und Mahlzeiten. Im letzten Winter meldete man sich vor Ort von 11:30 bis 16 Uhr an, Einlass war von 19 bis 23 Uhr. Rufen Sie zur Sicherheit 621 148 508 an. Im übrigen Jahr kann das Office social Ihrer Gemeinde eine Notunterkunft finden."],
      ["Je n'ai plus d'argent pour manger, où trouver de l'aide ?", "Ich habe kein Geld mehr für Essen. Wo bekomme ich Hilfe?", "Gehen Sie zum Office social Ihrer Gemeinde: Es kann Ihnen Zugang zu einem Sozialladen geben. In Luxemburg-Stadt zahlen Sie dort mit einer Karte des Office social 2 Euro. Wenn Sie auf der Straße leben: Das Rote Kreuz gibt in der 1a, rue Willy Goergen Suppe und warme Mahlzeiten aus."],
      ["Je n'arrive plus à payer mon loyer, qui peut m'aider ?", "Ich kann die Miete nicht mehr zahlen. Wer hilft mir?", "Das Office social Ihrer Gemeinde: Es prüft Ihre Ansprüche, hilft bei den Anträgen und kann Geld vorstrecken. Informieren Sie auch den Vermieter und schlagen Sie schriftlich einen Zahlungsplan vor. Prüfen Sie außerdem, ob Ihnen der Mietzuschuss zusteht."],
      ["Comment avoir un avocat gratuit ?", "Wie bekomme ich einen kostenlosen Anwalt?", "Beantragen Sie Prozesskostenhilfe (assistance judiciaire) beim Präsidenten der Anwaltskammer, in Luxemburg oder in Diekirch. Der Antrag ist kostenlos. Ihr Einkommen muss etwa auf REVIS-Niveau liegen, mit Ausnahmen je nach Lage. Minderjährige können sie unabhängig vom Einkommen der Eltern bekommen."],
      ["J'ai trop de dettes, existe-t-il une procédure ?", "Ich habe zu viele Schulden. Gibt es ein Verfahren?", "Ja, das Überschuldungsverfahren, für Privatpersonen mit Wohnsitz in Luxemburg. Es beginnt mit einem Einigungsversuch vor der Vermittlungskommission und geht ohne Einigung an den Friedensrichter. Nehmen Sie in dieser Zeit keinen neuen Kredit auf."]]
  }
};
