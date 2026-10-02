import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/produits/")({
  head: () => ({
    meta: [
      { title: "Nos Produits — Algerian Pack & Bag" },
      { name: "description", content: "Nos Produits — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Nos Produits — Algerian Pack & Bag" },
      { property: "og:description", content: "Nos Produits — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Produits" title="Nos Produits" />,
});
