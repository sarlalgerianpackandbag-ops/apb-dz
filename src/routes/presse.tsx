import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/presse")({
  head: () => ({
    meta: [
      { title: "Presse — Algerian Pack & Bag" },
      { name: "description", content: "Presse — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Presse — Algerian Pack & Bag" },
      { property: "og:description", content: "Presse — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Presse" title="Presse" />,
});
