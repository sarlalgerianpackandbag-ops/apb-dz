import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/reservation-rendez-vous")({
  head: () => ({
    meta: [
      { title: "Prenez rendez-vous — Algerian Pack & Bag" },
      { name: "description", content: "Prenez rendez-vous — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Prenez rendez-vous — Algerian Pack & Bag" },
      { property: "og:description", content: "Prenez rendez-vous — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Rendez-vous" title="Prenez rendez-vous" />,
});
