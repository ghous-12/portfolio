import { useRef } from "react";
import { Container } from "../../shared/Container.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";

export function CaseStudyStats({ stats }) {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".case-stats__grid li",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 80%",
            trigger: sectionRef.current,
          },
          stagger: 0.1,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Project highlights"
      className="case-stats"
    >
      <Container>
        <ul className="case-stats__grid">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
