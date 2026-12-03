import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ApproachStep } from "@/types/content";

interface ApproachSectionProps {
  steps: ApproachStep[];
  eyebrow: string;
}

/**
 * "How I work": the ops-problem → product → adoption loop.
 * Rendered as an ordered list, so screen readers announce it as a sequence.
 */
export function ApproachSection({ steps, eyebrow }: ApproachSectionProps) {
  return (
    <section aria-labelledby="approach-title">
      <SectionHeading
        id="approach-title"
        eyebrow={eyebrow}
        title="From an ops headache to a tool people use daily"
        description="Shipping the tool is only half the job. Every product I build follows the same loop, and it doesn't end until the ops team has adopted it."
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/50 font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              {i < steps.length - 1 ? (
                <span aria-hidden="true" className="hidden font-mono text-muted lg:inline">
                  →
                </span>
              ) : (
                <span aria-hidden="true" className="hidden font-mono text-accent lg:inline" title="and repeat">
                  ↺
                </span>
              )}
            </div>
            <h3 className="mt-4 font-semibold">{step.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.description}</p>
            <p className="mt-4 border-t border-border pt-3 font-mono text-xs text-muted">
              output: <span className="text-accent">{step.output}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
