import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/presse")({
  head: () => pageHead("/presse", "Espace presse — Algerian Pack & Bag", "Journalistes et médias : contactez Algerian Pack and Bag pour toute demande d'information ou d'interview."),
  component: () => (
    <>
      <PageBanner eyebrow="Presse" title="Espace presse" />
      <section className="container-apb py-16 md:py-20">
        <div className="max-w-2xl rounded-xl bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-bold">Contact presse</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Pour toute demande d'information, d'interview ou de documentation, merci de nous écrire via notre page de contact en indiquant « Presse » dans l'objet.</p>
          <Link to="/contact" className="btn-primary mt-6">Contacter APB</Link>
        </div>
      </section>
    </>
  ),
});
