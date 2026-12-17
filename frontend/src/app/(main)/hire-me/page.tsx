import type { Metadata } from 'next';
import Link from 'next/link';

import { JsonLd } from '@/components/seo/json-ld';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { HireMeForm } from '@/features/contact/components/contact-form';
import { PageHero } from '@/features/public/components/page-hero';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

const description =
  'Submit a hire request for full-stack engineering, FastAPI microservices, API integrations, and AI builds.';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(ROUTES.hireMe, 'Hire Me', description);
}

export default async function HireMePage() {
  const site = await publicApi.getSite().catch(() => null);
  const email = site?.contactEmail || PROFILE.email;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: ROUTES.home },
          { name: 'Hire Me', path: ROUTES.hireMe },
        ])}
      />
      <PageHero
        eyebrow="Hire me"
        title="Let’s work together"
        description="Looking for a full-stack engineer with 2+ years of production experience across React, Next.js, Node.js, FastAPI, and AI integrations? Share your scope and timeline."
      />

      <section className="container mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
        <HireMeForm />

        <aside className="space-y-5">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="mb-4 text-base font-medium text-foreground">What to include</h2>
            <ul className="space-y-2.5 border-l border-border pl-4 text-sm text-muted-foreground">
              <li>Project goals and expected deliverables</li>
              <li>Preferred start date and engagement length</li>
              <li>Budget range or rate expectations</li>
              <li>Team structure and communication preferences</li>
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6 text-sm">
            <p className="font-mono text-xs text-muted-foreground">Direct email</p>
            <a
              href={`mailto:${email}`}
              className="mt-1.5 inline-block break-all font-medium text-accent hover:underline"
            >
              {email}
            </a>
          </div>

          <div className="glass-panel rounded-2xl p-6 text-sm text-muted-foreground">
            <p>
              Need a shorter discovery call first?{' '}
              <Link href={ROUTES.consultation} className="font-medium text-accent hover:underline">
                Request a consultation
              </Link>{' '}
              instead.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
