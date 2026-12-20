import { useCallback, useMemo, useState } from "react";
import { Container } from "../../shared/Container.jsx";
import { CaseStudyArchitecture } from "../case-study/CaseStudyArchitecture.jsx";
import { CaseStudyAside } from "../case-study/CaseStudyAside.jsx";
import { CaseStudyChallenge } from "../case-study/CaseStudyChallenge.jsx";
import { CaseStudyCta } from "../case-study/CaseStudyCta.jsx";
import { CaseStudyEngineering } from "../case-study/CaseStudyEngineering.jsx";
import { CaseStudyEvolution } from "../case-study/CaseStudyEvolution.jsx";
import { CaseStudyHero } from "../case-study/CaseStudyHero.jsx";
import { CaseStudyLightbox } from "../case-study/CaseStudyLightbox.jsx";
import { CaseStudyOutcomes } from "../case-study/CaseStudyOutcomes.jsx";
import { CaseStudyStats } from "../case-study/CaseStudyStats.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { spiegelmaxCaseStudy } from "../../../utils/caseStudy.jsx";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import { seo, siteConfig } from "../../../utils/constant.jsx";

export function CaseStudyPage({
  study = spiegelmaxCaseStudy,
  pageSeo = seo.spiegelmaxCaseStudy,
  aboutName = "Spiegelmax configurator case study",
  jsonLdId = "case-study-jsonld",
}) {
  const [activeStage, setActiveStage] = useState(null);

  useDocumentTitle(pageSeo.title, pageSeo.description, pageSeo.path);

  const jsonLd = useMemo(() => {
    const canonical = `${siteConfig.url}${pageSeo.path}`;
    const crumbs = routeBreadcrumbs[pageSeo.path];

    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      name: pageSeo.title,
      description: pageSeo.description,
      url: canonical,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "CreativeWork",
        name: aboutName,
        url: canonical,
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      ...(crumbs
        ? { breadcrumb: toBreadcrumbList(siteConfig.url, crumbs) }
        : {}),
    };
  }, [aboutName, pageSeo.description, pageSeo.path, pageSeo.title]);

  useJsonLd(jsonLdId, jsonLd);

  const closeLightbox = useCallback(() => setActiveStage(null), []);

  return (
    <>
      <div id="top">
        <CaseStudyHero breadcrumbPath={pageSeo.path} study={study} />
        <CaseStudyStats stats={study.stats} />

        <section className="section case-article-section">
          <Container className="case-layout">
            <article className="case-article">
              <CaseStudyChallenge challenge={study.challenge} />
              <CaseStudyEvolution
                evolution={study.evolution}
                onOpenStage={setActiveStage}
              />
              <CaseStudyEngineering engineering={study.engineering} />
              <CaseStudyArchitecture architecture={study.architecture} />
              <CaseStudyOutcomes outcomes={study.outcomes} />
            </article>

            <CaseStudyAside
              factNote={study.factNote}
              facts={study.facts}
              toc={study.toc}
            />
          </Container>
        </section>

        <CaseStudyCta cta={study.cta} />
      </div>

      <CaseStudyLightbox stage={activeStage} onClose={closeLightbox} />
    </>
  );
}
