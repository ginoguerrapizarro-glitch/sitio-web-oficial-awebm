import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "group inline-flex min-h-13 items-center justify-center gap-3 rounded-[3px] px-6 py-3 text-base font-semibold transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px";

export const buttonStyles = {
  primary: `${base} bg-cyan text-navy hover:bg-white`,
  outline: `${base} border border-line-navy text-white hover:border-cyan hover:bg-navy-2`,
  navy: `${base} bg-navy text-white hover:bg-ink`,
} as const;

export function ButtonLink({
  href, variant = "primary", children, className = "",
}: { href: string; variant?: keyof typeof buttonStyles; children: ReactNode; className?: string }) {
  const cls = `${buttonStyles[variant]} ${className}`;
  return href.startsWith("http")
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}
