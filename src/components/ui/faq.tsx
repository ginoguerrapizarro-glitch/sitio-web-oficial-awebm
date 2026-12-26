import { Plus } from "lucide-react";
import type { QA } from "@/data/services";

export function Faq({ items, title = "Preguntas frecuentes" }: { items: QA[]; title?: string }) {
  return (
    <section className="band" aria-labelledby="faq">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <h2 id="faq" className="text-title lg:col-span-4 lg:text-sub">{title}</h2>
        <div className="faq border-t border-navy lg:col-span-8">
          {items.map((i) => (
            <details key={i.q} className="border-b border-line">
              <summary className="flex items-start justify-between gap-6 py-5 font-display text-lg font-semibold text-navy md:text-xl">
                <h3 className="font-[inherit] tracking-[-0.01em]">{i.q}</h3>
                <Plus aria-hidden size={22} className="mt-1 shrink-0" />
              </summary>
              <p className="max-w-[65ch] pb-7">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
