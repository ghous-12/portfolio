import { About } from "../home/About.jsx";
import { Contact } from "../home/Contact.jsx";
import { Education } from "../home/Education.jsx";
import { Experience } from "../home/Experience.jsx";
import { FeaturedProjects } from "../home/FeaturedProjects.jsx";
import { Hero } from "../home/Hero.jsx";
import { Services } from "../home/Services.jsx";
import { SkillsTabs } from "../home/SkillsTabs.jsx";
import { useMemo } from "react";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { seo, siteConfig } from "../../../utils/constant.jsx";

export function HomePage() {
  useDocumentTitle(seo.home.title, seo.home.description, seo.home.path);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}/#webpage`,
      name: seo.home.title,
      description: seo.home.description,
      url: `${siteConfig.url}/`,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#person`,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
    }),
    [],
  );

  useJsonLd("home-webpage-jsonld", jsonLd);

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Experience />
      <Services />
      <About />
      <SkillsTabs />
      <Education />
      <Contact />
    </>
  );
}
