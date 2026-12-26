import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function Header() {
  return (
    <header className="on-navy sticky top-0 z-40 border-b border-line-navy">
      <div className="wrap flex h-18 items-center justify-between gap-8">
        <Link href="/" aria-label="AWEBM, inicio"><Logo /></Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <NavLinks className="flex items-center gap-9" itemClassName="inline-flex min-h-11 items-center text-[0.95rem] font-medium" />
        </nav>
        <div className="hidden lg:block"><ButtonLink href="/contacto" className="min-h-11! px-5! py-2! text-[0.95rem]!">Cotizar proyecto</ButtonLink></div>
        <MobileMenu />
      </div>
    </header>
  );
}
