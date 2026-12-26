import { fields, parseContact, projectTypes, validateContact } from "@/lib/contact";

const labels: Record<(typeof fields)[number], string> = {
  nombre: "Nombre", empresa: "Empresa", correo: "Correo", telefono: "Teléfono / WhatsApp",
  tipo: "Tipo de proyecto", presupuesto: "Presupuesto", mensaje: "Mensaje",
};

/* Freno básico por instancia. Para tráfico alto, usar el rate limit del hosting. */
const WINDOW = 10 * 60_000;
const MAX = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000)
    return Response.json({ ok: false, reason: "invalid" }, { status: 413 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  // Campo trampa: las personas no lo ven. Se responde "ok" para no dar pistas al bot.
  if (typeof body === "object" && body && "sitio" in body && body.sitio) return Response.json({ ok: true });

  const data = parseContact(body);
  const errors = validateContact(data);
  if (Object.keys(errors).length) return Response.json({ ok: false, reason: "validation", errors }, { status: 422 });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("[contacto] Faltan RESEND_API_KEY, CONTACT_TO o CONTACT_FROM: el mensaje no se envió.");
    return Response.json({ ok: false, reason: "unavailable" }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, reason: "rate" }, { status: 429 });

  const readable = { ...data, tipo: projectTypes.find((t) => t.value === data.tipo)?.label ?? data.tipo };
  const text = fields.filter((f) => readable[f]).map((f) => `${labels[f]}: ${readable[f]}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: data.correo,
        subject: `Consulta web: ${readable.tipo} (${data.nombre.replace(/\s+/g, " ")})`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend respondió ${res.status}`);
  } catch (err) {
    console.error("[contacto] Error de envío:", err instanceof Error ? err.message : err);
    return Response.json({ ok: false, reason: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
