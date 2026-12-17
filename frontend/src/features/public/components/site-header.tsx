'use client';

import { Github, Linkedin, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { ThemeToggle } from '@/components/common/theme-toggle';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { publicNavigation } from '@/features/public/config/navigation';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  siteName?: string;
  socialLinks?: Record<string, string> | null;
}

export function SiteHeader({ siteName = PROFILE.name, socialLinks }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const mobileNavId = 'mobile-primary-navigation';
  const githubUrl = socialLinks?.github || PROFILE.githubUrl;
  const linkedinUrl = socialLinks?.linkedin || PROFILE.linkedinUrl;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={ROUTES.home}
          className="min-w-0 truncate text-base font-medium tracking-tight text-foreground"
        >
          {siteName}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {publicNavigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150',
                  active
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {githubUrl ? (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden h-9 w-9 text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </Button>
          ) : null}

          {linkedinUrl ? (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden h-9 w-9 text-muted-foreground hover:text-foreground sm:inline-flex"
            >
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </Button>
          ) : null}

          <ThemeToggle />

          <Link
            href={ROUTES.login}
            className="hidden px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-block"
          >
            Login
          </Link>

          <Button asChild size="sm" variant="accent" className="hidden h-9 rounded-lg px-4 md:inline-flex">
            <Link href={ROUTES.contact}>Hire me</Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={mobileNavId}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <nav
            id={mobileNavId}
            className="container mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Primary"
          >
            {publicNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
              <div className="flex items-center gap-3 px-1 pb-2 text-xs text-muted-foreground">
                {githubUrl ? (
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    GitHub
                  </a>
                ) : null}
                {linkedinUrl ? (
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    LinkedIn
                  </a>
                ) : null}
              </div>
              <Button asChild variant="accent" className="h-10 rounded-lg">
                <Link href={ROUTES.contact} onClick={() => setOpen(false)}>
                  Hire me
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-10 rounded-lg">
                <Link href={ROUTES.login} onClick={() => setOpen(false)}>
                  Login
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
