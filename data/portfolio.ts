export type ProjectCategory = 'All' | 'AI & ML' | 'Full-Stack' | 'Productivity';

export type ProjectImageKey = 'learnsense' | 'roadsafe' | 'taskflow' | 'hotel';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  imageKey: ProjectImageKey;
  description: string;
  technologies: string[];
  features: string[];
  architectureSummary: string;
  githubUrl: string;
  liveDemoUrl: string | null;
  statusNote: string;
}

export type TechIconId =
  | 'python'
  | 'java'
  | 'c'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'react'
  | 'tailwind'
  | 'ml'
  | 'genai'
  | 'llm'
  | 'mysql'
  | 'supabase'
  | 'firebase'
  | 'git'
  | 'github'
  | 'vscode'
  | 'aistudio';

export interface SkillItem {
  id: TechIconId;
  name: string;
  useCase: string;
  relatedLogIds: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  focus: string;
  skills: string[];
  items: SkillItem[];
}

export interface WorkflowNode {
  id: string;
  step: string;
  title: string;
  service: string;
  latencyMs: number;
  statusLabel: string;
  payloadPreview: string;
}

export interface WorkflowSimulation {
  id: string;
  label: string;
  triggerName: string;
  summary: string;
  nodes: WorkflowNode[];
}

export interface DashboardDayMetric {
  day: string;
  runs: number;
  hoursSaved: number;
  highlight?: boolean;
}

export type SnippetLanguage = 'Python' | 'TypeScript' | 'SQL';

export interface PipelineLogEntry {
  id: string;
  timestamp: string;
  workflow: string;
  category: 'AI Models' | 'Web Apps' | 'Automation';
  outcome: string;
  durationMs: number;
  language: SnippetLanguage;
  filePath: string;
  dataFlow: string[];
  stackUsed: string[];
  codeSnippet: string;
}

export const PROFILE = {
  name: 'Shivakumar',
  initials: 'SK',
  role: 'AI & ML Student | Aspiring Software Developer',
  educationShort: 'B.Tech CSE (AI & ML), REVA University, Bangalore.',
  location: 'Bangalore, India',
  email: 'shivutengali61@gmail.com',
  githubUrl: 'https://github.com/shivutengali61-crypto',
  linkedinUrl: 'https://www.linkedin.com/in/shivakuamr-tengali-175089388',
  resumePath: '/Shivakumar_Resume.pdf',
  profileImagePath:
    '/assets/aistudio/WhatsApp_Image_2026-12-06_at_1.29.56_AM_4e362f70.jpeg',
  shortBio:
    'Second-year B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning at REVA University. Focused on building practical software systems, intelligent dashboards, and clean web architectures that solve real problems.',
  aboutParagraphs: [
    'I am a second-year Bachelor of Technology student in Computer Science and Engineering (AI & ML) at REVA University, Bangalore. My engineering work sits at the intersection of applied machine learning, generative AI workflows, and modern full-stack web development.',
    'From adaptive learning tools and road safety analytics to smart task orchestration and booking systems, I enjoy turning complex ideas into fast, reliable software with clean interfaces and structured data pipelines.',
  ],
  education: {
    institution: 'REVA University, Bangalore',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering (AI & ML)',
    currentYear: '2nd Year',
    coursework: [
      'Data Structures & Algorithms',
      'Machine Learning Foundations',
      'Database Management Systems',
      'Object-Oriented Programming',
      'Generative AI & LLM Fundamentals',
    ],
  },
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    focus: 'Core algorithmic problem solving and system logic',
    skills: ['Python', 'Java', 'C', 'JavaScript'],
    items: [
      {
        id: 'python',
        name: 'Python',
        useCase: 'ML & Data Pipelines',
        relatedLogIds: ['log-1', 'log-2'],
      },
      {
        id: 'java',
        name: 'Java',
        useCase: 'OOP & Core Systems',
        relatedLogIds: ['log-4'],
      },
      {
        id: 'c',
        name: 'C',
        useCase: 'Algorithms & Memory',
        relatedLogIds: ['log-2'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        useCase: 'Interactive Web Logic',
        relatedLogIds: ['log-3', 'log-5'],
      },
    ],
  },
  {
    id: 'web',
    category: 'Web Development',
    focus: 'Responsive component architecture and modern UI engineering',
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
    items: [
      {
        id: 'html5',
        name: 'HTML5',
        useCase: 'Semantic Markup',
        relatedLogIds: ['log-1', 'log-3'],
      },
      {
        id: 'css3',
        name: 'CSS3',
        useCase: 'Responsive Grid & Motion',
        relatedLogIds: ['log-3', 'log-4'],
      },
      {
        id: 'react',
        name: 'React.js',
        useCase: 'Component UI',
        relatedLogIds: ['log-1', 'log-3', 'log-4'],
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        useCase: 'Design Token Styling',
        relatedLogIds: ['log-1', 'log-3'],
      },
    ],
  },
  {
    id: 'aiml',
    category: 'AI & ML',
    focus: 'Predictive modeling, prompt workflows, and intelligent tooling',
    skills: ['Machine Learning', 'Generative AI', 'LLM Fundamentals'],
    items: [
      {
        id: 'ml',
        name: 'Machine Learning',
        useCase: 'Clustering & Risk Models',
        relatedLogIds: ['log-2'],
      },
      {
        id: 'genai',
        name: 'Generative AI',
        useCase: 'Adaptive Synthesis',
        relatedLogIds: ['log-1'],
      },
      {
        id: 'llm',
        name: 'LLM Fundamentals',
        useCase: 'Prompt & Eval Flows',
        relatedLogIds: ['log-1', 'log-5'],
      },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    focus: 'Relational schemas, cloud persistence, and realtime data',
    skills: ['MySQL', 'Supabase', 'Firebase'],
    items: [
      {
        id: 'mysql',
        name: 'MySQL',
        useCase: 'Relational Queries',
        relatedLogIds: ['log-4', 'log-2'],
      },
      {
        id: 'supabase',
        name: 'Supabase',
        useCase: 'Auth & Realtime DB',
        relatedLogIds: ['log-1'],
      },
      {
        id: 'firebase',
        name: 'Firebase',
        useCase: 'Cloud Sync & State',
        relatedLogIds: ['log-3'],
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    focus: 'Version control, rapid prototyping, and developer workflows',
    skills: ['Git', 'GitHub', 'VS Code', 'Google AI Studio'],
    items: [
      {
        id: 'git',
        name: 'Git',
        useCase: 'Branch & Version Control',
        relatedLogIds: ['log-3', 'log-5'],
      },
      {
        id: 'github',
        name: 'GitHub',
        useCase: 'Repos & Collaboration',
        relatedLogIds: ['log-1', 'log-3'],
      },
      {
        id: 'vscode',
        name: 'VS Code',
        useCase: 'Primary Dev Environment',
        relatedLogIds: ['log-2', 'log-4'],
      },
      {
        id: 'aistudio',
        name: 'Google AI Studio',
        useCase: 'Prompt Prototyping',
        relatedLogIds: ['log-1'],
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'learnsense',
    title: 'LearnSense',
    tagline: 'AI-powered personalized learning platform',
    category: 'AI & ML',
    year: '2026',
    imageKey: 'learnsense',
    description:
      'An adaptive study platform that diagnoses concept gaps, organizes structured study paths, and delivers tailored practice workflows powered by generative AI.',
    technologies: ['Python', 'React.js', 'Tailwind CSS', 'Generative AI', 'Supabase'],
    features: [
      'Adaptive topic recommendations based on quiz accuracy and pace',
      'Structured LLM study summaries with step-by-step concept breakdowns',
      'Progress tracking dashboard with mastery milestones per subject',
    ],
    architectureSummary:
      'Separates learner mastery telemetry in Supabase from prompt-templated concept generation, keeping study recommendations fast, deterministic, and easy to review.',
    githubUrl: 'https://github.com/shivutengali61-crypto',
    liveDemoUrl: null,
    statusNote: 'Source on GitHub · Live deployment in progress',
  },
  {
    id: 'roadsafe-ai',
    title: 'RoadSafe AI Dashboard',
    tagline: 'AI-based road accident analysis and hotspot visualization',
    category: 'AI & ML',
    year: '2026',
    imageKey: 'roadsafe',
    description:
      'An interactive safety intelligence dashboard that analyzes historical collision datasets to detect recurring accident corridors, risk windows, and severity patterns.',
    technologies: ['Python', 'Machine Learning', 'React.js', 'Tailwind CSS', 'MySQL'],
    features: [
      'Spatial hotspot identification across high-incident road corridors',
      'Severity and time-of-day risk breakdown for preventive planning',
      'Filterable incident analytics with clear metric comparisons',
    ],
    architectureSummary:
      'Combines Python-based clustering and classification preprocessing with a responsive React visualization layer backed by structured relational incident records.',
    githubUrl: 'https://github.com/shivutengali61-crypto',
    liveDemoUrl: null,
    statusNote: 'Source on GitHub · Dataset visualization prototype',
  },
  {
    id: 'taskflow-pro',
    title: 'TaskFlow Pro',
    tagline: 'Smart task management and productivity application',
    category: 'Productivity',
    year: '2025',
    imageKey: 'taskflow',
    description:
      'A focused workflow and task prioritization workspace designed for students and small teams to organize sprints, automate recurring routines, and track completion velocity.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase'],
    features: [
      'Priority-driven task boards with instant status transitions',
      'Smart deadline reminders and recurring workflow templates',
      'Realtime cloud sync and responsive mobile-first workspace',
    ],
    architectureSummary:
      'Uses optimistic UI state transitions paired with Firebase persistence so task updates feel instantaneous across desktop and mobile sessions.',
    githubUrl: 'https://github.com/shivutengali61-crypto',
    liveDemoUrl: null,
    statusNote: 'Source on GitHub · Active build',
  },
  {
    id: 'hotel-reservation',
    title: 'Hotel Reservation System',
    tagline: 'MERN-based hotel booking and reservation management',
    category: 'Full-Stack',
    year: '2025',
    imageKey: 'hotel',
    description:
      'An end-to-end hospitality booking platform covering room inventory availability, date-range pricing, guest booking management, and administrative reservation controls.',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Live room availability checks with date-conflict prevention',
      'Multi-tier room catalog with transparent stay duration pricing',
      'Guest reservation management and admin occupancy overview',
    ],
    architectureSummary:
      'Implements a clean REST API layer with strict date-overlap validation and modular React views for both guests and property administrators.',
    githubUrl: 'https://github.com/shivutengali61-crypto',
    liveDemoUrl: null,
    statusNote: 'Source on GitHub · Full-stack MERN architecture',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Productivity',
];

export const WORKFLOW_SIMULATIONS: WorkflowSimulation[] = [
  {
    id: 'refund-flow',
    label: 'Refund Automation',
    triggerName: 'POST /webhooks/refund-request',
    summary: 'Automated customer refund validation, ledger dispatch, and confirmation.',
    nodes: [
      {
        id: 'n1',
        step: '01',
        title: 'Webhook Trigger',
        service: 'API Gateway',
        latencyMs: 18,
        statusLabel: 'Verified',
        payloadPreview: '{"event":"refund.requested","orderId":"ORD-4821","amount":49.00}',
      },
      {
        id: 'n2',
        step: '02',
        title: 'Eligibility Check',
        service: 'Policy Engine',
        latencyMs: 42,
        statusLabel: 'Approved',
        payloadPreview: '{"withinWindow":true,"daysElapsed":6,"autoApprove":true}',
      },
      {
        id: 'n3',
        step: '03',
        title: 'Payment Reversal',
        service: 'Billing API',
        latencyMs: 114,
        statusLabel: 'Settled',
        payloadPreview: '{"refundId":"re_99184a","currency":"USD","state":"succeeded"}',
      },
      {
        id: 'n4',
        step: '04',
        title: 'Customer Receipt',
        service: 'Mail Worker',
        latencyMs: 29,
        statusLabel: 'Dispatched',
        payloadPreview: '{"template":"refund_confirmation","delivery":"200 OK"}',
      },
    ],
  },
  {
    id: 'learnsense-flow',
    label: 'LearnSense AI',
    triggerName: 'POST /api/learnsense/evaluate',
    summary: 'Personalized study path orchestration from quiz signals to adaptive lessons.',
    nodes: [
      {
        id: 'l1',
        step: '01',
        title: 'Quiz Telemetry',
        service: 'Supabase DB',
        latencyMs: 24,
        statusLabel: 'Loaded',
        payloadPreview: '{"topic":"Graph Traversal","accuracy":0.62,"attempts":3}',
      },
      {
        id: 'l2',
        step: '02',
        title: 'Gap Diagnosis',
        service: 'LLM Classifier',
        latencyMs: 165,
        statusLabel: 'Mapped',
        payloadPreview: '{"weakConcept":"BFS Queue State","confidence":0.94}',
      },
      {
        id: 'l3',
        step: '03',
        title: 'Lesson Synthesis',
        service: 'Prompt Chain',
        latencyMs: 210,
        statusLabel: 'Generated',
        payloadPreview: '{"exercises":4,"difficulty":"scaffolded","estMinutes":12}',
      },
      {
        id: 'l4',
        step: '04',
        title: 'Study Plan Sync',
        service: 'Client UI',
        latencyMs: 19,
        statusLabel: 'Synced',
        payloadPreview: '{"nextModule":"BFS Shortest Path","streakProtected":true}',
      },
    ],
  },
  {
    id: 'roadsafe-flow',
    label: 'RoadSafe Inference',
    triggerName: 'STREAM /telemetry/corridors',
    summary: 'Road accident hotspot detection and preventive risk alert workflow.',
    nodes: [
      {
        id: 'r1',
        step: '01',
        title: 'Incident Ingest',
        service: 'MySQL Store',
        latencyMs: 31,
        statusLabel: 'Indexed',
        payloadPreview: '{"zone":"Outer Ring Rd","records":1240,"window":"30d"}',
      },
      {
        id: 'r2',
        step: '02',
        title: 'Spatial Clustering',
        service: 'Python ML',
        latencyMs: 148,
        statusLabel: 'Clustered',
        payloadPreview: '{"hotspotsDetected":6,"algorithm":"DBSCAN","epsMeters":250}',
      },
      {
        id: 'r3',
        step: '03',
        title: 'Risk Scoring',
        service: 'Severity Model',
        latencyMs: 84,
        statusLabel: 'Scored',
        payloadPreview: '{"peakHour":"19:00-21:00","riskIndex":0.87,"weatherFactor":"rain"}',
      },
      {
        id: 'r4',
        step: '04',
        title: 'Map Overlay Push',
        service: 'Dashboard UI',
        latencyMs: 22,
        statusLabel: 'Rendered',
        payloadPreview: '{"layer":"hotspot_heatmap","alertsPublished":3}',
      },
    ],
  },
];

export const TUESDAY_DASHBOARD_METRICS: DashboardDayMetric[] = [
  { day: 'Mon', runs: 142, hoursSaved: 11.4 },
  { day: 'Tue', runs: 218, hoursSaved: 18.6, highlight: true },
  { day: 'Wed', runs: 176, hoursSaved: 14.2 },
  { day: 'Thu', runs: 194, hoursSaved: 16.1 },
  { day: 'Fri', runs: 168, hoursSaved: 13.8 },
  { day: 'Sat', runs: 112, hoursSaved: 9.2 },
  { day: 'Sun', runs: 96, hoursSaved: 7.9 },
];

export const PIPELINE_LOGS: PipelineLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '09:42:18',
    workflow: 'LearnSense Concept Evaluator',
    category: 'AI Models',
    outcome: 'Adaptive quiz generated',
    durationMs: 184,
    language: 'Python',
    filePath: 'services/learnsense/evaluator.py',
    dataFlow: ['Supabase Quiz Telemetry', 'Python Scorer', 'LLM Prompt Chain', 'React Study UI'],
    stackUsed: ['Python', 'Generative AI', 'Supabase', 'React.js'],
    codeSnippet: `# Diagnose mastery gaps and synthesize scaffolded exercises
def build_adaptive_plan(attempts: list[dict], threshold: float = 0.72) -> dict:
    weak_topics = [a["topic"] for a in attempts if a["accuracy"] < threshold]
    focus = weak_topics[0] if weak_topics else "spaced_review"
    prompt_ctx = {
        "target_concept": focus,
        "difficulty": "scaffolded" if weak_topics else "challenge",
        "question_count": 4,
    }
    return {"status": "ready", "focus": focus, "payload": prompt_ctx}`,
  },
  {
    id: 'log-2',
    timestamp: '09:38:04',
    workflow: 'RoadSafe Hotspot Clusterer',
    category: 'AI Models',
    outcome: '6 corridor zones updated',
    durationMs: 246,
    language: 'Python',
    filePath: 'ml/roadsafe/cluster_hotspots.py',
    dataFlow: ['MySQL Incidents', 'DBSCAN Clustering', 'Severity Scorer', 'Dashboard Map'],
    stackUsed: ['Python', 'Machine Learning', 'MySQL', 'React.js'],
    codeSnippet: `# Group GPS accident records into high-risk urban corridors
from sklearn.cluster import DBSCAN
import numpy as np

def detect_hotspots(coords_rad: np.ndarray, eps_km: float = 0.25) -> list[int]:
    eps_rad = eps_km / 6371.0088
    model = DBSCAN(eps=eps_rad, min_samples=5, metric="haversine")
    labels = model.fit_predict(coords_rad)
    return [int(zone) for zone in set(labels) if zone != -1]`,
  },
  {
    id: 'log-3',
    timestamp: '09:31:52',
    workflow: 'TaskFlow Sprint Scheduler',
    category: 'Automation',
    outcome: '14 recurring tasks routed',
    durationMs: 62,
    language: 'TypeScript',
    filePath: 'lib/taskflow/sprintScheduler.ts',
    dataFlow: ['Sprint Rule Trigger', 'Priority Queue', 'Firebase Batch Write', 'Client Sync'],
    stackUsed: ['JavaScript', 'React.js', 'Firebase', 'Tailwind CSS'],
    codeSnippet: `// Prioritize active sprint items and schedule recurring checkpoints
export function rankSprintTasks(tasks: TaskItem[], nowIso: string): TaskItem[] {
  return [...tasks]
    .filter((task) => task.status !== "done")
    .sort((a, b) => {
      const dueA = a.dueDate <= nowIso ? 1 : 0;
      const dueB = b.dueDate <= nowIso ? 1 : 0;
      return dueB - dueA || b.priorityWeight - a.priorityWeight;
    });
}`,
  },
  {
    id: 'log-4',
    timestamp: '09:24:11',
    workflow: 'Hotel Availability Guard',
    category: 'Web Apps',
    outcome: 'Booking window validated',
    durationMs: 41,
    language: 'SQL',
    filePath: 'db/hotel/availability_guard.sql',
    dataFlow: ['Guest Booking Form', 'Express REST API', 'MySQL Overlap Check', 'Room Lock'],
    stackUsed: ['MySQL', 'React.js', 'JavaScript'],
    codeSnippet: `-- Prevent overlapping reservations for the same room window
SELECT r.room_id, r.tier_name, r.nightly_rate
FROM rooms AS r
WHERE r.is_active = TRUE
  AND NOT EXISTS (
    SELECT 1 FROM reservations AS b
    WHERE b.room_id = r.room_id
      AND b.status IN ('confirmed', 'checked_in')
      AND b.check_in < :requested_check_out
      AND b.check_out > :requested_check_in
  );`,
  },
  {
    id: 'log-5',
    timestamp: '09:16:39',
    workflow: 'Customer Refund Pipeline',
    category: 'Automation',
    outcome: 'Receipt dispatched',
    durationMs: 118,
    language: 'TypeScript',
    filePath: 'api/webhooks/refundPipeline.ts',
    dataFlow: ['Webhook Ingest', 'Policy Guard', 'Billing Reversal', 'Receipt Dispatch'],
    stackUsed: ['JavaScript', 'LLM Fundamentals', 'Git'],
    codeSnippet: `// Evaluate refund window before issuing automated ledger reversal
export async function handleRefundWebhook(event: RefundEvent) {
  const withinWindow = event.daysSincePurchase <= 14;
  if (!withinWindow || event.amountUsd > 250) {
    return { approved: false, route: "manual_review" };
  }
  const receipt = await reverseLedgerEntry(event.orderId, event.amountUsd);
  return { approved: true, refundId: receipt.id, status: "dispatched" };
}`,
  },
];
