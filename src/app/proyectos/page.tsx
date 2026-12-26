import { ArrowLink } from "@/components/ui/arrow-link";
import { CtaBand } from "@/components/ui/cta-band";
import { PageIntro } from "@/components/ui/page-intro";
import { ProjectCover } from "@/components/ui/project-cover";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Proyectos de diseño web y tiendas online",
  description: "Sitios corporativos y tiendas online desarrollados por AWEBM para empresas y negocios de Chile. Conoce qué necesitaba cada proyecto y cómo se resolvió.",
  path: "/proyectos",
});

export default function Proyectos() {
  return (
    <>
      <PageIntro
        title="Trabajo digital pensado para proyectos reales."
        lead="Cada sitio web responde a una necesidad diferente. Estos son algunos de los proyectos desarrollados para empresas y negocios de distintos sectores."
      />
      <div className="wrap">
        {projects.map((p) => (
          <article key={p.slug} id={p.slug} className="group scroll-mt-18 border-b border-line py-16 last:border-0 md:py-24">
            <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
              <ProjectCover project={p} sizes="(min-width: 1024px) 62vw, 92vw" className="aspect-[16/10] self-start lg:col-span-8" />
              <div className="lg:col-span-4">
                <h2 className="text-sub">{p.name}</h2>
                <dl className="mt-5 grid grid-cols-[6.5rem_1fr] gap-y-1.5 border-y border-line py-4 text-[0.95rem]">
                  <dt>Cliente</dt><dd className="font-medium text-navy">{p.client}</dd>
                  <dt>Categoría</dt><dd className="font-medium text-navy">{p.category}</dd>
                  {p.technologies.length > 0 && <><dt>Tecnologías</dt><dd className="font-medium text-navy">{p.technologies.join(", ")}</dd></>}
                </dl>
                <h3 className="mt-6 text-lg">El proyecto</h3>
                <p className="mt-1 max-w-[48ch]">{p.description}</p>
                <h3 className="mt-5 text-lg">La solución</h3>
                <p className="mt-1 max-w-[48ch]">{p.solution}</p>
                {p.url && <ArrowLink href={p.url} context={`de ${p.name}`} className="mt-4 text-navy">Visitar sitio</ArrowLink>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <CtaBand title="El próximo puede ser el tuyo." body="Cuéntame qué necesitas para tu negocio y te propondré una solución web acorde a tus objetivos." label="Solicitar cotización" />
    </>
  );
}
