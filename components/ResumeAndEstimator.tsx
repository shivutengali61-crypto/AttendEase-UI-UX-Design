'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, FileText, RotateCcw, Upload } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '@/data/portfolio';
import { calculateAutomationImpact } from '@/lib/portfolio-logic';
import { MechanicalFocus } from '@/components/MechanicalFocus';

interface ResumeAndEstimatorProps {
  onPrefillContact: (subject: string, message: string) => void;
}

export function ResumeAndEstimator({ onPrefillContact }: ResumeAndEstimatorProps) {
  const [weeklyTasks, setWeeklyTasks] = useState(140);
  const [taskIdea, setTaskIdea] = useState('');
  const [customResumeUrl, setCustomResumeUrl] = useState<string | null>(null);
  const [customResumeName, setCustomResumeName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const estimate = calculateAutomationImpact(weeklyTasks);
  const activeResumeHref = customResumeUrl ?? PROFILE.resumePath;
  const activeResumeFilename = customResumeName ?? 'Shivakumar_Resume.pdf';

  useEffect(() => {
    return () => {
      if (customResumeUrl) {
        URL.revokeObjectURL(customResumeUrl);
      }
    };
  }, [customResumeUrl]);

  const handleResumeReplace = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }

    if (customResumeUrl) {
      URL.revokeObjectURL(customResumeUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    setCustomResumeUrl(objectUrl);
    setCustomResumeName(file.name);
  };

  const handleResetResume = () => {
    if (customResumeUrl) {
      URL.revokeObjectURL(customResumeUrl);
    }
    setCustomResumeUrl(null);
    setCustomResumeName(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEstimatorSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedIdea = taskIdea.trim();
    const subject = cleanedIdea
      ? `Workflow inquiry: ${cleanedIdea.slice(0, 60)}`
      : `${estimate.recommendedTier} automation inquiry`;
    const message = cleanedIdea
      ? `Hi Shivakumar, I would like to discuss automating "${cleanedIdea}" (~${estimate.weeklyTasks} tasks/week, targeting ~${estimate.hoursSavedPerMonth} hours saved per month under ${estimate.recommendedTier}).`
      : `Hi Shivakumar, I estimated around ${estimate.weeklyTasks} recurring tasks/week (~${estimate.hoursSavedPerMonth} hours saved/month) and would love to discuss building a ${estimate.recommendedTier} workflow together.`;

    onPrefillContact(subject, message);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="resume"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 space-y-10 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Dedicated Resume Section */}
      <MechanicalFocus>
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0F1012] sm:p-10">
          <div className="flex flex-col gap-6 border-b border-black/[0.07] pb-8 dark:border-white/[0.08] lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                04. Resume
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#0A0B0D] dark:text-white sm:text-4xl">
                Curriculum Vitae &amp; PDF Download
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525866] dark:text-[#8E9299]">
                Review a structured summary below, download the latest PDF directly, or load a
                local PDF file to preview an updated version immediately.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={activeResumeHref}
                download={activeResumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#C8FF00] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#d4ff33] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResumeReplace}
                className="sr-only"
                id="resume-pdf-upload"
              />
              <label
                htmlFor="resume-pdf-upload"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-black/15 px-4 py-2.5 text-xs font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.06]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Replace PDF</span>
              </label>

              {customResumeUrl && (
                <button
                  type="button"
                  onClick={handleResetResume}
                  aria-label="Reset to default resume PDF"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-2 text-xs font-medium text-[#525866] transition-colors hover:text-[#0A0B0D] dark:border-white/10 dark:text-[#8E9299] dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {uploadError && (
            <p
              role="alert"
              className="mt-4 text-sm font-medium text-red-600 dark:text-red-400"
            >
              {uploadError}
            </p>
          )}

          {customResumeName && (
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
              <FileText className="h-4 w-4" />
              <span>Loaded custom PDF for download: {customResumeName}</span>
            </div>
          )}

          {/* Structured Resume Sheet Preview */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  Candidate Profile
                </div>
                <div className="mt-1.5 text-lg font-semibold text-[#0A0B0D] dark:text-white">
                  {PROFILE.name}
                </div>
                <div className="text-sm text-[#525866] dark:text-[#8E9299]">{PROFILE.role}</div>
                <div className="mt-1 font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  {PROFILE.email} · {PROFILE.location}
                </div>
              </div>

              <div className="border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  Education
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#0A0B0D] dark:text-white">
                  {PROFILE.education.institution}
                </div>
                <div className="text-sm text-[#525866] dark:text-[#8E9299]">
                  {PROFILE.education.degree} — {PROFILE.education.branch}
                </div>
                <div className="mt-1 font-mono text-xs text-[#4D6800] dark:text-[#C8FF00]">
                  {PROFILE.education.currentYear}
                </div>
              </div>

              <div className="border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  File Replacement Note
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525866] dark:text-[#8E9299]">
                  To permanently update the downloadable PDF in your repository, replace{' '}
                  <code className="font-mono text-[#0A0B0D] dark:text-white">
                    public/Shivakumar_Resume.pdf
                  </code>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-6 border-t border-black/[0.07] pt-6 dark:border-white/[0.08] lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  Technical Stack Summary
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="flex flex-col gap-0.5 sm:flex-row sm:gap-3"
                    >
                      <span className="w-36 shrink-0 font-semibold text-[#0A0B0D] dark:text-white">
                        {group.category}
                      </span>
                      <span className="text-[#525866] dark:text-[#8E9299]">
                        {group.skills.join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                <div className="font-mono text-xs text-[#525866] dark:text-[#8E9299]">
                  Key Projects
                </div>
                <div className="mt-3 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0A0B0D] dark:text-white">
                          {project.title}
                        </span>
                        <span className="font-mono text-xs text-[#525866] dark:text-[#8E9299] tabular-nums">
                          {project.year}
                        </span>
                      </div>
                      <p className="text-xs text-[#525866] dark:text-[#8E9299]">
                        {project.tagline} — {project.technologies.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MechanicalFocus>

      {/* Signature Electric Acid-Lime Interactive Pricing & Automation Meter Card */}
      <MechanicalFocus delay={0.08}>
        <div className="rounded-2xl bg-[#C8FF00] p-6 text-[#050505] shadow-[0_24px_70px_-24px_rgba(200,255,0,0.22)] sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-wide text-[#050505]/70">
                Interactive Workflow Estimator
              </p>
              <h2 className="mt-2 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#050505] sm:text-4xl">
                Estimate your automated hours.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#050505]/80 sm:text-base">
                Drag the meter to model repetitive weekly tasks—from study workflows to operational
                dashboards—and calculate monthly throughput and suggested build scope in real time.
              </p>

              {/* Draggable Range Slider */}
              <div className="mt-7">
                <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#050505]">
                  <label htmlFor="weekly-tasks-meter">Manual tasks per week</label>
                  <span data-testid="weekly-tasks-value" className="text-base tabular-nums">
                    {estimate.weeklyTasks} tasks / wk
                  </span>
                </div>

                <input
                  id="weekly-tasks-meter"
                  type="range"
                  min={10}
                  max={500}
                  step={10}
                  value={weeklyTasks}
                  onChange={(e) => setWeeklyTasks(Number(e.target.value))}
                  aria-label="Manual tasks automated per week"
                  className="lime-meter-slider mt-3 w-full"
                />

                <div className="mt-2 flex justify-between font-mono text-[11px] text-[#050505]/65 tabular-nums">
                  <span>10 / wk</span>
                  <span>250 / wk</span>
                  <span>500 / wk</span>
                </div>
              </div>
            </div>

            {/* Live Calculated Readout + Pill Dark Action Bar */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-3 gap-4 border-y border-[#050505]/15 py-5 font-mono tabular-nums">
                <div>
                  <div className="text-[11px] font-medium text-[#050505]/70">Monthly tasks</div>
                  <div
                    data-testid="monthly-tasks-output"
                    className="mt-1 text-2xl font-bold tracking-tight text-[#050505] sm:text-3xl"
                  >
                    {estimate.monthlyTasks.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-[#050505]/70">Hours saved</div>
                  <div
                    data-testid="hours-saved-output"
                    className="mt-1 text-2xl font-bold tracking-tight text-[#050505] sm:text-3xl"
                  >
                    {estimate.hoursSavedPerMonth}h
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-[#050505]/70">Est. tier</div>
                  <div
                    data-testid="tier-price-output"
                    className="mt-1 text-2xl font-bold tracking-tight text-[#050505] sm:text-3xl"
                  >
                    ${estimate.estimatedMonthlyCostUsd}
                    <span className="text-xs font-medium">/mo</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#050505]/80">
                <span>
                  Recommended tier: <strong className="text-[#050505]">{estimate.recommendedTier}</strong>
                </span>
                <span className="font-mono">{estimate.sprintScope}</span>
              </div>

              {/* Pill-Shaped Dark Input & Action Bar */}
              <form
                onSubmit={handleEstimatorSubmit}
                className="mt-5 flex flex-col gap-2 rounded-2xl bg-[#050505] p-2 sm:flex-row sm:items-center sm:rounded-full"
              >
                <label htmlFor="hate-task-input" className="sr-only">
                  Describe a workflow or project idea
                </label>
                <input
                  id="hate-task-input"
                  type="text"
                  value={taskIdea}
                  onChange={(e) => setTaskIdea(e.target.value)}
                  placeholder="Pick the task you want automated..."
                  className="min-h-[42px] flex-1 bg-transparent px-4 text-sm text-white placeholder:text-[#8E9299] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#C8FF00] px-5 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#d4ff33] sm:rounded-full"
                >
                  <span>Start conversation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </MechanicalFocus>
    </section>
  );
}
