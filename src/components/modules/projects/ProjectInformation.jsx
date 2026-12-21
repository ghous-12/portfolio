import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

function DetailList({ items, title }) {
  if (!items?.length) {
    return null;
  }

  return (
    <section className="project-info__block">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function getProjectClass(project) {
  return project.projectClass || (project.featured ? "study" : "personal");
}

export function ProjectInformation({ nextProject, previousProject, project }) {
  const projectClass = getProjectClass(project);
  const isElevated = projectClass === "flagship" || projectClass === "study";
  const facts = [
    ["Role", project.role],
    ["Client", project.client],
    ["Status", project.status],
    [
      "Timeline",
      project.startDate && project.endDate && project.startDate === project.endDate
        ? project.startDate
        : [project.startDate, project.endDate].filter(Boolean).join(" – "),
    ],
  ].filter(([, value]) => Boolean(value));

  const deferredSections = [
    ["Objectives", project.objectives],
    ["Responsibilities", project.responsibilities],
    ["Features", project.features],
    ["Challenges", project.challenges],
    ["Solutions", project.solutions],
  ].filter(([, items]) => items?.length);

  return (
    <section className={`section project-info-section project-info-section--${projectClass}`}>
      <div className="container project-info">
        {facts.length && isElevated ? (
          <aside className="project-info__facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </aside>
        ) : null}

        <div className="project-info__content">
          {project.description ? (
            <section className="project-info__block project-info__block--lead">
              <h2>Overview</h2>
              <p>{project.description}</p>
            </section>
          ) : null}

          <DetailList items={project.outcomes} title="Outcomes" />

          {deferredSections.length ? (
            <details className="project-info__more" open={isElevated && projectClass === "flagship"}>
              <summary>
                {isElevated ? "Engineering detail" : "Build notes"}
              </summary>
              {deferredSections.map(([title, items]) => (
                <DetailList items={items} key={title} title={title} />
              ))}
            </details>
          ) : null}

          {project.relatedLinks?.length ? (
            <section className="project-info__block">
              <h2>Related services</h2>
              <ul className="project-related-links">
                {project.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link className="text-link" to={link.href}>
                      {link.label} <FiArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.relatedPages?.length ? (
            <section className="project-info__block">
              <h2>Related pages</h2>
              <ul className="project-related-links">
                {project.relatedPages.map((link) => (
                  <li key={link.href}>
                    <Link className="text-link" to={link.href}>
                      {link.label} <FiArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav aria-label="Project navigation" className="project-pagination">
            {previousProject ? (
              <Link to={`/projects/${previousProject.id}`}>
                <FiArrowLeft aria-hidden="true" />
                <span>
                  <small>Previous</small>
                  {previousProject.title}
                </span>
              </Link>
            ) : null}
            {nextProject ? (
              <Link to={`/projects/${nextProject.id}`}>
                <span>
                  <small>Next</small>
                  {nextProject.title}
                </span>
                <FiArrowRight aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </section>
  );
}
