export type Testimonial = {
  company: string;
  person?: string;
  role: string;
  quote: string;
  /**
   * Los textos son propuestas editoriales. Cambiar a `true` SOLO cuando el
   * cliente haya aprobado el texto exacto: mientras tanto no se publica.
   */
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    company: "Huerto Tante Puppe",
    person: "Marcia",
    role: "Dueña",
    quote:
      "AWEBM entendió la identidad de nuestra tienda y desarrolló una plataforma clara y fácil de utilizar. El catálogo de semillas y el proceso de compra quedaron organizados para que nuestros clientes puedan encontrar lo que necesitan.",
    approved: false,
  },
  {
    company: "Servipro Integral",
    role: "Gerencia de Operaciones",
    quote:
      "El desarrollo de nuestro sitio web permitió presentar nuestros servicios de soldadura y oxicorte con una imagen más profesional. Ahora contamos con una plataforma que transmite mejor nuestra experiencia técnica y facilita el contacto con clientes.",
    approved: false,
  },
  {
    company: "Projekt Santiago",
    role: "Dirección Comercial",
    quote:
      "Buscábamos una presencia digital que reflejara la calidad de nuestros servicios. El resultado fue un sitio profesional, bien estructurado y alineado con la imagen de nuestra marca.",
    approved: false,
  },
  {
    company: "Mueblería La Flor del Valle",
    role: "Equipo Mueblería",
    quote:
      "Necesitábamos una tienda online para mostrar nuestro catálogo de muebles. El sitio quedó organizado, adaptable a celulares y con una administración sencilla de los productos.",
    approved: false,
  },
];

export function visibleTestimonials() {
  const drafts = process.env.MOSTRAR_BORRADORES === "true";
  return testimonials.filter((t) => t.approved || drafts);
}
