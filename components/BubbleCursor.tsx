'use client';

import React, { useEffect, useRef } from 'react';
import {
  type CursorBubbleParticle,
  createCursorBubble,
  shouldEnableBubbleCursor,
  stepCursorBubbles,
} from '@/lib/portfolio-logic';

/**
 * Lightweight, non-blocking 2D canvas bubble cursor effect.
 * - Spawns subtle glowing acid-lime bubbles around the pointer on mouse movement.
 * - Smoothly trails the cursor, gently expands, and fades out.
 * - Strictly pointer-events-none so clicks, links, buttons, and scrolling are never blocked.
 * - Automatically disabled on coarse/touch pointers and when prefers-reduced-motion is active.
 * - Runs on-demand (stops requestAnimationFrame when idle and all particles have faded).
 */
export function BubbleCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');

    const checkEnabled = () =>
      shouldEnableBubbleCursor({
        prefersReducedMotion: reducedMotionQuery.matches,
        isCoarsePointer: coarsePointerQuery.matches || navigator.maxTouchPoints > 0 && !window.matchMedia('(any-pointer: fine)').matches,
      });

    let isEnabled = checkEnabled();
    canvas.dataset.active = String(isEnabled);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: CursorBubbleParticle[] = [];
    let nextId = 1;
    let rafId: number | null = null;
    let lastTime = 0;
    let pointerX = -100;
    let pointerY = -100;
    let smoothX = -100;
    let smoothY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let pointerVisible = false;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const renderFrame = (now: number) => {
      const dt = lastTime ? now - lastTime : 16;
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (!isEnabled) {
        particles = [];
        canvas.dataset.bubbleCount = '0';
        rafId = null;
        return;
      }

      // Smoothly interpolate follower halo toward pointer
      if (pointerVisible) {
        smoothX += (pointerX - smoothX) * 0.28;
        smoothY += (pointerY - smoothY) * 0.28;

        const isDark = document.documentElement.classList.contains('dark');
        const haloGradient = ctx.createRadialGradient(
          smoothX,
          smoothY,
          1,
          smoothX,
          smoothY,
          22
        );
        if (isDark) {
          haloGradient.addColorStop(0, 'rgba(200, 255, 0, 0.22)');
          haloGradient.addColorStop(0.55, 'rgba(200, 255, 0, 0.07)');
          haloGradient.addColorStop(1, 'rgba(200, 255, 0, 0)');
        } else {
          haloGradient.addColorStop(0, 'rgba(91, 122, 0, 0.2)');
          haloGradient.addColorStop(0.55, 'rgba(91, 122, 0, 0.06)');
          haloGradient.addColorStop(1, 'rgba(91, 122, 0, 0)');
        }

        ctx.beginPath();
        ctx.fillStyle = haloGradient;
        ctx.arc(smoothX, smoothY, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      particles = stepCursorBubbles(particles, dt);
      const isDark = document.documentElement.classList.contains('dark');

      for (const bubble of particles) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);

        const fillAlpha = bubble.alpha * (isDark ? 0.36 : 0.26);
        const strokeAlpha = bubble.alpha * (isDark ? 0.85 : 0.65);

        ctx.fillStyle = isDark
          ? `rgba(200, 255, 0, ${fillAlpha.toFixed(3)})`
          : `rgba(110, 148, 0, ${fillAlpha.toFixed(3)})`;
        ctx.strokeStyle = isDark
          ? `rgba(200, 255, 0, ${strokeAlpha.toFixed(3)})`
          : `rgba(91, 122, 0, ${strokeAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      canvas.dataset.bubbleCount = String(particles.length);

      const stillSettling =
        pointerVisible && Math.hypot(pointerX - smoothX, pointerY - smoothY) > 0.4;

      if (particles.length > 0 || stillSettling) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const ensureLoopRunning = () => {
      if (rafId === null && isEnabled) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      isEnabled = checkEnabled();
      canvas.dataset.active = String(isEnabled);
      if (!isEnabled) return;

      const x = event.clientX;
      const y = event.clientY;

      if (!pointerVisible) {
        smoothX = x;
        smoothY = y;
        lastSpawnX = x;
        lastSpawnY = y;
        pointerVisible = true;
      }

      pointerX = x;
      pointerY = y;

      const movedDist = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (movedDist >= 10) {
        lastSpawnX = x;
        lastSpawnY = y;

        const jitterX = (Math.random() - 0.5) * 8;
        const jitterY = (Math.random() - 0.5) * 8;
        const bubble = createCursorBubble(nextId++, x + jitterX, y + jitterY, Math.random());

        // Cap active bubbles to keep rendering ultra-lightweight
        if (particles.length >= 28) {
          particles = particles.slice(particles.length - 27);
        }
        particles.push(bubble);
        canvas.dataset.bubbleCount = String(particles.length);
      }

      ensureLoopRunning();
    };

    const handleMouseLeave = () => {
      pointerVisible = false;
    };

    const handleMediaChange = () => {
      isEnabled = checkEnabled();
      canvas.dataset.active = String(isEnabled);
      if (!isEnabled && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        particles = [];
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    reducedMotionQuery.addEventListener('change', handleMediaChange);
    coarsePointerQuery.addEventListener('change', handleMediaChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      reducedMotionQuery.removeEventListener('change', handleMediaChange);
      coarsePointerQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="bubble-cursor-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
