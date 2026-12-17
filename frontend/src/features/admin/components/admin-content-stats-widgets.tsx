'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { ErrorState } from '@/components/common/error-state';
import { Loader } from '@/components/common/loader';
import { MODULE_PERMISSIONS } from '@/constants/permissions';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/features/auth/providers/auth-provider';
import { useBlogPosts } from '@/features/blog/hooks/use-blog';
import { useProjects } from '@/features/projects/hooks/use-projects';
import { cn } from '@/lib/utils';

interface AdminContentStatsWidgetsProps {
  className?: string;
}

export function AdminContentStatsWidgets({ className }: AdminContentStatsWidgetsProps) {
  const { hasPermission } = useAuth();
  const canViewProjects = hasPermission(MODULE_PERMISSIONS.projects.read);
  const canViewBlog = hasPermission(MODULE_PERMISSIONS.blog.read);

  const projectsQuery = useProjects({ page: 1, limit: 1 }, canViewProjects);
  const blogQuery = useBlogPosts({ page: 1, limit: 1 }, canViewBlog);

  if (!canViewProjects && !canViewBlog) {
    return null;
  }

  const isLoading =
    (canViewProjects && projectsQuery.isLoading) || (canViewBlog && blogQuery.isLoading);
  const isError =
    (canViewProjects && projectsQuery.isError) || (canViewBlog && blogQuery.isError);

  if (isLoading) {
    return <Loader label="Loading content stats..." className={className} />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load content stats"
        className={className}
        onRetry={() => {
          if (canViewProjects) void projectsQuery.refetch();
          if (canViewBlog) void blogQuery.refetch();
        }}
      />
    );
  }

  const widgets = [
    canViewProjects
      ? {
          key: 'projects',
          label: 'CMS Projects',
          value: projectsQuery.data?.pagination.total ?? 0,
          href: ROUTES.admin.projects,
        }
      : null,
    canViewBlog
      ? {
          key: 'blog',
          label: 'Blog Posts',
          value: blogQuery.data?.pagination.total ?? 0,
          href: ROUTES.admin.blog,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    value: number;
    href: string;
  }>;

  return (
    <div className={cn('grid gap-4 sm:grid-cols-2', className)}>
      {widgets.map((widget) => (
        <Link key={widget.key} href={widget.href} className="block">
          <Tilt3DCard maxTilt={2.5} className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-muted-foreground">{widget.label}</p>
                <p className="text-3xl font-medium tracking-tight text-foreground tabular-nums">
                  {widget.value}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
          </Tilt3DCard>
        </Link>
      ))}
    </div>
  );
}
