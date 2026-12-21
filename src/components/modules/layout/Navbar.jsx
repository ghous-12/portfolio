import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import {
  contactDetails,
  navigationLinks,
  siteConfig,
} from "../../../utils/constant.jsx";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (location.pathname !== "/") {
      return undefined;
    }

    if (location.hash) {
      setActiveSection(location.hash.replace(/^#/, ""));
    }

    const sectionIds = [
      "home",
      "featured-projects",
      "experience",
      "services",
      "about",
      "skills",
      "education",
      "contact",
      ...navigationLinks.map((link) => link.sectionId).filter(Boolean),
    ];
    const uniqueSectionIds = [...new Set(sectionIds)];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry) {
          const id = visibleEntry.target.id;
          // Map mid-page sections without nav items onto the closest nav cue.
          if (id === "featured-projects" || id === "experience") {
            setActiveSection("home");
          } else if (id === "skills") {
            // No nav item for Skills — avoid falsely lighting About.
            setActiveSection("skills");
          } else if (id === "education") {
            setActiveSection("about");
          } else {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.45] },
    );

    uniqueSectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, [location.hash, location.pathname]);

  const handleNavigation = (event, link) => {
    setMenuOpen(false);

    if (!link.sectionId) {
      return;
    }

    event.preventDefault();
    setActiveSection(link.sectionId);

    if (location.pathname === "/") {
      const target = document.getElementById(link.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${link.sectionId}`);
      }
      return;
    }

    navigate({ hash: link.sectionId, pathname: "/" });
  };

  const isLinkActive = (link) => {
    if (link.route) {
      return location.pathname.startsWith(link.route);
    }

    return location.pathname === "/" && activeSection === link.sectionId;
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Primary navigation" className="navbar">
        <button
          aria-controls="primary-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="nav-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <Link
          aria-label={`${siteConfig.name} home`}
          className="brand"
          to="/#home"
          onClick={(event) =>
            handleNavigation(event, { sectionId: "home", href: "/#home" })
          }
        >
          <span className="brand__mark">{siteConfig.initials}</span>
          <span className="brand__text">{siteConfig.name}</span>
        </Link>

        <div
          className={`nav-panel ${menuOpen ? "is-open" : ""}`}
          id="primary-menu"
        >
          <ul className="nav-links">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  aria-current={isLinkActive(link) ? "page" : undefined}
                  className={isLinkActive(link) ? "is-active" : ""}
                  to={link.href}
                  onClick={(event) => handleNavigation(event, link)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            className="nav-cta"
            to="/#contact"
            onClick={(event) =>
              handleNavigation(event, {
                sectionId: "contact",
                href: "/#contact",
              })
            }
          >
            {contactDetails.cta}
          </Link>
        </div>
      </nav>
    </header>
  );
}
