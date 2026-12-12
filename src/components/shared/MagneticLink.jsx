import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { useMagnetic } from "../../hooks/useMagnetic.js";

export function MagneticLink({
  children,
  className = "",
  external = false,
  href,
  strength = 0.28,
  to,
}) {
  const ref = useRef(null);
  useMagnetic(ref, { strength });

  const content = (
    <>
      <span>{children}</span>
      <FiArrowUpRight aria-hidden="true" />
    </>
  );

  if (to) {
    return (
      <Link ref={ref} className={`magnetic-link ${className}`.trim()} to={to}>
        {content}
      </Link>
    );
  }

  return (
    <a
      ref={ref}
      className={`magnetic-link ${className}`.trim()}
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      {content}
    </a>
  );
}
