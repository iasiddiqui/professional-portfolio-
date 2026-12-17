'use client';

import { AdminNavItemLink } from '@/features/admin/components/admin-nav-item';
import type { AdminNavSection } from '@/types/admin.types';
import { cn } from '@/lib/utils';

interface AdminNavSectionProps {
  section: AdminNavSection;
  collapsed?: boolean;
  onNavigate?: () => void;
  isFirst?: boolean;
}

export function AdminNavSectionGroup({
  section,
  collapsed = false,
  onNavigate,
  isFirst = false,
}: AdminNavSectionProps) {
  return (
    <div className={cn(!isFirst && 'mt-6')}>
      {section.title && !collapsed ? (
        <p className="mb-2 px-3 text-xs font-medium text-muted-foreground">
          {section.title}
        </p>
      ) : null}
      <div className={cn('space-y-0.5', collapsed && section.title && 'pt-2')}>
        {section.items.map((item) => (
          <AdminNavItemLink
            key={item.id}
            item={item}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}
