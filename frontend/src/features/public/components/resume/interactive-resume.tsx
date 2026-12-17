'use client';

import { Printer } from 'lucide-react';

import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';

interface InteractiveResumeProps {
  githubUrl?: string | null;
  linkedinUrl?: string | null;
}

export function InteractiveResume({ githubUrl, linkedinUrl }: InteractiveResumeProps) {
  const resolvedGithub = githubUrl || PROFILE.githubUrl;
  const resolvedLinkedin = linkedinUrl || PROFILE.linkedinUrl;

  return (
    <SpatialReveal>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {PROFILE.role} · {PROFILE.experienceYears} experience · {PROFILE.location}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="w-fit bg-card/60 print:hidden"
          >
            <Printer className="mr-2 h-4 w-4" strokeWidth={1.5} />
            Print / Save PDF
          </Button>
        </div>

        {/* Contact Bar */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl border border-border bg-secondary/40 px-4 py-3 text-xs text-muted-foreground">
          <a href={`mailto:${PROFILE.email}`} className="break-all text-foreground hover:text-accent">
            {PROFILE.email}
          </a>
          <span aria-hidden>·</span>
          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="font-mono hover:text-foreground"
          >
            {PROFILE.phone}
          </a>
          <span aria-hidden>·</span>
          <span>{PROFILE.location}</span>
          {resolvedGithub ? (
            <>
              <span aria-hidden>·</span>
              <a
                href={resolvedGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
            </>
          ) : null}
          {resolvedLinkedin ? (
            <>
              <span aria-hidden>·</span>
              <a
                href={resolvedLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
            </>
          ) : null}
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs font-medium text-accent">Summary</h3>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {PROFILE.summary}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-4">
          <h3 className="text-base font-medium text-foreground">Technical skills</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border bg-secondary/35 p-4"
              >
                <p className="mb-2 font-mono text-xs text-accent">{group.category}</p>
                <p className="text-sm leading-relaxed text-foreground">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-4">
          <h3 className="text-base font-medium text-foreground">Experience</h3>
          <div className="space-y-4">
            {PROFILE.experience.map((job) => (
              <Tilt3DCard key={job.id} maxTilt={2.5} elevate={false} className="p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h4 className="text-base font-medium text-foreground">
                      {job.role} · {job.company}
                    </h4>
                    <p className="text-xs text-muted-foreground">{job.location}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                </div>
                <ul className="mt-4 space-y-2 border-l border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                  {job.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* Project Highlight */}
        <div className="space-y-4">
          <h3 className="text-base font-medium text-foreground">Key project</h3>
          {PROFILE.featuredCaseStudies
            .filter((item) => item.slug === 'ai-career-coach')
            .map((project) => (
              <div
                key={project.slug}
                className="rounded-xl border border-border bg-secondary/35 p-5 sm:p-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h4 className="text-base font-medium text-foreground">{project.title}</h4>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.techStack.join(' · ')}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 border-l border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                  <li>{project.shortDescription}</li>
                  {project.highlights.map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>

        {/* Education & Certifications */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-secondary/35 p-5">
            <h3 className="mb-3 text-sm font-medium text-foreground">Education</h3>
            <div className="space-y-3">
              {PROFILE.education.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-sm font-medium text-foreground">{edu.degree}</p>
                  <p className="text-xs text-muted-foreground">{edu.institution}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-secondary/35 p-5">
            <h3 className="mb-3 text-sm font-medium text-foreground">Certifications</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {PROFILE.certificationList.map((cert) => (
                <li key={cert.title} className="space-y-0.5">
                  <p className="font-medium text-foreground">{cert.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {cert.issuer} · {cert.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SpatialReveal>
  );
}
