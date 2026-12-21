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

    // Skip blur on unknown routes — it reads as a broken page, not polish.
    const isNotFoundRoute =
      !["/", "/projects", "/case-study", "/services"].some(
        (path) =>
          location.pathname === path ||
          location.pathname.startsWith(`${path}/`),
      ) && location.pathname !== "/";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        {
          autoAlpha: 0,
          filter: isNotFoundRoute ? "blur(0px)" : "blur(6px)",
          y: isNotFoundRoute ? 10 : 22,
        },
        {
          autoAlpha: 1,
          duration: 0.65,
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
