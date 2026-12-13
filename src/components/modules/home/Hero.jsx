import { lazy, Suspense, useEffect, useRef } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { gsap } from "../../../lib/gsap.js";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";
import {
  contactDetails,
  profile,
  siteConfig,
  socialLinks,
} from "../../../utils/constant.jsx";

const HeroCanvas = lazy(() =>
  import("./HeroCanvas.jsx").then((module) => ({ default: module.HeroCanvas })),
);

export function Hero() {
  const heroRef = useRef(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const titleLines = gsap.utils.toArray(".hero__title span > em");

      gsap.set(titleLines, { yPercent: 110 });
      gsap.set(
        [
          ".hero__kicker",
          ".hero__copy",
          ".hero__actions",
          ".hero__contacts",
          ".hero__socials",
          ".hero-portrait",
          ".hero-tech",
          ".scroll-cue",
        ],
        { autoAlpha: 0 },
      );

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(".hero__kicker", { autoAlpha: 1, duration: 0.55, y: 0 }, 0.05)
        .fromTo(".hero__kicker", { y: 16 }, { duration: 0.55, y: 0 }, 0.05)
        .to(titleLines, { duration: 1, stagger: 0.1, yPercent: 0 }, 0.12)
        .to(
          [".hero__copy", ".hero__actions", ".hero__contacts", ".hero__socials"],
          { autoAlpha: 1, duration: 0.8, stagger: 0.1, y: 0 },
          "-=0.55",
        )
        .fromTo(
          [".hero__copy", ".hero__actions", ".hero__contacts", ".hero__socials"],
          { y: 24 },
          { duration: 0.8, stagger: 0.1, y: 0 },
          "<",
        )
        .to(".hero-portrait", { autoAlpha: 1, duration: 1, scale: 1 }, "-=0.7")
        .fromTo(
          ".hero-portrait",
          { scale: 0.94 },
          { duration: 1, scale: 1 },
          "<",
        )
        .to(".hero-tech", { autoAlpha: 1, duration: 0.6 }, "-=0.4")
        .to(".scroll-cue", { autoAlpha: 1, duration: 0.5 }, "-=0.25");

      gsap.to(".hero__visual", {
        ease: "none",
        scrollTrigger: {
          end: "bottom top",
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
          scrub: 0.9,
          start: "top top",
          trigger: heroRef.current,
        },
        y: 70,
      });

      gsap.to(".hero__content", {
        ease: "none",
        scrollTrigger: {
          end: "bottom top",
          scrub: 0.85,
          start: "top top",
          trigger: heroRef.current,
        },
        y: 48,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={heroRef} className="hero-section section" id="home">
      {!reducedMotion ? (
        <Suspense fallback={null}>
          <HeroCanvas progressRef={progressRef} />
        </Suspense>
      ) : null}
      <Container className="hero-layout">
        <div className="hero__content">
          <p className="eyebrow hero__kicker">{profile.eyebrow}</p>
          <h1 className="hero__title" aria-label={siteConfig.name}>
            {siteConfig.name.split(" ").map((word) => (
              <span key={word}>
                <em>{word}</em>
              </span>
            ))}
          </h1>
          <p className="hero__copy">{profile.intro}</p>

          <div className="hero__actions">
            <Button to="/projects">View projects</Button>
            <Button to="/services" variant="ghost">
              View services
            </Button>
          </div>

          <div className="hero__contacts" aria-label="Contact details">
            {contactDetails.location ? (
              <span>
                <FiMapPin aria-hidden="true" />
                {contactDetails.location}
              </span>
            ) : null}
            {contactDetails.email ? (
              <a href={`mailto:${contactDetails.email}`}>
                <FiMail aria-hidden="true" />
                {contactDetails.email}
              </a>
            ) : null}
            {contactDetails.phone ? (
              <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}>
                <FiPhone aria-hidden="true" />
                {contactDetails.phone}
              </a>
            ) : null}
          </div>

          {socialLinks.length ? (
            <div className="hero__socials">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    href={link.href}
                    key={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={link.label}
                  >
                    {Icon ? <Icon aria-hidden="true" /> : null}
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="hero__visual">
          <div className="hero-portrait">
            <img
              alt={siteConfig.name}
              className="hero-portrait__image"
              decoding="async"
              fetchPriority="high"
              height={640}
              src="/profile/portrait.png"
              width={640}
            />
          </div>
          <ul className="hero-tech" aria-label="Core technologies">
            {profile.heroTechnologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </Container>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span />
      </a>
    </section>
  );
}
