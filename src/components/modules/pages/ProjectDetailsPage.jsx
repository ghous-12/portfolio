import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { ProjectHero } from "../projects/ProjectHero.jsx";
import { ProjectInformation } from "../projects/ProjectInformation.jsx";
import { ProjectMediaCarousel } from "../projects/ProjectMediaCarousel.jsx";
import { ProjectVideos } from "../projects/ProjectVideos.jsx";
import { NotFoundPage } from "./NotFoundPage.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import { projects, siteConfig } from "../../../utils/constant.jsx";

function relatedProjects(project) {
  const projectClass = project.projectClass || "personal";
  const peers = projects.filter(
    (item) => (item.projectClass || "personal") === projectClass,
  );
  const peerIndex = peers.findIndex((item) => item.id === project.id);

  if (peers.length > 1 && peerIndex >= 0) {
    return {
      previousProject: peerIndex > 0 ? peers[peerIndex - 1] : null,
      nextProject:
        peerIndex < peers.length - 1 ? peers[peerIndex + 1] : null,
    };
  }

  // Flagship/study with no peer: point to the other elevated project if any.
  if (projectClass !== "personal") {
    const elevated = projects.filter(
      (item) =>
        item.id !== project.id &&
        (item.projectClass === "flagship" || item.projectClass === "study"),
    );
    return {
      previousProject: null,
      nextProject: elevated[0] || null,
    };
  }

  return { previousProject: null, nextProject: null };
}

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const projectIndex = projects.findIndex((item) => item.id === projectId);
  const project = projects[projectIndex];
  const path = project ? `/projects/${project.id}` : null;
  const title = project
    ? project.seoTitle || `${project.title} | Syed Ghous`
    : `Project not found | Syed Ghous`;
  const description =
    project?.seoDescription ||
    project?.shortDescription ||
    "Project details page.";

  const jsonLd = useMemo(() => {
    if (!project || !path) {
      return null;
    }

    const canonical = `${siteConfig.url}${path}`;
    const crumbs = routeBreadcrumbs[path];

    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      name: title,
      description,
      url: canonical,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "SoftwareApplication",
        name: project.title,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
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
  }, [description, path, project, title]);

  useDocumentTitle(title, description, path);
  useJsonLd(project ? `project-${project.id}-jsonld` : "project-missing-jsonld", jsonLd);

  if (!project) {
    return <NotFoundPage />;
  }

  const { previousProject, nextProject } = relatedProjects(project);
  const isElevated =
    project.projectClass === "flagship" || project.projectClass === "study";

  return (
    <>
      <ProjectHero project={project} />
      <ProjectMediaCarousel images={project.images} title={project.title} />
      {isElevated || project.videos?.length ? (
        <ProjectVideos title={project.title} videos={project.videos} />
      ) : null}
      <section className="section project-mid-cta">
        <Container className="project-mid-cta__inner">
          <p>Ready to talk about a similar build?</p>
          <div className="project-mid-cta__actions">
            {project.caseStudyPath ? (
              <Button to={project.caseStudyPath} variant="secondary">
                Read the case study
              </Button>
            ) : null}
            <Button to="/#contact">Book a project</Button>
          </div>
        </Container>
      </section>
      <ProjectInformation
        nextProject={nextProject}
        previousProject={previousProject}
        project={project}
      />
    </>
  );
}
