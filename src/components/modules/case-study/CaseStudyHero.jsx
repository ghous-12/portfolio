import { useRef } from "react";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Container } from "../../shared/Container.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { routeBreadcrumbs } from "../../../utils/breadcrumbs.js";
import { seo } from "../../../utils/constant.jsx";

export function CaseStudyHero({
  study,
  breadcrumbPath = seo.spiegelmaxCaseStudy.path,
}) {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".case-hero .eyebrow",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, duration: 0.55, y: 0 },
        )
        .fromTo(
          ".case-hero h1",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, duration: 0.85, y: 0 },
          "-=0.25",
        )
        .fromTo(
          [".case-hero__lead", ".case-hero .tag-list", ".case-hero__figure"],
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, duration: 0.75, stagger: 0.12, y: 0 },
          "-=0.45",
        );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section case-hero">
      <Container>
        <Breadcrumbs items={routeBreadcrumbs[breadcrumbPath]} />
        <p className="eyebrow">{study.eyebrow}</p>
        <h1>
          {study.titleBefore}
          <span className="case-hero__accent">{study.titleAccent}</span>
        </h1>
        <p className="case-hero__lead">{study.lead}</p>

        <ul aria-label="Project focus" className="tag-list tag-list--large">
          {study.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <figure className="case-hero__figure">
          <img
            alt={study.heroImage.alt}
            decoding="async"
            fetchPriority="high"
            src={study.heroImage.src}
          />
          <figcaption className="case-hero__overlay">
            <span>{study.heroImage.overlayLabel}</span>
            <strong>{study.heroImage.overlayStatus}</strong>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
