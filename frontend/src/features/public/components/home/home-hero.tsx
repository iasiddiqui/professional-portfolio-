'use client';

import { ArrowRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';

const HeroSystemCanvas = dynamic(
  () => import('@/components/3d/hero-system-canvas').then((mod) => mod.HeroSystemCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-muted/30">
        <span className="font-mono text-xs text-muted-foreground">Loading 3D mesh…</span>
      </div>
    ),
  }
);

interface HomeHeroProps {
  siteName?: string;
  contactEmail?: string | null;
  socialLinks?: Record<string, string> | null;
}

export function HomeHero({ siteName, contactEmail, socialLinks }: HomeHeroProps) {
  const displayName = siteName || PROFILE.name;
  const email = contactEmail || PROFILE.email;
  const githubUrl = socialLinks?.github || PROFILE.githubUrl;
  const linkedinUrl = socialLinks?.linkedin || PROFILE.linkedinUrl;

  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div aria-hidden className="pointer-events-none absolute inset-0 linear-grid opacity-40" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <SpatialReveal>
            <div className="space-y-6">
              <div className="glass-panel inline-flex flex-wrap items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
                <span className="text-accent">{PROFILE.experienceYears}</span>
                <span>·</span>
                <span>{PROFILE.role}</span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">{PROFILE.location}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
                  {displayName}
                </h1>
                <p className="max-w-xl text-base font-normal leading-relaxed text-foreground/90 sm:text-xl">
                  {PROFILE.headline}
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg" variant="accent" className="h-11 rounded-lg px-6">
                  <Link href={ROUTES.projects}>
                    View projects
                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 rounded-lg bg-card/60 px-5 backdrop-blur-md">
                  <Link href={ROUTES.resume}>Resume</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                {githubUrl ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    GitHub
                  </a>
                ) : null}
                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                ) : null}
                <a
                  href={`mailto:${email}`}
                  className="break-all transition-colors hover:text-foreground"
                >
                  {email}
                </a>
              </div>
            </div>
          </SpatialReveal>

          <SpatialReveal delay={0.1}>
            <div className="glass-panel relative overflow-hidden rounded-2xl p-3">
              <div className="flex items-center justify-between border-b border-border px-3 pb-2.5 pt-1">
                <span className="font-mono text-xs text-accent">Systems mesh · 3D</span>
                <span className="font-mono text-[11px] text-muted-foreground">Interactive</span>
              </div>

              <div className="relative h-[280px] w-full sm:h-[360px]">
                <HeroSystemCanvas />
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-border pt-3 text-center">
                <div className="rounded-lg bg-secondary/70 px-2 py-2">
                  <p className="font-mono text-xs font-medium text-foreground tabular-nums">60k+ SKUs</p>
                  <p className="text-[11px] text-muted-foreground">Inventory Hub</p>
                </div>
                <div className="rounded-lg bg-secondary/70 px-2 py-2">
                  <p className="font-mono text-xs font-medium text-foreground tabular-nums">80%+ Saved</p>
                  <p className="text-[11px] text-muted-foreground">FastAPI + Playwright</p>
                </div>
                <div className="rounded-lg bg-secondary/70 px-2 py-2">
                  <p className="font-mono text-xs font-medium text-foreground tabular-nums">500+/mo</p>
                  <p className="text-[11px] text-muted-foreground">Freight APIs</p>
                </div>
              </div>
            </div>
          </SpatialReveal>
        </div>
      </div>
    </section>
  );
}
