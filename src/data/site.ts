export const site = {
  name: "AWEBM",
  longName: "Área WEB Multimedia",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://awebm.cl").replace(/\/$/, ""),
  owner: "Gino Guerra",
  role: "Diseñador web multimedia",
  description:
    "Diseño y desarrollo web para empresas, profesionales y negocios.",
  location: "Valle de Aconcagua, Región de Valparaíso, Chile",
  /** Solo dígitos, con código de país. `null` oculta todos los accesos a WhatsApp. */
  whatsapp: "56988595040" as string | null,
  /** Se configura con NEXT_PUBLIC_CONTACT_EMAIL. Vacío = no se muestra. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
} as const;

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function whatsappUrl(message = "Hola Gino, quiero conversar sobre un proyecto web.") {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : null;
}

export function whatsappLabel() {
  const n = site.whatsapp;
  if (!n) return null;
  return n.replace(/^(\d{2})(\d)(\d{4})(\d{4})$/, "+$1 $2 $3 $4");
}
