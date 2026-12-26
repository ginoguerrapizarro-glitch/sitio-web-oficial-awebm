"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

export function NavLinks({ className, itemClassName, onNavigate }: { className: string; itemClassName: string; onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <ul className={className}>
      {nav.map((n) => {
        const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
        return (
          <li key={n.href}>
            <Link
              href={n.href}
              onClick={onNavigate}
              aria-current={active ? (path === n.href ? "page" : "true") : undefined}
              className={`underline-offset-8 decoration-2 decoration-cyan transition-colors hover:text-white aria-[current]:text-white aria-[current]:underline ${itemClassName}`}
            >
              {n.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
