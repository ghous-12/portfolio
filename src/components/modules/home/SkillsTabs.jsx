import { useEffect, useRef, useState } from "react";
import {
  FiCode,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiPenTool,
  FiShoppingBag,
  FiTool,
} from "react-icons/fi";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { gsap } from "../../../lib/gsap.js";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";
import { skillCategories } from "../../../utils/constant.jsx";

const iconMap = {
  code: FiCode,
  design: FiPenTool,
  forms: FiLayers,
  shopify: FiShoppingBag,
  state: FiDatabase,
  tools: FiTool,
};

const visibleSkillIds = [
  "languages-frameworks",
  "shopify",
  "validation-forms",
  "styling-ui",
];

const visibleSkillCategories = visibleSkillIds
  .map((id) => skillCategories.find((category) => category.id === id))
  .filter(Boolean);

export function SkillsTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef(null);
  const sectionRef = useRef(null);
  const tabRefs = useRef([]);
  const reducedMotion = useReducedMotion();
  const activeCategory = visibleSkillCategories[activeIndex];

  useGsapContext(
    sectionRef,
    ({ gsap: gsapInstance }) => {
      gsapInstance.fromTo(
        ".skills-shell",
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 78%",
            trigger: ".skills-shell",
          },
          y: 0,
        },
      );

      gsapInstance.fromTo(
        ".skills-tabs button",
        { autoAlpha: 0, x: -16 },
        {
          autoAlpha: 1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            start: "top 75%",
            trigger: ".skills-shell",
          },
          stagger: 0.06,
          x: 0,
        },
      );
    },
    [],
  );

  useEffect(() => {
    if (reducedMotion || !panelRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, x: 18 },
        { autoAlpha: 1, duration: 0.35, ease: "power2.out", x: 0 },
      );

      gsap.fromTo(
        ".skill-pill-list li",
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.04,
          y: 0,
        },
      );
    }, panelRef);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const moveToTab = (nextIndex) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveToTab((index + 1) % visibleSkillCategories.length);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveToTab(
        (index - 1 + visibleSkillCategories.length) %
          visibleSkillCategories.length,
      );
    }

    if (event.key === "Home") {
      event.preventDefault();
      moveToTab(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      moveToTab(visibleSkillCategories.length - 1);
    }
  };

  return (
    <section ref={sectionRef} className="section skills-section" id="skills">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          intro="The toolkit behind production React, Shopify Plus, and complex UI systems."
          title="A practical frontend and Shopify toolkit."
        />

        <div className="skills-shell">
          <div aria-label="Skill categories" className="skills-tabs" role="tablist">
            {visibleSkillCategories.map((category, index) => {
              const Icon = iconMap[category.icon] || FiGitBranch;
              const selected = activeIndex === index;

              return (
                <button
                  aria-controls={`panel-${category.id}`}
                  aria-selected={selected}
                  className={selected ? "is-active" : ""}
                  id={`tab-${category.id}`}
                  key={category.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <Icon aria-hidden="true" />
                  <span>{category.title}</span>
                </button>
              );
            })}
          </div>

          <div
            aria-labelledby={`tab-${activeCategory.id}`}
            className="skills-panel"
            id={`panel-${activeCategory.id}`}
            ref={panelRef}
            role="tabpanel"
            tabIndex={0}
          >
            <h3>{activeCategory.title}</h3>
            <ul className="skill-pill-list">
              {activeCategory.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
