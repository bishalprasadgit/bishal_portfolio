"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";

import type { CommandGroup, CommandItem } from "@/types/command";

const GROUP_ORDER: CommandGroup[] = ["Pages", "Projects", "Links", "Actions"];

interface CommandPaletteProps {
  items: CommandItem[];
}

/** Case-insensitive match against label, group, hint and keywords. */
function matches(item: CommandItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [item.label, item.group, item.hint ?? "", ...(item.keywords ?? [])].join(" ").toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

// Detect Apple platforms without causing a hydration mismatch.
const noopSubscribe = () => () => {};
function useIsApple(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent),
    () => true,
  );
}

export function CommandPalette({ items }: CommandPaletteProps) {
  const router = useRouter();
  const isApple = useIsApple();
  const listboxId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState("");

  const results = useMemo(() => items.filter((item) => matches(item, query)), [items, query]);

  // Results grouped for display, while keeping each item's flat index for keyboard navigation.
  const grouped = useMemo(() => {
    let index = 0;
    return GROUP_ORDER.map((group) => ({
      group,
      entries: results.filter((r) => r.group === group).map((item) => ({ item, index: index++ })),
    })).filter((g) => g.entries.length > 0);
  }, [results]);
  const flatOrder = useMemo(() => grouped.flatMap((g) => g.entries.map((e) => e.item)), [grouped]);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setStatus("");
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => setOpen(false), []);

  // Sync React state with the native <dialog> (which gives us focus trapping + Esc for free).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Global shortcuts: ⌘K / Ctrl+K toggles, "/" opens when not typing.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
        return;
      }
      const target = e.target as HTMLElement | null;
      const typing = target?.closest("input, textarea, [contenteditable='true']");
      if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        openPalette();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openPalette, closePalette]);

  // Keep the active option visible while arrowing through a long list.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${listboxId}-opt-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open, listboxId]);

  async function run(item: CommandItem) {
    const { action } = item;
    switch (action.type) {
      case "navigate":
        closePalette();
        router.push(action.href);
        break;
      case "external":
        closePalette();
        window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "copy":
        try {
          await navigator.clipboard.writeText(action.value);
          setStatus(action.successMessage);
        } catch {
          setStatus(`Couldn't copy — ${action.value}`);
        }
        break;
    }
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (flatOrder.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % flatOrder.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + flatOrder.length) % flatOrder.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = flatOrder[activeIndex];
      if (item) void run(item);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-haspopup="dialog"
        className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/50 hover:text-text"
      >
        <span>Search</span>
        <kbd className="hidden rounded border border-border bg-surface-2 px-1.5 font-mono text-[11px] sm:inline">
          {isApple ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Command menu"
        onClose={closePalette}
        onClick={(e) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (e.target === dialogRef.current) closePalette();
        }}
        className="m-auto mt-[12vh] w-[min(92vw,36rem)] rounded-xl border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <span aria-hidden="true" className="font-mono text-accent">
            &gt;
          </span>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={flatOrder.length ? `${listboxId}-opt-${activeIndex}` : undefined}
            aria-autocomplete="list"
            placeholder="Jump to a page, project or link…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
              setStatus("");
            }}
            onKeyDown={onInputKeyDown}
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted"
            spellCheck={false}
            autoComplete="off"
          />
        </div>

        <div id={listboxId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted">No results for “{query}”.</p>
          ) : (
            grouped.map(({ group, entries }) => (
              <div key={group} role="group" aria-label={group} className="mb-2 last:mb-0">
                <p className="px-3 pt-2 pb-1 font-mono text-[11px] tracking-wider text-muted uppercase">{group}</p>
                {entries.map(({ item, index }) => {
                  const active = index === activeIndex;
                  return (
                    <div
                      key={item.id}
                      id={`${listboxId}-opt-${index}`}
                      role="option"
                      aria-selected={active}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => void run(item)}
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm ${
                        active ? "bg-accent-soft text-text" : "text-muted"
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted">
                        {item.hint}
                        {item.action.type === "external" ? <span aria-label="opens in new tab">↗</span> : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[11px] text-muted">
          <span>↑↓ navigate · ↵ open · esc close</span>
          <span role="status" aria-live="polite" className="text-accent">
            {status}
          </span>
        </div>
      </dialog>
    </>
  );
}
