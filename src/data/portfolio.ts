export interface NavItem {
  id: string;
  label: string;
}

export interface ExperiencePlatformHighlight {
  name: string;
  scope: string;
  summary: string;
  stack: string[];
  links?: { label: string; href: string }[];
}

export type ExperienceClassification =
  | "Professional Employment"
  | "Internship"
  | "Technical Training";

export interface ExperienceItem {
  id: string;
  classification: ExperienceClassification;
  organization: string;
  role: string;
  period: string;
  durationStart?: { year: number; month: number };
  durationNote?: string;
  location: string;
  projectLabel?: string;
  description: string;
  bullets: string[];
  platformHighlights?: ExperiencePlatformHighlight[];
  technologies: string[];
}

export interface ResearchItem {
  id: string;
  category: "Published Preprint" | "Collaborative Benchmark" | "Undergraduate Thesis";
  title: string;
  affiliation?: string;
  role: string;
  roleNote?: string;
  year: string;
  institutionOrVenue: string;
  identifier?: string;
  abstract: string;
  contribution: string;
  methods: string[];
  links: { label: string; href: string }[];
}

export interface ArchitectureLayer {
  name: string;
  responsibility: string;
}

export interface ProjectArchitectureOverview {
  ecosystemContext: string;
  communicationNotes: string[];
  layers: ArchitectureLayer[];
  capabilities: string[];
  individualContributions: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  organization?: string;
  architectureNote?: string;
  featured?: boolean;
  screenshotPlaceholder?: string;
  description: string;
  details: string;
  contributions?: string[];
  architectureOverview?: ProjectArchitectureOverview;
  technologies: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  links: { label: string; href: string }[];
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  location: string;
  description: string;
  focusAreas: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SITE_METADATA = {
  title: "Esrael Teferi | Software Engineer & AI Research Contributor",
  description:
    "Software engineer and AI research contributor from Ethiopia working on software engineering, African language technology and inclusive digital development.",
  url: "https://esraelteferi-portfolio.netlify.app/",
  email: "esrael.teferi.dev@gmail.com",
  githubUsername: "ESRAELTEFERI",
  githubUrl: "https://github.com/ESRAELTEFERI",
  linkedinUrl: "https://www.linkedin.com/in/esrael-teferi-tensay-76988539b",
  cvPath: "/Esrael_teferi_Resume.pdf",
  portraitPath: "/images/esrael-teferi.jpg",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const HERO_CONTENT = {
  name: "Esrael Teferi",
  fullName: "Esrael Teferi Tensay",
  location: "Addis Ababa, Ethiopia",
  origin: "Mekelle, Tigray, Ethiopia",
  headline: "Building technology for people, languages, and society.",
  subtitle:
    "Software Engineer | AI Research Contributor | African Language Technology",
  paragraphs: [
    "I’m a software engineer from Ethiopia with a background in Computer Science and Engineering and a growing focus on artificial intelligence, language technology, and the societal impact of digital innovation.",
    "Software engineer with experience spanning enterprise software development, full-stack engineering, backend systems, and applied AI research. My professional background includes enterprise software engineering at Niyat Consultancy PLC, full-stack development internship experience at METNEE PLC, and foundational programming training in Java, C#, and Python.",
    "My interests extend beyond software development to questions of digital inclusion, responsible AI, and how emerging technologies can support more inclusive development across Africa.",
  ],
  ctas: [
    { label: "Explore My Work", href: "#projects", primary: true },
    { label: "View Research", href: "#research", primary: false },
    { label: "Download CV", href: SITE_METADATA.cvPath, download: true, primary: false },
    { label: "Get in Touch", href: "#contact", primary: false },
  ],
};

export const EXPERIENCE_SUMMARY = {
  headline: "3+ Years of Practical Software Development Experience",
  clarification:
    "Spans enterprise software engineering at Niyat Consultancy PLC, a 6-month internship at METNEE PLC, and foundational programming training.",
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I’m Esrael Teferi, a software engineer from Ethiopia with a Bachelor of Science in Computer Science and Engineering from Mekelle University, completed on June 18, 2025, with a CGPA of 3.7/4.0. My technical foundation began with foundational programming training in Java, C#, and Python organized by Bluesky in collaboration with Mekelle University in 2022.",
  "Before graduating, I completed a six-month software development internship at METNEE PLC (September 2024 – February 2025), where I contributed to the Sheeqle full-stack freelance marketplace across reusable React interfaces and multi-role application workflows.",
  "Since September 2025, I have worked as a Software Developer at Niyat Consultancy PLC in Addis Ababa, contributing to enterprise multi-vendor e-commerce and web platforms in PHP/Laravel and Next.js, alongside backend engineering and investigation within a C#/.NET 9 last-mile logistics microservices ecosystem.",
  "Alongside software engineering, my academic research focused on building a speech recognition system for Tigrigna, contributing speech technology for an underrepresented language, and I contribute to AfriLMP with researchers at the University of Groningen (Netherlands) and to the Last Translation Benchmark.",
  "My interests increasingly center on the relationship between technology and society: who benefits from technological progress, whose languages and communities are represented in AI systems, and how emerging technologies can support more inclusive development.",
  "Outside technology, I’ve been involved in community initiatives supporting displaced students and people affected by conflict in Tigray.",
];

export const EDUCATION = {
  institution: "Mekelle University",
  instituteNote: "Mekelle Institute of Technology",
  degree: "BSc Computer Science and Engineering",
  graduationDate: "June 18, 2025",
  cgpa: "3.7 / 4.0",
  location: "Mekelle, Tigray, Ethiopia",
  highlights: ["National Exit Exam: 82% (May 17, 2025)"],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "niyat-consultancy",
    classification: "Professional Employment",
    organization: "Niyat Consultancy PLC",
    role: "Software Developer (Full-Stack & Backend)",
    period: "September 2025 – Present",
    durationStart: { year: 2025, month: 9 },
    location: "Addis Ababa, Ethiopia",
    projectLabel:
      "Platforms: NICOM Core, NICOM Web, Last-Mile Logistics (.NET), Wagwago & Wanza Express",
    description:
      "Enterprise software developer contributing across several production platforms in an Agile team—spanning PHP 8.2 / Laravel 12 multi-vendor e-commerce backends, multilingual Next.js 16 web monorepos, corporate/logistics websites, and C# / .NET 9 intracity logistics microservices.",
    bullets: [
      "Enterprise multi-vendor e-commerce backend development using PHP 8.2, Laravel 12, modular Laravel services, versioned REST APIs (v1–v3), MySQL, Redis, and Firebase Cloud Messaging.",
      "Frontend and full-stack engineering using Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query, and Zustand within an Nx monorepo supporting multilingual customer and vendor applications.",
      "Working within an enterprise C#/.NET 9 intracity logistics and last-mile delivery microservices ecosystem (lastmile.dispatcher, lastmile.fleet, cms-notificationservice)—investigating ASP.NET Core Clean Architecture, Entity Framework Core, PostgreSQL/PostGIS, Apache Kafka, Redis, Keycloak/JWT, OpenAPI/Scalar, TickerQ, and Docker environments.",
      "Built bilingual and multi-sector corporate and logistics websites (Wagwago Business Group, Wanza Express) on Next.js 16 and Payload CMS 3 with PostgreSQL, Keycloak authentication, and Docker/GitLab CI/CD.",
      "Working with production-oriented development workflows, GitLab CI/CD, CMS integration, and collaborative engineering practices.",
    ],
    platformHighlights: [
      {
        name: "NICOM Core — Enterprise Multi-Vendor E-Commerce & POS Backend",
        scope: "Modular Monolith · PHP 8.2 / Laravel 12",
        summary:
          "Enterprise backend powering online commerce, vendor operations, point-of-sale workflows, customer wallets, loyalty and referral programs, OpenAI GPT-4o content generation, payment integrations, and role-based administration using Repository-Service architecture, Laravel Modules, and versioned REST APIs (v1, v2, v3).",
        stack: [
          "PHP 8.2",
          "Laravel 12",
          "MySQL",
          "Redis",
          "REST APIs (v1–v3)",
          "OpenAI / GPT-4o",
          "Firebase Cloud Messaging",
          "Docker",
          "Nginx",
          "GitLab CI/CD",
        ],
      },
      {
        name: "NICOM Customer & Vendor Web Platforms",
        scope: "Nx Monorepo · Next.js 16 / React 19 / TypeScript",
        summary:
          "Production multi-vendor storefront (~40 page routes; English, Amharic, Tigrinya, Afaan Oromo) and vendor management portal (~62 page routes; English, Amharic, Tigrinya) sharing nine internal libraries for UI, data access, state management, types, and internationalization—with SSR, TanStack Query caching, analytics, push notifications, and interactive maps.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Nx Monorepo",
          "Tailwind CSS",
          "TanStack Query",
          "Zustand",
          "Axios",
          "next-intl",
        ],
        links: [
          {
            label: "Customer Portal",
            href: "https://nicom.dev.niyatconsultancy.com/",
          },
          {
            label: "Vendor Portal",
            href: "https://nicom-vendor.dev.niyatconsultancy.com/dashboard",
          },
        ],
      },
      {
        name: "Last-Mile Logistics & Dispatch Platform",
        scope: "Microservices Ecosystem · C# / .NET 9 / Clean Architecture",
        summary:
          "Separate C#/.NET backend system supporting intracity logistics and last-mile delivery across 10+ microservices. Assigned to backend development and architectural investigation across lastmile.dispatcher, lastmile.fleet, and cms-notificationservice—exploring ASP.NET Core Clean Architecture layers, EF Core / PostgreSQL + PostGIS persistence, Apache Kafka events, Redis caching, Keycloak/JWT auth, TickerQ scheduling, and OpenAPI/Scalar endpoint testing.",
        stack: [
          "C#",
          ".NET 9",
          "ASP.NET Core",
          "Entity Framework Core",
          "PostgreSQL",
          "PostGIS",
          "Apache Kafka",
          "Redis",
          "Keycloak & JWT",
          "OpenAPI / Scalar",
          "TickerQ",
          "Docker",
        ],
      },
      {
        name: "Wagwago Business Group & Wanza Express Web Platforms",
        scope: "Corporate & Logistics Web Engineering",
        summary:
          "Developed and maintained public web platforms for Wagwago Business Group (bilingual English/Amharic corporate presence spanning energy, manufacturing, logistics, and technology) and Wanza Express (courier, intracity delivery, freight forwarding, and Ethiopia–Dubai air logistics).",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Multilingual Routing"],
        links: [
          {
            label: "Wagwago Website",
            href: "https://wagwago-web.niyatconsultancy.com/en",
          },
          {
            label: "Wanza Express Website",
            href: "https://wanza-express.dev.niyatconsultancy.com/",
          },
        ],
      },
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PHP 8.2",
      "Laravel 12",
      "C#",
      ".NET 9",
      "ASP.NET Core",
      "Entity Framework Core",
      "Nx Monorepo",
      "PostgreSQL",
      "PostGIS",
      "Drizzle ORM",
      "MySQL",
      "Redis",
      "Apache Kafka",
      "REST APIs (v1–v3)",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "next-intl",
      "OpenAI API",
      "Keycloak & JWT",
      "OpenAPI / Scalar",
      "TickerQ",
      "Firebase Cloud Messaging",
      "Docker",
      "Nginx",
      "GitLab CI/CD",
    ],
  },
  {
    id: "metnee-plc",
    classification: "Internship",
    organization: "METNEE PLC",
    role: "Software Development Intern",
    period: "September 2024 – February 2025",
    durationNote: "6 months",
    location: "Mekelle, Ethiopia",
    projectLabel: "Project: Sheeqle Freelance Marketplace",
    description:
      "Completed a six-month software development internship at METNEE PLC, contributing to the development of a full-stack, MERN-style freelance marketplace connecting Ethiopian freelancers with hiring companies through separate freelancer and company workflows.",
    bullets: [
      "Developed reusable React UI components and implemented responsive user interfaces across desktop and mobile viewports.",
      "Built frontend components supporting separate freelancer and hiring company application workflows.",
      "Worked with client-side routing and structured application navigation.",
      "Participated in full-stack web application development and collaborated with fellow developers on application functionality.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Router",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "bluesky-training",
    classification: "Technical Training",
    organization: "Bluesky in Collaboration with Mekelle University",
    role: "Programming Languages & Software Development Training",
    period: "2022",
    durationNote: "6 months",
    location: "Ethiopia",
    description:
      "Completed a structured six-month programming training program organized by Bluesky in collaboration with Mekelle University, covering Java, C#, and Python with emphasis on language capabilities, practical applications, and choosing suitable languages for different software situations.",
    bullets: [
      "Introduction to Java, C#, and Python, examining programming language characteristics, strengths, and differences.",
      "Evaluated which programming language and paradigm best fits different software development requirements and project scenarios.",
      "Studied core software development steps, structured workflows, and foundational problem-solving practices.",
    ],
    technologies: [
      "Java",
      "C#",
      "Python",
      "Programming Fundamentals",
      "Software Development Concepts",
    ],
  },
];

export const RESEARCH_ENTRIES: ResearchItem[] = [
  {
    id: "last-translation-benchmark",
    category: "Published Preprint",
    title: "The Last Translation Benchmark",
    role: "Co-author & Research Contributor",
    roleNote:
      "Affiliation: Mekelle University, Ethiopia · Introduced through the University of Groningen, Netherlands",
    year: "2026",
    institutionOrVenue: "arXiv:2609.04173 (cs.CL) · LTBv1",
    identifier: "arXiv:2609.04173",
    abstract:
      "An international, crowdsourced machine translation benchmark led by researchers at ETH Zurich (Switzerland) and Karlsruhe Institute of Technology (Germany), with core authors also at Johns Hopkins University, MBZUAI, and the University of Amsterdam. Instead of relying on average scores, it collects human-written inputs that current translation systems get wrong, in text, image, audio, and video. Each example comes with a pass/fail verification rule that describes the exact failure, and speakers of the relevant language review every submission before it is accepted. LTBv1 contains 3,456 examples from about 300 contributors, and the paper is currently under review.",
    contribution:
      "I joined the project after researchers in the Computational Linguistics Group at the University of Groningen (Netherlands), whom I had contacted about collaboration, pointed me to it as a way to bring Tigrigna into the benchmark. I contributed Tigrigna examples and handcrafted verification rules for translation into English, covering idiomatic meaning, cultural context, pragmatic nuance, and the morphology of a low-resource Semitic language. I also recruited two native-speaker reviewers to cover Tigrigna review, and I am continuing to contribute examples for the next release (LTBv2).",
    methods: [
      "Machine Translation Evaluation",
      "Failure-Case Verification Rules",
      "Low-Resource NLP",
      "Tigrigna",
      "African Language Technology",
    ],
    links: [
      { label: "Paper (arXiv:2609.04173)", href: "https://arxiv.org/abs/2609.04173" },
      {
        label: "Dataset (Hugging Face)",
        href: "https://huggingface.co/datasets/zouhar/last-translation-benchmark",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/zouharvi/last-translation-benchmark",
      },
    ],
  },
  {
    id: "afrilmp",
    category: "Collaborative Benchmark",
    title: "AfriLMP – African Language Model Benchmark",
    affiliation: "University of Groningen, Netherlands",
    role: "Research Contributor",
    year: "2026",
    institutionOrVenue: "Multi-language Collaborative Research",
    abstract:
      "A collaborative benchmark of linguistic minimal pairs for African languages, developed with the Computational Linguistics Group at the University of Groningen (Netherlands). It tests whether modern language models handle the grammar of Hausa, Tigrigna, and Yoruba, rather than relying on surface patterns. Each language is designed by a native-speaker contributor under the supervision of the Groningen researchers.",
    contribution:
      "Designed the Tigrigna part of the benchmark. I proposed and documented phenomena such as verb agreement, definiteness, and the negation circumfix, built controlled minimal pairs, and prepared an evaluation notebook and results comparing language models. I continue to work with the Groningen group on this project.",
    methods: [
      "Language Model Evaluation",
      "Linguistic Test Development",
      "African NLP",
      "Tigrigna",
    ],
    links: [],
  },
  {
    id: "tigrigna-speech-recognition",
    category: "Undergraduate Thesis",
    title: "Tigrigna Speech Recognition: A Deep Learning Approach to Speech-to-Text",
    role: "Undergraduate Thesis Researcher",
    year: "2025",
    institutionOrVenue: "BSc Thesis · Mekelle University",
    abstract:
      "Senior undergraduate thesis addressing the scarcity of speech technology and annotated acoustic resources for Tigrigna. Explored deep learning and signal processing approaches to convert spoken Tigrigna into text for an underrepresented Ethiopic-script language.",
    contribution:
      "Designed and implemented the end-to-end speech-to-text research project as part of the Bachelor of Science in Computer Science and Engineering curriculum at Mekelle University.",
    methods: [
      "Speech Recognition",
      "Deep Learning",
      "Signal Processing",
      "Python",
      "Low-Resource Speech",
    ],
    links: [],
  },
];

export const RESEARCH_INTERESTS = {
  intro:
    "My academic and professional experiences have led me to explore a broader question: how can emerging technologies be developed and governed in ways that benefit more people, particularly communities that are often underrepresented in technological progress?",
  topics: [
    "Governance of artificial intelligence in developing economies.",
    "Linguistic representation and fairness in AI systems.",
    "Digital inclusion and equitable access to technology.",
    "Technology policy and the development of African digital ecosystems.",
    "The relationship between emerging technologies and social development.",
  ],
  closing:
    "I am interested in developing the interdisciplinary knowledge needed to understand not only how technologies are built, but also how they shape societies, institutions and opportunities. Graduate study in technology and global affairs represents an opportunity to connect my engineering and research background with questions of governance, public policy and inclusive development.",
};

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: "nicom-core",
    title: "NICOM Core – Enterprise Multi-Vendor E-Commerce & POS",
    category: "Enterprise Backend Engineering",
    organization: "Niyat Consultancy PLC",
    architectureNote: "Modular Monolith · Repository-Service Pattern · REST APIs v1–v3",
    description:
      "Enterprise multi-vendor e-commerce backend ecosystem supporting online commerce, vendor operations, point-of-sale workflows, customer wallets, loyalty and referral systems, payment integrations, AI-assisted content generation, and business administration.",
    details:
      "Contributed as a Software Developer within the engineering team across modular PHP 8.2 / Laravel 12 backend services, versioned REST APIs (v1, v2, and v3), authentication and role-based authorization, MySQL and Redis workflows, OpenAI API / GPT-4o integrations, Firebase Cloud Messaging notifications, and Docker/Nginx/GitLab CI/CD delivery.",
    technologies: [
      "PHP 8.2",
      "Laravel 12",
      "MySQL",
      "Laravel Modules",
      "REST APIs (v1–v3)",
      "OpenAI / GPT-4o",
      "Redis",
      "Firebase Cloud Messaging",
      "Docker",
      "Nginx",
      "GitLab CI/CD",
    ],
    links: [],
  },
  {
    id: "nicom-web-platforms",
    title: "NICOM Customer & Vendor Web Platforms",
    category: "Enterprise Frontend & Full-Stack Web",
    organization: "Niyat Consultancy PLC",
    architectureNote: "Nx Monorepo · 9 Shared Libraries · Storefront (~40 routes) & Vendor Portal (~62 routes)",
    description:
      "Production multi-vendor e-commerce web ecosystem pairing a multilingual customer storefront (English, Amharic, Tigrinya, and Afaan Oromo across ~40 routes) with a vendor management portal (English, Amharic, and Tigrinya across ~62 routes) unified by nine shared internal libraries.",
    details:
      "Contributed across the Next.js 16, React 19, and TypeScript monorepo—implementing server-side rendering, reusable UI components, TanStack Query data caching, Zustand state management, Axios API integration, authentication, vendor workflows, next-intl localization, analytics, push notifications, and interactive map interfaces.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Nx Monorepo",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Axios",
      "next-intl",
      "Firebase Cloud Messaging",
      "Docker",
      "GitLab CI/CD",
    ],
    links: [
      {
        label: "Customer Portal",
        href: "https://nicom.dev.niyatconsultancy.com/",
      },
      {
        label: "Vendor Portal",
        href: "https://nicom-vendor.dev.niyatconsultancy.com/dashboard",
      },
    ],
  },
  {
    id: "last-mile-logistics",
    title: "Last-Mile Logistics & Dispatch Platform",
    category: "Enterprise Logistics · Microservices · Backend Engineering",
    organization: "Niyat Consultancy PLC",
    architectureNote:
      "10+ Microservices Ecosystem · Dispatcher Clean Architecture · C# / .NET 9",
    featured: true,
    description:
      "Enterprise intracity logistics and last-mile delivery backend spanning more than 10 independently organized microservices communicating via REST APIs and Apache Kafka event streams. Within the broader platform, my current development and investigation focus covers the Dispatcher service (lastmile.dispatcher) alongside lastmile.fleet and cms-notificationservice.",
    details:
      "Working within the backend engineering team to transition from frontend/full-stack delivery into enterprise .NET distributed systems: configuring containerized PostgreSQL/PostGIS, Redis, and Kafka environments; tracing ASP.NET Core execution across API, Application, Domain, and Infrastructure layers; examining Entity Framework Core persistence and migrations; testing Keycloak/JWT-authenticated routes with OpenAPI and Scalar; and exploring TickerQ background jobs and inter-service HTTP clients.",
    architectureOverview: {
      ecosystemContext:
        "Dispatcher (lastmile.dispatcher) operates as one specialized service inside a wider 10+ microservice intracity logistics ecosystem alongside services such as lastmile.fleet and cms-notificationservice, with each service maintaining clear domain boundaries and separate data persistence.",
      communicationNotes: [
        "Service-to-service synchronous HTTP communication and versioned REST API integration across ecosystem services.",
        "Asynchronous event-driven messaging via Apache Kafka for decoupled logistics workflows and notifications.",
        "Redis caching and Dockerized supporting infrastructure alongside isolated relational/spatial persistence.",
      ],
      layers: [
        {
          name: "API Layer",
          responsibility:
            "ASP.NET Core HTTP endpoints, controllers, Keycloak/JWT authentication checks, request handling, and OpenAPI/Scalar API documentation.",
        },
        {
          name: "Application Layer",
          responsibility:
            "Use-case workflows, request/handler orchestration, validation, and coordination decoupled from HTTP transport and database drivers.",
        },
        {
          name: "Domain Layer",
          responsibility:
            "Core logistics entities, domain rules, and business invariants kept independent of external frameworks and persistence infrastructure.",
        },
        {
          name: "Infrastructure Layer",
          responsibility:
            "Entity Framework Core models and migrations, PostgreSQL/PostGIS persistence, external HTTP service clients, Kafka/Redis integrations, and TickerQ scheduling.",
        },
      ],
      capabilities: [
        "Package & category configuration workflows",
        "Customer addresses & delivery order lifecycle",
        "Pickup, drop-off & dispatch coordination",
        "Fleet operations, trips & delivery tracking",
        "Service zones & pricing configuration",
        "Payment-related & notification / scheduled communication flows",
      ],
      individualContributions: [
        "Set up and ran the local C# / .NET 9, PostgreSQL/PostGIS, Redis, and Apache Kafka development environment.",
        "Investigated existing ASP.NET Core APIs by tracing requests from controllers through Application handlers and Infrastructure persistence.",
        "Examined Entity Framework Core entities, relationships, configurations, and migrations, plus service-to-service HTTP client integrations.",
        "Tested authenticated endpoints using Keycloak, JWT authorization, OpenAPI, and Scalar, and explored TickerQ background scheduling while collaborating with the backend team.",
      ],
    },
    technologies: [
      "C#",
      ".NET 9",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "Clean Architecture",
      "PostgreSQL",
      "PostGIS",
      "Redis",
      "Apache Kafka",
      "Keycloak & JWT",
      "OpenAPI",
      "Scalar",
      "TickerQ",
      "Docker",
      "REST APIs",
    ],
    links: [],
  },
  {
    id: "wagwago-business-group",
    title: "Wagwago Business Group, Bilingual Corporate Platform & CMS",
    category: "Corporate Web & Headless CMS",
    organization: "Niyat Consultancy PLC",
    architectureNote: "Next.js 16 · Payload CMS 3 · PostgreSQL · English and Amharic",
    screenshotPlaceholder: "Screenshot placeholder: Wagwago Business Group (image pending)",
    description:
      "A production corporate website and custom content management system for Wagwago Business Group, a multi-sector group operating across energy, manufacturing, logistics, and technology. The CMS runs inside the same Next.js application as the public site, so pages read content directly on the server without extra API calls.",
    details:
      "Marketing pages are assembled from reusable page-builder blocks (17 collections and 28 globals), so non-technical editors can reorder sections and edit copy and images without a developer.",
    contributions: [
      "Built the bilingual English and Amharic experience with locale-prefixed routes, a saved language preference, and permanent redirects for legacy URLs.",
      "Added lifecycle hooks that use Google Cloud Translation to fill Amharic fields when English content is saved, plus media syncing so images and logos appear in both languages without re-uploading.",
      "Combined cached server data fetching with tag-based on-demand revalidation, so pages load fast and editor changes go live immediately.",
      "Built technical SEO across 124+ localized routes: dynamic sitemap and robots, hreflang alternates, OpenGraph tags, and JSON-LD structured data.",
      "Added a full-text site search API with deep-link scrolling to the matching sentence, and forms that save contact and internship submissions directly into the CMS database.",
      "Containerized with a multi-stage Docker build with a separate database migrator image, deployed through GitLab CI/CD across dev, qa, uat, and prod.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Payload CMS 3",
      "PostgreSQL",
      "Tailwind CSS 4",
      "Google Cloud Translation",
      "Docker",
      "GitLab CI/CD",
      "Vitest",
      "Playwright",
    ],
    links: [
      {
        label: "Wagwago Website",
        href: "https://wagwago-web.niyatconsultancy.com/en",
      },
    ],
  },
  {
    id: "wanza-express",
    title: "Wanza Express, Courier & Freight Logistics Platform",
    category: "Logistics Web & Headless CMS",
    organization: "Niyat Consultancy PLC",
    architectureNote: "Next.js 16 · Payload CMS 3 · Keycloak · PostgreSQL",
    screenshotPlaceholder: "Screenshot placeholder: Wanza Express (image pending)",
    description:
      "A full-stack web platform for Wanza Logistics PLC, supporting domestic delivery across Ethiopia and international air cargo routes such as Ethiopia to Dubai. It is more than a brochure site: it combines a CMS-driven server-rendered website with live shipment tracking and a shipping rate calculator.",
    details:
      "A Next.js backend-for-frontend proxy layer forwards requests to external tracking and master-data microservices. This avoids browser CORS problems, hides the internal service layout, and returns structured error messages to the interface.",
    contributions: [
      "Built a cascading shipping rate calculator for domestic and international routes: country, city, branch, freight mode, package type, unit conversion, and volumetric versus actual weight pricing. Requests are cancelled automatically when a user changes a choice, so fast selections never show stale results.",
      "Built the shipment tracking modal and a two-step pickup request flow that leads into Keycloak sign-in or the customer portal.",
      "Integrated Keycloak OAuth 2.0 / OIDC with PKCE, automatic token refresh, registration, and sign-out.",
      "Set up the CMS for services, branches, articles, inquiries, testimonials, and legal pages, with editable SEO data and generated sitemap and robots files.",
      "Added full-site search across pages, services, articles, and branches, and shared client and server validation for the support and business inquiry forms.",
      "Containerized with a multi-stage Docker build and a separate migrator stage.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Payload CMS 3",
      "PostgreSQL",
      "Keycloak (OIDC)",
      "Tailwind CSS",
      "BFF API Proxy",
      "Docker",
      "Playwright",
    ],
    links: [
      {
        label: "Wanza Express Website",
        href: "https://wanza-express.dev.niyatconsultancy.com/",
      },
    ],
  },
  {
    id: "tigrigna-stt",
    title: "Tigrigna Speech Recognition",
    category: "AI / Machine Learning / Research",
    organization: "Mekelle University",
    architectureNote: "Undergraduate Thesis · Ethiopic Script Speech-to-Text",
    description:
      "Undergraduate research project focused on building speech-to-text capabilities for Tigrigna, addressing limited linguistic data and the absence of mainstream voice technology support.",
    details:
      "Applied Python-based machine learning, deep learning, and audio signal processing pipelines to explore speech recognition for an underrepresented language written in Ge'ez script.",
    technologies: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Speech Recognition",
      "Signal Processing",
    ],
    links: [],
  },
  {
    id: "sheeqle",
    title: "Sheeqle – Freelance Marketplace",
    category: "Frontend / Full-Stack Development Internship",
    organization: "METNEE PLC",
    architectureNote: "Sept 2024 – Feb 2025 (6 months) · Full-Stack Freelance Marketplace",
    description:
      "Six-month internship project at METNEE PLC contributing to a MERN-style freelance marketplace connecting Ethiopian freelancers with hiring companies.",
    details:
      "Built reusable React UI components, responsive layouts, client-side routing, and separate frontend workflows for freelancers and companies while collaborating within a full-stack web application team.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Router",
      "HTML5",
      "CSS3",
    ],
    image: {
      src: "/images/sheeqlee.png",
      alt: "Sheeqle freelance marketplace landing interface showing job categories and project posting call to action",
      width: 1003,
      height: 538,
    },
    links: [
      
    ],
  },
  {
    id: "hrms",
    title: "HRMS – Human Resource Management System",
    category: "Angular Project",
    description:
      "Developed human resource administration and payroll-related interface modules featuring structured dashboards, form workflows, and role-based navigation.",
    details:
      "Built modular Angular views covering employee records, attendance tracking, leave requests, and payroll overview panels designed for administrative clarity.",
    technologies: ["Angular", "TypeScript", "HTML5", "CSS3"],
    image: {
      src: "/images/hrms.jpg",
      alt: "HRMS Angular dashboard interface showing employee counts, attendance summary, pending tasks, and payroll navigation",
      width: 1280,
      height: 549,
    },
    links: [],
  },
  {
    id: "ticktock-tasks",
    title: "TickTock Tasks – Full-Stack Task Application",
    category: "Full-Stack Development",
    description:
      "Built a full-stack task management application supporting user authentication, task creation, status filtering, and CRUD persistence through REST APIs.",
    details:
      "Paired an Angular and TypeScript client interface with a Node.js and Express backend using MongoDB persistence and JWT-based authentication.",
    technologies: ["Angular", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
    image: {
      src: "/images/ticktock.png",
      alt: "TickTock Tasks web application interface displaying active task list, edit and delete controls, and sidebar filters",
      width: 1744,
      height: 822,
    },
    links: [
     
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "Food Delivery Web App",
    stack: "React · JavaScript · CSS",
    description:
      "Frontend web interface exploring responsive restaurant browsing and component-based UI patterns.",
    
  },
  {
    title: "CLI Banking System",
    stack: "C++ · File Handling",
    description:
      "Command-line banking management system implementing account persistence and transaction workflows.",
    
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: "araya-charity-club",
    organization: "Araya Charity Club – Mekelle University",
    role: "Leadership Committee Member",
    location: "Mekelle, Ethiopia",
    description:
      "Helped guide a student-led mutual aid initiative supporting Mekelle University peers affected by displacement and financial hardship following the Tigray conflict. Worked alongside fellow student organizers to mobilize peer solidarity and coordinate assistance across the campus community.",
    focusAreas: ["Student Solidarity", "Collective Leadership", "Peer Support"],
  },
  {
    id: "hiwyet-charity",
    organization: "Hiwyet Charity Association",
    role: "Volunteer",
    period: "2023 – November 2025",
    location: "Ethiopia",
    description:
      "Participated in community support programs serving women affected by gender-based violence and displacement. Contributed through English and mathematics tutoring for children and foundational digital literacy support helping women build practical computer skills.",
    focusAreas: ["Digital Literacy", "Youth Education", "Community Support"],
  },
  {
    id: "tigray-idp-volunteering",
    organization: "Tigray IDP Community Volunteering",
    role: "Volunteer",
    location: "Tigray, Ethiopia",
    description:
      "Supported internally displaced communities through practical food and water distribution assistance alongside educational support sessions helping children continue learning English and mathematics during displacement.",
    focusAreas: ["Humanitarian Relief", "Child Education", "Community Service"],
  },
  {
    id: "groningen-tigrigna-translation-review",
    organization: "University of Groningen",
    role: "Tigrigna Translation Review",
    period: "2026",
    location: "University of Groningen, Netherlands",
    description:
      "Reviewed Tigrigna translations of a survey and parent and student letters for a University of Groningen teacher-education study, so newly arrived students and their families could take part in their own language.",
    focusAreas: ["Language Access", "Tigrigna", "Education Inclusion"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Software Engineering",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "JavaScript (ES6+)",
      "C#",
      ".NET 9",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "Payload CMS",
      "Keycloak (OIDC)",
      "Backend-for-Frontend (BFF) pattern",
      "PHP 8.2",
      "Laravel 12",
      "Angular",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Axios",
      "next-intl",
      "REST APIs",
      "HTML5 & CSS3",
    ],
  },
  {
    category: "AI and Machine Learning",
    items: [
      "Python",
      "Natural Language Processing",
      "Speech Recognition",
      "Machine Learning",
      "Deep Learning",
      "MT Evaluation",
      "OpenAI API / GPT-4o",
    ],
  },
  {
    category: "Data, Caching & Messaging",
    items: [
      "PostgreSQL",
      "PostGIS",
      "Drizzle ORM",
      "MySQL",
      "Redis",
      "Apache Kafka",
      "SQL",
      "MongoDB",
      "Firebase",
      "Firebase Cloud Messaging",
      "Firebase Realtime Database",
    ],
  },
  {
    category: "Architecture & Dev Tools",
    items: [
      "Clean Architecture",
      "Microservices",
      "Nx Monorepo",
      "Laravel Modules",
      "Keycloak & JWT",
      "OpenAPI & Scalar",
      "TickerQ",
      "Docker",
      "Nginx",
      "GitLab CI/CD",
      "Git & GitHub",
      "VS Code",
      "Postman",
      "npm",
      "Chrome DevTools",
    ],
  },
];
