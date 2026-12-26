"use client";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";

/** <dialog> nativo: foco atrapado, Escape y fondo inerte sin código extra. */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && ref.current?.close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const wa = whatsappUrl();
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => ref.current?.showModal()} aria-haspopup="dialog" className="-mr-2 inline-flex size-12 items-center justify-center text-white">
        <Menu aria-hidden size={26} /><span className="sr-only">Abrir menú</span>
      </button>
      <dialog ref={ref} aria-label="Menú" className="menu on-navy m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto">
        <div className="wrap flex min-h-full flex-col pb-10">
          <div className="flex h-18 items-center justify-between">
            <Logo />
            <button type="button" onClick={close} className="-mr-2 inline-flex size-12 items-center justify-center text-white">
              <X aria-hidden size={26} /><span className="sr-only">Cerrar menú</span>
            </button>
          </div>
          <nav aria-label="Menú móvil" className="my-10">
            <NavLinks onNavigate={close} className="border-t border-line-navy" itemClassName="block border-b border-line-navy py-4 font-display text-[1.75rem] font-semibold" />
          </nav>
          <div className="mt-auto grid gap-3" onClick={close}>
            <ButtonLink href="/contacto">Cotizar mi proyecto</ButtonLink>
            {wa && <ButtonLink href={wa} variant="outline">Escribir por WhatsApp</ButtonLink>}
            <p className="mt-4 text-sm">{site.location}</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
