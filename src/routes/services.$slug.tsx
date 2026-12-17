import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import heroAsset from "@/assets/fond-usine-sacs.jpg.asset.json";
import { ServiceDetailTemplate } from "@/components/services/ServiceSections";
import { getService } from "@/data/services";
import { serviceScripts } from "@/lib/service-seo";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!getService(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getService(loaderData.slug) : undefined;
    if (!s) return { meta: [{ title: "Service introuvable — APB" }, { name: "robots", content: "noindex" }] };
    const head = pageHead(`/services/${s.slug}`, s.seo.title, s.seo.description);
    return { ...head, meta: [...head.meta, { property: "og:image", content: heroAsset.url }, { name: "twitter:image", content: heroAsset.url }], scripts: serviceScripts(s) };
  },
  component: ServiceDetail,
  notFoundComponent: () => <section className="container-apb min-h-[60vh] py-32"><h1 className="text-3xl font-semibold">Service introuvable</h1><Link to="/services" className="btn-primary mt-6">Tous nos services</Link></section>,
  errorComponent: () => <section className="container-apb min-h-[60vh] py-32"><h1 className="text-3xl font-semibold">Ce service n'est pas disponible</h1><Link to="/services" className="btn-primary mt-6">Tous nos services</Link></section>,
});

function ServiceDetail() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug);
  if (!service) throw notFound();
  return <ServiceDetailTemplate service={service} />;
}
