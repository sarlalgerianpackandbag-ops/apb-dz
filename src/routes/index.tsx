import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock, Factory, Handshake, Tag, Truck, Wrench, Compass, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-factory.jpg";
import pp from "@/assets/prod-pp.jpg.asset.json";
import lam from "@/assets/prod-lamine.jpg.asset.json";
import bopp from "@/assets/prod-bopp.jpg.asset.json";
import toile from "@/assets/prod-toile.jpg.asset.json";
import { Reveal } from "@/components/Reveal";
import { SectionHead, StatsSection, ValuesSection } from "@/components/CompanySections";
import { products, services } from "@/lib/site";

const title = "Algerian Pack & Bag — Votre partenaire emballage en Algérie";
const desc = "Fabricant algérien de sacs tissés en polypropylène : sacs PP, laminés, BOPP et toiles tissées. Jusqu'à 12 millions de sacs par an.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
    ],
  }),
  component: Index,
});

const pillars = [
  { Icon: Clock, title: "Réactivité", text: "Une équipe de professionnels à votre écoute pour répondre au mieux à vos attentes. Notre devise est de garantir une proximité imparable afin de pérenniser et de développer un partenariat durable." },
  { Icon: BadgeCheck, title: "Qualité", text: "Nous proposons des produits de qualité et adaptés aux besoins de nos partenaires selon les normes et standards appliqués sur le marché national et international." },
  { Icon: Tag, title: "Meilleure offre", text: "Nous nous engageons à fournir à nos partenaires ou futurs partenaires des tarifs appropriés et étudiés, proposant ainsi le meilleur rapport qualité/prix." },
];
const serviceIcons = [Factory, Wrench, Compass, ShieldCheck];
const productImgs = [pp.url, lam.url, bopp.url, toile.url];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Métiers à tisser circulaires et bobines de toile polypropylène dans l'usine" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-apb relative pb-12 pt-32 md:pb-16">
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] md:text-6xl">Votre Partenaire de Confiance pour un Emballage de Qualité en Algérie</h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted md:text-xl">Découvrez nos solutions d'emballage durables et personnalisables pour tous vos besoins</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Contactez-nous</Link>
            <Link to="/produits" className="btn-outline text-ink-foreground">Découvrez nos produits</Link>
          </div>
          <ul className="mt-14 grid gap-4 border-t border-ink-line pt-6 text-sm sm:grid-cols-3">
            {[[BadgeCheck, "Plus de 15 ans d'expérience"], [Factory, "Jusqu'à 12 millions de sacs / an"], [Truck, "Livraison sur site dans toute l'Algérie"]].map(([Icon, t]) => {
              const I = Icon as typeof Truck;
              return <li key={t as string} className="flex items-center gap-3"><I className="h-5 w-5 shrink-0 text-primary" />{t as string}</li>;
            })}
          </ul>
        </div>
      </section>

      {/* PRÉSENTATION */}
      <section className="container-apb py-20 md:py-28">
        <SectionHead eyebrow="Présentation" title="Algerian Pack and Bag, votre solution complète d'emballage en Algérie" sub="En tant qu'entreprise algérienne, nous visons à développer vos produits à travers un emballage au-delà des apparences." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="rounded-xl bg-card p-8 shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
        <Link to="/a-propos" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">En savoir plus <ArrowRight className="h-4 w-4" /></Link>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-apb">
          <SectionHead eyebrow="Services" title="Nos services" sub="Découvrez une nouvelle expérience de service exceptionnel, conçue sur mesure pour vous" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => {
              const Icon = serviceIcons[i]!;
              return (
                <Reveal key={s.slug} delay={(i % 2) * 100} className="flex flex-col rounded-xl bg-card p-8 shadow-soft">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-primary"><Icon className="h-6 w-6" /></span>
                    <h3 className="text-xl font-semibold">{s.title}</h3>
                  </div>
                  <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">{s.text}</p>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="btn-outline mt-6 self-start text-foreground">En savoir plus</Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* PRODUITS */}
      <section className="container-apb py-20 md:py-28">
        <SectionHead eyebrow="Produits" title="Nos Produits" sub="La qualité à votre portée." />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100} className="group flex flex-col overflow-hidden rounded-xl bg-card shadow-soft">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img src={productImgs[i]} alt={p.menu} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <p className="eyebrow">{p.ref}</p>
                <h3 className="mt-2 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{p.text}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                  <span className="text-xs font-medium text-muted-foreground">Fabriqués par Algerian Pack &amp; Bag</span>
                  <Link to="/produits/$slug" params={{ slug: p.slug }} className="btn-primary !py-2.5">Découvrez plus</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ValuesSection />

      {/* « Ils nous ont fait confiance » : masqué tant que les logos clients ne sont pas fournis. */}

      {/* CTA FINAL */}
      <section className="container-apb py-20 md:py-28">
        <Reveal className="rounded-2xl bg-ink px-8 py-16 text-center text-ink-foreground md:px-16">
          <Handshake className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-6 text-3xl font-bold md:text-5xl">Sublimez votre produit</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/demande-de-devis" className="btn-primary">Demandez votre devis gratuit</Link>
            <Link to="/reservation-rendez-vous" className="btn-outline text-ink-foreground">Prenez rendez-vous</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
