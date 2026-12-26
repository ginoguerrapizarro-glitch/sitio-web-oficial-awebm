import Link from "next/link";
import type { ReactNode } from "react";

export function PageIntro({ title, lead, crumb, children }: { title: string; lead: string; crumb?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <section className="on-navy">
      <div className="wrap pt-14 pb-16 md:pt-24 md:pb-24">
        {crumb && (
          <nav aria-label="Ruta" className="mb-8">
            <Link href={crumb.href} className="link inline-flex min-h-11 items-center">{crumb.label}</Link>
          </nav>
        )}
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h1 className="text-hero lg:col-span-9">{title}</h1>
          <p className="max-w-[60ch] text-lead lg:col-span-6 lg:col-start-7">{lead}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
