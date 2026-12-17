import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { MediaImage } from '@/components/media/media-image';
import { ROUTES } from '@/constants/routes';
import type { PublicProjectSummary } from '@/features/public/types/public.types';
import { resolveMediaUrl } from '@/lib/media-url';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: PublicProjectSummary;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const thumbnail = resolveMediaUrl(project.thumbnail?.url ?? null);

  return (
    <Tilt3DCard className={cn('flex flex-col overflow-hidden', className)}>
      <article className="flex h-full flex-col justify-between">
        <Link href={ROUTES.project(project.slug)} className="flex flex-1 flex-col">
          {thumbnail ? (
            <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-border bg-muted/30">
              <MediaImage
                src={thumbnail}
                alt={project.thumbnail?.alt ?? project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ) : null}

          <div className="flex flex-1 flex-col justify-between gap-5 p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-accent">
                  {project.category?.name ?? 'Project'}
                </span>
                {project.featured ? (
                  <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                    Featured
                  </span>
                ) : null}
              </div>

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-medium leading-snug tracking-tight text-foreground">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  strokeWidth={1.5}
                />
              </div>

              <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-3.5">
          <Link
            href={ROUTES.project(project.slug)}
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>

          <div className="flex items-center gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:underline"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
