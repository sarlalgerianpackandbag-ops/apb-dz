import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";

export const Route = createFileRoute("/politique-de-confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Algerian Pack & Bag" },
      { name: "description", content: "Politique de confidentialité — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
      { property: "og:title", content: "Politique de confidentialité — Algerian Pack & Bag" },
      { property: "og:description", content: "Politique de confidentialité — Algerian Pack & Bag, fabricant algérien de sacs tissés en polypropylène." },
    ],
  }),
  component: () => <PageStub eyebrow="Informations légales" title="Politique de confidentialité" />,
});
