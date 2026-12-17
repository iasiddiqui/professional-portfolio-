import type { Metadata } from 'next';

import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { JsonLd } from '@/components/seo/json-ld';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { ResumeCaseStudiesGrid } from '@/features/public/components/home/resume-case-studies-grid';
import { PageHero } from '@/features/public/components/page-hero';
import { ProjectCard } from '@/features/public/components/project-card';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema, buildCollectionPageSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

const description =
  'Full-stack web applications, real-time AI platforms, and open-source builds from GitHub.';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(ROUTES.projects, 'Projects', description);
}

export default async function ProjectsPage() {
  const result = await publicApi.listProjects({ limit: 24 }).catch(() => null);
  const projects = result?.items ?? [];

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema('Projects', description, ROUTES.projects),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'Projects', path: ROUTES.projects },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Engineering portfolio"
        title="Projects & open-source builds"
        description="Full-stack Next.js, Node.js, PostgreSQL, and AI applications with live deployments and GitHub repositories."
      />

      <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:pb-24">
        {projects.length > 0 ? (
          <SpatialStagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <SpatialStaggerItem key={project.id}>
                <ProjectCard project={project} />
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
        ) : (
          <ResumeCaseStudiesGrid items={PROFILE.githubProjects} />
        )}
      </section>
    </>
  );
}
