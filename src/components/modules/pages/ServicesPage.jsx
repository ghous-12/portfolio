import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { seo, serviceLandingPages } from "../../../utils/constant.jsx";

export function ServicesPage() {
  useDocumentTitle(seo.services.title, seo.services.description, seo.services.path);

  return (
    <>
      <section className="section page-hero services-page-hero">
        <Container>
          <Reveal stagger y={24}>
            <p className="eyebrow">Services</p>
            <h1>Focused React, Shopify, and product configurator services.</h1>
            <p>
              Dedicated service pages for the work I specialize in — open any one
              for details, process, and project context.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section services-page-section">
        <Container>
          <div className="services-page-grid">
            {serviceLandingPages.map((service, index) => (
              <article className="service-card services-page-card" key={service.id}>
                <span className="service-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>
                  <Link to={service.href}>{service.title}</Link>
                </h2>
                <p>{service.description}</p>
                {service.highlights?.length ? (
                  <ul>
                    {service.highlights.map((highlight) => (
                      <li key={highlight}>
                        <FiCheckCircle aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Link className="text-link service-card__link" to={service.href}>
                  View details <FiArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="services-page-cta">
            <p>Not sure which service fits? Tell me about the project.</p>
            <Button to="/#contact">Start a conversation</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
