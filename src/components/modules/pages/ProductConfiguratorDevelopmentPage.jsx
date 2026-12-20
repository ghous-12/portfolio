import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiChevronDown } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  productConfiguratorPage as page,
  projects,
  seo,
  siteConfig,
} from "../../../utils/constant.jsx";

const JSON_LD_ID = "product-configurators-jsonld";

function useProductConfiguratorJsonLd() {
  useEffect(() => {
    const payload = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}${seo.productConfigurators.path}#webpage`,
      name: seo.productConfigurators.title,
      description: seo.productConfigurators.description,
      url: `${siteConfig.url}${seo.productConfigurators.path}`,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "Service",
        name: "Shopify Product Configurator Development",
        serviceType: [
          "Shopify Product Configurator",
          "Custom Product Configurator",
          "Product Configurator Development",
          "Custom Product Builder",
        ],
        provider: {
          "@id": `${siteConfig.url}/#person`,
        },
        areaServed: "Worldwide",
        url: `${siteConfig.url}${seo.productConfigurators.path}`,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      breadcrumb: toBreadcrumbList(
        siteConfig.url,
        routeBreadcrumbs[seo.productConfigurators.path],
      ),
    };

    let script = document.getElementById(JSON_LD_ID);
    if (!script) {
      script = document.createElement("script");
      script.id = JSON_LD_ID;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(payload);

    return () => {
      script?.remove();
    };
  }, []);
}

export function ProductConfiguratorDevelopmentPage() {
  const pageRef = useRef(null);
  const featuredProject = projects.find(
    (project) => project.id === page.featuredProject.projectId,
  );
  const featuredImage =
    featuredProject?.images?.find((image) => image?.src)?.src || "";

  useDocumentTitle(
    seo.productConfigurators.title,
    seo.productConfigurators.description,
    seo.productConfigurators.path,
  );
  useProductConfiguratorJsonLd();

  useGsapContext(
    pageRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".shopify-service-card",
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 78%",
            trigger: ".shopify-services-grid",
          },
          stagger: 0.06,
          y: 0,
        },
      );

      gsap.fromTo(
        ".shopify-featured",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 80%",
            trigger: ".shopify-featured",
          },
          y: 0,
        },
      );
    },
    [],
  );

  return (
    <div ref={pageRef} className="shopify-page" id="top">
      <section className="section page-hero shopify-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs
              items={routeBreadcrumbs[seo.productConfigurators.path]}
            />
            <p className="eyebrow">{page.hero.eyebrow}</p>
            <h1>{page.hero.title}</h1>
            <p className="shopify-hero__lead">{page.hero.description}</p>
            <div className="shopify-hero__actions">
              <Button to={page.hero.primaryCta.to}>
                {page.hero.primaryCta.label}
              </Button>
              <Button to={page.hero.secondaryCta.to} variant="ghost">
                {page.hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section shopify-beyond-section" id="why-standard">
        <Container>
          <SectionHeading
            eyebrow={page.whyStandard.eyebrow}
            intro={page.whyStandard.intro}
            title={page.whyStandard.title}
          />
          <div className="shopify-beyond-grid">
            {page.whyStandard.points.map((point) => (
              <article className="shopify-beyond-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section shopify-services-section" id="services">
        <Container>
          <SectionHeading
            eyebrow={page.servicesIntro.eyebrow}
            intro={page.servicesIntro.intro}
            title={page.servicesIntro.title}
          />
          <div className="shopify-services-grid">
            {page.services.map((service, index) => (
              <article className="service-card shopify-service-card" key={service.title}>
                <span className="service-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section shopify-beyond-section" id="conditional-logic">
        <Container>
          <SectionHeading
            eyebrow={page.conditionalLogic.eyebrow}
            intro={page.conditionalLogic.intro}
            title={page.conditionalLogic.title}
          />
          <div className="shopify-beyond-grid">
            {page.conditionalLogic.points.map((point) => (
              <article className="shopify-beyond-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section shopify-beyond-section" id="dynamic-pricing">
        <Container>
          <SectionHeading
            eyebrow={page.dynamicPricing.eyebrow}
            intro={page.dynamicPricing.intro}
            title={page.dynamicPricing.title}
          />
          <div className="shopify-beyond-grid">
            {page.dynamicPricing.points.map((point) => (
              <article className="shopify-beyond-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section shopify-featured-section" id="featured-project">
        <Container>
          <SectionHeading
            eyebrow={page.featuredProject.eyebrow}
            title={page.featuredProject.title}
          />
          <div className="shopify-featured">
            <div className="shopify-featured__visual">
              {featuredImage ? (
                <img
                  alt={`${page.featuredProject.title} product configurator preview`}
                  loading="lazy"
                  src={featuredImage}
                />
              ) : null}
            </div>
            <div className="shopify-featured__body">
              <p>{page.featuredProject.summary}</p>
              <p>{page.featuredProject.challenge}</p>
              <dl className="shopify-featured__facts">
                {page.featuredProject.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="shopify-featured__highlights">
                {page.featuredProject.highlights.map((highlight) => (
                  <li key={highlight}>
                    <FiCheckCircle aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="shopify-featured__actions">
                <Button to={`/projects/${page.featuredProject.projectId}`}>
                  {page.featuredProject.ctaLabel}
                </Button>
                <Button to="/case-study/spiegelmax" variant="ghost">
                  {page.featuredProject.caseStudyLabel}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section shopify-tech-section" id="technologies">
        <Container>
          <SectionHeading
            eyebrow={page.technologies.eyebrow}
            intro={page.technologies.intro}
            title={page.technologies.title}
          />
          <ul
            aria-label="Product configurator technologies"
            className="tag-list tag-list--large shopify-tech-list"
          >
            {page.technologies.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section shopify-types-section" id="project-types">
        <Container>
          <SectionHeading
            eyebrow={page.projectTypes.eyebrow}
            intro={page.projectTypes.intro}
            title={page.projectTypes.title}
          />
          <ul className="shopify-types-list">
            {page.projectTypes.items.map((item) => (
              <li key={item}>
                <FiCheckCircle aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="shopify-types-note">
            Related service pages and work:{" "}
            <Link className="text-link" to="/services/shopify-development">
              Shopify development <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/services/react-development">
              React development <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/projects">
              All projects <FiArrowUpRight aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      <section className="section shopify-process-section" id="process">
        <Container>
          <SectionHeading
            eyebrow={page.process.eyebrow}
            intro={page.process.intro}
            title={page.process.title}
          />
          <ol className="shopify-process-list">
            {page.process.steps.map((step, index) => (
              <li key={step.title}>
                <span className="shopify-process-list__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section shopify-faq-section" id="faq">
        <Container>
          <SectionHeading eyebrow={page.faqs.eyebrow} title={page.faqs.title} />
          <div className="shopify-faq-list">
            {page.faqs.items.map((item) => (
              <details className="shopify-faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <FiChevronDown aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="section case-cta shopify-final-cta" id="discuss">
        <Container className="case-cta__inner">
          <div>
            <p className="eyebrow">{page.finalCta.eyebrow}</p>
            <h2>{page.finalCta.title}</h2>
            <p>{page.finalCta.text}</p>
          </div>
          <div className="case-cta__actions">
            <Button icon="none" to={page.finalCta.to} variant="primary">
              {page.finalCta.ctaLabel}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
