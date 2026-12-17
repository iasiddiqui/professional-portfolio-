import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { SpatialReveal, SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { JsonLd } from '@/components/seo/json-ld';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { ArchitectureAndSkillsSection } from '@/features/public/components/home/architecture-and-skills-section';
import { ExperienceShowcaseSection } from '@/features/public/components/home/experience-showcase-section';
import { HomeHero } from '@/features/public/components/home/home-hero';
import { ImpactMetricsSection } from '@/features/public/components/home/impact-metrics-section';
import { ResumeCaseStudiesGrid } from '@/features/public/components/home/resume-case-studies-grid';
import { ProjectCard } from '@/features/public/components/project-card';
import { SectionHeading } from '@/features/public/components/section-heading';
import { publicApi } from '@/lib/public-api';
import {
  buildOrganizationSchema,
  buildPersonSchema,
  buildWebSiteSchema,
} from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';
import { getSeoSiteConfig } from '@/lib/seo/site-config';
import { getInitials } from '@/utils/string';

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSeoSiteConfig();
  return createStaticPageMetadata(
    ROUTES.home,
    site.siteName || PROFILE.name,
    site.description || PROFILE.summary
  );
}

export default async function HomePage() {
  const siteConfig = await getSeoSiteConfig();
  const [site, featuredProjects, testimonials] = await Promise.all([
    publicApi.getSite().catch(() => null),
    publicApi.listProjects({ limit: 3, featured: true }).catch(() => null),
    publicApi.getTestimonials().catch(() => []),
  ]);

  let projects = featuredProjects?.items ?? [];
  if (projects.length === 0) {
    const fallback = await publicApi.listProjects({ limit: 3 }).catch(() => null);
    projects = fallback?.items ?? [];
  }

  return (
    <>
      <JsonLd
        data={[
          buildWebSiteSchema(siteConfig),
          buildOrganizationSchema(siteConfig),
          buildPersonSchema(siteConfig),
        ]}
      />

      <HomeHero
        siteName={site?.siteName}
        contactEmail={site?.contactEmail}
        socialLinks={site?.socialLinks}
      />

      <ImpactMetricsSection />

      <ExperienceShowcaseSection />

      <ArchitectureAndSkillsSection />

      <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects"
            description="Full-stack AI platforms, real-time WebSocket backends, and open-source builds from GitHub."
          />
          <Button asChild variant="ghost" className="w-fit">
            <Link href={ROUTES.projects}>
              All projects
              <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>

        {projects.length > 0 ? (
          <SpatialStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <SpatialStaggerItem key={project.id}>
                <ProjectCard project={project} />
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
        ) : (
          <ResumeCaseStudiesGrid />
        )}
      </section>

      {testimonials.length > 0 ? (
        <section className="border-t border-border/70 bg-muted/20 py-14 sm:py-20">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Peer & team feedback"
              title="Trusted by product & engineering teams"
              description="What engineering leads, clients, and collaborators say across 2+ years of shipping production web platforms."
            />
            <Button asChild variant="ghost" className="w-fit">
              <Link href={ROUTES.contact}>
                Work together
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>

          <SpatialStagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((testimonial) => (
              <SpatialStaggerItem key={testimonial.id}>
                <Tilt3DCard className="p-6">
                  <article className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-3">
                      {testimonial.rating ? (
                        <p className="font-mono text-xs text-accent tabular-nums">
                          {testimonial.rating}.0 / 5.0
                        </p>
                      ) : null}
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {testimonial.content}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 border-t border-border pt-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary font-mono text-xs font-medium text-foreground">
                        {getInitials(testimonial.clientName)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {testimonial.clientName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {[testimonial.designation, testimonial.company].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
          </div>
        </section>
      ) : null}

      <section className="container mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24">
        <SpatialReveal>
          <div className="glass-panel rounded-2xl p-6 sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2.5">
                <p className="font-mono text-xs text-accent">Open to opportunities</p>
                <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Let&apos;s build reliable software together
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Looking for a full-stack engineer experienced with React, Next.js, Node.js,
                  FastAPI, and AI integrations? Reach out directly or explore Ask Ishan AI.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="accent" className="h-11 rounded-lg px-6">
                  <Link href={ROUTES.contact}>
                    Get in touch
                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 rounded-lg bg-card/60 px-5 backdrop-blur-md">
                  <Link href={ROUTES.askIshan}>Ask Ishan AI</Link>
                </Button>
              </div>
            </div>
          </div>
        </SpatialReveal>
      </section>
    </>
  );
}
