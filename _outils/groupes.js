// Les questions d'une longue fiche, rangées par thème. Le contrat de travail en compte plus de
// cinquante : à la suite, on ne trouve plus la sienne.
//   [icône, mots cherchés dans la question française, les noms en fr, en, pt, de, it, es]
// Le premier thème dont les mots sont dans la question la prend. Une question qu'aucun ne prend va
// dans « Autres questions », et _outils/pages.js le signale : ajouter alors un mot ici.
var LANGUES = ["fr", "en", "pt", "de", "it", "es"];
var AUTRES = ["question", null, ["Autres questions", "Other questions", "Outras perguntas", "Weitere Fragen", "Altre domande", "Otras preguntas"]];
var G = {
  contrat_travail: [
    ["contrat", /signé un contrat|avant de signer|quelle langue|sans contrat|essai gratuit|période d'essai au|visite médicale|non-concurrence|m'a déclaré|au noir|intérim|vendanges|deux emplois|différences entre/, ["Signer et commencer", "Signing and starting", "Assinar e começar", "Unterschreiben und anfangen", "Firmare e iniziare", "Firmar y empezar"]],
    ["euro", /salaire|payé|voiture de société|chèque-repas|fiche de paie|augmenter|13e mois|collègue gagne/, ["Salaire et avantages", "Pay and benefits", "Salário e vantagens", "Lohn und Vorteile", "Stipendio e vantaggi", "Sueldo y ventajas"]],
    ["montre", /heures|horaires|planning|temps partiel|pauses|samedi|travail de nuit/, ["Horaires", "Working hours", "Horários", "Arbeitszeiten", "Orari", "Horarios"]],
    ["maison", /télétravail/, ["Télétravail", "Working from home", "Teletrabalho", "Homeoffice", "Telelavoro", "Teletrabajo"]],
    ["sortie", /./, ["Partir ou être licencié", "Leaving or being dismissed", "Sair ou ser despedido", "Gehen oder gekündigt werden", "Andarsene o essere licenziati", "Irse o ser despedido"]]
  ],
  sante_pratique: [
    ["alerte", /numéro d'urgence|dents la nuit|pharmacie|odeur de gaz|avalé|a disparu|pleine nuit|douleur dans la poitrine|soir ou le dimanche|à qui parler tout de suite|ambulance/, ["Urgences, nuit et week-end", "Emergencies, nights and weekends", "Urgências, noite e fim de semana", "Notfälle, Nacht und Wochenende", "Urgenze, notte e fine settimana", "Urgencias, noche y fin de semana"]],
    ["soin", /médecin|généraliste|ordonnance|analyses/, ["Trouver et voir un médecin", "Finding and seeing a doctor", "Encontrar e consultar um médico", "Arzt finden und besuchen", "Trovare e vedere un medico", "Encontrar y ver a un médico"]],
    ["bebe", /accoucher|sage-femme|contraception|ivg/, ["Grossesse et contraception", "Pregnancy and contraception", "Gravidez e contraceção", "Schwangerschaft und Verhütung", "Gravidanza e contraccezione", "Embarazo y anticoncepción"]],
    ["bouclier", /vaccin|vih|eau du robinet|donneur d'organes|personne âgée/, ["Prévention et vie de tous les jours", "Prevention and everyday life", "Prevenção e dia a dia", "Vorsorge und Alltag", "Prevenzione e vita quotidiana", "Prevención y día a día"]],
    ["bouee", /cannabis|fumer|alcool/, ["Alcool, tabac, drogue", "Alcohol, tobacco, drugs", "Álcool, tabaco, drogas", "Alkohol, Tabak, Drogen", "Alcol, tabacco, droghe", "Alcohol, tabaco, drogas"]]
  ],
  banque: [
    ["alerte", /arnaquer|faux lien|débitée deux fois|perdu ma carte|trompé de compte|annuler le prélèvement/, ["Un problème, une arnaque", "A problem or a scam", "Um problema, uma burla", "Problem oder Betrug", "Un problema, una truffa", "Un problema, una estafa"]],
    ["banque", /quelle banque|ouvrir un compte|obligatoire|offres de bienvenue|compte commun|compte bancaire étranger/, ["Choisir et ouvrir un compte", "Choosing and opening an account", "Escolher e abrir uma conta", "Konto wählen und eröffnen", "Scegliere e aprire un conto", "Elegir y abrir una cuenta"]],
    ["sortie", /changer de banque|fermer mon compte|ferme mon compte|d'où vient mon argent/, ["Changer, fermer, être refusé", "Switching, closing, being refused", "Mudar, fechar, ser recusado", "Wechseln, schließen, abgelehnt werden", "Cambiare, chiudere, essere rifiutati", "Cambiar, cerrar, ser rechazado"]],
    ["calculette", /crédit|plusieurs fois|découvert|prêter/, ["Crédit et découvert", "Loans and overdrafts", "Crédito e descoberto", "Kredit und Überziehung", "Credito e scoperto", "Crédito y descubierto"]],
    ["portefeuille", /payconiq|envoi d'argent|distributeur|argent liquide/, ["Payer, retirer, envoyer", "Paying, withdrawing, sending", "Pagar, levantar, enviar", "Bezahlen, abheben, überweisen", "Pagare, prelevare, inviare", "Pagar, retirar, enviar"]]
  ],
  assurance_sante: [
    ["identite", /18 ans|en vacances|conjoint ne travaille|pas de travail|pays voisin|sans papiers|changer de caisse/, ["Suis-je couvert ?", "Am I covered?", "Estou coberto?", "Bin ich versichert?", "Sono coperto?", "¿Estoy cubierto?"]],
    ["lit", /hôpital|opérer/, ["Hôpital et opération", "Hospital and surgery", "Hospital e operação", "Krankenhaus und Operation", "Ospedale e operazione", "Hospital y operación"]],
    ["lettre", /contester|met-elle à me rembourser|assez d'argent|cmcm|complémentaire/, ["Délais, refus, complémentaire", "Delays, refusals, top-up cover", "Prazos, recusas, complementar", "Fristen, Ablehnung, Zusatzversicherung", "Tempi, rifiuti, complementare", "Plazos, rechazos, complementaria"]],
    ["euro", /./, ["Ce qui est remboursé", "What is paid back", "O que é reembolsado", "Was erstattet wird", "Che cosa è rimborsato", "Qué se reembolsa"]]
  ],
  probleme_logement: [
    ["outil", /réparation|en panne|rats|dégât des eaux|moisissure|frelons/, ["Pannes, humidité, insectes", "Breakdowns, damp, insects", "Avarias, humidade, insetos", "Defekte, Feuchtigkeit, Insekten", "Guasti, umidità, insetti", "Averías, humedad, insectos"]],
    ["village", /voisin|pelouse|mon garage|neige|avions|chantier|haie/, ["Voisins et bruit", "Neighbours and noise", "Vizinhos e barulho", "Nachbarn und Lärm", "Vicini e rumore", "Vecinos y ruido"]],
    ["eclair", /facture/, ["Factures trop élevées", "Bills that are too high", "Faturas demasiado altas", "Zu hohe Rechnungen", "Bollette troppo alte", "Facturas demasiado altas"]],
    ["cle", /./, ["Propriétaire et départ", "Landlord and moving out", "Senhorio e saída", "Vermieter und Auszug", "Proprietario e uscita", "Propietario y salida"]]
  ],
  achat: [
    ["calculette", /prime de l'état|assurance de prêt|assurer mon prêt|taux fixe|rembourser mon prêt|quels frais|d'apport|bëllegen|banque finance|tva/, ["Financer l'achat", "Paying for it", "Financiar a compra", "Finanzieren", "Finanziare l'acquisto", "Financiar la compra"]],
    ["contrat", /compromis|à deux|sur plan|bâtir/, ["Signer, construire", "Signing, building", "Assinar, construir", "Unterschreiben, bauen", "Firmare, costruire", "Firmar, construir"]],
    ["outil", /défaut|défauts/, ["Un défaut après l'achat", "A defect after buying", "Um defeito depois da compra", "Mangel nach dem Kauf", "Un difetto dopo l'acquisto", "Un defecto tras la compra"]],
    ["cle", /airbnb|je loue|louer mon|syndic|copropriété|vide|impôt foncier|je vends/, ["Une fois propriétaire : louer, vendre, impôts", "Once you own: renting, selling, taxes", "Já proprietário: alugar, vender, impostos", "Als Eigentümer: vermieten, verkaufen, Steuern", "Da proprietario: affittare, vendere, imposte", "Ya propietario: alquilar, vender, impuestos"]]
  ],
  ecole: [
    ["ecole", /quelle école choisir|quel lycée|une autre commune|école européenne|institution européenne|inscription|à quel âge|ado arrive|à la maison/, ["Choisir et inscrire", "Choosing and enrolling", "Escolher e inscrever", "Wählen und anmelden", "Scegliere e iscrivere", "Elegir e inscribir"]],
    ["langues", /français|traduire/, ["Langues", "Languages", "Línguas", "Sprachen", "Lingue", "Idiomas"]],
    ["main", /harcelé|du mal à l'école|maladie|handicapé|dyslexique|ne veut plus aller/, ["Aide et difficultés", "Support and difficulties", "Apoio e dificuldades", "Hilfe und Schwierigkeiten", "Aiuto e difficoltà", "Ayuda y dificultades"]],
    ["calendrier", /vacances|quelques jours|musique|redoubler|livres|qui décide dans|quitter l'école/, ["L'année et l'orientation", "The school year and next steps", "O ano e a orientação", "Schuljahr und weiterer Weg", "L'anno e l'orientamento", "El curso y la orientación"]]
  ],
  transport: [
    ["tram", /train est en retard|aéroport|bus la nuit|objet dans le bus|bus scolaire|première classe|passer la frontière|train gratuit|le train est-il|transports publics/, ["Bus, tram et train", "Bus, tram and train", "Autocarro, elétrico e comboio", "Bus, Tram und Bahn", "Autobus, tram e treno", "Autobús, tranvía y tren"]],
    ["voiture", /garer|parking|a3|autoroute|voiture/, ["En voiture", "By car", "De carro", "Mit dem Auto", "In auto", "En coche"]],
    ["route", /vélo|trottinette/, ["Vélo et trottinette", "Bike and scooter", "Bicicleta e trotinete", "Fahrrad und E-Scooter", "Bici e monopattino", "Bici y patinete"]]
  ],
  bail: [
    ["cadeau", /garantie|état des lieux/, ["Garantie et état des lieux", "Deposit and inventory", "Caução e vistoria", "Kaution und Protokoll", "Cauzione e verbale", "Fianza e inventario"]],
    ["euro", /loyer|meublé|charges|poubelles|frais d'agence|ne paie plus, que faire/, ["Loyer et charges", "Rent and charges", "Renda e despesas", "Miete und Nebenkosten", "Affitto e spese", "Alquiler y gastos"]],
    ["famille", /./, ["Colocation, séparation, animal", "Flat-sharing, separation, pets", "Partilha de casa, separação, animais", "WG, Trennung, Haustier", "Coinquilini, separazione, animali", "Piso compartido, separación, animales"]]
  ],
  vehicule: [
    ["euro", /vendre|casse|occasion|nom du vendeur|taxe auto|vignette/, ["Acheter, vendre, payer la taxe", "Buying, selling, paying the tax", "Comprar, vender, pagar o imposto", "Kaufen, verkaufen, Steuer zahlen", "Comprare, vendere, pagare la tassa", "Comprar, vender, pagar el impuesto"]],
    ["eclair", /électrique/, ["Voiture électrique", "Electric cars", "Carro elétrico", "Elektroauto", "Auto elettrica", "Coche eléctrico"]],
    ["outil", /contrôle technique/, ["Contrôle technique", "Vehicle inspection", "Inspeção técnica", "Technische Kontrolle", "Revisione", "Inspección técnica"]],
    ["dossier", /immatricul|plaque|carte grise/, ["Immatriculer, plaque, carte grise", "Registering, plates, papers", "Matricular, placa, documentos", "Anmelden, Kennzeichen, Papiere", "Immatricolare, targa, documenti", "Matricular, placa, papeles"]]
  ],
  titre_sejour: [
    ["famille", /conjoint|inviter|partenaire|ma famille/, ["Famille et visites", "Family and visits", "Família e visitas", "Familie und Besuch", "Famiglia e visite", "Familia y visitas"]],
    ["lettre", /refus/, ["Un refus", "A refusal", "Uma recusa", "Ablehnung", "Un rifiuto", "Un rechazo"]],
    ["calendrier", /cinq ans|changer d'employeur|renouveler/, ["Rester, renouveler, changer", "Staying, renewing, changing", "Ficar, renovar, mudar", "Bleiben, verlängern, wechseln", "Restare, rinnovare, cambiare", "Quedarse, renovar, cambiar"]],
    ["passeport", /./, ["Venir et demander le titre", "Coming and applying", "Vir e pedir o título", "Kommen und beantragen", "Venire e chiedere il permesso", "Venir y pedir el permiso"]]
  ],
  sorties: [
    ["jeux", /enfants|piscine|sport/, ["Avec les enfants", "With children", "Com crianças", "Mit Kindern", "Con i bambini", "Con niños"]],
    ["pousse", /baigner|promener|camping|du vélo/, ["Dehors", "Outdoors", "Ao ar livre", "Draußen", "All'aperto", "Al aire libre"]],
    ["billet", /visiter|musées|concert|casemates/, ["Visites et culture", "Sights and culture", "Visitas e cultura", "Besichtigung und Kultur", "Visite e cultura", "Visitas y cultura"]],
    ["calendrier", /fêtes|magasins|artifice|fête dans|brocante/, ["Fêtes, magasins, brocantes", "Festivals, shops, flea markets", "Festas, lojas, feiras", "Feste, Läden, Flohmärkte", "Feste, negozi, mercatini", "Fiestas, tiendas, mercadillos"]]
  ],
  permis: [
    ["permis", /hors d'europe|passer le permis|quel âge|périmé|17 ans|camionnette|européen|perdu mon permis/, ["Passer, échanger, renouveler", "Getting, exchanging, renewing", "Tirar, trocar, renovar", "Machen, umtauschen, erneuern", "Prendere, convertire, rinnovare", "Sacar, canjear, renovar"]],
    ["alerte", /./, ["Amendes, points, retrait", "Fines, points, losing your licence", "Multas, pontos, retirada", "Bußgeld, Punkte, Entzug", "Multe, punti, ritiro", "Multas, puntos, retirada"]]
  ],
  frontalier: [
    ["impot", /impôt|imposé|déclarer|csg/, ["Impôts", "Taxes", "Impostos", "Steuern", "Imposte", "Impuestos"]],
    ["soin", /sécurité sociale|accoucher|médecin|télétravail/, ["Santé, sécurité sociale, télétravail", "Health, social security, home working", "Saúde, segurança social, teletrabalho", "Gesundheit, Sozialversicherung, Homeoffice", "Salute, previdenza, telelavoro", "Salud, seguridad social, teletrabajo"]],
    ["frontiere", /./, ["Habiter et acheter de l'autre côté", "Living and shopping across the border", "Viver e comprar do outro lado", "Jenseits der Grenze wohnen und einkaufen", "Vivere e comprare oltre confine", "Vivir y comprar al otro lado"]]
  ],
  assurance_auto: [
    ["alerte", /accident|panne|abîmé|cassé/, ["Accident, panne, vol", "Accident, breakdown, theft", "Acidente, avaria, roubo", "Unfall, Panne, Diebstahl", "Incidente, guasto, furto", "Accidente, avería, robo"]],
    ["contrat", /assurance|tous risques|assurer|au contrat/, ["Choisir ou changer d'assurance", "Choosing or changing insurance", "Escolher ou mudar de seguro", "Versicherung wählen oder wechseln", "Scegliere o cambiare assicurazione", "Elegir o cambiar de seguro"]],
    ["route", /pneus|vitesse|alcool|siège|ceinture|conduire/, ["Règles de la route", "Rules of the road", "Regras da estrada", "Regeln im Verkehr", "Regole della strada", "Normas de circulación"]]
  ],
  conges: [
    ["calendrier", /férié/, ["Jours fériés", "Public holidays", "Feriados", "Feiertage", "Giorni festivi", "Festivos"]],
    ["lettre", /dates de congé|déjà acceptés|ne répond pas|à la fin de l'année|malade pendant/, ["Dates, refus, report", "Dates, refusals, carrying over", "Datas, recusas, adiamento", "Termine, Ablehnung, Übertrag", "Date, rifiuti, riporto", "Fechas, rechazos, aplazamiento"]],
    ["famille", /formation|sans solde|mon père|mariage/, ["Congés spéciaux", "Special leave", "Licenças especiais", "Sonderurlaub", "Congedi speciali", "Permisos especiales"]],
    ["soleil", /combien de jours|je viens de commencer|temps partiel|convention/, ["Combien de jours", "How many days", "Quantos dias", "Wie viele Tage", "Quanti giorni", "Cuántos días"]]
  ]
};
// Ce que tout le monde cherche passe en tête de son thème.
var D_ABORD = /numéro d'urgence|trouver un médecin|combien est remboursé un rendez-vous|salaire minimum au|préavis pour démissionner|avant de signer|heures travaille-t-on|faut-il pour ouvrir|perdu ma carte bancaire|d'apport|mon loyer est-il trop cher|quelle garantie|inscription à l'école|vraiment gratuits|contrôle technique et combien|immatriculer un véhicule|comment obtenir un titre de séjour \?|faire venir ma famille|quels sont les jours fériés|congé donne la loi|que visiter|passer le permis|paie-t-il ses impôts|jours de télétravail/;
// faq : [question française, …] dans l'ordre ; rend [{ic, nom, n:[rangs]}], sans thème vide.
function ranger(id, questions, l) {
  var T = G[id];
  if (!T) return null;
  var L = LANGUES.indexOf(l), R = T.concat([AUTRES]).map(function (t) { return { ic: t[0], nom: t[2][L], n: [] }; }), perdues = [];
  questions.forEach(function (q, i) {
    var m = q.toLowerCase(), k = 0;
    while (k < T.length && !T[k][1].test(m)) k++;
    R[k].n.push(i);
    if (k === T.length) perdues.push(q);
  });
  if (perdues.length && l === "fr") console.warn("Sans thème (_outils/groupes.js) : " + id + " : " + perdues.join(" | "));
  return R.filter(function (r) { return r.n.length; }).map(function (r) {
    var d = function (i) { return D_ABORD.test(questions[i].toLowerCase()); };
    r.n = r.n.filter(d).concat(r.n.filter(function (i) { return !d(i); }));
    return r;
  });
}
module.exports = { ranger: ranger, G: G };
