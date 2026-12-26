import { ArrowLink } from "@/components/ui/arrow-link";
import { PageGlyph } from "@/components/ui/page-glyph";
import { pillars, process_ } from "@/data/home";
import { services } from "@/data/services";
import { visibleTestimonials } from "@/data/testimonials";

export function Presentation() {
  return (
    <section className="band">
      <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <h2 className="text-title lg:col-span-10 lg:text-[clamp(2.75rem,4.6vw,4.25rem)] lg:leading-[1.06]">
          Tu negocio merece una presencia digital a la altura de lo que ofrece.
        </h2>
        <p className="max-w-[46ch] text-lead text-navy lg:col-span-5 lg:col-start-4 lg:mt-6">
          Una página web es mucho más que una carta de presentación. Es una herramienta para comunicar el valor de tu
          negocio, generar confianza y facilitar el contacto con nuevos clientes.
        </p>
        <p className="max-w-[46ch] lg:col-span-4 lg:mt-7">
          En AWEBM desarrollo soluciones digitales pensadas para las necesidades reales de cada proyecto, cuidando tanto
          la experiencia del usuario como el rendimiento técnico.
        </p>
      </div>
    </section>
  );
}

export function ServicesIndex() {
  return (
    <section className="band bg-mist">
      <div className="wrap grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-title lg:text-[2.6rem]">Soluciones digitales para cada etapa de tu negocio.</h2>
            <p className="mt-6 max-w-[44ch]">
              Desde una página corporativa hasta una tienda online completa, desarrollo plataformas adaptadas a tus
              objetivos, con una estructura clara, diseño personalizado y herramientas que facilitan su administración.
            </p>
          </div>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6">
          {services.map((s, i) => (
            <li key={s.slug} className="border-t border-navy pt-6 pb-14 last:pb-0 md:grid md:grid-cols-[4.5rem_1fr]">
              <span aria-hidden className="font-display text-lg font-semibold text-navy tabular-nums md:pt-1.5">0{i + 1}</span>
              <div>
                <h3 className="mt-2 text-sub md:mt-0">{s.name}</h3>
                {s.summary.map((p) => <p key={p} className="mt-4 max-w-[62ch]">{p}</p>)}
                <ul className="mt-5 gap-x-8 text-[0.95rem] text-navy sm:mt-6 sm:grid sm:grid-cols-2">
                  {s.includes.map((x) => <li key={x} className="max-sm:inline max-sm:not-last:after:content-['_·_'] sm:border-t sm:border-line sm:py-2.5">{x}</li>)}
                </ul>
                <ArrowLink href={`/servicios/${s.slug}`} context={`de ${s.name}`} className="mt-4 text-navy">Conocer servicio</ArrowLink>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className="on-navy band">
      <div className="wrap">
        <h2 className="max-w-[14ch] text-title lg:text-[clamp(2.75rem,4.6vw,4.25rem)] lg:leading-[1.06]">Diseño, tecnología y atención directa.</h2>
        <div className="mt-14 grid md:grid-cols-2 lg:ml-[25%]">
          {pillars.map((p, i) => (
            <div key={p.title} className={`border-line-navy py-9 max-md:border-t md:p-10 ${i % 2 ? "md:border-l md:pr-0" : "md:pl-0"} ${i > 1 ? "md:border-t md:pb-0" : "md:pt-0"}`}>
              <h3 className="text-[1.45rem] leading-tight">{p.title}</h3>
              <p className="mt-4 max-w-[46ch]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [first, ...rest] = visibleTestimonials();
  if (!first) return null;
  const by = (t: typeof first) => (
    <figcaption className="mt-6 text-[0.95rem]">
      <span className="block font-semibold text-navy">{t.company}</span>
      {[t.person, t.role].filter(Boolean).join(", ")}
    </figcaption>
  );
  return (
    <section className="band bg-mist">
      <div className="wrap">
        <h2 className="max-w-[24ch] text-sub">La experiencia de quienes ya confiaron en AWEBM.</h2>
        <figure className="mt-12 lg:ml-[25%]">
          <blockquote className="max-w-[34ch] font-display text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] leading-[1.25] font-medium tracking-[-0.02em] text-navy">“{first.quote}”</blockquote>
          {by(first)}
        </figure>
        {rest.length > 0 && (
          <div className="mt-16 grid gap-10 border-t border-navy pt-10 md:auto-cols-fr md:grid-flow-col">
            {rest.map((t) => (
              <figure key={t.company} className="flex max-w-[52ch] flex-col justify-between">
                <blockquote>“{t.quote}”</blockquote>
                {by(t)}
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="text-title">De la idea al lanzamiento.</h2>
        <ol className="relative mt-14 grid gap-y-12 md:mt-20 md:grid-cols-4 md:gap-x-8">
          {process_.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[7rem_1fr] gap-x-6 md:block">
              <PageGlyph stage={i} />
              <div className="md:mt-10 md:border-t md:border-line md:pt-6">
                <p aria-hidden className="font-display font-semibold text-navy tabular-nums">0{i + 1}</p>
                <h3 className="mt-1 text-xl leading-snug">{p.title}</h3>
                <p className="mt-3 max-w-[34ch]">{p.body}</p>
              </div>
            </li>
          ))}
          <li aria-hidden role="presentation" className="process-line pointer-events-none absolute top-[12.5rem] hidden h-0.5 w-full bg-cyan md:block" />
        </ol>
      </div>
    </section>
  );
}
