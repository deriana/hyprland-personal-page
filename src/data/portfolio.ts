export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  client?: string;
  year: string;
  status: string;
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
  fullName: 'Deryana Maruf',
  handle: '@deriana',
  host: 'cachyos-1337',
  role: 'Backend Developer & DevOps Engineer',
  location: 'Bandung, Indonesia',
  timezone: 'WIB (UTC+7)',
  email: 'deryana.maruf@gmail.com',
  github: 'github.com/deriana',
  instagram: 'instagram.com/deryana.dev',
  linkedin: 'linkedin.com/in/deryana-ma-ruf-00b926292',
  huggingface: 'huggingface.co/deriana',
  uptime: '5h 7m',
  shell: 'fish 3.7',
  desktop: 'Hyprland 0.45',
  distro: 'CachyOS Linux',
  kernel: '6.12.4-cachyos',
  availability: 'Open to Global Remote Roles & Consulting',
  bio: 'I engineer reliable backend systems, high-throughput APIs, and cloud-native Linux environments. My primary stack centers on Java, Go, Node.js, and Laravel, paired with modern frontend delivery in React, Next.js, and Vue.',
  todayProgress: 72,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wangsa-tea',
    name: 'Wangsa Tea',
    tagline: 'Platform Ekspor & Katalog Teh Artisan untuk UMKM',
    category: 'E-Commerce & Export',
    client: 'Wangsa Tea Nusantara',
    year: '2025',
    status: 'Production',
    stack: ['Next.js', 'React', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
    summary:
      'Platform web untuk memberdayakan UMKM teh lokal Indonesia agar dapat menembus pasar ekspor global. Menyediakan katalog varian teh artisan, kalkulator freight kontainer, dan verifikasi sertifikasi mutu komoditas.',
    highlights: [
      'Katalog Digital Artisan Tea (White, Green, Black, Oolong)',
      'Inquiry Pesanan Ekspor B2B & Negosiasi Volume Kontainer',
      'Kalkulator Estimasi Biaya Logistik & Freight Ekspor',
      'Traceability Sertifikasi Mutu (Halal, BPOM, Organik)',
      'Multi-Currency Invoicing & Pembayaran Internasional',
    ],
    metrics: '100+ Petani • Global Market',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/wangsa-tea.webp',
  },
  {
    id: 'neuro-learn',
    name: 'Neuro Learn',
    tagline: 'Platform Belajar Mandiri Berbasis AI Fine-Tuning',
    category: 'AI & Machine Learning',
    client: 'Neuro Learn',
    year: '2025',
    status: 'Featured',
    stack: ['React', 'FastAPI', 'Python', 'LLM', 'Tailwind CSS'],
    summary:
      'Aplikasi belajar mandiri berbasis model AI yang di-tuning khusus dengan API key mandiri. Dilengkapi chatbot independen tanpa kontrol pihak ketiga untuk menjamin 100% privasi data pengguna.',
    highlights: [
      'Model AI Kustom dengan Fine-Tuning Mandiri',
      'Asisten AI Bebas Kontrol Pihak Ketiga (100% Private)',
      'Generator Kurikulum Otomatis dalam Hitungan Detik',
      'Struktur Pembelajaran Mendalam & Terpersonalisasi',
    ],
    metrics: '100% Local • < 400ms',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/neuro-learn.webp',
  },
  {
    id: 'enterprise-hris',
    name: 'Enterprise HRIS',
    tagline: 'Sistem Manajemen SDM, Presensi Face ID & Payroll',
    category: 'Enterprise HRIS',
    client: 'Enterprise HRIS',
    year: '2025',
    status: 'Production',
    stack: ['React', 'Laravel', 'MySQL', 'Face Recognition', 'Tailwind CSS'],
    summary:
      'Sistem HRIS komprehensif untuk perusahaan skala besar. Mengintegrasikan absensi biometrik Face ID anti-spoofing, persetujuan cuti berjenjang, dan kalkulasi otomatis penggajian karyawan.',
    highlights: [
      'Dashboard Admin & Karyawan Interaktif',
      'Presensi Biometrik Wajah AI & Geofencing GPS',
      'Alur Persetujuan Cuti Bertingkat Real-Time',
      'Kalkulasi Otomatis Penggajian (Payroll Engine)',
    ],
    metrics: '100% Akurasi • Zero Fraud',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/hris-system.webp',
  },
  {
    id: 'ai-chat-voice-vision',
    name: 'AI Chat Voice & Vision',
    tagline: 'Chatbot Open-Source dengan Qwen 2.5B & Kokoro TTS',
    category: 'AI & Machine Learning',
    client: 'Open Source AI',
    year: '2025',
    status: 'Open Source',
    stack: ['Qwen 2.5B', 'Kokoro TTS', 'WebRTC', 'Python', 'React'],
    summary:
      'Platform AI chatbot interaktif yang memadukan LLM Qwen 2.5B lokal dengan suara neural alami Kokoro 82M TTS. Mendukung integrasi input suara dan feed kamera secara real-time via WebRTC.',
    highlights: [
      'Mesin Percakapan Model Lokal Qwen 2.5B',
      'Sintesis Suara Alami Berlatensi Rendah Kokoro 82M',
      'Integrasi Kamera & Screen Sharing Stream via WebRTC',
      '100% Self-Hosted & Bebas Biaya Langganan',
    ],
    metrics: '< 300ms Latensi • Kokoro 82M',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/ai-chat-waifu.webp',
  },
  {
    id: 'garment-oms',
    name: 'Garment & Order Management',
    tagline: 'Sistem Manajemen Pesanan & Produksi Konveksi',
    category: 'ERP & Manufacturing',
    client: 'Textile Manufacturing',
    year: '2025',
    status: 'Production',
    stack: ['Laravel', 'PHP', 'MySQL', 'ERP', 'Tailwind CSS'],
    summary:
      'Sistem operasional konveksi end-to-end untuk melacak status pesanan produksi mulai dari cutting, sewing, QC, hingga pengiriman, serta manajemen inventaris bahan baku kain.',
    highlights: [
      'Pelacakan Status Produksi (Cutting, Sewing, QC, Packing)',
      'Manajemen Inventaris Bahan Baku Kain & Aksesoris',
      'Otomatisasi Surat Jalan & Label Ekspedisi',
      'Laporan Finansial & Margin Keuntungan per PO',
    ],
    metrics: '100% Real-Time • +45% Speed',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/garment-oms.svg',
  },
  {
    id: 'hospital-simrs',
    name: 'Hospital SIMRS Core',
    tagline: 'Sistem Informasi Rumah Sakit & Rekam Medis Elektronik',
    category: 'HealthTech',
    client: 'Integrated Healthcare',
    year: '2025',
    status: 'Production',
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'SIMRS', 'HealthTech'],
    summary:
      'Modul inti sistem informasi rumah sakit dengan rekam medis elektronik terstandarisasi ICD-10, sistem antrean poli rawat jalan, e-resep farmasi, dan ketersediaan bed rawat inap.',
    highlights: [
      'Rekam Medis Elektronik (EMR) Standar ICD-10',
      'Antrean Poli & Penjadwalan Dokter Spesialis',
      'Integrasi Farmasi Elektronik (E-Resep)',
      'Manajemen Ketersediaan Bed Kamar Real-Time',
    ],
    metrics: '-60% Waktu Tunggu • 100% Akurasi',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/hospital-simrs.svg',
  },
  {
    id: 'plantation-logistics',
    name: 'Plantation & Logistics',
    tagline: 'Sistem Panen & Logistik Kelapa Sawit Terintegrasi',
    category: 'AgriTech & Logistics',
    client: 'Agro Enterprise',
    year: '2025',
    status: 'Production',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Supply Chain'],
    summary:
      'Sistem pencatatan panen perkebunan kelapa sawit dengan integrasi jembatan timbang otomatis di pabrik, manajemen armada truk angkut, dan analitik rendemen ekstraksi minyak (CPO).',
    highlights: [
      'Pencatatan Hasil Panen Buah Sawit per Afdeling',
      'Integrasi Sensor Jembatan Timbang Pabrik Otomatis',
      'Manajemen Armada Truk & Dispatching Perkebunan',
      'Analitik Rendemen Ekstraksi Minyak Sawit (CPO)',
    ],
    metrics: '99.98% Akurasi • < 45 Detik',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/plantation-logistics.svg',
  },
  {
    id: 'gov-datahub',
    name: 'Government Core Data Hub',
    tagline: 'Jantung Pusat Transaksi & Pertukaran Data 5 Layanan Microservice',
    category: 'Distributed Systems',
    client: 'Government Ecosystem (Confidential)',
    year: '2026',
    status: 'Featured',
    stack: ['Golang', 'gRPC', 'Protobuf', 'Redis', 'Kubernetes', 'Microservices'],
    summary:
      'Sistem backbone jantung data terpusat untuk pertukaran dan konsistensi transaksi data antar 5 microservice pemerintahan menggunakan gRPC binary multiplexing, Protocol Buffers, dan Go dengan distributed caching.',
    highlights: [
      'Backbone Pertukaran Data Real-Time Antar 5 Microservice Pemerintahan',
      'Komunikasi Berkecepatan Tinggi via gRPC Binary Multiplexing & Protocol Buffers',
      'Mesin Transaksi Go Kinerja Tinggi Bebas Overhead Komputasi',
      'Distributed Cache & Idempotency Lock Menggunakan Redis Cluster',
      'Enkripsi Data In-Transit (mTLS) & Audit Log Konsistensi Transaksi',
    ],
    metrics: '5 Microservices • 50k+ RPS',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/gov-datahub.svg',
  },
  {
    id: 'banking-cashflow',
    name: 'Intercompany Banking Cash Flow',
    tagline: 'Pencatatan Arus Kas & Likuiditas Bank ke Entitas Anak Perusahaan',
    category: 'FinTech & Banking',
    client: 'National Banking Group (Confidential)',
    year: '2026',
    status: 'Production',
    stack: ['Golang', 'PostgreSQL', 'Redis', 'REST API', 'Docker', 'Microservices'],
    summary:
      'Sistem backend skala enterprise untuk pelacakan dan rekonsiliasi arus perputaran dana modal kerja antar bank nasional dengan entitas anak perusahaan menggunakan Go microservices dan ACID PostgreSQL.',
    highlights: [
      'Pencatatan Ledger Finansial Multi-Entitas Arus Kas Induk ke Anak Perusahaan',
      'Otomatisasi Validasi Batas Likuiditas & Allocation Settlement Harian',
      'Backend Berkinerja Tinggi Menggunakan Go & Arsitektur Microservices',
      'Penyimpanan Transaksional ACID PostgreSQL dengan Idempotency Redis',
      'Export Laporan Konsolidasi Finansial & Audit Trail Kepatuhan Regulasi',
    ],
    metrics: '99.99% Rekonsiliasi • < 15ms',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/banking-cashflow.svg',
  },
  {
    id: 'gov-hris',
    name: 'Civil Personnel HRIS Platform',
    tagline: 'Sistem Manajemen Kepegawaian & Tata Kelola ASN Terpadu',
    category: 'Enterprise HRIS',
    client: 'Government Institution (Confidential)',
    year: '2026',
    status: 'Production',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'Microservices'],
    summary:
      'Aplikasi kepegawaian berskala besar untuk tata kelola puluhan ribu personel ASN dengan manajemen berkas digital, workflow verifikasi berjenjang, tunjangan kinerja, dan integrasi mikroservis.',
    highlights: [
      'Manajemen Profil Terintegrasi Puluhan Ribu Aparatur Sipil Negara (ASN)',
      'Workflow Persetujuan Kenaikan Pangkat (KP) & Cuti Berjenjang Multi-Instansi',
      'Kalkulasi Otomatis Tunjangan Kinerja (Tukin) & Integrasi Sistem Pembayaran',
      'Backend Skalabilitas Tinggi Berbasis Java & Spring Boot Microservices',
      'Verifikasi Dokumen Digital Aman dengan Jejak Audit Kepatuhan Regulasi',
    ],
    metrics: '50.000+ Personel • -70% Proses',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/gov-hris.svg',
  },
  {
    id: 'national-simpeg',
    name: 'National Government SIMPEG & HRIS',
    tagline: 'Sistem Pengelolaan Pegawai, Absensi & Unit Kerja Nasional (Confidential)',
    category: 'GovTech & HRIS',
    client: 'National Government Agency (Confidential)',
    year: '2026',
    status: 'Production',
    stack: ['PHP / Laravel', 'PostgreSQL', 'Redis', 'REST API', 'Docker'],
    summary:
      'Sistem Informasi Kepegawaian (SIMPEG) internal untuk instansi pemerintah yang beroperasi di seluruh titik kantor regional dan unit kerja se-Indonesia, mencakup riwayat kepegawaian, dashboard monitoring, absensi multi-lokasi, kenaikan gaji berkala, mutasi jabatan, dan manajemen unit kerja.',
    highlights: [
      'Dashboard Monitoring & Riwayat Kepegawaian Terpusat (History & Audit Trail)',
      'Manajemen Absensi Multi-Titik Kerja Seluruh Indonesia dengan Validasi Wilayah',
      'Otomasi Kenaikan Gaji Berkala (KGB) & Workflow Kenaikan Pangkat/Jabatan',
      'Manajemen Struktur Organisasi, Unit Kerja & Penempatan Posko Regional',
      'Kontrol Akses Berbasis Role (RBAC) Aman untuk Admin Pusat & Operator Daerah',
    ],
    metrics: 'Seluruh Indonesia • Multi-Unit Kerja',
    repoUrl: 'https://github.com/deriana',
    liveUrl: '#',
    banner: '/portfolio_photos/simpeg-nasional.svg',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Backend & Microservices Engineer',
    company: 'Asqi',
    period: '2026 — 2027',
    location: 'Bandung • Upcoming',
    summary:
      'Arsitektur layanan microservices berkecepatan tinggi dengan Go dan Java, mengimplementasikan gRPC Protocol Buffers, Redis cluster, Docker, dan Kubernetes (K8s).',
    achievements: [
      'High-Throughput gRPC & REST inter-service communication.',
      'Distributed Microservices dengan Redis cluster & kontrol konkurensi.',
      'Automated Docker & Kubernetes (K8s) cluster deployments.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Asqi',
    period: '2026 (3 Months)',
    location: 'Bandung • Internship',
    summary:
      'Berkontribusi dalam pengembangan endpoint microservice backend menggunakan Go dan Java, kontrak schema gRPC Protobuf, optimasi query, dan Docker.',
    achievements: [
      'Pengembangan microservice endpoints dengan Go & Java.',
      'Perancangan kontrak schema gRPC Protobuf & Redis cache layer.',
      'Standardisasi environment pengembangan lokal dengan Docker.',
    ],
  },
  {
    role: 'Backend Developer (Laravel Full)',
    company: 'Mobilus Interactive',
    period: '2025 (6 Months)',
    location: 'Bandung • PKL / Apprenticeship',
    summary:
      'Mengembangkan arsitektur backend dan aplikasi web komprehensif fullstack berbasis Laravel, skema relasional 3NF, REST API, dan background queue worker.',
    achievements: [
      'Full Laravel architecture & Eloquent ORM optimization.',
      'RESTful API terproteksi middleware otentikasi & background queue worker.',
      'Kolaborasi alur Git branching tim di environment Linux.',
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
