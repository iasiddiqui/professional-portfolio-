import Link from 'next/link';

import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { VisitorCount } from '@/features/public/components/visitor-count';
import { publicNavigation } from '@/features/public/config/navigation';

interface SiteFooterProps {
  siteName?: string;
  contactEmail?: string | null;
  socialLinks?: Record<string, string> | null;
}

export function SiteFooter({
  siteName = PROFILE.name,
  contactEmail = PROFILE.email,
  socialLinks,
}: SiteFooterProps) {
  const email = contactEmail || PROFILE.email;
  const mergedSocials: Record<string, string> = {
    github: PROFILE.githubUrl,
    linkedin: PROFILE.linkedinUrl,
    ...(socialLinks ?? {}),
  };
  const socialEntries = Object.entries(mergedSocials).filter(([, href]) => Boolean(href));

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-xl">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.35fr_1fr]">
          <div className="space-y-3">
            <Link href={ROUTES.home} className="inline-block text-lg font-medium tracking-tight text-foreground">
              {siteName}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Software Developer with {PROFILE.experienceYears.toLowerCase()} of experience building
              production React, Next.js, Node.js, Python/FastAPI, and PostgreSQL systems.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-muted-foreground">
              <a
                href={`mailto:${email}`}
                className="text-foreground transition-colors hover:text-accent"
              >
                {email}
              </a>
              <span aria-hidden>·</span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="font-mono text-xs transition-colors hover:text-foreground"
              >
                {PROFILE.phone}
              </a>
              <span aria-hidden>·</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="mb-3 font-mono text-xs text-muted-foreground">Navigation</p>
              <ul className="space-y-2">
                {publicNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs text-muted-foreground">Profiles</p>
              <ul className="space-y-2">
                {socialEntries.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm capitalize text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label === 'github' ? 'GitHub' : label === 'linkedin' ? 'LinkedIn' : label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href={ROUTES.resume}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Resume
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteName}
          </p>
          <VisitorCount />
        </div>
      </div>
    </footer>
  );
}
