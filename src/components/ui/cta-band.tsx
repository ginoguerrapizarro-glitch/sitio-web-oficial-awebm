import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./button";

export function CtaBand({ title, body, label, href = "/contacto" }: { title: string; body?: string; label: string; href?: string }) {
  return (
    <section className="bg-cyan text-navy">
      <div className="wrap grid items-end gap-10 py-20 md:py-28 lg:grid-cols-12">
        <h2 className="text-hero lg:col-span-8">{title}</h2>
        <div className="lg:col-span-4">
          {body && <p className="mb-8 max-w-[42ch] text-lead">{body}</p>}
          <ButtonLink href={href} variant="navy">{label}<ArrowRight aria-hidden size={18} /></ButtonLink>
        </div>
      </div>
    </section>
  );
}
