import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { PROFILE } from '@/config/profile';
import { SectionHeading } from '@/features/public/components/section-heading';

export function ExperienceShowcaseSection() {
  return (
    <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-10">
        <SectionHeading
          eyebrow="Experience · 2+ years"
          title="Production engineering history"
          description="Delivering multi-marketplace integrations, Python microservices, AI pipelines, and high-throughput web applications."
        />
      </div>

      <SpatialStagger className="space-y-5">
        {PROFILE.experience.map((item) => (
          <SpatialStaggerItem key={item.id}>
            <Tilt3DCard maxTilt={3.5} className="p-5 sm:p-8">
              <article className="space-y-5">
                <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
                        {item.role}
                      </h3>
                      {item.current ? (
                        <span className="rounded-md border border-accent/35 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground/90">{item.company}</span>
                      {' · '}
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-md border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2.5 border-l border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Tilt3DCard>
          </SpatialStaggerItem>
        ))}
      </SpatialStagger>
    </section>
  );
}
