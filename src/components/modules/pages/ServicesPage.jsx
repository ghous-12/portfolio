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
              I take on frontend work in three directions. Choose the page that
              matches the problem you are trying to solve — or start a conversation
              if the project sits between them.
            </p>
            <ul className="services-chooser">
              <li>
                <strong>Shopify storefront work</strong> — themes, Plus storefronts,
                and custom store functionality.
              </li>
              <li>
                <strong>Product configurators</strong> — options, dimensions, and
                rules that standard Shopify variants cannot express cleanly.
              </li>
              <li>
                <strong>React applications</strong> — SaaS UIs, dashboards, and
                API-integrated web interfaces.
              </li>
            </ul>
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
            <p>
              Proof of the more complex work lives in the{" "}
              <Link className="text-link" to="/projects/mirror-configurator">
                Spiegelmax project
              </Link>{" "}
              and{" "}
              <Link className="text-link" to="/case-study">
                case study
              </Link>
              . Not sure which service fits? Tell me about the project.
            </p>
            <Button to="/#contact">Start a conversation</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
