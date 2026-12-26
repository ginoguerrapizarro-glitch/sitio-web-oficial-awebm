export const projectTypes = [
  { value: "diseno-web", label: "Sitio web nuevo" },
  { value: "rediseno", label: "Renovar mi sitio actual" },
  { value: "tiendas-online", label: "Tienda online" },
  { value: "mantenimiento-web", label: "Mantenimiento y optimización" },
  { value: "posicionamiento-seo", label: "SEO y posicionamiento" },
  { value: "otro", label: "Otro / aún no lo sé" },
] as const;

export const budgets = [
  "Aún no lo defino",
  "Menos de $500.000",
  "$500.000 a $1.000.000",
  "$1.000.000 a $2.000.000",
  "Más de $2.000.000",
] as const;

export const fields = ["nombre", "empresa", "correo", "telefono", "tipo", "presupuesto", "mensaje"] as const;
export type Field = (typeof fields)[number];
export type ContactData = Record<Field, string>;
export type ContactErrors = Partial<Record<Field, string>>;

const limits: Record<Field, number> = {
  nombre: 100, empresa: 120, correo: 160, telefono: 30, tipo: 40, presupuesto: 40, mensaje: 4000,
};

/** Normaliza cualquier entrada a textos recortados. */
export function parseContact(input: unknown): ContactData {
  const src = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return Object.fromEntries(
    fields.map((f) => [f, typeof src[f] === "string" ? (src[f] as string).trim() : ""]),
  ) as ContactData;
}

/** Misma validación en navegador y servidor. */
export function validateContact(d: ContactData): ContactErrors {
  const e: ContactErrors = {};
  if (d.nombre.length < 2) e.nombre = "Escribe tu nombre.";
  if (!d.correo) e.correo = "Escribe tu correo para poder responderte.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.correo)) e.correo = "Revisa el correo. Ejemplo: nombre@empresa.cl";
  const digits = d.telefono.replace(/\D/g, "");
  if (!d.telefono) e.telefono = "Escribe un teléfono o WhatsApp.";
  else if (digits.length < 8 || digits.length > 15 || /[^\d\s()+.-]/.test(d.telefono))
    e.telefono = "Revisa el número. Ejemplo: +56 9 1234 5678";
  if (!projectTypes.some((t) => t.value === d.tipo)) e.tipo = "Elige el tipo de proyecto.";
  if (d.presupuesto && !(budgets as readonly string[]).includes(d.presupuesto)) e.presupuesto = "Elige una opción de la lista.";
  if (d.mensaje.length < 10) e.mensaje = "Cuéntame un poco más sobre lo que necesitas.";
  for (const f of fields) if (d[f].length > limits[f]) e[f] = `Máximo ${limits[f]} caracteres.`;
  return e;
}
