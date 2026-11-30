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

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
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
  role: string;
  year: string;
  institutionOrVenue: string;
  identifier?: string;
  abstract: string;
  contribution: string;
  methods: string[];
  links: { label: string; href: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  organization?: string;
  architectureNote?: string;
  description: string;
  details: string;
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
  email: "teferiesrael21@gmail.com",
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
    "I build web applications and contribute to research exploring how technology can address real-world challenges, particularly the underrepresentation of African languages in AI systems.",
    "My interests extend beyond software development to questions of digital inclusion, responsible AI, and how emerging technologies can support more inclusive development across Africa.",
  ],
  ctas: [
    { label: "Explore My Work", href: "#projects", primary: true },
    { label: "View Research", href: "#research", primary: false },
    { label: "Download CV", href: SITE_METADATA.cvPath, download: true, primary: false },
    { label: "Get in Touch", href: "#contact", primary: false },
  ],
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I’m Esrael Teferi, a software engineer from Ethiopia with a Bachelor of Science in Computer Science and Engineering from Mekelle University, which I completed on June 18, 2025, with a CGPA of 3.7/4.0.",
  "I currently work as a Software Developer at Niyat Consultancy PLC, where I contribute to developing and maintaining web applications. My experience includes frontend engineering, API integration, application logic, and full-stack development.",
  "Beyond professional software development, I’m interested in artificial intelligence and its potential to address challenges that are often overlooked by mainstream technological development. My academic research focused on building a speech recognition system for Tigrigna, contributing to language technology for an underrepresented language.",
  "I’ve also contributed to collaborative research evaluating machine translation systems for African languages, including work on the AfriLMP benchmark and the Last Translation Benchmark.",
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
    organization: "Niyat Consultancy PLC",
    role: "Software Developer (Full-Stack)",
    period: "September 2025 – Present",
    durationNote: "Approx. 8 months on enterprise e-commerce & web platforms",
    location: "Addis Ababa, Ethiopia",
    projectLabel: "Platforms: NICOM Core, NICOM Web Ecosystem, Wagwago & Wanza Express",
    description:
      "Approximately eight months of hands-on full-stack software development contributing to production enterprise multi-vendor e-commerce, point-of-sale, logistics, and corporate web platforms. Work collaboratively within an Agile team across backend Laravel services, versioned REST APIs, Next.js monorepo applications, multilingual interfaces, CMS workflows, and containerized deployments.",
    bullets: [
      "Develop and maintain modern web application interfaces using Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query, and Zustand within an Nx monorepo.",
      "Contribute full-stack features and backend application logic on Laravel 12 / PHP 8.2 modular services, REST APIs (v1–v3), MySQL persistence, Redis caching, and Firebase Cloud Messaging.",
      "Integrate multilingual localization workflows (next-intl supporting English, Amharic, Tigrinya, and Afaan Oromo), CMS content management, payment/wallet integrations, and AI-assisted content features.",
      "Collaborate with engineering teams across GitLab CI/CD and Docker-based environments to test, debug, and improve platform reliability and code quality.",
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
      "Nx Monorepo",
      "MySQL",
      "Redis",
      "REST APIs (v1–v3)",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "next-intl",
      "OpenAI API",
      "Firebase Cloud Messaging",
      "Docker",
      "Nginx",
      "GitLab CI/CD",
    ],
  },
  {
    id: "metnee-plc",
    organization: "METNEE PLC",
    role: "Frontend Developer Intern",
    period: "November 2024 – February 2025",
    location: "Mekelle, Ethiopia",
    projectLabel: "Project: Sheeqle Freelance Marketplace",
    description:
      "Developed frontend components for a multi-role freelance marketplace connecting Ethiopian freelancers and companies, focusing on responsive layouts, client-side routing, reusable components, and application usability.",
    bullets: [
      "Built reusable React UI components and multi-role flows for freelancers and hiring companies.",
      "Implemented client-side routing and responsive layouts across desktop and mobile viewports.",
      "Translated UI/UX specifications into structured, maintainable CSS Modules and frontend code.",
    ],
    technologies: ["React", "JavaScript", "React Router", "HTML5", "CSS3"],
  },
];

export const RESEARCH_ENTRIES: ResearchItem[] = [
  {
    id: "last-translation-benchmark",
    category: "Published Preprint",
    title: "The Last Translation Benchmark",
    role: "Co-author & Research Contributor",
    year: "2026",
    institutionOrVenue: "arXiv:2609.04173 (cs.CL) · LTBv1",
    identifier: "arXiv:2609.04173",
    abstract:
      "A collaborative, live machine translation evaluation benchmark (LTBv1) comprising human-authored, peer-reviewed examples designed to expose genuine failure modes in state-of-the-art translation models. Rather than relying solely on opaque global scores, each example pairs source text with handcrafted verification rules for actionable, reproducible evaluation.",
    contribution:
      "Authored Tigrigna evaluation examples and handcrafted failure-case verification suites targeting idiomatic meaning, cultural context, pragmatic nuance, and morphological gaps when translating into English.",
    methods: [
      "Machine Translation Evaluation",
      "Failure-Case Verification Rules",
      "Low-Resource NLP",
      "Tigrigna",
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
    role: "Research Contributor",
    year: "2025",
    institutionOrVenue: "Multi-language Collaborative Research",
    abstract:
      "Collaborative evaluation research examining whether modern AI language models demonstrate genuine understanding of African languages rather than surface-level pattern matching. The collaborative effort brought together contributors working across languages including Hausa, Yoruba, and Tigrigna.",
    contribution:
      "Represented Tigrigna in the benchmark collaboration, focusing specifically on Tigrigna-related linguistic evaluation resources and test development.",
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
    links: [],
  },
  {
    id: "wagwago-wanza",
    title: "Wagwago Business Group & Wanza Express Platforms",
    category: "Professional Web Development",
    organization: "Niyat Consultancy PLC",
    architectureNote: "Corporate Multi-Sector Platform & Logistics Web Application",
    description:
      "Developed and maintained public web platforms for Wagwago Business Group (operating across energy, manufacturing, logistics, and technology with English/Amharic localization) and Wanza Express (Ethiopian courier, intracity delivery, freight forwarding, and Ethiopia–Dubai air logistics).",
    details:
      "Built responsive React and Next.js interfaces, multilingual content routing, structured service workflows, and maintainable UI components aligned with brand and operational requirements.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST APIs",
    ],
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
    category: "Frontend Development Internship",
    organization: "METNEE PLC",
    description:
      "Developed the frontend application for a multi-role freelance marketplace connecting Ethiopian professionals with hiring companies.",
    details:
      "Implemented separate freelancer and company workflows, client-side routing with React Router, state management, responsive CSS Module layouts, and interactive job discovery interfaces.",
    technologies: [
      "React",
      "JavaScript",
      "React Router",
      "Redux Toolkit",
      "CSS Modules",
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
      {
        label: "View Repository",
        href: "https://github.com/ESRAELTEFERI/sheqlee-main",
      },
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
      {
        label: "Live Demo",
        href: "https://ticktock-pasca-388020.netlify.app",
      },
      {
        label: "View Repository",
        href: "https://github.com/ESRAELTEFERI/TickTock-Tasks",
      },
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "Food Delivery Web App",
    stack: "React · JavaScript · CSS",
    description:
      "Frontend web interface exploring responsive restaurant browsing and component-based UI patterns.",
    href: "https://github.com/ESRAELTEFERI/FoodDelivery",
  },
  {
    title: "CLI Banking System",
    stack: "C++ · File Handling",
    description:
      "Command-line banking management system implementing account persistence and transaction workflows.",
    href: "https://github.com/ESRAELTEFERI/BankingSystem",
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
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Software Engineering",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "JavaScript (ES6+)",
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
      "REST APIs (v1–v3)",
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
    category: "Data, Caching & Cloud",
    items: [
      "MySQL",
      "Redis",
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
      "Nx Monorepo",
      "Laravel Modules",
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
