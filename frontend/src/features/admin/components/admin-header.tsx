'use client';

import { ExternalLink, LogOut, Menu } from 'lucide-react';
import Link from 'next/link';

import { ThemeToggle } from '@/components/common/theme-toggle';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/providers/auth-provider';
import { useUiStore } from '@/store/ui.store';

export function AdminHeader() {
  const { user, logout } = useAuth();
  const { setMobileNavOpen } = useUiStore();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md md:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </Button>
        <div className="hidden items-center gap-2.5 md:flex">
          <span className="font-mono text-xs text-muted-foreground">Workspace</span>
          <span className="text-border">/</span>
          <p className="text-sm font-medium text-foreground">{PROFILE.name}</p>
          {user ? (
            <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {user.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm" className="hidden h-8 rounded-lg px-3 sm:inline-flex">
          <Link href={ROUTES.home} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
            Live site
          </Link>
        </Button>
        <ThemeToggle />
        <Button
          variant="outline"
          size="sm"
          className="h-8 rounded-lg px-3"
          onClick={() => void logout()}
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
