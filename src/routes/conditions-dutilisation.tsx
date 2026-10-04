import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/lib/legal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/conditions-dutilisation")({
  head: () => pageHead("/conditions-dutilisation", "Conditions d'utilisation — Algerian Pack & Bag", "Conditions d'utilisation du site Algerian Pack and Bag : contenu, propriété intellectuelle, responsabilité et droit applicable."),
  component: () => <LegalPage title="Conditions d'utilisation" sections={terms} />,
});
