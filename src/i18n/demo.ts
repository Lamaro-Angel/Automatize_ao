import type { Lang } from "./index";

/**
 * Simulação interativa da secção "Como funciona".
 * O visitante escolhe o negócio e escreve como se fosse o cliente. Cada resposta guardada
 * tem gatilhos (palavras-chave, ver src/lib/demoMatch.ts). A ordem de procura é:
 * 1) as respostas do passo atual (fazem a conversa avançar), 2) as respostas do negócio,
 * 3) as respostas comuns, 4) a resposta de "não percebi".
 */
export interface DemoIntent { triggers: string[]; reply: string }
export interface DemoOption extends DemoIntent { label: string }
export interface DemoFlow {
  key: string;
  business: string;
  greeting: string;
  steps: { options: DemoOption[] }[];
  intents: DemoIntent[];
}
export interface DemoText {
  eyebrow: string;
  title: string;
  text: string;
  choose: string;
  hello: string;
  status: string;
  typing: string;
  hint: string;
  placeholder: string;
  send: string;
  done: string;
  restart: string;
  cta: string;
  waMessage: string;
  /** Resposta quando nenhum gatilho serve. */
  fallback: string;
  /** Respostas comuns a todos os negócios. {business} é substituído pelo nome do negócio. */
  common: DemoIntent[];
  flows: DemoFlow[];
}

const pt: DemoText = {
  eyebrow: "Experimente",
  title: "Converse com um agente, agora mesmo.",
  text: "Escolha um tipo de negócio e escreva como se fosse o cliente: pergunte o preço, o horário, onde fica, ou peça para marcar. O agente reconhece o que pede e responde na hora, tal como faria no WhatsApp do seu negócio.",
  choose: "Escolha o tipo de negócio",
  hello: "Olá!",
  status: "online",
  typing: "a escrever…",
  hint: "Escreva à vontade ou toque numa sugestão",
  placeholder: "Escreva uma mensagem",
  send: "Enviar",
  done: "É assim que o seu agente trabalha, 24 horas por dia. Continue a perguntar ou:",
  restart: "Recomeçar",
  cta: "Quero isto no meu negócio",
  waMessage: "Olá! Experimentei a simulação no site e quero um agente assim para o meu negócio.",
  fallback: "Desculpe, não percebi bem 🤔 Pode perguntar pelo preço, pelo horário, pela localização ou pelas formas de pagamento, ou tocar numa das sugestões.",
  common: [
    { triggers: ["ola", "oi", "bom dia", "boa tarde", "boa noite", "hey", "hello"], reply: "Olá! 😊 Em que posso ajudar?" },
    { triggers: ["obrigad*", "agradec*", "valeu", "fixe", "brigado"], reply: "De nada! Estou aqui sempre que precisar. 😊" },
    { triggers: ["pessoa", "humano", "atendente", "funcionari*", "gerente", "responsavel", "falar com"], reply: "Claro! Vou passar a conversa a um colega da equipa, que lhe responde em breve, com o resumo do que falámos. 🙋🏾" },
    { triggers: ["pagament*", "pagar", "multicaixa", "transferencia", "dinheiro", "cartao", "tpa", "express"], reply: "Aceitamos Multicaixa Express, transferência bancária, TPA e dinheiro." },
    { triggers: ["robo", "bot", "ia", "inteligencia", "maquina", "automatico", "virtual"], reply: "Sou o assistente virtual de {business}, criado pela Automatize. Respondo a qualquer hora e chamo uma pessoa sempre que for preciso. 🤖" },
    { triggers: ["adeus", "tchau", "xau", "ate logo", "ate amanha", "ate ja"], reply: "Até breve! Foi um prazer ajudar. 👋" },
    { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam"], reply: "Estamos abertos de segunda a sábado, das 08h00 às 18h00." },
    { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos em Luanda. Quer que lhe envie a localização no mapa?" },
  ],
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Olá! Sou o assistente da Clínica Sol 👋 Marco consultas, dou preços e tiro dúvidas. Em que posso ajudar?",
      steps: [
        { options: [
          { label: "Quero marcar uma consulta", triggers: ["marc*", "consulta*", "agend*", "vaga*", "medico", "doutor*"], reply: "Claro! Para que especialidade? Temos clínica geral e pediatria." },
          { label: "Quanto custa uma consulta?", triggers: ["quanto", "cust*", "preco*", "valor*"], reply: "A clínica geral custa 15.000 Kz e a pediatria 20.000 Kz. Quer marcar? Diga-me a especialidade." },
        ] },
        { options: [
          { label: "Pediatria", triggers: ["pediatr*", "crianca*", "filho*", "filha*", "bebe*", "menino*", "menina*"], reply: "Para pediatria tenho quinta às 09h00 ou sábado às 11h30. Qual prefere?" },
          { label: "Clínica geral", triggers: ["geral", "adulto*", "clinico*", "eu", "mim"], reply: "Para clínica geral tenho amanhã às 15h00 ou sexta às 10h30. Qual prefere?" },
        ] },
        { options: [
          { label: "O primeiro horário", triggers: ["primeir*", "1", "quinta", "amanha", "9h", "09h00", "15h", "15h00"], reply: "Está marcado! ✅ Envio-lhe a confirmação agora e um lembrete na véspera." },
          { label: "O segundo horário", triggers: ["segundo", "2", "sabado", "sexta", "11h30", "10h30"], reply: "Está marcado! ✅ Envio-lhe a confirmação agora e um lembrete na véspera." },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam"], reply: "Atendemos de segunda a sexta, das 07h30 às 19h00, e ao sábado das 08h00 às 13h00." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos no Talatona, Rua do Sol, n.º 12, ao lado da farmácia. Quer a localização no mapa?" },
        { triggers: ["seguro*", "convenio*", "plano de saude"], reply: "Trabalhamos com os principais seguros de saúde. Diga-me qual é o seu e confirmo já." },
        { triggers: ["analise*", "exame*", "ecografia*", "raio*", "sangue"], reply: "Fazemos análises clínicas e ecografias, com resultados em 24 horas. Quer marcar um exame?" },
        { triggers: ["urgen*", "emergen*", "dor*", "febre*", "grave"], reply: "Se for uma urgência, ligue já para o 923 000 000 ou venha à clínica. Para consultas normais, marco aqui consigo." },
        { triggers: ["cancel*", "desmarc*", "remarc*", "mudar", "adiar"], reply: "Sem problema! Diga-me o dia da consulta e procuro outro horário para si." },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Olá! Bem-vinda ao Salão Kianda 💇🏾‍♀️ Faço reservas, mostro preços e aviso quando abre vaga. O que deseja?",
      steps: [
        { options: [
          { label: "Quero fazer tranças", triggers: ["tranca*", "box", "rasta*", "penteado*", "cabelo*", "marc*", "reserv*"], reply: "Boa escolha! As tranças levam cerca de 4 horas e começam nos 12.000 Kz. Para quando?" },
          { label: "Quais são os preços?", triggers: ["preco*", "quanto", "cust*", "valor*", "tabela"], reply: "Corte 3.000 Kz, tranças desde 12.000 Kz e manicure 5.000 Kz. Para quando quer marcar?" },
        ] },
        { options: [
          { label: "Amanhã à tarde", triggers: ["amanha", "tarde"], reply: "Amanhã a Joana tem vaga às 14h00 e a Edna às 16h00. Com quem prefere?" },
          { label: "Sábado de manhã", triggers: ["sabado", "manha", "fim de semana"], reply: "No sábado a Joana tem vaga às 09h00 e a Edna às 10h30. Com quem prefere?" },
        ] },
        { options: [
          { label: "Com a Joana", triggers: ["joana", "primeira", "14h", "9h", "09h00"], reply: "Reservado com a Joana! ✅ Envio-lhe um lembrete uma hora antes." },
          { label: "Com a Edna", triggers: ["edna", "segunda", "16h", "10h30"], reply: "Reservado com a Edna! ✅ Envio-lhe um lembrete uma hora antes." },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam", "domingo"], reply: "Abrimos de terça a sábado, das 08h00 às 19h00. Ao domingo e à segunda estamos fechados." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos no Kilamba, bloco Q, loja 3. Envio-lhe a localização?" },
        { triggers: ["unha*", "manicure", "pedicure", "gel", "verniz"], reply: "Fazemos manicure (5.000 Kz), pedicure (6.000 Kz) e unhas de gel (9.000 Kz). Quer marcar?" },
        { triggers: ["corte*", "cortar", "barba"], reply: "O corte custa 3.000 Kz e demora cerca de 30 minutos. Para quando quer marcar?" },
        { triggers: ["foto*", "trabalho*", "modelo*", "instagram", "exemplo*"], reply: "Envio-lhe já algumas fotos dos nossos trabalhos mais recentes 📸" },
        { triggers: ["cancel*", "desmarc*", "remarc*", "atras*"], reply: "Sem problema! Diga-me o dia da reserva e mudo para o horário que lhe der jeito." },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Olá! Aqui é o Restaurante Mukua 🍲 Mostro o prato do dia, anoto pedidos e reservo mesa. Diga!",
      steps: [
        { options: [
          { label: "Qual é o prato do dia?", triggers: ["prato*", "menu", "ementa", "comer", "comida", "hoje", "almoco", "jantar"], reply: "Hoje há muamba de galinha com funge (6.500 Kz) e calulu de peixe (7.000 Kz). O que vai querer?" },
          { label: "Fazem entregas?", triggers: ["entreg*", "delivery", "casa", "levar", "encomend*", "pedido*"], reply: "Fazemos, em Luanda, até às 22h00. Hoje há muamba de galinha (6.500 Kz) e calulu de peixe (7.000 Kz). O que vai querer?" },
        ] },
        { options: [
          { label: "Muamba de galinha", triggers: ["muamba", "galinha", "frango", "funge"], reply: "Ótima escolha! Prefere levantar no restaurante ou que levemos a casa?" },
          { label: "Calulu de peixe", triggers: ["calulu", "peixe"], reply: "Ótima escolha! Prefere levantar no restaurante ou que levemos a casa?" },
        ] },
        { options: [
          { label: "Levem a casa", triggers: ["entreg*", "casa", "levem", "tragam", "morada", "delivery"], reply: "Combinado! ✅ Envie a morada e chega em cerca de 40 minutos. Paga na entrega ou por Multicaixa Express." },
          { label: "Vou levantar", triggers: ["levant*", "buscar", "busco", "passo", "vou ai", "restaurante"], reply: "Combinado! ✅ Fica pronto em 25 minutos. Diga o seu nome ao balcão. Bom apetite!" },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam"], reply: "Abrimos todos os dias, das 11h00 às 23h00. As entregas vão até às 22h00." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos na Ilha de Luanda, junto à marginal. Quer a localização?" },
        { triggers: ["reserv*", "mesa*", "grupo", "aniversario*", "festa*"], reply: "Reservo mesa com todo o gosto! Para quantas pessoas e a que horas?" },
        { triggers: ["vegetarian*", "vegan*", "sem carne", "salada*"], reply: "Temos sempre um prato vegetariano: hoje é feijão de óleo de palma com banana-pão (5.500 Kz)." },
        { triggers: ["bebida*", "sumo*", "cerveja*", "agua", "refrigerante*"], reply: "Temos sumos naturais (1.500 Kz), refrigerantes, água e cerveja. Junto ao pedido?" },
        { triggers: ["preco*", "quanto", "cust*", "valor*", "taxa*"], reply: "A muamba custa 6.500 Kz e o calulu 7.000 Kz. A entrega em Luanda custa 1.000 Kz." },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Olá! Sou o assistente do Centro Saber 📚 Informo cursos, horários e propinas, e faço inscrições.",
      steps: [
        { options: [
          { label: "Que cursos têm?", triggers: ["curso*", "formac*", "aprender", "aula*", "turma*"], reply: "Temos Excel e Inglês, com turmas à noite e ao sábado. Qual lhe interessa?" },
          { label: "Quanto é a propina?", triggers: ["propina*", "quanto", "preco*", "cust*", "mensalidade*", "valor*"], reply: "O Excel custa 25.000 Kz por mês e o Inglês 20.000 Kz por mês. Qual lhe interessa?" },
        ] },
        { options: [
          { label: "Excel", triggers: ["excel", "informatica", "computador*"], reply: "A próxima turma de Excel começa a 2 de dezembro. Prefere à noite (18h00) ou ao sábado (09h00)?" },
          { label: "Inglês", triggers: ["ingles", "english", "lingua*"], reply: "A próxima turma de Inglês começa a 5 de dezembro. Prefere à noite (18h00) ou ao sábado (09h00)?" },
        ] },
        { options: [
          { label: "À noite", triggers: ["noite", "18h", "18h00", "laboral", "depois do trabalho"], reply: "Vaga guardada! ✅ Envio-lhe a ficha de inscrição e lembro-o na véspera da primeira aula." },
          { label: "Ao sábado", triggers: ["sabado", "fim de semana", "manha", "9h", "09h00"], reply: "Vaga guardada! ✅ Envio-lhe a ficha de inscrição e lembro-o na véspera da primeira aula." },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "secretaria"], reply: "A secretaria funciona de segunda a sexta, das 08h00 às 20h00, e ao sábado até às 13h00." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos na Maianga, Rua Rainha Ginga, n.º 45, 2.º andar." },
        { triggers: ["certificado*", "diploma*", "certifica*"], reply: "Sim! No fim de cada curso recebe um certificado de participação." },
        { triggers: ["online", "distancia", "zoom", "remoto"], reply: "Temos turmas presenciais e também online, com as mesmas aulas ao vivo." },
        { triggers: ["inscri*", "matricul*", "document*", "requisito*"], reply: "Para a inscrição só precisa do BI e de 5.000 Kz de matrícula. Guardo-lhe já uma vaga?" },
        { triggers: ["duracao", "dura", "meses", "tempo"], reply: "Cada curso dura 3 meses, com duas aulas por semana." },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Olá! Oficina Motor Bom 🔧 Marco revisões e reparações e aviso quando o carro está pronto.",
      steps: [
        { options: [
          { label: "Preciso de mudar o óleo", triggers: ["oleo", "revis*", "filtro*", "manutenc*", "marc*"], reply: "Tratamos disso! Qual é a marca e o modelo do carro?" },
          { label: "O carro está a fazer barulho", triggers: ["barulho*", "ruido*", "avaria*", "problema*", "estranho", "diagnostic*", "trava*", "nao liga", "motor"], reply: "Vamos ver isso. Começamos por um diagnóstico (10.000 Kz). Qual é a marca e o modelo?" },
        ] },
        { options: [
          { label: "Toyota Hilux", triggers: ["toyota", "hilux"], reply: "Anotado: Toyota Hilux. Tenho vaga quarta às 08h00 ou quinta às 14h00. Qual prefere?" },
          { label: "Hyundai i10", triggers: ["hyundai", "i10"], reply: "Anotado: Hyundai i10. Tenho vaga quarta às 08h00 ou quinta às 14h00. Qual prefere?" },
        ] },
        { options: [
          { label: "Quarta às 08h00", triggers: ["quarta", "8h", "08h00", "manha", "primeir*"], reply: "Marcado! ✅ Envio a confirmação e aviso por aqui quando estiver pronto para levantar." },
          { label: "Quinta às 14h00", triggers: ["quinta", "14h", "14h00", "tarde", "segund*"], reply: "Marcado! ✅ Envio a confirmação e aviso por aqui quando estiver pronto para levantar." },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam"], reply: "Trabalhamos de segunda a sábado, das 07h30 às 18h00." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa"], reply: "Estamos em Viana, na estrada de Catete, junto à bomba de combustível." },
        { triggers: ["preco*", "quanto", "cust*", "valor*", "orcamento*"], reply: "A mudança de óleo com filtro começa nos 25.000 Kz, depende do carro. O diagnóstico custa 10.000 Kz." },
        { triggers: ["pneu*", "jante*", "alinhament*", "calibr*", "furo*"], reply: "Também tratamos de pneus, alinhamento e calibragem. Quer marcar?" },
        { triggers: ["pronto", "estado", "ja esta", "quando fica"], reply: "Assim que o carro estiver pronto, aviso-o aqui com o valor final. 🔧" },
        { triggers: ["carro*", "marca*", "modelo*", "nissan", "kia", "mercedes", "ford", "suzuki", "mitsubishi", "honda", "bmw"], reply: "Trabalhamos com todas as marcas. Para este exemplo, escolha uma das sugestões: Toyota Hilux ou Hyundai i10." },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Olá! Bem-vinda à Boutique Luanda Chic 🛍️ Mostro o catálogo e os preços e trato da sua encomenda.",
      steps: [
        { options: [
          { label: "Têm vestidos novos?", triggers: ["vestido*", "novidade*", "novo*", "nova*", "roupa*", "catalogo", "colecao"], reply: "Temos! Chegaram vestidos em azul e em preto, do S ao XL, a 18.500 Kz. Que tamanho veste?" },
          { label: "Fazem entregas?", triggers: ["entreg*", "envi*", "provincia*", "delivery", "casa"], reply: "Fazemos, em toda Luanda por 2.000 Kz. Os vestidos novos estão a 18.500 Kz. Que tamanho veste?" },
        ] },
        { options: [
          { label: "Tamanho M", triggers: ["m", "medio", "38", "40"], reply: "Tenho o M em azul e em preto. Envio já as fotos 📸 Qual cor prefere?" },
          { label: "Tamanho L", triggers: ["l", "grande", "42", "44"], reply: "Tenho o L em azul e em preto. Envio já as fotos 📸 Qual cor prefere?" },
        ] },
        { options: [
          { label: "Azul", triggers: ["azul"], reply: "Encomenda feita! ✅ Vestido azul, 18.500 Kz mais entrega. Envio os dados para pagar por Multicaixa Express." },
          { label: "Preto", triggers: ["preto", "preta", "negro"], reply: "Encomenda feita! ✅ Vestido preto, 18.500 Kz mais entrega. Envio os dados para pagar por Multicaixa Express." },
        ] },
      ],
      intents: [
        { triggers: ["horario*", "abre*", "aberto*", "fecha*", "funcionam"], reply: "A loja abre de segunda a sábado, das 09h00 às 19h00. Pelo WhatsApp respondo a qualquer hora." },
        { triggers: ["onde", "morada", "endereco", "localiza*", "mapa", "loja"], reply: "Estamos no Belas Shopping, piso 1, loja 108." },
        { triggers: ["troca*", "devolu*", "trocar", "devolver"], reply: "Pode trocar qualquer peça até 7 dias depois da compra, com a etiqueta." },
        { triggers: ["sapato*", "sandalia*", "mala*", "acessorio*", "bolsa*"], reply: "Temos sapatos, sandálias e malas novas. Envio-lhe fotos?" },
        { triggers: ["desconto*", "promo*", "saldo*", "barato*"], reply: "Esta semana há 10% de desconto em toda a coleção de verão! 🎉" },
        { triggers: ["preco*", "quanto", "cust*", "valor*"], reply: "Os vestidos novos custam 18.500 Kz. A entrega em Luanda custa 2.000 Kz." },
        { triggers: ["tamanho*", "s", "xl", "pequeno"], reply: "Temos do S ao XL. Para este exemplo, escolha o M ou o L nas sugestões." },
      ],
    },
  ],
};

const en: DemoText = {
  eyebrow: "Try it",
  title: "Chat with an agent, right now.",
  text: "Pick a type of business and write as if you were the customer: ask about prices, opening hours or location, or ask to book. The agent recognises what you want and replies instantly, just as it would on your business's WhatsApp.",
  choose: "Choose a type of business",
  hello: "Hi!",
  status: "online",
  typing: "typing…",
  hint: "Type freely or tap a suggestion",
  placeholder: "Type a message",
  send: "Send",
  done: "That's how your agent works, 24 hours a day. Keep asking, or:",
  restart: "Start again",
  cta: "I want this for my business",
  waMessage: "Hi! I tried the demo on your website and I want an agent like that for my business.",
  fallback: "Sorry, I didn't quite get that 🤔 You can ask about prices, opening hours, location or payment, or tap one of the suggestions.",
  common: [
    { triggers: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "ola"], reply: "Hi! 😊 How can I help?" },
    { triggers: ["thank*", "thx", "cheers"], reply: "You're welcome! I'm here whenever you need. 😊" },
    { triggers: ["person", "human", "staff", "manager", "someone", "talk to"], reply: "Of course! I'll pass the conversation to a colleague, who will reply shortly with a summary of what we discussed. 🙋🏾" },
    { triggers: ["pay*", "multicaixa", "transfer", "cash", "card"], reply: "We accept Multicaixa Express, bank transfer, card and cash." },
    { triggers: ["robot", "bot", "ai", "machine", "automatic", "virtual", "real"], reply: "I'm {business}'s virtual assistant, built by Automatize. I reply at any hour and call a person whenever needed. 🤖" },
    { triggers: ["bye", "goodbye", "see you"], reply: "See you soon! It was a pleasure to help. 👋" },
    { triggers: ["hour*", "open*", "close*", "closing"], reply: "We're open Monday to Saturday, from 8:00 to 18:00." },
    { triggers: ["where", "address", "locat*", "map"], reply: "We're in Luanda. Shall I send you the location on the map?" },
  ],
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Hi! I'm Clínica Sol's assistant 👋 I book appointments, share prices and answer questions. How can I help?",
      steps: [
        { options: [
          { label: "I'd like to book an appointment", triggers: ["book*", "appointment*", "schedule", "doctor", "slot*"], reply: "Of course! Which specialty? We have general practice and paediatrics." },
          { label: "How much is an appointment?", triggers: ["how much", "much", "cost*", "price*", "fee*"], reply: "General practice is 15,000 Kz and paediatrics 20,000 Kz. Shall I book one? Tell me the specialty." },
        ] },
        { options: [
          { label: "Paediatrics", triggers: ["paediatr*", "pediatr*", "child*", "kid*", "son", "daughter", "baby"], reply: "For paediatrics I have Thursday at 9:00 or Saturday at 11:30. Which do you prefer?" },
          { label: "General practice", triggers: ["general", "gp", "adult*", "myself"], reply: "For general practice I have tomorrow at 15:00 or Friday at 10:30. Which do you prefer?" },
        ] },
        { options: [
          { label: "The first time", triggers: ["first", "1", "thursday", "tomorrow", "9", "15"], reply: "You're booked! ✅ I'm sending the confirmation now and a reminder the day before." },
          { label: "The second time", triggers: ["second", "2", "saturday", "friday", "11", "10"], reply: "You're booked! ✅ I'm sending the confirmation now and a reminder the day before." },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*", "closing"], reply: "We're open Monday to Friday, 7:30 to 19:00, and Saturday 8:00 to 13:00." },
        { triggers: ["where", "address", "locat*", "map"], reply: "We're in Talatona, Rua do Sol no. 12, next to the pharmacy. Shall I send the map location?" },
        { triggers: ["insurance", "insur*", "health plan"], reply: "We work with the main health insurers. Tell me yours and I'll confirm right away." },
        { triggers: ["test*", "exam*", "scan*", "x ray", "blood"], reply: "We do lab tests and ultrasounds, with results in 24 hours. Shall I book a test?" },
        { triggers: ["urgent*", "emergenc*", "pain", "fever", "serious"], reply: "If it's an emergency, call 923 000 000 now or come to the clinic. For regular appointments, I'll book you here." },
        { triggers: ["cancel*", "reschedul*", "change", "postpone"], reply: "No problem! Tell me the appointment day and I'll find another time for you." },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Hi! Welcome to Salão Kianda 💇🏾‍♀️ I take bookings, share prices and let you know when a slot opens. What would you like?",
      steps: [
        { options: [
          { label: "I'd like braids", triggers: ["braid*", "box", "hair*", "book*", "style*"], reply: "Great choice! Braids take about 4 hours and start at 12,000 Kz. When would you like to come?" },
          { label: "What are your prices?", triggers: ["price*", "how much", "cost*", "list"], reply: "Haircut 3,000 Kz, braids from 12,000 Kz and manicure 5,000 Kz. When would you like to book?" },
        ] },
        { options: [
          { label: "Tomorrow afternoon", triggers: ["tomorrow", "afternoon"], reply: "Tomorrow Joana is free at 14:00 and Edna at 16:00. Who would you prefer?" },
          { label: "Saturday morning", triggers: ["saturday", "morning", "weekend"], reply: "On Saturday Joana is free at 9:00 and Edna at 10:30. Who would you prefer?" },
        ] },
        { options: [
          { label: "With Joana", triggers: ["joana", "first", "14", "9"], reply: "Booked with Joana! ✅ I'll send you a reminder an hour before." },
          { label: "With Edna", triggers: ["edna", "second", "16", "10"], reply: "Booked with Edna! ✅ I'll send you a reminder an hour before." },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*", "sunday"], reply: "We're open Tuesday to Saturday, 8:00 to 19:00. Closed on Sundays and Mondays." },
        { triggers: ["where", "address", "locat*", "map"], reply: "We're in Kilamba, block Q, shop 3. Shall I send the location?" },
        { triggers: ["nail*", "manicure", "pedicure", "gel"], reply: "We do manicure (5,000 Kz), pedicure (6,000 Kz) and gel nails (9,000 Kz). Shall I book you in?" },
        { triggers: ["haircut", "cut", "beard"], reply: "A haircut is 3,000 Kz and takes about 30 minutes. When would you like to come?" },
        { triggers: ["photo*", "picture*", "work", "instagram", "example*"], reply: "I'll send you some photos of our latest work right away 📸" },
        { triggers: ["cancel*", "reschedul*", "late"], reply: "No problem! Tell me your booking day and I'll move it to a time that suits you." },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Hi! This is Restaurante Mukua 🍲 I share the dish of the day, take orders and book tables. Go ahead!",
      steps: [
        { options: [
          { label: "What's the dish of the day?", triggers: ["dish*", "menu", "food", "eat", "today", "lunch", "dinner", "special"], reply: "Today we have chicken muamba with funge (6,500 Kz) and fish calulu (7,000 Kz). What would you like?" },
          { label: "Do you deliver?", triggers: ["deliver*", "home", "order*", "takeaway"], reply: "We do, across Luanda, until 22:00. Today there's chicken muamba (6,500 Kz) and fish calulu (7,000 Kz). What would you like?" },
        ] },
        { options: [
          { label: "Chicken muamba", triggers: ["muamba", "chicken", "funge"], reply: "Great choice! Would you like to pick it up or have it delivered?" },
          { label: "Fish calulu", triggers: ["calulu", "fish"], reply: "Great choice! Would you like to pick it up or have it delivered?" },
        ] },
        { options: [
          { label: "Deliver it", triggers: ["deliver*", "home", "bring", "address"], reply: "Done! ✅ Send your address and it will arrive in about 40 minutes. Pay on delivery or with Multicaixa Express." },
          { label: "I'll pick it up", triggers: ["pick*", "collect*", "come", "restaurant"], reply: "Done! ✅ It'll be ready in 25 minutes. Just give your name at the counter. Enjoy!" },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*"], reply: "We're open every day, 11:00 to 23:00. Deliveries run until 22:00." },
        { triggers: ["where", "address", "locat*", "map"], reply: "We're on Ilha de Luanda, by the seafront. Shall I send the location?" },
        { triggers: ["reserv*", "table*", "group", "birthday", "party"], reply: "Happy to book a table! For how many people and what time?" },
        { triggers: ["vegetarian*", "vegan*", "salad*"], reply: "We always have a vegetarian dish: today it's palm-oil beans with plantain (5,500 Kz)." },
        { triggers: ["drink*", "juice*", "beer*", "water", "soda"], reply: "We have fresh juices (1,500 Kz), soft drinks, water and beer. Add one to your order?" },
        { triggers: ["price*", "how much", "cost*", "fee*"], reply: "The muamba is 6,500 Kz and the calulu 7,000 Kz. Delivery in Luanda is 1,000 Kz." },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Hi! I'm Centro Saber's assistant 📚 I share courses, schedules and fees, and handle enrolments.",
      steps: [
        { options: [
          { label: "Which courses do you offer?", triggers: ["course*", "class*", "learn*", "training"], reply: "We offer Excel and English, with evening and Saturday classes. Which one interests you?" },
          { label: "How much are the fees?", triggers: ["fee*", "how much", "price*", "cost*", "tuition"], reply: "Excel is 25,000 Kz a month and English 20,000 Kz a month. Which one interests you?" },
        ] },
        { options: [
          { label: "Excel", triggers: ["excel", "computer*", "spreadsheet*"], reply: "The next Excel class starts on 2 December. Evenings (18:00) or Saturdays (9:00)?" },
          { label: "English", triggers: ["english", "language*"], reply: "The next English class starts on 5 December. Evenings (18:00) or Saturdays (9:00)?" },
        ] },
        { options: [
          { label: "Evenings", triggers: ["evening*", "night", "18", "after work"], reply: "Your place is saved! ✅ I'll send the enrolment form and remind you the day before the first class." },
          { label: "Saturdays", triggers: ["saturday*", "weekend", "morning", "9"], reply: "Your place is saved! ✅ I'll send the enrolment form and remind you the day before the first class." },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*", "office"], reply: "The office is open Monday to Friday, 8:00 to 20:00, and Saturday until 13:00." },
        { triggers: ["where", "address", "locat*", "map"], reply: "We're in Maianga, Rua Rainha Ginga no. 45, 2nd floor." },
        { triggers: ["certificat*", "diploma*"], reply: "Yes! At the end of each course you receive a certificate of attendance." },
        { triggers: ["online", "remote", "zoom", "distance"], reply: "We have in-person and online classes, with the same live lessons." },
        { triggers: ["enrol*", "register*", "sign up", "document*", "requirement*"], reply: "To enrol you just need your ID and a 5,000 Kz registration fee. Shall I save you a place?" },
        { triggers: ["long", "duration", "months"], reply: "Each course lasts 3 months, with two classes a week." },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Hi! Oficina Motor Bom 🔧 I book services and repairs and let you know when your car is ready.",
      steps: [
        { options: [
          { label: "I need an oil change", triggers: ["oil", "service", "filter*", "maintenance", "book*"], reply: "We'll sort it! What's the make and model of the car?" },
          { label: "My car is making a noise", triggers: ["noise*", "sound*", "broke*", "problem*", "strange", "diagnos*", "brake*", "engine", "won t start"], reply: "Let's check it. We start with a diagnosis (10,000 Kz). What's the make and model?" },
        ] },
        { options: [
          { label: "Toyota Hilux", triggers: ["toyota", "hilux"], reply: "Noted: Toyota Hilux. I have Wednesday at 8:00 or Thursday at 14:00. Which do you prefer?" },
          { label: "Hyundai i10", triggers: ["hyundai", "i10"], reply: "Noted: Hyundai i10. I have Wednesday at 8:00 or Thursday at 14:00. Which do you prefer?" },
        ] },
        { options: [
          { label: "Wednesday at 8:00", triggers: ["wednesday", "8", "morning", "first"], reply: "Booked! ✅ I'll send the confirmation and message you here when it's ready to collect." },
          { label: "Thursday at 14:00", triggers: ["thursday", "14", "afternoon", "second"], reply: "Booked! ✅ I'll send the confirmation and message you here when it's ready to collect." },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*"], reply: "We work Monday to Saturday, 7:30 to 18:00." },
        { triggers: ["where", "address", "locat*", "map"], reply: "We're in Viana, on the Catete road, next to the petrol station." },
        { triggers: ["price*", "how much", "cost*", "quote*"], reply: "An oil and filter change starts at 25,000 Kz, depending on the car. A diagnosis is 10,000 Kz." },
        { triggers: ["tyre*", "tire*", "wheel*", "alignment", "puncture*"], reply: "We also handle tyres, wheel alignment and pressure checks. Shall I book you in?" },
        { triggers: ["ready", "status", "done yet"], reply: "As soon as the car is ready, I'll message you here with the final amount. 🔧" },
        { triggers: ["car", "make", "model", "nissan", "kia", "mercedes", "ford", "suzuki", "mitsubishi", "honda", "bmw"], reply: "We work with every make. For this demo, pick one of the suggestions: Toyota Hilux or Hyundai i10." },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Hi! Welcome to Boutique Luanda Chic 🛍️ I show the catalogue and prices and handle your order.",
      steps: [
        { options: [
          { label: "Any new dresses?", triggers: ["dress*", "new", "clothes", "catalog*", "collection"], reply: "Yes! New dresses arrived in blue and black, sizes S to XL, at 18,500 Kz. What size are you?" },
          { label: "Do you deliver?", triggers: ["deliver*", "ship*", "send", "province*", "home"], reply: "We do, anywhere in Luanda for 2,000 Kz. The new dresses are 18,500 Kz. What size are you?" },
        ] },
        { options: [
          { label: "Size M", triggers: ["m", "medium"], reply: "I have M in blue and black. Sending the photos now 📸 Which colour do you prefer?" },
          { label: "Size L", triggers: ["l", "large"], reply: "I have L in blue and black. Sending the photos now 📸 Which colour do you prefer?" },
        ] },
        { options: [
          { label: "Blue", triggers: ["blue"], reply: "Order placed! ✅ Blue dress, 18,500 Kz plus delivery. I'll send the details to pay with Multicaixa Express." },
          { label: "Black", triggers: ["black"], reply: "Order placed! ✅ Black dress, 18,500 Kz plus delivery. I'll send the details to pay with Multicaixa Express." },
        ] },
      ],
      intents: [
        { triggers: ["hour*", "open*", "close*"], reply: "The shop is open Monday to Saturday, 9:00 to 19:00. On WhatsApp I reply at any hour." },
        { triggers: ["where", "address", "locat*", "map", "shop"], reply: "We're in Belas Shopping, 1st floor, shop 108." },
        { triggers: ["exchange*", "return*", "refund*"], reply: "You can exchange any item within 7 days of purchase, with the tag on." },
        { triggers: ["shoe*", "sandal*", "bag*", "accessor*"], reply: "We have new shoes, sandals and bags. Shall I send photos?" },
        { triggers: ["discount*", "promo*", "sale*", "cheap*"], reply: "This week there's 10% off the whole summer collection! 🎉" },
        { triggers: ["price*", "how much", "cost*"], reply: "The new dresses are 18,500 Kz. Delivery in Luanda is 2,000 Kz." },
        { triggers: ["size*", "xl", "small"], reply: "We have S to XL. For this demo, pick M or L in the suggestions." },
      ],
    },
  ],
};

const fr: DemoText = {
  eyebrow: "Essayez",
  title: "Discutez avec un agent, maintenant.",
  text: "Choisissez un type d'entreprise et écrivez comme si vous étiez le client : demandez le prix, les horaires, l'adresse, ou demandez un rendez-vous. L'agent reconnaît votre demande et répond tout de suite, comme il le ferait sur le WhatsApp de votre entreprise.",
  choose: "Choisissez un type d'entreprise",
  hello: "Bonjour !",
  status: "en ligne",
  typing: "écrit…",
  hint: "Écrivez librement ou touchez une suggestion",
  placeholder: "Écrivez un message",
  send: "Envoyer",
  done: "Voilà comment votre agent travaille, 24 heures sur 24. Continuez à poser des questions ou :",
  restart: "Recommencer",
  cta: "Je veux ça pour mon entreprise",
  waMessage: "Bonjour ! J'ai essayé la démo sur le site et je veux un agent comme ça pour mon entreprise.",
  fallback: "Désolé, je n'ai pas bien compris 🤔 Vous pouvez demander le prix, les horaires, l'adresse ou les moyens de paiement, ou toucher une suggestion.",
  common: [
    { triggers: ["bonjour", "salut", "bonsoir", "coucou", "hello", "ola"], reply: "Bonjour ! 😊 Comment puis-je vous aider ?" },
    { triggers: ["merci*"], reply: "Avec plaisir ! Je suis là quand vous voulez. 😊" },
    { triggers: ["personne", "humain", "conseill*", "employe*", "responsable", "parler a"], reply: "Bien sûr ! Je transmets la conversation à un collègue, qui vous répondra vite avec un résumé de notre échange. 🙋🏾" },
    { triggers: ["pai*", "payer", "multicaixa", "virement", "especes", "carte"], reply: "Nous acceptons Multicaixa Express, le virement, la carte et les espèces." },
    { triggers: ["robot", "bot", "ia", "intelligence", "machine", "automatique", "virtuel"], reply: "Je suis l'assistant virtuel de {business}, créé par Automatize. Je réponds à toute heure et j'appelle une personne quand il le faut. 🤖" },
    { triggers: ["au revoir", "a bientot", "bye", "ciao"], reply: "À bientôt ! Ce fut un plaisir de vous aider. 👋" },
    { triggers: ["horaire*", "ouvert*", "ferme*", "heure*"], reply: "Nous sommes ouverts du lundi au samedi, de 8h00 à 18h00." },
    { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan", "carte du"], reply: "Nous sommes à Luanda. Je vous envoie la localisation sur la carte ?" },
  ],
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Bonjour ! Je suis l'assistant de la Clínica Sol 👋 Je prends les rendez-vous, donne les prix et réponds aux questions. Comment puis-je vous aider ?",
      steps: [
        { options: [
          { label: "Je veux prendre rendez-vous", triggers: ["rendez*", "rdv", "consult*", "reserv*", "medecin", "docteur"], reply: "Bien sûr ! Pour quelle spécialité ? Nous avons médecine générale et pédiatrie." },
          { label: "Combien coûte une consultation ?", triggers: ["combien", "cout*", "prix", "tarif*"], reply: "La médecine générale coûte 15 000 Kz et la pédiatrie 20 000 Kz. Je vous inscris ? Dites-moi la spécialité." },
        ] },
        { options: [
          { label: "Pédiatrie", triggers: ["pediatr*", "enfant*", "fils", "fille", "bebe*"], reply: "En pédiatrie, j'ai jeudi à 9h00 ou samedi à 11h30. Que préférez-vous ?" },
          { label: "Médecine générale", triggers: ["general*", "adulte*", "moi"], reply: "En médecine générale, j'ai demain à 15h00 ou vendredi à 10h30. Que préférez-vous ?" },
        ] },
        { options: [
          { label: "Le premier horaire", triggers: ["premier*", "1", "jeudi", "demain", "9h", "15h"], reply: "C'est réservé ! ✅ Je vous envoie la confirmation maintenant et un rappel la veille." },
          { label: "Le deuxième horaire", triggers: ["deuxieme", "second*", "2", "samedi", "vendredi", "11h30", "10h30"], reply: "C'est réservé ! ✅ Je vous envoie la confirmation maintenant et un rappel la veille." },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*"], reply: "Nous recevons du lundi au vendredi, de 7h30 à 19h00, et le samedi de 8h00 à 13h00." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan"], reply: "Nous sommes à Talatona, Rua do Sol n° 12, à côté de la pharmacie. Je vous envoie la localisation ?" },
        { triggers: ["assurance*", "mutuelle*"], reply: "Nous travaillons avec les principales assurances santé. Dites-moi la vôtre et je confirme." },
        { triggers: ["analyse*", "examen*", "echographie*", "radio*", "sang"], reply: "Nous faisons des analyses et des échographies, avec résultats en 24 heures. Je vous réserve un examen ?" },
        { triggers: ["urgen*", "douleur*", "fievre*", "grave"], reply: "En cas d'urgence, appelez tout de suite le 923 000 000 ou venez à la clinique. Pour une consultation normale, je vous inscris ici." },
        { triggers: ["annul*", "decal*", "report*", "changer"], reply: "Pas de problème ! Dites-moi le jour du rendez-vous et je vous trouve un autre horaire." },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Bonjour ! Bienvenue au Salão Kianda 💇🏾‍♀️ Je prends les réservations, donne les prix et préviens quand une place se libère. Que souhaitez-vous ?",
      steps: [
        { options: [
          { label: "Je veux des tresses", triggers: ["tresse*", "natte*", "box", "coiffure*", "cheveux", "reserv*"], reply: "Bon choix ! Les tresses prennent environ 4 heures et commencent à 12 000 Kz. Pour quand ?" },
          { label: "Quels sont vos prix ?", triggers: ["prix", "combien", "cout*", "tarif*"], reply: "Coupe 3 000 Kz, tresses dès 12 000 Kz et manucure 5 000 Kz. Pour quand voulez-vous réserver ?" },
        ] },
        { options: [
          { label: "Demain après-midi", triggers: ["demain", "apres midi"], reply: "Demain, Joana est libre à 14h00 et Edna à 16h00. Avec qui préférez-vous ?" },
          { label: "Samedi matin", triggers: ["samedi", "matin", "week end"], reply: "Samedi, Joana est libre à 9h00 et Edna à 10h30. Avec qui préférez-vous ?" },
        ] },
        { options: [
          { label: "Avec Joana", triggers: ["joana", "premiere", "14h", "9h"], reply: "Réservé avec Joana ! ✅ Je vous envoie un rappel une heure avant." },
          { label: "Avec Edna", triggers: ["edna", "deuxieme", "16h", "10h30"], reply: "Réservé avec Edna ! ✅ Je vous envoie un rappel une heure avant." },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*", "dimanche"], reply: "Nous sommes ouverts du mardi au samedi, de 8h00 à 19h00. Fermé le dimanche et le lundi." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan"], reply: "Nous sommes à Kilamba, bloc Q, boutique 3. Je vous envoie la localisation ?" },
        { triggers: ["ongle*", "manucure", "pedicure", "gel", "vernis"], reply: "Manucure (5 000 Kz), pédicure (6 000 Kz) et ongles en gel (9 000 Kz). Je vous réserve ?" },
        { triggers: ["coupe*", "couper", "barbe"], reply: "La coupe coûte 3 000 Kz et dure environ 30 minutes. Pour quand voulez-vous réserver ?" },
        { triggers: ["photo*", "travaux", "modele*", "instagram", "exemple*"], reply: "Je vous envoie tout de suite des photos de nos dernières réalisations 📸" },
        { triggers: ["annul*", "decal*", "report*", "retard*"], reply: "Pas de problème ! Dites-moi le jour de la réservation et je la déplace à l'heure qui vous convient." },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Bonjour ! Ici le Restaurante Mukua 🍲 Je donne le plat du jour, prends les commandes et réserve les tables. Je vous écoute !",
      steps: [
        { options: [
          { label: "Quel est le plat du jour ?", triggers: ["plat*", "menu", "carte", "manger", "aujourd hui", "dejeuner", "diner"], reply: "Aujourd'hui : muamba de poulet avec funge (6 500 Kz) et calulu de poisson (7 000 Kz). Que désirez-vous ?" },
          { label: "Vous livrez ?", triggers: ["livr*", "domicile", "commande*", "emporter"], reply: "Oui, à Luanda, jusqu'à 22h00. Aujourd'hui : muamba de poulet (6 500 Kz) et calulu de poisson (7 000 Kz). Que désirez-vous ?" },
        ] },
        { options: [
          { label: "Muamba de poulet", triggers: ["muamba", "poulet", "funge"], reply: "Excellent choix ! Vous venez le chercher ou on vous le livre ?" },
          { label: "Calulu de poisson", triggers: ["calulu", "poisson"], reply: "Excellent choix ! Vous venez le chercher ou on vous le livre ?" },
        ] },
        { options: [
          { label: "Livrez-le", triggers: ["livr*", "domicile", "maison", "adresse"], reply: "C'est noté ! ✅ Envoyez votre adresse, livraison en 40 minutes environ. Paiement à la livraison ou par Multicaixa Express." },
          { label: "Je viens le chercher", triggers: ["cherch*", "recuper*", "passe", "viens", "restaurant"], reply: "C'est noté ! ✅ Prêt dans 25 minutes. Donnez votre nom au comptoir. Bon appétit !" },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*"], reply: "Nous sommes ouverts tous les jours, de 11h00 à 23h00. Livraisons jusqu'à 22h00." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan"], reply: "Nous sommes sur l'Ilha de Luanda, au bord de la mer. Je vous envoie la localisation ?" },
        { triggers: ["reserv*", "table*", "groupe", "anniversaire*", "fete*"], reply: "Avec plaisir ! Pour combien de personnes et à quelle heure ?" },
        { triggers: ["vegetarien*", "vegan*", "sans viande", "salade*"], reply: "Nous avons toujours un plat végétarien : aujourd'hui, haricots à l'huile de palme et banane plantain (5 500 Kz)." },
        { triggers: ["boisson*", "jus", "biere*", "eau", "soda*"], reply: "Jus naturels (1 500 Kz), sodas, eau et bière. J'en ajoute à la commande ?" },
        { triggers: ["prix", "combien", "cout*", "tarif*"], reply: "La muamba coûte 6 500 Kz et le calulu 7 000 Kz. La livraison à Luanda coûte 1 000 Kz." },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Bonjour ! Je suis l'assistant du Centro Saber 📚 Je présente les cours, horaires et frais, et je fais les inscriptions.",
      steps: [
        { options: [
          { label: "Quels cours proposez-vous ?", triggers: ["cours", "formation*", "apprendre", "session*"], reply: "Excel et anglais, en soirée et le samedi. Lequel vous intéresse ?" },
          { label: "Quels sont les frais ?", triggers: ["frais", "combien", "prix", "cout*", "mensualite*", "tarif*"], reply: "Excel coûte 25 000 Kz par mois et l'anglais 20 000 Kz par mois. Lequel vous intéresse ?" },
        ] },
        { options: [
          { label: "Excel", triggers: ["excel", "informatique", "ordinateur*"], reply: "La prochaine session d'Excel commence le 2 décembre. Le soir (18h00) ou le samedi (9h00) ?" },
          { label: "Anglais", triggers: ["anglais", "english", "langue*"], reply: "La prochaine session d'anglais commence le 5 décembre. Le soir (18h00) ou le samedi (9h00) ?" },
        ] },
        { options: [
          { label: "Le soir", triggers: ["soir*", "18h", "apres le travail"], reply: "Place réservée ! ✅ Je vous envoie la fiche d'inscription et un rappel la veille du premier cours." },
          { label: "Le samedi", triggers: ["samedi", "week end", "matin", "9h"], reply: "Place réservée ! ✅ Je vous envoie la fiche d'inscription et un rappel la veille du premier cours." },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*", "secretariat"], reply: "Le secrétariat est ouvert du lundi au vendredi, de 8h00 à 20h00, et le samedi jusqu'à 13h00." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan"], reply: "Nous sommes à Maianga, Rua Rainha Ginga n° 45, 2e étage." },
        { triggers: ["certificat*", "diplome*", "attestation*"], reply: "Oui ! À la fin de chaque cours, vous recevez un certificat de participation." },
        { triggers: ["en ligne", "distance", "zoom", "online"], reply: "Nous avons des cours en présentiel et en ligne, avec les mêmes cours en direct." },
        { triggers: ["inscri*", "document*", "condition*"], reply: "Pour l'inscription, il suffit de votre pièce d'identité et de 5 000 Kz de frais d'inscription. Je vous réserve une place ?" },
        { triggers: ["duree", "dure", "mois", "combien de temps"], reply: "Chaque cours dure 3 mois, avec deux séances par semaine." },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Bonjour ! Oficina Motor Bom 🔧 Je planifie entretiens et réparations et vous préviens quand la voiture est prête.",
      steps: [
        { options: [
          { label: "Je dois faire la vidange", triggers: ["vidange", "huile", "revision*", "entretien", "filtre*", "rendez*"], reply: "On s'en occupe ! Quelle est la marque et le modèle de la voiture ?" },
          { label: "Ma voiture fait du bruit", triggers: ["bruit*", "panne*", "probleme*", "bizarre", "diagnostic*", "frein*", "moteur", "demarre"], reply: "On va regarder ça. On commence par un diagnostic (10 000 Kz). Quelle marque et quel modèle ?" },
        ] },
        { options: [
          { label: "Toyota Hilux", triggers: ["toyota", "hilux"], reply: "Noté : Toyota Hilux. J'ai mercredi à 8h00 ou jeudi à 14h00. Que préférez-vous ?" },
          { label: "Hyundai i10", triggers: ["hyundai", "i10"], reply: "Noté : Hyundai i10. J'ai mercredi à 8h00 ou jeudi à 14h00. Que préférez-vous ?" },
        ] },
        { options: [
          { label: "Mercredi à 8h00", triggers: ["mercredi", "8h", "matin", "premier"], reply: "C'est réservé ! ✅ Je vous envoie la confirmation et vous préviens ici quand elle sera prête." },
          { label: "Jeudi à 14h00", triggers: ["jeudi", "14h", "apres midi", "deuxieme"], reply: "C'est réservé ! ✅ Je vous envoie la confirmation et vous préviens ici quand elle sera prête." },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*"], reply: "Nous travaillons du lundi au samedi, de 7h30 à 18h00." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan"], reply: "Nous sommes à Viana, sur la route de Catete, à côté de la station-service." },
        { triggers: ["prix", "combien", "cout*", "devis", "tarif*"], reply: "La vidange avec filtre commence à 25 000 Kz, selon la voiture. Le diagnostic coûte 10 000 Kz." },
        { triggers: ["pneu*", "jante*", "parallelisme", "crevaison*"], reply: "Nous nous occupons aussi des pneus, du parallélisme et de la pression. Je vous réserve ?" },
        { triggers: ["prete", "pret", "etat", "fini"], reply: "Dès que la voiture est prête, je vous préviens ici avec le montant final. 🔧" },
        { triggers: ["voiture", "marque", "modele", "nissan", "kia", "mercedes", "ford", "suzuki", "mitsubishi", "honda", "bmw", "peugeot", "renault"], reply: "Nous travaillons avec toutes les marques. Pour cette démo, choisissez une suggestion : Toyota Hilux ou Hyundai i10." },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Bonjour ! Bienvenue à la Boutique Luanda Chic 🛍️ Je montre le catalogue et les prix et je m'occupe de votre commande.",
      steps: [
        { options: [
          { label: "Vous avez des nouvelles robes ?", triggers: ["robe*", "nouveau*", "nouvelle*", "vetement*", "catalogue", "collection"], reply: "Oui ! Des robes bleues et noires, du S au XL, à 18 500 Kz. Quelle taille faites-vous ?" },
          { label: "Vous livrez ?", triggers: ["livr*", "envoi*", "envoyer", "province*", "domicile"], reply: "Oui, partout à Luanda pour 2 000 Kz. Les nouvelles robes sont à 18 500 Kz. Quelle taille faites-vous ?" },
        ] },
        { options: [
          { label: "Taille M", triggers: ["m", "moyen*", "38", "40"], reply: "J'ai le M en bleu et en noir. Je vous envoie les photos 📸 Quelle couleur préférez-vous ?" },
          { label: "Taille L", triggers: ["l", "grand*", "42", "44"], reply: "J'ai le L en bleu et en noir. Je vous envoie les photos 📸 Quelle couleur préférez-vous ?" },
        ] },
        { options: [
          { label: "Bleu", triggers: ["bleu*"], reply: "Commande passée ! ✅ Robe bleue, 18 500 Kz plus livraison. Je vous envoie les infos pour payer par Multicaixa Express." },
          { label: "Noir", triggers: ["noir*"], reply: "Commande passée ! ✅ Robe noire, 18 500 Kz plus livraison. Je vous envoie les infos pour payer par Multicaixa Express." },
        ] },
      ],
      intents: [
        { triggers: ["horaire*", "ouvert*", "ferme*"], reply: "La boutique est ouverte du lundi au samedi, de 9h00 à 19h00. Sur WhatsApp, je réponds à toute heure." },
        { triggers: ["ou etes", "ou se", "ou est", "adresse", "situe*", "localis*", "plan", "boutique"], reply: "Nous sommes au Belas Shopping, 1er étage, boutique 108." },
        { triggers: ["echange*", "echanger", "retour*", "rembours*"], reply: "Vous pouvez échanger un article jusqu'à 7 jours après l'achat, avec l'étiquette." },
        { triggers: ["chaussure*", "sandale*", "sac*", "accessoire*"], reply: "Nous avons de nouvelles chaussures, sandales et sacs. Je vous envoie des photos ?" },
        { triggers: ["reduction*", "promo*", "solde*", "remise*"], reply: "Cette semaine, 10 % de réduction sur toute la collection d'été ! 🎉" },
        { triggers: ["prix", "combien", "cout*", "tarif*"], reply: "Les nouvelles robes coûtent 18 500 Kz. La livraison à Luanda coûte 2 000 Kz." },
        { triggers: ["taille*", "s", "xl", "petit*"], reply: "Nous avons du S au XL. Pour cette démo, choisissez M ou L dans les suggestions." },
      ],
    },
  ],
};

export const demoText: Record<Lang, DemoText> = { pt, en, fr };
