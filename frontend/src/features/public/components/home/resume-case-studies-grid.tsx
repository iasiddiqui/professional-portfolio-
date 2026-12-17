import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { PROFILE, type FeaturedResumeProject } from '@/config/profile';
import { ROUTES } from '@/constants/routes';

interface ResumeCaseStudiesGridProps {
  items?: readonly FeaturedResumeProject[];
}

export function ResumeCaseStudiesGrid({
  items = PROFILE.featuredCaseStudies,
}: ResumeCaseStudiesGridProps) {
  return (
    <SpatialStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((study) => (
        <SpatialStaggerItem key={study.slug}>
          <Tilt3DCard className="flex flex-col p-6">
            <article className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground">{study.category}</span>
                  {study.metrics ? (
                    <span className="rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent tabular-nums">
                      {study.metrics}
                    </span>
                  ) : null}
                </div>

                <h3 className="text-lg font-medium tracking-tight text-foreground">{study.title}</h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {study.shortDescription}
                </p>

                <ul className="space-y-2 border-l border-border pl-3.5 text-xs leading-relaxed text-muted-foreground">
                  {study.highlights.map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  {study.liveUrl ? (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
                    >
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  ) : null}
                  {study.githubUrl ? (
                    <a
                      href={study.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  ) : null}
                  {!study.liveUrl && !study.githubUrl ? (
                    <Link
                      href={ROUTES.resume}
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
                    >
                      Engineering details
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          </Tilt3DCard>
        </SpatialStaggerItem>
      ))}
    </SpatialStagger>
  );
}
