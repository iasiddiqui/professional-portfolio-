import type { ReactNode } from 'react';

export function GridBackground({ children }: { children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden border-b border-border/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 linear-grid opacity-35" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
