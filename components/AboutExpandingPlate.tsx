'use client';

import React, { useRef } from 'react';
import { GraduationCap, MapPin, Layers } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROFILE } from '@/data/portfolio';

/**
 * Mid-Page Expanding Plate anchored directly on the central vertical light stream.
 * Unfolds smoothly outward from behind the central SK emblem as the user scrolls
 * into the About Me & Education section.
 */
export function AboutExpandingPlate() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smoothly expand as section enters view, hold crisp in center, subtly taper past
  const rawScaleX = useTransform(scrollYProgress, [0.05, 0.28, 0.78, 0.96], [0.91, 1, 1, 0.94]);
  const rawScaleY = useTransform(scrollYProgress, [0.05, 0.28, 0.78, 0.96], [0.97, 1, 1, 0.98]);
  const rawOpacity = useTransform(scrollYProgress, [0.02, 0.22, 0.85, 0.98], [0.65, 1, 1, 0.8]);

  const scaleX = useSpring(rawScaleX, { stiffness: 240, damping: 28 });
  const scaleY = useSpring(rawScaleY, { stiffness: 240, damping: 28 });
  const opacity = useSpring(rawOpacity, { stiffness: 240, damping: 28 });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Central Emblem Anchored Directly on the Vertical Light Stream */}
      <div className="mb-6 flex flex-col items-center">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#5B7A00] bg-white font-mono text-sm font-semibold text-[#0A0B0D] shadow-[0_0_24px_rgba(200,255,0,0.22)] dark:border-[#C8FF00] dark:bg-[#050505] dark:text-[#C8FF00] dark:shadow-[0_0_28px_rgba(200,255,0,0.3)]">
          {PROFILE.initials}
        </div>
      </div>

      {/* Expanding Architectural Plate */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scaleX,
                scaleY,
                opacity,
                transformOrigin: 'center center',
              }
        }
        className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-colors dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-10 will-change-transform"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: About Me */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
              01. About Me
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-3xl">
              Building practical AI systems and dependable web software.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525866] dark:text-[#8E9299]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Core Focus Pillars — Clean Unboxed Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-black/[0.08] pt-6 dark:border-white/[0.08] sm:grid-cols-3">
              <div>
                <div className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">Focus 01</div>
                <div className="mt-1 text-sm font-semibold text-[#0A0B0D] dark:text-white">
                  Applied AI &amp; ML
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#8E9299]">
                  Model workflows, classification analytics, and LLM-assisted tools.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">Focus 02</div>
                <div className="mt-1 text-sm font-semibold text-[#0A0B0D] dark:text-white">
                  Full-Stack Web
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#8E9299]">
                  Fast React interfaces backed by relational and cloud databases.
                </p>
              </div>
              <div>
                <div className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">Focus 03</div>
                <div className="mt-1 text-sm font-semibold text-[#0A0B0D] dark:text-white">
                  Workflow Automation
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#8E9299]">
                  Structured event pipelines that eliminate repetitive manual tasks.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Education */}
          <div className="flex flex-col justify-between border-t border-black/[0.08] pt-8 dark:border-white/[0.08] lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0A0B0D] dark:text-white">
                {PROFILE.education.institution}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#25282E] dark:text-white/90">
                {PROFILE.education.degree}
              </p>
              <p className="mt-1 text-sm text-[#525866] dark:text-[#8E9299]">
                {PROFILE.education.branch}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#4D6800] dark:text-[#C8FF00]" />
                  <span>Current Standing: {PROFILE.education.currentYear}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#4D6800] dark:text-[#C8FF00]" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-8 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
              <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                Core Coursework &amp; Study Areas
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0A0B0D] dark:text-white/85">
                {PROFILE.education.coursework.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
