import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion.js";

/** Subtle cursor magnetism for hire CTAs — disabled under reduced motion. */
export function useMagnetic(strength = 0.28, enabled = true) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (
      !enabled ||
      reducedMotion ||
      !node ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return undefined;
    }

    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      node.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };

    const onLeave = () => {
      node.style.transform = "";
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);

    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      node.style.transform = "";
    };
  }, [enabled, reducedMotion, strength]);

  return ref;
}
