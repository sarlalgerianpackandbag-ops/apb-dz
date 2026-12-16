import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { BriefcaseBusiness, CalendarDays, Check, Copy, Linkedin, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { OfferCard } from "@/components/careers/OfferCard";
import { PageBanner } from "@/components/PageBanner";
import { company } from "@/data/company";
import { getPublishedOffer } from "@/lib/careers.functions";
import { frDate, type JobOffer } from "@/lib/careers";
import { pageHead, SITE_URL } from "@/lib/seo";

const offerQuery = (slug: string) => queryOptions({ queryKey: ["published-job-offer", slug], queryFn: () => getPublishedOffer({ data: { slug } }) });

export const Route = createFileRoute("/recrutement/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(offerQuery(params.slug)),
  head: ({ loaderData }) => {
    if (!loaderData) return pageHead("/recrutement", "Offre d'emploi — Algerian Pack & Bag", "Consultez cette offre d'emploi d'Algerian Pack & Bag.");
    const { offer } = loaderData;
    const path = `/recrutement/${offer.slug}`;
    const description = offer.extrait || `${offer.titre} — ${offer.type_contrat}, ${offer.lieu}.`;
    const base = pageHead(path, `${offer.titre} — Carrières | Algerian Pack & Bag`, description);
    const jsonLd: Record<string, unknown> = {
      "@context": "https://schema.org", "@type": "JobPosting", title: offer.titre,
      description: [offer.description, offer.missions, offer.profil, offer.competences, offer.avantages].filter(Boolean).join("\n\n"),
      identifier: { "@type": "PropertyValue", name: company.shortName, value: offer.slug },
      datePosted: offer.published_at ?? offer.created_at, employmentType: offer.type_contrat,
      hiringOrganization: { "@type": "Organization", name: company.shortName, sameAs: SITE_URL },
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: offer.lieu.startsWith("Alger") ? "Alger" : "Tipaza", addressCountry: "DZ" } },
      url: `${SITE_URL}${path}`,
    };
    if (offer.date_limite) jsonLd["validThrough"] = offer.date_limite;
    return { ...base, scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }] };
  },
  component: OfferPage,
  notFoundComponent: OfferNotFound,
  errorComponent: OfferError,
});

function OfferNotFound() {
  return <section className="container-apb min-h-[70vh] pt-36 pb-20"><h1 className="font-display text-3xl font-semibold">Cette offre n'est plus disponible</h1><p className="mt-4 text-muted-foreground">Elle a peut-être été clôturée ou retirée.</p><Link to="/recrutement" className="btn-primary mt-8">Voir les autres offres</Link></section>;
}
function OfferError({ reset }: { reset: () => void }) {
  return <section className="container-apb min-h-[60vh] pt-36 pb-20"><h1 className="text-3xl font-semibold">L'offre n'a pas pu être chargée</h1><button onClick={reset} className="btn-primary mt-6">Réessayer</button></section>;
}

function TextSection({ title, text }: { title: string; text: string }) {
  if (!text.trim()) return null;
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const isList = lines.every((l) => l.startsWith("-"));
  return <section className="mt-10"><h2 className="font-display text-2xl font-semibold">{title}</h2>{isList ? <ul className="mt-5 space-y-3">{lines.map((l, i) => <li key={i} className="flex gap-3 leading-relaxed text-muted-foreground"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" />{l.replace(/^-\s*/, "")}</li>)}</ul> : <div className="mt-5 space-y-4">{lines.map((l, i) => <p key={i} className="leading-relaxed text-muted-foreground">{l}</p>)}</div>}</section>;
}

function ShareButtons({ offer }: { offer: JobOffer }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}/recrutement/${offer.slug}`;
  const text = `${offer.titre} — ${company.shortName}`;
  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }
  return <div className="flex flex-wrap gap-3" aria-label="Partager cette offre">
    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="btn-outline min-h-11 text-foreground"><Linkedin className="h-4 w-4" />LinkedIn</a>
    <a href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noreferrer" className="btn-outline min-h-11 text-foreground"><MessageCircle className="h-4 w-4" />WhatsApp</a>
    <button type="button" onClick={copy} className="btn-outline min-h-11 text-foreground">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Lien copié" : "Copier le lien"}</button>
    <span className="sr-only" aria-live="polite">{copied ? "Le lien de l'offre a été copié." : ""}</span>
  </div>;
}

function OfferPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(offerQuery(slug));
  if (!data) throw notFound();
  const { offer, others } = data;
  return <>
    <PageBanner eyebrow={`${offer.departement} · ${offer.type_contrat}`} title={offer.titre} sub={offer.extrait} crumbs={[{ label: "Recrutement", to: "/recrutement" }, { label: offer.titre }]} />
    <div className="container-apb py-12 md:py-16">
      <div className="flex flex-wrap gap-3 text-sm">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-accent-foreground"><BriefcaseBusiness className="h-4 w-4" />{offer.type_contrat}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-accent-foreground"><MapPin className="h-4 w-4" />{offer.lieu}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-accent-foreground">{offer.departement}</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {offer.published_at && <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" />Publiée le {frDate(offer.published_at)}</p>}
        {offer.date_limite && <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" />Date limite : {frDate(offer.date_limite)}</p>}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4"><a href="#candidature" className="btn-primary">Postuler</a><ShareButtons offer={offer} /></div>
      <div className="mt-4 max-w-3xl"><TextSection title="Description du poste" text={offer.description} /><TextSection title="Missions" text={offer.missions} /><TextSection title="Profil recherché" text={offer.profil} /><TextSection title="Compétences" text={offer.competences} /><TextSection title="Avantages" text={offer.avantages} /></div>
      <div id="candidature" className="mt-16 scroll-mt-28"><ApplicationForm offer={offer} formId={`candidature-${offer.slug}`} /></div>
    </div>
    {others.length > 0 && <section className="bg-secondary py-20"><div className="container-apb"><h2 className="font-display text-3xl font-semibold">Autres offres</h2><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{others.map((o) => <OfferCard key={o.id} offer={o} />)}</div></div></section>}
  </>;
}
