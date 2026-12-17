import type { LucideIcon } from 'lucide-react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import type { TimelineSectionKind } from '@/features/about/config/about.config';
import type { AboutTimelineEntry } from '@/features/about/types/about-content.types';
import { AboutTimeline } from '@/features/public/components/about/about-timeline';

interface AboutTimelineSectionProps {
  title: string;
  entries: AboutTimelineEntry[];
  kind: TimelineSectionKind;
  icon?: LucideIcon;
}

const SECTION_COPY: Record<TimelineSectionKind, string | undefined> = {
  experience: 'Production software engineering roles, integrations, and systems built.',
  education: 'Degrees, institutions, and engineering certifications.',
  generic: undefined,
};

export function AboutTimelineSection({ title, entries, kind }: AboutTimelineSectionProps) {
  return (
    <SpatialReveal>
      <section
        className="glass-panel rounded-2xl p-5 sm:p-8"
        aria-labelledby={`about-section-${title.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="mb-8 border-b border-border pb-5">
          <h2
            id={`about-section-${title.replace(/\s+/g, '-').toLowerCase()}`}
            className="text-xl font-medium tracking-tight text-foreground sm:text-2xl"
          >
            {title}
          </h2>
          {SECTION_COPY[kind] ? (
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{SECTION_COPY[kind]}</p>
          ) : null}
        </div>

        <AboutTimeline entries={entries} kind={kind} />
      </section>
    </SpatialReveal>
  );
}
