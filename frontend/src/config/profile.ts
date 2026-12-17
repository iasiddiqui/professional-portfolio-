export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  stack: string[];
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
  category: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface FeaturedResumeProject {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  highlights: string[];
  techStack: string[];
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Ishan Ahmad Siddiqui',
  shortName: 'Ishan Siddiqui',
  role: 'Software Developer',
  headline: 'Engineering scalable web platforms, APIs, and AI automation',
  summary:
    'Software Developer with 2+ years of experience building production web applications, REST APIs, third-party integrations, and automation tools. Strong in React, Next.js, Node.js, Python/FastAPI, and PostgreSQL, with a focus on reliable backend systems, clean architecture, and data consistency.',
  location: 'Hyderabad, Telangana',
  country: 'India',
  phone: '+91 7254030390',
  email: 'ishansiddiqui011@gmail.com',
  githubUrl: 'https://github.com/iasiddiqui',
  linkedinUrl: 'https://linkedin.com/in/ishan-ahmad-siddiqui',
  availability: 'Available for full-time & contract engineering',
  experienceYears: '2+ Years',
  impactMetrics: [
    {
      value: '2+ yrs',
      label: 'Production experience',
      detail: 'Full-stack React, Next.js, Node.js & FastAPI systems',
    },
    {
      value: '60,000+',
      label: 'Synced catalog SKUs',
      detail: 'Walmart, Shopify, Overstock & Sears multi-API hub',
    },
    {
      value: '80%+',
      label: 'Time saved',
      detail: 'Automated SKU mapping & Playwright catalog workflows',
    },
    {
      value: '500+/mo',
      label: 'Automated shipments',
      detail: 'Estes, XPO & FedEx rate quotes, BOLs & tracking',
    },
  ] satisfies ImpactMetric[],
  skillGroups: [
    {
      category: 'Languages',
      items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend',
      items: ['React.js', 'Next.js', 'Redux', 'Zustand', 'Tailwind CSS', 'Material UI'],
    },
    {
      category: 'Backend & APIs',
      items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'GraphQL', 'JWT', 'RBAC', 'Microservices'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'MongoDB', 'Prisma ORM'],
    },
    {
      category: 'Tools & Cloud',
      items: ['Git', 'GitHub', 'Postman', 'AWS S3', 'Playwright', 'Gmail API', 'Vercel'],
    },
    {
      category: 'AI Integration',
      items: ['Groq API', 'Google Gemini API'],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      id: 'v-care-technologies',
      role: 'Software Developer',
      company: 'V Care Technologies',
      location: 'Hyderabad, Telangana',
      period: 'Oct 2025 – Present',
      current: true,
      stack: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'GraphQL', 'Playwright', 'Groq AI', 'Gmail API'],
      highlights: [
        'Built a centralized Inventory Hub integrating Walmart, Shopify, Overstock, and Sears APIs (REST, XML, GraphQL) to synchronize catalog, pricing, and stock across 60,000+ products.',
        'Developed a Python/FastAPI microservice for GIGA B2B integration, mapping supplier SKUs to master SKUs and automating catalog whitelisting with Playwright and scheduled jobs, reducing manual matching time by 80%+.',
        'Integrated Groq AI into an internal reporting system to extract and summarize PDF, Word, Excel, PowerPoint, and Outlook MSG files, processing 100+ documents monthly with model fallback and rate-limit retry handling.',
        'Built logistics automation using Estes, XPO, and FedEx APIs for rate quotes, BOL generation, pickup scheduling, and tracking, supporting 500+ orders/month.',
        'Implemented JWT authentication, RBAC, rate limiting, CORS, and error-handling middleware. Delivered an 80+ page Next.js frontend with virtualized tables, role-based dashboards, and Gmail API notifications.',
      ],
    },
    {
      id: 'maxvolt-solar',
      role: 'Web Developer',
      company: 'MAXVOLT SOLAR PVT LTD',
      location: 'Nagpur, Maharashtra',
      period: 'Dec 2024 – Sep 2025',
      stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
      highlights: [
        'Developed responsive, cross-device web interfaces using HTML, CSS, JavaScript, React.js, and reusable components.',
        'Improved website performance, resolved frontend issues, and maintained website content and platform functionality.',
      ],
    },
    {
      id: 'appit-software',
      role: 'Full Stack Developer Intern',
      company: 'APPIT Software Solutions',
      location: 'Hyderabad, Telangana',
      period: 'Aug 2024 – Dec 2024',
      stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'REST APIs'],
      highlights: [
        'Developed full-stack features and REST API endpoints for the Workisy hiring platform.',
        'Independently built and deployed the Climate Summit 2025 event website using React.js and Vite as primary frontend contributor.',
      ],
    },
  ] satisfies ExperienceItem[],
  featuredCaseStudies: [
    {
      title: 'AI Career Coach',
      slug: 'ai-career-coach',
      category: 'Full-Stack AI Platform',
      shortDescription:
        'AI career platform for resume building, tailored cover letters, role-specific quizzes, and mock interview tracking.',
      highlights: [
        'Built with Next.js, PostgreSQL, Prisma, and Google Gemini API for job-description-driven content generation.',
        'Implemented Clerk authentication, Recharts interview score analytics, and scheduled insight refresh jobs with Inngest.',
      ],
      techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Gemini API', 'Clerk', 'Inngest'],
      metrics: 'Live on Vercel',
      githubUrl: 'https://github.com/iasiddiqui/AI-Career-Coach',
      liveUrl: 'https://ai-career-coach-brown-seven.vercel.app',
    },
    {
      title: 'Real-Time Interview Assistant Backend',
      slug: 'real-time-interview-assistant',
      category: 'Real-Time AI Backend',
      shortDescription:
        'Express + WebSocket backend handling live audio streaming, Deepgram speech-to-text, question detection, and Groq LLM answers.',
      highlights: [
        'Streams audio over WebSockets to Deepgram STT with low-latency question detection.',
        'Generates contextual responses via Groq API with PostgreSQL persistence for accounts and saved chats.',
      ],
      techStack: ['TypeScript', 'Express', 'WebSockets', 'Deepgram', 'Groq API', 'PostgreSQL'],
      githubUrl: 'https://github.com/iasiddiqui/Real_Time_Interview_Assistant_Backend',
    },
    {
      title: 'CRM System — Full-Stack Application',
      slug: 'crm-system-fullstack',
      category: 'Full-Stack Web App',
      shortDescription:
        'Complete Customer Relationship Management application with a Node.js/Express + Prisma REST API, Jest test suite, and React frontend.',
      highlights: [
        'Structured relational schema and migrations with Prisma ORM and PostgreSQL.',
        'Includes automated backend API integration tests using Jest.',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'Prisma', 'Jest'],
      githubUrl: 'https://github.com/iasiddiqui/CRM-System---Full-Stack-Application',
    },
  ] satisfies FeaturedResumeProject[],
  githubProjects: [
    {
      title: 'AI Career Coach',
      slug: 'ai-career-coach-repo',
      category: 'AI & Full-Stack',
      shortDescription:
        'Full-stack AI career platform for resume building, tailored cover letters, role quizzes, and interview tracking powered by Gemini & Inngest.',
      highlights: [
        'Built with Next.js, Neon PostgreSQL, Prisma ORM, Clerk Auth, Tailwind CSS, and Shadcn UI.',
        'Scheduled insight refresh jobs with Inngest and score visualization using Recharts.',
      ],
      techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Gemini API', 'Inngest'],
      githubUrl: 'https://github.com/iasiddiqui/AI-Career-Coach',
      liveUrl: 'https://ai-career-coach-brown-seven.vercel.app',
    },
    {
      title: 'Real-Time Interview Assistant Backend',
      slug: 'real-time-interview-assistant',
      category: 'Real-Time AI Backend',
      shortDescription:
        'Express + WebSocket backend handling live audio streaming, Deepgram speech-to-text, question detection, and Groq LLM answers.',
      highlights: [
        'Streams audio over WebSockets to Deepgram STT with low-latency question detection.',
        'Generates contextual responses via Groq API with PostgreSQL persistence for accounts and saved chats.',
      ],
      techStack: ['TypeScript', 'Express', 'WebSockets', 'Deepgram', 'Groq API', 'PostgreSQL'],
      githubUrl: 'https://github.com/iasiddiqui/Real_Time_Interview_Assistant_Backend',
    },
    {
      title: 'CRM System — Full-Stack Application',
      slug: 'crm-system-fullstack',
      category: 'Enterprise Web App',
      shortDescription:
        'Complete Customer Relationship Management application with a Node.js/Express + Prisma REST API, Jest test suite, and React frontend.',
      highlights: [
        'Structured relational schema and migrations with Prisma ORM and PostgreSQL.',
        'Includes automated backend API integration tests using Jest.',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'Prisma', 'Jest'],
      githubUrl: 'https://github.com/iasiddiqui/CRM-System---Full-Stack-Application',
    },
    {
      title: 'Gmail Email Classifier',
      slug: 'gmail-email-classifier',
      category: 'AI & OAuth Integration',
      shortDescription:
        'Full-stack classifier authenticating via Google OAuth2, fetching Gmail threads, and categorizing emails using OpenAI GPT.',
      highlights: [
        'Implements Passport Google OAuth 2.0 flow to securely read user inbox messages.',
        'Runs structured classification prompts via OpenAI API with live Vercel deployment.',
      ],
      techStack: ['Node.js', 'Express.js', 'Google OAuth2', 'Gmail API', 'OpenAI'],
      githubUrl: 'https://github.com/iasiddiqui/email-classifier',
      liveUrl: 'https://email-classifier-woad.vercel.app',
    },
    {
      title: 'Voice Note to Text + AI Summarizer',
      slug: 'voice-note-to-text',
      category: 'MERN + GenAI',
      shortDescription:
        'MERN web app to record voice notes, transcribe speech with OpenAI/Gemini, edit transcripts, and generate AI summaries.',
      highlights: [
        'Smart summary state invalidation that unlocks regeneration only when transcript text changes.',
        'Built with React (Vite), Axios, Express.js, and MongoDB.',
      ],
      techStack: ['React', 'Vite', 'Node.js', 'MongoDB', 'Gemini / OpenAI'],
      githubUrl: 'https://github.com/iasiddiqui/voice_note_to_text',
      liveUrl: 'https://voice-note-to-text.vercel.app',
    },
    {
      title: 'Room Finder Platform',
      slug: 'room-finder-platform',
      category: 'Full-Stack Web App',
      shortDescription:
        'Room rental discovery platform built to search, filter, and manage rental property listings with responsive UX.',
      highlights: [
        'End-to-end listing search, filtering, and property management flows.',
        'Deployed live on Vercel.',
      ],
      techStack: ['JavaScript', 'React.js', 'Node.js', 'REST APIs'],
      githubUrl: 'https://github.com/iasiddiqui/Room_Finder',
      liveUrl: 'https://room-finder-9bfv.vercel.app/',
    },
    {
      title: 'Blog CMS with Admin Panel',
      slug: 'blog-cms-admin-panel',
      category: 'Content Management',
      shortDescription:
        'Full-stack Content Management System supporting authenticated publishing, post CRUD, and an administrative dashboard.',
      highlights: [
        'Authenticated creator workflow for drafting, editing, and publishing articles.',
      ],
      techStack: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/iasiddiqui/Blog-cms',
      liveUrl: 'https://blog-cms-frontend-9w95.onrender.com/',
    },
    {
      title: 'Library Management System',
      slug: 'library-management-system',
      category: 'Full-Stack System',
      shortDescription:
        'Online library system built with Express.js and MongoDB for student registration, book inventory, issue tracking, and feedback.',
      highlights: [
        'Role-separated student and administrative book issuance workflows.',
      ],
      techStack: ['JavaScript', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
      githubUrl: 'https://github.com/iasiddiqui/library-mangement-system',
      liveUrl: 'https://library-mangement-system-kappa.vercel.app',
    },
  ] satisfies FeaturedResumeProject[],
  education: [
    {
      degree: 'B.Tech in Computer Science (Lateral Entry)',
      institution: 'Maulana Azad National Urdu University, Hyderabad',
      period: '2021 – 2024',
    },
    {
      degree: 'Diploma in Computer Science & Engineering',
      institution: 'MANUU Polytechnic, Bangalore',
      period: '2018 – 2021',
    },
  ] satisfies EducationItem[],
  certificationList: [
    {
      title: 'Software Development Fellowship',
      issuer: 'NextLeap',
      period: '2024',
      category: 'Full-Stack Engineering',
      summary:
        'Intensive fellowship covering production React, Node.js, REST API architecture, databases, and system design.',
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'NextLeap / DSA Track',
      period: '2024',
      category: 'Computer Science Foundations',
      summary:
        'Problem solving across arrays, trees, graphs, recursion, dynamic programming, and algorithmic complexity.',
    },
  ] satisfies CertificationItem[],
  certifications: [
    'Data Structures & Algorithms',
    'Software Development Fellowship – NextLeap',
  ],
} as const;
