import { siteConfig } from "@/lib/site";

export type IconName =
  | "target"
  | "clock"
  | "calendar"
  | "bar-chart"
  | "sparkles"
  | "shield"
  | "check"
  | "rocket"
  | "users";

export type Feature = {
  icon: IconName;
  title: string;
  description: string;
};

export type Step = {
  title: string;
  description: string;
  highlight: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  featured?: boolean;
};

export type PricingPlan = {
  name: "Starter" | "Pro" | "Team";
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  billingNote: string;
  cta: string;
  featured?: boolean;
  features: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems = [
  { label: "Features", href: "#features", id: "features" },
  { label: "Como funciona", href: "#como-funciona", id: "como-funciona" },
  { label: "Depoimentos", href: "#depoimentos", id: "depoimentos" },
  { label: "Preços", href: "#precos", id: "precos" },
  { label: "FAQ", href: "#faq", id: "faq" },
] as const;

export const heroMetrics = ["4.9/5 avaliação", "20k+ usuários", "7 dias grátis"];

export const logoNames = [
  "Northgrid",
  "Vectora",
  "Orbit Desk",
  "Lumina",
  "Axiom",
  "Futura Labs",
];

export const features: Feature[] = [
  {
    icon: "target",
    title: "Metas sem ruído",
    description:
      "Defina objetivos semanais claros e transforme grandes planos em pequenas execuções diárias.",
  },
  {
    icon: "clock",
    title: "Blocos de foco",
    description:
      "Organize sessões de trabalho profundo com cronômetros simples e lembretes inteligentes.",
  },
  {
    icon: "calendar",
    title: "Rotina visual",
    description:
      "Veja seus hábitos em calendário para identificar padrões e manter consistência real.",
  },
  {
    icon: "bar-chart",
    title: "Relatórios objetivos",
    description:
      "Acompanhe evolução com gráficos leves: taxa de conclusão, sequência e carga de foco.",
  },
  {
    icon: "sparkles",
    title: "Check-ins sem fricção",
    description:
      "Atualize seu progresso em segundos, sem formulários longos nem etapas desnecessárias.",
  },
  {
    icon: "shield",
    title: "Modo anti-distração",
    description:
      "Proteja seu tempo com notificações mínimas e prioridades sempre visíveis.",
  },
];

export const steps: Step[] = [
  {
    title: "Escolha metas e hábitos",
    description:
      "Defina o que realmente importa para a semana com hábitos diários e metas mensais.",
    highlight: "Configuração inicial em menos de 3 minutos",
  },
  {
    title: "Execute blocos de foco",
    description:
      "Inicie sessões de 25-90 minutos e marque check-ins rápidos no fim de cada bloco.",
    highlight: "Fluxo desenhado para reduzir atrito",
  },
  {
    title: "Ajuste com base nos dados",
    description:
      "Acompanhe os relatórios e refine sua rotina para manter progresso consistente.",
    highlight: "Feedback semanal claro e acionável",
  },
];

export const benefits = [
  "Menos procrastinação com plano diário objetivo.",
  "Prioridades visíveis durante todo o dia.",
  "Ritmo sustentável para estudo e trabalho.",
  "Visão clara de progresso sem planilhas complexas.",
  "Mais consistência com check-ins rápidos.",
];

export const progressSeries = [
  { label: "Sem 1", value: 34 },
  { label: "Sem 2", value: 47 },
  { label: "Sem 3", value: 61 },
  { label: "Sem 4", value: 79 },
  { label: "Sem 5", value: 86 },
];

export const testimonials: Testimonial[] = [
  {
    name: "Marina Alves",
    role: "Estudante de Medicina",
    company: "Universidade Federal",
    quote:
      "Com o Pulse, parei de me perder no planejamento. Agora eu termino as metas da semana com muito mais calma.",
    featured: true,
  },
  {
    name: "Joao Ribeiro",
    role: "Product Designer",
    company: "Nexa Studio",
    quote:
      "A combinacao de blocos de foco e check-in rapido virou minha rotina. Simples e eficiente.",
  },
  {
    name: "Fernanda Costa",
    role: "Analista de Dados",
    company: "Orbit Tech",
    quote:
      "Eu precisava de clareza e nao de mais um app cheio de telas. Pulse entregou exatamente isso.",
  },
  {
    name: "Lucas Tavares",
    role: "Desenvolvedor Front-end",
    company: "Freelancer",
    quote:
      "Consegui manter sequencia de 40 dias de habitos sem me sentir pressionado. Interface muito leve.",
  },
  {
    name: "Bianca Mendes",
    role: "Gerente de Projetos",
    company: "Atlas PM",
    quote:
      "Os relatorios mostram o que importa. Em duas semanas eu ja tinha mais previsibilidade no meu dia.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description: "Para quem esta construindo consistencia pessoal.",
    monthlyPrice: 19,
    yearlyPrice: 14,
    billingNote: "por usuario/mes",
    cta: "Comecar gratis",
    features: [
      "Ate 5 habitos ativos",
      "Blocos de foco ilimitados",
      "Relatorio semanal",
      "Suporte por email",
    ],
  },
  {
    name: "Pro",
    description: "Ideal para produtividade diaria de alto nivel.",
    monthlyPrice: 39,
    yearlyPrice: 29,
    billingNote: "por usuario/mes",
    cta: "Escolher Pro",
    featured: true,
    features: [
      "Habitos e metas ilimitados",
      "Relatorios avancados",
      "Templates de rotina",
      "Integracoes de calendario",
      "Suporte prioritario",
    ],
  },
  {
    name: "Team",
    description: "Para equipes pequenas com foco e alinhamento.",
    monthlyPrice: 79,
    yearlyPrice: 59,
    billingNote: "ate 5 usuarios/mes",
    cta: "Falar com vendas",
    features: [
      "Tudo do Pro",
      "Dashboard de equipe",
      "Permissoes por usuario",
      "Resumo semanal compartilhado",
      "Onboarding assistido",
    ],
  },
];

export const pricingComparison = [
  { feature: "Habitos ativos", starter: "5", pro: "Ilimitado", team: "Ilimitado" },
  { feature: "Relatorios", starter: "Basico", pro: "Avancado", team: "Avancado" },
  { feature: "Integracoes", starter: "-", pro: "Sim", team: "Sim" },
  { feature: "Suporte prioritario", starter: "-", pro: "Sim", team: "Sim" },
  { feature: "Workspace de equipe", starter: "-", pro: "-", team: "Sim" },
] as const;

export const faqItems: FaqItem[] = [
  {
    question: "Pulse tem plano gratuito?",
    answer:
      "Sim. Voce pode iniciar com 7 dias gratis em qualquer plano, sem cartao de credito.",
  },
  {
    question: "Posso cancelar quando quiser?",
    answer:
      "Pode. O cancelamento e imediato e voce mantem acesso ate o fim do periodo ja pago.",
  },
  {
    question: "Funciona para estudo e trabalho?",
    answer:
      "Sim. O produto foi desenhado para estudantes e profissionais que precisam de consistencia diaria.",
  },
  {
    question: "Existe app mobile?",
    answer:
      "A web app e totalmente responsiva e funciona muito bem no celular. Aplicativo nativo esta em desenvolvimento.",
  },
  {
    question: "Posso usar com minha equipe?",
    answer:
      "Sim. O plano Team inclui dashboard compartilhado, permissoes e relatorios em grupo.",
  },
  {
    question: "Meus dados ficam seguros?",
    answer:
      "Sim. Adotamos boas praticas de seguranca e criptografia em transito para proteger seus dados.",
  },
  {
    question: "Pulse integra com Google Calendar?",
    answer:
      "No plano Pro e Team, sim. Voce conecta em poucos cliques e sincroniza seus blocos de foco.",
  },
  {
    question: "Qual diferenca entre mensal e anual?",
    answer:
      "No anual voce economiza em media 25 por cento no valor mensal e mantem todos os recursos do plano.",
  },
];

export const footerColumns = [
  {
    title: "Produto",
    links: [
      { label: "Features", href: "#features" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Precos", href: "#precos" },
      { label: "Demo", href: "/demo" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", href: "#" },
      { label: "Carreiras", href: "#" },
      { label: "Contato", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacidade", href: "/privacy" },
      { label: "Termos", href: "/terms" },
      { label: "Cookies", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
] as const;

export const ctaPanelCopy = {
  title: "Pronto para tornar foco um habito?",
  description:
    "Entre na lista de espera do Pulse e receba acesso antecipado, templates exclusivos e atualizacoes do produto.",
};

export const demoPageCopy = {
  title: `${siteConfig.name} Demo`,
  subtitle:
    "Interface de exemplo para visualizar habitos, calendario e progresso em uma unica tela.",
};
