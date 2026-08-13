import { Skill, Project, ExperienceItem, EducationItem, ServiceItem, ProcessStep } from '../types';

export const PERSONAL_INFO = {
  name: 'Aniket Joshi',
  primaryTitle: 'Web Developer',
  secondaryTitle: 'Laravel • PHP • React • APIs • MySQL',
  shortIntro: 'Specializing in Laravel, PHP, React, APIs, databases, and business management applications.',
  location: 'Mumbai, India',
  availability: 'AVAILABLE FOR DEVELOPMENT PROJECTS',
  bio: 'I build web applications and business systems that simplify real-world workflows. My focus is writing maintainable backend systems, intuitive interfaces, and reliable database-driven applications.',
  emailPlaceholder: 'aniketjoshi9322@gmail.com',
  phonePlaceholder: '+91 93220 83283',
  githubPlaceholder: 'https://github.com/aniketjoshi-dev',
  linkedinPlaceholder: 'https://linkedin.com/in/aniket-joshi',
};

export const QUICK_STATS = [
  { label: 'Years Experience', value: '3+', description: 'Professional software engineering experience' },
  { label: 'Projects Built', value: '10+', description: 'Enterprise systems & mobile platforms' },
  { label: 'Backend Expertise', value: 'Laravel', description: 'Architecture, APIs & MySQL databases' },
  { label: 'Development Scope', value: 'Full Stack', description: 'End-to-end web & business solutions' },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'TIMSCDR, Mumbai',
    achievement: 'MCA CET: 89 percentile',
  },
  {
    degree: 'Bachelor of Computer Science (B.CS)',
    institution: 'Sant Dnyaneshwar College',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-softanic',
    role: 'Web Developer',
    company: 'Softanic Solution Pvt. Ltd.',
    period: 'Jan 2023 – Present',
    location: 'India',
    description: 'Specializing in full-stack web development, backend architecture, REST APIs, and custom business management software.',
    technologies: ['PHP', 'Laravel', 'React', 'JavaScript', 'MySQL', 'REST API', 'Bootstrap', 'AJAX'],
    highlights: [
      'Laravel application development & architecture',
      'REST API development & third-party integrations',
      'Relational database architecture & query optimization',
      'Responsive UI development using React & modern frameworks',
      'Custom business management systems (CRM, POS, ERP)',
      'Large dataset handling & efficient database indexing',
      'System debugging, security patching & maintenance',
    ],
    isCurrent: true,
  },
];

export const SKILLS_LIST: Skill[] = [
  { name: 'PHP', category: 'backend', description: 'Server-side application logic & OOP architecture', iconName: 'Code', featured: true },
  { name: 'Laravel', category: 'backend', description: 'MVC web application framework, Eloquent & Queues', iconName: 'Server', featured: true },
  { name: 'React', category: 'frontend', description: 'Component-driven UI development with modern hooks', iconName: 'Atom', featured: true },
  { name: 'JavaScript', category: 'frontend', description: 'Modern ES6+ language patterns & DOM manipulation', iconName: 'FileCode', featured: true },
  { name: 'MySQL', category: 'backend', description: 'Relational database design, indexing & query tuning', iconName: 'Database', featured: true },
  { name: 'MariaDB', category: 'backend', description: 'High-performance relational SQL database engine', iconName: 'Database' },
  { name: 'Python', category: 'ai_cv', description: 'Scripting, computer vision & data processing pipelines', iconName: 'Terminal' },
  { name: 'OpenCV', category: 'ai_cv', description: 'Real-time image processing & computer vision library', iconName: 'Eye' },
  { name: 'REST API', category: 'backend', description: 'Scalable RESTful web service design & authentication', iconName: 'Network', featured: true },
  { name: 'Bootstrap', category: 'frontend', description: 'Responsive UI component layout library', iconName: 'Box' },
  { name: 'Tailwind CSS', category: 'frontend', description: 'Utility-first CSS framework for custom styling', iconName: 'Sparkles', featured: true },
  { name: 'Git', category: 'tools', description: 'Version control system & repository management', iconName: 'GitBranch' },
];

export const PROJECTS_LIST: Project[] = [
  {
    id: 'duradecor-system',
    title: 'DuraDecor Management System',
    subtitle: 'Business Management System',
    category: 'Business Management System',
    description: 'A management platform designed to simplify business operations, records, workflows, and reporting.',
    longDescription: 'Engineered a comprehensive enterprise management portal to streamline day-to-day business operations. Features role-based permission controls, invoice generation, real-time revenue analytics, automated workflow updates, and dynamic record filtering.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    features: [
      'Multi-tier role-based access control (RBAC)',
      'Automated invoice generation & revenue tracking',
      'Dynamic data tables with instant filtering',
      'Custom database reporting engine',
      'Audit log tracking for internal security',
    ],
    layoutType: 'dashboard',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    mockupType: 'duradecor',
  },
  {
    id: 'apna-mess',
    title: 'ApnaMess',
    subtitle: 'Food & Mess Management',
    category: 'Food & Mess Management',
    description: 'A platform designed to simplify mess discovery, management, and user interaction.',
    longDescription: 'A mobile-first platform built with React Native and Expo Router connecting users with local mess providers. Features meal plan subscriptions, interactive daily menu updates, and offline preference caching.',
    techStack: ['React Native', 'Expo', 'Laravel', 'REST API'],
    features: [
      'Location-aware mess discovery & search',
      'Daily and weekly meal schedule views',
      'Monthly meal subscription manager',
      'Native iOS and Android UI with smooth interactions',
    ],
    layoutType: 'mobile',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    mockupType: 'apna_mess',
  },
  {
    id: 'ai-attendance',
    title: 'AI Attendance System',
    subtitle: 'AI / Computer Vision',
    category: 'AI / Computer Vision',
    description: 'An AI-powered attendance system using face recognition and camera-based detection.',
    longDescription: 'An automated biometric attendance platform ingesting live RTSP camera feeds. Utilizes deep learning face detection and ONNX Runtime embedding matching to instantly log employee attendance.',
    techStack: ['Python', 'OpenCV', 'InsightFace', 'ONNX'],
    features: [
      'Real-time face detection & bounding box extraction',
      'High-speed embedding matching via ONNX Runtime',
      'Automated attendance logging with confidence scores',
      'Camera stream processing & historical database records',
    ],
    layoutType: 'featured',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    mockupType: 'ai_attendance',
  },
  {
    id: 'restaurant-pos',
    title: 'Restaurant POS System',
    subtitle: 'POS / Business Software',
    category: 'POS / Business Software',
    description: 'An offline-friendly restaurant POS system for billing, sales, purchases, and daily operations.',
    longDescription: 'A high-throughput billing and point-of-sale platform. Supports table reservation mapping, rapid menu search, Kitchen Order Ticket (KOT) generation, and thermal receipt printer connection.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    features: [
      'Interactive visual table floor management',
      'Instant Kitchen Order Ticket (KOT) generation',
      'Browser API thermal receipt printing support',
      'Offline order caching & daily sales ledgers',
    ],
    layoutType: 'split',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    mockupType: 'restaurant_pos',
  },
  {
    id: 'admissions-system',
    title: 'Admissions Management System',
    subtitle: 'Education Management',
    category: 'Education Management',
    description: 'A platform for managing student admissions, records, workflows, and administrative operations.',
    longDescription: 'A digital admissions portal streamlining student application submission, document verification, merit list ranking, and seat allocation for educational institutions.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    features: [
      'Student application portal with document uploads',
      'Automated CET score merit calculation',
      'Administrative approval & verification pipeline',
      'Seat allocation tracking & fee reporting',
    ],
    layoutType: 'card',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
    mockupType: 'admissions',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-web',
    title: 'Web Application Development',
    shortDesc: 'Custom scalable web applications.',
    fullDesc: 'End-to-end full-stack web applications tailored to solve operational challenges. I build fast, secure, and maintainable web portals using Laravel backends and modern React interfaces.',
    iconName: 'LayoutGrid',
    technologies: ['Laravel', 'PHP', 'React', 'MySQL'],
    deliverables: ['Custom Web Portals', 'Admin Dashboards', 'Database Architecture'],
  },
  {
    id: 'srv-laravel',
    title: 'Laravel Development',
    shortDesc: 'Backend systems, APIs, authentication, dashboards, and business logic.',
    fullDesc: 'Robust Laravel backend solutions focusing on clean OOP principles, Eloquent ORM relationships, secure role-based permissions, and high-performance server processing.',
    iconName: 'Server',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Eloquent'],
    deliverables: ['Backend Engines', 'Role Permissions', 'Business Logic Modules'],
  },
  {
    id: 'srv-react',
    title: 'React Development',
    shortDesc: 'Modern responsive interfaces and frontend applications.',
    fullDesc: 'Fluid, high-performance single-page web frontends built with React, modern state management, responsive Tailwind layouts, and interactive micro-animations.',
    iconName: 'Atom',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    deliverables: ['Responsive Frontends', 'Interactive Dashboards', 'SPA Bridges'],
  },
  {
    id: 'srv-api',
    title: 'API Development',
    shortDesc: 'REST APIs and third-party API integrations.',
    fullDesc: 'Scalable RESTful web service endpoints designed for clean data exchange between web clients, mobile applications, and external third-party software.',
    iconName: 'Network',
    technologies: ['REST API', 'JSON', 'JWT Auth', 'OAuth'],
    deliverables: ['REST API Services', 'Third-Party Webhooks', 'Mobile API Clients'],
  },
  {
    id: 'srv-business',
    title: 'Business Management Systems',
    shortDesc: 'Custom CRM, POS, admission, inventory, and workflow systems.',
    fullDesc: 'Purpose-built enterprise software designed around real business workflows to eliminate manual paper processing and track daily business health.',
    iconName: 'Building2',
    technologies: ['Laravel', 'MySQL', 'JavaScript', 'Bootstrap'],
    deliverables: ['Restaurant POS', 'Admission Portals', 'Inventory Trackers'],
  },
  {
    id: 'srv-db',
    title: 'Database Development',
    shortDesc: 'MySQL/MariaDB database design and optimization.',
    fullDesc: 'Relational database schema modeling, index optimization, query tuning, and migration design ensuring rapid query response times under high data loads.',
    iconName: 'Database',
    technologies: ['MySQL', 'MariaDB', 'SQL Optimization', 'Indexing'],
    deliverables: ['ERD Schemas', 'Query Tuning', 'Relational Migrations'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Understand the business and requirements.',
    details: 'Analyzing system requirements, user expectations, operational constraints, and technical scope.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Design the architecture and user experience.',
    details: 'Drafting database ER diagrams, API contracts, UI wireframes, and module relationship maps.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Develop, integrate, test, and optimize.',
    details: 'Writing clean PHP/Laravel backend logic, database migrations, and responsive React/UI components.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Deploy and continuously improve.',
    details: 'Setting up production web servers, database optimization, CI/CD scripts, and ongoing system health checks.',
  },
];

export const WHY_WORK_POINTS = [
  {
    title: 'Business Focused',
    desc: 'Solutions designed around real business workflows to make operations faster and simpler.',
  },
  {
    title: 'Clean Development',
    desc: 'Maintainable, structured code written to framework standards and OOP best practices.',
  },
  {
    title: 'Practical Solutions',
    desc: 'Technology chosen based on actual business requirements, ensuring cost-efficiency and performance.',
  },
];

export const TECH_CONSTELLATION = [
  { id: 'php', name: 'PHP', category: 'Backend', angle: 0 },
  { id: 'laravel', name: 'Laravel', category: 'Backend', angle: 30 },
  { id: 'react', name: 'React', category: 'Frontend', angle: 60 },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', angle: 90 },
  { id: 'mysql', name: 'MySQL', category: 'Database', angle: 120 },
  { id: 'mariadb', name: 'MariaDB', category: 'Database', angle: 150 },
  { id: 'restapi', name: 'REST API', category: 'Backend', angle: 180 },
  { id: 'python', name: 'Python', category: 'AI / CV', angle: 210 },
  { id: 'opencv', name: 'OpenCV', category: 'AI / CV', angle: 240 },
  { id: 'reactnative', name: 'React Native', category: 'Mobile', angle: 270 },
  { id: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend', angle: 300 },
  { id: 'git', name: 'Git', category: 'Tools', angle: 330 },
];
