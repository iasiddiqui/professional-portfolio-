'use client';

import { ArrowUpRight, Plus } from 'lucide-react';
import Link from 'next/link';

import { SpatialReveal, SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/config/profile';
import { MODULE_PERMISSIONS } from '@/constants/permissions';
import { ROUTES } from '@/constants/routes';
import { AdminContentStatsWidgets } from '@/features/admin/components/admin-content-stats-widgets';
import { AdminPageHeader } from '@/features/admin/components/admin-page-header';
import { useAdminNavigation } from '@/features/admin/hooks/use-admin-navigation';
import { useAuth } from '@/features/auth/providers/auth-provider';
import { LeadPipelinePreview } from '@/features/leads/components/lead-pipeline-board';
import { LeadStatsWidgets } from '@/features/leads/components/lead-stats-widgets';

const quickLinks = [
  {
    title: 'Projects',
    description: 'Publish case studies, tech stack, and GitHub links',
    href: ROUTES.admin.projects,
    permission: 'projects:read' as const,
  },
  {
    title: 'About & Experience',
    description: 'Edit career timeline, education, and summary',
    href: ROUTES.admin.about,
    permission: 'knowledgeBase:read' as const,
  },
  {
    title: 'Knowledge Base',
    description: 'Maintain Ask Ishan AI context and skills',
    href: ROUTES.admin.knowledgeBase,
    permission: 'knowledgeBase:read' as const,
  },
  {
    title: 'Blog',
    description: 'Draft and publish engineering articles',
    href: ROUTES.admin.blog,
    permission: 'blog:read' as const,
  },
  {
    title: 'Leads CRM',
    description: 'Track contact, hire-me, and consultation inquiries',
    href: ROUTES.admin.leads,
    permission: 'leads:read' as const,
  },
  {
    title: 'Analytics',
    description: 'Inspect page views, visitors, and downloads',
    href: ROUTES.admin.analytics,
    permission: 'analytics:read' as const,
  },
  {
    title: 'Resume PDF',
    description: 'Upload and activate downloadable resume versions',
    href: ROUTES.admin.resume,
    permission: 'resume:read' as const,
  },
  {
    title: 'Site Settings',
    description: 'Configure social links, SEO defaults, and emails',
    href: ROUTES.admin.settings,
    permission: 'settings:read' as const,
  },
];

export function AdminDashboardOverview() {
  const { user, hasPermission } = useAuth();
  const { flatItems } = useAdminNavigation();
  const canViewLeads = hasPermission(MODULE_PERMISSIONS.leads.read);
  const canWriteLeads = hasPermission(MODULE_PERMISSIONS.leads.write);
  const canViewProjects = hasPermission(MODULE_PERMISSIONS.projects.read);
  const canWriteProjects = hasPermission(MODULE_PERMISSIONS.projects.write);
  const canViewBlog = hasPermission(MODULE_PERMISSIONS.blog.read);
  const showContentStats = canViewProjects || canViewBlog;

  const accessibleLinks = quickLinks.filter((link) =>
    user?.permissions.includes(link.permission)
  );

  return (
    <div className="space-y-10">
      <AdminPageHeader
        title="Dashboard"
        description={`${PROFILE.name} · ${PROFILE.role} (${PROFILE.experienceYears}) · ${flatItems.length} modules`}
        breadcrumbs={[{ label: 'Dashboard' }]}
        actions={
          <>
            <Button asChild variant="outline" size="sm" className="h-9 rounded-lg bg-card/60">
              <Link href={ROUTES.home} target="_blank" rel="noopener noreferrer">
                View portfolio
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </Button>
            {canWriteProjects ? (
              <Button asChild variant="accent" size="sm" className="h-9 rounded-lg">
                <Link href={ROUTES.admin.projectNew}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.5} />
                  New project
                </Link>
              </Button>
            ) : null}
          </>
        }
      />

      <SpatialReveal>
        <div className="glass-panel grid gap-6 rounded-2xl p-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-2">
            <p className="font-mono text-xs text-accent">
              Portfolio sync · {user?.role ?? 'ADMIN'}
            </p>
            <h2 className="text-xl font-medium tracking-tight text-foreground">
              {PROFILE.name} — {PROFILE.experienceYears} Experience
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {PROFILE.githubProjects.length} GitHub repositories, {PROFILE.featuredCaseStudies.length}{' '}
              production case studies, and {PROFILE.certificationList.length} verified certifications.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
              <p className="font-mono text-[11px] text-muted-foreground">GitHub</p>
              <p className="mt-1 text-xl font-medium text-foreground tabular-nums">
                {PROFILE.githubProjects.length}
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block text-xs text-accent hover:underline"
              >
                iasiddiqui
              </a>
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
              <p className="font-mono text-[11px] text-muted-foreground">Certs</p>
              <p className="mt-1 text-xl font-medium text-foreground tabular-nums">
                {PROFILE.certificationList.length}
              </p>
              <span className="mt-1.5 block truncate text-xs text-muted-foreground">
                NextLeap &amp; DSA
              </span>
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
              <p className="font-mono text-[11px] text-muted-foreground">LinkedIn</p>
              <p className="mt-1 text-xl font-medium text-foreground">Live</p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block text-xs text-accent hover:underline"
              >
                Profile
              </a>
            </div>
          </div>
        </div>
      </SpatialReveal>

      {showContentStats ? (
        <section className="space-y-4">
          <h2 className="text-base font-medium tracking-tight text-foreground">Content metrics</h2>
          <AdminContentStatsWidgets />
        </section>
      ) : null}

      {canViewLeads ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium tracking-tight text-foreground">Lead pipeline</h2>
            <Link
              href={ROUTES.admin.leads}
              className="text-sm font-medium text-accent transition-colors hover:underline"
            >
              View all leads
            </Link>
          </div>
          <LeadStatsWidgets compact />
          <div className="pt-2">
            <LeadPipelinePreview canWrite={canWriteLeads} />
          </div>
        </section>
      ) : null}

      {accessibleLinks.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-base font-medium tracking-tight text-foreground">Workspace modules</h2>
          <SpatialStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {accessibleLinks.map((link) => (
              <SpatialStaggerItem key={link.href}>
                <Link href={link.href} className="block h-full">
                  <Tilt3DCard maxTilt={3} className="p-5">
                    <div className="flex h-full flex-col justify-between gap-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground">{link.title}</p>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                </Link>
              </SpatialStaggerItem>
            ))}
          </SpatialStagger>
        </section>
      ) : null}
    </div>
  );
}
