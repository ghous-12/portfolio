import { Link } from "react-router-dom";
import { Container } from "../../shared/Container.jsx";
import { Button } from "../../shared/Button.jsx";

export function CaseStudyCta({ cta }) {
  const secondary = cta.secondary || cta.tertiary || cta.quaternary;
  const relatedLinks = cta.relatedLinks || [];

  return (
    <section className="section case-cta">
      <Container className="case-cta__inner">
        <div>
          <p className="eyebrow">{cta.kicker}</p>
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          {cta.smallprint ? (
            <p className="case-cta__smallprint">{cta.smallprint}</p>
          ) : null}
          {relatedLinks.length ? (
            <div className="case-cta__related">
              {cta.relatedIntro ? <p>{cta.relatedIntro}</p> : null}
              <p className="case-cta__related-links">
                {relatedLinks.map((link) => (
                  <Link className="text-link" key={link.to} to={link.to}>
                    {link.label}
                  </Link>
                ))}
              </p>
            </div>
          ) : null}
        </div>
        <div className="case-cta__actions">
          <Button
            icon="none"
            to={cta.primary?.to || "/#contact"}
            variant="primary"
          >
            {cta.primary?.label || "Book a project"}
          </Button>
          {secondary ? (
            <Button
              external={Boolean(secondary.external || secondary.href)}
              href={secondary.href}
              icon="none"
              to={secondary.to}
              variant="ghost"
            >
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
