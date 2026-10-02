import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock, Factory, Handshake, Tag, Truck, Wrench, Compass, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-factory.jpg";
import pp from "@/assets/prod-pp.jpg.asset.json";
import lam from "@/assets/prod-lamine.jpg.asset.json";
import bopp from "@/assets/prod-bopp.jpg.asset.json";
import toile from "@/assets/prod-toile.jpg.asset.json";
import v1 from "@/assets/val-integrite.jpg.asset.json";
import v2 from "@/assets/val-excellence.jpg.asset.json";
import v3 from "@/assets/val-responsabilite.jpg.asset.json";
import v4 from "@/assets/val-collaboration.jpg.asset.json";
import v5 from "@/assets/val-respect.jpg.asset.json";
import { Counter, Reveal } from "@/components/Reveal";
import { products, services, stats } from "@/lib/site";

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
const values = [
  { img: v1.url, title: "L'intégrité", text: "Nous agissons avec intégrité et respectons les normes éthiques afin de gagner et de conserver la confiance et le respect des clients, des actionnaires, des fournisseurs, des collègues, des partenaires et des communautés." },
  { img: v2.url, title: "Excellence", text: "Nous nous engageons à offrir des performances exceptionnelles dans tout ce que nous faisons. De plus, nous devons être sensés, professionnels, persévérants et travailler en équipe." },
  { img: v3.url, title: "Responsabilité", text: "Nous nous efforçons de cultiver une culture axée sur la responsabilité et la transparence. Cela implique de prendre des décisions et de les exécuter. Nous assumons la responsabilité de nos décisions et tenons nos engagements à tous les niveaux de l'entreprise." },
  { img: v4.url, title: "Collaboration", text: "Notre force réside dans une collaboration étroite et efficace entre tous les membres de l'entreprise, ce qui permet de créer une synergie et une valeur ajoutée durable. Nous formons une équipe forte et solidaire et c'est grâce à elle que nous pouvons surmonter les défis qui se présentent à nous à l'avenir." },
  { img: v5.url, title: "Respect", text: "Tous ceux qui travaillent pour Algerian Pack and Bag contribuent à son succès et doivent être traités avec dignité. Nous devons gérer leurs droits, leurs sécurités et leurs développements personnels avec rigueur et priorité." },
];

function SectionHead({ eyebrow, title, sub, light }: { eyebrow?: string; title: string; sub?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 text-3xl font-bold md:text-4xl ${light ? "text-ink-foreground" : "text-foreground"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-ink-muted" : "text-muted-foreground"}`}>{sub}</p>}
    </Reveal>
  );
}

function Index() {
  const shownStats = stats.filter((s) => s.value !== null);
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

      {/* CHIFFRES CLÉS */}
      {shownStats.length > 0 && (
        <section className="bg-ink py-20 text-ink-foreground md:py-24">
          <div className="container-apb">
            <p className="eyebrow">Nos chiffres clés</p>
            <div className={`mt-8 grid gap-10 ${shownStats.length > 1 ? "sm:grid-cols-2 lg:grid-cols-4" : ""}`}>
              {shownStats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-5xl font-bold text-primary md:text-7xl"><Counter value={s.value!} suffix={s.suffix} /></p>
                  <p className="mt-2 text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-2xl border-t border-ink-line pt-6 text-lg">Algerian Pack &amp; Bag offre une gamme complète de services d'emballage de haute qualité et innovants en Algérie.</p>
          </div>
        </section>
      )}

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

      {/* VALEURS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-apb">
          <SectionHead eyebrow="Engagements" title="Nos valeurs" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 100} className={`overflow-hidden rounded-xl bg-card shadow-soft lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <img src={v.img} alt={v.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
