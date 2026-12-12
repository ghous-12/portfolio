import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const distIndexPath = join(rootDir, "dist", "index.html");
const constantPath = join(rootDir, "src", "utils", "constant.jsx");

const PROJECT_IDS = [
  "mirror-configurator",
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
    new RegExp(`${key}:\\s*\\{([\\s\\S]*?)\\n\\s*\\},?`),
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

function extractProject(source, projectId) {
  const match = source.match(
    new RegExp(
      `id:\\s*"${projectId}"[\\s\\S]*?title:\\s*"((?:\\\\.|[^"\\\\])*)"[\\s\\S]*?shortDescription:\\s*"((?:\\\\.|[^"\\\\])*)"`,
    ),
  );

  if (!match) {
    throw new Error(`Could not find project metadata for ${projectId}`);
  }

  return {
    id: projectId,
    title: unescapeJsString(match[1]),
    shortDescription: unescapeJsString(match[2]),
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
  const caseStudyBlock = extractNamedChildBlock(seoBlock, "caseStudy");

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
      path: extractStringProp(caseStudyBlock, "path"),
      title: extractStringProp(caseStudyBlock, "title"),
      description: resolveSeoDescription(caseStudyBlock, siteDescription),
    },
  ];

  for (const projectId of PROJECT_IDS) {
    const project = extractProject(constantSource, projectId);
    pages.push({
      path: `/projects/${project.id}`,
      title: `${project.title} | Syed Ghous`,
      description: project.shortDescription,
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
