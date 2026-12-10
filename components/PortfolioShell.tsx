'use client';

import React, { useCallback, useState } from 'react';
import { IntroSequence } from '@/components/IntroSequence';
import { LightStream } from '@/components/LightStream';
import { BubbleCursor } from '@/components/BubbleCursor';
import { Navbar } from '@/components/Navbar';
import { HeroWorkflowWindow } from '@/components/HeroWorkflowWindow';
import { AboutExpandingPlate } from '@/components/AboutExpandingPlate';
import { SkillsAndDashboard } from '@/components/SkillsAndDashboard';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ResumeAndEstimator } from '@/components/ResumeAndEstimator';
import { ContactAndFooter } from '@/components/ContactAndFooter';

export function PortfolioShell() {
  const [contactPrefill, setContactPrefill] = useState<{
    subject: string;
    message: string;
    nonce: number;
  } | null>(null);

  const handlePrefillContact = useCallback((subject: string, message: string) => {
    setContactPrefill({
      subject,
      message,
      nonce: Date.now(),
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <IntroSequence />
      <LightStream />
      <BubbleCursor />
      <Navbar />
      <main>
        <HeroWorkflowWindow />
        <AboutExpandingPlate />
        <SkillsAndDashboard />
        <ProjectsSection />
        <ResumeAndEstimator onPrefillContact={handlePrefillContact} />
        <ContactAndFooter prefill={contactPrefill} />
      </main>
    </div>
  );
}
