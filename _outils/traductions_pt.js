// Les résumés en portugais (Portugal). Même forme que traductions_en.js, sauf la faq : [question française, question, réponse],
// et seulement les questions qui comptent le plus. Les empreintes sont à part : après relecture,
// node _outils/pages.js --relu pt <fiche>. Le texte français fait foi.
"use strict";
module.exports = {
  arrivee: {
    fichier: "chegada", titre: "Os primeiros oito dias", seo: "Chegar ao Luxemburgo: o que fazer nos primeiros oito dias", theme: "Instalar-se",
    resume: "Tudo começa no município (commune). Sem esta declaração, não há número de identificação, segurança social, banco nem escola.",
    corps: [
      "O primeiro passo depois da mudança não é o banco nem o patrão: é o município, a commune. Tem oito dias para declarar a sua chegada no serviço da população, muitas vezes chamado Biergercenter. Demora cerca de vinte minutos e tudo o resto depende disto.",
      "Sai de lá com dois documentos que lhe vão pedir em todo o lado: o certificado de residência (certificat de résidence) e, para os cidadãos da União Europeia que ficam mais de três meses, o certificado de registo (attestation d'enregistrement).",
      { h: "Três prazos, não um só" },
      "O prazo de oito dias vale para a declaração de chegada. Há mais dois prazos, e falhá-los sai mais caro do que falhar o primeiro.",
      "Quem não é cidadão da União Europeia tem três dias, e não oito, a contar da entrada no país, para fazer esta mesma declaração. O prazo é curto e conta desde a entrada, não desde a mudança.",
      "Depois, a declaração de chegada não chega. Um cidadão da União Europeia que fica mais de três meses tem de preencher uma declaração de registo no mesmo município, nos noventa dias depois de chegar. Quem não é cidadão da União Europeia tem de pedir a autorização de residência (titre de séjour) o mais tardar três meses antes do fim do visto D. São dois passos diferentes do primeiro, cada um com o seu prazo.",
      { h: "O matricule, a chave de tudo" },
      "O certificado traz o seu número de identificação nacional, o matricule. Tem treze algarismos: a data de nascimento ao contrário (ano, mês, dia), seguida de cinco algarismos. Vai usá-lo na segurança social, nas finanças, no banco, na escola e no município. Guarde-o bem: vai precisar dele muitas vezes.",
      { h: "O que levar" },
      "Leve os originais dos documentos de identidade de cada pessoa da casa, o contrato de arrendamento assinado ou a escritura e, conforme a sua família, as certidões de nascimento e de casamento. Alguns municípios pedem documentos recentes ou traduzidos: confirme antes de ir, para não ter de voltar.",
      "A maioria dos municípios atende agora por marcação, feita na internet. No regresso às aulas, as vagas acabam depressa e isso pode bastar para passar dos oito dias. Marque mesmo antes de ter as chaves."],
    aRetenir: ["Oito dias depois da mudança, não depois de assinar o contrato. Só três dias para quem não é cidadão da União Europeia.", "O matricule vem do município, não da segurança social.", "Marcar na internet antes de chegar."],
    faq: [
      ["Dans quel ordre faire les démarches en arrivant ?", "Por que ordem devo tratar das coisas ao chegar?", "Comece pelo município: vão pedir-lhe o certificado de residência em todo o lado. Depois vem o banco, e a seguir a creche ou a escola. É o seu patrão que o inscreve no seguro de saúde. Se trouxer o seu carro, tem 6 meses para o matricular aqui."],
      ["Je suis hébergé chez quelqu'un, puis-je me déclarer à la commune ?", "Vivo em casa de outra pessoa. Posso declarar-me no município?", "Sim. Tem de provar que mora mesmo lá, por exemplo com o acordo escrito do proprietário ou de quem ocupa a casa. Os documentos pedidos mudam de município para município: telefone antes de ir."],
      ["Comment obtient-on le matricule ?", "Como se obtém o matricule?", "É atribuído quando se regista no município e aparece no certificado de residência, com o nome de número de identificação. Tem treze algarismos: a data de nascimento ao contrário, seguida de cinco algarismos."]]
  },
  matricule: {
    fichier: "seguranca-social", titre: "Segurança social e reembolsos", seo: "Segurança social no Luxemburgo: inscrição e reembolso das consultas", theme: "Instalar-se",
    resume: "A inscrição é automática para quem trabalha por conta de outrem. Em geral, paga primeiro e é reembolsado depois.",
    corps: [
      "Depois de ter o matricule, se trabalha por conta de outrem não tem nada a fazer: é o patrão que declara a sua entrada ao Centre commun de la sécurité sociale (CCSS). O cartão chega depois pelo correio, e vão pedi-lo no médico e na farmácia. Quem trabalha por conta própria tem de declarar a atividade por si, no prazo de oito dias.",
      { h: "Pagar primeiro, receber depois" },
      "Isto surpreende muita gente: em geral, paga a consulta toda e depois a Caisse nationale de santé (CNS) devolve-lhe 88 % da tarifa oficial para um adulto, 80 % se o médico for a sua casa, e 100 % para uma criança com menos de 18 anos. Se o médico usar o pagamento imediato direto (paiement immédiat direct), paga só a sua parte. Para o reembolso, a caixa precisa dos dados da sua conta bancária, que envia com o primeiro pedido. Se mudar de conta, avise por escrito e indique o seu matricule.",
      "Na prática, guarde algum dinheiro para as primeiras semanas. Uma família com várias consultas à chegada pode adiantar algumas centenas de euros antes do primeiro reembolso.",
      { h: "Preciso de um seguro complementar?" },
      "O seguro obrigatório deixa uma parte por pagar no quarto individual do hospital, nos tratamentos dentários mais caros e nos óculos. Por isso, muita gente tem um seguro privado complementar, de uma seguradora local ou de uma mutualidade. Compare os limites anuais, e não só o preço: é aí que os contratos são mesmo diferentes."],
    aRetenir: ["Trabalha por conta de outrem: nada a fazer, o patrão trata disso.", "Trabalha por conta própria: declaração ao CCSS em oito dias.", "Guardar dinheiro para adiantar as despesas."],
    faq: [["Qui déclare l'entrée à la sécurité sociale ?", "Quem me inscreve na segurança social?", "O patrão, se trabalha por conta de outrem: declara a sua entrada ao Centre commun de la sécurité sociale, sem que tenha de fazer nada. O cartão chega depois pelo correio. Quem trabalha por conta própria declara a atividade por si, no prazo de oito dias."]]
  },
  recherche_logement: {
    fichier: "encontrar-casa", titre: "Encontrar casa", seo: "Arrendar casa no Luxemburgo: preços, documentos e burlas a evitar", theme: "Casa",
    resume: "Há pouca oferta. Um processo completo e uma garantia já pronta fazem a diferença.",
    corps: [
      "Há poucas casas para arrendar, sobretudo na capital e à volta dela. As melhores desaparecem em poucos dias, e nem sempre ganha quem paga mais: muitas vezes é quem tem o processo completo e pronto a usar.",
      { h: "Preparar o processo antes de visitar" },
      "Junte tudo antes: documentos de identidade, contrato de trabalho ou promessa de emprego, os três últimos recibos de vencimento e os dados bancários. Se já a tiver, junte a confirmação de que o seu banco pode dar a garantia de arrendamento. É aí que os candidatos estrangeiros costumam ficar bloqueados, e é isso que o vai distinguir.",
      { h: "Onde procurar" },
      "A maior parte da oferta está nos portais de anúncios, mas uma parte passa pelas agências, pelos grupos de estrangeiros e pelo passa-palavra no trabalho. As grandes empresas e as instituições têm muitas vezes um serviço que ajuda a encontrar casa: pergunte, costuma estar incluído na contratação.",
      { h: "Procurar também fora da capital" },
      "O preço baixa bastante quando se sai da cidade do Luxemburgo, mas o que conta não é a distância: são os transportes. Um município a vinte quilómetros numa linha de comboio pode ser mais rápido do que um a dez quilómetros mal servido. Veja os horários reais da paragem mais próxima, às horas a que viaja, antes de decidir.",
      "Conte também com os prazos seguidos: abrir a conta no banco, depois a garantia, depois a assinatura, depois a vistoria da casa. Entre a primeira visita e as chaves, raramente passam menos de três a quatro semanas."],
    aRetenir: ["Ter o processo completo antes da primeira visita.", "A garantia bancária é o que mais bloqueia os candidatos estrangeiros.", "Escolher um município pelos transportes, não pela distância."],
    faq: [
      ["Comment repérer une fausse annonce de logement ?", "Como reconhecer um anúncio falso?", "Um preço bom demais, uma casa que não se pode visitar e um valor a pagar para reservar: é exatamente a burla que a polícia descreve, e visa sobretudo quem ainda está no estrangeiro. Não pague nada antes de visitar e assinar, e corte o contacto à menor dúvida."],
      ["Combien paient vraiment les locataires ?", "Quanto pagam mesmo os inquilinos?", "Mais de metade das rendas de apartamentos vai de 1 000 a 1 750 € por mês. Na cidade do Luxemburgo, a renda mediana é de 25,56 € por m². O leste e o norte do país são bem mais baratos. Atenção antes de mudar: os contratos recentes custam bastante mais do que os antigos."],
      ["Où trouver une colocation au Luxembourg ?", "Onde encontrar um quarto ou uma casa partilhada?", "O portal oficial Luxembourg.lu aconselha o Appartager.lu, um site de anúncios. Alguns anúncios podem ser pagos. Visite antes de pagar seja o que for. Antes de assinar, pergunte se há um só contrato para todos ou um contrato por quarto: com um só contrato, cada um pode ter de pagar a parte dos outros."]]
  },
  coup_dur: {
    fichier: "falta-de-dinheiro", titre: "Quando falta dinheiro", seo: "Ajudas no Luxemburgo quando falta dinheiro: renda, dívidas, comida, abrigo", theme: "Em caso de dificuldades",
    resume: "Renda em atraso, dívidas, pensão de alimentos por pagar: a quem se dirigir e que ajudas existem.",
    corps: [
      "Não espere até ter vários meses em atraso. O primeiro contacto é o serviço social do seu município, o office social: vê a que tem direito, ajuda a preencher os pedidos e pode adiantar uma ajuda se um subsídio demorar.",
      { h: "O office social" },
      "Quem está legalmente no Luxemburgo tem, em princípio, direito à ajuda social. Pode ser acompanhamento, ajuda em dinheiro ou em bens e, se for preciso, um alojamento de urgência. Um cidadão da União Europeia sem emprego não tem direito à ajuda em dinheiro nos primeiros três meses, nem enquanto procura o primeiro emprego.",
      { h: "O REVIS, rendimento de inclusão social" },
      "Completa o rendimento de uma família que fica abaixo de um certo limite. Em geral, é preciso ter pelo menos 25 anos, viver legalmente no Luxemburgo e estar inscrito na ADEM, o serviço de emprego, se puder trabalhar. Quem vem de um país fora da União Europeia tem, em princípio, de ter vivido aqui cinco anos nos últimos vinte. O pedido faz-se ao Fonds national de solidarité.",
      { h: "Uma pensão de alimentos que não chega" },
      "Se um tribunal fixou a pensão e os meios legais não resultaram, o Fonds national de solidarité pode adiantar o dinheiro e pedi-lo depois ao outro progenitor. É preciso viver no Luxemburgo há cinco anos sem interrupção e estar em dificuldades financeiras.",
      { h: "Dívidas a mais" },
      "Existe um processo de sobre-endividamento para particulares que vivem no Luxemburgo. Começa com uma tentativa de acordo na comissão de mediação e, se não houver acordo, passa para o juiz de paz. Entretanto, não peça outro crédito: pode ser excluído do processo."],
    aRetenir: ["Primeiro passo: o office social do seu município.", "REVIS e pensão de alimentos por pagar: Fonds national de solidarité.", "Renda em atraso: escreva ao senhorio e proponha um plano de pagamento antes que ele avance."],
    faq: [
      ["Je n'ai nulle part où dormir ce soir, où aller ?", "Não tenho onde dormir esta noite. Onde posso ir?", "No inverno, de 15 de novembro a 15 de abril, um abrigo de urgência no Findel recebe adultos sem abrigo, com cama e refeições. No inverno passado, a inscrição era no local, das 11h30 às 16h, e as portas abriam das 19h às 23h. Ligue para o 621 148 508 para confirmar. No resto do ano, o office social do seu município pode encontrar um alojamento de urgência."],
      ["Je n'ai plus d'argent pour manger, où trouver de l'aide ?", "Não tenho dinheiro para comer. Onde encontro ajuda?", "Vá ao office social do seu município: pode dar-lhe acesso a uma mercearia social. Na cidade do Luxemburgo, paga 2 euros com um cartão do office social. Se vive na rua, a Cruz Vermelha serve sopa e refeições quentes no 1a, rue Willy Goergen."],
      ["Je n'arrive plus à payer mon loyer, qui peut m'aider ?", "Já não consigo pagar a renda. Quem me pode ajudar?", "O office social do seu município: vê a que tem direito, ajuda com os pedidos e pode adiantar uma ajuda. Avise também o senhorio e proponha um plano de pagamento por escrito. Veja ainda se tem direito ao subsídio de renda."],
      ["Comment avoir un avocat gratuit ?", "Como ter um advogado gratuito?", "Peça a assistência judiciária (assistance judiciaire) ao bastonário da Ordem dos Advogados, no Luxemburgo ou em Diekirch. O pedido é gratuito. O rendimento tem de estar ao nível do REVIS, com exceções conforme a sua situação. Um menor pode obtê-la seja qual for o rendimento dos pais."],
      ["J'ai trop de dettes, existe-t-il une procédure ?", "Tenho dívidas a mais. Existe um processo?", "Sim, o processo de sobre-endividamento, para particulares que vivem no Luxemburgo. Começa com uma tentativa de acordo na comissão de mediação e, sem acordo, passa para o juiz de paz. Evite qualquer novo crédito durante esse tempo."]]
  }
};
