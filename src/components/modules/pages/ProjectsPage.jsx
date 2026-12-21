import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../../shared/Reveal.jsx";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Container } from "../../shared/Container.jsx";
import { ProjectsGrid } from "../projects/ProjectsGrid.jsx";
import { ProjectArtwork } from "../projects/ProjectCard.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import { projects, seo, siteConfig } from "../../../utils/constant.jsx";

export function ProjectsPage() {
  useDocumentTitle(seo.projects.title, seo.projects.description, seo.projects.path);

  const featured = projects.find((project) => project.id === "mirror-configurator");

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
      <section className="section page-hero page-hero--compact projects-page-hero projects-page-hero--proof">
        <Container className="projects-page-hero__grid">
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.projects.path]} />
            <h1>Selected systems I designed, shipped, and still own.</h1>
            <p>
              Flagship Shopify Plus proof first, then personal tools and packages —
              with case studies for the deepest builds.
            </p>
            <p>
              <Link className="text-link" to="/case-study">
                Case studies
              </Link>
            </p>
          </Reveal>

          {featured ? (
            <Link
              aria-label={`Open ${featured.title}`}
              className="projects-page-hero__proof"
              to={`/projects/${featured.id}`}
            >
              <ProjectArtwork priority project={featured} />
              <span className="projects-page-hero__proof-label">
                Featured · {featured.title}
              </span>
            </Link>
          ) : null}
        </Container>
      </section>
      <ProjectsGrid />
    </>
  );
}
