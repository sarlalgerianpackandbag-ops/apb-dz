import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Factory, ShieldCheck, Wrench } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";

const title = "Nos services — Algerian Pack & Bag";
const desc = "Production d'emballage, assistance technique, conseil & accompagnement et support de normalisation par Algerian Pack & Bag.";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }] }),
  component: ServicesIndex,
});

export const serviceIcons = [Factory, Wrench, Compass, ShieldCheck];

function ServicesIndex() {
  return (
    <>
      <PageBanner eyebrow="Services" title="Nos services" sub="Découvrez une nouvelle expérience de service exceptionnel, conçue sur mesure pour vous" />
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
    </>
  );
}
