import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ExplodedPage } from "./exploded-page";

export function Hero() {
  return (
    <section className="on-navy overflow-clip">
      <div className="wrap grid items-center gap-x-8 gap-y-6 pt-10 pb-12 md:pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:py-6">
        <div className="relative z-10 lg:col-span-6">
          <p className="text-[0.8rem] font-semibold tracking-[0.09em] text-cyan-2">DISEÑO WEB &amp; DESARROLLO DIGITAL</p>
          <h1 className="mt-5 text-hero">Diseño web estratégico para empresas que quieren crecer.</h1>
          <p className="mt-6 max-w-[48ch] text-lead">
            Diseño y desarrollo sitios web profesionales y tiendas online a medida. Combino diseño, tecnología y
            estrategia para construir plataformas digitales rápidas, funcionales y preparadas para atraer nuevos clientes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contacto">Cotizar mi proyecto <ArrowRight aria-hidden size={18} /></ButtonLink>
            <ButtonLink href="/proyectos" variant="outline">Explorar proyectos</ButtonLink>
          </div>
          <p className="mt-9 text-sm">Valle de Aconcagua · Región de Valparaíso · Chile</p>
        </div>
        <div className="lg:col-span-6"><ExplodedPage /></div>
      </div>
    </section>
  );
}
