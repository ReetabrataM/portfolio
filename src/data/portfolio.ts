export type DisciplineId = 'fullstack' | 'ai' | 'accessibility' | 'campus';

export interface RoleSlide {
  index: string;
  title: string;
  subtitle: string;
}

export interface DoorItem {
  id: DisciplineId;
  number: string;
  label: string;
  sublabel: string;
  bg: string;
  bgDark: string;
  accent: string;
  count: number;
}

export interface ProjectItem {
  id: string;
  category: string;
  discipline: DisciplineId;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
  mockupTheme: 'marginalia' | 'kernel' | 'safescroll' | 'lucent' | 'cmis' | 'esummit' | 'illumine';
}

export interface TimelineEntry {
  year: string;
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  tags: string[];
  link?: string;
  certificateUrl?: string;
  featured?: boolean;
}

export interface AchievementItem {
  title: string;
  detail: string;
  tag: string;
  certificateUrl?: string;
}

export const PROFILE = {
  name: 'Reetabrata Mandal',
  firstName: 'Reetabrata',
  badge: 'B.E. IT @ Jadavpur University',
  location: 'Kolkata, West Bengal',
  availability: 'B.E. INFORMATION TECHNOLOGY · JADAVPUR UNIVERSITY',
  modeLabel: 'FULL-STACK · AI SYSTEMS · CP',
  email: 'pvt.reetabratam@gmail.com',
  phone: '+91 8617603018',
  github: 'https://github.com/ReetabrataM',
  linkedin: 'https://www.linkedin.com/in/reetabrata-mandal-8740bb385/',
  leetcode: 'https://leetcode.com/u/ReetabrataM/',
  codeforces: 'https://codeforces.com/profile/ReetabrataM',
};

export const ROLE_SLIDES: RoleSlide[] = [
  {
    index: '01 / 05',
    title: 'Full-Stack Developer',
    subtitle: 'React, Next.js, Node.js, MongoDB & PostgreSQL',
  },
  {
    index: '02 / 05',
    title: 'AI Systems Builder',
    subtitle: 'Gemini API, RAG workflows & intelligent workspaces',
  },
  {
    index: '03 / 05',
    title: 'Accessibility Engineer',
    subtitle: 'Client-side DOM remediation & cognitive UX',
  },
  {
    index: '04 / 05',
    title: 'Competitive Programmer',
    subtitle: '500+ LeetCode (1550) · Codeforces Pupil',
  },
  {
    index: '05 / 05',
    title: 'Hackathon Finalist',
    subtitle: '1st Runner-Up Analytica’26 · Pre-Finalist GIH’26',
  },
];

export const DOORS: DoorItem[] = [
  {
    id: 'fullstack',
    number: '01',
    label: 'Full-Stack Forge',
    sublabel: 'APIs, Databases & Production Portals',
    bg: '#22304a',
    bgDark: '#1c2840',
    accent: '#d8c39e',
    count: 2,
  },
  {
    id: 'ai',
    number: '02',
    label: 'Cognitive AI Studio',
    sublabel: 'Study Agents, RAG & Safety Pipelines',
    bg: '#4a3540',
    bgDark: '#3f2d37',
    accent: '#e2c7c0',
    count: 2,
  },
  {
    id: 'accessibility',
    number: '03',
    label: 'Web Accessibility',
    sublabel: 'Live DOM & Cognitive UX',
    bg: '#7a8670',
    bgDark: '#66705d',
    accent: '#e5eadf',
    count: 1,
  },
  {
    id: 'campus',
    number: '04',
    label: 'Campus & Fests',
    sublabel: 'KERNEL ’26 & ILLUMINE JU IT',
    bg: '#a4552c',
    bgDark: '#8c4826',
    accent: '#f5dfd0',
    count: 2,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cmis',
    category: 'INTERNSHIP PRODUCTION BUILD · EDIGLOBE',
    discipline: 'fullstack',
    title: 'College Management Information System',
    tagline: 'End-to-end academic, fee, and faculty portal built from scratch.',
    badge: 'EdiGlobe Internship',
    description:
      'Designed, developed, and deployed a complete College Management Information System (CMIS) from scratch during my Software Development Internship at EdiGlobe under real production requirements and deadlines.',
    highlights: [
      'Implemented Student Registration & JWT-secured Authentication with Role-Based Access Control (RBAC).',
      'Built Student Marks & Course Management, Fee Tracking, Faculty Records, and an administrative reporting dashboard.',
      'Deployed the React + Vite frontend on Vercel connected to a Node.js/Express REST API and MongoDB.',
    ],
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Vercel'],
    mockupTheme: 'cmis',
  },
  {
    id: 'esummit',
    category: 'E-CELL JADAVPUR UNIVERSITY · WEB PLATFORM',
    discipline: 'fullstack',
    title: 'E-Summit JU — E-Cell Web Portal',
    tagline: 'Official web platform built as a Tech Team Member of E-Cell, Jadavpur University.',
    badge: 'E-Cell JU Tech Team',
    description:
      'Designed and built the official event portal for E-Summit at Jadavpur University (esummit.juecell.com) as part of the E-Cell Tech Team, enabling speaker showcases, event registrations, and startup competition workflows.',
    highlights: [
      'Engineered responsive event schedules, speaker spotlights, and registration flows for JU’s flagship entrepreneurship summit.',
      'Collaborated with the E-Cell JU Tech Team to deliver fast load times and clean mobile-first navigation.',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://esummit.juecell.com',
    mockupTheme: 'esummit',
  },
  {
    id: 'marginalia',
    category: 'AI STUDY PLATFORM · FULL-STACK',
    discipline: 'ai',
    title: 'Marginalia',
    tagline: 'AI-powered productivity and study workspace with ReetAI.',
    badge: 'Live Product',
    description:
      'Built Marginalia, an AI-powered productivity and study platform designed to help students organize, learn, and study smarter. Features ReetAI, an intelligent in-app assistant that chats with notes and documents, searches files and folders, and generates summaries, quizzes, flashcards, and interview questions.',
    highlights: [
      'Developed ReetAI for document-grounded chat, smart file/folder search, and instant quiz, flashcard & interview-prep generation.',
      'Added personalized study plan generation alongside programming, learning, and productivity workflows directly inside the user workspace.',
      'Engineered the complete full-stack architecture with authentication, hierarchical file management, and Gemini API integration.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Gemini API'],
    liveUrl: 'https://marginalia-reet.vercel.app/',
    githubUrl: 'https://github.com/ReetabrataM/notes-app',
    mockupTheme: 'marginalia',
  },
  {
    id: 'safescroll',
    category: 'SMART INDIA HACKATHON 2026 · SAFETY PLATFORM',
    discipline: 'ai',
    title: 'Social Analytics — SafeScroll AI',
    tagline: 'Event-driven social-media safety & digital-wellbeing platform.',
    badge: 'SIH 2026',
    description:
      'Built an event-driven social-media safety and digital-wellbeing platform with a real API service, persistent server state, JWT-authenticated auth, and Server-Sent Events (SSE) for live dashboard updates — deployable via Docker Compose.',
    highlights: [
      'Designed a modular pipeline (detect → classify → assess risk → age-aware policy → intervention → event log → analytics) with an explainable AI classifier flagging misinformation as "needs verification" and a SafetyPolicyEngine for minors vs. adults.',
      'Developed a live analytics dashboard (screen time, platform mix, risk signals, wellbeing score, AI chat, Safety Center, weekly export, and Demo Mode with 6 user profiles) backed by automated REST tests.',
      'Built a privacy-first Manifest V3 Chrome/Edge extension capturing only URL/title/description metadata on YouTube & Instagram — zero passwords, cookies, or private messages.',
    ],
    stack: ['Node.js', 'PostgreSQL', 'JWT', 'Server-Sent Events', 'Docker', 'Chrome Extension (MV3)'],
    githubUrl: 'https://github.com/ReetabrataM/SocialAnalytics',
    mockupTheme: 'safescroll',
  },
  {
    id: 'lucent',
    category: 'GLOBAL INNOVATION HACKATHON 2026 · BHARAT ACADEMIX',
    discipline: 'accessibility',
    title: 'Lucent V3 — Client-Side Web Accessibility Engine',
    tagline: 'Zero-latency client-side accessibility remediation for any website.',
    badge: 'Pre-Finalist · 6-Member Team',
    description:
      'Built in under a week as a 6-member team: a production-grade browser accessibility engine that remediates live websites via MutationObserver with zero server latency — targeting the 1.3B people with disabilities and the 96% of top-1M websites that fail WCAG checks.',
    highlights: [
      'My Contribution (Cognitive Systems): Engineered Bionic Reading typography, ADHD focus rulers, and DOM declutter algorithms to reduce sensory overload for neurodivergent users.',
      'Delivered multimodal Gemini scene grounding, plain-language summaries, and ARIA/alt-text synthesis with a local LRU cache.',
      'Included a full motor suite (Target Gravity snapping, Spasm Guard, Dwell Click, large cursor, focus halo) and voice control via Web Speech NLP.',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Chrome Extension (MV3)', 'Gemini API'],
    liveUrl: 'https://lucent-v3.vercel.app/',
    githubUrl: 'https://github.com/tamajit-ghosh-13/LucentV3',
    mockupTheme: 'lucent',
  },
  {
    id: 'kernel',
    category: 'FLAGSHIP TECH SYMPOSIUM · WEB PORTAL',
    discipline: 'campus',
    title: 'KERNEL 1.0 — JU IT Tech Fest',
    tagline: 'Official web portal for Jadavpur University IT Dept’s annual tech symposium.',
    badge: '10K+ Participants · 20K+ Footfalls',
    description:
      'Co-built the official cyber-editorial web platform for KERNEL 1.0 (Dec 19–20, 2026), the annual technology symposium of the Department of Information Technology, Jadavpur University, part of the Illumine Silver Jubilee initiatives.',
    highlights: [
      'Crafted a high-contrast brutalist dark UI (#050308 void & #E40908 signal crimson) with GSAP ScrollTrigger pinned sections, halftone textures, and an interactive 4-layer orbital core diagram.',
      'Built dedicated event showcases for 7 flagship competitions: Hack Sangram (12h hackathon), Mogoj Dholai (ICPC-style CP), Data Nilaam (ML auction), Hojohborolo, BGMI & Real Cricket (KRAFTON Campus Tour), and Experience Zone.',
      'Integrated the React Kolkata × JU workshop schedule, custom spinning gramophone video controller, sponsor tiers (FlutterFlow, Krafton, Unstop), and campus coordinate inquiry hub.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'ScrollTrigger', 'TypeScript'],
    liveUrl: 'https://kernel.illumine-ju-it.in',
    githubUrl: 'https://github.com/Illumine-Reunion-JU-IT/Kernel-2026',
    mockupTheme: 'kernel',
  },
  {
    id: 'illumine',
    category: 'SILVER JUBILEE REUNION · JU IT DEPARTMENT',
    discipline: 'campus',
    title: 'ILLUMINE 2026 — JU IT Reunion',
    tagline: 'Official website for the 25th-anniversary Silver Jubilee reunion of JU IT.',
    badge: 'ILLUMINE Tech Team',
    description:
      'Helped build the official web portal for ILLUMINE (illumine-ju-it.in), celebrating the 25th-anniversary Silver Jubilee reunion of the Department of Information Technology, Jadavpur University — connecting alumni, faculty, and students.',
    highlights: [
      'Built responsive alumni registration, batch directory, and Silver Jubilee event itinerary sections.',
      'Designed cohesive editorial storytelling bridging 25 years of JU IT heritage with KERNEL 1.0 initiatives.',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://illumine-ju-it.in/',
    mockupTheme: 'illumine',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: '2026',
    period: 'Internship · Remote',
    role: 'Software Development Intern',
    org: 'EdiGlobe',
    location: 'Remote',
    featured: true,
    certificateUrl:
      'https://drive.google.com/drive/folders/1j2G2ErfbRC4vMsmRsjg1lWRAvR7JCHno?usp=sharing',
    summary:
      'Designed, developed, and deployed a complete College Management Information System (CMIS) from scratch in a professional environment with real requirements and deadlines — featuring Student Registration & JWT Authentication, Marks & Course Management, Fee Tracking, Faculty Records, Role-Based Access Control, and a responsive reporting dashboard on Vercel + Node.js/Express + MongoDB.',
    tags: ['React.js + Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Vercel'],
  },
  {
    year: '2026',
    period: '2026 — Present',
    role: 'Web Developer, ILLUMINE & KERNEL Tech Team',
    org: 'Department of IT, Jadavpur University',
    location: 'Kolkata, India',
    summary:
      'Helped build the official websites for ILLUMINE (the departmental Silver Jubilee reunion at illumine-ju-it.in) and KERNEL 1.0 (kernel.illumine-ju-it.in), JU IT’s flagship annual technical symposium.',
    tags: ['Next.js', 'GSAP', 'Tailwind CSS', 'TypeScript'],
    link: 'https://illumine-ju-it.in/',
  },
  {
    year: '2026',
    period: '2026 — Present',
    role: 'Tech Team Member — E-Cell JU, JUGS & ACM JU',
    org: 'E-Cell JU · Jadavpur University Gaming Society · ACM Student Chapter',
    location: 'Jadavpur University',
    summary:
      'Built esummit.juecell.com as a Tech Team Member of E-Cell JU, actively contribute to the Tech Team of JUGS (Jadavpur University Gaming Society), and serve as a Core Member of the ACM Student Chapter, JU.',
    tags: ['esummit.juecell.com', 'JUGS Tech Team', 'ACM JU'],
    link: 'https://esummit.juecell.com',
  },
  {
    year: '2025',
    period: '2025 — Expected 2029',
    role: 'Bachelor of Engineering (B.E.) in Information Technology',
    org: 'Jadavpur University',
    location: 'Kolkata, India',
    summary:
      'Undergraduate coursework in Data Structures & Algorithms, Database Management Systems, Computer Networking, Object-Oriented Programming, Software Engineering, Computer Organization & Architecture, and Graph Theory.',
    tags: ['DSA', 'DBMS', 'Networks', 'OOP', 'Graph Theory'],
  },
  {
    year: '2023',
    period: '2023 — 2025',
    role: 'Senior Secondary (CBSE) & Secondary (ICSE)',
    org: 'DAV Midnapore & Vidyasagar Shishu Niketan',
    location: 'West Bengal, India',
    summary:
      'Completed schooling with a strong foundation in mathematics, logic, and computer science before joining Jadavpur University.',
    tags: ['CBSE XII (2025)', 'ICSE X (2023)'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '1st Runner-Up — Analytica’26 Hackathon',
    detail: 'Organised by St. Xavier’s College, Kolkata',
    tag: 'Podium',
    certificateUrl:
      'https://drive.google.com/file/d/1Z-Q8kUuRBpLWU4jXHxPoZUWVsx2sDOlo/view?usp=drive_link',
  },
  {
    title: 'Pre-Finalist — Global Innovation Hackathon 2026',
    detail: 'Built Lucent V3 client-side accessibility engine in under a week',
    tag: 'National',
    certificateUrl:
      'https://drive.google.com/file/d/1Xz_S8RIBDVMDtH4hlWfJee0lsAZiO8Cx/view?usp=sharing',
  },
  {
    title: 'Finalist — SnapSyntax',
    detail: 'Built a functional website in 2 hours among 100+ competing teams',
    tag: 'Speed Build',
    certificateUrl:
      'https://drive.google.com/file/d/19AdG1XOEIgSxD9aUOU_aDdQjp8Yf-dUn/view?usp=sharing',
  },
  {
    title: 'Finalist — Data Drift, Srijan 2026',
    detail: 'Built a full website solving a given problem stack within 4 hours',
    tag: 'Srijan JU',
  },
  {
    title: 'Rank 1312 — IICPC Quantfest’26',
    detail: 'National quantitative & algorithmic programming contest',
    tag: 'Contest',
    certificateUrl:
      'https://drive.google.com/file/d/1ZAziwjabcSK04QI4Y3emutvhnbeqe3Tn/view?usp=sharing',
  },
  {
    title: 'LeetCode 500+ · Max Rating 1550 | Codeforces Pupil',
    detail: 'Consistent algorithmic problem solving across contests (@ReetabrataM)',
    tag: 'CP',
  },
];

export const ABILITY_CARD = {
  languages: ['C / C++', 'Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  frameworks: [
    'React.js',
    'Next.js',
    'React Native',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Tailwind CSS',
    'Redux',
    'Socket.io',
    'Gemini API',
    'Docker',
  ],
  aiAndData: ['Generative AI', 'RAG & Prompt Systems', 'NumPy', 'Pandas', 'Machine Learning'],
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Computer Networking',
    'Object-Oriented Programming',
    'Software Engineering',
    'Computer Organization & Architecture',
    'Graph Theory',
  ],
};
