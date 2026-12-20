# Portfolio import pack — Page Pulse, Curricula, Brief Forge

**Purpose:** Single source for adding three personal projects to [syedghous.com](https://www.syedghous.com).  
**Source:** Three Cursor-generated `PORTFOLIO_PROJECT_BRIEF.md` files (repo-verified).  
**Status:** Ready for review. **Not yet wired into `src/utils/constant.jsx`.**  
Live URLs + desktop screenshots are captured (see **Assets captured** below). GitHub URLs still blank if not provided.

### Live URLs
| Project | Live URL |
|---------|----------|
| Brief Forge | https://brief-forge-five.vercel.app/ |
| Curricula | https://curricula-khaki.vercel.app/ |
| Page Pulse | https://page-pulse-six-eta.vercel.app/ |

### Assets captured (Cursor browser, 1440×900)
Stored under `public/`:

**Brief Forge** (`public/brief-forge/`)
- `cover.png` ← wizard step 1 (hero)
- `brief-forge-1-wizard.png`
- `brief-forge-2-features.png`
- `brief-forge-3-budget.png`
- `brief-forge-4-loading.png` (Gemini “Forging your brief” — API hung before a result on this run)

**Curricula** (`public/curricula/`)
- `cover.png` ← Harvard builder split view (hero)
- `curricula-1-onboarding.png`
- `curricula-2-harvard-builder.png`
- `curricula-3-europass-builder.png`

**Page Pulse** (`public/page-pulse/`)
- `cover.png` ← success result score/metrics (hero)
- `page-pulse-1-idle.png`
- `page-pulse-2-loading.png`
- `page-pulse-3-result.png`
- `page-pulse-4-issues.png`

---

## Decision summary

| Project | Add as project page? | Full case study? | Why |
|---------|----------------------|------------------|-----|
| **Curricula** | **Yes (priority)** | **Yes — recommended** | Deepest engineering story: dual Europass/Harvard layouts, Redux domain model, nested DnD, live preview ↔ DOCX parity, Word-only export evolution |
| **Brief Forge** | **Yes** | Optional short case study later | Clear AI + PDF loop; good React tooling proof; thinner evolution (1 commit) |
| **Page Pulse** | **Yes** | Short write-up only (not a second featured case study) | Solid PSI → ranked-fixes UX; smaller surface than Curricula |

**Case study pick for the site:** **Curricula**  
Keep Spiegelmax as the commerce/configurator case study. Curricula becomes the **local-first React product** case study (document model + export parity). Do **not** add three new case-study routes — one new case study is enough.

**Featured ranking suggestion (when assets exist):**
1. Spiegelmax (existing)
2. Curricula (new case study + project)
3. Brief Forge or Page Pulse (one featured tooling card; the other listed on `/projects` only)

**Service fit (all three):** React Frontend Development only. Do **not** list under Shopify / configurator pages. Label honestly as personal tooling / SPA — not client SaaS.

---

## Shared blockers before code merge

Fill these for each project (or mark N/A):

- [ ] `liveUrl`
- [ ] Public `githubUrl`
- [ ] Cover / OG screenshot(s)
- [ ] Status label (`Production` vs `In progress`)
- [ ] Confirm Europass wording: “inspired by Europass conventions” (not official EU certified)
- [ ] Confirm whether client-exposed `VITE_*` API keys should be mentioned on the public page

---

# 1. Curricula — Europass & Harvard Resume Builder

**Case study: YES — primary new case study**

### Meta
- **id:** `curricula`
- **title:** Curricula — Europass & Harvard Resume Builder
- **association:** Personal
- **category:** Other (or “Productivity” if you prefer a cleaner label later)
- **featured_candidate:** yes
- **status:** UNKNOWN until hosted
- **role:** Sole frontend engineer / Author
- **client:** N/A
- **dates:** 2026-09 / UNKNOWN
- **liveUrl:** https://curricula-khaki.vercel.app/
- **githubUrl:** *(add yourself)*
- **service_fit:** React Frontend Development
- **honesty:** No backend; no auth; no analytics; not official Europass-certified; PDF export removed — Word only; no automated tests

### Pitch
I built Curricula, a client-side React resume builder where users pick Europass or Harvard format, edit structured sections with live preview, and download a matching Word document.

### Short description
I built Curricula as a Vite + React SPA for drafting resumes in Europass or Harvard style. Redux Toolkit owns the document model; edits persist in `localStorage`, and a live preview updates as you type. I implemented Word export with the `docx` library so the downloaded file follows the same template structure as the on-screen layout.

### SEO
- **seoTitle:** Curricula Resume Builder (React, Redux, DOCX) | Syed Ghous
- **seoDescription:** I built Curricula, a React SPA for Europass and Harvard resumes with live preview, drag-and-drop sections, local persistence, and Word (.docx) export.

### Stack
React 19, TypeScript, Vite 6, Tailwind CSS 4, Redux Toolkit, React Redux, `@dnd-kit`, `docx`, `file-saver`

### Objectives
- Europass-style and Harvard-style conventions in one SPA
- Structured editing of personal info, sections, and entries
- Live preview synchronized with editor state
- Word export aligned with the selected template
- Browser persistence without a backend

### Responsibilities
- Owned Vite/React/TypeScript/Tailwind scaffold
- Modeled resume domain + Redux slice APIs
- localStorage preload/subscribe persistence
- Onboarding, editor, preview, export UI
- DOCX generation for both layouts
- Nested drag-and-drop section/entry reordering

### Features
- Europass vs Harvard onboarding
- Live A4-style preview (desktop split / mobile modal)
- Dynamic sections + subsection entries
- `@dnd-kit` reorder
- Europass photo + nationality fields
- `**bold**` markup (Ctrl/Cmd+B)
- Word (`.docx`) download
- `localStorage` drafts (`curricula-resume-v1`)
- Print stylesheet for preview

### Challenges → solutions
| Challenge | Solution |
|-----------|----------|
| Two layouts must match in DOM and DOCX | Single `ResumeState`; shared parsers; template-specific presenters/exporters |
| DOCX parity without screenshot PDF | `docx` tables/paragraphs + shared `SIZE` constants |
| Nested DnD without breaking inputs | `@dnd-kit` with activation distance + batch reorder by IDs |
| Client-only persistence | Subscribe persist + defensive merges; swallow quota errors |
| Dual PDF/DOCX maintenance | Removed jsPDF; Word-only export |

### Outcomes (honest)
- Working private Vite SPA with **2** templates and DOCX export
- PDF path removed in favor of Word-only
- **0** automated tests — no conversion/revenue claims
- Live URL UNKNOWN

### Architecture (short)
`TemplateSelect` → Redux `resume` → Editor + Preview + Export → `localStorage`; export via `docx` + `file-saver`. No network APIs.

### Case study outline (use this)
- **Eyebrow:** Personal project · React SPA
- **Headline:** From dual PDF/DOCX export to a Word-first resume SPA with live Europass and Harvard preview parity
- **Lead:** I built a local-first resume builder where Europass and Harvard live previews stay aligned with Word export — without a backend.
- **Tags:** React, Redux Toolkit, Vite, docx, @dnd-kit, Tailwind CSS
- **Stats (counted):** 2 templates · Word-only after PDF removal · 1 persistence key · 0 test files
- **Engineering sections:**
  1. Dual-template domain model
  2. Live preview as layout truth
  3. DOCX parity without screenshot PDF
  4. Nested drag-and-drop ordering
  5. Minimal rich text shared by preview and export
  6. Client-only persistence and reset
  7. Responsive chrome and print CSS
- **Ownership note:** Frontend/document model/export only — not official Europass tooling, no backend

### Ready-to-paste project object

```js
{
  id: "curricula",
  title: "Curricula — Europass & Harvard Resume Builder",
  association: "Personal",
  featured: true,
  category: "Other",
  shortDescription:
    "I built Curricula as a Vite + React SPA for drafting resumes in Europass or Harvard style. Redux Toolkit owns the document model; edits persist in localStorage, and a live preview updates as you type. I implemented Word export with the docx library so the downloaded file follows the same template structure as the on-screen layout.",
  seoTitle: "Curricula Resume Builder (React, Redux, DOCX) | Syed Ghous",
  seoDescription:
    "I built Curricula, a React SPA for Europass and Harvard resumes with live preview, drag-and-drop sections, local persistence, and Word (.docx) export.",
  description:
    "Curricula is a browser-based CV/resume editor for Europass-style and Harvard-style documents. I built the full client-side product: template onboarding, Redux document state with localStorage persistence, section/entry editors with @dnd-kit reordering, print-safe live preview layouts, lightweight **bold** markup, and Word (.docx) download via the docx library. There is no backend—the app runs as a static Vite SPA. Describe Europass as inspired by Europass conventions, not as an official EU-certified generator.",
  role: "Sole frontend engineer / Author",
  client: "",
  startDate: "2026-09",
  endDate: "",
  status: "",
  coverImage: "/curricula/cover.png",
  coverAlt: "Curricula resume builder showing editor and Harvard live preview",
  liveUrl: "https://curricula-khaki.vercel.app/",
  githubUrl: "",
  technologies: [
    "React 19",
    "TypeScript",
    "Vite 6",
    "Tailwind CSS 4",
    "Redux Toolkit",
    "React Redux",
    "@dnd-kit",
    "docx",
    "file-saver"
  ],
  objectives: [
    "Support Europass-style and Harvard-style resume conventions in one SPA",
    "Provide structured editing of personal info, sections, and entries",
    "Keep live preview synchronized with editor state",
    "Export a Word document aligned with the selected template",
    "Persist drafts in the browser without a backend"
  ],
  responsibilities: [
    "Owned Vite/React/TypeScript/Tailwind application scaffold",
    "Modeled resume domain and Redux Toolkit slice APIs",
    "Implemented localStorage preload and subscribe persistence",
    "Built onboarding, editor, preview, and export UI",
    "Implemented DOCX generation for Europass and Harvard layouts",
    "Integrated nested drag-and-drop section/entry reordering"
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
    "Print stylesheet for preview document"
  ],
  challenges: [
    "Keeping React preview and programmatic DOCX layouts aligned across two templates",
    "Embedding optional photos from data URLs into Word output",
    "Nested sortable DnD without breaking form interactions",
    "Client-only persistence including quota/private-mode failures",
    "Narrowing export scope after removing PDF/jsPDF"
  ],
  solutions: [
    "Single ResumeState Redux model with template-specific defaults and presenters",
    "Shared bold/bullet parsers for preview and DOCX TextRuns",
    "docx tables/paragraphs with shared SIZE constants per template",
    "store.subscribe persistence to curricula-resume-v1 with defensive merges",
    "Word-only ExportBar after deleting buildPdf.ts"
  ],
  outcomes: [
    "Client-side SPA with 2 templates and DOCX export",
    "PDF export removed in favor of Word-only path",
    "0 automated tests in repo — no performance or conversion metrics claimed"
  ],
  relatedLinks: [
    { href: "/services/react-development", label: "React frontend development" }
  ]
}
```

---

# 2. Brief Forge

**Case study: optional later (short). Project page: yes.**

### Meta
- **id:** `brief-forge`
- **title:** Brief Forge
- **association:** Personal
- **category:** Developer Tooling
- **featured_candidate:** yes (secondary to Curricula)
- **status:** In progress
- **role:** Sole frontend engineer / Author
- **dates:** 2026-09 / UNKNOWN
- **liveUrl:** https://brief-forge-five.vercel.app/
- **githubUrl:** *(add yourself)*
- **service_fit:** React Frontend Development
- **honesty:** Browser calls Gemini directly; `VITE_GEMINI_API_KEY` is client-exposed; no backend/auth/persistence/tests/CI

### Pitch
I built Brief Forge, a client-side React SPA that turns five short client answers into a six-section developer project brief via Google Gemini, then downloads it as a PDF with jsPDF.

### Short description
I built Brief Forge as a personal React + Vite tool for turning vague client intake answers into a structured developer brief. Users walk through a five-step form, Gemini generates a plain-text brief with fixed section headings, and I render it on-screen and export it with jsPDF. Everything runs in the browser — no app backend in this repo.

### SEO
- **seoTitle:** Brief Forge — React + Gemini Project Brief Generator | Syed Ghous
- **seoDescription:** I built Brief Forge, a React + Vite SPA that collects five client answers, generates a structured developer brief with Google Gemini, and exports a PDF with jsPDF.

### Stack
React 19, Vite 8, Tailwind CSS 4, Google Gemini API (`gemini-flash-latest`), jsPDF, Google Fonts (Syne, Literata, IBM Plex Mono)

### Highlights
- 5-step intake wizard + phase machine (`form | loading | result | error`)
- Prompt contract for 6 fixed brief sections
- `briefFormat.js` strips Markdown and parses sections for HTML **and** PDF
- Dynamic `import('jspdf')` for on-demand PDF
- Honest failure UX for missing key / empty candidates

### Outcomes (honest)
- Private SPA `brief-forge` v1.0.0
- Fixed 5-question / 6-section contract
- 1 git commit evidenced; no analytics claims

### Case study headline (if used later)
From five intake answers to a six-section developer brief — and a downloadable PDF — entirely in a client-side React SPA

### Ready-to-paste project object

```js
{
  id: "brief-forge",
  title: "Brief Forge",
  association: "Personal",
  featured: true,
  category: "Developer Tooling",
  shortDescription:
    "I built Brief Forge as a personal React + Vite tool that turns five client intake answers into a structured developer brief via Google Gemini, then exports a PDF with jsPDF — entirely client-side.",
  seoTitle: "Brief Forge — React + Gemini Project Brief Generator | Syed Ghous",
  seoDescription:
    "I built Brief Forge, a React + Vite SPA that collects five client answers, generates a structured developer brief with Google Gemini, and exports a PDF with jsPDF.",
  description:
    "Brief Forge is a single-page React app for turning short client discovery answers into a developer-ready project brief. Users complete a five-step intake (business, audience, features, budget, timeline). I call Google Gemini (gemini-flash-latest) from the browser with a fixed six-section prompt, normalize the model output for preview, and generate a multi-page letter PDF with jsPDF. There is no application backend in this repository; setup uses VITE_GEMINI_API_KEY. That key is a Vite client env var — fine for a personal demo architecture, not a multi-user secret model.",
  role: "Sole frontend engineer / Author",
  client: "",
  startDate: "2026-09",
  endDate: "",
  status: "In progress",
  coverImage: "/brief-forge/cover.png",
  coverAlt: "Brief Forge wizard step asking what the business and project are for",
  liveUrl: "https://brief-forge-five.vercel.app/",
  githubUrl: "",
  technologies: [
    "React 19",
    "Vite 8",
    "Tailwind CSS 4",
    "Google Gemini API (gemini-flash-latest)",
    "jsPDF",
    "Google Fonts (Syne, Literata, IBM Plex Mono)"
  ],
  objectives: [
    "Turn five short client answers into a structured developer project brief",
    "Guide intake with a sequential step UI",
    "Export the brief as a downloadable PDF",
    "Run without a first-party application backend",
    "Normalize messy LLM Markdown into readable HTML and PDF sections"
  ],
  responsibilities: [
    "Implemented the React SPA wizard, phase machine, and error/retry UX",
    "Defined the five-question intake schema and client-side validation gates",
    "Integrated Gemini generateContent with a six-section plain-text prompt",
    "Built briefFormat parsing/stripping shared by preview and PDF",
    "Implemented jsPDF multi-page export with dynamic import",
    "Designed the dark/brass visual system and motion (with reduced-motion support)",
    "Documented local setup via README and .env.example"
  ],
  features: [
    "Five-step intake with progress bar",
    "Textarea + choice question types",
    "Gemini brief generation",
    "Loading and error phases with retry/edit",
    "Structured on-screen brief preview",
    "Download as project-brief.pdf",
    "Start over reset flow"
  ],
  challenges: [
    "LLM output often includes Markdown despite plain-text instructions",
    "Preview and PDF must share one structure",
    "No backend for secrets or persistence",
    "Long briefs need PDF page breaks",
    "jsPDF should not weigh down initial load"
  ],
  solutions: [
    "Prompt contract for six fixed section headings in gemini.js",
    "stripMarkdown + parseSections + bodyBlocks in briefFormat.js",
    "Shared parsers used by BriefOutput and pdf.js",
    "Env key guard and mapped API/empty-response errors in UI",
    "ensureSpace pagination and dynamic import('jspdf')"
  ],
  outcomes: [
    "Shipped a private Vite React SPA named brief-forge v1.0.0",
    "Fixed 5-question intake and 6-section brief contract",
    "Client-side Gemini + jsPDF architecture documented in README/footer",
    "No conversion/revenue/page-speed claims — no analytics data in repo"
  ],
  relatedLinks: [
    { href: "/services/react-development", label: "React frontend development" }
  ]
}
```

---

# 3. Page Pulse

**Case study: project page only (or very short tooling note). Not a second featured case study.**

### Meta
- **id:** `page-pulse`
- **title:** Page Pulse
- **association:** Personal
- **category:** Developer Tooling
- **featured_candidate:** yes (optional; prefer listing if Curricula + Brief Forge already featured)
- **status:** UNKNOWN until hosted
- **role:** Sole frontend engineer / author
- **dates:** 2026-09 / 2026-09
- **liveUrl:** https://page-pulse-six-eta.vercel.app/
- **githubUrl:** *(add yourself)*
- **service_fit:** React Frontend Development · tooling only
- **honesty:** Calls Google PSI from the browser; optional `VITE_PAGESPEED_API_KEY` is client-exposed; mobile performance category only; no auth/persistence/tests

### Pitch
I built Page Pulse, a React + Vite SPA that runs a mobile PageSpeed Insights check on a URL and surfaces the performance score, five core lab metrics, and a ranked list of what to fix first.

### Short description
I built Page Pulse as a personal website speed checker powered by the Google PageSpeed Insights API. Users paste a URL, I normalize it, call PSI with `strategy=mobile` and `category=performance`, then render score, lab metrics (FCP, LCP, TBT, CLS, SI), and up to five ranked opportunities.

### SEO
- **seoTitle:** Page Pulse — React PageSpeed Insights Checker | Syed Ghous
- **seoDescription:** I built Page Pulse, a React and Vite SPA that analyzes a URL with Google PageSpeed Insights (mobile), then shows the performance score, FCP/LCP/TBT/CLS/SI, and ranked fix opportunities.

### Stack
React 19, Vite 6, Tailwind CSS v4, PageSpeed Insights API v5, Google Fonts (Unbounded, Manrope, IBM Plex Mono)

### Highlights
- `normalizeUrl` + mobile-only PSI slice
- 5 lab metrics + score tones
- `topIssues` ranked by savings ms/bytes (cap 5)
- Quota-aware error copy when key missing vs present

### Outcomes (honest)
- Complete personal PSI checker SPA (`App.jsx` + `pagespeed.js`)
- 4 commits on main (2026-09-12)
- No analytics claims; live URL UNKNOWN

### Short case-study headline (if ever used)
From raw PageSpeed Insights JSON to a ranked mobile “what to fix” SPA

### Ready-to-paste project object

```js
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
    "Page Pulse is a personal website speed checker powered by the Google PageSpeed Insights API. I implemented the full frontend: URL normalization and validation, a mobile performance API call, score and lab-metric rendering (FCP, LCP, TBT, CLS, SI), and a ranked “what to fix first” list derived from Lighthouse opportunity and diagnostic audits. The app is a static Vite + React 19 + Tailwind CSS v4 SPA that calls PSI directly from the browser, with optional VITE_PAGESPEED_API_KEY support documented for personal quota.",
  role: "Sole frontend engineer / author",
  client: "",
  startDate: "2026-09",
  endDate: "2026-09",
  status: "",
  coverImage: "/page-pulse/cover.png",
  coverAlt: "Page Pulse mobile score 100 with lab metrics and ranked fixes",
  liveUrl: "https://page-pulse-six-eta.vercel.app/",
  githubUrl: "",
  technologies: [
    "React 19",
    "Vite 6",
    "Tailwind CSS v4",
    "PageSpeed Insights API v5",
    "Google Fonts (Unbounded, Manrope, IBM Plex Mono)"
  ],
  objectives: [
    "Check a website’s mobile performance score from a simple URL form",
    "Surface core lab metrics that drive the Lighthouse performance score",
    "Rank actionable opportunities by estimated impact",
    "Handle PSI quota limits with clear guidance toward a personal API key"
  ],
  responsibilities: [
    "Built the React SPA UI and interaction states",
    "Implemented PSI client, URL normalization, metric parsing, and issue ranking",
    "Configured Vite, Tailwind v4 theme tokens, and project README/API key docs"
  ],
  features: [
    "Mobile PageSpeed Insights analysis from a pasted URL",
    "Performance score with Slow/Okay/Fast tone mapping",
    "Lab metrics strip: FCP, LCP, TBT, CLS, Speed Index",
    "Top 5 ranked opportunities / insights",
    "Quota-aware error messaging and optional API key via .env",
    "Loading pulse animation and reduced-motion support"
  ],
  challenges: [
    "Compress noisy Lighthouse audit payloads into a scannable UI",
    "Browser-side PSI quota limits without a backend proxy",
    "Normalize and validate bare user-entered domains",
    "Rank fixes by estimated savings rather than raw audit noise"
  ],
  solutions: [
    "Dedicated pagespeed.js module for normalizeUrl, analyzeUrl, parseMetrics, topIssues",
    "Request only strategy=mobile and category=performance",
    "Opportunity-first ranking with savingsMs/bytes, capped at five items",
    "formatApiError branching for missing vs present API keys on 429/quota"
  ],
  outcomes: [
    "Shipped a complete personal PSI checker SPA (App.jsx + pagespeed.js)",
    "Displays 5 lab metrics and up to 5 ranked issues per successful run",
    "Four commits on main documenting scaffold → docs → UI polish → results components",
    "No conversion/revenue/page-speed claims — no analytics data in repo"
  ],
  relatedLinks: [
    { href: "/services/react-development", label: "React frontend development" }
  ]
}
```

---

## Suggested next steps (for you + me)

1. Fill **liveUrl**, **githubUrl**, **status**, and drop screenshots into `/public/...` for each project you want live.
2. Tell me: add **all three project pages**, or **Curricula + one tooling project** first.
3. If you want a second long-form case study route, say so — default recommendation is **Curricula only** (keep Spiegelmax as the commerce case study).
4. On the React services page, these can appear as supporting personal tools — still **exclude** inventing Curricula/PagePulse as client SaaS proof (honest labeling).

---

## Full case-study depth retained

The original briefs for Curricula §13, Brief Forge §13, and Page Pulse §13 are summarized above. When implementing Curricula’s case study page, expand from:
- Dual-template domain model
- Live preview as layout truth
- DOCX parity without screenshot PDF
- Nested DnD
- Shared rich text
- Client-only persistence
- Print / responsive chrome
- Evolution: dual export → Word-only

Do not invent metrics, clients, or Theme Store / official Europass certification claims.
