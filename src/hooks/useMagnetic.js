import { useEffect } from "react";
import { gsap } from "../lib/gsap.js";
import { useReducedMotion } from "./useReducedMotion.js";

export function useMagnetic(ref, { strength = 0.32, disabled = false } = {}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref?.current;

    if (reducedMotion || disabled || !element) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;

      gsap.to(element, {
        duration: 0.4,
        ease: "power2.out",
        x: offsetX * strength,
        y: offsetY * strength,
      });
    };

    const handlePointerLeave = () => {
      gsap.to(element, {
        duration: 0.55,
        ease: "power3.out",
        x: 0,
        y: 0,
      });
    };

    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      gsap.set(element, { clearProps: "transform" });
    };
  }, [disabled, reducedMotion, ref, strength]);
}
