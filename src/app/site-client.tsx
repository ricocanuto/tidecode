"use client";

import { useEffect, useId, useState, type CSSProperties, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

type Locale = "pt" | "en";

type Localized = Record<Locale, string>;

const PORTFOLIO_URL = siteConfig.portfolioUrl;
const BUSINESS_PHONE = siteConfig.phone;
const BUSINESS_EMAIL = siteConfig.email;

const copy = {
  pt: {
    navExperience: "Experiência",
    navAbout: "Sobre",
    navSkills: "Skills",
    navProjects: "Projetos",
    navFreelance: "Serviços",
    navContact: "Contato",
    menuOpen: "Abrir menu de navegação",
    menuClose: "Fechar menu de navegação",
    languageButton: "EN",
    languageLabel: "Switch to English",
    headerCta: "Vamos conversar",
    heroBadge: "DISPONÍVEL PARA NOVOS PROJETOS",
    heroTop: "Seu negócio",
    heroFocus: "merece uma presença digital que vende.",
    heroDescription:
      "Desenvolvo sites, sistemas e agentes de IA que transformam boas ideias em experiências digitais rápidas, memoráveis e prontas para gerar oportunidades.",
    heroPrimary: "Falar sobre meu projeto",
    heroSecondary: "Explorar projetos",
    heroLocation: "Florianópolis, Brasil · atendimento em todo o país",
    heroMiniOne: "projetos no portfólio",
    heroMiniTwo: "atendimento com IA",
    heroMiniThree: "compromisso em cada entrega",
    previewLabel: "PRÉVIA DIGITAL",
    previewTitle: "Sua empresa,\npronta para crescer.",
    previewButton: "Vamos conversar",
    previewStatOne: "Experiência",
    previewStatTwo: "Performance",
    previewScore: "sob medida",
    previewTag: "Estratégia + tecnologia",
    previewChatTitle: "Assistente virtual",
    previewChatStatus: "online 24h",
    previewChatMessage: "Como posso ajudar seu negócio hoje?",
    techKicker: "TECNOLOGIA COM PROPÓSITO",
    techOne: "Design que converte",
    techTwo: "SEO desde a base",
    techThree: "Performance em primeiro lugar",
    techFour: "Do conceito ao lançamento",
    newService: "NOVO SERVIÇO",
    experienceEyebrow: "EXPERIÊNCIA INTERATIVA · AUTOMAÇÃO INTELIGENTE",
    experienceTitle: "Seu atendimento continua. Até enquanto você dorme.",
    experienceDescription:
      "Assistentes virtuais inteligentes que atendem, qualificam leads e respondem seus clientes a qualquer hora — sem pausas, filas ou oportunidades perdidas.",
    experienceFeatureOne: "Atendimento contínuo, 24 horas por dia",
    experienceFeatureTwo: "Respostas automáticas com inteligência artificial",
    experienceFeatureThree: "Qualificação e conversão de leads",
    experienceFeatureFour: "Integração com WhatsApp e chat do site",
    experienceCta: "Quero automatizar meu atendimento",
    experiencePrice: "Planos a partir de R$ 297/mês",
    demoLabel: "DEMONSTRAÇÃO DE ATENDIMENTO",
    demoOnline: "online agora",
    demoToday: "Olá! Posso agendar para você ainda hoje!",
    demoAsk: "Quero conhecer os planos de atendimento.",
    demoPlans: "Claro! Os planos começam em R$ 297/mês.",
    demoHours: "Respostas instantâneas · 24/7",
    demoLead: "Lead qualificado",
    servicesEyebrow: "SOLUÇÕES DIGITAIS SOB MEDIDA",
    servicesTitle: "A tecnologia certa para cada etapa do seu crescimento.",
    servicesDescription:
      "Presença digital, produtos e automações desenvolvidos para resolver desafios reais e levar seu negócio mais longe.",
    serviceCta: "Quero saber mais",
    aboutEyebrow: "QUEM ESTÁ POR TRÁS DO CÓDIGO",
    aboutTitle: "Onde o código encontra a criatividade.",
    aboutParagraphOne:
      "Oi! Sou o Ricardo Canuto, fundador da TideCode. Desenvolvo sites, sistemas e produtos digitais que unem design cuidadoso, código limpo e foco em resultado para o negócio.",
    aboutParagraphTwo:
      "Na TideCode, cada projeto é tratado como produto: de landing pages que convertem a sistemas web completos e agentes de IA. É a mesma base que uso nos produtos próprios da empresa, como o Belvya Pro e o Swello.",
    aboutTagOne: "Fundador da TideCode",
    aboutTagTwo: "Full-Stack",
    aboutTagThree: "Disponível para projetos",
    aboutTagFour: "DevClub Alumni",
    aboutStatOne: "projetos realizados",
    aboutStatTwo: "dedicação em cada entrega",
    aboutStatThree: "aprendizado contínuo",
    skillsEyebrow: "FERRAMENTAS PARA CRIAR BEM",
    skillsTitle: "Do primeiro layout ao produto completo.",
    skillsDescription:
      "Uma base versátil para construir soluções modernas, manter qualidade técnica e preparar cada projeto para evoluir.",
    projectsEyebrow: "TRABALHOS SELECIONADOS",
    projectsTitle: "Ideias que viraram experiências digitais.",
    projectsDescription:
      "Uma seleção de interfaces, produtos e sistemas com foco em usabilidade, performance e objetivos de negócio.",
    projectCta: "Quero algo assim",
    portfolioCta: "Ver portfólio completo",
    freelanceEyebrow: "FREELANCE · SERVIÇOS ESPECIAIS",
    freelanceTitle: "Seu próximo projeto começa com uma boa conversa.",
    freelanceDescription:
      "Do primeiro clique à automação do atendimento, cada solução é pensada para as necessidades reais da sua empresa.",
    processEyebrow: "SIMPLES, TRANSPARENTE, COLABORATIVO",
    processTitle: "Do primeiro papo ao próximo nível.",
    processDescription: "Você acompanha cada etapa. A gente constrói junto.",
    faqEyebrow: "PERGUNTAS FREQUENTES",
    faqTitle: "Dúvidas antes de tirar a ideia do papel?",
    contactEyebrow: "VAMOS CONVERSAR",
    contactTitle: "Sua próxima venda pode começar com uma conversa.",
    contactDescription:
      "Conte um pouco sobre o desafio do seu negócio. Vou entender o que você precisa e responder com os próximos passos, sem compromisso.",
    contactEmailLabel: "E-mail",
    contactPhoneLabel: "WhatsApp / telefone",
    contactLocationLabel: "Localização",
    contactLocation: "Florianópolis, SC · atendimento em todo o Brasil",
    googleProfileLabel: "PERFIL DA EMPRESA NO GOOGLE",
    googleProfileCategory: "Empresa de software",
    googleProfileLocation: "Florianópolis, Santa Catarina",
    googleProfileLink: "Ver no Google Maps",
    formEyebrow: "CONTE SUA IDEIA",
    formName: "Nome",
    formEmail: "E-mail",
    formPhone: "WhatsApp (opcional)",
    formService: "O que você precisa?",
    formServicePlaceholder: "Selecione uma solução",
    formServiceLanding: "Landing page ou site",
    formServiceSystem: "Sistema web",
    formServiceAI: "Agente de IA / automação",
    formServiceOther: "Ainda estou avaliando",
    formMessage: "Mensagem",
    formMessagePlaceholder: "Conte um pouco sobre o projeto, seu prazo ou objetivo...",
    formSend: "Enviar mensagem",
    formSending: "Enviando sua mensagem...",
    formPrivacy: "Seus dados serão usados somente para responder ao seu contato.",
    formSuccess: "Mensagem recebida! Obrigado — vou retornar pelo e-mail informado.",
    formError: "Não foi possível enviar agora. Tente novamente ou fale comigo pelo WhatsApp.",
    footerLine: "Feito com estratégia, código e café em Florianópolis.",
    footerLinkPortfolio: "Portfólio",
    footerLinkContact: "Contato",
    floatWhatsapp: "Chamar no WhatsApp",
    formRequired: "Campo obrigatório",
  },
  en: {
    navExperience: "Experience",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navFreelance: "Services",
    navContact: "Contact",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    languageButton: "PT",
    languageLabel: "Mudar para português",
    headerCta: "Let's talk",
    heroBadge: "OPEN TO NEW PROJECTS",
    heroTop: "Your business",
    heroFocus: "deserves a digital presence that sells.",
    heroDescription:
      "I build websites, systems and AI agents that turn great ideas into fast, memorable digital experiences ready to create new opportunities.",
    heroPrimary: "Tell me about your project",
    heroSecondary: "Explore projects",
    heroLocation: "Florianópolis, Brazil · working worldwide",
    heroMiniOne: "projects in the portfolio",
    heroMiniTwo: "AI-powered support",
    heroMiniThree: "commitment in every delivery",
    previewLabel: "DIGITAL PREVIEW",
    previewTitle: "Your business,\nready to grow.",
    previewButton: "Let's talk",
    previewStatOne: "Experience",
    previewStatTwo: "Performance",
    previewScore: "built for you",
    previewTag: "Strategy + technology",
    previewChatTitle: "Virtual assistant",
    previewChatStatus: "online 24/7",
    previewChatMessage: "How can I help your business today?",
    techKicker: "TECHNOLOGY WITH PURPOSE",
    techOne: "Design that converts",
    techTwo: "SEO from the ground up",
    techThree: "Performance first",
    techFour: "From idea to launch",
    newService: "NEW SERVICE",
    experienceEyebrow: "INTERACTIVE EXPERIENCE · SMART AUTOMATION",
    experienceTitle: "Your customer service never sleeps.",
    experienceDescription:
      "Intelligent virtual assistants that support customers, qualify leads and answer questions around the clock — no breaks, no queues, no missed opportunities.",
    experienceFeatureOne: "Continuous customer support, 24/7",
    experienceFeatureTwo: "Automated AI-powered answers",
    experienceFeatureThree: "Lead qualification and conversion",
    experienceFeatureFour: "WhatsApp and website chat integration",
    experienceCta: "Automate my customer service",
    experiencePrice: "Plans from R$ 297/month",
    demoLabel: "CUSTOMER SUPPORT DEMO",
    demoOnline: "online now",
    demoToday: "Hello! I can book that for you today!",
    demoAsk: "I'd like to know more about your plans.",
    demoPlans: "Of course! Plans start at R$ 297/month.",
    demoHours: "Instant answers · 24/7",
    demoLead: "Qualified lead",
    servicesEyebrow: "DIGITAL SOLUTIONS, BUILT FOR YOU",
    servicesTitle: "The right technology for every stage of your growth.",
    servicesDescription:
      "Digital presence, products and automations designed to solve real challenges and take your business further.",
    serviceCta: "Explore this service",
    aboutEyebrow: "THE PERSON BEHIND THE CODE",
    aboutTitle: "Where code meets creativity.",
    aboutParagraphOne:
      "Hi! I'm Ricardo Canuto, founder of TideCode. I build websites, systems and digital products that combine thoughtful design, clean code and a focus on business results.",
    aboutParagraphTwo:
      "At TideCode, every project is treated as a product: from high-converting landing pages to complete web systems and AI agents. It's the same foundation behind the company's own products, Belvya Pro and Swello.",
    aboutTagOne: "TideCode Founder",
    aboutTagTwo: "Full-Stack",
    aboutTagThree: "Open to work",
    aboutTagFour: "DevClub Alumni",
    aboutStatOne: "projects delivered",
    aboutStatTwo: "dedication in every delivery",
    aboutStatThree: "always learning",
    skillsEyebrow: "TOOLS TO BUILD IT RIGHT",
    skillsTitle: "From the first layout to the finished product.",
    skillsDescription:
      "A versatile foundation to build modern solutions, maintain technical quality and prepare every project to grow.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Ideas turned into digital experiences.",
    projectsDescription:
      "A selection of interfaces, products and systems focused on usability, performance and business goals.",
    projectCta: "I want something like this",
    portfolioCta: "Explore the full portfolio",
    freelanceEyebrow: "FREELANCE · SPECIAL SERVICES",
    freelanceTitle: "Your next project starts with a conversation.",
    freelanceDescription:
      "From the first click to customer-service automation, every solution is tailored to your company's real needs.",
    processEyebrow: "SIMPLE, TRANSPARENT, COLLABORATIVE",
    processTitle: "From the first chat to the next level.",
    processDescription: "You stay in the loop. We build it together.",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Questions before you get started?",
    contactEyebrow: "LET'S TALK",
    contactTitle: "Your next sale could start with a conversation.",
    contactDescription:
      "Tell me a little about your business challenge. I'll learn what you need and reply with the next steps, with no obligation.",
    contactEmailLabel: "Email",
    contactPhoneLabel: "WhatsApp / phone",
    contactLocationLabel: "Location",
    contactLocation: "Florianópolis, Brazil · remote service worldwide",
    googleProfileLabel: "GOOGLE BUSINESS PROFILE",
    googleProfileCategory: "Software company",
    googleProfileLocation: "Florianópolis, Santa Catarina, Brazil",
    googleProfileLink: "View on Google Maps",
    formEyebrow: "TELL ME YOUR IDEA",
    formName: "Name",
    formEmail: "Email",
    formPhone: "WhatsApp (optional)",
    formService: "What do you need?",
    formServicePlaceholder: "Choose a solution",
    formServiceLanding: "Landing page or website",
    formServiceSystem: "Web system",
    formServiceAI: "AI agent / automation",
    formServiceOther: "I'm still exploring",
    formMessage: "Message",
    formMessagePlaceholder: "Tell me about your project, timeline or goal...",
    formSend: "Send message",
    formSending: "Sending your message...",
    formPrivacy: "Your details will only be used to reply to your inquiry.",
    formSuccess: "Message received! Thank you — I'll reply to the email you provided.",
    formError: "Your message could not be sent. Please try again or contact me on WhatsApp.",
    footerLine: "Made with strategy, code and coffee in Florianópolis.",
    footerLinkPortfolio: "Portfolio",
    footerLinkContact: "Contact",
    floatWhatsapp: "Message on WhatsApp",
    formRequired: "Required field",
  },
} as const;

const services = [
  {
    icon: "landing",
    title: { pt: "Landing pages", en: "Landing pages" },
    description: {
      pt: "Páginas rápidas e estratégicas para transformar visitantes em pedidos de orçamento e vendas.",
      en: "Fast, strategic pages that turn visitors into inquiries and sales.",
    },
    bullets: {
      pt: ["Design exclusivo e responsivo", "Estrutura pensada para conversão", "SEO técnico desde a base", "Integração com analytics"],
      en: ["Custom, responsive design", "Built around conversion goals", "Technical SEO from day one", "Analytics integration"],
    },
  },
  {
    icon: "web",
    title: { pt: "Sites institucionais", en: "Business websites" },
    description: {
      pt: "Uma presença profissional, clara e preparada para gerar confiança em cada ponto de contato.",
      en: "A professional, clear presence designed to build trust at every touchpoint.",
    },
    bullets: {
      pt: ["Páginas e portfólios sob medida", "Conteúdo organizado para o Google", "Formulários e integrações", "Google Analytics e Search Console"],
      en: ["Custom pages and portfolios", "Content structured for search", "Forms and integrations", "Google Analytics and Search Console"],
    },
  },
  {
    icon: "system",
    title: { pt: "Sistemas web", en: "Web systems" },
    description: {
      pt: "Aplicações full-stack com experiência intuitiva, recursos seguros e estrutura que acompanha seu negócio.",
      en: "Full-stack applications with intuitive experiences, secure features and room to grow.",
    },
    bullets: {
      pt: ["Dashboards e painéis administrativos", "CRUD e autenticação", "Integração com APIs", "Banco de dados e deploy"],
      en: ["Dashboards and admin panels", "CRUD and authentication", "Third-party API integrations", "Database setup and deployment"],
    },
  },
  {
    icon: "ai",
    title: { pt: "Agentes de IA", en: "AI agents" },
    description: {
      pt: "Assistentes que atendem seus clientes, qualificam oportunidades e mantêm sua operação em movimento 24/7.",
      en: "Assistants that support customers, qualify opportunities and keep your business moving 24/7.",
    },
    bullets: {
      pt: ["Atendimento automatizado 24/7", "WhatsApp e chat no site", "Respostas com IA", "Planos a partir de R$ 297/mês"],
      en: ["Automated 24/7 support", "WhatsApp and website chat", "AI-powered responses", "Plans from R$ 297/month"],
    },
  },
];

const skillGroups = [
  {
    title: { pt: "Front-End Core", en: "Front-End Core" },
    icon: "01",
    skills: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "Responsive Design", "Accessibility"],
  },
  {
    title: { pt: "Frameworks & Libraries", en: "Frameworks & Libraries" },
    icon: "02",
    skills: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "Bootstrap", "Styled-Components"],
  },
  {
    title: { pt: "Back-End & Bancos de Dados", en: "Back-End & Databases" },
    icon: "03",
    skills: ["Node.js", "Express", "MySQL", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    title: { pt: "Ferramentas & Workflow", en: "Tools & Workflow" },
    icon: "04",
    skills: ["Git & GitHub", "Figma", "Vite", "Webpack", "Vercel", "Clean Code"],
  },
];

const projects = [
  {
    title: { pt: "Online Menu — Pizzaria", en: "Online Menu — Pizza Restaurant" },
    category: { pt: "E-commerce · Full-stack", en: "E-commerce · Full-stack" },
    description: {
      pt: "Sistema de pedidos com Mercado Pago (Pix e cartão), atualizações em tempo real via Socket.io e taxas de entrega por região.",
      en: "Online ordering with Mercado Pago (Pix and cards), real-time kitchen updates via Socket.io and neighborhood-based delivery fees.",
    },
    technologies: ["React.js", "Node.js", "JavaScript", "Socket.io"],
    accent: "#ff8a57",
    artwork: { pt: "Sua pizza, do seu jeito.", en: "Pizza, your way." },
    action: { pt: "Monte seu pedido", en: "Build your order" },
    symbol: "PZ",
  },
  {
    title: { pt: "DevBurger — Sistema para hamburgueria", en: "DevBurger — Burger Shop System" },
    category: { pt: "Pedidos · Dashboard", en: "Ordering · Dashboard" },
    description: {
      pt: "Pedidos online, pagamentos, painel administrativo, autenticação segura e acompanhamento dos pedidos em tempo real.",
      en: "Online ordering, payments, an admin dashboard, secure authentication and real-time order tracking.",
    },
    technologies: ["React.js", "Node.js", "MongoDB", "JavaScript"],
    accent: "#f4ba57",
    artwork: { pt: "Sabor de outro nível.", en: "A whole new flavor." },
    action: { pt: "Peça agora", en: "Order now" },
    symbol: "DB",
  },
  {
    title: { pt: "Clínica Médica", en: "Medical Clinic" },
    category: { pt: "Saúde · Experiência digital", en: "Healthcare · Digital experience" },
    description: {
      pt: "Sistema de pré-consulta e informações de agendamento, com design acolhedor e uma experiência simples para o paciente.",
      en: "A pre-consultation and appointment information system with a welcoming design and an intuitive patient experience.",
    },
    technologies: ["React.js", "Node.js", "JavaScript", "CSS"],
    accent: "#6ac9bd",
    artwork: { pt: "Cuidado em cada detalhe.", en: "Care in every detail." },
    action: { pt: "Agende sua consulta", en: "Book an appointment" },
    symbol: "+",
  },
  {
    title: { pt: "Mario Bros — Landing Page", en: "Mario Bros — Interactive Landing Page" },
    category: { pt: "Landing page · Interativa", en: "Landing page · Interactive" },
    description: {
      pt: "Landing page temática com captura de leads, animações visuais e sonoras e interação pensada para engajar.",
      en: "A themed landing page featuring lead capture, visual and sound animations, and playful interactions built to engage.",
    },
    technologies: ["React.js", "JavaScript", "CSS", "Animações"],
    accent: "#f26f62",
    artwork: { pt: "Uma aventura começa aqui.", en: "An adventure starts here." },
    action: { pt: "Jogar agora", en: "Play now" },
    symbol: "★",
  },
  {
    title: { pt: "Site Institucional Educacional", en: "Educational Institutional Website" },
    category: { pt: "Institucional · Scrollytelling", en: "Institutional · Scrollytelling" },
    description: {
      pt: "Site para uma escola de programação com narrativa de rolagem, Rain Matrix e animações Scroll World.",
      en: "A programming school website featuring a scrollytelling concept, Rain Matrix and Scroll World animations.",
    },
    technologies: ["React.js", "JavaScript", "CSS", "Motion"],
    accent: "#8b84ff",
    artwork: { pt: "Aprender. Criar. Evoluir.", en: "Learn. Build. Evolve." },
    action: { pt: "Explore o futuro", en: "Explore the future" },
    symbol: "</>",
  },
  {
    title: { pt: "Sistema de Autenticação", en: "User Authentication System" },
    category: { pt: "Sistema web · Segurança", en: "Web system · Security" },
    description: {
      pt: "Cadastro, login e gerenciamento de perfil com acesso protegido e dados de cada usuário isolados com segurança.",
      en: "Sign-up, login and profile management with protected access and securely isolated user data.",
    },
    technologies: ["React.js", "Node.js", "JavaScript", "MongoDB"],
    accent: "#65a9ff",
    artwork: { pt: "Seu espaço, protegido.", en: "Your space, protected." },
    action: { pt: "Acesso seguro", en: "Secure access" },
    symbol: "⌑",
  },
  {
    title: { pt: "Conversor de Moedas", en: "Currency Converter" },
    category: { pt: "Ferramenta · API em tempo real", en: "Utility · Live API" },
    description: {
      pt: "Conversor entre BRL, USD, GBP, JPY e EUR com cotações atualizadas por uma API externa.",
      en: "A live currency converter for BRL, USD, GBP, JPY and EUR, powered by an external exchange-rate API.",
    },
    technologies: ["React.js", "JavaScript", "REST API", "CSS"],
    accent: "#73d8a5",
    artwork: { pt: "Seu dinheiro, em perspectiva.", en: "Your money, in perspective." },
    action: { pt: "Converter moedas", en: "Convert currency" },
    symbol: "↗",
  },
  {
    title: { pt: "Café Zen — Cafeteria", en: "Café Zen — Coffee Shop" },
    category: { pt: "Landing page · Gastronomia", en: "Landing page · Hospitality" },
    description: {
      pt: "Página responsiva para uma marca de café, com menu interativo, animações suaves e estrutura pronta para evoluir.",
      en: "A responsive coffee shop landing page with an interactive menu, smooth animations and a scalable structure.",
    },
    technologies: ["JavaScript", "CSS", "Design responsivo"],
    accent: "#c99065",
    artwork: { pt: "Uma pausa com sabor.", en: "Take a flavorful break." },
    action: { pt: "Descubra o menu", en: "Explore the menu" },
    symbol: "CZ",
  },
  {
    title: { pt: "Royal Men — Loja masculina", en: "Royal Men — Men's Store" },
    category: { pt: "E-commerce · Moda", en: "E-commerce · Fashion" },
    description: {
      pt: "Experiência para uma loja masculina com foco em responsividade, estrutura amigável ao SEO e performance.",
      en: "A men's store experience focused on responsive layouts, search-friendly structure and performance.",
    },
    technologies: ["JavaScript", "CSS", "SEO"],
    accent: "#c1a86a",
    artwork: { pt: "Estilo que deixa marca.", en: "Style that makes a mark." },
    action: { pt: "Veja a coleção", en: "View the collection" },
    symbol: "RM",
  },
  {
    title: { pt: "Hostage Site — Site de serviços", en: "Hostage Site — Services Website" },
    category: { pt: "Site de serviços · Responsivo", en: "Services · Responsive" },
    description: {
      pt: "Projeto de site para apresentação de serviços, com foco em acessibilidade, responsividade e carregamento eficiente.",
      en: "A service-business website focused on accessibility, responsive design and efficient loading.",
    },
    technologies: ["React.js", "Node.js", "JavaScript", "CSS"],
    accent: "#a58cff",
    artwork: { pt: "Serviços com presença.", en: "Services with presence." },
    action: { pt: "Conheça os serviços", en: "Explore services" },
    symbol: "HS",
  },
  {
    title: { pt: "Barbearia — Presença digital", en: "Barber Shop — Digital Presence" },
    category: { pt: "Site institucional · Local", en: "Business website · Local" },
    description: {
      pt: "Site responsivo para barbearia com layout moderno, conteúdo organizado e navegação acessível em qualquer tela.",
      en: "A responsive barber shop website with a modern layout, structured content and accessible navigation on every screen.",
    },
    technologies: ["JavaScript", "CSS", "Design responsivo"],
    accent: "#d98667",
    artwork: { pt: "Seu próximo corte começa aqui.", en: "Your next cut starts here." },
    action: { pt: "Marque seu horário", en: "Book a time" },
    symbol: "BS",
  },
];

const processSteps: Record<Locale, { title: string; description: string }[]> = {
  pt: [
    { title: "Alinhamos", description: "Entendo seu negócio, seu público e o que precisa mudar." },
    { title: "Planejamos", description: "Definimos prioridades, escopo e uma direção visual clara." },
    { title: "Construímos", description: "Transformo a estratégia em uma experiência funcional e responsiva." },
    { title: "Lançamos", description: "Publicamos, testamos e deixamos a base pronta para evoluir." },
  ],
  en: [
    { title: "Discover", description: "We learn about your business, your audience and what needs to change." },
    { title: "Plan", description: "We define priorities, scope and a clear visual direction." },
    { title: "Build", description: "I turn the strategy into a responsive, working experience." },
    { title: "Launch", description: "We go live, test and leave a solid foundation to grow." },
  ],
};

const faqItems: Record<Locale, { question: string; answer: string }[]> = {
  pt: [
    {
      question: "Quanto custa criar um site ou sistema?",
      answer:
        "O investimento depende do tipo de solução, das funcionalidades e do escopo. Depois de entender seu objetivo, apresento uma proposta clara e alinhada ao projeto.",
    },
    {
      question: "Você atende somente em Florianópolis?",
      answer:
        "Não. A TideCode está em Florianópolis, Santa Catarina, e o atendimento pode ser feito remotamente para empresas de qualquer lugar do Brasil.",
    },
    {
      question: "O projeto fica preparado para o Google?",
      answer:
        "A estrutura é construída com boas práticas técnicas de SEO, conteúdo semântico, responsividade e atenção à velocidade. Posicionamento depende de vários fatores e não é prometido como resultado automático.",
    },
    {
      question: "Como funcionam os agentes de IA?",
      answer:
        "O fluxo é configurado de acordo com as perguntas e os processos do seu negócio, com opções de integração ao WhatsApp e ao chat do site. Os planos apresentados começam em R$ 297/mês.",
    },
    {
      question: "Posso contar com manutenção depois do lançamento?",
      answer:
        "Sim. Podemos combinar suporte, melhorias e evolução contínua depois da publicação, conforme as necessidades do seu negócio.",
    },
  ],
  en: [
    {
      question: "How much does a website or system cost?",
      answer:
        "The investment depends on the solution, features and scope. Once I understand your goal, I'll prepare a clear proposal tailored to the project.",
    },
    {
      question: "Do you only work with clients in Florianópolis?",
      answer:
        "No. TideCode is based in Florianópolis, Santa Catarina, and works remotely with businesses throughout Brazil.",
    },
    {
      question: "Will my project be ready for Google?",
      answer:
        "The technical foundation follows SEO best practices, semantic content, responsive design and performance principles. Rankings depend on many factors and are never promised as an automatic result.",
    },
    {
      question: "How do AI agents work?",
      answer:
        "The flow is tailored to your business questions and processes, with optional WhatsApp and website chat integrations. Plans start at R$ 297/month.",
    },
    {
      question: "Can you maintain the website after launch?",
      answer:
        "Yes. We can plan support, improvements and ongoing development after launch based on your business needs.",
    },
  ],
};

function ArrowUpRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 12h14M13 5.5l6.5 6.5-6.5 6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 10.2 3.8 3.6L16 5.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServiceIcon({ kind }: { kind: string }) {
  const shared = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (kind === "landing") {
    return <svg {...shared}><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 8h18M7 12h4m-4 3h7" /><circle cx="6" cy="6" r=".5" fill="currentColor" /></svg>;
  }
  if (kind === "web") {
    return <svg {...shared}><circle cx="12" cy="12" r="9" /><path d="M3.5 9h17M3.5 15h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
  }
  if (kind === "system") {
    return <svg {...shared}><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 13h3m-3 3h8m-3-6 2 2-2 2" /></svg>;
  }
  return <svg {...shared}><path d="M12 3.5 13.5 9l5.5 1.5-5.5 1.5-1.5 5.5-1.5-5.5L5 10.5 10.5 9 12 3.5Z" /><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15ZM5 3l.6 1.9L7.5 5.5l-1.9.6L5 8l-.6-1.9-1.9-.6 1.9-.6L5 3Z" /></svg>;
}

function TideSymbol({ className }: { className?: string }) {
  const gradientId = `tc-gradient-${useId().replace(/:/g, "")}`;
  return (
    <svg className={className} viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="30" y1="0" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2152E0" />
          <stop offset=".55" stopColor="#1EC8D8" />
          <stop offset="1" stopColor="#2FD39A" />
        </linearGradient>
      </defs>
      <path d="M2 27 18 3h34L40 27Z" fill="#2F63EE" />
      <path d="M52 3h24v12H70C56 15 46 27 46 43c0 15 10 29 26 29h4v12H66C56 84 48 80 42 73L32 97V40C32 18 40 3 52 3Z" fill={`url(#${gradientId})`} />
      <g fill={`url(#${gradientId})`}>
        <rect x="80" y="3" width="18" height="5" rx="1.5" />
        <rect x="102" y="3" width="16" height="5" rx="1.5" />
        <rect x="80" y="11" width="26" height="4" rx="1.5" />
        <rect x="80" y="72" width="12" height="4" rx="1.5" />
        <rect x="96" y="72" width="8" height="4" rx="1.5" />
        <rect x="84" y="79" width="10" height="5" rx="1.5" />
        <rect x="98" y="79" width="20" height="5" rx="1.5" />
      </g>
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <TideSymbol />
    </span>
  );
}

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-lockup${compact ? " brand-lockup-compact" : ""}`}>
      <TideSymbol className="brand-symbol" />
      <span className="brand-wordmark">
        <span className="brand-name">TideCode</span>
        <span className="brand-tagline">Tech Solutions</span>
      </span>
    </span>
  );
}

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.2 11.8a8.15 8.15 0 0 1-12.06 7.13L4 20l1.12-4a8.15 8.15 0 1 1 15.08-4.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.7 8.1c.2-.48.4-.5.7-.5h.5c.17 0 .34.04.45.3l.7 1.66c.08.2.08.36-.04.54l-.53.68c-.14.17-.2.3-.05.55.56.97 1.31 1.7 2.3 2.22.24.13.4.1.55-.08l.7-.83c.17-.2.35-.24.58-.15l1.57.74c.24.11.39.17.42.34.04.17-.03.91-.6 1.4-.55.48-1.23.73-1.99.6-.75-.13-2.08-.58-3.5-1.83-1.17-1.02-1.96-2.29-2.2-3.05-.24-.76-.13-1.62.22-2.24.2-.35.36-.38.52-.38Z" fill="currentColor" />
    </svg>
  );
}

function GooglePin() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 10.3c0 5.05-7 11.2-7 11.2S5 15.35 5 10.3a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function makeWhatsAppUrl(message: string) {
  return `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;
}

export default function SiteClient() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (formState === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      service: String(formData.get("service") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    setFormState("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Lead submission failed");
      form.reset();
      setFormState("success");
    } catch {
      setFormState("error");
    }
  }

  const navigation = [
    { href: "#experiencia", label: t.navExperience },
    { href: "#sobre", label: t.navAbout },
    { href: "#skills", label: t.navSkills },
    { href: "#projetos", label: t.navProjects },
    { href: "#servicos", label: t.navFreelance },
    { href: "#contato", label: t.navContact },
  ];

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="TideCode — início" onClick={() => setMenuOpen(false)}>
            <BrandLogo />
          </a>

          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <nav id="site-navigation" className={`nav-links${menuOpen ? " is-open" : ""}`} aria-label="Navegação principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="nav-mobile-cta" href="#contato" onClick={() => setMenuOpen(false)}>
              {t.headerCta} <ArrowUpRight size={15} />
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="language-toggle"
              onClick={() => setLocale((current) => current === "pt" ? "en" : "pt")}
              aria-label={t.languageLabel}
            >
              {t.languageButton}
            </button>
            <a className="header-cta" href="#contato">
              {t.headerCta} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <div className="hero-grid-texture" aria-hidden="true" />
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="availability-pill"><span className="status-dot" />{t.heroBadge}</div>
              <p className="hero-overline">TIDECODE <span>/</span> TECH SOLUTIONS</p>
              <h1 id="hero-title">
                {t.heroTop}<br />
                <span className="hero-highlight">{t.heroFocus}</span>
              </h1>
              <p className="hero-description">{t.heroDescription}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contato">{t.heroPrimary}<ArrowUpRight size={18} /></a>
                <a className="button button-secondary" href="#projetos">{t.heroSecondary}<ArrowRight size={17} /></a>
              </div>
              <div className="hero-location"><span className="location-mark"><GooglePin /></span>{t.heroLocation}</div>
              <div className="hero-stats" aria-label={locale === "pt" ? "Indicadores" : "Highlights"}>
                <div className="hero-stat"><strong>10<span>+</span></strong><small>{t.heroMiniOne}</small></div>
                <div className="hero-stat"><strong>24<span>/7</span></strong><small>{t.heroMiniTwo}</small></div>
                <div className="hero-stat"><strong>100<span>%</span></strong><small>{t.heroMiniThree}</small></div>
              </div>
            </div>

            <div className="hero-visual" aria-label={locale === "pt" ? "Prévia de um site desenvolvido pela TideCode" : "Preview of a website built by TideCode"}>
              <div className="hero-visual-ring" aria-hidden="true" />
              <div className="floating-label floating-label-top"><span className="floating-label-icon"><CheckIcon size={13} /></span>{t.previewTag}</div>
              <div className="browser-window">
                <div className="browser-topbar">
                  <div className="browser-dots"><i /><i /><i /></div>
                  <div className="browser-address"><span className="browser-lock">⌑</span> tidecode.com.br</div>
                  <span className="browser-menu">•••</span>
                </div>
                <div className="mock-site">
                  <div className="mock-site-nav">
                    <span className="mock-logo"><span /> TideCode</span>
                    <span className="mock-nav-links">ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span>
                    <span className="mock-menu-icon"><i /><i /></span>
                  </div>
                  <div className="mock-site-body">
                    <span className="mock-kicker"><i /> DIGITAL STUDIO · BRAZIL</span>
                    <h2>{t.previewTitle.split("\n").map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h2>
                    <p>Strategy, design & technology.</p>
                    <span className="mock-site-button">{t.previewButton}<ArrowUpRight size={12} /></span>
                  </div>
                  <div className="mock-site-bottom">
                    <span><b>01</b> {t.previewStatOne}</span>
                    <span><b>02</b> {t.previewStatTwo}</span>
                    <span className="mock-site-score"><i /> {t.previewScore}</span>
                  </div>
                </div>
              </div>
              <div className="floating-label floating-label-bottom"><span className="floating-spark">✦</span> SEO + performance</div>
              <div className="hero-chat-card">
                <div className="hero-chat-head">
                  <div className="bot-avatar"><span>✦</span></div>
                  <div><strong>{t.previewChatTitle}</strong><small><i /> {t.previewChatStatus}</small></div>
                  <span className="chat-menu">···</span>
                </div>
                <p className="hero-chat-message">{t.previewChatMessage}</p>
                <div className="chat-input-preview"><span>{locale === "pt" ? "Escreva uma mensagem..." : "Write a message..."}</span><span className="chat-send"><ArrowUpRight size={13} /></span></div>
              </div>
              <div className="hero-orbit-dot" aria-hidden="true" />
            </div>
          </div>
          <div className="container hero-bottomline"><span>01 / 06</span><span className="hero-bottomline-rule" /><a href="#experiencia">{locale === "pt" ? "Descubra como posso ajudar" : "Discover how I can help"}<span>↓</span></a></div>
        </section>

        <section className="tech-strip" aria-label={t.techKicker}>
          <div className="container tech-strip-inner">
            <span className="tech-strip-title">{t.techKicker}</span>
            <span className="tech-strip-item"><i>✳</i>{t.techOne}</span>
            <span className="tech-strip-item"><i>⌕</i>{t.techTwo}</span>
            <span className="tech-strip-item"><i>↗</i>{t.techThree}</span>
            <span className="tech-strip-item"><i>◎</i>{t.techFour}</span>
          </div>
        </section>

        <section className="experience-section section-space" id="experiencia" aria-labelledby="experience-title">
          <div className="container experience-layout">
            <div className="experience-copy">
              <div className="section-kicker"><span className="kicker-dot" />{t.experienceEyebrow}</div>
              <div className="new-service-pill"><span>✦</span>{t.newService}</div>
              <h2 className="section-title" id="experience-title">{t.experienceTitle}</h2>
              <p className="section-description">{t.experienceDescription}</p>
              <ul className="feature-list">
                {[t.experienceFeatureOne, t.experienceFeatureTwo, t.experienceFeatureThree, t.experienceFeatureFour].map((feature) => (
                  <li key={feature}><span className="feature-check"><CheckIcon size={14} /></span>{feature}</li>
                ))}
              </ul>
              <div className="experience-actions">
                <a className="button button-lime" href="#contato">{t.experienceCta}<ArrowUpRight size={17} /></a>
                <span className="price-note">{t.experiencePrice}</span>
              </div>
            </div>
            <div className="assistant-demo-wrap">
              <div className="assistant-glow" aria-hidden="true" />
              <div className="assistant-window">
                <div className="assistant-topbar">
                  <div className="assistant-top-label"><span className="bot-avatar bot-avatar-small">✦</span><div><strong>TideCode AI</strong><small>{t.demoLabel}</small></div></div>
                  <span className="assistant-menu">···</span>
                </div>
                <div className="assistant-profile">
                  <div className="bot-avatar bot-avatar-large">✦</div>
                  <div><strong>{t.previewChatTitle}</strong><span><i className="status-dot" /> {t.demoOnline}</span></div>
                  <span className="assistant-shield"><CheckIcon size={13} /></span>
                </div>
                <div className="assistant-date">{locale === "pt" ? "HOJE · SEMPRE ONLINE" : "TODAY · ALWAYS ON"}</div>
                <div className="chat-bubble chat-bubble-agent">{t.demoToday}<span>19:20</span></div>
                <div className="chat-bubble chat-bubble-user">{t.demoAsk}<span>19:20</span></div>
                <div className="chat-bubble chat-bubble-agent">{t.demoPlans}<span>19:20</span></div>
                <div className="assistant-status-row"><span className="pulse-dot" />{t.demoHours}<span className="status-line" /></div>
                <div className="lead-qualified"><span className="qualified-icon"><CheckIcon size={14} /></span><span>{t.demoLead}</span><span className="qualified-label">CRM</span></div>
              </div>
              <div className="assistant-floating-note"><span>✦</span><div><b>+1 lead</b><small>{locale === "pt" ? "capturado automaticamente" : "captured automatically"}</small></div></div>
            </div>
          </div>
        </section>

        <section className="services-section section-space" id="servicos" aria-labelledby="services-title">
          <div className="container">
            <div className="section-intro-row">
              <div>
                <div className="section-kicker"><span className="kicker-dot" />{t.servicesEyebrow}</div>
                <h2 className="section-title" id="services-title">{t.servicesTitle}</h2>
              </div>
              <p className="section-description intro-side-description">{t.servicesDescription}</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article className={`service-card${index === 3 ? " service-card-ai" : ""}`} key={service.icon}>
                  <div className="service-card-top">
                    <span className="service-icon"><ServiceIcon kind={service.icon} /></span>
                    {index === 3 ? <span className="card-new-badge">✦ {t.newService}</span> : <span className="service-number">0{index + 1}</span>}
                  </div>
                  <h3>{service.title[locale]}</h3>
                  <p>{service.description[locale]}</p>
                  <ul className="service-bullets">
                    {service.bullets[locale].map((bullet) => <li key={bullet}><span />{bullet}</li>)}
                  </ul>
                  <a className="text-link" href="#contato">{t.serviceCta}<ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-space" id="sobre" aria-labelledby="about-title">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-grid-glow" aria-hidden="true" />
              <div className="about-id-card">
                <div className="about-card-top"><span className="id-card-label">TIDECODE / {locale === "pt" ? "FUNDADOR" : "FOUNDER"}</span><span className="id-card-live"><i /> {locale === "pt" ? "DISPONÍVEL" : "OPEN TO WORK"}</span></div>
                <div className="about-avatar-area">
                  <div className="avatar-orbit orbit-one" /><div className="avatar-orbit orbit-two" />
                  <div className="about-avatar"><span>RC</span><i /></div>
                  <span className="avatar-spark avatar-spark-one">✦</span><span className="avatar-spark avatar-spark-two">✳</span>
                </div>
                <div className="about-card-name"><span>RICARDO M. CANUTO</span><h3>Full-Stack<span> Developer</span></h3></div>
                <div className="about-tag-list">
                  <span>{t.aboutTagOne}</span><span>{t.aboutTagTwo}</span><span>{t.aboutTagThree}</span><span>{t.aboutTagFour}</span>
                </div>
                <div className="about-card-footer"><span><i /> FLORIANÓPOLIS, BR</span><span>RC — 01</span></div>
              </div>
              <div className="about-floating-code"><span className="code-green">const</span> creativity <span className="code-purple">=</span> <span className="code-yellow">true</span><span>;</span></div>
              <div className="about-coordinate">{"27°35'49.6\"S\u00a0 48°32'56.5\"W"}</div>
            </div>
            <div className="about-copy">
              <div className="section-kicker"><span className="kicker-dot" />{t.aboutEyebrow}</div>
              <h2 className="section-title" id="about-title">{t.aboutTitle}</h2>
              <p>{t.aboutParagraphOne}</p>
              <p>{t.aboutParagraphTwo}</p>
              <div className="about-stat-row">
                <div><strong>10<span>+</span></strong><small>{t.aboutStatOne}</small></div>
                <div><strong>100<span>%</span></strong><small>{t.aboutStatTwo}</small></div>
                <div><strong>∞</strong><small>{t.aboutStatThree}</small></div>
              </div>
              <a className="text-link about-link" href="#projetos">{t.heroSecondary}<ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="skills-section section-space" id="skills" aria-labelledby="skills-title">
          <div className="container skills-layout">
            <div className="skills-intro">
              <div className="section-kicker"><span className="kicker-dot" />{t.skillsEyebrow}</div>
              <h2 className="section-title" id="skills-title">{t.skillsTitle}</h2>
              <p className="section-description">{t.skillsDescription}</p>
              <div className="skills-mini-terminal"><span className="terminal-prompt">&gt;</span><span>npm run build</span><b>✓</b><small>ready</small></div>
            </div>
            <div className="skills-board">
              {skillGroups.map((group) => (
                <article className="skill-group" key={group.icon}>
                  <div className="skill-group-heading"><span>{group.icon}</span><h3>{group.title[locale]}</h3><i /></div>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-space" id="projetos" aria-labelledby="projects-title">
          <div className="container">
            <div className="projects-intro section-intro-row">
              <div>
                <div className="section-kicker"><span className="kicker-dot" />{t.projectsEyebrow}</div>
                <h2 className="section-title" id="projects-title">{t.projectsTitle}</h2>
                <p className="section-description projects-description">{t.projectsDescription}</p>
              </div>
              <a className="button button-outline" href={PORTFOLIO_URL} target="_blank" rel="noreferrer">{t.portfolioCta}<ArrowUpRight size={17} /></a>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => {
                const projectMessage = locale === "pt"
                  ? `Olá, Ricardo! Vi o projeto ${project.title.pt} no seu portfólio e gostaria de conversar sobre uma solução parecida.`
                  : `Hi Ricardo! I saw ${project.title.en} in your portfolio and would like to discuss a similar solution.`;
                return (
                  <article className="project-card" key={project.title.en}>
                    <div className="project-art" style={{ "--art-accent": project.accent } as CSSProperties & { "--art-accent": string }} aria-hidden="true">
                      <div className="project-art-window">
                        <div className="project-art-top"><span className="art-dots"><i /><i /><i /></span><span>{locale === "pt" ? "PRÉVIA" : "LIVE PREVIEW"}</span><span className="art-corner">↗</span></div>
                        <div className="project-art-content">
                          <span className="art-symbol">{project.symbol}</span>
                          <div className="art-copy"><small>{project.category[locale]}</small><strong>{project.artwork[locale]}</strong><span className="art-action">{project.action[locale]} <ArrowUpRight size={13} /></span></div>
                          <div className="art-decoration"><i /><i /><i /><span>{project.symbol}</span></div>
                        </div>
                        <div className="project-art-foot"><span /><span /><span /><i>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</i></div>
                      </div>
                      <div className="art-backdrop-mark">{project.symbol}</div>
                    </div>
                    <div className="project-card-content">
                      <div className="project-meta"><span>{project.category[locale]}</span><span className="project-index">{String(index + 1).padStart(2, "0")}</span></div>
                      <h3>{project.title[locale]}</h3>
                      <p>{project.description[locale]}</p>
                      <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                      <a className="project-link" href={makeWhatsAppUrl(projectMessage)} target="_blank" rel="noreferrer">{t.projectCta}<ArrowUpRight size={16} /></a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="process-section section-space" aria-labelledby="process-title">
          <div className="container">
            <div className="process-heading">
              <div className="section-kicker"><span className="kicker-dot" />{t.processEyebrow}</div>
              <h2 className="section-title" id="process-title">{t.processTitle}</h2>
              <p className="section-description">{t.processDescription}</p>
            </div>
            <div className="process-grid">
              {processSteps[locale].map((step, index) => (
                <article className="process-card" key={step.title}>
                  <div className="process-card-head"><span>0{index + 1}</span><span className="process-connector" /></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-space" aria-labelledby="faq-title">
          <div className="container faq-layout">
            <div className="faq-intro">
              <div className="section-kicker"><span className="kicker-dot" />{t.faqEyebrow}</div>
              <h2 className="section-title" id="faq-title">{t.faqTitle}</h2>
              <a className="text-link" href="#contato">{t.headerCta}<ArrowUpRight size={16} /></a>
            </div>
            <div className="faq-list">
              {faqItems[locale].map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}<span className="faq-plus" aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-space" id="contato" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-heading">
              <div className="section-kicker"><span className="kicker-dot" />{t.contactEyebrow}</div>
              <h2 className="section-title" id="contact-title">{t.contactTitle}</h2>
              <p className="section-description">{t.contactDescription}</p>
            </div>
            <div className="contact-layout">
              <div className="contact-details">
                <a className="contact-method" href={`mailto:${BUSINESS_EMAIL}`}>
                  <span className="contact-method-icon">@</span><span><small>{t.contactEmailLabel}</small><strong>{BUSINESS_EMAIL}</strong></span><ArrowUpRight size={17} />
                </a>
                <a className="contact-method" href={`https://wa.me/${BUSINESS_PHONE}`} target="_blank" rel="noreferrer">
                  <span className="contact-method-icon"><WhatsAppIcon size={19} /></span><span><small>{t.contactPhoneLabel}</small><strong>{siteConfig.phoneDisplay}</strong></span><ArrowUpRight size={17} />
                </a>
                <div className="contact-method contact-method-static">
                  <span className="contact-method-icon"><GooglePin /></span><span><small>{t.contactLocationLabel}</small><strong>{t.contactLocation}</strong></span>
                </div>
                <div className="google-profile-card">
                  <div className="google-profile-top"><span className="google-profile-logo"><BrandMark /></span><span><small>{t.googleProfileLabel}</small><strong>TideCode</strong></span><span className="google-check"><CheckIcon size={14} /></span></div>
                  <p>{t.googleProfileCategory}</p>
                  <div className="google-profile-location"><GooglePin />{t.googleProfileLocation}</div>
                  <a href={siteConfig.googleBusinessUrl} target="_blank" rel="noreferrer">{t.googleProfileLink}<ArrowUpRight size={15} /></a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-topline"><span>{t.formEyebrow}</span><span><i />{locale === "pt" ? "RESPOSTA HUMANA" : "A REAL PERSON REPLIES"}</span></div>
                <div className="form-row">
                  <label className="form-field"><span>{t.formName} <b>*</b></span><input name="name" type="text" autoComplete="name" minLength={2} maxLength={120} placeholder={locale === "pt" ? "Seu nome completo" : "Your full name"} required /></label>
                  <label className="form-field"><span>{t.formEmail} <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder={locale === "pt" ? "seuemail@exemplo.com" : "you@example.com"} required /></label>
                </div>
                <div className="form-row">
                  <label className="form-field"><span>{t.formPhone}</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="(00) 00000-0000" /></label>
                  <label className="form-field"><span>{t.formService}</span><select name="service" defaultValue=""><option value="" disabled>{t.formServicePlaceholder}</option><option value={t.formServiceLanding}>{t.formServiceLanding}</option><option value={t.formServiceSystem}>{t.formServiceSystem}</option><option value={t.formServiceAI}>{t.formServiceAI}</option><option value={t.formServiceOther}>{t.formServiceOther}</option></select></label>
                </div>
                <label className="form-field"><span>{t.formMessage} <b>*</b></span><textarea name="message" rows={4} minLength={10} maxLength={4000} placeholder={t.formMessagePlaceholder} required /></label>
                <div className="honeypot-field" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
                <div className="form-bottom">
                  <p id="form-privacy">{t.formPrivacy}</p>
                  <button className="button button-primary form-submit" type="submit" disabled={formState === "sending"}>
                    {formState === "sending" ? t.formSending : t.formSend}<ArrowUpRight size={17} />
                  </button>
                </div>
                <p className={`form-feedback${formState === "success" ? " is-success" : ""}${formState === "error" ? " is-error" : ""}`} role={formState === "error" ? "alert" : "status"} aria-live="polite">
                  {formState === "success" ? <><span><CheckIcon size={15} /></span>{t.formSuccess}</> : formState === "error" ? t.formError : formState === "sending" ? t.formSending : ""}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#inicio" aria-label="TideCode — início"><BrandLogo compact /></a>
          <p>{t.footerLine}</p>
          <div className="footer-links"><a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">{t.footerLinkPortfolio}<ArrowUpRight size={13} /></a><a href="#contato">{t.footerLinkContact}<ArrowUpRight size={13} /></a><span>© {new Date().getFullYear()} TideCode</span></div>
        </div>
      </footer>

      <a className="floating-whatsapp" href={makeWhatsAppUrl(locale === "pt" ? "Olá, Ricardo! Gostaria de conversar sobre um projeto." : "Hi Ricardo! I'd like to talk about a project.")} target="_blank" rel="noreferrer" aria-label={t.floatWhatsapp}>
        <WhatsAppIcon size={20} /><span>{t.floatWhatsapp}</span>
      </a>
    </div>
  );
}
