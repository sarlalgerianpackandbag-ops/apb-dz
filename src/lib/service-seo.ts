import { company } from "@/data/company";
import type { Service } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

const ld = (o: object) => ({ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", ...o }) });

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: company.shortName,
  url: SITE_URL,
  email: company.email,
  telephone: company.phones[0],
  address: { "@type": "PostalAddress", streetAddress: "Cité 1010 Logts, Bt 01, local N°07, Haï El Badr, Bachdjerah", addressLocality: "Alger", addressCountry: "DZ" },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return ld({
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
  });
}

export function serviceScripts(s: Service) {
  const path = `/services/${s.slug}`;
  return [
    breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.shortTitle, path }]),
    ld({ "@type": "Service", name: s.shortTitle, description: s.seo.description, url: `${SITE_URL}${path}`, serviceType: s.shortTitle, provider: organizationLd, areaServed: { "@type": "Country", name: "Algérie" } }),
    ld({ "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }),
  ];
}
