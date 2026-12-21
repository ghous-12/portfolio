import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiChevronDown } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { Contact } from "../home/Contact.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  projects,
  seo,
  shopifyDevelopmentPage as page,
  siteConfig,
} from "../../../utils/constant.jsx";

const JSON_LD_ID = "shopify-development-jsonld";

function useShopifyPageJsonLd() {
  useEffect(() => {
    const payload = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}${seo.shopifyDevelopment.path}#webpage`,
      name: seo.shopifyDevelopment.title,
      description: seo.shopifyDevelopment.description,
      url: `${siteConfig.url}${seo.shopifyDevelopment.path}`,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "Service",
        name: "Shopify Development",
        serviceType: [
          "Shopify Developer",
          "Shopify Plus Developer",
          "Shopify Theme Development",
          "Custom Shopify Development",
        ],
        provider: {
          "@id": `${siteConfig.url}/#person`,
        },
        areaServed: "Worldwide",
        url: `${siteConfig.url}${seo.shopifyDevelopment.path}`,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      breadcrumb: toBreadcrumbList(
        siteConfig.url,
        routeBreadcrumbs[seo.shopifyDevelopment.path],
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

export function ShopifyDevelopmentPage() {
  const pageRef = useRef(null);
  const featuredProject = projects.find(
    (project) => project.id === page.featuredProject.projectId,
  );
  const featuredImage =
    featuredProject?.images?.find((image) => image?.src)?.src || "";

  useDocumentTitle(
    seo.shopifyDevelopment.title,
    seo.shopifyDevelopment.description,
    seo.shopifyDevelopment.path,
  );
  useShopifyPageJsonLd();

  useGsapContext(
    pageRef,
    ({ gsap }) => {
      gsap.from(".shopify-service-card", {
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          start: "top 78%",
          trigger: ".shopify-services-grid",
        },
        stagger: 0.06,
        y: 28,
      });

      gsap.from(".shopify-featured", {
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          start: "top 80%",
          trigger: ".shopify-featured",
        },
        y: 32,
      });
    },
    [],
  );

  return (
    <div ref={pageRef} className="shopify-page" id="top">
      <section className="section page-hero shopify-hero">
        <Container>
          <Reveal stagger y={24}>
            <Breadcrumbs items={routeBreadcrumbs[seo.shopifyDevelopment.path]} />
            <p className="eyebrow">{page.hero.eyebrow}</p>
            <h1>{page.hero.title}</h1>
            <p className="shopify-hero__lead">{page.hero.description}</p>
            <div className="shopify-hero__actions">
              <Button href={page.hero.primaryCta.href}>
                {page.hero.primaryCta.label}
              </Button>
              <Button to={page.hero.secondaryCta.to} variant="ghost">
                {page.hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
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
                  alt={`${page.featuredProject.title} storefront preview`}
                  decoding="async"
                  src={featuredImage}
                />
              ) : null}
            </div>
            <div className="shopify-featured__body">
              <p>{page.featuredProject.summary}</p>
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
                <Button href={page.featuredProject.midCtaHref} variant="secondary">
                  {page.featuredProject.midCtaLabel}
                </Button>
              </div>
            </div>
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

      <section className="section shopify-beyond-section" id="beyond-themes">
        <Container>
          <SectionHeading
            eyebrow={page.beyondThemes.eyebrow}
            intro={page.beyondThemes.intro}
            title={page.beyondThemes.title}
          />
          <div className="shopify-beyond-grid">
            {page.beyondThemes.points.map((point) => (
              <article className="shopify-beyond-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
          <p className="shopify-cross-sell">
            Need a made-to-measure product builder? See{" "}
            <Link className="text-link" to="/services/shopify-product-configurators">
              product configurator development
            </Link>
            .
          </p>
        </Container>
      </section>

      <section className="section shopify-tech-section" id="technologies">
        <Container>
          <SectionHeading
            eyebrow={page.technologies.eyebrow}
            intro={page.technologies.intro}
            title={page.technologies.title}
          />
          <ul className="tag-list tag-list--large shopify-tech-list" aria-label="Shopify technologies">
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
            Related work:{" "}
            <Link className="text-link" to="/services/shopify-product-configurators">
              Product configurators <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/services/react-development">
              React development <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/projects/mirror-configurator">
              Spiegelmax project <FiArrowUpRight aria-hidden="true" />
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
            <Button href={page.finalCta.href} icon="none" variant="primary">
              {page.finalCta.ctaLabel}
            </Button>
          </div>
        </Container>
      </section>

      <Contact defaultCategory={page.contactCategory} />
    </div>
  );
}
