'use client';

import { ExternalLink, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { ROUTES } from '@/constants/routes';
import { AdminNavSectionGroup } from '@/features/admin/components/admin-nav-section';
import { useAdminNavigation } from '@/features/admin/hooks/use-admin-navigation';
import { useAuth } from '@/features/auth/providers/auth-provider';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/store/ui.store';
import { getInitials } from '@/utils/string';

interface AdminSidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function AdminSidebar({ collapsed = false, onNavigate, className }: AdminSidebarProps) {
  const { sections } = useAdminNavigation();
  const { user } = useAuth();
  const { toggleSidebar, isSidebarOpen } = useUiStore();

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-card transition-[width] duration-200',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-border',
          collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-4'
        )}
      >
        {!collapsed ? (
          <Link
            href={ROUTES.admin.dashboard}
            className="flex min-w-0 items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
            onClick={onNavigate}
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
            <span className="truncate">{PROFILE.shortName} · Admin</span>
          </Link>
        ) : (
          <Link
            href={ROUTES.admin.dashboard}
            className="sr-only"
            onClick={onNavigate}
            aria-label="Admin dashboard"
          >
            Dashboard
          </Link>
        )}

        <Button
          variant="ghost"
          size="icon"
          className={cn(
            'h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground',
            collapsed && 'h-9 w-9'
          )}
          onClick={toggleSidebar}
          title={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
          )}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {sections.map((section, index) => (
          <AdminNavSectionGroup
            key={section.id}
            section={section}
            collapsed={collapsed}
            onNavigate={onNavigate}
            isFirst={index === 0}
          />
        ))}
      </nav>

      <div className={cn('space-y-3 border-t border-border p-3', collapsed && 'flex flex-col items-center')}>
        {!collapsed ? (
          <Link
            href={ROUTES.home}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center justify-between rounded-lg border border-border bg-background px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
          >
            <span>View live portfolio</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        ) : null}

        {!collapsed && user ? (
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-2.5 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-medium text-accent-foreground">
              {getInitials(user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
              <p className="truncate font-mono text-[11px] text-muted-foreground">{user.role}</p>
            </div>
          </div>
        ) : collapsed && user ? (
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-medium text-accent-foreground"
            title={user.name}
          >
            {getInitials(user.name)}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
