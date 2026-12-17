import { Tilt3DCard } from '@/components/3d/tilt-3d-card';
import type { PublicService } from '@/features/public/types/public.types';
import { ContentRenderer } from '@/features/public/components/content-renderer';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  service: PublicService;
  index: number;
  className?: string;
}

export function ServiceCard({ service, index, className }: ServiceCardProps) {
  return (
    <Tilt3DCard className={cn('p-6', className)}>
      <article className="h-full space-y-3">
        <span className="inline-block font-mono text-xs text-accent tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="text-lg font-medium tracking-tight text-foreground">{service.title}</h3>
        <ContentRenderer content={service.content} className="text-sm text-muted-foreground" />
      </article>
    </Tilt3DCard>
  );
}
