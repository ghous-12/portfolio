import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

export function CaseStudyLightbox({ stage, onClose }) {
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    if (!stage) {
      return undefined;
    }

    previouslyFocusedRef.current = document.activeElement;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = closeButtonRef.current;
      if (!focusable) {
        return;
      }

      event.preventDefault();
      focusable.focus();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      if (
        previouslyFocusedRef.current instanceof HTMLElement &&
        document.contains(previouslyFocusedRef.current)
      ) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [stage, onClose]);

  if (!stage) {
    return null;
  }

  return createPortal(
    <div
      aria-label="UI screenshot lightbox"
      aria-modal="true"
      className="case-lightbox"
      role="dialog"
      onClick={onClose}
    >
      <button
        aria-label="Close screenshot"
        className="case-lightbox__close"
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
      >
        <FiX aria-hidden="true" />
      </button>
      <img
        alt={stage.alt}
        className="case-lightbox__image"
        src={stage.image}
        onClick={(event) => event.stopPropagation()}
      />
    </div>,
    document.body,
  );
}
