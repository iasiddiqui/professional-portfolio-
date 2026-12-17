import { SpatialReveal } from '@/components/3d/spatial-reveal';
import { PROFILE } from '@/config/profile';

interface AboutIntroProps {
  title: string;
  body: string;
}

export function AboutIntro({ title, body }: AboutIntroProps) {
  const paragraphs = body
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <SpatialReveal>
      <section className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-2 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">{title}</h2>
          <p className="font-mono text-xs text-muted-foreground">
            {PROFILE.location}, {PROFILE.country}
          </p>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    </SpatialReveal>
  );
}
