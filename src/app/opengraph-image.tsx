import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "AWEBM, Área WEB Multimedia";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1E254D", color: "#fff", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 40 }}>
          <svg width="54" height="54" viewBox="0 0 28 28" fill="none"><path d="M10 2H2V26H26V18" stroke="#fff" strokeWidth="2.5" /><path d="M14 2H26V14H14Z" fill="#2BB8D8" /></svg>
          AWEBM
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.08, letterSpacing: -2.5, maxWidth: 980 }}>Diseño web estratégico para empresas que quieren crecer.</div>
        <div style={{ fontSize: 28, color: "#C3C9E4" }}>Valle de Aconcagua · Región de Valparaíso · Chile</div>
      </div>
    ),
    size,
  );
}
