import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "../../../lib/gsap.js";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";

export function PageTransition({ children }) {
  const ref = useRef(null);
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) {
      return undefined;
    }

    // Skip cinematic wipe on unknown routes — keep recovery calm.
    const isNotFoundRoute =
      !["/", "/projects", "/case-study", "/services"].some(
        (path) =>
          location.pathname === path ||
          location.pathname.startsWith(`${path}/`),
      ) && location.pathname !== "/";

    const ctx = gsap.context(() => {
      if (isNotFoundRoute) {
        gsap.fromTo(
          ref.current,
          { autoAlpha: 0.85, y: 12 },
          {
            autoAlpha: 1,
            duration: 0.45,
            ease: "power3.out",
            y: 0,
          },
        );
        return;
      }

      gsap.fromTo(
        ref.current,
        {
          autoAlpha: 0.92,
          clipPath: "inset(0 0 12% 0)",
          filter: "blur(4px)",
          y: 28,
        },
        {
          autoAlpha: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 0.75,
          ease: "power3.out",
          filter: "blur(0px)",
          y: 0,
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [location.pathname, reducedMotion]);

  return (
    <div ref={ref} className="page-transition">
      {children}
    </div>
  );
}
