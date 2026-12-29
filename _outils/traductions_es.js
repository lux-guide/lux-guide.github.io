// Les résumés en espagnol. Même forme que traductions_pt.js : [question française, question, réponse],
// et seulement les questions qui comptent le plus. Les empreintes sont à part : après relecture,
// node _outils/pages.js --relu es <fiche>. Le texte français fait foi.
"use strict";
module.exports = {
  arrivee: {
    fichier: "llegada", titre: "Los primeros ocho días", seo: "Mudarse a Luxemburgo: qué hacer en los primeros ocho días", theme: "Instalarse",
    resume: "Todo empieza en el municipio (commune). Sin esta declaración no hay número de identificación, seguridad social, banco ni escuela.",
    corps: [
      "El primer trámite después de la mudanza no es el banco ni la empresa: es el municipio, la commune. Tiene ocho días para declarar su llegada en la oficina de población, a menudo llamada Biergercenter. Se tarda unos veinte minutos, y todo lo demás depende de esto.",
      "Saldrá con dos documentos que le pedirán en todas partes: el certificado de residencia (certificat de résidence) y, para los ciudadanos de la Unión Europea que se quedan más de tres meses, el certificado de registro (attestation d'enregistrement).",
      { h: "Tres plazos, no uno solo" },
      "El plazo de ocho días vale para la declaración de llegada. Hay otros dos plazos, y no cumplirlos sale más caro que el primero.",
      "Quien no es ciudadano de la Unión Europea no tiene ocho días sino tres, desde su entrada en el país, para hacer esta misma declaración. El plazo es corto y cuenta desde la entrada, no desde la mudanza.",
      "Además, la declaración de llegada no basta. Un ciudadano de la Unión Europea que se queda más de tres meses debe rellenar una declaración de registro en el mismo municipio, en los noventa días siguientes a su llegada. Quien no es ciudadano de la Unión Europea debe pedir el permiso de residencia (titre de séjour) como muy tarde tres meses antes del fin del visado D. Son dos trámites distintos del primero, cada uno con su plazo.",
      { h: "La matricule, la llave de todo" },
      "El certificado lleva su número de identificación nacional, la matricule. Tiene trece cifras: la fecha de nacimiento al revés (año, mes, día) seguida de cinco cifras. Le servirá en la seguridad social, en Hacienda, en el banco, en la escuela y en el municipio. Apúntelo: lo va a escribir muchas veces.",
      { h: "Qué llevar" },
      "Lleve los originales de los documentos de identidad de cada persona de la familia, el contrato de alquiler firmado o la escritura de compra y, según su situación, los certificados de nacimiento y de matrimonio. Algunos municipios piden documentos recientes o traducidos: compruébelo antes de ir, para no tener que volver.",
      "La mayoría de los municipios atiende ahora con cita, que se pide por internet. En la vuelta al cole las citas se acaban pronto, y eso puede bastar para pasarse de los ocho días. Reserve incluso antes de tener las llaves."],
    aRetenir: ["Ocho días después de la mudanza, no después de firmar el contrato. Solo tres días para quien no es ciudadano de la Unión Europea.", "La matricule la da el municipio, no la seguridad social.", "Pedir cita por internet antes de llegar."],
    faq: [
      ["Dans quel ordre faire les démarches en arrivant ?", "¿En qué orden hago los trámites al llegar?", "Empiece por el municipio: el certificado de residencia se lo pedirán en todas partes. Después viene el banco, y luego la guardería o la escuela. En el seguro de enfermedad le inscribe su empresa. Si trae su coche, tiene 6 meses para matricularlo aquí."],
      ["Je suis hébergé chez quelqu'un, puis-je me déclarer à la commune ?", "Vivo en casa de otra persona. ¿Puedo empadronarme?", "Sí. Tiene que demostrar que vive allí de verdad, por ejemplo con el acuerdo escrito del propietario o de quien ocupa la vivienda. Los documentos cambian de un municipio a otro: llame antes de ir."],
      ["Comment obtient-on le matricule ?", "¿Cómo se obtiene la matricule?", "Se asigna al registrarse en el municipio y aparece en el certificado de residencia, como número de identificación. Tiene trece cifras: la fecha de nacimiento al revés, seguida de cinco cifras."]]
  },
  matricule: {
    fichier: "seguridad-social", titre: "Seguridad social y reembolsos", seo: "Seguridad social en Luxemburgo: alta y reembolso de las consultas", theme: "Instalarse",
    resume: "Para un asalariado, el alta es automática. En general se paga primero y se recibe el reembolso después.",
    corps: [
      "Una vez que tiene la matricule, si es asalariado no tiene que hacer nada: la empresa declara su entrada al Centre commun de la sécurité sociale (CCSS). La tarjeta llega después por correo, y se la pedirán en el médico y en la farmacia. Los autónomos deben declarar su actividad ellos mismos, en un plazo de ocho días.",
      { h: "Pagar primero, cobrar después" },
      "Esto sorprende a muchos recién llegados: en general paga la consulta entera, y luego la Caisse nationale de santé (CNS) le devuelve el 88 % de la tarifa oficial para un adulto, el 80 % si el médico va a su casa y el 100 % para un menor de 18 años. Si el médico usa el pago inmediato directo (paiement immédiat direct), solo paga su parte. Para el reembolso, la caja necesita los datos de su cuenta bancaria, que se envían con la primera solicitud. Si cambia de cuenta, avise por escrito e indique su matricule.",
      "En la práctica, guarde algo de dinero para las primeras semanas. Una familia con varias consultas al llegar puede adelantar varios cientos de euros antes del primer reembolso.",
      { h: "¿Necesito un seguro complementario?" },
      "El seguro obligatorio deja una parte a su cargo en la habitación individual del hospital, los tratamientos dentales caros y las gafas. Por eso mucha gente tiene un seguro privado complementario, de una aseguradora local o de una mutua. Compare los límites anuales y no solo el precio: ahí es donde los contratos son realmente distintos."],
    aRetenir: ["Asalariado: nada que hacer, se encarga la empresa.", "Autónomo: declaración al CCSS en ocho días.", "Guardar dinero para adelantar los gastos."],
    faq: [
      ["Qui déclare l'entrée à la sécurité sociale ?", "¿Quién me da de alta en la seguridad social?", "La empresa, si es asalariado: declara su entrada al Centre commun de la sécurité sociale, sin que usted tenga que hacer nada. La tarjeta llega después por correo. Los autónomos declaran su actividad ellos mismos, en un plazo de ocho días."]]
  },
  banque: {
    fichier: "banco", titre: "Banco y pagos", seo: "Abrir una cuenta bancaria en Luxemburgo: documentos, fianza y LuxTrust", theme: "Dinero e impuestos",
    resume: "Una cuenta luxemburguesa no es obligatoria, pero facilita la fianza de la vivienda y la identidad digital.",
    corps: [
      "Por ley, un IBAN europeo basta para cobrar el salario y pagar el alquiler: está prohibido rechazar una cuenta de otro país de la zona SEPA. En la práctica hay dos razones para abrir una cuenta en Luxemburgo. La primera es la fianza de la vivienda, que los bancos extranjeros en general no dan. La segunda es LuxTrust, la llave digital de los servicios del Estado, a menudo gratis para los clientes de un banco local y de pago si se pide directamente.",
      "Para abrir una cuenta hacen falta un documento de identidad, un justificante de domicilio y, casi siempre, el contrato de trabajo. Los principales bancos son Spuerkeess, el banco del Estado, BIL, BGL BNP Paribas, ING y Banque Raiffeisen.",
      "Compare las tarifas antes de elegir, porque cambian mucho de un banco a otro. Mire el coste de la cuenta, de las tarjetas y de las transferencias, y si sale más barato cuando domicilia el salario."],
    aRetenir: ["Un IBAN SEPA extranjero no se puede rechazar para el salario.", "En la práctica, la cuenta local hace falta para la fianza de la vivienda.", "Abrir la cuenta antes de firmar un contrato de alquiler."],
    faq: [
      ["Je me suis fait arnaquer sur internet, que faire ?", "Me han estafado por internet. ¿Qué hago?", "Rápido, bloquee la tarjeta: 49 10 10, y después llame al banco. Cambie sus contraseñas. Si alguien ha tenido acceso a su ordenador, corte internet y borre el programa que le hizo instalar. Guarde los mensajes, los números y la dirección del sitio, y denuncie a la policía, aunque la cantidad sea pequeña."],
      ["J'ai signé un crédit à la consommation, puis-je changer d'avis ?", "He firmado un crédito al consumo. ¿Puedo echarme atrás?", "Sí, durante 14 días y sin dar razones. Escriba por carta certificada para tener una prueba, y devuelva el dinero recibido. Después de ese plazo siempre puede pagar antes, todo o una parte. Antes de firmar, compare la tasa anual con todo incluido de varios bancos."]]
  },
  recherche_logement: {
    fichier: "encontrar-vivienda", titre: "Encontrar vivienda", seo: "Alquilar piso en Luxemburgo: precios, documentos y estafas que evitar", theme: "Vivienda",
    resume: "Hay poca oferta. Un expediente completo y una garantía ya lista marcan la diferencia.",
    corps: [
      "Hay pocas viviendas en alquiler, sobre todo en la capital y alrededor. Las mejores desaparecen en pocos días, y no siempre gana quien paga más: a menudo es quien tiene el expediente completo y listo para usar.",
      { h: "Preparar el expediente antes de visitar" },
      "Reúna todo antes: documentos de identidad, contrato de trabajo o promesa de empleo, las tres últimas nóminas y los datos bancarios. Si ya la tiene, añada la confirmación de que su banco puede dar la garantía del alquiler. Ahí es donde suelen quedarse bloqueados los candidatos extranjeros, y eso es lo que le distinguirá.",
      { h: "Dónde buscar" },
      "La mayor parte de la oferta está en los portales de anuncios, pero otra parte pasa por las agencias, los grupos de extranjeros y el boca a boca en el trabajo. Las grandes empresas y las instituciones tienen a menudo un servicio que ayuda a encontrar vivienda: pregunte, suele estar incluido en la contratación.",
      { h: "Buscar también fuera de la capital" },
      "El precio baja mucho al salir de la ciudad de Luxemburgo, pero lo que cuenta no es la distancia: es el transporte. Un municipio a veinte kilómetros en una línea de tren puede ser más rápido que uno a diez kilómetros mal comunicado. Mire los horarios reales de la parada más cercana, a las horas en que viaja, antes de decidir.",
      "Cuente también con los plazos, uno tras otro: abrir la cuenta, luego la garantía, luego la firma, luego el inventario de la vivienda. Entre la primera visita y las llaves rara vez pasan menos de tres o cuatro semanas."],
    aRetenir: ["Tener el expediente completo antes de la primera visita.", "La garantía bancaria es lo que más bloquea a los candidatos extranjeros.", "Elegir un municipio por su transporte, no por la distancia."],
    faq: [
      ["Comment repérer une fausse annonce de logement ?", "¿Cómo reconozco un anuncio falso?", "Un precio demasiado bueno, una vivienda que no se puede visitar y una cantidad que pagar para reservar: es justo la estafa que describe la policía, y apunta sobre todo a quien todavía está en el extranjero. No pague nada antes de visitar y firmar, y corte el contacto ante la menor duda."],
      ["Combien paient vraiment les locataires ?", "¿Cuánto pagan de verdad los inquilinos?", "Más de la mitad de los alquileres de pisos va de 1.000 a 1.750 € al mes. En la ciudad de Luxemburgo, el alquiler mediano es de 25,56 € por m². El este y el norte del país son mucho más baratos. Cuidado antes de mudarse: los contratos recientes cuestan bastante más que los antiguos."],
      ["Où trouver une colocation au Luxembourg ?", "¿Dónde encuentro una habitación o un piso compartido?", "El portal oficial Luxembourg.lu aconseja Appartager.lu, un sitio de anuncios. Algunos anuncios pueden ser de pago. Visite antes de pagar nada. Antes de firmar, pregunte si hay un solo contrato para todos o un contrato por habitación: con uno solo, cada uno puede tener que pagar la parte de los demás."]]
  },
  bail: {
    fichier: "contrato-de-alquiler", titre: "Firmar un contrato de alquiler", seo: "Contrato de alquiler en Luxemburgo: fianza, agencia e inventario", theme: "Vivienda",
    resume: "Desde el 1 de agosto de 2024, la fianza no puede pasar de dos meses y los gastos de agencia se reparten.",
    corps: [
      "La ley protege mejor a los inquilinos. Desde la reforma del 1 de agosto de 2024, la fianza (garantie locative) no puede pasar de dos meses de alquiler, frente a tres antes. Los gastos de agencia se reparten a medias entre el propietario y el inquilino, cuando antes los pagaba todos el inquilino. Con un alquiler de 2.000 euros, el ahorro a la entrada pasa fácilmente de 3.000 euros.",
      { h: "La garantía bancaria: cuidado con el tiempo" },
      "La fianza es casi siempre una garantía bancaria, que en la práctica solo da un banco luxemburgués. Un IBAN extranjero, aunque sea europeo, en general no basta. Y abrir una cuenta también lleva tiempo y pide documentos. Ocúpese pronto, o perderá la vivienda frente a alguien mejor preparado.",
      { h: "El inventario decide su fianza" },
      "Si el propietario pide una garantía, es obligatorio hacer a la entrada un inventario del estado de la vivienda (état des lieux), firmado por los dos. Es lo que, comparado con el de salida, decide si recupera la garantía, dos o tres años después. Fotografíe todas las habitaciones, incluso lo que parece sin importancia, y guarde las lecturas de los contadores. Ese cuarto de hora vale varios miles de euros cuando se vaya.",
      { h: "Leer las prohibiciones antes de comprar muebles" },
      "Muchos contratos prohíben, sin acuerdo escrito del propietario, taladrar las paredes y hacer cambios, subarrendar y tener animales. Así no comprará muebles de pared que no podrá montar. En general no está prohibido taladrar: hace falta un acuerdo escrito, y a menudo basta un correo electrónico. Si no está de acuerdo con el alquiler o los gastos, escriba primero al propietario: un mes después puede acudir a la comisión de alquileres del municipio (commission des loyers), y nunca antes de seis meses de contrato. Los demás conflictos van al juez de paz hasta 10.000 euros, y al tribunal de distrito (tribunal d'arrondissement) por encima."],
    aRetenir: ["Fianza: dos meses como máximo desde el 1 de agosto de 2024.", "Gastos de agencia a medias.", "Fotografiarlo todo en el inventario de entrada, sin excepción."],
    faq: [
      ["Mon loyer est trop lourd, l'État peut-il m'aider ?", "El alquiler es demasiado caro. ¿Puede ayudarme el Estado?", "Sí, con 10 a 520 € al mes. El alquiler sin gastos debe pasar del 25 % de los ingresos netos del hogar. Esos ingresos no pueden pasar de 45.473,65 € al año para una persona sola, u 86.396,09 € con un hijo. La solicitud se hace en cualquier momento, y hay que repetirla si cambia de vivienda."],
      ["Je n'ai pas l'argent pour la garantie locative, que faire ?", "No tengo dinero para la fianza. ¿Qué puedo hacer?", "El Estado puede avalarle ante el propietario. A cambio, usted ahorra esa cantidad en 3 años. Pida el certificado antes de firmar: vale 3 meses y da confianza al propietario. Hay que tener ingresos regulares desde hace al menos 3 meses."],
      ["Le propriétaire ne me rend pas ma garantie locative, que faire ?", "El propietario no me devuelve la fianza. ¿Qué hago?", "La primera mitad se debe como muy tarde un mes después de entregar las llaves, si el inventario de salida está conforme y no hay alquileres pendientes. Pasado ese plazo, envíe una carta certificada exigiendo el pago: hay una carta lista en el sitio, en francés. Sin respuesta, decide el juez de paz."],
      ["Mon propriétaire augmente le loyer, en a-t-il le droit ?", "El propietario me sube el alquiler. ¿Puede hacerlo?", "Sí, pero la subida no puede pasar del 10 %. Si le parece demasiado, escríbale primero. Sin acuerdo al cabo de un mes, puede acudir a la comisión de alquileres del municipio, nunca antes de seis meses de contrato."],
      ["En colocation, dois-je payer si un colocataire ne paie plus ?", "Comparto piso. ¿Tengo que pagar si otro deja de pagar?", "Sí, si todos firmaron el mismo contrato: el propietario puede pedir el alquiler entero a uno solo. Con un contrato por habitación, cada uno debe solo su parte. Escriban un acuerdo entre ustedes y hagan un inventario cuando alguien se vaya."]]
  },
  contrat_travail: {
    fichier: "contrato-de-trabajo", titre: "Contrato de trabajo, periodo de prueba y despido", seo: "Contrato de trabajo en Luxemburgo: periodo de prueba, preaviso y despido", theme: "Trabajo",
    resume: "El contrato indefinido es la regla. La prueba dura hasta seis meses, a veces doce, y el preaviso depende de la antigüedad.",
    corps: [
      "En Luxemburgo lo normal es el contrato indefinido (CDI). El contrato temporal (CDD) es la excepción: debe servir para una tarea precisa y no duradera, no puede pasar de 24 meses con las renovaciones, y solo se renueva dos veces. Si se superan estos límites, cuenta como contrato indefinido. En todos los casos, exija un contrato escrito y firmado, como muy tarde el día en que empieza.",
      { h: "El periodo de prueba" },
      "La prueba solo existe si está escrita en el contrato. Dura como mínimo dos semanas. Como máximo dura tres meses si su formación es inferior al certificado de aptitud técnica y profesional (CATP), seis meses en el caso general, y doce meses cuando el salario bruto mensual llega a 536 euros al índice 100, es decir, unos 5.318 euros al índice de finales de 2026. En un contrato temporal no puede pasar de un cuarto de la duración del contrato. No se renueva, pero una enfermedad la alarga los días de ausencia, un mes como máximo.",
      "En las dos primeras semanas, ni usted ni la empresa pueden terminar el contrato, salvo falta grave. Después es sencillo, pero con preaviso: cuatro días por cada mes de prueba previsto, como mínimo quince días y como máximo un mes. Para seis meses de prueba son 24 días. El preaviso debe acabar como muy tarde el último día de la prueba: después el contrato es definitivo, y la empresa que se ha retrasado debe seguir el procedimiento normal de despido.",
      { h: "Preaviso e indemnización" },
      "Después de la prueba, la empresa que despide debe dar dos meses de preaviso si usted lleva menos de cinco años, cuatro meses entre cinco y diez años, y seis meses a partir de diez años. Quien dimite debe la mitad: uno, dos o tres meses. El preaviso no empieza el día de la carta: empieza el día 15 del mes si la carta se entrega antes de esa fecha, y el día 1 del mes siguiente si se entrega después del día 14. Una carta enviada el 16 hace perder dos semanas.",
      "A partir de cinco años de antigüedad, quien es despedido con preaviso tiene además derecho a una indemnización: un mes de salario a partir de cinco años, dos meses a partir de diez, tres a partir de quince, seis a partir de veinte, nueve a partir de veinticinco y doce a partir de treinta años. La antigüedad se cuenta al final del preaviso. En una empresa de menos de veinte trabajadores, la empresa puede alargar el preaviso en lugar de pagar. No hay indemnización en caso de falta grave ni de dimisión.",
      { h: "Impugnar un despido" },
      "La carta de despido con preaviso no tiene que decir los motivos, algo que sorprende a mucha gente. Es usted quien debe pedirlos, por carta certificada, en el mes siguiente. La empresa tiene entonces un mes para responder por carta certificada, con motivos precisos, reales y serios. Si no responde a tiempo, el despido es improcedente.",
      "Para ir al tribunal de trabajo tiene tres meses. Cuentan desde el despido si no pidió los motivos, desde la respuesta de la empresa si respondió, o desde el final del plazo de un mes si no dijo nada. Una reclamación escrita enviada a la empresa durante esos tres meses abre un nuevo plazo, de un año. Estos plazos son estrictos: si los deja pasar, pierde el derecho a reclamar, por bueno que sea su caso.",
      "La Inspección de Trabajo (ITM) informa gratis a trabajadores y empresas y controla que se respete la ley. No decide conflictos individuales: solo el tribunal de trabajo puede declarar improcedente un despido y conceder una indemnización. Mire también si su sector tiene un convenio colectivo, que puede ser mejor que la ley."],
    aRetenir: ["Prueba: seis meses como máximo en el caso general, no se renueva y debe estar escrita en el contrato.", "Preaviso: dos, cuatro o seis meses para la empresa, la mitad para el trabajador.", "Pedir los motivos por carta certificada en un mes, y después tres meses para ir al tribunal."],
    faq: [
      ["Mon employeur ne me paie pas mon salaire, que faire ?", "La empresa no me paga el salario. ¿Qué hago?", "El salario se debe como muy tarde el último día del mes. Envíe una carta certificada exigiendo el pago, con un plazo de 8 o 15 días. Si no paga, acuda a la Inspección de Trabajo (ITM) o al tribunal de trabajo. Tiene tres años para reclamar."],
      ["Que risque-t-on à travailler au noir ?", "¿Qué me puede pasar si trabajo en negro?", "Una multa de 251 a 5.000 €, para quien trabaja y para quien da el trabajo. Si se repite en los cinco años siguientes, puede haber prisión. Y sin declaración no cotiza para la jubilación ni para el paro. ¿La empresa no le ha declarado? Llame a la Inspección de Trabajo (ITM), 247-76100."],
      ["Dans quelle langue doit être mon contrat de travail ?", "¿En qué idioma debe estar mi contrato?", "En un idioma que usted y la empresa entiendan: el francés no es obligatorio. Un contrato en un idioma que no entiende se puede anular. No firme con prisas: pida una traducción, o al menos que le expliquen el salario, los horarios y la prueba."],
      ["Comment sont payées les heures supplémentaires ?", "¿Cómo se pagan las horas extra?", "Primero en descanso: una hora y media de descanso pagado por cada hora de más. Si no es posible, o si se va antes, cada hora se paga un 40 % más, sin impuesto. Un convenio colectivo puede dar más: el 50 % en los bancos y los seguros. Los altos directivos no tienen derecho."],
      ["Je veux changer de travail, comment démissionner ?", "Quiero cambiar de trabajo. ¿Cómo dimito?", "Envíe una carta certificada, o pida a la empresa que firme su copia. El preaviso es de un mes hasta cinco años de antigüedad, dos meses entre cinco y diez años, tres meses después. Empieza el día 15 del mes o el día 1 del mes siguiente. Firme primero el nuevo contrato."],
      ["Mon CDD se termine, que se passe-t-il ?", "Se acaba mi contrato temporal. ¿Qué pasa?", "Termina en la fecha prevista. Se puede renovar dos veces, sin pasar de 24 meses en total. Para volver a contratarle con un temporal en el mismo puesto, la empresa debe esperar un tercio de la duración del contrato. Si no se respetan estas reglas, pasa a ser indefinido."]]
  },
  chomage: {
    fichier: "paro", titre: "Perder el empleo: paro y ADEM", seo: "Paro en Luxemburgo: quién tiene derecho, cuánto se cobra y cómo pedirlo", theme: "Trabajo",
    resume: "Quien vive en Luxemburgo se inscribe en la ADEM y cobra el 80 % del salario bruto, con un límite. Quien vive al otro lado de la frontera cobra de su país.",
    corps: [
      "Perder el empleo en Luxemburgo no se tramita igual si vive aquí o no. Quien vive aquí acude a la ADEM, el servicio de empleo, que le inscribe y paga el paro. Quien vive en un país vecino depende del servicio de su país, aunque haya cotizado años en Luxemburgo. Es lo primero que hay que entender, y lo que más confunde.",
      { h: "Quién tiene derecho" },
      "Hay que vivir en Luxemburgo, tener entre 16 y 64 años, poder trabajar y estar disponible, y haber trabajado al menos 26 semanas en los doce meses antes de inscribirse, con un mínimo de dieciséis horas por semana. El paro es para quien ha perdido el empleo sin quererlo: si dimitió o fue despedido por falta grave, en principio no tiene derecho. Piénselo bien antes de irse sin otro contrato firmado.",
      "Primero se inscribe como demandante de empleo y después pide el paro. Desde el 1 de julio de 2025, la solicitud se hace por internet, como muy tarde cuatro semanas después de perder el empleo. En la práctica, inscríbase el día siguiente al fin del contrato: los días perdidos antes de inscribirse no se recuperan.",
      { h: "Cuánto y durante cuánto tiempo" },
      "El paro es del 80 % del salario bruto medio de los tres meses anteriores, y del 85 % si tiene uno o más hijos que dan derecho a la rebaja de impuestos. La paga extra y las primas no cuentan. Después se descuentan las cotizaciones y el impuesto, como en un salario.",
      "Hay un límite: dos veces y media el salario social mínimo, luego dos veces cuando el paro pasa de 182 días en un año, y una vez y media en caso de prórroga. Para quien ganaba bien, la caída es por eso mucho mayor que el 80 % anunciado, y aumenta a los seis meses. Haga las cuentas antes de necesitarlo.",
      "Se cobra durante tantos meses como haya trabajado en el periodo de referencia, hasta doce meses. Hay prórrogas, sobre todo a partir de los 50 años, para quien ha cotizado mucho tiempo: seis meses más con veinte años de cotización, nueve meses con veinticinco años, doce meses con treinta años.",
      { h: "Sus obligaciones" },
      "El paro trae deberes. Debe estar disponible, acudir a las citas del consejero, responder a las ofertas propuestas y avisar si vuelve a trabajar, aunque sea poco tiempo o a tiempo parcial. Faltar a una cita sin motivo o rechazar un empleo adecuado puede suspender el paro. Avise también a la ADEM antes de cualquier estancia en el extranjero.",
      { h: "Si vive en un país vecino" },
      "Si vive en Francia, Bélgica o Alemania, le paga el servicio de su país, con sus propias reglas, teniendo en cuenta los últimos salarios luxemburgueses. Para eso necesita el formulario U1, que prueba los periodos trabajados en Luxemburgo. La ADEM lo prepara a partir del certificado de trabajo que rellena la última empresa y se lo envía a casa. Pida ese certificado a la empresa en cuanto acabe el contrato: cualquier retraso suyo retrasa su primer pago.",
      "También puede inscribirse en la ADEM para que le ayuden a buscar empleo en Luxemburgo, pero esa inscripción no da derecho al paro luxemburgués. Al revés, quien vive aquí y se muda al otro lado de la frontera durante el paro cambia de régimen: infórmese antes de firmar un contrato de alquiler."],
    aRetenir: ["Inscribirse en la ADEM nada más acabar el contrato; el paro se pide por internet.", "El 80 % del bruto, el 85 % con hijos, pero con un límite de 2,5 y luego 2 veces el salario social mínimo.", "Quien vive en un país vecino cobra de su país, con el formulario U1."],
    faq: [
      ["Je viens d'être licencié, que faire en premier ?", "Me han despedido. ¿Qué hago primero?", "Inscríbase en la ADEM el día siguiente al fin del contrato: el paro se pide en las cuatro semanas siguientes. También puede pedir por escrito los motivos del despido: hay una carta lista en el sitio, en francés. Quien vive en un país vecino se inscribe en su país."],
      ["Combien touche-t-on au chômage au Luxembourg ?", "¿Cuánto se cobra de paro en Luxemburgo?", "El paro es del 80 % del salario bruto medio de los tres últimos meses, o del 85 % con un hijo a cargo. El límite es de dos veces y media el salario social mínimo, y de dos veces después de 182 días. Se cobra durante tantos meses como haya trabajado, hasta doce meses."],
      ["Ai-je droit au chômage si je démissionne ?", "¿Tengo derecho al paro si dimito?", "En principio, no. El paro es para quien pierde el empleo sin quererlo; la dimisión y el despido por falta grave lo excluyen por regla general. Es mejor tener un nuevo contrato firmado antes de dejar el antiguo."],
      ["Je suis frontalier et je viens d'être licencié au Luxembourg, qui me verse le chômage ?", "Vivo en un país vecino y me han despedido en Luxemburgo. ¿Quién me paga el paro?", "El servicio de su país de residencia, con sus reglas, y no la ADEM. Necesita el formulario U1, que la ADEM hace a partir del certificado de trabajo que rellena la última empresa. También puede inscribirse en la ADEM para buscar empleo, pero sin cobrar."]]
  },
  sante_pratique: {
    fichier: "medico-y-urgencias", titre: "Médico, farmacia y urgencias", seo: "Médico en Luxemburgo: urgencias, farmacia de guardia, pediatra y parto", theme: "Salud",
    resume: "Elige libremente a su médico, no tiene que pasar por un médico de cabecera, y hay un número único para las urgencias.",
    corps: [
      "El número de urgencias es el 112, gratuito en todo el país y desde cualquier teléfono. Para lo demás, el sistema es libre: no hay médico de cabecera obligatorio. Elige a su médico y puede ir directamente a un especialista.",
      "Esta libertad tiene un lado difícil: encontrar un médico que acepte nuevos pacientes puede llevar tiempo. Búsquelo antes de necesitarlo, sobre todo un pediatra o un ginecólogo.",
      "Por la noche y el fin de semana hay farmacias de guardia y centros médicos de guardia (maisons médicales de garde), con listas publicadas en internet y actualizadas cada día. Mire cuál le corresponde a su municipio nada más llegar.",
      { h: "Ayudar a una persona mayor a seguir en casa" },
      "El municipio organiza o coordina las comidas a domicilio e informa sobre el téléalarme, un botón conectado a un servicio de ayuda día y noche. Los dos son de pago. También hay redes de cuidados a domicilio. Si la persona necesita ayuda todos los días, pida el seguro de dependencia (assurance dépendance).",
      "El Senioren-Telefon, 247 86000, informa a las personas mayores y a sus familias. Es un servicio del Ministerio de Familia."],
    aRetenir: ["112 para las urgencias, gratuito.", "Puede ir directamente a un especialista.", "Buscar médico nada más llegar, antes de necesitarlo."],
    faq: [
      ["Quel médecin voir le soir ou le dimanche ?", "¿A qué médico voy por la noche o el domingo?", "A una maison médicale de garde, sin cita: en Luxemburgo, Belvaux o Ettelbruck, de 20 h a medianoche entre semana, desde las 8 h el fin de semana y los festivos. Después de medianoche, llame al 112. Para un niño: la pediátrica, en la Kannerklinik de Luxemburgo, de 19 h a 22 h entre semana, de 9 h a 21 h el fin de semana. En peligro inmediato, 112."],
      ["Quelle pharmacie est ouverte la nuit ?", "¿Qué farmacia está abierta por la noche?", "Una farmacia de guardia, abierta desde las 8 h hasta las 8 h del día siguiente. La lista del día está en el sitio del sindicato de farmacéuticos, indicado por el Portail Santé."],
      ["Où accoucher au Luxembourg ?", "¿Dónde puedo dar a luz en Luxemburgo?", "Hay 4 maternidades, y la elección es libre. Dos están en la ciudad de Luxemburgo, la clínica Bohler y la maternidad del CHL. Las otras están en el CHEM, en Esch, y en el CHdN, en el norte. También puede volver a casa muy pronto después del parto, o dar a luz en casa."],
      ["Les vaccins sont-ils obligatoires ?", "¿Son obligatorias las vacunas?", "No, pero se aconsejan mucho. Las del calendario oficial son gratuitas: solo paga la consulta. No compre la vacuna en la farmacia: la tiene el médico, y no se la reembolsarían, salvo casos raros como la gripe. Las vacunas para viajes las paga usted."]]
  },
  ecole: {
    fichier: "escuela", titre: "Escolarizar a los hijos", seo: "Escuela en Luxemburgo: pública, europea o privada, idiomas e inscripción", theme: "Familia",
    resume: "Hay tres caminos posibles, y la elección se prepara mucho antes de la mudanza.",
    corps: [
      "Es el trámite más largo de toda la instalación, y el primero que hay que empezar, incluso antes de buscar vivienda. Hay tres caminos, muy distintos.",
      { h: "La escuela pública, gratuita y en varios idiomas" },
      "En el ciclo 1, a partir de los cuatro años, se habla luxemburgués. En los ciclos 2 a 4, el niño aprende a leer y escribir en alemán; el francés se empieza a hablar en el ciclo 2 y a escribir en el ciclo 3. Una reforma, ALPHA, permite ahora a los padres elegir el alemán o el francés para aprender a leer. Empieza en el ciclo 1.2 en 2026/2027, llega al ciclo 2.1 en 2027/2028 y a toda la escuela fundamental hasta 2032/2033. La escuela pública integra muy bien a los niños que llegan pequeños. Para quien llega más tarde, la barrera del idioma es real: piénselo con franqueza, según la edad y el recorrido de su hijo.",
      { h: "Las escuelas europeas e internacionales" },
      "Las escuelas europeas enseñan por sección de idioma y llevan al bachillerato europeo. Los hijos del personal de las instituciones europeas tienen prioridad; las demás familias entran si hay sitio y pagan una matrícula. También hay seis escuelas europeas públicas, gratuitas, con secciones en inglés, francés o alemán, muy solicitadas. Por último, hay escuelas privadas con el bachillerato internacional o programas extranjeros, bastante caras.",
      { h: "Empezar pronto, y traer los papeles adecuados" },
      "En general, primero se registra en el municipio y después inscribe al niño. En las secciones más solicitadas, las plazas se acaban a veces un año antes. Para un niño de más de cuatro años que viene del extranjero, pida cita con el servicio de integración y acogida escolar, el SIA: orienta a alumnos de hasta 22 años, y la cita puede ser por vídeo, incluso antes de llegar. Confirme que hay plaza en la sección de idioma que quiere, y no solo en la escuela. Antes de salir de su país, pida a la escuela un certificado de baja y las notas de los últimos años, más difíciles de conseguir después. A partir de los doce años, el ministerio pide las notas de los dos últimos años. El curso empieza a mediados de septiembre: el 15 de septiembre en 2026 y también en 2027."],
    aRetenir: ["Empezar por la escuela, incluso antes que la vivienda.", "Confirmar la sección de idioma, no solo la escuela.", "Pedir el certificado de baja y las notas antes de irse."],
    faq: [
      ["Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?", "Mi hijo no habla francés ni luxemburgués. ¿Cómo le irá en la escuela?", "Pida cita con el SIA, el servicio que orienta a los alumnos que llegan del extranjero, incluso por vídeo antes de llegar. El luxemburgués domina a partir de los cuatro años, después vienen el alemán y el francés. También existen escuelas públicas europeas."],
      ["Je ne comprends pas l'enseignant de mon enfant, qui peut traduire ?", "No entiendo al profesor de mi hijo. ¿Quién puede traducir?", "Pida un mediador intercultural: es gratuito. Traduce durante las reuniones con la escuela, en unos cuarenta idiomas. Haga la solicitud por internet al menos 7 días laborables antes de la reunión."],
      ["À quel âge l'école est-elle obligatoire ?", "¿A qué edad es obligatoria la escuela?", "A los 4 años, si su hijo los cumple antes del 1 de septiembre, y hasta los 18 años. Desde los 3 años puede ir a la educación precoz, que no es obligatoria. El municipio le escribe antes del 15 de abril: pase después por la secretaría para terminar la inscripción."],
      ["Mon ado arrive au Luxembourg, dans quelle classe ira-t-il ?", "Mi hijo adolescente llega a Luxemburgo. ¿A qué clase irá?", "A partir de los 12 años, el SIA evalúa lo que sabe y propone una clase. Hay clases de acogida con mucho francés, y clases en francés o en inglés. Llame al 247-76570 y lleve las notas de los dos últimos años."],
      ["Mon enfant est harcelé à l'école, que faire ?", "Mi hijo sufre acoso en la escuela. ¿Qué hago?", "Escúchele y dígale que no es culpa suya. Hable después con el profesor o, en el instituto, con el SePAS, el equipo de psicólogos del centro. El CePAS también recibe a las familias, gratis y en secreto. Los niños pueden llamar al 116 111 sin decir su nombre. En peligro inmediato, llame a la policía."]]
  },
  impots_classes: {
    fichier: "clases-de-impuesto", titre: "Clases de impuesto", seo: "Clases de impuesto en Luxemburgo: 1, 1a y 2, parejas y segundo salario", theme: "Dinero e impuestos",
    resume: "Solo hay tres clases: 1, 1a y 2. Con los mismos ingresos, la diferencia entre la clase 1 y la clase 2 pasa a menudo de mil euros al mes.",
    corps: [
      "Hay tres clases de impuesto, y solo tres: no existe la clase 1b, ni subclases como 1a/1 o 2/2, que desaparecieron en 2008. Su clase pesa más en el salario neto que muchas negociaciones con la empresa.",
      "La clase 2 es la de los casados y las parejas registradas que declaran juntos: los ingresos se dividen entre dos (splitting), lo que baja mucho el impuesto. También vale, durante tres años, para quien se ha quedado viudo, se ha divorciado o se ha separado.",
      "La clase 1a reúne tres situaciones, para quien no está en la clase 2: los viudos, quien tiene una rebaja de impuestos por hijos, y quien ya había cumplido sesenta y cuatro años al empezar el año fiscal. El impuesto queda entre las otras dos clases, y la ventaja disminuye cuando suben los ingresos. Atención al segundo caso: no es solo para padres solos, es para cualquier persona con rebaja de impuestos por un hijo que vive en su casa.",
      "La clase 1 es para todos los demás: la mayoría de los solteros sin hijos, y también una pareja en la que uno de los dos sigue viviendo en el extranjero.",
      { h: "Cuando trabajan los dos" },
      "Es el caso más frecuente y el que menos se entiende. Una pareja que declara junta recibe una sola ficha de impuesto principal (fiche de retenue), en general para el salario más alto y estable. El segundo salario tiene una ficha adicional con una tasa fija: 15 % en la clase 2, 21 % en la clase 1a, 33 % en la clase 1.",
      "Lo esencial: esta tasa depende solo de la clase, nunca de los ingresos reales de la pareja. Su empresa no conoce el salario del otro, y no puede adivinarlo por la tasa. Solo aplica lo que le envía la administración, ahora por vía electrónica.",
      "Consecuencia: esta tasa fija descuenta a menudo de menos, a veces varios miles de euros al año. La diferencia aparece en la declaración conjunta, que calcula el impuesto correcto sobre los dos ingresos.",
      { h: "No dejarlo todo para el ajuste final" },
      "Si le descuentan de más, puede pedir una tasa más baja, por escrito, con las nóminas de los tres últimos meses de los dos. Si le descuentan de menos, la ficha adicional no puede llevar una tasa más alta: la administración pide entonces pagos a cuenta cada tres meses.",
      "Es decir, el primer año se suele pagar la diferencia de golpe, y después se paga poco a poco. Aparte dinero: es la mala sorpresa más común de las parejas con dos salarios.",
      { h: "Si su cónyuge vive en el extranjero" },
      "Una pareja en la que uno de los dos sigue viviendo en el extranjero queda por defecto en la clase 1, mucho menos favorable. Pueden pedir juntos la declaración conjunta, si quien vive aquí gana en Luxemburgo al menos el 90 % de los ingresos del trabajo de la pareja en el año. Haga antes las cuentas: pueden ser varios miles de euros al año, a favor o en contra.",
      { h: "Dos cosas que sorprenden" },
      "Al impuesto se añade una contribución al fondo de empleo del 7 %, que pasa al 9 % por encima de 150.000 euros de renta imponible en las clases 1 y 1a, o de 300.000 euros en la clase 2. Además, los ingresos del extranjero que no pagan impuesto en Luxemburgo cuentan para calcular la tasa de los ingresos luxemburgueses. Por eso la primera declaración a menudo no da lo mismo que la simulación.",
      "Compruebe por último que su ficha de impuesto existe. Se hace automáticamente, en unos treinta días laborables, y se envía a la empresa por vía electrónica: si no llega nada, contacte con la oficina RTS. Sin ficha, la empresa descuenta según la clase 1, nunca menos del 33 %, y el ajuste viene más tarde.",
      { h: "La tabla de 2027, y luego una clase única en 2028" },
      "Hasta el 31 de diciembre de 2026 vale la tabla en vigor desde 2025. A partir del 1 de enero de 2027, la ley de presupuestos del 18 de diciembre de 2026 sube los tramos alrededor de un 2,5 %, sin cambiar las tasas: en la clase 1, la parte sin impuesto pasa de 13.230 a 13.565 euros al año. Con el mismo salario, el impuesto baja un poco. El simulador de este sitio conoce las dos tablas.",
      "Las tres clases siguen durante todo el año 2027. Una ley del 18 de noviembre de 2026 las sustituye por una clase única a partir del 1 de enero de 2028. Los matrimonios anteriores a esa fecha podrán conservar la tabla de la clase 2 durante veinticinco años, o elegir el impuesto individual, de forma definitiva."],
    aRetenir: ["Con ingresos altos, la clase 2 lo cambia todo.", "Sin ficha de impuesto a los treinta días laborables: contactar con la oficina RTS.", "Los ingresos del extranjero sin impuesto aquí cuentan igualmente para la tasa."],
    faq: [
      ["C'est quoi la fiche de retenue d'impôt ?", "¿Qué es la ficha de impuesto (fiche de retenue)?", "Es la tarjeta de impuesto: dice a la empresa su clase y la tasa que debe descontar del salario. Se envía sola cuando empieza un empleo y llega en unos treinta días laborables, por correo o en MyGuichet. ¿No ha recibido nada? Contacte con la oficina RTS de su municipio y avise a la empresa."],
      ["Quelle classe d'impôt pour un parent seul ?", "¿Qué clase tiene un padre o una madre sin pareja?", "La clase 1a, si el niño vive con usted. Se puede añadir un crédito de impuesto para familias monoparentales, a petición. Quien vive en un país vecino debe pedir primero que se le trate como residente."],
      ["Pourquoi la déclaration se solde-t-elle souvent par un montant à payer ?", "¿Por qué tengo que pagar después de la declaración?", "Porque la tasa fija del segundo salario descuenta a menudo de menos. La declaración conjunta calcula el impuesto correcto sobre los dos ingresos. En los años siguientes, la administración pide pagos a cuenta cada tres meses."],
      ["Un divorce ou un décès fait-il changer de classe d'impôt immédiatement ?", "¿Un divorcio o una muerte cambia enseguida la clase?", "No. Durante tres años, quien se ha divorciado, separado o quedado viudo sigue en la clase 2. Después pasa a la clase 1 o 1a, según la situación."]]
  },
  vehicule: {
    fichier: "matricular-el-coche", titre: "Matricular el coche", seo: "Matricular un coche extranjero en Luxemburgo, paso a paso", theme: "Transporte",
    resume: "Un orden que respetar, un documento en cada paso, y seis meses desde la declaración de llegada para terminar.",
    corps: [
      { l: ["Plazo: 6 meses después de declarar la llegada en el municipio.", "Coste: 50 € de tasa (droit de chancellerie), sin contar las placas ni la inspección.", "Dónde: en la SNCA, con cita y con las placas ya hechas."] },
      { h: "Su situación" },
      { l: ["El coche viene de un país de la Unión: siga todos los pasos de abajo.", "Compra un coche de segunda mano ya matriculado en Luxemburgo: el vendedor le da las dos partes del certificado de matriculación y un documento que sirve de factura. Contrata el seguro y lo matricula a su nombre en la SNCA, con cita, el sello de 50 € y la inspección en vigor.", "Compra un coche nuevo en un concesionario: el concesionario se ocupa de la matriculación. Usted solo contrata el seguro."] },
      { h: "Los cinco pasos" },
      "En este orden: cada paso da un documento que necesita el siguiente, y la SNCA rechaza un expediente incompleto.",
      { h: "1. Reservar un número y encargar las placas" },
      "Elija un número de la serie actual o uno personalizado. En cuanto esté confirmado, encargue las placas a un fabricante autorizado en Luxemburgo: las necesita en la cita. Se reserva en MyGuichet.lu, o en nplaques@snca.lu, (+352) 26 62 64 00. La serie actual no tiene coste extra; un número personalizado cuesta 200 €.",
      { h: "2. Contratar el seguro" },
      "Necesita un seguro de responsabilidad civil de una aseguradora autorizada en Luxemburgo. El certificado forma parte del expediente: el seguro va antes de la cita.",
      { h: "3. Pagar la tasa" },
      "Pague 50 € en una ventanilla de la AED o por transferencia a AED-GUICHET UNIQUE-TIMBRES, IBAN LU76 0019 5955 4404 7000, BIC BCEELULL. El sello también se vende en la SNCA, con 3 € más.",
      "En el concepto de la transferencia escriba: apellido, nombre, motivo, número de matrícula y número de bastidor. Muchos bancos cortan hacia los cincuenta caracteres: quite las palabras inútiles, por ejemplo APELLIDO NOMBRE TIMBRE IMMAT seguido de los dos números.",
      { h: "4. Obtener el sello 705 en la aduana" },
      "El sello 705 (vignette 705) es obligatorio para todos los coches de otro país de la Unión, aunque no haya IVA que pagar. Tiene que llevar el coche si tiene más de seis meses y más de 6.000 km. Lleve el certificado de matriculación extranjero, la factura o el contrato de venta y un documento de identidad.",
      { l: ["Aduana de Luxembourg-Howald, 1 rue in Bouler (Croix de Gasperich), L-1350 Luxembourg, (+352) 281 84 499", "Guichet Accises Nord, 67 avenue des Alliés, L-9012 Ettelbruck, (+352) 28 18 44 11", "De lunes a viernes, de 8 h a 17 h"] },
      { h: "5. Entregar el expediente en la SNCA" },
      "Con cita, en el centro que prefiera. Compruebe antes si la inspección sigue en vigor según las reglas luxemburguesas. Lleve el expediente completo y las placas. Sale con el certificado a su nombre y un sello fiscal provisional de 30 días. La aduana le envía después la factura del impuesto del coche.",
      { l: ["Sandweiler, 11 rue de Luxembourg, L-5230 Sandweiler", "Esch-sur-Alzette, 22 rue Jos Kieffer, L-4176 Esch-sur-Alzette", "Fridhaff, 8 rue Fridhaff, L-9379 Diekirch", "(+352) 26 62 64 00, de lunes a viernes, de 7:30 a 16:30"] },
      { h: "Su expediente" },
      "Un documento decide lo que queda escrito: la factura o el contrato de venta. Sin él, figura como titular (titulaire), no como propietario (propriétaire).",
      { l: ["Formulario « Demande en obtention d'un certificat d'immatriculation », firmado", "Tasa: el sello o la prueba de la transferencia", "Certificado de seguro en vigor", "Sello 705", "Certificado de matriculación extranjero completo: en la Unión suele tener dos partes", "Certificado de conformidad europeo, si el coche se matriculó por primera vez después del 1 de febrero de 2016", "Inspección en vigor, si el coche la necesita", "Factura o contrato de venta", "Documento de identidad. Si alguien va por usted: una autorización escrita y una copia de su documento", "Placas luxemburguesas, hechas antes de la cita"] },
      { h: "Lo que debe darle el vendedor" },
      "En Luxemburgo el expediente es igual para todos. Lo que cambia son los documentos del vendedor y lo que él debe hacer en su país.",
      { l: ["Francia. Recibe: el certificado (carte grise) tachado con « vendu le », fecha, hora y firma; el certificado de cesión, Cerfa 15776, en dos ejemplares; el código de cesión; un certificado de situación administrativa de menos de 15 días; la inspección, de menos de 6 meses, si el coche tiene más de 4 años. El vendedor declara la venta por internet en un plazo de 15 días.", "Bélgica. Recibe: las dos partes del certificado de matriculación; el certificado de conformidad; el Car-Pass obligatorio, con los kilómetros; la inspección para la venta. El vendedor se queda con la placa, que es personal, y la da de baja en la DIV.", "Alemania. Recibe: las dos partes, Zulassungsbescheinigung Teil I y Teil II; el informe de la última inspección. El vendedor entrega las placas alemanas, o pide una placa de exportación para venir hasta aquí."] },
      { h: "Lo que cuesta" },
      { l: ["Tasa: 50 €", "Sello comprado en la SNCA: + 3 €", "Número de la serie actual: sin coste extra", "Número personalizado: + 200 €", "Transferencia de un número personalizado: + 24 €", "Placas: precio del fabricante", "Inspección en Luxemburgo, si hace falta: 98,50 €, es decir, 77 € por un coche más 21,50 € por un vehículo importado (SNCT, tarifas del 2 de mayo de 2025)", "IVA: 17 %, solo si el coche es nuevo para Hacienda: como máximo seis meses, o como máximo 6.000 km", "Impuesto del coche: depende del coche, lo cobra la aduana"] },
      { h: "Casos especiales" },
      "El certificado no está a nombre del vendedor. Un contrato de venta firmado por los dos, con la fecha y el número de bastidor, prueba que el coche es suyo. También una factura de un concesionario. Si está a nombre de otra persona, pida todos los contratos: el de esa persona con su vendedor, y después el suyo.",
      "Inspección hecha en el extranjero. Vale si es de otro país de la Unión o de Suiza, pero con el plazo de la ley luxemburguesa: la primera 4 años después de la primera matriculación, la siguiente 2 años después, y luego cada año. Lo más sencillo es hacerla en el país de origen antes de entregar el expediente. Un centro luxemburgués puede rechazar un coche que todavía lleva placas extranjeras: ocurrió en septiembre de 2026.",
      "Conducir antes de matricular. Con placas con su futuro número y el seguro, puede ir hasta el lugar de matriculación, a un taller o a la inspección."],
    aRetenir: ["El orden: número y placas, seguro, tasa, sello 705, SNCA.", "Encargar las placas antes de la cita en la SNCA.", "El sello 705 es obligatorio aunque no haya IVA que pagar.", "Sin contrato de venta, es titular, no propietario.", "Seis meses después de declarar la llegada."],
    faq: [
      ["Dans quel délai immatriculer un véhicule qu'on amène avec soi ?", "¿Cuánto tiempo tengo para matricular mi coche?", "Seis meses después de declarar la llegada en el municipio. Antes de la SNCA necesita el número de matrícula, un seguro luxemburgués y el sello 705 de la aduana, obligatorio aunque no haya IVA que pagar."],
      ["Comment vendre ma voiture au Luxembourg ?", "¿Cómo vendo mi coche en Luxemburgo?", "Firme un contrato de venta con el comprador y avise a la SNCA en los cinco días laborables siguientes, en MyGuichet.lu, por carta certificada o en ventanilla. Si el coche se va al extranjero, pida un certificado de exportación: 19,80 euros."]]
  },
  permis: {
    fichier: "permiso-de-conducir", titre: "Permiso de conducir", seo: "Permiso de conducir en Luxemburgo: español, latinoamericano o de otro país", theme: "Transporte",
    resume: "Un permiso europeo vale mientras esté en vigor. Un permiso de otro país debe canjearse en los doce meses.",
    corps: [
      "Un permiso de un país del Espacio Económico Europeo, como el español, se reconoce en Luxemburgo mientras esté en vigor. Registrarlo es voluntario, y canjearlo también, salvo en tres casos: añadir una categoría, una restricción escrita en el permiso, o recuperarlo después de una prohibición de conducir. Las dos cosas son posibles después de 185 días de residencia.",
      "Un permiso de fuera del Espacio Económico Europeo, como los de América Latina, debe canjearse por uno luxemburgués (transcription). La solicitud se hace después de 185 días de residencia y en los doce meses siguientes a la instalación. Pasado ese plazo, el permiso deja de valer en Luxemburgo y hay que aprobar un examen, teórico y práctico.",
      "Registrar el permiso europeo en la SNCA, el servicio de circulación, tiene una ventaja: si lo pierde o se lo roban, recibe pronto un duplicado. Sin registro, tiene que pedirlo al país que lo expidió, lo que puede tardar semanas.",
      "La solicitud se hace por correo al servicio de permisos de conducir, o en persona en la ventanilla de Guichet.lu, no por correo electrónico ni en MyGuichet. Adjunte el formulario, una copia legible del permiso, por delante y por detrás, y una copia de un documento de identidad en vigor: con eso basta para el registro. Para el canje hacen falta también una fotografía y un certificado de antecedentes penales luxemburgués (bulletin n° 4) de menos de tres meses. Para un permiso de fuera de Europa, añada un certificado médico y un certificado de antecedentes penales del país de origen, los dos de menos de tres meses, y el permiso debe estar en vigor. El registro es gratuito; el canje cuesta 30 euros."],
    aRetenir: ["Permiso europeo reconocido mientras esté en vigor, sin obligación de registrarlo.", "Registro gratuito, por correo o en ventanilla.", "Permiso de fuera del Espacio Económico Europeo: canje obligatorio en los doce meses."],
    faq: [
      ["Mon permis vient d'un pays hors d'Europe, est-il valable ?", "Mi permiso no es europeo. ¿Es válido?", "Sí, los primeros doce meses. En ese plazo, y después de 185 días de residencia, cámbielo por uno luxemburgués: 30 euros, sin examen para coche o moto. Después de doce meses ya no vale aquí y hay que aprobar un examen."],
      ["Combien de points sur mon permis, et comment en récupérer ?", "¿Cuántos puntos tiene el permiso y cómo los recupero?", "Tiene 12 puntos. Sin una nueva infracción durante 3 años, vuelve a tenerlos todos. También puede hacer un curso de un día en Colmar-Berg: devuelve 3 puntos, una vez cada 3 años. El saldo está en MyGuichet. A cero, no puede conducir durante 12 meses."],
      ["Comment payer une amende de radar ?", "¿Cómo pago una multa de radar?", "Por internet, con Payconiq, por transferencia o en una comisaría, en un plazo de 45 días. La cantidad va de 49 a 145 euros. También puede recurrir en ese plazo, por ejemplo si conducía otra persona. Sin respuesta, una carta certificada le da otros 45 días."]]
  },
  allocations: {
    fichier: "ayudas-por-hijos", titre: "Ayudas por hijos", seo: "Ayudas por hijos en Luxemburgo: cantidades en 2026 y en 2027", theme: "Familia",
    resume: "Se pagan sea cual sea la nacionalidad, con una cantidad mayor según la edad y una ayuda automática para la vuelta al cole.",
    corps: [
      "Las ayudas por hijos (allocations familiales) las paga la Caisse pour l'avenir des enfants (CAE) a todos los niños que viven en Luxemburgo, sea cual sea su nacionalidad. Lo que cuenta es la residencia, no el pasaporte. Por eso es una de las ayudas más fáciles de obtener para quien acaba de llegar.",
      "La cantidad de base es de 315,04 euros al mes por niño, con 23,81 euros más a partir de los seis años y 59,44 euros a partir de los doce años, cantidades del 1 de junio de 2026. Cada año, en agosto, se añade una ayuda para la vuelta al cole de 115 euros a partir de los seis años y de 235 euros a partir de los doce años, pagada automáticamente, sin solicitud.",
      "Estas cantidades valen hasta el 31 de diciembre de 2026. A partir del 1 de enero de 2027, la ley del 10 de noviembre de 2026 aumenta la cantidad de base y el suplemento a partir de los doce años. Un niño de menos de seis años recibe entonces 361,18 euros al mes, de los seis a los once años 384,99 euros, y a partir de los doce años 435,99 euros. La ayuda de agosto pasa a 179,40 euros a partir de los seis años y a 333,19 euros a partir de los doce años, y sigue desde entonces la indexación de los salarios.",
      "Solo la primera solicitud depende de usted: se hace a la CAE, por internet en MyGuichet o con un formulario. Las cantidades suben con cada indexación de los salarios, así que una cifra leída hace un año ya no es correcta."],
    aRetenir: ["Sin condición de nacionalidad: solo cuenta la residencia.", "La ayuda para la vuelta al cole es automática.", "Las cantidades suben con cada indexación.", "46,14 euros más al mes por niño el 1 de enero de 2027, y 61,51 euros más a partir de los doce años."],
    faq: [
      ["Combien touche-t-on à la naissance d'un enfant ?", "¿Cuánto se cobra cuando nace un niño?", "1.740,09 €, en 3 partes de 580,03 €. Hay que hacer las revisiones previstas durante el embarazo, después del parto y, para el niño, hasta los 2 años. Pida cada parte en el plazo de un año. Una mujer que trabaja aquí y vive en un país vecino también puede tener derecho, si su país no paga la misma ayuda."]]
  },
  violences: {
    fichier: "violencia-ayuda", titre: "Violencia: encontrar ayuda", seo: "Violencia doméstica en Luxemburgo: números de ayuda, día y noche", theme: "En caso de dificultades",
    resume: "Un número para hablar día y noche, un centro que acoge, y lo que puede hacer la policía.",
    corps: [
      "En peligro ahora, llame a la policía: 113.",
      "Si alguien mira su móvil o su ordenador, abra esta página en navegación privada, o bórrela después del historial.",
      { h: "Hablar con alguien, día y noche" },
      "El 20 60 10 60 es la línea nacional para las víctimas de todas las violencias. Responde las 24 horas del día, los 7 días de la semana, a las víctimas y a las personas cercanas.",
      { h: "Ser acogido" },
      "El Centre national pour victimes de violences está abierto día y noche desde mayo de 2026, en el 3A, Val Sainte-Croix, en Luxemburgo. Recibe a todo el mundo, sea cual sea la edad o el género. Hay ayuda médica, psicológica y jurídica, y la policía si usted la pide. Cada semana hay consultas jurídicas gratuitas.",
      { h: "Irse de casa o quedarse" },
      "Con el acuerdo del fiscal, la policía puede echar de casa a la persona violenta. En un divorcio, el tribunal también puede decidir en cualquier momento quién se queda con la vivienda y dónde viven los hijos.",
      "Si no puede pagar un abogado, la asistencia jurídica gratuita puede pagarlo. Cuando el proceso es contra su cónyuge, los ingresos de esa persona no cuentan."],
    aRetenir: ["Peligro inmediato: 113.", "Hablar día y noche: 20 60 10 60.", "Acogida día y noche: Centre national pour victimes de violences, en Luxemburgo."],
    faq: [
      ["Je subis des violences à la maison, qui appeler ?", "Sufro violencia en casa. ¿A quién llamo?", "En peligro, a la policía: 113. Para hablar y recibir orientación, el 20 60 10 60 responde día y noche a las víctimas y a las personas cercanas. El Centre national pour victimes de violences, en Luxemburgo, también acoge día y noche."]]
  },
  conges: {
    fichier: "vacaciones-y-festivos", titre: "Vacaciones y festivos", seo: "Vacaciones y festivos en Luxemburgo: 26 días, 11 festivos y cómo recuperarlos", theme: "Trabajo",
    resume: "Veintiséis días laborables de vacaciones y once festivos, a menudo más con un convenio colectivo.",
    corps: [
      "La ley da veintiséis días laborables de vacaciones al año. El derecho empieza después de tres meses seguidos en la misma empresa, y se gana una doceava parte al mes. Una semana de vacaciones cuenta como máximo cinco días laborables, aunque trabaje más días por semana. Se añaden once festivos, que la empresa puede cambiar en parte por fiestas locales o de la profesión, siempre que el total sea el mismo.",
      { h: "Un festivo cae en sábado o en domingo" },
      "No se pierde. Si cae en domingo, todos reciben un día de vacaciones a cambio. Si cae en un día en que su contrato no le hace trabajar, el sábado para mucha gente, recibe también un día. Se toma en los tres meses siguientes. Si la empresa no puede, tiene hasta final de año, y hasta finales de marzo para los festivos de noviembre y diciembre. Para quien trabaja de lunes a viernes, 2027 da así cinco días que recuperar: el 1 de mayo y el 25 de diciembre (sábado), el 9 de mayo, el 15 de agosto y el 26 de diciembre (domingo).",
      "Si no trabaja los miércoles y el festivo cae en miércoles, la regla es la misma. Si ese día debía trabajar cuatro horas o menos, recibe medio día además del salario de las horas previstas. El contrato no puede quitar este derecho.",
      "En los países vecinos es distinto. En Francia, un festivo en un día en que no se trabaja se pierde en general, salvo un convenio colectivo mejor. En Bélgica se cambia por otro día.",
      { h: "Su convenio colectivo" },
      "Estas cifras son el mínimo. Los convenios colectivos, frecuentes en la banca y los servicios, dan a menudo varios días más. Antes de comparar dos ofertas de empleo, mire cuál se aplica: la diferencia puede llegar a una semana.",
      { h: "Periodo de prueba y preaviso" },
      "El periodo de prueba debe estar escrito como muy tarde el día en que empieza. Al final del contrato, recuerde: también tiene derecho a sus vacaciones durante el preaviso, aunque esté dispensado de trabajar, y la empresa no puede obligarle a gastarlas entonces sin su acuerdo. Lea bien la carta: si solo le dispensa de trabajar a condición de tomar vacaciones y usted se queda en casa, los jueces pueden ver en ello un acuerdo."],
    aRetenir: ["Veintiséis días laborables y once festivos como mínimo.", "Un festivo en sábado o en domingo se recupera.", "Derecho después de tres meses en la misma empresa.", "Mirar el convenio colectivo antes de comparar dos ofertas."],
    faq: [
      ["Quels sont les jours fériés au Luxembourg ?", "¿Cuáles son los festivos en Luxemburgo?", "Son once. En 2027: 1 de enero, 29 de marzo (lunes de Pascua), 1 de mayo, 6 de mayo (Ascensión), 9 de mayo (Día de Europa), 17 de mayo (lunes de Pentecostés), 23 de junio (fiesta nacional), 15 de agosto, 1 de noviembre, 25 y 26 de diciembre."],
      ["Mon employeur peut-il refuser mes dates de congé ?", "¿Puede la empresa rechazar mis fechas de vacaciones?", "Sí, pero solo por una buena razón: la empresa le necesita en ese momento, un compañero ha pedido las mismas fechas por un motivo justificado, o usted tiene demasiadas ausencias injustificadas. Una baja por enfermedad no cuenta. Pídalas por escrito y pronto. Los días que no tomó por necesidades del servicio pasan hasta el 31 de marzo del año siguiente."],
      ["Combien de jours de congé pour un mariage ou un déménagement ?", "¿Cuántos días dan por una boda o una mudanza?", "Tres días por su boda, un día por su pareja registrada, un día por la boda de un hijo. Dos días por una mudanza, una vez cada tres años en la misma empresa. Se pagan y se suman a las vacaciones."],
      ["Je travaille à temps partiel, combien de jours de congé ai-je ?", "Trabajo a tiempo parcial. ¿Cuántas vacaciones tengo?", "Se cuentan según sus horas. Divida las horas por semana entre 5 y multiplique por 26: para 20 horas por semana son 104 horas de vacaciones al año. Un convenio colectivo puede dar más."]]
  },
  titre_sejour: {
    fichier: "permiso-de-residencia", titre: "Venir de un país de fuera de la Unión Europea", seo: "Colombia, Perú, Venezuela, Argentina: visado y permiso de residencia en Luxemburgo", theme: "Instalarse",
    resume: "El visado antes de salir, el permiso de residencia después de llegar, y luego cambiar de empresa, traer a la familia y renovar.",
    corps: [
      "Esta guía es para quien no tiene la nacionalidad de un país de la Unión Europea, de Islandia, Liechtenstein, Noruega o Suiza, y viene por más de 90 días. Si también tiene la nacionalidad española, es ciudadano de la Unión y estas reglas no son para usted. Hay dos etapas, y el orden cuenta: una solicitud de visado hecha ya en Luxemburgo se rechaza, salvo casos excepcionales, por ejemplo si ya tiene aquí un permiso de residencia.",
      { h: "Antes de salir: el visado D" },
      "Pida un visado de larga duración, el visado D, en la embajada de Luxemburgo o de Bélgica. Diga qué permiso quiere: trabajador, estudiante, miembro de la familia. Hacen falta, entre otras cosas, un pasaporte, un certificado de antecedentes penales de menos de tres meses y, para un empleo, el contrato firmado y los títulos. Cuente a menudo con varios meses. Antes, la empresa debe declarar el puesto a la ADEM y obtener un certificado que la autoriza a contratar fuera de la Unión.",
      { h: "Al llegar: tres pasos" },
      "Declare su llegada en el municipio en un plazo de 3 días. Después haga el control médico: una consulta y una prueba de tuberculosis. Por último pida el permiso de residencia (titre de séjour), en MyGuichet o por correo, como muy tarde tres meses antes de que acabe el visado D. Cuesta 80 euros.",
      { h: "La tarjeta azul europea" },
      "Es el permiso para empleos muy cualificados. El contrato debe durar al menos seis meses y dar un salario bruto anual de al menos 65.652 euros. También hay que demostrar las cualificaciones.",
      { h: "Cambiar de empresa, o perder el empleo" },
      "Con el primer permiso de trabajador no puede cambiar de empresa durante los primeros seis meses, salvo incumplimiento grave de las condiciones de trabajo. Después, avise a la dirección de inmigración antes de cambiar: tiene 30 días para oponerse, y usted debe esperar ese plazo. Después de la primera renovación ya no hace falta.",
      "Si pierde el empleo, avise también a inmigración. No hacerlo puede costarle el permiso de residencia.",
      { h: "Traer a la familia" },
      "Pueden reunirse con usted su cónyuge o pareja registrada, de más de 18 años, y los hijos solteros de menos de 18 años. Hay que demostrar ingresos estables y una vivienda adecuada, con un contrato que indique la superficie. La solicitud también se hace en la embajada, antes de salir. Para padres a su cargo hacen falta en principio 12 meses de residencia legal.",
      "Si es familiar de un ciudadano de la Unión Europea, las reglas son otras.",
      { h: "Renovar, y después quedarse" },
      "Pida la renovación como muy tarde dos meses antes del final. El nuevo permiso de trabajador dura hasta cuatro años. Si caduca mientras se tramita la solicitud, puede quedarse y seguir trabajando hasta la respuesta. Después de cinco años de residencia legal sin interrupción, puede pedir el estatuto de residente de larga duración."],
    aRetenir: ["El visado D se pide antes de salir, no en Luxemburgo.", "Municipio en 3 días, después control médico, después permiso de residencia.", "Nueva empresa o desempleo: avisar a inmigración."],
    faq: [
      ["Venu avec un visa de touriste, puis-je chercher du travail et rester ?", "Vine como turista. ¿Puedo buscar trabajo y quedarme?", "Un visado de corta duración da 90 días como máximo en cada periodo de 180, para visitar, sin trabajar. Incluso un empleo de menos de tres meses exige un permiso de trabajo obtenido antes. Para vivir y trabajar aquí, quien no es europeo pide en principio el permiso en su país, antes de venir."],
      ["Avec un titre de séjour d'un autre pays de l'Union, puis-je travailler au Luxembourg ?", "Tengo permiso de residencia de España. ¿Puedo trabajar en Luxemburgo?", "Por regla general, no directamente. La regla es la misma para el permiso de cualquier otro país de la Unión: hacen falta un contrato y un visado D luxemburgués, pedido antes de que caduque su permiso actual, y suele tardar varios meses. Si caduca antes de la respuesta, tiene que esperar en su país de origen."],
      ["Mon partenaire n'est pas européen et nous ne sommes pas mariés, peut-il venir ?", "Mi pareja no es europea y no estamos casados. ¿Puede venir?", "Sí, si usted es ciudadano de la Unión Europea o luxemburgués y se demuestra que la relación es duradera. Las pruebas más fuertes: haber vivido juntos legalmente al menos un año sin interrupción, o tener un hijo en común. Ninguno de los dos puede estar casado o en una unión con otra persona."],
      ["Mon conjoint peut-il travailler avec un titre de séjour « membre de famille » ?", "¿Puede trabajar mi cónyuge con el permiso « miembro de la familia »?", "Sí, como asalariado o por cuenta propia, sin pedir otro permiso de trabajo. Lo dice el servicio público de empleo."],
      ["Comment inviter un proche qui a besoin d'un visa ?", "¿Cómo invito a un familiar que necesita visado?", "Firma un compromiso (engagement de prise en charge): promete pagar la estancia, la atención médica y el regreso. Se hace en MyGuichet, o en papel con la firma legalizada, con las tres últimas nóminas. Vale seis meses. Ayuda a la solicitud de visado, pero no la garantiza: el familiar también necesita un seguro de viaje de 30.000 euros."],
      ["Mon visa est refusé, comment faire un recours ?", "Me han denegado el visado. ¿Cómo recurro?", "Tiene tres meses desde que recibe la decisión para recurrir ante el tribunal administrativo, por medio de un abogado. Lea bien la carta: da los motivos y explica cómo impugnarla. Si solo falta un documento, puede ser más sencillo presentar una nueva solicitud completa."]]
  },
  frontalier: {
    fichier: "trabajador-fronterizo", titre: "Vivir en Francia, Bélgica o Alemania", seo: "Trabajador fronterizo en Luxemburgo: impuestos, teletrabajo y salud", theme: "Instalarse",
    resume: "Casi la mitad de los asalariados vive al otro lado. El salario paga impuesto en Luxemburgo, pero el teletrabajo, la salud y la escuela dependen del país donde vive.",
    corps: [
      "Trabajar en Luxemburgo no obliga a vivir aquí, y casi la mitad de los asalariados elige eso: más de doscientas mil personas cruzan la frontera cada mañana, sobre todo desde Francia, y después desde Bélgica y Alemania. El alquiler es la primera razón, y la diferencia es real. Pero cruzar la frontera cambia también una parte de su vida administrativa.",
      { h: "El salario paga impuesto en Luxemburgo" },
      "Los convenios fiscales con Francia, Bélgica y Alemania dicen todos lo mismo: un salario paga impuesto donde se trabaja. El impuesto se descuenta del salario luxemburgués como a un residente.",
      "Su país de residencia no cobra impuesto otra vez por ese salario, pero lo tiene en cuenta para calcular la tasa de sus otros ingresos, como un alquiler que cobra o el salario de su cónyuge. Por eso debe declarar el salario luxemburgués también en el país donde vive, aunque no pague allí. Muchos lo descubren al año siguiente.",
      { h: "Casado: clase 1, salvo si pide otra cosa" },
      "Una pareja que vive fuera de Luxemburgo queda automáticamente en la clase 1. Para la clase 2 hay que pedir que se le trate como residente (assimilation), en la declaración de impuestos, modelo 100, firmada por los dos, o en MyGuichet. El crédito de impuesto para familias monoparentales también se da solo con esa solicitud.",
      "Es posible si uno de los dos cumple una condición: al menos el 90 % de sus ingresos mundiales pagan impuesto en Luxemburgo, o los ingresos netos que no lo pagan aquí son inferiores a 13.000 euros. Para quien vive en Bélgica, basta también que más del 50 % de los ingresos del trabajo de la pareja paguen impuesto en Luxemburgo. A cambio, los ingresos del extranjero cuentan para la tasa: no pagan impuesto aquí, pero pueden hacerla subir.",
      { h: "El teletrabajo tiene dos límites distintos" },
      "Es lo que más sorprende: dos reglas se aplican a la vez al mismo día pasado en casa.",
      "El primer límite es fiscal: 34 días al año, igual para Francia, Bélgica y Alemania. Hasta ahí, Luxemburgo cobra impuesto por todo el salario. Por encima, deja de cobrar por la parte ganada fuera. No cuenta solo el teletrabajo: un viaje de trabajo o una formación fuera de Luxemburgo también cuentan, y un día incompleto cuenta como un día. Es la regla del sector privado; la función pública tiene la suya.",
      "El segundo límite es social. Decide en qué país cotiza, y se cuenta en parte del tiempo de trabajo, no en días. Un acuerdo europeo permite seguir en la seguridad social luxemburguesa y trabajar en casa, si no llega a esa parte y hace la solicitud. Si la supera, todo pasa al país donde vive: caja de enfermedad, ayudas por hijos y jubilación a la vez.",
      "Los dos límites son independientes: puede respetar uno y superar el otro. El límite social se comprueba en el Centre commun de la sécurité sociale (CCSS): esta guía no lo copia.",
      { h: "Salud, ayudas por hijos, escuela" },
      "Cotiza en Luxemburgo y está inscrito en la Caisse nationale de santé (CNS). Para ir al médico cerca de casa, pida a la CNS el documento S1, o el formulario BL1 si vive en Bélgica, que le inscribe en la caja de su país. Queda entonces cubierto a los dos lados de la frontera.",
      "Las ayudas por hijos las paga la Caisse pour l'avenir des enfants, por trabajar en Luxemburgo. Si su país también paga una ayuda por el mismo niño, las dos no se suman sin más: las reglas europeas dicen quién paga primero, y el otro país completa la diferencia si es más generoso.",
      "La escuela es la del país donde vive, con su calendario, sus idiomas y sus vacaciones. Quien duda entre los dos lados compara dos escuelas, y no solo dos alquileres. Muchas veces es eso lo que decide.",
      { h: "Lo que cambia en el presupuesto" },
      "Según los índices de Eurostat, la comida, la ropa y las telecomunicaciones son más baratas en los países vecinos, mientras que la energía, los carburantes y el tabaco son más baratos en Luxemburgo.",
      "El trayecto se mide en tiempo, no en kilómetros. Las carreteras hacia la capital se llenan por la mañana, y un pueblo a cuarenta kilómetros con tren directo puede quedar más cerca, en tiempo, que otro a veinte kilómetros por la autopista."],
    aRetenir: ["El salario paga impuesto en Luxemburgo, pero también se declara en el país donde vive.", "Casado y no residente: clase 1 automática, clase 2 solo a petición.", "Dos límites de teletrabajo: uno fiscal de 34 días al año, otro social en parte del tiempo.", "El documento S1, o BL1 en Bélgica, da acceso a los médicos del país donde vive.", "La escuela sigue al país donde vive, las ayudas se coordinan entre los dos."],
    faq: [
      ["Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?", "¿Es mejor vivir en Luxemburgo o al otro lado de la frontera?", "El alquiler es más bajo al otro lado, y el salario sigue pagando impuesto en Luxemburgo. A cambio tiene el trayecto, dos administraciones, límites de teletrabajo, y el paro lo paga su país. Una pareja queda además en la clase 1, salvo solicitud. Compare con un alquiler y un tiempo de trayecto reales."],
      ["Je suis frontalier, puis-je voir un médecin dans mon pays ?", "¿Puedo ir al médico en el país donde vivo?", "Sí. Pida a la CNS el documento S1, o el formulario BL1 si vive en Bélgica. Le inscribe en la caja de su país: queda cubierto a los dos lados de la frontera."],
      ["J'habite en France : dois-je déclarer mon compte luxembourgeois ?", "Vivo en Francia. ¿Tengo que declarar mi cuenta luxemburguesa?", "Sí, cada año, con sus ingresos. Hace falta una declaración por cada cuenta abierta, usada o cerrada en el extranjero: es el formulario 3916. Un seguro de vida luxemburgués también se declara."],
      ["J'ai un emploi au Luxembourg et un petit travail dans mon pays : quelle sécurité sociale ?", "Tengo un empleo en Luxemburgo y otro pequeño en mi país. ¿Dónde cotizo?", "En un solo país, para los dos empleos. Si hace al menos el 25 % del tiempo de trabajo o del salario en el país donde vive, es ese país el que le asegura, incluso para el empleo luxemburgués. Avise a la seguridad social de su país antes de empezar: es ella la que decide. La empresa también debe saberlo."]]
  },
  maladie: {
    fichier: "baja-por-enfermedad", titre: "Baja por enfermedad", seo: "Baja por enfermedad en Luxemburgo: certificado, plazos, salario y salidas", theme: "Trabajo",
    resume: "Avise a la empresa el primer día y entregue el certificado antes del final del tercero. El salario continúa, y después paga la CNS.",
    corps: [
      "Cuando se pone enfermo hay dos reglas sencillas, y no respetarlas sale caro. Primera: avise a la empresa el mismo día, por teléfono, por correo electrónico o a través de alguien cercano. Segunda: el certificado médico debe llegarle como muy tarde el tercer día de ausencia. Respete las dos: es lo que le protege sin fallos contra el despido.",
      { h: "El certificado y los plazos" },
      "Para uno o dos días, la ley solo pide que avise el primer día: el certificado se exige a partir del tercer día, salvo si la empresa lo pide ya el primero. A partir de tres días, el certificado debe enviarse también a la caja de enfermedad, la Caisse nationale de santé (CNS), antes del final del tercer día laborable de baja; cuenta el matasellos. Si la baja empieza un lunes, envíelo antes del final del miércoles.",
      "El certificado tiene varias partes: una para la caja, otra para la empresa. Envíe cada una sin esperar al final de la baja, y haga lo mismo con cada prórroga. En una hospitalización de urgencia tiene ocho días para entregar el certificado a la empresa. Vaya al médico a tiempo: si pone una fecha más de dos días anterior, la caja solo cuenta desde el día en que se hizo el certificado. Un envío tarde da lugar a un aviso, y a una multa de hasta 750 euros si se repite.",
      { h: "Quién paga, y hasta cuándo" },
      "Al principio la empresa sigue pagando el salario completo, hasta el final del mes en que llega al día 77 de baja, contado en un periodo de dieciocho meses. Cuentan todos los días del calendario, también los fines de semana y los festivos, y las bajas se suman: varias cortas pesan tanto como una larga.",
      "Después paga la CNS, directamente a usted. La cantidad no puede ser menor que el salario social mínimo ni mayor que cinco veces ese salario. En el cambio, el dinero puede retrasarse unas semanas, hasta que la caja reciba los datos del salario.",
      "Tiene derecho a 78 semanas como máximo, en un periodo de 104 semanas. Cuando se acaba ese derecho, el contrato termina automáticamente, sin despido ni preaviso. Si la baja se alarga, no espere a esa fecha: vea con el médico y la caja otras soluciones, como volver poco a poco, cambiar de puesto o una pensión de invalidez.",
      { h: "La protección contra el despido" },
      "Si avisó el primer día y entregó el certificado antes del final del tercero, la empresa no puede despedirle durante la baja, hasta 26 semanas desde el primer día. Un despido en ese periodo es improcedente. Una sola de las dos cosas ya protege, con un límite: si avisó pero el certificado no llega en tres días, la protección acaba al cabo de esos tres días. Y olvidar una de ellas puede verse como negligencia, y a veces hasta justificar un despido con preaviso. Después de 26 semanas seguidas, la empresa puede volver a despedir.",
      { h: "Salidas y controles" },
      "Las reglas son estrictas y valen incluso con un certificado del extranjero. Los primeros cinco días no puede salir, excepto para tratamientos y comidas en los casos previstos. A partir del sexto día, y solo si el médico lo escribió en el certificado, puede salir entre las 10 y las 12 horas y entre las 14 y las 18 horas.",
      "La CNS puede hacerle un control en casa desde el primer día, entre las 8 y las 21 horas. Si se queda en otra dirección, declárela. Para ir al extranjero hace falta antes una autorización de la caja, que solo se da en algunos casos. La CNS quiere la solicitud al menos una semana antes de salir, Guichet.lu escribe tres semanas: cuente con tres semanas. Irse a descansar a casa de la familia sin autorización puede hacer perder el dinero de la baja: es un error frecuente."],
    aRetenir: ["Hijo enfermo: 12 días por niño antes de los 4 años, 18 días de los 4 a los 12 años, con certificado médico.", "Avisar a la empresa el primer día, certificado antes del final del tercero.", "Salario pagado hasta el final del mes del día 77, después paga la CNS.", "No salir los primeros cinco días, y no ir al extranjero sin acuerdo de la CNS."],
    faq: [
      ["Mon enfant est malade, puis-je rester à la maison ?", "Mi hijo está enfermo. ¿Puedo quedarme en casa?", "Sí, con certificado médico, si nadie más puede quedarse con él. Cada uno de los padres tiene 12 días por niño de menos de 4 años, y después 18 días de los 4 a los 12 años. De los 13 a los 17 años son 5 días, solo si el niño está hospitalizado. Los dos padres no pueden tomarlos a la vez."],
      ["Peut-on être licencié pendant un arrêt maladie ?", "¿Me pueden despedir durante la baja?", "No, durante 26 semanas desde el inicio, si avisó el primer día o si la empresa recibió el certificado antes del final del tercero. Haga las dos cosas: sin certificado en tres días, la protección acaba después de esos tres días."],
      ["Ai-je le droit de sortir ou de partir à l'étranger pendant un arrêt maladie ?", "¿Puedo ir a mi país durante la baja?", "Solo con autorización de la CNS. Pídala tres semanas antes de salir: la CNS escribe al menos una semana, Guichet.lu tres. En Luxemburgo no puede salir los primeros cinco días. Después, si el médico lo autorizó en el certificado, puede salir de 10 a 12 horas y de 14 a 18 horas."],
      ["Je suis épuisé par mon travail, je pense au burn-out : que faire ?", "Estoy agotado por el trabajo. Creo que es burnout. ¿Qué hago?", "Hable primero con su médico: solo él puede evaluarlo y decidir una baja. Avise a la empresa el mismo día y envíe el certificado a la CNS y a la empresa antes del final del tercer día. La página de la Inspección de Trabajo describe las señales y dice con quién hablar, en francés."]]
  },
  garde: {
    fichier: "guarderia", titre: "Guardería, cuidado de niños y chèque-service", seo: "Guardería en Luxemburgo: ayuda del Estado, precios e inscripción", theme: "Familia",
    resume: "El Estado paga buena parte del cuidado de los niños, siempre que la guardería tenga un acuerdo con él.",
    corps: [
      "El chèque-service accueil es una ayuda del Estado que baja el precio de las horas de cuidado en los centros con acuerdo. Es para niños de menos de doce años y se pide en el municipio donde vive, después de declarar su llegada. Prepare los datos del niño y los justificantes de ingresos. Un ciudadano de la Unión Europea que trabaja en Luxemburgo sin vivir aquí lo pide por correo a la Caisse pour l'avenir des enfants. Lo que queda por pagar por hora depende de los ingresos del hogar y del lugar del niño entre los hermanos. Algunas horas y comidas las paga el Estado, dentro de ciertos límites.",
      "Lo más importante: confirme que la guardería tiene de verdad un acuerdo con el Estado (conventionnée). No todas las guarderías privadas lo tienen, y la diferencia de precio es de cientos de euros al mes.",
      "Se está discutiendo una reforma del chèque-service, el proyecto de ley 8686. Estaba prevista para el 1 de enero de 2027, pero el 24 de diciembre de 2026 seguía en comisión en el Parlamento. Mientras no se vote, valen las reglas actuales.",
      "Apúntese muy pronto en las listas de espera, sin esperar a la vivienda definitiva ni a una fecha segura de llegada. En los municipios más solicitados la espera es de meses, a veces más para los bebés."],
    aRetenir: ["Hacerlo en el municipio, después de registrarse.", "Confirmar el acuerdo con el Estado antes de firmar.", "Apuntarse en las listas de espera lo antes posible."],
    faq: [
      ["Combien l'État paie-t-il pour la crèche ?", "¿Cuánto paga el Estado por la guardería?", "Hasta 7 € por hora en la guardería y 5,40 € con una cuidadora reconocida (assistant parental), para 60 horas por semana como máximo. El resto lo paga usted, según los ingresos y el número de hijos. Pregunte el precio exacto a la guardería antes de firmar, porque puede cobrar más que este límite."],
      ["La garde avant et après l'école est-elle payante ?", "¿Hay que pagar el cuidado antes y después de la escuela?", "No. En semana de escuela es gratuito para los niños ya escolarizados, de lunes a viernes, de 7 h a 19 h, en las maisons relais. Si el precio es mayor que el límite del Estado, paga la diferencia. En vacaciones se paga según los ingresos, con el chèque-service accueil."],
      ["Je suis frontalier, ai-je droit au chèque-service pour la crèche ?", "Vivo en un país vecino. ¿Tengo derecho al chèque-service?", "Sí, si trabaja en Luxemburgo, vive en la Unión Europea y cobra las ayudas luxemburguesas por el niño. La solicitud se hace por correo a la CAE. Renuévelo antes de que acabe, o pagará el precio completo."],
      ["Comment employer une nounou ou une baby-sitter à la maison ?", "¿Cómo contrato a una niñera en casa?", "Declárela en un plazo de 8 días en MyGuichet, firme un contrato escrito y pague al menos el salario mínimo. El CCSS calcula por usted las cotizaciones y el impuesto. Si su hijo está enfermo, el servicio Krank Kanner Doheem puede enviar a alguien a su casa: inscríbase antes de necesitarlo."]]
  },
  conge_parental: {
    fichier: "permiso-de-maternidad-y-parental", titre: "Permiso de maternidad, de paternidad y parental", seo: "Permiso parental y de maternidad en Luxemburgo: duración, plazos y cantidades", theme: "Familia",
    resume: "Veinte semanas de maternidad, diez días de paternidad, y después un permiso parental pagado para cada uno de los padres. Lo esencial son los plazos.",
    corps: [
      "La llegada de un hijo da tres derechos, con tres servicios distintos: el permiso de maternidad, que paga la Caisse nationale de santé (CNS), el permiso de paternidad, que paga la empresa, y el permiso parental, que paga la Caisse pour l'avenir des enfants (CAE). Cada uno tiene sus plazos, mucho más largos de lo que se piensa. Ahí es donde se equivocan los padres.",
      { h: "El permiso de maternidad" },
      "Son ocho semanas antes de la fecha prevista del parto y doce semanas después del nacimiento. Si el bebé nace antes, los días no usados se añaden después. Si nace más tarde, la parte de antes del parto se alarga sin acortar la otra.",
      "Para cobrar, debe haber estado asegurada en el seguro de enfermedad al menos seis meses en los doce meses antes del permiso. Si llegó a Luxemburgo ya embarazada, compruebe este punto: los periodos en otro país de la Unión pueden contar, con prueba. El certificado con la fecha prevista se hace en las últimas doce semanas del embarazo y se envía a la CNS y a la empresa. La caja paga el equivalente al salario, hasta cinco veces el salario social mínimo.",
      "Desde el momento en que la empresa recibe el certificado de embarazo, no puede despedirla, y la protección continúa después del nacimiento. Avise por escrito, aunque ya lo haya dicho.",
      { h: "Los diez días del otro padre o madre" },
      "El permiso de paternidad (Pappecongé) es de diez días, para el padre o para quien está reconocido como segundo padre o madre, asalariado o autónomo. Avise a la empresa por escrito al menos dos meses antes de las fechas que quiere. Si no, los días se toman todos seguidos justo después del nacimiento, salvo acuerdo. En todos los casos se toman en los dos meses siguientes al nacimiento. Apúntelo ya al empezar el tercer trimestre del embarazo. El plazo no se aplica si el bebé nace dos meses antes.",
      { h: "El permiso parental" },
      "Cada uno de los padres tiene su propio permiso para cada hijo, y no puede pasarlo al otro. Puede ser a tiempo completo durante cuatro o seis meses, a media jornada durante ocho o doce meses, o repartido: cuatro periodos de un mes en veinte meses como máximo, o un día por semana durante veinte meses. El tiempo completo es un derecho. Las otras formas necesitan el acuerdo de la empresa y dependen de su horario.",
      "Hay que estar inscrito en la seguridad social luxemburguesa sin interrupción desde al menos doce meses antes del permiso, con un contrato de al menos diez horas por semana. Las interrupciones no pueden pasar de siete días en total. Cambiar de empresa sin intervalo no cuenta como interrupción, pero quien llegó hace poco puede perder el primer permiso.",
      "Uno de los padres toma el primer permiso justo después del de maternidad. Lo pide a la empresa por carta certificada con acuse de recibo, al menos dos meses antes de empezar el permiso de maternidad. El otro toma el segundo más tarde, antes de los seis años del niño, o doce en caso de adopción, y avisa a la empresa al menos cuatro meses antes. La empresa no puede rechazar el primer permiso pedido a tiempo, pero puede aplazar el segundo en ciertos casos. Después se pide el pago a la CAE: en los quince días siguientes a la solicitud a la empresa para el primero, en los quince días siguientes a su respuesta para el segundo.",
      "El pago se calcula sobre la media de sus ingresos de los doce meses antes del permiso. A tiempo completo va del salario social mínimo hasta cinco tercios de ese salario: entre 2.771,33 y 4.618,88 euros brutos al mes hasta el 31 de diciembre de 2026. A partir del 1 de enero de 2027 pasa a 2.876,60 y 4.794,34 euros, y la CAE adapta la cantidad sola, con el primer pago más alto a finales de enero. Quien gana bien pierde bastante: haga antes las cuentas, con la calculadora de la CAE."],
    aRetenir: ["Paternidad: avisar a la empresa por escrito dos meses antes; si no, los diez días se toman seguidos justo después del nacimiento.", "Primer permiso parental: solicitud dos meses antes del permiso de maternidad; cuatro meses antes para el segundo.", "Hacen falta doce meses seguidos de cotización, y la cantidad tiene como límite cinco tercios del salario mínimo."],
    faq: [
      ["Je suis enceinte, que dois-je faire ?", "Estoy embarazada. ¿Qué tengo que hacer?", "Avise a la empresa por escrito, con un certificado médico: queda protegida contra el despido. En las últimas doce semanas, envíe a la CNS y a la empresa el certificado con la fecha prevista. Mire ya las condiciones del permiso de maternidad y del parental: los plazos son largos."],
      ["Mon enfant naît au Luxembourg : où et quand le déclarer ?", "Mi hijo nace en Luxemburgo. ¿Dónde lo registro?", "En el municipio donde nació, en un plazo de 10 días según Guichet.lu. Otro sitio oficial escribe 5 días: no espere. Pasado el plazo hace falta una decisión del tribunal. Si no están casados, lleven los documentos de los dos. Quien vive en un país vecino hace lo mismo en Luxemburgo y después lo tramita con el consulado."],
      ["Bébé est né, quelles démarches faire en premier ?", "Ha nacido el bebé. ¿Qué hago primero?", "Primero el municipio donde nació, en los días siguientes: allí se hace el certificado de nacimiento. Avise después a la empresa, a la CNS y a la caja de ayudas por hijos. Si el otro padre o madre quiere un permiso parental más tarde, lo pide a la empresa 4 meses antes."]]
  },
  choisir_commune: {
    fichier: "elegir-donde-vivir", titre: "Elegir dónde vivir", seo: "Dónde vivir en Luxemburgo: cómo elegir el municipio adecuado", theme: "Vivienda",
    resume: "El buen criterio no es la distancia, sino cómo se mueve y los trayectos de cada día.",
    corps: [
      "Mucha gente elige el municipio en el mapa, con un círculo alrededor del trabajo. Es la mejor manera de equivocarse: dos municipios a la misma distancia pueden dar vidas muy distintas.",
      { h: "Primera pregunta: ¿coche o transporte público?" },
      "En coche, la distancia pesa poco y puede ampliar la zona, lo que baja bastante el alquiler. Mire el tiempo en hora punta, y no los kilómetros: veinte kilómetros pueden llevar cuarenta y cinco minutos por la mañana. Compruebe también el aparcamiento, en casa y en el trabajo.",
      "En transporte público es al revés. Que sea gratis no sirve de nada si no pasa ninguna línea. Mire los horarios reales en la parada más cercana, a las horas que le interesan, también por la noche y el fin de semana. Un municipio con autobús cada diez minutos entre semana puede tener solo uno por hora el sábado.",
      { h: "Segunda pregunta: los trayectos con hora fija" },
      "Para una familia, lo que organiza el día es la escuela y sobre todo la guardería o las actividades, dos veces al día a una hora exacta. Si los hijos van a una escuela concreta, busque vivienda alrededor de ella, no de la oficina. Antes de firmar, simule un día completo: si no funciona sobre el papel, no funcionará en la vida real.",
      { h: "Lo que se olvida" },
      "Mire la distancia a pie hasta la parada o la estación, un aparcamiento para coger el tren, las tiendas cercanas, la guardería del municipio y el punto limpio. El municipio es también la ventanilla para el registro, el chèque-service y la escuela: sus horarios cuentan."],
    aRetenir: ["En coche, ampliar la zona y mirar el tiempo en hora punta.", "En transporte público, comprobar los horarios reales en la parada más cercana.", "Buscar alrededor de la escuela, y no de la oficina."],
    faq: [
      ["Sur quels critères choisir sa commune ?", "¿Cómo elijo el municipio donde vivir?", "No por la distancia. En coche, amplíe la zona y mire el tiempo en hora punta. En transporte público, compruebe los horarios reales, también el fin de semana. Y busque alrededor de la escuela, no de la oficina."]]
  },
  declaration_impot: {
    fichier: "declaracion-de-la-renta", titre: "Hacer la declaración de impuestos", seo: "Declaración de la renta en Luxemburgo: quién debe hacerla, plazos y devolución", theme: "Dinero e impuestos",
    resume: "Muchos asalariados no están obligados, pero les conviene hacerla. Solo cuenta una fecha: el 31 de diciembre del año siguiente.",
    corps: [
      "En Luxemburgo la empresa descuenta el impuesto del salario cada mes, y para mucha gente todo queda ahí. La declaración anual solo es obligatoria en ciertos casos. Pero puede valer la pena hacerla: muchas devoluciones no se cobran nunca, porque nadie las pide por usted.",
      { h: "Quién está obligado" },
      "Debe presentar la declaración, en el modelo 100, si su renta imponible pasa de 100.000 euros. También a partir de 36.000 euros, o de 30.000 euros en la clase 1a, cuando junta varios ingresos con retención: dos empresas, un salario y una pensión, o una pareja que declara junta y en la que los dos cobran salario. Muchas parejas con dos salarios están por eso obligadas sin saberlo.",
      "También está obligado, sea cual sea el salario, si tiene más de 600 euros netos al año de ingresos sin retención: alquileres, trabajo por cuenta propia, ingresos del extranjero. Y siempre debe responder si Hacienda le pide una declaración.",
      { h: "A quién le conviene hacerla" },
      "Si no está obligado, puede declarar voluntariamente para contar gastos que la retención mensual ignora: intereses de una hipoteca, seguros y ahorro para la jubilación, ahorro vivienda, donaciones, cuidado de los hijos o gastos extraordinarios. El año en que llega o se va, el cálculo anual sale casi siempre a su favor, porque el impuesto se descontó como si ganara ese salario todo el año.",
      "Hay dos formularios. El décompte annuel, modelo 163, es una solicitud sencilla, para asalariados y pensionistas que no presentan declaración. La declaración modelo 100 es más completa y hace falta en cuanto hay algo más que salarios. En los dos casos, si pagó de más, Hacienda le devuelve la diferencia.",
      { h: "Los plazos" },
      "Desde el año fiscal 2022, la declaración se presenta como muy tarde el 31 de diciembre del año siguiente. La antigua fecha del 31 de marzo, que todavía aparece en muchos sitios, ya no vale. Para los ingresos de 2025, los formularios se abrieron en abril de 2026 y el plazo es el 31 de diciembre de 2026. Para los de 2026, es el 31 de diciembre de 2027.",
      "Si está obligado, un retraso puede costar un recargo o una multa. Si declara voluntariamente es más duro: una solicitud presentada después del 31 de diciembre no cuenta, sin prórroga posible. La devolución se pierde. No espere a la última semana del año.",
      { h: "Presentar, y después comprobar" },
      "Se presenta por internet, en MyGuichet.lu, con un asistente que hace las preguntas una a una y permite adjuntar los documentos. También se acepta en papel, enviado a su oficina de impuestos. Reúna antes los certificados anuales de salario, los documentos del banco y de los seguros, y las pruebas de los ingresos del extranjero.",
      "Unos meses después recibe la liquidación (bulletin d'impôt), con una cantidad que pagar o que cobrar. Léala línea por línea: una deducción olvidada o una clase equivocada no se corrige sola. Tiene tres meses para reclamar por escrito al director de la administración de impuestos. Sin respuesta al cabo de seis meses, puede ir al tribunal administrativo. Pasados los tres meses, la liquidación es definitiva, incluso con un error evidente."],
    aRetenir: ["Obligatoria por encima de 100.000 euros, o a partir de 36.000 euros con varios salarios.", "Plazo: 31 de diciembre del año siguiente, sin segunda oportunidad para una solicitud voluntaria.", "Tres meses para reclamar contra la liquidación, por escrito, al director."],
    faq: [
      ["Comment récupérer un trop-payé d'impôt sur mon salaire ?", "¿Cómo recupero el impuesto que pagué de más?", "Pida un décompte annuel, modelo 163, o presente una declaración modelo 100, en MyGuichet.lu o en papel. Es útil sobre todo si solo trabajó parte del año o si tiene gastos que deducir. La solicitud se hace antes del 31 de diciembre del año siguiente."],
      ["Suis-je obligé de faire une déclaration d'impôt au Luxembourg ?", "¿Estoy obligado a hacer la declaración de la renta?", "Sí, si la renta imponible pasa de 100.000 euros, si pasa de 36.000 euros con varios salarios o pensiones en casa, o si tiene más de 600 euros de ingresos sin retención, como alquileres. En los demás casos es voluntaria, pero a menudo compensa."],
      ["Je ne suis pas d'accord avec mon bulletin d'impôt, que faire ?", "No estoy de acuerdo con la liquidación de Hacienda. ¿Qué hago?", "Tiene tres meses desde que la recibe para reclamar, en MyGuichet, por correo o en mano. Para un simple error, pida primero una corrección a su oficina. Pague igualmente mientras espera. Sin respuesta después de seis meses, puede ir al Tribunal administrativo, con o sin abogado."]]
  },
  nationalite: {
    fichier: "nacionalidad-luxemburguesa", titre: "Nacionalidad luxemburguesa", seo: "Nacionalidad luxemburguesa: condiciones, examen de idioma y doble nacionalidad", theme: "Instalarse",
    resume: "Puede tener dos nacionalidades, pero hay que llevar aquí varios años y aprobar un examen de idioma.",
    corps: [
      "Luxemburgo acepta la doble nacionalidad: para hacerse luxemburgués no tiene que dejar su nacionalidad de origen. Es una diferencia importante con otros países, y muchas personas que viven aquí desde hace tiempo se interesan por ello.",
      "El camino principal es la naturalización. Hay que ser mayor de edad y vivir legalmente en Luxemburgo desde hace al menos cinco años, el último sin interrupción. También debe aprobar el examen de luxemburgués y seguir el curso « Vivre ensemble au Grand-Duché de Luxembourg », o aprobar el examen sobre ese curso. La solicitud se entrega en persona en el municipio donde vive, y es gratuita. Hay otros caminos según la familia, por ejemplo para los niños nacidos en Luxemburgo o para quien tiene un antepasado luxemburgués.",
      "A una persona condenada a una pena de prisión de cierta duración se le puede rechazar la solicitud. Compruebe las condiciones en la página oficial antes de reunir los papeles, y empiece pronto por el idioma: es lo que más tiempo lleva."],
    aRetenir: ["Doble nacionalidad aceptada.", "Examen de luxemburgués y curso « Vivre ensemble ».", "Cinco años de residencia legal, el último sin interrupción."],
    faq: [
      ["L'examen de luxembourgeois pour la nationalité, quel niveau et quel prix ?", "¿Qué nivel y qué precio tiene el examen de luxemburgués?", "La inscripción cuesta 75 euros, que se pueden devolver en ciertas condiciones. Hace falta el nivel A2 para hablar y B1 para comprender. Debe tener la mitad de los puntos en la parte oral, o de media en las dos pruebas. Inscríbase en el sitio del instituto de idiomas (INLL) y siga también el curso « Vivre ensemble », que es gratuito."],
      ["Peut-on devenir luxembourgeois sans réussir l'examen de langue ?", "¿Puedo ser luxemburgués sin aprobar el examen de idioma?", "Sí, en ciertos casos: después de 20 años de residencia basta un curso de luxemburgués de 24 horas. Hay otros casos: siete años de escuela en Luxemburgo, o un padre, madre o abuelo luxemburgués. Si está casado con una persona luxemburguesa, el examen hace falta, pero no se pide tiempo de residencia si vive aquí. La solicitud se hace en su municipio."],
      ["Mon enfant est né au Luxembourg, est-il luxembourgeois ?", "Mi hijo ha nacido en Luxemburgo. ¿Es luxemburgués?", "Sí, desde el nacimiento, si uno de los padres es luxemburgués o también nació aquí. Si no, lo será automáticamente a los 18 años, con dos condiciones: haber vivido aquí legalmente los últimos 5 años, y que uno de los padres viviera aquí legalmente desde hacía al menos 12 meses cuando nació."]]
  },
  transport: {
    fichier: "transporte-publico-gratis", titre: "Transporte público gratis", seo: "Transporte gratis en Luxemburgo: qué se paga y qué no", theme: "Transporte",
    resume: "Gratis en todo el país desde marzo de 2020, pero no todos los municipios están bien comunicados.",
    corps: [
      "Desde el 1 de marzo de 2020, los autobuses, los tranvías y los trenes en segunda clase son gratis para todos, en todo el país, sin billete. Quien vive al otro lado de la frontera también lo aprovecha, pero solo en la parte luxemburguesa del trayecto. Dos cosas se siguen pagando: la primera clase de los trenes y el trayecto más allá de la frontera.",
      "La primera clase cuesta 3 euros por dos horas, 6 euros al día, 60 euros al mes o 500 euros al año. En los autobuses RegioZone que cruzan la frontera, cuente 3 euros por dos horas, 5 euros al día, 40 euros al mes o 360 euros al año. El billete se compra antes de subir, en la aplicación CFL go o en las máquinas de los CFL. En tren, la segunda clase es gratis hasta Athus, Audun-le-Tiche y Volmerange-les-Mines.",
      "Para una familia el ahorro es grande, y puede evitar comprar un segundo coche. Pero tiene que haber conexiones: la red es buena alrededor de la capital y a lo largo de las líneas de tren, y mucho más débil en el campo, donde el coche suele ser indispensable.",
      "Antes de elegir un municipio, mire los horarios de la parada más cercana a las horas que necesita, y no solo si hay una línea. También hay aparcamientos a la entrada de la ciudad (P+R), gratis las primeras 24 horas en Bouillon y en Kockelscheuer, para dejar el coche y seguir en transporte público."],
    aRetenir: ["Gratis en todo el país en segunda clase, sin billete.", "De pago: la primera clase y el trayecto más allá de la frontera.", "Mirar las conexiones reales antes de elegir un municipio.", "Puede evitar la compra de un segundo coche."],
    faq: [
      ["Peut-on vivre au Luxembourg sans voiture ?", "¿Se puede vivir en Luxemburgo sin coche?", "Sí, en la capital, alrededor de ella y a lo largo de las líneas de tren. En el campo es más difícil. Antes de elegir vivienda, mire los horarios de la parada más cercana a las horas que necesita."],
      ["Où garer ma voiture sans payer cher à Luxembourg-Ville ?", "¿Dónde aparco barato en la ciudad de Luxemburgo?", "Deje el coche en un aparcamiento P+R a la entrada de la ciudad y siga en autobús o tranvía, que son gratis. En el P+R Bouillon las primeras 24 horas son gratis, después son 10 € al día. En el centro, un día puede costar hasta 28 €."]]
  },
  pension: {
    fichier: "jubilacion", titre: "Jubilación", seo: "Jubilación en Luxemburgo: edad, años en España, solicitud y cantidad", theme: "Dinero e impuestos",
    resume: "Con diez años cotizados tiene derecho a la jubilación a los 65 años. Los años en otros países de la Unión cuentan para llegar.",
    corps: [
      "En el sector privado, la jubilación la gestiona la Caisse nationale d'assurance pension, la CNAP. Cotiza automáticamente desde el primer salario luxemburgués. Muchos no saben que los años trabajados en otro país de Europa, como España, no se pierden: se suman a los de Luxemburgo, según reglas que conviene conocer pronto.",
      { h: "Las tres edades" },
      "La edad legal es de 65 años, con al menos 120 meses, es decir, diez años de seguro. Nada es automático: tiene que presentar la solicitud.",
      "Se puede salir antes en dos casos. A los 57 años, con 480 meses, cuarenta años, solo de cotización obligatoria. A los 60 años, también con 480 meses, pero aquí cuentan otros periodos, como los años de estudios o de crianza de los hijos, siempre que al menos 120 meses sean de cotización real.",
      { h: "Lo que cambió la reforma" },
      "La ley votada el 18 de diciembre de 2025 no tocó los 65 años ni la salida a los 57 años. Subió las cotizaciones del 24 % al 25,5 % el 1 de enero de 2026, repartidas por igual entre trabajador, empresa y Estado: 8,5 % cada uno.",
      "Alargó sobre todo la salida a los 60 años. A los 480 meses se añaden meses de más: un mes desde el 1 de julio de 2026, dos meses a partir del 1 de enero de 2027, cuatro en 2028, seis en 2029 y ocho a partir de 2030. Hay que hacerlos después de tener a la vez 60 años y 480 meses de seguro. Quien tiene cuarenta años de cotización obligatoria no se ve afectado.",
      "Para quien ya cobra una pensión, la CNAP anuncia una subida del 2,3 % de la cantidad bruta a partir del 1 de enero de 2027, sin solicitud.",
      "Tres medidas más. Los años de estudios cuentan desde los 18 años, hasta nueve años, y ya no existe el límite de los 27 años. Ahora hay en el sector privado una jubilación progresiva, para trabajar menos y cobrar ya una parte, con el acuerdo de la empresa. Y hay una rebaja de impuestos para quien sigue trabajando cuando ya podía jubilarse: se pide en MyGuichet, con un certificado de la CNAP.",
      { h: "Ha trabajado en varios países" },
      "Cada país de la Unión paga su propia pensión, solo por los años cotizados allí. Pero los periodos en el extranjero cuentan para tener derecho. Para una pensión luxemburguesa hacen falta al menos un año de seguro en Luxemburgo y diez años en total con los demás países de la Unión. Con menos de un año, los meses luxemburgueses los asume el otro país.",
      "Las edades cambian de un país a otro. Por eso es frecuente cobrar la parte luxemburguesa unos años antes que la otra, o al revés, y vivir un tiempo con una pensión incompleta. La CNAP aconseja hacer la solicitud varios meses antes, para que las cajas extranjeras tengan tiempo de enviar los datos.",
      { h: "Comprobar y completar la carrera" },
      "Cada año la CNAP envía un extracto de la carrera a quien cotizó en Luxemburgo el año anterior y todavía no cobra pensión. Léalo: un periodo que falta se corrige fácilmente mientras hay pruebas, mucho menos veinte años después. También puede pedir una estimación de la cantidad.",
      "Puede rellenar un hueco. El seguro continuado permite cotizar por su cuenta después de un empleo, si tiene doce meses de seguro obligatorio en los tres años anteriores y lo pide en un plazo de seis meses. La compra retroactiva permite recuperar ciertos periodos, sobre todo los dedicados a la familia: hay que tener al menos doce meses de seguro obligatorio, no cobrar todavía una pensión y no haber pasado de los 65 años. El plazo de seis meses es el que más gente pierde, porque nadie se lo recuerda cuando deja el empleo."],
    aRetenir: ["Diez años de seguro para jubilarse a los 65 años, y la solicitud nunca es automática.", "Los años en otros países de la Unión cuentan para tener derecho, pero cada país paga su parte.", "La salida a los 60 años pide meses de más desde julio de 2026, hasta ocho en 2030."],
    faq: [
      ["Puis-je toucher ma pension luxembourgeoise à l'étranger ?", "¿Puedo cobrar la pensión luxemburguesa en España?", "Sí. La CNAP puede pagar en la cuenta bancaria que usted quiera, también en el extranjero. Una transferencia internacional puede tardar varios días. Avísela si cambia de dirección."],
      ["Je pars bientôt à la retraite, quelles démarches faire ?", "Me voy a jubilar pronto. ¿Qué tengo que hacer?", "La pensión no llega sola: hay que pedirla. En Luxemburgo, escriba a la CNAP de 2 a 6 meses antes de la fecha que quiere, o al menos 6 meses antes si también trabajó en el extranjero. Si vive en un país vecino, pasa en principio por la caja de ese país, que avisa a Luxemburgo."],
      ["Puis-je travailler en touchant ma pension ?", "¿Puedo trabajar y cobrar la pensión?", "Sí. Con la jubilación a partir de los 65 años puede trabajar sin que baje. Con una jubilación anticipada, antes de los 65 años, hay otras reglas: pregunte a la CNAP antes de firmar un contrato."],
      ["Combien vais-je toucher de pension ?", "¿Cuánto voy a cobrar de jubilación?", "La pensión suma dos partes: una depende de los años de seguro, 40 como máximo, la otra de los salarios por los que cotizó. Solo la CNAP conoce su carrera: pídale un cálculo, en el (+352) 22 41 41 - 6500."]]
  },
  deductions: {
    fichier: "deducciones-de-impuestos", titre: "Lo que baja su impuesto", seo: "Deducciones de impuestos en Luxemburgo: trayectos, seguros, cuidado de los hijos", theme: "Dinero e impuestos",
    resume: "Además de la clase, varios gastos se deducen: trayectos, jubilación, ahorro vivienda, cuidado de los hijos.",
    corps: [
      "Lo que cobra cada mes no lo dice todo: una parte del impuesto se ajusta en la declaración, y varios gastos se pueden deducir. Para una familia, conocerlos puede cambiar el resultado en varios miles de euros.",
      { h: "Las cantidades que se aplican solas" },
      "Una cantidad fija para gastos de trabajo y otra para gastos especiales cuentan automáticamente, sin pruebas. Son un mínimo: si sus gastos reales son mayores, vale la pena declararlos.",
      { h: "Los principales gastos que se deducen" },
      "Los trayectos entre casa y trabajo se deducen según una tabla basada en la distancia, lo que cuenta sobre todo para quien vive lejos. Los intereses de la hipoteca de la vivienda donde vive tienen sus propias reglas.",
      "Cuentan también el ahorro para la jubilación, los seguros de vida y de responsabilidad civil, el ahorro vivienda y, para quien tiene hijos, su cuidado. Cada gasto tiene su límite, que a veces depende del hogar.",
      { h: "Las pensiones que paga" },
      "Una pensión alimenticia pagada al excónyuge se puede deducir en ciertas condiciones, aunque la persona viva en el extranjero. Muchos recién llegados lo olvidan, y puede ser bastante.",
      "Las cantidades y los límites cambian con frecuencia. El simulador de esta guía solo trata del impuesto descontado del salario. Para la declaración, use las páginas oficiales de la administración de impuestos, o pida ayuda el primer año."],
    aRetenir: ["Las cantidades fijas son un mínimo, no un máximo.", "Se deducen los trayectos, la jubilación, el ahorro vivienda y el cuidado de los hijos.", "Pedir ayuda para la primera declaración."],
    faq: [
      ["Comment déclarer une femme de ménage ?", "¿Cómo declaro a una empleada de la limpieza?", "En MyGuichet, o con un formulario en papel, en los 8 días siguientes al primer día. Indica el salario neto: el CCSS calcula lo demás y le envía la factura. Usted paga las cotizaciones y un impuesto del 10 %. La persona queda protegida en caso de enfermedad o de accidente de trabajo."]]
  },
  coup_dur: {
    fichier: "falta-de-dinero", titre: "Cuando falta dinero", seo: "Ayudas en Luxemburgo cuando falta dinero: alquiler, deudas, comida, alojamiento", theme: "En caso de dificultades",
    resume: "Alquiler atrasado, deudas, pensión alimenticia sin pagar: a quién acudir y qué ayudas existen.",
    corps: [
      "No espere a tener varios meses de retraso. El primer contacto es el servicio social de su municipio, el office social: ve a qué tiene derecho, ayuda a rellenar las solicitudes y puede adelantar una ayuda si un subsidio tarda.",
      { h: "El office social" },
      "Quien está legalmente en Luxemburgo tiene en principio derecho a la ayuda social. Puede ser acompañamiento, ayuda en dinero o en especie y, si hace falta, un alojamiento de urgencia. Un ciudadano de la Unión Europea sin empleo no tiene derecho a la ayuda en dinero durante los primeros tres meses, ni mientras busca su primer empleo.",
      { h: "El REVIS, renta de inclusión social" },
      "Completa los ingresos de una familia que queda por debajo de cierto límite. En general hay que tener al menos 25 años, vivir legalmente en Luxemburgo y estar inscrito en la ADEM, el servicio de empleo, si puede trabajar. Quien viene de un país de fuera de la Unión Europea debe haber vivido aquí en principio cinco años en los últimos veinte. La solicitud se hace al Fonds national de solidarité.",
      { h: "Una pensión alimenticia que no llega" },
      "Si un tribunal fijó la pensión y los medios legales no han dado resultado, el Fonds national de solidarité puede adelantar el dinero y reclamarlo después al otro progenitor. Hay que vivir en Luxemburgo desde hace cinco años sin interrupción y estar en dificultades económicas.",
      { h: "Demasiadas deudas" },
      "Existe un procedimiento de sobreendeudamiento para particulares que viven en Luxemburgo. Empieza con un intento de acuerdo en la comisión de mediación y, si no hay acuerdo, pasa al juez de paz. Mientras tanto no pida otro crédito: puede quedar excluido del procedimiento."],
    aRetenir: ["Primer paso: el office social de su municipio.", "REVIS y pensión alimenticia sin pagar: Fonds national de solidarité.", "Alquiler atrasado: escriba al propietario y proponga un plan de pago antes de que actúe."],
    faq: [
      ["Je n'ai nulle part où dormir ce soir, où aller ?", "No tengo dónde dormir esta noche. ¿Adónde puedo ir?", "En invierno, del 15 de noviembre al 15 de abril, un albergue de urgencia en Findel recibe a adultos sin hogar, con cama y comidas. El invierno pasado la inscripción era en el lugar, de 11:30 a 16 h, y las puertas abrían de 19 h a 23 h. Llame al 621 148 508 para confirmar. El resto del año, el office social de su municipio puede encontrar un alojamiento de urgencia."],
      ["Je n'ai plus d'argent pour manger, où trouver de l'aide ?", "No tengo dinero para comer. ¿Dónde encuentro ayuda?", "Vaya al office social de su municipio: puede darle acceso a una tienda social. En la ciudad de Luxemburgo paga 2 euros con una tarjeta del office social. Si vive en la calle, la Cruz Roja sirve sopa y comidas calientes en el 1a, rue Willy Goergen."],
      ["Je n'arrive plus à payer mon loyer, qui peut m'aider ?", "Ya no puedo pagar el alquiler. ¿Quién me puede ayudar?", "El office social de su municipio: ve a qué tiene derecho, ayuda con las solicitudes y puede adelantar una ayuda. Avise también al propietario y proponga un plan de pago por escrito. Mire además si tiene derecho a la ayuda al alquiler."],
      ["Comment avoir un avocat gratuit ?", "¿Cómo consigo un abogado gratis?", "Pida la asistencia jurídica (assistance judiciaire) al decano del Colegio de Abogados, en Luxemburgo o en Diekirch. La solicitud es gratuita. Los ingresos deben estar al nivel del REVIS, con excepciones según su situación. Un menor puede obtenerla sean cuales sean los ingresos de los padres."],
      ["J'ai trop de dettes, existe-t-il une procédure ?", "Tengo demasiadas deudas. ¿Hay algún procedimiento?", "Sí, el de sobreendeudamiento, para particulares que viven en Luxemburgo. Empieza con un intento de acuerdo en la comisión de mediación y, sin acuerdo, pasa al juez de paz. Evite cualquier crédito nuevo durante ese tiempo."]]
  },
  probleme_travail: {
    fichier: "problema-en-el-trabajo", titre: "Un problema en el trabajo", seo: "Problemas en el trabajo en Luxemburgo: acoso, embarazo, accidente, domingo", theme: "En caso de dificultades",
    resume: "Acoso, embarazo, accidente, trabajo en domingo, nómina que no llega: sus derechos y con quién hablar.",
    corps: [
      "Guárdelo todo por escrito, con las fechas. Hable primero con la delegación del personal, después con la Inspección de Trabajo, la ITM.",
      { h: "Acoso moral" },
      "Es un comportamiento que se repite y que daña su dignidad o su salud. Avise a la empresa por escrito: tiene que ponerle fin enseguida, sin que las medidas le perjudiquen a usted. Si no hace nada, usted o la delegación del personal pueden acudir a la ITM.",
      "Un despido por represalia es nulo. Tiene 15 días para pedir al presidente del tribunal de trabajo que lo declare.",
      { h: "Embarazada" },
      "La empresa no puede despedirla desde que un médico confirma el embarazo y hasta doce semanas después del parto. Si la carta llega antes de esa confirmación, tiene ocho días para enviar un certificado por carta certificada. Después, 15 días para pedir al tribunal de trabajo que anule el despido.",
      { h: "Accidente en el trabajo o de camino" },
      "Avise enseguida a la empresa. Es ella quien declara el accidente al seguro de accidentes, la Association d'assurance accident. Si no lo hace, puede reclamar usted directamente, en el plazo de un año. El camino normal entre casa y trabajo está cubierto, también el desvío para dejar a un hijo o para compartir coche de forma regular. Vale igualmente para quien vive en un país vecino y está asegurado en Luxemburgo.",
      { h: "Trabajar en domingo" },
      "Cada hora en domingo se paga con un 70 % más. También tiene derecho a descanso: un día entero si trabajó más de cuatro horas, medio día si trabajó menos. Excepción: en hoteles, restaurantes y cafés, y en la agricultura, la ley da en su lugar dos días más de vacaciones, a partir de veinte domingos trabajados en el año. Su convenio colectivo puede ser mejor.",
      { h: "Sin nómina" },
      "La empresa tiene que darle cada mes una nómina exacta y detallada: horas, tarifas e importes. Al final del contrato, tiene cinco días para darle la última y pagar lo que falta."],
    aRetenir: ["Embarazada y despedida: 8 días para enviar el certificado, 15 días para ir al tribunal.", "Accidente, incluso de camino: avisar enseguida a la empresa.", "Domingo: un 70 % más y un descanso, salvo en hoteles, restaurantes y agricultura."],
    faq: [
      ["Je subis un harcèlement au travail, que faire ?", "Sufro acoso en el trabajo. ¿Qué hago?", "Anote los hechos y las fechas, y avise a la empresa por escrito: tiene que poner fin al acoso de inmediato. Hable con la delegación del personal. Si nada cambia, acuda a la Inspección de Trabajo (ITM)."],
      ["Suis-je protégée contre le licenciement si je suis enceinte ?", "Estoy embarazada. ¿Pueden despedirme?", "No, desde que un médico confirma el embarazo y hasta doce semanas después del parto. Si la carta llegó antes, envíe un certificado por carta certificada en ocho días. Después tiene 15 días para pedir al tribunal de trabajo que anule el despido."],
      ["Que faire après un accident du travail ou de trajet ?", "He tenido un accidente en el trabajo o de camino. ¿Qué hago?", "Avise enseguida a la empresa: es ella quien lo declara al seguro de accidentes. Si no lo hace, puede reclamar usted mismo en el plazo de un año. El camino normal entre casa y trabajo está cubierto, también para quien vive en un país vecino."]]
  },
  probleme_logement: {
    fichier: "problema-en-la-vivienda", titre: "Un problema con mi vivienda", seo: "Problemas con el casero en Luxemburgo: obras, humedad, venta, fin del contrato", theme: "En caso de dificultades",
    resume: "Obras que se niegan a hacer, moho, vivienda en venta, fin del contrato, subarrendar: lo que dice la ley al inquilino.",
    corps: [
      "Alquila una vivienda y algo va mal. La ley protege bastante bien al inquilino, siempre que escriba y siga pagando el alquiler: no cumplir sus obligaciones puede acabar con el contrato.",
      { h: "Obras, humedad, calefacción" },
      "El propietario tiene que entregar la vivienda en buen estado y hacer todas las obras necesarias durante el contrato. Solo el pequeño mantenimiento es cosa suya. También responde de los defectos que impiden usar la vivienda, aunque no los conociera.",
      "Haga fotos y envíe una carta certificada con un plazo preciso. Si nada cambia, puede decidir el juez de paz del lugar de la vivienda. Si unas obras urgentes duran más de cuarenta días, el alquiler baja en la misma proporción.",
      { h: "La vivienda se vende" },
      "La venta no acaba con su contrato. El nuevo dueño solo puede pedirle que se vaya si quiere vivir allí él o un familiar. Tiene que escribirlo por carta certificada en los tres meses después de la compra, con un plazo de seis meses. Usted puede pedir al juez de paz que lo prolongue, con salida como muy tarde doce meses después de la carta.",
      { h: "El contrato llega a su fin" },
      "No tiene que irse. El contrato sigue solo, sin límite de tiempo. El propietario solo puede ponerle fin para vivir allí él mismo o un familiar cercano, si usted no cumple sus obligaciones, o por otro motivo grave que tiene que demostrar.",
      { h: "Subarrendar, compartir" },
      "Subarrendar está permitido, salvo si el contrato lo prohíbe, lo que es frecuente: vuelva a leerlo. Para compartir de verdad la vivienda hacen falta el acuerdo del propietario y un acuerdo escrito entre todos. Todos responden juntos del alquiler. Quien se va avisa con tres meses y busca un sustituto."],
    aRetenir: ["Escribir por carta certificada, guardar las pruebas, seguir pagando el alquiler.", "Venta o fin del contrato: no tiene que irse enseguida.", "Si nada se mueve: el juez de paz del lugar de la vivienda."],
    faq: [
      ["Le chauffage ou une fuite d'eau, qui paie la réparation ?", "Calefacción o fuga de agua: ¿quién paga la reparación?", "El propietario, para el tejado, la calefacción, el baño, las tuberías y todo lo que el tiempo ha gastado. El inquilino paga las pequeñas reparaciones y el mantenimiento. Avise enseguida al propietario por escrito, con fotos. Si hay daños, avise también a su seguro."],
      ["Mon propriétaire peut-il entrer chez moi sans prévenir ?", "¿El propietario puede entrar en mi casa sin avisar?", "No. Puede tener una copia de las llaves, pero solo para una urgencia, como un incendio o una gran fuga. Para una visita o unas obras, tiene que acordarlo con usted. Tampoco puede cortarle el agua, la luz o la calefacción."],
      ["On me refuse un logement à cause de mon origine, que faire ?", "Me niegan una vivienda por mi origen. ¿Qué hago?", "Está prohibido: la ley de 28 de noviembre de 2006 vale también para la vivienda. Guarde los anuncios y los mensajes. El Centre pour l'égalité de traitement informa y aconseja a las víctimas."],
      ["Mon voisin fait du bruit la nuit, que faire ?", "Mi vecino hace ruido por la noche. ¿Qué hago?", "Hable primero con él, después avise al propietario o al administrador del edificio. Si sigue, llame a la policía durante el ruido: el ruido nocturno se multa. Anote los días y las horas."]]
  },
  emploi: {
    fichier: "buscar-trabajo", titre: "Buscar trabajo", seo: "Trabajar en Luxemburgo: ADEM, currículum, idiomas y títulos", theme: "Trabajo",
    resume: "Un mercado muy internacional, donde las empresas tienen que declarar sus vacantes al servicio público de empleo.",
    corps: [
      "La ADEM (Agence pour le développement de l'emploi) es el servicio público de empleo. Inscribirse da acceso a un acompañamiento, a formaciones y, con condiciones, al subsidio de desempleo. Solo por un detalle ya vale la pena: las empresas están obligadas por ley a declararle sus vacantes, y por eso tiene ofertas que no siempre salen en otro sitio.",
      "El mercado es muy internacional. Una gran parte de los trabajadores viene cada día de Francia, Bélgica y Alemania. Hay por eso más competencia para cada puesto, y hablar varios idiomas cuenta mucho. Los sectores más activos son las finanzas, la tecnología, la logística, la salud y las instituciones europeas.",
      "La candidatura es sobria, en francés o en inglés según la empresa. Escriba su nivel en cada idioma, y no una lista sin detalle: es lo primero que busca quien selecciona.",
      { h: "Las instituciones europeas y el Estado" },
      "Más de 14.000 personas trabajan en Luxemburgo para las instituciones europeas. Se entra por oposición, por una inscripción permanente para un contrato, o respondiendo a una oferta. Hay que ser ciudadano de la Unión y conocer dos de sus idiomas oficiales.",
      "El Estado luxemburgués abre la mayor parte de sus puestos a los ciudadanos de la Unión, pero pide luxemburgués, francés y alemán. La policía, el ejército, la magistratura y, en principio, los ministerios quedan reservados a los luxemburgueses.",
      { h: "Un título obtenido en el extranjero" },
      "Hay dos trámites que no deben confundirse. El reconocimiento académico inscribe su título de enseñanza superior en el registro de títulos: permite usarlo e indica el nivel. El reconocimiento profesional sirve para las profesiones reguladas, antes de la autorización del ministerio competente. Cada uno cuesta 75 euros. Los títulos de la Universidad de Luxemburgo y los BTS luxemburgueses se reconocen automáticamente."],
    aRetenir: ["Inscribirse en la ADEM da acceso a ofertas que no salen en otro sitio.", "Indicar el nivel en cada idioma.", "Más competencia por las regiones vecinas."],
    faq: [
      ["Comment trouver un travail au Luxembourg ?", "¿Cómo encontrar trabajo en Luxemburgo?", "Inscríbase en la ADEM, el servicio público de empleo: las empresas tienen que declararle sus vacantes. Escriba el currículum en francés o en inglés según la empresa, con su nivel en cada idioma. La salud, las finanzas, la logística y la informática contratan mucho."],
      ["Quel travail trouver sans diplôme au Luxembourg ?", "¿Qué trabajo hay sin título en Luxemburgo?", "La limpieza, la cocina, fregar platos, reponer en las tiendas y la jardinería tienen cientos de ofertas al año. El Estado también contrata a personas sin pedir formación. En la limpieza la competencia es fuerte: inscríbase en la ADEM e indique los idiomas que habla."],
      ["Quel CV faire pour le Luxembourg ?", "¿Qué currículum hacer para Luxemburgo?", "Un currículum sobrio, en francés o en inglés según la empresa. Escriba su nivel en cada idioma: es lo primero que busca quien selecciona."],
      ["Quels métiers recrutent le plus au Luxembourg ?", "¿Qué profesiones contratan más en Luxemburgo?", "En un año, hasta finales de noviembre de 2026, las empresas buscaron sobre todo informáticos, contables, personal de limpieza, personal de cocina y secretarios. Los enfermeros, los educadores y los juristas están entre las veinte profesiones en las que falta personal."],
      ["Mon diplôme étranger est-il reconnu au Luxembourg ?", "¿Se reconoce mi título extranjero en Luxemburgo?", "No siempre automáticamente. Para usar el título, inscriba un diploma de enseñanza superior en el registro de títulos: 75 euros por diploma. Para una profesión regulada hace falta un reconocimiento profesional y después una autorización. Son dos trámites distintos."],
      ["Faut-il être luxembourgeois pour travailler dans la fonction publique ?", "¿Hay que ser luxemburgués para trabajar en la función pública?", "No siempre. La mayor parte de los puestos está abierta a los ciudadanos de la Unión, salvo la policía, el ejército, la magistratura y, en principio, los ministerios. Sobre todo hay que saber luxemburgués, francés y alemán: B2 en un idioma, B1 en los otros dos."]]
  },
  demenager: {
    fichier: "mudarse-dentro-del-pais", titre: "Cambiar de vivienda", seo: "Mudarse en Luxemburgo: preaviso, fianza y nueva dirección", theme: "Vivienda",
    resume: "Dejar el contrato sin pagar dos alquileres, recuperar la fianza y declarar la nueva dirección en ocho días.",
    corps: [
      "Ya vive aquí y busca algo más grande, más barato o mejor situado. La dificultad no es la misma que al llegar: hay que hacer coincidir el fin de un contrato con el inicio de otro. Vuelva a leer su contrato antes de la primera visita: es él quien marca el calendario.",
      { h: "Cuándo y cómo avisar de que se va" },
      "Durante el primer periodo del contrato, uno, dos o tres años por ejemplo, solo se va en la fecha de fin escrita en el contrato, con tres meses de preaviso. Pasado ese periodo, el contrato sigue sin fecha de fin: puede irse cuando quiera, siempre con tres meses de preaviso. Si el contrato prevé una renovación cada año, avise tres meses antes de la fecha de aniversario cuando sea posible: el Ministerio de Vivienda todavía describe esta cláusula, y así evita una discusión. La carta va certificada con acuse de recibo.",
      "Para irse antes del final de ese primer periodo, lo más sencillo es un acuerdo con el propietario. En la práctica, le presenta a una persona que le sustituya y que firma con él un nuevo contrato. Pongan por escrito la fecha de salida, la inspección y la entrega de las llaves, con la firma de los dos. En una vivienda compartida, quien se va solo avisa al propietario y a los demás tres meses antes, y debe buscar un sustituto.",
      { h: "Si es el propietario quien quiere recuperar la vivienda" },
      "Solo puede hacerlo por un motivo grave y legítimo: una necesidad personal, alquileres u obligaciones sin cumplir, o grandes obras. Para una necesidad personal, el plazo es de seis meses, y usted tiene tres meses después de recibir la carta para pedir una prórroga al juez de paz. La venta de la vivienda, por sí sola, no acaba con el contrato.",
      { h: "Recuperar la fianza" },
      "La ley no obliga a hacer la inspección de salida (état des lieux de sortie), pero se compara con la de entrada: pídala y haga fotos con fecha. El desgaste normal no corre de su cuenta. Mientras tenga las llaves, el alquiler sigue contando.",
      "La fianza se devuelve en dos veces. Si la inspección de salida está en orden y no se deben alquileres, la mitad vuelve como máximo un mes después de entregar las llaves, en mano o por carta certificada con acuse de recibo. Para el resto, el propietario tiene un mes después del fin del contrato para pedir las cuentas de los gastos, y después un mes tras recibirlas. En un edificio en copropiedad, el plazo puede llegar hasta la aprobación de las cuentas anuales. Todo lo que se quede tiene que justificarlo con documentos. Si se retrasa, envíe un requerimiento (mise en demeure) certificado con acuse de recibo: a partir de ahí, la deuda aumenta un 10 % del alquiler mensual por cada mes de retraso empezado.",
      { h: "La nueva dirección" },
      "Declárese en el municipio de la nueva vivienda en ocho días, aunque se quede en el mismo municipio. Él se ocupa de darle de baja en el antiguo. Se hace en ventanilla o en MyGuichet, con un documento de identidad y, en general, un extracto del contrato o el acuerdo del propietario. Una sola declaración puede servir para la pareja y los hijos menores.",
      "El día de la salida, lea los contadores y envíe las cifras al proveedor. Avise después al seguro de la vivienda, al banco, a la empresa y al operador de internet."],
    aRetenir: ["Primer periodo: irse en la fecha de fin. Después: cuando quiera, con tres meses de preaviso.", "Aviso por carta certificada con acuse de recibo, en general tres meses antes.", "La mitad de la fianza vuelve un mes después de las llaves, si todo está en orden.", "Nueva dirección declarada en el municipio en ocho días."],
    faq: [
      ["Je déménage, faut-il changer l'adresse de la carte grise ?", "Me mudo: ¿tengo que cambiar la dirección en los papeles del coche?", "Sí, en el plazo de un mes. Lo más sencillo: lleve el documento (carte grise) al municipio cuando declare la nueva dirección. También puede ir a la SNCA o enviarlo por correo. Recibe un certificado nuevo."],
      ["Puis-je partir avant la fin de mon bail ?", "¿Puedo irme antes del fin de mi contrato de alquiler?", "Durante el primer periodo, solo con el acuerdo del propietario o si una cláusula lo permite, por ejemplo por un traslado al extranjero. Proponga un sustituto: muchas veces es lo que lo resuelve. Pasado ese periodo, se va cuando quiera, con tres meses de preaviso."],
      ["Quel préavis pour quitter mon appartement ?", "¿Qué preaviso hay que dar para dejar mi piso?", "Tres meses, por carta certificada con acuse de recibo. Durante el primer periodo, se va solo en la fecha de fin escrita, salvo acuerdo del propietario o cláusula prevista. Después el contrato ya no tiene fecha de fin: se va cuando quiera, con esos tres meses."],
      ["Sous quel délai le propriétaire doit-il rendre la garantie locative ?", "¿Cuánto tarda el propietario en devolver la fianza?", "La mitad en el mes siguiente a la entrega de las llaves, si la inspección de salida está en orden y no se deben alquileres. Para el resto, un mes para pedir las cuentas de los gastos y un mes después de recibirlas. Tras un requerimiento certificado, cada mes de retraso empezado añade un 10 % del alquiler mensual."],
      ["Le propriétaire peut-il me demander de partir ?", "¿El propietario puede pedirme que me vaya?", "Solo por un motivo grave y legítimo: una necesidad personal, obligaciones sin cumplir o grandes obras. Para una necesidad personal, el plazo es de seis meses, y puede pedir una prórroga al juez de paz en los tres meses después de recibir la carta. Vender la vivienda no basta."]]
  },
  assurance_sante: {
    fichier: "seguro-de-salud", titre: "Lo que cuesta la salud, y el seguro complementario", seo: "Salud en Luxemburgo: reembolsos, dentista, gafas y seguro complementario", theme: "Salud",
    resume: "El seguro complementario es facultativo, pero cubre lo que la caja no paga: habitación individual, dentista y gafas.",
    corps: [
      "El seguro de salud obligatorio cubre lo esencial, pero deja una parte sin pagar en tres puntos: la habitación individual en el hospital, los tratamientos dentales caros y las gafas. Eso es lo que cubre un seguro complementario privado, que venden las aseguradoras y las mutualidades.",
      "No es obligatorio, y depende de su situación. Una persona joven sin problemas de dientes puede pasar años sin él. Una familia con hijos que necesitan aparato, o quien quiere de verdad una habitación para él solo, recupera pronto el dinero.",
      { h: "El periodo de carencia, lo primero que hay que mirar" },
      "La mayoría de los contratos tiene un periodo de carencia (délai de carence) en el que ciertas garantías todavía no funcionan: a menudo varios meses para el dentista, a veces más para los aparatos. Contrátelo al llegar, antes de necesitarlo. Algunos piden también un cuestionario médico o excluyen enfermedades que ya tenía: lea esa parte antes de firmar.",
      { h: "Comparar los límites, no el precio al mes" },
      "Dos contratos con el mismo precio pueden pagar uno el doble que el otro. Mire el límite anual por tipo de tratamiento, sobre todo dentista y gafas, cuánto paga de la habitación individual y durante cuánto tiempo, y si hay un límite total.",
      "Mire también si cubre tratamientos en el extranjero. Es importante para una familia recién llegada que todavía va al médico en su país los primeros años.",
      { h: "Una particularidad" },
      "A diferencia de los seguros de hogar o de coche, el seguro de salud complementario no tiene la ficha europea normalizada de dos páginas que ayuda a comparar. Hay que leer las condiciones generales y la tabla de garantías."],
    aRetenir: ["Contratarlo al llegar, por el periodo de carencia.", "Comparar los límites por tratamiento, no el precio.", "Comprobar si cubre tratamientos en el extranjero."],
    faq: [
      ["Combien est remboursé un rendez-vous chez le médecin ?", "¿Cuánto me devuelven de una consulta médica?", "El 88 % de la tarifa oficial para un adulto, el 100 % antes de los 18 años, el 80 % si el médico va a su casa. En general lo paga todo y la CNS se lo devuelve después. Si el médico tiene el pago inmediato directo, solo paga su parte."],
      ["Les soins chez le dentiste sont-ils remboursés ?", "¿Se reembolsa el dentista?", "Sí: el 88 % de la tarifa oficial para un adulto, el 100 % antes de los 18 años. La limpieza se paga dos veces al año. Las prótesis y los aparatos siguen otras reglas, con presupuesto: pregunte antes de empezar."],
      ["Mon conjoint ne travaille pas, a-t-il l'assurance maladie avec moi ?", "Mi pareja no trabaja. ¿Está asegurada conmigo?", "Sí, sin pagar más, si están casados o son pareja registrada y si no tiene seguro propio. Pero no es automático: pídalo a la CNS, en el (+352) 2757-1 o con el formulario de contacto. Si vive en un país vecino, deciden las reglas de ese país."],
      ["Je n'ai pas de travail, comment avoir une assurance maladie ?", "No tengo trabajo. ¿Cómo consigo un seguro de salud?", "Mire primero si su cónyuge puede asegurarle gratis. Si no, pida el seguro voluntario al CCSS: cuesta 155,19 € al mes. Si acaba de perder el seguro, haga la solicitud en 3 meses. Si nunca ha estado asegurado aquí, los tratamientos de los 3 primeros meses no se pagan."],
      ["Combien coûte un séjour à l'hôpital ?", "¿Cuánto cuesta estar ingresado en el hospital?", "En una habitación normal paga 26,79 € al día, durante 30 días al año como máximo. Es gratis antes de los 18 años, y los 12 primeros días de un parto. En una habitación individual paga el suplemento, y los médicos pueden pedir un 66 % más."],
      ["Suis-je couvert si je tombe malade en vacances à l'étranger ?", "¿Estoy cubierto si me pongo enfermo de vacaciones en mi país?", "Sí en la Unión Europea, Noruega, Islandia, Liechtenstein y Suiza, y también en Macedonia, Montenegro, Serbia y el Reino Unido, con la tarjeta sanitaria europea. Compruebe la fecha antes de salir y pídala al menos tres semanas antes. Para otros países, mire antes lo que paga la CNS."]]
  },
  achat: {
    fichier: "comprar-vivienda", titre: "Comprar una vivienda", seo: "Comprar casa en Luxemburgo: entrada, Bëllegen Akt, IVA del 3 %, hipoteca", theme: "Vivienda",
    resume: "Cuánto puede prestar el banco, y un IVA del 3 % que no es automático ni sin límite.",
    corps: [
      "La hipoteca tiene límites fijados por la CSSF. Quien compra su primera vivienda para vivir en ella puede financiar hasta el 100 % del valor. Quien ya tiene la suya, el 90 %, que el banco puede subir al 100 % con ciertas condiciones. Para alquilar, solo el 80 %. Estos porcentajes son sobre el valor de la vivienda: los gastos de escritura se pagan siempre con su dinero.",
      { h: "El IVA del 3 %: con condiciones y con límite" },
      "Para una vivienda nueva, el tipo del 3 % en vez del 17 % es una gran ventaja, muchas veces mal entendida. Hay que vivir en ella al menos dos años, y tener antes el acuerdo de la Administration de l'enregistrement. De ahí la mención « sous réserve d'acceptation » de los anuncios.",
      "Y la ventaja tiene un límite de 50.000 euros por vivienda. Eso cubre unos 357.000 euros sin IVA. Por encima, el resto paga el 17 %. En una vivienda nueva cara, son fácilmente decenas de miles de euros.",
      "Pregunte por eso al promotor: ¿el precio del anuncio ya incluye la parte al 17 %, o cuenta el 3 % sobre todo? Existe además un crédito fiscal sobre los gastos de registro, el Bëllegen Akt, para quien compra la vivienda en la que va a vivir. Es de 45.000 euros por persona para las escrituras firmadas desde el 16 de julio de 2026, por una ley de 18 de diciembre de 2026, y de 40.000 euros para las anteriores. Si su escritura es posterior al 16 de julio y contó solo 40.000 euros, pida la diferencia a la Administration de l'enregistrement, con el formulario de Guichet.lu."],
    aRetenir: ["Primera vivienda: hasta el 100 % del valor, sin los gastos.", "Para alquilar: 80 % como máximo, es decir, un 20 % de entrada.", "IVA del 3 % hasta 50.000 euros de ventaja, después el 17 %."],
    faq: [
      ["Quels frais s'ajoutent au prix d'achat d'un logement ?", "¿Qué gastos se suman al precio de compra?", "Los de la escritura: derechos de registro y de transcripción, y el notario. El Bëllegen Akt borra una parte si va a vivir en la vivienda. En general, un banco no los presta: cuente con sus ahorros."],
      ["J'ai signé un compromis de vente, puis-je changer d'avis ?", "He firmado un compromiso de compra. ¿Puedo echarme atrás?", "En principio no: la firma le compromete. Echarse atrás cuesta casi siempre el 10 % del precio. Antes de firmar, haga añadir una cláusula que anula la venta si el banco niega la hipoteca, con al menos 4 a 6 semanas para conseguirla."],
      ["Existe-t-il une prime de l'État pour acheter son logement ?", "¿Hay una ayuda del Estado para comprar vivienda?", "Sí, de 500 a 10.000 €, y más para un piso o una casa adosada. Los ingresos anuales no pueden pasar de 52.233,65 € para una persona sola, o de 99.239,18 € con un hijo. Pídala en el año siguiente a la escritura."],
      ["Acheter un logement à deux sans être mariés, à quoi faire attention ?", "Comprar entre dos sin estar casados: ¿a qué prestar atención?", "Cada uno puede pedir el Bëllegen Akt, hasta 45.000 euros por persona, es decir, 90.000 euros entre dos. Haga escribir ante notario la parte de cada uno. Si uno muere, el otro solo está protegido por un testamento y pagaría al menos el 15 % de impuesto, salvo con una pareja registrada desde hace tres años."]]
  },
  telecom: {
    fichier: "internet-y-telefono", titre: "Internet y teléfono", seo: "Internet y teléfono en Luxemburgo: plazos, comparar, reclamar", theme: "Vivienda",
    resume: "Plazos que cambian mucho con la época, una solución provisional que hay que pedir y una mediación gratuita.",
    corps: [
      "Los principales operadores fijos son POST, el operador histórico, Orange, Tango, Eltrona y Luxembourg Online. La fibra cubre las localidades principales, pero se comprueba en la dirección exacta y no en el municipio: en edificios antiguos, la conexión puede pararse en la entrada.",
      { h: "Plazos que dependen de la época" },
      "Cuente con dos a tres semanas entre el pedido y la instalación en un periodo normal. Esta media engaña: los meses en que mucha gente se muda, en general de junio a septiembre, alargan bastante los plazos, a veces más de un mes. El final del año y las vacaciones tienen el mismo efecto, porque hay menos técnicos.",
      "Si la vivienda todavía no está conectada, pueden hacer falta dos visitas, una para llevar la fibra y otra para instalar el equipo. Tiene que estar presente en cada una, y una cita fallida puede cobrarse. Pida la fecha y la hora por escrito, y avise enseguida si el número de la calle o el nombre del timbre es distinto al del contrato.",
      { h: "No quedarse sin conexión" },
      "Pida siempre una solución 4G provisional: varios operadores prestan una durante la espera, pero pocas veces sin que se pida.",
      { h: "Elegir la oferta" },
      "Las ofertas juntan a menudo internet, teléfono fijo y televisión, con un compromiso de doce a veinticuatro meses. Una regla sencilla: puede subir de oferta en cualquier momento, pero pocas veces bajar. Empiece por poco y ajuste después. Prepare un documento de identidad, el contrato de alquiler o la escritura, y los datos bancarios.",
      { h: "En caso de conflicto" },
      "El servicio de mediación del regulador (Institut luxembourgeois de régulation, ILR) se ocupa de los conflictos con un operador, y es gratuito. Hay una condición: haber enviado una reclamación escrita al operador y no haber recibido respuesta, o haber recibido una que no satisface. Una llamada no cuenta. Escriba y guarde una copia."],
    aRetenir: ["Dos a tres semanas, pero más de junio a septiembre.", "Pedir el 4G provisional: el operador no lo propone por su cuenta.", "Conflicto: primero una reclamación escrita, después la mediación gratuita."],
    faq: [
      ["Puis-je garder mon numéro de téléphone si je change d'opérateur ?", "¿Puedo conservar mi número si cambio de operador?", "Sí, fijo o móvil, entre operadores de Luxemburgo. Pídalo al nuevo operador. Este derecho vale para los números luxemburgueses, no para un número extranjero."],
      ["Comment comparer les offres d'internet et de téléphone ?", "¿Cómo comparar las ofertas de internet y teléfono?", "Vaya a SmartCompare.lu, un comparador gratuito y neutral de la autoridad pública del sector. Para medir la velocidad de la línea, use Checkmynet.lu. Antes de firmar, el operador tiene que darle un resumen del contrato: mire la duración y las condiciones para salir."],
      ["Combien de temps pour avoir internet ?", "¿Cuánto se tarda en tener internet?", "Dos a tres semanas en un periodo normal, pero bastante más de junio a septiembre. Pida una solución 4G provisional: varios operadores prestan una, pocas veces sin que se pida."]]
  },
  independant: {
    fichier: "trabajar-por-cuenta-propia", titre: "Trabajar por cuenta propia", seo: "Autónomo en Luxemburgo: autorización, CCSS, IVA y cotizaciones", theme: "Trabajo",
    resume: "Declararse al CCSS en ocho días, pedir la dispensa si gana poco, y comprobar la autorización antes de facturar.",
    corps: [
      "El inicio de una actividad por cuenta propia se declara al CCSS, el organismo de las cotizaciones, en ocho días, con la declaración de entrada para autónomos. Si la ejerce al lado de un empleo, la actividad es secundaria: las cotizaciones se calculan sobre los ingresos reales, pero con un mínimo de un tercio del salario mínimo.",
      { h: "La dispensa para unos ingresos muy bajos" },
      "Si los ingresos de la actividad no pasan de ese tercio en el año, puede pedir no estar afiliado. Dos puntos merecen atención. Primero, nunca es automático: se pide en un formulario distinto de la declaración de entrada. Después, tiene un precio: quien está dispensado no está cubierto por esta actividad en caso de enfermedad, jubilación, accidente y dependencia. No cambia nada si además tiene un empleo, pero piénselo bien si no lo tiene.",
      "La dispensa tampoco da un número de afiliación. Si un cliente exige ese número para pagar, no es la buena opción. Y si Hacienda constata después unos ingresos por encima del límite, la afiliación pasa a ser obligatoria, con efecto retroactivo.",
      { h: "La autorización de establecimiento, el olvido clásico" },
      "Muchas actividades, como la consultoría y la formación a terceros, exigen antes una autorización (autorisation d'établissement). Facturar sin ella puede llevar a sanciones. Compruebe este punto antes de la primera factura, y no después: es el problema más frecuente y el que más tarda en resolverse."],
    aRetenir: ["Ocho días después del inicio de la actividad.", "La dispensa se pide en un segundo formulario.", "Comprobar la autorización antes de facturar."],
    faq: [
      ["Comment créer ma société au Luxembourg ?", "¿Cómo crear mi empresa en Luxemburgo?", "Pida primero la autorización de establecimiento, en MyGuichet.lu. Después, dos formas corrientes: la SARL, ante notario, con al menos 12.000 euros de capital, o la SARL-S, desde 1 euro y sin notario. La House of Entrepreneurship aconseja antes de empezar. Si viene de fuera de la Unión, necesita también una autorización de residencia para trabajar por cuenta propia."],
      ["Existe-t-il un statut de micro-entrepreneur au Luxembourg ?", "¿Hay un régimen de microempresa en Luxemburgo?", "No hemos encontrado ningún régimen con ese nombre. Lo más parecido es la empresa individual (entreprise individuelle): sin capital mínimo, pero responde de las deudas con sus bienes. En general hace falta una autorización, de 50 euros. Por debajo de 50.000 euros de ventas al año, puede no facturar el IVA."],
      ["Combien coûtent les cotisations sociales quand on est indépendant ?", "¿Cuánto cotiza un autónomo en Luxemburgo?", "Cuente con cerca del 25 % de los ingresos profesionales, de ellos el 17 % para la jubilación. Al principio se calculan sobre el salario mínimo, 2.771,33 euros al mes. Se recalculan después de la liquidación del impuesto: si gana más, paga un complemento. Aparte dinero, o avise al CCSS en cuanto cambien los ingresos."],
      ["Comment un indépendant paie-t-il ses impôts ?", "Soy autónomo: ¿cómo tributo?", "Nada se retiene antes: presenta una declaración cada año. Hacienda puede después pedir anticipos cuatro veces al año, el 10 de marzo, el 10 de junio, el 10 de septiembre y el 10 de diciembre. Si los ingresos bajan, puede pedir que los reduzcan. Un retraso cuesta un 0,6 % al mes: si tiene dificultades, pida más tiempo antes de la fecha."]]
  },
  etudes: {
    fichier: "estudios-superiores-y-becas", titre: "Estudios superiores y becas", seo: "Estudiar en Luxemburgo: beca AideFi, plazos, visado y prácticas", theme: "Familia",
    resume: "La ayuda del Estado se pide cada semestre en MyGuichet, con un plazo firme. Una solicitud tardía se rechaza.",
    corps: [
      "Luxemburgo apoya los estudios superiores con una ayuda llamada AideFi, que muchas familias conocen todavía como beca Cedies. No depende del país donde se estudia: un estudiante inscrito en Luxemburgo, en Bruselas, en París o en Viena puede pedirla, siempre que la formación esté reconocida y que cumpla las condiciones de vínculo con el país. Desde el curso 2026/2027 vale una nueva ley, de 6 de julio de 2026, que cambió varias reglas.",
      { h: "Una ayuda en varias partes" },
      "Hay becas, que no se devuelven, y un préstamo. Para 2026/2027, la beca de base es de 1.289 euros por semestre, para todos los estudiantes con derecho. La beca de movilidad, de 1.686 euros por semestre, es para quien estudia fuera del país donde reside y paga allí un alquiler. La beca por criterios sociales va de cero a 2.500 euros por semestre, según la renta imponible de la familia. La beca familiar añade 307 euros por semestre cuando varios hijos de la misma casa estudian al mismo tiempo, pagados de una vez en el semestre de verano.",
      "Se añaden las tasas de matrícula, hasta 3.800 euros por curso, mitad en beca y mitad en préstamo, y un préstamo de 3.250 euros por semestre a tiempo completo, con garantía del Estado y un interés máximo del 1,8 %. El préstamo no es obligatorio: puede aceptar solo las becas. Una novedad: un premio de 250 euros para quien termina una formación por la que recibió la ayuda durante al menos un semestre a partir de 2026/2027. Hay que pedirlo.",
      { h: "Dos solicitudes al año, con fechas firmes" },
      "Aquí es donde se pierde más dinero. La ayuda no se renueva sola: hace falta una solicitud por semestre, presentada en MyGuichet por el propio estudiante, con o sin LuxTrust. Uno de los padres puede hacerlo con un mandato digital del estudiante. Para 2026/2027, el semestre de invierno se pedía del 3 de agosto al 30 de noviembre de 2026, y el de verano se pide del 1 de febrero al 31 de mayo de 2027. Del 1 de junio al 31 de julio de 2027 se pueden añadir tasas de matrícula. Una solicitud fuera de plazo se rechaza, sin otra oportunidad.",
      "La solución es sencilla: preséntela a tiempo, aunque falte un documento. El expediente puede completarse en los tres meses siguientes a la notificación recibida en MyGuichet. Cuidado con las costumbres: el calendario cambió, y el plazo del semestre de verano ya no es el de los años anteriores.",
      { h: "Residentes e hijos de trabajadores fronterizos" },
      "El estudiante que vive en Luxemburgo con su familia es el caso sencillo. Quien solo está aquí para estudiar es tratado como no residente. Para el hijo de un trabajador fronterizo, la regla más común es esta: el padre o la madre debe trabajar en Luxemburgo, seguir manteniendo al estudiante, y haber trabajado aquí al menos cinco años en total en los diez años anteriores a la solicitud. Hay otros caminos, basados en un trabajo más largo o en la escuela y la estancia del estudiante en el país.",
      "Los no residentes deben también pedir la ayuda del país donde viven y añadir la respuesta oficial, positiva o negativa. Una negativa por retraso o por expediente incompleto en ese país no basta. Son, pues, dos calendarios.",
      "Dos límites, para acabar. Si los ingresos del propio estudiante pasan de media del 80 % del salario mínimo no cualificado durante el semestre, la ayuda solo se da como préstamo. Y desde 2026/2027, los doctorados y las especialidades médicas de tercer ciclo ya no dan derecho. En la Universidad de Luxemburgo, las tasas son iguales para los estudiantes extranjeros y varían según la formación."],
    aRetenir: ["Una solicitud por semestre, en MyGuichet, hecha por el propio estudiante.", "Fuera de plazo se rechaza: presentar a tiempo y completar después.", "Hijo de trabajador fronterizo: cinco años de trabajo del padre o la madre en los últimos diez, y una solicitud en el país de residencia."],
    faq: [
      ["Un étudiant étranger peut-il travailler pendant ses études ?", "¿Un estudiante extranjero puede trabajar mientras estudia?", "Con un permiso de residencia de estudiante, sí: 15 horas por semana de media en un mes. En las vacaciones escolares este límite no se aplica. Si es ciudadano de la Unión, no necesita ese permiso."],
      ["Mon stage doit-il être payé ?", "¿Tienen que pagarme las prácticas?", "Unas prácticas pedidas por la escuela se pagan a partir de cuatro semanas: al menos el 30 % del salario mínimo, unos 831 euros brutos al mes. Unas prácticas voluntarias se pagan el 40 % de cuatro a doce semanas, y después el 75 %: unos 1.108 y 2.078 euros. Siempre hace falta un acuerdo escrito."],
      ["Mon bac étranger est-il valable au Luxembourg ?", "¿Vale mi bachillerato en Luxemburgo?", "Pide una equivalencia al Ministerio de Educación. Cuesta 75 o 125 euros según el título y no es automática. En general hacen falta doce años de escuela aprobados. Las condiciones cambian con el país: mire la lista en Guichet antes de pagar."],
      ["Comment faire un apprentissage au Luxembourg ?", "¿Cómo hacer una formación de aprendiz en Luxemburgo?", "Inscríbase primero en la orientación profesional de la ADEM, aunque ya tenga empresa. Hay que tener 15 años, y el contrato se firma entre el 16 de julio y el 1 de noviembre. Un adulto también puede: la solicitud se presenta entre el 2 de mayo y el 15 de septiembre."],
      ["Quel est le salaire d'un job d'été ?", "¿Cuánto se gana en un trabajo de verano?", "Al menos el 80 % del salario mínimo previsto para la edad. El contrato es para personas de 15 a 27 años, en las vacaciones escolares, como máximo 2 meses o 346 horas al año. Tiene que ser escrito y firmado como muy tarde el primer día."],
      ["Combien touche un étudiant avec l'aide de l'État luxembourgeois ?", "¿Cuánto recibe un estudiante del Estado luxemburgués?", "Para 2026/2027, la beca de base es de 1.289 euros por semestre. Según la situación se añaden una beca de movilidad de 1.686 euros, una beca social de hasta 2.500 euros y una beca familiar de 307 euros, siempre por semestre. Hay además un préstamo de 3.250 euros por semestre, que no está obligado a aceptar."]]
  },
  couple: {
    fichier: "matrimonio-y-pareja-registrada", titre: "Matrimonio y pareja registrada (PACS)", seo: "Casarse o registrarse como pareja en Luxemburgo: documentos e impuestos", theme: "Familia",
    resume: "Dos estatutos, dos calendarios: el matrimonio da la clase 2 desde el primer año, la pareja registrada solo después de un año civil completo.",
    corps: [
      "En Luxemburgo, una pareja puede oficializar su situación de dos formas: el matrimonio civil o la declaración de pareja (partenariat), que todo el mundo llama PACS. Las dos se hacen en el municipio y están abiertas sea cual sea el sexo y la nacionalidad. La diferencia que más sorprende es el calendario del impuesto, muy favorable a los casados y más lento para las parejas registradas.",
      { h: "Casarse: presentar el expediente pronto" },
      "El matrimonio se prepara en el registro civil del municipio donde vive uno de los dos. El expediente se presenta como muy tarde un mes antes de la fecha deseada, y se aconseja ir dos a tres meses antes. Después, el municipio publica un aviso durante diez días, y la boda debe celebrarse en los doce meses siguientes.",
      "Lo que tarda son los documentos del extranjero. Hace falta un certificado de nacimiento completo de menos de seis meses y una prueba de que está soltero, que para un extranjero es un certificado de capacidad matrimonial. Cualquier documento que no esté en francés, alemán o inglés tiene que traducirlo un traductor jurado. La lista exacta cambia con la nacionalidad y el municipio: pídala antes de encargar nada.",
      { h: "La pareja registrada: sencilla, si viven juntos" },
      "La declaración se hace entre los dos, en persona, en el municipio de su domicilio común. Cada uno debe residir legalmente en Luxemburgo y no estar ya casado ni en otra pareja registrada. El funcionario da un certificado a cada uno y envía la declaración al registro civil central en tres días. Esa inscripción es la que hace válida la pareja ante los demás. Un acuerdo sobre los bienes puede hacerse entonces o más tarde, y no es obligatorio. La declaración da derecho a un día de permiso especial.",
      "Una unión hecha en el extranjero no hay que volver a hacerla. Si viven juntos legalmente en Luxemburgo, pueden pedir la inscripción en el registro civil (répertoire civil), que lleva el Parquet général. No es obligatorio, pero sin ella no pueden usar los efectos sociales y del derecho del trabajo. Para el impuesto no se exige: basta un documento de la autoridad extranjera que pruebe que la unión existió todo el año. Los documentos de otro país de la Unión se aceptan sin apostilla; los de otros países necesitan apostilla o legalización. Un matrimonio celebrado en el extranjero se prueba con el certificado de matrimonio, que el municipio pide ya en la declaración de llegada.",
      { h: "El impuesto: inmediato para los casados, más tarde para las parejas" },
      "Los casados residentes tributan juntos en la clase 2 desde el año de la boda: quien se casa en diciembre está en la clase 2 todo el año. También pueden elegir juntos una tributación individual, lo que solo interesa en casos particulares y merece un cálculo antes.",
      "Para las parejas registradas nada es automático. La tributación conjunta solo se da si la piden los dos, con dos condiciones: la pareja existió del 1 de enero al 31 de diciembre del año en cuestión, y vivieron en la misma casa todo ese año. El año de la declaración queda por eso siempre fuera, igual que el año en que termina. Quien se registra en febrero de 2026 solo puede pedir la clase 2 para 2027, en la declaración presentada en 2028, firmada por los dos.",
      "Otros dos efectos. La pareja que queda puede pedir una pensión de viudedad como un cónyuge. En las herencias, en cambio, las parejas registradas solo se tratan como casadas si la declaración está inscrita desde hace al menos tres años el día del fallecimiento. Una conversación con el notario sigue siendo útil."],
    aRetenir: ["Casados: clase 2 desde el año de la boda, sea cual sea la fecha.", "Parejas registradas: tributación conjunta si se pide, después de un año civil completo de pareja y de casa común.", "Una unión extranjera se inscribe en el registro civil para tener efectos sociales; para el impuesto basta un certificado extranjero."],
    faq: [
      ["Comment se marier au Luxembourg ?", "¿Cómo casarse en Luxemburgo?", "En el municipio donde vive uno de los dos. Presente el expediente al menos un mes antes, y vaya dos a tres meses antes: los papeles del extranjero tardan. Hacen falta un certificado de nacimiento de menos de seis meses y una prueba de que todavía no está casado."],
      ["Comment faire un PACS au Luxembourg ?", "¿Cómo registrarse como pareja de hecho en Luxemburgo?", "Vayan los dos, en persona, al municipio donde viven juntos. Hay que residir legalmente en Luxemburgo y no estar casado ni en otra pareja registrada. Cada uno recibe un certificado. La tributación conjunta solo llega después de un año civil completo."],
      ["Je me suis marié à l'étranger, comment le faire reconnaître ici ?", "Me casé en el extranjero: ¿cómo hago que se reconozca aquí?", "Vayan juntos al municipio con el certificado de matrimonio, autenticado según las reglas del país donde se casaron. Si no está en francés, alemán o inglés, hágalo traducir. Avise después a la empresa, a la CNS y a Hacienda si su situación cambia."],
      ["Comment faire venir mes parents au Luxembourg ?", "¿Cómo traer a mis padres a Luxemburgo?", "Ciudadano de la Unión: sus padres tienen derecho de residencia si están a su cargo. Ciudadano de otro país: el ministro puede autorizarlo si están a su cargo y sin apoyo familiar en su país. El expediente tiene que probar esa dependencia."],
      ["Change-t-on de nom après le mariage ?", "¿Se cambia de apellido después de la boda?", "Oficialmente no: cada uno conserva el suyo. Puede usar el del cónyuge en el día a día y pedir en el municipio que se añada « époux de » o « épouse de » a sus papeles. Para cambiar de verdad de apellido, un luxemburgués se dirige al Ministerio de Justicia; los demás, a su país de origen."]]
  },
  separation: {
    fichier: "separacion-y-divorcio", titre: "Separación y divorcio", seo: "Divorcio en Luxemburgo: las dos formas, abogado, vivienda e hijos", theme: "En caso de dificultades",
    resume: "Dos formas de divorcio, un abogado casi siempre necesario, y medidas provisionales posibles desde el principio.",
    corps: [
      "Luxemburgo tiene dos formas de divorcio. La elección depende de una sola pregunta: ¿están de acuerdo en todo?",
      { h: "De acuerdo en todo: el mutuo consentimiento" },
      "No hay condición de edad ni de duración del matrimonio. Un notario hace el inventario y el reparto de los bienes, si los hay. Después, un abogado (avocat à la Cour) o un notario escribe un acuerdo: la vivienda de cada uno, la patria potestad, dónde viven los hijos, las contribuciones y las pensiones.",
      { h: "Sin acuerdo: la ruptura irremediable" },
      "Uno de los cónyuges, o los dos, se dirige al juez de familia a través de un abogado (avocat à la Cour). Les convocan en los 15 días siguientes a la entrega de los documentos, para una audiencia fijada como muy tarde un mes y ocho días después. Los certificados extranjeros deben ser recientes y estar traducidos por un traductor jurado, y legalizados si vienen de una autoridad extranjera.",
      { h: "Mientras se espera la decisión" },
      "El tribunal puede, en cualquier momento, fijar medidas provisionales: quién se queda en la vivienda, dónde viven los hijos, qué pensión se paga. Es posible una mediación familiar, y el juez puede dar hasta un mes para que se informen.",
      "La separación de cuerpos (séparation de corps) acaba con la obligación de vivir juntos, pero no con el matrimonio. Piense también en el impuesto: un divorcio cambia la clase, pero no enseguida."],
    aRetenir: ["Acuerdo total: un acuerdo escrito por abogado o notario.", "Desacuerdo: abogado y juez de familia.", "Las medidas provisionales pueden proteger desde el principio."],
    faq: [
      ["Qui garde le logement en cas de divorce ?", "¿Quién se queda con la vivienda en caso de divorcio?", "Si está casado y tiene un hijo de menos de 12 años que vive con usted, puede pedir al juez quedarse en la vivienda. Es posible aunque pertenezca al otro, dos años como máximo, y le paga una indemnización. Durante el proceso, el juez también puede decidir quién vive dónde."],
      ["Comment divorcer au Luxembourg ?", "¿Cómo divorciarse en Luxemburgo?", "Si están de acuerdo en todo, un abogado o un notario escribe un acuerdo de divorcio por mutuo consentimiento. Si no, un abogado se dirige al juez de familia. El tribunal puede fijar medidas provisionales para la vivienda, los hijos y las pensiones."]]
  },
  deces: {
    fichier: "tras-un-fallecimiento", titre: "Después del fallecimiento de un familiar", seo: "Fallecimiento de un familiar en Luxemburgo: qué hacer, ayudas y herencia", theme: "En caso de dificultades",
    resume: "Lo que se hace los primeros días, a quién avisar después, y las ayudas que hay que pedir.",
    corps: [
      "No tiene que hacerlo todo solo: la funeraria puede declarar el fallecimiento por usted.",
      { h: "Los primeros días" },
      "El médico extiende un certificado. El fallecimiento se declara en el municipio donde ocurrió, con ese certificado y los documentos de la persona. El municipio da el certificado de defunción y las autorizaciones para el transporte y el entierro. Pida varios ejemplares: casi todos los organismos quieren uno.",
      "Un trabajador tiene derecho a días especiales: 3 días por un cónyuge, una pareja registrada, un padre, una madre, un suegro o un hijo, 5 días por un hijo menor, 1 día por un abuelo, un nieto, un hermano o una hermana.",
      { h: "A quién avisar" },
      "La caja de enfermedad, la caja de pensiones, la empresa, el banco, los seguros, la escuela de los hijos, y el consulado si la persona era extranjera. Para el banco y para un coche a su nombre, un notario tiene que hacer un documento que prueba quiénes son los herederos (acte de notoriété).",
      { h: "Lo que hay que pedir" },
      "La ayuda para el entierro (indemnité funéraire) es de 1.289,91 euros al índice actual, hasta el importe de los gastos pagados. Envíe las facturas pagadas a la caja de enfermedad de la persona, con un extracto del certificado de defunción. La pensión de viudedad del cónyuge o de la pareja registrada no es automática: se pide a la caja nacional de pensiones, con condiciones.",
      { h: "La herencia" },
      "La declaración de sucesión se presenta en la Administration de l'enregistrement en los 6 meses siguientes a un fallecimiento en Luxemburgo. Son 8 meses si ocurrió en otro país de Europa, y más si fue más lejos. En el impuesto, un viudo o una viuda conserva la clase 2 durante tres años, y pasa después a la clase 1a."],
    aRetenir: ["Declararlo en el municipio donde ocurrió, con el certificado del médico.", "Pensión de viudedad y ayuda para el entierro: hay que pedirlas.", "Declaración de sucesión: 6 meses para un fallecimiento en Luxemburgo."],
    faq: [
      ["Un proche est décédé, que faut-il faire ?", "Ha fallecido un familiar: ¿qué hay que hacer?", "Declárelo en el municipio donde ocurrió, con el certificado del médico. La funeraria puede hacerlo por usted. Pida varios ejemplares del certificado de defunción, y avise después a la caja de enfermedad, a la caja de pensiones, a la empresa y al banco."],
      ["Combien de jours de congé pour un décès ?", "¿Cuántos días de permiso hay por un fallecimiento?", "Tres días por un cónyuge, una pareja registrada, un padre, una madre, un suegro o un hijo. Cinco días por un hijo menor. Un día por un abuelo, un nieto, un hermano o una hermana. Estos días no se quitan de sus vacaciones."],
      ["Qui aide à payer un enterrement ?", "¿Quién ayuda a pagar un entierro?", "La caja de enfermedad de la persona paga hasta 1.289,91 euros a quien pagó. Envíele las facturas pagadas y un extracto del certificado de defunción. El importe cubre el ataúd, el transporte, la tumba, la incineración y las tasas del municipio. Pida dos presupuestos y los precios de su municipio."],
      ["Mes enfants paieront-ils un impôt sur mon héritage ?", "¿Mis hijos pagarán impuestos por mi herencia?", "No, por la parte que la ley les da: el tipo es del 0 %. Si un testamento da a uno más que su parte, paga el 2,5 o el 5 % sobre lo que recibe de más. Aunque no haya impuesto, hay que presentar una declaración, en 6 meses si el fallecimiento es en Luxemburgo."],
      ["Comment faire un testament ?", "¿Cómo hacer un testamento?", "Lo más sencillo: escríbalo entero a mano, con fecha y firma. Hecho en el ordenador no vale nada. Para que se encuentre, inscríbalo en el registro de últimas voluntades: 10 € en línea, 20 € en papel. También puede hacerlo ante un notario."]]
  },
  handicap: {
    fichier: "discapacidad-y-dependencia", titre: "Discapacidad y dependencia", seo: "Discapacidad en Luxemburgo: tarjetas, aparcamiento, dependencia", theme: "Salud",
    resume: "Tarjetas de invalidez, aparcamiento, transporte a petición, seguro de dependencia: qué existe y dónde pedirlo.",
    corps: [
      "Cada ayuda tiene su solicitud, y ninguna llega sola. Dos están abiertas a los trabajadores fronterizos.",
      { h: "La tarjeta de invalidez o de prioridad" },
      "Es gratuita, para quien tiene una incapacidad de al menos el 30 % y vive o trabaja de forma regular en Luxemburgo. La tarjeta A va del 30 al 49 % de invalidez física, la tarjeta B empieza en el 50 %. La tarjeta C es para quien no puede desplazarse sin otra persona, y da los mismos derechos a esa persona. La tarjeta de prioridad garantiza un asiento y prioridad en las colas.",
      "El formulario se envía en dos ejemplares al ministère des Affaires intérieures, con dos fotografías y un documento de identidad. Un trabajador fronterizo añade un certificado de trabajo. No hace falta certificado médico: el control médico le contacta después. Con una tarjeta B o C, no paga el impuesto del coche, si lo pide.",
      { h: "Aparcar y desplazarse" },
      "La tarjeta azul de aparcamiento da acceso a las plazas reservadas, en Luxemburgo y en toda la Unión. Se pide al Ministerio de Movilidad, con un certificado médico de menos de tres meses. Hay que vivir en el país, y la discapacidad debe en principio durar más de seis meses.",
      "Adapto es un transporte gratuito con reserva, a partir de los 12 años, para quien vive en el país y no puede, de forma definitiva, usar el transporte público. Una incapacidad pasajera, como una pierna rota, no da derecho.",
      { h: "El seguro de dependencia" },
      "El seguro de dependencia (assurance dépendance) paga la ayuda de otra persona para lavarse, ir al baño, comer, vestirse o moverse. Hay que necesitar al menos tres horas y media de ayuda por semana, durante más de seis meses. La edad y los ingresos no cuentan. La ayuda viene de un profesional, pagado directamente por la CNS, o de un familiar, y en ese caso se paga una cantidad al mes.",
      "También puede pagar material y la adaptación de la vivienda, hasta 35.000 euros. No compre nada antes del acuerdo: después no hay reembolso.",
      "Envíe el formulario a la CNS, con el informe de su médico, gratuito para usted. Un evaluador fija después una visita. Si se la niegan, tiene 40 días para oponerse, por carta certificada.",
      "Un trabajador fronterizo asegurado en Luxemburgo puede recibir la cantidad mensual. Los cuidados y el material se piden a la caja de enfermedad del país donde vive."],
    aRetenir: ["Tarjeta de invalidez: gratuita, también para trabajadores fronterizos.", "Seguro de dependencia: a partir de tres horas y media de ayuda por semana, sin condición de edad ni de ingresos.", "Espere el acuerdo antes de comprar material o hacer obras."],
    faq: [
      ["Mon parent âgé ne peut plus vivre seul, quelles solutions ?", "Mi padre o mi madre ya no puede vivir solo: ¿qué soluciones hay?", "Primero, ayuda en casa: el seguro de dependencia puede pagar cuidados y horas de ayuda. Si hace falta un centro, hay residencias y viviendas con servicios, donde se conserva la propia casa. Pida varios precios e inscríbase en varias listas. Si la pensión no alcanza, el Estado puede pagar una parte."],
      ["La maison de retraite est trop chère, existe-t-il une aide ?", "La residencia de mayores es demasiado cara: ¿hay alguna ayuda?", "Sí, el complemento para personas mayores, que paga el fondo nacional de solidaridad (FNS). Ayuda a pagar una residencia o una vivienda con servicios, si están autorizadas, cuando los ingresos no alcanzan. El importe depende del precio de la habitación y de los recursos de la persona y del cónyuge. Pídalo en cuanto tenga plaza."],
      ["Comment obtenir une carte d'invalidité ?", "¿Cómo conseguir una tarjeta de invalidez?", "Es gratuita, a partir del 30 % de incapacidad, para quien vive o trabaja en Luxemburgo. Envíe el formulario en dos ejemplares al ministère des Affaires intérieures, con dos fotografías y un documento de identidad. No hace falta certificado médico."],
      ["Comment demander l'assurance dépendance ?", "¿Cómo pedir el seguro de dependencia?", "Envíe el formulario a la CNS, con el informe de su médico, gratuito para usted. Hay que necesitar al menos tres horas y media de ayuda por semana, durante más de seis meses. Un evaluador fija después una visita."]]
  },
  langues: {
    fichier: "aprender-los-idiomas", titre: "Los idiomas y la integración", seo: "Idiomas en Luxemburgo: cuáles hacen falta y dónde dar clases", theme: "Instalarse",
    resume: "Tres idiomas administrativos, mucho inglés en el trabajo, y cursos públicos para adultos.",
    corps: [
      "El país funciona con tres idiomas administrativos. El francés domina en los servicios públicos y en las tiendas, el alemán en la prensa y en la escuela primaria, el luxemburgués en la vida social y en las asociaciones. El inglés se ha impuesto en las finanzas y en las instituciones europeas, hasta el punto de poder trabajar allí mucho tiempo sin hablar los otros tres.",
      "Hay sin embargo un límite claro: el luxemburgués es imprescindible para la nacionalidad y para muchos empleos públicos o de cara al público. Si está en sus planes, empiece pronto: alcanzar el nivel lleva tiempo.",
      "El instituto nacional de idiomas, INLL, da cursos para adultos en diez idiomas, entre ellos luxemburgués, francés, alemán e inglés. Organiza también el examen de luxemburgués que se pide para la nacionalidad: nivel B1 en comprensión oral, A2 en expresión oral. Los municipios y el servicio de formación de adultos también dan cursos, a veces más cerca de casa."],
    aRetenir: ["Tres idiomas administrativos, y el inglés en el trabajo.", "La nacionalidad depende del luxemburgués.", "Cursos para adultos en el INLL y en los municipios."],
    faq: [
      ["Peut-on trouver un travail sans parler français ?", "¿Puedo encontrar trabajo sin hablar francés?", "Sí, en ciertas profesiones. El inglés está muy presente en las empresas internacionales. Aun así, muchos puestos piden francés o alemán, y la función pública a menudo los tres idiomas del país."],
      ["Comment apprendre le luxembourgeois gratuitement en ligne ?", "¿Cómo aprender luxemburgués gratis por internet?", "Use LLO.LU, el sitio del Estado, en el ordenador o en el móvil. Es gratuito y funciona en francés, alemán, inglés o luxemburgués. Una prueba facultativa le dice en qué nivel empezar."],
      ["Un adulte qui lit ou écrit mal peut-il prendre des cours gratuits ?", "¿Un adulto que lee o escribe mal puede tener clases gratuitas?", "Sí, el Estado da clases gratuitas para leer, escribir, calcular y usar un ordenador. Las hay en francés, alemán, portugués o luxemburgués, de 2 a 6 horas por semana. Puede empezar a mitad de curso. Llame al 80 02 99 99: es gratuito y anónimo."],
      ["Puis-je apprendre le luxembourgeois pendant mes heures de travail ?", "¿Puedo aprender luxemburgués en horario de trabajo?", "Sí, con el permiso lingüístico (congé linguistique): hasta 200 horas pagadas, en dos partes de 80 a 120 horas, después de 6 meses en la misma empresa. Envíe la solicitud al Ministerio de Trabajo antes de que empiece el curso."],
      ["Comment rencontrer du monde au Luxembourg ?", "¿Cómo conocer gente en Luxemburgo?", "Los cursos de idiomas de su municipio son un buen comienzo: conoce a gente del barrio. Una asociación, un club deportivo o el voluntariado tienen el mismo efecto. Algunas frases en luxemburgués ayudan: es el idioma de las asociaciones."]]
  },
  vote: {
    fichier: "votar", titre: "Votar y participar", seo: "Votar en Luxemburgo siendo extranjero: inscripción y plazos", theme: "Instalarse",
    resume: "Cualquier residente extranjero puede votar en las elecciones municipales, sin tiempo mínimo de residencia. Una vez inscrito, el voto es obligatorio.",
    corps: [
      "Casi la mitad de los habitantes del país no tiene la nacionalidad luxemburguesa, y muchos no saben que pueden votar. El derecho existe, y es amplio en las elecciones municipales. Pero hay que inscribirse, y la inscripción es un compromiso.",
      { h: "Municipales: abiertas a todos los residentes" },
      "Las elecciones municipales (communales) eligen el consejo de su municipio, que decide sobre las escuelas, las guarderías, el urbanismo y las tasas locales. Desde una reforma de 2022, cualquier residente extranjero puede votar, de la Unión o de fuera de ella, sin tiempo mínimo de residencia. La antigua condición de cinco años desapareció. Basta con tener dieciocho años el día del voto, vivir en Luxemburgo y, si viene de fuera de la Unión, tener un permiso de residencia válido.",
      "La inscripción no es automática para un extranjero: se pide en el municipio o en MyGuichet, como muy tarde el día 55 antes del voto, casi dos meses antes. Aquí es donde más gente pierde el derecho: el interés nace durante la campaña, cuando las listas ya están cerradas.",
      { h: "Una vez inscrito, votar es una obligación" },
      "El voto es obligatorio para todos los inscritos, sea cual sea la nacionalidad. La inscripción vale para las elecciones siguientes, mientras no pida salir. Están dispensados los electores de más de 75 años y quien, en el momento de la elección, vive en otro municipio.",
      "No ir a votar sin justificación puede costar una multa, de 100 a 250 euros la primera vez, y de 500 a 1.000 euros si se repite en cinco años. Si no puede votar, avise por escrito al fiscal del Estado, con pruebas. Si sabe que va a estar fuera, pida en el municipio el voto por correo, como mucho doce semanas y como mínimo 25 días antes, o 40 días si los papeles tienen que ir al extranjero: no se puede votar por poder.",
      { h: "Europeas y legislativas" },
      "En las elecciones europeas, los ciudadanos de otro país de la Unión que viven en Luxemburgo pueden votar a los seis diputados elegidos aquí. También hay que inscribirse, con el mismo plazo, y solo la primera vez. Quien elige votar aquí no puede votar también en su país de origen en la misma elección. Los ciudadanos de países de fuera de la Unión no tienen este derecho.",
      "Las elecciones legislativas, para la Cámara de Diputados, son solo para quien tiene la nacionalidad luxemburguesa y dieciocho años. Es una de las razones prácticas para pedir la nacionalidad, que del lado luxemburgués se puede acumular con la de origen.",
      { h: "Las próximas fechas" },
      "Las próximas legislativas se esperan en 2028, cinco años después de las de octubre de 2023. Las próximas municipales son en 2029, seis años después de las de junio de 2023, y las europeas también en 2029, cinco años después de las de junio de 2024. Las fechas exactas están en el sitio oficial de las elecciones."],
    aRetenir: ["Municipales: cualquier residente extranjero puede votar, sin tiempo mínimo de residencia.", "Inscribirse como muy tarde 55 días antes del voto.", "Una vez inscrito, el voto es obligatorio, bajo pena de multa."],
    faq: [
      ["Je suis étranger, est-ce que je peux voter au Luxembourg ?", "Soy extranjero: ¿puedo votar en Luxemburgo?", "En las municipales, sí, sea cual sea la nacionalidad y sin tiempo mínimo de residencia. En las europeas, sí, si es ciudadano de otro país de la Unión. Las legislativas son solo para los luxemburgueses."],
      ["Jusqu'à quand peut-on s'inscrire sur les listes électorales ?", "¿Hasta cuándo puedo inscribirme para votar?", "Como muy tarde 55 días antes del voto, para las municipales y para las europeas. Se pide en el municipio o en línea. La inscripción vale después para las elecciones siguientes."],
      ["Le vote est-il vraiment obligatoire pour un étranger inscrit ?", "¿El voto es de verdad obligatorio para un extranjero inscrito?", "Sí, sea cual sea la nacionalidad. No ir sin justificación puede costar de 100 a 250 euros, y de 500 a 1.000 euros si se repite en cinco años. Quien tiene más de 75 años está dispensado."]]
  },
  reclamation: {
    fichier: "reclamar", titre: "Reclamar una factura o un servicio", seo: "Reclamar en Luxemburgo: discutir una factura, mediación gratuita", theme: "En caso de dificultades",
    resume: "Escriba primero a la empresa. La mediación, gratuita, viene después, y el organismo depende del sector.",
    corps: [
      "Se trate de una factura de teléfono, de energía o de un servicio financiero, funciona siempre de la misma manera, y empieza por escrito.",
      { h: "Escribir primero, siempre" },
      "Todos los organismos de mediación piden que contacte antes con la empresa. El regulador (ILR) y la autoridad de los seguros (Commissariat aux assurances) exigen una reclamación escrita, sin respuesta o con una respuesta que no satisface. Para el primero, un correo electrónico cuenta como escrito. Una llamada no deja prueba: escriba incluso después de una llamada.",
      { h: "A quién acudir después" },
      "Para telecomunicaciones, electricidad, gas y correo, la mediación es del ILR y es gratuita. Aconseja dar unas dos semanas a la empresa para responder.",
      "Para un seguro, el Commissariat aux assurances tiene un procedimiento gratuito si la aseguradora no ha dado una respuesta satisfactoria en 90 días. La solicitud se hace en el año siguiente a la reclamación. Para un banco, el organismo es la CSSF.",
      "Para los demás conflictos de consumo, es el servicio nacional del mediador del consumo (Médiateur de la consommation), también gratuito. Adjunte siempre la reclamación y la respuesta de la empresa, si la hay."],
    aRetenir: ["Una llamada no vale como reclamación escrita.", "Telecomunicaciones, electricidad, gas y correo: la mediación del ILR es gratuita.", "Seguros: el Commissariat aux assurances, después de 90 días sin respuesta satisfactoria.", "Para los demás conflictos, el Médiateur de la consommation."],
    faq: [
      ["Je ne suis pas d'accord avec une décision de l'administration, que faire ?", "No estoy de acuerdo con una decisión de la administración: ¿qué hago?", "Escriba al servicio que decidió, con sus razones y pruebas: es gratuito y sin abogado. Hágalo pronto, en tres meses, para conservar el derecho de ir al tribunal administrativo. El Ombudsman también ayuda gratis, pero acudir a él no detiene ese plazo. Para los impuestos y algunas autorizaciones el plazo es otro: lea el final de la carta."],
      ["Vers qui se tourner en cas de litige avec un professionnel ?", "¿A quién acudir en un conflicto con una empresa?", "Telecomunicaciones, electricidad, gas y correo: el ILR. Un seguro: el Commissariat aux assurances. Otros conflictos de consumo: el Médiateur de la consommation. Es gratuito. Escriba primero a la empresa y guarde una copia."]]
  },
  assurance_habitation: {
    fichier: "seguro-de-hogar", titre: "Seguro de hogar", seo: "Seguro de hogar en Luxemburgo: cuándo contratarlo y qué comparar", theme: "Vivienda",
    resume: "Se pide antes de entregar las llaves, y se compara por las garantías más que por el precio.",
    corps: [
      "El certificado de seguro se pide antes de entregar las llaves, tanto por un propietario como por un banco cuando se compra. Forma parte de los papeles de la firma, igual que la fianza.",
      { h: "Lo que cubre un contrato" },
      "La base habitual junta incendio, daños por agua, robo, cristales rotos y responsabilidad civil, que cubre los daños causados a otros, también por los hijos. Las diferencias están sobre todo en los límites pagados, las franquicias y las exclusiones.",
      { h: "Los cuatro puntos que comparar" },
      "Mire primero la franquicia, la parte que queda por su cuenta en cada caso. Después, si los bienes se pagan a valor de nuevo o con descuento por el uso. Compruebe el límite para los objetos de valor, a menudo bastante más bajo. Por último, las exclusiones cuando la vivienda queda vacía mucho tiempo.",
      { h: "Los documentos que pedir antes de firmar" },
      "Tres documentos describen el contrato, y el presupuesto no es uno de ellos. El primero es el documento de información normalizado, dos páginas con el mismo formato en toda la Unión. Las condiciones generales describen las garantías, las franquicias y las exclusiones para todos. Las condiciones particulares dicen lo que le toca a usted, y mandan en caso de diferencia. Pida los tres y lea primero las exclusiones.",
      { h: "Si compra" },
      "El banco va a exigir también un seguro de vida ligado a la hipoteca (assurance solde restant dû), que paga el préstamo en caso de fallecimiento. No está obligado a contratarlo en el banco que presta: comparar varias aseguradoras ahorra a menudo varios miles de euros.",
      { h: "Terminar el contrato" },
      "La ley permite terminar el contrato cada año, con treinta días de aviso antes de la fecha de pago. Envíe una carta certificada, o entréguela contra recibo."],
    aRetenir: ["El certificado se pide antes de entregar las llaves.", "Comparar franquicias, valor de nuevo, límites y exclusiones.", "Pedir las condiciones generales, y no solo el presupuesto."],
    faq: [
      ["Faut-il une assurance pour louer un logement ?", "¿Hace falta un seguro para alquilar una vivienda?", "En la práctica, sí: el propietario pide el certificado antes de dar las llaves. Cubre incendio, agua, robo y daños causados a otros. Compare lo que queda por su cuenta y lo que está excluido, y no solo el precio."],
      ["On m'a volé mon vélo ou mon téléphone, que faire ?", "Me han robado la bicicleta o el móvil: ¿qué hago?", "Presente una denuncia pronto, en MyGuichet o en una comisaría. En línea es posible si no conoce al ladrón y no hubo violencia ni heridos. Adjunte una foto o la factura. Para el seguro, espere la copia del atestado que envía el Parquet: es el único papel que acepta."]]
  },
  assurance_auto: {
    fichier: "seguro-del-coche", titre: "Seguro del coche", seo: "Seguro del coche en Luxemburgo: bonus, accidente, velocidad", theme: "Transporte",
    resume: "Obligatorio antes de conducir, y el historial de su antigua aseguradora vale dinero.",
    corps: [
      "El seguro de responsabilidad civil es obligatorio para cualquier vehículo matriculado, y el certificado se pide al matricular. Se contrata por tanto antes, y no después.",
      { h: "El historial de siniestros es un derecho" },
      "Lo que más pesa en el precio es su historial. El documento se llama relevé d'information en Francia, attestation de sinistralité en Bélgica y certificat bonus-malus en Luxemburgo: es lo mismo. Desde la directiva europea de 2021, su aseguradora tiene que dárselo en quince días, y cubre al menos los últimos cinco años. Una aseguradora de otro país de la Unión tiene que aceptarlo como un documento nacional.",
      "Pídalo antes de terminar el contrato. Un contrato luxemburgués se termina cada año, por carta certificada o contra recibo, treinta días antes de la fecha de pago.",
      { h: "Si nunca ha tenido un contrato a su nombre" },
      "Es el caso de quien conducía el coche de un familiar sin estar inscrito en el contrato. El historial es del titular y solo nombra a los conductores inscritos: el de su familiar no habla de usted.",
      "Empieza entonces en el grado neutro de la escala luxemburguesa, que va de -3 a 22 y en la que el grado 11 es el precio de base. No bloquea nada: solo cuenta para el precio. Puede pedir a la aseguradora del familiar una declaración escrita de que conducía sin siniestros, que una aseguradora luxemburguesa es libre de aceptar o no, y hacerse inscribir como conductor en un contrato.",
      { h: "Lo que distingue los contratos" },
      "Además de la responsabilidad civil obligatoria, el seguro a todo riesgo (tous risques) cubre también los daños de su propio coche. Compare la franquicia, la asistencia desde casa o solo a partir de cierta distancia, el coche de sustitución y los cristales. Esto está en las condiciones generales, y no en el presupuesto."],
    aRetenir: ["Seguro obligatorio antes de matricular.", "El historial tienen que dárselo en quince días: es un derecho.", "Sin contrato a su nombre, empieza en el grado neutro, y nada queda bloqueado.", "Comparar la franquicia y la asistencia, y no solo el precio."],
    faq: [
      ["J'ai eu un accident de voiture, que faire ?", "He tenido un accidente de coche: ¿qué hago?", "Póngase un chaleco, encienda los cuatro intermitentes y coloque el triángulo. Si hay un herido, llame al 112, sin moverlo. Si no, haga fotos, despeje la carretera y rellene el parte amistoso (constat amiable) con el otro conductor; si se niega, llame a la policía al 113. Avise pronto a la aseguradora. Si dañó el coche o los bienes de alguien, tiene que declararlo a la policía. Accidente de camino al trabajo: avise también a la empresa."],
      ["Les pneus d'hiver sont-ils obligatoires ?", "¿Son obligatorios los neumáticos de invierno?", "Sí, cuando hay nieve o hielo, sin fecha fija, también para un coche extranjero. Los neumáticos para todas las estaciones con la marca M+S sirven. Hacen falta cuatro. Si no, la multa es de 74 euros."],
      ["Quelles sont les limites de vitesse ?", "¿Cuáles son los límites de velocidad?", "130 km/h en la autopista, 110 con lluvia, 90 fuera de las poblaciones, 50 dentro, 30 en las zonas 30 y en las calles para bicicletas, 20 en las zonas compartidas. Una señal puede decir otra cosa."],
      ["Combien d'alcool peut-on boire avant de conduire ?", "¿Cuánto alcohol se puede beber antes de conducir?", "El límite es de 0,5 gramos por litro de sangre, y de 0,2 para un conductor nuevo en periodo de prácticas. Por encima: 145 euros y 2 puntos como mínimo. A partir de 1,2 gramos: tribunal, 6 puntos y hasta tres años de cárcel. Lo más seguro es no beber."],
      ["Comment résilier mon assurance auto ou habitation ?", "¿Cómo cancelar mi seguro del coche o de la casa?", "Una vez al año, en la fecha de aniversario del contrato, con una carta certificada enviada al menos treinta días antes. Si el aviso de pago no indica la fecha límite, todavía puede hacerlo hasta sesenta días después. Para el coche, contrate el nuevo seguro antes de dejar el antiguo."]]
  },
  quitter: {
    fichier: "irse-de-luxemburgo", titre: "Irse de Luxemburgo", seo: "Irse de Luxemburgo: municipio, impuestos, jubilación y coche", theme: "Instalarse",
    resume: "La salida se declara en el municipio como muy tarde la víspera. El impuesto, el coche y la jubilación le acompañan todavía mucho tiempo.",
    corps: [
      "Irse del país cierra algunos asuntos con una firma, pero deja otros abiertos durante un año o más, sobre todo el impuesto. El orden cuenta tanto como al llegar.",
      { h: "Primero el municipio, como al llegar" },
      "Declare la salida en su municipio, como muy tarde la víspera del día en que se va, en ventanilla o en MyGuichet. Los papeles que se piden cambian de un municipio a otro. Guarde una copia: le servirá para terminar contratos y probar la fecha del fin de la residencia.",
      "Un ciudadano de fuera de la Unión que se va por más de seis meses debe también devolver el permiso de residencia, enviándolo a la Direction générale de l'immigration.",
      { h: "El impuesto del año de la salida" },
      "Si se va a mitad de año, solo ha sido residente una parte de él. El impuesto retenido en el salario se calculó como si se quedara doce meses: muchas veces es demasiado alto, y la diferencia solo vuelve si la pide, con una declaración o un ajuste anual (décompte annuel). También puede pedir que le traten como si hubiera sido residente todo el año, probando sus ingresos completos, lo que ayuda en ciertos casos y en otros no.",
      "El plazo es el 31 de diciembre del año siguiente. Después de esa fecha, una declaración que no era obligatoria ya no cuenta, y el dinero se pierde. Antes de irse, dé la nueva dirección a Hacienda, conserve una cuenta bancaria que pueda recibir una devolución, y guarde los certificados de salario. Si sigue recibiendo ingresos de Luxemburgo, un alquiler o un salario por ejemplo, sigue pagando aquí impuestos por ellos como no residente.",
      { h: "Seguridad social y jubilación: nada se pierde" },
      "Los años cotizados en Luxemburgo siguen siendo suyos. Llegado el momento, pide la jubilación al organismo del país donde vive, que contacta con la caja luxemburguesa. Hay que haber trabajado al menos un año en Luxemburgo para recibir una pensión luxemburguesa. Por debajo, los meses cuentan para los otros países. Guarde su número de matrícula y los últimos extractos.",
      "Las prestaciones familiares dependen de que el hijo viva en Luxemburgo o de que uno de los padres trabaje aquí. Avise enseguida a la Caisse pour l'avenir des enfants; si no, tendrá que devolver lo que cobró de más.",
      { h: "Vivienda, contratos y coche" },
      "Termine el contrato de alquiler con el preaviso previsto y haga la inspección el día en que sale de verdad. Lea los contadores de luz y gas ese día y envíe las cifras: la factura final debe llegar en seis semanas. Internet, seguros y suscripciones se terminan por escrito.",
      "La exportación de un coche matriculado en Luxemburgo tiene que declararse en cinco días laborables, con las dos partes del certificado de matriculación. Sin eso, sigue debiendo el impuesto del coche. El certificado de exportación es lo que le va a pedir el otro país. Pida también su historial a la aseguradora antes de cerrar el contrato."],
    aRetenir: ["Declarar la salida en el municipio como muy tarde la víspera, y guardar una copia.", "El impuesto del año de la salida se ajusta si se pide, hasta el 31 de diciembre del año siguiente.", "Los derechos a la jubilación se conservan y se piden más tarde desde el país de residencia."],
    faq: [
      ["Je pars vivre dans un autre pays, que faire avant de quitter le Luxembourg ?", "Vuelvo a España o me voy a otro país: ¿qué hacer antes de irme?", "Declare la salida en el municipio, como muy tarde la víspera. Termine el contrato de la vivienda, la luz, internet y los seguros. Dé la nueva dirección a Hacienda: una parte del impuesto vuelve muchas veces, si la pide. Declare la exportación del coche en cinco días laborables."],
      ["Est-ce que je récupère mes impôts si je pars du Luxembourg en cours d'année ?", "¿Recupero impuestos si me voy a mitad de año?", "Muchas veces en parte, pero solo si lo pide. El impuesto retenido se calcula como si se quedara el año entero. El ajuste se hace con una declaración o un décompte annuel, hasta el 31 de diciembre del año siguiente."],
      ["Est-ce que je perds ma retraite luxembourgeoise si je quitte le pays ?", "¿Pierdo la jubilación luxemburguesa si me voy del país?", "No, los periodos cotizados siguen siendo suyos. Pide la pensión, en su momento, al organismo del país donde vive. Hace falta al menos un año de trabajo en Luxemburgo para una pensión luxemburguesa; por debajo, los meses cuentan en los otros países."]]
  },
  papiers: {
    fichier: "documentos-de-identidad", titre: "Documento de identidad, pasaporte y papeles perdidos", seo: "Papeles perdidos en Luxemburgo: qué hacer, precios y plazos", theme: "Instalarse",
    resume: "Dónde pedir los documentos, cuánto cuestan, y qué hacer enseguida en caso de pérdida o robo.",
    corps: [
      "Luxemburgo da un documento de identidad o un pasaporte a sus nacionales. Si tiene otra nacionalidad, es el consulado o la embajada de su país quien renueva sus documentos, aunque viva aquí.",
      { h: "El documento de identidad luxemburgués" },
      "Es obligatorio a partir de los 15 años para un luxemburgués que vive en el país. Se pide en persona en el municipio, en Guichet.lu, 33 avenue de la Gare, en la ciudad de Luxemburgo, o en el autobús de Guichet. Cuente con 10 días laborables, o 3 días por el procedimiento rápido.",
      { h: "El pasaporte luxemburgués" },
      "Se pide en el municipio, cuesta 50 euros para un adulto y vale 10 años. Tarda 7 días laborables, o 3 días con urgencia, por 150 euros. Cada niño tiene su pasaporte. Algunos países exigen que queden seis meses de validez.",
      { h: "Papeles perdidos o robados" },
      "Declare la pérdida o el robo a la policía, en una comisaría o en MyGuichet. Recibe un certificado, necesario para hacer documentos nuevos. Avise también a su municipio. Con un documento luxemburgués, avise a Guichet.lu, que lo suspende: tiene 7 días laborables para encontrarlo antes de que se anule.",
      "Si la cartera tenía también las tarjetas del banco, llame primero al banco para bloquearlas."],
    aRetenir: ["Papeles perdidos: policía, después municipio, después nueva solicitud.", "Extranjero: renueve los documentos en su consulado.", "Un niño tiene su propio pasaporte."],
    faq: [
      ["J'ai perdu mon portefeuille ou mes papiers, que faire ?", "He perdido la cartera o los papeles: ¿qué hago?", "Llame primero al banco para bloquear las tarjetas. Declare después la pérdida o el robo a la policía, en la comisaría o en MyGuichet: el certificado sirve para hacer documentos nuevos. Avise también al municipio. Para un nuevo documento de identidad o pasaporte de su país, diríjase a su consulado."],
      ["Comment obtenir un extrait de casier judiciaire ?", "¿Cómo conseguir un certificado de antecedentes penales?", "Es gratuito: en MyGuichet, por correo electrónico, por correo postal o en el lugar. El boletín n.º 3 es el más común. El n.º 5 es para trabajar con niños. Si no es luxemburgués, solo muestra las condenas en Luxemburgo: pueden pedirle también el de su país."],
      ["Où faire traduire un document officiel ?", "¿Dónde traducir un documento oficial?", "A un traductor jurado: los servicios en general solo aceptan esos. El Ministerio de Justicia publica los nombres, idioma por idioma. Pida precio a varios. Antes de pagar, mire si hace falta: un documento en francés, alemán o inglés se acepta muchas veces tal cual."]]
  },
  administration: {
    fichier: "servicios-publicos", titre: "Cómo funciona la administración", seo: "La administración en Luxemburgo: lo que es rápido y lo que no", theme: "Instalarse",
    resume: "Un país pequeño, con personas a las que se puede hablar. Pero el correo y la presencia siguen siendo la regla para algunos trámites.",
    corps: [
      "La administración de Luxemburgo sorprende para bien a la mayor parte de quienes llegan. El país es pequeño, y en una visita se consigue muchas veces lo que en otro sitio llevaría varias semanas y tres formularios.",
      { h: "Lo que es rápido" },
      "Muchos documentos se dan en el momento en ventanilla: certificado de residencia, certificado de registro, copias compulsadas. Los municipios trabajan sobre todo con cita, lo que evita las colas, y responden en francés, en alemán y muchas veces en inglés. Una llamada o un correo electrónico recibe en general respuesta de una persona que conoce el expediente.",
      { h: "Lo que sigue siendo lento, o en papel" },
      "No todo está en línea. Algunos trámites solo se hacen por correo o en persona, como el registro de un permiso de conducir extranjero. Otros piden un certificado obtenido en otro sitio: sin declaración en el municipio, no hay certificado de residencia, y por tanto ni chèque-service ni inscripción en la escuela. Son estas cadenas, más que la lentitud, las que alargan la instalación. Conocer el orden de los pasos ayuda mucho.",
      { h: "Tres costumbres útiles" },
      "Pida cita en línea en cuanto sea posible, sobre todo al inicio del curso escolar. Compruebe la lista de documentos en el sitio de su municipio, porque cambia de uno a otro. Y guarde por escrito lo que le digan: una buena atención no sustituye a un documento con fecha."],
    aRetenir: ["Muchos documentos se dan en el momento en ventanilla.", "Lo que tarda es la cadena de los trámites, y no los plazos.", "Pedir cita pronto, y comprobar la lista de documentos en el municipio."],
    faq: []
  },
  luxtrust: {
    fichier: "luxtrust-y-myguichet", titre: "LuxTrust y MyGuichet", seo: "LuxTrust y MyGuichet: cómo conseguir el acceso en línea en Luxemburgo", theme: "Instalarse",
    resume: "La identidad digital que abre los servicios en línea. Mucho más barata a través de su banco.",
    corps: [
      "LuxTrust es la identidad digital más usada en Luxemburgo. Da acceso a MyGuichet.lu, donde se hace la mayor parte de los trámites, y sirve también para confirmar operaciones bancarias. No es la única llave: MyGuichet.lu acepta también el documento de identidad electrónico luxemburgués y la identificación eIDAS de otros países europeos, y algunos trámites no necesitan acceso.",
      { h: "Conseguirla al mejor precio" },
      "El camino más barato es un banco luxemburgués, que muchas veces la da gratis a sus clientes. Sin cuenta en el país, se encarga directamente y se paga. Es una razón más para abrir la cuenta pronto. El documento de identidad luxemburgués también sirve, si los certificados se activaron en el momento de pedirlo: después ya no es posible, y caducan al cabo de cinco años.",
      { h: "Lo que no se hace en línea" },
      "No cuente con hacerlo todo en línea. El registro de un permiso de conducir extranjero, por ejemplo, se hace solo por correo o en ventanilla. A cambio, el portal permite seguir el estado de una solicitud, lo que una carta no permite."],
    aRetenir: ["Abrir primero la cuenta bancaria: LuxTrust viene después y cuesta menos.", "El portal permite seguir el estado de una solicitud.", "Algunos trámites siguen en papel, como el permiso de conducir."],
    faq: []
  },
  emmenagement: {
    fichier: "instalarse-en-casa", titre: "Entrar en la vivienda y amueblarla", seo: "Entrar en una vivienda en Luxemburgo: lámparas, muebles, obras", theme: "Vivienda",
    resume: "La vivienda se entrega muchas veces sin lámparas, y hay tiendas de cuatro países al alcance del coche.",
    corps: [
      "Dos cosas sorprenden a quien entra en una vivienda aquí: lo que contiene al entregar las llaves, y las tiendas de cuatro países al alcance del coche.",
      { h: "Muchas viviendas se alquilan sin lámparas" },
      "Muchas viviendas se entregan con cables en el techo y ninguna luz montada. No es un defecto ni un olvido, es la costumbre aquí. Cuente con las lámparas y su montaje desde el primer día, y compruebe este punto en la inspección de entrada, no después.",
      { h: "Comprar a los dos lados de la frontera" },
      "Las cadenas de muebles y electrodomésticos tienen tiendas a los dos lados de la frontera, y las promociones no son al mismo tiempo. Para una compra grande, vale muchas veces la pena comparar en Bélgica, en Francia o en Alemania, contando con el coste de la entrega a este lado de la frontera."],
    aRetenir: ["Comparar los precios de los dos lados de la frontera antes de una compra grande.", "Contar con las lámparas: pocas veces están montadas al entregar las llaves."],
    faq: [
      ["Faut-il un permis pour un abri de jardin ou de petits travaux ?", "¿Hace falta un permiso para una caseta de jardín o pequeñas obras?", "Pregunte siempre al municipio antes de empezar: es él quien fija la lista de las pequeñas obras sin permiso. En enero de 2025, el Ministerio de Vivienda anunció que las casetas de menos de 12 m² dejarían de necesitar cualquier trámite, y las de 12 a 20 m² solo una declaración. No hemos podido confirmar que la regla se aplique ya en todas partes."]]
  },
  animaux: {
    fichier: "perros-y-otros-animales", titre: "Perros y otros animales", seo: "Tener perro en Luxemburgo: registro, tasa, correa y viajes", theme: "Familia",
    resume: "Un perro se declara en el municipio, con chip, certificado del veterinario y seguro. Después viene una tasa anual, que fija cada municipio.",
    corps: [
      "En Luxemburgo, todos los perros tienen que estar identificados, declarados y asegurados, y pagan una tasa anual. No es complicado, pero los papeles se juntan en un orden preciso.",
      { h: "Tres pasos, en este orden" },
      "Primero, el veterinario. El perro tiene que llevar un chip, puesto por un veterinario autorizado como máximo cuatro meses después del nacimiento. El veterinario da un certificado con la raza, el sexo, el color, el número del chip y la vacuna contra la rabia en vigor.",
      "Después, el seguro. Necesita una prueba de que un contrato de responsabilidad civil cubre los daños causados por el perro, con una aseguradora autorizada en Luxemburgo. Muchos contratos familiares lo incluyen, pero no todos: pida un certificado que mencione el perro.",
      "Por último, la declaración en el municipio, con los dos certificados. La ley da cuatro meses desde el nacimiento. El municipio da un recibo, que debe guardar. Si llega del extranjero con un perro, tiene un mes para declararlo: lo más sencillo es hacerlo con su propia declaración de llegada.",
      { h: "La tasa y los cambios" },
      "Todos los municipios cobran una tasa anual. La ley fija un mínimo de diez euros, y cada municipio decide el importe real. Los perros de asistencia y de salvamento no pagan. Si el perro muere o se pierde durante el año, no se devuelve nada.",
      "Si cambia de municipio, tiene un mes para declarar el perro en el nuevo, con el recibo del antiguo. La tasa solo se paga allí a partir del 1 de enero siguiente, si prueba que la pagó en el anterior. El mismo plazo de un mes vale para quien se queda con un perro ya declarado.",
      { h: "Correa y perros con reglas especiales" },
      "Dentro de las poblaciones, el perro va con correa, y también en el transporte público, en las zonas comunes de los edificios, en los aparcamientos, en las gasolineras, en los campos de deporte y en los carriles bici. Fuera de ellas, tiene que estar bajo control.",
      "Cuatro razas se consideran potencialmente peligrosas: Staffordshire bull terrier, Mastiff, American Staffordshire terrier y Tosa, y los perros parecidos. Hace falta una autorización del ministro de Agricultura antes de tener el perro, una formación, un curso con examen cuyo diploma vale tres años, y una segunda declaración en los dieciocho meses siguientes al nacimiento. Infórmese antes de comprar o traer un perro de estos.",
      { h: "Viajar con el animal" },
      "Para pasar una frontera de la Unión con un perro, un gato o un hurón, hacen falta un pasaporte europeo para animales, un chip y la vacuna contra la rabia en vigor. El chip tiene que ponerse antes de la vacuna. La primera vacuna solo es posible a partir de las doce semanas, y después hay que esperar al menos veintiún días. Un refuerzo con retraso cuenta como primera vacuna, y el plazo vuelve a empezar. Para fuera de la Unión, infórmese varios meses antes."],
    aRetenir: ["Chip, certificado del veterinario, seguro, y después declaración en el municipio.", "Tasa anual que fija el municipio, como mínimo diez euros, sin devolución.", "Dentro de las poblaciones, la correa es la regla."],
    faq: [
      ["Comment déclarer son chien au Luxembourg ?", "¿Cómo declarar mi perro en Luxemburgo?", "Pida al veterinario un chip y un certificado, y después un certificado de seguro de responsabilidad civil que cubra el perro. Con los dos, declárelo en su municipio, que le da un recibo. Tiene cuatro meses desde el nacimiento, y un mes si llega del extranjero con él."],
      ["Mon animal est malade la nuit ou le dimanche, où aller ?", "Mi animal está enfermo de noche o en domingo: ¿adónde voy?", "A un veterinario de guardia: la guardia dura de las 8 horas a las 8 horas del día siguiente. El Portail Santé remite a la asociación de veterinarios, que dice quién está de guardia."],
      ["Mon chien ou mon chat vient d'un pays hors de l'Union européenne, que faut-il ?", "Mi perro o mi gato viene de fuera de la Unión: ¿qué hace falta?", "Un chip, una vacuna contra la rabia puesta al menos 21 días antes de la salida, y un certificado del veterinario oficial. Para algunos países hace falta también un análisis de sangre y después 3 meses de espera: empiece pronto. Un animal sin los papeles en orden puede ser retenido."]]
  },
  dechets: {
    fichier: "basura-y-aparcamiento", titre: "Basura, reciclaje y aparcamiento", seo: "Basura y reciclaje en Luxemburgo, y aparcar cerca de casa", theme: "Vivienda",
    resume: "El municipio da los cubos, publica el calendario y da acceso al punto limpio.",
    corps: [
      "La basura es asunto del municipio: da los cubos, publica el calendario de recogida y da acceso al punto limpio (centre de recyclage). Se separa mucho, con días distintos para la basura doméstica, el papel y cartón, el vidrio, los envases, los restos orgánicos y los residuos del jardín.",
      "Los objetos grandes y los residuos especiales se llevan al punto limpio, muchas veces con una prueba de domicilio. Mire dónde está y a qué horas abre en cuanto entre en la vivienda.",
      "El municipio se ocupa también de muchos servicios del día a día: certificados, permisos de aparcamiento para residentes, inscripciones en la escuela y en las actividades, chèque-service."],
    aRetenir: ["Todo pasa por el municipio.", "Encontrar el punto limpio en cuanto entre en la vivienda.", "Pedir el calendario de recogida."],
    faq: [
      ["Où garer ma voiture près de chez moi ?", "¿Dónde aparcar el coche cerca de casa?", "Muchos barrios están reservados a los residentes. Pida un permiso (vignette) al municipio, con los papeles del coche: sirve también para un coche de empresa. El precio cambia: en la capital, el primero es gratuito y el segundo cuesta 60 euros al año. Sin él, cuente con 0,50 a 2 euros por hora, de 8 a 18 horas. Para ir al centro, deje el coche en un aparcamiento a la entrada de la ciudad (P+R) y tome el autobús o el tranvía, gratuitos. En Bouillon y en Kockelscheuer, las primeras 24 horas son gratuitas, después son 10 euros al día."],
      ["Où jeter un vieux canapé ou un meuble ?", "¿Dónde tirar un sofá viejo o un mueble?", "En el punto limpio del municipio, muchas veces con una prueba de domicilio. Algunos municipios también recogen los objetos grandes en casa: pregunte las fechas."]]
  },
  lire_adresse: {
    fichier: "comprobar-una-direccion", titre: "Comprobar una dirección antes de firmar", seo: "Zonas inundables, ruido y obras en Luxemburgo, dirección a dirección", theme: "Vivienda",
    resume: "Inundaciones, lluvias fuertes, ruido, proyectos de construcción, patrimonio, terreno: el Estado publica estos mapas, y se leen en pocos minutos.",
    corps: [
      "Una visita dura veinte minutos, un contrato o una hipoteca mucho más. Lo que sufre la dirección no siempre se ve ese día. El Estado publica mapas que lo dicen.",
      { h: "El agua: tres inundaciones, y las lluvias fuertes" },
      "La administración del agua (Administration de la gestion de l'eau) dibuja tres escenarios. La crecida decenal tiene una posibilidad entre diez de ocurrir cada año. La centenal tiene una entre cien, es decir, cerca de una entre cuatro durante una hipoteca de treinta años. La crecida extrema es el escenario más amplio. Una dirección puede estar fuera de la primera zona y dentro de la tercera: lea las tres.",
      "Un cuarto mapa muestra las lluvias fuertes, el agua que corre por el suelo en una tormenta, lejos de cualquier río, como en el valle del Ernz en 2016 y en el Mullerthal en 2018.",
      { h: "El ruido: lo que mide el mapa" },
      "Los mapas de ruido los hace la Administration de l'environnement, según la directiva europea 2002/49/CE. Muestran las grandes carreteras, todas las calles de la zona urbana cartografiada, las grandes líneas de tren y el aeropuerto. Son de 2021. El indicador se llama Lden: una media del año, en la que la tarde y la noche cuentan más que el día. Los mapas empiezan en los 55 decibelios.",
      { h: "La vida de la calle" },
      "No hemos encontrado ningún mapa oficial que diga si una calle es animada o tranquila. Vuelva una noche entre semana y un sábado, a la hora a la que duerme y a la hora a la que sale a trabajar.",
      { h: "Lo que se va a construir, lo que está protegido, el terreno" },
      "Los planes aprobados (plans d'aménagement particulier, PAP) muestran dónde se va a construir un barrio: obras, y después vecinos. El mapa de los lugares y monumentos protegidos cuenta para quien compra, porque un edificio protegido no se transforma libremente. El plano catastral muestra los límites de cada terreno: compárelos con lo que vio en la visita.",
      { h: "Dónde leer estos mapas" },
      "En este sitio, la herramienta Comparer des logements (en francés) pone estos mapas sobre sus direcciones. La respuesta es una de tres: en la zona, fuera de la zona, o no leído. Un servicio que no respondió no quiere decir fuera de la zona. Los mismos mapas están en map.geoportail.lu. Antes de comprometerse, lo que vale es la página oficial.",
      { h: "Lo que los mapas no dicen" },
      "Un mapa no examina el edificio: no dice si el sótano ya tuvo agua. Pregunte al vendedor o al propietario. Por debajo de 55 decibelios el mapa del ruido está vacío, y vacío no quiere decir silencioso: una carretera secundaria o una calle de bares no aparecen."],
    aRetenir: ["Leer los tres mapas de inundaciones y el de las lluvias fuertes: una dirección puede estar fuera de uno y dentro de otro.", "El mapa del ruido empieza en los 55 decibelios: vacío no quiere decir silencioso.", "Un mapa sitúa el terreno, no examina el edificio. La calle se comprueba en el sitio, a varias horas."],
    faq: [
      ["Comment savoir si une adresse est en zone inondable au Luxembourg ?", "¿Cómo saber si una dirección está en zona inundable?", "La administración del agua publica tres mapas de crecidas, decenal, centenal y extrema, y uno de las lluvias fuertes. Están en el geoportal nacional y en la herramienta Comparer des logements de este sitio, que responde para cada dirección: en la zona, fuera de la zona, o no leído."],
      ["Que vérifier autour d'un logement avant de louer ou d'acheter ?", "¿Qué comprobar alrededor de una vivienda antes de alquilar o comprar?", "Primero el agua y el ruido, después los planes de construcción aprobados, los monumentos protegidos y el terreno en el plano catastral. Un mapa sitúa el terreno, no examina el edificio."]]
  },
  logement_abordable: {
    fichier: "vivienda-asequible", titre: "Comprar una vivienda a precio asequible", seo: "Vivienda asequible en Luxemburgo: límites de ingresos", theme: "Vivienda",
    resume: "Un precio por debajo del mercado, a cambio de límites de ingresos y de una reventa controlada.",
    corps: [
      "Promotores públicos venden viviendas por debajo del precio del mercado. Hace falta un certificado de la ventanilla de las ayudas a la vivienda (Guichet unique des aides au logement), válido el año en que se da y al menos seis meses. Hay dos condiciones, al mismo tiempo, y la primera elimina a más gente que la segunda.",
      { h: "No tener otra vivienda" },
      "Ni usted, ni nadie que viva con usted, puede tener más de un tercio de otra vivienda, en Luxemburgo o en el extranjero, como muy tarde nueve meses después de la entrega de las llaves. Es lo que dice la ley; el sitio del ministerio cuenta desde la escritura. En la duda, cuente desde la escritura. Un piso conservado en España, incluso alquilado, basta para excluir a toda la familia.",
      { h: "Quedar por debajo del límite de ingresos" },
      "Cuentan los ingresos de todas las personas que viven en la casa, menos los de los hijos a cargo. Junte todos los ingresos, también los del extranjero: es el Guichet unique quien hace las cuentas.",
      "Límites de ingresos netos anuales, para la venta asequible (vente abordable) y después para la venta a coste moderado (vente à coût modéré):",
      { l: ["1 adulto sin hijos a cargo: 61.422,07 €, después 72.339,21 €", "Pareja u hogar sin hijos a cargo: 92.137,91 €, después 108.518,41 €", "Con 1 hijo a cargo: 116.708,66 €, después 137.448,34 €", "Con 2 hijos a cargo: 141.279,41 €, después 166.387,86 €", "Con 3 hijos a cargo: 165.850,16 €, después 195.327,38 €", "Por cada hijo más: 18.425,66 € más, después 21.699,84 € más"] },
      "Son los límites de 2026. El 24 de diciembre de 2026 no habíamos encontrado límites propios para 2027: confírmelo antes de pedir.",
      "Acoger a un padre o una madre mayores no aumenta el límite, que solo sube con los hijos a cargo, pero suma sus ingresos a las cuentas, y también la vivienda que puedan tener.",
      { h: "Una reventa a precio controlado" },
      "Estas viviendas se venden con un derecho sobre el terreno (bail emphytéotique) de 99 años, durante el cual el promotor público puede recomprar. El precio de recompra parte de lo que pagó, menos las ayudas recibidas, sube con el índice del coste de la construcción y baja con el desgaste. No cuente con un beneficio de mercado: es una vivienda para vivir, no una inversión."],
    aRetenir: ["Una vivienda en el extranjero excluye a toda la familia.", "El límite solo sube con los hijos a cargo.", "Reventa a precio controlado: para vivir, no para invertir."],
    faq: [
      ["Qui peut prétendre à un logement à coût modéré ?", "¿Quién puede comprar una vivienda a coste moderado?", "Hay que quedar por debajo de un límite de ingresos netos y no tener otra vivienda, en Luxemburgo o en el extranjero, como muy tarde nueve meses después de la entrega de las llaves. Esto vale también para todas las personas que viven con usted."]]
  },
  conseil_fiscal: {
    fichier: "impuestos-el-primer-ano", titre: "Impuestos el primer año: qué hacer", seo: "Primer año en Luxemburgo: clase de impuesto y ahorro", theme: "Dinero e impuestos",
    resume: "Comprobar la clase de impuesto y corregirla, después usar las deducciones que compensan: 111bis a 4.500 € en 2026 y el ahorro vivienda.",
    corps: [
      "El primer año, algunas decisiones sencillas pesan más en el impuesto que todo lo demás.",
      { h: "Primero, comprobar la clase de impuesto" },
      "El impuesto de cada mes depende de la ficha de impuesto (fiche de retenue d'impôt). Para un trabajador que empieza, Hacienda la emite sola después de la afiliación a la seguridad social que hace la empresa, en unos treinta días laborables: no hay que pedirla. Lo que hay que hacer es comprobarla, porque la situación familiar a veces está mal registrada. Ni el trabajador ni la empresa pueden corregirla.",
      "Pida enseguida la corrección a la oficina de Hacienda RTS de su municipio, de preferencia con el formulario 164 R. La diferencia se ajusta más tarde, pero es mejor no adelantar ese dinero durante meses.",
      { h: "El contrato de ahorro para la jubilación, llamado 111bis" },
      "Lo que paga por un contrato de ahorro para la jubilación (prévoyance-vieillesse) se deduce hasta 4.500 euros al año y por contribuyente desde el 1 de enero de 2026, en lugar de 3.200 euros antes. El límite es igual a cualquier edad, y cada cónyuge con contrato propio tiene el suyo. A cambio, el dinero queda bloqueado: contrato de diez años como mínimo, pagado entre los 60 y los 75 años, de una vez, como renta o de los dos modos. No se puede retirar antes, salvo enfermedad grave o invalidez.",
      { h: "El ahorro vivienda" },
      "Lo que pone en un ahorro vivienda (épargne-logement) se deduce hasta 1.344 euros al año y por persona de la familia si el titular tiene entre 18 y 40 años al inicio del año, y 672 euros por encima de esa edad. El límite aumenta con el cónyuge que tributa en conjunto y con cada hijo. El dinero tiene que servir para su vivienda: usado para otra cosa antes de diez años, la deducción se retira.",
      "Esta condición de edad vale hasta el 31 de diciembre de 2026. A partir del año 2027, una ley de 18 de noviembre de 2026 acaba con ella: el límite es de 1.344 euros a cualquier edad.",
      { h: "Lo demás" },
      "Gastos reales, seguros, cuidado de los hijos e intereses de la hipoteca tienen cada uno su guía. Para una pareja en la que uno trabaja fuera de Luxemburgo, la elección de la clase 2 merece un cálculo: vea la guía de las clases de impuesto. Los límites cambian: antes de firmar un contrato por razones fiscales, vale la página oficial."],
    aRetenir: ["Clase equivocada: pedir enseguida la corrección a la oficina RTS, formulario 164 R.", "111bis: hasta 4.500 € al año y por contribuyente desde 2026, dinero bloqueado al menos hasta los 60 años.", "Ahorro vivienda: 1.344 € por persona hasta los 40 años, 672 € después. A partir de 2027, 1.344 € a cualquier edad."],
    faq: [
      ["Comment faire corriger une classe d'impôt inexacte ?", "¿Cómo corregir una clase de impuesto equivocada?", "Ocurre, sobre todo el primer año. Ni el trabajador ni la empresa pueden corregirla: pida el cambio a la oficina RTS de su municipio, de preferencia con el formulario 164 R, sin esperar."],
      ["Comment obtient-on sa fiche de retenue d'impôt ?", "¿Cómo recibo la ficha de impuesto?", "Sin hacer nada: Hacienda la emite después de la afiliación a la seguridad social que hace la empresa, en unos treinta días laborables. Lo que debe hacer es comprobar la clase en cuanto la reciba."]]
  },
  impatries: {
    fichier: "regimen-de-impatriados", titre: "El régimen fiscal de los impatriados", seo: "Régimen de impatriados en Luxemburgo: la mitad sin impuesto", theme: "Dinero e impuestos",
    resume: "Solo para perfiles precisos: la mitad del salario bruto sin impuesto, durante nueve años como máximo.",
    corps: [
      "Este régimen solo afecta a una minoría, pero el efecto es grande. Desde el 1 de enero de 2025, el 50 % del salario bruto anual queda sin impuesto, hasta 400.000 euros de salario. Ya no es una prima aparte: vale para todo el salario.",
      { h: "Quién puede tener derecho" },
      "Es para quien vino de verdad del extranjero para el puesto. En los cinco años anteriores, no puede haber sido residente fiscal en Luxemburgo, ni haber trabajado aquí, ni haber vivido a menos de ciento cincuenta kilómetros de la frontera. Hace falta también un salario fijo bruto de unos 75.000 euros al año, sin ventajas en especie. En la empresa, los impatriados no pueden pasar del 30 % del personal, con reglas más ligeras para empresas recientes.",
      { h: "Dos efectos que se olvidan" },
      "Los ingresos netos suben, y pueden pasar límites que se usan en otro sitio, por ejemplo para la vivienda asequible o ciertas ayudas.",
      "Y el régimen se acaba. Vale para el año en que empieza a trabajar aquí más los ocho siguientes, es decir, nueve años como máximo. Una hipoteca de veinticinco o treinta años debe calcularse con el salario de después del régimen, no con el de hoy.",
      "No es automático: se pide a través de la empresa, que tiene declaraciones que hacer. Compruébelo en las primeras nóminas."],
    aRetenir: ["Condiciones estrictas, entre ellas haber vivido lejos de la frontera en los cinco años anteriores.", "Nueve años como máximo, después se acaba.", "Calcular una hipoteca larga con el salario de después del régimen."],
    faq: [
      ["Qu'est-ce que le régime des impatriés ?", "¿Qué es el régimen de impatriados?", "La mitad del salario bruto sin impuesto, durante nueve años como máximo. Las condiciones son estrictas: por ejemplo, no haber vivido a menos de 150 km de la frontera en los cinco años anteriores."]]
  },
  interets: {
    fichier: "deducir-intereses-de-la-hipoteca", titre: "Deducir los intereses de la hipoteca", seo: "Intereses de la hipoteca en Luxemburgo: cuánto se deduce", theme: "Dinero e impuestos",
    resume: "El límite se multiplica por el número de personas de la familia, lo que lo cambia todo.",
    corps: [
      "Los intereses del préstamo de la vivienda en la que vive se deducen del impuesto. Desde el año fiscal 2024, el límite depende de cuánto tiempo lleva viviendo en ella: deducción completa el año en que se fija el valor locativo y el siguiente, después 4.000 euros al año durante cuatro años, 3.000 euros durante los cinco siguientes, y 2.000 euros a partir de ahí.",
      { h: "Lo que decide: quién vive en casa" },
      "El límite se suma otra vez para el cónyuge o la pareja que tributa en conjunto y para cada hijo que da derecho a una reducción de impuesto. Para una pareja con dos hijos es por tanto cuatro veces mayor: 16.000 euros al año, después 12.000, después 8.000.",
      { l: ["Años 1 y 2: sin límite", "Años 3 a 6: 4.000 € para una persona, 8.000 € para una pareja, 16.000 € para una pareja con 2 hijos", "Años 7 a 11: 3.000 €, 6.000 € y 12.000 €", "Después: 2.000 €, 4.000 € y 8.000 €"] },
      "En una hipoteca de 800.000 euros al 4,3 %, los intereses del primer año rondan los 34.000 euros. Los dos primeros años pasan enteros, pero a partir del tercero el límite corta casi la mitad de los intereses. Haga las cuentas antes de comprometerse.",
      "Las ayudas del Estado a los intereses se descuentan del gasto, y los intereses de una segunda vivienda no se deducen."],
    aRetenir: ["El límite se multiplica por el número de personas de la familia.", "Los dos primeros años no tienen límite.", "Solo para la vivienda principal."],
    faq: [
      ["Les intérêts d'un prêt immobilier sont-ils déductibles ?", "¿Se pueden deducir los intereses de la hipoteca?", "Sí, para la vivienda principal. La deducción es completa los dos primeros años, después tiene un límite, y ese límite se multiplica por el número de personas de la familia, con cónyuge e hijos."]]
  },
  metiers_sante: {
    fichier: "trabajar-en-la-sanidad", titre: "Trabajar en la sanidad", seo: "Auxiliar, enfermero o médico en Luxemburgo: título y autorización", theme: "Trabajo",
    resume: "Auxiliar de enfermería, enfermero, médico: primero el reconocimiento del título extranjero, después la autorización para ejercer. Cuente 2 a 6 semanas para una equivalencia, 3 meses como máximo.",
    corps: [
      "Una profesión sanitaria no se ejerce en Luxemburgo sin autorización del Ministerio de Sanidad, ni siquiera con título y contrato firmado. Vale para auxiliares, enfermeros, matronas, fisioterapeutas, trabajadores sociales, técnicos de laboratorio y otras profesiones. Hay dos pasos: el título, después la autorización.",
      { h: "Primer paso: reconocer el título" },
      "Un título luxemburgués no necesita nada más. Un título extranjero tiene que ser reconocido. Hasta el nivel de la enseñanza secundaria, como muchas veces el de auxiliar, la solicitud va al Ministerio de Educación. Por encima, al Ministerio de Enseñanza Superior. Cuesta 75 euros en los dos casos.",
      "En Educación, la respuesta llega en principio en 2 a 6 semanas con el expediente completo, y en 3 meses como máximo. No es automático: comparan la duración y el contenido de la formación. Pueden pedir unas prácticas de adaptación o una prueba, por 300 euros más. Una negativa no se reembolsa.",
      "Los enfermeros de cuidados generales y las matronas formados en la Unión se saltan este paso si el título está en la lista de la directiva europea. Es lo que hay que comprobar para un título español: piden directamente la autorización.",
      { h: "Un título de fuera de la Unión" },
      "Es bastante más difícil. El título ya tiene que estar reconocido en un país de la Unión, con tres años de experiencia en ese país. También para un médico, el reconocimiento en otro país de la Unión, con el derecho a ejercer allí, va primero. Hace falta además un permiso de residencia válido o protección internacional.",
      { h: "Segundo paso: la autorización para ejercer" },
      "Se pide en MyGuichet, incluso sin LuxTrust. Cuesta 75 euros, y 450 euros para un médico. Adjunte el documento de identidad, un certificado de antecedentes penales y un certificado de buena salud de menos de tres meses, el título y la decisión de reconocimiento.",
      "El idioma cuenta. Si su lengua materna no es el francés, el alemán ni el luxemburgués, pruebe el nivel B2 en francés o en alemán: un título en ese idioma, experiencia en un país donde se habla, o un examen en el Institut national des langues."],
    aRetenir: ["Primero el reconocimiento del título, después la autorización para ejercer.", "Enfermero o matrona formados en la Unión: muchas veces directamente la autorización.", "Título de fuera de la Unión: ya tiene que estar reconocido en un país de la Unión."],
    faq: [
      ["Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?", "¿Se reconoce mi título de auxiliar de enfermería?", "No automáticamente. Pida la equivalencia al Ministerio de Educación: 75 euros, respuesta en 2 a 6 semanas en principio, 3 meses como máximo. Pueden exigir unas prácticas o una prueba, por 300 euros más. Después pida la autorización para ejercer al Ministerio de Sanidad, también 75 euros."],
      ["Je suis infirmier ou infirmière, comment travailler au Luxembourg ?", "Soy enfermero o enfermera: ¿cómo trabajar en Luxemburgo?", "Pida la autorización para ejercer en MyGuichet, por 75 euros. Si el título es de la Unión y está en la lista europea, no tiene que reconocerlo antes. Si no, el reconocimiento va primero. Hay que hablar también francés, alemán o luxemburgués."],
      ["Comment exercer comme médecin au Luxembourg ?", "¿Cómo ejercer de médico en Luxemburgo?", "Pida la autorización al Ministerio de Sanidad, en MyGuichet, por 450 euros. Un título de fuera de la Unión tiene primero que ser reconocido en otro país de la Unión, con el derecho a ejercer allí. Pruebe el nivel B2 en francés o en alemán si ninguna lengua del país es su lengua materna."]]
  }
};
