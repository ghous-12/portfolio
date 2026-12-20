import { Container } from "../../shared/Container.jsx";
import { Button } from "../../shared/Button.jsx";

export function CaseStudyCta({ cta }) {
  return (
    <section className="section case-cta">
      <Container className="case-cta__inner">
        <div>
          <p className="eyebrow">{cta.kicker}</p>
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          <p className="case-cta__smallprint">{cta.smallprint}</p>
        </div>
        <div className="case-cta__actions">
          <Button icon="none" to={cta.primary?.to || "/#contact"} variant="primary">
            {cta.primary?.label || "Discuss a project"}
          </Button>
          {cta.secondary ? (
            <Button icon="none" to={cta.secondary.to} variant="ghost">
              {cta.secondary.label}
            </Button>
          ) : null}
          {cta.tertiary ? (
            <Button icon="none" to={cta.tertiary.to} variant="ghost">
              {cta.tertiary.label}
            </Button>
          ) : null}
          {cta.quaternary ? (
            <Button
              external={Boolean(cta.quaternary.external || cta.quaternary.href)}
              href={cta.quaternary.href}
              icon="none"
              to={cta.quaternary.to}
              variant="ghost"
            >
              {cta.quaternary.label}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
