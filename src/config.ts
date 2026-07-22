export interface Article {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author: string;
}

export interface Area {
  title: string;
  description: string;
  icon: string;
}

export interface MethodologyStep {
  step: number;
  title: string;
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  credentials: string[];
}

export interface Credential {
  entity: string;
  title: string;
  number: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Contact {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}

export interface SEO {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteConfig {
  mode: 'demo' | 'production';
  canonicalUrl: string;
  brand: {
    name: string;
    legalName: string;
    logo: string;
    favicon: string;
  };
  firm: {
    name: string;
    tagline: string;
    description: string;
  };
  areas: Area[];
  methodology: MethodologyStep[];
  team: TeamMember[];
  credentials: Credential[];
  articles: Article[];
  faq: FAQItem[];
  contact: Contact;
  seo: SEO;
  social: {
    linkedin?: string;
    instagram?: string;
  };
  analytics?: {
    googleId?: string;
  };
  sections: {
    showArticles: boolean;
    showTestimonials: boolean;
    showCases: boolean;
    showTeam: boolean;
  };
}

const config: SiteConfig = {
  mode: 'demo',
  canonicalUrl: 'https://autoridade-demo.vercel.app',
  brand: {
    name: 'Mendoza Consultoria',
    legalName: 'Mendoza Consultoria Ltda. (Demonstração)',
    logo: '/logo.svg',
    favicon: '/favicon.svg',
  },
  firm: {
    name: 'Mendoza Consultoria',
    tagline: 'Assessoria Jurídica e Empresarial de Excelência',
    description:
      'Com mais de 20 anos de atuação, a Mendoza Consultoria oferece soluções jurídicas e empresariais sob medida para empresas de médio e grande porte. Nossa equipe multidisciplinar alia conhecimento técnico aprofundado a uma visão estratégica de negócios.',
  },
  areas: [
    {
      title: 'Direito Contábil e Tributário',
      description:
        'Planejamento tributário, recuperação de créditos, defesas administrativas e contencioso fiscal nos âmbitos federal, estadual e municipal.',
      icon: '📊',
    },
    {
      title: 'Direito Empresarial e Societário',
      description:
        'Constituição de empresas, reorganizações societárias, contratos comerciais, due diligence e governança corporativa.',
      icon: '🏛️',
    },
    {
      title: 'Direito Trabalhista',
      description:
        'Consultoria preventiva em relações trabalhistas, negociações sindicais, planejamento de remuneração e defesa em ações judiciais.',
      icon: '⚖️',
    },
    {
      title: 'Direito Regulatório e Compliance',
      description:
        'Programas de integridade, adequação normativa, investigações internas e defesa perante órgãos reguladores.',
      icon: '🛡️',
    },
    {
      title: 'Consultoria Estratégica',
      description:
        'Assessoria em fusões e aquisições, reestruturação de dívidas, planejamento sucessório e governança familiar.',
      icon: '📈',
    },
  ],
  methodology: [
    { step: 1, title: 'Diagnóstico e Mapeamento' },
    { step: 2, title: 'Planejamento Estratégico' },
    { step: 3, title: 'Implementação e Acompanhamento' },
    { step: 4, title: 'Revisão e Otimização Contínua' },
  ],
  team: [
    {
      name: 'Dr. Ricardo Mendoza',
      role: 'Sócio-Fundador',
      photo: '/team/team-1.jpg',
      credentials: ['OAB/SP 123.456', 'Mestre em Direito Empresarial — USP'],
    },
    {
      name: 'Dra. Fernanda Alves',
      role: 'Sócia-Diretora',
      photo: '/team/team-2.jpg',
      credentials: ['OAB/SP 234.567', 'Especialista em Direito Tributário — FGV'],
    },
  ],
  credentials: [
    { entity: 'OAB/SP', title: 'Ordem dos Advogados do Brasil', number: '123.456' },
    { entity: 'CRC/SP', title: 'Conselho Regional de Contabilidade', number: '1SP789.012' },
    { entity: 'ISO 9001', title: 'Sistema de Gestão da Qualidade', number: 'Certificado nº 45.678' },
  ],
  articles: [
    {
      slug: 'reforma-tributaria-impactos-empresas',
      title: 'Reforma Tributária: Impactos e Oportunidades para Empresas',
      summary:
        'Analisamos os principais pontos da reforma tributária e como as empresas podem se preparar para as mudanças no sistema de tributação.',
      date: '2026-06-15',
      author: 'Dra. Fernanda Alves',
    },
    {
      slug: 'compliance-trabalhista-prevencao',
      title: 'Compliance Trabalhista: Como Prevenir Passivos Judiciais',
      summary:
        'A implementação de programas de compliance trabalhista reduz significativamente o risco de condenações e fortalece a cultura organizacional.',
      date: '2026-05-22',
      author: 'Dr. Ricardo Mendoza',
    },
    {
      slug: 'planejamento-sucessorio-empresarial',
      title: 'Planejamento Sucessório: Protegendo o Futuro do seu Negócio',
      summary:
        'O planejamento sucessório é essencial para garantir a continuidade da empresa e a harmonia familiar. Entenda as melhores estratégias.',
      date: '2026-04-10',
      author: 'Dr. Ricardo Mendoza',
    },
  ],
  faq: [
    {
      question: 'Qual o prazo médio para implementação de um planejamento tributário?',
      answer:
        'O prazo varia conforme a complexidade do negócio, mas em média realizamos o diagnóstico em 15 dias e a implementação completa em até 60 dias.',
    },
    {
      question: 'A consultoria atende empresas de todos os portes?',
      answer:
        'Sim, atendemos desde startups a grandes corporações. Nossos serviços são customizados conforme o porte, segmento e necessidades específicas de cada cliente.',
    },
    {
      question: 'Como funciona a primeira consulta?',
      answer:
        'A primeira consulta é gratuita e sem compromisso. Realizamos uma análise preliminar das necessidades do cliente e apresentamos nossa proposta de trabalho.',
    },
    {
      question: 'Vocês atuam em todo o Brasil?',
      answer:
        'Sim, atendemos clientes em todo o território nacional, presencialmente ou por meio de videoconferências e plataformas digitais seguras.',
    },
    {
      question: 'Qual a diferença entre consultoria e assessoria?',
      answer:
        'A consultoria tem caráter estratégico e preventivo, enquanto a assessoria é mais operacional e reativa. Oferecemos ambos os modelos conforme a necessidade do cliente.',
    },
  ],
  contact: {
    email: 'contato@mendozaconsultoria.demo',
    phone: '(11) 3000-1234',
    whatsapp: '5511999991234',
    address: 'Av. Paulista, 1.000 — 15º andar — Bela Vista, São Paulo — SP',
  },
  social: {
    linkedin: 'https://linkedin.com/company/mendozaconsultoria',
    instagram: 'https://instagram.com/mendozaconsultoria',
  },
  seo: {
    title: 'Mendoza Consultoria — Assessoria Jurídica e Empresarial',
    description:
      'Consultoria jurídica e empresarial de excelência. Direito tributário, empresarial, trabalhista e compliance. Mais de 20 anos de experiência.',
    ogImage: '/og-image.jpg',
  },
  analytics: undefined,
  sections: {
    showArticles: true,
    showTestimonials: false,
    showCases: false,
    showTeam: true,
  },
};

export default config;