import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export const siteConfig = {
  name: "Syed Ghous Mohiuddin",
  initials: "SGM",
  title: "Frontend Software Engineer",
  location: "Karachi, Pakistan",
  email: "sghous081@gmail.com",
  phone: "+92 333 279 7982",
  url: "https://www.syedghous.com",
  resumeUrl: "/resume/Syed-Ghous-Mohiuddin-Resume.docx",
  resumeLabel: "Download resume",
  availability: "",
  description:
    "Syed Ghous is a Software Engineer specializing in Shopify Plus frontend development, custom product configurators, and React frontend engineering.",
  footer: {
    eyebrow: "Available for thoughtful frontend work",
    ctaTitle: "Have a React or Shopify build that needs sharp execution?",
    credit: "Built with React and care.",
  },
};

export const navigationLinks = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/projects", route: "/projects" },
  { label: "Studies", href: "/case-study", route: "/case-study" },
  { label: "Services", href: "/services", route: "/services" },
];

export const serviceLandingPages = [
  {
    id: "shopify-development",
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts, theme development, Shopify Plus integrations, React-in-theme features, and advanced product experiences.",
    href: "/services/shopify-development",
    proofProjectId: "mirror-configurator",
    proofImageSrc: "/spiegelmax/Spiegelmax-4.webp",
    problem:
      "Theme and Plus work where React features have to ship inside a live storefront.",
    highlights: [
      "Shopify Plus storefronts and theme customization",
      "React features embedded in Shopify themes",
    ],
  },
  {
    id: "shopify-product-configurators",
    title: "Product Configurator Development",
    description:
      "Custom Shopify product configurators with dynamic options, conditional logic, dimensions, pricing interfaces, and React-powered builders.",
    href: "/services/shopify-product-configurators",
    proofProjectId: "mirror-configurator",
    proofImageSrc: "/spiegelmax/Spiegelmax-1.webp",
    problem:
      "Made-to-measure options that need live preview, pricing, and a clean cart handoff.",
    highlights: [
      "Dynamic options with conditional logic and dimensions",
      "Live pricing wired into Shopify cart payloads",
    ],
  },
  {
    id: "react-development",
    title: "React Frontend Development",
    description:
      "React interfaces for SaaS products, dashboards, business applications, and custom web experiences — including API-integrated frontend work.",
    href: "/services/react-development",
    proofProjectId: "curricula",
    proofImageSrc: "/curricula/cover.png",
    problem:
      "Product UIs where state, validation, and preview have to stay trustworthy.",
    highlights: [
      "SaaS, dashboard, and custom React applications",
      "API-integrated forms, validation, and state architecture",
    ],
  },
];

export const caseStudyLandingPages = [
  {
    id: "spiegelmax",
    title: "Spiegelmax Configurator",
    description:
      "How I evolved the Spiegelmax Shopify Plus configurator frontend through four UI stages — ownership, architecture, and growth from about 14 templates to 72 live in production.",
    href: "/case-study/spiegelmax",
    highlights: [
      "Sole frontend ownership",
      "Four major UI stages",
      "~14 → 72 product templates",
      "Shopify Plus + React embedding",
    ],
  },
  {
    id: "curricula",
    title: "Curricula Resume Builder",
    description:
      "How I built a local-first React resume SPA where Europass and Harvard live previews stay aligned with Word (.docx) export — without a backend.",
    href: "/case-study/curricula",
    highlights: [
      "Dual-template domain model",
      "Live preview ↔ DOCX parity",
      "Nested drag-and-drop editing",
      "Client-only persistence",
    ],
  },
];

export const profile = {
  eyebrow: "Frontend Software Engineer",
  intro:
    "I design and ship Shopify Plus storefronts, custom product configurators, and React frontend experiences with careful state, validation, and performance choices.",
  summary:
    "Frontend focused Software Engineer with hands-on experience building production-grade React applications, Shopify Plus integrations, and complex state-driven UIs. Architected and shipped complex systems. Published two open-source npm packages, demonstrating independent ownership of tooling beyond day-to-day feature work.",
  strengths: [
    "Production React architecture",
    "Shopify Plus theme integrations",
    "Complex state-driven UI systems",
  ],
  focus: "React, Shopify Plus, tooling",
  heroTechnologies: ["Shopify Plus", "Product configurators", "React"],
};

export const experience = [
  {
    company: "SolCoders",
    role: "Software Engineer",
    startDate: "Oct 2026",
    endDate: "Present",
    location: "Karachi, Pakistan",
    summary:
      "Focused on building and delivering production-grade frontend applications, Shopify Plus integrations, and scalable user interfaces. Taking ownership of frontend architecture, implementation, and client-facing technical requirements.",
    achievements: [
      "Develop and maintain React and TypeScript applications with a focus on maintainability, performance, and user experience.",
      "Build complex Shopify Plus experiences, including custom product configurators and dynamic storefront functionality.",
      "Integrate backend APIs and manage application state, validation, and data-driven UI behavior.",
      "Develop Shopify themes following Shopify theme development standards and best practices.",
    ],
  },
  {
    company: "SolCoders",
    role: "Associate Software Engineer",
    startDate: "Dec 2024",
    endDate: "Sep 2026",
    location: "Karachi, Pakistan",
    summary:
      "Contributed to production React applications, internal business platforms, and Shopify Plus development projects.",
    achievements: [
      "Independently built the frontend of the Spiegelmax Mirror Configurator, integrating existing backend APIs and delivering complex product configuration workflows.",
      "Expanded the configurator to support 72 production templates and reusable configuration features.",
      "Implemented dynamic product options, dimension-based configuration, conditional validation, and admin-facing functionality.",
      "Developed React-based Shopify integrations and custom storefront functionality.",
      "Built and maintained frontend features for HRM and CRM applications using React and TypeScript.",
      "Developed reusable forms and validation workflows using Zod and React Hook Form.",
      "Implemented state management solutions using Redux Toolkit and Context API.",
      "Collaborated on UI decisions, client requirements, testing, and production releases.",
    ],
  },
  {
    company: "SolCoders",
    role: "Software Engineer Intern",
    startDate: "Aug 2024",
    endDate: "Nov 2024",
    location: "Karachi, Pakistan",
    summary:
      "Developed HRMS functionality, reusable frontend components, API integrations, and role-based access flows.",
    achievements: [
      "Developed key HR Management System functionality using React.js, TypeScript, Zod, ShadCN, and React Hook Form.",
      "Built reusable components and implemented routing and navigation for seamless application flows.",
      "Integrated schema validation with Zod across forms and API interactions.",
      "Designed dynamic forms with React Hook Form to improve usability and efficiency.",
      "Integrated REST APIs on the frontend to support core application functionality.",
      "Implemented role-based permissions and single user-level access control for granular data segregation.",
      "Translated business requirements into scalable technical solutions following Agile practices while optimizing application performance.",
    ],
  },
];

export const education = [
  {
    degree: "BS Computer Science",
    institution: "Iqra University",
    location: "Karachi",
    startDate: "2024",
    endDate: "Present",
    details: [],
  },
  {
    degree: "Pre-Engineering (Intermediate)",
    institution: "Commecs College",
    location: "Karachi",
    startDate: "2020",
    endDate: "2022",
    details: [],
  },
  {
    degree: "Computer Science (Matriculation)",
    institution: "The Metropolitan Academy",
    location: "Karachi",
    startDate: "2018",
    endDate: "2020",
    details: [],
  },
];

export const certifications = [
  "MERN Stack Development Course",
  "Shopify Theme Development Course",
];

export const skillCategories = [
  {
    id: "languages-frameworks",
    title: "Languages & Frameworks",
    icon: "code",
    skills: ["JavaScript", "TypeScript", "React.js (JSX & TSX)", "Node.js"],
  },
  {
    id: "state-management",
    title: "State Management",
    icon: "state",
    skills: ["Redux Toolkit", "Context API"],
  },
  {
    id: "validation-forms",
    title: "Validation & Forms",
    icon: "forms",
    skills: ["Zod", "Multi-step form architecture", "React Hook Form"],
  },
  {
    id: "styling-ui",
    title: "Styling & UI",
    icon: "design",
    skills: ["Tailwind CSS", "Shopify Polaris", "Framer Motion", "ShadCN"],
  },
  {
    id: "shopify",
    title: "Shopify",
    icon: "shopify",
    skills: [
      "Shopify Liquid",
      "Shopify Plus Theme Development",
      "React-in-Shopify Integration",
    ],
  },
  {
    id: "tooling-practices",
    title: "Tooling & Practices",
    icon: "tools",
    skills: [
      "Git",
      "REST API Integration",
      "AST-based tooling",
      "npm package publishing",
      "Agile/Scrum",
      "Jira",
      "Trello",
      "Slack",
    ],
  },
];

export const projects = [
  {
    id: "mirror-configurator",
    title: "Spiegelmax Mirror Configurator (Shopify Plus)",
    association: "SolCoders",
    featured: true,
    projectClass: "flagship",
    category: "E-commerce",
    shortDescription:
      "I built the Shopify Plus product configurator Spiegelmax uses for made-to-measure mirrors and glass — live preview, dynamic pricing, and cart checkout.",
    seoTitle:
      "Spiegelmax Mirror Configurator | Shopify Plus Product Builder | Syed Ghous",
    seoDescription:
      "What I shipped on the Spiegelmax Shopify Plus configurator: 72 live product templates, React storefront embedding, live pricing, and cart payloads for fulfillment.",
    description:
      "I independently built the React frontend of the Spiegelmax product configurator, embedded in the Shopify storefront at spiegelmax.de. Customers configure bathroom mirrors, wall mirrors, folding mirrors, mirror cabinets, glass doors, shower walls, ESG/VSG glass panels, and related products with dimensions, lighting, extras, and finishes. The app loads inside the Shopify theme via a CDN-injected React bundle, fetches product option data from a backend API by product handle, renders the matching configurator template, calculates prices in real time, persists shareable configurations, and adds configured line items to the Shopify cart with full property payloads for fulfillment. This page is the shipped product. The case study is how the UI grew from about 14 templates to 72.",
    role: "Frontend Developer",
    client: "Spiegelmax",
    startDate: "",
    endDate: "",
    status: "Production",
    coverImage: "",
    coverAlt:
      "Spiegelmax Münster mirror configurator with live preview, dimension labels, and configuration sidebar",
    liveUrl: "https://spiegelmax.de/",
    githubUrl:
      "https://github.com/SolCoders/shopify-product-configurator-spiegelmax-react",
    caseStudyPath: "/case-study/spiegelmax",
    relatedLinks: [
      {
        href: "/services/shopify-product-configurators",
        label: "Product configurator development",
      },
      {
        href: "/services/shopify-development",
        label: "Shopify development",
      },
    ],
    relatedPages: [
      { href: "/case-study/spiegelmax", label: "How the configurator evolved" },
    ],
    technologies: [
      "React 18",
      "Vite",
      "JavaScript (JSX)",
      "Tailwind CSS",
      "React Router",
      "TanStack React Query",
      "Axios",
      "i18next / react-i18next",
      "Shopify Ajax Cart API (cart/add.js)",
      "Fabric.js",
      "Lucide React",
      "SweetAlert2",
      "Lottie / DotLottie",
      "PostCSS / Autoprefixer",
      "ESLint",
    ],
    objectives: [
      "Replace static Shopify product pages with interactive made-to-measure configuration flows",
      "Support dozens of distinct glass/mirror product families under one embedded app",
      "Provide accurate, option-driven pricing before add-to-cart",
      "Deliver a responsive desktop and mobile UX aligned with the storefront",
      "Enable configuration save/share and multilingual shopping (DE, EN, FR, NL)",
      "Ship as a theme-injectable asset bundle with predictable CDN hashing for Shopify",
    ],
    responsibilities: [
      "Built and maintained modular configurator UIs for 70+ product templates",
      "Implemented template resolution from Shopify product handles and backend metadata",
      "Developed option pickers, modals, section navigation, and validation for complex extras",
      "Implemented live price aggregation from base product and selectable extras",
      "Integrated Shopify cart/add.js with translated line-item properties for order processing",
      "Built save/load configuration flows with session tokens and conflict handling",
      "Added multi-language support and locale synchronization tooling for DE/EN/FR/NL",
      "Created responsive laptop/mobile layouts and onboarding/tutorial experiences",
      "Maintained Vite build pipeline that syncs hashed JS/CSS URLs into the Shopify theme loader (solcoders.js)",
    ],
    features: [
      "70+ product-specific configurator modules (bathroom/LED/round/oval/folding/TV/wall mirrors, sloping-roof mirrors, cabinets, glass doors, shower walls, ESG/VSG/float/painted glass, kitchen backsplash, Instagram mirror, etc.)",
      "Dynamic template rendering based on product handle and attached Shopify template",
      "Live mirror/glass preview including 150+ light-strip visual variants",
      "Configurable extras: dimensions, LED strips, light color, sensors/switches, heating, Bluetooth, sockets, glass shelves, makeup mirrors, sealing, edges, RAL colors, drill holes, frames, side panels, and more",
      "Real-time total price calculation with per-option surcharges",
      "Add to cart and express checkout to Shopify cart/checkout",
      "Save, restore, and share configurations via tokenized backend APIs",
      "Configuration caching with TanStack Query",
      "Multilingual UI (German, English, French, Dutch)",
      "Mobile and desktop configurator layouts with progress/section navigation",
      "In-app tutorial and guided UI cues",
      "Theme bootstrapper that strips conflicting theme assets and mounts the React app on ?view=configurator",
    ],
    challenges: [
      "Scaling many near-similar product templates without breaking option/price rules unique to each SKU family",
      "Embedding a full SPA inside Shopify without theme CSS/JS conflicts",
      "Mapping rich configuration state into Shopify line-item properties that remain readable and fulfillable",
      "Keeping pricing, validation, and preview in sync as users change interdependent options",
      "Supporting save/share restore flows across sessions, resets, and multi-template products",
      "Maintaining consistent translations across a large German-first locale surface",
      "Deploying hashed Vite assets reliably into Shopify theme CDN paths",
    ],
    solutions: [
      "Used a template registry + HOC (`TemplateRendering`) to resolve and mount the correct module from backend/template keys",
      "Isolated the React app via `solcoders.js`, which clears conflicting theme styles/scripts and injects versioned CDN bundles",
      "Centralized cart property mapping in `CartContext`, with i18n-aware labels for checkout/order attributes",
      "Managed configuration state through React context plus per-template data hooks that recompute prices from extras",
      "Implemented token-based save/get APIs with reset/update modes and conflict UI",
      "Standardized i18n with DE as source of truth and agent-assisted EN/FR/NL sync plus literal checks",
      "Custom Vite plugin/scripts to keep JS/CSS hashes aligned and auto-update Shopify asset URLs after build",
    ],
    outcomes: [
      "Enabled Spiegelmax customers to configure complex made-to-measure glass and mirror products directly on Shopify",
      "Unified many product lines into one maintainable React configurator platform",
      "Improved purchase readiness with live pricing, visual preview, and express checkout",
      "Reduced configuration loss via shareable saved configurations",
      "Expanded store reach with DE/EN/FR/NL localization",
      "Established a repeatable Shopify deployment pipeline for hashed React assets",
    ],
    images: [
      {
        src: "/spiegelmax/Spiegelmax-1.webp",
        alt: "Spiegelmax Münster configurator showing a 400 by 400 mm LED mirror preview with category sidebar and total price",
      },
      {
        src: "/spiegelmax/Spiegelmax-2.webp",
        alt: "Spiegelmax light and control panel with LED color options and a 1000 by 800 mm mirror preview",
      },
      {
        src: "/spiegelmax/Spiegelmax-3.webp",
        alt: "Spiegelmax Münster preview with warm LED lighting, clock, sockets, makeup mirror, and 1192 by 800 mm dimensions",
      },
      {
        src: "/spiegelmax/Spiegelmax-4.webp",
        alt: "Mobile Spiegelmax Münster configurator preview with dimension labels and a configure button",
      },
      {
        src: "/spiegelmax/Spiegelmax-5.webp",
        alt: "Mobile Spiegelmax configuration summary listing dimensions, lighting, extras, and review configuration CTA",
      },
      {
        src: "/spiegelmax/Spiegelmax-7.webp",
        alt: "Mobile Spiegelmax Jack cabinet configurator with side-door angle sliders and live preview",
      },
      {
        src: "/spiegelmax/Spiegelmax-6.webp",
        alt: "Spiegelmax Jack cabinet extras panel for digital clock placement on a three-door mirror cabinet",
      },
    ],
    videos: [
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=Spiegelmax-vid-1_cyfkyg",
      },
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=Spiegelmax-vid-2_bmulpr",
      },
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=Spiegelmax-vid-3_lji8vk",
      },
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=Spiegelmax-vid-4_o26ddd",
      },
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=Spiegelmax-vid-5_cezokd",
      },
    ],
  },
  {
    id: "curricula",
    title: "Curricula — Europass & Harvard Resume Builder",
    association: "Personal",
    featured: true,
    projectClass: "study",
    category: "Productivity",
    shortDescription:
      "I built Curricula as a Vite + React SPA for drafting resumes in Europass or Harvard style — live preview, drag-and-drop sections, localStorage drafts, and Word (.docx) export.",
    seoTitle: "Curricula Resume Builder (React, Redux, DOCX) | Syed Ghous",
    seoDescription:
      "I built Curricula, a React SPA for Europass and Harvard resumes with live preview, drag-and-drop sections, local persistence, and Word (.docx) export.",
    description:
      "Curricula is a browser-based CV/resume editor for Europass-style and Harvard-style documents. I built the full client-side product: template onboarding, Redux document state with localStorage persistence, section/entry editors with @dnd-kit reordering, print-safe live preview layouts, lightweight **bold** markup, and Word (.docx) download via the docx library. There is no backend — the app runs as a static Vite SPA. Europass support means layout conventions inspired by common EU CV structure, not an official EU-certified generator. The case study covers preview ↔ DOCX parity and the Word-only export decision.",
    role: "Sole frontend engineer / Author",
    client: "",
    startDate: "2026-09",
    endDate: "",
    status: "Production",
    coverImage: "/curricula/cover.png",
    coverAlt:
      "Curricula Harvard resume builder with editor sidebar and live A4 preview",
    liveUrl: "https://curricula-khaki.vercel.app/",
    githubUrl: "",
    caseStudyPath: "/case-study/curricula",
    relatedLinks: [
      {
        href: "/services/react-development",
        label: "React frontend development",
      },
    ],
    relatedPages: [
      { href: "/case-study/curricula", label: "How Curricula was engineered" },
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS 4",
      "Redux Toolkit",
      "React Redux",
      "@dnd-kit",
      "docx",
      "file-saver",
    ],
    objectives: [
      "Support Europass-style and Harvard-style resume conventions in one SPA",
      "Provide structured editing of personal info, sections, and entries",
      "Keep live preview synchronized with editor state",
      "Export a Word document aligned with the selected template",
      "Persist drafts in the browser without a backend",
    ],
    responsibilities: [
      "Owned Vite/React/TypeScript/Tailwind application scaffold",
      "Modeled resume domain and Redux Toolkit slice APIs",
      "Implemented localStorage preload and subscribe persistence",
      "Built onboarding, editor, preview, and export UI",
      "Implemented DOCX generation for Europass and Harvard layouts",
      "Integrated nested drag-and-drop section/entry reordering",
    ],
    features: [
      "Europass and Harvard template selection",
      "Live A4-style preview (desktop split / mobile modal)",
      "Dynamic sections and subsection entries",
      "Drag-and-drop reorder via @dnd-kit",
      "Optional Europass photo and nationality fields",
      "**bold** markup with Ctrl/Cmd+B",
      "Word (.docx) download",
      "localStorage draft persistence",
      "Print stylesheet for preview document",
    ],
    challenges: [
      "Keeping React preview and programmatic DOCX layouts aligned across two templates",
      "Embedding optional photos from data URLs into Word output",
      "Nested sortable DnD without breaking form interactions",
      "Client-only persistence including quota/private-mode failures",
      "Narrowing export scope after removing PDF/jsPDF",
    ],
    solutions: [
      "Single ResumeState Redux model with template-specific defaults and presenters",
      "Shared bold/bullet parsers for preview and DOCX TextRuns",
      "docx tables/paragraphs with shared SIZE constants per template",
      "store.subscribe persistence to curricula-resume-v1 with defensive merges",
      "Word-only ExportBar after deleting buildPdf.ts",
    ],
    outcomes: [
      "Client-side SPA with 2 templates and DOCX export live on Vercel",
      "PDF export removed in favor of Word-only path",
      "0 automated tests in repo — no performance or conversion metrics claimed",
    ],
    images: [
      {
        src: "/curricula/curricula-1-onboarding.png",
        alt: "Curricula onboarding with Europass and Harvard template cards",
      },
      {
        src: "/curricula/curricula-2-harvard-builder.png",
        alt: "Curricula Harvard builder with live resume preview",
      },
      {
        src: "/curricula/curricula-3-europass-builder.png",
        alt: "Curricula Europass builder with live CV preview and photo slot",
      },
    ],
    videos: [],
  },
  {
    id: "brief-forge",
    title: "Brief Forge",
    association: "Personal",
    featured: false,
    projectClass: "personal",
    category: "Developer Tooling",
    shortDescription:
      "I built Brief Forge as a React + Vite tool that turns five client intake answers into a structured developer brief via Google Gemini, then exports a PDF with jsPDF — entirely client-side.",
    seoTitle: "Brief Forge — React + Gemini Project Brief Generator | Syed Ghous",
    seoDescription:
      "I built Brief Forge, a React + Vite SPA that collects five client answers, generates a structured developer brief with Google Gemini, and exports a PDF with jsPDF.",
    description:
      "Brief Forge is a single-page React app for turning short client discovery answers into a developer-ready project brief. Users complete a five-step intake (business, audience, features, budget, timeline). I call Google Gemini (gemini-flash-latest) from the browser with a fixed six-section prompt, normalize the model output for preview, and generate a multi-page letter PDF with jsPDF. There is no application backend; setup uses VITE_GEMINI_API_KEY. That key is a Vite client env var — fine for a personal demo architecture, not a multi-user secret model.",
    role: "Sole frontend engineer / Author",
    client: "",
    startDate: "2026-09",
    endDate: "",
    status: "Production",
    coverImage: "/brief-forge/cover.png",
    coverAlt:
      "Brief Forge wizard asking what the business does and what the project is for",
    liveUrl: "https://brief-forge-five.vercel.app/",
    githubUrl: "",
    relatedLinks: [
      {
        href: "/services/react-development",
        label: "React frontend development",
      },
    ],
    technologies: [
      "React 19",
      "Vite 8",
      "Tailwind CSS 4",
      "Google Gemini API (gemini-flash-latest)",
      "jsPDF",
      "Google Fonts (Syne, Literata, IBM Plex Mono)",
    ],
    objectives: [
      "Turn five short client answers into a structured developer project brief",
      "Guide intake with a sequential step UI",
      "Export the brief as a downloadable PDF",
      "Run without a first-party application backend",
      "Normalize messy LLM Markdown into readable HTML and PDF sections",
    ],
    responsibilities: [
      "Implemented the React SPA wizard, phase machine, and error/retry UX",
      "Defined the five-question intake schema and client-side validation gates",
      "Integrated Gemini generateContent with a six-section plain-text prompt",
      "Built briefFormat parsing/stripping shared by preview and PDF",
      "Implemented jsPDF multi-page export with dynamic import",
      "Designed the dark/brass visual system and motion (with reduced-motion support)",
    ],
    features: [
      "Five-step intake with progress bar",
      "Textarea + choice question types",
      "Gemini brief generation",
      "Loading and error phases with retry/edit",
      "Structured on-screen brief preview",
      "Download as project-brief.pdf",
      "Start over reset flow",
    ],
    challenges: [
      "LLM output often includes Markdown despite plain-text instructions",
      "Preview and PDF must share one structure",
      "No backend for secrets or persistence",
      "Long briefs need PDF page breaks",
      "jsPDF should not weigh down initial load",
    ],
    solutions: [
      "Prompt contract for six fixed section headings in gemini.js",
      "stripMarkdown + parseSections + bodyBlocks in briefFormat.js",
      "Shared parsers used by BriefOutput and pdf.js",
      "Env key guard and mapped API/empty-response errors in UI",
      "ensureSpace pagination and dynamic import('jspdf')",
    ],
    outcomes: [
      "Shipped a Vite React SPA live on Vercel (brief-forge-five.vercel.app)",
      "Fixed 5-question intake and 6-section brief contract",
      "Client-side Gemini + jsPDF architecture — no analytics claims from this repo",
    ],
    images: [
      {
        src: "/brief-forge/brief-forge-1-wizard.png",
        alt: "Brief Forge step 1 wizard asking about the business and project",
      },
      {
        src: "/brief-forge/brief-forge-2-features.png",
        alt: "Brief Forge step asking for must-have features",
      },
      {
        src: "/brief-forge/brief-forge-3-budget.png",
        alt: "Brief Forge budget range selection step",
      },
      {
        src: "/brief-forge/brief-forge-4-loading.png",
        alt: "Brief Forge loading state while Gemini forges the brief",
      },
    ],
    videos: [],
  },
  {
    id: "page-pulse",
    title: "Page Pulse",
    association: "Personal",
    featured: false,
    projectClass: "personal",
    category: "Developer Tooling",
    shortDescription:
      "I built Page Pulse, a React and Vite SPA that checks a URL with Google PageSpeed Insights (mobile) and shows the performance score, core lab metrics, and ranked fixes.",
    seoTitle: "Page Pulse — React PageSpeed Insights Checker | Syed Ghous",
    seoDescription:
      "I built Page Pulse, a React and Vite SPA that analyzes a URL with Google PageSpeed Insights (mobile), then shows the performance score, FCP/LCP/TBT/CLS/SI, and ranked fix opportunities.",
    description:
      "Page Pulse is a personal website speed checker powered by the Google PageSpeed Insights API. I implemented the full frontend: URL normalization and validation, a mobile performance API call, score and lab-metric rendering (FCP, LCP, TBT, CLS, SI), and a ranked what-to-fix-first list derived from Lighthouse opportunity and diagnostic audits. The app is a static Vite + React 19 + Tailwind CSS v4 SPA that calls PSI directly from the browser, with optional VITE_PAGESPEED_API_KEY support documented for personal quota. This is developer tooling — not a client SaaS dashboard.",
    role: "Sole frontend engineer / Author",
    client: "",
    startDate: "2026-09",
    endDate: "2026-09",
    status: "Production",
    coverImage: "/page-pulse/cover.png",
    coverAlt:
      "Page Pulse mobile score 100 with lab metrics for example.com",
    liveUrl: "https://page-pulse-six-eta.vercel.app/",
    githubUrl: "",
    relatedLinks: [
      {
        href: "/services/react-development",
        label: "React frontend development",
      },
    ],
    technologies: [
      "React 19",
      "Vite 6",
      "Tailwind CSS v4",
      "PageSpeed Insights API v5",
      "Google Fonts (Unbounded, Manrope, IBM Plex Mono)",
    ],
    objectives: [
      "Check a website's mobile performance score from a simple URL form",
      "Surface core lab metrics that drive the Lighthouse performance score",
      "Rank actionable opportunities by estimated impact",
      "Handle PSI quota limits with clear guidance toward a personal API key",
    ],
    responsibilities: [
      "Built the React SPA UI and interaction states",
      "Implemented PSI client, URL normalization, metric parsing, and issue ranking",
      "Configured Vite, Tailwind v4 theme tokens, and project README/API key docs",
    ],
    features: [
      "Mobile PageSpeed Insights analysis from a pasted URL",
      "Performance score with Slow/Okay/Fast tone mapping",
      "Lab metrics strip: FCP, LCP, TBT, CLS, Speed Index",
      "Top 5 ranked opportunities / insights",
      "Quota-aware error messaging and optional API key via .env",
      "Loading pulse animation and reduced-motion support",
    ],
    challenges: [
      "Compress noisy Lighthouse audit payloads into a scannable UI",
      "Browser-side PSI quota limits without a backend proxy",
      "Normalize and validate bare user-entered domains",
      "Rank fixes by estimated savings rather than raw audit noise",
    ],
    solutions: [
      "Dedicated pagespeed.js module for normalizeUrl, analyzeUrl, parseMetrics, topIssues",
      "Request only strategy=mobile and category=performance",
      "Opportunity-first ranking with savingsMs/bytes, capped at five items",
      "formatApiError branching for missing vs present API keys on 429/quota",
    ],
    outcomes: [
      "Shipped a complete personal PSI checker SPA live on Vercel",
      "Displays 5 lab metrics and up to 5 ranked issues per successful run",
      "No conversion/revenue claims — no analytics data in the tool repo",
    ],
    images: [
      {
        src: "/page-pulse/page-pulse-1-idle.png",
        alt: "Page Pulse idle screen with URL field and Check pulse button",
      },
      {
        src: "/page-pulse/page-pulse-2-loading.png",
        alt: "Page Pulse analyzing state checking mobile load time",
      },
      {
        src: "/page-pulse/page-pulse-3-result.png",
        alt: "Page Pulse result showing mobile score 100 and lab metrics",
      },
      {
        src: "/page-pulse/page-pulse-4-issues.png",
        alt: "Page Pulse ranked what to fix first opportunity list",
      },
    ],
    videos: [],
  },
  {
    id: "import-pilot",
    title: "import-pilot",
    association: "Personal",
    featured: false,
    projectClass: "personal",
    category: "Developer Tooling",
    shortDescription:
      "I published an AST-based, Git-aware npm CLI that bulk-adds, merges, and deduplicates imports across JavaScript and TypeScript codebases.",
    seoTitle:
      "import-pilot | AST Import CLI for JavaScript & TypeScript | Syed Ghous",
    seoDescription:
      "I designed and published import-pilot, an AST-based npm CLI that safely bulk-adds and merges JavaScript and TypeScript imports with dry-run and Git-aware targeting.",
    description:
      "I designed, built, and published import-pilot — an AST-based, Git-aware developer tool for JavaScript and TypeScript. It bulk-adds imports across many files, merges named imports, avoids duplicates, defaults to dry-run, and can limit updates to changed Git files. This is independent tooling, not a client SaaS product.",
    role: "Author",
    client: "",
    startDate: "",
    endDate: "",
    status: "Published npm package",
    coverImage: "",
    coverAlt: "npm package page for import-pilot showing install command and README",
    liveUrl: "https://www.npmjs.com/package/import-pilot",
    githubUrl: "",
    relatedLinks: [
      {
        href: "/services/react-development",
        label: "React frontend development",
      },
    ],
    technologies: [
      "JavaScript",
      "TypeScript",
      "Babel AST",
      "Git",
      "Node.js",
      "npm",
      "CLI",
      "550+ installs",
    ],
    objectives: [
      "Create a practical CLI for adding the same import across many JS/TS/JSX/TSX files.",
      "Use AST-based analysis instead of brittle regex or search-and-replace.",
      "Make bulk edits safer with dry-run defaults, duplicate detection, and Git-aware targeting.",
    ],
    responsibilities: [
      "Designed, built, and published the import-pilot npm package.",
      "Implemented Babel AST parsing and import merge/dedupe logic for default, named, namespace, type, and side-effect imports.",
      "Added Git-aware --changed mode, plan-file batch apply, and dry-run reporting.",
    ],
    features: [
      "AST-based bulk import insertion and named-import merging",
      "Duplicate detection across existing import declarations",
      "Git-aware workflow (--changed)",
      "Dry-run by default; --write to apply",
      "Plan-file mode for multi-import, multi-file batches",
      "JavaScript, TypeScript, JSX, and TSX support",
      "Published open-source npm package",
    ],
    challenges: [
      "Blind text insertion creates duplicate or conflicting imports across large file sets.",
      "Different import kinds (default, named, type, side-effect) need different merge rules.",
      "Bulk edits are risky without preview and scoped targeting.",
    ],
    solutions: [
      "Parse files with Babel and update ImportDeclaration nodes instead of string patching.",
      "Merge compatible named imports from the same source; report conflicts instead of guessing.",
      "Default to dry-run reports, support --changed for Git diffs, and apply multi-task plans via JSON.",
    ],
    outcomes: [
      "Published as an open-source npm package (import-pilot).",
      "Enables safe, repeatable bulk import updates without manual edits or fragile regex scripts.",
      "Demonstrates independent ownership of developer tooling beyond day-to-day feature work.",
    ],
    images: [
      {
        src: "/import-pilot/import-pilot-1.webp",
        alt: "npm listing for import-pilot with description, CLI example, and weekly download chart",
      },
      {
        src: "/import-pilot/import-pilot-2.webp",
        alt: "import-pilot Quick Start docs showing dry-run and write commands for adding imports",
      },
    ],
    videos: [
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=import-pilot_duzllg",
      },
    ],
  },
  {
    id: "mini-rte",
    title: "mini-rte",
    association: "Personal",
    featured: false,
    projectClass: "personal",
    category: "React Package",
    shortDescription:
      "I published a minimal, zero-runtime-dependency React rich text editor for bold, italic, underline, links, and lists — outputting constrained HTML or small-scope markdown.",
    seoTitle:
      "mini-rte | Minimal React Rich Text Editor | Syed Ghous",
    seoDescription:
      "I built and published mini-rte, a small React rich text editor with no runtime dependencies, constrained HTML or markdown output, and a controlled component API.",
    description:
      "I built mini-rte as a lightweight React rich text editor on contentEditable, Selection, and Range APIs. It covers the small formatting set most apps actually need, ships with no runtime dependencies, and exposes a controlled component that serializes to sanitized HTML or limited markdown. Styling is Tailwind-based with no bundled CSS, so consumers stay in control of look and feel. This is an open-source package, not a client editor product.",
    role: "Author",
    client: "",
    startDate: "",
    endDate: "",
    status: "Published npm package",
    coverImage: "",
    coverAlt: "npm package page for mini-rte describing the React rich text editor",
    liveUrl: "https://www.npmjs.com/package/mini-rte",
    githubUrl: "https://github.com/ghous-12/mini-rte",
    relatedLinks: [
      {
        href: "/services/react-development",
        label: "React frontend development",
      },
    ],
    technologies: [
      "React 18/19",
      "TypeScript",
      "contentEditable / DOM Selection & Range APIs",
      "Tailwind CSS (utility classes, no shipped CSS)",
      "Vite",
      "tsup",
      "Vitest",
      "Testing Library",
      "400+ installs",
    ],
    objectives: [
      "Ship a tiny RTE that covers everyday formatting without dragging in a heavy editor framework",
      "Keep zero runtime dependencies beyond React peer deps",
      "Support controlled value flow with markdown or HTML as the public format",
      "Keep output safe and constrained (sanitized tags/URLs)",
      "Make styling easy to override via Tailwind class props",
    ],
    responsibilities: [
      "Design and implement the MiniRTE controlled component and toolbar UX",
      "Build custom formatting commands on top of Selection/Range instead of document.execCommand",
      "Implement bidirectional markdown ↔ HTML serialization for the supported subset",
      "Sanitize HTML output to an allowlist of tags and safe link URLs",
      "Preserve cursor/selection across external value updates when possible",
      "Package as a dual ESM/CJS library with TypeScript types",
      "Add unit/integration tests and a Vite demo for markdown vs HTML side-by-side",
    ],
    features: [
      "Bold, italic, underline, links, ordered lists, unordered lists",
      "Controlled `value` / `onChange` API",
      '`format="markdown" | "html"` output modes',
      "Sanitized HTML allowlist: strong, em, u, a, ul, ol, li, br, p",
      "Underline preserved as `<u>` inside markdown (no native MD syntax)",
      "Placeholder, autoFocus, and className / toolbarClassName / editorClassName overrides",
      "Active toolbar state reflecting current selection",
      "Zero runtime dependencies",
    ],
    challenges: [
      "contentEditable behavior is inconsistent across browsers and hard to keep deterministic",
      "Preserving caret position when syncing external controlled values into the DOM",
      "Implementing list toggle/unwrap and inline format wrap/unwrap without execCommand",
      "Round-tripping a small markdown subset (including underline-as-HTML) without data loss",
      "Sanitizing pasted/input HTML while keeping editing feel natural",
      "Shipping Tailwind-class UI from a package that consumers must include in purge/content config",
    ],
    solutions: [
      "Custom `useEditor` hook owning Selection/Range logic for format, lists, and breaks",
      "Normalize to a small internal node AST for serialize/deserialize and HTML sanitization",
      "Allowlisted tags + href sanitization on HTML normalize/render",
      "Controlled sync that updates internal HTML only when the external value actually diverges, with caret restoration",
      "Document Tailwind `content` scanning of the published `dist` so utilities are not purged",
      "tsup dual build (ESM/CJS) with generated `.d.ts` for clean library consumption",
    ],
    outcomes: [
      "Published npm package (`mini-rte`) usable with a few lines of React code",
      "Clear markdown and HTML contracts with constrained, safer output",
      "Test coverage for serialization and editor interactions",
      "Lightweight alternative to TipTap/Slate/Quill for apps that only need basic formatting",
    ],
    images: [
      {
        src: "/mini-rte/mini-rte-4.webp",
        alt: "npm listing for mini-rte with install instructions and basic React usage example",
      },
      {
        src: "/mini-rte/mini-rte-3.webp",
        alt: "mini-rte component props table covering value, onChange, format, and className options",
      },
      {
        src: "/mini-rte/mini-rte-2.webp",
        alt: "mini-rte documentation for markdown and HTML output formats and Tailwind content config",
      },
      {
        src: "/mini-rte/mini-rte-1.webp",
        alt: "mini-rte docs showing the controlled component API and development commands",
      },
    ],
    videos: [
      {
        src: "https://player.cloudinary.com/embed/?cloud_name=twpyvygz&public_id=mini-rte_dwsovx",
      },
    ],
  },
  // {
  //   id: "render-verse",
  //   title: "Render Verse",
  //   association: "Personal",
  //   featured: true,
  //   category: "Architecture & Real Estate",
  //   shortDescription:
  //     "A premium portfolio website showcasing architectural visualizations through immersive galleries, animations, and category-driven browsing.",
  //   description:
  //     "Designed and developed a luxury-inspired portfolio website for an architectural visualization studio. The platform showcases over 500 architectural renders across multiple categories with immersive animations, custom parallax effects, and a refined browsing experience that emphasizes the studio's premium brand identity.",
  //   role: "Frontend Developer",
  //   client: "Render Verse",
  //   startDate: "",
  //   endDate: "",
  //   status: "Production",
  //   coverImage: "",
  //   coverAlt: "Render Verse portfolio homepage",
  //   liveUrl: "https://therenderverse.com",
  //   githubUrl: "",
  //   technologies: [
  //     "React",
  //     "ReactBits",
  //     "JavaScript",
  //     "CSS3",
  //     "HTML5",
  //     "Formspree",
  //     "Animate on Scroll (AOS)",
  //   ],
  //   objectives: [
  //     "Create a luxury-focused digital portfolio that reflects the client's premium brand.",
  //     "Present over 500 architectural renders in a visually engaging and intuitive gallery.",
  //     "Deliver smooth animations and interactions to elevate the browsing experience.",
  //   ],
  //   responsibilities: [
  //     "Designed and developed the complete frontend application in React.",
  //     "Built a categorized gallery system for browsing architectural renders.",
  //     "Implemented custom parallax effects and scroll-triggered animations.",
  //     "Developed responsive layouts optimized for desktop, tablet, and mobile devices.",
  //     "Integrated a contact form using Formspree for lead generation.",
  //   ],
  //   features: [
  //     "500+ architectural render showcase",
  //     "Category-based gallery navigation",
  //     "Interior, Exterior, Commercial, 3D Floor Plan, Virtual Tour, and Walk Through Animation categories",
  //     "Luxury-inspired UI and visual design",
  //     "Custom parallax scrolling effects",
  //     "Animate-on-scroll transitions",
  //     "Fully responsive design",
  //     "Integrated contact form",
  //   ],
  //   challenges: [
  //     "Designing a portfolio experience that felt premium while remaining intuitive to navigate.",
  //     "Presenting a large collection of architectural renders without overwhelming users.",
  //     "Creating smooth, visually engaging interactions that complemented the brand identity.",
  //   ],
  //   solutions: [
  //     "Developed a clean category-based gallery that allows users to quickly browse different visualization types.",
  //     "Implemented custom parallax effects and scroll-triggered animations to create a modern, immersive experience.",
  //     "Focused on a minimal, luxury-inspired interface that highlights the client's work rather than distracting from it.",
  //   ],
  //   outcomes: [
  //     "Delivered a production-ready portfolio website aligned with the client's premium branding.",
  //     "Successfully showcased more than 500 architectural visualization projects within an organized browsing experience.",
  //     "Created a distinctive online presence that effectively highlights the studio's capabilities and services.",
  //   ],
  //   images: [],
  //   videos: [
  //     {
  //       src: "https://res.cloudinary.com/twpyvygz/video/upload/v1785344754/Home_page_Render_verse_kgdwk9.mp4",
  //     },
  //     {
  //       src: "https://res.cloudinary.com/twpyvygz/video/upload/v1785344753/Portforlio_page_Render_verse_nuhqyp.mp4",
  //     },
  //   ],
  // },
];

export const services = [
  {
    title: "React Frontend Development",
    description:
      "Production React interfaces with clean component architecture, routing, state management, and accessible interaction patterns.",
    deliverables: [
      "Reusable component systems",
      "Application routing and navigation",
      "State architecture with Redux Toolkit or Context API",
      "REST API integration",
    ],
    technologies: ["React", "Redux Toolkit", "Context API", "REST APIs"],
  },
  {
    title: "Shopify Plus Integrations",
    description:
      "Custom Shopify theme work, Liquid customization, and React applications mounted into Shopify Plus product experiences.",
    deliverables: [
      "Shopify Liquid customization",
      "React-in-Shopify product flows",
      "Shopify Polaris interfaces",
      "Cart editing and storefront interaction flows",
    ],
    technologies: ["Shopify Plus", "Shopify Liquid", "React", "Polaris"],
  },
  {
    title: "Custom Product Configurators",
    description:
      "State-driven configurators with live previews, pricing logic, add-on systems, validation, and customer configuration storage.",
    deliverables: [
      "Live shape and option previews",
      "Real-time pricing interfaces",
      "Nested add-on option systems",
      "Saved configuration admin views",
    ],
    technologies: ["React", "Zod", "Redux Toolkit", "Shopify"],
  },
  {
    title: "Form & Validation Architecture",
    description:
      "Multi-step form flows with schema validation, guarded progression, role-aware behavior, and clear user feedback.",
    deliverables: [
      "Progressive validation logic",
      "Schema-backed form flows",
      "Role-based permissions interfaces",
      "Accessible validation messages",
    ],
    technologies: ["Zod", "React Hook Form", "React", "TypeScript"],
  },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/syed-ghous-dev/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/ghous-12/",
    icon: FaGithub,
  },
];

export const contactDetails = {
  email: "sghous081@gmail.com",
  phone: "+92 333 279 7982",
  location: "Karachi, Pakistan",
  cta: "Book a project",
};

export const contactServiceCategories = [
  {
    category: "Shopify Development",
    options: [
      "Shopify Plus Development",
      "Theme Development & Customization",
      "React-in-Shopify Integration",
      "Shopify API Integrations",
      "Custom Sections & Product Pages",
    ],
  },
  {
    category: "Product Configurators",
    options: [
      "Custom Product Configurator Development",
      "Shopify Product Configurators",
      "Custom Product Builders",
      "Dynamic Product Options and Pricing",
      "Complex Product Configuration Interfaces",
    ],
  },
  {
    category: "React and Frontend Development",
    options: [
      "React Frontend Development",
      "Frontend Bug Fixes and Improvements",
      "Responsive Design and Mobile Optimization",
      "Figma to React Development",
      "Custom Website Development",
      "Landing Page Development",
      "Existing Website Improvements",
      "React Integration and Feature Development",
    ],
  },
  {
    category: "Business Applications and Dashboards",
    options: [
      "Admin Dashboards",
      "SaaS Dashboards",
      "CRM Development (Frontend)",
      "HRM Development (Frontend)",
      "Internal Business Tools",
      "Data Tables and Management Interfaces",
      "Analytics Dashboards",
      "API Integrations and Data-Driven Interfaces",
    ],
  },
  {
    category: "Forms and Application Architecture",
    options: [
      "Complex Form Development",
      "Form and Validation Architecture",
      "Multi-Step Forms",
      "Dynamic Forms",
      "React Hook Form and Zod Integration",
    ],
  },
  {
    category: "Other Projects",
    options: [
      "Custom Frontend Development",
      "Ongoing Frontend Support",
      "Website Maintenance",
      "Long-Term Development Partnerships",
      "Other Custom Development Work",
    ],
  },
];

export const formConfig = {
  endpoint: "https://formspree.io/f/mlgylkvq",
  serviceCategories: contactServiceCategories,
  budgetRanges: [
    "Not sure yet",
    "Under $500",
    "$500 - $1,000",
    "$1,000 - $2,000",
    "$2,000+",
  ],
};

export const seo = {
  home: {
    title: "Syed Ghous | Software Engineer | Shopify Plus & Configurators",
    description: siteConfig.description,
    path: "/",
  },
  projects: {
    title: "Projects | Shopify Configurator, React Tools & Personal SPAs | Syed Ghous",
    description:
      "Work I shipped: the Spiegelmax Shopify Plus configurator, Curricula, Brief Forge, Page Pulse, and open-source packages import-pilot and mini-rte.",
    path: "/projects",
  },
  caseStudies: {
    title: "Case Studies | Spiegelmax & Curricula | Syed Ghous",
    description:
      "Engineering case studies: the Spiegelmax Shopify Plus configurator and Curricula, a Word-first React resume SPA — ownership, architecture, and how each system evolved.",
    path: "/case-study",
  },
  spiegelmaxCaseStudy: {
    title: "Spiegelmax Case Study | From 14 to 72 Templates | Syed Ghous",
    description:
      "How I evolved the Spiegelmax Shopify Plus configurator frontend through four UI stages — ownership, architecture, and growth from about 14 templates to 72 live in production.",
    path: "/case-study/spiegelmax",
  },
  curriculaCaseStudy: {
    title: "Curricula Case Study | Word-First Resume SPA | Syed Ghous",
    description:
      "How I built Curricula — a local-first React resume builder with Europass and Harvard live preview parity and Word (.docx) export.",
    path: "/case-study/curricula",
  },
  services: {
    title: "Services | React, Shopify & Product Configurators | Syed Ghous",
    description:
      "Explore my React frontend, Shopify development, and product configurator services — custom web applications, storefronts, and complex interfaces.",
    path: "/services",
  },
  shopifyDevelopment: {
    title: "Shopify Developer | Shopify Plus & Custom Shopify Development | Syed Ghous",
    description: "Need a Shopify developer for custom storefronts, Shopify Plus integrations, theme development, and advanced product experiences? Explore my Shopify development services.",
    path: "/services/shopify-development",
  },
  productConfigurators: {
    title: "Shopify Product Configurator Development | Syed Ghous",
    description: "I build custom Shopify product configurators with dynamic options, conditional logic, product customization, pricing, and React-powered interfaces for complex e-commerce products.",
    path: "/services/shopify-product-configurators",
  },
  reactDevelopment: {
    title: "React Frontend Developer | Custom React Development | Syed Ghous",
    description: "Looking for a React frontend developer? I build responsive React applications, SaaS interfaces, business dashboards, and API-integrated web experiences.",
    path: "/services/react-development",
  },
  notFound: {
    title: `Page not found | Syed Ghous`,
    description: "The requested portfolio page could not be found.",
    path: null,
  },
};

export const shopifyDevelopmentPage = {
  hero: {
    eyebrow: "Shopify Development",
    title:
      "Shopify Developer for Custom Storefronts and Shopify Plus Solutions",
    description:
      "I build custom Shopify experiences, develop and customize themes, integrate advanced functionality, and create frontend solutions for e-commerce businesses that need more than standard Shopify features.",
    primaryCta: {
      label: "Discuss Your Shopify Project",
      href: "#contact",
    },
    secondaryCta: {
      label: "View Spiegelmax project",
      to: "/projects/mirror-configurator",
    },
  },
  servicesIntro: {
    eyebrow: "Services",
    title: "Shopify development services I offer",
    intro:
      "Shopify Plus storefronts, theme customization, React-in-theme features, and API-backed product flows. Spiegelmax is the verified client Shopify engagement.",
  },
  services: [
    {
      title: "Shopify Plus storefronts",
      description:
        "Advanced storefront experiences and custom frontend functionality for Shopify Plus merchants.",
    },
    {
      title: "Theme development & customization",
      description:
        "Custom Liquid themes, section systems, and targeted upgrades to existing storefronts.",
    },
    {
      title: "React in Shopify themes",
      description:
        "Embedded React interfaces for product flows that Liquid alone cannot express cleanly.",
    },
    {
      title: "Shopify API integrations",
      description:
        "Storefront features connected to Shopify APIs and existing backend services.",
    },
  ],
  beyondThemes: {
    eyebrow: "Custom experiences",
    title: "Beyond standard Shopify themes",
    intro:
      "When theme settings are not enough, I combine Liquid, React, and API integration for richer storefront interaction — and hand configurator-depth work to the dedicated configurator service.",
    points: [
      {
        title: "Advanced product interfaces",
        description:
          "Interactive product UIs beyond basic variant selectors and static option lists.",
      },
      {
        title: "Conditional storefront behavior",
        description:
          "Interfaces that show, hide, or recalculate based on what the customer selects.",
      },
      {
        title: "API-driven storefront features",
        description:
          "Frontend integrations that load product data and sync with existing services.",
      },
    ],
  },
  featuredProject: {
    eyebrow: "Shopify Plus proof",
    title: "Spiegelmax on Shopify Plus",
    summary:
      "Shopify-side proof: I embedded a production React configurator into the Spiegelmax Shopify Plus theme, wired cart payloads, and shipped storefront behavior that standard variants could not cover — with the backend APIs already in place.",
    facts: [
      { label: "Client", value: "Spiegelmax" },
      { label: "Platform", value: "Shopify Plus" },
      { label: "Embed", value: "React in theme via CDN" },
      { label: "Cart", value: "Configured line-item properties" },
      { label: "Scale", value: "~72 live product templates" },
    ],
    highlights: [
      "Theme-embedded React storefront experience",
      "Shopify cart integration with fulfillment properties",
      "API-backed product option data by handle",
      "Production Plus merchant deployment",
    ],
    projectId: "mirror-configurator",
    ctaLabel: "View the Spiegelmax project",
    caseStudyLabel: "Read the case study",
    midCtaLabel: "Discuss a Shopify project",
    midCtaHref: "#contact",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies I use for Shopify work",
    intro:
      "Core tools for Shopify themes, React storefront features, and Plus integrations.",
    items: [
      "Shopify Plus",
      "Shopify Liquid",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shopify APIs",
      "Redux Toolkit",
      "Zod",
    ],
  },
  projectTypes: {
    eyebrow: "Engagements",
    title: "Shopify projects I can help with",
    intro:
      "If your project fits one of these directions — or sits between them — we can talk through scope.",
    items: [
      "Shopify Plus frontend development",
      "Theme development or customization",
      "React-powered Shopify features",
      "Shopify API storefront integrations",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A straightforward development process",
    intro:
      "A practical baseline I adjust to the theme, APIs, and scope of the work.",
    steps: [
      {
        title: "Scope the storefront problem",
        description:
          "Clarify merchant goals, theme constraints, and what success looks like.",
      },
      {
        title: "Build and integrate",
        description:
          "Implement Liquid, React, and API-connected storefront features against the live stack.",
      },
      {
        title: "Ship and refine",
        description:
          "Validate key flows across breakpoints, hand off, and iterate when useful.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Questions before you book",
    items: [
      {
        question: "Do you only do themes, or also Shopify Plus React work?",
        answer:
          "Both. Theme development and customization are core, and I also embed React interfaces into Plus storefronts when Liquid alone is not enough — as on Spiegelmax.",
      },
      {
        question: "Will you build the backend too?",
        answer:
          "No. I focus on the storefront and frontend integration layer. I connect to existing APIs; I do not deliver backend systems as a standalone service.",
      },
      {
        question: "What if I need a full product configurator?",
        answer:
          "That is a dedicated engagement. Use the product configurator service page for made-to-measure builders; this page covers storefront, theme, and React-in-theme work around commerce.",
      },
      {
        question: "Can agencies hire you for a defined Shopify slice?",
        answer:
          "Yes. I work as an independent engineer on theme work, Plus integrations, React features, or targeted storefront improvements.",
      },
    ],
  },
  contactCategory: "Shopify Development",
  finalCta: {
    eyebrow: "Next step",
    title: "Have a Shopify Project in Mind?",
    text: "Whether you need a custom Shopify storefront, theme work, Shopify Plus integration, or a React-in-theme feature, tell me what you want to build — the form stays on this page.",
    ctaLabel: "Discuss Your Shopify Project",
    href: "#contact",
  },
};

export const productConfiguratorPage = {
  hero: {
    eyebrow: "Product Configurator Development",
    title: "Custom Shopify Product Configurator Development",
    description:
      "I build custom Shopify product configurators for businesses selling products that need more than standard variants — dynamic options, custom dimensions, conditional logic, live pricing, and React interfaces embedded in the storefront.",
    primaryCta: {
      label: "Discuss Your Project",
      href: "#contact",
    },
    secondaryCta: {
      label: "View Spiegelmax project",
      to: "/projects/mirror-configurator",
    },
  },
  whyStandard: {
    eyebrow: "The gap",
    title: "Why standard Shopify product pages aren't enough",
    intro:
      "When a product needs deep customization, ordinary variants break down — and a dedicated configuration interface becomes the clearer path.",
    points: [
      {
        title: "Dimensions and measurements",
        description:
          "Made-to-measure products need input flows and constraints that static option lists cannot express.",
      },
      {
        title: "Dependent selections",
        description:
          "Some options only make sense after earlier choices — the UI must respond as customers configure.",
      },
      {
        title: "Live pricing and validation",
        description:
          "Prices and rules change with the configuration; fixed variant prices hide that complexity.",
      },
      {
        title: "Fulfillment-ready line items",
        description:
          "Configured products need structured cart properties, not only a selected variant ID.",
      },
    ],
  },
  servicesIntro: {
    eyebrow: "Services",
    title: "What I build into a configurator",
    intro:
      "Four capabilities that define a production Shopify product builder — not a catalog of every adjacent SEO phrase.",
  },
  services: [
    {
      title: "Guided product builders",
      description:
        "Configuration experiences shaped around how the product is sold and fulfilled.",
    },
    {
      title: "Conditional options & validation",
      description:
        "Rules that show, hide, or constrain choices and catch invalid combinations early.",
    },
    {
      title: "Dimensions & live pricing UI",
      description:
        "Measurement flows and option-driven pricing surfaces backed by existing product data.",
    },
    {
      title: "Shopify storefront embedding",
      description:
        "React configurators mounted in the theme and wired to cart and checkout.",
    },
  ],
  featuredProject: {
    eyebrow: "Configurator proof",
    title: "Spiegelmax Mirror Configurator",
    summary:
      "I independently built the complete React frontend for Spiegelmax’s made-to-measure mirror and glass configurator on Shopify Plus — interdependent options, dimensions, live pricing, and ~72 production templates — without forcing a rigid variant matrix.",
    challenge:
      "Standard product pages could not express custom dimensions, conditional extras, live pricing, and configuration persistence across dozens of product families.",
    facts: [
      { label: "Client", value: "Spiegelmax" },
      { label: "Platform", value: "Shopify Plus" },
      { label: "Scope", value: "Complete configurator frontend" },
      { label: "Scale", value: "~72 production templates" },
    ],
    highlights: [
      "Custom dimensions and conditional product options",
      "Dynamic product information and pricing",
      "Saved configurations and admin-facing flows",
      "Structured Shopify cart payloads for fulfillment",
    ],
    projectId: "mirror-configurator",
    ctaLabel: "View the complete project",
    caseStudyLabel: "Read the case study",
    midCtaLabel: "Discuss a configurator",
    midCtaHref: "#contact",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies and implementation",
    intro:
      "Tools I use when building Shopify product configurators and embedding them into storefronts.",
    items: [
      "React",
      "Shopify Plus",
      "Shopify Liquid",
      "Tailwind CSS",
      "REST APIs",
      "Shopify Ajax Cart API",
    ],
  },
  projectTypes: {
    eyebrow: "Fit",
    title: "Configurator projects I can help with",
    intro:
      "Evidenced fit from shipped work and adjacent made-to-measure commerce — not speculative verticals.",
    items: [
      "Made-to-measure mirrors and glass",
      "Dimension-based Shopify products",
      "Products with dependent options",
      "Custom pricing configuration interfaces",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A practical development process",
    intro:
      "A baseline I adapt to the product rules, theme, and APIs already in place.",
    steps: [
      {
        title: "Map the product rules",
        description:
          "Clarify what customers configure, what must be validated, and what fulfillment needs.",
      },
      {
        title: "Build the configurator UI",
        description:
          "Implement options, dimensions, validation, pricing display, and Shopify embedding.",
      },
      {
        title: "Integrate, test, ship",
        description:
          "Connect existing APIs and cart flows, verify edge cases, and refine after release.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Questions before you book",
    items: [
      {
        question: "Do I need a configurator, or will theme variants do?",
        answer:
          "If options are few and independent, variants may be enough. When dimensions, dependent extras, or live pricing appear, a dedicated configurator is usually clearer — that is the gap Spiegelmax hit.",
      },
      {
        question: "Will you build the pricing or options API?",
        answer:
          "I build the frontend and integrate existing APIs. I do not deliver backend services as a standalone offering.",
      },
      {
        question: "Can this live inside my current Shopify theme?",
        answer:
          "Yes. I embed React configurators into existing Shopify or Shopify Plus themes and connect them to cart flows — the approach used on Spiegelmax.",
      },
      {
        question: "How do we start?",
        answer:
          "Share the product type, the options customers need, and any existing Shopify or API constraints. Use the form on this page and we can scope from there.",
      },
    ],
  },
  contactCategory: "Product Configurators",
  finalCta: {
    eyebrow: "Next step",
    title: "Have a Product That Needs More Than Standard Variants?",
    text: "If your catalog needs dynamic options, conditional logic, custom dimensions, or a React-powered configuration interface, tell me what you want to build — without leaving this page.",
    ctaLabel: "Discuss Your Project",
    href: "#contact",
  },
};

export const reactDevelopmentPage = {
  hero: {
    eyebrow: "React Frontend Development",
    title: "React frontends for SaaS, dashboards, and custom apps",
    description:
      "I build responsive React interfaces for SaaS platforms, business applications, dashboards, and custom web experiences — maintainable, API-integrated, and shaped around real user workflows.",
    primaryCta: {
      label: "Discuss Your Project",
      href: "#contact",
    },
    secondaryCta: {
      label: "Browse React projects",
      to: "/projects",
    },
  },
  servicesIntro: {
    eyebrow: "What I can build",
    title: "React frontend work I take on",
    intro:
      "Four flagship frontend engagements — not a laundry list of every React keyword.",
  },
  services: [
    {
      title: "SaaS & product UI",
      description:
        "Authenticated layouts, nested navigation, and feature surfaces wired to existing APIs.",
    },
    {
      title: "Dashboards & admin tools",
      description:
        "Tables, filters, forms, and status-driven views for day-to-day operations.",
    },
    {
      title: "Complex forms & validation",
      description:
        "Multi-step and schema-backed flows with React Hook Form, Zod, and clear states.",
    },
    {
      title: "API-integrated React apps",
      description:
        "Loading, mapping, and error handling against existing REST services — frontend only.",
    },
  ],
  beyondBasics: {
    eyebrow: "Engineering",
    title: "Beyond basic React interfaces",
    intro:
      "Shipping a React UI means planning structure, data flow, and failure states — not only happy-path screens.",
    points: [
      {
        title: "Component architecture",
        description:
          "Reusable pieces with clear boundaries so screens stay readable as features grow.",
      },
      {
        title: "State where it earns its keep",
        description:
          "Context API or Redux Toolkit when shared or complex state is actually required.",
      },
      {
        title: "Full request lifecycle UI",
        description:
          "Loading, empty, error, and success states instead of only the successful render.",
      },
      {
        title: "Accessible interaction",
        description:
          "Focus, labels, and keyboard-usable controls as part of the interface.",
      },
    ],
  },
  applicationTypes: {
    eyebrow: "Interfaces",
    title: "Applications and interfaces I work on",
    intro:
      "Frontend implementation against existing APIs — I do not independently deliver full backend platforms.",
    items: [
      "SaaS application interfaces",
      "Business dashboards and admin panels",
      "Internal business tools",
      "Custom customer-facing web apps",
    ],
  },
  featuredProjects: {
    eyebrow: "React proof",
    title: "Projects that show how I build in React",
    intro:
      "Curricula leads this page as the clearest pure React product. Supporting tools are also React SPAs documented in the portfolio.",
    primaryId: "curricula",
    supportingIds: ["brief-forge", "page-pulse"],
    primarySummary:
      "Curricula is a local-first React resume SPA I built end-to-end — dual Europass/Harvard templates, live preview, nested editing, and Word export without a backend.",
    primaryNote:
      "Shopify Plus React work lives on the Shopify and configurator pages. This page leads with Curricula.",
    caseStudyTo: "/case-study/curricula",
    caseStudyLabel: "Read the Curricula case study",
    midCtaLabel: "Discuss a React project",
    midCtaHref: "#contact",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies I use in React work",
    intro:
      "Tools I use depending on the project — not every application uses every item.",
    items: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Context API",
      "React Hook Form",
      "Zod",
      "REST APIs",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A practical frontend development process",
    intro:
      "A working baseline that shifts when joining an existing codebase versus starting fresh.",
    steps: [
      {
        title: "Scope screens and APIs",
        description:
          "Clarify users, flows, constraints, and what existing APIs already provide.",
      },
      {
        title: "Build the React interface",
        description:
          "Implement architecture, screens, state, and API-integrated interaction.",
      },
      {
        title: "Harden and hand off",
        description:
          "Cover edge cases, responsive behavior, and refine before release.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Questions before you book",
    items: [
      {
        question: "Do you build the whole SaaS stack?",
        answer:
          "I build the React frontend — product UI, dashboards, and API-integrated workflows. I do not independently deliver databases, hosting, or backend infrastructure.",
      },
      {
        question: "Can you join an existing React codebase?",
        answer:
          "Yes. I fix bugs, improve layout and responsiveness, and extend frontend features in codebases that already exist.",
      },
      {
        question: "Figma to React — how faithful?",
        answer:
          "I implement design intent as responsive React: layout, spacing, and interaction — not a decorative recreation.",
      },
      {
        question: "Where is the Shopify React work?",
        answer:
          "On the Shopify development and product configurator pages. This page focuses on SaaS, dashboards, and standalone React apps like Curricula.",
      },
    ],
  },
  contactCategory: "React and Frontend Development",
  finalCta: {
    eyebrow: "Next step",
    title: "Have a React Project in Mind?",
    text: "If you need a React frontend for a SaaS product, dashboard, business application, or custom web experience, use the form on this page.",
    ctaLabel: "Let's Discuss Your Project",
    href: "#contact",
  },
};
