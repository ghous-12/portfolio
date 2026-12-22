import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { contactDetails } from "../../../utils/constant.jsx";

export function StickyHire() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearContact = location.hash === "#contact";
      const scrolled = window.scrollY > window.innerHeight * 0.55;
      setVisible(scrolled && !nearContact);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.hash, location.pathname]);

  if (location.pathname !== "/") {
    return (
      <Link
        aria-label={contactDetails.cta}
        className={`sticky-hire ${visible ? "is-visible" : ""}`}
        to="/#contact"
      >
        {contactDetails.cta}
      </Link>
    );
  }

  return (
    <a
      aria-label={contactDetails.cta}
      className={`sticky-hire ${visible ? "is-visible" : ""}`}
      href="#contact"
    >
      {contactDetails.cta}
    </a>
  );
}
