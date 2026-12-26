import { Hero } from "@/components/home/hero";
import { ProjectsTeaser } from "@/components/home/projects-teaser";
import { Pillars, Presentation, Process, ServicesIndex, Testimonials } from "@/components/home/sections";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { JsonLd } from "@/components/ui/json-ld";
import { faq } from "@/data/home";
import { faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AWEBM | Diseño web en Valle de Aconcagua y todo Chile",
  absolute: true,
  description:
    "Diseño y desarrollo de sitios web y tiendas online a medida. Atención directa desde el Valle de Aconcagua, Región de Valparaíso, para empresas de todo Chile.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Presentation />
      <ServicesIndex />
      <ProjectsTeaser />
      <Pillars />
      <Testimonials />
      <Process />
      <div className="border-t border-line"><Faq items={faq} /></div>
      <CtaBand
        title="Hablemos de tu próximo proyecto digital."
        body="Cuéntame qué necesitas para tu negocio. Revisaremos tu idea y te propondré una solución web acorde a tus objetivos."
        label="Solicitar cotización"
      />
      <JsonLd data={faqLd(faq)} />
    </>
  );
}
