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
    category: 'AI Developer Platform',
    badge: 'Open Source',
    description: 'AI-powered developer productivity and workflow platform.',
    overview:
      'Brings AI-assisted developer interactions, structured workflow execution, and system architecture visibility into a single modern engineering workspace.',
    highlights: [
      'Interactive AI command and prompt interface',
      'Guided workflow execution pipeline view',
      'Modern dark developer dashboard aesthetic',
      'Clear modular system architecture layout',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'AI Workflows', 'REST APIs'],
    visualType: 'nexusops',
    featured: true,
    githubUrl: 'https://github.com/priyaguru456/Nexusops-Ai',
  },
  {
    id: 'apiwatch',
    index: '04',
    name: 'APIWatch',
    category: 'Observability & Monitoring',
    badge: 'Open Source',
    description: 'API monitoring and observability platform.',
    overview:
      'Focused on helping engineering teams track endpoint health, inspect response latency patterns, catch failing routes early, and visualize service status clearly.',
    highlights: [
      'API uptime dashboard for monitored endpoints',
      'Response time monitoring and trend visualization',
      'Error tracking table with status diagnostics',
      'Clean API health and status overview',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'REST APIs', 'Observability UI'],
    visualType: 'apiwatch',
    featured: true,
    githubUrl: 'https://github.com/priyaguru456/API_Watch',
  },
  {
    id: 'teamsync',
    index: '05',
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
    index: '06',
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
    index: '07',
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
