/**
 * Formats an ISO year-month ("2024-01") as "Jan 2024".
 * Uses a fixed locale + UTC so server and client output always match.
 */
export function formatYearMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

export function formatRange(start: string, end: string | null): string {
  return `${formatYearMonth(start)} — ${end ? formatYearMonth(end) : "Present"}`;
}

/**
 * LinkedIn-style duration between two year-months, inclusive: "1 yr 2 mos".
 * Only used for finished roles — the site is pre-built, so a "Present"
 * duration would go stale between deploys.
 */
export function formatDuration(start: string, end: string): string {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  if (!sy || !sm || !ey || !em) return "";
  const total = (ey - sy) * 12 + (em - sm) + 1;
  if (total <= 0) return "";
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.join(" ");
}
