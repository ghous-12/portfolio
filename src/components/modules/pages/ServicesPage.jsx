import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useJsonLd } from "../../../hooks/useJsonLd.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  projects,
  seo,
  serviceLandingPages,
  siteConfig,
} from "../../../utils/constant.jsx";

const serviceCtaLabels = {
  "shopify-development": "Shopify storefronts",
  "shopify-product-configurators": "See configurators",
  "react-development": "React apps",
};

function serviceProof(service) {
  const project = projects.find(
    (item) => item.id === service.proofProjectId,
  );

  const src =
    service.proofImageSrc ||
    project?.coverImage ||
    project?.images?.find((image) => image?.src)?.src ||
    "";

  const alt =
    project?.images?.find((image) => image?.src === src)?.alt ||
    project?.coverAlt ||
    `${service.title} proof`;

  return { src, alt, project };
}

export function ServicesPage() {
  useDocumentTitle(seo.services.title, seo.services.description, seo.services.path);

  const orderedServices = useMemo(() => {
    const preferred = "shopify-product-configurators";
    return [...serviceLandingPages].sort((a, b) => {
      if (a.id === preferred) return -1;
      if (b.id === preferred) return 1;
      return 0;
    });
  }, []);

  const jsonLd = useMemo(() => {
    const canonical = `${siteConfig.url}${seo.services.path}`;
    const crumbs = routeBreadcrumbs[seo.services.path];

    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      name: seo.services.title,
      description: seo.services.description,
      url: canonical,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "Service",
        name: "Frontend engineering services",
        serviceType: [
          "Shopify Development",
          "Product Configurator Development",
          "React Frontend Development",
        ],
        provider: {
          "@id": `${siteConfig.url}/#person`,
        },
        areaServed: "Worldwide",
        url: canonical,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      ...(crumbs
        ? { breadcrumb: toBreadcrumbList(siteConfig.url, crumbs) }
        : {}),
    };
  }, []);

  useJsonLd("services-hub-jsonld", jsonLd);

  return (
    <>
      <section className="section page-hero page-hero--compact services-page-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.services.path]} />
            <h1>Pick the lane that matches your build.</h1>
            <p>
              Product configurators are the signature offer. Shopify storefronts
              and React product UIs sit beside it.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section services-page-section">
        <Container>
          <div className="services-page-stack">
            {orderedServices.map((service) => {
              const featured =
                service.id === "shopify-product-configurators";
              const proof = serviceProof(service);

              return (
                <article
                  className={`service-card services-page-card${featured ? " is-featured" : ""}`}
                  key={service.id}
                >
                  {proof.src ? (
                    <div className="services-page-card__visual">
                      <img
                        alt={proof.alt}
                        className="services-page-card__image"
                        decoding="async"
                        loading={featured ? "eager" : "lazy"}
                        src={proof.src}
                      />
                    </div>
                  ) : null}

                  <div className="services-page-card__body">
                    <h2>{service.title}</h2>
                    <p>{service.problem || service.description}</p>
                    <Link
                      aria-label={serviceCtaLabels[service.id] || service.title}
                      className="text-link service-card__link"
                      to={service.href}
                    >
                      {serviceCtaLabels[service.id] || "Explore"}{" "}
                      <FiArrowUpRight aria-hidden="true" />
                    </Link>
                    {service.highlights?.length ? (
                      <ul className="services-page-card__outcomes">
                        {service.highlights.slice(0, 2).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="services-page-cta">
            <p>Know the lane — or still deciding? Either works.</p>
            <Button to="/#contact">Book a project</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
