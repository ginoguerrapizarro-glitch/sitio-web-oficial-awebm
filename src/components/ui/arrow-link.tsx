import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/** `context` completa el texto para lectores de pantalla y buscadores. */
export function ArrowLink({ href, children, context, className = "" }: { href: string; children: ReactNode; context?: string; className?: string }) {
  const external = href.startsWith("http");
  const Icon = external ? ArrowUpRight : ArrowRight;
  const cls = `group inline-flex min-h-11 items-center gap-2.5 font-semibold ${className}`;
  const inner = (
    <>
      <span className="link">{children}{context && <span className="sr-only"> {context}</span>}</span>
      <Icon aria-hidden size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}<span className="sr-only">(se abre en otra pestaña)</span></a>
    : <Link href={href} className={cls}>{inner}</Link>;
}
