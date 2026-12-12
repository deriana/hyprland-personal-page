export interface ProjectCaseStudySection {
  title: string;
  bullets: string[];
  command?: string;
}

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
  caseStudy?: ProjectCaseStudySection[];
  reportPdfUrl?: string;
  nda?: boolean;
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
  role: 'Backend, DevOps & AI Systems Engineer',
  location: 'Indonesia',
  timezone: 'WIB (UTC+7)',
  email: 'deryana.maruf@gmail.com',
  github: 'github.com/deriana',
  instagram: 'instagram.com/hi_deri_',
  linkedin: 'linkedin.com/in/deryana-ma-ruf-00b926292',
  huggingface: 'huggingface.co/deryana',
  uptime: '5h 7m',
  shell: 'fish 3.7',
  desktop: 'Hyprland 0.45',
  distro: 'CachyOS Linux',
  kernel: '6.12.4-cachyos',
  availability: 'Open to Global Remote Roles & Consulting',
  bio: 'I engineer reliable backend systems, high-throughput APIs, cloud-native Linux environments, and local AI pipelines. My primary stack centers on Go, Java, Laravel, and Python, paired with modern React/TypeScript delivery, LLM fine-tuning, and speech datasets.',
  todayProgress: 72,
};

export const PROJECT_FILTER_CATEGORIES = [
  'All',
  'AI & Datasets',
  'Backend & Cloud',
  'Enterprise & ERP',
  'Web & Mobile',
] as const;

export type ProjectFilterCategory = (typeof PROJECT_FILTER_CATEGORIES)[number];

const CATEGORY_GROUP_MAP: Record<string, Exclude<ProjectFilterCategory, 'All'>> = {
  'AI & Machine Learning': 'AI & Datasets',
  'AI & Data Engineering': 'AI & Datasets',
  'Desktop & AI': 'AI & Datasets',
  'Distributed Systems': 'Backend & Cloud',
  'FinTech & Banking': 'Backend & Cloud',
  'DevOps & Cloud': 'Backend & Cloud',
  'Backend & Cloud': 'Backend & Cloud',
  'Mobile & IoT': 'Backend & Cloud',
  'Enterprise HRIS': 'Enterprise & ERP',
  'ERP & Manufacturing': 'Enterprise & ERP',
  'HealthTech': 'Enterprise & ERP',
  'AgriTech & Logistics': 'Enterprise & ERP',
  'GovTech & HRIS': 'Enterprise & ERP',
  'E-Commerce & Export': 'Web & Mobile',
  'Fullstack & AI': 'Web & Mobile',
  'Web & Business': 'Web & Mobile',
  'Mobile App': 'Web & Mobile',
  'Web & UI': 'Web & Mobile',
};

export function matchesProjectCategory(
  project: ProjectItem,
  filter: ProjectFilterCategory
): boolean {
  if (filter === 'All') return true;
  return CATEGORY_GROUP_MAP[project.category] === filter;
}

export const PROJECT_VISIBILITY_FILTERS = ['All', 'Personal', 'NDA'] as const;

export type ProjectVisibilityFilter = (typeof PROJECT_VISIBILITY_FILTERS)[number];

export function matchesProjectVisibility(
  project: ProjectItem,
  visibility: ProjectVisibilityFilter
): boolean {
  if (visibility === 'All') return true;
  if (visibility === 'NDA') return Boolean(project.nda);
  return !project.nda;
}

export interface ProjectExternalLink {
  url: string;
  label: string;
  platform: 'GitHub' | 'Hugging Face';
}

export function getProjectExternalLinks(project: ProjectItem): ProjectExternalLink[] {
  const links: ProjectExternalLink[] = [];
  const seen = new Set<string>();

  const pushUrl = (url: string, fallbackLabel: string) => {
    if (!url || url === '#' || seen.has(url)) return;
    if (url.includes('huggingface.co')) {
      seen.add(url);
      links.push({ url, label: 'Hugging Face', platform: 'Hugging Face' });
      return;
    }
    if (url.includes('github.com')) {
      seen.add(url);
      links.push({ url, label: fallbackLabel, platform: 'GitHub' });
    }
  };

  pushUrl(project.repoUrl, 'GitHub');
  pushUrl(project.liveUrl, 'GitHub (Frontend)');
  return links;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'national-simpeg',
    name: 'National Government SIMPEG & HRIS',
    tagline: 'Nationwide Civil Personnel, Attendance & Work Unit Management (Confidential)',
    category: 'GovTech & HRIS',
    client: 'National Government Agency (Confidential)',
    year: 'Jun – Dec 2026',
    status: 'Production',
    nda: true,
    stack: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'Redis', 'gRPC', 'Keycloak', 'Docker'],
    summary:
      'An internal civil personnel information system (SIMPEG) operating across regional offices nationwide, covering career history, monitoring dashboards, multi-location attendance, periodic salary increments, transfers, and organizational unit management.',
    highlights: [
      'Centralized Personnel Monitoring & Career Audit Trail',
      'Multi-Location Attendance Management with Regional Geofencing',
      'Automated Periodic Salary Increments & Promotion Workflows',
      'Organizational Structure, Work Unit & Regional Post Management',
      'Role-Based Access Control (RBAC) for Central & Regional Admins',
    ],
    caseStudy: [
      {
        title: 'Identity & Access Flow',
        bullets: [
          'Centralized SSO authentication and fine-grained RBAC enforcement via Keycloak OAuth2/JWT.',
          'Scoped access policies separating central administrators, regional work-unit admins, and civil personnel.',
        ],
      },
      {
        title: 'Core HRIS & Attendance Pipeline',
        bullets: [
          'Java 21 & Spring Boot 4 modular services managing career progression, periodic salary increments, and organizational hierarchies.',
          'Multi-location attendance validation with Redis caching and immutable career audit trails in PostgreSQL.',
        ],
      },
      {
        title: 'Inter-Service Synchronization',
        bullets: [
          'gRPC binary synchronization with the central master-data hub to keep unit structures and employee references consistent across services.',
        ],
      },
    ],
    metrics: 'Nationwide • Multi-Unit Ops',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/simpeg-nasional.svg',
  },
  {
    id: 'gov-datahub',
    name: 'Government Core Data Hub',
    tagline: 'Central Transaction & Data Exchange Backbone Across 5 Microservices',
    category: 'Distributed Systems',
    client: 'Government Ecosystem (Confidential)',
    year: 'Jul – Dec 2026',
    status: 'Featured',
    nda: true,
    stack: ['Golang', 'gRPC', 'Protobuf', 'PostgreSQL', 'Redis', 'MinIO', 'Kubernetes'],
    summary:
      'A centralized data backbone orchestrating transaction consistency and master data distribution across government microservices using gRPC binary multiplexing, Protocol Buffers, Go, PostgreSQL, Redis caching, and MinIO object storage.',
    highlights: [
      'Real-Time Master Data & Reference Sync Across Microservices',
      'High-Speed Communication via gRPC Binary Multiplexing & Protobuf',
      'Low-Overhead Go Transaction Engine with PostgreSQL & Redis',
      'MinIO Document Storage & QR/PDF Processing Pipeline',
      'In-Transit Encryption (mTLS) & Transaction Consistency Audit Logs',
    ],
    caseStudy: [
      {
        title: 'Centralized gRPC Backbone',
        bullets: [
          'Exposes strongly-typed Protocol Buffer contracts over gRPC for low-latency master-data and reference distribution.',
          'Serves multiple downstream government services from a single authoritative source of truth.',
        ],
      },
      {
        title: 'Caching, Storage & Observability',
        bullets: [
          'Combines PostgreSQL persistence with Redis distributed caching and MinIO object storage for generated documents and QR assets.',
          'Instrumented with Prometheus metrics and structured audit logging for transaction traceability.',
        ],
      },
    ],
    metrics: '5 Microservices • gRPC + Redis',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/gov-datahub.svg',
  },
  {
    id: 'banking-cashflow',
    name: 'Banking Operations Portal Modernization',
    tagline: 'Legacy Laravel-to-Go Microservices Remake for Internal Banking Operations (Confidential)',
    category: 'FinTech & Banking',
    client: 'Regional Banking Institution (Confidential)',
    year: 'Apr – Jun 2026',
    status: 'Production',
    nda: true,
    stack: ['Golang', 'gRPC', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker'],
    summary:
      'A full-scale modernization and re-architecture of a legacy Laravel banking internal operations portal into a high-throughput Go microservices and React/TypeScript platform, delivering stronger concurrency, ACID-compliant PostgreSQL ledgers, and sub-15ms API latency.',
    highlights: [
      'Legacy Laravel Monolith Re-Architected into Go Microservices',
      'Modern React + TypeScript Internal Operations & Reporting Dashboard',
      'ACID-Compliant PostgreSQL Ledger with Redis Idempotency & Caching',
      'gRPC Inter-Service Communication, RBAC & Regulatory Audit Trail',
    ],
    metrics: 'Laravel → Go Remake • < 15ms',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/banking-cashflow.svg',
  },
  {
    id: 'ruriru-companion',
    name: 'Ruriru Companion',
    tagline: 'Dual-Window Live2D AI Desktop Pet & Control Center Built with Tauri v2, Rust & PIXI.js',
    category: 'Desktop & AI',
    client: 'Open Source AI',
    year: 'Nov 2026',
    status: 'Open Source',
    stack: ['Tauri v2', 'Rust', 'React 18', 'TypeScript', 'PIXI.js v7', 'Live2D', 'SQLite', 'Ollama'],
    summary:
      'A cross-platform open-source Live2D AI desktop companion built with Tauri v2, Rust, React 18, and PIXI.js v7 (Cubism 3/4/5/6). Features a dual-window architecture (transparent always-on-top pet overlay + separate Control Center), encrypted SQLite storage, custom model library & Live2D editor, interactive mouse/petting reactions, scheduled reminders, Hyprland IPC tracking on Linux Wayland, and local Ollama LLM + lip-sync foundations.',
    highlights: [
      'Dual-Window Architecture: Transparent Always-On-Top Pet Overlay & Separate Control Center',
      'Character Library, Live2D Editor, Persona & Traits + Encrypted SQLite Storage',
      'Natural Eye/Head Tracking (incl. Hyprland IPC Unix Socket), Pet/Stroke Reactions & Scheduled Reminders',
      'Local Ollama Streaming Chat (ID/EN), Voice & Lip-Sync (ParamMouthOpenY) + System Tray Click-Through',
    ],
    metrics: 'Tauri v2 + Rust • Dual-Window Live2D',
    repoUrl: 'https://github.com/deriana/dekstop-pet-ai',
    liveUrl: '#',
    banner: '/portfolio_photos/ruriru-companion.jpg',
  },
  {
    id: 'jlptmaster',
    name: 'JLPTMaster',
    tagline: 'Offline-First JLPT N4 & N3 Study App with Real-Time Japanese Video/Audio Transcription',
    category: 'Fullstack & AI',
    client: 'Personal Open Source',
    year: 'Nov 2026',
    status: 'Featured',
    stack: ['Golang', 'Gin', 'SQLite', 'React 19', 'TypeScript', 'Faster-Whisper', 'VOICEVOX', 'Ollama'],
    summary:
      'An offline-first Japanese language study platform (JLPT N4 & N3) powered by a Go Clean Architecture backend and React 19 frontend (built with frontend collaboration from github.com/nans30). Features real-time SSE Japanese video/audio-to-text transcription via Faster-Whisper—turning raw Japanese dialogue into timestamped transcripts, N5/N4/N3 vocabulary breakdowns, .srt subtitles, and one-click sentence mining with original .wav audio.',
    highlights: [
      'Real-Time Japanese Video/Audio-to-Text Transcription via Faster-Whisper & SSE Streaming',
      'Instant Sentence Mining with Original .wav Audio Clips, .srt Export & N5/N4/N3 Tokenization',
      'Go (Gin) Modular Clean Architecture & OpenJLPT SQLite Dataset',
      'Windows VOICEVOX TTS Bridge, Local AI Tutor (Ollama) & Live2D Cubism Frontend (feat. @nans30)',
    ],
    metrics: 'Go + React 19 • Faster-Whisper SSE',
    repoUrl: 'https://github.com/deriana/jlpt-be',
    liveUrl: 'https://github.com/deriana/jlpt-fe',
    banner: '/portfolio_photos/jlptmaster.jpg',
  },
  {
    id: 'k8s-dmz-lab',
    name: 'Enterprise K8s & HAProxy DMZ Lab',
    tagline: '3-Node Kubernetes Cluster Lab with DMZ Isolation & GitOps SealedSecrets',
    category: 'DevOps & Cloud',
    client: 'Infrastructure Lab',
    year: 'Nov 2026',
    status: 'Open Source',
    stack: ['Kubernetes', 'K3s', 'HAProxy', 'SealedSecrets', 'Linux', 'GitOps'],
    summary:
      'A self-contained 3-node Kubernetes (K3s) simulation environment demonstrating DMZ / Reverse Proxy network isolation, HAProxy L4/L7 traffic routing, and GitOps secret management with Bitnami SealedSecrets.',
    highlights: [
      'Isolated 3-Node K3s Cluster Topology Without Direct Node Exposure',
      'HAProxy L4/L7 Reverse Proxy & DMZ Network Isolation',
      'GitOps-Ready Secret Management Using Bitnami SealedSecrets',
      'Automated Sandbox Lifecycle Scripts (Start, Status, Stop)',
    ],
    metrics: '3-Node K3s • HAProxy DMZ',
    repoUrl: 'https://github.com/deriana/devops-k8s-company-architecture',
    liveUrl: '#',
    banner: '/portfolio_photos/k8s-dmz-lab.svg',
  },
  {
    id: 'public-tte-verification',
    name: 'Public TTE & PDF Verification Portal',
    tagline: 'Stateless Ed25519 / AES QR Verification & PDF Inspection Service',
    category: 'Backend & Cloud',
    client: 'National Government Agency (Confidential)',
    year: 'Sep – Dec 2026',
    status: 'Production',
    nda: true,
    stack: ['Golang', 'GoFiber', 'Ed25519 / AES', 'MinIO', 'pdfcpu', 'Altcha', 'React 18'],
    summary:
      'A stateless (no-DB) public electronic signature (TTE) and PDF verification portal built with GoFiber, Ed25519 asymmetric & AES-zlib token verification, fail-closed revocation list checks, MinIO PDF streaming, pdfcpu inspection, and Altcha proof-of-work protection.',
    highlights: [
      'Stateless Cryptographic QR Verification (Ed25519 Signature & AES + zlib)',
      'Fail-Closed Revocation List Check (30s Hot-Reload) & Tamper Detection',
      'MinIO Sandboxed PDF Streaming & Metadata Inspection via pdfcpu',
      'Altcha Proof-of-Work Guard & 94%+ Unit Test Coverage',
    ],
    caseStudy: [
      {
        title: 'Stateless Cryptographic Verification',
        bullets: [
          'Decodes QR payloads using Ed25519 asymmetric signature verification and AES-zlib decryption without querying any production database.',
          'Rejects tampered or malformed payloads immediately with structured tamper-alert responses.',
        ],
      },
      {
        title: 'Fail-Closed Revocation & Anti-Abuse',
        bullets: [
          'Checks decoded document/token IDs against a hot-reloaded revocation list (fail-closed if unreadable) so cancelled documents never appear valid.',
          'Protects all PII-returning verification endpoints with ALTCHA proof-of-work challenges.',
        ],
      },
      {
        title: 'Sandboxed PDF Streaming',
        bullets: [
          'Streams verified PDFs directly from MinIO using short-lived doc-ref tokens with Content-Security-Policy: sandbox and pdfcpu metadata inspection.',
        ],
      },
    ],
    metrics: 'Stateless • Ed25519 + MinIO',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/public-tte-verification.png',
  },
  {
    id: 'gov-data-migration',
    name: 'Government Data Migration & Reconciliation Engine',
    tagline: 'Python ETL, PostgreSQL Schema Migration, LDAP OU & Keycloak SSO Sync (Confidential)',
    category: 'Backend & Cloud',
    client: 'National Government Agency (Confidential)',
    year: 'Sep – Dec 2026',
    status: 'Production',
    nda: true,
    stack: ['Python', 'PostgreSQL', 'SQL', 'LDAP', 'Keycloak', 'MinIO'],
    summary:
      'An end-to-end Python data migration and reconciliation suite transferring legacy personnel, career history, leave balances, and regional work-unit records into a modern PostgreSQL, LDAP OU, Keycloak SSO, and MinIO ecosystem — backed by 40+ unit tests and deterministic audit reports.',
    highlights: [
      'Multi-Source Legacy ETL (CSV, Excel, GeoJSON & Historical Tables) into PostgreSQL',
      'Automated LDAP OU Restructuring, NIP Standardization & Keycloak SSO Account Linking',
      'Production-vs-Raw Reconciliation Diffing, Leave Balance Re-Baselining & MinIO Asset Sync',
      '40+ Unit Tests with Mock PostgreSQL & Read-Only Verification Guards',
    ],
    metrics: '40+ Unit Tests • Zero Data Loss',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/gov-data-migration.svg',
  },
  {
    id: 'ai-chat-voice-vision',
    name: 'AI Chat Voice & Vision',
    tagline: 'Open-Source AI Companion with Qwen 2.5B & Kokoro TTS',
    category: 'AI & Machine Learning',
    client: 'Open Source AI',
    year: 'Oct 2026',
    status: 'Open Source',
    stack: ['Qwen 2.5B', 'Kokoro TTS', 'WebRTC', 'Python', 'React'],
    summary:
      'An interactive AI companion platform combining local Qwen 2.5B LLMs with natural neural voice synthesis (Kokoro 82M TTS), real-time voice input, and camera vision streaming via WebRTC.',
    highlights: [
      'Local Qwen 2.5B Conversational Inference Engine',
      'Low-Latency Neural Speech Synthesis with Kokoro 82M',
      'Real-Time Camera & Screen Sharing Stream via WebRTC',
      '100% Self-Hosted with Zero Subscription Fees',
    ],
    metrics: '< 300ms Latency • Kokoro 82M',
    repoUrl: 'https://github.com/deriana/my-bini-gweh',
    liveUrl: '#',
    banner: '/portfolio_photos/ai-chat-voice-vision.jpg',
  },
  {
    id: 'neuro-learn',
    name: 'Neuro Learn',
    tagline: 'Self-Paced Learning Platform Powered by Fine-Tuned AI',
    category: 'AI & Machine Learning',
    client: 'Neuro Learn',
    year: 'Oct 2025',
    status: 'Featured',
    stack: ['React', 'FastAPI', 'Python', 'LLM', 'Tailwind CSS'],
    summary:
      'An independent learning application powered by a custom fine-tuned AI model with self-managed API keys and an isolated chatbot architecture to ensure 100% user data privacy.',
    highlights: [
      'Custom Fine-Tuned AI Model with Self-Hosted Control',
      'Privacy-First AI Assistant with Zero Third-Party Lock-In',
      'Automated Curriculum Generator in Seconds',
      'Structured & Personalized Learning Paths',
    ],
    metrics: '100% Local • < 400ms',
    repoUrl: 'https://github.com/deriana/ai-e-learning',
    liveUrl: '#',
    banner: '/portfolio_photos/neuro-learn.png',
  },
  {
    id: 'wangsa-tea',
    name: 'Warisan Wangsa',
    tagline: 'Export Platform & Nusantara Spice & Agricultural Commodity Catalog',
    category: 'E-Commerce & Export',
    client: 'Wangsa — Warisan Tanah Nusantara',
    year: '2026',
    status: 'Production',
    stack: ['Next.js', 'React', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
    summary:
      'A bilingual (ID/EN) export platform empowering Indonesian spice and agricultural producers to reach global markets, featuring a curated commodity catalog (cloves, nutmeg, vanilla, cocoa, tea, mace, cardamom, ginger) and direct WhatsApp B2B export inquiry.',
    highlights: [
      'Curated Nusantara Spice & Commodity Catalog (Export-Grade)',
      'Bilingual ID/EN Experience with Direct WhatsApp B2B Inquiry',
      'Export Logistics & Container Volume Consultation',
      'Quality Certification Traceability (Halal, BPOM, Organic)',
    ],
    metrics: '100+ Farmers • Global Market',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/warisan-wangsa.jpg',
  },
  {
    id: 'enterprise-hris-ujikom',
    name: 'Enterprise HRIS Platform (Ujikom)',
    tagline: 'Headless HRIS Backend API (Laravel 12) & React 19 TypeScript SPA',
    category: 'Enterprise HRIS',
    client: 'Vocational Competency Exam (Ujikom) • School Capstone',
    year: 'Jan 2026',
    status: 'Open Source',
    stack: ['Laravel 12', 'PHP', 'React 19', 'TypeScript', 'REST API', 'MySQL'],
    summary:
      'Built as a school vocational competency exam (Ujikom) capstone project — a decoupled Human Resource Information System (HRIS) pairing a headless Laravel 12 RESTful API with a React 19 TypeScript SPA, covering employee lifecycle management, daily attendance, leave requests, payroll processing, and internal ticketing.',
    highlights: [
      'Headless Laravel 12 REST API with Role-Based Access Control (RBAC)',
      'React 19 + TypeScript Frontend with FullCalendar & Modular Dashboard',
      'Automated Employee Lifecycle: Onboarding, Attendance, Leave & Payroll',
      'Integrated Internal Ticketing & Messaging System',
    ],
    metrics: '190+ Commits • Laravel + React 19',
    repoUrl: 'https://github.com/deriana/ujikom-backend-laravel',
    liveUrl: 'https://github.com/deriana/ujikom-frontend-react',
    banner: '/portfolio_photos/hris-system.png',
  },
  {
    id: 'hospital-simrs',
    name: 'Hospital SIMRS Core',
    tagline: 'Hospital Information System & Electronic Medical Records (EMR)',
    category: 'HealthTech',
    client: 'Integrated Healthcare',
    year: 'Jun – Jul 2025',
    status: 'Production',
    nda: true,
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'SIMRS', 'HealthTech'],
    summary:
      'Core hospital management system featuring ICD-10 standardized electronic medical records, outpatient clinic queuing, electronic pharmacy prescriptions, and real-time inpatient bed availability.',
    highlights: [
      'ICD-10 Standardized Electronic Medical Records (EMR)',
      'Outpatient Clinic Queue & Specialist Scheduling',
      'Electronic Pharmacy Integration (E-Prescription)',
      'Real-Time Inpatient Bed Occupancy Management',
    ],
    metrics: '-60% Wait Time • 100% Accuracy',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/hospital-simrs.svg',
  },
  {
    id: 'plantation-logistics',
    name: 'Plantation & Logistics',
    tagline: 'Integrated Palm Oil Harvest & Mill Logistics Platform',
    category: 'AgriTech & Logistics',
    client: 'Agro Enterprise',
    year: 'Jun – Jul 2025',
    status: 'Production',
    nda: true,
    stack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Supply Chain'],
    summary:
      'A plantation harvest recording system integrated with automated factory weighbridges, haulage fleet dispatching, and Crude Palm Oil (CPO) extraction yield analytics.',
    highlights: [
      'Fresh Fruit Bunch Harvest Logging per Estate Division',
      'Automated Factory Weighbridge Sensor Integration',
      'Haulage Truck Fleet Management & Dispatching',
      'Crude Palm Oil (CPO) Extraction Yield Analytics',
    ],
    metrics: '99.98% Accuracy • < 45s Sync',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/plantation-logistics.svg',
  },
  {
    id: 'garment-oms',
    name: 'Apparel Store & Order Management',
    tagline: 'Clothing Store Operations, Ordering & Full Transaction Reporting System',
    category: 'Web & Business',
    client: 'Apparel Retail Store (Confidential)',
    year: 'Aug – Sep 2025',
    status: 'Production',
    nda: true,
    stack: ['Laravel', 'PHP', 'MySQL', 'POS', 'Tailwind CSS'],
    summary:
      'An end-to-end clothing store management system handling apparel inventory, customer order processing, cashier checkout, and comprehensive reports for every transaction across the store.',
    highlights: [
      'Clothing Store Inventory & Size/Variant Stock Management',
      'Customer Order Processing, Reservations & Fulfillment Tracking',
      'Comprehensive Store Transaction Ledger & Daily/Monthly Sales Reports',
      'Profit Margin, Expense & Cashier Settlement Reporting',
    ],
    metrics: '100% Real-Time • Full Store Reports',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/garment-oms.png',
  },
  {
    id: 'my-community-census-portal',
    name: 'Rural & Community Socioeconomic Data System',
    tagline: 'Village & Community Socioeconomic Data Collection Platform (Confidential)',
    category: 'GovTech & HRIS',
    client: 'Regional Community Initiative (Confidential)',
    year: 'Sep 2026',
    status: 'Production',
    nda: true,
    stack: ['Laravel 12', 'PHP', 'PostgreSQL', 'REST API', 'Tailwind CSS'],
    summary:
      'An internal Laravel 12 web system designed for structured community and village-level data collection, centralizing household demographics, socioeconomic indicators, and regional reporting for local administrators.',
    highlights: [
      'Structured Village & Household Demographic Data Collection',
      'Socioeconomic Profiling & Community Needs Assessment',
      'Regional Aggregation Dashboards & Exportable Audit Reports',
      'Multi-Tier Access Control & Data Validation Built with Laravel 12',
    ],
    metrics: 'Laravel 12 • Internal NDA',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/community-census-portal.png',
  },
  {
    id: 'my-entrepreneurship-portal',
    name: 'Micro-Entrepreneurship & Training Portal',
    tagline: 'Internal Coaching, Program & Business Development Platform (Confidential)',
    category: 'Web & Business',
    client: 'Regional Entrepreneurship Organization (Confidential)',
    year: 'Jul – Aug 2025',
    status: 'Production',
    nda: true,
    stack: ['Laravel 11', 'PHP', 'MySQL', 'REST API', 'Tailwind CSS'],
    summary:
      'An internal Laravel 11 web platform built for an entrepreneurship development organization to manage micro-entrepreneurship training cohorts, participant business profiling, mentorship tracking, and program impact reporting.',
    highlights: [
      'Participant Onboarding, Business Profiling & Cohort Management',
      'Mentorship & Financial Coaching Session Tracking',
      'Program Milestone Monitoring & Impact Analytics Reporting',
      'Role-Based Internal Operations Portal Built with Laravel 11',
    ],
    metrics: 'Laravel 11 • Internal NDA',
    repoUrl: '',
    liveUrl: '#',
    banner: '/portfolio_photos/entrepreneurship-portal.png',
  },
  {
    id: 'maple-car-diagnostic',
    name: 'Maple Car Diagnostic (OBD2)',
    tagline: 'Multi-Module Android Vehicle Diagnostics App via Bluetooth OBD2',
    category: 'Mobile & IoT',
    client: 'Automotive Tech',
    year: 'Oct 2026',
    status: 'Open Source',
    stack: ['Kotlin', 'Android', 'Bluetooth', 'OBD2 ECU', 'Clean Architecture'],
    summary:
      'A multi-module Android application for reading real-time vehicle ECU diagnostics over Bluetooth OBD2 adapters, structured with clean separation across core, domain, data, diagnostic, hardware, and security modules.',
    highlights: [
      'Multi-Module Android Architecture (Core, Domain, Diagnostic, Hardware, Security)',
      'On-Demand Bluetooth Scan Modal & Real OBD2 ECU Flow',
      'Live Engine Telemetry & Diagnostic Trouble Code (DTC) Parsing',
    ],
    metrics: 'Multi-Module Kotlin • OBD2 ECU',
    repoUrl: 'https://github.com/deriana/maple-car-diagnostic-car',
    liveUrl: '#',
    banner: '/portfolio_photos/maple-car-diagnostic.png',
  },
  {
    id: 'er-osint',
    name: 'ER-OSINT: Entity Resolution & Fusion',
    tagline: 'OSINT Tradecraft & Calibrated ML Entity Resolution Platform (UU PDP Ready)',
    category: 'AI & Data Engineering',
    client: 'Research & Open Source',
    year: '2026',
    status: 'Open Source',
    stack: ['Python', 'Entity Resolution', 'OSINT', 'HMAC-SHA256', 'Correlation Clustering'],
    summary:
      'An Entity Resolution and Information Fusion research platform combining OSINT tradecraft (chain of custody, source hierarchy, fail-closed guards) with calibrated blocking, IDF-weighted features, correlation clustering, and UU PDP compliance.',
    highlights: [
      'Policy Gate with Source Allowlist & Hash-on-Ingest (HMAC-SHA256)',
      'Indonesian Name, Title, Phonetic, E.164 & ISO-8601 Normalizer',
      'Multi-Index Blocking, IDF Rarity Weighting & Hard Veto Clustering',
      'Fail-Closed Forensics Agent & Redaction Audit Pipeline',
    ],
    metrics: 'Zero-Dep Core • UU PDP Ready',
    repoUrl: 'https://github.com/nabildzr/er-osint',
    liveUrl: '#',
    banner: '/portfolio_photos/er-osint.svg',
  },
  {
    id: 'hf-ruriru-qwen25-3b-lora',
    name: 'Ruriru Qwen 2.5 3B LoRA',
    tagline: 'Fine-Tuned Qwen 2.5 3B LoRA Adapter for Ruriru Persona (HuggingFace)',
    category: 'AI & Machine Learning',
    client: 'HuggingFace Model',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Qwen 2.5 3B', 'LoRA', 'Fine-Tuning', 'LLM', 'HuggingFace'],
    summary:
      'A fine-tuned LoRA adapter built on top of Qwen 2.5 3B tailored for the Ruriru interactive desktop companion persona, delivering consistent and natural conversational responses.',
    highlights: [
      'Parameter-Efficient LoRA Fine-Tuning on Qwen 2.5 3B Base Model',
      'Optimized for Low-Latency Local Inference in Desktop Companion',
      'Publicly Available on HuggingFace Model Hub',
    ],
    metrics: '3B Params LoRA • HuggingFace',
    repoUrl: 'https://huggingface.co/deryana/ruriru-qwen2.5-3b-lora',
    liveUrl: 'https://huggingface.co/deryana/ruriru-qwen2.5-3b-lora',
    banner: '/portfolio_photos/ruriru-qwen25-3b-lora.svg',
  },
  {
    id: 'nekopara-dataset-builder',
    name: 'Nekopara GPT-SoVITS Dataset Builder',
    tagline: 'Game Audio Extraction & GPT-SoVITS Voice Cloning Dataset Pipeline',
    category: 'AI & Data Engineering',
    client: 'Open Source AI',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Python', 'GPT-SoVITS', 'Librosa', 'SoundFile', 'Dataset Pipeline'],
    summary:
      'An automated Python pipeline to extract, clean, filter, and package 14,418 dialogue audio clips across 7 Nekopara game titles into a training-ready dataset for GPT-SoVITS voice cloning. Inspired by being a fan of the series and wanting to explore real-world audio & NLP data engineering with familiar characters. Note: Non-commercial experimental & educational research only (not for sale); original game IP belongs to NEKO WORKs.',
    highlights: [
      'Extracted & Curated 14,418 Audio Clips Across 7 Game Titles',
      'Audio Normalization, Speaker Detection & JP/EN Transcript Alignment',
      'TTS Evaluation Script (eval_tts.py) & Modular Per-Volume Builders',
      'Published Directly to HuggingFace Datasets Hub',
      'Experimental & Educational Research Only (Non-Commercial / Not for Sale)',
    ],
    metrics: '14,418 Clips • 7 Titles',
    repoUrl: 'https://github.com/deriana/nekopara-datasets-builder',
    liveUrl: 'https://huggingface.co/datasets/deryana/nekopara-jp-en-speech',
    banner: '/portfolio_photos/nekopara-dataset-builder.svg',
  },
  {
    id: 'ai-short-skill-story',
    name: 'AI Short Skill Story (/ai-story)',
    tagline: 'Installable AI Agent Skill for <60s Indonesian Short-Form Storytelling',
    category: 'AI & Machine Learning',
    client: 'Open Source AI Skill',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Agent Skills', 'Prompt Engineering', 'Markdown', 'LLM Workflow'],
    summary:
      'An installable AI agent skill (npx skills add deriana/ai-short-skill-story) that crafts high-retention Indonesian short-form stories (<60 seconds) for YouTube Shorts, TikTok, and Instagram Reels from a single premise.',
    highlights: [
      'Installable via npx skills & Antigravity CLI (agy plugin)',
      'Calibrated Word-Count Budget (~2.3–2.7 words/sec) for <60s Pacing',
      '6-Part Narrative Arc with Anti-Cliché Hook Enforcement',
      'Pure Markdown (.md) Story Draft Output',
    ],
    metrics: 'Open Source • Agent Skill',
    repoUrl: 'https://github.com/deriana/ai-short-skill-story',
    liveUrl: '#',
    banner: '/portfolio_photos/ai-short-skill-story.svg',
  },
  {
    id: 'hyprland-personal-os',
    name: 'Hyprland Personal OS Portfolio',
    tagline: 'Personal Portfolio Website & Interactive Hyprland Desktop Simulation',
    category: 'Web & UI',
    client: 'Personal Branding',
    year: 'Dec 2026',
    status: 'Production',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Hyprland UI'],
    summary:
      'A personal portfolio website combining a monochrome editorial landing page with an interactive Hyprland-inspired desktop OS workspace featuring a window manager, terminal, file manager, and responsive mobile shell.',
    highlights: [
      'Dual Mode: Clean Editorial Landing View & Interactive Workspace',
      'Interactive Terminal, File Manager & Dynamic Theme Switcher',
      'Responsive Mobile Shell with Dynamic Island & Project Gallery',
    ],
    metrics: '50+ Commits • Live Workspace',
    repoUrl: 'https://github.com/deriana/hyprland-personal-page',
    liveUrl: '#',
    banner: '/portfolio_photos/hyprland-personal-os.jpg',
  },
  {
    id: 'pos-laravel',
    name: 'Point of Sale (POS) Laravel',
    tagline: 'Retail Cashier & Sales System with PDF, Excel & Barcode Export',
    category: 'Web & Business',
    client: 'Retail & SME',
    year: 'Apr 2025',
    status: 'Open Source',
    stack: ['Laravel', 'PHP', 'MySQL', 'DomPDF', 'Excel', 'Barcode'],
    summary:
      'A Laravel-based Point of Sale (POS) system for retail checkout and inventory operations, complete with automated PDF receipt/report printing, Excel data export, and product barcode generation.',
    highlights: [
      'Cashier Transactions, Stock Control & Sales Reporting',
      'Automated PDF Receipts & Reports via Laravel DomPDF',
      'Excel Financial Export & Product Barcode Label Generator',
    ],
    metrics: '63 Commits • Laravel Fullstack',
    repoUrl: 'https://github.com/deriana/pos-laravel',
    liveUrl: '#',
    banner: '/portfolio_photos/pos-laravel.jpg',
  },
  {
    id: 'hf-nekopara-qwen25-3b',
    name: 'Nekopara LLM Persona',
    tagline: 'Multi-Persona Character Chat LLM — Qwen 2.5 7B & 3B QLoRA with Emotion Tags (HuggingFace)',
    category: 'AI & Machine Learning',
    client: 'HuggingFace Model',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Qwen 2.5 7B / 3B', 'QLoRA', 'Unsloth', 'Ollama / GGUF', 'Eval Pipeline', 'HuggingFace'],
    summary:
      'A single QLoRA adapter on Qwen 2.5 that plays all 8 main Nekopara characters. You switch character and language (Japanese, English, Indonesian) through the system prompt. Every reply starts with an emotion tag such as [HAPPY] or [SHY], so an app can drive an avatar expression or a TTS voice style from it. The current v4 release is trained to remember the conversation: it brings back facts the user mentioned earlier 2–3× more often than v2. Built as a fan of the series and as a hands-on lab for the full LLM loop: dataset curation, training, evaluation, and iteration. Note: Strictly for non-commercial experimental learning and AI research (not for sale); all original character IP belongs to NEKO WORKs.',
    highlights: [
      '8 Characters in One Adapter: Persona, Address Terms & Relationships via System Prompt (JA / EN / ID)',
      'Emotion Tag on Every Reply ([HAPPY], [SHY], [ANGRY]…) for Avatar & TTS Control',
      'v4 Recalls Earlier Conversation Facts 60–76% of the Time (v2: 25–43%), Won 61.7% Blind A/B vs v2',
      'Custom Eval Suite: 3-Seed Held-Out Dialogue, Context-Memory Set, Address/Relation Checks & Blind A/B',
      'Trained on Google Colab T4 from a WSL CLI; Runs Locally via Ollama (GGUF Q4_K_M, 8 GB GPU)',
      'Experimental & Educational Research Only (Non-Commercial / Not for Sale)',
    ],
    caseStudy: [
      {
        title: 'Dataset',
        bullets: [
          'Built from the game scripts with nekopara-datasets-builder. Only player-to-character exchanges are kept, so the model learns to answer the user rather than another character.',
          'Every conversation is content-reviewed and labeled with an emotion per turn.',
          'Each conversation is paired with its official EN line. Indonesian translations were made with an owner-approved style guide.',
          'Character-to-character address terms (for example May-chan, Onii-chan, Kakak) come from a relations table checked against the script.',
          'Scenes are split into train, validation and test by scene, so test dialogue never leaks into training.',
        ],
      },
      {
        title: 'Training',
        bullets: [
          'Unsloth QLoRA (r = 16) on Qwen 2.5 7B and 3B.',
          'Loss is computed on assistant turns only.',
          'The checkpoint with the best validation loss is kept.',
          'The whole run is one script driving Google Colab from WSL: start session, smoke test, train, export the GGUF, then download in pieces with a sha256 check and resume.',
        ],
        command: 'MODEL_SIZE=7b bash scripts/colab_train.sh',
      },
      {
        title: 'Evaluation & Iteration',
        bullets: [
          'Single-seed results proved misleading, so every model is scored over 3 seeds.',
          'A context set checks whether the model recalls facts from earlier turns.',
          'Blind A/B comparisons decide which version becomes the default.',
          'An ablation showed that adding Indonesian training data did not help, while 80 hand-written memory conversations lifted recall 2–3×. That result became v4.',
        ],
      },
    ],
    metrics: '8 Personas • Qwen 2.5 7B v4 • Memory 60–76%',
    repoUrl: 'https://github.com/deriana/nekopara-datasets-builder',
    liveUrl: 'https://huggingface.co/deryana/nekopara-qwen2.5-7b',
    banner: '/portfolio_photos/nekopara-qwen25-3b.svg',
  },
  {
    id: 'hf-nekopara-gpt-sovits',
    name: 'Nekopara GPT-SoVITS Voice Model',
    tagline: 'Neural Text-to-Speech (TTS) Voice Cloning Model on HuggingFace',
    category: 'AI & Machine Learning',
    client: 'HuggingFace Model',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['GPT-SoVITS', 'Voice Cloning', 'TTS', 'PyTorch', 'HuggingFace'],
    summary:
      'A GPT-SoVITS neural Text-to-Speech model trained on clean game audio extracted via nekopara-datasets-builder for natural character voice synthesis. Created as a passion-driven experiment as a fan of the Nekopara series to learn neural speech synthesis hands-on. Note: Non-commercial experimental & educational research only (not for sale); original character IP belongs to NEKO WORKs.',
    highlights: [
      'Trained on Clean Game Engine Voice Extractions',
      'Supports Low-Latency Zero-Shot & Few-Shot Voice Synthesis',
      'Integrates with Desktop Companion & AI VTuber Pipelines',
      'Experimental & Educational Research Only (Non-Commercial / Not for Sale)',
    ],
    metrics: 'GPT-SoVITS • Neural TTS',
    repoUrl: 'https://huggingface.co/deryana/nekopara-gpt-sovits',
    liveUrl: 'https://huggingface.co/deryana/nekopara-gpt-sovits',
    banner: '/portfolio_photos/nekopara-gpt-sovits.svg',
  },
  {
    id: 'hf-nekopara-jp-en-speech',
    name: 'Nekopara JP-EN Speech Dataset',
    tagline: 'Bilingual (JP/EN) Speech Audio Dataset Extracted from Game Assets',
    category: 'AI & Data Engineering',
    client: 'HuggingFace Dataset',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Dataset', 'Speech Audio', 'Japanese', 'English', 'HuggingFace'],
    summary:
      'A public speech dataset containing thousands of Japanese character voice clips paired with aligned Japanese transcripts and English translations for TTS and ASR research. Born from being a fan of the Nekopara series and wanting a meaningful, structured corpus to practice bilingual speech alignment. Note: Non-commercial experimental & educational research only (not for sale); original game IP belongs to NEKO WORKs.',
    highlights: [
      'Clean WAV Audio Clips Paired with Japanese & English Transcripts',
      'Ready for GPT-SoVITS, VITS & Whisper Fine-Tuning',
      '210+ Downloads on HuggingFace Datasets Hub',
      'Experimental & Educational Research Only (Non-Commercial / Not for Sale)',
    ],
    metrics: '210+ Downloads • Speech Dataset',
    repoUrl: 'https://huggingface.co/datasets/deryana/nekopara-jp-en-speech',
    liveUrl: 'https://huggingface.co/datasets/deryana/nekopara-jp-en-speech',
    banner: '/portfolio_photos/nekopara-jp-en-speech.svg',
  },
  {
    id: 'hf-nekopara-chat-pairs',
    name: 'Nekopara Chat Pairs Dataset',
    tagline: 'Structured Instruction & Conversational Pairs Dataset for LLM Fine-Tuning',
    category: 'AI & Data Engineering',
    client: 'HuggingFace Dataset',
    year: 'Dec 2026',
    status: 'Open Source',
    stack: ['Dataset', 'Instruction Tuning', 'JSONL', 'LLM', 'HuggingFace'],
    summary:
      'A structured conversational dataset formatted for training compact language models such as Qwen 2.5 3B to capture consistent dialogue style and character persona. Built out of love for the Nekopara series as a practical way to study SFT/LoRA instruction-tuning pipelines. Note: Non-commercial experimental & educational research only (not for sale); original IP belongs to NEKO WORKs.',
    highlights: [
      'Ready-to-Train Format for Supervised Fine-Tuning (SFT) & LoRA',
      'Training Corpus of the First (v1) Nekopara LLM Persona',
      'Openly Published on HuggingFace Datasets Hub',
      'Experimental & Educational Research Only (Non-Commercial / Not for Sale)',
    ],
    metrics: 'SFT Chat Pairs • HuggingFace',
    repoUrl: 'https://huggingface.co/datasets/deryana/nekopara-chat-pairs',
    liveUrl: 'https://huggingface.co/datasets/deryana/nekopara-chat-pairs',
    banner: '/portfolio_photos/nekopara-chat-pairs.svg',
  },
  {
    id: 'nlp-chatbot-first-ai',
    name: 'NLP Chatbot (First AI Model)',
    tagline: 'First Custom Neural Network AI Model Built from Scratch in PyTorch',
    category: 'AI & Machine Learning',
    client: 'First AI Milestone',
    year: 'Jun 2025',
    status: 'Milestone',
    stack: ['Python', 'PyTorch', 'NLP', 'Neural Network'],
    summary:
      'A special milestone project marking my very first AI model built and trained from scratch using PyTorch — covering text preprocessing, intent classification neural network architecture, training loop, and chatbot inference.',
    highlights: [
      'First Custom AI Model Built & Trained Independently (June 2025)',
      'Feed-Forward Neural Network Implemented from Scratch in PyTorch',
      'Complete Training & Inference Pipeline (train.py, model.py, bot.py)',
    ],
    metrics: 'First AI Model • PyTorch',
    repoUrl: 'https://github.com/deriana/nlp_chatbot',
    liveUrl: '#',
    banner: '/portfolio_photos/nlp-chatbot-first-ai.svg',
  },
  {
    id: 'my-muslim',
    name: 'My Muslim',
    tagline: 'Cross-Platform Flutter Mobile App with Qibla Compass Utility',
    category: 'Mobile App',
    client: 'Open Source Mobile',
    year: 'Jan 2025',
    status: 'Open Source',
    stack: ['Flutter', 'Dart', 'Android', 'iOS', 'Compass Sensor'],
    summary:
      'A cross-platform Flutter mobile application providing daily worship utilities including a real-time Qibla direction compass powered by device sensors.',
    highlights: [
      'Cross-Platform Build (Android, iOS, Web, Desktop) from One Codebase',
      'Real-Time Compass Sensor Integration for Qibla Direction',
      'Clean & Lightweight Flutter User Interface',
    ],
    metrics: 'Flutter • Cross-Platform',
    repoUrl: 'https://github.com/deriana/my_muslim',
    liveUrl: '#',
    banner: '/portfolio_photos/my-muslim.png',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Backend & Microservices Engineer',
    company: 'Asqi',
    period: '2026 — 2027',
    location: 'Indonesia • Upcoming',
    summary:
      'Architecting high-throughput microservices with Go and Java, implementing gRPC Protocol Buffers, Redis clusters, Docker, and Kubernetes (K8s).',
    achievements: [
      'High-throughput gRPC & REST inter-service communication.',
      'Distributed microservices with Redis cluster & concurrency control.',
      'Automated Docker & Kubernetes (K8s) cluster deployments.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Asqi',
    period: '2026 (3 Months)',
    location: 'Indonesia • Internship',
    summary:
      'Contributed to backend microservice endpoints using Go and Java, gRPC Protobuf schema contracts, query optimization, and Docker.',
    achievements: [
      'Developed microservice endpoints with Go & Java.',
      'Designed gRPC Protobuf schema contracts & Redis cache layer.',
      'Standardized local development environments with Docker.',
    ],
  },
  {
    role: 'Full-Stack Web Developer (Laravel)',
    company: 'Mobilus Interactive',
    period: '2025 (3 Months)',
    location: 'Indonesia • Apprenticeship',
    summary:
      'Built comprehensive fullstack Laravel web applications and backend architectures with 3NF relational schemas, REST APIs, and background queue workers.',
    achievements: [
      'Full Laravel architecture & Eloquent ORM optimization.',
      'Authenticated RESTful APIs & background queue worker pipelines.',
      'Team Git branching workflows in a Linux development environment.',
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
      content: `# Deryana Ma'ruf (@deryana.my.id)\n\nRole     : Backend, DevOps & AI Systems Engineer\nLocation : Indonesia (WIB / UTC+7)\nOS       : Linux (x86_64) • Hyprland\n\n## Summary\nI am an engineer combining backend architecture precision with clean\nfrontend craft. Experienced with Go, Java (Spring Boot), Laravel,\nTypeScript, React, PostgreSQL, Kubernetes, and local LLM pipelines.\n\n## Core Principles\n- Clean, maintainable, and observable systems\n- Sub-100ms user interaction feel\n- Keyboard-first productivity`,
    },
    {
      name: 'Resume.pdf',
      type: 'file',
      size: '148 KB',
      modified: 'Dec 08 09:20',
      openApp: 'resume',
      content:
        'Curriculum Vitae — Deryana Ma\'ruf (2024–2027). Double-click or run `open resume` for the full ATS CV preview.',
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
      modified: 'Jul 2025',
      children: [
        {
          name: 'LKS-Web-Technologies-2025.cert',
          type: 'file',
          size: '640 B',
          modified: 'Jul 2025',
          content:
            'Provincial Finalist, Lomba Kompetensi Siswa (LKS) Web Technologies\nIssuer: West Java\nPeriod: Jul 2025\nCredential ID: C35C5D1633',
        },
        {
          name: 'AWS-Cloud-Practitioner-Dicoding.cert',
          type: 'file',
          size: '612 B',
          modified: 'Dec 2024',
          content:
            'Cloud Practitioner Essentials (AWS Cloud)\nIssuer: Dicoding Indonesia\nPeriod: Dec 2024 – Dec 2027\nCredential ID: KEXLYKE5WZG2',
        },
        {
          name: 'Back-End-JavaScript-Dicoding.cert',
          type: 'file',
          size: '610 B',
          modified: 'Dec 2024',
          content:
            'Back-End Development with JavaScript\nIssuer: Dicoding Indonesia\nPeriod: Dec 2024 – Dec 2027\nCredential ID: L4PQ50Q9VZO1',
        },
        {
          name: 'AI-Fundamentals-Dicoding.cert',
          type: 'file',
          size: '605 B',
          modified: 'Dec 2024',
          content:
            'Artificial Intelligence Fundamentals\nIssuer: Dicoding Indonesia\nPeriod: Dec 2024 – Dec 2027\nCredential ID: 1RXY28449XVM',
        },
        {
          name: 'ASEAN-DSE-2024.cert',
          type: 'file',
          size: '620 B',
          modified: 'May 2024',
          content:
            'ASEAN Data Science Explorers (ASEAN DSE)\nIssuer: SAP & ASEAN Foundation\nPeriod: May 2024\nCredential ID: 3753/SERT/24-DSI-04/V/2024',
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
      content: `Email    : ${PROFILE.email}\nGitHub   : https://${PROFILE.github}\nLinkedIn : https://${PROFILE.linkedin}\nLocation : Indonesia\n\nOpen the Contact app or type 'open contact' in the terminal to send a message directly.`,
    },
  ],
};
