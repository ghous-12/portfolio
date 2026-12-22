export const curriculaCaseStudy = {
  id: "curricula",
  path: "/case-study/curricula",
  eyebrow: "Personal project · React SPA",
  titleBefore: "Two resume conventions. ",
  titleAccent: "One Word-first SPA.",
  lead: "How I built Curricula — a local-first React resume builder where Europass and Harvard live previews stay aligned with DOCX export, without a backend. The project page lists what shipped; this case study is the engineering story.",
  tags: [
    "Sole frontend engineer",
    "Redux document model",
    "DOCX parity",
    "Client-only persistence",
  ],
  heroImage: {
    src: "/curricula/curricula-2-harvard-builder.png",
    alt: "Curricula Harvard builder with editor sidebar and live A4 resume preview",
    overlayLabel: "Curricula · Harvard Style Resume",
    overlayStatus: "Live preview + Word export",
  },
  stats: [
    { value: "2", label: "Document templates" },
    { value: "Word", label: "Export format after PDF removal" },
    { value: "1", label: "localStorage document key" },
    { value: "Local", label: "Client-only persistence" },
  ],
  toc: [
    { href: "#challenge", label: "The problem & my role" },
    { href: "#evolution", label: "Product surfaces" },
    { href: "#engineering", label: "Engineering deep dives" },
    { href: "#architecture", label: "System architecture" },
    { href: "#outcomes", label: "Outcomes & takeaways" },
  ],
  facts: [
    { label: "Type", value: "Personal · Vite SPA" },
    { label: "Responsibility", value: "Sole Frontend Engineer" },
    {
      label: "Live app",
      value: "curricula-khaki.vercel.app",
      href: "https://curricula-khaki.vercel.app/",
    },
    { label: "Primary stack", value: "React · TypeScript · Redux · docx" },
  ],
  factNote:
    "Europass here means layout conventions inspired by Europass CVs — not an official EU-certified generator. There is no backend, auth, or analytics in this product.",
  challenge: {
    kicker: "01 / Context & ownership",
    title:
      "The challenge: keep editor, preview, and Word export honest across two CV conventions",
    paragraphs: [
      "Job seekers often need either an EU-oriented CV structure (dates prominent, languages, optional photo) or a US-academic Harvard-style one-pager. Generic builders either lock structure or let print/Word output diverge from what you edited.",
      "I needed a small, offline-capable SPA where structure is editable, the preview is trustworthy, and Word download is the artifact people actually open — without accounts or a document server.",
      "The hard part was not the form fields. It was keeping two layout systems coherent in both React DOM and programmatic DOCX construction, while still allowing nested drag-and-drop editing and durable local drafts.",
    ],
    constraintHighlight:
      "there is no backend — drafts, photos, and export all live in the browser.",
    constraintAfter:
      " Persistence uses localStorage (including optional Europass photo data URLs), and export is built with the docx library rather than screenshot-to-PDF.",
    roleTitle: "My role: end-to-end ownership of the frontend product",
    roleIntro:
      "I was the sole frontend engineer. I owned domain modeling, UI, Redux state, persistence, preview layouts, DOCX export, and responsive chrome.",
    responsibilitiesIntro: "My responsibilities included:",
    responsibilities: [
      "Scaffolding the Vite + React + TypeScript + Tailwind application.",
      "Modeling a single ResumeState with Europass and Harvard template types.",
      "Building onboarding, personal-info and section editors, and nested @dnd-kit reordering.",
      "Implementing print-safe live preview layouts for both templates.",
      "Implementing Word (.docx) generation that mirrors template structure.",
      "Persisting drafts under curricula-resume-v1 with defensive merges for older saves.",
      "Removing the PDF/jsPDF path so Word remained the durable export artifact.",
    ],
    ownershipNoteBefore: "I did ",
    ownershipNoteStrong: "not",
    ownershipNoteAfter:
      " build a document server, payment layer, or official Europass schema validator. Europass support is a layout and field convention inspired by common EU CV structure — not certification.",
  },
  evolution: {
    kicker: "02 / Product surfaces",
    title: "One document model.",
    titleLine2: "Two readable layouts.",
    intro:
      "These screenshots are the shipped UI — template choice, Harvard builder, and Europass builder — not four redesign generations. The deeper evolution in git was dual PDF/DOCX export narrowing to Word-only.",
    chronologyStart: "ONBOARDING",
    chronologyEnd: "DUAL TEMPLATES · WORD EXPORT",
    stages: [
      {
        id: "onboarding",
        index: "01 / 03",
        eyebrow: "Format choice",
        title: "Template select",
        description:
          "Onboarding picks Europass or Harvard and reseeds defaults — Languages and photo fields only appear for Europass.",
        image: "/curricula/curricula-1-onboarding.png",
        alt: "Curricula onboarding screen with Europass and Harvard template cards",
      },
      {
        id: "harvard",
        index: "02 / 03",
        eyebrow: "Minimal hierarchy",
        title: "Harvard builder",
        description:
          "Split editor and live A4 preview: centered header, title/date rows, and Word download in the chrome.",
        image: "/curricula/curricula-2-harvard-builder.png",
        alt: "Curricula Harvard resume builder with live preview",
      },
      {
        id: "europass",
        index: "03 / 03",
        eyebrow: "Structured CV",
        title: "Europass builder",
        description:
          "Same Redux model with date-forward layout, nationality, optional photo slot, and Languages section.",
        image: "/curricula/curricula-3-europass-builder.png",
        alt: "Curricula Europass CV builder with live preview and photo placeholder",
      },
    ],
  },
  engineering: {
    kicker: "03 / The engineering",
    title: "Engineering the resume SPA",
    topics: [
      {
        title: "1. Dual-template domain model",
        paragraphs: [
          "Rather than two apps, I used one ResumeState with templateType: europass | harvard | null. Template choice gates onboarding in App.tsx. selectTemplate sets the type and reseeds content via createDefaultSections, so Europass users get Languages by default while Harvard does not.",
          "Template-specific UI (nationality, photo) is gated in PersonalInfoForm. Shared fields stay common. Reducers stay mostly template-agnostic; differences live at defaults, forms, layouts, and exporters.",
        ],
      },
      {
        title: "2. Live preview as layout truth",
        paragraphs: [
          "PreviewPanel renders into an A4-like folio with print-safe black text on white. EuropassLayout uses a date column and photo slot; HarvardLayout centers the name block and places dates opposite entry titles.",
          "Both consume the same sorted sections and formatEntryHeading helper so Job | Company formatting stays consistent. Mobile opens the same PreviewPanel in a modal instead of inventing a second layout pipeline.",
        ],
      },
      {
        title: "3. DOCX parity without screenshot PDF",
        paragraphs: [
          "I avoided screenshot-to-PDF as the long-term path and later removed jsPDF entirely. buildDocx.ts rebuilds structure with docx primitives: paragraphs, heading styles, borderless tables for alignment, and ImageRun for Europass photos from data URLs.",
          "Shared parseBoldSegments and parseContentLines feed both DOM preview and TextRun lists. Harvard defaults toward Times New Roman; Europass toward Calibri — matching the feel of each convention in Word.",
        ],
        highlightLabel: "What “export matches preview” means here:",
        highlightText:
          " parallel layout code paths disciplined by shared parsers and sizing constants — not pixel-identical PDF capture.",
      },
      {
        title: "4. Nested drag-and-drop ordering",
        paragraphs: [
          "Section order is first-class. UI uses @dnd-kit sortable lists: outer list in SectionList, inner list per section in SectionEditor, each entry a useSortable row.",
          "Pointer sensors use a small activation distance so clicking inputs does not start a drag. On drag end I recompute orderedIds and dispatch batch reorder actions — clearer than chaining neighbor swaps.",
        ],
      },
      {
        title: "5. Minimal rich text shared by preview and export",
        paragraphs: [
          "Full WYSIWYG was out of scope. Content is plain text with **bold** markers. BoldTextarea wraps or unwraps the selection and handles Ctrl/Cmd+B.",
          "Preview and DOCX both call parseBoldSegments, so export cannot forget emphasis the user saw on screen. Bullets are line-prefix conventions — simpler persistence, adequate for resume lists.",
        ],
      },
      {
        title: "6. Client-only persistence and Word-only export",
        paragraphs: [
          "loadPersistedState merges JSON into initialResumeState and backfills newer fields so older drafts do not crash. Writes swallow errors for private mode or quota — acceptable for MVP, with the tradeoff that large photo data URLs can pressure storage.",
          "Git history shows dual DOCX + PDF export, then deletion of buildPdf.ts and jsPDF. ExportBar now offers Word only — fewer layout QA paths, clearer product promise.",
        ],
      },
    ],
  },
  architecture: {
    kicker: "04 / Architecture & responsibility",
    title: "How the pieces connect",
    intro:
      "Everything runs in the browser. Redux is the single source of truth for editor, preview, persistence, and export.",
    nodes: [
      {
        variant: "owned",
        eyebrow: "Onboarding",
        title: "TemplateSelect",
        detail: "Europass or Harvard · seeds defaults",
      },
      {
        variant: "owned",
        eyebrow: "My frontend ownership",
        title: "Redux ResumeState",
        detail: "Personal info · sections · ordered entries",
        pills: [
          "Editor forms",
          "Live preview layouts",
          "localStorage persist",
          "DOCX export",
        ],
      },
      {
        variant: "outside",
        eyebrow: "Browser APIs",
        title: "localStorage · FileReader · download",
        detail: "Drafts and optional photo data URLs · file-saver download",
      },
      {
        variant: "outside",
        eyebrow: "Libraries",
        title: "docx · @dnd-kit · Redux Toolkit",
        detail: "Document binary · nested sortable DnD · state",
      },
    ],
    note: "No application backend. No official Europass certification. No analytics-backed conversion claims.",
  },
  outcomes: {
    kicker: "05 / Results & lessons",
    title: "Outcomes and impact",
    paragraphs: [
      {
        before: "The verifiable outcome is a shipped personal SPA: ",
        strong:
          "two templates, live preview, nested DnD editing, localStorage drafts, and Word (.docx) export.",
        after:
          " The live app is at curricula-khaki.vercel.app. PDF export was intentionally removed after dual-format maintenance cost became clear.",
      },
      {
        text: "There are no automated tests in the repository. I am not claiming conversion lifts, download counts, or page-speed gains without corresponding data.",
      },
      {
        before: "I can verify the document model, UI surfaces, and export path from the product itself. I am ",
        strong: "not",
        after:
          " claiming this is an official EU Europass tool or a multi-user cloud resume platform.",
      },
    ],
    lessonsTitle: "What I learned",
    lessons: [
      {
        title: "1. Parallel renderers drift without shared parsers.",
        text: " DOM preview and docx TextRuns stay honest only when bold/bullet helpers are shared.",
      },
      {
        title: "2. Two export formats double layout QA.",
        text: " Removing PDF narrowed the product and cut maintenance once Word was the durable artifact.",
      },
      {
        title: "3. Data-URL photos are convenient and costly.",
        text: " A no-backend MVP embeds photos easily, but couples resume size to localStorage limits.",
      },
      {
        title: "4. Nested DnD needs sensor discipline.",
        text: " Activation distance and ID-list reorder keep form fields editable while sections stay sortable.",
      },
      {
        title: "5. Template differences belong at the edges.",
        text: " One Redux document model avoided forked state trees; defaults and presenters carry the variance.",
      },
    ],
    closingTitle: "Closing",
    closing: [
      "Curricula is the clearest personal example of how I approach structured React products: one domain model, honest preview, and an export path that matches what the user actually edited.",
    ],
    closingStrong:
      "The result is not a resume marketplace. It is a local-first SPA that makes Europass-style and Harvard-style documents editable, previewable, and downloadable as Word.",
  },
  cta: {
    kicker: "Personal project / Curricula",
    title: "Structured editing with export parity.",
    text: "Redux document state, dual templates, nested DnD, live preview, and Word download — built as a client-side React SPA.",
    smallprint:
      "Illustrative UI screenshots · No analytics asserted · Europass-inspired conventions only",
    primary: { to: "/#contact", label: "Book a project" },
    secondary: {
      href: "https://curricula-khaki.vercel.app/",
      external: true,
      label: "Open live app",
    },
    relatedLinks: [
      {
        to: "/services/react-development",
        label: "React Development",
      },
    ],
    relatedIntro:
      "This case study is the React product proof behind my frontend development work.",
  },
};
