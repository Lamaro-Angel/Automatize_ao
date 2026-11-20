import type { Lang } from "./index";

/** Simulação interativa da secção "Como funciona": o visitante escolhe o negócio e as respostas. */
export interface DemoOption { label: string; reply: string }
export interface DemoFlow { key: string; business: string; greeting: string; steps: { options: DemoOption[] }[] }
export interface DemoText {
  eyebrow: string;
  title: string;
  text: string;
  choose: string;
  hello: string;
  status: string;
  typing: string;
  hint: string;
  done: string;
  restart: string;
  cta: string;
  waMessage: string;
  flows: DemoFlow[];
}

const pt: DemoText = {
  eyebrow: "Experimente",
  title: "Converse com um agente, agora mesmo.",
  text: "Escolha um tipo de negócio e responda como se fosse o cliente. O agente responde, propõe horários e fecha a marcação, tal como faria no WhatsApp do seu negócio.",
  choose: "Escolha o tipo de negócio",
  hello: "Olá!",
  status: "online",
  typing: "a escrever…",
  hint: "Toque numa resposta para continuar a conversa",
  done: "É assim que o seu agente trabalha, 24 horas por dia.",
  restart: "Recomeçar",
  cta: "Quero isto no meu negócio",
  waMessage: "Olá! Experimentei a simulação no site e quero um agente assim para o meu negócio.",
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Olá! Sou o assistente da Clínica Sol 👋 Marco consultas, dou preços e tiro dúvidas. Em que posso ajudar?",
      steps: [
        { options: [
          { label: "Quero marcar uma consulta", reply: "Claro! Para que especialidade? Temos clínica geral e pediatria." },
          { label: "Quanto custa uma consulta?", reply: "A clínica geral custa 15.000 Kz e a pediatria 20.000 Kz. Quer marcar? Diga-me a especialidade." },
        ] },
        { options: [
          { label: "Pediatria", reply: "Para pediatria tenho quinta às 09h00 ou sábado às 11h30. Qual prefere?" },
          { label: "Clínica geral", reply: "Para clínica geral tenho amanhã às 15h00 ou sexta às 10h30. Qual prefere?" },
        ] },
        { options: [
          { label: "O primeiro horário", reply: "Está marcado! ✅ Envio-lhe a confirmação agora e um lembrete na véspera." },
          { label: "O segundo horário", reply: "Está marcado! ✅ Envio-lhe a confirmação agora e um lembrete na véspera." },
        ] },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Olá! Bem-vinda ao Salão Kianda 💇🏾‍♀️ Faço reservas, mostro preços e aviso quando abre vaga. O que deseja?",
      steps: [
        { options: [
          { label: "Quero fazer tranças", reply: "Boa escolha! As tranças levam cerca de 4 horas e começam nos 12.000 Kz. Para quando?" },
          { label: "Quais são os preços?", reply: "Corte 3.000 Kz, tranças desde 12.000 Kz e manicure 5.000 Kz. Para quando quer marcar?" },
        ] },
        { options: [
          { label: "Amanhã à tarde", reply: "Amanhã a Joana tem vaga às 14h00 e a Edna às 16h00. Com quem prefere?" },
          { label: "Sábado de manhã", reply: "No sábado a Joana tem vaga às 09h00 e a Edna às 10h30. Com quem prefere?" },
        ] },
        { options: [
          { label: "Com a Joana", reply: "Reservado com a Joana! ✅ Envio-lhe um lembrete uma hora antes." },
          { label: "Com a Edna", reply: "Reservado com a Edna! ✅ Envio-lhe um lembrete uma hora antes." },
        ] },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Olá! Aqui é o Restaurante Mukua 🍲 Mostro o prato do dia, anoto pedidos e reservo mesa. Diga!",
      steps: [
        { options: [
          { label: "Qual é o prato do dia?", reply: "Hoje há muamba de galinha com funge (6.500 Kz) e calulu de peixe (7.000 Kz). O que vai querer?" },
          { label: "Fazem entregas?", reply: "Fazemos, em Luanda, até às 22h00. Hoje há muamba de galinha (6.500 Kz) e calulu de peixe (7.000 Kz). O que vai querer?" },
        ] },
        { options: [
          { label: "Muamba de galinha", reply: "Ótima escolha! Prefere levantar no restaurante ou que levemos a casa?" },
          { label: "Calulu de peixe", reply: "Ótima escolha! Prefere levantar no restaurante ou que levemos a casa?" },
        ] },
        { options: [
          { label: "Levem a casa", reply: "Combinado! ✅ Envie a morada e chega em cerca de 40 minutos. Paga na entrega ou por Multicaixa Express." },
          { label: "Vou levantar", reply: "Combinado! ✅ Fica pronto em 25 minutos. Diga o seu nome ao balcão. Bom apetite!" },
        ] },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Olá! Sou o assistente do Centro Saber 📚 Informo cursos, horários e propinas, e faço inscrições.",
      steps: [
        { options: [
          { label: "Que cursos têm?", reply: "Temos Excel e Inglês, com turmas à noite e ao sábado. Qual lhe interessa?" },
          { label: "Quanto é a propina?", reply: "O Excel custa 25.000 Kz por mês e o Inglês 20.000 Kz por mês. Qual lhe interessa?" },
        ] },
        { options: [
          { label: "Excel", reply: "A próxima turma de Excel começa a 2 de dezembro. Prefere à noite (18h00) ou ao sábado (09h00)?" },
          { label: "Inglês", reply: "A próxima turma de Inglês começa a 5 de dezembro. Prefere à noite (18h00) ou ao sábado (09h00)?" },
        ] },
        { options: [
          { label: "À noite", reply: "Vaga guardada! ✅ Envio-lhe a ficha de inscrição e lembro-o na véspera da primeira aula." },
          { label: "Ao sábado", reply: "Vaga guardada! ✅ Envio-lhe a ficha de inscrição e lembro-o na véspera da primeira aula." },
        ] },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Olá! Oficina Motor Bom 🔧 Marco revisões e reparações e aviso quando o carro está pronto.",
      steps: [
        { options: [
          { label: "Preciso de mudar o óleo", reply: "Tratamos disso! Qual é a marca e o modelo do carro?" },
          { label: "O carro está a fazer barulho", reply: "Vamos ver isso. Começamos por um diagnóstico (10.000 Kz). Qual é a marca e o modelo?" },
        ] },
        { options: [
          { label: "Toyota Hilux", reply: "Anotado: Toyota Hilux. Tenho vaga quarta às 08h00 ou quinta às 14h00. Qual prefere?" },
          { label: "Hyundai i10", reply: "Anotado: Hyundai i10. Tenho vaga quarta às 08h00 ou quinta às 14h00. Qual prefere?" },
        ] },
        { options: [
          { label: "Quarta às 08h00", reply: "Marcado! ✅ Envio a confirmação e aviso por aqui quando estiver pronto para levantar." },
          { label: "Quinta às 14h00", reply: "Marcado! ✅ Envio a confirmação e aviso por aqui quando estiver pronto para levantar." },
        ] },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Olá! Bem-vinda à Boutique Luanda Chic 🛍️ Mostro o catálogo e os preços e trato da sua encomenda.",
      steps: [
        { options: [
          { label: "Têm vestidos novos?", reply: "Temos! Chegaram vestidos em azul e em preto, do S ao XL, a 18.500 Kz. Que tamanho veste?" },
          { label: "Fazem entregas?", reply: "Fazemos, em toda Luanda por 2.000 Kz. Os vestidos novos estão a 18.500 Kz. Que tamanho veste?" },
        ] },
        { options: [
          { label: "Tamanho M", reply: "Tenho o M em azul e em preto. Envio já as fotos 📸 Qual cor prefere?" },
          { label: "Tamanho L", reply: "Tenho o L em azul e em preto. Envio já as fotos 📸 Qual cor prefere?" },
        ] },
        { options: [
          { label: "Azul", reply: "Encomenda feita! ✅ Vestido azul, 18.500 Kz mais entrega. Envio os dados para pagar por Multicaixa Express." },
          { label: "Preto", reply: "Encomenda feita! ✅ Vestido preto, 18.500 Kz mais entrega. Envio os dados para pagar por Multicaixa Express." },
        ] },
      ],
    },
  ],
};

const en: DemoText = {
  eyebrow: "Try it",
  title: "Chat with an agent, right now.",
  text: "Pick a type of business and reply as if you were the customer. The agent answers, offers times and confirms the booking, just as it would on your business's WhatsApp.",
  choose: "Choose a type of business",
  hello: "Hi!",
  status: "online",
  typing: "typing…",
  hint: "Tap a reply to continue the conversation",
  done: "That's how your agent works, 24 hours a day.",
  restart: "Start again",
  cta: "I want this for my business",
  waMessage: "Hi! I tried the demo on your website and I want an agent like that for my business.",
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Hi! I'm Clínica Sol's assistant 👋 I book appointments, share prices and answer questions. How can I help?",
      steps: [
        { options: [
          { label: "I'd like to book an appointment", reply: "Of course! Which specialty? We have general practice and paediatrics." },
          { label: "How much is an appointment?", reply: "General practice is 15,000 Kz and paediatrics 20,000 Kz. Shall I book one? Tell me the specialty." },
        ] },
        { options: [
          { label: "Paediatrics", reply: "For paediatrics I have Thursday at 9:00 or Saturday at 11:30. Which do you prefer?" },
          { label: "General practice", reply: "For general practice I have tomorrow at 15:00 or Friday at 10:30. Which do you prefer?" },
        ] },
        { options: [
          { label: "The first time", reply: "You're booked! ✅ I'm sending the confirmation now and a reminder the day before." },
          { label: "The second time", reply: "You're booked! ✅ I'm sending the confirmation now and a reminder the day before." },
        ] },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Hi! Welcome to Salão Kianda 💇🏾‍♀️ I take bookings, share prices and let you know when a slot opens. What would you like?",
      steps: [
        { options: [
          { label: "I'd like braids", reply: "Great choice! Braids take about 4 hours and start at 12,000 Kz. When would you like to come?" },
          { label: "What are your prices?", reply: "Haircut 3,000 Kz, braids from 12,000 Kz and manicure 5,000 Kz. When would you like to book?" },
        ] },
        { options: [
          { label: "Tomorrow afternoon", reply: "Tomorrow Joana is free at 14:00 and Edna at 16:00. Who would you prefer?" },
          { label: "Saturday morning", reply: "On Saturday Joana is free at 9:00 and Edna at 10:30. Who would you prefer?" },
        ] },
        { options: [
          { label: "With Joana", reply: "Booked with Joana! ✅ I'll send you a reminder an hour before." },
          { label: "With Edna", reply: "Booked with Edna! ✅ I'll send you a reminder an hour before." },
        ] },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Hi! This is Restaurante Mukua 🍲 I share the dish of the day, take orders and book tables. Go ahead!",
      steps: [
        { options: [
          { label: "What's the dish of the day?", reply: "Today we have chicken muamba with funge (6,500 Kz) and fish calulu (7,000 Kz). What would you like?" },
          { label: "Do you deliver?", reply: "We do, across Luanda, until 22:00. Today there's chicken muamba (6,500 Kz) and fish calulu (7,000 Kz). What would you like?" },
        ] },
        { options: [
          { label: "Chicken muamba", reply: "Great choice! Would you like to pick it up or have it delivered?" },
          { label: "Fish calulu", reply: "Great choice! Would you like to pick it up or have it delivered?" },
        ] },
        { options: [
          { label: "Deliver it", reply: "Done! ✅ Send your address and it will arrive in about 40 minutes. Pay on delivery or with Multicaixa Express." },
          { label: "I'll pick it up", reply: "Done! ✅ It'll be ready in 25 minutes. Just give your name at the counter. Enjoy!" },
        ] },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Hi! I'm Centro Saber's assistant 📚 I share courses, schedules and fees, and handle enrolments.",
      steps: [
        { options: [
          { label: "Which courses do you offer?", reply: "We offer Excel and English, with evening and Saturday classes. Which one interests you?" },
          { label: "How much are the fees?", reply: "Excel is 25,000 Kz a month and English 20,000 Kz a month. Which one interests you?" },
        ] },
        { options: [
          { label: "Excel", reply: "The next Excel class starts on 2 December. Evenings (18:00) or Saturdays (9:00)?" },
          { label: "English", reply: "The next English class starts on 5 December. Evenings (18:00) or Saturdays (9:00)?" },
        ] },
        { options: [
          { label: "Evenings", reply: "Your place is saved! ✅ I'll send the enrolment form and remind you the day before the first class." },
          { label: "Saturdays", reply: "Your place is saved! ✅ I'll send the enrolment form and remind you the day before the first class." },
        ] },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Hi! Oficina Motor Bom 🔧 I book services and repairs and let you know when your car is ready.",
      steps: [
        { options: [
          { label: "I need an oil change", reply: "We'll sort it! What's the make and model of the car?" },
          { label: "My car is making a noise", reply: "Let's check it. We start with a diagnosis (10,000 Kz). What's the make and model?" },
        ] },
        { options: [
          { label: "Toyota Hilux", reply: "Noted: Toyota Hilux. I have Wednesday at 8:00 or Thursday at 14:00. Which do you prefer?" },
          { label: "Hyundai i10", reply: "Noted: Hyundai i10. I have Wednesday at 8:00 or Thursday at 14:00. Which do you prefer?" },
        ] },
        { options: [
          { label: "Wednesday at 8:00", reply: "Booked! ✅ I'll send the confirmation and message you here when it's ready to collect." },
          { label: "Thursday at 14:00", reply: "Booked! ✅ I'll send the confirmation and message you here when it's ready to collect." },
        ] },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Hi! Welcome to Boutique Luanda Chic 🛍️ I show the catalogue and prices and handle your order.",
      steps: [
        { options: [
          { label: "Any new dresses?", reply: "Yes! New dresses arrived in blue and black, sizes S to XL, at 18,500 Kz. What size are you?" },
          { label: "Do you deliver?", reply: "We do, anywhere in Luanda for 2,000 Kz. The new dresses are 18,500 Kz. What size are you?" },
        ] },
        { options: [
          { label: "Size M", reply: "I have M in blue and black. Sending the photos now 📸 Which colour do you prefer?" },
          { label: "Size L", reply: "I have L in blue and black. Sending the photos now 📸 Which colour do you prefer?" },
        ] },
        { options: [
          { label: "Blue", reply: "Order placed! ✅ Blue dress, 18,500 Kz plus delivery. I'll send the details to pay with Multicaixa Express." },
          { label: "Black", reply: "Order placed! ✅ Black dress, 18,500 Kz plus delivery. I'll send the details to pay with Multicaixa Express." },
        ] },
      ],
    },
  ],
};

const fr: DemoText = {
  eyebrow: "Essayez",
  title: "Discutez avec un agent, maintenant.",
  text: "Choisissez un type d'entreprise et répondez comme si vous étiez le client. L'agent répond, propose des horaires et confirme la réservation, comme il le ferait sur le WhatsApp de votre entreprise.",
  choose: "Choisissez un type d'entreprise",
  hello: "Bonjour !",
  status: "en ligne",
  typing: "écrit…",
  hint: "Touchez une réponse pour continuer la conversation",
  done: "Voilà comment votre agent travaille, 24 heures sur 24.",
  restart: "Recommencer",
  cta: "Je veux ça pour mon entreprise",
  waMessage: "Bonjour ! J'ai essayé la démo sur le site et je veux un agent comme ça pour mon entreprise.",
  flows: [
    {
      key: "saude", business: "Clínica Sol",
      greeting: "Bonjour ! Je suis l'assistant de la Clínica Sol 👋 Je prends les rendez-vous, donne les prix et réponds aux questions. Comment puis-je vous aider ?",
      steps: [
        { options: [
          { label: "Je veux prendre rendez-vous", reply: "Bien sûr ! Pour quelle spécialité ? Nous avons médecine générale et pédiatrie." },
          { label: "Combien coûte une consultation ?", reply: "La médecine générale coûte 15 000 Kz et la pédiatrie 20 000 Kz. Je vous inscris ? Dites-moi la spécialité." },
        ] },
        { options: [
          { label: "Pédiatrie", reply: "En pédiatrie, j'ai jeudi à 9h00 ou samedi à 11h30. Que préférez-vous ?" },
          { label: "Médecine générale", reply: "En médecine générale, j'ai demain à 15h00 ou vendredi à 10h30. Que préférez-vous ?" },
        ] },
        { options: [
          { label: "Le premier horaire", reply: "C'est réservé ! ✅ Je vous envoie la confirmation maintenant et un rappel la veille." },
          { label: "Le deuxième horaire", reply: "C'est réservé ! ✅ Je vous envoie la confirmation maintenant et un rappel la veille." },
        ] },
      ],
    },
    {
      key: "beleza", business: "Salão Kianda",
      greeting: "Bonjour ! Bienvenue au Salão Kianda 💇🏾‍♀️ Je prends les réservations, donne les prix et préviens quand une place se libère. Que souhaitez-vous ?",
      steps: [
        { options: [
          { label: "Je veux des tresses", reply: "Bon choix ! Les tresses prennent environ 4 heures et commencent à 12 000 Kz. Pour quand ?" },
          { label: "Quels sont vos prix ?", reply: "Coupe 3 000 Kz, tresses dès 12 000 Kz et manucure 5 000 Kz. Pour quand voulez-vous réserver ?" },
        ] },
        { options: [
          { label: "Demain après-midi", reply: "Demain, Joana est libre à 14h00 et Edna à 16h00. Avec qui préférez-vous ?" },
          { label: "Samedi matin", reply: "Samedi, Joana est libre à 9h00 et Edna à 10h30. Avec qui préférez-vous ?" },
        ] },
        { options: [
          { label: "Avec Joana", reply: "Réservé avec Joana ! ✅ Je vous envoie un rappel une heure avant." },
          { label: "Avec Edna", reply: "Réservé avec Edna ! ✅ Je vous envoie un rappel une heure avant." },
        ] },
      ],
    },
    {
      key: "restauracao", business: "Restaurante Mukua",
      greeting: "Bonjour ! Ici le Restaurante Mukua 🍲 Je donne le plat du jour, prends les commandes et réserve les tables. Je vous écoute !",
      steps: [
        { options: [
          { label: "Quel est le plat du jour ?", reply: "Aujourd'hui : muamba de poulet avec funge (6 500 Kz) et calulu de poisson (7 000 Kz). Que désirez-vous ?" },
          { label: "Vous livrez ?", reply: "Oui, à Luanda, jusqu'à 22h00. Aujourd'hui : muamba de poulet (6 500 Kz) et calulu de poisson (7 000 Kz). Que désirez-vous ?" },
        ] },
        { options: [
          { label: "Muamba de poulet", reply: "Excellent choix ! Vous venez le chercher ou on vous le livre ?" },
          { label: "Calulu de poisson", reply: "Excellent choix ! Vous venez le chercher ou on vous le livre ?" },
        ] },
        { options: [
          { label: "Livrez-le", reply: "C'est noté ! ✅ Envoyez votre adresse, livraison en 40 minutes environ. Paiement à la livraison ou par Multicaixa Express." },
          { label: "Je viens le chercher", reply: "C'est noté ! ✅ Prêt dans 25 minutes. Donnez votre nom au comptoir. Bon appétit !" },
        ] },
      ],
    },
    {
      key: "ensino", business: "Centro de Formação Saber",
      greeting: "Bonjour ! Je suis l'assistant du Centro Saber 📚 Je présente les cours, horaires et frais, et je fais les inscriptions.",
      steps: [
        { options: [
          { label: "Quels cours proposez-vous ?", reply: "Excel et anglais, en soirée et le samedi. Lequel vous intéresse ?" },
          { label: "Quels sont les frais ?", reply: "Excel coûte 25 000 Kz par mois et l'anglais 20 000 Kz par mois. Lequel vous intéresse ?" },
        ] },
        { options: [
          { label: "Excel", reply: "La prochaine session d'Excel commence le 2 décembre. Le soir (18h00) ou le samedi (9h00) ?" },
          { label: "Anglais", reply: "La prochaine session d'anglais commence le 5 décembre. Le soir (18h00) ou le samedi (9h00) ?" },
        ] },
        { options: [
          { label: "Le soir", reply: "Place réservée ! ✅ Je vous envoie la fiche d'inscription et un rappel la veille du premier cours." },
          { label: "Le samedi", reply: "Place réservée ! ✅ Je vous envoie la fiche d'inscription et un rappel la veille du premier cours." },
        ] },
      ],
    },
    {
      key: "oficinas", business: "Oficina Motor Bom",
      greeting: "Bonjour ! Oficina Motor Bom 🔧 Je planifie entretiens et réparations et vous préviens quand la voiture est prête.",
      steps: [
        { options: [
          { label: "Je dois faire la vidange", reply: "On s'en occupe ! Quelle est la marque et le modèle de la voiture ?" },
          { label: "Ma voiture fait du bruit", reply: "On va regarder ça. On commence par un diagnostic (10 000 Kz). Quelle marque et quel modèle ?" },
        ] },
        { options: [
          { label: "Toyota Hilux", reply: "Noté : Toyota Hilux. J'ai mercredi à 8h00 ou jeudi à 14h00. Que préférez-vous ?" },
          { label: "Hyundai i10", reply: "Noté : Hyundai i10. J'ai mercredi à 8h00 ou jeudi à 14h00. Que préférez-vous ?" },
        ] },
        { options: [
          { label: "Mercredi à 8h00", reply: "C'est réservé ! ✅ Je vous envoie la confirmation et vous préviens ici quand elle sera prête." },
          { label: "Jeudi à 14h00", reply: "C'est réservé ! ✅ Je vous envoie la confirmation et vous préviens ici quand elle sera prête." },
        ] },
      ],
    },
    {
      key: "comercio", business: "Boutique Luanda Chic",
      greeting: "Bonjour ! Bienvenue à la Boutique Luanda Chic 🛍️ Je montre le catalogue et les prix et je m'occupe de votre commande.",
      steps: [
        { options: [
          { label: "Vous avez des nouvelles robes ?", reply: "Oui ! Des robes bleues et noires, du S au XL, à 18 500 Kz. Quelle taille faites-vous ?" },
          { label: "Vous livrez ?", reply: "Oui, partout à Luanda pour 2 000 Kz. Les nouvelles robes sont à 18 500 Kz. Quelle taille faites-vous ?" },
        ] },
        { options: [
          { label: "Taille M", reply: "J'ai le M en bleu et en noir. Je vous envoie les photos 📸 Quelle couleur préférez-vous ?" },
          { label: "Taille L", reply: "J'ai le L en bleu et en noir. Je vous envoie les photos 📸 Quelle couleur préférez-vous ?" },
        ] },
        { options: [
          { label: "Bleu", reply: "Commande passée ! ✅ Robe bleue, 18 500 Kz plus livraison. Je vous envoie les infos pour payer par Multicaixa Express." },
          { label: "Noir", reply: "Commande passée ! ✅ Robe noire, 18 500 Kz plus livraison. Je vous envoie les infos pour payer par Multicaixa Express." },
        ] },
      ],
    },
  ],
};

export const demoText: Record<Lang, DemoText> = { pt, en, fr };
