import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { JsonLd } from '@/components/seo/json-ld';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { AboutCtaBand } from '@/features/public/components/about/about-cta-band';
import { AboutIntro } from '@/features/public/components/about/about-intro';
import { AboutPageSections } from '@/features/public/components/about/about-page-sections';
import { AboutTimelineSection } from '@/features/public/components/about/about-timeline-section';
import { PageHero } from '@/features/public/components/page-hero';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema, buildPersonSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';
import { getSeoSiteConfig } from '@/lib/seo/site-config';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(
    ROUTES.about,
    'About',
    `${PROFILE.name} — ${PROFILE.role} with ${PROFILE.experienceYears} experience.`
  );
}

export default async function AboutPage() {
  const site = await getSeoSiteConfig();
  const about = await publicApi.getAbout().catch(() => null);

  const socialLinks = about?.site.socialLinks;
  const githubUrl = socialLinks?.github || PROFILE.githubUrl;
  const linkedinUrl = socialLinks?.linkedin || PROFILE.linkedinUrl;
  const email = about?.site.contactEmail || PROFILE.email;

  const heroDescription = about?.site.siteDescription || PROFILE.summary;

  const heroActions = (
    <>
      <Button asChild size="lg" variant="accent" className="h-11 rounded-lg px-6">
        <Link href={ROUTES.contact}>
          Get in touch
          <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
        </Link>
      </Button>
      <Button asChild variant="outline" size="lg" className="h-11 rounded-lg bg-card/60 px-5 backdrop-blur-md">
        <Link href={ROUTES.projects}>View projects</Link>
      </Button>
      {githubUrl ? (
        <Button asChild variant="ghost" size="lg" className="h-11 rounded-lg px-4">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </Button>
      ) : null}
      {linkedinUrl ? (
        <Button asChild variant="ghost" size="lg" className="h-11 rounded-lg px-4">
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </Button>
      ) : (
        <Button asChild variant="ghost" size="lg" className="h-11 rounded-lg px-4">
          <a href={`mailto:${email}`}>Email</a>
        </Button>
      )}
    </>
  );

  const hasCmsSections = (about?.sections.length ?? 0) > 0;

  return (
    <>
      <JsonLd
        data={[
          buildPersonSchema(site),
          buildBreadcrumbSchema([
            { name: 'Home', path: ROUTES.home },
            { name: 'About', path: ROUTES.about },
          ]),
        ]}
      />
      <PageHero
        eyebrow={`${PROFILE.role} · ${PROFILE.experienceYears}`}
        title={PROFILE.name}
        description={heroDescription}
        actions={heroActions}
      />

      {hasCmsSections ? (
        <div className="pt-12">
          <AboutPageSections sections={about!.sections} />
        </div>
      ) : (
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:pb-24">
          <AboutIntro title="About me" body={PROFILE.summary} />

          <div className="mx-auto max-w-4xl space-y-12">
            <AboutTimelineSection
              title="Experience"
              kind="experience"
              entries={PROFILE.experience.map((item) => ({
                role: item.role,
                organization: item.company,
                period: `${item.period} · ${item.location}`,
                content: item.highlights.join('\n'),
              }))}
            />

            <AboutTimelineSection
              title="Education & Certifications"
              kind="education"
              entries={PROFILE.education.map((edu, index) => ({
                role: edu.degree,
                organization: edu.institution,
                period: edu.period,
                content:
                  index === 0
                    ? `Certifications: ${PROFILE.certifications.join('; ')}`
                    : '',
              }))}
            />
          </div>

          <AboutCtaBand />
        </div>
      )}
    </>
  );
}
