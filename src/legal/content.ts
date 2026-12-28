/** Textos legais da Automatize. Só em português: é a versão que vale.
 *  Base: Lei n.º 22/11 (Protecção de Dados Pessoais), Lei n.º 15/03 (Defesa do Consumidor),
 *  Lei n.º 4/03 (Cláusulas Gerais dos Contratos), Política de Mensagens do WhatsApp Business
 *  e Política de Dados de Utilizador das APIs da Google. Rever com um jurista antes de assinar contratos. */

export interface LegalSection {
  id: string;
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: [string, string]; rows: [string, string][] };
}
export interface LegalDoc {
  slug: "privacidade" | "termos";
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED = "Última actualização: 23 de Novembro de 2026";
const TERMS_UPDATED = "Última actualização: 28 de Dezembro de 2026";

export const privacy: LegalDoc = {
  slug: "privacidade",
  title: "Política de Privacidade",
  updated: UPDATED,
  intro:
    "Esta política explica que dados pessoais a Automatize trata, para quê, com quem os partilha, durante quanto tempo os guarda e que direitos tem. Segue a Lei n.º 22/11, de 17 de Junho, Lei da Protecção de Dados Pessoais da República de Angola.",
  sections: [
    {
      id: "responsavel",
      h: "1. Quem é responsável pelos seus dados",
      p: [
        "O responsável pelo tratamento é a Automatize, com sede em Luanda, Angola. Os dados de identificação completos (denominação, NIF e morada) estão indicados no fim desta página e em cada proposta e factura.",
        "Para qualquer assunto de privacidade, fale connosco pelo WhatsApp ou pelo contacto indicado no fim desta página.",
      ],
    },
    {
      id: "papeis",
      h: "2. Dois papéis diferentes",
      p: [
        "Quando visita o nosso site, nos pede uma proposta ou é nosso cliente, a Automatize é a responsável pelos seus dados.",
        "Quando fala com o agente de um negócio que é nosso cliente (por exemplo, uma clínica ou um salão), o responsável pelos seus dados é esse negócio. A Automatize trata esses dados apenas por conta dele, como subcontratante, segue as suas instruções e não os usa para fins próprios (artigo 23.º da Lei n.º 22/11). Para exercer os seus direitos sobre essas conversas, fale primeiro com o negócio; nós ajudamos no que for preciso.",
      ],
    },
    {
      id: "dados",
      h: "3. Que dados tratamos",
      list: [
        "Pedido de contacto no site: nome, número de WhatsApp, e-mail (opcional), tipo de negócio e idioma escolhido.",
        "Conversas connosco: as mensagens e notas de voz que nos envia pelo WhatsApp ou por e-mail.",
        "Clientes: dados de contacto e de facturação, dados do negócio usados para preparar o agente (serviços, preços, horários e regras) e o registo dos pagamentos.",
        "Conversas tratadas pelos agentes: mensagens, notas de voz, chamadas, marcações e lembretes entre o negócio e os seus clientes.",
        "Assistente do site: as perguntas que escreve no assistente são enviadas ao nosso servidor e ao modelo de IA só para gerar a resposta. Não guardamos estas conversas. Não escreva dados pessoais sensíveis no assistente.",
        "Dados técnicos: o servidor regista, por razões de segurança, o endereço IP, o navegador e a hora de cada pedido.",
        "No seu navegador guardamos apenas o idioma que escolheu. Não usamos cookies de publicidade nem ferramentas de seguimento de terceiros.",
      ],
    },
    {
      id: "finalidades",
      h: "4. Para que usamos os dados e com que fundamento",
      table: {
        head: ["Finalidade", "Fundamento (Lei n.º 22/11)"],
        rows: [
          ["Responder ao seu pedido e enviar-lhe uma proposta pelo WhatsApp", "O seu consentimento, dado no formulário"],
          ["Preparar, pôr a funcionar e acompanhar o seu agente, site ou aplicação", "Execução do contrato"],
          ["Facturar, cobrar e cumprir obrigações fiscais e contabilísticas", "Obrigação legal"],
          ["Proteger o site e os sistemas contra abusos", "Interesse legítimo"],
          ["Enviar novidades e promoções da Automatize", "Só com o seu consentimento expresso; pode recusar a qualquer momento"],
        ],
      },
    },
    {
      id: "ia",
      h: "5. Inteligência artificial e agentes",
      list: [
        "O agente apresenta-se sempre como assistente virtual do negócio. Nunca finge ser uma pessoa.",
        "Para responder, a mensagem passa pela API oficial do WhatsApp (Meta), pelo nosso servidor e por um modelo de inteligência artificial (Claude, da Anthropic). Nas chamadas e notas de voz usamos também serviços de voz e de transcrição.",
        "O agente responde só com a informação que o negócio lhe deu. Quando não sabe ou quando o assunto pede uma pessoa, passa a conversa para a equipa do negócio.",
        "O agente não toma decisões que produzam efeitos importantes na sua vida (como aprovar crédito). Marca, informa e lembra (artigo 29.º).",
        "Os fornecedores de IA que usamos estão contratualmente impedidos de usar os dados das conversas para treinar os seus próprios modelos ou para outros fins.",
        "Dados de saúde: nas clínicas, o agente está preparado para tratar de marcações e não pede detalhes clínicos. Se o paciente os enviar por iniciativa própria, ficam guardados com acesso restrito, por conta da clínica, que é a responsável e deve garantir o consentimento exigido pelo artigo 14.º.",
      ],
    },
    {
      id: "partilha",
      h: "6. Com quem partilhamos os dados",
      p: ["Não vendemos dados pessoais. Partilhamo-los só com os fornecedores necessários para prestar o serviço, que actuam como subcontratantes e seguem as nossas instruções:"],
      list: [
        "Meta (WhatsApp Business): envio e recepção de mensagens.",
        "Vercel: alojamento do site e das funções do servidor.",
        "Supabase: base de dados (pedidos de contacto, clientes, conversas e marcações).",
        "Anthropic: modelo de inteligência artificial que gera as respostas.",
        "ElevenLabs, Deepgram e LiveKit: vozes, transcrição e chamadas, quando o serviço de voz estiver activo.",
        "Google: só no assistente pessoal (Jasper e Jasmin) e só se ligar a sua conta Google.",
        "Prestadores de pagamento em Angola (por exemplo, Multicaixa Express) e o nosso contabilista.",
        "Autoridades públicas, quando a lei o exigir.",
      ],
    },
    {
      id: "transferencias",
      h: "7. Dados fora de Angola",
      p: [
        "Alguns destes fornecedores guardam ou tratam dados fora de Angola, nomeadamente nos Estados Unidos e na União Europeia. Estas transferências seguem os artigos 33.º e 34.º da Lei n.º 22/11: a Automatize notifica a Agência de Protecção de Dados (APD) ou pede-lhe autorização, conforme o caso, e escolhe fornecedores com garantias contratuais de protecção.",
      ],
    },
    {
      id: "prazos",
      h: "8. Durante quanto tempo guardamos os dados",
      table: {
        head: ["Dados", "Prazo"],
        rows: [
          ["Pedido de contacto sem contrato", "Até 12 meses depois do último contacto"],
          ["Dados de cliente e configuração do agente", "Enquanto durar o contrato e até 90 dias depois, para permitir a reactivação"],
          ["Conversas, chamadas e marcações tratadas pelos agentes", "O prazo combinado com o negócio; no fim do contrato, apagamos em até 90 dias"],
          ["Facturas e registos de pagamento", "O prazo exigido pela lei fiscal e comercial"],
          ["Registos técnicos de segurança", "Até 30 dias"],
        ],
      },
      p: ["Terminado o prazo, os dados são apagados ou tornados anónimos (artigo 11.º)."],
    },
    {
      id: "seguranca",
      h: "9. Como protegemos os dados",
      list: [
        "Ligações sempre cifradas (HTTPS).",
        "Base de dados com regras de acesso: o site só consegue gravar pedidos novos, não os consegue ler.",
        "Acesso interno só para quem precisa, com palavras-passe fortes e verificação em dois passos.",
        "Uso exclusivo da API oficial do WhatsApp, sem ligações por código QR.",
        "Se houver uma falha de segurança que ponha em risco os seus dados, avisamos as pessoas afectadas e a APD.",
      ],
    },
    {
      id: "direitos",
      h: "10. Os seus direitos",
      p: ["Nos termos dos artigos 25.º a 29.º da Lei n.º 22/11, tem direito a:"],
      list: [
        "Ser informado sobre o tratamento dos seus dados.",
        "Aceder aos seus dados e saber com quem foram partilhados.",
        "Pedir a rectificação, a actualização ou a eliminação dos seus dados.",
        "Opor-se ao tratamento por razões ponderosas e, a qualquer momento, ao uso para marketing.",
        "Retirar o consentimento, sem afectar o que foi feito antes.",
        "Não ficar sujeito a decisões tomadas apenas de forma automática que o afectem de forma significativa.",
      ],
    },
    {
      id: "exercer",
      h: "11. Como exercer os seus direitos",
      p: [
        "Envie-nos uma mensagem pelo WhatsApp ou pelo contacto no fim desta página. Respondemos em até 30 dias, abaixo do limite de 60 dias úteis previsto na lei. Podemos pedir-lhe uma confirmação de identidade.",
        "Se não ficar satisfeito, pode apresentar queixa à Agência de Protecção de Dados (APD), em apd.ao.",
      ],
    },
    {
      id: "comunicacoes",
      h: "12. Mensagens que lhe enviamos",
      p: [
        "Só lhe escrevemos pelo WhatsApp depois de nos ter dado o seu número e autorizado o contacto, como exigem a lei e a Política de Mensagens do WhatsApp Business. Para deixar de receber mensagens comerciais, basta responder SAIR.",
      ],
    },
    {
      id: "google",
      h: "13. Contas Google (assistente pessoal)",
      p: [
        "Se ligar a sua conta Google ao Jasper ou à Jasmin, acedemos apenas ao que autorizar (por exemplo, Gmail, Agenda e Contactos) e só para lhe prestar o serviço que pediu. Não usamos esses dados para publicidade, não os vendemos e não os usamos para treinar modelos de IA genéricos.",
        "A utilização e a transferência para qualquer outra aplicação de informações recebidas das APIs da Google cumprem a Política de Dados de Utilizador dos Serviços de API da Google, incluindo os requisitos de Utilização Limitada. Pode retirar o acesso a qualquer momento nas definições da sua conta Google.",
      ],
    },
    {
      id: "menores",
      h: "14. Menores",
      p: [
        "Os nossos serviços destinam-se a empresas e a adultos. Menores de 18 anos só devem enviar-nos dados com autorização de quem exerce o poder paternal. Se soubermos que recebemos dados de um menor sem essa autorização, apagamo-los.",
      ],
    },
    {
      id: "alteracoes",
      h: "15. Alterações a esta política",
      p: [
        "Podemos actualizar esta política quando a lei ou os nossos serviços mudarem, incluindo quando entrar em vigor a nova lei de protecção de dados. A data no topo indica a versão em vigor. Se a mudança for importante, avisamos os clientes antes.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "termos",
  title: "Termos de Uso",
  updated: TERMS_UPDATED,
  intro:
    "Estes termos regulam a utilização do site da Automatize e a contratação dos nossos serviços. Ao usar o site ou contratar um serviço, aceita-os. A proposta escrita que lhe enviamos pode completar estes termos; se houver diferenças, prevalece a proposta assinada.",
  sections: [
    {
      id: "servicos",
      h: "1. Os nossos serviços",
      list: [
        "Agentes de inteligência artificial no WhatsApp, que atendem, vendem, marcam e lembram em nome do seu negócio.",
        "Sites profissionais e aplicações web à medida.",
        "Serviços anunciados como «Em breve» (agentes de voz, assistente pessoal e API de voz): a inscrição na lista de espera não obriga nenhuma das partes nem garante data ou preço.",
      ],
    },
    {
      id: "precos",
      h: "2. Planos e preços",
      list: [
        "Os preços estão em kwanzas. Ao valor indicado acresce IVA, quando aplicável.",
        "Os planos Essencial e Negócio do agente de WhatsApp pagam só a mensalidade, sem taxa de instalação. No plano Empresa e nos projectos à medida, o custo da instalação, se houver, vem indicado na proposta.",
        "Cada plano tem um limite de conversas por mês. Uma conversa é o atendimento de um cliente num dia. Avisamos quando chegar a 80% do limite; acima dele, pode comprar pacotes extra.",
        "No plano anual paga 10 meses e usa 12.",
        "Sites e aplicações têm orçamento por escrito. Paga 50% no início e 50% na entrega. O domínio e o alojamento são cobrados à parte, salvo indicação na proposta.",
      ],
    },
    {
      id: "meta",
      h: "3. Mensagens cobradas pela Meta",
      p: [
        "A Meta cobra algumas mensagens do WhatsApp (por exemplo, lembretes enviados fora da janela de 24 horas). Estes valores não estão incluídos na mensalidade. Pode pagá-los directamente à Meta, com o seu cartão; se preferir, a Automatize paga e cobra-lhe o mesmo valor, ao custo, na factura seguinte, sempre discriminado. Só nas campanhas de WhatsApp acresce 10% ao custo das mensagens.",
      ],
    },
    {
      id: "pagamentos",
      h: "4. Pagamentos e suspensão",
      list: [
        "Os serviços são pré-pagos: a mensalidade paga-se no início de cada período.",
        "Se o pagamento estiver em atraso há mais de 5 dias, e depois de o avisarmos, o agente pode ser suspenso até à regularização. A suspensão não apaga a sua configuração.",
      ],
    },
    {
      id: "revisao",
      h: "5. Revisão de preços",
      p: [
        "Grande parte dos nossos custos é paga em dólares. Se o câmbio oficial do dólar subir mais de 10% em relação à data do contrato, podemos rever os preços. Avisamos com pelo menos 30 dias de antecedência, e pode cancelar sem penalização antes de o novo preço entrar em vigor.",
      ],
    },
    {
      id: "cliente",
      h: "6. Responsabilidades do cliente",
      list: [
        "Dar-nos informação verdadeira e actualizada sobre os serviços, preços, horários e regras do negócio. O agente responde com base nela.",
        "Ser titular, ou estar autorizado a usar, o número de WhatsApp ligado ao agente.",
        "Obter a autorização dos seus clientes antes de lhes enviar mensagens e cumprir a Política de Mensagens do WhatsApp Business.",
        "Cumprir a Lei n.º 22/11 como responsável pelos dados dos seus clientes, incluindo o consentimento escrito para dados de saúde.",
        "Não usar os serviços para spam, burlas, conteúdos ilegais ou actividades proibidas pela Meta ou pela lei angolana.",
      ],
    },
    {
      id: "ia",
      h: "7. Limites do agente de inteligência artificial",
      list: [
        "O agente responde apenas sobre o seu negócio, com a informação que nos deu, e passa para uma pessoa quando não sabe responder.",
        "A inteligência artificial pode errar. Revemos o agente consigo e corrigimos o que for preciso, mas não garantimos que todas as respostas sejam perfeitas.",
        "O agente não substitui aconselhamento médico, jurídico ou financeiro.",
        "Trabalhamos para trazer mais clientes e menos faltas, mas não garantimos um número de vendas ou de marcações.",
      ],
    },
    {
      id: "dados",
      h: "8. Dados dos seus clientes",
      p: [
        "O cliente é o responsável pelos dados dos seus próprios clientes; a Automatize trata-os só por sua conta, como subcontratante, nos termos do artigo 23.º da Lei n.º 22/11 e da nossa Política de Privacidade. Antes do arranque assinamos um acordo de tratamento de dados. Ao fim do contrato, entregamos-lhe uma cópia, se pedir, e apagamos os dados em até 90 dias.",
      ],
    },
    {
      id: "disponibilidade",
      h: "9. Disponibilidade do serviço",
      p: [
        "Fazemos tudo para que o agente funcione sem interrupções, mas dependemos de serviços de terceiros, como a Meta, os fornecedores de IA e os servidores. Não respondemos por falhas desses serviços, nem por bloqueios do número causados pelo incumprimento das regras da Meta pelo cliente. Avisamos as paragens planeadas com antecedência.",
      ],
    },
    {
      id: "cancelamento",
      h: "10. Duração e cancelamento",
      list: [
        "O plano mensal não tem fidelização: pode cancelar a qualquer momento, com efeito no fim do período já pago.",
        "Se a sua proposta incluir um custo de instalação, este não é reembolsável depois de o agente estar configurado.",
        "No plano anual, se cancelar, devolvemos os meses completos ainda não usados, descontando os meses já usados ao preço mensal normal.",
        "Podemos terminar o contrato se o cliente violar estes termos de forma grave ou repetida, depois de o avisarmos.",
      ],
    },
    {
      id: "propriedade",
      h: "11. Propriedade intelectual",
      list: [
        "Depois do pagamento integral, o site ou a aplicação feitos à medida e os seus conteúdos pertencem ao cliente. A Automatize mantém as ferramentas, componentes e métodos genéricos que usa noutros projectos.",
        "A marca Automatize, o software da plataforma e as vozes dos agentes (como a Yara, a Marina e o Arsénio) são nossos ou licenciados por nós e só podem ser usados dentro do serviço contratado.",
        "Podemos mostrar o seu projecto como exemplo do nosso trabalho, salvo se nos pedir o contrário.",
      ],
    },
    {
      id: "responsabilidade",
      h: "12. Limite de responsabilidade",
      p: [
        "Salvo em caso de dolo ou culpa grave, a responsabilidade da Automatize por danos relacionados com um serviço fica limitada ao valor pago pelo cliente por esse serviço nos 3 meses anteriores ao facto. Isto não limita os direitos que a Lei n.º 15/03 (Defesa do Consumidor) reconhece aos consumidores.",
      ],
    },
    {
      id: "site",
      h: "13. Utilização do site",
      p: [
        "Os textos, imagens e marcas do site pertencem à Automatize ou aos seus autores. Não pode copiá-los para fins comerciais sem autorização. As conversas de exemplo e os nomes de negócios usados no site são ilustrativos.",
      ],
    },
    {
      id: "reclamacoes",
      h: "14. Reclamações, lei e tribunal",
      p: [
        "Se algo correr mal, fale connosco primeiro: tentamos sempre resolver em pouco tempo. Também pode recorrer ao Instituto Nacional de Defesa do Consumidor (INADEC).",
        "Estes termos regem-se pela lei angolana. Para qualquer litígio é competente o tribunal da comarca de Luanda, sem prejuízo das regras que protegem os consumidores.",
      ],
    },
    {
      id: "alteracoes",
      h: "15. Alterações a estes termos",
      p: [
        "Podemos actualizar estes termos. A data no topo indica a versão em vigor. As mudanças importantes são comunicadas aos clientes com pelo menos 30 dias de antecedência e não se aplicam aos períodos já pagos.",
      ],
    },
  ],
};

export const legalDocs = { privacidade: privacy, termos: terms } as const;
