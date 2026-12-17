export const AI_KNOWLEDGE_ENTRIES = [
  {
    id: 'kb-profile',
    title: 'Profile',
    category: 'profile',
    content: `Name: Ishan Ahmad Siddiqui
Title: Software Developer
Experience: 2+ years of production experience
Location: Hyderabad, Telangana, India
Email: ishansiddiqui011@gmail.com
Phone: +91 7254030390
GitHub: https://github.com/iasiddiqui

Summary:
Software Developer with 2+ years of experience building production web applications, REST APIs, third-party integrations, and automation tools. Strong in React, Next.js, Node.js, Python/FastAPI, and PostgreSQL, with a focus on reliable backend systems, clean architecture, and data consistency.`,
  },
  {
    id: 'kb-skills',
    title: 'Skills & Technologies',
    category: 'skills',
    content: `Languages:
- JavaScript, TypeScript, Python, SQL, HTML5, CSS3

Frontend:
- React.js, Next.js, Redux, Zustand, Tailwind CSS, Material UI

Backend:
- Node.js, Express.js, FastAPI, REST APIs, GraphQL, JWT, RBAC, Microservices

Databases:
- PostgreSQL, MongoDB, Prisma ORM

Tools & Cloud:
- Git, GitHub, Postman, AWS S3, Playwright, Gmail API, Vercel

AI Integration:
- Groq API, Google Gemini API`,
  },
  {
    id: 'kb-services',
    title: 'Services Offered',
    category: 'services',
    content: `Services Offered:
- Full-Stack Web Application Development (Next.js, React.js, Node.js, PostgreSQL)
- Python / FastAPI Microservices & Workflow Automation
- Multi-Marketplace & E-Commerce API Integrations (Walmart, Shopify, Overstock, Sears)
- Third-Party Logistics & Shipping API Integrations (FedEx, XPO, Estes)
- AI Document Extraction & Intelligent Workflows (Groq API, Google Gemini API)
- Authentication, RBAC & Enterprise Role-Based Dashboards`,
  },
  {
    id: 'kb-experience',
    title: 'Professional Experience Summary',
    category: 'experience',
    content: `Professional Experience (2+ Years):

1. Software Developer — V Care Technologies (Hyderabad, Telangana | Oct 2025 – Present)
- Built a centralized Inventory Hub integrating Walmart, Shopify, Overstock, and Sears APIs (REST, XML, GraphQL) to synchronize catalog, pricing, and stock across 60,000+ products.
- Developed a Python/FastAPI microservice for GIGA B2B integration, mapping supplier SKUs to master SKUs and automating catalog whitelisting with Playwright and scheduled jobs, reducing manual matching time by 80%+.
- Integrated Groq AI into an internal reporting system to extract and summarize PDF, Word, Excel, PowerPoint, and Outlook MSG files, processing 100+ documents monthly with model fallback and rate-limit retry handling.
- Built logistics automation using Estes, XPO, and FedEx APIs for rate quotes, BOL generation, pickup scheduling, and tracking, supporting 500+ orders/month.
- Implemented JWT authentication, RBAC, rate limiting, CORS, and error-handling middleware. Delivered an 80+ page Next.js frontend with virtualized tables, role-based dashboards, and Gmail API notifications.

2. Web Developer — MAXVOLT SOLAR PVT LTD (Nagpur, Maharashtra | Dec 2024 – Sep 2025)
- Developed responsive, cross-device web interfaces using HTML, CSS, JavaScript, React.js, and reusable components.
- Improved website performance, resolved frontend issues, and maintained website content and platform functionality.

3. Full Stack Developer Intern — APPIT Software Solutions (Hyderabad, Telangana | Aug 2024 – Dec 2024)
- Developed full-stack features and REST API endpoints for the Workisy hiring platform.
- Independently built and deployed the Climate Summit 2025 event website using React.js and Vite as primary frontend contributor.`,
  },
  {
    id: 'kb-projects',
    title: 'Featured Projects',
    category: 'projects',
    content: `AI Career Coach
Description: Full-stack AI career platform for resume building, tailored cover letters, and mock interviews, using Google Gemini for role-specific quizzes and job-description-based content generation. Implemented Clerk authentication, personalized profiles, interview score tracking with Recharts, and scheduled insight refresh jobs with Inngest.
Technologies: Next.js, PostgreSQL, Prisma, Gemini API, Clerk, Recharts, Inngest

Centralized Inventory Hub (V Care Technologies)
Description: Synchronizes catalog, pricing, and stock across 60,000+ products by integrating Walmart, Shopify, Overstock, and Sears APIs (REST, XML, GraphQL), backed by an 80+ page Next.js role-based frontend.
Technologies: Next.js, Node.js, PostgreSQL, GraphQL, REST, XML, JWT, RBAC

GIGA B2B Microservice & Logistics Automation
Description: Python/FastAPI microservice automating SKU mapping and Playwright catalog whitelisting (80%+ manual time reduction), Groq AI document summarization (100+ files/month), and Estes/XPO/FedEx shipping automation (500+ orders/month).
Technologies: Python, FastAPI, Playwright, Groq API, FedEx, XPO, Estes`,
  },
  {
    id: 'kb-faq',
    title: 'Frequently Asked Questions',
    category: 'faq',
    content: `Q: How many years of experience does Ishan have?
A: Ishan has 2+ years of experience building production web applications, REST/GraphQL APIs, third-party integrations, microservices, and AI automation systems.

Q: What technologies does Ishan specialize in?
A: React.js, Next.js, TypeScript, Node.js, Express.js, Python/FastAPI, PostgreSQL, MongoDB, Prisma ORM, Playwright, Groq API, and Google Gemini API.

Q: What is Ishan's education and certification background?
A: B.Tech in Computer Science (Lateral Entry) from Maulana Azad National Urdu University, Hyderabad (2021–2024), Diploma in Computer Science & Engineering from MANUU Polytechnic, Bangalore (2018–2021), plus Data Structures & Algorithms and NextLeap Software Development Fellowship certifications.

Q: How can I contact Ishan?
A: Email ishansiddiqui011@gmail.com, call +91 7254030390, or use the contact / hire-me forms on this portfolio.`,
  },
] as const;

export const SITE_PROFILE_DESCRIPTION =
  'Software Developer with 2+ years of experience building production web apps, REST/GraphQL APIs, Python/FastAPI microservices, and AI automation tools.';

export const ABOUT_INTRO_BODY = `I'm Ishan Ahmad Siddiqui, a Software Developer based in Hyderabad, Telangana with 2+ years of experience building production web applications, REST APIs, third-party integrations, and automation tools.

My core stack spans React.js, Next.js, TypeScript, Node.js, Python/FastAPI, PostgreSQL, MongoDB, and Prisma ORM — with deep hands-on work across multi-marketplace inventory synchronization (Walmart, Shopify, Overstock, Sears), freight logistics APIs (Estes, XPO, FedEx), Playwright browser automation, and LLM pipelines with Groq and Google Gemini.

I focus on reliable backend architecture, data consistency at scale, and crisp, high-throughput user interfaces.`;
