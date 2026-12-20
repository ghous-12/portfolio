import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

const expectations = [
  {
    file: "dist/index.html",
    canonical: "https://www.syedghous.com/",
    titleIncludes: "Syed Ghous | Software Engineer",
  },
  {
    file: "dist/projects/index.html",
    canonical: "https://www.syedghous.com/projects",
    titleIncludes: "Projects | Shopify Configurator",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/case-study/index.html",
    canonical: "https://www.syedghous.com/case-study",
    titleIncludes: "Case Studies | Spiegelmax",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/case-study/spiegelmax/index.html",
    canonical: "https://www.syedghous.com/case-study/spiegelmax",
    titleIncludes: "Spiegelmax Case Study | From 14 to 72",
    ogImage: "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/case-study/curricula/index.html",
    canonical: "https://www.syedghous.com/case-study/curricula",
    titleIncludes: "Curricula Case Study | Word-First Resume SPA",
    ogImage: "https://www.syedghous.com/curricula/cover.png",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/services/index.html",
    canonical: "https://www.syedghous.com/services",
    titleIncludes: "Services | React, Shopify",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/services/shopify-development/index.html",
    canonical: "https://www.syedghous.com/services/shopify-development",
    titleIncludes: "Shopify Developer | Shopify Plus",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/services/shopify-product-configurators/index.html",
    canonical: "https://www.syedghous.com/services/shopify-product-configurators",
    titleIncludes: "Shopify Product Configurator Development",
    ogImage: "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/services/react-development/index.html",
    canonical: "https://www.syedghous.com/services/react-development",
    titleIncludes: "React Frontend Developer | Custom React Development",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/mirror-configurator/index.html",
    canonical: "https://www.syedghous.com/projects/mirror-configurator",
    titleIncludes: "Spiegelmax Mirror Configurator | Shopify Plus",
    ogImage: "https://www.syedghous.com/spiegelmax/Spiegelmax-1.webp",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/curricula/index.html",
    canonical: "https://www.syedghous.com/projects/curricula",
    titleIncludes: "Curricula Resume Builder (React, Redux, DOCX)",
    ogImage: "https://www.syedghous.com/curricula/cover.png",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/brief-forge/index.html",
    canonical: "https://www.syedghous.com/projects/brief-forge",
    titleIncludes: "Brief Forge — React + Gemini Project Brief Generator",
    ogImage: "https://www.syedghous.com/brief-forge/cover.png",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/page-pulse/index.html",
    canonical: "https://www.syedghous.com/projects/page-pulse",
    titleIncludes: "Page Pulse — React PageSpeed Insights Checker",
    ogImage: "https://www.syedghous.com/page-pulse/cover.png",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/import-pilot/index.html",
    canonical: "https://www.syedghous.com/projects/import-pilot",
    titleIncludes: "import-pilot | AST Import CLI",
    ogImage: "https://www.syedghous.com/import-pilot/import-pilot-1.webp",
    noscript: true,
    breadcrumb: true,
  },
  {
    file: "dist/projects/mini-rte/index.html",
    canonical: "https://www.syedghous.com/projects/mini-rte",
    titleIncludes: "mini-rte | Minimal React Rich Text Editor",
    ogImage: "https://www.syedghous.com/mini-rte/mini-rte-4.webp",
    noscript: true,
    breadcrumb: true,
  },
];

function getAttr(html, regex, label) {
  const match = html.match(regex);
  if (!match) {
    throw new Error(`Missing ${label}`);
  }
  return match[1];
}

let failed = false;

for (const expectation of expectations) {
  const html = readFileSync(join(rootDir, expectation.file), "utf8");
  const canonicalCount = (html.match(/rel=["']canonical["']/gi) || []).length;
  const canonical = getAttr(
    html,
    /rel=["']canonical["'][^>]*href=["']([^"']+)["']/i,
    `canonical in ${expectation.file}`,
  );
  const title = getAttr(html, /<title>([^<]*)<\/title>/i, `title in ${expectation.file}`);
  const description = getAttr(
    html,
    /name=["']description["'][^>]*content=["']([^"']*)["']/i,
    `description in ${expectation.file}`,
  );
  const ogUrl = getAttr(
    html,
    /property=["']og:url["'][^>]*content=["']([^"']*)["']/i,
    `og:url in ${expectation.file}`,
  );
  const ogTitle = getAttr(
    html,
    /property=["']og:title["'][^>]*content=["']([^"']*)["']/i,
    `og:title in ${expectation.file}`,
  );
  const ogDescription = getAttr(
    html,
    /property=["']og:description["'][^>]*content=["']([^"']*)["']/i,
    `og:description in ${expectation.file}`,
  );
  const twitterTitle = getAttr(
    html,
    /name=["']twitter:title["'][^>]*content=["']([^"']*)["']/i,
    `twitter:title in ${expectation.file}`,
  );
  const twitterDescription = getAttr(
    html,
    /name=["']twitter:description["'][^>]*content=["']([^"']*)["']/i,
    `twitter:description in ${expectation.file}`,
  );
  const ogImage = getAttr(
    html,
    /property=["']og:image["'][^>]*content=["']([^"']*)["']/i,
    `og:image in ${expectation.file}`,
  );
  const assetScript = /src=["']\/assets\/[^"']+\.js["']/i.test(html);

  const checks = [
    ["canonicalCount", canonicalCount === 1],
    ["canonical", canonical === expectation.canonical],
    ["og:url", ogUrl === expectation.canonical],
    ["titleIncludes", title.includes(expectation.titleIncludes)],
    ["og:title matches title", ogTitle === title],
    ["twitter:title matches title", twitterTitle === title],
    ["description non-empty", Boolean(description)],
    ["og:description matches", ogDescription === description],
    ["twitter:description matches", twitterDescription === description],
    [
      "og:image",
      ogImage ===
        (expectation.ogImage ||
          "https://www.syedghous.com/profile/portrait.png"),
    ],
    ["asset script present", assetScript],
    ["noindex absent", !/content=["']noindex/i.test(html)],
    ["noscript", !expectation.noscript || /<noscript>/i.test(html)],
    [
      "breadcrumb",
      !expectation.breadcrumb || html.includes("BreadcrumbList"),
    ],
  ];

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
}

{
  const html = readFileSync(join(rootDir, "dist/404.html"), "utf8");
  const checks = [
    ["no canonical", !/rel=["']canonical["']/i.test(html)],
    ["noindex", /content=["']noindex,\s*follow["']/i.test(html)],
    ["title", /<title>Page not found \| Syed Ghous<\/title>/i.test(html)],
    ["absolute assets", /src=["']\/assets\/[^"']+\.js["']/i.test(html)],
    ["root div", /id=["']root["']/.test(html)],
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
