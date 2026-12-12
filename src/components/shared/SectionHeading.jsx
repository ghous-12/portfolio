import { Reveal } from "./Reveal.jsx";

export function SectionHeading({
  align = "left",
  eyebrow,
  intro,
  title,
}) {
  return (
    <Reveal
      className={`section-heading section-heading--${align}`}
      stagger
      y={22}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </Reveal>
  );
}
