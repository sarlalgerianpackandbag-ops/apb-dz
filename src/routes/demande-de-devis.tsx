import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/demande-de-devis")({
  head: () => ({
    meta: [
      { title: "Demande de devis — Algerian Pack & Bag" },
      { name: "description", content: "Demande de devis — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Demande de devis — Algerian Pack & Bag" },
      { property: "og:description", content: "Demande de devis — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Devis" title="Demande de devis" />,
});
