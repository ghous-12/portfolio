import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../../shared/Reveal.jsx";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Container } from "../../shared/Container.jsx";
import { ProjectsGrid } from "../projects/ProjectsGrid.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import { projects, seo, siteConfig } from "../../../utils/constant.jsx";

export function ProjectsPage() {
  useDocumentTitle(seo.projects.title, seo.projects.description, seo.projects.path);

  const jsonLd = useMemo(() => {
    const canonical = `${siteConfig.url}${seo.projects.path}`;
    const crumbs = routeBreadcrumbs[seo.projects.path];

    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      name: seo.projects.title,
      description: seo.projects.description,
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

  useJsonLd("projects-index-jsonld", jsonLd);

  return (
    <>
      <section className="section page-hero projects-page-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.projects.path]} />
            <p className="eyebrow">Projects</p>
            <h1>Selected systems I designed, shipped, and still own.</h1>
            <p>
              Three public pieces of work: a production Shopify Plus configurator,
              and two npm packages I published independently. The Spiegelmax case
              study is a separate page about how that configurator evolved — not a
              second copy of the project page.
            </p>
            <p>
              {projects.length} project entries.{" "}
              <Link className="text-link" to="/services">
                View services
              </Link>
              {" · "}
              <Link className="text-link" to="/case-study">
                Spiegelmax case study
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>
      <ProjectsGrid />
    </>
  );
}
