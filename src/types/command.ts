/**
 * Command palette items are plain, serialisable data so they can be built
 * on the server (from content) and passed to the client component as props.
 */

export type CommandGroup = "Pages" | "Projects" | "Links" | "Actions";

export type CommandAction =
  | { type: "navigate"; href: string }
  | { type: "external"; href: string }
  | { type: "copy"; value: string; successMessage: string };

export interface CommandItem {
  id: string;
  label: string;
  group: CommandGroup;
  /** Short right-aligned hint, e.g. a category. */
  hint?: string;
  /** Extra words that should match search but aren't displayed. */
  keywords?: string[];
  action: CommandAction;
}
