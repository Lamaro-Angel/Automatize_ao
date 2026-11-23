import type { Lang } from "./index";

/** Página do Imagine: programa de workshops e formações da Automatize.
 *  Sem datas nem preços até serem decididos. */
export interface ImagineText {
  title: string;
  crumb: string;
  eyebrow: string;
  lead: string;
  intro: string;
  cta: string;
  secondary: string;
  waMessage: string;
  imageAlt: string;
  formats: { eyebrow: string; title: string; items: { name: string; tag: string; text: string; points: [string, string, string] }[] };
  topics: { eyebrow: string; title: string; items: { icon: string; title: string; text: string }[] };
  audience: { eyebrow: string; title: string; text: string; items: string[] };
  steps: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; text: string };
}

export const imagine: Record<Lang, ImagineText> = {
  pt: {
    title: "Imagine",
    crumb: "Imagine",
    eyebrow: "Workshops e formações da Automatize",
    lead: "Mostramos como fazemos o que fazemos.",
    intro: "No Imagine ensinamos, passo a passo, a montar agentes de inteligência artificial, agentes de voz e automações que poupam horas de trabalho. Os mesmos métodos que usamos nos projectos dos nossos clientes.",
    cta: "Quero participar",
    secondary: "Ver os temas",
    waMessage: "Olá! Quero saber mais sobre o Imagine, os workshops e as formações da Automatize.",
    imageAlt: "Grupo de profissionais numa sala de formação, com portáteis",
    formats: {
      eyebrow: "Dois formatos",
      title: "Escolha como quer aprender.",
      items: [
        { name: "Workshop", tag: "Curto e prático", text: "Uma sessão intensiva, de mãos na massa, para sair com uma automação a funcionar.", points: ["Uma sessão", "Projecto feito na hora", "Ideal para começar"] },
        { name: "Formação", tag: "Completa", text: "Várias sessões, do básico ao avançado, com exercícios e acompanhamento entre aulas.", points: ["Várias sessões", "Exercícios entre aulas", "Do zero ao agente completo"] },
      ],
    },
    topics: {
      eyebrow: "O que vai aprender",
      title: "Os temas do programa.",
      items: [
        { icon: "chat", title: "Agentes de IA no n8n", text: "Monte um agente que responde no WhatsApp, consulta uma agenda e passa a conversa a uma pessoa quando é preciso." },
        { icon: "bell", title: "Agentes de voz", text: "Dê voz a um agente: ouvir, perceber e responder ao telefone com uma voz natural." },
        { icon: "ensino", title: "IA para estudar", text: "Resumir matéria, criar exercícios e preparar exames com IA, com espírito crítico e sem copiar." },
        { icon: "calendar", title: "Assistentes pessoais simples", text: "Instale um assistente que organiza a agenda, os lembretes e as tarefas do dia-a-dia." },
        { icon: "refresh", title: "Automações simples", text: "Ligue as ferramentas que já usa, como o e-mail, as folhas de cálculo e os formulários, para trabalharem sozinhas." },
      ],
    },
    audience: {
      eyebrow: "Para quem",
      title: "Começamos do zero.",
      text: "Não precisa de saber programar. Usamos ferramentas visuais e exemplos do dia-a-dia em Angola.",
      items: ["Estudantes", "Empreendedores e donos de negócio", "Profissionais que querem poupar tempo", "Equipas de empresas"],
    },
    steps: {
      eyebrow: "Como participar",
      title: "Três passos.",
      items: [
        { title: "Entre na lista", text: "Fale connosco no WhatsApp e avisamo-lo assim que abrirem as datas." },
        { title: "Escolha o formato", text: "Workshop ou formação, com o tema que mais lhe interessa." },
        { title: "Aprenda a fazer", text: "Sessões práticas, com os métodos que usamos nos projectos reais." },
      ],
    },
    faq: {
      title: "Perguntas sobre o Imagine",
      items: [
        { q: "Quando começam?", a: "As primeiras datas serão anunciadas em breve. Quem estiver na lista é avisado primeiro." },
        { q: "Quanto custa?", a: "Os preços serão anunciados com as datas. Quem estiver na lista recebe a informação primeiro." },
        { q: "Preciso de saber programar?", a: "Não. Começamos do zero e usamos ferramentas visuais, como o n8n." },
      ],
    },
    final: { title: "Imagine o que pode automatizar.", text: "Entre na lista e seja dos primeiros a saber as datas." },
  },
  en: {
    title: "Imagine",
    crumb: "Imagine",
    eyebrow: "Automatize workshops and training",
    lead: "We show you how we do what we do.",
    intro: "At Imagine we teach, step by step, how to build AI agents, voice agents and automations that save hours of work. The same methods we use in our clients' projects.",
    cta: "I want to join",
    secondary: "See the topics",
    waMessage: "Hello! I'd like to know more about Imagine, Automatize's workshops and training.",
    imageAlt: "Group of professionals in a training room, with laptops",
    formats: {
      eyebrow: "Two formats",
      title: "Choose how you want to learn.",
      items: [
        { name: "Workshop", tag: "Short and practical", text: "One intensive, hands-on session so you leave with a working automation.", points: ["One session", "Project built on the spot", "Great for getting started"] },
        { name: "Training", tag: "Complete", text: "Several sessions, from basic to advanced, with exercises and support between classes.", points: ["Several sessions", "Exercises between classes", "From zero to a complete agent"] },
      ],
    },
    topics: {
      eyebrow: "What you'll learn",
      title: "The programme topics.",
      items: [
        { icon: "chat", title: "AI agents in n8n", text: "Build an agent that answers on WhatsApp, checks a calendar and hands the conversation to a person when needed." },
        { icon: "bell", title: "Voice agents", text: "Give an agent a voice: listen, understand and answer the phone in a natural voice." },
        { icon: "ensino", title: "AI for studying", text: "Summarise material, create exercises and prepare for exams with AI, critically and without copying." },
        { icon: "calendar", title: "Simple personal assistants", text: "Set up an assistant that organises your calendar, reminders and everyday tasks." },
        { icon: "refresh", title: "Simple automations", text: "Connect the tools you already use, like email, spreadsheets and forms, so they work on their own." },
      ],
    },
    audience: {
      eyebrow: "Who it's for",
      title: "We start from zero.",
      text: "No coding needed. We use visual tools and everyday examples from Angola.",
      items: ["Students", "Entrepreneurs and business owners", "Professionals who want to save time", "Company teams"],
    },
    steps: {
      eyebrow: "How to join",
      title: "Three steps.",
      items: [
        { title: "Join the list", text: "Message us on WhatsApp and we'll let you know as soon as dates open." },
        { title: "Choose the format", text: "Workshop or training, on the topic that interests you most." },
        { title: "Learn by doing", text: "Hands-on sessions, using the methods we use in real projects." },
      ],
    },
    faq: {
      title: "Questions about Imagine",
      items: [
        { q: "When does it start?", a: "The first dates will be announced soon. People on the list hear first." },
        { q: "How much does it cost?", a: "Prices will be announced with the dates. People on the list get the information first." },
        { q: "Do I need to know how to code?", a: "No. We start from zero and use visual tools like n8n." },
      ],
    },
    final: { title: "Imagine what you could automate.", text: "Join the list and be among the first to know the dates." },
  },
  fr: {
    title: "Imagine",
    crumb: "Imagine",
    eyebrow: "Ateliers et formations d'Automatize",
    lead: "Nous vous montrons comment nous faisons ce que nous faisons.",
    intro: "Avec Imagine, nous vous apprenons, pas à pas, à créer des agents d'intelligence artificielle, des agents vocaux et des automatisations qui font gagner des heures de travail. Les mêmes méthodes que dans les projets de nos clients.",
    cta: "Je veux participer",
    secondary: "Voir les thèmes",
    waMessage: "Bonjour ! J'aimerais en savoir plus sur Imagine, les ateliers et les formations d'Automatize.",
    imageAlt: "Groupe de professionnels dans une salle de formation, avec des ordinateurs portables",
    formats: {
      eyebrow: "Deux formats",
      title: "Choisissez votre façon d'apprendre.",
      items: [
        { name: "Atelier", tag: "Court et pratique", text: "Une séance intensive et concrète, pour repartir avec une automatisation qui fonctionne.", points: ["Une séance", "Projet réalisé sur place", "Idéal pour débuter"] },
        { name: "Formation", tag: "Complète", text: "Plusieurs séances, du niveau débutant à avancé, avec exercices et suivi entre les cours.", points: ["Plusieurs séances", "Exercices entre les cours", "De zéro à l'agent complet"] },
      ],
    },
    topics: {
      eyebrow: "Ce que vous apprendrez",
      title: "Les thèmes du programme.",
      items: [
        { icon: "chat", title: "Agents IA avec n8n", text: "Créez un agent qui répond sur WhatsApp, consulte un agenda et passe la main à une personne si besoin." },
        { icon: "bell", title: "Agents vocaux", text: "Donnez une voix à un agent : écouter, comprendre et répondre au téléphone avec une voix naturelle." },
        { icon: "ensino", title: "L'IA pour étudier", text: "Résumer un cours, créer des exercices et préparer des examens avec l'IA, avec esprit critique et sans copier." },
        { icon: "calendar", title: "Assistants personnels simples", text: "Installez un assistant qui organise votre agenda, vos rappels et vos tâches du quotidien." },
        { icon: "refresh", title: "Automatisations simples", text: "Reliez les outils que vous utilisez déjà, comme l'e-mail, les tableurs et les formulaires, pour qu'ils travaillent seuls." },
      ],
    },
    audience: {
      eyebrow: "Pour qui",
      title: "On part de zéro.",
      text: "Pas besoin de savoir coder. Nous utilisons des outils visuels et des exemples du quotidien en Angola.",
      items: ["Étudiants", "Entrepreneurs et chefs d'entreprise", "Professionnels qui veulent gagner du temps", "Équipes d'entreprises"],
    },
    steps: {
      eyebrow: "Comment participer",
      title: "Trois étapes.",
      items: [
        { title: "Inscrivez-vous sur la liste", text: "Écrivez-nous sur WhatsApp et nous vous prévenons dès l'ouverture des dates." },
        { title: "Choisissez le format", text: "Atelier ou formation, sur le thème qui vous intéresse le plus." },
        { title: "Apprenez en faisant", text: "Des séances pratiques, avec les méthodes de nos vrais projets." },
      ],
    },
    faq: {
      title: "Questions sur Imagine",
      items: [
        { q: "Quand cela commence-t-il ?", a: "Les premières dates seront annoncées bientôt. Les inscrits sur la liste sont prévenus en premier." },
        { q: "Combien ça coûte ?", a: "Les prix seront annoncés avec les dates. Les inscrits sur la liste reçoivent l'information en premier." },
        { q: "Faut-il savoir coder ?", a: "Non. On part de zéro et on utilise des outils visuels comme n8n." },
      ],
    },
    final: { title: "Imaginez ce que vous pourriez automatiser.", text: "Inscrivez-vous sur la liste et soyez parmi les premiers à connaître les dates." },
  },
};
