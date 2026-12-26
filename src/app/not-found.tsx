import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Página no encontrada | AWEBM" };

export default function NotFound() {
  return (
    <section className="on-navy">
      <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="max-w-[16ch] text-hero">Esta página no existe o cambió de dirección.</h1>
        <div className="mt-10 flex flex-wrap gap-3"><ButtonLink href="/">Volver al inicio</ButtonLink><ButtonLink href="/servicios" variant="outline">Ver servicios</ButtonLink></div>
      </div>
    </section>
  );
}
