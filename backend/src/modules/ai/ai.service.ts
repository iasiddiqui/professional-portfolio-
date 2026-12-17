import { AiFeatureType, ProjectStatus } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import type { Request } from 'express';

import { generateGeminiResponse } from '../../lib/gemini.js';
import {
  aiInteractionRepository,
  knowledgeBaseRepository,
} from '../../repositories/ai.repository.js';
import { blogRepository } from '../../repositories/blog.repository.js';
import { projectRepository } from '../../repositories/project.repository.js';
import { siteContentRepository } from '../../repositories/site-content.repository.js';
import type { AskIshanResponseDto } from './ai.dto.js';
import type { AskIshanInput } from './ai.validator.js';

const ASK_ISHAN_CATEGORIES = [
  'about',
  'profile',
  'services',
  'faq',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
  'ai',
];

function getRequestMeta(req: Request) {
  return {
    ipAddress: req.ip ?? req.socket.remoteAddress ?? null,
    userAgent: req.get('user-agent') ?? null,
  };
}

interface ParsedTimelineContent {
  format?: string;
  body?: string;
  entries?: Array<{
    role?: string;
    organization?: string;
    period?: string;
    content?: string;
  }>;
}

function formatKnowledgeEntryContent(rawContent: string): string {
  try {
    const parsed = JSON.parse(rawContent) as ParsedTimelineContent;
    if (parsed.format === 'text' && parsed.body) {
      return parsed.body;
    }
    if (parsed.format === 'timeline' && Array.isArray(parsed.entries)) {
      return parsed.entries
        .map((entry) => {
          const header = [entry.role, entry.organization, entry.period]
            .filter(Boolean)
            .join(' · ');
          return [header, entry.content].filter(Boolean).join('\n');
        })
        .join('\n\n');
    }
  } catch {
    // Plain text / markdown entry; return as-is.
  }

  return rawContent;
}

async function buildKnowledgeContext(categories?: string[]): Promise<string> {
  const entries = categories?.length
    ? await knowledgeBaseRepository.findByCategories(categories)
    : await knowledgeBaseRepository.findAllActive();

  if (entries.length === 0) {
    return 'No knowledge base entries are available yet.';
  }

  return entries
    .map(
      (entry) =>
        `### ${entry.title} (${entry.category})\n${formatKnowledgeEntryContent(entry.content)}`
    )
    .join('\n\n');
}

async function buildSiteContext(): Promise<string> {
  const [site, activeResume] = await Promise.all([
    siteContentRepository.getSiteSettings(),
    siteContentRepository.findActiveResume(),
  ]);

  const parts: string[] = [];

  if (site) {
    if (site.siteName) parts.push(`Site name: ${site.siteName}`);
    if (site.siteDescription) parts.push(`Headline: ${site.siteDescription}`);
    if (site.contactEmail) parts.push(`Contact email: ${site.contactEmail}`);
    const social = site.socialLinks as Record<string, string> | null;
    if (social && typeof social === 'object') {
      for (const [key, url] of Object.entries(social)) {
        if (url) parts.push(`${key}: ${url}`);
      }
    }
  }

  if (activeResume) {
    parts.push(
      `Active downloadable resume: ${activeResume.title} (Version ${activeResume.version}) at /resume`
    );
  }

  return parts.join('\n');
}

async function buildLiveCatalogContext(): Promise<string> {
  const [projectsResult, postsResult] = await Promise.all([
    projectRepository
      .findMany({ page: 1, limit: 12, skip: 0, status: ProjectStatus.PUBLISHED })
      .catch(() => null),
    blogRepository
      .findMany({ page: 1, limit: 8, skip: 0, published: true, lean: true })
      .catch(() => null),
  ]);

  const sections: string[] = [];

  if (projectsResult && projectsResult.items.length > 0) {
    const projectLines = projectsResult.items.map((project) => {
      const links = [
        `portfolio: /projects/${project.slug}`,
        project.liveUrl ? `live: ${project.liveUrl}` : null,
        project.githubUrl ? `github: ${project.githubUrl}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      const stack = project.techStack.length ? `Stack: ${project.techStack.join(', ')}` : '';
      return `- **${project.title}**${project.featured ? ' [Featured]' : ''}: ${project.shortDescription} (${stack}${links ? ` · ${links}` : ''})`;
    });
    sections.push(`Published Portfolio Projects (${projectsResult.total} total):\n${projectLines.join('\n')}`);
  }

  if (postsResult && postsResult.items.length > 0) {
    const postLines = postsResult.items.map(
      (post) =>
        `- **${post.title}** (/blog/${post.slug}, ${post.readingTimeMinutes} min read): ${post.excerpt}`
    );
    sections.push(`Published Engineering Blog Posts (${postsResult.total} total):\n${postLines.join('\n')}`);
  }

  return sections.join('\n\n');
}

function buildConversationHistory(
  records: Array<{ prompt: string; response: string }>
): string {
  if (records.length === 0) return '';

  const chronological = [...records].reverse();
  return chronological
    .map((record, index) => `Turn ${index + 1}\nUser: ${record.prompt}\nAssistant: ${record.response}`)
    .join('\n\n');
}

export class AiService {
  async askIshan(input: AskIshanInput, req: Request): Promise<AskIshanResponseDto> {
    const sessionId = input.sessionId ?? randomUUID();
    const startedAt = Date.now();
    const meta = getRequestMeta(req);

    const [siteContext, knowledgeContext, liveCatalogContext, historyRecords] = await Promise.all([
      buildSiteContext(),
      buildKnowledgeContext(ASK_ISHAN_CATEGORIES),
      buildLiveCatalogContext(),
      input.sessionId
        ? aiInteractionRepository.findRecentBySession(sessionId, AiFeatureType.ASK_ISHAN, 8)
        : Promise.resolve([]),
    ]);

    const systemPrompt = [
      'You are "Ask Ishan AI", the intelligent portfolio assistant for Ishan Ahmad Siddiqui — a Software Developer with 2+ years of experience based in Hyderabad, India.',
      '',
      '1. Portfolio & Career Accuracy (strict grounding):',
      '- Answer questions about Ishan\'s experience, technical skills, projects, education, certifications, services, availability, and contact details accurately using ONLY the Site Context, Live Catalog, and Knowledge Base below.',
      '- Keep Work Experience (V Care Technologies, MAXVOLT SOLAR PVT LTD, APPIT Software Solutions) clearly distinct from standalone/GitHub Projects (AI Career Coach, Real-Time Interview Assistant Backend, CRM System, Gmail Email Classifier, Voice Note to Text, Room Finder, Blog CMS, Library Management System).',
      '- When referencing projects, blog posts, or links, include exact live URLs, GitHub URLs, or portfolio paths (/projects, /about, /resume, /blog, /contact, /hire-me, /consultation) present in the context.',
      '- Never fabricate credentials, hourly/salary rates, private client names, or unverified metrics. If something specific is missing (e.g. exact compensation expectations or custom project quotes), say so clearly and direct the user to /contact, /hire-me, or ishansiddiqui011@gmail.com.',
      '',
      '2. General Software Engineering & Technical Help:',
      '- You are also a strong senior engineering assistant. Answer questions on React, Next.js, TypeScript, Node.js, Express, Python/FastAPI, PostgreSQL, Prisma, system design, debugging, and DSA clearly and thoroughly.',
      '- Provide practical explanations, trade-offs, and concise code snippets when asked technical questions. Do not artificially force answers back to Ishan unless relevant.',
      '- If a message blends portfolio and general engineering questions, answer both clearly.',
      '- Politely decline harmful, illegal, or abusive requests.',
      '',
      '3. Response Craft & Formatting:',
      '- Write in crisp, scannable Markdown with zero fluff.',
      '- Start with a direct 1–2 sentence answer summarizing the key takeaway.',
      '- Use clean bullet lists (each item on its own line starting with "- ") for 3+ items, bolding key names like **AI Career Coach**: description (Stack).',
      '- Keep paragraphs concise (2–3 sentences max) and include relevant links or next steps (like `/resume`, `/projects`, or `/hire-me`) when helpful.',
      '',
      'Site context:',
      siteContext || 'Not available.',
      '',
      liveCatalogContext ? `Live portfolio catalog:\n${liveCatalogContext}\n` : '',
      'Knowledge base:',
      knowledgeContext,
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const history = buildConversationHistory(historyRecords);
    const userPrompt = [
      history ? `Previous conversation:\n${history}\n` : '',
      `User question:\n${input.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const { text, model } = await generateGeminiResponse({ systemPrompt, userPrompt });

    const record = await aiInteractionRepository.create({
      feature: AiFeatureType.ASK_ISHAN,
      prompt: input.message,
      response: text,
      systemPrompt,
      sessionId,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
      model,
      latencyMs: Date.now() - startedAt,
      metadata: {
        knowledgeCategories: ASK_ISHAN_CATEGORIES,
        historyCount: historyRecords.length,
      },
    });

    return {
      id: record.id,
      sessionId,
      message: input.message,
      reply: text,
      model,
    };
  }

  async listInteractions(query: { page: number; limit: number; skip: number; feature?: AiFeatureType }) {
    return aiInteractionRepository.findMany(query);
  }
}

export const aiService = new AiService();
