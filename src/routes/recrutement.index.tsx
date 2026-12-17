import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowDown, Award, BriefcaseBusiness, MapPin, Search, Truck } from "lucide-react";
import heroAsset from "@/assets/fond-usine-sacs.jpg.asset.json";
import { values } from "@/components/CompanySections";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { OfferCard } from "@/components/careers/OfferCard";
import { Reveal } from "@/components/Reveal";
import { inputCls } from "@/components/FormKit";
import { listPublishedOffers } from "@/lib/careers.functions";
import { CONTRATS, DEPARTEMENTS, LIEUX } from "@/lib/careers";
import { pageHead } from "@/lib/seo";

const offersQuery = queryOptions({ queryKey: ["published-job-offers"], queryFn: () => listPublishedOffers() });

type CareerSearch = { q?: string | undefined; departement?: string | undefined; lieu?: string | undefined; contrat?: string | undefined };

export const Route = createFileRoute("/recrutement/")({
  validateSearch: (search: Record<string, unknown>): CareerSearch => ({
    q: typeof search["q"] === "string" ? search["q"] : undefined,
    departement: typeof search["departement"] === "string" ? search["departement"] : undefined,
    lieu: typeof search["lieu"] === "string" ? search["lieu"] : undefined,
    contrat: typeof search["contrat"] === "string" ? search["contrat"] : undefined,
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(offersQuery),
  head: () => pageHead("/recrutement", "Carrières — Rejoignez Algerian Pack & Bag", "Consultez les offres d'emploi d'Algerian Pack & Bag à Alger et Tipaza, postulez en ligne ou envoyez votre candidature spontanée."),
  component: CareersPage,
  errorComponent: CareersError,
});

function CareersError({ reset }: { reset: () => void }) {
  return <section className="container-apb min-h-[60vh] pt-36 pb-20"><h1 className="text-3xl font-semibold">Les offres ne sont pas disponibles</h1><p className="mt-4 text-muted-foreground">Une erreur est survenue. Vous pouvez réessayer ou nous envoyer une candidature spontanée.</p><button onClick={reset} className="btn-primary mt-6">Réessayer</button></section>;
}

const process = [
  ["Candidature", "Vous postulez à une offre ou nous transmettez une candidature spontanée."],
  ["Présélection", "Nous étudions votre parcours au regard du poste et de nos besoins."],
  ["Entretien", "Nous échangeons sur votre expérience, vos motivations et le poste."],
  ["Intégration", "Si votre profil est retenu, nous préparons votre arrivée dans l'équipe."],
] as const;

function CareersPage() {
  const { data: offers } = useSuspenseQuery(offersQuery);
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/recrutement/" });
  const update = (key: keyof CareerSearch, value: string) => navigate({ replace: true, search: (prev) => ({ ...prev, [key]: value || undefined }) });
  const q = (search.q ?? "").trim().toLocaleLowerCase("fr");
  const filtered = offers.filter((o) =>
    (!search.departement || o.departement === search.departement) &&
    (!search.lieu || o.lieu === search.lieu) &&
    (!search.contrat || o.type_contrat === search.contrat) &&
    (!q || [o.titre, o.extrait, o.departement, o.lieu].some((v) => v.toLocaleLowerCase("fr").includes(q))),
  );

  return (
    <>
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-ink pb-20 pt-32 text-ink-foreground">
        <img src={heroAsset.url} alt="Sacs tissés produits par Algerian Pack & Bag" fetchPriority="high" width={1920} height={1080} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-apb">
          <p className="eyebrow">Carrières</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Rejoignez l'équipe Algerian Pack & Bag</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">Vous souhaitez faire grandir vos compétences et contribuer à un projet industriel algérien ? Grandissons ensemble.</p>
          <a href="#offres" className="btn-primary mt-8">Voir les offres <ArrowDown className="h-4 w-4" aria-hidden /></a>
        </div>
      </section>

      <section className="container-apb py-20 md:py-24" aria-labelledby="pourquoi-apb">
        <div className="max-w-2xl"><p className="eyebrow">Nous rejoindre</p><h2 id="pourquoi-apb" className="mt-3 font-display text-3xl font-semibold md:text-4xl">Pourquoi nous rejoindre</h2><p className="mt-4 text-muted-foreground">Cinq valeurs guident notre façon de travailler et de grandir ensemble.</p></div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <article className="h-full overflow-hidden rounded-xl bg-card shadow-soft">
                <img src={v.img} alt="" loading="lazy" width={640} height={400} className="aspect-[16/10] w-full object-cover" />
                <div className="p-5"><h3 className="font-display text-lg font-semibold">{v.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-6 rounded-xl bg-ink p-8 text-ink-foreground md:grid-cols-3 md:p-10">
          <div className="flex gap-4"><Award className="h-8 w-8 shrink-0 text-primary" /><div><p className="font-display text-2xl font-semibold">+15 ans</p><p className="mt-1 text-sm text-ink-muted">d'expérience</p></div></div>
          <div className="flex gap-4"><BriefcaseBusiness className="h-8 w-8 shrink-0 text-primary" /><div><p className="font-display text-2xl font-semibold">12 millions</p><p className="mt-1 text-sm text-ink-muted">de sacs par an</p></div></div>
          <div className="flex gap-4"><Truck className="h-8 w-8 shrink-0 text-primary" /><div><p className="font-display text-2xl font-semibold">Toute l'Algérie</p><p className="mt-1 text-sm text-ink-muted">pour nos livraisons</p></div></div>
        </div>
      </section>

      <section id="offres" className="scroll-mt-24 bg-secondary py-20 md:py-24" aria-labelledby="offres-title">
        <div className="container-apb">
          <p className="eyebrow">Opportunités</p><h2 id="offres-title" className="mt-3 font-display text-3xl font-semibold md:text-4xl">Offres d'emploi</h2>
          <div className="mt-8 grid gap-4 rounded-xl bg-card p-5 shadow-soft md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div><label htmlFor="recherche-offres" className="sr-only">Rechercher une offre</label><div className="relative"><Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><input id="recherche-offres" type="search" value={search.q ?? ""} onChange={(e) => update("q", e.target.value)} placeholder="Rechercher un poste" className={`${inputCls} pl-11`} /></div></div>
            <div><label htmlFor="filtre-departement" className="sr-only">Département</label><select id="filtre-departement" value={search.departement ?? ""} onChange={(e) => update("departement", e.target.value)} className={inputCls}><option value="">Tous les départements</option>{DEPARTEMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
            <div><label htmlFor="filtre-lieu" className="sr-only">Lieu</label><select id="filtre-lieu" value={search.lieu ?? ""} onChange={(e) => update("lieu", e.target.value)} className={inputCls}><option value="">Tous les lieux</option>{LIEUX.map((l) => <option key={l}>{l}</option>)}</select></div>
            <div><label htmlFor="filtre-contrat" className="sr-only">Type de contrat</label><select id="filtre-contrat" value={search.contrat ?? ""} onChange={(e) => update("contrat", e.target.value)} className={inputCls}><option value="">Tous les contrats</option>{CONTRATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">{offers.length ? `${filtered.length} offre${filtered.length > 1 ? "s" : ""} affichée${filtered.length > 1 ? "s" : ""}` : ""}</p>
          {filtered.length ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((o) => <OfferCard key={o.id} offer={o} />)}</div>
          ) : (
            <div className="mt-8 rounded-xl bg-card p-10 text-center shadow-soft">
              <BriefcaseBusiness className="mx-auto h-10 w-10 text-primary" />
              <h3 className="mt-4 font-display text-xl font-semibold">{offers.length ? "Aucune offre ne correspond à votre recherche" : "Aucune offre pour le moment"}</h3>
              <p className="mx-auto mt-3 max-w-lg text-muted-foreground">{offers.length ? "Modifiez vos filtres ou envoyez-nous une candidature spontanée." : "Nos prochaines opportunités seront publiées ici. Vous pouvez déjà nous faire connaître votre profil."}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">{offers.length > 0 && <button className="btn-outline text-foreground" onClick={() => navigate({ replace: true, search: {} })}>Effacer les filtres</button>}<a href="#candidature-spontanee" className="btn-primary">Candidature spontanée</a></div>
            </div>
          )}
        </div>
      </section>

      <section id="candidature-spontanee" className="container-apb scroll-mt-24 py-20 md:py-24"><ApplicationForm /></section>

      <section className="bg-secondary py-20 md:py-24" aria-labelledby="processus-title">
        <div className="container-apb"><p className="eyebrow">Votre parcours</p><h2 id="processus-title" className="mt-3 font-display text-3xl font-semibold md:text-4xl">Notre processus de recrutement</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">{process.map(([title, text], i) => <li key={title} className="rounded-xl bg-card p-6 shadow-soft"><span className="grid h-11 w-11 place-items-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">{i + 1}</span><h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></li>)}</ol>
        </div>
      </section>
      <div className="container-apb py-12 text-center"><p className="text-muted-foreground">Une question sur nos opportunités ?</p><Link to="/contact" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:underline"><MapPin className="mr-2 h-4 w-4" />Contactez-nous</Link></div>
    </>
  );
}
