import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  caseStudyLandingPages,
  seo,
  siteConfig,
} from "../../../utils/constant.jsx";

export function CaseStudiesPage() {
  useDocumentTitle(
    seo.caseStudies.title,
    seo.caseStudies.description,
    seo.caseStudies.path,
  );

  const jsonLd = useMemo(() => {
    const canonical = `${siteConfig.url}${seo.caseStudies.path}`;
    const crumbs = routeBreadcrumbs[seo.caseStudies.path];

    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      name: seo.caseStudies.title,
      description: seo.caseStudies.description,
      url: canonical,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      ...(crumbs
        ? { breadcrumb: toBreadcrumbList(siteConfig.url, crumbs) }
        : {}),
    };
  }, []);

  useJsonLd("case-studies-hub-jsonld", jsonLd);

  return (
    <>
      <section className="section page-hero services-page-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.caseStudies.path]} />
            <p className="eyebrow">Case studies</p>
            <h1>Engineering stories behind the work I shipped.</h1>
            <p>
              Project pages list what shipped. These case studies cover ownership,
              architecture decisions, and how the systems evolved — choose the
              story that matches the problem you care about.
            </p>
            <ul className="services-chooser">
              <li>
                <strong>Spiegelmax</strong> — Shopify Plus configurator frontend
                from ~14 templates to 72 live in production.
              </li>
              <li>
                <strong>Curricula</strong> — local-first React resume SPA with
                Europass/Harvard preview parity and Word export.
              </li>
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="section services-page-section">
        <Container>
          <div className="services-page-grid">
            {caseStudyLandingPages.map((study, index) => (
              <article className="service-card services-page-card" key={study.id}>
                <span className="service-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{study.title}</h2>
                <p>{study.description}</p>
                {study.highlights?.length ? (
                  <ul>
                    {study.highlights.map((highlight) => (
                      <li key={highlight}>
                        <FiCheckCircle aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Link
                  aria-label={`Read the ${study.title} case study`}
                  className="text-link service-card__link"
                  to={study.href}
                >
                  Read case study <FiArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="services-page-cta">
            <p>
              Prefer the shipping checklist first? Start on{" "}
              <Link className="text-link" to="/projects">
                projects
              </Link>
              , then come back for the engineering depth.
            </p>
            <Button to="/#contact">Start a conversation</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
