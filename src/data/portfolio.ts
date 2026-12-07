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
  bio: 'Saya membangun aplikasi web berkinerja tinggi, arsitektur backend yang tangguh, serta antarmuka interaktif dengan sentuhan estetika Linux desktop rice. Fokus pada TypeScript, React, Rust, Go, dan infrastruktur cloud-native.',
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
      'Simulasi desktop environment Wayland/Hyprland di browser lengkap dengan tiling & floating window manager, terminal interaktif, file manager, dan live palette switcher.',
    highlights: [
      'Multi-workspace (1–5) dengan perpindahan jendela instan',
      'Terminal interaktif mendukung perintah UNIX & portfolio CLI',
      'Dynamic 5-swatch theme engine yang mengubah seluruh shell secara real-time',
    ],
    metrics: '60 FPS • < 120KB gzipped',
    repoUrl: 'https://github.com/deryana-dev/hyprshell-webos',
    liveUrl: 'https://deryana.dev',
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
      'Platform orkestrasi sinkronisasi akun, RBAC, dan audit trail lintas puluhan microservice pemerintahan dengan zero-downtime migration.',
    highlights: [
      'Menangani 250k+ event sinkronisasi harian dengan idempotency key',
      'Automated circuit-breaker & dead-letter queue retry worker',
      'Mengurangi waktu provisioning user baru hingga 84%',
    ],
    metrics: '99.98% Uptime • 18ms p95',
    repoUrl: 'https://github.com/deryana-dev/orbiteam-sync',
    liveUrl: 'https://orbiteam.deryana.dev',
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
      'Agen telemetri kernel-level super ringan untuk memantau CPU, memory pressure, I/O latency, dan socket throughput langsung dari terminal TUI.',
    highlights: [
      'Overhead CPU di bawah 0.4% pada beban produksi tinggi',
      'Ekspor metrik native ke OpenTelemetry & Prometheus',
      'TUI interaktif terinspirasi dari btop dan Hyprland widgets',
    ],
    metrics: '1.4k ★ GitHub • 8MB RAM',
    repoUrl: 'https://github.com/deryana-dev/cachypulse',
    liveUrl: 'https://crates.io/crates/cachypulse',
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
      'Sistem kasir modern untuk jaringan kedai kopi dengan sinkronisasi otomatis saat koneksi kembali, cetak struk thermal WebUSB, dan analitik real-time.',
    highlights: [
      'Tetap berjalan 100% saat internet terputus menggunakan CRDT sync',
      'Digunakan oleh 45+ outlet aktif di Jabodetabek',
      'Dashboard owner real-time dengan prediksi stok bahan baku',
    ],
    metrics: '45+ Outlets • 12k tx/day',
    repoUrl: 'https://github.com/deryana-dev/kopicloud-pos',
    liveUrl: 'https://kopicloud.id',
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
      'Alat pencatat berbasis markdown untuk developer yang mengindeks ribuan catatan secara lokal dengan pencarian semantik instan.',
    highlights: [
      'Integrasi langsung dengan Telescope.nvim dan fzf',
      'Enkripsi end-to-end opsional untuk catatan sensitif',
      'Pencarian sub-20ms untuk 10.000+ file markdown',
    ],
    metrics: '820 ★ GitHub • Zero Cloud Lock-in',
    repoUrl: 'https://github.com/deryana-dev/neuralnotes',
    liveUrl: 'https://npmjs.com/package/neuralnotes',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Senior Full-Stack & Platform Engineer',
    company: 'Nusantara Digital Labs',
    period: '2024 — Sekarang',
    location: 'Jakarta (Hybrid)',
    summary:
      'Memimpin arsitektur frontend & microservice untuk sistem enterprise berskala nasional.',
    achievements: [
      'Merancang design system React + TypeScript yang mempercepat rilis fitur 2.3x.',
      'Mengoptimalkan query PostgreSQL & caching Redis sehingga latency turun 62%.',
      'Membangun pipeline CI/CD terotomasi dengan SonarQube & container security scan.',
    ],
  },
  {
    role: 'Backend & DevOps Engineer',
    company: 'AwanKarya Cloud',
    period: '2022 — 2024',
    location: 'Remote',
    summary:
      'Mengelola infrastruktur Kubernetes, layanan Go, dan integrasi SSO Keycloak.',
    achievements: [
      'Migrasi monolith ke arsitektur microservice berbasis Go & gRPC.',
      'Meningkatkan reliabilitas deployment dengan canary release dan Prometheus alerting.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Studio Piksel Kreatif',
    period: '2020 — 2022',
    location: 'Bandung',
    summary:
      'Membangun antarmuka web interaktif, animasi mikro, dan dashboard analitik.',
    achievements: [
      'Mengembangkan 15+ proyek web klien dengan skor Lighthouse Performance 95+.',
      'Memperkenalkan standar aksesibilitas dan pengujian komponen otomatis.',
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
      content: `# Deryana Pratama (@deryana.dev)\n\nRole     : Full-Stack & Systems Engineer\nLocation : Jakarta, Indonesia (WIB / UTC+7)\nOS       : CachyOS Linux (x86_64) • Hyprland 0.45\n\n## Ringkasan\nSaya adalah engineer yang menggabungkan ketajaman arsitektur backend\ndengan estetika antarmuka frontend yang presisi. Terbiasa bekerja dengan\nTypeScript, React, Go, Rust, PostgreSQL, serta ekosistem Linux/Wayland.\n\n## Prinsip Kerja\n- Clean, maintainable, and observable systems\n- Sub-100ms user interaction feel\n- Keyboard-first productivity`,
    },
    {
      name: 'Resume.pdf',
      type: 'file',
      size: '148 KB',
      modified: 'Dec 05 09:20',
      openApp: 'resume',
      content:
        'Curriculum Vitae — Deryana Pratama (2020–2026). Klik dua kali atau jalankan `open resume` untuk melihat pratinjau lengkap.',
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
      content: `Email    : hello@deryana.dev\nGitHub   : https://github.com/deryana-dev\nLinkedIn : https://linkedin.com/in/deryana-dev\nLocation : Jakarta, Indonesia\n\nSilakan buka aplikasi Contact atau ketik 'open contact' di terminal untuk mengirim pesan langsung.`,
    },
  ],
};
