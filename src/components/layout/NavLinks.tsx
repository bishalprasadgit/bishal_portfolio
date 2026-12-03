"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinksProps {
  items: readonly { label: string; href: string }[];
}

/** Client component only because it needs the current path for the active state. */
export function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-1 sm:flex">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                active ? "text-text" : "text-muted hover:text-text"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
