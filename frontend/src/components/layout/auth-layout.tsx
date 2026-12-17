import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { FadeIn } from '@/components/animations/fade-in';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div aria-hidden className="pointer-events-none absolute inset-0 linear-grid opacity-30" />

      <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
        <Link
          href={ROUTES.home}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to {PROFILE.shortName}
        </Link>
      </div>

      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <FadeIn className="relative z-10 w-full max-w-md">{children}</FadeIn>
    </div>
  );
}
