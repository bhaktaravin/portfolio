// Central source of truth for all portfolio content.
// Update here once — sections, resume export, blog, and case studies stay in sync.

export interface NavLink {
  id: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  ariaLabel?: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  impact: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  /** One measurable outcome shown on the card, e.g. "Cut page load 40%". */
  result?: string;
  caseStudy?: CaseStudy;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  details: string[];
  companyUrl: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  location: string;
  details?: string[];
  institutionUrl?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface LearningItem {
  name: string;
  progress: number;
  icon: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}

export interface TrustedClient {
  name: string;
  tagline: string;
  url?: string;
  logo?: string;
}

export interface WorkProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  fullName: 'Ravin Bhakta',
  jobTitle: 'Freelance Full-Stack & AI Web Developer',
  tagline: 'I build and deploy client websites, web apps, and AI-powered features.',
  heroDescription:
    'From consulting sites on AWS Amplify to full-stack platforms on Vercel—Next.js, React, TypeScript, and optional LLM integrations. You get a live product, not just mockups.',
  aboutDescription:
    'I help businesses and founders launch polished web experiences—marketing sites, member portals, dashboards, and AI-assisted tools. Recent client work includes educational consulting (AWS Amplify) and a membership platform (Vercel + Postgres). I handle design implementation, full-stack development, deployment, and handoff so you get a live URL you can share.',
  aboutSubtitle: 'Websites, web apps, and AI features—built and deployed for you',
  email: 'ravin.bhakta@gmail.com',
  phone: '5107557264',
  location: 'Fremont, CA',
  availability: 'Available for freelance',
  availabilityStatus: 'available' as const,
  siteUrl: 'https://www.ravinbhaktaresume.com',
  siteDescription:
    'Freelance full-stack and AI web developer. I build and deploy client websites, web apps, and LLM-powered marketing tools.',
  resumeLink: 'assets/resume.pdf',
  calLink: 'https://cal.com/ravin-bhakta-kedtde/30min',
  profilePhoto: 'assets/profile.jpg',
  responseTime: 'Usually reply within 24 hours',
};

export const CONTACT_INTENTS = [
  { value: 'project', label: 'Start a project' },
  { value: 'hiring', label: 'Hiring / job opportunity' },
  { value: 'general', label: 'General question' },
] as const;

export const TRUSTED_CLIENTS: TrustedClient[] = [
  {
    name: 'Wov3, Inc',
    tagline: 'Recovery footwear · Shopify SEO',
    url: 'https://www.wov3.com/',
    logo: 'assets/wov3.png',
  },
  {
    name: 'Hetal Ascher Consulting',
    tagline: 'Educational consulting · Next.js on AWS Amplify',
    url: 'https://main.dbe3ycstvczq3.amplifyapp.com/',
    logo: 'assets/hetalascher.png',
  },
  {
    name: 'NAGGA',
    tagline: 'Golf association · Membership platform on Vercel',
    url: 'https://nagagolftournamentsite.vercel.app/',
    logo: 'assets/nagga.png',
  },
];

export const WORK_PROCESS: WorkProcessStep[] = [
  {
    step: 1,
    title: 'Discovery call',
    description: 'We align on goals, audience, timeline, and budget. You leave with a clear scope — no vague SOWs.',
  },
  {
    step: 2,
    title: 'Scope & quote',
    description: 'I send a fixed or phased quote with deliverables, milestones, and what “done” looks like.',
  },
  {
    step: 3,
    title: 'Build & review',
    description: 'Weekly check-ins, staging URLs you can share, and async feedback. AI assists copy and content where it helps.',
  },
  {
    step: 4,
    title: 'Launch & handoff',
    description: 'Production deploy, DNS/domain help, docs, and a short post-launch support window.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What types of projects do you take on?',
    answer:
      'Marketing sites, full-stack web apps (auth, dashboards, databases), and AI features — copy generation, chat, document analysis, and workflow automation. I work with founders, small businesses, and associations.',
  },
  {
    question: 'How much does a typical project cost?',
    answer:
      'Landing pages start around $1,500, full-stack apps from $4,000, and AI integrations from $2,500. Every project is scoped to your needs — book a free call or send a message for a tailored quote.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A marketing site is often 2–4 weeks. Full-stack apps run 4–8+ weeks depending on scope. I give realistic timelines upfront and ship staging links early so you can review as we go.',
  },
  {
    question: 'Do you use AI in client work?',
    answer:
      'Yes — for marketing copy drafts, content variations, and product features (LLM chat, summarization, smart search). You always review final copy; AI speeds iteration, not replaces your voice.',
  },
  {
    question: 'What do I get at handoff?',
    answer:
      'A live production URL, source code (or repo access), deployment docs, and basic training on updates. You own what we build.',
  },
  {
    question: 'How do we communicate during a project?',
    answer:
      'Email, async Loom/video updates, and scheduled calls. US-based, remote-friendly, and responsive across Pacific time.',
  },
];

export const STATS: Stat[] = [
  { value: '3+', label: 'Live Client Sites' },
  { value: '10+', label: 'Projects Shipped' },
  { value: '5+', label: 'Years Building' },
  { value: '100%', label: 'Remote-Friendly' },
];

export const ABOUT_STATS: Stat[] = [
  { value: '3+', label: 'Live Client Sites' },
  { value: '10+', label: 'Projects Shipped' },
  { value: '5+', label: 'Years Building' },
  { value: 'Remote', label: 'US-Based · Freelance' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/bhaktaravin', icon: '🐙', ariaLabel: 'Visit my GitHub profile' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/ravin-rohitbhai-bhakta', icon: '🔗', ariaLabel: 'Connect on LinkedIn' },
  { platform: 'Gumroad', url: 'https://ravinspire34.gumroad.com/', icon: '🛒', ariaLabel: 'Visit my Gumroad store' },
  { platform: 'Email', url: 'mailto:ravin.bhakta@gmail.com', icon: '✉️', ariaLabel: 'Send me an email' },
  { platform: 'Phone', url: 'tel:5107557264', icon: '📞' },
];

export const TECH_STACK = [
  'Next.js', 'React', 'TypeScript', 'AWS Amplify', 'Vercel', 'Neon Postgres',
];

export const HERO_TECH_STACK = [
  'Next.js', 'React', 'TypeScript', 'AWS Amplify', 'Vercel', 'AI Features',
];

export const SERVICES: Service[] = [
  {
    icon: '🌐',
    title: 'Business & marketing websites',
    description: 'Fast, responsive sites with modern UX—Next.js or React, hosted on AWS Amplify or Vercel.',
  },
  {
    icon: '⚙️',
    title: 'Full-stack web applications',
    description: 'Auth, dashboards, forms, and databases—Neon Postgres, Prisma, and production-ready APIs.',
  },
  {
    icon: '🤖',
    title: 'AI-powered features',
    description: 'Optional LLM integrations: chat, document analysis, smart search, and workflow automation.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Landing Page',
    price: 'From $1,500',
    description: 'A polished marketing site to establish your brand and capture leads.',
    features: [
      'Up to 5 pages',
      'Mobile-responsive design',
      'Contact form integration',
      'SEO basics & analytics setup',
      'Deployed to AWS Amplify or Vercel',
    ],
    cta: 'Get a quote',
  },
  {
    name: 'Full-Stack App',
    price: 'From $4,000',
    description: 'Auth, dashboards, databases, and APIs—production-ready from day one.',
    features: [
      'User authentication',
      'Database & API layer',
      'Admin dashboard',
      'CI/CD pipeline',
      '2 weeks post-launch support',
    ],
    highlighted: true,
    cta: 'Start a project',
  },
  {
    name: 'AI Integration',
    price: 'From $2,500',
    description: 'Add intelligent features to your existing product or new build.',
    features: [
      'LLM-powered chat or search',
      'Document analysis & summarization',
      'Prompt engineering & guardrails',
      'API integration (OpenAI, etc.)',
      'Performance & cost optimization',
    ],
    cta: 'Discuss your idea',
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'orbit',
    title: 'Orbit — GitHub as a Space Station',
    description:
      'A personal Three.js scene that turns your GitHub profile into an explorable space station — repos become docking modules, your contribution calendar becomes a ring of running lights, and followers orbit as satellites.',
    technologies: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'GitHub API'],
    liveUrl: 'https://orbit-station-nu.vercel.app',
    githubUrl: 'https://github.com/bhaktaravin/orbit-station',
    image: 'assets/orbit-station.jpg',
    featured: true,
    result: 'Renders any GitHub profile as a live, explorable 3D scene, with no backend',
    caseStudy: {
      problem:
        'Contribution graphs and profile stats are static and easy to ignore — they don\'t make years of GitHub activity feel like anything.',
      solution:
        'Built a procedural Three.js scene fed entirely by the live GitHub REST API: docking modules sized and colored per repo (stars, language), a rotating instanced ring built from the real contribution calendar, solar arrays that glow with current streak, and satellites for followers — wrapped in a sci-fi terminal boot sequence.',
      impact:
        'Turns any GitHub profile into an explorable 3D artifact instead of a page of numbers — no backend or auth, just live data rendered on load.',
      highlights: [
        'Procedural station geometry driven entirely by the GitHub REST API',
        'Contribution calendar rendered as an instanced ring of colored cells',
        'Level / "station class" progression computed from contributions and stars',
        'Deployed on Vercel, fetches fresh data on every visit',
      ],
    },
  },
  {
    slug: 'wov3',
    title: 'Wov3',
    description:
      'Contract SEO work on the Shopify store for Wov3, a startup making 3D-printed recovery footwear for athletes: on-page optimization, metadata, and search visibility.',
    technologies: ['Shopify', 'SEO'],
    liveUrl: 'https://www.wov3.com/',
    image: 'assets/wov3.png',
    featured: false,
    result: 'Improved the store\'s visibility in search results',
  },
  {
    slug: 'hetal-ascher-consulting',
    title: 'Hetal Ascher Consulting',
    description: 'Client project: educational consulting site for schools and educators—workshops, coaching, and consultation booking. Next.js with Neon Postgres, deployed on AWS Amplify.',
    technologies: ['Next.js', 'TypeScript', 'Neon Postgres', 'AWS Amplify'],
    liveUrl: 'https://main.dbe3ycstvczq3.amplifyapp.com/',
    githubUrl: 'https://github.com/bhaktaravin/hetalascherteachingconsultion',
    image: 'assets/hetalascher.png',
    featured: true,
    result: 'Replaced the client\'s outdated site with a modern Next.js build',
  },
  {
    slug: 'nagga',
    title: 'NAGGA — North American Gujarati Golf Association',
    description: 'Client project: membership and events platform with registration, member directory, leaderboards, and JWT-authenticated dashboards. Next.js, Prisma, and Neon Postgres on Vercel.',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Neon Postgres', 'Vercel'],
    liveUrl: 'https://nagagolftournamentsite.vercel.app/',
    githubUrl: 'https://github.com/bhaktaravin/nagagolftournamentsite',
    image: 'assets/nagga.png',
    featured: true,
    result: 'Modernized the association\'s site with up-to-date member and event information',
  },
  {
    slug: 'instant-messenger',
    title: 'Instant Messenger — Blast From The Past',
    description: 'Client-ready deploy: retro AOL-style messenger in Rust with egui + WebAssembly, WebSocket chat, and live hosting on AWS Amplify.',
    technologies: ['Rust', 'WebAssembly', 'egui', 'WebSockets', 'AWS Amplify'],
    liveUrl: 'https://main.d3krtfrp4s3ts2.amplifyapp.com/',
    githubUrl: 'https://github.com/bhaktaravin/blast-from-the-past-messenger',
    image: 'assets/instant-messenger.png',
    featured: true,
    result: 'Designed, built, and deployed solo: a modern take on classic AOL-style chat',
  },
  {
    slug: 'oxide-desktop',
    title: 'Oxide Desktop',
    description:
      'A desktop environment simulation in Rust and egui: draggable, snapping windows, a taskbar, a searchable Start menu, and working apps including a notepad, file explorer, and live task manager.',
    technologies: ['Rust', 'WebAssembly', 'egui'],
    liveUrl: 'https://bhaktaravin.github.io/Oxide-Desktop/',
    githubUrl: 'https://github.com/bhaktaravin/Oxide-Desktop',
    image: 'assets/oxide-desktop.jpg',
    featured: true,
    result: 'Custom window manager with edge snapping, tested headlessly with simulated input',
    caseStudy: {
      problem:
        'Desktop environments feel simple until you build one: windows have to stack, focus, snap, and restore correctly, and every app has to behave when it is resized or closed. I wanted to work through those details in Rust.',
      solution:
        'Built a window manager on top of egui that tracks each window\'s position, stacking order, and snap state, and draws its own title bars, icons, graphs, and wallpapers in code. On the desktop, the apps work with real files and live system stats, and Notepad asks before discarding unsaved work.',
      impact:
        'Runs as a native app or in the browser through WebAssembly, with an automated test suite that drives the whole desktop without a display to check dragging, snapping, search, and unsaved-change prompts.',
      highlights: [
        'Window snapping to halves, quarters, or full size with a live preview',
        'Task manager with one-minute CPU and memory graphs',
        'Themes, accent colors, and code-drawn wallpapers saved between runs',
        'No image assets: every icon and wallpaper is drawn in Rust',
      ],
    },
  },
  {
    slug: 'career-copilot',
    title: 'Career Copilot',
    description: 'AI-powered job application copilot with LLM-driven resume analysis, job-description matching, interview practice, and application pipeline tracking.',
    technologies: ['React', 'TypeScript', 'LLM Integration', 'AI/ML', 'Tailwindcss', 'Replit'],
    liveUrl: 'https://job-application-assistant-ravinbhakta.replit.app',
    githubUrl: 'https://github.com/bhaktaravin/careercopilot',
    image: 'assets/nothumbnail.jpg',
    featured: true,
    caseStudy: {
      problem: 'Job seekers need fast, actionable feedback on resumes and interviews, but generic advice rarely maps to real roles, ATS expectations, or specific job descriptions.',
      solution: 'Architected an AI-first career workflow with LLM-backed resume scoring, JD gap analysis, and interview prep—React and TypeScript on Replit for rapid iteration and always-on deployment.',
      impact: 'Delivers production-grade AI product UX: users get actionable, role-specific feedback in one session instead of generic career advice.',
      highlights: [
        'LLM-powered resume analysis and ATS-style scoring',
        'AI job-description matching with keyword gap insights',
        'Mock interview flows with intelligent, role-aware feedback',
        'Application pipeline dashboard with live Replit deployment',
      ],
    },
  },
  {
    slug: 'mangaviewer',
    title: 'MangaViewer',
    description: 'Modern manga reading app with AI-powered search, chapter navigation, favorites, and progress tracking.',
    technologies: ['Angular', 'TypeScript', 'AI-Powered Search', 'CSS3', 'HTML5'],
    githubUrl: 'https://github.com/ravinbhakta/mangaviewer',
    liveUrl: 'https://mangaviewer-rust-angular.vercel.app/home',
    image: 'assets/mangaviewer.png',
    featured: true,
    caseStudy: {
      problem: 'Manga readers need fast discovery and smooth reading—generic search and clunky UIs make it hard to find titles and track progress across devices.',
      solution: 'Built an Angular app with AI-powered search, lazy-loaded chapters, favorites, and progress tracking—combining intelligent discovery with performance-first image delivery.',
      impact: 'Fast, smooth reading with AI-assisted search, favorites, and saved progress, so readers can find new manga and pick up where they left off.',
      highlights: [
        'AI-powered search for intelligent title discovery',
        'Lazy loading with intersection observer for optimal performance',
        'Favorites and reading progress tracking across sessions',
        'Responsive design with keyboard shortcuts for power users',
      ],
    },
  },
  {
    slug: 'flutter-finance-tracker',
    title: 'Flutter Personal Finance Tracker',
    description: 'Cross-platform mobile application for personal finance management built with Flutter.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Material Design', 'Charts'],
    githubUrl: 'https://github.com/bhaktaravin/flutter_personal_finance_tracker',
    image: 'assets/nothumbnail.jpg',
    featured: false,
  },
  {
    slug: 'pokequiz',
    title: "PokéQuiz — Who's That Pokémon?",
    description: 'Interactive Gen 1 Pokémon quiz with silhouette guessing, real-time scoring, and API-driven question generation.',
    technologies: ['ReactJS', 'Vite', 'Tailwindcss', 'Typescript', 'Shadcn/ui'],
    githubUrl: 'https://github.com/bhaktaravin/poke-pal-quiz',
    liveUrl: 'https://www.whosthatpokemon.tv/',
    image: 'assets/poke-pal-quiz.png',
    featured: true,
    caseStudy: {
      problem: 'Pokemon fans wanted an engaging way to test their knowledge of Gen 1 Pokemon, but existing quizzes were either too simple or had poor UX.',
      solution: 'Created an interactive quiz application using React and the Pokemon API, featuring multiple-choice questions, real-time scoring, and beautiful UI with Shadcn components and Tailwind CSS.',
      impact: 'An engaging quiz with instant feedback, smooth animations, and a responsive layout built for both mobile and desktop.',
      highlights: [
        'Real-time API integration with Pokemon database',
        'Responsive design with Tailwind CSS',
        'Modern UI components with Shadcn/ui',
        'TypeScript for type safety and better DX',
      ],
    },
  },
  {
    slug: 'youtube-clone',
    title: 'YouTube Clone',
    description: "A YouTube-inspired video browsing application built with React and Vite.",
    technologies: ['React', 'Vite', 'JavaScript', 'CSS3', 'HTML5'],
    githubUrl: 'https://github.com/bhaktaravin/youtube-clone',
    image: 'assets/nothumbnail.jpg',
    featured: false,
    caseStudy: {
      problem: 'Understanding complex UI patterns and state management in large-scale applications like YouTube requires hands-on practice with real-world layouts.',
      solution: "Recreated YouTube's interface using React and Vite, implementing sidebar navigation, video grid layouts, and video player pages.",
      impact: 'Demonstrated proficiency in building complex, production-ready UIs with modern React patterns, component composition, and responsive design principles.',
      highlights: [
        'Component-based architecture for scalability',
        'Responsive grid layout system',
        "Fast development with Vite's HMR",
        'Clean, maintainable code structure',
      ],
    },
  },
  {
    slug: 'orbit-shell',
    title: 'Orbit Shell',
    description: 'Cross-platform Rust shell with an orbital UX — native pipes, persistent history, and a mission-style flight log.',
    technologies: ['Rust', 'CLI', 'rustyline'],
    githubUrl: 'https://github.com/bhaktaravin/orbit-shell',
    image: 'assets/orbit-shell.png',
    featured: true,
    caseStudy: {
      problem: 'Most hobby shells look and behave like bash clones. I wanted a systems project that teaches process spawning and shell internals while feeling distinct enough to remember.',
      solution: 'Built orbit-shell in Rust with native pipe wiring, rustyline-powered history (up/down and Ctrl+R), quote-aware pipeline parsing, and an orbital theme — custom prompt with exit-code telemetry (ready · stable · debris field), trajectory previews for piped commands, and a flightlog builtin backed by timestamped mission logs. Styling respects NO_COLOR; builtins cover cd, ls, flightlog, and dock.',
      impact: 'Demonstrates practical Rust systems programming, CLI UX design, and in-process pipeline orchestration — not just delegating everything to /bin/sh. An orbital status bar surfaces exit-code telemetry directly in the prompt.',
      highlights: [
        'Native pipes with trajectory preview (ls ══▶ grep ══▶ wc)',
        'Orbital status bar — ready · stable · debris field · <code>',
        'Persistent history and flightlog mission log with timestamps',
      ],
    },
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    company: 'Wov3, Inc',
    title: 'Senior Full-Stack Engineer (Contract)',
    location: 'Remote',
    start: 'Jan 2026',
    end: 'Present',
    details: [
      'Part-time contract work on wov3.com, the Shopify store for a startup building 3D-printed recovery footwear for athletes.',
      'SEO optimization across the store — page titles, meta descriptions, and on-page content to improve search visibility.',
    ],
    companyUrl: 'https://www.wov3.com/',
  },
  {
    company: 'Freelance',
    title: 'Full-Stack & AI Web Developer',
    location: 'Fremont, CA',
    start: 'Jun 2025',
    end: 'Present',
    details: [
      'Freelance client work — websites, web apps, and AI-assisted marketing: copy, social posts, ad creative, and campaign assets generated and refined with LLM workflows.',
      'Delivered client-facing platforms (consulting sites, event management, membership apps) on AWS Amplify and Vercel with responsive UX and production-ready architecture.',
      'Shipped Career Copilot and other AI tooling — LLM-powered resume analysis, JD matching, and interview practice.',
    ],
    companyUrl: '',
  },
  {
    company: 'Blue Shield of California',
    title: 'Associate, Application Developer',
    location: 'Oakland',
    start: 'Jul 2021',
    end: 'Jun 2025',
    details: [
      'Leveraged VBA, PowerShell, and version control tools (SVN/Git) to automate enterprise workflows in a regulated healthcare environment.',
      'Applied debugging and integration techniques for APIs, services, and RESTful architectures at scale.',
      'Demonstrated expert proficiency in SQL by writing complex queries and supporting data modeling efforts using Oracle SQL Server.',
    ],
    companyUrl: 'https://www.blueshieldca.com/',
  },
  {
    company: 'Entappia',
    title: 'Product Delivery Manager',
    location: 'Palo Alto',
    start: 'Aug 2019',
    end: 'Jul 2021',
    details: [
      'Utilized RESTful API services and contributed to API development for connected, data-rich product experiences.',
      'Integrated SAP Open Connectors with cloud databases (Firebase, Amazon DynamoDB) to enhance scalability.',
      'Modernized legacy codebases with modular architecture and contemporary standards.',
    ],
    companyUrl: 'https://entappia.com',
  },
  {
    company: 'Quality Assurance Internship',
    title: 'Intern',
    location: 'Los Angeles',
    start: 'Sep 2018',
    end: 'May 2019',
    details: [
      'Redesigned application processing by migrating storage from XML to C#.',
      'Implemented a more user-friendly website using C#, Bootstrap, and KendoUI.',
      'Redesigned housing authority portal using ASP.NET MVC with Entity, Kendo UI, and SQL Server.',
    ],
    companyUrl: '',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'University of Colorado Boulder',
    degree: 'Master of Science',
    field: 'Artificial Intelligence',
    start: 'May 2026',
    end: 'Present',
    location: 'Boulder, CO',
    details: ['Currently pursuing MS in Artificial Intelligence'],
    institutionUrl: 'https://www.colorado.edu/',
  },
  {
    institution: 'California State University, Los Angeles',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    start: 'Sep 2015',
    end: 'May 2019',
    location: 'Los Angeles, CA',
    details: ['Bachelors of Science in Computer Science'],
    institutionUrl: 'https://www.calstatela.edu/',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: 'Machine Learning with Python',
    issuer: 'Coursera (Authorized by IBM)',
    date: 'Jan 2026',
    credentialId: '',
    credentialUrl: 'https://www.credly.com/badges/e649df27-1069-4a73-8b61-644c375f0186/public_url',
  },
  {
    title: 'Introduction to Scrum Master Profession',
    issuer: 'IBM',
    date: 'Sep 2025',
    credentialId: 'TA7GK09XYXMS',
    credentialUrl: '',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI, Stanford University',
    date: 'Sep 2025',
    credentialId: 'N4TFEZM0AEIQ',
    credentialUrl: '',
  },
  {
    title: 'Unsupervised Learning, Recommenders, Reinforcement Learning',
    issuer: 'Stanford University',
    date: 'Sep 2025',
    credentialId: 'OEB2D648FQAT',
    credentialUrl: '',
  },
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI, Stanford University',
    date: 'Aug 2025',
    credentialId: 'V72APAFWZ376',
    credentialUrl: '',
  },
  {
    title: 'Introduction to Cybersecurity Careers',
    issuer: 'IBM',
    date: 'Aug 2025',
    credentialId: '4Z2O6LCO4RNJ',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/4Z2O6LCO4RNJ',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Stanford University',
    date: 'Jul 2025',
    credentialId: 'IR03C6YJGOOK',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/IR03C6YJGOOK',
  },
];

export const CURRENTLY_LEARNING: LearningItem[] = [
  { name: 'LLM Agents', progress: 70, icon: '🤖' },
  { name: 'Rust', progress: 45, icon: '🦀' },
  { name: 'RAG Pipelines', progress: 55, icon: '🔍' },
];

const AI_AND_LLM = ['LLM Integration', 'Prompt Engineering', 'AI-Assisted UX', 'OpenAI API', 'Generative AI', 'RAG'];
const PROGRAMMING_LANGUAGES = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'Ruby', 'Go', 'Swift', 'Kotlin', 'PHP'];
const FRAMEWORKS = ['Angular', 'React', 'Vue.js', 'Node.js', 'Django', 'Spring Boot', '.NET Core', 'Express.js', 'Flask', 'Ruby on Rails', 'Laravel'];
const TOOLS = ['Git', 'Docker', 'Jenkins', 'Webpack', 'VS Code', 'Postman', 'JIRA', 'Figma', 'Linux', 'npm', 'Yarn'];
const DATABASES = ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Redis', 'Firebase', 'Oracle'];
const CLOUD_PLATFORMS = ['AWS', 'Azure', 'Google Cloud Platform', 'Heroku', 'DigitalOcean', 'SAP'];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { name: 'AI & LLM', skills: AI_AND_LLM },
  { name: 'Programming Languages', skills: PROGRAMMING_LANGUAGES },
  { name: 'Frameworks', skills: FRAMEWORKS },
  { name: 'Tools', skills: TOOLS },
  { name: 'Databases', skills: DATABASES },
  { name: 'Cloud Platforms', skills: CLOUD_PLATFORMS },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'shipping-client-sites-on-aws-amplify',
    title: 'Shipping Client Sites on AWS Amplify: Lessons from the Field',
    excerpt: 'What I learned deploying production Next.js apps on AWS Amplify for real clients—from env vars to custom domains.',
    date: '2026-02-15',
    readTime: '6 min',
    tags: ['AWS', 'Next.js', 'Freelance'],
    content: `Deploying client sites on AWS Amplify is straightforward once you know the gotchas. Here's what I've learned shipping production apps for consulting clients.

## Why Amplify for client work

AWS Amplify gives you CI/CD, SSL, and CDN out of the box. For clients who already use AWS or want enterprise-grade hosting without managing servers, it's a strong choice.

## Environment variables

The biggest friction point is environment variables. Amplify reads them at build time for Next.js, so you need to set them in the Amplify console—not just in a local \`.env\` file. Document this for clients during handoff.

## Custom domains

Connecting a custom domain takes 15–30 minutes if DNS is already managed. Walk clients through the CNAME records and verify SSL provisioning completes before calling the project done.

## Postgres with Neon

For database-backed sites, I pair Amplify with Neon Postgres. The serverless Postgres model keeps costs low for low-traffic client sites while scaling when needed.

## Takeaway

Amplify + Next.js + Neon is my go-to stack for client marketing and consulting sites. The deployment story is clean, and clients get a live URL they can share on day one.`,
  },
  {
    slug: 'building-llm-features-that-ship',
    title: 'Building LLM Features That Actually Ship',
    excerpt: 'Practical patterns for integrating LLMs into web apps without over-engineering—prompt design, guardrails, and cost control.',
    date: '2026-01-28',
    readTime: '8 min',
    tags: ['AI', 'LLM', 'TypeScript'],
    content: `Everyone wants AI features. Few ship them well. Here's how I approach LLM integration for production web apps.

## Start with the user workflow

Don't bolt on a chatbot because it's trendy. Map the user's actual task—resume analysis, document Q&A, smart search—and design the LLM call around that specific outcome.

## Prompt engineering is product work

Your system prompt is part of your product spec. Version it, test it, and treat changes like code changes. I keep prompts in dedicated files with clear variable injection points.

## Guardrails matter

Always validate LLM output before showing it to users. Parse structured responses (JSON mode), handle failures gracefully, and set token limits to control costs.

## Cost control

Cache repeated queries, use smaller models for classification tasks, and batch requests where possible. A feature that costs $50/month per user won't survive production.

## Career Copilot as a case study

Career Copilot uses LLMs for resume scoring, JD matching, and interview prep. Each feature has its own prompt chain, output validation, and fallback when the API is slow or unavailable.

## Bottom line

LLM features ship when you treat them like any other API integration—with error handling, testing, and cost awareness baked in from the start.`,
  },
  {
    slug: 'angular-portfolio-lessons',
    title: 'What I Learned Rebuilding My Portfolio in Angular 21',
    excerpt: 'Standalone components, signals, Firebase integration, and why I chose a single-page layout over a CMS.',
    date: '2026-01-10',
    readTime: '5 min',
    tags: ['Angular', 'Portfolio', 'Web Dev'],
    content: `I rebuilt my portfolio from scratch using Angular 21. Here's what worked and what I'd do differently.

## Standalone components everywhere

No NgModules. Every component is standalone with explicit imports. The result is a flatter structure that's easier to navigate and tree-shake.

## Signals for reactive UI

Project filtering uses Angular signals instead of RxJS for simple state. For a portfolio site, signals are the right level of reactivity without the ceremony.

## Centralized data

The biggest refactor was moving all content into a single \`portfolio.data.ts\` file. Sections, resume export, blog posts, and case studies all read from one source. No more copy-paste drift between components.

## Firebase for social proof

Testimonials and product reviews use Firestore for real-time updates. Visitors can leave reviews, and I see them instantly. Security rules are the next priority.

## Single-page vs. multi-page

I kept the main portfolio as a single scrollable page for impact, but added routes for blog posts and case studies. Best of both worlds: fast first impression, deep content when needed.

## What's next

Dark/light mode toggle, Cal.com booking, and a proper PWA setup. The foundation is solid—now it's about polish and conversion.`,
  },
];

export const PRIMARY_NAV: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const MORE_NAV: NavLink[] = [
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Recommendations' },
  { id: 'faq', label: 'FAQ' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'blog', label: 'Blog' },
];

export const FOOTER_NAV: NavLink[] = [
  { id: 'products', label: 'Products' },
  { id: 'github', label: 'GitHub' },
  { id: 'book', label: 'Book a Call' },
];

export const PAGE_SECTIONS = [
  'home', 'about', 'projects', 'clients', 'testimonials', 'process', 'services', 'ai-demo', 'skills',
  'experience', 'faq', 'contact', 'book', 'blog', 'products', 'github',
  'education', 'certifications',
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
