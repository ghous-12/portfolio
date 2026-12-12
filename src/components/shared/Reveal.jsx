import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";

export function Reveal({
  as: Component = "div",
  children,
  className = "",
  delay = 0,
  stagger = false,
  start = "top 82%",
  y = 28,
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) {
      return undefined;
    }

    const targets = stagger ? Array.from(ref.current.children) : ref.current;

    if (!targets || (Array.isArray(targets) && targets.length === 0)) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          delay,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            start,
            trigger: ref.current,
          },
          stagger: stagger ? 0.1 : 0,
          y: 0,
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, reducedMotion, stagger, start, y]);

  return (
    <Component ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </Component>
  );
}
