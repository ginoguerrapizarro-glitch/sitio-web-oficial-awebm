import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ProjectCover } from "@/components/ui/project-cover";
import { projects } from "@/data/projects";

/* Dos columnas desfasadas: 7/5 y 5/7 */
const spans = ["md:col-span-7", "md:col-span-5 md:mt-40", "md:col-span-5", "md:col-span-7 md:mt-24"];

export function ProjectsTeaser() {
  return (
    <section className="band">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h2 className="text-title lg:col-span-7">Trabajo digital pensado para proyectos reales.</h2>
          <p className="max-w-[48ch] lg:col-span-4 lg:col-start-9 lg:pt-3">
            Cada sitio web responde a una necesidad diferente. Conoce algunos de los proyectos desarrollados para
            empresas y negocios de distintos sectores.
          </p>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-12">
          {projects.map((p, i) => (
            <li key={p.slug} className={`group ${spans[i % 4]}`}>
              <Link href={`/proyectos#${p.slug}`} tabIndex={-1} aria-hidden className="block">
                <ProjectCover project={p} sizes="(min-width: 768px) 58vw, 92vw" className="aspect-[16/10]" />
              </Link>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-2xl"><Link href={`/proyectos#${p.slug}`} className="decoration-cyan decoration-2 underline-offset-8 hover:underline">{p.name}</Link></h3>
                <p className="text-sm font-medium text-navy">{p.category}</p>
              </div>
              <p className="mt-2 max-w-[48ch]">{p.excerpt}</p>
              {p.url && <ArrowLink href={p.url} context={`de ${p.name}`} className="mt-1 text-navy">Visitar sitio</ArrowLink>}
            </li>
          ))}
        </ul>
        <ArrowLink href="/proyectos" className="mt-12 text-lg text-navy">Ver todos los proyectos</ArrowLink>
      </div>
    </section>
  );
}
