import { lazy, Suspense, useEffect, useRef } from "react";
import { FiMapPin } from "react-icons/fi";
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

      // Keep name, copy, and hire CTA visible on first paint; enhance with motion only.
      gsap.fromTo(
        titleLines,
        { yPercent: 28, opacity: 0.35 },
        {
          duration: 0.9,
          ease: "power3.out",
          opacity: 1,
          stagger: 0.08,
          yPercent: 0,
        },
      );

      gsap.fromTo(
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
        { opacity: 0.2, y: 18 },
        {
          duration: 0.75,
          ease: "power3.out",
          opacity: 1,
          stagger: 0.06,
          y: 0,
        },
      );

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
            <Button href="#contact">Book a project</Button>
            <Button to="/projects" variant="ghost">
              View projects
            </Button>
          </div>

          <div className="hero__contacts" aria-label="Location and contact">
            {contactDetails.location ? (
              <span>
                <FiMapPin aria-hidden="true" />
                {contactDetails.location}
              </span>
            ) : null}
            <a className="hero__contact-link" href="#contact">
              Contact details
            </a>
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
      <a
        className="scroll-cue"
        href="#featured-projects"
        aria-label="Scroll to featured work"
      >
        <span />
      </a>
    </section>
  );
}
