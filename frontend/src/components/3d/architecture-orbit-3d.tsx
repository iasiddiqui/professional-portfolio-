'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

import { cn } from '@/lib/utils';

interface LayerItem {
  id: string;
  index: string;
  title: string;
  role: string;
  summary: string;
  stack: string[];
  metric: string;
}

const ARCHITECTURE_LAYERS: LayerItem[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Client & Interface',
    role: 'Next.js · React · TypeScript',
    summary:
      '80+ page operational interfaces with virtualized tables, role-based dashboards, Zustand/Redux state, and responsive cross-device UI.',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Redux', 'Zustand', 'Tailwind CSS', 'Material UI'],
    metric: '80+ pages shipped',
  },
  {
    id: 'backend',
    index: '02',
    title: 'Services & Integrations',
    role: 'Node.js · Express · Python FastAPI',
    summary:
      'REST, GraphQL, and XML marketplace connectors, JWT/RBAC security middleware, rate limiting, and freight carrier automation.',
    stack: ['Node.js', 'Express.js', 'FastAPI', 'GraphQL', 'REST APIs', 'JWT', 'RBAC'],
    metric: '60,000+ SKUs synced',
  },
  {
    id: 'data',
    index: '03',
    title: 'Data & Cloud Storage',
    role: 'PostgreSQL · MongoDB · AWS S3',
    summary:
      'Consistent relational schemas via Prisma ORM, high-throughput inventory state, object storage pipelines, and automated job scheduling.',
    stack: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'SQL', 'AWS S3', 'Vercel'],
    metric: '500+ orders/mo tracked',
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI & Automation',
    role: 'Groq · Gemini · Playwright',
    summary:
      'Multi-format document extraction (PDF, Word, Excel, PPT, MSG) with model fallback, plus automated SKU mapping and whitelisting.',
    stack: ['Groq API', 'Google Gemini API', 'Playwright', 'Gmail API', 'Inngest'],
    metric: '80%+ time saved',
  },
];

export function ArchitectureOrbit3D() {
  const [activeId, setActiveId] = useState<string>('backend');
  const prefersReducedMotion = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
      {/* 3D Isometric Stacked Glass Layers */}
      <div
        className="glass-panel relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl p-6 sm:min-h-[370px] sm:p-10"
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative w-full max-w-[300px] scale-90 sm:max-w-[340px] sm:scale-100"
          style={{
            transformStyle: 'preserve-3d',
            transform: prefersReducedMotion ? undefined : 'rotateX(50deg) rotateZ(-26deg)',
          }}
        >
          <div className="flex flex-col gap-3.5" style={{ transformStyle: 'preserve-3d' }}>
            {ARCHITECTURE_LAYERS.map((layer) => {
              const isSelected = layer.id === activeId;
              const zOffset = isSelected ? 24 : 0;

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          z: zOffset,
                          x: isSelected ? 10 : 0,
                          scale: isSelected ? 1.03 : 1,
                        }
                  }
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className={cn(
                    'flex items-center justify-between rounded-xl border px-4 py-3.5 text-left backdrop-blur-xl transition-colors duration-200',
                    isSelected
                      ? 'border-accent/60 bg-accent/15 text-foreground shadow-[0_14px_30px_-14px_rgba(220,38,38,0.28)]'
                      : 'border-border bg-background/70 text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                  )}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">{layer.index}</span>
                    <span className="text-sm font-medium text-foreground">{layer.title}</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {layer.metric}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Layer Detail */}
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const isSelected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors',
                  isSelected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-card text-muted-foreground backdrop-blur-md hover:border-foreground/25 hover:text-foreground'
                )}
              >
                {layer.index} · {layer.title}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeLayer.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-accent">
              Layer {activeLayer.index}
            </span>
            <span className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-foreground tabular-nums">
              {activeLayer.metric}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            {activeLayer.role}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {activeLayer.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
            {activeLayer.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
