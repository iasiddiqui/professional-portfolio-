import { PROFILE } from '@/config/profile';

interface ContactSidebarProps {
  contactEmail?: string | null;
  socialLinks?: Record<string, string> | null;
}

function formatSocialLabel(key: string): string {
  if (key === 'github') return 'GitHub';
  if (key === 'linkedin') return 'LinkedIn';
  return key.charAt(0).toUpperCase() + key.slice(1);
}

export function ContactSidebar({ contactEmail, socialLinks }: ContactSidebarProps) {
  const email = contactEmail || PROFILE.email;
  const mergedSocials: Record<string, string> = {
    github: PROFILE.githubUrl,
    linkedin: PROFILE.linkedinUrl,
    ...(socialLinks ?? {}),
  };
  const socialEntries = Object.entries(mergedSocials).filter(([, url]) => Boolean(url));

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      <div className="glass-panel rounded-2xl p-6">
        <p className="font-mono text-xs text-accent">Direct contact</p>
        <h2 className="mt-2 text-lg font-medium tracking-tight text-foreground">Reach out anytime</h2>

        <ul className="mt-6 space-y-4">
          <li>
            <p className="font-mono text-xs text-muted-foreground">Email</p>
            <a
              href={`mailto:${email}`}
              className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {email}
            </a>
          </li>

          <li>
            <p className="font-mono text-xs text-muted-foreground">Phone</p>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="mt-1 block font-mono text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {PROFILE.phone}
            </a>
          </li>

          <li>
            <p className="font-mono text-xs text-muted-foreground">Location</p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {PROFILE.location}, {PROFILE.country} · Remote
            </p>
          </li>

          <li>
            <p className="font-mono text-xs text-muted-foreground">Availability</p>
            <p className="mt-1 text-sm font-medium text-foreground">
              Full-time &amp; contract · Worldwide
            </p>
          </li>

          <li>
            <p className="font-mono text-xs text-muted-foreground">Response time</p>
            <p className="mt-1 text-sm font-medium text-foreground">Within one business day</p>
          </li>
        </ul>
      </div>

      {socialEntries.length > 0 ? (
        <div className="glass-panel rounded-2xl p-6">
          <p className="font-mono text-xs text-muted-foreground">Profiles</p>
          <ul className="mt-3 space-y-2">
            {socialEntries.map(([key, url]) => (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/90 transition-colors hover:text-accent"
                >
                  {formatSocialLabel(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="glass-panel rounded-2xl p-5 text-sm leading-relaxed text-muted-foreground">
        Typical engagements include full-stack Next.js/Node.js applications, Python/FastAPI
        microservices, third-party API integrations, and AI automation pipelines.
      </div>
    </aside>
  );
}
