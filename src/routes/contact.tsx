import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Algerian Pack & Bag" },
      { name: "description", content: "Contact — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Contact — Algerian Pack & Bag" },
      { property: "og:description", content: "Contact — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Contact" title="Contact" />,
});
