import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/conditions-d-utilisation")({
  head: () => ({
    meta: [
      { title: "Conditions d'utilisation — Algerian Pack & Bag" },
      { name: "description", content: "Conditions d'utilisation — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Conditions d'utilisation — Algerian Pack & Bag" },
      { property: "og:description", content: "Conditions d'utilisation — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Informations légales" title="Conditions d'utilisation" />,
});
