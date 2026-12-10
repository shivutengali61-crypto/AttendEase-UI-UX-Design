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

export interface CursorBubbleParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  alpha: number;
  ageMs: number;
  maxAgeMs: number;
}

export function shouldEnableBubbleCursor(options: {
  prefersReducedMotion: boolean;
  isCoarsePointer: boolean;
}): boolean {
  return !options.prefersReducedMotion && !options.isCoarsePointer;
}

export function createCursorBubble(
  id: number,
  x: number,
  y: number,
  seed = 0.5
): CursorBubbleParticle {
  const clampedSeed = Math.max(0, Math.min(1, seed));
  const angle = clampedSeed * Math.PI * 2;
  const speed = 0.015 + (clampedSeed * 0.025);
  const baseRadius = 3.5 + clampedSeed * 4.5;

  return {
    id,
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 0.018,
    baseRadius,
    radius: baseRadius,
    alpha: 0.55,
    ageMs: 0,
    maxAgeMs: 620 + clampedSeed * 260,
  };
}

export function stepCursorBubbles(
  particles: CursorBubbleParticle[],
  deltaMs: number
): CursorBubbleParticle[] {
  const safeDelta = Math.max(0, deltaMs);
  const moveDt = Math.min(100, safeDelta);
  const next: CursorBubbleParticle[] = [];

  for (const p of particles) {
    const ageMs = p.ageMs + safeDelta;
    if (ageMs >= p.maxAgeMs) {
      continue;
    }
    const lifeProgress = ageMs / p.maxAgeMs;
    // Gently expand up to 1.85x base radius while fading smoothly to 0
    const radius = p.baseRadius * (1 + lifeProgress * 0.85);
    const alpha = Math.max(0, (1 - lifeProgress) * 0.52);

    next.push({
      ...p,
      x: p.x + p.vx * moveDt,
      y: p.y + p.vy * moveDt,
      ageMs,
      radius,
      alpha,
    });
  }

  return next;
}

export type CodeTokenKind =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'number'
  | 'plain';

export interface CodeToken {
  kind: CodeTokenKind;
  value: string;
}

const LANGUAGE_KEYWORDS: Record<'Python' | 'TypeScript' | 'SQL', Set<string>> = {
  Python: new Set([
    'def',
    'return',
    'from',
    'import',
    'as',
    'if',
    'else',
    'for',
    'in',
    'not',
    'and',
    'or',
    'float',
    'int',
    'dict',
    'list',
    'set',
    'True',
    'False',
    'None',
  ]),
  TypeScript: new Set([
    'export',
    'async',
    'function',
    'const',
    'let',
    'return',
    'if',
    'else',
    'await',
    'true',
    'false',
  ]),
  SQL: new Set([
    'SELECT',
    'FROM',
    'AS',
    'WHERE',
    'AND',
    'NOT',
    'EXISTS',
    'IN',
    'TRUE',
    'FALSE',
  ]),
};

export function tokenizeCodeLine(
  line: string,
  language: 'Python' | 'TypeScript' | 'SQL'
): CodeToken[] {
  const commentPrefix =
    language === 'Python' ? '#' : language === 'SQL' ? '--' : '//';
  const trimmed = line.trimStart();
  if (trimmed.startsWith(commentPrefix)) {
    return [{ kind: 'comment', value: line }];
  }

  const keywords = LANGUAGE_KEYWORDS[language];
  const tokens: CodeToken[] = [];
  const regex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', value: line.slice(lastIndex, match.index) });
    }
    const text = match[0];
    if (text.startsWith('"') || text.startsWith("'")) {
      tokens.push({ kind: 'string', value: text });
    } else if (/^\d/.test(text)) {
      tokens.push({ kind: 'number', value: text });
    } else if (keywords.has(text)) {
      tokens.push({ kind: 'keyword', value: text });
    } else {
      tokens.push({ kind: 'plain', value: text });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: 'plain', value: line.slice(lastIndex) });
  }

  return tokens.length > 0 ? tokens : [{ kind: 'plain', value: '' }];
}
