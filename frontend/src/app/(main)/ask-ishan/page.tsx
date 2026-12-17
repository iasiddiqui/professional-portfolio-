import type { Metadata } from 'next';

import { AskIshanChat } from '@/features/ai/components/ask-ishan-chat';
import { PageHero } from '@/features/public/components/page-hero';
import { ROUTES } from '@/constants/routes';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(
    ROUTES.askIshan,
    'Ask Ishan AI',
    'Ask about Ishan Ahmad Siddiqui’s 2+ years of engineering experience, projects, stack, and services.'
  );
}

export default function AskIshanPage() {
  return (
    <>
      <PageHero
        eyebrow="AI assistant"
        title="Ask Ishan AI"
        description="Ask about my 2+ years of experience, marketplace & FastAPI projects, technical stack, or general engineering questions."
      />
      <section className="container mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:pb-24">
        <AskIshanChat />
      </section>
    </>
  );
}
