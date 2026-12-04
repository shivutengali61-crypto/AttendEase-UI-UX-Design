import type { ProjectCategory, ProjectItem } from '@/data/portfolio';

export interface AutomationEstimate {
  weeklyTasks: number;
  monthlyTasks: number;
  hoursSavedPerMonth: number;
  recommendedTier: 'Starter Pipeline' | 'Growth Automation' | 'Autonomous Suite';
  estimatedMonthlyCostUsd: number;
  sprintScope: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function calculateAutomationImpact(weeklyTasksInput: number): AutomationEstimate {
  const clampedWeekly = Math.min(500, Math.max(10, Math.round(weeklyTasksInput)));
  const monthlyTasks = Math.round(clampedWeekly * 4.33);
  // Assume an average of 9 minutes saved per automated task (0.15 hours)
  const hoursSavedPerMonth = Math.round(monthlyTasks * 0.15 * 10) / 10;

  let recommendedTier: AutomationEstimate['recommendedTier'];
  let estimatedMonthlyCostUsd: number;
  let sprintScope: string;

  if (clampedWeekly <= 80) {
    recommendedTier = 'Starter Pipeline';
    estimatedMonthlyCostUsd = 29;
    sprintScope = '1-week focused prototype';
  } else if (clampedWeekly <= 240) {
    recommendedTier = 'Growth Automation';
    estimatedMonthlyCostUsd = 79;
    sprintScope = '2-week AI + web workflow build';
  } else {
    recommendedTier = 'Autonomous Suite';
    estimatedMonthlyCostUsd = 149;
    sprintScope = 'Full-stack multi-agent pipeline';
  }

  return {
    weeklyTasks: clampedWeekly,
    monthlyTasks,
    hoursSavedPerMonth,
    recommendedTier,
    estimatedMonthlyCostUsd,
    sprintScope,
  };
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 12) {
    errors.message = 'Please include a brief message (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getNextWorkflowStep(currentStep: number, totalSteps: number): number {
  if (totalSteps <= 0) {
    return 0;
  }
  return (currentStep + 1) % totalSteps;
}
