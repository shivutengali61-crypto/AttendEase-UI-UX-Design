'use client';

import React, { useState } from 'react';
import { Activity, Clock, Cpu, Database, Terminal, Wrench } from 'lucide-react';
import {
  PIPELINE_LOGS,
  SKILL_GROUPS,
  TUESDAY_DASHBOARD_METRICS,
} from '@/data/portfolio';
import { MechanicalFocus } from '@/components/MechanicalFocus';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Terminal,
  web: Activity,
  aiml: Cpu,
  database: Database,
  tools: Wrench,
};

type LogFilter = 'All' | 'AI Models' | 'Automation' | 'Web Apps';
const LOG_FILTERS: LogFilter[] = ['All', 'AI Models', 'Automation', 'Web Apps'];

export function SkillsAndDashboard() {
  const [logFilter, setLogFilter] = useState<LogFilter>('All');
  const [selectedDay, setSelectedDay] = useState<string>('Tue');

  const filteredLogs =
    logFilter === 'All'
      ? PIPELINE_LOGS
      : PIPELINE_LOGS.filter((entry) => entry.category === logFilter);

  const activeDayMetric =
    TUESDAY_DASHBOARD_METRICS.find((m) => m.day === selectedDay) ??
    TUESDAY_DASHBOARD_METRICS[1];

  const maxRuns = Math.max(...TUESDAY_DASHBOARD_METRICS.map((m) => m.runs));

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Header */}
      <MechanicalFocus className="max-w-2xl">
        <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
          02. Technical Skills &amp; Engineering Throughput
        </p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-4xl">
          Core stack across AI, web systems, and live workflow telemetry.
        </h2>
      </MechanicalFocus>

      {/* Categorized Technical Skills Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => {
          const IconComponent = CATEGORY_ICONS[group.id] ?? Terminal;
          return (
            <MechanicalFocus
              key={group.id}
              delay={idx * 0.04}
              className={idx === 0 ? 'lg:col-span-2' : ''}
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-black/25 dark:border-white/[0.08] dark:bg-[#0F1012] dark:hover:border-[#C8FF00]/40">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold tracking-tight text-[#0A0B0D] dark:text-white">
                      {group.category}
                    </h3>
                    <IconComponent className="h-4 w-4 text-[#4D6800] dark:text-[#C8FF00]" />
                  </div>
                  <p className="mt-1.5 text-sm text-[#525866] dark:text-[#8E9299]">
                    {group.focus}
                  </p>
                </div>

                {/* Unboxed typographic skill list with hairline top rule (zero candy pills) */}
                <div className="mt-6 border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-sm font-medium text-[#0A0B0D] dark:text-white">
                    {group.skills.map((skill, sIdx) => (
                      <React.Fragment key={skill}>
                        <span>{skill}</span>
                        {sIdx < group.skills.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="text-black/25 dark:text-white/25"
                          >
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </MechanicalFocus>
          );
        })}
      </div>

      {/* Live Operations Bento ("Tuesday Dashboard") */}
      <MechanicalFocus delay={0.08} className="mt-6">
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-8">
          <div className="flex flex-col gap-4 border-b border-black/[0.07] pb-6 dark:border-white/[0.08] md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                Tuesday Dashboard · Workflow Operations Preview
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0A0B0D] dark:text-white sm:text-2xl">
                Automated pipeline throughput &amp; execution logs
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
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#525866] dark:text-[#8E9299]">
                <span>Select a day to inspect volume</span>
                <span className="font-mono tabular-nums">Weekly total: 1,106 runs</span>
              </div>

              <div className="mt-6 grid h-44 grid-cols-7 items-end gap-2.5">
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
            </div>

            {/* Active Node Logs Table */}
            <div className="lg:col-span-7 border-t border-black/[0.07] pt-6 dark:border-white/[0.08] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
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
                        onClick={() => setLogFilter(cat)}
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

              <div className="mt-4 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                {filteredLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-[#0A0B0D] dark:text-white">
                        {entry.workflow}
                      </div>
                      <div className="text-xs text-[#525866] dark:text-[#8E9299]">
                        {entry.category} · {entry.outcome}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-[#525866] dark:text-[#8E9299] tabular-nums shrink-0">
                      <span>{entry.timestamp}</span>
                      <span className="text-[#4D6800] dark:text-[#C8FF00]">
                        {entry.durationMs}ms
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MechanicalFocus>
    </section>
  );
}
