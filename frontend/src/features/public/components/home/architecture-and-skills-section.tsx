import { ArchitectureOrbit3D } from '@/components/3d/architecture-orbit-3d';
import { SpatialReveal, SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { PROFILE } from '@/config/profile';
import { SectionHeading } from '@/features/public/components/section-heading';

export function ArchitectureAndSkillsSection() {
  return (
    <section className="border-y border-border/70 bg-muted/20 py-14 sm:py-20">
      <div className="container mx-auto max-w-7xl space-y-14 px-4 sm:px-6">
        <SpatialReveal>
          <SectionHeading
            eyebrow="Interactive 3D stack"
            title="Full-stack & integration architecture"
            description="Select any layer in the 3D stack to inspect the frameworks, databases, and automation tooling behind my production work."
          />
          <div className="mt-8 sm:mt-10">
            <ArchitectureOrbit3D />
          </div>
        </SpatialReveal>

        <div className="space-y-6">
          <h3 className="text-lg font-medium tracking-tight text-foreground">
            Technical skills
          </h3>
          <SpatialStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.skillGroups.map((group) => (
              <SpatialStaggerItem key={group.category}>
                <Tilt3DCard maxTilt={4} className="p-5">
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-medium text-accent">{group.category}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium text-foreground/90"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SpatialReveal>
            <Tilt3DCard maxTilt={3.5} className="p-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Education</h3>
                <div className="space-y-4">
                  {PROFILE.education.map((edu) => (
                    <div key={edu.degree} className="border-l border-accent/40 pl-4">
                      <p className="text-sm font-medium text-foreground">{edu.degree}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{edu.period}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </SpatialReveal>

          <SpatialReveal delay={0.08}>
            <Tilt3DCard maxTilt={3.5} className="p-6">
              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">Certifications</h3>
                <ul className="space-y-3">
                  {PROFILE.certificationList.map((cert) => (
                    <li
                      key={cert.title}
                      className="rounded-xl border border-border bg-secondary/40 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-foreground">{cert.title}</span>
                        <span className="rounded-md border border-border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {cert.issuer} · {cert.period}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {cert.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt3DCard>
          </SpatialReveal>
        </div>
      </div>
    </section>
  );
}
