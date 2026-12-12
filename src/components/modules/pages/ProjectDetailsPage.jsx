import { useParams } from "react-router-dom";
import { ProjectHero } from "../projects/ProjectHero.jsx";
import { ProjectInformation } from "../projects/ProjectInformation.jsx";
import { ProjectMediaCarousel } from "../projects/ProjectMediaCarousel.jsx";
import { ProjectVideos } from "../projects/ProjectVideos.jsx";
import { NotFoundPage } from "./NotFoundPage.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { projects } from "../../../utils/constant.jsx";

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const projectIndex = projects.findIndex((item) => item.id === projectId);
  const project = projects[projectIndex];

  useDocumentTitle(
    project
      ? `${project.title} | Syed Ghous`
      : `Project not found | Syed Ghous`,
    project?.shortDescription || "Project details page.",
    project ? `/projects/${project.id}` : null,
  );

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
