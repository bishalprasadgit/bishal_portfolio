interface TechListProps {
  items: string[];
  /** Limit how many are shown; the rest collapse into "+N". */
  max?: number;
}

export function TechList({ items, max }: TechListProps) {
  const shown = max ? items.slice(0, max) : items;
  const hidden = items.length - shown.length;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {shown.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted"
        >
          {item}
        </li>
      ))}
      {hidden > 0 ? (
        <li className="px-1 py-0.5 font-mono text-xs text-muted" aria-label={`${hidden} more`}>
          +{hidden}
        </li>
      ) : null}
    </ul>
  );
}
