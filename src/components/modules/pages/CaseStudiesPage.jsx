import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { ProjectArtwork } from "../projects/ProjectCard.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  caseStudyLandingPages,
  projects,
  seo,
  siteConfig,
} from "../../../utils/constant.jsx";

const studyCovers = {
  spiegelmax: "mirror-configurator",
  curricula: "curricula",
};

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
      <section className="section page-hero page-hero--compact case-studies-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.caseStudies.path]} />
            <h1>Ownership, architecture, and how the systems evolved.</h1>
            <p>
              Two deep engineering stories — open the one that matches the
              problem you care about.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section case-studies-index">
        <Container>
          <div className="case-studies-grid">
            {caseStudyLandingPages.map((study) => {
              const coverProject = projects.find(
                (project) => project.id === studyCovers[study.id],
              );

              return (
                <article className="case-study-entry" key={study.id}>
                  <Link
                    aria-label={`Read the ${study.title} case study`}
                    className="case-study-entry__visual"
                    to={study.href}
                  >
                    {coverProject ? (
                      <ProjectArtwork priority project={coverProject} />
                    ) : null}
                  </Link>
                  <div className="case-study-entry__body">
                    <h2>
                      <Link to={study.href}>{study.title}</Link>
                    </h2>
                    <p>{study.description}</p>
                    {study.highlights?.length ? (
                      <ul className="case-study-entry__metrics">
                        {study.highlights.slice(0, 3).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                    <Link className="text-link" to={study.href}>
                      Read case study <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="case-studies-index__cta">
            <Button to="/case-study/spiegelmax">Open Spiegelmax study</Button>
            <Button to="/#contact" variant="ghost">
              Book a project
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
