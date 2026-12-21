import { useRef } from "react";
import { ProjectCard } from "./ProjectCard.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { projects } from "../../../utils/constant.jsx";

export function ProjectsGrid() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".projects-grid .project-card",
        { opacity: 0.92, y: 16 },
        {
          duration: 0.65,
          ease: "power3.out",
          opacity: 1,
          scrollTrigger: {
            start: "top 88%",
            trigger: ".projects-grid",
          },
          stagger: 0.08,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section projects-index-section">
      <div className="container">
        <div className="projects-grid">
          {projects.map((project) => {
            const elevated =
              project.projectClass === "flagship" ||
              project.projectClass === "study";

            return (
              <ProjectCard
                key={project.id}
                project={project}
                variant={elevated ? "wide" : "standard"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
