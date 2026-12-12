import { useRef } from "react";
import { useGsapContext } from "../../../hooks/useGsapContext.js";

export function CaseStudyEvolution({ evolution, onOpenStage }) {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".case-stage",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 78%",
            trigger: ".case-evolution__grid",
          },
          stagger: 0.14,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section
      ref={sectionRef}
      className="case-block case-evolution"
      id="evolution"
    >
      <p className="eyebrow">{evolution.kicker}</p>
      <h2>
        {evolution.title}
        <br />
        {evolution.titleLine2}
      </h2>
      <p>{evolution.intro}</p>

      <div className="case-evolution__grid">
        {evolution.stages.map((stage) => (
          <button
            aria-label={`Expand stage ${stage.index}: ${stage.title}`}
            className="case-stage"
            key={stage.id}
            type="button"
            onClick={() => onOpenStage(stage)}
          >
            <div className="case-stage__image">
              <img alt={stage.alt} loading="lazy" src={stage.image} />
            </div>
            <div className="case-stage__copy">
              <div className="case-stage__eyebrow">
                <span>{stage.index}</span>
                <span>{stage.eyebrow}</span>
              </div>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="case-evolution__chronology">
        <b>{evolution.chronologyStart}</b>
        <div className="case-evolution__line" />
        <b>{evolution.chronologyEnd}</b>
      </div>
    </section>
  );
}
