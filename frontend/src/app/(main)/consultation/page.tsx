import type { Metadata } from 'next';
import Link from 'next/link';

import { JsonLd } from '@/components/seo/json-ld';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { ConsultationForm } from '@/features/contact/components/contact-form';
import { PageHero } from '@/features/public/components/page-hero';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

const description =
  'Request a technical consultation on web architecture, FastAPI automation, or marketplace API integrations.';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(ROUTES.consultation, 'Consultation', description);
}

export default async function ConsultationPage() {
  const site = await publicApi.getSite().catch(() => null);
  const email = site?.contactEmail || PROFILE.email;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: ROUTES.home },
          { name: 'Consultation', path: ROUTES.consultation },
        ])}
      />
      <PageHero
        eyebrow="Technical strategy"
        title="Book a strategy session"
        description="Get focused advice on Next.js/Node.js architecture, Python microservices, API synchronization, or AI workflow design."
      />

      <section className="container mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
        <ConsultationForm />

        <aside className="space-y-5">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="mb-4 text-base font-medium text-foreground">Good fit for</h2>
            <ul className="space-y-2.5 border-l border-border pl-4 text-sm text-muted-foreground">
              <li>Architecture reviews and technical planning</li>
              <li>Marketplace &amp; logistics API integration design</li>
              <li>Performance and database consistency audits</li>
              <li>Applied AI pipeline scoping (Groq &amp; Gemini)</li>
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
              Ready to kick off a build?{' '}
              <Link href={ROUTES.hireMe} className="font-medium text-accent hover:underline">
                Submit a hire request
              </Link>{' '}
              with full scope details.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
