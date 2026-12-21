import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheckCircle, FiChevronDown } from "react-icons/fi";
import { Breadcrumbs } from "../../shared/Breadcrumbs.jsx";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { Reveal } from "../../shared/Reveal.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { Contact } from "../home/Contact.jsx";
import { ProjectCard } from "../projects/ProjectCard.jsx";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle.js";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { routeBreadcrumbs, toBreadcrumbList } from "../../../utils/breadcrumbs.js";
import {
  projects,
  reactDevelopmentPage as page,
  seo,
  siteConfig,
} from "../../../utils/constant.jsx";

const JSON_LD_ID = "react-development-jsonld";

function useReactDevelopmentJsonLd() {
  useEffect(() => {
    const payload = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}${seo.reactDevelopment.path}#webpage`,
      name: seo.reactDevelopment.title,
      description: seo.reactDevelopment.description,
      url: `${siteConfig.url}${seo.reactDevelopment.path}`,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@type": "Service",
        name: "React Frontend Development",
        serviceType: [
          "React Frontend Developer",
          "React Developer",
          "Custom React Development",
          "SaaS Frontend Developer",
        ],
        provider: {
          "@id": `${siteConfig.url}/#person`,
        },
        areaServed: "Worldwide",
        url: `${siteConfig.url}${seo.reactDevelopment.path}`,
      },
      author: {
        "@id": `${siteConfig.url}/#person`,
      },
      breadcrumb: toBreadcrumbList(
        siteConfig.url,
        routeBreadcrumbs[seo.reactDevelopment.path],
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

export function ReactDevelopmentPage() {
  const pageRef = useRef(null);
  const featuredProject = projects.find(
    (project) => project.id === page.featuredProjects.primaryId,
  );
  const featuredImage =
    featuredProject?.coverImage ||
    featuredProject?.images?.find((image) => image?.src)?.src ||
    "";
  const supportingProjects = page.featuredProjects.supportingIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  useDocumentTitle(
    seo.reactDevelopment.title,
    seo.reactDevelopment.description,
    seo.reactDevelopment.path,
  );
  useReactDevelopmentJsonLd();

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
            <Breadcrumbs items={routeBreadcrumbs[seo.reactDevelopment.path]} />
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

      <section className="section shopify-featured-section" id="featured-projects">
        <Container>
          <SectionHeading
            eyebrow={page.featuredProjects.eyebrow}
            intro={page.featuredProjects.intro}
            title={page.featuredProjects.title}
          />
          {featuredProject ? (
            <div className="shopify-featured">
              <div className="shopify-featured__visual">
                {featuredImage ? (
                  <img
                    alt={`${featuredProject.title} interface preview`}
                    decoding="async"
                    src={featuredImage}
                  />
                ) : null}
              </div>
              <div className="shopify-featured__body">
                <h3>{featuredProject.title}</h3>
                <p>{page.featuredProjects.primarySummary}</p>
                <p>{page.featuredProjects.primaryNote}</p>
                <div className="shopify-featured__actions">
                  <Button to={`/projects/${featuredProject.id}`}>
                    View the project
                  </Button>
                  <Button to={page.featuredProjects.caseStudyTo} variant="ghost">
                    {page.featuredProjects.caseStudyLabel}
                  </Button>
                  <Button
                    href={page.featuredProjects.midCtaHref}
                    variant="secondary"
                  >
                    {page.featuredProjects.midCtaLabel}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          {supportingProjects.length ? (
            <div className="featured-grid react-supporting-projects">
              {supportingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <section className="section shopify-services-section" id="what-i-can-build">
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

      <section className="section shopify-beyond-section" id="beyond-basics">
        <Container>
          <SectionHeading
            eyebrow={page.beyondBasics.eyebrow}
            intro={page.beyondBasics.intro}
            title={page.beyondBasics.title}
          />
          <div className="shopify-beyond-grid">
            {page.beyondBasics.points.map((point) => (
              <article className="shopify-beyond-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section shopify-types-section" id="application-types">
        <Container>
          <SectionHeading
            eyebrow={page.applicationTypes.eyebrow}
            intro={page.applicationTypes.intro}
            title={page.applicationTypes.title}
          />
          <ul className="shopify-types-list">
            {page.applicationTypes.items.map((item) => (
              <li key={item}>
                <FiCheckCircle aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="shopify-types-note">
            Related services:{" "}
            <Link className="text-link" to="/services">
              All services <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/services/shopify-development">
              Shopify development <FiArrowUpRight aria-hidden="true" />
            </Link>
            {" · "}
            <Link className="text-link" to="/services/shopify-product-configurators">
              Product configurators <FiArrowUpRight aria-hidden="true" />
            </Link>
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
          <ul
            aria-label="React frontend technologies"
            className="tag-list tag-list--large shopify-tech-list"
          >
            {page.technologies.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
