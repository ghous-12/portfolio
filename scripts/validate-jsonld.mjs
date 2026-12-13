import { readFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");
const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];

if (matches.length !== 1) {
  console.error(`Expected 1 JSON-LD script, found ${matches.length}`);
  process.exit(1);
}

const data = JSON.parse(matches[0][1]);
const graph = data["@graph"];

if (!Array.isArray(graph) || graph.length !== 2) {
  console.error("Expected @graph with Person and WebSite");
  process.exit(1);
}

const person = graph.find((node) => node["@type"] === "Person");
const website = graph.find((node) => node["@type"] === "WebSite");

if (!person || !website) {
  console.error("Missing Person or WebSite node");
  process.exit(1);
}

const required = {
  personId: person["@id"] === "https://www.syedghous.com/#person",
  websiteId: website["@id"] === "https://www.syedghous.com/#website",
  personName: person.name === "Syed Ghous Mohiuddin",
  alternateName: person.alternateName === "Syed Ghous",
  personImage:
    person.image === "https://www.syedghous.com/profile/portrait.png",
  homeLocation:
    person.homeLocation?.["@type"] === "Place" &&
    person.homeLocation?.name === "Karachi, Pakistan",
  personUrl: person.url === "https://www.syedghous.com/",
  websiteUrl: website.url === "https://www.syedghous.com/",
  linkedIn: person.sameAs?.includes("https://www.linkedin.com/in/syed-ghous-dev/"),
  github: person.sameAs?.includes("https://github.com/ghous-12"),
  author: website.author?.["@id"] === "https://www.syedghous.com/#person",
  publisher: website.publisher?.["@id"] === "https://www.syedghous.com/#person",
  language: website.inLanguage === "en",
};

const failed = Object.entries(required).filter(([, ok]) => !ok);

if (failed.length) {
  console.error("Validation failed:", failed.map(([key]) => key));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      scriptCount: matches.length,
      types: graph.map((node) => node["@type"]),
      sameAs: person.sameAs,
      knowsAboutCount: person.knowsAbout.length,
    },
    null,
    2,
  ),
);
