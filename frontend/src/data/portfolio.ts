export const PROFILE = {
  name: 'Priya Guru',
  shortName: 'PG',
  rolePrimary: 'Software Engineer',
  roleSecondary: 'Full-Stack Developer',
  headline: 'Building Digital Experiences That Make an Impact.',
  heroDescription:
    "I'm a Software Engineer at PractoMind, Bhubaneswar, Odisha, building modern web applications, real-world CRM platforms, and Fintech experiences through clean code, thoughtful UI, and scalable engineering.",
  company: 'PractoMind',
  location: 'Bhubaneswar, Odisha, India',
  email: 'priyaguru389@gmail.com',
  phoneDisplay: '+91 9692343743',
  phoneHref: 'tel:+919692343743',
  whatsappHref:
    'https://wa.me/919692343743?text=' +
    encodeURIComponent(
      'Hi Priya, I visited your portfolio and would like to connect with you regarding a professional opportunity.',
    ),
  githubUrl: 'https://github.com/priyaguru456',
  linkedinUrl: 'https://www.linkedin.com/in/priya-guru-817455342/',
  resumePath: '/Priya-Guru-Resume.pdf',
  resumeFilename: 'Priya-Guru-Resume.pdf',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Priya Guru, a Software Engineer passionate about building modern, scalable, and user-friendly applications.",
  'My professional experience includes working on real-world CRM platforms and Fintech applications at PractoMind, Bhubaneswar, Odisha.',
  'I work across frontend and backend development, with experience in React.js, JavaScript, Node.js, Express.js, API integration, database-driven applications, and modern UI engineering.',
  'I enjoy solving engineering problems, improving application usability, and creating software that delivers real business value.',
] as const;

export const ABOUT_PILLARS = [
  {
    label: 'Primary Focus',
    value: 'Full-Stack Web Engineering',
  },
  {
    label: 'Current Industry',
    value: 'Real Estate CRM & Fintech',
  },
  {
    label: 'Base Location',
    value: 'Bhubaneswar, Odisha, India',
  },
] as const;

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  statusLabel: string;
  industries: string[];
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'PractoMind',
    role: 'Software Engineer / Developer',
    location: 'Bhubaneswar, Odisha, India',
    statusLabel: 'Industry Experience',
    industries: ['Real Estate CRM', 'Fintech Applications'],
    summary:
      'Contributing to production web applications across real estate CRM workflows and fintech user experiences, spanning frontend engineering, backend APIs, and database-driven systems.',
    responsibilities: [
      'Frontend Development',
      'Backend Development',
      'Modern UI Engineering',
      'API Integration',
      'Database-Driven Applications',
      'CRM Workflows',
      'Application Development',
    ],
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'Tailwind CSS'],
  },
];

export type ProjectVisualType =
  | 'real-estate-crm'
  | 'fintech'
  | 'nexusops'
  | 'electrostock'
  | 'apiwatch'
  | 'teamsync'
  | 'eshop'
  | 'pizza-store';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  visualType: ProjectVisualType;
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  disclaimer?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'real-estate-crm',
    index: '01',
    name: 'Real Estate CRM',
    category: 'Industry Project · PractoMind',
    badge: 'Industry CRM',
    description:
      'A real estate CRM platform supporting property management, lead handling, team workflows, and business operations.',
    overview:
      'Built around day-to-day real estate operations, unifying lead pipelines, property inventory, team coordination, and reporting dashboards in a cohesive full-stack interface.',
    highlights: [
      'CRM dashboard with structured operational overview',
      'Lead management and stage-based workflow handling',
      'Property management listings and availability tracking',
      'Team management views for internal collaboration',
      'Reports and analytics screens for business visibility',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    visualType: 'real-estate-crm',
    featured: true,
    disclaimer: 'Recreated demo interface. Proprietary PractoMind code and confidential client data are excluded.',
  },
  {
    id: 'fintech-application',
    index: '02',
    name: 'Fintech Application',
    category: 'Industry Project · PractoMind',
    badge: 'Industry Fintech',
    description:
      'A fintech application focused on financial service workflows and user-facing application experiences.',
    overview:
      'Designed to present financial service workflows with clarity, responsive layouts across desktop and mobile viewports, and structured authentication flows.',
    highlights: [
      'Clean application dashboard built for financial workflows',
      'Clear, user-facing financial interface components',
      'User authentication experience and protected views',
      'Mobile-responsive application screens',
    ],
    technologies: ['React.js', 'JavaScript', 'REST APIs', 'Responsive UI'],
    visualType: 'fintech',
    featured: true,
    disclaimer: 'Recreated demo interface. No confidential company data or private endpoints are exposed.',
  },
  {
    id: 'nexusops-ai',
    index: '03',
    name: 'NexusOps AI',
    category: 'Enterprise AI Operations Platform',
    badge: 'Open Source',
    description:
      'Enterprise internal operations and workflow platform unifying workforce management, multi-tier approvals, compliance policies, IT assets, and a RAG AI assistant with verifiable source citations.',
    overview:
      'Built as a full-stack enterprise operations platform featuring service requests, multi-tier approval chains, leave calendars, expense claims, compliance acknowledgments, and an AI knowledge assistant backed by pgvector similarity search, Redis/BullMQ queues, and rotating JWT authentication.',
    highlights: [
      'AI & RAG assistant using pgvector cosine search with inline [n] source citations',
      'Multi-provider LLM architecture supporting Claude, OpenAI embeddings, and offline mock mode',
      'Workforce workflows spanning service requests, multi-tier approvals, expenses, and IT assets',
      'Asynchronous background jobs powered by Redis 7 and BullMQ queues',
      'Hardened Express 5 + Prisma API with HTTP-only refresh token rotation, Helmet, and rate limiting',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Node.js',
      'Express 5',
      'Prisma',
      'PostgreSQL + pgvector',
      'Redis / BullMQ',
    ],
    visualType: 'nexusops',
    featured: true,
    githubUrl: 'https://github.com/priyaguru456/Nexusops-Ai',
  },
  {
    id: 'electrostock',
    index: '04',
    name: 'ElectroStock',
    category: 'Full-Stack Inventory & ERP Platform',
    badge: 'Open Source',
    description:
      'Full-stack electronics inventory, warehouse, and business operations platform covering purchase/sales orders, stock transfers, workforce tools, analytics, and audit logs.',
    overview:
      'Combines a React + Vite frontend with an Express.js REST API, Prisma ORM, and MySQL 8.0 database—complete with JWT authentication, Joi validation, rate limiting, and Docker Compose orchestration for managing multi-warehouse electronics stock and day-to-day enterprise workflows.',
    highlights: [
      'Multi-warehouse inventory tracking, stock transfers, adjustments, and transaction history',
      'Purchase orders, sales orders, suppliers, customers, and product catalog management',
      'Workforce management modules for employees, departments, attendance, shifts, and tasks',
      'Analytics dashboard, reports, notifications, and system-wide audit logs',
      'Containerized full-stack architecture with Express, Prisma ORM, MySQL 8.0, and JWT auth',
    ],
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'Prisma', 'MySQL 8.0', 'JWT', 'Docker'],
    visualType: 'electrostock',
    featured: true,
    githubUrl: 'https://github.com/priyaguru456/ElectroStock-Web',
    liveUrl: 'https://electro-stock-web.vercel.app',
  },
  {
    id: 'apiwatch',
    index: '05',
    name: 'APIWatch',
    category: 'Multi-Tenant Observability & Monitoring',
    badge: 'Open Source',
    description:
      'Self-hostable, multi-tenant API monitoring, uptime tracking, incident management, and OpenTelemetry observability platform with SLO error budgets and public status pages.',
    overview:
      'Continuously probes HTTP/HTTPS and security endpoints across regions using leader-elected BullMQ workers with SSRF protection, tracks latency percentiles and SLO error budgets, ingests OpenTelemetry logs/traces/metrics, isolates tenant data with PostgreSQL FORCE RLS, and powers automated alerting, postmortems, and standalone public status pages.',
    highlights: [
      'Multi-region HTTP/HTTPS and security endpoint probing with dedicated SSRF guard',
      'Latency percentiles, SLO error budget tracking, and custom command-center dashboards',
      'OpenTelemetry ingestion pipeline for logs, distributed traces, and metrics',
      'Incident lifecycle correlation, automated alerting, runbooks, and postmortems',
      'Multi-tenant PostgreSQL 16 (FORCE RLS), Redis/BullMQ, PgBouncer, and standalone status page',
    ],
    technologies: [
      'React 19',
      'Node.js',
      'PostgreSQL 16',
      'Redis / BullMQ',
      'OpenTelemetry',
      'Nginx',
      'Docker',
    ],
    visualType: 'apiwatch',
    featured: true,
    githubUrl: 'https://github.com/priyaguru456/API_Watch',
  },
  {
    id: 'teamsync',
    index: '06',
    name: 'TeamSync',
    category: 'Enterprise Web App',
    badge: 'Full-Stack',
    description:
      'Employee management system featuring task tracking, attendance, and role-based dashboards powered by Spring Boot and React.',
    overview:
      'Combines a Spring Boot REST backend with JWT authentication, MySQL persistence, and a role-aware React frontend to streamline internal employee operations.',
    highlights: [
      'Employee directory and profile management',
      'Task assignment and progress tracking workflows',
      'Daily attendance monitoring',
      'Role-based dashboards secured with JWT authentication',
      'Spring Boot REST APIs integrated with MySQL',
    ],
    technologies: ['React', 'Java', 'Spring Boot', 'JWT', 'MySQL'],
    visualType: 'teamsync',
    featured: false,
  },
  {
    id: 'e-shop',
    index: '07',
    name: 'E-Shop',
    category: 'Full-Stack E-Commerce',
    badge: 'MERN Stack',
    description:
      'Full-stack e-commerce platform with authentication, product catalog, cart management, and payment gateway integration.',
    overview:
      'A complete shopping flow built on React, Node.js, and MongoDB covering account authentication, catalog browsing, cart state management, and checkout integration.',
    highlights: [
      'User authentication and account workflows',
      'Responsive product listings and detail pages',
      'Interactive shopping cart state management',
      'Payment gateway integration for checkout',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    visualType: 'eshop',
    featured: false,
  },
  {
    id: 'pizza-store',
    index: '08',
    name: 'Pizza Store',
    category: 'Food Delivery Web App',
    badge: 'Full-Stack',
    description:
      'Responsive food delivery web application with interactive menu pricing, product customization, cart management, and database integration.',
    overview:
      'Delivers a fast, responsive ordering experience allowing customers to browse menus, customize items, manage cart totals, and persist orders via database integration.',
    highlights: [
      'Responsive React UI optimized for mobile and desktop',
      'Clear menu and pricing layout',
      'Interactive product customization controls',
      'Real-time cart management backed by database integration',
    ],
    technologies: ['React', 'JavaScript', 'CSS3', 'Database Integration'],
    visualType: 'pizza-store',
    featured: false,
  },
];

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
  accentNote: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces built with clean component architecture.',
    skills: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive UI Development',
    ],
    accentNote: 'UI Engineering',
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    description: 'Reliable server-side logic, RESTful services, and secure integration flows.',
    skills: [
      'Node.js',
      'Express.js',
      'REST API Development',
      'API Integration',
      'Authentication',
    ],
    accentNote: 'Server & APIs',
  },
  {
    id: 'database',
    index: '03',
    title: 'Database',
    description: 'Relational and document data modeling for database-driven applications.',
    skills: ['MySQL', 'MongoDB', 'SQL'],
    accentNote: 'Data Layer',
  },
  {
    id: 'additional',
    index: '04',
    title: 'Additional',
    description: 'Enterprise Java foundations, token-based auth, and version control workflows.',
    skills: ['Java', 'Spring Boot', 'JWT', 'Git', 'GitHub'],
    accentNote: 'Tooling & JVM',
  },
  {
    id: 'exploring',
    index: '05',
    title: 'Currently Exploring',
    description: 'Continuous learning focused on strongly typed systems and modern AI engineering.',
    skills: ['TypeScript', 'AI Engineering', 'Advanced Full-Stack Architecture'],
    accentNote: 'Active Growth',
  },
];

export const EDUCATION = [
  {
    period: '2022 – 2026',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Gandhi Engineering College, Bhubaneswar',
    detail: 'CGPA: 8.2 / 10',
  },
] as const;

export const TRAINING = [
  {
    provider: 'Infosys',
    program: 'Web Development Training',
  },
  {
    provider: 'Apna College',
    program: 'Java Training',
  },
  {
    provider: 'Internshala',
    program: 'Soft Skills Training',
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: 'First Position — Coding Competition',
    description: 'Secured 1st position in a college-level coding competition.',
  },
  {
    title: 'Open-Source Contributions',
    description: 'Active contributor publishing and maintaining full-stack and AI developer projects on GitHub.',
  },
] as const;
