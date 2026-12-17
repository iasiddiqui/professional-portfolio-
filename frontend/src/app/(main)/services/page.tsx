import type { Metadata } from 'next';

import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { JsonLd } from '@/components/seo/json-ld';
import { PageHero } from '@/features/public/components/page-hero';
import { ServiceCard } from '@/features/public/components/service-card';
import type { PublicService } from '@/features/public/types/public.types';
import { ROUTES } from '@/constants/routes';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

const description =
  'Full-stack web development, Python/FastAPI microservices, marketplace API integrations, and AI automation.';

const FALLBACK_SERVICES: PublicService[] = [
  {
    id: 'svc-fullstack',
    title: 'Full-Stack Web Engineering',
    content:
      'Production React.js, Next.js, TypeScript, Node.js, and PostgreSQL applications with JWT authentication, RBAC, and virtualized data tables.',
  },
  {
    id: 'svc-integrations',
    title: 'Marketplace & Logistics Integrations',
    content:
      'Centralized REST, XML, and GraphQL integrations across Walmart, Shopify, Overstock, Sears, and freight APIs including FedEx, XPO, and Estes.',
  },
  {
    id: 'svc-automation',
    title: 'FastAPI Microservices & AI Workflows',
    content:
      'Python/FastAPI microservices, Playwright browser automation, scheduled jobs, and Groq/Gemini AI document extraction with retry and model fallback.',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(ROUTES.services, 'Services', description);
}

export default async function ServicesPage() {
  const cmsServices = await publicApi.getServices().catch(() => []);
  const services = cmsServices.length > 0 ? cmsServices : FALLBACK_SERVICES;

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema('Services', description, ROUTES.services),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'Services', path: ROUTES.services },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Engineering services"
        title="Built for production reliability"
        description="Full-stack web architecture, third-party API integrations, Python microservices, and AI automation tools."
      />

      <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:pb-24">
        <SpatialStagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <SpatialStaggerItem key={service.id}>
              <ServiceCard service={service} index={index} />
            </SpatialStaggerItem>
          ))}
        </SpatialStagger>
      </section>
    </>
  );
}
