'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

interface SpatialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SpatialReveal({ children, className, delay = 0 }: SpatialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.div
        initial={{ opacity: 0, y: 14, rotateX: 5, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay, ease: EASE_CURVE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SpatialStaggerProps {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
}

export function SpatialStagger({
  children,
  className,
  staggerMs = 50,
}: SpatialStaggerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerMs / 1000,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpatialStaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.4, ease: EASE_CURVE },
        },
      }}
      className={cn('h-full', className)}
    >
      {children}
    </motion.div>
  );
}
