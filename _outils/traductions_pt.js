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
      ["Combien paient vraiment les locataires ?", "Quanto pagam mesmo os inquilinos?", "Mais de metade das rendas de apartamentos vai de 1 000 a 1 750 € por mês. Na cidade do Luxemburgo, a renda mediana é de 25,56 € por m². O leste e o norte do país são bem mais baratos. Atenção antes de mudar: os contratos recentes custam bastante mais do que os antigos."],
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
  },
  bail: {
    fichier: "contrato-de-arrendamento", titre: "Assinar um contrato de arrendamento", seo: "Contrato de arrendamento no Luxemburgo: caução, agência, vistoria", theme: "Casa",
    resume: "Desde 1 de agosto de 2024, a caução não pode passar de dois meses e as despesas de agência são partilhadas.",
    corps: [
      "A lei protege melhor os inquilinos. Desde a reforma de 1 de agosto de 2024, a caução (garantie locative) não pode passar de dois meses de renda, contra três antes. As despesas de agência dividem-se a meio entre o senhorio e o inquilino, quando antes era o inquilino que pagava tudo. Numa renda de 2 000 euros, a poupança passa facilmente de 3 000 euros à entrada.",
      { h: "A garantia bancária: atenção ao tempo" },
      "A caução é quase sempre uma garantia bancária, que na prática só um banco luxemburguês dá. Um IBAN estrangeiro, mesmo europeu, em geral não chega. E abrir uma conta também demora e pede documentos. Trate disto cedo, senão perde a casa para alguém mais bem preparado.",
      { h: "A vistoria decide a sua caução" },
      "Se o senhorio pede uma garantia, é obrigatório fazer à entrada uma vistoria da casa (état des lieux), assinada pelos dois. É ela que, comparada com a da saída, decide se recebe a garantia de volta, dois ou três anos depois. Fotografe todas as divisões, mesmo o que parece sem importância, e guarde as leituras dos contadores. Este quarto de hora vale vários milhares de euros quando sair.",
      { h: "Ler as proibições antes de comprar móveis" },
      "Muitos contratos proíbem, sem acordo escrito do senhorio, furar paredes e fazer alterações, subarrendar e ter animais. Assim evita comprar móveis de parede que não vai poder montar. Em geral não é proibido furar: é preciso um acordo escrito, e muitas vezes basta um e-mail. Se não concorda com a renda ou com as despesas, escreva primeiro ao senhorio: um mês depois pode recorrer à comissão das rendas do município (commission des loyers), e nunca antes de seis meses de contrato. Os outros conflitos vão para o juiz de paz até 10 000 euros, e para o tribunal de comarca (tribunal d'arrondissement) acima disso."],
    aRetenir: ["Caução: dois meses no máximo desde 1 de agosto de 2024.", "Despesas de agência divididas a meio.", "Fotografar tudo na vistoria de entrada, sem exceção."],
    faq: [
      ["Mon loyer est trop lourd, l'État peut-il m'aider ?", "A renda é demasiado pesada. O Estado pode ajudar?", "Sim, com 10 a 520 € por mês. A renda sem despesas tem de passar de 25 % do rendimento líquido da casa. Esse rendimento não pode passar de 45 473,65 € por ano para uma pessoa só, ou 86 396,09 € com um filho. O pedido faz-se a qualquer momento, e tem de o refazer se mudar de casa."],
      ["Je n'ai pas l'argent pour la garantie locative, que faire ?", "Não tenho dinheiro para a caução. O que posso fazer?", "O Estado pode ser seu fiador junto do senhorio. Em troca, poupa esse valor em 3 anos. Peça o certificado antes de assinar: é válido 3 meses e dá confiança ao senhorio. É preciso ter rendimentos regulares há pelo menos 3 meses."],
      ["Le propriétaire ne me rend pas ma garantie locative, que faire ?", "O senhorio não me devolve a caução. O que faço?", "A primeira metade é devida o mais tardar um mês depois de entregar as chaves, se a vistoria de saída estiver conforme e não houver rendas em dívida. Passado esse prazo, envie uma carta registada a exigir o pagamento: há uma carta pronta no site, em francês. Sem resposta, decide o juiz de paz."],
      ["Mon propriétaire augmente le loyer, en a-t-il le droit ?", "O senhorio aumenta a renda. Pode fazê-lo?", "Sim, mas o aumento não pode passar de 10 %. Se lhe parecer demais, escreva-lhe primeiro. Sem acordo ao fim de um mês, pode recorrer à comissão das rendas do município, nunca antes de seis meses de contrato."],
      ["En colocation, dois-je payer si un colocataire ne paie plus ?", "Partilho a casa. Tenho de pagar se outro deixar de pagar?", "Sim, se todos assinaram o mesmo contrato: o senhorio pode pedir a renda toda a um só. Com um contrato por quarto, cada um deve só a sua parte. Escrevam um acordo entre vocês e façam uma vistoria quando alguém sai."]]
  },
  chomage: {
    fichier: "desemprego", titre: "Perder o emprego: desemprego e ADEM", seo: "Subsídio de desemprego no Luxemburgo: quem tem direito, quanto e como pedir", theme: "Trabalho",
    resume: "Quem vive no Luxemburgo inscreve-se na ADEM e recebe 80 % do salário bruto, com um limite. Quem vive do outro lado da fronteira recebe do seu país.",
    corps: [
      "Perder o emprego no Luxemburgo não se trata da mesma maneira se vive cá ou não. Quem vive cá dirige-se à ADEM, o serviço de emprego, que o inscreve e paga o subsídio de desemprego. Quem vive num país vizinho depende do serviço do seu país, mesmo depois de anos de descontos no Luxemburgo. É a primeira coisa a perceber, e a que mais confunde.",
      { h: "Quem tem direito" },
      "É preciso morar no Luxemburgo, ter entre 16 e 64 anos, poder trabalhar e estar disponível, e ter trabalhado pelo menos 26 semanas nos doze meses antes da inscrição, com dezasseis horas por semana no mínimo. O subsídio é para quem perdeu o emprego sem querer: se se demitiu ou foi despedido por falta grave, em princípio não tem direito. Pense bem antes de sair sem ter outro contrato assinado.",
      "Primeiro inscreve-se como candidato a emprego, depois pede o subsídio. Desde 1 de julho de 2025, o pedido faz-se pela internet, o mais tardar quatro semanas depois de perder o emprego. Na prática, inscreva-se logo no dia a seguir ao fim do contrato: os dias perdidos antes da inscrição não se recuperam.",
      { h: "Quanto e durante quanto tempo" },
      "O subsídio é de 80 % do salário bruto médio dos três meses antes do desemprego, e de 85 % se tiver um ou mais filhos que dão direito à redução de imposto. O décimo terceiro mês e as gratificações não contam. Depois, tiram-se os descontos sociais e o imposto, como num salário.",
      "Há um limite: duas vezes e meia o salário social mínimo, depois duas vezes quando o desemprego passa de 182 dias num ano, e uma vez e meia em caso de prolongamento. Para quem ganhava bem, a queda é por isso muito maior do que os 80 % anunciados, e aumenta ao fim de seis meses. Faça as contas antes de precisar.",
      "Recebe durante tantos meses quantos trabalhou no período de referência, até doze meses. Há prolongamentos, sobretudo a partir dos 50 anos, para quem descontou muito tempo: mais seis meses com vinte anos de descontos, nove meses com vinte e cinco anos, doze meses com trinta anos.",
      { h: "As suas obrigações" },
      "O subsídio traz deveres. Tem de estar disponível, ir aos encontros marcados pelo conselheiro, responder às ofertas propostas e avisar se voltar a trabalhar, mesmo pouco tempo ou a tempo parcial. Faltar a um encontro sem motivo ou recusar um emprego adequado pode suspender o subsídio. Avise também a ADEM antes de qualquer estadia no estrangeiro.",
      { h: "Se vive num país vizinho" },
      "Se mora em França, na Bélgica ou na Alemanha, é o serviço do seu país que lhe paga, com as suas próprias regras, tendo em conta os últimos salários luxemburgueses. Para isso precisa do formulário U1, que prova os períodos em que trabalhou no Luxemburgo. A ADEM prepara-o a partir do certificado de trabalho preenchido pelo último patrão e envia-o para sua casa. Peça esse certificado ao patrão logo no fim do contrato: qualquer atraso dele atrasa o seu primeiro pagamento.",
      "Também se pode inscrever na ADEM para ter ajuda a procurar emprego no Luxemburgo, mas essa inscrição não dá direito a subsídio luxemburguês. Ao contrário, quem vive cá e se muda para o outro lado da fronteira durante o desemprego muda de regime: informe-se antes de assinar um contrato de arrendamento."],
    aRetenir: ["Inscrever-se na ADEM logo no fim do contrato; o subsídio pede-se pela internet.", "80 % do bruto, 85 % com filhos, mas com um limite de 2,5 e depois 2 vezes o salário social mínimo.", "Quem vive num país vizinho recebe do seu país, com o formulário U1."],
    faq: [
      ["Je viens d'être licencié, que faire en premier ?", "Fui despedido. O que faço primeiro?", "Inscreva-se na ADEM logo no dia a seguir ao fim do contrato: o subsídio pede-se nas quatro semanas seguintes. Também pode pedir por escrito os motivos do despedimento: há uma carta pronta no site, em francês. Quem vive num país vizinho inscreve-se no seu país."],
      ["Combien touche-t-on au chômage au Luxembourg ?", "Quanto se recebe no desemprego no Luxemburgo?", "O subsídio é de 80 % do salário bruto médio dos três últimos meses, ou 85 % com um filho a cargo. O limite é de duas vezes e meia o salário social mínimo, e de duas vezes depois de 182 dias. Recebe durante tantos meses quantos trabalhou, até doze meses."],
      ["Ai-je droit au chômage si je démissionne ?", "Tenho direito ao subsídio se me demitir?", "Em princípio, não. O subsídio é para quem perde o emprego sem querer; a demissão e o despedimento por falta grave excluem-no em regra. É melhor ter um novo contrato assinado antes de deixar o antigo."],
      ["Je suis frontalier et je viens d'être licencié au Luxembourg, qui me verse le chômage ?", "Vivo num país vizinho e fui despedido no Luxemburgo. Quem me paga?", "O serviço do seu país de residência, com as suas regras, e não a ADEM. Precisa do formulário U1, que a ADEM faz a partir do certificado de trabalho preenchido pelo último patrão. Pode também inscrever-se na ADEM para procurar emprego, mas sem subsídio."]]
  },
  allocations: {
    fichier: "abono-de-familia", titre: "Abono de família", seo: "Abono de família no Luxemburgo: valores em 2026 e em 2027", theme: "Família",
    resume: "Pago seja qual for a nacionalidade, com um valor maior conforme a idade e um subsídio de regresso às aulas automático.",
    corps: [
      "O abono de família é pago pela Caisse pour l'avenir des enfants (CAE) a todas as crianças que vivem no Luxemburgo, seja qual for a nacionalidade. O que conta é a residência, não o passaporte. É por isso uma das ajudas mais simples de obter para quem acaba de chegar.",
      "O valor de base é de 315,04 euros por mês e por criança, com mais 23,81 euros a partir dos seis anos e 59,44 euros a partir dos doze anos, valores de 1 de junho de 2026. Todos os anos, em agosto, junta-se um subsídio de regresso às aulas de 115 euros a partir dos seis anos e de 235 euros a partir dos doze anos, pago automaticamente, sem pedido.",
      "Estes valores valem até 31 de dezembro de 2026. A partir de 1 de janeiro de 2027, a lei de 10 de novembro de 2026 aumenta o valor de base e o suplemento a partir dos doze anos. Uma criança com menos de seis anos recebe então 361,18 euros por mês, dos seis aos onze anos 384,99 euros, e a partir dos doze anos 435,99 euros. O subsídio de agosto passa para 179,40 euros a partir dos seis anos e para 333,19 euros a partir dos doze anos, e passa a acompanhar a indexação dos salários.",
      "Só o primeiro pedido depende de si: faz-se à CAE, na internet pelo MyGuichet ou por formulário. Os valores sobem com cada indexação dos salários, e por isso um valor lido há um ano já não está certo."],
    aRetenir: ["Sem condição de nacionalidade: só conta a residência.", "O subsídio de regresso às aulas é automático.", "Os valores sobem com cada indexação.", "Mais 46,14 euros por mês e por criança a 1 de janeiro de 2027, e mais 61,51 euros a partir dos doze anos."],
    faq: [["Combien touche-t-on à la naissance d'un enfant ?", "Quanto se recebe quando nasce uma criança?", "1 740,09 €, em 3 partes de 580,03 €. É preciso fazer os exames previstos durante a gravidez, depois do parto e, para a criança, até aos 2 anos. Peça cada parte no prazo de um ano. Uma mulher que trabalha aqui e vive num país vizinho também pode ter direito, se o país dela não pagar a mesma ajuda."]]
  },
  garde: {
    fichier: "creche-e-guarda", titre: "Creche, guarda de crianças e chèque-service", seo: "Creche no Luxemburgo: ajuda do Estado, preços e inscrição", theme: "Família",
    resume: "O Estado paga uma boa parte da guarda das crianças, desde que a creche tenha acordo com ele.",
    corps: [
      "O chèque-service accueil é uma ajuda do Estado que baixa o preço das horas de guarda nos prestadores com acordo. É para crianças com menos de doze anos e pede-se no município onde vive, depois de declarar a sua chegada. Prepare os dados da criança e os comprovativos de rendimento. Um cidadão da União Europeia que trabalha no Luxemburgo sem cá viver pede-o por correio à Caisse pour l'avenir des enfants. O que fica por pagar por hora depende do rendimento da casa e do lugar da criança entre os irmãos. Algumas horas e refeições são pagas pelo Estado, dentro de certos limites.",
      "O mais importante: confirme que a creche tem mesmo acordo com o Estado (conventionnée). Nem todas as creches privadas o têm, e a diferença de preço é de centenas de euros por mês.",
      "Está em discussão uma reforma do chèque-service, o projeto de lei 8686. Estava prevista para 1 de janeiro de 2027, mas a 24 de dezembro de 2026 ainda estava em comissão no Parlamento. Enquanto não for votada, valem as regras atuais.",
      "Inscreva-se muito cedo nas listas de espera, sem esperar pela casa definitiva nem por uma data certa de chegada. Nos municípios mais procurados, a espera é de meses, às vezes mais para os bebés."],
    aRetenir: ["Tratar no município, depois do registo.", "Confirmar o acordo com o Estado antes de assinar.", "Inscrever-se nas listas de espera o mais cedo possível."],
    faq: [
      ["Combien l'État paie-t-il pour la crèche ?", "Quanto paga o Estado pela creche?", "Até 7 € por hora na creche e 5,40 € numa ama reconhecida (assistant parental), para 60 horas por semana no máximo. O resto paga você, conforme o rendimento e o número de filhos. Pergunte o preço exato à creche antes de assinar, porque ela pode cobrar mais do que este limite."],
      ["La garde avant et après l'école est-elle payante ?", "A guarda antes e depois da escola é paga?", "Não. Em semana de escola é gratuita para as crianças que já andam na escola, de segunda a sexta, das 7h às 19h, nas maisons relais. Se o preço for maior do que o limite do Estado, paga a diferença. Nas férias, paga conforme o rendimento, com o chèque-service accueil."],
      ["Je suis frontalier, ai-je droit au chèque-service pour la crèche ?", "Vivo num país vizinho. Tenho direito ao chèque-service?", "Sim, se trabalha no Luxemburgo, vive na União Europeia e recebe o abono de família luxemburguês para a criança. O pedido faz-se por correio à CAE. Renove-o antes de acabar, senão paga o preço completo."],
      ["Comment employer une nounou ou une baby-sitter à la maison ?", "Como contratar uma ama ou uma baby-sitter para casa?", "Declare-a no prazo de 8 dias no MyGuichet, assine um contrato escrito e pague pelo menos o salário mínimo. O CCSS calcula por si os descontos e o imposto. Se o seu filho estiver doente, o serviço Krank Kanner Doheem pode mandar alguém a sua casa: inscreva-se antes de precisar."]]
  },
  contrat_travail: {
    fichier: "contrato-de-trabalho", titre: "Contrato de trabalho, período de experiência e despedimento", seo: "Contrato de trabalho no Luxemburgo: experiência, aviso prévio, despedimento", theme: "Trabalho",
    resume: "O contrato sem termo é a regra. A experiência dura até seis meses, às vezes doze, e o aviso prévio depende da antiguidade.",
    corps: [
      "No Luxemburgo, o normal é o contrato sem termo (CDI). O contrato a termo (CDD) é a exceção: tem de servir para uma tarefa precisa e temporária, não pode passar de 24 meses com as renovações, e só pode ser renovado duas vezes. Se estes limites forem ultrapassados, passa a contar como contrato sem termo. Em todos os casos, exija um contrato escrito e assinado, o mais tardar no dia em que começa.",
      { h: "O período de experiência" },
      "A experiência só existe se estiver escrita no contrato. Dura no mínimo duas semanas. No máximo dura três meses se a sua formação for inferior ao certificado de aptidão técnica e profissional (CATP), seis meses no caso geral, e doze meses quando o salário bruto mensal atinge 536 euros ao índice 100, ou seja, cerca de 5 318 euros ao índice do fim de 2026. Num contrato a termo, não pode passar de um quarto da duração do contrato. Não se renova, mas uma doença prolonga-a pelos dias de ausência, um mês no máximo.",
      "Nas duas primeiras semanas, nem você nem o patrão podem acabar com o contrato, salvo falta grave. Depois é simples, mas com aviso prévio: quatro dias por cada mês de experiência previsto, no mínimo quinze dias e no máximo um mês. Para seis meses de experiência, são 24 dias. O aviso tem de acabar o mais tardar no último dia da experiência: depois disso o contrato é definitivo, e o patrão que se atrasou tem de seguir o processo normal de despedimento.",
      { h: "Aviso prévio e indemnização" },
      "Depois da experiência, o patrão que despede tem de dar dois meses de aviso se você tem menos de cinco anos de casa, quatro meses entre cinco e dez anos, e seis meses a partir de dez anos. Quem se demite deve metade: um, dois ou três meses. O aviso não começa no dia da carta: começa no dia 15 do mês se a carta for entregue antes dessa data, e no dia 1 do mês seguinte se for entregue depois do dia 14. Uma carta enviada no dia 16 faz perder duas semanas.",
      "A partir de cinco anos de casa, quem é despedido com aviso prévio tem também direito a uma indemnização: um mês de salário a partir de cinco anos, dois meses a partir de dez, três a partir de quinze, seis a partir de vinte, nove a partir de vinte e cinco e doze a partir de trinta anos. A antiguidade conta-se no fim do aviso prévio. Numa empresa com menos de vinte trabalhadores, o patrão pode prolongar o aviso em vez de pagar. Não há indemnização em caso de falta grave nem de demissão.",
      { h: "Contestar um despedimento" },
      "A carta de despedimento com aviso prévio não tem de dizer os motivos, o que surpreende muita gente. É você que os deve pedir, por carta registada, no mês a seguir. O patrão tem então um mês para responder por carta registada, com motivos precisos, reais e sérios. Se não responder a tempo, o despedimento é abusivo.",
      "Para ir ao tribunal do trabalho tem três meses. Contam a partir do despedimento se não pediu os motivos, a partir da resposta do patrão se ele respondeu, ou do fim do prazo de um mês se ele não disse nada. Uma reclamação escrita enviada ao patrão durante esses três meses abre um novo prazo, de um ano. Estes prazos são rigorosos: se os deixar passar, perde o direito de reclamar, por melhor que seja o seu caso.",
      "A Inspeção do Trabalho (ITM) informa gratuitamente trabalhadores e patrões e controla o respeito da lei. Não decide conflitos individuais: só o tribunal do trabalho pode declarar um despedimento abusivo e dar uma indemnização. Veja também se o seu setor tem uma convenção coletiva, que pode ser melhor do que a lei."],
    aRetenir: ["Experiência: seis meses no máximo no caso geral, não se renova e tem de estar escrita no contrato.", "Aviso prévio: dois, quatro ou seis meses para o patrão, metade para o trabalhador.", "Pedir os motivos por carta registada no prazo de um mês, depois três meses para ir ao tribunal."],
    faq: [
      ["Puis-je avoir deux emplois en même temps ?", "Posso ter dois empregos ao mesmo tempo?", "Sim, fora do seu horário de trabalho. O contrato só o pode proibir por uma razão objetiva, como um conflito de interesses, a confidencialidade ou a saúde. Se o total passar de 40 horas por semana, tem de o declarar à Inspeção do Trabalho (ITM)."],
      ["Mon employeur ne me paie pas mon salaire, que faire ?", "O patrão não me paga o salário. O que faço?", "O salário é devido o mais tardar no último dia do mês. Envie uma carta registada a exigir o pagamento, com um prazo de 8 ou 15 dias. Se não pagar, faça queixa à Inspeção do Trabalho (ITM) ou vá ao tribunal do trabalho. Tem três anos para reclamar."],
      ["Que risque-t-on à travailler au noir ?", "O que arrisco se trabalhar sem ser declarado?", "Uma multa de 251 a 5 000 €, para quem trabalha e para quem dá o trabalho. Se se repetir nos cinco anos seguintes, pode haver prisão. E sem declaração não tem descontos para a reforma nem desemprego. O patrão não o declarou? Ligue para a Inspeção do Trabalho (ITM), 247-76100."],
      ["Dans quelle langue doit être mon contrat de travail ?", "Em que língua deve estar o meu contrato?", "Numa língua que você e o patrão compreendam: o francês não é obrigatório. Um contrato numa língua que não compreende pode ser anulado. Não assine à pressa: peça uma tradução, ou pelo menos que lhe expliquem o salário, os horários e a experiência."],
      ["Comment sont payées les heures supplémentaires ?", "Como se pagam as horas extraordinárias?", "Primeiro em descanso: uma hora e meia de descanso pago por cada hora a mais. Se não for possível, ou se sair antes, cada hora é paga com mais 40 %, sem imposto. Uma convenção coletiva pode dar mais: 50 % nos bancos e nos seguros. Os quadros superiores não têm direito."],
      ["Je veux changer de travail, comment démissionner ?", "Quero mudar de trabalho. Como me demito?", "Envie uma carta registada, ou peça ao patrão que assine a sua cópia. O aviso prévio é de um mês até cinco anos de casa, dois meses entre cinco e dez anos, três meses depois. Começa no dia 15 do mês ou no dia 1 do mês seguinte. Assine primeiro o novo contrato."],
      ["Mon CDD se termine, que se passe-t-il ?", "O meu contrato a termo acaba. O que acontece?", "Acaba na data prevista. Pode ser renovado duas vezes, sem passar de 24 meses no total. Para o contratar outra vez a termo no mesmo lugar, o patrão tem de esperar um terço da duração do contrato. Se não respeitar estas regras, passa a contrato sem termo."]]
  },
  ecole: {
    fichier: "escola", titre: "Pôr os filhos na escola", seo: "Escola no Luxemburgo: pública, europeia ou privada, línguas e inscrição", theme: "Família",
    resume: "Há três caminhos possíveis, e a escolha prepara-se muito antes da mudança.",
    corps: [
      "É o passo mais demorado de toda a instalação, e o primeiro a tratar, antes até de procurar casa. Há três caminhos, muito diferentes.",
      { h: "A escola pública, gratuita e em várias línguas" },
      "No ciclo 1, a partir dos quatro anos, fala-se luxemburguês. Nos ciclos 2 a 4, a criança aprende a ler e a escrever em alemão; o francês começa a falar-se no ciclo 2 e a escrever-se no ciclo 3. Uma reforma, ALPHA, permite agora aos pais escolher o alemão ou o francês para aprender a ler. Começa no ciclo 1.2 em 2026/2027, chega ao ciclo 2.1 em 2027/2028 e a toda a escola fundamental até 2032/2033. A escola pública integra muito bem as crianças que chegam pequenas. Para quem chega mais tarde, a barreira da língua é real: pense nela com franqueza, conforme a idade e o percurso do seu filho.",
      { h: "As escolas europeias e internacionais" },
      "As escolas europeias ensinam por secção de língua e levam ao bacharelato europeu. Os filhos do pessoal das instituições europeias têm prioridade; as outras famílias entram se houver lugar e pagam uma propina. Há também seis escolas europeias públicas, gratuitas, com secções em inglês, francês ou alemão, muito procuradas. Por fim, há escolas privadas com o bacharelato internacional ou programas estrangeiros, bastante caras.",
      { h: "Tratar cedo, e trazer os papéis certos" },
      "Em geral, primeiro regista-se no município e só depois inscreve a criança. Nas secções mais procuradas, os lugares acabam às vezes um ano antes. Para uma criança com mais de quatro anos que vem do estrangeiro, marque um encontro com o serviço de integração e acolhimento escolar, o SIA: orienta alunos até aos 22 anos, e o encontro pode ser por vídeo, antes mesmo de chegar. Confirme se há lugar na secção de língua que quer, e não só na escola. Antes de sair do seu país, peça à escola um certificado de saída e as notas dos últimos anos, mais difíceis de obter depois. A partir dos doze anos, o ministério pede as notas dos dois últimos anos. As aulas começam a meio de setembro: dia 15 de setembro em 2026 e também em 2027."],
    aRetenir: ["Começar pela escola, antes até da casa.", "Confirmar a secção de língua, não só a escola.", "Pedir o certificado de saída e as notas antes de partir."],
    faq: [
      ["Mon enfant ne parle ni français ni luxembourgeois, comment se passe l'école ?", "O meu filho não fala francês nem luxemburguês. Como é na escola?", "Marque um encontro com o SIA, o serviço que orienta os alunos que chegam do estrangeiro, mesmo por vídeo antes de chegar. O luxemburguês domina a partir dos quatro anos, depois vêm o alemão e o francês. Também existem escolas públicas europeias."],
      ["Je ne comprends pas l'enseignant de mon enfant, qui peut traduire ?", "Não compreendo o professor do meu filho. Quem pode traduzir?", "Peça um mediador intercultural: é gratuito. Traduz durante as reuniões com a escola, em cerca de quarenta línguas, entre elas o português. Faça o pedido pela internet pelo menos 7 dias úteis antes da reunião."],
      ["À quel âge l'école est-elle obligatoire ?", "Com que idade é obrigatória a escola?", "Aos 4 anos, se o seu filho os fizer antes de 1 de setembro, e até aos 18 anos. A partir dos 3 anos pode ir à educação precoce, que não é obrigatória. O município escreve-lhe antes de 15 de abril: passe depois na secretaria para acabar a inscrição."],
      ["Mon ado arrive au Luxembourg, dans quelle classe ira-t-il ?", "O meu filho adolescente chega ao Luxemburgo. Para que turma vai?", "A partir dos 12 anos, o SIA avalia o que ele sabe e propõe uma turma. Há turmas de acolhimento com muito francês, e turmas em francês ou em inglês. Ligue para o 247-76570 e leve as notas dos dois últimos anos."],
      ["Mon enfant est harcelé à l'école, que faire ?", "O meu filho sofre bullying na escola. O que faço?", "Ouça-o e diga-lhe que a culpa não é dele. Fale depois com o professor ou, no liceu, com o SePAS, a equipa de psicólogos da escola. O CePAS também recebe as famílias, de graça e em segredo. As crianças podem ligar para o 116 111, sem dizer o nome. Em perigo imediato, chame a polícia."]]
  },
  impots_classes: {
    fichier: "classes-de-imposto", titre: "Classes de imposto", seo: "Classes de imposto no Luxemburgo: 1, 1a e 2, casais e segundo salário", theme: "Dinheiro e impostos",
    resume: "Só há três classes: 1, 1a e 2. Com o mesmo rendimento, a diferença entre a classe 1 e a classe 2 passa muitas vezes de mil euros por mês.",
    corps: [
      "Há três classes de imposto, e só três: não existe classe 1b, nem subclasses como 1a/1 ou 2/2, que desapareceram em 2008. A sua classe pesa mais no salário líquido do que muitas negociações com o patrão.",
      "A classe 2 é a dos casados e parceiros que declaram juntos: o rendimento é dividido por dois (splitting), o que baixa muito o imposto. Vale também, durante três anos, para quem ficou viúvo, se divorciou ou se separou.",
      "A classe 1a junta três situações, para quem não está na classe 2: os viúvos, quem tem uma redução de imposto por filhos, e quem já fez sessenta e quatro anos no início do ano fiscal. O imposto fica entre as outras duas classes, e a vantagem diminui quando o rendimento sobe. Atenção ao segundo caso: não é só para pais sozinhos, é para qualquer pessoa com redução de imposto por um filho que vive na sua casa.",
      "A classe 1 é para todos os outros: a maior parte dos solteiros sem filhos, e também um casal em que um dos dois ainda vive no estrangeiro.",
      { h: "Quando os dois trabalham" },
      "É o caso mais frequente e o que menos se compreende. Um casal que declara junto recebe uma só ficha de imposto principal (fiche de retenue), em geral para o salário mais alto e mais estável. O segundo salário tem uma ficha adicional com uma taxa fixa: 15 % na classe 2, 21 % na classe 1a, 33 % na classe 1.",
      "O essencial: esta taxa depende só da classe, nunca do rendimento real do casal. O seu patrão não conhece o salário do outro, e não o pode adivinhar pela taxa. Aplica apenas o que a administração lhe envia, agora por via eletrónica.",
      "Consequência: esta taxa fixa tira muitas vezes de menos, às vezes vários milhares de euros por ano. A diferença aparece na declaração conjunta, que calcula o imposto certo sobre os dois rendimentos.",
      { h: "Não deixar tudo para o acerto" },
      "Se lhe tiram demais, pode pedir uma taxa mais baixa, por escrito, com os recibos de salário dos três últimos meses dos dois. Se lhe tiram de menos, a ficha adicional não pode ter uma taxa mais alta: a administração pede então adiantamentos de três em três meses.",
      "Ou seja, no primeiro ano paga-se em geral a diferença de uma vez, depois passa a pagar-se aos poucos. Ponha dinheiro de lado: é a má surpresa mais comum dos casais com dois salários.",
      { h: "Se o cônjuge vive no estrangeiro" },
      "Um casal em que um dos dois ainda vive no estrangeiro fica por defeito na classe 1, bem menos favorável. Podem pedir juntos a declaração conjunta, se quem vive cá ganhar no Luxemburgo pelo menos 90 % dos rendimentos de trabalho do casal no ano. Faça as contas antes: pode dar vários milhares de euros por ano, a mais ou a menos.",
      { h: "Duas coisas que surpreendem" },
      "Ao imposto junta-se uma contribuição para o fundo de emprego de 7 %, que passa a 9 % acima de 150 000 euros de rendimento tributável nas classes 1 e 1a, ou de 300 000 euros na classe 2. Além disso, os rendimentos do estrangeiro que não pagam imposto no Luxemburgo contam para calcular a taxa dos rendimentos luxemburgueses. É por isso que a primeira declaração não dá muitas vezes o mesmo resultado que a simulação.",
      "Confirme por fim que a sua ficha de imposto existe. É feita automaticamente, em cerca de trinta dias úteis, e enviada ao patrão por via eletrónica: se nada chegar, contacte o serviço RTS. Sem ficha, o patrão tira o imposto pela classe 1, nunca abaixo de 33 %, e o acerto vem mais tarde.",
      { h: "A tabela de 2027, depois uma classe única em 2028" },
      "Até 31 de dezembro de 2026 vale a tabela em vigor desde 2025. A partir de 1 de janeiro de 2027, a lei do orçamento de 18 de dezembro de 2026 sobe os escalões cerca de 2,5 %, sem mudar as taxas: na classe 1, a parte sem imposto passa de 13 230 para 13 565 euros por ano. Com o mesmo salário, o imposto baixa um pouco. O simulador deste site conhece as duas tabelas.",
      "As três classes continuam durante todo o ano de 2027. Uma lei de 18 de novembro de 2026 substitui-as por uma classe única a partir de 1 de janeiro de 2028. Os casais casados antes dessa data poderão guardar a tabela da classe 2 durante vinte e cinco anos, ou escolher o imposto individual, de forma definitiva."],
    aRetenir: ["Com um rendimento alto, a classe 2 muda tudo.", "Sem ficha de imposto ao fim de trinta dias úteis: contactar o serviço RTS.", "Os rendimentos do estrangeiro sem imposto cá contam mesmo assim para a taxa."],
    faq: [
      ["C'est quoi la fiche de retenue d'impôt ?", "O que é a ficha de imposto (fiche de retenue)?", "É o cartão de imposto: diz ao patrão a sua classe e a taxa a tirar do salário. É enviada sozinha quando começa um emprego e chega em cerca de trinta dias úteis, pelo correio ou no MyGuichet. Não recebeu nada? Contacte o serviço RTS do seu município e avise o patrão."],
      ["Quelle classe d'impôt pour un parent seul ?", "Que classe tem um pai ou uma mãe sozinhos?", "A classe 1a, se a criança vive consigo. Pode juntar-se um crédito de imposto para famílias monoparentais, a pedido. Quem vive num país vizinho tem de pedir primeiro para ser tratado como residente."],
      ["Pourquoi la déclaration se solde-t-elle souvent par un montant à payer ?", "Porque tenho de pagar depois da declaração?", "Porque a taxa fixa do segundo salário tira muitas vezes de menos. A declaração conjunta calcula o imposto certo sobre os dois rendimentos. Nos anos seguintes, a administração pede adiantamentos de três em três meses."],
      ["Un divorce ou un décès fait-il changer de classe d'impôt immédiatement ?", "Um divórcio ou uma morte muda logo a classe?", "Não. Durante três anos, quem se divorciou, se separou ou ficou viúvo continua na classe 2. Depois passa para a classe 1 ou 1a, conforme a situação."]]
  },
  nationalite: {
    fichier: "nacionalidade-luxemburguesa", titre: "Nacionalidade luxemburguesa", seo: "Nacionalidade luxemburguesa: condições, exame de língua e dupla nacionalidade", theme: "Instalar-se",
    resume: "Pode ter duas nacionalidades, mas é preciso viver cá há vários anos e passar um exame de língua.",
    corps: [
      "O Luxemburgo aceita a dupla nacionalidade: para se tornar luxemburguês não tem de deixar a sua nacionalidade de origem. É uma diferença importante em relação a outros países, e muita gente que vive cá há muito tempo interessa-se por isso.",
      "O caminho principal é a naturalização. É preciso ser maior de idade e viver legalmente no Luxemburgo há pelo menos cinco anos, o último sem interrupção. Também tem de passar o exame de luxemburguês e seguir o curso « Vivre ensemble au Grand-Duché de Luxembourg », ou passar o exame sobre esse curso. O pedido entrega-se em pessoa no município onde vive, e é gratuito. Há outros caminhos conforme a família, por exemplo para crianças nascidas no Luxemburgo ou para quem tem um antepassado luxemburguês.",
      "Uma pessoa condenada a uma pena de prisão de certa duração pode ver o pedido recusado. Confirme as condições na página oficial antes de juntar os papéis, e comece cedo pela língua: é o que demora mais a preparar."],
    aRetenir: ["Dupla nacionalidade aceite.", "Exame de luxemburguês e curso « Vivre ensemble ».", "Cinco anos de residência legal, o último sem interrupção."],
    faq: [
      ["L'examen de luxembourgeois pour la nationalité, quel niveau et quel prix ?", "Que nível e que preço tem o exame de luxemburguês?", "A inscrição custa 75 euros, que podem ser devolvidos em certas condições. É preciso o nível A2 para falar e B1 para compreender. Tem de ter metade dos pontos na parte oral, ou em média nas duas provas. Inscreva-se no site do instituto de línguas (INLL) e siga também o curso « Vivre ensemble », que é gratuito."],
      ["Peut-on devenir luxembourgeois sans réussir l'examen de langue ?", "Posso ser luxemburguês sem passar o exame de língua?", "Sim, em certos casos: depois de 20 anos de residência, basta um curso de luxemburguês de 24 horas. Há outros casos: sete anos de escola no Luxemburgo, ou um pai, mãe ou avô luxemburguês. Se é casado com uma pessoa luxemburguesa, o exame é preciso, mas não se pede tempo de residência se vive cá. O pedido faz-se no seu município."],
      ["Mon enfant est né au Luxembourg, est-il luxembourgeois ?", "O meu filho nasceu no Luxemburgo. É luxemburguês?", "Sim, logo à nascença, se um dos pais for luxemburguês ou também tiver nascido cá. Senão, passa a sê-lo automaticamente aos 18 anos, com duas condições: ter vivido cá legalmente os últimos 5 anos, e um dos pais viver cá legalmente há pelo menos 12 meses quando ele nasceu."]]
  },
  titre_sejour: {
    fichier: "autorizacao-de-residencia", titre: "Vir de um país fora da União Europeia", seo: "Brasil, Cabo Verde, Angola: visto e autorização de residência no Luxemburgo", theme: "Instalar-se",
    resume: "O visto antes de partir, a autorização de residência depois de chegar, e depois mudar de patrão, trazer a família e renovar.",
    corps: [
      "Este guia é para quem não tem a nacionalidade de um país da União Europeia, da Islândia, do Listenstaine, da Noruega ou da Suíça, e vem por mais de 90 dias. Se tem também a nacionalidade portuguesa, é cidadão da União e estas regras não são para si. Há duas etapas, e a ordem conta: um pedido de visto feito já no Luxemburgo é recusado, salvo casos excecionais, por exemplo se já tiver cá uma autorização de residência.",
      { h: "Antes de partir: o visto D" },
      "Peça um visto de longa duração, o visto D, na embaixada do Luxemburgo ou da Bélgica. Diga que autorização quer: trabalhador, estudante, membro da família. É preciso, entre outras coisas, um passaporte, um registo criminal com menos de três meses e, para um emprego, o contrato assinado e os diplomas. Conte muitas vezes com vários meses. Antes, o patrão tem de declarar o posto à ADEM e obter um certificado que o autoriza a contratar fora da União.",
      { h: "Ao chegar: três passos" },
      "Declare a sua chegada no município no prazo de 3 dias. Depois faça o controlo médico: uma consulta e um teste da tuberculose. Por fim peça a autorização de residência (titre de séjour), no MyGuichet ou por correio, o mais tardar três meses antes de acabar o visto D. Custa 80 euros.",
      { h: "O cartão azul europeu" },
      "É a autorização para empregos muito qualificados. O contrato tem de durar pelo menos seis meses e dar um salário bruto anual de pelo menos 65 652 euros. Também é preciso provar as qualificações.",
      { h: "Mudar de patrão, ou perder o emprego" },
      "Com a primeira autorização de trabalhador, não pode mudar de patrão nos primeiros seis meses, salvo violação grave das condições de trabalho. Depois, avise a direção da imigração antes de mudar: ela tem 30 dias para se opor, e tem de esperar esse prazo. Depois da primeira renovação, já não é preciso.",
      "Se perder o emprego, avise também a imigração. Não o fazer pode custar-lhe a autorização de residência.",
      { h: "Trazer a família" },
      "Podem juntar-se a si o cônjuge ou parceiro registado, com mais de 18 anos, e os filhos solteiros com menos de 18 anos. É preciso mostrar um rendimento estável e uma casa adequada, com um contrato que diga a área. O pedido também se faz na embaixada, antes de partir. Para pais a seu cargo, são precisos em princípio 12 meses de residência legal.",
      "Se é da família de um cidadão da União Europeia, as regras são outras.",
      { h: "Renovar, e depois ficar" },
      "Peça a renovação o mais tardar dois meses antes do fim. A nova autorização de trabalhador dura até quatro anos. Se acabar enquanto o pedido está a ser tratado, pode ficar e continuar a trabalhar até à resposta. Depois de cinco anos de residência legal sem interrupção, pode pedir o estatuto de residente de longa duração."],
    aRetenir: ["O visto D pede-se antes de partir, não no Luxemburgo.", "Município em 3 dias, depois controlo médico, depois autorização de residência.", "Novo patrão ou desemprego: avisar a imigração."],
    faq: [
      ["Venu avec un visa de touriste, puis-je chercher du travail et rester ?", "Vim como turista. Posso procurar trabalho e ficar?", "Um visto de curta duração dá 90 dias no máximo em cada 180, para visitar, sem trabalhar. Mesmo um emprego de menos de três meses pede uma autorização de trabalho obtida antes. Para viver e trabalhar cá, quem não é europeu pede em princípio a autorização no seu país, antes de vir."],
      ["Avec un titre de séjour d'un autre pays de l'Union, puis-je travailler au Luxembourg ?", "Tenho autorização de residência de Portugal. Posso trabalhar no Luxemburgo?", "Em regra, não diretamente. A regra é a mesma para a autorização de qualquer outro país da União: é preciso um contrato e um visto D luxemburguês, pedido antes de acabar a sua autorização atual, e demora muitas vezes vários meses. Se ela acabar antes da resposta, tem de esperar no seu país de origem."],
      ["Mon partenaire n'est pas européen et nous ne sommes pas mariés, peut-il venir ?", "O meu parceiro não é europeu e não somos casados. Pode vir?", "Sim, se você é cidadão da União Europeia ou luxemburguês e a relação for provada como duradoura. As provas mais fortes: ter vivido juntos legalmente pelo menos um ano sem interrupção, ou ter um filho em comum. Nenhum dos dois pode ser casado ou estar numa união com outra pessoa."],
      ["Mon conjoint peut-il travailler avec un titre de séjour « membre de famille » ?", "O meu cônjuge pode trabalhar com a autorização « membro da família »?", "Sim, por conta de outrem ou por conta própria, sem pedir outra autorização de trabalho. É o que diz o serviço público de emprego."],
      ["Comment inviter un proche qui a besoin d'un visa ?", "Como convido um familiar que precisa de visto?", "Assina um termo de responsabilidade (engagement de prise en charge): promete pagar a estadia, os cuidados de saúde e o regresso. Faz-se no MyGuichet, ou em papel com assinatura reconhecida, com os três últimos recibos de salário. Vale seis meses. Ajuda o pedido de visto, mas não o garante: o familiar tem também de ter um seguro de viagem de 30 000 euros."],
      ["Comment faire venir ma famille au Luxembourg ?", "Como trazer a minha família para o Luxemburgo?", "Se vem de um país fora da União Europeia, o seu cônjuge e os seus filhos com menos de 18 anos podem pedir um visto de reagrupamento familiar antes de partir. É preciso um rendimento estável e uma casa adequada. Se é cidadão da União, aplicam-se outras regras."],
      ["Mon visa est refusé, comment faire un recours ?", "O meu visto foi recusado. Como recorrer?", "Tem três meses depois de receber a decisão para recorrer ao tribunal administrativo, através de um advogado. Leia bem a carta: ela dá os motivos e explica como contestar. Se só falta um documento, pode ser mais simples entregar um novo pedido completo."]]
  },
  probleme_travail: {
    fichier: "problema-no-trabalho", titre: "Um problema no trabalho", seo: "Problema no trabalho no Luxemburgo: assédio, gravidez, acidente, domingo", theme: "Em caso de dificuldades",
    resume: "Assédio, gravidez, acidente, trabalho ao domingo, recibo de salário em falta: os seus direitos e com quem falar.",
    corps: [
      "Guarde tudo por escrito, com as datas. Fale primeiro com a delegação do pessoal, depois com a Inspeção do Trabalho, a ITM.",
      { h: "Assédio moral" },
      "É um comportamento que se repete e que fere a sua dignidade ou a sua saúde. Avise o patrão por escrito: ele tem de acabar com isso logo, sem que as medidas o prejudiquem a si. Se não fizer nada, você ou a delegação do pessoal podem recorrer à ITM.",
      "Um despedimento por vingança é nulo. Tem 15 dias para pedir ao presidente do tribunal do trabalho que o declare.",
      { h: "Grávida" },
      "O patrão não a pode despedir a partir do momento em que um médico confirma a gravidez e até doze semanas depois do parto. Se a carta chegar antes dessa confirmação, tem oito dias para enviar um certificado por carta registada. Depois, 15 dias para pedir ao tribunal do trabalho que anule o despedimento.",
      { h: "Acidente no trabalho ou no caminho" },
      "Avise logo o patrão. É ele que declara o acidente ao seguro de acidentes, a Association d'assurance accident. Se não o fizer, pode reclamar diretamente junto dela, no prazo de um ano. O caminho normal entre casa e trabalho está coberto, também o desvio para deixar um filho ou para uma boleia regular. Vale também para quem vive num país vizinho e está segurado no Luxemburgo.",
      { h: "Trabalho ao domingo" },
      "Cada hora ao domingo é paga com mais 70 %. Tem também direito a descanso: um dia inteiro se trabalhou mais de quatro horas, meio dia se trabalhou menos. Exceção: nos hotéis, restaurantes e cafés, e na agricultura, a lei dá em vez disso dois dias de férias a mais, a partir de vinte domingos trabalhados no ano. A sua convenção coletiva pode ser melhor.",
      { h: "Sem recibo de salário" },
      "O patrão tem de lhe dar todos os meses um recibo exato e detalhado: horas, taxas e valores. No fim do contrato, tem cinco dias para dar o último e pagar o que falta."],
    aRetenir: ["Grávida e despedida: 8 dias para enviar o certificado, 15 dias para ir ao tribunal.", "Acidente, mesmo no caminho: avisar logo o patrão.", "Domingo: mais 70 % e um descanso, exceto em hotéis, restaurantes e agricultura."],
    faq: [
      ["Je subis un harcèlement au travail, que faire ?", "Sofro assédio no trabalho. O que faço?", "Anote os factos e as datas, e avise o patrão por escrito: ele tem de acabar com o assédio imediatamente. Fale com a delegação do pessoal. Se nada mudar, recorra à Inspeção do Trabalho (ITM)."],
      ["Suis-je protégée contre le licenciement si je suis enceinte ?", "Estou grávida. Podem despedir-me?", "Não, desde que um médico confirme a gravidez e até doze semanas depois do parto. Se a carta chegou antes, envie um certificado por carta registada no prazo de oito dias. Tem depois 15 dias para pedir ao tribunal do trabalho que anule o despedimento."],
      ["Que faire après un accident du travail ou de trajet ?", "Tive um acidente no trabalho ou no caminho. O que faço?", "Avise logo o patrão: é ele que o declara ao seguro de acidentes. Se não o fizer, pode reclamar você mesmo no prazo de um ano. O caminho normal entre casa e trabalho está coberto, também para quem vive num país vizinho."]]
  },
  maladie: {
    fichier: "baixa-por-doenca", titre: "Baixa por doença", seo: "Baixa por doença no Luxemburgo: certificado, prazos, salário e saídas", theme: "Trabalho",
    resume: "Avise o patrão no primeiro dia e entregue o certificado até ao terceiro. O salário continua, depois paga a CNS.",
    corps: [
      "Quando fica doente há duas regras simples, e não as respeitar sai caro. Primeira: avise o patrão no próprio dia, por telefone, e-mail ou através de alguém próximo. Segunda: o certificado médico tem de lhe chegar o mais tardar no terceiro dia de ausência. Respeite as duas: é isso que o protege sem falhas contra o despedimento.",
      { h: "O certificado e os prazos" },
      "Para um ou dois dias, a lei só pede que avise no primeiro dia: o certificado é exigido a partir do terceiro dia, salvo se o patrão o pedir logo no primeiro. A partir de três dias, o certificado tem também de seguir para a caixa de saúde, a Caisse nationale de santé (CNS), antes do fim do terceiro dia útil de baixa; conta o carimbo do correio. Se a baixa começa numa segunda-feira, envie até quarta-feira.",
      "O certificado tem várias partes: uma para a caixa, outra para o patrão. Envie cada uma sem esperar pelo fim da baixa, e faça o mesmo a cada prolongamento. Num internamento de urgência, tem oito dias para entregar o certificado ao patrão. Vá ao médico a tempo: se ele recuar a data mais de dois dias, a caixa só conta a partir do dia em que o certificado foi feito. Um envio atrasado dá um aviso, e uma multa até 750 euros se se repetir.",
      { h: "Quem paga, e até quando" },
      "No início, o patrão continua a pagar o salário completo, até ao fim do mês em que chega ao 77.º dia de baixa, contado num período de dezoito meses. Contam todos os dias do calendário, também fins de semana e feriados, e as baixas somam-se: várias curtas pesam tanto como uma longa.",
      "Depois paga a CNS, diretamente a si. O valor não pode ser menor do que o salário social mínimo nem maior do que cinco vezes esse salário. Na mudança, o dinheiro pode atrasar algumas semanas, até a caixa receber os dados do salário.",
      "Tem direito a 78 semanas no máximo, num período de 104 semanas. Quando esse direito acaba, o contrato termina automaticamente, sem despedimento nem aviso prévio. Se a baixa se prolonga, não espere por essa data: veja com o médico e a caixa outras soluções, como voltar aos poucos, mudar de função ou uma pensão de invalidez.",
      { h: "A proteção contra o despedimento" },
      "Se avisou no primeiro dia e entregou o certificado até ao terceiro, o patrão não o pode despedir durante a baixa, até 26 semanas a contar do primeiro dia. Um despedimento nesse período é abusivo. Uma só das duas coisas já dá proteção, com um limite: se avisou mas o certificado não chega em três dias, a proteção acaba ao fim desses três dias. E esquecer uma delas pode ser visto como negligência, às vezes até justificar um despedimento com aviso prévio. Depois de 26 semanas seguidas, o patrão pode voltar a despedir.",
      { h: "Saídas e controlos" },
      "As regras são rígidas e valem mesmo com um certificado do estrangeiro. Nos primeiros cinco dias não pode sair, exceto para tratamentos e refeições nos casos previstos. A partir do sexto dia, e só se o médico o escreveu no certificado, pode sair entre as 10 e as 12 horas e entre as 14 e as 18 horas.",
      "A CNS pode controlá-lo em casa desde o primeiro dia, entre as 8 e as 21 horas. Se fica noutra morada, declare-a. Para ir ao estrangeiro é preciso autorização da caixa antes, dada só em alguns casos. A CNS quer o pedido pelo menos uma semana antes de partir, o Guichet.lu escreve três semanas: conte com três semanas. Ir descansar para casa da família sem autorização pode fazer perder o subsídio: é um erro frequente."],
    aRetenir: ["Filho doente: 12 dias por criança antes dos 4 anos, 18 dias dos 4 aos 12 anos, com certificado médico.", "Avisar o patrão no primeiro dia, certificado até ao terceiro.", "Salário pago até ao fim do mês do 77.º dia, depois paga a CNS.", "Não sair nos primeiros cinco dias, e não ir ao estrangeiro sem acordo da CNS."],
    faq: [
      ["Mon enfant est malade, puis-je rester à la maison ?", "O meu filho está doente. Posso ficar em casa?", "Sim, com certificado médico, se mais ninguém puder ficar com ele. Cada um dos pais tem 12 dias por criança com menos de 4 anos, e depois 18 dias dos 4 aos 12 anos. Dos 13 aos 17 anos são 5 dias, só se a criança estiver internada. Os dois pais não os podem tirar ao mesmo tempo."],
      ["Peut-on être licencié pendant un arrêt maladie ?", "Podem despedir-me durante a baixa?", "Não, durante 26 semanas a contar do início, se avisou no primeiro dia ou se o patrão recebeu o certificado até ao terceiro. Faça as duas coisas: sem certificado em três dias, a proteção acaba depois desses três dias."],
      ["Ai-je le droit de sortir ou de partir à l'étranger pendant un arrêt maladie ?", "Posso ir ao meu país durante a baixa?", "Só com autorização da CNS. Peça-a três semanas antes de partir: a CNS escreve pelo menos uma semana, o Guichet.lu três. No Luxemburgo, não pode sair nos primeiros cinco dias. Depois, se o médico o autorizou no certificado, pode sair das 10 às 12 horas e das 14 às 18 horas."],
      ["Je suis épuisé par mon travail, je pense au burn-out : que faire ?", "Estou esgotado do trabalho. Pode ser burnout. O que faço?", "Fale primeiro com o seu médico: só ele pode avaliar e decidir uma baixa. Avise o patrão no mesmo dia e envie o certificado à CNS e ao patrão até ao terceiro dia. A página da Inspeção do Trabalho descreve os sinais e diz com quem falar, em francês."]]
  },
  frontalier: {
    fichier: "trabalhador-fronteirico", titre: "Viver em França, na Bélgica ou na Alemanha", seo: "Trabalhador fronteiriço no Luxemburgo: impostos, teletrabalho, saúde", theme: "Instalar-se",
    resume: "Quase metade dos trabalhadores vive do outro lado. O salário paga imposto no Luxemburgo, mas o teletrabalho, a saúde e a escola dependem do país onde vive.",
    corps: [
      "Trabalhar no Luxemburgo não obriga a viver cá, e quase metade dos trabalhadores faz essa escolha: mais de duzentas mil pessoas passam a fronteira todas as manhãs, sobretudo de França, depois da Bélgica e da Alemanha. A renda é a primeira razão, e a diferença é real. Mas passar a fronteira muda também uma parte da sua vida administrativa.",
      { h: "O salário paga imposto no Luxemburgo" },
      "Os acordos fiscais com a França, a Bélgica e a Alemanha dizem todos o mesmo: um salário paga imposto onde se trabalha. O imposto é tirado do salário luxemburguês como a um residente.",
      "O seu país de residência não cobra imposto outra vez sobre esse salário, mas conta com ele para calcular a taxa dos seus outros rendimentos, como uma renda que recebe ou o salário do cônjuge. Por isso tem de declarar o salário luxemburguês também no país onde vive, mesmo sem pagar lá. Muitos só o descobrem no ano seguinte.",
      { h: "Casado: classe 1, salvo se pedir outra coisa" },
      "Um casal que vive fora do Luxemburgo fica automaticamente na classe 1. Para a classe 2 é preciso pedir para ser tratado como residente (assimilation), na declaração de impostos, modelo 100, assinada pelos dois, ou no MyGuichet. O crédito de imposto para famílias monoparentais também só se dá com esse pedido.",
      "É possível se um dos dois cumprir uma condição: pelo menos 90 % dos seus rendimentos mundiais são tributáveis no Luxemburgo, ou os rendimentos líquidos que cá não são tributados ficam abaixo de 13 000 euros. Para quem vive na Bélgica, basta também que mais de 50 % dos rendimentos profissionais do casal sejam tributáveis no Luxemburgo. Em troca, os rendimentos do estrangeiro contam para a taxa: não pagam imposto cá, mas podem fazê-la subir.",
      { h: "O teletrabalho tem dois limites diferentes" },
      "É o que mais surpreende: duas regras aplicam-se ao mesmo tempo ao mesmo dia passado em casa.",
      "O primeiro limite é fiscal: 34 dias por ano, igual para França, Bélgica e Alemanha. Até lá, o Luxemburgo cobra imposto sobre o salário inteiro. Acima disso, deixa de cobrar sobre a parte ganha fora. Não conta só o teletrabalho: uma viagem de trabalho ou uma formação fora do Luxemburgo também contam, e um dia incompleto conta como um dia. É a regra do setor privado; a função pública tem a sua.",
      "O segundo limite é social. Decide em que país desconta, e conta-se em parte do tempo de trabalho, não em dias. Um acordo europeu permite ficar na segurança social luxemburguesa e trabalhar em casa, se ficar abaixo dessa parte e fizer o pedido. Se passar, tudo muda para o país onde vive: caixa de saúde, abonos e reforma ao mesmo tempo.",
      "Os dois limites são independentes: pode respeitar um e passar o outro. O limite social confirma-se no Centre commun de la sécurité sociale (CCSS): este guia não o copia.",
      { h: "Saúde, abonos, escola" },
      "Desconta no Luxemburgo e está inscrito na Caisse nationale de santé (CNS). Para se tratar perto de casa, peça à CNS o documento S1, ou o formulário BL1 se vive na Bélgica, que o inscreve na caixa do seu país. Fica então coberto dos dois lados da fronteira.",
      "O abono de família é pago pela Caisse pour l'avenir des enfants, por trabalhar no Luxemburgo. Se o seu país também paga um abono pela mesma criança, os dois não se somam livremente: as regras europeias dizem quem paga primeiro, e o outro país completa a diferença se for mais generoso.",
      "A escola é a do país onde vive, com o seu calendário, línguas e férias. Quem hesita entre os dois lados compara duas escolas, e não só duas rendas. Muitas vezes é isso que decide.",
      { h: "O que muda no orçamento" },
      "Segundo os índices do Eurostat, a alimentação, a roupa e as telecomunicações são mais baratas nos países vizinhos, enquanto a energia, os combustíveis e o tabaco são mais baratos no Luxemburgo.",
      "O trajeto mede-se em tempo, não em quilómetros. As estradas para a capital ficam cheias de manhã, e uma terra a quarenta quilómetros com comboio direto pode ficar mais perto, em tempo, do que outra a vinte quilómetros pela autoestrada."],
    aRetenir: ["O salário paga imposto no Luxemburgo, mas também se declara no país onde vive.", "Casado e não residente: classe 1 automática, classe 2 só a pedido.", "Dois limites de teletrabalho: um fiscal de 34 dias por ano, outro social em parte do tempo.", "O documento S1, ou BL1 na Bélgica, dá acesso aos médicos do país onde vive.", "A escola segue o país onde vive, os abonos coordenam-se entre os dois."],
    faq: [
      ["Vaut-il mieux habiter au Luxembourg ou de l'autre côté de la frontière ?", "É melhor viver no Luxemburgo ou do outro lado?", "A renda é mais baixa do outro lado, e o salário continua a pagar imposto no Luxemburgo. Em troca tem o trajeto, duas administrações, limites de teletrabalho, e o desemprego é pago pelo seu país. Um casal fica também na classe 1, salvo pedido. Compare com uma renda e um tempo de trajeto reais."],
      ["Je suis frontalier, puis-je voir un médecin dans mon pays ?", "Posso ir ao médico no país onde vivo?", "Sim. Peça à CNS o documento S1, ou o formulário BL1 se vive na Bélgica. Inscreve-o na caixa do seu país: fica coberto dos dois lados da fronteira."],
      ["J'habite en France : dois-je déclarer mon compte luxembourgeois ?", "Vivo em França. Tenho de declarar a conta luxemburguesa?", "Sim, todos os anos, com os seus rendimentos. É preciso uma declaração por cada conta aberta, usada ou fechada no estrangeiro: é o formulário 3916. Um seguro de vida luxemburguês também se declara."],
      ["J'ai un emploi au Luxembourg et un petit travail dans mon pays : quelle sécurité sociale ?", "Tenho um emprego no Luxemburgo e um pequeno no meu país. Onde desconto?", "Num só país, para os dois empregos. Se faz pelo menos 25 % do tempo de trabalho ou do salário no país onde vive, é esse país que o segura, mesmo para o emprego luxemburguês. Avise a segurança social do seu país antes de começar: é ela que decide. O patrão também tem de saber."]]
  },
  assurance_sante: {
    fichier: "seguro-de-saude", titre: "O que a saúde custa, e o seguro complementar", seo: "Saúde no Luxemburgo: reembolsos, dentista, óculos e seguro complementar", theme: "Saúde",
    resume: "O seguro complementar é facultativo, mas cobre o que a caixa não paga: quarto individual, dentista e óculos.",
    corps: [
      "O seguro de saúde obrigatório cobre o essencial, mas deixa uma parte por pagar em três pontos: o quarto individual no hospital, os tratamentos dentários caros e os óculos. É isso que cobre um seguro complementar privado, vendido pelas seguradoras e pelas mutualidades.",
      "Não é obrigatório, e depende da sua situação. Uma pessoa jovem sem problemas de dentes pode passar anos sem ele. Uma família com filhos que precisam de aparelho, ou quem quer mesmo um quarto só para si, recupera depressa o dinheiro.",
      { h: "O período de espera, a primeira coisa a verificar" },
      "A maior parte dos contratos tem um período de espera (délai de carence) em que certas garantias ainda não funcionam: muitas vezes vários meses para o dentista, às vezes mais para os aparelhos. Faça o contrato à chegada, antes de precisar. Alguns pedem também um questionário médico ou excluem doenças que já tinha: leia essa parte antes de assinar.",
      { h: "Comparar os limites, não o preço por mês" },
      "Dois contratos com o mesmo preço podem pagar um o dobro do outro. Veja o limite anual por tipo de tratamento, sobretudo dentista e óculos, quanto paga do quarto individual e durante quanto tempo, e se há um limite total.",
      "Veja também se cobre tratamentos no estrangeiro. É importante para uma família que acabou de chegar e que ainda vai ao médico no seu país nos primeiros anos.",
      { h: "Uma particularidade" },
      "Ao contrário dos seguros de casa ou de carro, o seguro de saúde complementar não tem a ficha europeia normalizada de duas páginas que ajuda a comparar. É preciso ler as condições gerais e a tabela de garantias."],
    aRetenir: ["Fazer o contrato à chegada, por causa do período de espera.", "Comparar os limites por tratamento, não o preço.", "Verificar se cobre tratamentos no estrangeiro."],
    faq: [
      ["Combien est remboursé un rendez-vous chez le médecin ?", "Quanto se recebe de volta de uma consulta?", "88 % da tarifa oficial para um adulto, 100 % antes dos 18 anos, 80 % se o médico for a sua casa. Em geral paga tudo e a CNS devolve depois. Se o médico tiver o pagamento imediato direto, só paga a sua parte."],
      ["Les soins chez le dentiste sont-ils remboursés ?", "O dentista é reembolsado?", "Sim: 88 % da tarifa oficial para um adulto, 100 % antes dos 18 anos. A limpeza é paga duas vezes por ano. As próteses e os aparelhos seguem outras regras, com orçamento: pergunte antes de começar."],
      ["Mon conjoint ne travaille pas, a-t-il l'assurance maladie avec moi ?", "O meu cônjuge não trabalha. Está segurado comigo?", "Sim, sem pagar mais, se são casados ou parceiros registados e se não tiver seguro próprio. Mas não é automático: peça à CNS, pelo (+352) 2757-1 ou pelo formulário de contacto. Se vive num país vizinho, decidem as regras desse país."],
      ["Je n'ai pas de travail, comment avoir une assurance maladie ?", "Não tenho trabalho. Como tenho seguro de saúde?", "Veja primeiro se o seu cônjuge o pode segurar gratuitamente. Senão, peça o seguro voluntário ao CCSS: custa 155,19 € por mês. Se acabou de perder o seguro, faça o pedido no prazo de 3 meses. Se nunca esteve segurado cá, os tratamentos dos 3 primeiros meses não são pagos."],
      ["Combien coûte un séjour à l'hôpital ?", "Quanto custa estar internado?", "Num quarto normal paga 26,79 € por dia, durante 30 dias por ano no máximo. É grátis antes dos 18 anos, e nos 12 primeiros dias de um parto. Num quarto individual paga o suplemento, e os médicos podem pedir mais 66 %."],
      ["Suis-je couvert si je tombe malade en vacances à l'étranger ?", "Estou coberto se ficar doente em férias no meu país?", "Sim na União Europeia, na Noruega, na Islândia, no Listenstaine e na Suíça, e também na Macedónia, no Montenegro, na Sérvia e no Reino Unido, com o cartão europeu de seguro de doença. Verifique a data antes de partir e peça-o pelo menos três semanas antes. Para outros países, veja antes o que a CNS paga."]]
  },
  banque: {
    fichier: "banco", titre: "Banco e pagamentos", seo: "Abrir conta num banco no Luxemburgo: documentos, caução e LuxTrust", theme: "Dinheiro e impostos",
    resume: "Uma conta luxemburguesa não é obrigatória, mas ajuda na caução da casa e na identidade digital.",
    corps: [
      "Pela lei, um IBAN europeu chega para receber o salário e pagar a renda: é proibido recusar uma conta de outro país da zona SEPA. Na prática, há duas razões para abrir uma conta no Luxemburgo. A primeira é a caução da casa, que os bancos estrangeiros em geral não dão. A segunda é o LuxTrust, a chave digital para os serviços do Estado, muitas vezes grátis para clientes de um banco local e paga se for pedida diretamente.",
      "Para abrir conta é preciso um documento de identidade, um comprovativo de morada e, quase sempre, o contrato de trabalho. Os principais bancos são a Spuerkeess, o banco do Estado, a BIL, a BGL BNP Paribas, a ING e a Banque Raiffeisen.",
      "Compare os preços antes de escolher, porque mudam muito de um banco para outro. Veja o custo da conta, dos cartões e das transferências, e se fica mais barato quando recebe lá o salário."],
    aRetenir: ["Um IBAN SEPA estrangeiro não pode ser recusado para o salário.", "Na prática, a conta local é precisa para a caução da casa.", "Abrir a conta antes de assinar um contrato de arrendamento."],
    faq: [
      ["Je me suis fait arnaquer sur internet, que faire ?", "Fui burlado na internet. O que faço?", "Depressa, bloqueie o cartão: 49 10 10, e depois ligue ao banco. Mude as palavras-passe. Se alguém teve acesso ao seu computador, desligue a internet e apague o programa que o fez instalar. Guarde as mensagens, os números e a morada do site, e apresente queixa à polícia, mesmo por uma quantia pequena."],
      ["J'ai signé un crédit à la consommation, puis-je changer d'avis ?", "Assinei um crédito. Posso voltar atrás?", "Sim, durante 14 dias, sem dar razões. Escreva por carta registada para ter uma prova, e devolva o dinheiro recebido. Depois desse prazo pode sempre pagar mais cedo, tudo ou uma parte. Antes de assinar, compare a taxa anual com tudo incluído de vários bancos."]]
  },
  transport: {
    fichier: "transportes-gratuitos", titre: "Transportes públicos gratuitos", seo: "Transportes gratuitos no Luxemburgo: o que se paga e o que não se paga", theme: "Deslocar-se",
    resume: "Gratuitos em todo o país desde março de 2020, mas nem todos os municípios são bem servidos.",
    corps: [
      "Desde 1 de março de 2020, os autocarros, elétricos e comboios em segunda classe são gratuitos para todos, em todo o país, sem bilhete. Quem vive do outro lado da fronteira também aproveita, mas só na parte luxemburguesa do trajeto. Duas coisas continuam a ser pagas: a primeira classe dos comboios e o trajeto para lá da fronteira.",
      "A primeira classe custa 3 euros por duas horas, 6 euros por dia, 60 euros por mês ou 500 euros por ano. Nos autocarros RegioZone que passam a fronteira, conte 3 euros por duas horas, 5 euros por dia, 40 euros por mês ou 360 euros por ano. O bilhete compra-se antes de entrar, na aplicação CFL go ou nas máquinas dos CFL. No comboio, a segunda classe é gratuita até Athus, Audun-le-Tiche e Volmerange-les-Mines.",
      "Para uma família, a poupança é grande, e pode evitar comprar um segundo carro. Mas é preciso haver ligações: a rede é boa à volta da capital e ao longo das linhas de comboio, e bem mais fraca no campo, onde o carro é muitas vezes indispensável.",
      "Antes de escolher um município, veja os horários da paragem mais próxima às horas de que precisa, e não só se há uma linha. Há também parques à entrada da cidade (P+R), gratuitos nas primeiras 24 horas no Bouillon e em Kockelscheuer, para deixar o carro e seguir de transportes."],
    aRetenir: ["Gratuito em todo o país em segunda classe, sem bilhete.", "Pagos: a primeira classe e o trajeto para lá da fronteira.", "Ver as ligações reais antes de escolher um município.", "Pode evitar a compra de um segundo carro."],
    faq: [["Les transports publics sont-ils vraiment gratuits ?", "Os transportes públicos são mesmo gratuitos?", "Sim, desde março de 2020, em todo o país e para todos, também para quem vive do outro lado da fronteira, na parte luxemburguesa do trajeto. Continuam a pagar-se a primeira classe dos comboios e o trajeto para lá da fronteira."],
      ["Peut-on vivre au Luxembourg sans voiture ?", "Pode-se viver no Luxemburgo sem carro?", "Sim, na capital, à volta dela e ao longo das linhas de comboio. No campo é mais difícil. Antes de escolher casa, veja os horários da paragem mais próxima às horas de que precisa."],
      ["Où garer ma voiture sans payer cher à Luxembourg-Ville ?", "Onde estacionar barato na cidade do Luxemburgo?", "Deixe o carro num parque P+R à entrada da cidade e siga de autocarro ou elétrico, que são gratuitos. No P+R Bouillon as primeiras 24 horas são grátis, depois são 10 € por dia. No centro, um dia pode custar até 28 €."]]
  },
  permis: {
    fichier: "carta-de-conducao", titre: "Carta de condução", seo: "Carta de condução no Luxemburgo: carta portuguesa, brasileira ou de outro país", theme: "Deslocar-se",
    resume: "Uma carta europeia vale enquanto estiver válida. Uma carta de outro país tem de ser trocada nos doze meses.",
    corps: [
      "Uma carta de um país do Espaço Económico Europeu, como a portuguesa, é reconhecida no Luxemburgo enquanto for válida. Registá-la é facultativo, e trocá-la também, salvo em três casos: juntar uma categoria, uma restrição escrita na carta, ou recuperá-la depois de uma proibição de conduzir. As duas coisas são possíveis depois de 185 dias de residência.",
      "Uma carta de fora do Espaço Económico Europeu, como a brasileira ou a cabo-verdiana, tem de ser trocada por uma luxemburguesa (transcription). O pedido faz-se depois de 185 dias de residência e nos doze meses a seguir à instalação. Passado esse prazo, a carta deixa de valer no Luxemburgo e é preciso passar um exame, teórico e prático.",
      "Registar a carta europeia na SNCA, o serviço da circulação, tem uma vantagem: se a perder ou lha roubarem, recebe depressa uma segunda via. Sem registo, tem de pedir ao país que a passou, o que pode demorar semanas.",
      "O pedido faz-se por correio ao serviço das cartas de condução, ou em pessoa no balcão do Guichet.lu, não por e-mail nem no MyGuichet. Junte o formulário, uma cópia legível da carta, frente e verso, e uma cópia de um documento de identidade válido: chega para o registo. Para a troca é preciso também uma fotografia e um registo criminal luxemburguês (bulletin n° 4) com menos de três meses. Para uma carta de fora da Europa, junte ainda um certificado médico e um registo criminal do país de origem, os dois com menos de três meses, e a carta tem de estar válida. O registo é gratuito; a troca custa 30 euros."],
    aRetenir: ["Carta europeia reconhecida enquanto válida, sem obrigação de registo.", "Registo gratuito, por correio ou ao balcão.", "Carta de fora do Espaço Económico Europeu: troca obrigatória nos doze meses."],
    faq: [
      ["Mon permis vient d'un pays hors d'Europe, est-il valable ?", "A minha carta não é europeia. É válida?", "Sim, nos primeiros doze meses. Nesse prazo, e depois de 185 dias de residência, troque-a por uma luxemburguesa: 30 euros, sem exame para carro ou mota. Depois de doze meses já não vale aqui e é preciso passar um exame."],
      ["Combien de points sur mon permis, et comment en récupérer ?", "Quantos pontos tem a carta, e como os recupero?", "Tem 12 pontos. Sem nova infração durante 3 anos, volta a tê-los todos. Pode também fazer um curso de um dia em Colmar-Berg: devolve 3 pontos, uma vez de 3 em 3 anos. O saldo está no MyGuichet. A zero, não pode conduzir durante 12 meses."],
      ["Comment payer une amende de radar ?", "Como pago uma multa de radar?", "Pela internet, por Payconiq, por transferência ou numa esquadra, no prazo de 45 dias. O valor vai de 49 a 145 euros. Também pode contestar nesse prazo, por exemplo se era outra pessoa a conduzir. Sem resposta, uma carta registada dá-lhe mais 45 dias."]]
  },
  probleme_logement: {
    fichier: "problema-na-casa", titre: "Um problema com a minha casa", seo: "Problemas com o senhorio no Luxemburgo: obras, humidade, venda, fim do contrato", theme: "Em caso de dificuldades",
    resume: "Obras recusadas, bolor, casa à venda, fim do contrato, subarrendar: o que a lei diz ao inquilino.",
    corps: [
      "Arrenda uma casa e algo corre mal. A lei protege bastante bem o inquilino, desde que escreva e continue a pagar a renda: não cumprir as suas obrigações pode acabar com o contrato.",
      { h: "Obras, humidade, aquecimento" },
      "O senhorio tem de entregar a casa em bom estado e fazer todas as obras necessárias durante o contrato. Só a pequena manutenção é consigo. Ele responde também pelos defeitos que impedem de usar a casa, mesmo que não os conhecesse.",
      "Tire fotografias e envie uma carta registada com um prazo preciso. Se nada mudar, o juiz de paz do lugar da casa pode decidir. Se obras urgentes durarem mais de quarenta dias, a renda baixa na mesma proporção.",
      { h: "A casa é vendida" },
      "A venda não acaba com o seu contrato. O novo dono só lhe pode pedir para sair se quiser morar lá, ele ou um familiar. Tem de o escrever por carta registada nos três meses depois da compra, com um prazo de seis meses. Pode pedir ao juiz de paz que o prolongue, com saída o mais tardar doze meses depois da carta.",
      { h: "O contrato chega ao fim" },
      "Não tem de sair. O contrato continua sozinho, sem limite de tempo. O senhorio só lhe pode pôr fim para morar lá ele próprio ou um familiar próximo, se você não cumprir as suas obrigações, ou por outro motivo grave que tem de provar.",
      { h: "Subarrendar, partilhar" },
      "Subarrendar é permitido, salvo se o contrato o proibir, o que é frequente: leia-o outra vez. Para partilhar mesmo a casa, é preciso o acordo do senhorio e um acordo escrito entre todos. Todos respondem juntos pela renda. Quem sai avisa com três meses e procura um substituto."],
    aRetenir: ["Escrever por carta registada, guardar as provas, continuar a pagar a renda.", "Venda ou fim do contrato: não tem de sair logo.", "Se nada mexe: o juiz de paz do lugar da casa."],
    faq: [["Mon logement est vendu, dois-je partir ?", "A minha casa foi vendida. Tenho de sair?", "Não, a venda não acaba com o contrato. O novo proprietário só o pode terminar para lá viver, ele ou um familiar próximo. Tem de o escrever por carta registada nos três meses depois da compra, com seis meses de prazo."],
      ["Le chauffage ou une fuite d'eau, qui paie la réparation ?", "Aquecimento ou fuga de água: quem paga?", "O senhorio, para o telhado, o aquecimento, a casa de banho, os canos e tudo o que está gasto pelo tempo. O inquilino paga as pequenas reparações e a manutenção. Avise logo o senhorio por escrito, com fotografias. Se houver estragos, avise também o seu seguro."],
      ["Mon propriétaire peut-il entrer chez moi sans prévenir ?", "O senhorio pode entrar em minha casa sem avisar?", "Não. Pode ter uma cópia das chaves, mas só para uma urgência, como um incêndio ou uma grande fuga. Para uma visita ou obras, tem de combinar consigo. Também não lhe pode cortar a água, a luz ou o aquecimento."],
      ["On me refuse un logement à cause de mon origine, que faire ?", "Recusam-me uma casa por causa da minha origem. O que faço?", "É proibido: a lei de 28 de novembro de 2006 vale também para a habitação. Guarde os anúncios e as mensagens. O Centre pour l'égalité de traitement informa e aconselha as vítimas."],
      ["Mon voisin fait du bruit la nuit, que faire ?", "O vizinho faz barulho à noite. O que faço?", "Fale primeiro com ele, depois avise o senhorio ou o administrador do prédio. Se continuar, chame a polícia durante o barulho: o barulho noturno dá multa. Anote os dias e as horas."],
      ["Puis-je tondre ma pelouse le dimanche ?", "Posso cortar a relva ao domingo?", "Depende da comuna: leia o regulamento de polícia. Na cidade do Luxemburgo, as máquinas barulhentas são permitidas aos domingos e feriados das 10 h às 12 h e das 14 h às 18 h. Nos outros dias, são proibidas das 21 h às 8 h."],
      ["Qui doit enlever la neige du trottoir ?", "Quem tem de tirar a neve do passeio?", "Na cidade do Luxemburgo, quem ocupa o prédio, inquilinos incluídos. Limpe o passeio, ou ponha sal ou areia. Num prédio, todos são responsáveis, salvo se escolheram alguém. Se vive sozinho e tem mais de 65 anos, a Cidade pode fazê-lo por 50 euros por estação. Noutros lugares, pergunte à comuna."]]
  },
  violences: {
    fichier: "violencia", titre: "Violência: encontrar ajuda", seo: "Violência doméstica no Luxemburgo: números de ajuda, dia e noite", theme: "Em caso de dificuldades",
    resume: "Um número para falar dia e noite, um centro que acolhe, e o que a polícia pode fazer.",
    corps: [
      "Em perigo agora, ligue para a polícia: 113.",
      "Se alguém vê o seu telemóvel ou o seu computador, abra esta página em navegação privada, ou apague-a depois do histórico.",
      { h: "Falar com alguém, dia e noite" },
      "O 20 60 10 60 é a linha nacional para as vítimas de todas as violências. Responde 24 horas por dia, 7 dias por semana, às vítimas e a quem está perto delas.",
      { h: "Ser acolhido" },
      "O Centre national pour victimes de violences está aberto dia e noite desde maio de 2026, no 3A, Val Sainte-Croix, no Luxemburgo. Recebe toda a gente, seja qual for a idade ou o género. Há ajuda médica, psicológica e jurídica, e a polícia se a pedir. Todas as semanas há consultas jurídicas gratuitas.",
      { h: "Sair de casa ou ficar nela" },
      "Com o acordo do procurador, a polícia pode afastar de casa quem é violento. Num divórcio, o tribunal pode também decidir a qualquer momento quem fica com a casa e onde vivem os filhos.",
      "Se não pode pagar um advogado, a assistência judiciária pode pagá-lo. Quando o processo é contra o seu cônjuge, os rendimentos dele não contam."],
    aRetenir: ["Perigo imediato: 113.", "Falar dia e noite: 20 60 10 60.", "Acolhimento dia e noite: Centre national pour victimes de violences, no Luxemburgo."],
    faq: [
      ["Je subis des violences à la maison, qui appeler ?", "Sofro violência em casa. Para quem ligo?", "Em perigo, para a polícia: 113. Para falar e ser orientado, o 20 60 10 60 responde dia e noite às vítimas e a quem está perto delas. O Centre national pour victimes de violences, no Luxemburgo, também acolhe dia e noite."]]
  },
  conges: {
    fichier: "ferias-e-feriados", titre: "Férias e feriados", seo: "Férias e feriados no Luxemburgo: 26 dias, 11 feriados e como os recuperar", theme: "Trabalho",
    resume: "Vinte e seis dias úteis de férias e onze feriados, muitas vezes mais com uma convenção coletiva.",
    corps: [
      "A lei dá vinte e seis dias úteis de férias por ano. O direito começa depois de três meses seguidos com o mesmo patrão, e ganha-se um doze avos por mês. Uma semana de férias conta no máximo cinco dias úteis, mesmo que trabalhe mais dias por semana. Juntam-se onze feriados, que o patrão pode trocar em parte por festas locais ou da profissão, desde que o total fique igual.",
      { h: "Um feriado calha a um sábado ou a um domingo" },
      "Não se perde. Se calhar a um domingo, todos recebem um dia de férias em troca. Se calhar a um dia em que o seu contrato não o faz trabalhar, o sábado para muita gente, recebe também um dia. Tira-o nos três meses seguintes. Se a empresa não puder, tem até ao fim do ano, e até ao fim de março para os feriados de novembro e dezembro. Para quem trabalha de segunda a sexta, 2027 dá assim cinco dias a recuperar: 1 de maio e 25 de dezembro (sábado), 9 de maio, 15 de agosto e 26 de dezembro (domingo).",
      "Se não trabalha à quarta-feira e o feriado calha a uma quarta, a regra é a mesma. Se devia trabalhar quatro horas ou menos nesse dia, recebe meio dia além do salário das horas previstas. O contrato não pode tirar este direito.",
      "Nos países vizinhos é diferente. Em França, um feriado num dia em que não se trabalha perde-se em geral, salvo convenção coletiva melhor. Na Bélgica, é trocado por outro dia.",
      { h: "A sua convenção coletiva" },
      "Estes números são o mínimo. As convenções coletivas, frequentes na banca e nos serviços, dão muitas vezes vários dias a mais. Antes de comparar duas ofertas de emprego, veja qual se aplica: a diferença pode chegar a uma semana.",
      { h: "Experiência e aviso prévio" },
      "O período de experiência tem de estar escrito o mais tardar no dia em que começa. No fim do contrato, lembre-se: tem direito às férias também durante o aviso prévio, mesmo dispensado de trabalhar, e o patrão não o pode obrigar a gastá-las nessa altura sem o seu acordo. Leia bem a carta: se ela só o dispensa de trabalhar na condição de tirar férias e você fica em casa, os juízes podem ver nisso um acordo."],
    aRetenir: ["Vinte e seis dias úteis e onze feriados no mínimo.", "Um feriado ao sábado ou ao domingo recupera-se.", "Direito depois de três meses com o mesmo patrão.", "Ver a convenção coletiva antes de comparar duas ofertas."],
    faq: [
      ["Quels sont les jours fériés au Luxembourg ?", "Quais são os feriados no Luxemburgo?", "São onze. Em 2027: 1 de janeiro, 29 de março (segunda-feira de Páscoa), 1 de maio, 6 de maio (Ascensão), 9 de maio (Dia da Europa), 17 de maio (segunda-feira de Pentecostes), 23 de junho (festa nacional), 15 de agosto, 1 de novembro, 25 e 26 de dezembro."],
      ["Mon employeur peut-il refuser mes dates de congé ?", "O patrão pode recusar as minhas datas de férias?", "Sim, mas só por uma boa razão: a empresa precisa de si nessa altura, um colega pediu as mesmas datas por um motivo justificado, ou teve demasiadas faltas injustificadas. Uma baixa por doença não conta. Peça por escrito e cedo. Os dias que não tirou por causa do serviço passam até 31 de março do ano seguinte."],
      ["Combien de jours de congé pour un mariage ou un déménagement ?", "Quantos dias para um casamento ou uma mudança de casa?", "Três dias para o seu casamento, um dia para a sua parceria registada, um dia para o casamento de um filho. Dois dias para uma mudança, uma vez de três em três anos com o mesmo patrão. São pagos e juntam-se às férias."],
      ["Je travaille à temps partiel, combien de jours de congé ai-je ?", "Trabalho a tempo parcial. Quantas férias tenho?", "Contam-se conforme as suas horas. Divida as horas por semana por 5 e multiplique por 26: para 20 horas por semana, são 104 horas de férias por ano. Uma convenção coletiva pode dar mais."]]
  },
  conge_parental: {
    fichier: "licenca-de-maternidade-e-parental", titre: "Licença de maternidade, de paternidade e parental", seo: "Licença parental e de maternidade no Luxemburgo: duração, prazos, valores", theme: "Família",
    resume: "Vinte semanas de maternidade, dez dias de paternidade, depois uma licença parental paga para cada um dos pais. O essencial são os prazos.",
    corps: [
      "A chegada de um filho dá três direitos, com três serviços diferentes: a licença de maternidade, paga pela Caisse nationale de santé (CNS), a licença de paternidade, paga pelo patrão, e a licença parental, paga pela Caisse pour l'avenir des enfants (CAE). Cada uma tem os seus prazos, bem mais longos do que se imagina. É aí que os pais se enganam.",
      { h: "A licença de maternidade" },
      "São oito semanas antes da data prevista do parto e doze semanas depois do nascimento. Se o bebé nascer mais cedo, os dias não tirados juntam-se depois. Se nascer mais tarde, a parte antes do parto prolonga-se sem encurtar a outra.",
      "Para ser paga, tem de ter estado segurada na saúde pelo menos seis meses nos doze meses antes da licença. Se chegou ao Luxemburgo já grávida, confirme este ponto: os períodos noutro país da União podem contar, com prova. O certificado com a data prevista faz-se nas últimas doze semanas da gravidez e envia-se à CNS e ao patrão. A caixa paga o equivalente ao salário, até cinco vezes o salário social mínimo.",
      "A partir do momento em que o patrão recebe o certificado de gravidez, não a pode despedir, e a proteção continua depois do nascimento. Avise-o por escrito, mesmo que já lhe tenha dito.",
      { h: "Os dez dias do outro pai ou mãe" },
      "A licença de paternidade (Pappecongé) é de dez dias, para o pai ou para quem é reconhecido como segundo pai ou mãe, por conta de outrem ou por conta própria. Avise o patrão por escrito pelo menos dois meses antes das datas que quer. Senão, os dias tiram-se todos seguidos logo depois do nascimento, salvo acordo. Em todos os casos, tiram-se nos dois meses a seguir ao nascimento. Tome nota já no início do terceiro trimestre da gravidez. O prazo não se aplica se o bebé nascer dois meses antes.",
      { h: "A licença parental" },
      "Cada um dos pais tem a sua licença para cada filho, e não a pode passar ao outro. Pode ser a tempo inteiro durante quatro ou seis meses, a meio tempo durante oito ou doze meses, ou dividida: quatro períodos de um mês em vinte meses no máximo, ou um dia por semana durante vinte meses. O tempo inteiro é um direito. As outras formas precisam do acordo do patrão e dependem do seu horário.",
      "É preciso estar inscrito na segurança social luxemburguesa sem interrupção há pelo menos doze meses antes da licença, com um contrato de pelo menos dez horas por semana. As interrupções não podem passar de sete dias no total. Mudar de patrão sem intervalo não conta como interrupção, mas quem chegou há pouco pode perder a primeira licença.",
      "Um dos pais tira a primeira licença logo a seguir à de maternidade. Pede-a ao patrão por carta registada com aviso de receção, pelo menos dois meses antes de começar a licença de maternidade. O outro tira a segunda mais tarde, antes dos seis anos da criança, ou doze em caso de adoção, e avisa o patrão pelo menos quatro meses antes. O patrão não pode recusar a primeira licença pedida a tempo, mas pode adiar a segunda em certos casos. Depois pede-se o pagamento à CAE: nos quinze dias a seguir ao pedido ao patrão para a primeira, nos quinze dias a seguir à resposta dele para a segunda.",
      "O pagamento calcula-se sobre a média dos seus rendimentos dos doze meses antes da licença. A tempo inteiro, vai do salário social mínimo até cinco terços desse salário: entre 2 771,33 e 4 618,88 euros brutos por mês até 31 de dezembro de 2026. A partir de 1 de janeiro de 2027, passa para 2 876,60 e 4 794,34 euros, e a CAE adapta o valor sozinha, com o primeiro pagamento mais alto no fim de janeiro. Quem ganha bem perde bastante: faça as contas antes, com a calculadora da CAE."],
    aRetenir: ["Paternidade: avisar o patrão por escrito dois meses antes, senão os dez dias tiram-se seguidos logo depois do nascimento.", "Primeira licença parental: pedido dois meses antes da licença de maternidade, quatro meses antes para a segunda.", "São precisos doze meses seguidos de descontos, e o valor tem como limite cinco terços do salário mínimo."],
    faq: [["Je suis enceinte, que dois-je faire ?", "Estou grávida. O que tenho de fazer?", "Avise o patrão por escrito, com um certificado médico: fica protegida contra o despedimento. Nas últimas doze semanas, envie à CNS e ao patrão o certificado com a data prevista. Veja já as condições da licença de maternidade e da parental: os prazos são longos."],
      ["Mon enfant naît au Luxembourg : où et quand le déclarer ?", "O meu filho nasce no Luxemburgo. Onde o registo?", "No município onde nasceu, no prazo de 10 dias segundo o Guichet.lu. Outro site oficial escreve 5 dias: não espere. Depois do prazo, é preciso uma decisão do tribunal. Se não são casados, levem os documentos dos dois. Quem vive num país vizinho faz o mesmo no Luxemburgo e depois trata com o consulado."],
      ["Bébé est né, quelles démarches faire en premier ?", "O bebé nasceu. O que faço primeiro?", "Primeiro o município onde nasceu, nos dias seguintes: é lá que se faz a certidão de nascimento. Avise depois o patrão, a CNS e a caixa dos abonos. Se o outro pai ou mãe quer uma licença parental mais tarde, pede-a ao patrão 4 meses antes."],
      ["Comment devenir famille d'accueil pour un enfant ?", "Como ser família de acolhimento de uma criança?", "É preciso ser maior de idade, viver no Luxemburgo, ter rendimentos estáveis e falar francês, alemão ou luxemburguês. Segue uma preparação de 30 horas no máximo, e depois 54 horas de formação. Um serviço especializado acompanha-o a seguir. Pode acolher 4 crianças no máximo ao mesmo tempo. Ligue a um serviço de acolhimento, como a Arcus ou a Cruz Vermelha, e preencha o processo em Guichet.lu."]]
  },
  pension: {
    fichier: "reforma", titre: "Reforma", seo: "Reforma no Luxemburgo: idade, anos em Portugal, pedido e valor", theme: "Dinheiro e impostos",
    resume: "Com dez anos de descontos tem direito à reforma aos 65 anos. Os anos noutros países da União contam para lá chegar.",
    corps: [
      "No setor privado, a reforma é gerida pela Caisse nationale d'assurance pension, a CNAP. Desconta automaticamente desde o primeiro salário luxemburguês. Muitos não sabem que os anos trabalhados noutro país da Europa, como Portugal, não se perdem: juntam-se aos do Luxemburgo, segundo regras que é melhor conhecer cedo.",
      { h: "As três idades" },
      "A idade legal é 65 anos, com pelo menos 120 meses, ou seja, dez anos de seguro. Nada é automático: tem de fazer o pedido.",
      "Pode-se sair mais cedo em dois casos. Aos 57 anos, com 480 meses, quarenta anos, só de descontos obrigatórios. Aos 60 anos, também com 480 meses, mas aqui contam outros períodos, como anos de estudo ou de criar filhos, desde que pelo menos 120 meses sejam de descontos reais.",
      { h: "O que a reforma da lei mudou" },
      "A lei votada a 18 de dezembro de 2025 não mexeu nos 65 anos nem na saída aos 57 anos. Subiu os descontos de 24 % para 25,5 % a 1 de janeiro de 2026, divididos por igual entre trabalhador, patrão e Estado: 8,5 % cada.",
      "Alongou sobretudo a saída aos 60 anos. Aos 480 meses juntam-se meses a mais: um mês desde 1 de julho de 2026, dois meses a partir de 1 de janeiro de 2027, quatro em 2028, seis em 2029 e oito a partir de 2030. Têm de ser feitos depois de ter ao mesmo tempo 60 anos e 480 meses de seguro. Quem tem quarenta anos de descontos obrigatórios não é afetado.",
      "Para quem já recebe uma reforma, a CNAP anuncia um aumento de 2,3 % do valor bruto a partir de 1 de janeiro de 2027, sem pedido.",
      "Mais três medidas. Os anos de estudo contam a partir dos 18 anos, até nove anos, e já não há o limite dos 27 anos. Existe agora no privado uma reforma progressiva, para trabalhar menos e receber já uma parte, com o acordo do patrão. E há uma redução de imposto para quem continua a trabalhar quando já podia sair: pede-se no MyGuichet, com um certificado da CNAP.",
      { h: "Trabalhou em vários países" },
      "Cada país da União paga a sua própria reforma, só pelos anos em que descontou lá. Mas os períodos no estrangeiro contam para ter direito. Para uma reforma luxemburguesa é preciso pelo menos um ano de seguro no Luxemburgo e dez anos no total com os outros países da União. Com menos de um ano, os meses luxemburgueses são retomados pelo outro país.",
      "As idades mudam de um país para outro. É por isso comum receber a parte luxemburguesa alguns anos antes da outra, ou o contrário, e viver um tempo com uma reforma incompleta. A CNAP aconselha a fazer o pedido vários meses antes, para as caixas estrangeiras terem tempo de enviar os dados.",
      { h: "Verificar e completar a carreira" },
      "Todos os anos, a CNAP envia um extrato de carreira a quem descontou no Luxemburgo no ano anterior e ainda não tem reforma. Leia-o: um período em falta corrige-se facilmente enquanto há provas, muito menos vinte anos depois. Também pode pedir uma estimativa do valor.",
      "Pode preencher um intervalo. O seguro continuado permite descontar por sua conta depois de um emprego, se tiver doze meses de seguro obrigatório nos três anos anteriores e fizer o pedido no prazo de seis meses. A compra retroativa permite recuperar certos períodos, sobretudo os dedicados à família: é preciso ter pelo menos doze meses de seguro obrigatório, ainda não receber reforma e não ter passado dos 65 anos. O prazo de seis meses é o que mais gente perde, porque ninguém o lembra quando deixa o emprego."],
    aRetenir: ["Dez anos de seguro para a reforma aos 65 anos, e o pedido nunca é automático.", "Os anos noutros países da União contam para ter direito, mas cada país paga a sua parte.", "A saída aos 60 anos pede meses a mais desde julho de 2026, até oito em 2030."],
    faq: [
      ["Puis-je toucher ma pension luxembourgeoise à l'étranger ?", "Posso receber a reforma luxemburguesa em Portugal?", "Sim. A CNAP pode pagar na conta bancária que quiser, também no estrangeiro. Uma transferência internacional pode demorar vários dias. Avise-a se mudar de morada."],
      ["Je pars bientôt à la retraite, quelles démarches faire ?", "Vou reformar-me em breve. O que tenho de fazer?", "A reforma não chega sozinha: tem de a pedir. No Luxemburgo, escreva à CNAP 2 a 6 meses antes da data que quer, ou pelo menos 6 meses antes se também trabalhou no estrangeiro. Se vive num país vizinho, passa em princípio pela caixa desse país, que avisa o Luxemburgo."],
      ["Puis-je travailler en touchant ma pension ?", "Posso trabalhar e receber a reforma?", "Sim. Com a reforma a partir dos 65 anos pode trabalhar sem que ela baixe. Com uma reforma antecipada, antes dos 65 anos, há outras regras: pergunte à CNAP antes de assinar um contrato."],
      ["Combien vais-je toucher de pension ?", "Quanto vou receber?", "A reforma soma duas partes: uma depende dos anos de seguro, 40 no máximo, a outra dos salários sobre os quais descontou. Só a CNAP conhece a sua carreira: peça-lhe um cálculo, pelo (+352) 22 41 41 - 6500."]]
  },
  sante_pratique: {
    fichier: "medico-e-urgencias", titre: "Médico, farmácia e urgências", seo: "Médico no Luxemburgo: urgências, farmácia de serviço, pediatra, parto", theme: "Saúde",
    resume: "Escolhe livremente o seu médico, não tem de passar por um médico de família, e há um número único para as urgências.",
    corps: [
      "O número de urgência é o 112, gratuito em todo o país e a partir de qualquer telefone. Para o resto, o sistema é livre: não há médico de família obrigatório. Escolhe o seu médico e pode ir diretamente a um especialista.",
      "Esta liberdade tem um lado difícil: encontrar um médico que aceite novos doentes pode demorar. Procure antes de precisar, sobretudo um pediatra ou um ginecologista.",
      "À noite e ao fim de semana há farmácias de serviço e centros médicos de serviço (maisons médicales de garde), com listas publicadas na internet e atualizadas todos os dias. Veja qual serve o seu município logo ao chegar.",
      { h: "Ajudar uma pessoa idosa a ficar em casa" },
      "O município organiza ou coordena as refeições em casa e informa sobre o téléalarme, um botão ligado a um serviço de ajuda dia e noite. Os dois são pagos. Há também redes de cuidados ao domicílio. Se a pessoa precisa de ajuda todos os dias, peça o seguro de dependência (assurance dépendance).",
      "O Senioren-Telefon, 247 86000, informa os idosos e as famílias. É um serviço do Ministério da Família."],
    aRetenir: ["112 para as urgências, gratuito.", "Pode ir diretamente a um especialista.", "Procurar um médico logo ao chegar, antes de precisar."],
    faq: [
      ["Quel médecin voir le soir ou le dimanche ?", "Que médico ver à noite ou ao domingo?", "Uma maison médicale de garde, sem marcação: em Luxemburgo, Belvaux ou Ettelbruck, das 20h à meia-noite durante a semana, a partir das 8h ao fim de semana e feriados. Depois da meia-noite, ligue 112. Para uma criança: a pediátrica, na Kannerklinik do Luxemburgo, das 19h às 22h durante a semana, das 9h às 21h ao fim de semana. Em perigo imediato, 112."],
      ["Quelle pharmacie est ouverte la nuit ?", "Que farmácia está aberta à noite?", "Uma farmácia de serviço, aberta das 8h até às 8h do dia seguinte. A lista do dia está no site do sindicato dos farmacêuticos, indicado pelo Portail Santé."],
      ["Où accoucher au Luxembourg ?", "Onde ter o bebé no Luxemburgo?", "Há 4 maternidades, e a escolha é livre. Duas são na cidade do Luxemburgo, a clínica Bohler e a maternidade do CHL. As outras são no CHEM, em Esch, e no CHdN, no norte. Pode também voltar para casa muito cedo depois do parto, ou ter o bebé em casa."],
      ["Les vaccins sont-ils obligatoires ?", "As vacinas são obrigatórias?", "Não, mas são muito aconselhadas. As do calendário oficial são gratuitas: paga só a consulta. Não compre a vacina na farmácia: o médico tem-na, e não seria reembolsado, salvo casos raros como a gripe. As vacinas para viagens paga-as você."]]
  },
  declaration_impot: {
    fichier: "declaracao-de-impostos", titre: "Fazer a declaração de impostos", seo: "Declaração de impostos no Luxemburgo: quem é obrigado, prazos, reembolso", theme: "Dinheiro e impostos",
    resume: "Muitos trabalhadores não são obrigados, mas ganham em fazê-la. Uma só data conta: 31 de dezembro do ano seguinte.",
    corps: [
      "No Luxemburgo, o patrão retira o imposto do salário todos os meses, e para muita gente fica por aí. A declaração anual só é obrigatória em certos casos. Mas pode valer a pena fazê-la: muitos reembolsos nunca são pedidos, porque ninguém os pede por si.",
      { h: "Quem é obrigado" },
      "Tem de entregar a declaração, no modelo 100, se o seu rendimento tributável passar de 100 000 euros. Também a partir de 36 000 euros, ou de 30 000 euros na classe 1a, quando junta vários rendimentos com retenção: dois patrões, um salário e uma pensão, ou um casal tributado em conjunto em que os dois recebem salário. Muitos casais com dois salários são por isso obrigados sem o saberem.",
      "É também obrigado, seja qual for o salário, se tiver mais de 600 euros líquidos por ano de rendimentos sem retenção: rendas, trabalho por conta própria, rendimentos do estrangeiro. E tem sempre de responder se os impostos lhe pedirem uma declaração.",
      { h: "Quem ganha em fazê-la" },
      "Se não é obrigado, pode declarar por vontade própria para contar despesas que a retenção mensal ignora: juros de um crédito à habitação, seguros e poupança para a reforma, poupança-habitação, donativos, guarda dos filhos ou despesas extraordinárias. No ano em que chega ou parte, o cálculo anual é quase sempre a seu favor, porque o imposto foi retirado como se ganhasse aquele salário o ano todo.",
      "Há dois formulários. O décompte annuel, modelo 163, é um pedido simples, para trabalhadores e pensionistas que não entregam declaração. A declaração modelo 100 é mais completa e é precisa assim que há algo além de salários. Nos dois casos, se pagou a mais, os impostos devolvem a diferença.",
      { h: "Os prazos" },
      "Desde o ano fiscal de 2022, a declaração entrega-se o mais tardar a 31 de dezembro do ano seguinte. A antiga data de 31 de março, ainda citada em muitos sítios, já não vale. Para os rendimentos de 2025, os formulários abriram em abril de 2026 e o prazo é 31 de dezembro de 2026. Para os de 2026, é 31 de dezembro de 2027.",
      "Se é obrigado, um atraso pode custar um suplemento de imposto ou uma multa. Se declara por vontade própria, é mais duro: um pedido entregue depois de 31 de dezembro não conta, sem prolongamento possível. O reembolso perde-se. Não espere pela última semana do ano.",
      { h: "Entregar, e depois verificar" },
      "Entrega-se na internet, em MyGuichet.lu, com um assistente que faz as perguntas uma a uma e permite juntar os documentos. O papel também é aceite e envia-se à sua repartição. Junte antes os certificados anuais de salário, os documentos do banco e dos seguros, e as provas dos rendimentos do estrangeiro.",
      "Uns meses depois recebe a nota de liquidação (bulletin d'impôt), com um valor a pagar ou a receber. Leia-a linha a linha: uma dedução esquecida ou uma classe errada não se corrige sozinha. Tem três meses para reclamar por escrito ao diretor dos impostos. Sem resposta ao fim de seis meses, pode ir ao tribunal administrativo. Passados os três meses, a nota é definitiva, mesmo com um erro evidente."],
    aRetenir: ["Obrigatória acima de 100 000 euros, ou a partir de 36 000 euros com vários salários.", "Prazo: 31 de dezembro do ano seguinte, sem segunda oportunidade para um pedido voluntário.", "Três meses para contestar a nota de liquidação, por escrito, junto do diretor."],
    faq: [
      ["Comment récupérer un trop-payé d'impôt sur mon salaire ?", "Como recupero imposto pago a mais?", "Peça um décompte annuel, modelo 163, ou entregue uma declaração modelo 100, em MyGuichet.lu ou em papel. É útil sobretudo se só trabalhou parte do ano ou se tem despesas a deduzir. O pedido faz-se antes de 31 de dezembro do ano seguinte."],
      ["Suis-je obligé de faire une déclaration d'impôt au Luxembourg ?", "Sou obrigado a fazer a declaração?", "Sim, se o rendimento tributável passar de 100 000 euros, se passar de 36 000 euros com vários salários ou pensões em casa, ou se tiver mais de 600 euros de rendimentos sem retenção, como rendas. Nos outros casos é facultativa, mas muitas vezes compensa."],
      ["Je ne suis pas d'accord avec mon bulletin d'impôt, que faire ?", "Não concordo com a nota de liquidação. O que faço?", "Tem três meses depois de a receber para reclamar, em MyGuichet, por correio ou em mão. Para um simples erro, peça primeiro uma correção à sua repartição. Pague na mesma enquanto espera. Sem resposta depois de seis meses, pode ir ao Tribunal administrativo, com ou sem advogado."]]
  },
  deductions: {
    fichier: "deducoes-nos-impostos", titre: "O que baixa o seu imposto", seo: "Deduções nos impostos no Luxemburgo: trajetos, seguros, guarda dos filhos", theme: "Dinheiro e impostos",
    resume: "Além da classe, várias despesas deduzem-se: trajetos, reforma, poupança-habitação, guarda dos filhos.",
    corps: [
      "O que recebe todos os meses não diz tudo: uma parte do imposto acerta-se na declaração, e várias despesas podem ser deduzidas. Para uma família, conhecê-las pode mudar o resultado em vários milhares de euros.",
      { h: "Os valores aplicados sozinhos" },
      "Um valor fixo para despesas de trabalho e outro para despesas especiais contam automaticamente, sem provas. São um mínimo: se as suas despesas reais forem maiores, vale a pena declará-las.",
      { h: "As principais despesas a deduzir" },
      "Os trajetos entre casa e trabalho deduzem-se segundo uma tabela baseada na distância, o que conta sobretudo para quem mora longe. Os juros do crédito da casa onde vive têm regras próprias.",
      "Contam também a poupança para a reforma, os seguros de vida e de responsabilidade civil, a poupança-habitação e, para quem tem filhos, a guarda. Cada uma tem o seu limite, que às vezes depende do agregado.",
      { h: "As pensões que paga" },
      "Uma pensão de alimentos paga ao ex-cônjuge pode ser deduzida em certas condições, mesmo que a pessoa viva no estrangeiro. Muita gente que chega esquece-o, e pode ser bastante.",
      "Os valores e os limites mudam com frequência. O simulador deste guia trata só do imposto retirado do salário. Para a declaração, use as páginas oficiais dos impostos, ou peça ajuda no primeiro ano."],
    aRetenir: ["Os valores fixos são um mínimo, não um máximo.", "Trajetos, reforma, poupança-habitação e guarda dos filhos deduzem-se.", "Pedir ajuda para a primeira declaração."],
    faq: [
      ["Comment déclarer une femme de ménage ?", "Como declaro uma empregada de limpeza?", "Em MyGuichet, ou com um formulário em papel, nos 8 dias depois do primeiro dia. Indica o salário líquido: o CCSS calcula o resto e envia-lhe a fatura. Paga as contribuições e um imposto de 10 %. A pessoa fica protegida em caso de doença ou acidente de trabalho."]]
  },
  achat: {
    fichier: "comprar-casa", titre: "Comprar casa", seo: "Comprar casa no Luxemburgo: entrada, Bëllegen Akt, IVA de 3 %, crédito", theme: "Casa",
    resume: "Quanto o banco pode emprestar, e um IVA de 3 % que não é automático nem sem limite.",
    corps: [
      "O crédito à habitação tem limites fixados pela CSSF. Quem compra a primeira casa para lá viver pode financiar até 100 % do valor. Quem já tem a sua, 90 %, que o banco pode subir para 100 % em certas condições. Para arrendar, só 80 %. Estas percentagens são sobre o valor da casa: as despesas da escritura pagam-se sempre com o seu dinheiro.",
      { h: "O IVA de 3 %: com condições e com limite" },
      "Para uma casa nova, a taxa de 3 % em vez de 17 % é uma grande vantagem, muitas vezes mal compreendida. É preciso viver na casa pelo menos dois anos, e ter antes o acordo da Administration de l'enregistrement. Daí a menção « sous réserve d'acceptation » nos anúncios.",
      "E a vantagem tem um limite de 50 000 euros por casa. Isso cobre cerca de 357 000 euros sem IVA. Acima disso, o resto paga 17 %. Numa casa nova cara, são facilmente dezenas de milhares de euros.",
      "Pergunte por isso ao promotor: o preço do anúncio já inclui a parte a 17 %, ou conta 3 % sobre tudo? Existe ainda um crédito de imposto sobre as despesas de registo, o Bëllegen Akt, para quem compra a casa onde vai viver. É de 45 000 euros por pessoa para as escrituras assinadas desde 16 de julho de 2026, por uma lei de 18 de dezembro de 2026, e de 40 000 euros para as anteriores. Se a sua escritura é posterior a 16 de julho e contou só 40 000 euros, peça a diferença à Administration de l'enregistrement, com o formulário do Guichet.lu."],
    aRetenir: ["Primeira casa: até 100 % do valor, sem as despesas.", "Para arrendar: 80 % no máximo, ou seja, 20 % de entrada.", "IVA de 3 % até 50 000 euros de vantagem, depois 17 %."],
    faq: [
      ["Quels frais s'ajoutent au prix d'achat d'un logement ?", "Que despesas se juntam ao preço?", "As da escritura: direitos de registo e de transcrição, e o notário. O Bëllegen Akt apaga uma parte se for viver na casa. Em geral, um banco não as empresta: conte com a sua poupança."],
      ["J'ai signé un compromis de vente, puis-je changer d'avis ?", "Assinei um compromis. Posso desistir?", "Em princípio não: a assinatura compromete-o. Desistir custa quase sempre 10 % do preço. Antes de assinar, faça juntar uma cláusula que anula a venda se o banco recusar o crédito, com pelo menos 4 a 6 semanas para o obter."],
      ["Existe-t-il une prime de l'État pour acheter son logement ?", "Há uma ajuda do Estado para comprar casa?", "Sim, de 500 a 10 000 €, e mais para um apartamento ou uma casa em banda. O rendimento anual não pode passar de 52 233,65 € para uma pessoa só, ou 99 239,18 € com um filho. Peça-a no ano a seguir à escritura."],
      ["Acheter un logement à deux sans être mariés, à quoi faire attention ?", "Comprar a dois sem estar casados: a que ter atenção?", "Cada um pode pedir o Bëllegen Akt, até 45 000 euros por pessoa, ou seja, 90 000 euros a dois. Faça escrever no notário a parte de cada um. Se um morrer, o outro só está protegido por um testamento e pagaria pelo menos 15 % de imposto, salvo com uma parceria registada há três anos."]]
  },
  vehicule: {
    fichier: "matricular-o-carro", titre: "Matricular o carro", seo: "Matricular um carro estrangeiro no Luxemburgo, passo a passo", theme: "Deslocar-se",
    resume: "Uma ordem a respeitar, um documento em cada passo, e seis meses depois de declarar a chegada para acabar.",
    corps: [
      { l: ["Prazo: 6 meses depois de declarar a chegada no município.", "Custo: 50 € de taxa (droit de chancellerie), sem contar as chapas e a inspeção.", "Onde: na SNCA, com marcação e com as chapas já feitas."] },
      { h: "A sua situação" },
      { l: ["O carro vem de um país da União: siga todos os passos abaixo.", "Compra um carro usado já matriculado no Luxemburgo: o vendedor dá-lhe as duas partes do certificado de matrícula e um documento que serve de fatura. Faz o seguro e matricula-o em seu nome na SNCA, com marcação, o selo de 50 € e a inspeção válida.", "Compra um carro novo num stand: o stand trata da matrícula. Você só faz o seguro."] },
      { h: "Os cinco passos" },
      "Nesta ordem: cada passo dá um documento de que o seguinte precisa, e a SNCA recusa um processo incompleto.",
      { h: "1. Reservar um número e mandar fazer as chapas" },
      "Escolha um número da série atual ou um personalizado. Assim que estiver confirmado, mande fazer as chapas num fabricante aprovado no Luxemburgo: precisa delas na marcação. Reserva-se em MyGuichet.lu, ou por nplaques@snca.lu, (+352) 26 62 64 00. A série atual não tem custo extra; um número personalizado custa 200 €.",
      { h: "2. Fazer o seguro" },
      "Precisa de um seguro de responsabilidade civil numa seguradora aprovada no Luxemburgo. O certificado faz parte do processo: o seguro vem antes da marcação.",
      { h: "3. Pagar a taxa" },
      "Pague 50 € num balcão da AED ou por transferência para AED-GUICHET UNIQUE-TIMBRES, IBAN LU76 0019 5955 4404 7000, BIC BCEELULL. O selo vende-se também na SNCA, com mais 3 €.",
      "Na referência da transferência escreva: apelido, nome, motivo, número de matrícula e número do quadro. Muitos bancos cortam por volta dos cinquenta caracteres: tire as palavras inúteis, por exemplo APELIDO NOME TIMBRE IMMAT seguido dos dois números.",
      { h: "4. Obter o selo 705 na alfândega" },
      "O selo 705 (vignette 705) é obrigatório para todos os carros de outro país da União, mesmo sem IVA a pagar. Tem de levar o carro se tiver mais de seis meses e mais de 6 000 km. Leve o certificado de matrícula estrangeiro, a fatura ou o contrato de venda e um documento de identidade.",
      { l: ["Alfândega de Luxembourg-Howald, 1 rue in Bouler (Croix de Gasperich), L-1350 Luxembourg, (+352) 281 84 499", "Guichet Accises Nord, 67 avenue des Alliés, L-9012 Ettelbruck, (+352) 28 18 44 11", "De segunda a sexta, das 8h às 17h"] },
      { h: "5. Entregar o processo na SNCA" },
      "Com marcação, no centro que quiser. Veja antes se a inspeção ainda é válida pelas regras luxemburguesas. Leve o processo completo e as chapas. Sai com o certificado em seu nome e um selo fiscal provisório de 30 dias. A alfândega envia-lhe depois a fatura do imposto do carro.",
      { l: ["Sandweiler, 11 rue de Luxembourg, L-5230 Sandweiler", "Esch-sur-Alzette, 22 rue Jos Kieffer, L-4176 Esch-sur-Alzette", "Fridhaff, 8 rue Fridhaff, L-9379 Diekirch", "(+352) 26 62 64 00, de segunda a sexta, das 7h30 às 16h30"] },
      { h: "O seu processo" },
      "Um documento decide o que fica escrito: a fatura ou o contrato de venda. Sem ele, fica registado como titular (titulaire), não como proprietário (propriétaire).",
      { l: ["Formulário « Demande en obtention d'un certificat d'immatriculation », assinado", "Taxa: o selo ou a prova da transferência", "Certificado de seguro válido", "Selo 705", "Certificado de matrícula estrangeiro completo: na União, tem em geral duas partes", "Certificado de conformidade europeu, se o carro foi matriculado pela primeira vez depois de 1 de fevereiro de 2016", "Inspeção válida, se o carro precisar", "Fatura ou contrato de venda", "Documento de identidade. Se alguém for por si: uma autorização escrita e uma cópia do seu documento", "Chapas luxemburguesas, feitas antes da marcação"] },
      { h: "O que o vendedor lhe tem de dar" },
      "No Luxemburgo o processo é igual para todos. O que muda são os documentos do vendedor e o que ele tem de fazer no país dele.",
      { l: ["França. Recebe: o certificado (carte grise) riscado com « vendu le », data, hora e assinatura; o certificado de cessão, Cerfa 15776, em dois exemplares; o código de cessão; um certificado de situação administrativa com menos de 15 dias; a inspeção, com menos de 6 meses, se o carro tiver mais de 4 anos. O vendedor declara a venda pela internet no prazo de 15 dias.", "Bélgica. Recebe: as duas partes do certificado de matrícula; o certificado de conformidade; o Car-Pass obrigatório, com os quilómetros; a inspeção para venda. O vendedor fica com a chapa, que é pessoal, e manda-a anular na DIV.", "Alemanha. Recebe: as duas partes, Zulassungsbescheinigung Teil I e Teil II; o relatório da última inspeção. O vendedor entrega as chapas alemãs, ou pede uma chapa de exportação para vir até cá."] },
      { h: "O que custa" },
      { l: ["Taxa: 50 €", "Selo comprado na SNCA: + 3 €", "Número da série atual: sem custo extra", "Número personalizado: + 200 €", "Transferência de um número personalizado: + 24 €", "Chapas: preço do fabricante", "Inspeção no Luxemburgo, se for precisa: 98,50 €, ou seja, 77 € para um carro mais 21,50 € para um veículo importado (SNCT, preços de 2 de maio de 2025)", "IVA: 17 %, só se o carro for novo para os impostos: no máximo seis meses, ou no máximo 6 000 km", "Imposto do carro: depende do carro, cobrado pela alfândega"] },
      { h: "Casos especiais" },
      "O certificado não está em nome do vendedor. Um contrato de venda assinado pelos dois, com a data e o número do quadro, prova que o carro é seu. Uma fatura de um stand também. Se está em nome de outra pessoa, peça todos os contratos: o dela com o seu vendedor, e depois o seu.",
      "Inspeção feita no estrangeiro. Vale se for de outro país da União ou da Suíça, mas pelo prazo da lei luxemburguesa: a primeira 4 anos depois da primeira matrícula, a seguinte 2 anos depois, e depois todos os anos. O mais simples é fazê-la no país de origem antes de entregar o processo. Um centro luxemburguês pode recusar um carro ainda com chapas estrangeiras: aconteceu em setembro de 2026.",
      "Conduzir antes da matrícula. Com chapas com o seu futuro número e o seguro, pode ir até ao lugar da matrícula, a uma oficina ou à inspeção."],
    aRetenir: ["A ordem: número e chapas, seguro, taxa, selo 705, SNCA.", "Fazer as chapas antes da marcação na SNCA.", "O selo 705 é obrigatório mesmo sem IVA a pagar.", "Sem contrato de venda, é titular, não proprietário.", "Seis meses depois de declarar a chegada."],
    faq: [["Dans quel délai immatriculer un véhicule qu'on amène avec soi ?", "Quanto tempo tenho para matricular o meu carro?", "Seis meses depois de declarar a chegada no município. Antes da SNCA, precisa do número de matrícula, de um seguro luxemburguês e do selo 705 da alfândega, obrigatório mesmo sem IVA a pagar."],
      ["Comment vendre ma voiture au Luxembourg ?", "Como vendo o meu carro no Luxemburgo?", "Assine um contrato de venda com o comprador, depois avise a SNCA nos cinco dias úteis seguintes, em MyGuichet.lu, por carta registada ou ao balcão. Se o carro for para o estrangeiro, peça um certificado de exportação: 19,80 euros."],
      ["Où recharger ma voiture électrique en ville ?", "Onde carregar o meu carro elétrico na cidade?", "Nos postos públicos Chargy, ou SuperChargy para uma carga rápida. O preço muda conforme o cartão ou a aplicação que usa: compare antes em ChargeCheck.lu, é gratuito. Também pode pagar diretamente no posto, sem assinatura. O preço tem de ser indicado claramente antes de começar."]]
  },
  demenager: {
    fichier: "mudar-de-casa", titre: "Mudar de casa", seo: "Mudar de casa no Luxemburgo: pré-aviso, caução e nova morada", theme: "Casa",
    resume: "Sair do contrato sem pagar duas rendas, recuperar a caução e declarar a nova morada em oito dias.",
    corps: [
      "Já vive aqui e procura maior, mais barato ou mais bem situado. A dificuldade não é a mesma da chegada: é preciso acertar o fim de um contrato com o início de outro. Releia por isso o seu contrato antes da primeira visita: é ele que marca o calendário.",
      { h: "Quando e como avisar que sai" },
      "Durante o primeiro período do contrato, um, dois ou três anos por exemplo, só sai na data de fim escrita no contrato, com três meses de pré-aviso. Passado esse período, o contrato continua sem data de fim: pode então sair quando quiser, sempre com três meses de pré-aviso. Se o contrato prevê uma renovação todos os anos, avise três meses antes da data de aniversário quando for possível: o Ministério da Habitação ainda descreve esta cláusula, e evita uma discussão. A carta segue registada com aviso de receção.",
      "Para sair antes do fim desse primeiro período, o mais simples é um acordo com o proprietário. Na prática, apresenta-lhe uma pessoa para o substituir, que assina com ele um novo contrato. Ponham por escrito a data de saída, a vistoria e a entrega das chaves, com a assinatura dos dois. Numa casa partilhada, quem sai sozinho avisa o proprietário e os outros três meses antes, e deve procurar um substituto.",
      { h: "Se é o proprietário que quer a casa de volta" },
      "Só o pode fazer por um motivo grave e legítimo: uma necessidade pessoal, rendas ou obrigações não cumpridas, ou grandes obras. Para uma necessidade pessoal, o prazo é de seis meses, e tem três meses depois de receber a carta para pedir um prolongamento ao juiz de paz. A venda da casa, por si só, não acaba com o contrato.",
      { h: "Recuperar a caução" },
      "A lei não obriga a fazer a vistoria de saída (état des lieux de sortie), mas ela compara-se com a de entrada: peça-a e tire fotografias com data. O desgaste normal não é por sua conta. Enquanto guardar as chaves, a renda continua a contar.",
      "A caução é devolvida em duas vezes. Se a vistoria de saída está em ordem e não há rendas em dívida, metade volta no máximo um mês depois da entrega das chaves, em mão ou por carta registada com aviso de receção. Para o resto, o proprietário tem um mês depois do fim do contrato para pedir as contas das despesas, e depois um mês após as receber. Num prédio em copropriedade, o prazo pode ir até à aprovação das contas anuais. Tudo o que ficar retido tem de ser justificado com documentos. Em caso de atraso, envie uma interpelação (mise en demeure) registada com aviso de receção: a partir daí, a dívida aumenta 10 % da renda mensal por cada mês de atraso começado.",
      { h: "A nova morada" },
      "Declare-se na comuna da nova casa em oito dias, mesmo que fique na mesma comuna. Ela trata de o retirar da antiga. Faz-se ao balcão ou no MyGuichet, com um documento de identidade e, em geral, um extrato do contrato ou o acordo do proprietário. Uma só declaração pode servir para o casal e os filhos menores.",
      "No dia da saída, leia os contadores e envie os números ao fornecedor. Avise depois o seguro da casa, o banco, o patrão e o operador de internet."
    ],
    aRetenir: ["Primeiro período: sair na data de fim. Depois: quando quiser, com três meses de pré-aviso.", "Aviso por carta registada com aviso de receção, em geral três meses antes.", "Metade da caução devolvida um mês depois das chaves, se tudo estiver em ordem.", "Nova morada declarada na comuna em oito dias."],
    faq: [["Je déménage, faut-il changer l'adresse de la carte grise ?", "Mudo de casa: tenho de mudar a morada no documento do carro?", "Sim, no prazo de um mês. O mais simples: leve o documento (carte grise) à comuna quando declarar a nova morada. Também pode ir à SNCA ou enviá-lo por correio. Recebe um novo certificado."],
      ["Puis-je partir avant la fin de mon bail ?", "Posso sair antes do fim do contrato?", "Durante o primeiro período, só com o acordo do proprietário ou se uma cláusula o permitir, por exemplo por uma transferência para o estrangeiro. Proponha um substituto: é muitas vezes o que resolve. Passado esse período, sai quando quiser, com três meses de pré-aviso."],
      ["Quel préavis pour quitter mon appartement ?", "Qual é o pré-aviso para deixar o meu apartamento?", "Três meses, por carta registada com aviso de receção. Durante o primeiro período, sai só na data de fim escrita, salvo acordo do proprietário ou cláusula prevista. Depois o contrato já não tem data de fim: sai quando quiser, com esses três meses."],
      ["Sous quel délai le propriétaire doit-il rendre la garantie locative ?", "Quanto tempo tem o proprietário para devolver a caução?", "Metade no mês a seguir à entrega das chaves, se a vistoria de saída está em ordem e não há rendas em dívida. Para o resto, um mês para pedir as contas das despesas e um mês depois de as receber. Depois de uma interpelação registada, cada mês de atraso começado junta 10 % da renda mensal."],
      ["Le propriétaire peut-il me demander de partir ?", "O proprietário pode pedir-me para sair?", "Só por um motivo grave e legítimo: uma necessidade pessoal, obrigações não cumpridas ou grandes obras. Para uma necessidade pessoal, o prazo é de seis meses, e pode pedir um prolongamento ao juiz de paz nos três meses depois de receber a carta. Vender a casa não chega."]]
  },
  telecom: {
    fichier: "internet-e-telefone", titre: "Internet e telefone", seo: "Internet e telefone no Luxemburgo: prazos, comparar, reclamar", theme: "Casa",
    resume: "Prazos que mudam muito com a época, uma solução provisória a pedir e uma mediação gratuita.",
    corps: [
      "Os principais operadores fixos são a POST, o operador histórico, a Orange, a Tango, a Eltrona e a Luxembourg Online. A fibra cobre as localidades principais, mas verifica-se na morada exata e não na comuna: em prédios antigos, a ligação pode parar à entrada do edifício.",
      { h: "Prazos que dependem da época" },
      "Conte com duas a três semanas entre o pedido e a instalação num período normal. Esta média engana: os meses em que muita gente muda de casa, em geral de junho a setembro, alongam bastante os prazos, por vezes mais de um mês. O fim do ano e as férias têm o mesmo efeito, porque há menos técnicos.",
      "Se a casa ainda não está ligada, podem ser precisas duas visitas, uma para levar a fibra e outra para instalar o equipamento. Tem de estar presente em cada uma, e uma marcação falhada pode ser cobrada. Peça a data e a hora por escrito, e avise logo se o número da rua ou o nome na campainha for diferente do contrato.",
      { h: "Não ficar sem ligação" },
      "Peça sempre uma solução 4G provisória: vários operadores emprestam uma durante a espera, mas raramente sem que se peça.",
      { h: "Escolher a oferta" },
      "As ofertas juntam muitas vezes internet, telefone fixo e televisão, com um compromisso de doze a vinte e quatro meses. Uma regra simples: pode subir de oferta a qualquer momento, mas raramente descer. Comece por pouco e ajuste depois. Prepare um documento de identidade, o contrato de arrendamento ou a escritura, e os dados bancários.",
      { h: "Em caso de conflito" },
      "O serviço de mediação do regulador (Institut luxembourgeois de régulation, ILR) trata dos conflitos com um operador, e é gratuito. Há uma condição: ter enviado uma reclamação escrita ao operador e não ter recebido resposta, ou ter recebido uma que não satisfaz. Um telefonema não conta. Escreva e guarde uma cópia."
    ],
    aRetenir: ["Duas a três semanas, mas mais de junho a setembro.", "Pedir o 4G provisório: não é proposto por iniciativa do operador.", "Conflito: primeiro uma reclamação escrita, depois a mediação gratuita."],
    faq: [["Puis-je garder mon numéro de téléphone si je change d'opérateur ?", "Posso guardar o meu número se mudar de operador?", "Sim, fixo ou móvel, entre operadores do Luxemburgo. Peça ao novo operador. Este direito vale para números luxemburgueses, não para um número francês, belga, alemão ou português."],
      ["Comment comparer les offres d'internet et de téléphone ?", "Como comparar as ofertas de internet e telefone?", "Vá a SmartCompare.lu, um comparador gratuito e neutro da autoridade pública do setor. Para medir a velocidade da linha, use Checkmynet.lu. Antes de assinar, o operador tem de lhe dar um resumo do contrato: veja a duração e as condições para sair."],
      ["Combien de temps pour avoir internet ?", "Quanto tempo demora a ter internet?", "Duas a três semanas num período normal, mas bastante mais de junho a setembro. Peça uma solução 4G provisória: vários operadores emprestam uma, raramente sem que se peça."],
      ["Comment résilier mon contrat internet ou de téléphone ?", "Como cancelar o meu contrato de internet ou de telefone?", "Veja primeiro o fim do período de fidelização, 24 meses no máximo: o operador tem de o avisar um mês antes. Depois, pode sair quando quiser, com um mês de aviso prévio. Se o operador mudar o contrato em seu prejuízo, por exemplo subindo o preço, pode sair sem custos. Só paga o telefone ou o modem que guardar."]]
  },
  independant: {
    fichier: "trabalhar-por-conta-propria", titre: "Trabalhar por conta própria", seo: "Trabalhar por conta própria no Luxemburgo: licença, CCSS, IVA", theme: "Trabalho",
    resume: "Declarar ao CCSS em oito dias, pedir a dispensa se ganha pouco, e verificar a autorização antes de faturar.",
    corps: [
      "O início de uma atividade por conta própria declara-se ao CCSS, o organismo das contribuições, em oito dias, com a declaração de entrada para independentes. Se a exerce ao lado de um emprego, a atividade é secundária: as contribuições calculam-se sobre o rendimento real, mas com um mínimo de um terço do salário mínimo.",
      { h: "A dispensa para um rendimento muito baixo" },
      "Se o rendimento da atividade não passa desse terço no ano, pode pedir para não ser inscrito. Dois pontos merecem atenção. Primeiro, nunca é automático: pede-se num formulário diferente da declaração de entrada. Depois, tem um preço: quem é dispensado não está coberto por esta atividade em caso de doença, reforma, acidente e dependência. Não muda nada se também tem um emprego, mas pense bem se não tem.",
      "A dispensa também não dá um número de inscrição. Se um cliente exige esse número para pagar, não é a boa opção. E se as finanças apurarem depois um rendimento acima do limite, a inscrição torna-se obrigatória, com efeito retroativo.",
      { h: "A autorização de estabelecimento, o esquecimento clássico" },
      "Muitas atividades, como a consultoria e a formação dada a terceiros, exigem antes uma autorização (autorisation d'établissement). Faturar sem ela pode levar a sanções. Verifique este ponto antes da primeira fatura, e não depois: é o problema mais frequente e o mais demorado a resolver."
    ],
    aRetenir: ["Oito dias depois do início da atividade.", "A dispensa pede-se num segundo formulário.", "Verificar a autorização antes de faturar."],
    faq: [["Comment créer ma société au Luxembourg ?", "Como criar a minha empresa no Luxemburgo?", "Peça primeiro a autorização de estabelecimento, em MyGuichet.lu. Depois, duas formas correntes: a SARL, no notário, com pelo menos 12 000 euros de capital, ou a SARL-S, a partir de 1 euro e sem notário. A House of Entrepreneurship aconselha antes de começar. Se vem de fora da União, precisa também de uma autorização de residência para independente."],
      ["Existe-t-il un statut de micro-entrepreneur au Luxembourg ?", "Há um regime de recibos verdes ou de microempresa no Luxemburgo?", "Não encontrámos nenhum regime com esse nome. O mais próximo é a empresa individual (entreprise individuelle): sem capital mínimo, mas responde pelas dívidas com os seus bens. Em geral é preciso uma autorização, de 50 euros. Abaixo de 50 000 euros de vendas por ano, pode não faturar o IVA."],
      ["Combien coûtent les cotisations sociales quand on est indépendant ?", "Quanto custam as contribuições de um independente?", "Conte com cerca de 25 % do rendimento profissional, dos quais 17 % para a reforma. No início calculam-se sobre o salário mínimo, 2 771,33 euros por mês. São recalculadas depois da nota de imposto: se ganha mais, paga um complemento. Ponha dinheiro de lado, ou avise o CCSS logo que o rendimento mudar."],
      ["Comment un indépendant paie-t-il ses impôts ?", "Como paga os impostos um independente?", "Nada é retido antes: entrega uma declaração todos os anos. As finanças podem depois pedir adiantamentos quatro vezes por ano, a 10 de março, 10 de junho, 10 de setembro e 10 de dezembro. Se o rendimento baixar, pode pedir para os reduzir. Um atraso custa 0,6 % por mês: em caso de dificuldade, peça mais tempo antes da data."]]
  },
  etudes: {
    fichier: "ensino-superior-e-bolsas", titre: "Ensino superior e bolsas", seo: "Estudar no Luxemburgo: bolsa AideFi, prazos, visto e estágios", theme: "Família",
    resume: "O apoio do Estado pede-se todos os semestres no MyGuichet, com um prazo firme. Um pedido tardio é recusado.",
    corps: [
      "O Luxemburgo apoia o ensino superior com uma ajuda chamada AideFi, que muitas famílias ainda conhecem como bolsa Cedies. Não depende do país onde se estuda: um estudante inscrito no Luxemburgo, em Lisboa, em Paris ou em Viena pode pedi-la, desde que o curso seja reconhecido e que cumpra as condições de ligação ao país. Desde o ano 2026/2027, vale uma nova lei, de 6 de julho de 2026, que mudou várias regras.",
      { h: "Um apoio em várias partes" },
      "Há bolsas, que não se devolvem, e um empréstimo. Para 2026/2027, a bolsa de base é de 1 289 euros por semestre, dada a todos os estudantes com direito. A bolsa de mobilidade, de 1 686 euros por semestre, é para quem estuda fora do país onde reside e aí paga renda. A bolsa por critérios sociais vai de zero a 2 500 euros por semestre, conforme o rendimento tributável da família. A bolsa familiar junta 307 euros por semestre quando vários filhos da mesma casa estudam ao mesmo tempo, pagos de uma vez no semestre de verão.",
      "Juntam-se as propinas, pagas até 3 800 euros por ano letivo, metade em bolsa e metade em empréstimo, e um empréstimo de 3 250 euros por semestre a tempo inteiro, com garantia do Estado e uma taxa máxima de 1,8 %. O empréstimo não é obrigatório: pode aceitar só as bolsas. Uma novidade: um prémio de 250 euros para quem termina um curso para o qual recebeu a ajuda durante pelo menos um semestre a partir de 2026/2027. É preciso pedi-lo.",
      { h: "Dois pedidos por ano, com datas firmes" },
      "É aqui que se perde mais dinheiro. A ajuda não se renova sozinha: é preciso um pedido por semestre, entregue no MyGuichet pelo próprio estudante, com ou sem LuxTrust. Um dos pais pode fazê-lo com um mandato digital do estudante. Para 2026/2027, o semestre de inverno pedia-se de 3 de agosto a 30 de novembro de 2026, e o de verão pede-se de 1 de fevereiro a 31 de maio de 2027. De 1 de junho a 31 de julho de 2027 podem juntar-se propinas. Um pedido depois do prazo é recusado, sem outra oportunidade.",
      "A solução é simples: entregue a tempo, mesmo que falte um documento. O processo pode ser completado nos três meses a seguir à notificação recebida no MyGuichet. Atenção aos hábitos: o calendário mudou, e o prazo do semestre de verão já não é o dos anos anteriores.",
      { h: "Residentes e filhos de fronteiriços" },
      "O estudante que vive no Luxemburgo com a família é o caso simples. Quem só cá está para estudar é tratado como não residente. Para o filho de um trabalhador fronteiriço, a regra mais comum é esta: o pai ou a mãe deve trabalhar no Luxemburgo, continuar a sustentar o estudante, e ter trabalhado cá pelo menos cinco anos no total nos dez anos antes do pedido. Há outros caminhos, com base num trabalho mais longo ou na escola e na estadia do estudante no país.",
      "Os não residentes devem também pedir a ajuda do país onde vivem e juntar a resposta oficial, positiva ou negativa. Uma recusa por atraso ou processo incompleto nesse país não chega. São portanto dois calendários.",
      "Dois limites, por fim. Se o rendimento do próprio estudante passa em média 80 % do salário mínimo não qualificado durante o semestre, a ajuda só é dada como empréstimo. E desde 2026/2027, os doutoramentos e as especializações médicas do terceiro ciclo já não dão direito. Na Universidade do Luxemburgo, as propinas são iguais para estudantes estrangeiros e variam com o curso."
    ],
    aRetenir: ["Um pedido por semestre, no MyGuichet, feito pelo próprio estudante.", "Depois do prazo, é recusado: entregar a tempo e completar depois.", "Filho de fronteiriço: cinco anos de trabalho do pai ou da mãe nos últimos dez, e um pedido no país de residência."],
    faq: [["Un étudiant étranger peut-il travailler pendant ses études ?", "Um estudante estrangeiro pode trabalhar durante os estudos?", "Com uma autorização de residência de estudante, sim: 15 horas por semana em média num mês. Nas férias escolares este limite não se aplica. Se é cidadão da União, não precisa dessa autorização."],
      ["Mon stage doit-il être payé ?", "O meu estágio tem de ser pago?", "Um estágio pedido pela escola é pago a partir de quatro semanas: pelo menos 30 % do salário mínimo, cerca de 831 euros brutos por mês. Um estágio voluntário é pago 40 % de quatro a doze semanas, e depois 75 %: cerca de 1 108 e 2 078 euros. É sempre preciso um acordo escrito."],
      ["Mon bac étranger est-il valable au Luxembourg ?", "O meu diploma do 12.º ano é válido no Luxemburgo?", "Pede uma equivalência ao Ministério da Educação. Custa 75 ou 125 euros conforme o diploma e não é automática. Em geral são precisos doze anos de escola concluídos. As condições mudam com o país: veja a lista no Guichet antes de pagar."],
      ["Comment faire un apprentissage au Luxembourg ?", "Como fazer uma aprendizagem no Luxemburgo?", "Inscreva-se primeiro na orientação profissional da ADEM, mesmo que já tenha patrão. É preciso ter 15 anos, e o contrato assina-se entre 16 de julho e 1 de novembro. Um adulto também pode: o pedido entrega-se entre 2 de maio e 15 de setembro."],
      ["Quel est le salaire d'un job d'été ?", "Quanto se ganha num trabalho de verão?", "Pelo menos 80 % do salário mínimo previsto para a idade. O contrato é para os 15 a 27 anos, nas férias escolares, no máximo 2 meses ou 346 horas por ano. Tem de ser escrito e assinado o mais tardar no primeiro dia."],
      ["Combien touche un étudiant avec l'aide de l'État luxembourgeois ?", "Quanto recebe um estudante do Estado luxemburguês?", "Para 2026/2027, a bolsa de base é de 1 289 euros por semestre. Conforme a situação, juntam-se uma bolsa de mobilidade de 1 686 euros, uma bolsa social até 2 500 euros e uma bolsa familiar de 307 euros, sempre por semestre. Há ainda um empréstimo de 3 250 euros por semestre, que não é obrigado a aceitar."]]
  },
  couple: {
    fichier: "casamento-e-uniao", titre: "Casamento e união registada (PACS)", seo: "Casar ou fazer um PACS no Luxemburgo: documentos e impostos", theme: "Família",
    resume: "Dois estatutos, dois calendários: o casamento dá a classe 2 logo no primeiro ano, a união só depois de um ano civil completo.",
    corps: [
      "No Luxemburgo, um casal pode oficializar a situação de duas formas: o casamento civil ou a declaração de parceria, a que toda a gente chama PACS. As duas fazem-se na comuna e estão abertas seja qual for o sexo e a nacionalidade. A diferença que mais surpreende é o calendário do imposto, muito favorável aos casados e mais lento para os parceiros.",
      { h: "Casar: entregar o processo cedo" },
      "O casamento prepara-se no registo civil da comuna onde um dos dois vive. O processo entrega-se o mais tardar um mês antes da data desejada, e aconselha-se ir lá dois a três meses antes. Depois, a comuna publica um aviso durante dez dias, e o casamento deve realizar-se nos doze meses seguintes.",
      "O que demora são os documentos do estrangeiro. É preciso uma certidão de nascimento completa com menos de seis meses e uma prova de que é solteiro, que para um estrangeiro é um certificado de capacidade matrimonial. Qualquer documento que não esteja em francês, alemão ou inglês tem de ser traduzido por um tradutor ajuramentado. A lista exata muda com a nacionalidade e a comuna: peça-a antes de encomendar qualquer coisa.",
      { h: "A parceria: simples, desde que vivam juntos" },
      "A declaração faz-se a dois, em pessoa, na comuna da vossa morada comum. Cada um deve residir legalmente no Luxemburgo e não estar já casado ou noutra parceria. O funcionário dá um certificado a cada um e envia a declaração ao registo civil central em três dias. É esta inscrição que torna a parceria válida perante os outros. Um acordo sobre os bens pode fazer-se então ou mais tarde, e não é obrigatório. A declaração dá direito a um dia de férias especiais.",
      "Uma união feita no estrangeiro não precisa de ser refeita. Se vivem juntos legalmente no Luxemburgo, podem pedir a inscrição no registo civil (répertoire civil), mantido pelo Parquet général. Não é obrigatório, mas sem ela não podem usar os efeitos sociais e do direito do trabalho. Para o imposto não é exigida: basta um documento da autoridade estrangeira a provar que a união existiu todo o ano. Os documentos de outro país da União são aceites sem apostila; os de outros países precisam de apostila ou legalização. Um casamento feito no estrangeiro prova-se com a certidão de casamento, que a comuna pede logo na declaração de chegada.",
      { h: "O imposto: imediato para os casados, mais tarde para os parceiros" },
      "Os casados residentes são tributados em conjunto na classe 2 logo no ano do casamento: quem casa em dezembro está na classe 2 o ano inteiro. Também podem escolher juntos uma tributação individual, o que só interessa em casos particulares e merece um cálculo antes.",
      "Para os parceiros nada é automático. A tributação conjunta só é dada a pedido dos dois, com duas condições: a parceria existiu de 1 de janeiro a 31 de dezembro do ano em causa, e viveram na mesma casa todo esse ano. O ano da declaração fica por isso sempre de fora, tal como o ano em que acaba. Quem faz o PACS em fevereiro de 2026 só pode pedir a classe 2 para 2027, na declaração entregue em 2028, assinada pelos dois.",
      "Dois outros efeitos. O parceiro que fica pode pedir uma pensão de sobrevivência como um cônjuge. Nas heranças, porém, os parceiros só são tratados como casados se a declaração estiver inscrita há pelo menos três anos no dia da morte. Uma conversa com o notário continua a ser útil."
    ],
    aRetenir: ["Casados: classe 2 logo no ano do casamento, seja qual for a data.", "Parceiros: tributação conjunta a pedido, depois de um ano civil completo de parceria e de casa comum.", "Uma união estrangeira inscreve-se no registo civil para ter efeitos sociais; para o imposto, basta um certificado estrangeiro."],
    faq: [["Comment se marier au Luxembourg ?", "Como casar no Luxemburgo?", "Na comuna onde um dos dois vive. Entregue o processo pelo menos um mês antes, e vá lá dois a três meses antes: os papéis do estrangeiro demoram. É preciso uma certidão de nascimento com menos de seis meses e uma prova de que ainda não é casado."],
      ["Comment faire un PACS au Luxembourg ?", "Como fazer um PACS no Luxemburgo?", "Vão os dois, em pessoa, à comuna onde vivem juntos. É preciso residir legalmente no Luxemburgo e não estar casado nem noutra parceria. Cada um recebe um certificado. O imposto a dois só vem depois de um ano civil completo."],
      ["Je me suis marié à l'étranger, comment le faire reconnaître ici ?", "Casei no estrangeiro: como fazer reconhecer o casamento aqui?", "Vão juntos à comuna com a certidão de casamento, autenticada segundo as regras do país onde casaram. Se não estiver em francês, alemão ou inglês, mande traduzi-la. Avise depois o patrão, a CNS e as finanças se a sua situação mudar."],
      ["Comment faire venir mes parents au Luxembourg ?", "Como trazer os meus pais para o Luxemburgo?", "Cidadão da União: os seus pais têm direito de residência se estiverem a seu cargo. Cidadão de outro país: o ministro pode autorizar se estiverem a seu cargo e sem apoio familiar no país deles. O processo tem de provar essa dependência."],
      ["Change-t-on de nom après le mariage ?", "Muda-se de nome depois do casamento?", "Oficialmente não: cada um guarda o seu. Pode usar o do cônjuge no dia a dia e pedir na comuna que se junte « époux de » ou « épouse de » aos seus papéis. Para mudar mesmo de nome, um luxemburguês dirige-se ao Ministério da Justiça; os outros, ao país de origem."]]
  },
  emploi: {
    fichier: "procurar-emprego", titre: "Procurar emprego", seo: "Trabalhar no Luxemburgo: ADEM, currículo, línguas e diplomas", theme: "Trabalho",
    resume: "Um mercado muito internacional, onde as vagas têm de ser declaradas ao serviço público de emprego.",
    corps: [
      "A ADEM (Agence pour le développement de l'emploi) é o serviço público de emprego. Inscrever-se dá acesso a acompanhamento, a formações e, com condições, ao subsídio de desemprego. Só por um pormenor vale a pena: os empregadores são obrigados por lei a declarar-lhe as vagas, e por isso tem ofertas que nem sempre aparecem noutro lado.",
      "O mercado é muito internacional. Uma grande parte dos trabalhadores vem todos os dias de França, da Bélgica e da Alemanha. Há por isso mais concorrência para cada lugar, e falar várias línguas conta muito. Os setores mais ativos são as finanças, a tecnologia, a logística, a saúde e as instituições europeias.",
      "A candidatura é sóbria, em francês ou em inglês conforme o empregador. Escreva o seu nível em cada língua, e não uma lista sem detalhe: é a primeira coisa que o recrutador procura.",
      { h: "As instituições europeias e o Estado" },
      "Mais de 14 000 pessoas trabalham no Luxemburgo para as instituições europeias. Entra-se por concurso, por uma inscrição permanente para um contrato, ou respondendo a uma oferta. É preciso ser cidadão da União e conhecer duas das suas línguas oficiais.",
      "O Estado luxemburguês abre a maior parte dos lugares aos cidadãos da União, mas pede o luxemburguês, o francês e o alemão. A polícia, o exército, a magistratura e, em princípio, os ministérios ficam reservados aos luxemburgueses.",
      { h: "Um diploma obtido no estrangeiro" },
      "Há dois pedidos, que não se devem confundir. O reconhecimento académico inscreve o seu diploma do ensino superior no registo dos títulos: permite usar o título e indica o nível. O reconhecimento profissional serve para as profissões regulamentadas, antes da autorização do ministério competente. Cada um custa 75 euros. Os diplomas da Universidade do Luxemburgo e os BTS luxemburgueses são reconhecidos automaticamente."
    ],
    aRetenir: ["Inscrever-se na ADEM dá acesso a ofertas não publicadas noutro lado.", "Indicar o nível em cada língua.", "Mais concorrência por causa das regiões vizinhas."],
    faq: [["Comment trouver un travail au Luxembourg ?", "Como encontrar trabalho no Luxemburgo?", "Inscreva-se na ADEM, o serviço público de emprego: os empregadores têm de lhe declarar as vagas. Escreva o currículo em francês ou em inglês conforme o empregador, com o seu nível em cada língua. A saúde, as finanças, a logística e a informática recrutam muito."],
      ["Quel travail trouver sans diplôme au Luxembourg ?", "Que trabalho há sem diploma no Luxemburgo?", "A limpeza, a cozinha, a lavagem de loiça, a reposição nas lojas e os espaços verdes têm centenas de ofertas por ano. O Estado também contrata pessoas sem formação exigida. Na limpeza a concorrência é forte: inscreva-se na ADEM e indique as línguas que fala."],
      ["Quel CV faire pour le Luxembourg ?", "Que currículo fazer para o Luxemburgo?", "Um currículo sóbrio, em francês ou em inglês conforme o empregador. Escreva o seu nível em cada língua: é o que o recrutador procura primeiro."],
      ["Quels métiers recrutent le plus au Luxembourg ?", "Que profissões recrutam mais no Luxemburgo?", "Num ano, até ao fim de novembro de 2026, os empregadores procuraram sobretudo informáticos, contabilistas, pessoal de limpeza, pessoal de cozinha e secretários. Os enfermeiros, os educadores e os juristas estão entre as vinte profissões com falta de pessoal."],
      ["Mon diplôme étranger est-il reconnu au Luxembourg ?", "O meu diploma estrangeiro é reconhecido no Luxemburgo?", "Nem sempre automaticamente. Para usar o título, inscreva um diploma do ensino superior no registo dos títulos: 75 euros por diploma. Para uma profissão regulamentada, é preciso um reconhecimento profissional e depois uma autorização. São dois pedidos diferentes."],
      ["Faut-il être luxembourgeois pour travailler dans la fonction publique ?", "É preciso ser luxemburguês para trabalhar na função pública?", "Nem sempre. A maior parte dos lugares está aberta aos cidadãos da União, exceto a polícia, o exército, a magistratura e, em princípio, os ministérios. É preciso sobretudo saber luxemburguês, francês e alemão: B2 numa língua, B1 nas outras duas."]]
  },
  separation: {
    fichier: "separacao-e-divorcio", titre: "Separação e divórcio", seo: "Divórcio no Luxemburgo: as duas formas, advogado, casa e filhos", theme: "Em caso de dificuldades",
    resume: "Duas formas de divórcio, um advogado quase sempre necessário, e medidas provisórias possíveis desde o início.",
    corps: [
      "O Luxemburgo tem duas formas de divórcio. A escolha depende de uma só pergunta: estão de acordo em tudo?",
      { h: "De acordo em tudo: o mútuo consentimento" },
      "Não há condição de idade nem de duração do casamento. Um notário faz o inventário e a partilha dos bens, se os houver. Depois, um advogado (avocat à la Cour) ou um notário escreve um acordo: a casa de cada um, a autoridade parental, onde vivem os filhos, as contribuições e as pensões.",
      { h: "Sem acordo: a rutura irremediável" },
      "Um dos cônjuges, ou os dois, dirige-se ao juiz de família através de um advogado (avocat à la Cour). São chamados nos 15 dias a seguir à entrega dos documentos, para uma audiência marcada o mais tardar um mês e oito dias depois. As certidões estrangeiras devem ser recentes e traduzidas por um tradutor ajuramentado, e legalizadas se vêm de uma autoridade estrangeira.",
      { h: "Enquanto se espera pela decisão" },
      "O tribunal pode, a qualquer momento, fixar medidas provisórias: quem fica na casa, onde vivem os filhos, que pensão se paga. Uma mediação familiar é possível, e o juiz pode dar até um mês para se informarem.",
      "A separação de corpos (séparation de corps) acaba com a obrigação de viver juntos, mas não com o casamento. Pense também no imposto: um divórcio muda a classe, mas não logo."
    ],
    aRetenir: ["Acordo total: um acordo escrito por advogado ou notário.", "Desacordo: advogado e juiz de família.", "Medidas provisórias podem proteger desde o início."],
    faq: [["Qui garde le logement en cas de divorce ?", "Quem fica com a casa em caso de divórcio?", "Se é casado e tem um filho com menos de 12 anos a viver consigo, pode pedir ao juiz para ficar na casa. É possível mesmo que ela pertença ao outro, no máximo dois anos, e paga-lhe uma indemnização. Durante o processo, o juiz também pode decidir quem vive onde."],
      ["Comment divorcer au Luxembourg ?", "Como divorciar-se no Luxemburgo?", "Se estão de acordo em tudo, um advogado ou um notário escreve um acordo de divórcio por mútuo consentimento. Se não, um advogado dirige-se ao juiz de família. O tribunal pode fixar medidas provisórias para a casa, os filhos e as pensões."]]
  },
  deces: {
    fichier: "depois-de-uma-morte", titre: "Depois da morte de um familiar", seo: "Morte de um familiar no Luxemburgo: que fazer, apoios e herança", theme: "Em caso de dificuldades",
    resume: "O que se faz nos primeiros dias, quem avisar depois, e os apoios que é preciso pedir.",
    corps: [
      "Não tem de fazer tudo sozinho: a agência funerária pode declarar a morte por si.",
      { h: "Os primeiros dias" },
      "O médico passa um atestado. A morte declara-se na comuna onde aconteceu, com esse atestado e os documentos da pessoa. A comuna dá a certidão de óbito e as autorizações para o transporte e o enterro. Peça vários exemplares da certidão: quase todos os serviços querem uma.",
      "Um trabalhador tem direito a dias especiais: 3 dias por um cônjuge, um parceiro, um pai, uma mãe, um sogro ou um filho, 5 dias por um filho menor, 1 dia por um avô, um neto, um irmão ou uma irmã.",
      { h: "Quem avisar" },
      "A caixa de doença, a caixa de pensões, o patrão, o banco, os seguros, a escola dos filhos, e o consulado se a pessoa era estrangeira. Para o banco e para um carro em nome dela, um notário tem de fazer um documento que prova quem são os herdeiros (acte de notoriété).",
      { h: "O que é preciso pedir" },
      "O subsídio de funeral (indemnité funéraire) é de 1 289,91 euros no índice atual, até ao valor das despesas pagas. Envie as faturas pagas à caixa de doença da pessoa, com um extrato da certidão de óbito. A pensão de sobrevivência do cônjuge ou do parceiro não é automática: pede-se à caixa nacional de pensões, com condições.",
      { h: "A herança" },
      "A declaração de sucessão entrega-se à Administration de l'enregistrement nos 6 meses a seguir a uma morte no Luxemburgo. São 8 meses se a morte aconteceu noutro país da Europa, e mais para além dela. No imposto, um viúvo ou uma viúva fica na classe 2 durante três anos, e passa depois à classe 1a."
    ],
    aRetenir: ["Declarar na comuna onde a morte aconteceu, com o atestado do médico.", "Pensão de sobrevivência e subsídio de funeral: é preciso pedi-los.", "Declaração de sucessão: 6 meses para uma morte no Luxemburgo."],
    faq: [["Un proche est décédé, que faut-il faire ?", "Morreu um familiar: que devo fazer?", "Declare a morte na comuna onde aconteceu, com o atestado do médico. A agência funerária pode fazê-lo por si. Peça vários exemplares da certidão, e avise depois a caixa de doença, a caixa de pensões, o patrão e o banco."],
      ["Combien de jours de congé pour un décès ?", "Quantos dias posso faltar por morte de um familiar?", "Três dias por um cônjuge, um parceiro, um pai, uma mãe, um sogro ou um filho. Cinco dias por um filho menor. Um dia por um avô, um neto, um irmão ou uma irmã. Estes dias não se tiram das suas férias."],
      ["Qui aide à payer un enterrement ?", "Quem ajuda a pagar um funeral?", "A caixa de doença da pessoa paga até 1 289,91 euros a quem pagou. Envie-lhe as faturas pagas e um extrato da certidão de óbito. O valor cobre o caixão, o transporte, a campa, a cremação e as taxas da comuna. Peça dois orçamentos e os preços da sua comuna."],
      ["Mes enfants paieront-ils un impôt sur mon héritage ?", "Os meus filhos pagam imposto sobre a minha herança?", "Não, na parte que a lei lhes dá: a taxa é de 0 %. Se um testamento der a um deles mais do que a sua parte, paga 2,5 ou 5 % sobre o que recebe a mais. Mesmo sem imposto, é preciso entregar uma declaração, em 6 meses se a morte for no Luxemburgo."],
      ["Comment faire un testament ?", "Como fazer um testamento?", "O mais simples: escreva-o todo à mão, com data e assinatura. Feito no computador não vale nada. Para que seja encontrado, inscreva-o no registo das últimas vontades: 10 € online, 20 € em papel. Também o pode fazer num notário."]]
  },
  handicap: {
    fichier: "deficiencia-e-dependencia", titre: "Deficiência e dependência", seo: "Deficiência no Luxemburgo: cartões, estacionamento, dependência", theme: "Saúde",
    resume: "Cartões de invalidez, estacionamento, transporte a pedido, seguro de dependência: o que existe e onde pedir.",
    corps: [
      "Cada ajuda tem o seu pedido, e nenhuma chega sozinha. Duas estão abertas aos trabalhadores fronteiriços.",
      { h: "O cartão de invalidez ou de prioridade" },
      "É gratuito, para quem tem uma incapacidade de pelo menos 30 % e vive ou trabalha regularmente no Luxemburgo. O cartão A vai de 30 a 49 % de invalidez física, o cartão B começa nos 50 %. O cartão C é para quem não pode deslocar-se sem outra pessoa, e dá os mesmos direitos a essa pessoa. O cartão de prioridade garante um lugar sentado e prioridade nas filas.",
      "O formulário envia-se em dois exemplares ao ministère des Affaires intérieures, com duas fotografias e um documento de identidade. Um fronteiriço junta um certificado de trabalho. Não é preciso atestado médico: o controlo médico contacta-o depois. Com um cartão B ou C, não paga o imposto do carro, se o pedir.",
      { h: "Estacionar e deslocar-se" },
      "O cartão azul de estacionamento dá acesso aos lugares reservados, no Luxemburgo e em toda a União. Pede-se ao Ministério da Mobilidade, com um atestado médico de menos de três meses. É preciso viver no país, e a deficiência deve em princípio durar mais de seis meses.",
      "O Adapto é um transporte gratuito por marcação, a partir dos 12 anos, para quem vive no país e não pode, de forma definitiva, usar os transportes públicos. Uma incapacidade passageira, como uma perna partida, não dá direito.",
      { h: "O seguro de dependência" },
      "O seguro de dependência (assurance dépendance) paga a ajuda de outra pessoa para se lavar, ir à casa de banho, comer, vestir-se ou mexer-se. É preciso ter necessidade de pelo menos três horas e meia de ajuda por semana, durante mais de seis meses. A idade e o rendimento não contam. A ajuda vem de um profissional, pago diretamente pela CNS, ou de um familiar, e nesse caso é paga uma quantia por mês.",
      "Também pode pagar material e a adaptação da casa, até 35 000 euros. Não compre nada antes do acordo: depois não há reembolso.",
      "Envie o formulário à CNS, com o relatório do seu médico, gratuito para si. Um avaliador marca depois uma visita. Em caso de recusa, tem 40 dias para se opor, por carta registada.",
      "Um fronteiriço com seguro no Luxemburgo pode receber a quantia mensal. Os cuidados e o material pedem-se à caixa de doença do país onde vive."
    ],
    aRetenir: ["Cartão de invalidez: gratuito, também para fronteiriços.", "Seguro de dependência: a partir de três horas e meia de ajuda por semana, sem condição de idade nem de rendimento.", "Espere pelo acordo antes de comprar material ou fazer obras."],
    faq: [["Mon parent âgé ne peut plus vivre seul, quelles solutions ?", "O meu pai ou a minha mãe já não pode viver só: que soluções há?", "Primeiro, ajuda em casa: o seguro de dependência pode pagar cuidados e horas de ajuda. Se for preciso um estabelecimento, há lares e habitações com apoio, onde se mantém a própria casa. Peça vários preços e inscreva-se em várias listas. Se a pensão não chegar, o Estado pode pagar uma parte."],
      ["La maison de retraite est trop chère, existe-t-il une aide ?", "O lar é caro demais: há alguma ajuda?", "Sim, o complemento para pessoas idosas, pago pelo fundo nacional de solidariedade (FNS). Ajuda a pagar um lar ou uma habitação com apoio, se forem aprovados, quando o rendimento não chega. O valor depende do preço do quarto e dos recursos da pessoa e do cônjuge. Peça-o logo que tenha lugar."],
      ["Comment obtenir une carte d'invalidité ?", "Como obter um cartão de invalidez?", "É gratuito, a partir de 30 % de incapacidade, para quem vive ou trabalha no Luxemburgo. Envie o formulário em dois exemplares ao ministère des Affaires intérieures, com duas fotografias e um documento de identidade. Não é preciso atestado médico."],
      ["Comment demander l'assurance dépendance ?", "Como pedir o seguro de dependência?", "Envie o formulário à CNS, com o relatório do seu médico, gratuito para si. É preciso ter necessidade de pelo menos três horas e meia de ajuda por semana, durante mais de seis meses. Um avaliador marca depois uma visita."]]
  },
  langues: {
    fichier: "aprender-as-linguas", titre: "As línguas e a integração", seo: "Línguas no Luxemburgo: quais são precisas e onde ter aulas", theme: "Instalar-se",
    resume: "Três línguas administrativas, muito inglês no trabalho, e cursos públicos para adultos.",
    corps: [
      "O país funciona com três línguas administrativas. O francês domina nos serviços públicos e nas lojas, o alemão na imprensa e na escola primária, o luxemburguês na vida social e nas associações. O inglês impôs-se nas finanças e nas instituições europeias, ao ponto de se poder trabalhar aí muito tempo sem falar as outras três.",
      "Há porém um limite claro: o luxemburguês é indispensável para a naturalização e para muitos empregos públicos ou em contacto com o público. Se está nos seus planos, comece cedo: chegar ao nível leva tempo.",
      "O instituto nacional de línguas, INLL, dá cursos para adultos em dez línguas, entre elas o luxemburguês, o francês, o alemão e o inglês. Organiza também o exame de luxemburguês pedido para a naturalização: nível B1 na compreensão oral, A2 na expressão oral. As comunas e o serviço de formação de adultos também dão cursos, por vezes mais perto de casa."
    ],
    aRetenir: ["Três línguas administrativas, e o inglês no trabalho.", "A naturalização depende do luxemburguês.", "Cursos para adultos no INLL e nas comunas."],
    faq: [["Peut-on trouver un travail sans parler français ?", "Posso encontrar trabalho sem falar francês?", "Sim, em certas profissões. O inglês está muito presente nas empresas internacionais. Muitos lugares pedem ainda assim o francês ou o alemão, e a função pública muitas vezes as três línguas do país."],
      ["Comment apprendre le luxembourgeois gratuitement en ligne ?", "Como aprender luxemburguês de graça na internet?", "Use LLO.LU, o site do Estado, no computador ou no telemóvel. É gratuito e funciona em francês, alemão, inglês ou luxemburguês. Um teste facultativo diz-lhe em que nível começar."],
      ["Un adulte qui lit ou écrit mal peut-il prendre des cours gratuits ?", "Um adulto que lê ou escreve mal pode ter aulas gratuitas?", "Sim, o Estado dá aulas gratuitas para ler, escrever, calcular e usar um computador. Há em francês, alemão, português ou luxemburguês, de 2 a 6 horas por semana. Pode começar a meio do ano. Ligue para o 80 02 99 99: é gratuito e anónimo."],
      ["Puis-je apprendre le luxembourgeois pendant mes heures de travail ?", "Posso aprender luxemburguês durante o horário de trabalho?", "Sim, com a licença linguística (congé linguistique): até 200 horas pagas, em duas partes de 80 a 120 horas, depois de 6 meses com o mesmo patrão. Envie o pedido ao Ministério do Trabalho antes do início do curso."],
      ["Comment rencontrer du monde au Luxembourg ?", "Como conhecer pessoas no Luxemburgo?", "Os cursos de línguas da sua comuna são um bom começo: conhece gente do bairro. Uma associação, um clube desportivo ou o voluntariado têm o mesmo efeito. Algumas frases em luxemburguês ajudam: é a língua das associações."]]
  },
  vote: {
    fichier: "votar", titre: "Votar e participar", seo: "Votar no Luxemburgo sendo estrangeiro: inscrição e prazos", theme: "Instalar-se",
    resume: "Qualquer residente estrangeiro pode votar nas eleições comunais, sem tempo mínimo de residência. Depois de inscrito, o voto é obrigatório.",
    corps: [
      "Quase metade dos habitantes do país não tem a nacionalidade luxemburguesa, e muitos não sabem que podem votar. O direito existe, e é amplo nas eleições comunais. Mas é preciso inscrever-se, e a inscrição é um compromisso.",
      { h: "Comunais: abertas a todos os residentes" },
      "As eleições comunais escolhem o conselho da sua comuna, que decide sobre as escolas, as creches, o urbanismo e as taxas locais. Desde uma reforma de 2022, qualquer residente estrangeiro pode votar, da União ou de fora dela, sem tempo mínimo de residência. A antiga condição de cinco anos acabou. Basta ter dezoito anos no dia do voto, viver no Luxemburgo e, se vem de fora da União, ter uma autorização de residência válida.",
      "A inscrição não é automática para um estrangeiro: pede-se na comuna ou no MyGuichet, o mais tardar no 55.º dia antes do voto, quase dois meses antes. É aqui que mais gente perde o direito: o interesse nasce durante a campanha, quando as listas já fecharam.",
      { h: "Depois de inscrito, votar é uma obrigação" },
      "O voto é obrigatório para todos os inscritos, seja qual for a nacionalidade. A inscrição vale para as eleições seguintes, enquanto não pedir para sair. Estão dispensados os eleitores com mais de 75 anos e quem, no momento da eleição, vive noutra comuna.",
      "Faltar sem justificação pode custar uma multa, de 100 a 250 euros na primeira vez, e de 500 a 1 000 euros se voltar a acontecer em cinco anos. Se não puder votar, avise por escrito o procurador do Estado, com provas. Se sabe que vai estar fora, peça na comuna o voto por correspondência, no máximo doze semanas e no mínimo 25 dias antes, ou 40 dias se os papéis têm de seguir para o estrangeiro: não há voto por procuração.",
      { h: "Europeias e legislativas" },
      "Nas eleições europeias, os cidadãos de outro país da União que vivem no Luxemburgo podem votar nos seis deputados eleitos aqui. Também é preciso inscrever-se, com o mesmo prazo, e só na primeira vez. Quem escolhe votar aqui não pode votar também no país de origem na mesma eleição. Os cidadãos de países fora da União não têm este direito.",
      "As eleições legislativas, para a Câmara dos Deputados, são só para quem tem a nacionalidade luxemburguesa e dezoito anos. É uma das razões práticas para pedir a nacionalidade, que do lado luxemburguês se pode acumular com a de origem.",
      { h: "As próximas datas" },
      "As próximas legislativas são esperadas em 2028, cinco anos depois das de outubro de 2023. As próximas comunais são em 2029, seis anos depois das de junho de 2023, e as europeias também em 2029, cinco anos depois das de junho de 2024. As datas exatas estão no site oficial das eleições."
    ],
    aRetenir: ["Comunais: qualquer residente estrangeiro pode votar, sem tempo mínimo de residência.", "Inscrever-se o mais tardar 55 dias antes do voto.", "Depois de inscrito, o voto é obrigatório, sob pena de multa."],
    faq: [["Je suis étranger, est-ce que je peux voter au Luxembourg ?", "Sou estrangeiro: posso votar no Luxemburgo?", "Nas comunais, sim, seja qual for a nacionalidade e sem tempo mínimo de residência. Nas europeias, sim, se é cidadão de outro país da União. As legislativas são só para os luxemburgueses."],
      ["Jusqu'à quand peut-on s'inscrire sur les listes électorales ?", "Até quando me posso inscrever para votar?", "O mais tardar 55 dias antes do voto, para as comunais e para as europeias. Pede-se na comuna ou online. A inscrição vale depois para as eleições seguintes."],
      ["Le vote est-il vraiment obligatoire pour un étranger inscrit ?", "O voto é mesmo obrigatório para um estrangeiro inscrito?", "Sim, seja qual for a nacionalidade. Faltar sem justificação pode custar de 100 a 250 euros, e de 500 a 1 000 euros se voltar a acontecer em cinco anos. Quem tem mais de 75 anos está dispensado."]]
  },
  reclamation: {
    fichier: "reclamar", titre: "Contestar uma fatura ou um serviço", seo: "Reclamar no Luxemburgo: contestar uma fatura, mediação gratuita", theme: "Em caso de dificuldades",
    resume: "Escreva primeiro à empresa. A mediação, gratuita, vem depois, e o organismo depende do setor.",
    corps: [
      "Quer se trate de uma fatura de telefone, de energia ou de um serviço financeiro, funciona sempre da mesma maneira, e começa por escrito.",
      { h: "Escrever primeiro, sempre" },
      "Todos os organismos de mediação pedem que contacte antes a empresa. O regulador (ILR) e a autoridade dos seguros (Commissariat aux assurances) exigem uma reclamação escrita, sem resposta ou com uma resposta que não satisfaz. Para o primeiro, um email conta como escrito. Um telefonema não deixa prova: escreva mesmo depois de uma chamada.",
      { h: "A quem recorrer depois" },
      "Para telecomunicações, eletricidade, gás e correio, a mediação é do ILR e é gratuita. Ele aconselha a dar cerca de duas semanas à empresa para responder.",
      "Para um seguro, o Commissariat aux assurances tem um processo gratuito se a seguradora não deu uma resposta satisfatória em 90 dias. O pedido faz-se no ano a seguir à reclamação. Para um banco, o organismo é a CSSF.",
      "Para os outros conflitos de consumo, é o serviço nacional do mediador do consumo (Médiateur de la consommation), também gratuito. Junte sempre a reclamação e a resposta da empresa, se houver."
    ],
    aRetenir: ["Um telefonema não vale como reclamação escrita.", "Telecomunicações, eletricidade, gás e correio: a mediação do ILR é gratuita.", "Seguros: o Commissariat aux assurances, depois de 90 dias sem resposta satisfatória.", "Para os outros conflitos, o Médiateur de la consommation."],
    faq: [["Je ne suis pas d'accord avec une décision de l'administration, que faire ?", "Não concordo com uma decisão de um serviço público: que fazer?", "Escreva ao serviço que decidiu, com as suas razões e provas: é gratuito e sem advogado. Faça-o depressa, em três meses, para guardar o direito de ir ao tribunal administrativo. O Ombudsman também ajuda de graça, mas chamá-lo não para esse prazo. Para os impostos e algumas autorizações o prazo é outro: leia o fim da carta."],
      ["Vers qui se tourner en cas de litige avec un professionnel ?", "A quem recorrer num conflito com uma empresa?", "Telecomunicações, eletricidade, gás e correio: o ILR. Um seguro: o Commissariat aux assurances. Outros conflitos de consumo: o Médiateur de la consommation. É gratuito. Escreva primeiro à empresa e guarde uma cópia."],
      ["Mon vol est annulé ou en retard, à quoi ai-je droit ?", "O meu voo foi cancelado ou está atrasado. A que tenho direito?", "Voo cancelado: escolhe entre o reembolso e outro voo. Se foi avisado menos de 2 semanas antes, tem ainda direito a 250, 400 ou 600 euros conforme a distância, salvo circunstâncias extraordinárias. O mesmo vale para um atraso de 3 horas ou mais. Escreva primeiro à companhia. Sem boa resposta ao fim de 2 meses, contacte a proteção dos consumidores (Direction de la protection des consommateurs) se partia do Luxemburgo."]]
  },
  assurance_habitation: {
    fichier: "seguro-de-casa", titre: "Seguro de casa", seo: "Seguro de casa no Luxemburgo: quando fazer e o que comparar", theme: "Casa",
    resume: "Pedido antes da entrega das chaves, e a comparar pelas garantias mais do que pelo preço.",
    corps: [
      "O certificado de seguro é pedido antes da entrega das chaves, tanto por um senhorio como por um banco quando se compra. Faz parte dos papéis da assinatura, tal como a caução.",
      { h: "O que um contrato cobre" },
      "A base habitual junta incêndio, danos de água, roubo, vidros partidos e responsabilidade civil, que cobre os danos causados a outros, também pelos filhos. As diferenças estão sobretudo nos limites pagos, nas franquias e nas exclusões.",
      { h: "Os quatro pontos a comparar" },
      "Veja primeiro a franquia, a parte que fica por sua conta em cada caso. Depois, se os bens são pagos ao valor de novo ou com desconto pelo uso. Verifique o limite para objetos de valor, muitas vezes bem mais baixo. Por fim, as exclusões quando a casa fica vazia muito tempo.",
      { h: "Os documentos a pedir antes de assinar" },
      "Três documentos descrevem o contrato, e o orçamento não é um deles. O primeiro é o documento de informação normalizado, duas páginas com o mesmo formato em toda a União. As condições gerais descrevem as garantias, as franquias e as exclusões para todos. As condições particulares dizem o que lhe diz respeito, e prevalecem em caso de diferença. Peça os três e leia primeiro as exclusões.",
      { h: "Se compra" },
      "O banco vai exigir também um seguro de vida ligado ao crédito (assurance solde restant dû), que paga o empréstimo em caso de morte. Não é obrigado a fazê-lo no banco que empresta: comparar várias seguradoras poupa muitas vezes vários milhares de euros.",
      { h: "Acabar o contrato" },
      "A lei permite acabar o contrato todos os anos, com trinta dias de aviso antes da data de pagamento. Envie uma carta registada, ou entregue-a contra recibo."
    ],
    aRetenir: ["O certificado é pedido antes da entrega das chaves.", "Comparar franquias, valor de novo, limites e exclusões.", "Pedir as condições gerais, e não só o orçamento."],
    faq: [["Faut-il une assurance pour louer un logement ?", "É preciso seguro para arrendar uma casa?", "Na prática, sim: o proprietário pede o certificado antes de dar as chaves. Cobre incêndio, água, roubo e danos causados a outros. Compare o que fica por sua conta e o que está excluído, e não só o preço."],
      ["On m'a volé mon vélo ou mon téléphone, que faire ?", "Roubaram-me a bicicleta ou o telemóvel: que fazer?", "Apresente queixa depressa, no MyGuichet ou numa esquadra. Online é possível se não conhece o ladrão e não houve violência nem feridos. Junte uma fotografia ou a fatura. Para o seguro, espere pela cópia do auto enviada pelo Parquet: é o único papel que ele aceita."]]
  },
  assurance_auto: {
    fichier: "seguro-do-carro", titre: "Seguro do carro", seo: "Seguro do carro no Luxemburgo: bónus, acidente, velocidade", theme: "Deslocar-se",
    resume: "Obrigatório antes de conduzir, e o historial da antiga seguradora vale dinheiro.",
    corps: [
      "O seguro de responsabilidade civil é obrigatório para qualquer veículo matriculado, e o certificado é pedido na matrícula. Faz-se portanto antes, e não depois.",
      { h: "O historial de sinistros é um direito" },
      "O que mais pesa no preço é o seu historial. O documento chama-se relevé d'information em França, attestation de sinistralité na Bélgica e certificat bonus-malus no Luxemburgo: é o mesmo. Desde a diretiva europeia de 2021, a sua seguradora tem de lho dar em quinze dias, e ele cobre pelo menos os últimos cinco anos. Uma seguradora de outro país da União tem de o aceitar como um documento nacional.",
      "Peça-o antes de acabar o contrato. Um contrato luxemburguês acaba-se todos os anos, por carta registada ou contra recibo, trinta dias antes da data de pagamento.",
      { h: "Se nunca teve um contrato em seu nome" },
      "É o caso de quem conduzia o carro de um familiar sem estar inscrito no contrato. O historial é do titular e só nomeia os condutores inscritos: o do seu familiar não fala de si.",
      "Começa então no grau neutro da escala luxemburguesa, que vai de -3 a 22 e em que o grau 11 é o preço de base. Não bloqueia nada: só conta para o preço. Pode pedir à seguradora do familiar uma declaração escrita de que conduzia sem sinistros, que uma seguradora luxemburguesa é livre de aceitar ou não, e fazer-se inscrever como condutor num contrato.",
      { h: "O que distingue os contratos" },
      "Além da responsabilidade civil obrigatória, o seguro contra todos os riscos (tous risques) cobre também os danos no seu próprio carro. Compare a franquia, a assistência desde casa ou só a partir de certa distância, o carro de substituição e os vidros. Isto está nas condições gerais, e não no orçamento."
    ],
    aRetenir: ["Seguro obrigatório antes da matrícula.", "O historial tem de ser dado em quinze dias: é um direito.", "Sem contrato em seu nome, começa no grau neutro, e nada fica bloqueado.", "Comparar a franquia e a assistência, e não só o preço."],
    faq: [["J'ai eu un accident de voiture, que faire ?", "Tive um acidente de carro: que fazer?", "Vista um colete, ligue os quatro piscas e ponha o triângulo. Se há um ferido, ligue 112, sem o mexer. Se não, tire fotografias, liberte a estrada e preencha a declaração amigável (constat amiable) com o outro condutor; se ele recusar, chame a polícia no 113. Avise depressa a seguradora. Se danificou o carro ou os bens de alguém, tem de o declarar à polícia. Acidente no caminho do trabalho: avise também o patrão."],
      ["Les pneus d'hiver sont-ils obligatoires ?", "Os pneus de inverno são obrigatórios?", "Sim, quando há neve ou gelo, sem data fixa, também para um carro estrangeiro. Os pneus para todas as estações com a marca M+S servem. São precisos quatro. Senão, a multa é de 74 euros."],
      ["Quelles sont les limites de vitesse ?", "Quais são os limites de velocidade?", "130 km/h na autoestrada, 110 com chuva, 90 fora das localidades, 50 dentro, 30 nas zonas 30 e nas ruas para bicicletas, 20 nas zonas partilhadas. Um sinal pode dizer outra coisa."],
      ["Combien d'alcool peut-on boire avant de conduire ?", "Quanto álcool se pode beber antes de conduzir?", "O limite é de 0,5 gramas por litro de sangue, e de 0,2 para um condutor novo em período de estágio. Acima disso: 145 euros e 2 pontos no mínimo. A partir de 1,2 gramas: tribunal, 6 pontos e até três anos de prisão. O mais seguro é não beber."],
      ["Comment résilier mon assurance auto ou habitation ?", "Como acabar o meu seguro do carro ou da casa?", "Uma vez por ano, na data de aniversário do contrato, com uma carta registada enviada pelo menos trinta dias antes. Se o aviso de pagamento não indica a data limite, ainda pode fazê-lo até sessenta dias depois. Para o carro, faça o novo seguro antes de deixar o antigo."]]
  },
  quitter: {
    fichier: "sair-do-luxemburgo", titre: "Sair do Luxemburgo", seo: "Sair do Luxemburgo: comuna, impostos, reforma e carro", theme: "Instalar-se",
    resume: "A saída declara-se na comuna o mais tardar na véspera. O imposto, o carro e a reforma ainda o acompanham muito tempo.",
    corps: [
      "Sair do país fecha alguns processos com uma assinatura, mas deixa outros abertos durante um ano ou mais, sobretudo o imposto. A ordem conta tanto como à chegada.",
      { h: "Primeiro a comuna, como à chegada" },
      "Declare a saída na sua comuna, o mais tardar na véspera do dia em que parte, ao balcão ou no MyGuichet. Os papéis pedidos mudam de comuna para comuna. Guarde uma cópia: vai servir para acabar contratos e provar a data do fim da residência.",
      "Um cidadão de fora da União que parte por mais de seis meses deve também devolver a autorização de residência, enviando-a à Direction générale de l'immigration.",
      { h: "O imposto do ano da saída" },
      "Se parte a meio do ano, só foi residente uma parte dele. O imposto retido no salário foi calculado como se ficasse doze meses: é muitas vezes alto demais, e a diferença só volta se a pedir, com uma declaração ou um acerto anual (décompte annuel). Também pode pedir para ser tributado como se tivesse sido residente todo o ano, provando o rendimento completo, o que ajuda em certos casos e noutros não.",
      "O prazo é 31 de dezembro do ano seguinte. Depois dessa data, uma declaração que não era obrigatória já não conta, e o dinheiro perde-se. Antes de partir, dê a nova morada às finanças, guarde uma conta bancária que possa receber um reembolso, e guarde os certificados de salário. Se continua a receber rendimentos do Luxemburgo, uma renda ou um salário por exemplo, continua a pagar cá imposto sobre eles como não residente.",
      { h: "Segurança social e reforma: nada se perde" },
      "Os anos de descontos no Luxemburgo continuam a ser seus. Quando chegar a altura, pede a reforma ao organismo do país onde vive, que contacta a caixa luxemburguesa. É preciso ter trabalhado pelo menos um ano no Luxemburgo para receber uma pensão luxemburguesa. Abaixo disso, os meses contam para os outros países. Guarde o seu número de matrícula e os últimos extratos.",
      "O abono de família depende de o filho viver no Luxemburgo ou de um dos pais trabalhar cá. Avise logo a Caisse pour l'avenir des enfants, senão terá de devolver o que recebeu a mais.",
      { h: "Casa, contratos e carro" },
      "Acabe o contrato de arrendamento com o pré-aviso previsto e faça a vistoria no dia em que sai mesmo. Leia os contadores de luz e gás nesse dia e envie os números: a conta final deve chegar em seis semanas. Internet, seguros e assinaturas acabam-se por escrito.",
      "A exportação de um carro matriculado no Luxemburgo tem de ser declarada em cinco dias úteis, com as duas partes do certificado de matrícula. Sem isso, continua a dever o imposto do carro. O certificado de exportação é o que o outro país lhe vai pedir. Peça também o seu historial à seguradora antes de fechar o contrato."
    ],
    aRetenir: ["Declarar a saída na comuna o mais tardar na véspera, e guardar uma cópia.", "O imposto do ano da saída acerta-se a pedido, até 31 de dezembro do ano seguinte.", "Os direitos à reforma mantêm-se e pedem-se mais tarde a partir do país de residência."],
    faq: [["Je pars vivre dans un autre pays, que faire avant de quitter le Luxembourg ?", "Volto para Portugal ou vou para outro país: que fazer antes de sair?", "Declare a saída na comuna, o mais tardar na véspera. Acabe o contrato da casa, a luz, a internet e os seguros. Dê a nova morada às finanças: uma parte do imposto volta muitas vezes, se a pedir. Declare a exportação do carro em cinco dias úteis."],
      ["Est-ce que je récupère mes impôts si je pars du Luxembourg en cours d'année ?", "Recupero impostos se sair a meio do ano?", "Muitas vezes em parte, mas só se pedir. O imposto retido é calculado como se ficasse o ano inteiro. O acerto faz-se com uma declaração ou um décompte annuel, até 31 de dezembro do ano seguinte."],
      ["Est-ce que je perds ma retraite luxembourgeoise si je quitte le pays ?", "Perco a reforma luxemburguesa se sair do país?", "Não, os períodos com descontos continuam a ser seus. Pede a pensão, na altura, ao organismo do país onde vive. É preciso pelo menos um ano de trabalho no Luxemburgo para uma pensão luxemburguesa; abaixo disso, os meses contam nos outros países."]]
  },
  papiers: {
    fichier: "documentos-de-identidade", titre: "Bilhete de identidade, passaporte e papéis perdidos", seo: "Papéis perdidos no Luxemburgo: que fazer, preços e prazos", theme: "Instalar-se",
    resume: "Onde pedir os documentos, quanto custam, e o que fazer logo em caso de perda ou roubo.",
    corps: [
      "O Luxemburgo dá um bilhete de identidade ou um passaporte aos seus nacionais. Se tem outra nacionalidade, é o consulado ou a embaixada do seu país que renova os seus documentos, mesmo vivendo aqui.",
      { h: "O bilhete de identidade luxemburguês" },
      "É obrigatório a partir dos 15 anos para um luxemburguês que vive no país. Pede-se em pessoa na comuna, no Guichet.lu, 33 avenue de la Gare, na cidade do Luxemburgo, ou no autocarro do Guichet. Conte com 10 dias úteis, ou 3 dias no processo rápido.",
      { h: "O passaporte luxemburguês" },
      "Pede-se na comuna, custa 50 euros para um adulto e vale 10 anos. Demora 7 dias úteis, ou 3 dias em urgência, por 150 euros. Cada criança tem o seu passaporte. Alguns países exigem ainda seis meses de validade.",
      { h: "Papéis perdidos ou roubados" },
      "Declare a perda ou o roubo à polícia, numa esquadra ou no MyGuichet. Recebe um certificado, necessário para fazer novos documentos. Avise também a sua comuna. Com um bilhete luxemburguês, avise o Guichet.lu, que o suspende: tem 7 dias úteis para o encontrar antes de ser anulado.",
      "Se a carteira tinha também os cartões do banco, ligue primeiro ao banco para os bloquear."
    ],
    aRetenir: ["Papéis perdidos: polícia, depois comuna, depois novo pedido.", "Estrangeiro: renove os documentos no seu consulado.", "Uma criança tem o seu próprio passaporte."],
    faq: [["J'ai perdu mon portefeuille ou mes papiers, que faire ?", "Perdi a carteira ou os documentos: que fazer?", "Ligue primeiro ao banco para bloquear os cartões. Declare depois a perda ou o roubo à polícia, na esquadra ou no MyGuichet: o certificado serve para fazer novos documentos. Avise também a comuna. Para um novo cartão de cidadão ou passaporte, dirija-se ao seu consulado."],
      ["Comment obtenir un extrait de casier judiciaire ?", "Como obter um registo criminal?", "É gratuito: no MyGuichet, por email, por correio ou no local. O boletim n.º 3 é o mais comum. O n.º 5 é para trabalhar com crianças. Se não é luxemburguês, só mostra as condenações no Luxemburgo: podem pedir-lhe também o do seu país."],
      ["Où faire traduire un document officiel ?", "Onde mandar traduzir um documento oficial?", "A um tradutor ajuramentado: os serviços em geral só aceitam esses. O Ministério da Justiça publica os nomes, língua por língua. Peça o preço a vários. Antes de pagar, veja se é preciso: um documento em francês, alemão ou inglês é muitas vezes aceite como está."],
      ["Où faire légaliser une signature ?", "Onde reconhecer uma assinatura?", "Na sua comuna ou num notário. Vá em pessoa com o cartão de identidade ou o passaporte, e assine no local: um papel já assinado é recusado. A comuna cobra uma pequena taxa. É também aí que se assina a autorização para uma criança que viaja sem os pais."],
      ["Un autre pays me demande une apostille, où l'obtenir ?", "Outro país pede-me uma apostila. Onde a obtenho?", "Para um documento feito no Luxemburgo: no balcão dos passaportes e legalizações, ou em linha no MyGuichet. Custa 20 euros. Dentro da União Europeia, uma certidão de nascimento ou de casamento luxemburguesa não precisa dela. Para um documento feito no estrangeiro, contacte o país que o emitiu."]]
  },
  administration: {
    fichier: "servicos-publicos", titre: "Como funcionam os serviços públicos", seo: "Serviços públicos no Luxemburgo: o que é rápido e o que não é", theme: "Instalar-se",
    resume: "Um país pequeno, com pessoas a quem se pode falar. Mas o correio e a presença continuam a ser a regra para alguns pedidos.",
    corps: [
      "Os serviços públicos do Luxemburgo surpreendem pela positiva a maior parte de quem chega. O país é pequeno, e numa visita consegue-se muitas vezes o que noutro lado levaria várias semanas e três formulários.",
      { h: "O que é rápido" },
      "Muitos documentos são dados logo ao balcão: certificado de residência, certificado de registo, cópias autenticadas. As comunas trabalham sobretudo por marcação, o que evita as filas, e respondem em francês, em alemão e muitas vezes em inglês. Um telefonema ou um email recebe em geral resposta de uma pessoa que conhece o processo.",
      { h: "O que continua lento, ou em papel" },
      "Nem tudo está online. Alguns pedidos só se fazem por correio ou em pessoa, como o registo de uma carta de condução estrangeira. Outros pedem um certificado obtido noutro lado: sem declaração na comuna, não há certificado de residência, e portanto nem chèque-service nem inscrição na escola. São estas cadeias, mais do que a lentidão, que alongam a instalação. Conhecer a ordem dos passos ajuda muito.",
      { h: "Três hábitos úteis" },
      "Marque online logo que possível, sobretudo no início do ano escolar. Verifique a lista de documentos no site da sua comuna, porque muda de uma para outra. E guarde por escrito o que lhe dizem: um bom atendimento não substitui um documento com data."
    ],
    aRetenir: ["Muitos documentos são dados logo ao balcão.", "É a cadeia dos pedidos que demora, e não os prazos.", "Marcar cedo, e verificar a lista de documentos na comuna."],
    faq: [["À qui signaler un trou dans la route ou un lampadaire cassé ?", "A quem comunico um buraco na estrada ou um candeeiro partido?", "À sua comuna. Na capital, use a ferramenta Report-It em vdl.lu: é informado do seguimento. Também pode ligar para o 4796-3640. A Cidade tenta reparar em 48 horas e avisa o serviço certo se a estrada não for dela."],
      ["J'entends une sirène ou mon téléphone sonne très fort, que faire ?", "Ouço uma sirene ou o telemóvel toca muito alto. O que faço?", "Pode ser um teste: as sirenes são testadas uma vez por mês, a uma segunda-feira. Uma mensagem de teste di-lo, e não tem de fazer nada. Se não for um teste, leia a mensagem e faça o que ela pede. Todos os alertas estão também em lu-alert.lu e na aplicação gratuita LU-Alert, onde escolhe os lugares a seguir."]]
  },
  luxtrust: {
    fichier: "luxtrust-e-myguichet", titre: "LuxTrust e MyGuichet", seo: "LuxTrust e MyGuichet: como obter o acesso online no Luxemburgo", theme: "Instalar-se",
    resume: "A identidade digital que abre os serviços online. Muito mais barata através do seu banco.",
    corps: [
      "A LuxTrust é a identidade digital mais usada no Luxemburgo. Dá acesso ao MyGuichet.lu, onde se faz a maior parte dos pedidos, e serve também para confirmar operações bancárias. Não é a única chave: o MyGuichet.lu aceita também o bilhete de identidade eletrónico luxemburguês e a identificação eIDAS de outros países europeus, e alguns pedidos não precisam de acesso.",
      { h: "Obtê-la ao melhor preço" },
      "O caminho mais barato é um banco luxemburguês, que muitas vezes a dá de graça aos clientes. Sem conta no país, encomenda-se diretamente e paga-se. É mais uma razão para abrir a conta cedo. O bilhete de identidade luxemburguês também serve, se os certificados foram ativados no momento do pedido: depois já não é possível, e expiram ao fim de cinco anos.",
      { h: "O que não se faz online" },
      "Não conte com tudo online. O registo de uma carta de condução estrangeira, por exemplo, faz-se só por correio ou ao balcão. Em contrapartida, o portal permite seguir o andamento de um pedido, o que uma carta não permite."
    ],
    aRetenir: ["Abrir primeiro a conta bancária: a LuxTrust vem a seguir e custa menos.", "O portal permite seguir o estado de um pedido.", "Alguns pedidos continuam em papel, como a carta de condução."],
    faq: []
  },
  emmenagement: {
    fichier: "instalar-a-casa", titre: "Entrar em casa e mobilar", seo: "Entrar numa casa no Luxemburgo: candeeiros, móveis, obras", theme: "Casa",
    resume: "A casa é muitas vezes entregue sem candeeiros, e há lojas de quatro países ao alcance do carro.",
    corps: [
      "Duas coisas surpreendem quem entra numa casa aqui: o que ela contém na entrega das chaves, e as lojas de quatro países ao alcance do carro.",
      { h: "Muitas casas arrendam-se sem candeeiros" },
      "Muitas casas são entregues com fios no teto e nenhuma luz montada. Não é um defeito nem um esquecimento, é o costume aqui. Conte com os candeeiros e a sua montagem desde o primeiro dia, e verifique este ponto na vistoria de entrada, não depois.",
      { h: "Comprar dos dois lados da fronteira" },
      "As cadeias de móveis e eletrodomésticos têm lojas dos dois lados da fronteira, e as promoções não são ao mesmo tempo. Para uma compra grande, vale muitas vezes a pena comparar na Bélgica, em França ou na Alemanha, contando com o custo da entrega para cá da fronteira."
    ],
    aRetenir: ["Comparar os preços dos dois lados da fronteira antes de uma compra grande.", "Contar com os candeeiros: raramente estão montados na entrega das chaves."],
    faq: [["Faut-il un permis pour un abri de jardin ou de petits travaux ?", "É preciso licença para um abrigo de jardim ou pequenas obras?", "Pergunte sempre à comuna antes de começar: é ela que fixa a lista das pequenas obras sem licença. Em janeiro de 2025, o Ministério da Habitação anunciou que os abrigos com menos de 12 m² deixariam de precisar de qualquer pedido, e os de 12 a 20 m² só de uma declaração. Não conseguimos confirmar que a regra já se aplica em todo o lado."]]
  },
  animaux: {
    fichier: "caes-e-animais", titre: "Cães e outros animais", seo: "Ter um cão no Luxemburgo: registo, taxa, trela e viagens", theme: "Família",
    resume: "Um cão declara-se na comuna, com chip, certificado do veterinário e seguro. Segue-se uma taxa anual, fixada por cada comuna.",
    corps: [
      "No Luxemburgo, todos os cães têm de ser identificados, declarados e segurados, e pagam uma taxa anual. Não é complicado, mas os papéis juntam-se por uma ordem precisa.",
      { h: "Três passos, por esta ordem" },
      "Primeiro, o veterinário. O cão tem de ter um chip, posto por um veterinário autorizado no máximo quatro meses depois do nascimento. O veterinário passa um certificado com a raça, o sexo, a cor, o número do chip e a vacina contra a raiva válida.",
      "Depois, o seguro. Precisa de uma prova de que um contrato de responsabilidade civil cobre os danos causados pelo cão, com uma seguradora autorizada no Luxemburgo. Muitos contratos familiares incluem isto, mas não todos: peça um certificado que mencione o cão.",
      "Por fim, a declaração na comuna, com os dois certificados. A lei dá quatro meses a contar do nascimento. A comuna dá um recibo, que deve guardar. Se chega do estrangeiro com um cão, tem um mês para o declarar: o mais simples é fazê-lo com a sua própria declaração de chegada.",
      { h: "A taxa e as mudanças" },
      "Todas as comunas cobram uma taxa anual. A lei fixa um mínimo de dez euros, e cada comuna decide o valor real. Os cães de assistência e de salvamento não pagam. Se o cão morrer ou se perder durante o ano, nada é devolvido.",
      "Se mudar de comuna, tem um mês para declarar o cão na nova, com o recibo da antiga. A taxa só se paga lá a partir do 1 de janeiro seguinte, se provar que a pagou na anterior. O mesmo prazo de um mês vale para quem fica com um cão já declarado.",
      { h: "Trela e cães com regras especiais" },
      "Dentro das localidades, o cão anda de trela, e também nos transportes públicos, nas partes comuns dos prédios, nos parques de estacionamento, nas bombas de gasolina, nos campos de desporto e nas ciclovias. Fora delas, tem de ficar sob controlo.",
      "Quatro raças são consideradas potencialmente perigosas: Staffordshire bull terrier, Mastiff, American Staffordshire terrier e Tosa, e os cães parecidos. É preciso uma autorização do ministro da Agricultura antes de ter o cão, uma formação, um curso com exame cujo diploma vale três anos, e uma segunda declaração nos dezoito meses a seguir ao nascimento. Informe-se antes de comprar ou trazer um cão destes.",
      { h: "Viajar com o animal" },
      "Para passar uma fronteira na União com um cão, um gato ou um furão, é preciso um passaporte europeu para animais, um chip e a vacina contra a raiva válida. O chip tem de ser posto antes da vacina. A primeira vacina só é possível a partir das doze semanas, e depois é preciso esperar pelo menos vinte e um dias. Um reforço atrasado conta como primeira vacina, e o prazo recomeça. Para fora da União, informe-se vários meses antes."
    ],
    aRetenir: ["Chip, certificado do veterinário, seguro, e depois declaração na comuna.", "Taxa anual fixada pela comuna, no mínimo dez euros, sem devolução.", "Dentro das localidades, a trela é a regra."],
    faq: [["Comment déclarer son chien au Luxembourg ?", "Como declarar o meu cão no Luxemburgo?", "Peça ao veterinário um chip e um certificado, e depois um certificado de seguro de responsabilidade civil que cubra o cão. Com os dois, declare-o na sua comuna, que lhe dá um recibo. Tem quatro meses a contar do nascimento, e um mês se chega do estrangeiro com ele."],
      ["Mon animal est malade la nuit ou le dimanche, où aller ?", "O meu animal está doente à noite ou ao domingo: onde ir?", "A um veterinário de serviço: o serviço dura das 8 horas até às 8 horas do dia seguinte. O Portail Santé remete para a associação dos veterinários, que diz quem está de serviço."],
      ["Mon chien ou mon chat vient d'un pays hors de l'Union européenne, que faut-il ?", "O meu cão ou gato vem de fora da União: o que é preciso?", "Um chip, uma vacina contra a raiva feita pelo menos 21 dias antes da partida, e um certificado do veterinário oficial. Para alguns países é preciso também uma análise de sangue e depois 3 meses de espera: comece cedo. Um animal sem papéis em ordem pode ser apreendido."],
      ["J'ai trouvé ou perdu un chat ou un chien, que faire ?", "Encontrei ou perdi um gato ou um cão. O que faço?", "Peça a um veterinário ou a um abrigo que leia o chip: cães e gatos têm de estar identificados, e o chip leva ao dono. Se estiver ferido ou em perigo, ligue para o 112. Se perdeu o seu, avise os abrigos, os veterinários e a polícia. A associação Sichhënn.lu também ajuda a procurar."]]
  },
  dechets: {
    fichier: "lixo-e-estacionamento", titre: "Lixo, reciclagem e estacionamento", seo: "Lixo e reciclagem no Luxemburgo, e estacionar perto de casa", theme: "Casa",
    resume: "A comuna fornece os caixotes, publica o calendário e dá acesso ao centro de reciclagem.",
    corps: [
      "O lixo é assunto da comuna: ela fornece os caixotes, publica o calendário de recolha e dá acesso ao centro de reciclagem. Separa-se muito, com dias diferentes para o lixo doméstico, o papel e cartão, o vidro, as embalagens, os restos orgânicos e o lixo do jardim.",
      "Os objetos grandes e os lixos especiais levam-se ao centro de reciclagem, muitas vezes com uma prova de morada. Veja onde fica e a que horas abre logo que entrar em casa.",
      "A comuna trata também de muitos serviços do dia a dia: certificados, autorizações de estacionamento para residentes, inscrições na escola e nos tempos livres, chèque-service."
    ],
    aRetenir: ["Tudo passa pela comuna.", "Encontrar o centro de reciclagem logo que entrar em casa.", "Pedir o calendário de recolha."],
    faq: [["Où garer ma voiture près de chez moi ?", "Onde estacionar o carro perto de casa?", "Muitos bairros são reservados aos residentes. Peça uma autorização (vignette) à comuna, com o documento do carro: serve também para um carro da empresa. O preço muda: na capital, a primeira é gratuita e a segunda custa 60 euros por ano. Sem ela, conte com 0,50 a 2 euros por hora, das 8 às 18 horas. Para ir ao centro, deixe o carro num parque à entrada da cidade (P+R) e apanhe o autocarro ou o elétrico, gratuitos. No Bouillon e em Kockelscheuer, as primeiras 24 horas são gratuitas, depois são 10 euros por dia."],
      ["Où jeter un vieux canapé ou un meuble ?", "Onde deitar fora um sofá velho ou um móvel?", "No centro de reciclagem da comuna, muitas vezes com uma prova de morada. Algumas comunas também recolhem os objetos grandes em casa: pergunte as datas."],
      ["Que faire des vieux médicaments ?", "O que faço aos medicamentos velhos?", "Leve-os ao farmacêutico. Também pode deixá-los gratuitamente no centro de reciclagem da capital, ou na SuperDrecksKëscht quando ela passa. Não os deite no lixo, no lava-loiça nem na sanita."]]
  },
  choisir_commune: {
    fichier: "escolher-onde-viver", titre: "Escolher onde viver", seo: "Onde viver no Luxemburgo: como escolher a comuna certa", theme: "Casa",
    resume: "O bom critério não é a distância, mas a forma como se desloca e os trajetos de todos os dias.",
    corps: [
      "Muita gente escolhe a comuna no mapa, com um círculo à volta do trabalho. É a melhor maneira de se enganar: duas comunas à mesma distância podem dar vidas muito diferentes.",
      { h: "Primeira pergunta: carro ou transportes?" },
      "De carro, a distância pesa pouco e pode alargar a zona, o que baixa bastante a renda. Veja o tempo às horas de ponta, e não os quilómetros: vinte quilómetros podem demorar quarenta e cinco minutos de manhã. Verifique também o estacionamento, em casa e no trabalho.",
      "De transportes, é o contrário. Serem gratuitos não serve de nada se não passa nenhuma linha. Veja os horários reais na paragem mais próxima, às horas que lhe interessam, também à noite e ao fim de semana. Uma comuna com autocarro de dez em dez minutos à semana pode ter só um por hora ao sábado.",
      { h: "Segunda pergunta: os trajetos com hora fixa" },
      "Para uma família, o que organiza o dia é a escola e sobretudo a creche ou os tempos livres, duas vezes por dia a hora certa. Se os filhos vão para uma escola precisa, procure casa à volta dela, não do escritório. Antes de assinar, simule um dia completo: se não funciona no papel, não funcionará na vida real.",
      { h: "O que se esquece" },
      "Veja a distância a pé até à paragem ou à estação, um parque de estacionamento para apanhar o comboio, as lojas próximas, a creche da comuna e o centro de reciclagem. A comuna é também o balcão para o registo, o chèque-service e a escola: os seus horários contam."
    ],
    aRetenir: ["De carro, alargar a zona e ver o tempo às horas de ponta.", "De transportes, verificar os horários reais na paragem mais próxima.", "Procurar à volta da escola, e não do escritório."],
    faq: [["Sur quels critères choisir sa commune ?", "Como escolher a comuna onde viver?", "Não pela distância. De carro, alargue a zona e veja o tempo às horas de ponta. De transportes, verifique os horários reais, também ao fim de semana. E procure à volta da escola, não do escritório."]]
  },
  lire_adresse: {
    fichier: "verificar-uma-morada", titre: "Verificar uma morada antes de assinar", seo: "Zonas de cheias, ruído e obras no Luxemburgo, morada a morada", theme: "Casa",
    resume: "Cheias, chuvas fortes, ruído, projetos de construção, património, terreno: o Estado publica estes mapas, e leem-se em poucos minutos.",
    corps: [
      "Uma visita dura vinte minutos, um contrato ou um empréstimo muito mais. O que a morada sofre nem sempre se vê nesse dia. O Estado publica mapas que o dizem.",
      { h: "A água: três cheias, e as chuvas fortes" },
      "A administração da água (Administration de la gestion de l'eau) desenha três cenários. A cheia decenal tem uma hipótese em dez de acontecer cada ano. A centenal tem uma em cem, ou seja, cerca de uma em quatro durante um empréstimo de trinta anos. A cheia extrema é o cenário mais largo. Uma morada pode estar fora da primeira zona e dentro da terceira: leia as três.",
      "Um quarto mapa mostra as chuvas fortes, a água que corre pelo chão numa trovoada, longe de qualquer rio, como no vale do Ernz em 2016 e no Mullerthal em 2018.",
      { h: "O ruído: o que o mapa mede" },
      "Os mapas de ruído são feitos pela Administration de l'environnement, segundo a diretiva europeia 2002/49/CE. Mostram as grandes estradas, todas as ruas da zona urbana cartografada, as grandes linhas de comboio e o aeroporto. São de 2021. O indicador chama-se Lden: uma média do ano, em que a tarde e a noite contam mais do que o dia. Os mapas começam nos 55 decibéis.",
      { h: "A vida da rua" },
      "Não encontrámos nenhum mapa oficial que diga se uma rua é animada ou calma. Volte lá numa noite de semana e num sábado, à hora a que dorme e à hora a que sai para o trabalho.",
      { h: "O que vai ser construído, o que está protegido, o terreno" },
      "Os planos aprovados (plans d'aménagement particulier, PAP) mostram onde se vai construir um bairro: obras, e depois vizinhos. O mapa dos sítios e monumentos protegidos conta para quem compra, porque um prédio protegido não se transforma livremente. O plano cadastral mostra os limites de cada terreno: compare-os com o que viu na visita.",
      { h: "Onde ler estes mapas" },
      "Neste site, a ferramenta Comparer des logements (em francês) põe estes mapas sobre as suas moradas. A resposta é uma de três: na zona, fora da zona, ou não lido. Um serviço que não respondeu não quer dizer fora da zona. Os mesmos mapas estão em map.geoportail.lu. Antes de se comprometer, o que vale é a página oficial.",
      { h: "O que os mapas não dizem" },
      "Um mapa não examina o prédio: não diz se a cave já teve água. Faça perguntas ao vendedor ou ao senhorio. Abaixo de 55 decibéis o mapa do ruído está vazio, e vazio não quer dizer silencioso: uma estrada secundária ou uma rua de cafés não aparecem."
    ],
    aRetenir: ["Ler os três mapas de cheias e o das chuvas fortes: uma morada pode estar fora de um e dentro de outro.", "O mapa do ruído começa nos 55 decibéis: vazio não quer dizer silencioso.", "Um mapa situa o terreno, não examina o prédio. A rua verifica-se no local, a várias horas."],
    faq: [["Comment savoir si une adresse est en zone inondable au Luxembourg ?", "Como saber se uma morada está em zona de cheias?", "A administração da água publica três mapas de cheias, decenal, centenal e extrema, e um das chuvas fortes. Estão no geoportal nacional e na ferramenta Comparer des logements deste site, que responde para cada morada: na zona, fora da zona, ou não lido."],
      ["Que vérifier autour d'un logement avant de louer ou d'acheter ?", "O que verificar à volta de uma casa antes de arrendar ou comprar?", "Primeiro a água e o ruído, depois os planos de construção aprovados, os monumentos protegidos e o terreno no plano cadastral. Um mapa situa o terreno, não examina o prédio."]]
  },
  logement_abordable: {
    fichier: "habitacao-acessivel", titre: "Comprar uma casa a preço acessível", seo: "Habitação acessível no Luxemburgo: limites de rendimento", theme: "Casa",
    resume: "Um preço abaixo do mercado, em troca de limites de rendimento e de uma revenda controlada.",
    corps: [
      "Promotores públicos vendem casas abaixo do preço do mercado. É preciso um certificado do balcão das ajudas à habitação (Guichet unique des aides au logement), válido no ano em que é passado e pelo menos seis meses. Há duas condições, ao mesmo tempo, e a primeira elimina mais gente do que a segunda.",
      { h: "Não ter outra casa" },
      "Nem o senhor ou a senhora, nem ninguém que viva consigo, pode ter mais de um terço de outra casa, no Luxemburgo ou no estrangeiro, o mais tardar nove meses depois da entrega das chaves. É o que diz a lei; o site do ministério conta a partir da escritura. Na dúvida, conte a partir da escritura. Um apartamento guardado em Portugal, mesmo arrendado, basta para excluir toda a família.",
      { h: "Ficar abaixo do limite de rendimento" },
      "Conta o rendimento de todas as pessoas que vivem na casa, menos o dos filhos a cargo. Junte todos os rendimentos, também os do estrangeiro: é o Guichet unique que faz as contas.",
      "Limites do rendimento líquido anual, para a venda acessível (vente abordable) e depois para a venda a custo moderado (vente à coût modéré):",
      { l: ["1 adulto sem filhos a cargo: 61 422,07 €, depois 72 339,21 €", "Casal ou família sem filhos a cargo: 92 137,91 €, depois 108 518,41 €", "Com 1 filho a cargo: 116 708,66 €, depois 137 448,34 €", "Com 2 filhos a cargo: 141 279,41 €, depois 166 387,86 €", "Com 3 filhos a cargo: 165 850,16 €, depois 195 327,38 €", "Por cada filho a mais: mais 18 425,66 €, depois mais 21 699,84 €"] },
      "São os limites de 2026. A 24 de dezembro de 2026 não tínhamos encontrado limites próprios para 2027: confirme antes de pedir.",
      "Acolher um pai ou uma mãe idosos não aumenta o limite, que só sobe com os filhos a cargo, mas junta o rendimento deles às contas, e também a casa que possam ter.",
      { h: "Uma revenda a preço controlado" },
      "Estas casas são vendidas com um direito sobre o terreno (bail emphytéotique) de 99 anos, durante o qual o promotor público pode recomprar. O preço de recompra parte do que pagou, menos as ajudas recebidas, sobe com o índice do custo da construção e desce com o desgaste. Não conte com um lucro de mercado: é uma casa para viver, não um investimento."
    ],
    aRetenir: ["Uma casa no estrangeiro exclui toda a família.", "O limite só sobe com os filhos a cargo.", "Revenda a preço controlado: para viver, não para investir."],
    faq: [["Qui peut prétendre à un logement à coût modéré ?", "Quem pode comprar uma casa a custo moderado?", "É preciso ficar abaixo de um limite de rendimento líquido e não ter outra casa, no Luxemburgo ou no estrangeiro, o mais tardar nove meses depois da entrega das chaves. Isto vale também para todas as pessoas que vivem consigo."]]
  },
  conseil_fiscal: {
    fichier: "primeiro-ano-impostos", titre: "Impostos no primeiro ano: o que fazer", seo: "Primeiro ano no Luxemburgo: classe de imposto e poupanças", theme: "Dinheiro e impostos",
    resume: "Verificar a classe de imposto e corrigi-la, depois usar as deduções que compensam: 111bis a 4 500 € em 2026 e a poupança-habitação.",
    corps: [
      "No primeiro ano, algumas decisões simples pesam mais no imposto do que todo o resto.",
      { h: "Primeiro, verificar a classe de imposto" },
      "O imposto de cada mês depende da ficha de imposto (fiche de retenue d'impôt). Para um trabalhador que começa, as finanças emitem-na sozinhas depois da inscrição na segurança social feita pelo patrão, em cerca de trinta dias úteis: não é preciso pedi-la. O que é preciso é verificá-la, porque a situação familiar é por vezes mal registada. Nem o trabalhador nem o patrão a podem corrigir.",
      "Peça logo a correção ao serviço de finanças RTS da sua comuna, de preferência com o formulário 164 R. A diferença acerta-se mais tarde, mas é melhor não adiantar esse dinheiro durante meses.",
      { h: "O contrato de poupança-reforma, chamado 111bis" },
      "O que paga para um contrato de poupança-reforma (prévoyance-vieillesse) deduz-se até 4 500 euros por ano e por contribuinte desde 1 de janeiro de 2026, em vez de 3 200 euros antes. O limite é igual em qualquer idade, e cada cônjuge com contrato próprio tem o seu. Em troca, o dinheiro fica preso: contrato de dez anos no mínimo, pago entre os 60 e os 75 anos, de uma vez, como renda ou dos dois modos. Não se pode levantar antes, salvo doença grave ou invalidez.",
      { h: "A poupança-habitação" },
      "O que põe numa poupança-habitação (épargne-logement) deduz-se até 1 344 euros por ano e por pessoa da família se o titular tem entre 18 e 40 anos no início do ano, e 672 euros acima dessa idade. O limite aumenta com o cônjuge tributado em conjunto e com cada filho. O dinheiro tem de servir para a sua casa: usado para outra coisa antes de dez anos, a dedução é retirada.",
      "Esta condição de idade vale até 31 de dezembro de 2026. A partir do ano de 2027, uma lei de 18 de novembro de 2026 acaba com ela: o limite é de 1 344 euros em qualquer idade.",
      { h: "O resto" },
      "Despesas reais, seguros, guarda dos filhos e juros do empréstimo têm cada um o seu guia. Para um casal em que um trabalha fora do Luxemburgo, a escolha da classe 2 merece uma conta: veja o guia das classes de imposto. Os limites mudam: antes de assinar um contrato por razões fiscais, vale a página oficial."
    ],
    aRetenir: ["Classe errada: pedir logo a correção ao serviço RTS, formulário 164 R.", "111bis: até 4 500 € por ano e por contribuinte desde 2026, dinheiro preso pelo menos até aos 60 anos.", "Poupança-habitação: 1 344 € por pessoa até aos 40 anos, 672 € depois. A partir de 2027, 1 344 € em qualquer idade."],
    faq: [["Comment faire corriger une classe d'impôt inexacte ?", "Como corrigir uma classe de imposto errada?", "Acontece, sobretudo no primeiro ano. Nem o trabalhador nem o patrão a podem corrigir: peça a mudança ao serviço RTS da sua comuna, de preferência com o formulário 164 R, sem esperar."],
      ["Comment obtient-on sa fiche de retenue d'impôt ?", "Como recebo a ficha de imposto?", "Sem fazer nada: as finanças emitem-na depois da inscrição na segurança social feita pelo patrão, em cerca de trinta dias úteis. O que deve fazer é verificar a classe assim que a receber."]]
  },
  impatries: {
    fichier: "regime-dos-impatriados", titre: "O regime fiscal dos impatriados", seo: "Regime dos impatriados no Luxemburgo: metade sem imposto", theme: "Dinheiro e impostos",
    resume: "Só para perfis precisos: metade do salário bruto sem imposto, durante nove anos no máximo.",
    corps: [
      "Este regime só diz respeito a uma minoria, mas o efeito é grande. Desde 1 de janeiro de 2025, 50 % do salário bruto anual fica sem imposto, até 400 000 euros de salário. Já não é um prémio à parte: vale para todo o salário.",
      { h: "Quem pode ter direito" },
      "É para quem veio mesmo do estrangeiro para o posto. Nos cinco anos anteriores, não pode ter sido residente fiscal no Luxemburgo, nem ter trabalhado cá, nem ter vivido a menos de cento e cinquenta quilómetros da fronteira. É preciso também um salário fixo bruto de cerca de 75 000 euros por ano, sem benefícios em espécie. Na empresa, os impatriados não podem passar 30 % do pessoal, com regras mais leves para empresas recentes.",
      { h: "Dois efeitos que se esquecem" },
      "O rendimento líquido sobe, e pode passar limites usados noutro lado, por exemplo para a habitação acessível ou certas ajudas.",
      "E o regime acaba. Vale para o ano em que começa a trabalhar cá mais os oito seguintes, ou seja, nove anos no máximo. Um empréstimo de vinte e cinco ou trinta anos deve ser calculado com o salário depois do regime, não com o de hoje.",
      "Não é automático: pede-se através do patrão, que tem declarações a fazer. Verifique-o nos primeiros recibos de salário."
    ],
    aRetenir: ["Condições estritas, entre elas ter vivido longe da fronteira nos cinco anos anteriores.", "Nove anos no máximo, depois acaba.", "Calcular um empréstimo longo com o salário depois do regime."],
    faq: [["Qu'est-ce que le régime des impatriés ?", "O que é o regime dos impatriados?", "Metade do salário bruto sem imposto, durante nove anos no máximo. As condições são estritas: por exemplo, não ter vivido a menos de 150 km da fronteira nos cinco anos anteriores."]]
  },
  interets: {
    fichier: "deduzir-juros-do-credito", titre: "Deduzir os juros do crédito da casa", seo: "Juros do crédito à habitação no Luxemburgo: quanto se deduz", theme: "Dinheiro e impostos",
    resume: "O limite multiplica-se pelo número de pessoas da família, o que muda tudo.",
    corps: [
      "Os juros do empréstimo da casa onde vive deduzem-se do imposto. Desde o ano fiscal de 2024, o limite depende de há quanto tempo lá vive: dedução completa no ano em que é fixado o valor locativo e no seguinte, depois 4 000 euros por ano durante quatro anos, 3 000 euros durante os cinco seguintes, e 2 000 euros a partir daí.",
      { h: "O que decide: quem vive em casa" },
      "O limite soma-se de novo para o cônjuge ou parceiro tributado em conjunto e para cada filho que dá direito a uma redução de imposto. Para um casal com dois filhos é portanto quatro vezes maior: 16 000 euros por ano, depois 12 000, depois 8 000.",
      { l: ["Anos 1 e 2: sem limite", "Anos 3 a 6: 4 000 € para uma pessoa, 8 000 € para um casal, 16 000 € para um casal com 2 filhos", "Anos 7 a 11: 3 000 €, 6 000 € e 12 000 €", "Depois: 2 000 €, 4 000 € e 8 000 €"] },
      "Num empréstimo de 800 000 euros a 4,3 %, os juros do primeiro ano rondam 34 000 euros. Os dois primeiros anos passam por inteiro, mas a partir do terceiro o limite corta quase metade dos juros. Faça as contas antes de se comprometer.",
      "As ajudas do Estado aos juros descontam-se da despesa, e os juros de uma segunda casa não se deduzem."
    ],
    aRetenir: ["O limite multiplica-se pelo número de pessoas da família.", "Os dois primeiros anos não têm limite.", "Só para a casa principal."],
    faq: [["Les intérêts d'un prêt immobilier sont-ils déductibles ?", "Os juros do crédito da casa são dedutíveis?", "Sim, para a casa principal. A dedução é completa nos dois primeiros anos, depois tem limite, e esse limite multiplica-se pelo número de pessoas da família, com cônjuge e filhos."]]
  },
  metiers_sante: {
    fichier: "trabalhar-na-saude", titre: "Trabalhar na saúde", seo: "Auxiliar, enfermeiro ou médico no Luxemburgo: diploma e licença", theme: "Trabalho",
    resume: "Auxiliar de saúde, enfermeiro, médico: primeiro o reconhecimento do diploma estrangeiro, depois a autorização para exercer. Conte 2 a 6 semanas para uma equivalência, 3 meses no máximo.",
    corps: [
      "Uma profissão da saúde não se exerce no Luxemburgo sem autorização do Ministério da Saúde, mesmo com diploma e contrato assinado. Vale para auxiliares, enfermeiros, parteiras, fisioterapeutas, assistentes sociais, técnicos de laboratório e outras profissões. Há dois passos: o diploma, depois a autorização.",
      { h: "Primeiro passo: reconhecer o diploma" },
      "Um diploma luxemburguês não precisa de mais nada. Um diploma estrangeiro tem de ser reconhecido. Até ao nível do ensino secundário, como muitas vezes o de auxiliar, o pedido vai para o Ministério da Educação. Acima, para o Ministério do Ensino Superior. Custa 75 euros nos dois casos.",
      "Na Educação, a resposta chega em princípio em 2 a 6 semanas com o processo completo, e em 3 meses no máximo. Não é automático: comparam a duração e o conteúdo da formação. Podem pedir um estágio de adaptação ou uma prova, por mais 300 euros. Uma recusa não é reembolsada.",
      "Os enfermeiros de cuidados gerais e as parteiras formados na União saltam este passo se o diploma está na lista da diretiva europeia. É o caso a verificar para um diploma português: pedem logo a autorização.",
      { h: "Um diploma de fora da União" },
      "É bem mais difícil. O diploma já tem de estar reconhecido num país da União, com três anos de experiência nesse país. Também para um médico, o reconhecimento noutro país da União, com o direito de lá exercer, vem primeiro. É preciso ainda uma autorização de residência válida ou proteção internacional.",
      { h: "Segundo passo: a autorização para exercer" },
      "Pede-se no MyGuichet, mesmo sem LuxTrust. Custa 75 euros, e 450 euros para um médico. Junte o documento de identidade, um registo criminal e um atestado de boa saúde com menos de três meses, o diploma e a decisão de reconhecimento.",
      "A língua conta. Se a sua língua materna não é o francês, o alemão nem o luxemburguês, prove o nível B2 em francês ou em alemão: um diploma nessa língua, experiência num país onde se fala, ou um exame no Institut national des langues."
    ],
    aRetenir: ["Primeiro o reconhecimento do diploma, depois a autorização para exercer.", "Enfermeiro ou parteira formado na União: muitas vezes logo a autorização.", "Diploma de fora da União: já tem de estar reconhecido num país da União."],
    faq: [["Mon diplôme d'aide-soignant est-il reconnu au Luxembourg ?", "O meu diploma de auxiliar de saúde é reconhecido?", "Não automaticamente. Peça a equivalência ao Ministério da Educação: 75 euros, resposta em 2 a 6 semanas em princípio, 3 meses no máximo. Podem exigir um estágio ou uma prova, por mais 300 euros. Depois peça a autorização para exercer ao Ministério da Saúde, também 75 euros."],
      ["Je suis infirmier ou infirmière, comment travailler au Luxembourg ?", "Sou enfermeiro ou enfermeira: como trabalhar no Luxemburgo?", "Peça a autorização para exercer no MyGuichet, por 75 euros. Se o diploma é da União e está na lista europeia, não precisa de o reconhecer antes. Senão, o reconhecimento vem primeiro. É preciso também falar francês, alemão ou luxemburguês."],
      ["Comment exercer comme médecin au Luxembourg ?", "Como exercer medicina no Luxemburgo?", "Peça a autorização ao Ministério da Saúde, no MyGuichet, por 450 euros. Um diploma de fora da União tem primeiro de ser reconhecido noutro país da União, com o direito de lá exercer. Prove o nível B2 em francês ou em alemão se nenhuma língua do país é a sua língua materna."]]
  }
};
