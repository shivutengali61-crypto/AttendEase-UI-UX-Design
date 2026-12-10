'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MechanicalFocusProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Enters blurred (8px), slightly scaled down (0.97), and vertically offset,
 * snapping cleanly into focus using a damped mechanical spring curve.
 */
export function MechanicalFocus({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: MechanicalFocusProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = {
    opacity: 0,
    filter: 'blur(8px)',
    scale: 0.97,
    y: 18,
  };

  const settled = {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    y: 0,
  };

  const transition = {
    type: 'spring' as const,
    stiffness: 260,
    damping: 28,
    delay,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={settled}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={settled}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
