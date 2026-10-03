import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/site";

const title = "Nos Produits — Algerian Pack & Bag";
const desc = "Sacs tissés en polypropylène, sacs laminés, sacs BOPP et toiles tissées fabriqués par Algerian Pack & Bag.";

export const Route = createFileRoute("/produits/")({
  head: () => ({ meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }] }),
  component: () => (
    <>
      <PageBanner eyebrow="Produits" title="Nos Produits" sub="La qualité à votre portée." />
      <section className="container-apb py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-2">
          {products.map((p, i) => <ProductCard key={p.slug} p={p} delay={(i % 2) * 100} />)}
        </div>
      </section>
    </>
  ),
});
