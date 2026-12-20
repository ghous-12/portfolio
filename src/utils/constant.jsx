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
    "I am a Software Engineer specializing in Shopify Plus development, React, TypeScript, custom e-commerce solutions, and scalable web applications.",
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
  { label: "Case Studies", href: "/case-study", route: "/case-study" },
  { label: "Services", href: "/services", route: "/services" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const serviceLandingPages = [
  {
    id: "shopify-development",
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts, theme development, Shopify Plus integrations, React-in-theme features, and advanced product experiences.",
    href: "/services/shopify-development",
    highlights: [
      "Shopify Plus development",
      "Theme development and customization",
      "React integration in Shopify themes",
      "Shopify API integrations",
    ],
  },
  {
    id: "shopify-product-configurators",
    title: "Product Configurator Development",
    description:
      "Custom Shopify product configurators with dynamic options, conditional logic, dimensions, pricing interfaces, and React-powered builders.",
    href: "/services/shopify-product-configurators",
    highlights: [
      "Custom product builders",
      "Dynamic options and conditional logic",
      "Dimension-based configuration",
      "Shopify storefront integration",
    ],
  },
  {
    id: "react-development",
    title: "React Frontend Development",
    description:
      "React interfaces for SaaS products, dashboards, business applications, and custom web experiences — including API-integrated frontend work.",
    href: "/services/react-development",
    highlights: [
      "SaaS and dashboard frontends",
      "Custom React applications",
      "REST API integration",
      "Forms, validation, and state architecture",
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
    "I design and ship production-grade React experiences, Shopify Plus integrations, and complex UI systems with thoughtful state, validation, and performance choices.",
  summary:
    "Frontend focused Software Engineer with hands-on experience building production-grade React applications, Shopify Plus integrations, and complex state-driven UIs. Architected and shipped complex systems. Published two open-source npm packages, demonstrating independent ownership of tooling beyond day-to-day feature work.",
  strengths: [
    "Production React architecture",
    "Shopify Plus theme integrations",
    "Complex state-driven UI systems",
    "Schema-led validation and form flows",
    "Open-source npm tooling",
  ],
  focus: "React, Shopify Plus, tooling",
  heroTechnologies: ["React", "Shopify Plus", "Zod", "Redux Toolkit", "npm"],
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
      "Built and maintained frontend features for HRM and CRM applications using React and TypeScript.",
      "Developed reusable forms and validation workflows using Zod and React Hook Form.",
      "Implemented state management solutions using Redux Toolkit and Context API.",
      "Developed React-based Shopify integrations and custom storefront functionality.",
      "Independently built the frontend of the Spiegelmax Mirror Configurator, integrating existing backend APIs and delivering complex product configuration workflows.",
      "Expanded the configurator to support 72 production templates and reusable configuration features.",
      "Implemented dynamic product options, dimension-based configuration, conditional validation, and admin-facing functionality.",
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
    featured: true,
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
  cta: "Let's talk",
};

export const contactServiceCategories = [
  {
    category: "Shopify Development",
    options: [
      "Shopify Store Development",
      "Shopify Theme Development",
      "Public Shopify Theme Development",
      "Shopify Theme Customization",
      "Shopify Plus Development",
      "Shopify Plus Integrations",
      "React Integration in Shopify Themes",
      "Custom Shopify Sections and Features",
      "Shopify Product Page Customization",
      "Shopify API Integrations",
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
    title: "Syed Ghous | Software Engineer | React & Shopify Plus",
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
      to: "/?category=Shopify Development#contact",
    },
    secondaryCta: {
      label: "View Shopify Projects",
      to: "/projects/mirror-configurator",
    },
  },
  servicesIntro: {
    eyebrow: "Services",
    title: "Shopify development services I offer",
    intro:
      "Focused Shopify frontend work for merchants, agencies, and teams that need custom storefront functionality beyond standard theme settings.",
  },
  services: [
    {
      title: "Shopify Store Development",
      description:
        "Building and customizing Shopify storefront experiences based on business requirements.",
    },
    {
      title: "Shopify Theme Development",
      description:
        "Developing custom Shopify themes and implementing storefront functionality using Shopify Liquid and modern frontend technologies.",
    },
    {
      title: "Public Shopify Theme Development",
      description:
        "Developing reusable Shopify themes intended for public distribution, following Shopify theme development standards.",
    },
    {
      title: "Shopify Theme Customization",
      description:
        "Customizing existing Shopify themes, layouts, sections, templates, and storefront functionality.",
    },
    {
      title: "Shopify Plus Development",
      description:
        "Building advanced storefront experiences and custom frontend functionality for Shopify Plus merchants.",
    },
    {
      title: "Shopify Plus Integrations",
      description:
        "Integrating custom frontend experiences and existing backend services with Shopify Plus storefronts.",
    },
    {
      title: "React Integration in Shopify Themes",
      description:
        "Integrating React-powered interfaces and interactive features into Shopify storefronts and existing themes.",
    },
    {
      title: "Custom Shopify Sections and Features",
      description:
        "Building reusable sections, custom components, interactive features, and tailored storefront functionality.",
    },
    {
      title: "Shopify Product Page Customization",
      description:
        "Creating advanced product pages with custom options, dynamic interfaces, and tailored shopping experiences.",
    },
    {
      title: "Shopify API Integrations",
      description:
        "Connecting Shopify storefront functionality with existing backend APIs and external services.",
    },
  ],
  beyondThemes: {
    eyebrow: "Custom experiences",
    title: "Beyond standard Shopify themes",
    intro:
      "Not every e-commerce requirement can be handled through standard Shopify theme settings or default product options. When the storefront needs richer interaction, I combine Shopify Liquid, JavaScript, React, and API integration to build more flexible experiences.",
    points: [
      {
        title: "Advanced product interfaces",
        description:
          "Interactive product UIs that go beyond basic variant selectors and static option lists.",
      },
      {
        title: "Custom product options",
        description:
          "Option flows shaped around real product rules, add-ons, and configuration constraints.",
      },
      {
        title: "Conditional UI behavior",
        description:
          "Interfaces that show, hide, or recalculate based on what the customer selects.",
      },
      {
        title: "Dynamic product information",
        description:
          "Pricing, availability, and detail surfaces driven by configuration state and API data.",
      },
      {
        title: "Custom frontend integrations",
        description:
          "Storefront features that connect Shopify themes to existing services and workflows.",
      },
      {
        title: "React-powered Shopify experiences",
        description:
          "Embedded React interfaces for complex storefront flows that Liquid alone cannot cover cleanly.",
      },
      {
        title: "API-driven storefront functionality",
        description:
          "Frontend integrations that load product data, persist configurations, and sync with backend APIs.",
      },
    ],
  },
  featuredProject: {
    eyebrow: "Featured project",
    title: "Spiegelmax Mirror Configurator",
    summary:
      "I independently developed the entire frontend of the Spiegelmax Mirror Configurator and integrated existing backend APIs into a Shopify Plus storefront. The backend was already in place — my work focused on the React experience, configuration logic, and Shopify cart integration.",
    facts: [
      { label: "Client", value: "Spiegelmax" },
      { label: "Platform", value: "Shopify Plus" },
      { label: "Frontend", value: "React and Tailwind CSS" },
      { label: "State", value: "Context API and Redux Toolkit" },
      { label: "Validation", value: "Zod" },
      { label: "Integration", value: "Existing backend APIs" },
      { label: "Scale", value: "~72 production product templates" },
    ],
    highlights: [
      "Custom mirror configuration interfaces",
      "Dynamic product options and pricing data",
      "Custom dimensions and conditional configuration behavior",
      "Admin functionality and saved configurations",
    ],
    projectId: "mirror-configurator",
    ctaLabel: "View the complete project",
    caseStudyLabel: "Read the case study",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies I use for Shopify work",
    intro:
      "Tools and platforms I use when building Shopify themes, React storefront features, and Shopify Plus integrations.",
    items: [
      "Shopify Plus",
      "Shopify Liquid",
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Shopify APIs",
      "REST APIs",
      "Redux Toolkit",
      "Context API",
      "Zod",
    ],
  },
  projectTypes: {
    eyebrow: "Engagements",
    title: "Types of Shopify projects I can help with",
    intro:
      "If your project fits one of these directions — or sits somewhere between them — we can talk through scope and approach.",
    items: [
      "New Shopify storefront development",
      "Shopify theme development",
      "Existing theme customization",
      "Shopify Plus frontend development",
      "Custom product pages",
      "Advanced product configurators",
      "React-powered Shopify features",
      "Shopify API integrations",
      "Custom storefront functionality",
      "Ongoing Shopify frontend improvements",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A straightforward development process",
    intro:
      "Every project is different, so this is a practical baseline rather than a fixed waterfall. I adjust the sequence to match the scope and constraints of the work.",
    steps: [
      {
        title: "Project requirements and scope",
        description:
          "Clarify goals, storefront constraints, and what success looks like for the merchant or team.",
      },
      {
        title: "Technical assessment and planning",
        description:
          "Review the theme, existing APIs, and frontend approach before implementation begins.",
      },
      {
        title: "Frontend implementation",
        description:
          "Build the theme work, React interfaces, sections, or product experiences required for the project.",
      },
      {
        title: "API and Shopify integration",
        description:
          "Connect storefront functionality to Shopify APIs and any existing backend services involved.",
      },
      {
        title: "Testing and responsive refinement",
        description:
          "Validate flows across key breakpoints and refine interaction details before handoff.",
      },
      {
        title: "Delivery and ongoing improvements",
        description:
          "Ship the work and, when useful, continue with focused frontend improvements over time.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "Do you work with Shopify Plus?",
        answer:
          "Yes. I specialize in Shopify Plus frontend development, including custom storefront experiences, React integrations, and advanced product interfaces for Plus merchants.",
      },
      {
        question: "Can you customize an existing Shopify theme?",
        answer:
          "Yes. I customize existing Shopify themes — including layouts, sections, templates, product pages, and storefront functionality — while working within the theme's structure and merchant requirements.",
      },
      {
        question: "Can you build custom Shopify themes?",
        answer:
          "Yes. I develop custom Shopify themes with Shopify Liquid and modern frontend practices, including themes intended for public distribution when that is part of the brief.",
      },
      {
        question: "Can you integrate React into an existing Shopify theme?",
        answer:
          "Yes. I integrate React-powered interfaces into Shopify themes when the experience needs richer interaction than Liquid templates alone can support cleanly.",
      },
      {
        question: "Can you build custom Shopify product configurators?",
        answer:
          "Yes. I build advanced product configurators with dynamic options, conditional UI, pricing interfaces, and Shopify cart integration — similar to the Spiegelmax Mirror Configurator frontend I developed.",
      },
      {
        question: "Can you integrate Shopify with existing backend APIs?",
        answer:
          "Yes. I connect Shopify storefront functionality to existing backend APIs on the frontend. I do not deliver backend development as a standalone service; my focus is the storefront integration layer.",
      },
      {
        question: "Can you improve an existing Shopify storefront?",
        answer:
          "Yes. I help with targeted Shopify frontend improvements such as theme refinements, custom sections, product page upgrades, React features, and API-driven storefront enhancements.",
      },
      {
        question: "Do you work with agencies on Shopify development projects?",
        answer:
          "Yes. I work with agencies as an independent software engineer when they need Shopify frontend support — theme work, Shopify Plus integrations, React features, or custom product experiences.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Next step",
    title: "Have a Shopify Project in Mind?",
    text: "Whether you need a custom Shopify storefront, advanced theme functionality, Shopify Plus integration, or a more complex product experience, let's discuss what you want to build.",
    ctaLabel: "Discuss Your Shopify Project",
    to: "/?category=Shopify Development#contact",
  },
};

export const productConfiguratorPage = {
  hero: {
    eyebrow: "Product Configurator Development",
    title: "Custom Shopify Product Configurator Development",
    description:
      "I build custom Shopify product configurators for businesses selling products that need more than standard variants — dynamic product options, custom dimensions, conditional configuration logic, dynamic pricing, and React-powered interfaces integrated into Shopify storefronts.",
    primaryCta: {
      label: "Discuss Your Project",
      to: "/?category=Product Configurators#contact",
    },
    secondaryCta: {
      label: "View Featured Project",
      to: "/projects/mirror-configurator",
    },
  },
  whyStandard: {
    eyebrow: "The gap",
    title: "Why standard Shopify product pages aren't enough",
    intro:
      "Shopify product pages work well for many catalogs. When a product needs deep customization, ordinary variants and option lists start to break down — and a dedicated product configuration interface becomes the clearer path.",
    points: [
      {
        title: "Too many customization options",
        description:
          "Products with large option sets become hard to present clearly through standard variant selectors alone.",
      },
      {
        title: "Dimensions and measurements",
        description:
          "Made-to-measure products need input flows, constraints, and feedback that static option lists cannot express well.",
      },
      {
        title: "Dependent selections",
        description:
          "Some options only make sense after earlier choices — the interface needs to respond as the customer configures.",
      },
      {
        title: "Product-specific validation",
        description:
          "Complex products often require rules that prevent incomplete or incompatible configurations before checkout.",
      },
      {
        title: "Complex pricing rules",
        description:
          "Pricing that changes with options, dimensions, or add-ons needs a clearer frontend than a fixed variant price.",
      },
      {
        title: "Configuration previews",
        description:
          "Customers benefit from seeing how selections affect the product before they add it to the cart.",
      },
      {
        title: "Custom product data requirements",
        description:
          "Configured line items often need structured properties for fulfillment, not just a selected variant ID.",
      },
    ],
  },
  servicesIntro: {
    eyebrow: "Services",
    title: "Product configurator development services",
    intro:
      "Focused frontend work for Shopify merchants and teams that need custom product builders, dynamic options, and configuration interfaces beyond standard product pages.",
  },
  services: [
    {
      title: "Custom Product Builders",
      description:
        "Building guided product configuration experiences tailored to how a product is actually sold and fulfilled.",
    },
    {
      title: "Dynamic Product Options",
      description:
        "Developing option interfaces that adapt as customers make selections across complex product catalogs.",
    },
    {
      title: "Conditional Configuration Logic",
      description:
        "Implementing frontend rules that show, hide, or constrain options based on earlier configuration choices.",
    },
    {
      title: "Custom Dimensions and Measurements",
      description:
        "Creating measurement-driven flows with clear inputs, constraints, and customer-facing feedback.",
    },
    {
      title: "Dynamic Product Pricing",
      description:
        "Building interfaces that present base prices and option-driven pricing changes as the configuration updates.",
    },
    {
      title: "Product Configuration Validation",
      description:
        "Validating customer input and configuration state so incomplete or incompatible selections are caught early.",
    },
    {
      title: "React-Powered Configuration Interfaces",
      description:
        "Developing React configurators for interaction patterns that are difficult to maintain in Liquid alone.",
    },
    {
      title: "Shopify Storefront Integration",
      description:
        "Embedding configurators into Shopify themes and connecting configured products to cart and checkout flows.",
    },
  ],
  conditionalLogic: {
    eyebrow: "Interaction design",
    title: "Conditional logic and validation",
    intro:
      "A strong product configuration interface responds to what the customer selects. On the frontend, that means clear interaction rules — while deeper business rules may still live in existing backend services.",
    points: [
      {
        title: "Options based on previous selections",
        description:
          "I show relevant choices only when earlier configuration decisions make them available.",
      },
      {
        title: "Incompatible combinations",
        description:
          "I disable or prevent option sets that should not be chosen together.",
      },
      {
        title: "Measurement constraints",
        description:
          "I apply minimum and maximum rules so dimension inputs stay within product limits.",
      },
      {
        title: "Customer input validation",
        description:
          "I validate values as customers configure so errors are visible before add-to-cart.",
      },
      {
        title: "Relevant configuration steps",
        description:
          "I structure multi-step flows so customers only move through the steps that apply to their product.",
      },
    ],
  },
  dynamicPricing: {
    eyebrow: "Data and pricing",
    title: "Dynamic pricing and product information",
    intro:
      "I develop frontend interfaces that work with product data and existing APIs — transforming responses, presenting prices, and validating configuration state. I do not deliver backend services as a standalone offering.",
    points: [
      {
        title: "Dynamic product information",
        description:
          "Interfaces that load and display product metadata as the configuration changes.",
      },
      {
        title: "Base pricing and option pricing",
        description:
          "Clear presentation of base prices plus surcharges tied to selected options or dimensions.",
      },
      {
        title: "Configuration-dependent values",
        description:
          "Frontend state that recalculates displayed values when interdependent options change.",
      },
      {
        title: "API integration",
        description:
          "Connecting the configurator UI to existing backend APIs for options, pricing data, and saved configurations.",
      },
      {
        title: "Frontend data transformation",
        description:
          "Shaping API responses into usable configuration state, labels, and cart payloads.",
      },
    ],
  },
  featuredProject: {
    eyebrow: "Featured project",
    title: "Spiegelmax Mirror Configurator",
    summary:
      "I independently developed the complete frontend of the Spiegelmax Mirror Configurator and integrated existing backend APIs into a Shopify Plus storefront. The engineering challenge was supporting made-to-measure mirror and glass products with interdependent options, dimensions, pricing, and production-scale template variety — without forcing customers through a rigid variant matrix.",
    challenge:
      "Standard product pages could not cleanly express custom dimensions, conditional extras, live pricing, and configuration persistence across dozens of product families. The interface needed to resolve the right template, guide customers through valid combinations, and hand structured line-item data to Shopify checkout.",
    facts: [
      { label: "Client", value: "Spiegelmax" },
      { label: "Platform", value: "Shopify Plus" },
      { label: "Frontend", value: "React and Tailwind CSS" },
      { label: "Scope", value: "Complete configurator frontend" },
      { label: "Integration", value: "Existing backend APIs" },
      { label: "Scale", value: "~72 production product templates" },
    ],
    highlights: [
      "Custom mirror dimensions and conditional product options",
      "Dynamic product information and pricing",
      "Frontend flows for saved configurations",
      "Administrative workflows on the frontend",
    ],
    projectId: "mirror-configurator",
    ctaLabel: "View the complete project",
    caseStudyLabel: "Read the case study",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies and implementation",
    intro:
      "Tools I use when building Shopify product configurators and embedding them into storefront experiences.",
    items: [
      "React",
      "JavaScript",
      "Shopify Plus",
      "Shopify Liquid",
      "Tailwind CSS",
      "REST APIs",
      "Shopify Ajax Cart API",
    ],
  },
  projectTypes: {
    eyebrow: "Fit",
    title: "Types of configurator projects I can help with",
    intro:
      "These are the kinds of product experiences I can work on — not a list of fabricated past clients.",
    items: [
      "Custom furniture configurators",
      "Made-to-measure mirrors",
      "Custom glass products",
      "Dimension-based products",
      "Personalized e-commerce products",
      "Products with dependent options",
      "Products requiring custom pricing interfaces",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A practical development process",
    intro:
      "Every configurator is shaped by the product. This is a realistic baseline I adapt to the scope, theme, and API constraints of the project.",
    steps: [
      {
        title: "Understand product requirements",
        description:
          "Clarify what customers configure, what must be validated, and what fulfillment needs from each order.",
      },
      {
        title: "Map configuration options and dependencies",
        description:
          "Document options, constraints, and relationships before building the interaction model.",
      },
      {
        title: "Design the interaction flow",
        description:
          "Define steps, previews, and feedback so customers can configure without getting stuck.",
      },
      {
        title: "Develop the configurator frontend",
        description:
          "Build the React or theme-integrated interface for options, dimensions, validation, and state.",
      },
      {
        title: "Integrate existing Shopify and backend APIs",
        description:
          "Connect the UI to product data, pricing sources, and cart flows already available in the stack.",
      },
      {
        title: "Test configuration rules and responsive behavior",
        description:
          "Verify option logic, validation, pricing display, and layouts across key devices.",
      },
      {
        title: "Deploy and refine with feedback",
        description:
          "Ship the configurator and iterate on clarity, edge cases, and storefront fit as needed.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "What is a Shopify product configurator?",
        answer:
          "A Shopify product configurator is a custom interface that helps customers build a product with options, dimensions, or rules that go beyond standard variants — then adds the configured product to the Shopify cart with the details needed for fulfillment.",
      },
      {
        question: "Can Shopify support custom product configurators?",
        answer:
          "Yes. Shopify can host custom product configurators through theme integration, embedded frontend apps, and cart APIs. The right approach depends on the product complexity and how the storefront is structured.",
      },
      {
        question: "Can you build a custom product builder for Shopify?",
        answer:
          "Yes. I build custom product builders and configuration interfaces for Shopify and Shopify Plus storefronts, including React-powered experiences when the interaction model needs it.",
      },
      {
        question: "Can a configurator calculate prices dynamically?",
        answer:
          "Yes. I develop frontend interfaces that present dynamic pricing as options change, working with product data and existing APIs that supply base prices and option-related values.",
      },
      {
        question: "Can customers select custom dimensions?",
        answer:
          "Yes. I build dimension and measurement flows with constraints, validation, and clear feedback so customers can configure made-to-measure products confidently.",
      },
      {
        question: "Can you integrate a React configurator into Shopify?",
        answer:
          "Yes. I integrate React configurators into Shopify themes and connect them to storefront cart flows, which is the approach I used for the Spiegelmax Mirror Configurator frontend.",
      },
      {
        question: "Can you work with an existing Shopify store?",
        answer:
          "Yes. I can work within an existing Shopify or Shopify Plus storefront — extending the theme, embedding a configurator, and integrating with the APIs and product data already in place.",
      },
      {
        question: "How do I get started with a custom product configurator?",
        answer:
          "Share the product type, the options customers need, and any existing Shopify or API constraints. From there I can help define scope and whether a dedicated configurator is the right approach.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Next step",
    title: "Have a Product That Needs More Than Standard Variants?",
    text: "If your catalog needs dynamic options, conditional logic, custom dimensions, or a React-powered product configuration interface, let's discuss what you want to build.",
    ctaLabel: "Discuss Your Project",
    to: "/?category=Product Configurators#contact",
  },
};

export const reactDevelopmentPage = {
  hero: {
    eyebrow: "React Frontend Development",
    title: "React Frontend Development for Modern Web Applications",
    description:
      "I build responsive React interfaces for SaaS platforms, business applications, dashboards, and custom web experiences. From complex UI workflows to API-integrated applications, I focus on frontend solutions that are maintainable, practical, and built around real user requirements.",
    primaryCta: {
      label: "Discuss Your Project",
      to: "/?category=React and Frontend Development#contact",
    },
    secondaryCta: {
      label: "View My Work",
      to: "/projects",
    },
  },
  servicesIntro: {
    eyebrow: "What I can build",
    title: "React frontend work I take on",
    intro:
      "Frontend implementation for teams that need React applications, dashboards, and business interfaces — not a backend-as-a-service offering.",
  },
  services: [
    {
      title: "React Frontend Development",
      description:
        "Production React interfaces with component architecture, routing, and interaction patterns that hold up as the product grows.",
    },
    {
      title: "Custom React Web Applications",
      description:
        "Application UIs shaped around specific workflows, data, and user roles rather than a generic template.",
    },
    {
      title: "SaaS Frontend Development",
      description:
        "SaaS product surfaces: authenticated layouts, nested navigation, and feature UI that integrates with existing APIs.",
    },
    {
      title: "Admin Dashboard Development",
      description:
        "Admin and operations dashboards with tables, filters, forms, and status-driven views for day-to-day work.",
    },
    {
      title: "CRM and HRM Frontend Interfaces",
      description:
        "Business-facing React UIs for CRM and HRM flows — records, permissions-aware screens, and form-heavy modules.",
    },
    {
      title: "Figma to React Implementation",
      description:
        "Turning design files into responsive React components while keeping layout, spacing, and interaction intent intact.",
    },
    {
      title: "Responsive Web Application Development",
      description:
        "Layouts and interactions that stay usable across desktop, tablet, and mobile viewports.",
    },
    {
      title: "REST API Integration",
      description:
        "Connecting React frontends to existing REST APIs: loading, mapping, error handling, and user-facing feedback.",
    },
    {
      title: "Complex Forms and Validation",
      description:
        "Multi-step and schema-backed forms with React Hook Form, Zod, and clear validation states.",
    },
    {
      title: "Frontend Improvements and Bug Fixes",
      description:
        "Targeted work on existing React apps — layout issues, interaction bugs, and maintainability improvements.",
    },
  ],
  beyondBasics: {
    eyebrow: "Engineering",
    title: "Beyond basic React interfaces",
    intro:
      "Shipping a React UI is more than rendering components. I plan for how the interface is structured, how data moves through it, and how it behaves when things go right or wrong.",
    points: [
      {
        title: "Component architecture",
        description:
          "Reusable pieces with clear boundaries so screens stay readable as features accumulate.",
      },
      {
        title: "State management",
        description:
          "Context API or Redux Toolkit where the problem actually needs shared or complex state.",
      },
      {
        title: "Reusable UI patterns",
        description:
          "Consistent tables, dialogs, forms, and navigation so new screens do not reinvent the same UI.",
      },
      {
        title: "API data handling",
        description:
          "Fetching, mapping, and presenting existing API data without hiding loading or failure from the user.",
      },
      {
        title: "Form validation",
        description:
          "Schema-led validation and guarded progression instead of ad-hoc field checks.",
      },
      {
        title: "Loading, empty, error, and success states",
        description:
          "Interfaces that account for the full request lifecycle, not only the happy path.",
      },
      {
        title: "Responsive behavior",
        description:
          "Layouts and controls that remain usable when the viewport and input method change.",
      },
      {
        title: "Maintainability",
        description:
          "Code organized so later changes stay localized instead of spreading through one-off screens.",
      },
      {
        title: "Interaction and accessibility",
        description:
          "Focus, labels, and keyboard-usable controls as part of the interface, not an afterthought.",
      },
    ],
  },
  applicationTypes: {
    eyebrow: "Interfaces",
    title: "Applications and interfaces I work on",
    intro:
      "My work is frontend implementation and integration with existing APIs and services. I do not independently deliver every backend system behind a product.",
    items: [
      "SaaS application interfaces",
      "Business dashboards",
      "Admin panels",
      "E-commerce frontend experiences",
      "Product configuration interfaces",
      "Customer-facing web applications",
      "Internal business tools",
      "Landing pages and business websites",
    ],
  },
  featuredProjects: {
    eyebrow: "Selected work",
    title: "Projects that show how I build in React",
    intro:
      "These are the React-related projects already documented in this portfolio. I have not included unverified work here.",
    primaryId: "mirror-configurator",
    supportingIds: ["curricula", "brief-forge"],
    primarySummary:
      "I independently developed the complete frontend of the Spiegelmax Mirror Configurator and integrated existing backend APIs into a Shopify Plus storefront. The interface covers made-to-measure configuration, conditional options, live pricing display, and roughly 72 production product templates.",
    primaryNote:
      "This is a React frontend embedded in Shopify — not a claim that I built the backend services.",
  },
  technologies: {
    eyebrow: "Stack",
    title: "Technologies I use in React work",
    intro:
      "Tools I use depending on the project. Not every application uses every item on this list.",
    items: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Context API",
      "React Hook Form",
      "Zod",
      "REST API Integration",
      "Shopify integrations",
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A practical frontend development process",
    intro:
      "This is a working baseline. The sequence shifts when I am joining an existing codebase versus starting a new interface.",
    steps: [
      {
        title: "Understanding requirements",
        description:
          "Clarify users, screens, constraints, and what the existing APIs already provide.",
      },
      {
        title: "Planning UI architecture",
        description:
          "Map routes, component boundaries, state, and the main interaction flows before building.",
      },
      {
        title: "Building the interface",
        description:
          "Implement screens, reusable components, and the interaction model in React.",
      },
      {
        title: "API integration",
        description:
          "Connect the UI to existing REST APIs and handle loading, empty, and error states.",
      },
      {
        title: "Responsive implementation",
        description:
          "Refine layouts and controls across the viewports that matter for the product.",
      },
      {
        title: "Testing and refinement",
        description:
          "Walk through real flows, fix edge cases, and tighten the interface before handoff.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "What types of React applications do you develop?",
        answer:
          "I develop React frontends for SaaS products, dashboards, admin panels, business tools, custom web applications, and complex product interfaces. The work is frontend implementation, usually against existing APIs.",
      },
      {
        question: "Do you develop custom React dashboards?",
        answer:
          "Yes. I build admin and business dashboards with tables, filters, forms, and data-driven views in React.",
      },
      {
        question: "Can you convert Figma designs into React?",
        answer:
          "Yes. I implement Figma designs as responsive React interfaces, matching layout and interaction intent rather than treating the file as decoration.",
      },
      {
        question: "Can you integrate existing REST APIs into React applications?",
        answer:
          "Yes. A large part of my work is connecting React UIs to existing REST APIs and presenting that data clearly, including error and loading states.",
      },
      {
        question: "Do you work with TypeScript and Tailwind CSS?",
        answer:
          "Yes. I use TypeScript, JavaScript, and Tailwind CSS depending on the project. Not every codebase uses all three.",
      },
      {
        question: "Can you improve or fix an existing React application?",
        answer:
          "Yes. I can join an existing React codebase to fix bugs, improve layout and responsiveness, or extend frontend features.",
      },
      {
        question: "Do you build complete SaaS platforms?",
        answer:
          "I build the SaaS frontend — the product UI, dashboards, and API-integrated workflows. I do not independently deliver backend infrastructure, databases, or hosting as a standalone service.",
      },
      {
        question: "Can you develop responsive React applications?",
        answer:
          "Yes. Responsive layouts and usable mobile/tablet behavior are part of how I implement React interfaces.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Next step",
    title: "Have a React Project in Mind?",
    text: "If you need a React frontend for a SaaS product, dashboard, business application, or custom web experience, let's talk through the requirements.",
    ctaLabel: "Let's Discuss Your Project",
    to: "/?category=React and Frontend Development#contact",
  },
};
