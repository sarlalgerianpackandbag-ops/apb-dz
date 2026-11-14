import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Factory, ShieldCheck, Wrench, Zap, BadgeCheck, Tag } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";
import { servicesIndexContent } from "@/lib/service-details";

const title = "Nos services — Algerian Pack & Bag";
const desc = "Production d'emballage, assistance technique, conseil & accompagnement et support de normalisation par Algerian Pack & Bag.";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }] }),
  component: ServicesIndex,
});

export const serviceIcons = [Factory, Wrench, Compass, ShieldCheck];
const visionIcons = [Zap, BadgeCheck, Tag];

function ServicesIndex() {
  const { conseil, vision } = servicesIndexContent;
  return (
    <>
      <PageBanner eyebrow="Services" title="Nos services" sub="Travaillons le packaging de votre produit ensemble." />

      {/* Les 4 services */}
      <section className="container-apb py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = serviceIcons[i]!;
            return (
              <Reveal key={s.slug} delay={(i % 2) * 100} className="flex flex-col rounded-xl bg-card p-8 shadow-soft">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-primary"><Icon className="h-6 w-6" /></span>
                  <h2 className="text-xl font-semibold">{s.title}</h2>
                </div>
                <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">{s.text}</p>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="btn-outline mt-6 self-start text-foreground">En savoir plus</Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Conseil */}
      <section className="bg-ink py-16 text-ink-foreground md:py-24">
        <div className="container-apb max-w-3xl">
          <Reveal>
            <p className="eyebrow">{conseil.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{conseil.title}</h2>
            <p className="mt-5 text-lg text-ink-muted">{conseil.text}</p>
            <Link to="/demande-de-devis" className="btn-primary mt-8 inline-flex">Demandez votre devis gratuit</Link>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="container-apb py-20 md:py-28">
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">{vision.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{vision.text}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {vision.cards.map((c, i) => {
            const Icon = visionIcons[i]!;
            return (
              <Reveal key={c.title} delay={i * 100} className="rounded-xl bg-card p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-primary"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{c.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
