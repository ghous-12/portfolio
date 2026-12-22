import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getShareImage } from "../src/utils/shareImages.js";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const CANONICAL_HOST = "https://www.syedghous.com";

const expectations = [
  {
    file: "dist/index.html",
    path: "/",
    canonical: "https://www.syedghous.com/",
    titleIncludes: "Syed Ghous | Software Engineer | Shopify Plus & Configurators",
    noscript: true,
    h1: "Syed Ghous Mohiuddin",
    breadcrumb: false,
  },
  {
    file: "dist/projects/index.html",
    path: "/projects",
    canonical: "https://www.syedghous.com/projects",
    titleIncludes: "Projects | Shopify Configurator",
    noscript: true,
    h1: "Selected systems I designed, shipped, and still own.",
    breadcrumb: true,
  },
  {
    file: "dist/case-study/index.html",
    path: "/case-study",
    canonical: "https://www.syedghous.com/case-study",
    titleIncludes: "Case Studies | Spiegelmax",
    noscript: true,
    h1: "Ownership, architecture, and how the systems evolved.",
    breadcrumb: true,
  },
  {
    file: "dist/case-study/spiegelmax/index.html",
    path: "/case-study/spiegelmax",
    canonical: "https://www.syedghous.com/case-study/spiegelmax",
    titleIncludes: "Spiegelmax Case Study | From 14 to 72",
    noscript: true,
    h1: "From ~14 templates to 72 live in production.",
    breadcrumb: true,
  },
  {
    file: "dist/case-study/curricula/index.html",
    path: "/case-study/curricula",
    canonical: "https://www.syedghous.com/case-study/curricula",
    titleIncludes: "Curricula Case Study | Word-First Resume SPA",
    noscript: true,
    h1: "Two resume conventions. One Word-first SPA.",
    breadcrumb: true,
  },
  {
    file: "dist/services/index.html",
    path: "/services",
    canonical: "https://www.syedghous.com/services",
    titleIncludes: "Services | React, Shopify",
    noscript: true,
    h1: "Pick the lane that matches your build.",
    breadcrumb: true,
  },
  {
    file: "dist/services/shopify-development/index.html",
    path: "/services/shopify-development",
    canonical: "https://www.syedghous.com/services/shopify-development",
    titleIncludes: "Shopify Developer | Shopify Plus",
    noscript: true,
    h1: "Shopify Developer for Custom Storefronts and Shopify Plus Solutions",
    breadcrumb: true,
  },
  {
    file: "dist/services/shopify-product-configurators/index.html",
    path: "/services/shopify-product-configurators",
    canonical: "https://www.syedghous.com/services/shopify-product-configurators",
    titleIncludes: "Shopify Product Configurator Development",
    noscript: true,
    h1: "Custom Shopify Product Configurator Development",
    breadcrumb: true,
  },
  {
    file: "dist/services/react-development/index.html",
    path: "/services/react-development",
    canonical: "https://www.syedghous.com/services/react-development",
    titleIncludes: "React Frontend Developer | Custom React Development",
    noscript: true,
    h1: "React frontends for SaaS, dashboards, and custom apps",
    breadcrumb: true,
  },
  {
    file: "dist/projects/mirror-configurator/index.html",
    path: "/projects/mirror-configurator",
    canonical: "https://www.syedghous.com/projects/mirror-configurator",
    titleIncludes: "Spiegelmax Mirror Configurator | Shopify Plus",
    noscript: true,
    h1: "Spiegelmax Mirror Configurator (Shopify Plus)",
    breadcrumb: true,
  },
  {
    file: "dist/projects/curricula/index.html",
    path: "/projects/curricula",
    canonical: "https://www.syedghous.com/projects/curricula",
    titleIncludes: "Curricula Resume Builder (React, Redux, DOCX)",
    noscript: true,
    h1: "Curricula — Europass & Harvard Resume Builder",
    breadcrumb: true,
  },
  {
    file: "dist/projects/brief-forge/index.html",
    path: "/projects/brief-forge",
    canonical: "https://www.syedghous.com/projects/brief-forge",
    titleIncludes: "Brief Forge — React + Gemini Project Brief Generator",
    noscript: true,
    h1: "Brief Forge",
    breadcrumb: true,
  },
  {
    file: "dist/projects/page-pulse/index.html",
    path: "/projects/page-pulse",
    canonical: "https://www.syedghous.com/projects/page-pulse",
    titleIncludes: "Page Pulse — React PageSpeed Insights Checker",
    noscript: true,
    h1: "Page Pulse",
    breadcrumb: true,
  },
  {
    file: "dist/projects/import-pilot/index.html",
    path: "/projects/import-pilot",
    canonical: "https://www.syedghous.com/projects/import-pilot",
    titleIncludes: "import-pilot | AST Import CLI",
    noscript: true,
    h1: "import-pilot",
    breadcrumb: true,
  },
  {
    file: "dist/projects/mini-rte/index.html",
    path: "/projects/mini-rte",
    canonical: "https://www.syedghous.com/projects/mini-rte",
    titleIncludes: "mini-rte | Minimal React Rich Text Editor",
    noscript: true,
    h1: "mini-rte",
    breadcrumb: true,
  },
];

const REDIRECTED_PATHS = [
  "/shopify-development",
  "/shopify-product-configurators",
];

function getAttr(html, regex, label) {
  const match = html.match(regex);
  if (!match) {
    throw new Error(`Missing ${label}`);
  }
  return match[1];
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function distFileForPath(pathname) {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean === "/") {
    return join(rootDir, "dist", "index.html");
  }
  return join(rootDir, "dist", ...clean.replace(/^\//, "").split("/"), "index.html");
}

function extractNoscript(html) {
  const match = html.match(/<noscript>([\s\S]*?)<\/noscript>/i);
  return match ? match[1] : "";
}

function extractInternalHrefs(html) {
  return [...html.matchAll(/\shref=["']([^"']+)["']/gi)]
    .map((match) => match[1])
    .filter((href) => href.startsWith("/") && !href.startsWith("//"));
}

let failed = false;
const titles = new Map();
const descriptions = new Map();

for (const expectation of expectations) {
  const html = readFileSync(join(rootDir, expectation.file), "utf8");
  const shareImage = getShareImage(expectation.path);
  let canonical;
  let title;
  let description;

  try {
    const canonicalCount = (html.match(/rel=["']canonical["']/gi) || []).length;
    canonical = getAttr(
      html,
      /rel=["']canonical["'][^>]*href=["']([^"']+)["']/i,
      `canonical in ${expectation.file}`,
    );
    title = decodeHtml(
      getAttr(html, /<title>([^<]*)<\/title>/i, `title in ${expectation.file}`),
    );
    description = decodeHtml(
      getAttr(
        html,
        /name=["']description["'][^>]*content=["']([^"']*)["']/i,
        `description in ${expectation.file}`,
      ),
    );
    const ogUrl = getAttr(
      html,
      /property=["']og:url["'][^>]*content=["']([^"']*)["']/i,
      `og:url in ${expectation.file}`,
    );
    const ogTitle = decodeHtml(
      getAttr(
        html,
        /property=["']og:title["'][^>]*content=["']([^"']*)["']/i,
        `og:title in ${expectation.file}`,
      ),
    );
    const ogDescription = decodeHtml(
      getAttr(
        html,
        /property=["']og:description["'][^>]*content=["']([^"']*)["']/i,
        `og:description in ${expectation.file}`,
      ),
    );
    const twitterTitle = decodeHtml(
      getAttr(
        html,
        /name=["']twitter:title["'][^>]*content=["']([^"']*)["']/i,
        `twitter:title in ${expectation.file}`,
      ),
    );
    const twitterDescription = decodeHtml(
      getAttr(
        html,
        /name=["']twitter:description["'][^>]*content=["']([^"']*)["']/i,
        `twitter:description in ${expectation.file}`,
      ),
    );
    const ogImage = getAttr(
      html,
      /property=["']og:image["'][^>]*content=["']([^"']*)["']/i,
      `og:image in ${expectation.file}`,
    );
    const ogImageAlt = decodeHtml(
      getAttr(
        html,
        /property=["']og:image:alt["'][^>]*content=["']([^"']*)["']/i,
        `og:image:alt in ${expectation.file}`,
      ),
    );
    const ogImageWidth = getAttr(
      html,
      /property=["']og:image:width["'][^>]*content=["']([^"']*)["']/i,
      `og:image:width in ${expectation.file}`,
    );
    const ogImageHeight = getAttr(
      html,
      /property=["']og:image:height["'][^>]*content=["']([^"']*)["']/i,
      `og:image:height in ${expectation.file}`,
    );
    const twitterImage = getAttr(
      html,
      /name=["']twitter:image["'][^>]*content=["']([^"']*)["']/i,
      `twitter:image in ${expectation.file}`,
    );
    const twitterImageAlt = decodeHtml(
      getAttr(
        html,
        /name=["']twitter:image:alt["'][^>]*content=["']([^"']*)["']/i,
        `twitter:image:alt in ${expectation.file}`,
      ),
    );
    const twitterCard = getAttr(
      html,
      /name=["']twitter:card["'][^>]*content=["']([^"']*)["']/i,
      `twitter:card in ${expectation.file}`,
    );
    const robots = getAttr(
      html,
      /name=["']robots["'][^>]*content=["']([^"']*)["']/i,
      `robots in ${expectation.file}`,
    );
    const noscript = extractNoscript(html);
    const noscriptH1 = noscript.match(/<h1>([^<]*)<\/h1>/i)?.[1] || "";
    const assetScript = /src=["']\/assets\/[^"']+\.js["']/i.test(html);

    const checks = [
      ["canonicalCount", canonicalCount === 1],
      ["canonical", canonical === expectation.canonical],
      ["canonical host", canonical.startsWith(`${CANONICAL_HOST}/`) || canonical === `${CANONICAL_HOST}/`],
      ["og:url", ogUrl === expectation.canonical],
      ["titleIncludes", title.includes(expectation.titleIncludes)],
      ["title non-empty", Boolean(title.trim())],
      ["og:title matches title", ogTitle === title],
      ["twitter:title matches title", twitterTitle === title],
      ["description non-empty", Boolean(description.trim())],
      ["og:description matches", ogDescription === description],
      ["twitter:description matches", twitterDescription === description],
      ["og:image", ogImage === shareImage.url],
      ["og:image:alt", ogImageAlt === shareImage.alt],
      ["og:image:width", ogImageWidth === String(shareImage.width)],
      ["og:image:height", ogImageHeight === String(shareImage.height)],
      ["twitter:image", twitterImage === shareImage.url],
      ["twitter:image:alt", twitterImageAlt === shareImage.alt],
      ["twitter:card", twitterCard === "summary_large_image"],
      ["robots indexable", /index,\s*follow/i.test(robots) && !/noindex/i.test(robots)],
      ["asset script present", assetScript],
      ["lang=en", /<html[^>]*lang=["']en["']/i.test(html)],
      ["noscript", !expectation.noscript || /<noscript>/i.test(html)],
      ["noscript not empty", !expectation.noscript || noscript.replace(/<[^>]+>/g, "").trim().length > 40],
      ["noscript h1", !expectation.h1 || decodeHtml(noscriptH1) === expectation.h1],
      ["breadcrumb", !expectation.breadcrumb || html.includes("BreadcrumbList")],
      ["webpage jsonld", html.includes('"@type":"WebPage"') || html.includes('"@type": "WebPage"')],
      ["font preload", /rel=["']preload["'][^>]*as=["']font["']/i.test(html)],
    ];

    if (titles.has(title)) {
      checks.push([`duplicate title also on ${titles.get(title)}`, false]);
    } else {
      titles.set(title, expectation.file);
    }

    if (descriptions.has(description)) {
      checks.push([`duplicate description also on ${descriptions.get(description)}`, false]);
    } else {
      descriptions.set(description, expectation.file);
    }

    const failures = checks.filter(([, ok]) => !ok).map(([name]) => name);

    if (failures.length) {
      failed = true;
      console.error(`FAIL ${expectation.file}: ${failures.join(", ")}`);
      console.error({ canonical, title, description: description.slice(0, 80) });
    } else {
      console.log(`OK   ${expectation.file}`);
      console.log(`     canonical=${canonical}`);
      console.log(`     title=${title}`);
    }
  } catch (error) {
    failed = true;
    console.error(`FAIL ${expectation.file}: ${error.message}`);
  }
}

{
  const html = readFileSync(join(rootDir, "dist/404.html"), "utf8");
  const noscript = extractNoscript(html);
  const checks = [
    ["no canonical", !/rel=["']canonical["']/i.test(html)],
    ["no og:url", !/property=["']og:url["']/i.test(html)],
    ["noindex", /content=["']noindex,\s*follow["']/i.test(html)],
    ["title", /<title>Page not found \| Syed Ghous<\/title>/i.test(html)],
    ["absolute assets", /src=["']\/assets\/[^"']+\.js["']/i.test(html)],
    ["root div", /id=["']root["']/.test(html)],
    ["no JSON-LD", !/application\/ld\+json/i.test(html)],
    ["noscript", /<noscript>/i.test(html)],
    ["noscript h1", noscript.includes("This page isn’t available.")],
  ];
  const failures = checks.filter(([, ok]) => !ok).map(([name]) => name);
  if (failures.length) {
    failed = true;
    console.error(`FAIL dist/404.html: ${failures.join(", ")}`);
  } else {
    console.log("OK   dist/404.html");
  }
}

{
  const sitemap = readFileSync(join(rootDir, "dist", "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const unique = new Set(locs);
  const expectedCanonicals = expectations.map((item) => item.canonical);

  const sitemapChecks = [
    ["sitemap has 15 urls", locs.length === 15],
    ["no duplicate sitemap urls", unique.size === locs.length],
    [
      "every indexable route is listed",
      expectedCanonicals.every((url) => unique.has(url)),
    ],
    [
      "sitemap urls match canonicals",
      locs.every((url) => expectedCanonicals.includes(url)),
    ],
    [
      "canonical host only",
      locs.every((url) => url.startsWith(`${CANONICAL_HOST}/`) || url === `${CANONICAL_HOST}/`),
    ],
    [
      "no redirected urls",
      REDIRECTED_PATHS.every(
        (path) => !locs.includes(`${CANONICAL_HOST}${path}`),
      ),
    ],
    [
      "sitemap files exist",
      locs.every((url) => {
        const pathname = url.replace(CANONICAL_HOST, "") || "/";
        return existsSync(distFileForPath(pathname));
      }),
    ],
  ];

  const failures = sitemapChecks.filter(([, ok]) => !ok).map(([name]) => name);
  if (failures.length) {
    failed = true;
    console.error(`FAIL sitemap.xml: ${failures.join(", ")}`);
    console.error({ locs });
  } else {
    console.log("OK   dist/sitemap.xml");
  }
}

{
  const robots = readFileSync(join(rootDir, "dist", "robots.txt"), "utf8");
  const checks = [
    ["allows crawling", /Allow:\s*\//i.test(robots)],
    ["sitemap points to www", robots.includes("Sitemap: https://www.syedghous.com/sitemap.xml")],
    ["no Disallow of public routes", !/Disallow:\s*\/(projects|services|case-study)/i.test(robots)],
  ];
  const failures = checks.filter(([, ok]) => !ok).map(([name]) => name);
  if (failures.length) {
    failed = true;
    console.error(`FAIL dist/robots.txt: ${failures.join(", ")}`);
  } else {
    console.log("OK   dist/robots.txt");
  }
}

{
  const broken = [];
  for (const expectation of [...expectations, { file: "dist/404.html" }]) {
    const html = readFileSync(join(rootDir, expectation.file), "utf8");
    const noscript = extractNoscript(html);
    for (const href of extractInternalHrefs(noscript)) {
      const pathname = href.split("#")[0].split("?")[0] || "/";
      if (pathname === "/") {
        continue;
      }
      if (!existsSync(distFileForPath(pathname))) {
        broken.push(`${expectation.file} -> ${href}`);
      }
    }
  }

  if (broken.length) {
    failed = true;
    console.error(`FAIL broken noscript links: ${broken.join(", ")}`);
  } else {
    console.log("OK   noscript internal links resolve to generated routes");
  }
}

{
  const vercel = JSON.parse(readFileSync(join(rootDir, "vercel.json"), "utf8"));
  const rewrites = vercel.rewrites || [];
  const hasCatchAll = rewrites.some(
    (rule) =>
      rule.source === "/(.*)" &&
      (rule.destination === "/index.html" || rule.destination === "index.html"),
  );
  if (hasCatchAll) {
    failed = true;
    console.error("FAIL vercel.json still contains catch-all rewrite to index.html");
  } else {
    console.log("OK   vercel.json has no catch-all SPA rewrite");
  }
}

if (failed) {
  process.exit(1);
}

console.log("All route HTML files verified.");
