'use client';

import { useState } from 'react';

import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { EmptyState } from '@/components/common/empty-state';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AnalyticsModuleShell } from '@/features/admin/components/module-shells';
import {
  ANALYTICS_MODULE_CONFIG,
  ANALYTICS_RANGE_OPTIONS,
} from '@/features/analytics/config/analytics.config';
import { useAnalyticsOverview } from '@/features/analytics/hooks/use-analytics';
import { formatVisitorCount } from '@/features/public/utils/format-visitor-count';
import { cn } from '@/lib/utils';

export function AnalyticsModuleView() {
  const [range, setRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const { data, isLoading, isError } = useAnalyticsOverview({ range });

  const stats = [
    { label: 'Visitors', value: data?.visitors ?? 0 },
    { label: 'Page views', value: data?.pageViews ?? 0 },
    { label: 'Contact requests', value: data?.contactRequests ?? 0 },
    { label: 'Downloads', value: data?.downloads ?? 0 },
  ] as const;

  const topPaths = data?.topPaths ?? [];
  const maxViews = topPaths.reduce((max, item) => Math.max(max, item.count), 1);

  return (
    <AnalyticsModuleShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-medium tracking-tight text-foreground">
              {ANALYTICS_MODULE_CONFIG.title}
            </h2>
            <p className="text-sm text-muted-foreground">{ANALYTICS_MODULE_CONFIG.description}</p>
          </div>
          <Select value={range} onValueChange={(value) => setRange(value as typeof range)}>
            <SelectTrigger className="w-[180px] rounded-lg">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              {ANALYTICS_RANGE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Loading analytics...
            </CardContent>
          </Card>
        ) : isError ? (
          <EmptyState
            title="Unable to load analytics"
            description="Check that the API is running and you have permission to view analytics."
          />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value }) => (
                <Tilt3DCard key={label} maxTilt={2.5} elevate={false} className="p-5">
                  <div className="space-y-1.5">
                    <p className="font-mono text-xs text-muted-foreground">{label}</p>
                    <p className="text-3xl font-medium tracking-tight text-foreground tabular-nums">
                      {formatVisitorCount(value)}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h3 className="text-base font-medium text-foreground">Top pages</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Most viewed paths in the selected period
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {topPaths.length} routes
                </span>
              </div>

              {topPaths.length ? (
                <ul className="space-y-3.5">
                  {topPaths.map((item, index) => {
                    const widthPct = Math.max(4, Math.round((item.count / maxViews) * 100));
                    return (
                      <li key={item.path} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-4 text-sm">
                          <span className="truncate font-mono text-xs text-foreground">
                            {item.path}
                          </span>
                          <span className="shrink-0 font-mono text-xs font-medium text-foreground tabular-nums">
                            {formatVisitorCount(item.count)}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className={cn(
                              'h-full rounded-full transition-[width] duration-300',
                              index === 0 ? 'bg-accent' : 'bg-foreground/35'
                            )}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No page views recorded yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </AnalyticsModuleShell>
  );
}
