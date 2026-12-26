import { ContactForm } from "@/components/contact/contact-form";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageIntro } from "@/components/ui/page-intro";
import { site, whatsappLabel, whatsappUrl } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contacto y cotización de páginas web",
  description: "Cotiza tu sitio web, tienda online o rediseño. Cuéntame qué necesita tu negocio por formulario o WhatsApp. Valle de Aconcagua, Región de Valparaíso.",
  path: "/contacto",
});

export default function Contacto() {
  const wa = whatsappUrl();
  return (
    <>
      <PageIntro
        title="Cuéntame qué necesitas para tu negocio."
        lead="Si estás pensando en crear un sitio web, renovar tu página actual o desarrollar una tienda online, conversemos sobre tu proyecto."
      />
      <section className="band">
        <div className="wrap grid gap-x-10 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7"><ContactForm whatsapp={wa} /></div>
          <aside aria-label="Otras formas de contacto" className="space-y-10 lg:col-span-4 lg:col-start-9">
            {wa && (
              <div>
                <h2 className="text-2xl">¿Prefieres WhatsApp?</h2>
                <p className="mt-2">Escríbeme directamente al {whatsappLabel()}.</p>
                <ArrowLink href={wa} className="mt-2 text-navy">Abrir WhatsApp</ArrowLink>
              </div>
            )}
            {site.email && <div><h2 className="text-2xl">Correo</h2><p className="mt-2"><a className="link text-navy" href={`mailto:${site.email}`}>{site.email}</a></p></div>}
            <div>
              <h2 className="text-2xl">Ubicación</h2>
              <address className="mt-2 not-italic">{site.location}.</address>
              <p className="mt-2">Trabajo con clientes de todo Chile, por reuniones y comunicación remota.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
