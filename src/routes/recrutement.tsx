import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/recrutement")({
  head: () => ({
    meta: [
      { title: "Recrutement — Algerian Pack & Bag" },
      { name: "description", content: "Recrutement — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Recrutement — Algerian Pack & Bag" },
      { property: "og:description", content: "Recrutement — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Carrières" title="Recrutement" />,
});
