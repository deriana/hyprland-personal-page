export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: 'Web & UI' | 'Systems & CLI' | 'Backend & Cloud';
  year: string;
  status: 'Production' | 'Open Source' | 'Featured';
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: string;
  repoUrl: string;
  liveUrl: string;
  banner: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: number; note: string }[];
}

export const PROFILE = {
  name: 'Deryana',
  fullName: 'Deryana Pratama',
  handle: '@deryana.dev',
  host: 'cachyos-x8664',
  role: 'Full-Stack & Systems Engineer',
  location: 'Jakarta, Indonesia',
  timezone: 'WIB (UTC+7)',
  email: 'hello@deryana.dev',
  github: 'github.com/deryana-dev',
  instagram: 'instagram.com/deryana.dev',
  linkedin: 'linkedin.com/in/deryana-dev',
  huggingface: 'huggingface.co/deryana-dev',
  uptime: '5h 7m',
  shell: 'fish 3.7',
  desktop: 'Hyprland 0.45',
  distro: 'CachyOS Linux',
  kernel: '6.12.4-cachyos',
  availability: 'Open for Senior / Staff Roles & Consulting',
  bio: 'I build high-performance web applications, resilient backend architectures, and interactive interfaces inspired by Linux desktop ricing. Focused on TypeScript, React, Rust, Go, and cloud-native infrastructure.',
  todayProgress: 72,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hyprshell-portfolio',
    name: 'HyprShell WebOS',
    tagline: 'Interactive Hyprland-inspired portfolio & tiling window manager',
    category: 'Web & UI',
    year: '2026',
    status: 'Featured',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'CSS Variables'],
    summary:
      'Browser-based Wayland/Hyprland desktop environment simulation featuring a tiling & floating window manager, interactive terminal, file manager, and live palette switcher.',
    highlights: [
      'Multi-workspace (1–5) with instant window switching',
      'Interactive terminal supporting UNIX commands & portfolio CLI',
      'Dynamic 5-swatch theme engine updating the entire shell in real time',
    ],
    metrics: '60 FPS • < 120KB gzipped',
    repoUrl: 'https://github.com/deryana-dev/hyprshell-webos',
    liveUrl: 'https://deryana.dev',
    banner: '/projects/hyprshell.svg',
  },
  {
    id: 'orbiteam-sync',
    name: 'OrbiTeam Sync Engine',
    tagline: 'Distributed identity & microservice synchronization gateway',
    category: 'Backend & Cloud',
    year: '2026',
    status: 'Production',
    stack: ['Go', 'Keycloak', 'PostgreSQL', 'Redis', 'Docker'],
    summary:
      'Account synchronization, RBAC, and audit trail orchestration platform across dozens of enterprise microservices with zero-downtime migration.',
    highlights: [
      'Handles 250k+ daily sync events with idempotency keys',
      'Automated circuit-breaker & dead-letter queue retry worker',
      'Reduced new user provisioning time by 84%',
    ],
    metrics: '99.98% Uptime • 18ms p95',
    repoUrl: 'https://github.com/deryana-dev/orbiteam-sync',
    liveUrl: 'https://orbiteam.deryana.dev',
    banner: '/projects/orbiteam.svg',
  },
  {
    id: 'cachypulse-ebpf',
    name: 'CachyPulse Telemetry',
    tagline: 'Lightweight Rust + eBPF system & container profiler',
    category: 'Systems & CLI',
    year: '2025',
    status: 'Open Source',
    stack: ['Rust', 'eBPF', 'Ratatui', 'Tokio', 'Prometheus'],
    summary:
      'Ultra-lightweight kernel-level telemetry agent for monitoring CPU, memory pressure, I/O latency, and socket throughput directly from a terminal TUI.',
    highlights: [
      'CPU overhead under 0.4% at high production load',
      'Native metric export to OpenTelemetry & Prometheus',
      'Interactive TUI inspired by btop and Hyprland widgets',
    ],
    metrics: '1.4k ★ GitHub • 8MB RAM',
    repoUrl: 'https://github.com/deryana-dev/cachypulse',
    liveUrl: 'https://crates.io/crates/cachypulse',
    banner: '/projects/cachypulse.svg',
  },
  {
    id: 'kopicloud-pos',
    name: 'KopiCloud POS',
    tagline: 'Offline-first multi-outlet F&B point of sale & inventory',
    category: 'Web & UI',
    year: '2025',
    status: 'Production',
    stack: ['Next.js', 'IndexedDB', 'Node.js', 'Prisma', 'WebSocket'],
    summary:
      'Modern point-of-sale system for coffee shop chains with automatic offline-to-online sync, WebUSB thermal receipt printing, and real-time analytics.',
    highlights: [
      'Runs 100% offline during network outages using CRDT sync',
      'Deployed across 45+ active outlets in Greater Jakarta',
      'Real-time owner dashboard with inventory forecasting',
    ],
    metrics: '45+ Outlets • 12k tx/day',
    repoUrl: 'https://github.com/deryana-dev/kopicloud-pos',
    liveUrl: 'https://kopicloud.id',
    banner: '/projects/kopicloud.svg',
  },
  {
    id: 'neuralnotes-cli',
    name: 'NeuralNotes CLI',
    tagline: 'Local-first semantic markdown knowledge base in your terminal',
    category: 'Systems & CLI',
    year: '2024',
    status: 'Open Source',
    stack: ['TypeScript', 'SQLite', 'Vector Search', 'Neovim'],
    summary:
      'Markdown-based developer note-taking tool that indexes thousands of local notes with instant semantic search.',
    highlights: [
      'Direct integration with Telescope.nvim and fzf',
      'Optional end-to-end encryption for sensitive notes',
      'Sub-20ms search across 10,000+ markdown files',
    ],
    metrics: '820 ★ GitHub • Zero Cloud Lock-in',
    repoUrl: 'https://github.com/deryana-dev/neuralnotes',
    liveUrl: 'https://npmjs.com/package/neuralnotes',
    banner: '/projects/neuralnotes.svg',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Senior Full-Stack & Platform Engineer',
    company: 'Nusantara Digital Labs',
    period: '2024 — Present',
    location: 'Jakarta (Hybrid)',
    summary:
      'Leading frontend & microservice architecture for national-scale enterprise systems.',
    achievements: [
      'Designed a React + TypeScript design system that accelerated feature delivery by 2.3x.',
      'Optimized PostgreSQL queries & Redis caching, cutting latency by 62%.',
      'Built automated CI/CD pipelines with SonarQube & container security scanning.',
    ],
  },
  {
    role: 'Backend & DevOps Engineer',
    company: 'AwanKarya Cloud',
    period: '2022 — 2024',
    location: 'Remote',
    summary:
      'Managed Kubernetes infrastructure, Go services, and Keycloak SSO integrations.',
    achievements: [
      'Migrated monolith to Go & gRPC microservice architecture.',
      'Improved deployment reliability using canary releases and Prometheus alerting.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Studio Piksel Kreatif',
    period: '2020 — 2022',
    location: 'Bandung',
    summary:
      'Built interactive web interfaces, micro-animations, and analytics dashboards.',
    achievements: [
      'Delivered 15+ client web projects with 95+ Lighthouse Performance scores.',
      'Introduced accessibility standards and automated component testing.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & UI Craft',
    items: [
      { name: 'React / Next.js', level: 96, note: '5+ yrs' },
      { name: 'TypeScript', level: 95, note: 'Strict & Type-safe' },
      { name: 'Tailwind CSS / Motion', level: 94, note: 'Design Systems' },
      { name: 'WebGL / Canvas', level: 78, note: 'Interactive Visuals' },
    ],
  },
  {
    category: 'Backend & Systems',
    items: [
      { name: 'Node.js / NestJS', level: 92, note: 'REST & GraphQL' },
      { name: 'Go (Golang)', level: 88, note: 'Microservices & CLI' },
      { name: 'Rust', level: 80, note: 'Systems & Telemetry' },
      { name: 'PostgreSQL / Redis', level: 90, note: 'Tuning & Caching' },
    ],
  },
  {
    category: 'Linux, DevOps & Rice',
    items: [
      { name: 'Arch / CachyOS & Hyprland', level: 95, note: 'Wayland Daily Driver' },
      { name: 'Docker & Kubernetes', level: 87, note: 'Production Ops' },
      { name: 'Keycloak / OAuth2 / OIDC', level: 89, note: 'Enterprise IAM' },
      { name: 'Neovim / Fish / Git', level: 94, note: 'Workflow Automation' },
    ],
  },
];

export interface VfsNode {
  name: string;
  type: 'dir' | 'file';
  size?: string;
  modified: string;
  icon?: string;
  content?: string;
  openApp?: 'about' | 'projects' | 'resume' | 'contact' | 'terminal';
  children?: VfsNode[];
}

export const VIRTUAL_FS: VfsNode = {
  name: '~',
  type: 'dir',
  modified: 'Dec 07 13:44',
  children: [
    {
      name: 'About.md',
      type: 'file',
      size: '2.4 KB',
      modified: 'Dec 07 13:10',
      openApp: 'about',
      content: `# Deryana Pratama (@deryana.dev)\n\nRole     : Full-Stack & Systems Engineer\nLocation : Jakarta, Indonesia (WIB / UTC+7)\nOS       : CachyOS Linux (x86_64) • Hyprland 0.45\n\n## Summary\nI am an engineer combining backend architecture precision with clean\nfrontend craft. Experienced with TypeScript, React, Go, Rust, PostgreSQL,\nand the Linux/Wayland ecosystem.\n\n## Core Principles\n- Clean, maintainable, and observable systems\n- Sub-100ms user interaction feel\n- Keyboard-first productivity`,
    },
    {
      name: 'Resume.pdf',
      type: 'file',
      size: '148 KB',
      modified: 'Dec 05 09:20',
      openApp: 'resume',
      content:
        'Curriculum Vitae — Deryana Pratama (2020–2026). Double-click or run `open resume` for the full preview.',
    },
    {
      name: 'Projects',
      type: 'dir',
      modified: 'Dec 07 12:30',
      children: PROJECTS.map((p) => ({
        name: `${p.id}.md`,
        type: 'file' as const,
        size: '4.1 KB',
        modified: `${p.year}`,
        openApp: 'projects' as const,
        content: `# ${p.name} (${p.year})\nStatus : ${p.status}\nStack  : ${p.stack.join(', ')}\nMetrics: ${p.metrics}\n\n${p.summary}\n\nHighlights:\n${p.highlights.map((h) => `- ${h}`).join('\n')}\n\nRepo: ${p.repoUrl}\nLive: ${p.liveUrl}`,
      })),
    },
    {
      name: 'Skills',
      type: 'dir',
      modified: 'Dec 04 18:12',
      children: [
        {
          name: 'stack.json',
          type: 'file',
          size: '1.8 KB',
          modified: 'Dec 04 18:12',
          content: JSON.stringify(
            SKILL_GROUPS.reduce(
              (acc, g) => ({
                ...acc,
                [g.category]: g.items.map((i) => `${i.name} (${i.level}%)`),
              }),
              {}
            ),
            null,
            2
          ),
        },
        {
          name: 'linux-rice.conf',
          type: 'file',
          size: '920 B',
          modified: 'Dec 07 08:45',
          content: `# Daily Driver Setup\ndistro = CachyOS x86_64\nwm = Hyprland (Wayland)\nbar = Quickshell / Waybar\nterminal = kitty + fish\neditor = Neovim (LazyVim)\ntheme = Amethyst Dusk (Dynamic Palette)`,
        },
      ],
    },
    {
      name: 'Experience',
      type: 'dir',
      modified: 'Nov 29 14:00',
      children: [
        {
          name: 'timeline.md',
          type: 'file',
          size: '3.2 KB',
          modified: 'Nov 29 14:00',
          openApp: 'resume',
          content: EXPERIENCES.map(
            (e) =>
              `## ${e.role} @ ${e.company}\n${e.period} • ${e.location}\n${e.summary}\n${e.achievements.map((a) => `  * ${a}`).join('\n')}`
          ).join('\n\n'),
        },
      ],
    },
    {
      name: 'Certificates',
      type: 'dir',
      modified: 'Oct 18 11:05',
      children: [
        {
          name: 'CKA-Kubernetes.cert',
          type: 'file',
          size: '640 B',
          modified: '2025',
          content:
            'Certified Kubernetes Administrator (CKA)\nIssuer: Cloud Native Computing Foundation (CNCF)\nCredential ID: LF-CKA-2025-8841\nStatus: Active',
        },
        {
          name: 'AWS-Solutions-Architect.cert',
          type: 'file',
          size: '612 B',
          modified: '2024',
          content:
            'AWS Certified Solutions Architect – Associate\nIssuer: Amazon Web Services\nCredential ID: AWS-SAA-C03-9920\nStatus: Active',
        },
      ],
    },
    {
      name: '.config',
      type: 'dir',
      modified: 'Dec 07 07:15',
      children: [
        {
          name: 'hypr',
          type: 'dir',
          modified: 'Dec 07 07:15',
          children: [
            {
              name: 'hyprland.conf',
              type: 'file',
              size: '1.5 KB',
              modified: 'Dec 07 07:15',
              content: `# ~/.config/hypr/hyprland.conf\nmonitor=,preferred,auto,1\n\ngeneral {\n    gaps_in = 6\n    gaps_out = 12\n    border_size = 2\n    col.active_border = rgba(b797b1ee) rgba(7d688dee) 45deg\n    col.inactive_border = rgba(4f4056aa)\n    layout = dwindle\n}\n\ndecoration {\n    rounding = 16\n    blur {\n        enabled = true\n        size = 6\n        passes = 3\n    }\n}\n\n# Portfolio Keybinds\nbind = SUPER, Return, exec, kitty\nbind = SUPER, E, exec, thunar\nbind = SUPER, Space, exec, rofi -show drun`,
            },
          ],
        },
      ],
    },
    {
      name: 'Contact.txt',
      type: 'file',
      size: '512 B',
      modified: 'Dec 07 13:00',
      openApp: 'contact',
      content: `Email    : hello@deryana.dev\nGitHub   : https://github.com/deryana-dev\nLinkedIn : https://linkedin.com/in/deryana-dev\nLocation : Jakarta, Indonesia\n\nOpen the Contact app or type 'open contact' in the terminal to send a message directly.`,
    },
  ],
};
