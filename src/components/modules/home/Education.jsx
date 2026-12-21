import { useRef } from "react";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { education } from "../../../utils/constant.jsx";

export function Education() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".education-card",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 78%",
            trigger: ".education-list",
          },
          stagger: 0.14,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section education-section" id="education">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Education"
          intro="Formal foundations that support production frontend work."
          title="Computer science, in progress."
        />

        <div className="education-list education-list--compact">
          {education
            .filter((item) => item.degree.startsWith("BS "))
            .map((item) => (
            <article className="education-card" key={`${item.degree}-${item.institution}`}>
              <p className="eyebrow">
                {item.startDate} - {item.endDate}
              </p>
              <h3>{item.degree}</h3>
              <p>
                {item.institution}
                {item.location ? `, ${item.location}` : ""}
              </p>
              {item.details?.length ? (
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
