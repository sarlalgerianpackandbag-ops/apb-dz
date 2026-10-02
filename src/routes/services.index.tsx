import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Nos services — Algerian Pack & Bag" },
      { name: "description", content: "Nos services — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Nos services — Algerian Pack & Bag" },
      { property: "og:description", content: "Nos services — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Services" title="Nos services" />,
});
