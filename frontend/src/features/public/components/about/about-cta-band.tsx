import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

export function AboutCtaBand() {
  return (
    <SpatialReveal>
      <section className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs text-accent">Collaborate</p>
            <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Open to meaningful engineering work
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Looking for a developer to build full-stack web apps, microservices, API integrations,
              or AI workflows? Let&apos;s talk about your roadmap.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:min-w-[200px]">
            <Button asChild variant="accent" className="w-full">
              <Link href={ROUTES.hireMe}>
                Hire me
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-card/60 backdrop-blur-md">
              <Link href={ROUTES.consultation}>Book consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </SpatialReveal>
  );
}
