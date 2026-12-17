import 'dotenv/config';

import { ContentFormat, ProjectStatus, RoleName } from '@prisma/client';

import { ROLE_LABELS, ROLE_PERMISSIONS } from '../src/constants/permissions.js';
import { prisma } from '../src/lib/prisma.js';
import { DEFAULT_SITE_EMAIL_TEMPLATES } from '../src/services/email/email-templates.defaults.js';
import { hashPassword } from '../src/utils/password.js';
import {
  ABOUT_INTRO_BODY,
  AI_KNOWLEDGE_ENTRIES,
  SITE_PROFILE_DESCRIPTION,
} from './data/ai-knowledge-base.js';

async function seedRoles(): Promise<void> {
  for (const name of Object.values(RoleName)) {
    await prisma.role.upsert({
      where: { name },
      create: {
        name,
        label: ROLE_LABELS[name],
        description: `${ROLE_LABELS[name]} role`,
        permissions: ROLE_PERMISSIONS[name],
      },
      update: {
        label: ROLE_LABELS[name],
        permissions: ROLE_PERMISSIONS[name],
      },
    });
  }

  console.log('Roles seeded: ADMIN, EDITOR, USER');
}

async function seedAdminUser(): Promise<void> {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log('Skipping admin user seed (ADMIN_EMAIL / ADMIN_PASSWORD not set)');
    return;
  }

  const adminRole = await prisma.role.findUnique({ where: { name: RoleName.ADMIN } });

  if (!adminRole) {
    throw new Error('Admin role not found');
  }

  const hashedPassword = await hashPassword(password);

  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    create: {
      name: 'Ishan Ahmad Siddiqui',
      email: email.toLowerCase(),
      password: hashedPassword,
      roleId: adminRole.id,
      isActive: true,
    },
    update: {
      name: 'Ishan Ahmad Siddiqui',
      password: hashedPassword,
      roleId: adminRole.id,
      isActive: true,
    },
  });

  console.log(`Admin user seeded: ${email}`);
}

async function seedSiteSettings(): Promise<void> {
  const emailTemplates = DEFAULT_SITE_EMAIL_TEMPLATES;
  const socialLinks = {
    github: 'https://github.com/iasiddiqui',
    linkedin: 'https://linkedin.com/in/ishan-ahmad-siddiqui',
  };

  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    create: {
      id: 'default',
      siteName: 'Ishan Ahmad Siddiqui',
      siteDescription: SITE_PROFILE_DESCRIPTION,
      contactEmail: 'ishansiddiqui011@gmail.com',
      socialLinks,
      emailTemplates,
      maintenanceMode: false,
    },
    update: {
      siteName: 'Ishan Ahmad Siddiqui',
      siteDescription: SITE_PROFILE_DESCRIPTION,
      contactEmail: 'ishansiddiqui011@gmail.com',
      socialLinks,
      emailTemplates,
    },
  });

  console.log('Site settings seeded (including social links & email templates)');
}

const ABOUT_SECTIONS = [
  {
    id: 'about-intro',
    title: 'About Me',
    category: 'about',
    content: JSON.stringify({
      format: 'text',
      body: ABOUT_INTRO_BODY,
    }),
  },
  {
    id: 'about-experience',
    title: 'Experience',
    category: 'about',
    content: JSON.stringify({
      format: 'timeline',
      entries: [
        {
          role: 'Software Developer',
          organization: 'V Care Technologies',
          period: 'Oct 2025 – Present · Hyderabad, Telangana',
          content: `Built a centralized Inventory Hub integrating Walmart, Shopify, Overstock, and Sears APIs (REST, XML, GraphQL) to synchronize catalog, pricing, and stock across 60,000+ products.
Developed a Python/FastAPI microservice for GIGA B2B integration, mapping supplier SKUs to master SKUs and automating catalog whitelisting with Playwright and scheduled jobs, reducing manual matching time by 80%+.
Integrated Groq AI into an internal reporting system to extract and summarize PDF, Word, Excel, PowerPoint, and Outlook MSG files, processing 100+ documents monthly with model fallback and rate-limit retry handling.
Built logistics automation using Estes, XPO, and FedEx APIs for rate quotes, BOL generation, pickup scheduling, and tracking, supporting 500+ orders/month.
Implemented JWT authentication, RBAC, rate limiting, CORS, and error-handling middleware. Delivered an 80+ page Next.js frontend with virtualized tables, role-based dashboards, and Gmail API notifications.`,
        },
        {
          role: 'Web Developer',
          organization: 'MAXVOLT SOLAR PVT LTD',
          period: 'Dec 2024 – Sep 2025 · Nagpur, Maharashtra',
          content: `Developed responsive, cross-device web interfaces using HTML, CSS, JavaScript, React.js, and reusable components.
Improved website performance, resolved frontend issues, and maintained website content and platform functionality.`,
        },
        {
          role: 'Full Stack Developer Intern',
          organization: 'APPIT Software Solutions',
          period: 'Aug 2024 – Dec 2024 · Hyderabad, Telangana',
          content: `Developed full-stack features and REST API endpoints for the Workisy hiring platform.
Independently built and deployed the Climate Summit 2025 event website using React.js and Vite as primary frontend contributor.`,
        },
      ],
    }),
  },
  {
    id: 'about-education',
    title: 'Education',
    category: 'about',
    content: JSON.stringify({
      format: 'timeline',
      entries: [
        {
          role: 'B.Tech in Computer Science (Lateral Entry)',
          organization: 'Maulana Azad National Urdu University, Hyderabad',
          period: '2021 – 2024',
          content: `Focused on software engineering, data structures, databases, and full-stack web architecture.`,
        },
        {
          role: 'Diploma in Computer Science & Engineering',
          organization: 'MANUU Polytechnic, Bangalore',
          period: '2018 – 2021',
          content: `Certifications: Software Development Fellowship – NextLeap; Data Structures & Algorithms.`,
        },
      ],
    }),
  },
] as const;

async function seedAboutContent(): Promise<void> {
  for (const section of ABOUT_SECTIONS) {
    await prisma.knowledgeBase.upsert({
      where: { id: section.id },
      create: {
        id: section.id,
        title: section.title,
        content: section.content,
        category: section.category,
        active: true,
      },
      update: {
        title: section.title,
        content: section.content,
        category: section.category,
        active: true,
      },
    });
  }

  console.log('About sections seeded (About Me, Experience, Education)');
}

async function seedAiKnowledgeBase(): Promise<void> {
  for (const entry of AI_KNOWLEDGE_ENTRIES) {
    await prisma.knowledgeBase.upsert({
      where: { id: entry.id },
      create: {
        id: entry.id,
        title: entry.title,
        content: entry.content,
        category: entry.category,
        active: true,
      },
      update: {
        title: entry.title,
        content: entry.content,
        category: entry.category,
        active: true,
      },
    });
  }

  console.log('AI knowledge base seeded (profile, skills, services, experience, projects, FAQ)');
}

async function cleanupLegacyTestRecords(): Promise<void> {
  await prisma.project.deleteMany({
    where: {
      slug: {
        in: [
          'test',
          'demo-test',
          'inventory-hub-platform',
          'giga-b2b-logistics-automation',
        ],
      },
    },
  });

  await prisma.blogPost.deleteMany({
    where: {
      slug: { in: ['wokrflow', 'project-guide', 'ishaaaaaaaaaaaannnnnn', 'first-blog', 'test'] },
    },
  });

  await prisma.testimonial.deleteMany({
    where: {
      OR: [
        { content: { contains: 'This is test', mode: 'insensitive' } },
        { clientName: 'ishan', company: 'test' },
      ],
    },
  });

  console.log('Cleaned up legacy demo/test records');
}

async function seedProjects(): Promise<void> {
  const category = await prisma.projectCategory.upsert({
    where: { slug: 'full-stack-engineering' },
    create: {
      name: 'Full-Stack & AI',
      slug: 'full-stack-engineering',
      description: 'Full-stack web applications, AI pipelines, and backend systems.',
    },
    update: {},
  });

  const projects = [
    {
      title: 'AI Career Coach',
      slug: 'ai-career-coach',
      shortDescription:
        'Full-stack AI career platform for resume building, tailored cover letters, role-specific quizzes, and mock interview tracking.',
      description:
        'Built with Next.js, Neon PostgreSQL, Prisma ORM, Google Gemini API, Clerk authentication, Recharts analytics, and Inngest background jobs.',
      techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Gemini API', 'Clerk', 'Inngest'],
      architecture:
        'Next.js App Router frontend + server actions backed by Prisma & PostgreSQL, Clerk auth, Gemini prompt pipelines, and Inngest scheduled insight refreshes.',
      githubUrl: 'https://github.com/iasiddiqui/AI-Career-Coach',
      liveUrl: 'https://ai-career-coach-brown-seven.vercel.app',
      featured: true,
    },
    {
      title: 'Real-Time Interview Assistant Backend',
      slug: 'real-time-interview-assistant',
      shortDescription:
        'Express + WebSocket backend handling live audio streaming, Deepgram speech-to-text, question detection, and Groq LLM answers.',
      description:
        'TypeScript Express + WebSocket server streaming live audio to Deepgram STT with automatic question detection, Groq answers, and optional PostgreSQL persistence.',
      techStack: ['TypeScript', 'Express', 'WebSockets', 'Deepgram', 'Groq API', 'PostgreSQL'],
      architecture:
        'Low-latency WebSocket audio ingestion -> Deepgram STT stream -> question segmentation -> Groq LLM response pipeline.',
      githubUrl: 'https://github.com/iasiddiqui/Real_Time_Interview_Assistant_Backend',
      liveUrl: null,
      featured: true,
    },
    {
      title: 'CRM System — Full-Stack Application',
      slug: 'crm-system-fullstack',
      shortDescription:
        'Complete Customer Relationship Management application with Node.js/Express + Prisma REST API, Jest tests, and React frontend.',
      description:
        'Full-stack CRM system featuring customer/lead pipelines, Prisma schema migrations, Jest API tests, and a React frontend.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'Prisma', 'Jest'],
      architecture:
        'Decoupled React SPA + Express REST API backed by Prisma ORM with automated Jest integration tests.',
      githubUrl: 'https://github.com/iasiddiqui/CRM-System---Full-Stack-Application',
      liveUrl: null,
      featured: true,
    },
    {
      title: 'Gmail Email Classifier',
      slug: 'gmail-email-classifier',
      shortDescription:
        'Full-stack classifier authenticating via Google OAuth2, fetching Gmail threads, and categorizing emails using OpenAI GPT.',
      description:
        'Authenticates users via Passport Google OAuth 2.0, fetches Gmail messages via Google APIs, and classifies inbox threads using OpenAI GPT.',
      techStack: ['Node.js', 'Express.js', 'Google OAuth2', 'Gmail API', 'OpenAI'],
      architecture:
        'Express + Passport Google OAuth 2.0 session flow -> Gmail API thread retrieval -> OpenAI classification.',
      githubUrl: 'https://github.com/iasiddiqui/email-classifier',
      liveUrl: 'https://email-classifier-woad.vercel.app',
      featured: false,
    },
    {
      title: 'Voice Note to Text + AI Summarizer',
      slug: 'voice-note-to-text',
      shortDescription:
        'MERN web app to record voice notes, transcribe speech with OpenAI/Gemini, edit transcripts, and generate AI summaries.',
      description:
        'MERN stack voice-note workspace with audio transcription, editable transcripts, and smart summary regeneration state tracking.',
      techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Gemini / OpenAI'],
      architecture:
        'React (Vite) audio capture client -> Express REST API -> OpenAI/Gemini transcription & summarization -> MongoDB storage.',
      githubUrl: 'https://github.com/iasiddiqui/voice_note_to_text',
      liveUrl: 'https://voice-note-to-text.vercel.app',
      featured: false,
    },
    {
      title: 'Room Finder Platform',
      slug: 'room-finder-platform',
      shortDescription:
        'Room rental discovery platform built to search, filter, and manage rental property listings with responsive UX.',
      description:
        'Full-stack room rental search and listing management web application deployed on Vercel.',
      techStack: ['JavaScript', 'React.js', 'Node.js', 'REST APIs'],
      architecture: 'React frontend with search/filter state connected to RESTful property listing APIs.',
      githubUrl: 'https://github.com/iasiddiqui/Room_Finder',
      liveUrl: 'https://room-finder-9bfv.vercel.app/',
      featured: false,
    },
    {
      title: 'Blog CMS with Admin Panel',
      slug: 'blog-cms-admin-panel',
      shortDescription:
        'Full-stack Content Management System supporting authenticated publishing, post CRUD, and an administrative dashboard.',
      description:
        'Authenticated creator workflow for drafting, editing, and publishing articles with a full admin dashboard.',
      techStack: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
      architecture: 'React admin dashboard + Express REST API + MongoDB.',
      githubUrl: 'https://github.com/iasiddiqui/Blog-cms',
      liveUrl: 'https://blog-cms-frontend-9w95.onrender.com/',
      featured: false,
    },
    {
      title: 'Library Management System',
      slug: 'library-management-system',
      shortDescription:
        'Online library system built with Express.js and MongoDB for student registration, book inventory, issue tracking, and feedback.',
      description:
        'Role-separated student and administrative book issuance workflows with Express.js and MongoDB.',
      techStack: ['JavaScript', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
      architecture: 'Express.js backend + MongoDB collections + responsive client interface.',
      githubUrl: 'https://github.com/iasiddiqui/library-mangement-system',
      liveUrl: 'https://library-mangement-system-kappa.vercel.app',
      featured: false,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      create: {
        ...project,
        status: ProjectStatus.PUBLISHED,
        categoryId: category.id,
      },
      update: {
        ...project,
        status: ProjectStatus.PUBLISHED,
        categoryId: category.id,
      },
    });
  }

  console.log(`Projects seeded (${projects.length} production & GitHub builds)`);
}

async function seedBlogPosts(): Promise<void> {
  const adminUser = await prisma.user.findFirst({
    where: { role: { name: RoleName.ADMIN } },
    select: { id: true },
  });

  const backendCat = await prisma.blogCategory.upsert({
    where: { slug: 'backend-integrations' },
    create: {
      name: 'Backend & Integrations',
      slug: 'backend-integrations',
      description: 'REST, GraphQL, XML pipelines, and distributed systems engineering.',
    },
    update: {},
  });

  const aiAutomationCat = await prisma.blogCategory.upsert({
    where: { slug: 'automation-and-ai' },
    create: {
      name: 'Automation & AI',
      slug: 'automation-and-ai',
      description: 'FastAPI microservices, Playwright automation, and Groq/Gemini workflows.',
    },
    update: {},
  });

  const fullStackCat = await prisma.blogCategory.upsert({
    where: { slug: 'fullstack-architecture' },
    create: {
      name: 'Full-Stack Architecture',
      slug: 'fullstack-architecture',
      description: 'Next.js, PostgreSQL, Prisma, and role-based enterprise UI.',
    },
    update: {},
  });

  const posts = [
    {
      title: 'Synchronizing 60,000+ SKUs Across Walmart, Shopify, Overstock & Sears APIs',
      slug: 'syncing-60k-skus-multi-marketplace-apis',
      excerpt:
        'How I designed a centralized Inventory Hub handling REST, XML, and GraphQL marketplace connectors without stock drift or rate-limit bottlenecks.',
      categoryId: backendCat.id,
      readingTimeMinutes: 6,
      publishedAt: new Date('2026-11-18T10:00:00Z'),
      seoTitle: 'Synchronizing 60,000+ SKUs Across Multi-Marketplace APIs',
      seoDescription:
        'Architectural patterns for multi-marketplace inventory sync across Walmart, Shopify, Overstock, and Sears using Node.js and PostgreSQL.',
      content: `## Why multi-marketplace inventory sync breaks at scale

When a catalog grows past 60,000 SKUs across **Walmart**, **Shopify**, **Overstock**, and **Sears**, naive polling loops quickly hit API rate limits, schema mismatches, and race conditions between price updates and stock decrements.

### 1. Normalizing REST, XML, and GraphQL behind one contract
Each channel speaks a different dialect:
- **Shopify** relies heavily on GraphQL bulk operations and webhook deltas.
- **Walmart & Overstock** expose REST and XML feed pipelines with strict batching windows.
- **Sears** requires careful payload validation before catalog updates are accepted.

Instead of leaking marketplace quirks into the UI or business logic, every connector normalizes inbound and outbound payloads into one canonical SKU state in PostgreSQL.

### 2. Idempotent sync & conflict resolution
Every stock or price delta carries a deterministic hash and timestamp so retries never double-decrement inventory. Virtualized Next.js tables allow operations teams to audit anomalies across tens of thousands of rows without browser lag.`,
    },
    {
      title: 'Cutting Manual SKU Matching by 80%+ with Python, FastAPI & Playwright',
      slug: 'fastapi-playwright-sku-automation',
      excerpt:
        'Building an isolated Python/FastAPI microservice for GIGA B2B catalog mapping, automated whitelisting, and scheduled verification.',
      categoryId: aiAutomationCat.id,
      readingTimeMinutes: 5,
      publishedAt: new Date('2026-10-24T09:30:00Z'),
      seoTitle: 'Automating B2B SKU Mapping with FastAPI and Playwright',
      seoDescription:
        'How a Python/FastAPI microservice and Playwright jobs reduced manual B2B catalog matching time by over 80%.',
      content: `## Replacing brittle manual catalog spreadsheets

Supplier onboarding often stalls when vendor SKUs do not map cleanly to internal master SKUs and portal whitelisting has to be clicked through manually.

### Architecture of the GIGA B2B microservice
1. **FastAPI ingestion layer:** Validates supplier feeds with Pydantic and runs deterministic + fuzzy SKU matching against master catalog attributes.
2. **Playwright automation workers:** Executes headless whitelisting flows on supplier portals on a reliable schedule, capturing structured confirmation states.
3. **Observability & retry queues:** Failed runs surface actionable diagnostics in the admin dashboard rather than failing silently.

### Measured outcome
Automating mapping and whitelisting reduced manual catalog matching time by **80%+** and kept downstream freight and marketplace listings consistent.`,
    },
    {
      title: 'Resilient Groq AI Document Extraction with Model Fallback & Retry Handling',
      slug: 'groq-ai-document-extraction-fallback',
      excerpt:
        'Processing 100+ monthly PDF, Word, Excel, PowerPoint, and Outlook MSG files reliably using structured extraction and automatic model fallback.',
      categoryId: fullStackCat.id,
      readingTimeMinutes: 5,
      publishedAt: new Date('2026-09-14T11:15:00Z'),
      seoTitle: 'Resilient Groq AI Document Extraction in Production',
      seoDescription:
        'Handling multi-format enterprise document parsing with Groq API fallback chains and exponential backoff.',
      content: `## Enterprise reporting doesn't arrive as clean JSON

Operational teams exchange updates inside **PDF**, **Word (.docx)**, **Excel**, **PowerPoint**, and **Outlook (.msg)** attachments. Turning 100+ monthly documents into structured summaries requires deterministic parsing before any LLM call happens.

### Pipeline design
- **Format-specific extractors:** Convert binary office documents and MSG email containers into clean, chunked text with source metadata preserved.
- **Model fallback & backoff:** When a primary Groq model hits a transient 429 rate limit or latency spike, the wrapper automatically backs off with jitter and falls back to a secondary model without dropping the job.
- **Schema-validated outputs:** Every summary is validated before saving to PostgreSQL so downstream dashboards never render malformed records.`,
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      create: {
        ...post,
        contentFormat: ContentFormat.MARKDOWN,
        published: true,
        authorId: adminUser?.id ?? null,
      },
      update: {
        ...post,
        contentFormat: ContentFormat.MARKDOWN,
        published: true,
        authorId: adminUser?.id ?? null,
      },
    });
  }

  console.log(`Blog posts seeded (${posts.length} engineering articles)`);
}

async function seedSampleTestimonials(): Promise<void> {
  const sampleTestimonials = [
    {
      id: 'testimonial-sample-rohan',
      clientName: 'Rohan Kulkarni',
      designation: 'Engineering Lead',
      company: 'Commerce Operations Platform',
      rating: 5,
      content:
        'Ishan architected our multi-marketplace inventory sync across Walmart, Shopify, and Overstock with remarkable reliability. Handling 60,000+ SKUs without stock drift saved our operations team hours every single day.',
    },
    {
      id: 'testimonial-sample-meera',
      clientName: 'Meera Nair',
      designation: 'Product Manager',
      company: 'Logistics & Supply Chain Tech',
      rating: 5,
      content:
        'From the Python/FastAPI SKU microservice to automated FedEx, XPO, and Estes rate quoting, Ishan consistently turned messy third-party APIs into fast, dependable production workflows.',
    },
    {
      id: 'testimonial-sample-arjun',
      clientName: 'Arjun Deshmukh',
      designation: 'Founder',
      company: 'Solar & CleanTech Digital',
      rating: 5,
      content:
        'Sharp frontend instincts paired with strong backend ownership. Ishan rebuilt our responsive React interfaces, tightened Core Web Vitals, and shipped clean components ahead of schedule.',
    },
  ];

  for (const item of sampleTestimonials) {
    await prisma.testimonial.upsert({
      where: { id: item.id },
      create: {
        ...item,
        featured: true,
      },
      update: {
        clientName: item.clientName,
        designation: item.designation,
        company: item.company,
        rating: item.rating,
        content: item.content,
        featured: true,
      },
    });
  }

  console.log(`Testimonials seeded (${sampleTestimonials.length} sample reviews)`);
}

async function main(): Promise<void> {
  await seedRoles();
  await seedAdminUser();
  await seedSiteSettings();
  await seedAboutContent();
  await seedAiKnowledgeBase();
  await cleanupLegacyTestRecords();
  await seedProjects();
  await seedBlogPosts();
  await seedSampleTestimonials();
}

main()
  .catch((error: unknown) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
