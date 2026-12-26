"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { budgets, fields, parseContact, projectTypes, validateContact, type ContactErrors, type Field } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

const reasons: Record<string, string> = {
  rate: "Recibí varios envíos seguidos desde tu conexión. Espera unos minutos y vuelve a intentarlo.",
  unavailable: "El formulario no está disponible en este momento.",
};
const fallback = "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo otra vez.";

const control =
  "mt-2 block w-full min-h-13 rounded-[3px] border border-[#8287a6] bg-white px-4 py-3 text-base text-navy transition-colors hover:border-navy focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-cyan aria-invalid:border-error";

export function ContactForm({ whatsapp }: { whatsapp: string | null }) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState(fallback);

  // /contacto?servicio=tiendas-online deja elegido el tipo de proyecto
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("servicio");
    const select = form.current?.elements.namedItem("tipo");
    if (wanted && select instanceof HTMLSelectElement && projectTypes.some((t) => t.value === wanted)) select.value = wanted;
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const read = () => parseContact(Object.fromEntries(new FormData(form.current!)));

  function recheck(name: Field, always = false) {
    const next = validateContact(read())[name];
    setErrors((e) => (always || e[name] ? { ...e, [name]: next } : e));
  }

  function showErrors(found: ContactErrors) {
    setErrors(found);
    const first = fields.find((f) => found[f]);
    const el = first && form.current?.elements.namedItem(first);
    if (el instanceof HTMLElement) el.focus();
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = read();
    const found = validateContact(data);
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    setStatus("sending");
    try {
      const sitio = new FormData(form.current!).get("sitio");
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, sitio }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string; errors?: ContactErrors };
      if (res.ok && body.ok) return setStatus("sent");
      if (body.errors) {
        setStatus("idle");
        return showErrors(body.errors);
      }
      setFailure(reasons[body.reason ?? ""] ?? fallback);
      setStatus("failed");
    } catch {
      setFailure(fallback);
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <div ref={result} tabIndex={-1} role="status" className="border border-navy p-8 outline-none md:p-12">
        <CircleCheck aria-hidden size={36} className="text-navy" />
        <h2 className="mt-5 text-sub">Tu consulta fue enviada.</h2>
        <p className="mt-3 max-w-[48ch]">Gracias por escribir. Revisaré lo que me cuentas y te responderé al correo o teléfono que dejaste.</p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-6 min-h-11 font-semibold text-navy">Enviar otra consulta</button>
      </div>
    );

  const props = (name: Field, required = false) => ({
    id: name,
    name,
    className: control,
    required,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onBlur: (e: { currentTarget: { value: string } }) => { if (e.currentTarget.value) recheck(name, true); },
    onChange: () => recheck(name),
  });
  const label = (name: Field, text: string, optional = false) => (
    <label htmlFor={name} className="font-semibold text-navy">{text}{optional && <span className="font-normal text-ink"> (opcional)</span>}</label>
  );
  const error = (name: Field) => errors[name] && (
    <p id={`${name}-error`} className="mt-2 flex items-start gap-2 text-[0.95rem] font-medium text-error">
      <CircleAlert aria-hidden size={18} className="mt-[3px] shrink-0" />{errors[name]}
    </p>
  );
  const sending = status === "sending";

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Consulta de proyecto" className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      <div>{label("nombre", "Nombre")}<input {...props("nombre", true)} autoComplete="name" maxLength={100} />{error("nombre")}</div>
      <div>{label("empresa", "Empresa o negocio", true)}<input {...props("empresa")} autoComplete="organization" maxLength={120} />{error("empresa")}</div>
      <div>{label("correo", "Correo electrónico")}<input {...props("correo", true)} type="email" autoComplete="email" maxLength={160} />{error("correo")}</div>
      <div>{label("telefono", "Teléfono / WhatsApp")}<input {...props("telefono", true)} type="tel" autoComplete="tel" maxLength={30} />{error("telefono")}</div>
      <div>
        {label("tipo", "Tipo de proyecto")}
        <select {...props("tipo", true)} defaultValue="">
          <option value="" disabled>Selecciona una opción</option>
          {projectTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {error("tipo")}
      </div>
      <div>
        {label("presupuesto", "Presupuesto estimado", true)}
        <select {...props("presupuesto")} defaultValue="">
          <option value="">Prefiero no indicarlo</option>
          {budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
        {error("presupuesto")}
      </div>
      <div className="sm:col-span-2">{label("mensaje", "Mensaje")}<textarea {...props("mensaje", true)} rows={6} maxLength={4000} />{error("mensaje")}</div>
      <div className="absolute -left-[9999px]" aria-hidden><label>No completar<input name="sitio" tabIndex={-1} autoComplete="off" /></label></div>

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="flex gap-3 border border-error p-5 text-navy outline-none sm:col-span-2">
          <CircleAlert aria-hidden className="mt-0.5 shrink-0 text-error" size={20} />
          <p>{failure}{whatsapp && <> Lo que escribiste sigue aquí. También puedes <a className="link font-semibold" href={whatsapp} target="_blank" rel="noopener noreferrer">escribirme por WhatsApp</a>.</>}</p>
        </div>
      )}
      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" aria-disabled={sending} className={`${buttonStyles.navy} shrink-0 aria-disabled:cursor-progress aria-disabled:opacity-80`}>
          {sending && <LoaderCircle aria-hidden size={18} className="animate-spin" />}{sending ? "Enviando…" : "Enviar consulta"}
        </button>
        <p className="max-w-[44ch] text-sm">Usaré estos datos solo para responder tu consulta.</p>
      </div>
      <p role="status" className="sr-only">{sending ? "Enviando consulta" : ""}</p>
    </form>
  );
}
