import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/fond-usine-sacs.jpg.asset.json";
import { ServiceHero, ServiceCard, ServiceProcess, IconGrid, ServiceCTA, StickyContactBar } from "@/components/services/ServiceSections";
import { services, servicesHub } from "@/data/services";
import { breadcrumbLd, organizationLd } from "@/lib/service-seo";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => {
    const head = pageHead("/services", servicesHub.seo.title, servicesHub.seo.description);
    return { ...head, meta: [...head.meta, { property: "og:image", content: heroAsset.url }, { name: "twitter:image", content: heroAsset.url }], scripts: [breadcrumbLd([{ name: "Services", path: "/services" }]), { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", ...organizationLd }) }] };
  },
  component: ServicesIndex,
});

function ServicesIndex() {
  return <div className="pb-14 md:pb-0">
    <ServiceHero crumbs={[{ label: "Services" }]} title={servicesHub.title} sub={servicesHub.sub} />
    <section className="bg-card py-8" aria-label="Nos atouts">
      <div className="container-apb grid grid-cols-2 gap-6 lg:grid-cols-4">
        {servicesHub.reassurance.map((r) => <div key={r.label} className="text-center"><p className="font-display text-2xl font-semibold text-primary">{r.text ?? `${r.prefix ?? ""}${r.value ?? ""}${r.suffix ?? ""}`}</p><p className="mt-2 text-sm text-muted-foreground">{r.label}</p></div>)}
      </div>
    </section>
    <section className="container-apb py-16 md:py-24" aria-labelledby="services-title">
      <h2 id="services-title" className="font-display text-2xl font-bold md:text-4xl">Nos services</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">{services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
    </section>
    <ServiceProcess title={servicesHub.howTitle} steps={servicesHub.how} />
    <section className="container-apb py-16 md:py-24"><h2 className="font-display text-2xl font-bold md:text-4xl">{servicesHub.whyTitle}</h2><IconGrid items={servicesHub.why} /></section>
    <section className="bg-secondary py-16 md:py-20"><div className="container-apb"><h2 className="max-w-3xl font-display text-2xl font-bold md:text-4xl">{servicesHub.crossLinks.title}</h2><p className="mt-4 max-w-2xl text-muted-foreground">{servicesHub.crossLinks.text}</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/produits" className="btn-primary">Nos produits</Link><Link to="/conseiller-emballage" className="btn-outline text-foreground">Essayer le Conseiller</Link></div></div></section>
    <ServiceCTA title={servicesHub.finalCta} />
    <StickyContactBar />
  </div>;
}
