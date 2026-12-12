import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiPhone } from "react-icons/fi";
import { Button } from "../../shared/Button.jsx";
import { gsap } from "../../../lib/gsap.js";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";
import {
  contactDetails,
  navigationLinks,
  siteConfig,
  socialLinks,
} from "../../../utils/constant.jsx";

export function Footer() {
  const footerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  useEffect(() => {
    if (reducedMotion || !footerRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-cta, .footer-meta, .footer-nav, .footer-copy",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 85%",
            trigger: footerRef.current,
          },
          stagger: 0.1,
          y: 0,
        },
      );

      gsap.fromTo(
        ".footer-word",
        { autoAlpha: 0.04, y: 64 },
        {
          autoAlpha: 0.16,
          ease: "none",
          scrollTrigger: {
            end: "bottom bottom",
            scrub: 0.7,
            start: "top bottom",
            trigger: footerRef.current,
          },
          y: 0,
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="container footer-grid">
        <div className="footer-cta">
          <p className="eyebrow">{siteConfig.footer.eyebrow}</p>
          <h2>{siteConfig.footer.ctaTitle}</h2>
          <Button to="/#contact">{contactDetails.cta}</Button>
        </div>

        <div className="footer-meta">
          <a href={`mailto:${contactDetails.email}`}>
            <FiMail aria-hidden="true" />
            {contactDetails.email}
          </a>
          <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}>
            <FiPhone aria-hidden="true" />
            {contactDetails.phone}
          </a>

          {socialLinks.length ? (
            <div className="footer-socials">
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

        <nav aria-label="Footer navigation" className="footer-nav">
          {navigationLinks.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="footer-copy">
          &copy; {year} {siteConfig.name}. {siteConfig.footer.credit}
        </p>
      </div>
      <p aria-hidden="true" className="footer-word">
        {siteConfig.name}
      </p>
    </footer>
  );
}
