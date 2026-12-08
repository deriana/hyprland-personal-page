export type NavSectionId = 'home' | 'hyprland-os' | 'capabilities' | 'portfolio' | 'contact';

export const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'hyprland-os', label: 'Workspace' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'capabilities', label: 'Skills' },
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
  | 'springboot'
  | 'go'
  | 'laravel'
  | 'node'
  | 'ts'
  | 'react'
  | 'linux'
  | 'docker'
  | 'kubernetes'
  | 'cicd'
  | 'postgres'
  | 'mysql'
  | 'redis'
  | 'python'
  | 'pytorch'
  | 'lora'
  | 'audio'
  | 'huggingface'
  | 'rust';

export interface CapabilityGroup {
  title: string;
  subtitle: string;
  categoryKey: 'backend' | 'infra' | 'ai';
  skills: { name: string; icon: ToolIconKey }[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    title: 'Backend & Application Stack',
    subtitle: 'High-throughput APIs, enterprise services, and full-stack web delivery.',
    categoryKey: 'backend',
    skills: [
      { name: 'Java (Spring Boot)', icon: 'springboot' },
      { name: 'Go (Fiber, gRPC/Protobuf)', icon: 'go' },
      { name: 'PHP (Laravel)', icon: 'laravel' },
      { name: 'Node.js', icon: 'node' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'React / Next.js', icon: 'react' },
    ],
  },
  {
    title: 'Infrastructure, Data & DevOps',
    subtitle: 'Container orchestration, automated delivery, and reliable persistence layers.',
    categoryKey: 'infra',
    skills: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Kubernetes (K8s/k3s)', icon: 'kubernetes' },
      { name: 'CI/CD & GitOps', icon: 'cicd' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
  {
    title: 'AI Engineering & Systems',
    subtitle: 'Local LLM orchestration, model fine-tuning, and native desktop runtimes.',
    categoryKey: 'ai',
    skills: [
      { name: 'Python (FastAPI)', icon: 'python' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'LLM Fine-Tuning (LoRA)', icon: 'lora' },
      { name: 'TTS / Audio Pipeline', icon: 'audio' },
      { name: 'Hugging Face', icon: 'huggingface' },
      { name: 'Rust / Tauri', icon: 'rust' },
    ],
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
  credentialId: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Provincial Finalist, Lomba Kompetensi Siswa (LKS) Web Technologies',
    issuer: 'West Java',
    period: 'Jul 2025',
    credentialId: 'C35C5D1633',
  },
  {
    title: 'Cloud Practitioner Essentials (AWS Cloud)',
    issuer: 'Dicoding Indonesia',
    period: 'Dec 2024 — Dec 2027',
    credentialId: 'KEXLYKE5WZG2',
  },
  {
    title: 'Back-End Development with JavaScript',
    issuer: 'Dicoding Indonesia',
    period: 'Dec 2024 — Dec 2027',
    credentialId: 'L4PQ50Q9VZO1',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'Dicoding Indonesia',
    period: 'Dec 2024 — Dec 2027',
    credentialId: '1RXY28449XVM',
  },
  {
    title: 'ASEAN Data Science Explorers (ASEAN DSE)',
    issuer: 'SAP & ASEAN Foundation',
    period: 'May 2024',
    credentialId: '3753/SERT/24-DSI-04/V/2024',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: '2026 — 2027',
    badge: 'Active',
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
    period: '2025 (3 Months)',
    badge: 'Apprenticeship',
    active: false,
    role: 'Full-Stack Web Developer (Laravel)',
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
export const PROFILE_PHOTOS = [
  '/profile-opt.webp',
  '/profile/profile-2.webp',
  '/profile/profile-3.webp',
] as const;

export function pickRandomProfilePhoto(exclude?: string): string {
  const pool = exclude ? PROFILE_PHOTOS.filter((src) => src !== exclude) : PROFILE_PHOTOS;
  return pool[Math.floor(Math.random() * pool.length)] || PROFILE_PHOTO_URL;
}

export const AZUKI_AVATARS = [
  '/azuki/azuki-1.webp',
  '/azuki/azuki-2.webp',
  '/azuki/azuki-3.webp',
  '/azuki/azuki-4.webp',
  '/azuki/azuki-5.webp',
] as const;

export function pickRandomAzuki(exclude?: string): string {
  const pool = exclude ? AZUKI_AVATARS.filter((src) => src !== exclude) : AZUKI_AVATARS;
  return pool[Math.floor(Math.random() * pool.length)] || AZUKI_AVATARS[0];
}

export const PROJECTS_PER_PAGE = 4;

export const HELLO_SNIPPETS = [
  'console.log("Hello, World!");',       // JavaScript / TypeScript
  'fmt.Println("Hello, World!")',        // Go
  'System.out.println("Hello, World!");',// Java
  'print("Hello, World!")',              // Python
  'echo "Hello, World!";',               // PHP
  'println!("Hello, World!");',          // Rust
  'printf("Hello, World!\\n");',         // C
  'echo "Hello, World!"',                // Bash / Fish Shell
  '01001000 01001001',                   // Binary ("HI")
  '.... . .-.. .-.. ---',                // Morse ("HELLO")
  '0x48 0x45 0x4C 0x4C 0x4F',            // Hex ("HELLO")
  'Hello, World!',                       // English
  'Halo, Dunia!',                        // Indonesian
  'こんにちは、世界！',                    // Japanese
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
