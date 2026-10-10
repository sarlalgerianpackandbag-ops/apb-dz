import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductPage } from "@/components/ProductPage";
import { company } from "@/data/company";
import { products } from "@/data/products";
import { pageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/produits/$slug")({
  loader: ({ params }) => {
    const p = products.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData && products.find((x) => x.slug === loaderData.slug);
    if (!p) return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    const base = pageHead(`/produits/${p.slug}`, `${p.name} - Algerian Pack & Bag`, p.intro.slice(0, 155));
    const org = { "@type": "Organization", name: company.name, url: SITE_URL };
    const jsonLd = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.intro, image: p.image, sku: p.ref, brand: { "@type": "Brand", name: company.shortName }, manufacturer: org };
    return {
      ...base,
      meta: [...base.meta, { property: "og:image", content: p.image }, { name: "twitter:image", content: p.image }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: () => {
    const { slug } = Route.useLoaderData();
    return <ProductPage product={products.find((x) => x.slug === slug)!} />;
  },
});
