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
    title: 'Linux & Systems Tooling',
    desc: 'Automating workflows, Wayland desktop environments, and reproducible infrastructure on Linux.',
    iconKey: 'terminal',
    stack: ['CachyOS', 'Arch Linux', 'Hyprland', 'HAProxy', 'GitOps'],
    illustration: 'terminal',
  },
];

export const CAPABILITY_GROUPS = [
  {
    title: 'Backend Development',
    skills: [
      { name: 'PHP / Laravel', level: 'Mastery' },
      { name: 'Golang & gRPC', level: 'Primary' },
      { name: 'Java / Spring Boot', level: 'Proficient' },
      { name: 'Node.js & REST API', level: 'Primary' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    skills: [
      { name: 'React / Next.js', level: 'Primary' },
      { name: 'TypeScript', level: 'Proficient' },
      { name: 'Vue.js', level: 'Familiar' },
      { name: 'Tailwind CSS', level: 'Primary' },
    ],
  },
  {
    title: 'Systems & Infrastructure',
    skills: [
      { name: 'Linux (CachyOS)', level: 'Primary' },
      { name: 'Docker & Kubernetes', level: 'Proficient' },
      { name: 'PostgreSQL / Redis', level: 'Primary' },
      { name: 'Git & CI/CD', level: 'Primary' },
    ],
  },
  {
    title: 'AI & Experimentation',
    skills: [
      { name: 'Python / FastAPI', level: 'Proficient' },
      { name: 'LLM Fine-Tuning', level: 'Familiar' },
      { name: 'Ollama & Qwen 2.5B', level: 'Exploring' },
      { name: 'WebRTC & Kokoro TTS', level: 'Exploring' },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: '2026 — 2027',
    badge: 'Upcoming',
    role: 'Backend & Microservices Engineer',
    org: 'Asqi',
    summary:
      'Arsitektur layanan microservices berkecepatan tinggi dengan Go dan Java, gRPC Protocol Buffers, Redis cluster, serta deployment Docker & Kubernetes.',
    bullets: [
      'High-Throughput gRPC & REST inter-service communication',
      'Distributed caching & concurrency control dengan Redis cluster',
    ],
  },
  {
    period: '2026 (3 Months)',
    badge: 'Internship',
    role: 'Backend Developer Intern',
    org: 'Asqi',
    summary:
      'Berkontribusi dalam pengembangan endpoint microservice backend menggunakan Go dan Java, kontrak schema gRPC Protobuf, optimasi query, dan Docker.',
    bullets: [
      'Perancangan kontrak schema gRPC Protobuf & Redis cache layer',
      'Standardisasi environment pengembangan lokal dengan Docker',
    ],
  },
  {
    period: '2025 (6 Months)',
    badge: 'Apprenticeship',
    role: 'Backend Developer (Laravel Full)',
    org: 'Mobilus Interactive',
    summary:
      'Mengembangkan arsitektur backend dan aplikasi web fullstack berbasis Laravel, skema relasional 3NF, REST API terproteksi, dan background queue worker.',
    bullets: [
      'Full Laravel architecture & Eloquent ORM optimization',
      'Kolaborasi tim menggunakan alur Git branching di Linux',
    ],
  },
  {
    period: 'Ongoing',
    badge: 'Independent R&D',
    role: 'Personal Projects & Systems Experiments',
    org: '',
    summary:
      'Continuous independent exploration across CachyOS/Hyprland rice configurations, Dockerized backend services, and local LLM orchestration with Ollama.',
    bullets: [],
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
