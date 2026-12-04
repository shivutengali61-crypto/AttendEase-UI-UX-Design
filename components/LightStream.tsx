'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Continuous vertical glowing lime light conduit running down the spine of the page.
 * A subtle scroll-linked pulse glides down the beam using compositor-only transforms.
 */
export function LightStream() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  // Translate a glowing pulse down the viewport height as the page scrolls
  const pulseY = useTransform(smoothProgress, [0, 1], ['0vh', '84vh']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 z-0 -translate-x-1/2 flex flex-col items-center overflow-hidden"
    >
      {/* Core subtle spine hairline */}
      <div className="h-full w-px bg-gradient-to-b from-transparent via-[#5B7A00]/25 to-transparent dark:via-[#C8FF00]/20" />

      {/* Soft ambient lime halo */}
      <div className="absolute inset-y-0 w-10 bg-gradient-to-b from-transparent via-[#C8FF00]/[0.03] to-transparent blur-md dark:via-[#C8FF00]/[0.05]" />

      {/* Scroll-linked traveling pulse */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ y: pulseY }}
          className="absolute top-0 flex flex-col items-center will-change-transform"
        >
          <div className="h-28 w-[2px] rounded-full bg-gradient-to-b from-transparent via-[#7BA300] to-transparent dark:via-[#C8FF00]" />
          <div className="absolute top-8 h-12 w-6 rounded-full bg-[#C8FF00]/30 blur-lg dark:bg-[#C8FF00]/45" />
        </motion.div>
      )}
    </div>
  );
}
