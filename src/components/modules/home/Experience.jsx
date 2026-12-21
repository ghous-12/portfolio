import { useLayoutEffect, useRef } from "react";
import { FiBriefcase } from "react-icons/fi";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { gsap, ScrollTrigger } from "../../../lib/gsap.js";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";
import { experience } from "../../../utils/constant.jsx";

export function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const timeline = timelineRef.current;
    const section = sectionRef.current;

    if (!timeline || !section) {
      return undefined;
    }

    const rail = timeline.querySelector(".experience-timeline__rail");

    const alignRailToMarkers = () => {
      if (!rail) {
        return;
      }

      const markers = timeline.querySelectorAll(".experience-item__marker");

      if (!markers.length) {
        return;
      }

      const timelineRect = timeline.getBoundingClientRect();
      const firstRect = markers[0].getBoundingClientRect();
      const lastRect = markers[markers.length - 1].getBoundingClientRect();
      const firstCenter = firstRect.top + firstRect.height / 2 - timelineRect.top;
      const lastCenter = lastRect.top + lastRect.height / 2 - timelineRect.top;

      rail.style.top = `${firstCenter}px`;
      rail.style.bottom = `${Math.max(timelineRect.height - lastCenter, 0)}px`;
    };

    alignRailToMarkers();

    const resizeObserver = new ResizeObserver(() => {
      alignRailToMarkers();

      if (!reducedMotion) {
        ScrollTrigger.refresh();
      }
    });

    resizeObserver.observe(timeline);

    if (reducedMotion) {
      return () => {
        resizeObserver.disconnect();
        if (rail) {
          rail.style.top = "";
          rail.style.bottom = "";
        }
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".experience-timeline__progress",
        { scaleY: 0 },
        {
          ease: "none",
          scaleY: 1,
          scrollTrigger: {
            end: "bottom bottom",
            scrub: 0.55,
            start: "top 65%",
            trigger: timeline,
          },
        },
      );

      gsap.utils.toArray(".experience-item").forEach((item) => {
        gsap.fromTo(
          item.querySelector(".experience-card"),
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              start: "top 78%",
              trigger: item,
            },
            y: 0,
          },
        );

        gsap.to(item, {
          scrollTrigger: {
            onEnter: () => item.classList.add("is-active"),
            onEnterBack: () => item.classList.add("is-active"),
            onLeaveBack: () => item.classList.remove("is-active"),
            start: "top 62%",
            trigger: item,
          },
        });
      });
    }, section);

    return () => {
      resizeObserver.disconnect();
      if (rail) {
        rail.style.top = "";
        rail.style.bottom = "";
      }
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="section experience-section"
      id="experience"
    >
      <Container>
        <div className="experience-heading">
          <SectionHeading
            align="center"
            eyebrow="Experience"
            intro="A focused timeline of shipped systems, form architecture, Shopify integrations, and frontend product work."
            title="Production work, carried from architecture to release."
          />
        </div>

        <div ref={timelineRef} className="experience-timeline">
          <div aria-hidden="true" className="experience-timeline__rail">
            <span className="experience-timeline__progress" />
          </div>

          {experience.map((item) => (
            <article
              className="experience-item"
              key={`${item.company}-${item.role}`}
            >
              <div aria-hidden="true" className="experience-item__marker">
                <span />
              </div>

              <div className="experience-card">
                <div className="experience-card__icon">
                  <FiBriefcase aria-hidden="true" />
                </div>
                <p className="experience-card__date">
                  {item.startDate} - {item.endDate}
                </p>
                <h3>{item.role}</h3>
                <p className="experience-card__company">
                  {item.company}
                  {item.location ? `, ${item.location}` : ""}
                </p>
                {item.summary ? <p>{item.summary}</p> : null}
                {item.achievements?.length ? (
                  <ul>
                    {item.achievements.slice(0, 2).map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
