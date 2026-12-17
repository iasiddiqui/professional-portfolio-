'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import type { AdminNavItem } from '@/types/admin.types';

interface AdminNavItemProps {
  item: AdminNavItem;
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function AdminNavItemLink({ item, collapsed = false, onNavigate }: AdminNavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        'relative flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors duration-150',
        isActive
          ? 'bg-secondary text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
          : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
        collapsed && 'justify-center px-0'
      )}
      title={collapsed ? item.label : undefined}
    >
      {isActive && !collapsed ? (
        <span
          className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-accent"
          aria-hidden
        />
      ) : null}
      <Icon
        className={cn('h-4 w-4 shrink-0', isActive ? 'text-accent' : 'text-muted-foreground')}
        strokeWidth={1.5}
      />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge ? (
            <span className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
              {item.badge}
            </span>
          ) : null}
        </>
      )}
    </Link>
  );
}
