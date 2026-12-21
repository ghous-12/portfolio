import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { services } from "../../../utils/constant.jsx";

export function Services() {
  const sectionRef = useRef(null);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".service-card",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 76%",
            trigger: ".services-grid",
          },
          stagger: 0.12,
          y: 0,
        },
      );

      gsap.fromTo(
        ".service-card__number",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            start: "top 74%",
            trigger: ".services-grid",
          },
          stagger: 0.12,
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <section ref={sectionRef} className="section services-section" id="services">
      <Container>
        <div className="section-split">
          <SectionHeading
            eyebrow="Services"
            intro="Offerings shaped by actual React, Shopify, validation, and tooling experience."
            title="Focused frontend services for product teams and commerce builds."
          />
          <Button to="/services" variant="secondary">
            View services
          </Button>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span className="service-card__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {service.deliverables?.length ? (
                <ul>
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <FiCheckCircle aria-hidden="true" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              ) : null}
              {service.technologies?.length ? (
                <div className="service-card__tech">
                  {service.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              ) : null}
              {service.title === "Shopify Plus Integrations" ? (
                <Link
                  className="text-link service-card__link"
                  to="/services/shopify-development"
                >
                  Explore Shopify development <FiArrowUpRight aria-hidden="true" />
                </Link>
              ) : null}
              {service.title === "Custom Product Configurators" ? (
                <Link
                  className="text-link service-card__link"
                  to="/services/shopify-product-configurators"
                >
                  Explore product configurators <FiArrowUpRight aria-hidden="true" />
                </Link>
              ) : null}
              {service.title === "React Frontend Development" ? (
                <Link
                  className="text-link service-card__link"
                  to="/services/react-development"
                >
                  Explore React development <FiArrowUpRight aria-hidden="true" />
                </Link>
              ) : null}
              {service.title === "Form & Validation Architecture" ? (
                <Link
                  className="text-link service-card__link"
                  to="/services/react-development"
                >
                  Explore form architecture <FiArrowUpRight aria-hidden="true" />
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
