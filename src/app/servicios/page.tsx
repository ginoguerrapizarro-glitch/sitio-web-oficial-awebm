import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaBand } from "@/components/ui/cta-band";
import { PageIntro } from "@/components/ui/page-intro";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Servicios de diseño web, tiendas online, mantenimiento y SEO",
  description:
    "Desarrollo de sitios web, diseño de tiendas online con WooCommerce, mantenimiento de páginas web y posicionamiento SEO para negocios de Chile.",
  path: "/servicios",
});

export default function Servicios() {
  return (
    <>
      <PageIntro
        title="Cuatro servicios, un mismo criterio."
        lead="Diseñar, vender, mantener y aparecer en Google son partes del mismo trabajo. Puedes comenzar por la que tu negocio necesita hoy."
      />
      <section className="band" aria-labelledby="punto">
        <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 id="punto" className="text-sub lg:col-span-4">¿En qué punto está tu negocio?</h2>
          <ul className="border-t border-navy lg:col-span-8">
            {services.map((s) => (
              <li key={s.slug} className="grid items-baseline gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_18rem]">
                <p className="max-w-[46ch] text-lg text-navy">{s.when}</p>
                <a href={`#${s.slug}`} className="link inline-flex min-h-11 items-center font-semibold text-navy">{s.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`band scroll-mt-16 ${i % 2 ? "" : "bg-mist"}`}>
          <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <h2 className="text-title lg:col-span-9">{s.name}</h2>
            <p className={`max-w-[48ch] text-lead text-navy lg:col-span-5 ${i % 2 ? "lg:order-3 lg:col-start-8" : ""}`}>{s.headline} <span className="text-ink">{s.intro}</span></p>
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : "lg:col-start-7"}`}>
              <h3 className="text-lg">Qué incluye</h3>
              <ul className="mt-3 border-t border-navy">
                {s.includes.map((x) => <li key={x} className="border-b border-line py-3">{x}</li>)}
              </ul>
              <ArrowLink href={`/servicios/${s.slug}`} context={`de ${s.name}`} className="mt-6 text-navy">Conocer servicio</ArrowLink>
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="¿No sabes cuál necesitas?" body="Cuéntame qué está pasando con tu sitio o tu negocio y te digo por dónde conviene partir." label="Solicitar cotización" />
    </>
  );
}
