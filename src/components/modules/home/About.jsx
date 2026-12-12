import { useRef } from "react";
import { Container } from "../../shared/Container.jsx";
import { RevealText } from "../../shared/RevealText.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { profile, siteConfig } from "../../../utils/constant.jsx";
import { ResumeSection } from "./ResumeSection.jsx";

export function About() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".about-facts > div",
        { autoAlpha: 0, x: 24 },
        {
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 78%",
            trigger: ".about-facts",
          },
          stagger: 0.1,
          x: 0,
        },
      );

      gsap.fromTo(
        ".resume-panel",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 82%",
            trigger: ".resume-panel",
          },
          y: 0,
        },
      );

      gsap.fromTo(
        ".strength-list li",
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            start: "top 85%",
            trigger: ".strength-list",
          },
          stagger: 0.06,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section about-section" id="about">
      <Container>
        <SectionHeading
          eyebrow="About"
          intro="A resume-shaped section with the details that matter most."
          title="Frontend engineering with a builder's bias."
        />

        <div className="about-grid">
          <RevealText as="p" className="about-summary">
            {profile.summary}
          </RevealText>

          <div className="about-facts" aria-label="Profile facts">
            <div>
              <span>Role</span>
              <strong>{siteConfig.title}</strong>
            </div>
            {siteConfig.location ? (
              <div>
                <span>Location</span>
                <strong>{siteConfig.location}</strong>
              </div>
            ) : null}
            <div>
              <span>Focus</span>
              <strong>{profile.focus}</strong>
            </div>
          </div>
        </div>

        <ResumeSection />
      </Container>
    </section>
  );
}
