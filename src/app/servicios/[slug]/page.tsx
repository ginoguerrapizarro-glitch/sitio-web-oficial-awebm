import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { JsonLd } from "@/components/ui/json-ld";
import { PageIntro } from "@/components/ui/page-intro";
import { getService, services } from "@/data/services";
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMetadata({ ...s.seo, path: `/servicios/${s.slug}` }) : {};
}

export default async function ServicioPage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const quote = `/contacto?servicio=${s.slug}`;

  return (
    <>
      <PageIntro title={s.headline} lead={s.intro} crumb={{ href: "/servicios", label: "Todos los servicios" }}>
        <div className="lg:col-span-6 lg:col-start-7"><ButtonLink href={quote}>Cotizar este servicio</ButtonLink></div>
      </PageIntro>

      <section className="band">
        <div className="wrap grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-7">{s.problem.title}</h2>
          <div className="max-w-[58ch] space-y-5 lg:col-span-5 lg:pt-3">{s.problem.body.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="band bg-mist">
        <div className="wrap">
          <h2 className="text-title">Qué cambia para tu negocio</h2>
          <dl className="mt-12 border-t border-navy lg:ml-[25%]">
            {s.benefits.map((b) => (
              <div key={b.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-2">
                <dt className="font-display text-[1.45rem] leading-tight font-semibold tracking-[-0.018em] text-navy">{b.title}</dt>
                <dd className="max-w-[48ch]">{b.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-sub">Características</h2>
            <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {s.features.map((f) => <div key={f.title}><h3 className="text-lg">{f.title}</h3><p className="mt-2 max-w-[40ch]">{f.body}</p></div>)}
            </div>
          </div>
          <div className="on-navy p-8 md:p-10 lg:col-span-5">
            <h2 className="text-sub">Qué incluye</h2>
            <ul className="mt-6 text-white">
              {s.includes.map((x) => (
                <li key={x} className="flex gap-3 border-t border-line-navy py-3"><Check aria-hidden size={20} className="mt-[3px] shrink-0 text-cyan-2" />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band border-t border-line">
        <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-5">Cómo se desarrolla</h2>
          <ol className="space-y-9 lg:col-span-7">
            {s.process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3.5rem_1fr]">
                <span aria-hidden className="font-display text-xl font-semibold text-navy tabular-nums">0{i + 1}</span>
                <div><h3 className="text-xl">{p.title}</h3><p className="mt-2 max-w-[54ch]">{p.body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="border-t border-line"><Faq items={s.faq} /></div>

      <nav aria-label="Otros servicios" className="border-t border-line">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-1 py-8">
          <p>También puedo ayudarte con</p>
          {services.filter((o) => o.slug !== s.slug).map((o) => <ArrowLink key={o.slug} href={`/servicios/${o.slug}`} className="text-navy">{o.name}</ArrowLink>)}
        </div>
      </nav>

      <CtaBand title="Conversemos sobre lo que necesitas." body="Con algunos datos de tu negocio puedo proponerte un alcance y un presupuesto." label="Solicitar cotización" href={quote} />
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faq)} />
      <JsonLd data={breadcrumbLd([{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }, { name: s.name, path: `/servicios/${s.slug}` }])} />
    </>
  );
}
