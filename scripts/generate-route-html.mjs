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

function applyRouteMeta(html, page) {
  let next = html;

  next = replaceTitle(next, page.title);

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']description["'][^>]*content=["'])([^"']*)(["'])/i,
    page.description,
    "meta description",
  );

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

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*property=["']og:title["'][^>]*content=["'])([^"']*)(["'])/i,
    page.title,
    "og:title",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*property=["']og:description["'][^>]*content=["'])([^"']*)(["'])/i,
    page.description,
    "og:description",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']twitter:title["'][^>]*content=["'])([^"']*)(["'])/i,
    page.title,
    "twitter:title",
  );

  next = replaceAttrValue(
    next,
    /(<meta\s[^>]*name=["']twitter:description["'][^>]*content=["'])([^"']*)(["'])/i,
    page.description,
    "twitter:description",
  );

  const canonicalCount = (next.match(/rel=["']canonical["']/gi) || []).length;
  if (canonicalCount !== 1) {
    throw new Error(
      `Expected exactly one canonical for ${page.path}, found ${canonicalCount}`,
    );
  }

  return next;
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

  for (const page of pages) {
    const html = applyRouteMeta(templateHtml, page);
    const outputPath = outputPathForRoute(page.path);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, html, "utf8");
    console.log(`Wrote ${page.path} -> ${outputPath.replace(rootDir, ".")}`);
  }

  console.log(`Generated ${pages.length} route HTML files.`);
}

main();
