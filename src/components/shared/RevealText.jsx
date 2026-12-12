import { Reveal } from "./Reveal.jsx";

export function RevealText({ as = "div", children, className = "" }) {
  return (
    <Reveal as={as} className={`reveal-text ${className}`.trim()} y={24}>
      {children}
    </Reveal>
  );
}
