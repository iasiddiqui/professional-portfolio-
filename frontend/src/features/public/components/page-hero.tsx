import type { ReactNode } from 'react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { GridBackground } from '@/features/public/components/grid-background';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, title, description, actions, className }: PageHeroProps) {
  return (
    <GridBackground>
      <section className={cn('container mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-18', className)}>
        <SpatialReveal>
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="mb-3 font-mono text-xs text-accent">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg">
                {description}
              </p>
            ) : null}
            {actions ? <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div> : null}
          </div>
        </SpatialReveal>
      </section>
    </GridBackground>
  );
}
