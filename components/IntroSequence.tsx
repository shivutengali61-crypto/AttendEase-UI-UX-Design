'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface IntroSequenceProps {
  onComplete?: () => void;
}

/**
 * Signature page-load sequence:
 * A centered glowing acid-lime circular ring counts 00 -> 100 in monospace,
 * then scales down and glides toward the top-left brand emblem as the page reveals.
 * Automatically skipped when ?autostart=1 or prefers-reduced-motion is active.
 */
export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'counting' | 'docking' | 'done'>('done');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const skipIntro = params.get('autostart') === '1' || Boolean(prefersReducedMotion);

    if (skipIntro) {
      onComplete?.();
      return;
    }

    let frameId = 0;
    let dockTimerId = 0;
    const startTime = performance.now();
    const countDuration = 680;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / countDuration) * 100));
      setProgress(pct);

      if (pct < 100) {
        setPhase('counting');
        frameId = requestAnimationFrame(tick);
      } else {
        setPhase('docking');
        dockTimerId = window.setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, 460);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(dockTimerId);
    };
  }, [prefersReducedMotion, onComplete]);

  const circumference = 2 * Math.PI * 44;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'docking' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 1, x: 0, y: 0 }}
            animate={
              phase === 'docking'
                ? {
                    scale: 0.28,
                    x: '-42vw',
                    y: '-44vh',
                    opacity: 0.25,
                  }
                : { scale: 1, x: 0, y: 0, opacity: 1 }
            }
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            className="relative flex h-32 w-32 items-center justify-center"
          >
            {/* Ambient lime aura */}
            <div className="absolute inset-0 rounded-full bg-[#C8FF00]/20 blur-2xl" />

            {/* Precision circular ring */}
            <svg
              className="h-28 w-28 -rotate-90"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2.5"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#C8FF00"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>

            <span className="absolute font-mono text-lg font-medium tracking-tight text-[#FFFFFF] tabular-nums">
              {String(progress).padStart(2, '0')}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
