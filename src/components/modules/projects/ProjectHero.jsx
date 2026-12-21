import { FiExternalLink, FiGithub, FiPackage } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { routeBreadcrumbs } from "../../../utils/breadcrumbs.js";
import { ProjectArtwork } from "./ProjectCard.jsx";

function formatProjectTimeline(project) {
  if (project.startDate && project.endDate && project.startDate === project.endDate) {
    return project.startDate;
  }

  return [project.startDate, project.endDate].filter(Boolean).join(" – ");
}

function isNpmUrl(url) {
  return Boolean(url && /npmjs\.com/i.test(url));
}

function getProjectClass(project) {
  return project.projectClass || (project.featured ? "study" : "personal");
}

export function ProjectHero({ project }) {
  const projectClass = getProjectClass(project);
  const isElevated = projectClass === "flagship" || projectClass === "study";
  const timeline = formatProjectTimeline(project);
  const metaItems = [
    project.role,
    project.status,
    timeline,
  ].filter(Boolean);
  const npmLink = isNpmUrl(project.liveUrl);
  const primaryIsCaseStudy = Boolean(project.caseStudyPath);
  const liveLabel = npmLink ? "View on npm" : "Live website";
  const LiveIcon = npmLink ? FiPackage : FiExternalLink;
  const techLimit = isElevated ? 5 : 3;

  return (
    <section
      className={`section project-hero project-hero--${projectClass}${isElevated ? " project-hero--elevated" : " project-hero--compact"}`}
    >
      <Container className="project-hero__grid">
        <div className="project-hero__copy">
          <Breadcrumbs items={routeBreadcrumbs[`/projects/${project.id}`]} />
          <h1>{project.title}</h1>
          {project.shortDescription ? <p>{project.shortDescription}</p> : null}

          {metaItems.length ? (
            <ul className="project-hero__meta">
              {metaItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}

          <div className="project-hero__actions">
            {primaryIsCaseStudy ? (
              <Button to={project.caseStudyPath} variant="primary">
                Read the case study
              </Button>
            ) : project.liveUrl ? (
              <Button external href={project.liveUrl} icon="none" variant="primary">
                <span className="flex items-center gap-2">
                  <LiveIcon aria-hidden="true" />
                  {liveLabel}
                </span>
              </Button>
            ) : (
              <Button to="/#contact" variant="primary">
                Book a project
              </Button>
            )}

            {primaryIsCaseStudy && project.liveUrl ? (
              <Button
                external
                href={project.liveUrl}
                icon="none"
                variant="secondary"
              >
                <span className="flex items-center gap-2">
                  <LiveIcon aria-hidden="true" />
                  {liveLabel}
                </span>
              </Button>
            ) : primaryIsCaseStudy || project.liveUrl ? (
              <Button to="/#contact" variant="ghost">
                Book a project
              </Button>
            ) : null}
          </div>

          {project.githubUrl ? (
            <p className="project-hero__secondary-links">
              <a
                className="text-link"
                href={project.githubUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FiGithub aria-hidden="true" /> GitHub repository
              </a>
            </p>
          ) : null}

          {project.technologies?.length ? (
            <ul className="tag-list tag-list--large" aria-label="Technologies">
              {project.technologies.slice(0, techLimit).map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="project-hero__visual">
          <ProjectArtwork priority project={project} />
        </div>
      </Container>
    </section>
  );
}
