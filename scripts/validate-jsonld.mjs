import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

const routes = [
  { file: "dist/index.html", path: "/", breadcrumb: false, aboutType: null },
  { file: "dist/projects/index.html", path: "/projects", breadcrumb: true },
  { file: "dist/case-study/index.html", path: "/case-study", breadcrumb: true },
  {
    file: "dist/case-study/spiegelmax/index.html",
    path: "/case-study/spiegelmax",
    breadcrumb: true,
    aboutType: "CreativeWork",
  },
  {
    file: "dist/case-study/curricula/index.html",
    path: "/case-study/curricula",
    breadcrumb: true,
    aboutType: "CreativeWork",
  },
  {
    file: "dist/services/index.html",
    path: "/services",
    breadcrumb: true,
    aboutType: "Service",
  },
  {
    file: "dist/services/shopify-development/index.html",
    path: "/services/shopify-development",
    breadcrumb: true,
    aboutType: "Service",
  },
  {
    file: "dist/services/shopify-product-configurators/index.html",
    path: "/services/shopify-product-configurators",
    breadcrumb: true,
    aboutType: "Service",
  },
  {
    file: "dist/services/react-development/index.html",
    path: "/services/react-development",
    breadcrumb: true,
    aboutType: "Service",
  },
  {
    file: "dist/projects/mirror-configurator/index.html",
    path: "/projects/mirror-configurator",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
  {
    file: "dist/projects/curricula/index.html",
    path: "/projects/curricula",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
  {
    file: "dist/projects/brief-forge/index.html",
    path: "/projects/brief-forge",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
  {
    file: "dist/projects/page-pulse/index.html",
    path: "/projects/page-pulse",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
  {
    file: "dist/projects/import-pilot/index.html",
    path: "/projects/import-pilot",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
  {
    file: "dist/projects/mini-rte/index.html",
    path: "/projects/mini-rte",
    breadcrumb: true,
    aboutType: "SoftwareApplication",
  },
];

function parseJsonLdScripts(html, file) {
  const matches = [
    ...html.matchAll(/<script type="application\/ld\+json"(?: id="[^"]+")?>([\s\S]*?)<\/script>/g),
  ];

  return matches.map((match, index) => {
    try {
      return JSON.parse(match[1]);
    } catch (error) {
      throw new Error(`Invalid JSON-LD in ${file} script ${index + 1}: ${error.message}`);
    }
  });
}

function collectNodes(payload) {
  if (Array.isArray(payload["@graph"])) {
    return payload["@graph"];
  }
  return [payload];
}

function canonicalFor(path) {
  return path === "/"
    ? "https://www.syedghous.com/"
    : `https://www.syedghous.com${path}`;
}

let failed = false;

{
  const html = readFileSync(join(rootDir, "dist/index.html"), "utf8");
  const payloads = parseJsonLdScripts(html, "dist/index.html");
  const nodes = payloads.flatMap(collectNodes);
  const person = nodes.find((node) => node["@type"] === "Person");
  const website = nodes.find((node) => node["@type"] === "WebSite");
  const webpage = nodes.find((node) => node["@type"] === "WebPage");

  const required = {
    scriptCount: payloads.length === 2,
    person: Boolean(person),
    website: Boolean(website),
    webpage: Boolean(webpage),
    personId: person?.["@id"] === "https://www.syedghous.com/#person",
    websiteId: website?.["@id"] === "https://www.syedghous.com/#website",
    webpageId: webpage?.["@id"] === "https://www.syedghous.com/#webpage",
    personName: person?.name === "Syed Ghous Mohiuddin",
    alternateName: person?.alternateName === "Syed Ghous",
    personImage:
      person?.image === "https://www.syedghous.com/profile/portrait.png",
    homeLocation:
      person?.homeLocation?.["@type"] === "Place" &&
      person?.homeLocation?.name === "Karachi, Pakistan",
    personUrl: person?.url === "https://www.syedghous.com/",
    websiteUrl: website?.url === "https://www.syedghous.com/",
    webpageUrl: webpage?.url === "https://www.syedghous.com/",
    webpagePartOf: webpage?.isPartOf?.["@id"] === "https://www.syedghous.com/#website",
    linkedIn: person?.sameAs?.includes("https://www.linkedin.com/in/syed-ghous-dev/"),
    github: person?.sameAs?.includes("https://github.com/ghous-12"),
    author: website?.author?.["@id"] === "https://www.syedghous.com/#person",
    publisher: website?.publisher?.["@id"] === "https://www.syedghous.com/#person",
    language: website?.inLanguage === "en",
    configurators: person?.knowsAbout?.includes("Custom Product Configurators"),
    noRatings: !JSON.stringify(payloads).includes("aggregateRating"),
    noReviews: !JSON.stringify(payloads).includes('"Review"'),
  };

  const failures = Object.entries(required)
    .filter(([, ok]) => !ok)
    .map(([key]) => key);

  if (failures.length) {
    failed = true;
    console.error("FAIL dist/index.html JSON-LD:", failures.join(", "));
  } else {
    console.log("OK   dist/index.html JSON-LD Person, WebSite, WebPage");
  }
}

for (const route of routes.filter((item) => item.path !== "/")) {
  try {
    const html = readFileSync(join(rootDir, route.file), "utf8");
    const payloads = parseJsonLdScripts(html, route.file);
    const nodes = payloads.flatMap(collectNodes);
    const persons = nodes.filter((node) => node["@type"] === "Person");
    const websites = nodes.filter((node) => node["@type"] === "WebSite");
    const webpages = nodes.filter((node) => node["@type"] === "WebPage");
    const webpage = webpages[0];
    const canonical = canonicalFor(route.path);
    const ids = nodes.map((node) => node["@id"]).filter(Boolean);
    const uniqueIds = new Set(ids);

    const checks = [
      ["two JSON-LD scripts", payloads.length === 2],
      ["one Person", persons.length === 1],
      ["one WebSite", websites.length === 1],
      ["one WebPage", webpages.length === 1],
      ["no homepage webpage id", !nodes.some((node) => node["@id"] === "https://www.syedghous.com/#webpage")],
      ["webpage url", webpage?.url === canonical],
      ["webpage id", webpage?.["@id"] === `${canonical}#webpage`],
      ["canonical host", String(webpage?.url || "").startsWith("https://www.syedghous.com")],
      ["unique node ids", uniqueIds.size === ids.length],
      [
        "breadcrumb",
        !route.breadcrumb || webpage?.breadcrumb?.["@type"] === "BreadcrumbList",
      ],
      [
        "breadcrumb urls",
        !route.breadcrumb ||
          webpage.breadcrumb.itemListElement.every((item) =>
            String(item.item).startsWith("https://www.syedghous.com"),
          ),
      ],
      [
        "about type",
        !route.aboutType || webpage?.about?.["@type"] === route.aboutType,
      ],
      ["no ratings", !JSON.stringify(payloads).includes("aggregateRating")],
    ];

    const failures = checks.filter(([, ok]) => !ok).map(([name]) => name);
    if (failures.length) {
      failed = true;
      console.error(`FAIL ${route.file} JSON-LD: ${failures.join(", ")}`);
    } else {
      console.log(`OK   ${route.file} JSON-LD`);
    }
  } catch (error) {
    failed = true;
    console.error(`FAIL ${route.file} JSON-LD: ${error.message}`);
  }
}

{
  const html = readFileSync(join(rootDir, "dist/404.html"), "utf8");
  if (/application\/ld\+json/i.test(html)) {
    failed = true;
    console.error("FAIL dist/404.html still contains JSON-LD");
  } else {
    console.log("OK   dist/404.html has no JSON-LD");
  }
}

if (failed) {
  process.exit(1);
}

console.log("JSON-LD validation passed for homepage, inner routes, and 404.");
