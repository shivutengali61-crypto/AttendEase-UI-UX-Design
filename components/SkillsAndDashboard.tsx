'use client';

import React, { useState } from 'react';
import {
  Activity,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  Terminal,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PIPELINE_LOGS,
  SKILL_GROUPS,
  type SkillItem,
  TUESDAY_DASHBOARD_METRICS,
} from '@/data/portfolio';
import { MechanicalFocus } from '@/components/MechanicalFocus';
import { TechBrandIcon } from '@/components/TechBrandIcon';
import { CodeSnippetViewer } from '@/components/CodeSnippetViewer';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Terminal,
  web: Activity,
  aiml: Cpu,
  database: Database,
  tools: Wrench,
};

type LogFilter = 'All' | 'AI Models' | 'Automation' | 'Web Apps';
const LOG_FILTERS: LogFilter[] = ['All', 'AI Models', 'Automation', 'Web Apps'];

interface TechStackCardProps {
  item: SkillItem;
  isSelected: boolean;
  onSelect: (item: SkillItem) => void;
}

function TechStackCard({ item, isSelected, onSelect }: TechStackCardProps) {
  const [spot, setSpot] = useState<{ x: number; y: number; visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, visible: false }))}
      aria-pressed={isSelected}
      title={`${item.name} — ${item.useCase}`}
      className={`group relative flex min-h-[60px] w-full items-center gap-3 overflow-hidden rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
        isSelected
          ? 'border-[#5B7A00] bg-[#C8FF00]/12 dark:border-[#C8FF00]/75 dark:bg-[#C8FF00]/[0.09]'
          : 'border-black/[0.08] bg-[#F7F8F6]/70 hover:border-[#5B7A00]/65 dark:border-white/[0.08] dark:bg-[#050505]/70 dark:hover:border-[#C8FF00]/55'
      }`}
    >
      {/* Subtle radial spotlight glow on hover */}
      <span
        aria-hidden="true"
        style={{
          opacity: spot.visible ? 1 : 0,
          background: `radial-gradient(120px circle at ${spot.x}px ${spot.y}px, rgba(200, 255, 0, 0.16), transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />

      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.07] bg-white transition-colors group-hover:border-[#5B7A00]/40 dark:border-white/[0.08] dark:bg-[#0F1012] dark:group-hover:border-[#C8FF00]/40">
        <TechBrandIcon id={item.id} className="h-5 w-5" />
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-[#0A0B0D] dark:text-white">
          {item.name}
        </span>
        <span className="block truncate font-mono text-[11px] text-[#525866] dark:text-[#8E9299]">
          {item.useCase}
        </span>
      </span>
    </button>
  );
}

export function SkillsAndDashboard() {
  const [logFilter, setLogFilter] = useState<LogFilter>('All');
  const [selectedDay, setSelectedDay] = useState<string>('Tue');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(PIPELINE_LOGS[0].id);

  const filteredLogs =
    logFilter === 'All'
      ? PIPELINE_LOGS
      : PIPELINE_LOGS.filter((entry) => entry.category === logFilter);

  const activeDayMetric =
    TUESDAY_DASHBOARD_METRICS.find((m) => m.day === selectedDay) ??
    TUESDAY_DASHBOARD_METRICS[1];

  const maxRuns = Math.max(...TUESDAY_DASHBOARD_METRICS.map((m) => m.runs));

  const handleSelectSkill = (item: SkillItem) => {
    const nextSkillId = selectedSkillId === item.id ? null : item.id;
    setSelectedSkillId(nextSkillId);

    if (nextSkillId && item.relatedLogIds.length > 0) {
      setLogFilter('All');
      setExpandedLogId(item.relatedLogIds[0]);
    }
  };

  const handleFilterChange = (nextFilter: LogFilter) => {
    setLogFilter(nextFilter);
    const matching =
      nextFilter === 'All'
        ? PIPELINE_LOGS
        : PIPELINE_LOGS.filter((entry) => entry.category === nextFilter);
    if (matching.length > 0 && !matching.some((entry) => entry.id === expandedLogId)) {
      setExpandedLogId(matching[0].id);
    }
  };

  const selectedSkillObj = selectedSkillId
    ? SKILL_GROUPS.flatMap((g) => g.items).find((i) => i.id === selectedSkillId) ?? null
    : null;

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Header */}
      <MechanicalFocus className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
            02. Technical Skills &amp; Engineering Throughput
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-4xl">
            Core stack across AI, web systems, and live workflow telemetry.
          </h2>
        </div>

        <p className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
          {selectedSkillObj
            ? `Inspecting stack usage: ${selectedSkillObj.name} (${selectedSkillObj.useCase})`
            : 'Select any technology card to inspect its live pipeline code below'}
        </p>
      </MechanicalFocus>

      {/* Authentic Categorized Tech Stack Cards with Custom SVG Brand Icons */}
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {SKILL_GROUPS.map((group, idx) => {
          const IconComponent = CATEGORY_ICONS[group.id] ?? Terminal;
          // Balanced bento span layout across 5 categories (6 + 6 on row 1, 4 + 4 + 4 on row 2)
          const spanClass =
            idx < 2 ? 'lg:col-span-6' : 'lg:col-span-4';

          return (
            <MechanicalFocus key={group.id} delay={idx * 0.04} className={spanClass}>
              <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-5 transition-colors dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold tracking-tight text-[#0A0B0D] dark:text-white">
                      {group.category}
                    </h3>
                    <IconComponent className="h-4 w-4 text-[#4D6800] dark:text-[#C8FF00]" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#525866] dark:text-[#8E9299]">
                    {group.focus}
                  </p>
                </div>

                <div
                  className={`mt-5 grid gap-2.5 ${
                    idx < 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {group.items.map((item) => (
                    <TechStackCard
                      key={item.id}
                      item={item}
                      isSelected={selectedSkillId === item.id}
                      onSelect={handleSelectSkill}
                    />
                  ))}
                </div>
              </div>
            </MechanicalFocus>
          );
        })}
      </div>

      {/* Live Operations Bento ("Tuesday Dashboard") with Interactive Code & Architecture Preview */}
      <MechanicalFocus delay={0.08} className="mt-6">
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-8">
          <div className="flex flex-col gap-4 border-b border-black/[0.07] pb-6 dark:border-white/[0.08] md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                Tuesday Dashboard · Engineering Throughput &amp; Live Code Inspector
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0A0B0D] dark:text-white sm:text-2xl">
                Automated pipeline throughput &amp; architecture logs
              </h3>
            </div>

            <div className="flex items-center gap-6 font-mono tabular-nums">
              <div>
                <div className="text-xs text-[#525866] dark:text-[#8E9299]">
                  {activeDayMetric.day} Runs
                </div>
                <div className="mt-0.5 text-2xl font-semibold text-[#0A0B0D] dark:text-white">
                  {activeDayMetric.runs}
                </div>
              </div>
              <div className="h-8 w-px bg-black/10 dark:bg-white/10" aria-hidden="true" />
              <div>
                <div className="flex items-center gap-1 text-xs text-[#525866] dark:text-[#8E9299]">
                  <Clock className="h-3.5 w-3.5 text-[#4D6800] dark:text-[#C8FF00]" />
                  <span>Hours Saved</span>
                </div>
                <div className="mt-0.5 text-2xl font-semibold text-[#4D6800] dark:text-[#C8FF00]">
                  {activeDayMetric.hoursSaved}h
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Weekly Micro-Chart */}
            <div className="flex flex-col justify-start lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <div className="flex items-center justify-between text-xs text-[#525866] dark:text-[#8E9299]">
                <span>Select a day to inspect</span>
                <span className="font-mono tabular-nums">1,106 runs / wk</span>
              </div>

              <div className="mt-6 grid h-48 grid-cols-7 items-end gap-2">
                {TUESDAY_DASHBOARD_METRICS.map((metric) => {
                  const heightPct = Math.max(22, Math.round((metric.runs / maxRuns) * 100));
                  const isSelected = metric.day === selectedDay;

                  return (
                    <button
                      key={metric.day}
                      type="button"
                      onClick={() => setSelectedDay(metric.day)}
                      aria-pressed={isSelected}
                      aria-label={`${metric.day}: ${metric.runs} workflow runs, ${metric.hoursSaved} hours saved`}
                      className="group flex h-full flex-col items-center justify-end gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                    >
                      <span className="font-mono text-[11px] text-[#525866] opacity-0 transition-opacity group-hover:opacity-100 dark:text-[#8E9299] tabular-nums">
                        {metric.runs}
                      </span>
                      <div className="flex w-full flex-1 items-end">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#5B7A00] dark:bg-[#C8FF00]'
                              : 'bg-black/12 group-hover:bg-black/25 dark:bg-white/12 dark:group-hover:bg-white/25'
                          }`}
                        />
                      </div>
                      <span
                        className={`font-mono text-xs ${
                          isSelected
                            ? 'font-semibold text-[#0A0B0D] dark:text-[#C8FF00]'
                            : 'text-[#525866] dark:text-[#8E9299]'
                        }`}
                      >
                        {metric.day}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 border-t border-black/[0.07] pt-4 text-xs leading-relaxed text-[#525866] dark:border-white/[0.08] dark:text-[#8E9299]">
                Click any execution log entry on the right to expand its real Python, TypeScript,
                or SQL architecture snippet and stack data flow.
              </p>
            </div>

            {/* Interactive Execution Stream + Expandable Syntax-Highlighted Code Preview */}
            <div className="border-t border-black/[0.07] pt-6 dark:border-white/[0.08] lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#0A0B0D] dark:text-white">
                  Recent Execution Stream
                </span>

                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-black/[0.04] p-1 dark:bg-white/[0.04]">
                  {LOG_FILTERS.map((cat) => {
                    const active = logFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleFilterChange(cat)}
                        aria-pressed={active}
                        className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#0A0B0D] text-white dark:bg-[#C8FF00] dark:text-[#050505]'
                            : 'text-[#525866] hover:text-[#0A0B0D] dark:text-[#8E9299] dark:hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {filteredLogs.map((entry) => {
                  const isExpanded = expandedLogId === entry.id;
                  const matchesSkill =
                    selectedSkillObj !== null &&
                    selectedSkillObj.relatedLogIds.includes(entry.id);

                  return (
                    <div
                      key={entry.id}
                      className={`rounded-xl border transition-colors ${
                        isExpanded
                          ? 'border-[#5B7A00]/60 bg-black/[0.015] p-3.5 dark:border-[#C8FF00]/45 dark:bg-white/[0.025]'
                          : matchesSkill
                            ? 'border-[#5B7A00]/35 bg-[#C8FF00]/[0.05] px-3.5 py-2.5 dark:border-[#C8FF00]/30'
                            : 'border-black/[0.06] px-3.5 py-2.5 hover:border-black/15 dark:border-white/[0.06] dark:hover:border-white/15'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedLogId((prev) => (prev === entry.id ? null : entry.id))
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full flex-col gap-1.5 text-left sm:flex-row sm:items-center sm:justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-[#0A0B0D] dark:text-white">
                              {entry.workflow}
                            </span>
                            <span className="font-mono text-[11px] text-[#4D6800] dark:text-[#C8FF00]">
                              {entry.language}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-[#525866] dark:text-[#8E9299]">
                            {entry.category} · {entry.outcome}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 font-mono text-xs text-[#525866] dark:text-[#8E9299] tabular-nums shrink-0">
                          <span>{entry.timestamp}</span>
                          <span className="text-[#4D6800] dark:text-[#C8FF00]">
                            {entry.durationMs}ms
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#4D6800] dark:text-[#C8FF00]' : ''
                            }`}
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            key={`${entry.id}-code`}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <CodeSnippetViewer entry={entry} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </MechanicalFocus>
    </section>
  );
}
