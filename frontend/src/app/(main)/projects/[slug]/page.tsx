import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { MediaImage } from '@/components/media/media-image';
import { JsonLd } from '@/components/seo/json-ld';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { ContentRenderer } from '@/features/public/components/content-renderer';
import type { PublicProject } from '@/features/public/types/public.types';
import { resolveMediaUrl } from '@/lib/media-url';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema, buildProjectSchema } from '@/lib/seo/json-ld';
import { buildMetadata } from '@/lib/seo/metadata';
import { getSeoSiteConfig } from '@/lib/seo/site-config';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSeoSiteConfig();

  try {
    const project = await publicApi.getProject(slug);
    return buildMetadata(
      {
        title: project.title,
        description: project.shortDescription,
        path: ROUTES.project(slug),
        image: project.thumbnail?.url ?? null,
        keywords: project.techStack,
      },
      site
    );
  } catch {
    return buildMetadata(
      { title: 'Project not found', description: site.description, path: ROUTES.projects, noIndex: true },
      site
    );
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const site = await getSeoSiteConfig();

  let project: PublicProject;
  try {
    project = await publicApi.getProject(slug);
  } catch {
    notFound();
  }

  const heroImage = resolveMediaUrl(project.thumbnail?.url ?? project.gallery[0]?.url ?? null);

  return (
    <article>
      <JsonLd
        data={[
          buildProjectSchema(project, site),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'Projects', path: ROUTES.projects },
            { name: project.title, path: ROUTES.project(project.slug) },
          ]),
        ]}
      />

      <section className="border-b border-border/70">
        <div className="container mx-auto max-w-5xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
          <SpatialReveal>
            <Link
              href={ROUTES.projects}
              className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              All projects
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-2">
              {project.category ? (
                <span className="rounded-md border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                  {project.category.name}
                </span>
              ) : null}
              {project.featured ? (
                <span className="rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                  Featured
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.shortDescription}
            </p>

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <Button asChild variant="accent" className="rounded-lg">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      View live
                      <ArrowUpRight className="ml-1.5 h-4 w-4" strokeWidth={1.5} />
                    </a>
                  </Button>
                ) : null}
                {project.githubUrl ? (
                  <Button asChild variant="outline" className="rounded-lg bg-card/60 backdrop-blur-md">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      GitHub source
                      <ArrowUpRight className="ml-1.5 h-4 w-4" strokeWidth={1.5} />
                    </a>
                  </Button>
                ) : null}
              </div>
            )}
          </SpatialReveal>
        </div>
      </section>

      {heroImage ? (
        <section className="container mx-auto max-w-5xl px-4 pt-10 sm:px-6">
          <div className="glass-panel relative aspect-[16/9] overflow-hidden rounded-2xl">
            <MediaImage src={heroImage} alt={project.title} fill className="object-cover" priority />
          </div>
        </section>
      ) : null}

      <section className="container mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 sm:pb-24 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-medium text-foreground">Overview</h2>
            <ContentRenderer content={project.description} className="text-muted-foreground" />
          </div>
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="mb-4 text-lg font-medium text-foreground">Architecture</h2>
            <ContentRenderer content={project.architecture} className="text-muted-foreground" />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="mb-3 font-mono text-xs text-accent">Tech stack</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.gallery.length > 0 ? (
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="mb-4 font-mono text-xs text-muted-foreground">Gallery</h3>
              <div className="space-y-3">
                {project.gallery.map((media) => {
                  const url = resolveMediaUrl(media.url);
                  if (!url) return null;
                  return (
                    <div
                      key={media.id}
                      className="relative aspect-video overflow-hidden rounded-xl border border-border"
                    >
                      {media.mimeType.startsWith('video/') ? (
                        <video src={url} className="h-full w-full object-cover" controls preload="metadata" />
                      ) : (
                        <MediaImage src={url} alt={media.alt ?? project.title} fill className="object-cover" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          <Button asChild variant="outline" className="w-full rounded-lg bg-card/60 backdrop-blur-md">
            <Link href={ROUTES.projects}>Back to projects</Link>
          </Button>
        </aside>
      </section>
    </article>
  );
}
