import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/data/site";
import { businessLd } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.owner }],
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#1E254D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" data-scroll-behavior="smooth" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a href="#contenido" className="sr-only z-50 bg-cyan px-5 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Saltar al contenido</a>
        <Header />
        <main id="contenido" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <JsonLd data={businessLd} />
      </body>
    </html>
  );
}
