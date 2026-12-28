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
      ["Mon loyer est trop lourd, l'État peut-il m'aider ?", "A renda é demasiado pesada. O Estado pode ajudar?", "Sim, com 10 a 520 € por mês. A renda sem despesas tem de passar de 25 % do rendimento líquido da casa. Esse rendimento não pode passar de 45 473,65 € por ano para uma pessoa só, ou 86 396,09 € com um filho. O pedido faz-se a qualquer momento, e tem de o refazer se mudar de casa."],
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
    faq: [["Combien touche-t-on à la naissance d'un enfant ?", "Quanto se recebe quando nasce uma criança?", "1 740,09 €, em 3 partes de 580,03 €. É preciso fazer os exames previstos durante a gravidez, depois do parto e, para a criança, até aos 2 anos. Peça cada parte no prazo de um ano. Uma mulher que trabalha aqui e vive num país vizinho também pode ter direito, se o país dela não pagar a mesma ajuda."]]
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
      ["Combien l'État paie-t-il pour la crèche ?", "Quanto paga o Estado pela creche?", "Até 7 € por hora na creche e 5,40 € numa ama reconhecida (assistant parental), para 60 horas por semana no máximo. O resto paga você, conforme o rendimento e o número de filhos. Pergunte o preço exato à creche antes de assinar, porque ela pode cobrar mais do que este limite."],
      ["La garde avant et après l'école est-elle payante ?", "A guarda antes e depois da escola é paga?", "Não. Em semana de escola é gratuita para as crianças que já andam na escola, de segunda a sexta, das 7h às 19h, nas maisons relais. Se o preço for maior do que o limite do Estado, paga a diferença. Nas férias, paga conforme o rendimento, com o chèque-service accueil."],
      ["Je suis frontalier, ai-je droit au chèque-service pour la crèche ?", "Vivo num país vizinho. Tenho direito ao chèque-service?", "Sim, se trabalha no Luxemburgo, vive na União Europeia e recebe o abono de família luxemburguês para a criança. O pedido faz-se por correio à CAE. Renove-o antes de acabar, senão paga o preço completo."],
      ["Comment employer une nounou ou une baby-sitter à la maison ?", "Como contratar uma ama ou uma baby-sitter para casa?", "Declare-a no prazo de 8 dias no MyGuichet, assine um contrato escrito e pague pelo menos o salário mínimo. O CCSS calcula por si os descontos e o imposto. Se o seu filho estiver doente, o serviço Krank Kanner Doheem pode mandar alguém a sua casa: inscreva-se antes de precisar."]]
  }
};
