import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone, FileText, Sparkles } from "lucide-react";
import heroAsset from "@/assets/fond-usine-sacs.jpg.asset.json";
import { Breadcrumbs, type Crumb } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { company } from "@/data/company";
import { products } from "@/data/products";
import { otherServicesTitle, services, type Faq, type IconItem, type Service, type Step } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

const phoneHref = `tel:${company.phones[0].replace(/\s/g, "")}`;

export function QuoteLink({ service, label = "Demander un devis gratuit", className = "btn-primary" }: { service?: string; label?: string; className?: string }) {
  return (
    <Link to="/demande-de-devis" search={service ? { service } : {}} className={className} onClick={() => trackEvent("quote_click", { service: service ?? "hub" })}>
      {label}
    </Link>
  );
}

export function AppointmentLink({ service, label = "Prendre rendez-vous", className = "btn-outline" }: { service?: string; label?: string; className?: string }) {
  return (
    <Link to="/reservation-rendez-vous" search={service ? { service } : {}} className={className} onClick={() => trackEvent("appointment_click", { service: service ?? "hub" })}>
      {label}
    </Link>
  );
}

export function ServiceHero({ crumbs, title, sub, service, primaryLabel }: { crumbs: Crumb[]; title: string; sub: string; service?: string; primaryLabel?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-32 text-ink-foreground md:pb-20">
      <img src={heroAsset.url} alt="" aria-hidden width={864} height={768} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-apb relative">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-muted">{sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {primaryLabel === "Prendre rendez-vous" || primaryLabel === "Parler à un expert" ? (
            <>
              <AppointmentLink {...(service ? { service } : {})} label={primaryLabel} className="btn-primary min-h-11" />
              <QuoteLink {...(service ? { service } : {})} className="btn-outline min-h-11 text-ink-foreground" />
            </>
          ) : (
            <>
              <QuoteLink {...(service ? { service } : {})} label={primaryLabel ?? "Demander un devis gratuit"} className="btn-primary min-h-11" />
              <AppointmentLink {...(service ? { service } : {})} className="btn-outline min-h-11 text-ink-foreground" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <Reveal className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-2xl font-bold md:text-4xl">{title}</h2>
    </Reveal>
  );
}

export function IconGrid({ items, cols = "sm:grid-cols-2 lg:grid-cols-3" }: { items: IconItem[]; cols?: string }) {
  return (
    <div className={`mt-10 grid gap-5 ${cols}`}>
      {items.map((b, i) => (
        <Reveal key={b.title} delay={(i % 3) * 80} className="rounded-xl bg-card p-6 shadow-soft">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-primary"><b.icon className="h-5 w-5" aria-hidden /></span>
          <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ServiceBenefits({ items }: { items: IconItem[] }) {
  return (
    <section className="container-apb py-16 md:py-24">
      <SectionTitle eyebrow="Bénéfices" title="Ce que vous y gagnez" />
      <IconGrid items={items} />
    </section>
  );
}

export function ServiceProcess({ title = "Notre processus", steps, dark = true }: { title?: string; steps: Step[]; dark?: boolean }) {
  return (
    <section className={dark ? "bg-ink py-16 text-ink-foreground md:py-24" : "py-16 md:py-24"}>
      <div className="container-apb">
        <SectionTitle eyebrow="Étapes" title={title} />
        <ol className={`mt-10 grid gap-6 sm:grid-cols-2 ${steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {steps.map((s, i) => (
            <li key={s.title} className="list-none"><Reveal delay={i * 80} className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 leading-relaxed ${dark ? "text-ink-muted" : "text-muted-foreground"}`}>{s.text}</p>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServiceUseCases({ items }: { items: IconItem[] }) {
  return (
    <section className="container-apb py-16 md:py-24">
      <SectionTitle eyebrow="Secteurs" title="Pour quels secteurs ?" />
      <IconGrid items={items} cols="sm:grid-cols-2 lg:grid-cols-4" />
    </section>
  );
}

export function RelatedProducts({ slugs }: { slugs: string[] }) {
  const list = slugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  if (!list.length) return null;
  return (
    <section className="bg-muted/40 py-16 md:py-24">
      <div className="container-apb">
        <SectionTitle eyebrow="Produits associés" title="Les emballages concernés" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <Link key={p.slug} to="/produits/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl bg-card shadow-soft focus-visible:outline-2 focus-visible:outline-primary">
              <img src={p.image} alt={p.imageAlt} width={600} height={400} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold">{p.name}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Voir le produit <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceFAQ({ items, service }: { items: Faq[]; service: string }) {
  return (
    <section className="container-apb py-16 md:py-24">
      <SectionTitle eyebrow="FAQ" title="Questions fréquentes" />
      <Accordion type="single" collapsible className="mt-8 max-w-3xl" onValueChange={(v) => v && trackEvent("faq_open", { service, question: v })}>
        {items.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function AdvisorBanner() {
  return (
    <section className="container-apb pb-4">
      <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-primary/30 bg-card p-6 shadow-soft md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <Sparkles className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
          <p className="text-lg font-medium">Vous hésitez sur le bon emballage ? Essayez notre Conseiller emballage.</p>
        </div>
        <Link to="/conseiller-emballage" className="btn-outline min-h-11 shrink-0 text-foreground">Essayer le Conseiller</Link>
      </div>
    </section>
  );
}

export function ServiceCTA({ title, service }: { title: string; service?: string }) {
  const s = service ? { service } : {};
  return (
    <section className="container-apb py-16 md:py-20">
      <div className="rounded-xl bg-ink p-6 text-ink-foreground sm:p-8 md:p-12">
        <h2 className="max-w-2xl text-2xl font-bold md:text-3xl">{title}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteLink {...s} className="btn-primary min-h-11" />
          <AppointmentLink {...s} className="btn-outline min-h-11 text-ink-foreground" />
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-11 text-ink-foreground" onClick={() => trackEvent("whatsapp_click", { service: service ?? "hub" })}>
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Reveal delay={(i % 2) * 100} className="h-full">
      <Link to="/services/$slug" params={{ slug: s.slug }} className="flex h-full flex-col rounded-xl bg-card p-7 shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-primary"><s.icon className="h-6 w-6" aria-hidden /></span>
        <h3 className="mt-5 text-xl font-semibold">{s.shortTitle}</h3>
        <p className="mt-3 text-muted-foreground">{s.summary}</p>
        <ul className="mt-4 flex-1 space-y-1.5 text-sm">
          {s.keyPoints.map((k) => <li key={k} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />{k}</li>)}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1 font-medium text-primary">Découvrir le service <ArrowRight className="h-4 w-4" aria-hidden /></span>
      </Link>
    </Reveal>
  );
}

export function RelatedServices({ current }: { current: string }) {
  return (
    <section className="container-apb pb-24">
      <SectionTitle title={otherServicesTitle} />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {services.filter((s) => s.slug !== current).map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
      </div>
    </section>
  );
}

export function StickyContactBar({ service }: { service?: string }) {
  const tag = { service: service ?? "hub" };
  const cls = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium";
  return (
    <nav aria-label="Contact rapide" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink-line bg-ink pb-[env(safe-area-inset-bottom)] text-ink-foreground md:hidden">
      <a href={phoneHref} className={cls} onClick={() => trackEvent("phone_click", tag)}><Phone className="h-5 w-5" aria-hidden />Appeler</a>
      <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => trackEvent("whatsapp_click", tag)}><MessageCircle className="h-5 w-5" aria-hidden />WhatsApp</a>
      <Link to="/demande-de-devis" search={service ? { service } : {}} className={`${cls} bg-primary text-primary-foreground`} onClick={() => trackEvent("quote_click", tag)}><FileText className="h-5 w-5" aria-hidden />Devis</Link>
    </nav>
  );
}

export function ServiceDetailTemplate({ service: s }: { service: Service }) {
  return (
    <div className="pb-14 md:pb-0">
      <ServiceHero crumbs={[{ label: "Services", to: "/services" }, { label: s.shortTitle }]} title={s.title} sub={s.tagline} service={s.slug} primaryLabel={s.ctaLabel} />
      <section className="container-apb pt-16 md:pt-24">
        <Reveal className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
          {s.intro.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </section>
      <ServiceBenefits items={s.benefits} />
      <ServiceProcess steps={s.process} />
      <ServiceUseCases items={s.useCases} />
      <RelatedProducts slugs={s.relatedProducts} />
      {s.advisorLink && <div className="pt-16"><AdvisorBanner /></div>}
      <ServiceFAQ items={s.faq} service={s.slug} />
      <ServiceCTA title="Parlons de votre projet d'emballage" service={s.slug} />
      <RelatedServices current={s.slug} />
      <StickyContactBar service={s.slug} />
    </div>
  );
}
