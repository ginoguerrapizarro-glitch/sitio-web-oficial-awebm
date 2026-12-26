import { CtaBand } from "@/components/ui/cta-band";
import { PageIntro } from "@/components/ui/page-intro";
import { principles, stack } from "@/data/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gino Guerra, diseñador web en Valle de Aconcagua",
  description: "AWEBM es el proyecto independiente de Gino Guerra, diseñador web multimedia. Diseño y desarrollo web con atención directa desde el Valle de Aconcagua.",
  path: "/nosotros",
});

export default function Nosotros() {
  return (
    <>
      <PageIntro
        title="Diseño web con visión estratégica y atención personalizada."
        lead="AWEBM es un proyecto independiente dedicado al diseño y desarrollo de soluciones digitales para empresas, profesionales y negocios que buscan construir una presencia sólida en internet."
      />
      <section className="band">
        <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-5">Soy Gino Guerra, diseñador web multimedia.</h2>
          <div className="space-y-6 text-lead lg:col-span-6 lg:col-start-7">
            <p className="text-navy">Trabajo combinando diseño, desarrollo y tecnología para crear sitios web funcionales, visualmente cuidados y adaptados a las necesidades de cada cliente.</p>
            <p>Desde el Valle de Aconcagua, en la Región de Valparaíso, colaboro con negocios y empresas de distintas zonas de Chile, entregando atención directa durante cada etapa del proyecto.</p>
          </div>
        </div>
      </section>
      <section className="on-navy band">
        <div className="wrap">
          <h2 className="text-sub">Nuestra forma de trabajar</h2>
          <div className="mt-12">
            {principles.map((p) => (
              <div key={p.title} className="grid gap-x-10 gap-y-4 border-t border-line-navy py-10 last:pb-0 lg:grid-cols-12">
                <h3 className="text-title lg:col-span-7">{p.title}</h3>
                <p className="max-w-[46ch] lg:col-span-5 lg:pt-3">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="text-title">Tecnologías, y para qué sirve cada una</h2>
          {stack.map((g) => (
            <div key={g.group} className="mt-14 grid gap-x-10 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-4"><h3 className="text-2xl">{g.group}</h3><p className="mt-2 max-w-[34ch]">{g.purpose}</p></div>
              <dl className="border-t border-navy lg:col-span-8">
                {g.items.map((t) => (
                  <div key={t.name} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[13rem_1fr]">
                    <dt className="font-display text-lg font-semibold text-navy">{t.name}</dt><dd className="max-w-[56ch]">{t.use}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Construyamos una presencia digital que represente tu negocio." label="Hablemos de tu proyecto" />
    </>
  );
}
