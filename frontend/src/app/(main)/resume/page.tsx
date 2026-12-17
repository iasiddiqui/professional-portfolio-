import type { Metadata } from 'next';

import { JsonLd } from '@/components/seo/json-ld';
import { PROFILE } from '@/config/profile';
import { PageHero } from '@/features/public/components/page-hero';
import { InteractiveResume } from '@/features/public/components/resume/interactive-resume';
import { ResumeViewer } from '@/features/public/components/resume/resume-viewer';
import { ROUTES } from '@/constants/routes';
import { resolveMediaUrl } from '@/lib/media-url';
import { publicApi } from '@/lib/public-api';
import { buildBreadcrumbSchema } from '@/lib/seo/json-ld';
import { createStaticPageMetadata } from '@/lib/seo/page-metadata';

export async function generateMetadata(): Promise<Metadata> {
  return createStaticPageMetadata(
    ROUTES.resume,
    'Resume',
    `${PROFILE.name} — ${PROFILE.role} (${PROFILE.experienceYears} experience) resume and engineering background.`
  );
}

export default async function ResumePage() {
  const [resume, site] = await Promise.all([
    publicApi.getResume().catch(() => null),
    publicApi.getSite().catch(() => null),
  ]);

  const fileUrl = resume ? resolveMediaUrl(resume.fileUrl) : null;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: ROUTES.home },
          { name: 'Resume', path: ROUTES.resume },
        ])}
      />
      <PageHero
        eyebrow="Curriculum vitae"
        title="Experience & engineering background"
        description={`${PROFILE.experienceYears} building production web applications, REST/GraphQL APIs, Python/FastAPI microservices, and AI automation tools.`}
      />

      <section className="container mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 sm:pb-24">
        {resume && fileUrl ? (
          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10">
            <ResumeViewer resume={resume} fileUrl={fileUrl} />
          </div>
        ) : null}

        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <InteractiveResume
            githubUrl={site?.socialLinks?.github}
            linkedinUrl={site?.socialLinks?.linkedin}
          />
        </div>
      </section>
    </>
  );
}
