import { Link } from "react-router-dom";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { useMagnetic } from "../../hooks/useMagnetic.js";

export function Button({
  children,
  className = "",
  download = false,
  external = false,
  href,
  icon = "arrow",
  magnetic = false,
  to,
  variant = "primary",
  ...props
}) {
  const shouldMagnet = magnetic || variant === "primary";
  const magneticRef = useMagnetic(0.22, shouldMagnet);
  const buttonClass = `button button--${variant} ${className}`.trim();
  const iconElement =
    icon === "download" ? (
      <FiDownload aria-hidden="true" />
    ) : icon === "none" ? null : (
      <FiArrowUpRight aria-hidden="true" />
    );

  const content = (
    <>
      <span>{children}</span>
      {iconElement}
    </>
  );

  const ref = shouldMagnet ? magneticRef : undefined;

  if (to) {
    return (
      <Link ref={ref} className={buttonClass} to={to} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        className={buttonClass}
        download={download}
        href={href}
        rel={external ? "noopener noreferrer" : undefined}
        target={external ? "_blank" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} className={buttonClass} type="button" {...props}>
      {content}
    </button>
  );
}
