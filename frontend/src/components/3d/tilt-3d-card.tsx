'use client';

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';

import { cn } from '@/lib/utils';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  elevate?: boolean;
}

const SPRING_CONFIG = { stiffness: 260, damping: 24, mass: 0.6 };

export function Tilt3DCard({
  children,
  className,
  maxTilt = 5,
  elevate = true,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const smoothX = useSpring(pointerX, SPRING_CONFIG);
  const smoothY = useSpring(pointerY, SPRING_CONFIG);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${sheenX} ${sheenY}, color-mix(in oklab, var(--accent) 12%, transparent), transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(Math.max(0, Math.min(1, x)));
    pointerY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          'glass-panel rounded-2xl transition-colors duration-150 hover:border-accent/40',
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={elevate ? { y: -3 } : undefined}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'glass-panel group relative h-full rounded-2xl transition-colors duration-200 hover:border-accent/35',
          className
        )}
      >
        <motion.div
          aria-hidden
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
        <div className="relative h-full" style={{ transform: 'translateZ(8px)' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
