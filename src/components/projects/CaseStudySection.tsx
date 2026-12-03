import type { ReactNode } from "react";

interface CaseStudySectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

export function CaseStudySection({ number, title, children }: CaseStudySectionProps) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
        <span className="font-mono text-xs text-accent">{number}</span>
        {title}
      </h2>
      <div className="mt-4 leading-relaxed text-muted">{children}</div>
    </section>
  );
}
