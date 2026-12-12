import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap.js";
import { useReducedMotion } from "./useReducedMotion.js";

export function useGsapContext(scopeRef, setup, deps = []) {
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !scopeRef?.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      setup({ gsap, ScrollTrigger });
    }, scopeRef);

    return () => ctx.revert();
    // Setup callbacks are intentionally excluded; callers pass deps for invalidation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, scopeRef, ...deps]);

  return reducedMotion;
}
