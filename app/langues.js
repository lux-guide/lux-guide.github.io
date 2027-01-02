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
    fr: "annees racheter changer fournisseur le la les l un une des de du d au aux et ou a en pour dans sur par avec est sont il elle je j tu nous vous ils que qu qui quoi comment quand combien dois doit puis peux peut mon ma mes mais ce cette ces son sa ses y n ne pas plus s se si faut quel quelle quels quelles c ai suis etre avoir faire fait me moi mon votre notre leur chez sans sous apres avant pourquoi on t m cela ca trop au",
    en: "the i my how much many do does did can could is are am be a an to where when what which who why in on of for and or it its me we you your our they need have has had must should would will want get if with without from at not no this that there any some by about after before as luxembourg won don didn doesn t s give gives back today he she me us so just tonight tomorrow",
    pt: "o a os as um uma de do da dos das no na nos nas em e ou que como quanto quanta quantos quantas onde quando qual quais quem posso pode devo tenho tem ter meu minha meus minhas eu me nao se para por com sem ao aos sou estou esta e ser fazer faco foi ha isso este esta mais preciso quero porque depois antes luxemburgo peco pedir hoje vou ja ate minha me te lhe queremos quer precisamos temos podemos vale pena",
    de: "der die das den dem des ein eine einen einem einer ich du er sie es wir ihr mein meine meinen meinem meiner wie viel viele wo wann was wer warum welche welcher welches ist sind bin war hat habe haben kann muss darf soll will mochte und oder zu zum zur im in an am auf fur von vom mit ohne nicht kein keine bei nach aus um wenn man mir mich sich noch vor bekomme brauche mache machen tun luxemburg heute gibt jetzt schon wollen brauchen konnen mussen duerfen durfen sollen uns unser unsere",
    it: "il l d c lo la i gli le un uno una di del della dei delle dello al alla ai alle da dal dalla in nel nella nei e ed o che come quanto quanta quanti quante dove quando quale quali chi posso puo devo ho ha avere mio mia miei mie io mi non si per con senza su sul sono sei essere fare faccio cosa questo questa piu voglio serve perche dopo prima lussemburgo oggi adesso entro ci mi ti gia vogliamo dobbiamo possiamo abbiamo servono",
    es: "el la los las lo un una unos unas de del al a en y e o u que como cuanto cuanta cuantos cuantas donde cuando cual cuales quien puedo puede debo tengo llevo llevamos tiene tener hay mi mis su sus yo me no si se por para con sin sobre es son soy estoy esta este esto eso ser estar hacer hago fue ha he mas quiero necesito porque despues antes luxemburgo hoy ya hasta muy le nos les han hemos he queremos podemos tenemos necesitamos pasa vamos voy va vais"
  };
  // Des mots courants, qui disent la langue mais comptent aussi pour le sujet.
  var SIGNES = {
    en: "open business flu shot shipping noise housing permit retirement heating wasp nest roof cellar mice living located safe barks month break lease rubbish collection surgery apprenticeship at sick while unemployed baby bleach drank someone calling hearing price physiotherapist reimbursed probation during summoned fired smell buying repaint grandparents fireworks shops doubled contract written become driver leave share non-compete compete medical travel widow homeless address yells shouts inspection price museums drugs takes really free transport bus got fine ticket salary salaries calculator earn was stolen lost bike phone bill wrong work job home house flat rent landlord pay tax school child children husband wife money car doctor help find open register holiday salary boss neighbour",
    pt: "abono vacina gripe funciona farmacia servico moveis saco azul queixa apresentar campismo selvagem ninho vespas ratos fica morar viver explicacoes matematica torneira agua beber ladra cao rescindir subsidio natal analises sangue doente desemprego aprendizagem bebeu lixivia alguem segue aparelho auditivo fisioterapeuta reembolso gas convocatoria cheira despedido comprar carro usado agredido fui guardar recibos velocidade excesso lojas ferias domingo artificio preco condominio condomínio teste preço fatura admissao viuva pensao abrigo morada autocarro noturno cortar luz vao almoco avariou inquilino inspecao museus gratuitos ganho brutos liquido recebo abrir empresa salario trabalhar votar apartamento bicicleta quero despedir preciso aprender pagar divorcio divorciar morreu mae pai bolsa estudo estudar casar consigo perdi emprego trabalho casa renda senhorio carro filho filha filhos marido mulher dinheiro escola imposto impostos medico autocarro comboio custa carta creche ajuda ferias receber vizinho patrao noite demito demitir faz",
    de: "monatskarte jahreskarte fahrkarte steuervorauszahlung vorauszahlung schulbus vergessen tasche verloren grippeimpfung notapotheke möbel zoll funktioniert anzeige erstatten zelten wald schnee räumen sofa entsorgen heizung kaputt parkausweis anwohnerparken flug annulliert verspätet rentenalter firma gründen ratten keller wespennest bis wann kindersitz leitungswasser trinken nachhilfe mietzuschuss hausaufgaben bellt hund vorzeitig gehalt einburgerung sprachtest sonntagsarbeit zuschlag schimmel laborergebnisse sehen ausland lehre jahren werde gestalkt horgerat kosten physiotherapie krankenkasse kaufen kundigung probezeit gebrauchtwagen riecht brennt gericht aufbewahren streichen auszug lohnzettel mietvertrag krankschreibung verlangern supermarkt sonntag silvester feuerwerk offen umsonst probearbeiten arbeite vertrag taxifahrer werden arbeiten samstags wasserrechnung hoch pflicht wettbewerbsverbot arbeitsvertrag einstellungsuntersuchung witwenrente beantragen obdachlos adresse strom abgestellt vaterschaft anerkennen unverheiratet gehalt frankreich technische kontrolle preis kuhlschrank kaputt mieter museen kostenlose ausflug drogen nimmt wird diplom anerkannt wurde gestohlen verloren fahrrad braucht pflege vater mutter arbeit wohnung miete vermieter zahlen geld kind kinder schule steuer steuern auto arzt hilfe krank urlaub mann frau kostet kostenlos schwanger nachbar chef lohn rente",
    it: "abbonamento frontalieri scuolabus vaccino influenza farmacia turno mobili dogana funziona sporgere denuncia caldaia rotta parcheggio vespe topi cantina autostrada restituire acquisto vivere abitare affitto rubinetto bolletta ripetizioni compiti abbaia cane disdire anticipo italiana valida muffa tredicesima risultati esami sangue operare germania apprendistato anni apparecchio acustico fisioterapista rimborso tribunale convocazione odore incendio cucina aggredito strada tasse vendite ridipingere conservare malattia prolungare negozi domenica capodanno fuochi spese troppo condominiali diventare tassista tasse sugli cambiare bolletta acqua sulla assunzione comprare pagato meno senza casa indirizzo staccano prezzo revisione pausa pranzo musei gratuiti davvero guadagno lordi netto stipendio salario lordo mettermi proprio malato neonato appartamento bicicletta aprire internet dichiaro trovo licenziato licenziata lavorare pagare divorzio divorziare morto morta padre madre borsa studio studiare sposarsi riesco lavoro casa affitto proprietario soldi figlio figlia figli scuola tasse auto medico aiuto marito moglie costa andare diritto assegni ferie gratuito patente pensione vicino notte capo stipendio",
    es: "autobus fronterizos internet no funciona vacuna gripe farmacia guardia muebles funciona bolsa azul acampada denuncia poner pedir reembolsa caldera averiada aparcamiento avispas ratas vivir barrio grifo agua deberes ladra dejar acabar moho navidad operarme alemania audifono precio fisioterapeuta reembolso gas comprar coche usado huele citacion fuego agredieron cuanto tiempo facturas medica prolongar tiendas abiertas nochevieja petardos enfermo competencia viudedad pension hogar direccion cortar luz van museos gano brutos neto salario baja enfermedad enfermo llevo sueldo cobro cobrar bruto pagar paga divorcio divorciarme murio madre padre beca estudios estudiar casarme perdi perdido empleo trabajo trabajar trabajando casa piso vivienda alquiler alquilar dueno propietario coche hijo hija hijos hijas marido mujer dinero escuela colegio impuesto impuestos medico autobus tren cuesta permiso carnet guarderia ayuda ayudas vacaciones vecino jefe empresa noche despedido despedida despedir dimitir paro jubilarme fianza abrir cuenta buscar encontrar encuentro aprender embarazada enfermo enferma multa ciudadano espanol espanola hablo habla vivo vivir autonomo autonoma tarjeta aparcamiento discapacitado discapacitados hacerme montar becas padres boda idioma idiomas votar reclamar reclamacion seguro mudarme mudo basura perro robado robaron ordenador hipoteca nevera"
  };
  // Ceux qui s'écrivent aussi en français, ou presque : seuls, ils ne disent rien.
  var FRANCAIS = /^(baby|home|medical|travel|inspection|transport|ticket|salaries|house|child|teste|medico|creche|physiotherapie|adresse|krank|rente|proprio|internet|studio|ferie|patente|pension|autobus|carnet|espanol)$/;
  // Appris des fiches par _outils/signes.js : ne pas modifier à la main.
  var APPRIS = {
    en: "abroad account across adopt adult advance afford affordable agency agreement airport alcoholic allowance allowed alone already annual another anymore anything apartment appeal apply apprentice arrested asbestos asks aunt autistic average away banks beaten because been being belgian benefit benefits better birth bitten bought boyfriend brazil breakdown breaks bring broke broken brother building bullied called came cancel cancelled cannot care career carer castle certificate certified changed changes charged charging charity cheap cheaper cheapest cheaply chest childcare childminder choose christmas citizen citizenship claim claims cleaner collect comes coming company complaint compulsory contest contracts copy cost costs count country covered crash crown custody customs damage damaged damp dangerous daughter daycare days deadline deadlines death debt debts declared deduct degree delivery dementia dentist deposit depressed died disability disabled disagree dismissal dismissed drink driving early elderly electric electricity emergency employed employment ending energy english enough entitled equipment evening exchange expensive expired fake fall father feel fees financial finding fire fishing fixed flatmate flight foreign foreigner forward found french fridge friend friends front furniture garden german germany gets gift goes going good grant gross hall hand happens harassment haven health healthcare here high higher hiking hire holidays identity impounded income india inheritance inheriting instalments insurance insure insured insurer interest internship into invest invoice january keep keeps kids kill kindergarten kitchen know late learn leash leaving less lessons library license lift limit loan locked longer look looking lose losing lottery loud lower luggage luxembourger make mandatory marriage married marry maternity mattress meet membership meter mind miss missed missing model months more mortgage mother motorway mould move moved moving mutual myself nationality near needs never next noisy notary nothing nursery offers official often operator order ordered origin outside over overtime owner paediatrician panels papers paperwork parcel park parked partnership party passport paternity paying payments payslip pediatrician period petrol pharmacist pharmacy plate pothole power pregnancy pregnant protected quit raising receive received recognise recognised record refund refunded refused registered registering registration reimburse rejected remote renew rents repair repairs resign resignation results ride rights road roadworthiness room rules sale sales same savings scammed schedule seasonal secondary security seller several shared shed shifts shop short sign signed signing siren sleep smoking solar sold something soon spain speak speaking speaks speech speeding spouse stamp state steps still stop stopped straight street study subscription summer sunday sundays supplier surname swallowed swim take taken taking talk taxed teacher technical telework tell term than theft their them therapist things think third threatens tobacco together took towed town transfer tree trial turn tyres under unemployment university unmarried unpaid until used vaccine vaccines valid vehicle very voting voucher wage wages wallet wants warning washing water wedding weeks well went windows winnings worked worker works worn worth write years",
    pt: "abertas acabei acessivel acidente acontece acordo adiantados adotar ainda ajudar ajudas alem alemanha alemao alfandega alguma algumas alugar ameaca andar animais apelido apostila aquecimento arrendamento arrendar arrendo arrisco arvore assaltaram assedio assinar assinatura assinei associacao atestado atrasado atraso aulas aumentar autoestrada autorizacao avariado avioes baixa baixar banho barulho bate bilhete bolor brasileira buraco cabo cadeira caducou caes caixa carregador cartao carteira casal casamento castelo caucao cedo chefe chega chegar chego chegou cheias cidadao cidade cigarros coisa coisas comecar comeco comigo comissao companheiro complementar comprei comunas concordo conducao conduzir conflito conjuge construir contam contestar continua correio corrigir crianca criancas criar curriculo custo datas declaracao declarou deducao deduzir defeito deficiencia deitar deixar deixou demais demissao demora dentario dentes descontar descontos despedimento despesas desporto detido direito direitos direto dividas doacao documentos doenca donativo duas eleicoes eletrica eletricidade eletrico embora empregada empregador emprestimo encomenda encontrei encontro enfermagem enfermeira enfermeiro engoliu ensino entregar errada escolher escrever esqueci esse estacao estacionamento estacionar estagio estao estrangeiro estudante estudos europeia europeu exame experiencia experimental extraordinarias fala falar fale faltar faltou fechar feira feriado feriados festas ficar fico financas fiquei fixa fogo fora fornecedor franca frigorifico fronteira fronteirico fronteiricos funcao ganha garagem ginasio graca gravida gravidez habitacao heranca herdo hora humidade idade identidade idosa idosos independente indexacao inscrever inscrevo inscricao inverno irmao janeiro janelas jardim juros levantar levar licenca liceu ligo limpeza livrete livros lixo logo loja longa mala mandar manha maternidade medo meio melhor mesmo minuta mobilar moro morrer muda mudanca mudar mudei mudou muito nacionalidade nasceu nascimento nosso noutro nova novo numa obriga obrigacoes obrigar obrigatoria obrigatorio obtenho obter oculos operado ordem orgaos origem outra outro pagam pagamentos paguei paineis papeis partilhada partiu passaporte passar passeio passos paternidade pede peito pela pelo perco perdeu perigoso perto pessoa pilula podem pontos portugues pouco poucos poupanca prazo prazos precisa previo primeiro primeiros processo procurar procuro professor quarto razao rebocado rebocaram recebe recebi receita reciclagem recolha reconhecer reconhecido recorrer recusa recusar recusaram recusou reduz reembolsada reembolsadas reembolsado reembolsados reembolsar reforma reformar registada registar registo regras rendas rendimentos renovo reparar roubado roubaram sair saldos saude seguranca selo separacao servicos sinto sofro sozinha sozinho taxa telefone telemovel teletrabalho televisao termo tirou tive trabalha trabalhador trabalhei trabalhos traduzir trajeto transfronteirico tratar trazer trela trocar uniao universidade vaga vejo velho vencimento venda venho verao verdes verificar vezes viagem vidro vinheta volta voltar",
    de: "aber abfindung abgeben abgeholt abgelaufen abgelehnt abgeschleppt abholen abitur ablehnen abschluss absetzen abzug achten alkohol allein alleinerziehende alten altenheim alter altersvorsorge anbieter andere anderen anderes andern andert anerkennung anfechten angeben angehorigen angehoriger angekommen angemeldet angst anmelden anmeldung anspruch apotheke apotheker arbeitet arbeitgeber arbeitslos arbeitslosengeld arbeitsloser arbeitsplatz arbeitszeiten arztbesuch asbest attest aufenthalt aufenthaltstitel ausgezogen auslander auslandischer auslandisches ausserhalb ausweis ausziehen autobahn autoversicherung baden bahn bahnhof bankkarte bankkonto baum bausparen beantrage bedroht beerdigung befristeter beginnt behalt behalten behindert behinderung behorde behorden beide beim bekommen bekommt belgien belgische benzin beschadigt besichtigen besser beste bestellt besteuert betreuung betriebsrente bezahlbar bezahlbare bezahle bezahlen bezahlt bibliothek billiger bleiben bleibt blitzer brasilien brief brille brust brutto burg dammung darauf dass dauert denke depressiv deutscher deutschland diebstahl dienstplan droht ehepartner eigenkapital eigentumer eines eingeschlagen einkommen einrichten einschreiben einziehen elektroauto eltern elternteil elternurlaub elternzeit endet entbinden entlassen entscheidet erbe erbschaftssteuer erfahre erhoht erkenne erlaubt erlebe erledigen eroffne eroffnen erstattet erstattung ersten erwachsene erwachsener essen etwas europas fahre fahren fahrzeit fahrzeugschein fallt falsche familie familiennachzug fange feiertag feiertage fenster ferienjob ferienlager fest festgenommen finanzamt finde finden firmenwagen fitnessstudio flughafen flugzeuge franzosisch franzosische frei freund frist fristen fruher fuhrerschein fuhrungszeugnis gartenhaus geandert gearbeitet geben geblieben geboren geburt geburtsurkunde gefahren gefunden gehe gehen geht gekundigt geldbeutel gelten gemeinde gemobbt genehmigung geoffnet gerade gerichtsvollzieher gesprach gestorben gestrichen gesucht gewalt gewalttatig gezahlt gilt glasfaser grenze grenzganger grunde grundsteuer gultig gunstig gunstiger gunstigste gunstigsten gutes handler handwerker handy hangt hatte haus hausarzt hause haushaltshilfe hauskauf hauskredit hausratversicherung haustiere heirat heiraten heizol helm herkunft hilfen hilft hochzeit homeoffice hundesteuer ihre impatriates jahr januar jemand jemanden karte kasse katze kauf kaufvertrag kaution keinen kennzeichen kinderarzt kindergeld kinderkrippe kindern kinderwunschbehandlung kindes kita klasse koffer komme kommen kommt konto kopie korrigieren krankenhaus krankenpfleger krankenschwester krankenversichert krankenwagen krankgeschrieben krankheit krankmeldung kredit kreditzinsen krippe kundige kundigen kundigungsfrist kurzen laden ladestation lange larm lasse lassen lastschrift lauft laut lebe leben lebensbescheinigung lebenshaltungskosten lebenslauf lebensversicherung lege lehnt leine lerne lernen lernt lesen leute liegen liegt lohnabrechnung lohnindexierung luxemburger luxemburgisch luxemburgische luxemburgischen luxemburgs macht makler mangel mause medikamenten mehr mehrwertsteuernummer meines meinung melde meldet mieten mietkommission mietwohnung mindestlohn mindestrente mitbringen mitnehmen mobel monatsgehalt morgen mull mullabfuhr mulltonne muster mutterschutz nachbarn nachholen nachste nacht nachtarbeit nachts namen neben nebenjob nebenkosten nehmen nettogehalt neue nichts niedriger notar notruf nummer paar paket papiere parke parken parkplatz partnerschaft passiert passt patienten personalausweis pflegehelfer platz polizei portemonnaie praktikum pramie privat prufen prufung punkte raten rauchen rechner rechnung rechnungen rechte reden regeln regelung reifen reisen reisepass reparatur reparieren rezept richtige roller rufe sack scheiden scheidung schenken schenkung schicke schicken schlagt schlecht schliesse schliesst schloss schlussel schlussverkauf schmerzen schnell schreiben schulden schwangerschaft schweiz schwimmbad schwimmen sehe selbst selbststandig selbststandiger senkt sofort sohn solaranlage sonntags sorgerecht sozialversicherung sozialversicherungskarte sozialwohnung spende sperrmull spricht staat staatsangehorigkeit staatsburgerschaft stadt stark stehen steht stelle steuererklarung steuerkarte steuerklasse strafzettel strasse streit stromanbieter stromausfall studienbeihilfe studierende studium stunden suche suchen tabak tage tagesmutter teilzeit telearbeit termin teurer tier todesfall treiben trennung ubersetzen uberstunden uberweisung umgezogen umschreiben umtauschen umziehen umzug unterhalt unterlagen unterschreiben unterschrieben unterschrift urlaubstage urlaubstermine vaterschaftsurlaub verdiene verdient verdoppelt verein vergleiche vergleichen verheiratet verkaufe verkaufen verkaufer verlangen verlangt verlasse verlassen verlasst verliere vermiete vermieten verpasst verschluckt verschwunden versicherer versichern versichert versicherung verspatet versteuern visum vorher vorlage vorruhestand vorschreiben wahlen wahrend wandern waschmaschine wasserschaden wechseln wechsle wegen wegziehe wegziehen weihnachtsgeld weiss weit weiter welchem welchen wende wenig weniger widerrufen widerspruch wiederholen winterreifen wirklich wochenende woher wohin wohne wohnen wohnsitzbescheinigung worauf zahle zahlt zahlungsbefehl zahnarzt zahnschmerzen zeit ziehe ziehen zigaretten zimmer zinsen zuerst zuruck zuruckbekommen zurucktreten zuruckzahlen zusatzversicherung zustimmung zwei zweite zwingt",
    it: "abbassarmi abito accessibile accordo addebito adottare aerei affidamento affittare affitti agenzia aiuta aiutarlo aiutarmi aiuti albero alcol allo alloggio altra altro ambulanza amico ammalo ancora andarmene andato andra animale animali anno annullare anzianita aperti aperto appena arredare arriva arrivata arrivato arrivo asilo assegno assicurare assicurato assicurazione assicurazioni associazione assumere attivita attrezzi autistico autovelox avuto avvisare avviso azienda badante bagno bambini bambino banca basso belgio benzina bere biglietto bisogna bisogno bollette bollo bonifico buono busta buttare butto calcolare cambiato campeggio cani canone cantiere casellario casetta cassa castello cauzione cellulare cercare cerco certificato chiamare chiamo chiede chiedere chiude chiudere citta cittadinanza cognome collettivo colloquio comincio compagno complementare comprato comune comuni condivisa confine confrontare confronto congedo coniuge contano contanti contatore contestare conto contratti contratto contributi contro controllare convertire conviene convocato coppia correggere corrente corsi corso costano costo dall dallo danneggiato danno dare dato datore debiti dedurre deduzione degli dell denti depresso detrarre dichiarare dichiarazione difetto dimenticato dimettersi dimetto dimissioni diritti disabile disabilita disdetta disoccupato disoccupazione divano divento documenti dolore donazione economico elettrica elettricita elettrico emergenza entrare eredita eredito esame esercitare esiste esistenza estero estivo famiglia familiare familiari fanno farlo farmacista farmi fastidio fatto fattura festivi finestre finisce fino firmare firmato fisco formazione fornitore francese fratello frontaliero frontiera fumare funerale fuoco fuori gasolio gatto genitore genitori gennaio giardino giorni giorno giudiziario gomme gravidanza guadagna guidare guido guinzaglio hanno idea identita immatricolare imparare impatriati impiego impormi imposta imposte impresa incidente incinta indennita indicizzazione infermiera infermiere infortunio insegnante integrativa integrazione interessi invalidita invernali inviare iscrivere iscrivo italia italiano lascia lasciare lascio lavora lavorato lavori legge lettera lezioni libero libretto libri licenziamento licenziarmi liceo lite luce lussemburghese lussemburghesi lutto macchina male mamma manca mandare mangiare mantenimento mappa massimo maternita medicinali meglio mensa mentre mese mesi minaccia modello molto morire nascita nato negozio niente noleggiare nostro notaio notturno nuova obbliga obbligatoria ogni oltre operatore ordine ospedale ottenere ottengo ottiene pacco padrone paese pagano pagata pagati palestra pannelli parcheggiare parla parlare partire partita partorire passaporto passato passi paternita paura perdere perdo pericoloso permesso petto picchia piccolo pneumatici polizia popolare portafoglio portare portato possono posta posto pratiche preavviso prelevare prendere prendo prepensionamento preso prestito presto previdenza primi privata prossimo pubblica pubblici pubblico punti qualche qualcosa qualcuno raccolta raccomandata ragazza recuperare redditi reddito registrata regole residenti residenza restare restituisce ricarica ricetta riceve ricevere ricevero ricevo ricevuto riciclo ricongiungimento riconoscere riconosciuto ricorso riduce rifiuta rifiutano rifiutare rifiutato rifiuti rimborsarmi rimborsata rimborsate rimborsati rimborsato rimossa rimosso rinnovare rinnovo riparazioni ripetere riposo riprendere riscaldamento rischia rischio risparmi risparmio ristorante ritardo ritirato rivolgersi rotto rubata rubato rumore sabato sacco saldi sapere sbagliata sbagliato scade scadenza scadenze scaduta scaduto scegliere scheda scritto secondo seguire sento separazione settimana siamo sicurezza sigarette smart societa soggiorno solari sotto spazzatura sposare sposati sposato stanza stare stata stato stazione stesso stipendi straniero straordinari studente studi subaffittare subisco subito successione sull svizzera tabacco targa tassa tassati tasso tata tedesco telelavoro tenere tessera tetto tirocinio titolo togliere tornare tradurre tragitto trasferirmi trasferirsi trasferisco traslocare trasloco trasporti treno trovare trovato ufficiale ufficio umidita unione universita usare usata uscire vacanza vacanze vado valigia vecchio vedo velocita vendere vendita venditore venire verificare vetro viaggio violenza visita visitare vita vorrei votare vuole zaino",
    es: "abogado acabo acoso acudir acuerdo ademas administracion adonde adoptar aduana aeropuerto ahora ahorro ahorros aleman alguien alguna alquileres alquilo amenaza amonestacion analisis animales anonima antecedentes aparcado aparcar apellido apostilla aprendizaje arbol argentina argentino asegurar asequible asociacion autopista averia aviones ayudarle ayuntamiento bache bachillerato bajarme bajo billete buen busco cabecera cada calefaccion calle cambiado cambiar cambiarme campamento canjear canon cargador carne cartera casarnos casarse casero caseta castillo certificada cierra circulacion ciudad clase clases cobrado colectivo comedor comision compartida compartido complementario compre comprobar comunidad conducir conductor conduzco conmigo conocer conseguir conservar conyuge correa corregir correo coste cotizados crear cristal cubo cuentan cuidado dado danado debe declaracion deducir defecto dejado denegado deporte derecho derechos desgravar despido detenido deuda deudas devolucion devuelve devuelven dimision dimito discapacidad divorciarse doble dolor donacion drogas echarme edad educar efectivo ejercer electrica electricidad electrico elegir elijo embarazo empadronarme empezar empiezo empleada encontrado enero enfermera enfermeria enfermero enseguida entierro equivocada espana estacion estamos estudiante estudio extranjero factura fallecido fallecimiento familiares fechas festivos fiesta fiestas fijo firmado firmar formacion frontera fronterizo fuera funcion gafas gana garaje gimnasio grua habitacion hablar hable hace hacienda hecho heredo herencia hermano homologar humedad identidad indexacion ingresado ingresos inscribirme inspeccion instituto intereses inundable invierno irme irse jubilacion jubilar jubilarse larga latinoamericano libros licencia linea llamar llamo llega llegado llegar llego llevar logopeda maleta maternidad matrona maximo mayor mayores mejor miedo mientras mismo morir movil mucho mudado mudanza mudarse muelas muerte muerto municipios nace nacer nacido nacimiento nacionalidad necesita negarme negro neumaticos niega ninera nino ninos nocturno nomina novio nuestro nueva nuevo obliga obligatoria obligatorio obtener obtengo orden origen otra otro pagado pagan pague paneles papeles paquete pareja partida pasaporte pasar pasos paternidad pecho pega peligroso pensiones pero pide pido pierdo plaza plazo plazos pongo practicas preaviso prestacion prestaciones prestamo prestar primer primero primeros profesor propia proveedor prueba pueden puente puntos queda quedarme quiere rastro rebajas rechazar recibido reciclaje recien recogida reconoce reconocer reconozco recurro reembolsan reembolsarme regimen registrada registrar renta renuevo reparacion reparaciones robar rompio rota roto sacar salir salud sanidad segun seguridad senderismo separacion siento sigue silla sube subido sufro suscripcion tarda teletrabajar teletrabajo temporal tenido termina tienda tienen tipo todavia trabaja trabajador trabaje trabajos traducir traer tragado tramites transfronterizo tranvia tras trayecto universidad velocidad venta ventanas verano verdad viaje viejo viejos visado volver vuelvo"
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
    ((SIGNES[l] || "") + " " + (APPRIS[l] || "")).split(" ").forEach(function (m) { if (m) LUS[l][m] = 1; });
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
    // Un mois écrit à la française : « la crèche va baisser en avril » se lisait en espagnol.
    if (m.some(function (x) { return /^(janvier|fevrier|avril|juillet|aout|octobre|decembre)$/.test(x); })) { pts.fr += 1; net.fr++; }
    var l = Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; })[0];
    if (l === "fr") return null;
    // « Mieterhöhung erlaubt » : trois mots au plus, aucun de français (« a » est aussi italien et portugais), et un de quatre lettres ou plus qui n'existe
    // que dans cette langue : c'est assez.
    if (!m.some(function (x) { return x !== "a" && LUS.fr[x]; }) && m.length < 4 && m.some(function (x) { return x.length > 3 && LUS[l][x] && !LISTES[l][x] && !FRANCAIS.test(x) && Object.keys(LUS).filter(function (k) { return LUS[k][x]; }).length === 1; })) return l;
    return net[l] >= 1.5 && net[l] > net.fr + .5 ? l : null;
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

  // Un mot tout seul demande le sujet entier. La question voisine qui le contient peut parler
  // d'autre chose : « escola » ouvrait la crèche, « sueldo » l'arrêt maladie.
  var SEULS = {
    en: { job: "finding-a-job", jobs: "finding-a-job", work: "finding-a-job", salary: "gross-to-net-salary", hospital: "seeing-a-doctor", electricity: "money-problems", registration: "arrival" },
    pt: { escola: "escola", trabalho: "procurar-emprego", emprego: "procurar-emprego", salario: "salario-liquido", residencia: "autorizacao-de-residencia", hospital: "medico-e-urgencias", bebe: "abono-de-familia", renda: "encontrar-casa" },
    de: { schule: "schule", arbeit: "arbeit-finden", job: "arbeit-finden", krankenhaus: "arzt-und-notfall", versicherung: "krankenversicherung", strom: "wenn-das-geld-fehlt", anwalt: "beschwerde" },
    it: { scuola: "scuola", medico: "medico-e-emergenze", ospedale: "medico-e-emergenze", lavoro: "cercare-lavoro", stipendio: "stipendio-netto", passaporto: "documenti-di-identita" },
    es: { colegio: "escuela", escuela: "escuela", trabajo: "buscar-trabajo", empleo: "buscar-trabajo", sueldo: "salario-neto", salario: "salario-neto", residencia: "permiso-de-residencia" }
  };

  // { sure, question, texte, fiche, aussi } : la question voisine, sinon la fiche, sinon rien.
  function chercher(l, I, q) {
    var seul = mots(q), page = seul.length === 1 && Object.prototype.hasOwnProperty.call(SEULS[l], seul[0]) && SEULS[l][seul[0]];
    var directe = page && I.fiches.filter(function (d) { return d.f.f === page; })[0];
    if (directe) return { sure: true, texte: directe.f.r, points: directe.f.k.slice(0, 3), fiche: directe.f, aussi: [] };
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
    return w.SIM ? Promise.resolve() : script(racine + "app/bareme.js?v=40").then(function () { return script(racine + "app/simulateur.js?v=43"); });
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
  // ---------- « Where is Bereldange? », « Miete in Howald » ----------
  // Les villages et les quartiers de chaque commune sont dans app/carte_accueil.js.
  // autour : les mots qui entourent un nom de lieu quand on demande où il est, ou comment on y vit.
  var LIEU = {
    en: { page: "rents-and-travel-times", autour: /^(rent|rents|flat|apartment|apartments|housing|living|live|located|which|commune|municipality|district|neighbou?rhood|area|village|town|city|part|moving|move|safe|dangerous|nice|good|quiet|family|families|children|kids|place|cost|price|expensive|luxembourg|far|near|like|know|tell|vs|better|between)$/, vivre: /\b(live|living|move|moving|rent|flat|apartment|district|neighbou?rhood)\b/, sur: /\b(safe|dangerous)\b/, sep: ",", eur: "€#",
      quartier: "# is a district of Luxembourg City.", commune: "# is in the commune of @.", deux: "Several communes have a place called #: @.", et: " and ", loyer: "a flat is advertised at # a month on average", trajet: "about # to the capital by public transport in the morning", h: " h ", min: " min", rien: "no average rent is published", securite: "The guide has no official figure on safety for each commune.", ville: "Luxembourg City" },
    pt: { page: "rendas-e-transportes", autour: /^(renda|rendas|aluguer|apartamento|apartamentos|casa|morar|viver|moro|vivo|fica|ficam|comuna|bairro|zona|aldeia|cidade|parte|mudar|seguro|segura|perigoso|perigosa|bom|boa|calmo|familia|filhos|criancas|preco|caro|cara|luxemburgo|longe|perto|melhor|entre|conhecer)$/, vivre: /\b(morar|viver|moro|vivo|mudar|renda|bairro|apartamento)\b/, sur: /\b(segur[oa]|perigos[oa])\b/, sep: "\u00a0", eur: "#\u00a0€",
      quartier: "# é um bairro da Cidade do Luxemburgo.", commune: "# fica na comuna de @.", deux: "Há um lugar chamado # em várias comunas: @.", et: " e ", loyer: "um apartamento é anunciado, em média, por # por mês", trajet: "cerca de # até à capital em transporte público, de manhã", h: " h ", min: " min", rien: "não há renda média publicada", securite: "O guia não tem números oficiais sobre a segurança de cada comuna.", ville: "Cidade do Luxemburgo" },
    de: { page: "mieten-und-fahrzeiten", autour: /^(miete|mieten|wohnung|wohnungen|haus|wohnen|wohne|leben|lebe|liegt|liegen|gemeinde|viertel|stadtteil|ortsteil|dorf|stadt|teil|gehort|ziehen|umziehen|sicher|gefahrlich|schon|gut|ruhig|familie|familien|kinder|kinderfreundlich|preis|teuer|kostet|luxemburg|weit|nahe|besser|zwischen|oder)$/, vivre: /\b(wohnen|wohne|leben|lebe|ziehen|umziehen|miete|wohnung|viertel|stadtteil)\b/, sur: /\b(sicher|gefahrlich)\b/, sep: ".", eur: "#\u00a0€",
      quartier: "# ist ein Stadtteil von Luxemburg-Stadt.", commune: "# gehört zur Gemeinde @.", deux: "Einen Ort namens # gibt es in mehreren Gemeinden: @.", et: " und ", loyer: "eine Wohnung wird im Schnitt für # im Monat angeboten", trajet: "etwa # bis zur Hauptstadt mit öffentlichen Verkehrsmitteln, morgens", h: " Std. ", min: " Min.", rien: "keine Durchschnittsmiete veröffentlicht", securite: "Der Ratgeber hat keine amtlichen Zahlen zur Sicherheit je Gemeinde.", ville: "Luxemburg-Stadt" },
    it: { page: "affitti-e-trasporti", autour: /^(a|affitto|affitti|appartamento|appartamenti|casa|abitare|vivere|abito|vivo|trova|trovano|comune|quartiere|zona|paese|citta|parte|trasferirmi|trasferirsi|sicuro|sicura|pericoloso|pericolosa|bello|bella|buono|tranquillo|famiglia|famiglie|bambini|figli|prezzo|caro|cara|costa|lussemburgo|lontano|vicino|meglio|tra)$/, vivre: /\b(abitare|vivere|abito|vivo|trasferirmi|trasferirsi|affitto|quartiere|appartamento)\b/, sur: /\b(sicur[oa]|pericolos[oa])\b/, sep: ".", eur: "#\u00a0€",
      quartier: "# è un quartiere di Lussemburgo città.", commune: "# si trova nel comune di @.", deux: "C'è un luogo chiamato # in più comuni: @.", et: " e ", loyer: "un appartamento è offerto in media a # al mese", trajet: "circa # fino alla capitale con i mezzi pubblici, al mattino", h: " h ", min: " min", rien: "nessun affitto medio pubblicato", securite: "La guida non ha dati ufficiali sulla sicurezza per comune.", ville: "Lussemburgo città" },
    es: { page: "alquileres-y-transporte", autour: /^(alquiler|alquileres|piso|pisos|apartamento|casa|vivir|vivo|queda|esta|encuentra|municipio|barrio|zona|pueblo|ciudad|parte|mudarme|mudarse|seguro|segura|peligroso|peligrosa|bueno|buena|bonito|tranquilo|familia|familias|ninos|hijos|precio|caro|cara|cuesta|luxemburgo|lejos|cerca|mejor|entre)$/, vivre: /\b(vivir|vivo|mudarme|mudarse|alquiler|barrio|piso)\b/, sur: /\b(segur[oa]|peligros[oa])\b/, sep: ".", eur: "#\u00a0€",
      quartier: "# es un barrio de la ciudad de Luxemburgo.", commune: "# está en el municipio de @.", deux: "Hay un lugar llamado # en varios municipios: @.", et: " y ", loyer: "un piso se anuncia de media a # al mes", trajet: "unos # hasta la capital en transporte público, por la mañana", h: " h ", min: " min", rien: "no hay alquiler medio publicado", securite: "La guía no tiene cifras oficiales sobre la seguridad de cada municipio.", ville: "Ciudad de Luxemburgo" }
  };
  // Des noms de lieux qui sont aussi des mots : seuls, ils ne comptent que si l'on parle d'y habiter.
  // « Strassen » est une commune, et « Straßen » veut dire des rues.
  var LIEUX_COMMUNS = /^(gare|cents|grund|berg|findel|moulin|born|bill|cap|sell|ville haute|muhlenbach|strassen|weiler|hamm|contern|ell|proz|sir|ohn)$/;
  var NOMS = null;
  function lieuxDe(q) {
    var C = w.CARTE_ACCUEIL, reste = " " + mots(q).join(" ") + " ", cites = [];
    if (!NOMS && C && C.nomsDeLieux) NOMS = C.nomsDeLieux(function (t) { return mots(t).join(" "); });
    (NOMS || []).forEach(function (n) {
      var i = reste.indexOf(" " + n.mot + " ");
      if (i < 0) return;
      cites.push({ n: n, i: i }); reste = reste.replace(" " + n.mot + " ", " | ");
    });
    return { cites: cites.sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.n; }), reste: reste.replace(/\|/g, " ") };
  }
  // La même forme que chercher(), ou null.
  function lieu(l, I, q) {
    var D = LIEU[l], t = lieuxDe(q), f = I.fiches.filter(function (d) { return d.f.f === D.page; })[0], communes = [], dits = [];
    if (!f || !t.cites.length || t.cites.length > 4 || /\d/.test(q)) return null;
    if (t.reste.split(" ").some(function (m) { return m && !LISTES[l][m] && !D.autour.test(m); })) return null;
    if (t.cites.length === 1 && LIEUX_COMMUNS.test(t.cites[0].mot) && !D.vivre.test(t.reste)) return null;
    function ville(c) { return c[0] === "Luxembourg" ? D.ville : c[0]; }
    t.cites.forEach(function (n) {
      var noms = n.c.map(ville);
      if (n.c.length > 1) dits.push(D.deux.replace("#", n.nom).replace("@", noms.join(D.et)));
      else if (n.nom !== "Luxembourg-Ville" && n.nom !== n.c[0][0]) dits.push(n.c[0][0] === "Luxembourg" ? D.quartier.replace("#", n.nom) : D.commune.replace("#", n.nom).replace("@", noms[0]));
      n.c.forEach(function (c) { if (communes.indexOf(c) < 0) communes.push(c); });
    });
    if (D.sur.test(t.reste)) dits.push(D.securite);
    return { sure: true, calcul: true, question: t.cites.map(function (n) { return n.nom === "Luxembourg-Ville" ? D.ville : n.nom; }).join(", "), texte: dits.join(" "), fiche: f.f, aussi: [],
      points: communes.map(function (c) {
        var m = c[2], x = [c[3] === null ? D.rien : D.loyer.replace("#", D.eur.replace("#", String(c[3]).replace(/\B(?=(\d{3})+$)/g, D.sep)))];
        if (m) x.push(D.trajet.replace("#", m < 60 ? m + D.min : Math.floor(m / 60) + D.h + (m % 60 ? (m % 60) + D.min : "").trim()));
        return ville(c) + ": " + x.join("; ") + ".";
      }) };
  }
  // Le nom du lieu ne dit rien du sujet : « school in Bonnevoie » se cherche comme « school ».
  function sansLieux(q) {
    var t = " " + mots(q).join(" ") + " ";
    lieuxDe(q).cites.forEach(function (n) { if (!LIEUX_COMMUNS.test(n.mot) && !/lu(x|ss)emb/.test(n.mot)) t = t.replace(" " + n.mot + " ", " "); });
    return t.trim() || q;
  }
  function repondre(l, I, q, racine) {
    return salaire(l, I, q, racine).then(function (r) {
      if (r) return r;
      // Déjà là sur les accueils ; ailleurs, sans réseau, on répond sans connaître les lieux.
      var pret = w.CARTE_ACCUEIL ? Promise.resolve() : script(racine + "app/carte_accueil.js?v=4").catch(function () {});
      return pret.then(function () { return lieu(l, I, q) || chercher(l, I, sansLieux(q)); });
    });
  }

  var GUIDES = {};
  function charger(l, racine) {
    if (!GUIDES[l]) GUIDES[l] = fetch(racine + l + "/guide.json").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (g) { return indexer(l, g); }).catch(function (e) { delete GUIDES[l]; throw e; });
    return GUIDES[l];
  }

  w.LANGUES = {
    detecter: detecter, indexer: indexer, chercher: chercher, brutDemande: brutDemande, lieu: lieu, sansLieux: sansLieux, SEULS: SEULS, DIT: DIT,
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
