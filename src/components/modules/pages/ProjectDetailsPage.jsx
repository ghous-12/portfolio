import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { ProjectHero } from "../projects/ProjectHero.jsx";
import { ProjectInformation } from "../projects/ProjectInformation.jsx";
import { ProjectMediaCarousel } from "../projects/ProjectMediaCarousel.jsx";
import { ProjectVideos } from "../projects/ProjectVideos.jsx";
import { NotFoundPage } from "./NotFoundPage.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import { projects, siteConfig } from "../../../utils/constant.jsx";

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

  const previousProject =
    projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  return (
    <>
      <ProjectHero project={project} />
      <ProjectMediaCarousel images={project.images} title={project.title} />
      <ProjectVideos title={project.title} videos={project.videos} />
      <ProjectInformation
        nextProject={nextProject}
        previousProject={previousProject}
        project={project}
      />
    </>
  );
}
