import { Link } from "react-router-dom";
import { FiArrowUpRight, FiExternalLink, FiGithub, FiPackage } from "react-icons/fi";

function isNpmUrl(url) {
  return Boolean(url && /npmjs\.com/i.test(url));
}

function formatProjectTimeline(project) {
  if (project.startDate && project.endDate && project.startDate === project.endDate) {
    return project.startDate;
  }

  return [project.startDate, project.endDate].filter(Boolean).join(" – ");
}

export function ProjectArtwork({ project, priority = false }) {
  const coverSrc =
    project.coverImage ||
    project.images?.find((image) => image?.src)?.src ||
    "";

  if (coverSrc) {
    return (
      <img
        alt={project.coverAlt || project.title}
        className="project-card__image"
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        src={coverSrc}
      />
    );
  }

  return (
    <div aria-hidden="true" className="project-artwork">
      <span>{project.association}</span>
      <strong>{project.title}</strong>
      <small>{project.category}</small>
    </div>
  );
}

export function ProjectCard({ project, variant = "standard" }) {
  const timeline = formatProjectTimeline(project);
  const npmLink = isNpmUrl(project.liveUrl);
  const primaryExternalLabel = npmLink ? "npm" : "Live";
  const PrimaryExternalIcon = npmLink ? FiPackage : FiExternalLink;

  return (
    <article className={`project-card project-card--${variant}`}>
      <Link
        aria-label={`Open ${project.title}`}
        className="project-card__visual"
        to={`/projects/${project.id}`}
      >
        <ProjectArtwork
          priority={
            project.projectClass === "flagship" ||
            project.projectClass === "study"
          }
          project={project}
        />
      </Link>

      <div className="project-card__body">
        <p className="project-card__meta">
          <span>{project.association}</span>
          {timeline ? <span>{timeline}</span> : null}
          {!timeline && project.status ? <span>{project.status}</span> : null}
        </p>

        <h2 className="project-card__title">
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </h2>

        {project.shortDescription ? <p>{project.shortDescription}</p> : null}

        {project.technologies?.length ? (
          <ul className="tag-list" aria-label={`${project.title} technologies`}>
            {project.technologies.slice(0, 3).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}

        <div className="project-card__actions">
          {project.caseStudyPath ? (
            <Link className="text-link" to={project.caseStudyPath}>
              Case study <FiArrowUpRight aria-hidden="true" />
            </Link>
          ) : (
            <Link className="text-link" to={`/projects/${project.id}`}>
              Open project <FiArrowUpRight aria-hidden="true" />
            </Link>
          )}

          {project.liveUrl ? (
            <a
              className="icon-link"
              href={project.liveUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <PrimaryExternalIcon aria-hidden="true" />
              <span>{primaryExternalLabel}</span>
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              className="icon-link"
              href={project.githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <FiGithub aria-hidden="true" />
              <span>Code</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
