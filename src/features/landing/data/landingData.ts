export type NavSectionId = 'home' | 'hyprland-os' | 'services' | 'portfolio' | 'contact';

export const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'hyprland-os', label: 'Workspace' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export interface SpecializationItem {
  index: string;
  title: string;
  desc: string;
  iconKey: 'globe' | 'server' | 'terminal' | 'cpu';
  stack: string[];
  illustration: 'browser' | 'nodes' | 'terminal' | 'ai';
}

export const SPECIALIZATIONS: SpecializationItem[] = [
  {
    index: '01',
    title: 'Backend & Cloud Systems',
    desc: 'Designing high-throughput APIs, distributed microservices, and resilient Kubernetes infrastructure.',
    iconKey: 'server',
    stack: ['Go / gRPC', 'Java / Spring', 'Laravel', 'PostgreSQL / Redis', 'Docker / K8s'],
    illustration: 'nodes',
  },
  {
    index: '02',
    title: 'AI, LLM & Speech Datasets',
    desc: 'Fine-tuning local LLMs, building voice-cloning pipelines, and curating open-source speech datasets.',
    iconKey: 'cpu',
    stack: ['Python / PyTorch', 'Qwen 2.5', 'GPT-SoVITS', 'Ollama', 'HuggingFace'],
    illustration: 'ai',
  },
  {
    index: '03',
    title: 'Web, Desktop & Mobile UI',
    desc: 'Building fast, responsive interfaces across web apps, Tauri desktop companions, and mobile.',
    iconKey: 'globe',
    stack: ['React / Next.js', 'TypeScript', 'Tauri / Rust', 'Flutter', 'Tailwind CSS'],
    illustration: 'browser',
  },
  {
    index: '04',
    title: 'Linux, DevOps & K8s Tooling',
    desc: 'Designing isolated Kubernetes topologies with HAProxy DMZ routing, SealedSecrets GitOps, and CachyOS/Hyprland tooling.',
    iconKey: 'terminal',
    stack: ['Kubernetes (K8s)', 'HAProxy DMZ', 'SealedSecrets', 'CachyOS', 'Hyprland'],
    illustration: 'terminal',
  },
];

export type ToolIconKey =
  | 'laravel'
  | 'go'
  | 'java'
  | 'node'
  | 'react'
  | 'ts'
  | 'vue'
  | 'flutter'
  | 'rust'
  | 'tailwind'
  | 'linux'
  | 'docker'
  | 'postgres'
  | 'git'
  | 'python'
  | 'llm'
  | 'ollama'
  | 'webrtc';

export interface CapabilityGroup {
  title: string;
  categoryKey: 'backend' | 'frontend' | 'systems' | 'ai';
  skills: { name: string; icon: ToolIconKey }[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    title: 'Backend & Microservices',
    categoryKey: 'backend',
    skills: [
      { name: 'PHP / Laravel', icon: 'laravel' },
      { name: 'Golang & Gin', icon: 'go' },
      { name: 'gRPC / Protobuf', icon: 'go' },
      { name: 'Java / Spring Boot', icon: 'java' },
      { name: 'Node.js & REST API', icon: 'node' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    categoryKey: 'frontend',
    skills: [
      { name: 'React / Next.js', icon: 'react' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Flutter / Dart', icon: 'flutter' },
      { name: 'Kotlin (Android)', icon: 'java' },
      { name: 'Tauri / Rust', icon: 'rust' },
      { name: 'Cargo / Rust', icon: 'rust' },
      { name: 'PIXI.js / Live2D', icon: 'react' },
    ],
  },
  {
    title: 'Systems & Infrastructure',
    categoryKey: 'systems',
    skills: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Docker & K8s / K3s', icon: 'docker' },
      { name: 'HAProxy & GitOps', icon: 'git' },
      { name: 'PostgreSQL / MySQL', icon: 'postgres' },
      { name: 'Redis / SQLite', icon: 'postgres' },
      { name: 'Git & CI/CD', icon: 'git' },
    ],
  },
  {
    title: 'AI & Local Models',
    categoryKey: 'ai',
    skills: [
      { name: 'Python / FastAPI', icon: 'python' },
      { name: 'PyTorch', icon: 'llm' },
      { name: 'Local Model', icon: 'ollama' },
      { name: 'LoRA Fine-Tuning', icon: 'llm' },
      { name: 'GPT-SoVITS / TTS', icon: 'webrtc' },
      { name: 'WebRTC', icon: 'webrtc' },
      { name: 'HuggingFace', icon: 'ollama' },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: '2026 — 2027',
    badge: 'Upcoming',
    active: true,
    role: 'Backend & Microservices Engineer',
    org: 'Asqi',
    summary:
      'Architecting high-throughput microservices with Go and Java, implementing gRPC Protocol Buffers, Redis clusters, and Docker & Kubernetes deployments.',
    bullets: [
      'High-throughput gRPC & REST inter-service communication',
      'Distributed caching & concurrency control with Redis cluster',
    ],
    stack: ['Go', 'Java', 'gRPC', 'Redis', 'Docker', 'Kubernetes'],
  },
  {
    period: '2026 (3 Months)',
    badge: 'Internship',
    active: false,
    role: 'Backend Developer Intern',
    org: 'Asqi',
    summary:
      'Contributed to backend microservice endpoints using Go and Java, gRPC Protobuf schema contracts, database query optimization, and Docker workflows.',
    bullets: [
      'Designed gRPC Protobuf schema contracts & Redis cache layer',
      'Standardized local development environments with Docker',
    ],
    stack: ['Go', 'Java', 'Protobuf', 'Redis', 'Docker'],
  },
  {
    period: '2025 (6 Months)',
    badge: 'Apprenticeship',
    active: false,
    role: 'Backend Developer (Laravel Full)',
    org: 'Mobilus Interactive',
    summary:
      'Built fullstack Laravel web applications and backend architectures featuring 3NF relational schemas, protected REST APIs, and background queue workers.',
    bullets: [
      'Full Laravel architecture & Eloquent ORM optimization',
      'Team collaboration using structured Git branching workflows on Linux',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'REST API', 'Git'],
  },
  {
    period: 'Ongoing',
    badge: 'Independent R&D',
    active: true,
    role: 'Personal Projects & Systems Experiments',
    org: 'Lab',
    summary:
      'Continuous independent exploration across CachyOS/Hyprland rice configurations, Dockerized backend services, and local model orchestration.',
    bullets: [],
    stack: ['CachyOS', 'Hyprland', 'Docker', 'Local Model'],
  },
];

export const PROFILE_PHOTO_URL = '/profile-opt.webp';
export const PROJECTS_PER_PAGE = 4;

export const HELLO_SNIPPETS = [
  'console.log("Hello, World!");',
  'fmt.Println("Hello, World!")',
  'System.out.println("Hello, World!");',
  'print("Hello, World!")',
  'echo "Hello, World!";',
  'println!("Hello, World!");',
];

export interface NeutralTokens {
  bg: string;
  bgScrim: string;
  surfaceSecondary: string;
  elevated: string;
  primaryBtn: string;
  textHighlight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentText: string;
  borderSubtle: string;
  navActive: string;
  navInactive: string;
}

export interface HyprTokens {
  cardBg: string;
  barBg: string;
  text: string;
  mutedBg: string;
  mutedBgStrong: string;
  frameBg: string;
  tooltipBg: string;
  iconAccent: string;
}

export interface PreviewMediaState {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  hint?: string;
}

export function formatClock(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}
