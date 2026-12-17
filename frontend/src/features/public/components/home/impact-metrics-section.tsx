import { SpatialStagger, SpatialStaggerItem } from '@/components/3d/spatial-reveal';
import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import { PROFILE } from '@/config/profile';

export function ImpactMetricsSection() {
  return (
    <section className="container mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SpatialStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.impactMetrics.map((metric) => (
          <SpatialStaggerItem key={metric.label}>
            <Tilt3DCard className="p-5 sm:p-6">
              <div className="flex h-full flex-col justify-between gap-3">
                <p className="font-mono text-xs text-muted-foreground">{metric.label}</p>
                <p className="text-3xl font-medium tracking-tight text-foreground tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">{metric.detail}</p>
              </div>
            </Tilt3DCard>
          </SpatialStaggerItem>
        ))}
      </SpatialStagger>
    </section>
  );
}
