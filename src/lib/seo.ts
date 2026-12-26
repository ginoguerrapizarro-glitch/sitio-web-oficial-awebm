import type { Metadata } from "next";
import { site } from "@/data/site";
import type { QA, Service } from "@/data/services";

export function pageMetadata(o: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const fullTitle = o.absolute ? o.title : `${o.title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      type: "website",
      locale: "es_CL",
      siteName: site.name,
      title: fullTitle,
      description: o.description,
      url: o.path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, ${site.longName}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: o.description, images: ["/opengraph-image"] },
  };
}

const businessId = `${site.url}/#negocio`;

export const businessLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": businessId,
  name: site.name,
  alternateName: site.longName,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  founder: { "@type": "Person", name: site.owner, jobTitle: site.role },
  // Sin calle ni comuna: AWEBM no declara una oficina abierta a público.
  address: { "@type": "PostalAddress", addressRegion: "Región de Valparaíso", addressCountry: "CL" },
  areaServed: [
    { "@type": "Place", name: "Valle de Aconcagua" },
    { "@type": "AdministrativeArea", name: "Región de Valparaíso" },
    { "@type": "Country", name: "Chile" },
  ],
  ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
  ...(site.email && { email: site.email }),
};

export const serviceLd = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.seo.description,
  url: `${site.url}/servicios/${s.slug}`,
  provider: { "@id": businessId, "@type": "ProfessionalService", name: site.name, url: site.url },
  areaServed: { "@type": "Country", name: "Chile" },
});

export const faqLd = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({
    "@type": "ListItem",
    position: n + 1,
    name: i.name,
    item: `${site.url}${i.path}`,
  })),
});
