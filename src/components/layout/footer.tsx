import Link from "next/link";
import { nav, site, whatsappLabel, whatsappUrl } from "@/data/site";
import { services } from "@/data/services";
import { Logo } from "./logo";

const item = "inline-flex min-h-11 items-center underline-offset-8 decoration-cyan decoration-2 hover:text-white hover:underline md:min-h-9";

export function Footer() {
  const wa = whatsappUrl();
  return (
    <footer className="on-navy">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-3 text-white">{site.longName}.</p>
            <p className="mt-5 max-w-[38ch]">Diseño y desarrollo web para empresas, profesionales y negocios.</p>
          </div>
          <nav aria-label="Pie de página" className="lg:col-span-2">
            <h2 className="mb-3 text-base">Navegación</h2>
            <ul>{nav.map((n) => <li key={n.href}><Link className={item} href={n.href}>{n.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Servicios" className="lg:col-span-2">
            <h2 className="mb-3 text-base">Servicios</h2>
            <ul>{services.map((s) => <li key={s.slug}><Link className={item} href={`/servicios/${s.slug}`}>{s.short}</Link></li>)}</ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="mb-3 text-base">Contacto</h2>
            {wa && <p><a className={item} href={wa} target="_blank" rel="noopener noreferrer">WhatsApp {whatsappLabel()}</a></p>}
            {site.email && <p><a className={item} href={`mailto:${site.email}`}>{site.email}</a></p>}
            <address className="mt-2 max-w-[26ch] not-italic">{site.location}.</address>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-line-navy pt-6 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} AWEBM. Todos los derechos reservados.</p>
          <p>Desarrollado por AWEBM.</p>
        </div>
      </div>
    </footer>
  );
}
