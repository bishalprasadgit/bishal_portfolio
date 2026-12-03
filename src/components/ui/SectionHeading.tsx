import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Small mono label above the title, e.g. "01 / work". */
  eyebrow: string;
  title: string;
  description?: ReactNode;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="font-mono text-xs tracking-wider text-accent uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description ? <p className="mt-3 text-muted">{description}</p> : null}
    </header>
  );
}
