import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/lib/legal";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/politique-de-confidentialite")({
  head: () => pageHead("/politique-de-confidentialite", "Politique de confidentialité — Algerian Pack & Bag", "Comment Algerian Pack and Bag collecte, utilise et protège les données transmises via les formulaires du site."),
  component: () => <LegalPage title="Politique de confidentialité" sections={privacy} />,
});
