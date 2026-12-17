'use client';

import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { ErrorState } from '@/components/common/error-state';
import { Loader } from '@/components/common/loader';
import { useLeadStats } from '@/features/leads/hooks/use-leads';
import { cn } from '@/lib/utils';

interface LeadStatsWidgetsProps {
  className?: string;
  compact?: boolean;
}

const widgets = [
  { key: 'total', label: 'Total leads', field: 'total' as const, suffix: '' },
  { key: 'new', label: 'New leads', field: 'newLeads' as const, suffix: '' },
  { key: 'conversion', label: 'Conversion rate', field: 'conversionRate' as const, suffix: '%' },
  { key: 'monthly', label: 'Monthly leads', field: 'monthlyLeads' as const, suffix: '' },
];

export function LeadStatsWidgets({ className, compact = false }: LeadStatsWidgetsProps) {
  const { data, isLoading, isError, refetch } = useLeadStats();

  if (isLoading) return <Loader label="Loading lead stats..." className={className} />;
  if (isError) {
    return (
      <ErrorState
        title="Failed to load stats"
        onRetry={() => void refetch()}
        className={className}
      />
    );
  }

  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 xl:grid-cols-4', className)}>
      {widgets.map((widget) => {
        const value = data?.[widget.field] ?? 0;

        return (
          <Tilt3DCard
            key={widget.key}
            maxTilt={compact ? 2.5 : 3.5}
            elevate={false}
            className="p-5"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-muted-foreground">{widget.label}</p>
              <p className="text-3xl font-medium tracking-tight text-foreground tabular-nums">
                {value}
                {widget.suffix}
              </p>
            </div>
          </Tilt3DCard>
        );
      })}
    </div>
  );
}
