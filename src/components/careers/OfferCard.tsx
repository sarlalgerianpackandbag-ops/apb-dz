import { Link } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { frDate, type JobOffer } from "@/lib/careers";

export function OfferCard({ offer }: { offer: JobOffer }) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-card p-6 shadow-soft">
      <div className="flex flex-wrap gap-2 text-xs font-medium">
        <span className="rounded-full bg-accent px-3 py-1 text-accent-foreground">{offer.departement}</span>
        <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">{offer.type_contrat}</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{offer.titre}</h3>
      <div className="mt-4 space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />{offer.lieu}</p>
        <p className="flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 shrink-0 text-primary" aria-hidden />{offer.type_contrat}</p>
        {offer.published_at && <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden />Publiée le {frDate(offer.published_at)}</p>}
      </div>
      <p className="mt-4 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">{offer.extrait}</p>
      <Link to="/recrutement/$slug" params={{ slug: offer.slug }} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-primary hover:underline">
        Voir l'offre <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </article>
  );
}
