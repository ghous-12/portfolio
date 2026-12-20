import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  routeBreadcrumbs,
  toBreadcrumbList,
} from "../src/utils/breadcrumbs.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const distIndexPath = join(rootDir, "dist", "index.html");
const constantPath = join(rootDir, "src", "utils", "constant.jsx");

const PROJECT_IDS = [
  "mirror-configurator",
  "curricula",
  "brief-forge",
  "page-pulse",
  "import-pilot",
  "mini-rte",
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeJsString(value) {
  return value
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\`/g, "`")
    .replace(/\\\\/g, "\\");
}

function extractStringProp(block, prop) {
  const doubleQuoted = block.match(
    new RegExp(`${prop}:\\s*"((?:\\\\.|[^"\\\\])*)"`),
  );
  if (doubleQuoted) {
    return unescapeJsString(doubleQuoted[1]);
  }

  const templateQuoted = block.match(
    new RegExp(`${prop}:\\s*\`((?:\\\\.|[^\\\`\\\\])*)\``),
  );
  if (templateQuoted) {
    return unescapeJsString(templateQuoted[1]);
  }

  return null;
}

function extractObjectBlock(source, exportName) {
  const match = source.match(
    new RegExp(`export const ${exportName} = \\{([\\s\\S]*?)\\n\\};`),
  );

  if (!match) {
    throw new Error(`Could not find export const ${exportName}`);
  }

  return match[1];
}

function extractNamedChildBlock(parentBlock, key) {
  const match = parentBlock.match(
    new RegExp(`${key}(?![\\w$]):\\s*\\{([\\s\\S]*?)\\n\\s*\\},?`),
  );

  if (!match) {
    throw new Error(`Could not find ${key} block`);
  }

  return match[1];
}

function resolveSeoDescription(block, siteDescription) {
  if (/description:\s*siteConfig\.description/.test(block)) {
    return siteDescription;
  }

  const description = extractStringProp(block, "description");
  if (!description) {
    throw new Error("Missing description in SEO block");
  }

  return description;
}

function extractProjectsArrayBlock(source) {
  const match = source.match(/export const projects = \[([\s\S]*?)\n\];/);

  if (!match) {
    throw new Error("Could not find export const projects");
  }

  return match[1];
}

function extractProject(source, projectId) {
  const projectsBlock = extractProjectsArrayBlock(source);
  const match = projectsBlock.match(
    new RegExp(
      `id:\\s*"${projectId}"[\\s\\S]*?title:\\s*"((?:\\\\.|[^"\\\\])*)"[\\s\\S]*?shortDescription:\\s*"((?:\\\\.|[^"\\\\])*)"[\\s\\S]*?seoTitle:\\s*"((?:\\\\.|[^"\\\\])*)"[\\s\\S]*?seoDescription:\\s*"((?:\\\\.|[^"\\\\])*)"`,
    ),
  );

  if (!match) {
    throw new Error(`Could not find project metadata for ${projectId}`);
  }

  return {
    id: projectId,
    title: unescapeJsString(match[1]),
    shortDescription: unescapeJsString(match[2]),
    seoTitle: unescapeJsString(match[3]),
    seoDescription: unescapeJsString(match[4]),
  };
}

function buildPages(constantSource) {
  const siteConfigBlock = extractObjectBlock(constantSource, "siteConfig");
  const siteUrl = extractStringProp(siteConfigBlock, "url");
  const siteDescription = extractStringProp(siteConfigBlock, "description");

  if (!siteUrl || !siteDescription) {
    throw new Error("siteConfig.url or siteConfig.description missing");
  }

  const seoBlock = extractObjectBlock(constantSource, "seo");
  const homeBlock = extractNamedChildBlock(seoBlock, "home");
  const projectsBlock = extractNamedChildBlock(seoBlock, "projects");
  const caseStudiesBlock = extractNamedChildBlock(seoBlock, "caseStudies");
  const spiegelmaxCaseStudyBlock = extractNamedChildBlock(
    seoBlock,
    "spiegelmaxCaseStudy",
  );
  const curriculaCaseStudyBlock = extractNamedChildBlock(
    seoBlock,
    "curriculaCaseStudy",
  );
  const servicesBlock = extractNamedChildBlock(seoBlock, "services");
  const shopifyDevelopmentBlock = extractNamedChildBlock(
    seoBlock,
    "shopifyDevelopment",
  );
  const productConfiguratorsBlock = extractNamedChildBlock(
    seoBlock,
    "productConfigurators",
  );
  const reactDevelopmentBlock = extractNamedChildBlock(
    seoBlock,
    "reactDevelopment",
  );

  const pages = [
    {
      path: extractStringProp(homeBlock, "path") || "/",
      title: extractStringProp(homeBlock, "title"),
      description: resolveSeoDescription(homeBlock, siteDescription),
    },
    {
      path: extractStringProp(projectsBlock, "path"),
      title: extractStringProp(projectsBlock, "title"),
      description: resolveSeoDescription(projectsBlock, siteDescription),
    },
    {
      path: extractStringProp(caseStudiesBlock, "path"),
      title: extractStringProp(caseStudiesBlock, "title"),
      description: resolveSeoDescription(caseStudiesBlock, siteDescription),
    },
    {
      path: extractStringProp(spiegelmaxCaseStudyBlock, "path"),
      title: extractStringProp(spiegelmaxCaseStudyBlock, "title"),
      description: resolveSeoDescription(
        spiegelmaxCaseStudyBlock,
        siteDescription,
      ),
    },
    {
      path: extractStringProp(curriculaCaseStudyBlock, "path"),
      title: extractStringProp(curriculaCaseStudyBlock, "title"),
      description: resolveSeoDescription(
        curriculaCaseStudyBlock,
        siteDescription,
      ),
    },
    {
      path: extractStringProp(servicesBlock, "path"),
      title: extractStringProp(servicesBlock, "title"),
      description: resolveSeoDescription(servicesBlock, siteDescription),
    },
    {
      path: extractStringProp(shopifyDevelopmentBlock, "path"),
      title: extractStringProp(shopifyDevelopmentBlock, "title"),
      description: resolveSeoDescription(
        shopifyDevelopmentBlock,
        siteDescription,
      ),
    },
    {
      path: extractStringProp(productConfiguratorsBlock, "path"),
      title: extractStringProp(productConfiguratorsBlock, "title"),
      description: resolveSeoDescription(
        productConfiguratorsBlock,
        siteDescription,
      ),
    },
    {
      path: extractStringProp(reactDevelopmentBlock, "path"),
      title: extractStringProp(reactDevelopmentBlock, "title"),
      description: resolveSeoDescription(reactDevelopmentBlock, siteDescription),
    },
  ];

  for (const projectId of PROJECT_IDS) {
    const project = extractProject(constantSource, projectId);
    pages.push({
      path: `/projects/${project.id}`,
      title: project.seoTitle,
      description: project.seoDescription,
    });
  }

  for (const page of pages) {
    if (!page.path || !page.title || !page.description) {
      throw new Error(`Incomplete SEO page data: ${JSON.stringify(page)}`);
    }

    page.siteUrl = siteUrl;
    page.canonical =
      page.path === "/" ? `${siteUrl}/` : `${siteUrl}${page.path}`;
  }

  return pages;
}

function replaceTitle(html, title) {
  if (!/<title>[\s\S]*?<\/title>/i.test(html)) {
    throw new Error("Could not find <title> tag");
  }

  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`);
}

function replaceAttrValue(html, pattern, value, label) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${label}`);
  }

  // Patterns use 3 capture groups: (prefix-through-opening-quote)(old-value)(closing-quote)
  return html.replace(pattern, `$1${escapeAttr(value)}$3`);
}

function applySharedMeta(html, { title, description }) {
  let next = html;

  next = replaceTitle(next, title);

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']description["'][^>]*content=["'])([^"']*)(["'])/i,
    description,
    "meta description",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*property=["']og:title["'][^>]*content=["'])([^"']*)(["'])/i,
    title,
    "og:title",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*property=["']og:description["'][^>]*content=["'])([^"']*)(["'])/i,
    description,
    "og:description",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']twitter:title["'][^>]*content=["'])([^"']*)(["'])/i,
    title,
    "twitter:title",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']twitter:description["'][^>]*content=["'])([^"']*)(["'])/i,
    description,
    "twitter:description",
  );

  return next;
}

function buildPageJsonLd(page, extras = {}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${page.canonical}#webpage`,
    name: page.title,
    description: page.description,
    url: page.canonical,
    isPartOf: {
      "@id": `${page.siteUrl}/#website`,
    },
    author: {
      "@id": `${page.siteUrl}/#person`,
    },
  };

  if (extras.service) {
    jsonLd.about = {
      "@type": "Service",
      name: extras.service.name,
      serviceType: extras.service.serviceType,
      provider: {
        "@id": `${page.siteUrl}/#person`,
      },
      areaServed: "Worldwide",
      url: page.canonical,
    };
  } else if (extras.about) {
    jsonLd.about = extras.about;
  }

  const crumbs = routeBreadcrumbs[page.path];
  if (crumbs) {
    jsonLd.breadcrumb = toBreadcrumbList(page.siteUrl, crumbs);
  }

  return jsonLd;
}

const SERVICE_PAGE_EXTRAS = {
  "/services": {
    service: {
      name: "Frontend engineering services",
      serviceType: [
        "Shopify Development",
        "Product Configurator Development",
        "React Frontend Development",
      ],
    },
    noscript: {
      h1: "Focused React, Shopify, and product configurator services.",
      body: "Shopify storefront work, custom product configurators, and React application frontends — choose the service page that matches the project.",
      featured: "Proof of complex frontend work: Spiegelmax Mirror Configurator.",
      ctaLabel: "Start a conversation",
      ctaPath: "/#contact",
    },
  },
  "/services/shopify-development": {
    service: {
      name: "Shopify Development",
      serviceType: [
        "Shopify Developer",
        "Shopify Plus Developer",
        "Shopify Theme Development",
        "Custom Shopify Development",
      ],
    },
    noscript: {
      h1: "Shopify Developer for Custom Storefronts and Shopify Plus Solutions",
      body: "Shopify development services including Shopify Plus development, Shopify theme development, React integration in Shopify themes, custom Shopify store development, and Shopify API integrations.",
      featured: "Featured project: Spiegelmax Mirror Configurator on Shopify Plus.",
      ctaLabel: "Discuss Your Shopify Project",
      ctaPath: "/?category=Shopify%20Development#contact",
    },
  },
  "/services/shopify-product-configurators": {
    service: {
      name: "Shopify Product Configurator Development",
      serviceType: [
        "Shopify Product Configurator",
        "Custom Product Configurator",
        "Product Configurator Development",
        "Custom Product Builder",
      ],
    },
    noscript: {
      h1: "Custom Shopify Product Configurator Development",
      body: "Custom Shopify product configurators with dynamic product options, conditional configuration logic, custom dimensions, dynamic pricing, and React-powered interfaces for complex e-commerce products.",
      featured: "Featured project: Spiegelmax Mirror Configurator on Shopify Plus.",
      ctaLabel: "Discuss Your Project",
      ctaPath: "/?category=Product%20Configurators#contact",
    },
  },
  "/services/react-development": {
    service: {
      name: "React Frontend Development",
      serviceType: [
        "React Frontend Developer",
        "React Developer",
        "Custom React Development",
        "SaaS Frontend Developer",
      ],
    },
    noscript: {
      h1: "React Frontend Development for Modern Web Applications",
      body: "I build responsive React applications, SaaS interfaces, business dashboards, and API-integrated web experiences.",
      featured: "Selected work includes the Spiegelmax Mirror Configurator frontend, import-pilot, and mini-rte.",
      ctaLabel: "Let's Discuss Your Project",
      ctaPath: "/?category=React%20and%20Frontend%20Development#contact",
    },
  },
  "/projects": {
    noscript: {
      h1: "Selected systems I designed, shipped, and still own.",
      body: "Work I shipped: the Spiegelmax Shopify Plus configurator, Curricula, Brief Forge, Page Pulse, and open-source packages import-pilot and mini-rte.",
      featured: "Case studies cover engineering depth — they are not second copies of the project pages.",
      ctaLabel: "Spiegelmax project",
      ctaPath: "/projects/mirror-configurator",
    },
  },
  "/case-study": {
    noscript: {
      h1: "Engineering stories behind the work I shipped.",
      body: "Case studies for the Spiegelmax Shopify Plus configurator and Curricula, a Word-first React resume SPA — ownership, architecture, and how each system evolved.",
      featured: "Project pages list what shipped; case studies cover the engineering depth.",
      ctaLabel: "Spiegelmax case study",
      ctaPath: "/case-study/spiegelmax",
    },
  },
  "/case-study/spiegelmax": {
    about: {
      "@type": "CreativeWork",
      name: "Spiegelmax configurator case study",
      url: "https://www.syedghous.com/case-study/spiegelmax",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "From about 14 templates to 72 live in production.",
      body: "How I evolved the Spiegelmax Shopify Plus configurator frontend through four UI stages. The project page lists what shipped; this case study is the engineering story.",
      featured: "Frontend ownership only — I did not build the backend.",
      ctaLabel: "What shipped",
      ctaPath: "/projects/mirror-configurator",
    },
  },
  "/case-study/curricula": {
    about: {
      "@type": "CreativeWork",
      name: "Curricula resume builder case study",
      url: "https://www.syedghous.com/case-study/curricula",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "Two resume conventions. One Word-first SPA.",
      body: "How I built Curricula — a local-first React resume builder where Europass and Harvard live previews stay aligned with Word (.docx) export.",
      featured: "Europass-inspired conventions only — not an official EU-certified generator. No backend.",
      ctaLabel: "What shipped",
      ctaPath: "/projects/curricula",
    },
  },
  "/projects/mirror-configurator": {
    about: {
      "@type": "SoftwareApplication",
      name: "Spiegelmax Mirror Configurator",
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/mirror-configurator",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "Spiegelmax Mirror Configurator",
      body: "What I shipped on the Spiegelmax Shopify Plus configurator: 72 live product templates, React storefront embedding, live pricing, and cart payloads for fulfillment.",
      featured: "Read the case study for how the UI grew from about 14 templates to 72.",
      ctaLabel: "Read the case study",
      ctaPath: "/case-study/spiegelmax",
    },
  },
  "/projects/curricula": {
    about: {
      "@type": "SoftwareApplication",
      name: "Curricula — Europass & Harvard Resume Builder",
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/curricula",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "Curricula — Europass & Harvard Resume Builder",
      body: "I built Curricula as a Vite + React SPA for drafting resumes in Europass or Harvard style with live preview, drag-and-drop sections, and Word (.docx) export.",
      featured: "Personal SPA — Europass-inspired conventions, not official EU certification.",
      ctaLabel: "Read the case study",
      ctaPath: "/case-study/curricula",
    },
  },
  "/projects/brief-forge": {
    about: {
      "@type": "SoftwareApplication",
      name: "Brief Forge",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/brief-forge",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "Brief Forge",
      body: "I built Brief Forge, a React + Vite SPA that collects five client answers, generates a structured developer brief with Google Gemini, and exports a PDF with jsPDF.",
      featured: "Personal tooling — browser-side Gemini calls, not a multi-user SaaS.",
      ctaLabel: "React frontend development",
      ctaPath: "/services/react-development",
    },
  },
  "/projects/page-pulse": {
    about: {
      "@type": "SoftwareApplication",
      name: "Page Pulse",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/page-pulse",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "Page Pulse",
      body: "I built Page Pulse, a React and Vite SPA that analyzes a URL with Google PageSpeed Insights (mobile) and shows the performance score, lab metrics, and ranked fixes.",
      featured: "Personal developer tooling — not a client SaaS dashboard.",
      ctaLabel: "React frontend development",
      ctaPath: "/services/react-development",
    },
  },
  "/projects/import-pilot": {
    about: {
      "@type": "SoftwareApplication",
      name: "import-pilot",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/import-pilot",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "import-pilot",
      body: "I designed and published import-pilot, an AST-based npm CLI that safely bulk-adds and merges JavaScript and TypeScript imports.",
      featured: "Independent developer tooling, not a client SaaS product.",
      ctaLabel: "React frontend development",
      ctaPath: "/services/react-development",
    },
  },
  "/projects/mini-rte": {
    about: {
      "@type": "SoftwareApplication",
      name: "mini-rte",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: "https://www.syedghous.com/projects/mini-rte",
      author: {
        "@id": "https://www.syedghous.com/#person",
      },
    },
    noscript: {
      h1: "mini-rte",
      body: "I built and published mini-rte, a small React rich text editor with no runtime dependencies and constrained HTML or markdown output.",
      featured: "Open-source package, not a client editor product.",
      ctaLabel: "React frontend development",
      ctaPath: "/services/react-development",
    },
  },
};

const ROUTE_SHARE_IMAGES = {
  "/projects/mirror-configurator":
    "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
  "/case-study/spiegelmax":
    "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
  "/case-study/curricula":
    "https://www.syedghous.com/curricula/cover.png",
  "/services/shopify-product-configurators":
    "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
  "/projects/curricula": "https://www.syedghous.com/curricula/cover.png",
  "/projects/brief-forge": "https://www.syedghous.com/brief-forge/cover.png",
  "/projects/page-pulse": "https://www.syedghous.com/page-pulse/cover.png",
  "/projects/import-pilot":
    "https://www.syedghous.com/import-pilot/import-pilot-1.webp",
  "/projects/mini-rte": "https://www.syedghous.com/mini-rte/mini-rte-4.webp",
};

function applyRouteMeta(html, page) {
  let next = applySharedMeta(html, page);

  next = replaceAttrValue(
    next,
    /(<link\s[^>]*rel=["']canonical["'][^>]*href=["'])([^"']*)(["'])/i,
    page.canonical,
    "canonical link",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*property=["']og:url["'][^>]*content=["'])([^"']*)(["'])/i,
    page.canonical,
    "og:url",
  );

  const shareImage = ROUTE_SHARE_IMAGES[page.path];
  if (shareImage) {
    next = replaceAttrValue(
      next,
      /(<meta\s[^>]*property=["']og:image["'][^>]*content=["'])([^"']*)(["'])/i,
      shareImage,
      "og:image",
    );
    next = replaceAttrValue(
      next,
      /(<meta\s[^>]*name=["']twitter:image["'][^>]*content=["'])([^"']*)(["'])/i,
      shareImage,
      "twitter:image",
    );
  }

  const extras = SERVICE_PAGE_EXTRAS[page.path];
  const crumbs = routeBreadcrumbs[page.path];
  if (extras || crumbs) {
    const jsonLd = JSON.stringify(buildPageJsonLd(page, extras || {}));
    next = next.replace(
      /<\/head>/i,
      `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`,
    );
  }

  if (extras?.noscript) {
    // Provide crawlable fallback content for non-JS agents without affecting the SPA root.
    const noscript = `<noscript>
      <main>
        <h1>${escapeHtml(extras.noscript.h1)}</h1>
        <p>${escapeHtml(page.description)}</p>
        <p>${escapeHtml(extras.noscript.body)}</p>
        <p>${escapeHtml(extras.noscript.featured)}</p>
        <p><a href="${escapeAttr(`${page.siteUrl}${extras.noscript.ctaPath}`)}">${escapeHtml(extras.noscript.ctaLabel)}</a></p>
      </main>
    </noscript>`;

    next = next.replace(
      /(<div id=["']root["']><\/div>)/i,
      `$1\n    ${noscript}`,
    );
  }

  const canonicalCount = (next.match(/rel=["']canonical["']/gi) || []).length;
  if (canonicalCount !== 1) {
    throw new Error(
      `Expected exactly one canonical for ${page.path}, found ${canonicalCount}`,
    );
  }

  return next;
}

function applyNotFoundMeta(html, { title, description }) {
  let next = applySharedMeta(html, { title, description });

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']robots["'][^>]*content=["'])([^"']*)(["'])/i,
    "noindex, follow",
    "robots meta",
  );

  // Avoid advertising the homepage as the canonical of unknown URLs.
  next = next.replace(/\s*<link\s[^>]*rel=["']canonical["'][^>]*\/?>\s*/i, "\n");
  next = next.replace(
    /\s*<meta\s[^>]*property=["']og:url["'][^>]*\/?>\s*/i,
    "\n",
  );

  if (/rel=["']canonical["']/i.test(next)) {
    throw new Error("404.html still contains a canonical link");
  }

  if (!/content=["']noindex,\s*follow["']/i.test(next)) {
    throw new Error("404.html is missing noindex, follow");
  }

  return next;
}

function extractNotFoundPage(constantSource) {
  const seoBlock = extractObjectBlock(constantSource, "seo");
  const notFoundBlock = extractNamedChildBlock(seoBlock, "notFound");
  const title = extractStringProp(notFoundBlock, "title");
  const description = extractStringProp(notFoundBlock, "description");

  if (!title || !description) {
    throw new Error("seo.notFound title/description missing");
  }

  return { title, description };
}

function outputPathForRoute(path) {
  if (path === "/") {
    return join(rootDir, "dist", "index.html");
  }

  const segments = path.replace(/^\//, "").split("/");
  return join(rootDir, "dist", ...segments, "index.html");
}

function main() {
  const templateHtml = readFileSync(distIndexPath, "utf8");
  const constantSource = readFileSync(constantPath, "utf8");
  const pages = buildPages(constantSource);
  const notFound = extractNotFoundPage(constantSource);

  if (!/src=["']\/assets\//i.test(templateHtml)) {
    throw new Error(
      "Built index.html must reference root-absolute /assets/ paths so 404.html works on nested unknown URLs",
    );
  }

  for (const page of pages) {
    const html = applyRouteMeta(templateHtml, page);
    const outputPath = outputPathForRoute(page.path);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, html, "utf8");
    console.log(`Wrote ${page.path} -> ${outputPath.replace(rootDir, ".")}`);
  }

  const notFoundHtml = applyNotFoundMeta(templateHtml, notFound);
  const notFoundPath = join(rootDir, "dist", "404.html");
  writeFileSync(notFoundPath, notFoundHtml, "utf8");
  console.log(`Wrote 404 -> ${notFoundPath.replace(rootDir, ".")}`);

  console.log(
    `Generated ${pages.length} route HTML files and dist/404.html.`,
  );
}

main();
