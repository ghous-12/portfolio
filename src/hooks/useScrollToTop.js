import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function scrollToHash(hash, { behavior = "smooth" } = {}) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) {
    return false;
  }

  const target = document.getElementById(id);
  if (!target) {
    return false;
  }

  target.scrollIntoView({ behavior, block: "start" });
  return true;
}

export function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return undefined;
    }

    let cancelled = false;
    let frameId = 0;
    let attempts = 0;
    const maxAttempts = 60;

    const tryScroll = () => {
      if (cancelled) {
        return;
      }

      if (scrollToHash(hash)) {
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        frameId = window.requestAnimationFrame(tryScroll);
      }
    };

    // Wait one tick so the destination route (and PageTransition) can mount.
    const timer = window.setTimeout(() => {
      tryScroll();
    }, 40);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname, hash]);
}
