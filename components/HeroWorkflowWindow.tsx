'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Pause,
  Play,
  SkipForward,
} from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { PROFILE, WORKFLOW_SIMULATIONS } from '@/data/portfolio';
import { getNextWorkflowStep } from '@/lib/portfolio-logic';
import { MechanicalFocus } from '@/components/MechanicalFocus';

export function HeroWorkflowWindow() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(WORKFLOW_SIMULATIONS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [cycleCount, setCycleCount] = useState(1);
  const [profileImgError, setProfileImgError] = useState(false);

  const windowRef = useRef<HTMLDivElement>(null);

  // Subtle 3D perspective tilt values driven by pointer movement (GPU transform only)
  const rawRotateX = useMotionValue(5);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });

  const currentWorkflow =
    WORKFLOW_SIMULATIONS.find((w) => w.id === selectedWorkflowId) ?? WORKFLOW_SIMULATIONS[0];
  const activeNode = currentWorkflow.nodes[activeStepIndex] ?? currentWorkflow.nodes[0];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = getNextWorkflowStep(prev, currentWorkflow.nodes.length);
        if (next === 0) {
          setCycleCount((c) => c + 1);
        }
        return next;
      });
    }, 2200);
    return () => window.clearInterval(interval);
  }, [isPlaying, currentWorkflow.nodes.length]);

  const handleSelectWorkflow = (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    setActiveStepIndex(0);
  };

  const handleStepForward = () => {
    setActiveStepIndex((prev) => getNextWorkflowStep(prev, currentWorkflow.nodes.length));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !windowRef.current) return;
    const rect = windowRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(4 - yRatio * 7);
    rawRotateY.set(xRatio * 8);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(5);
    rawRotateY.set(0);
  };

  const totalLatencyMs = currentWorkflow.nodes
    .slice(0, activeStepIndex + 1)
    .reduce((sum, node) => sum + node.latencyMs, 0);

  return (
    <section
      id="home"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:pb-28"
    >
      {/* 2-Column Hero Split: Left Introduction & Actions, Right Profile Photograph with Animated Glowing Frame */}
      <MechanicalFocus immediate>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction, Education, Actions & Social Links */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <p className="font-mono text-xs tracking-wide text-[#525866] dark:text-[#8E9299]">
              <span>{PROFILE.educationShort}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.education.currentYear}</span>
            </p>

            <h1 className="mt-4 text-balance text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0A0B0D] dark:text-white">
              Hi, I&apos;m{' '}
              <em className="font-serif font-normal italic text-[#4D6800] dark:text-[#C8FF00]">
                {PROFILE.name}
              </em>
              .
            </h1>

            <p className="mt-3.5 text-lg font-medium tracking-tight text-[#25282E] dark:text-white/90 sm:text-xl">
              {PROFILE.role}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525866] dark:text-[#8E9299]">
              {PROFILE.shortBio}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#C8FF00] px-6 py-2.5 text-sm font-semibold text-[#050505] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#d4ff33] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Shivakumar_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-black/15 bg-white px-6 py-2.5 text-sm font-medium text-[#0A0B0D] transition-colors hover:border-black/30 hover:bg-black/[0.03] dark:border-white/15 dark:bg-[#0F1012] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Clean External Social Links */}
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-[#525866] dark:text-[#8E9299] lg:justify-start">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0B0D] dark:hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <span aria-hidden="true" className="text-black/20 dark:text-white/20">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0B0D] dark:hover:text-[#C8FF00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Column: Official Personal Profile Photograph with Animated Glowing Border & Gentle Float */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 5.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="relative will-change-transform"
            >
              {/* Soft outer ambient acid-lime halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#C8FF00]/25 via-[#C8FF00]/10 to-transparent blur-2xl dark:from-[#C8FF00]/30 dark:via-[#C8FF00]/12"
              />

              {/* Subtle animated glowing border frame */}
              <div className="relative overflow-hidden rounded-[1.75rem] p-[2px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.28)] dark:shadow-[0_28px_70px_-22px_rgba(0,0,0,0.85)]">
                {/* Rotating conic-gradient glowing border */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotate: 360,
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 10,
                          repeat: Infinity,
                          ease: 'linear',
                        }
                  }
                  className="pointer-events-none absolute -inset-[45%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#C8FF00_320deg,#7BA300_360deg)] opacity-90"
                />

                {/* Static subtle fallback border ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] border border-[#5B7A00]/35 dark:border-[#C8FF00]/35"
                />

                {/* Inner profile photo container with responsive desktop, tablet & mobile sizing */}
                <div className="relative h-64 w-56 overflow-hidden rounded-[calc(1.75rem-2px)] bg-[#0F1012] sm:h-76 sm:w-64 lg:h-88 lg:w-72">
                  {!profileImgError ? (
                    <Image
                      src={PROFILE.profileImagePath}
                      alt={`${PROFILE.name} — ${PROFILE.role}`}
                      fill
                      sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                      priority
                      unoptimized
                      data-testid="hero-profile-image"
                      referrerPolicy="no-referrer"
                      onError={() => setProfileImgError(true)}
                      className="object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      data-testid="hero-profile-fallback"
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#14171A] to-[#0A0B0D] p-6 text-center"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C8FF00] bg-[#C8FF00]/10 font-mono text-2xl font-semibold text-[#C8FF00]">
                        {PROFILE.initials}
                      </div>
                      <span className="mt-4 text-base font-semibold text-white">
                        {PROFILE.name}
                      </span>
                      <span className="mt-1 font-mono text-xs text-[#8E9299]">
                        REVA University · AI &amp; ML
                      </span>
                    </div>
                  )}

                  {/* Subtle bottom vignette and academic caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3.5 pt-10">
                    <div className="font-mono text-[11px] font-medium text-[#C8FF00]">
                      {PROFILE.name}
                    </div>
                    <div className="truncate text-xs text-white/85">
                      REVA University · B.Tech AI &amp; ML
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </MechanicalFocus>

      {/* Interactive Perspective-Tilting Glass Workflow Window */}
      <MechanicalFocus immediate delay={0.12} className="mt-14 sm:mt-16">
        <div
          ref={windowRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: '1200px' }}
          className="mx-auto max-w-5xl"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="rounded-2xl border border-black/10 bg-white/90 p-4 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-colors dark:border-white/[0.08] dark:bg-[#0F1012]/90 dark:shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] sm:p-6 will-change-transform"
          >
            {/* Simulation Window Header */}
            <div className="flex flex-col gap-4 border-b border-black/[0.07] pb-4 dark:border-white/[0.08] lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl bg-black/[0.04] p-1 dark:bg-white/[0.04]">
                {WORKFLOW_SIMULATIONS.map((sim) => {
                  const isActive = sim.id === currentWorkflow.id;
                  return (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => handleSelectWorkflow(sim.id)}
                      aria-pressed={isActive}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                        isActive
                          ? 'bg-[#0A0B0D] text-white dark:bg-[#C8FF00] dark:text-[#050505]'
                          : 'text-[#525866] hover:text-[#0A0B0D] dark:text-[#8E9299] dark:hover:text-white'
                      }`}
                    >
                      {sim.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="truncate font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  {currentWorkflow.triggerName}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause workflow simulation' : 'Play workflow simulation'}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/10 px-2.5 text-xs font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/[0.06]"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStepForward}
                    aria-label="Advance to next workflow step"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/[0.06]"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Workflow Summary Line */}
            <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#525866] dark:text-[#8E9299]">{currentWorkflow.summary}</p>
              <div className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00] tabular-nums shrink-0">
                Run #{String(cycleCount).padStart(2, '0')} · {totalLatencyMs}ms elapsed
              </div>
            </div>

            {/* 4-Step Live Pipeline Nodes with Lime Progress Conduits */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {currentWorkflow.nodes.map((node, index) => {
                const isCompleted = index < activeStepIndex;
                const isCurrent = index === activeStepIndex;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                      isCurrent
                        ? 'border-[#5B7A00] bg-[#C8FF00]/12 dark:border-[#C8FF00]/70 dark:bg-[#C8FF00]/[0.08]'
                        : isCompleted
                          ? 'border-black/10 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]'
                          : 'border-black/[0.06] bg-transparent opacity-70 hover:opacity-100 dark:border-white/[0.06]'
                    }`}
                  >
                    {/* Top lime progress indicator bar */}
                    <div className="mb-3 h-0.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                      <motion.div
                        initial={false}
                        animate={{
                          scaleX: isCompleted || isCurrent ? 1 : 0,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full w-full bg-[#5B7A00] dark:bg-[#C8FF00]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#525866] dark:text-[#8E9299] tabular-nums">
                        {node.step} · {node.service}
                      </span>
                      {(isCompleted || isCurrent) && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isCurrent
                              ? 'text-[#4D6800] dark:text-[#C8FF00]'
                              : 'text-[#525866] dark:text-[#8E9299]'
                          }`}
                        />
                      )}
                    </div>

                    <div className="mt-2.5 text-sm font-semibold text-[#0A0B0D] dark:text-white">
                      {node.title}
                    </div>

                    <div className="mt-3 flex items-center justify-between font-mono text-xs tabular-nums">
                      <span
                        className={
                          isCurrent
                            ? 'font-medium text-[#4D6800] dark:text-[#C8FF00]'
                            : 'text-[#525866] dark:text-[#8E9299]'
                        }
                      >
                        {isCurrent ? node.statusLabel : isCompleted ? 'Completed' : 'Queued'}
                      </span>
                      <span className="text-[#525866] dark:text-[#8E9299]">{node.latencyMs}ms</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Payload Output Bar */}
            <div className="mt-4 flex flex-col gap-2 rounded-xl border border-black/[0.07] bg-black/[0.03] px-4 py-3 font-mono text-xs dark:border-white/[0.06] dark:bg-[#050505]/80 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-[#525866] dark:text-[#8E9299] shrink-0">
                <span className="font-semibold text-[#4D6800] dark:text-[#C8FF00]">
                  Step {activeNode.step}
                </span>
                <span aria-hidden="true">/</span>
                <span>{activeNode.title}</span>
              </div>
              <code className="overflow-x-auto text-[#0A0B0D] dark:text-white/90">
                {activeNode.payloadPreview}
              </code>
            </div>
          </motion.div>
        </div>
      </MechanicalFocus>
    </section>
  );
}
