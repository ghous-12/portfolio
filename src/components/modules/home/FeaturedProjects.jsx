import { useRef } from "react";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { ProjectCard } from "../projects/ProjectCard.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { projects } from "../../../utils/constant.jsx";

export function FeaturedProjects() {
  const sectionRef = useRef(null);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".featured-grid .project-card",
        { autoAlpha: 0, y: 48 },
        {
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 72%",
            trigger: sectionRef.current,
          },
          stagger: 0.16,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section featured-section" id="featured-projects">
      <Container>
        <div className="section-split">
          <SectionHeading
            eyebrow="Featured projects"
            intro="Three selected pieces of work from the project archive."
            title="Systems with clear constraints and real shipping weight."
          />
          <Button to="/projects" variant="secondary">
            All projects
          </Button>
        </div>

        <div className="featured-grid" aria-label="Featured projects">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant={index === 0 ? "featured" : "standard"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
