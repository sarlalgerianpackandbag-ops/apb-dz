import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageBanner, QuoteCta } from "@/components/PageBanner";
import { Gauge } from "@/components/CompanySections";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";
import { serviceDemarche, serviceDetails } from "@/lib/service-details";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const item = services.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return { slug: item.slug, title: item.title, text: item.text };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    const t = `${loaderData.title} — Algerian Pack & Bag`;
    const d = loaderData.text.slice(0, 155);
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }] };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const d = Route.useLoaderData();
  const detail = serviceDetails[d.slug];
  const others = services.filter((s) => s.slug !== d.slug);
  return (
    <>
      <PageBanner eyebrow="Nos services" title={d.title} />

      {/* Introduction */}
      <section className="container-apb py-16 md:py-24">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Nos services</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{d.title}</h2>
          {(detail?.intro ?? [d.text]).map((p, i) => (
            <p key={i} className="mt-5 text-lg leading-relaxed text-muted-foreground">{p}</p>
          ))}
        </Reveal>

        {detail && (
          <div className="mt-14 grid items-start gap-10 md:grid-cols-[auto,1fr] md:gap-16">
            {detail.gauge && (
              <Reveal className="justify-self-center md:justify-self-start">
                <Gauge value={detail.gauge.value} label={detail.gauge.label} size={150} />
              </Reveal>
            )}
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              {detail.body.map((p, i) => (
                <Reveal key={i} delay={i * 80}><p>{p}</p></Reveal>
              ))}
            </div>
          </div>
        )}

        {detail && detail.bullets.length > 0 && (
          <Reveal className="mt-14 rounded-xl bg-card p-8 shadow-soft md:p-10">
            <ul className="space-y-4">
              {detail.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </section>

      {/* Démarche */}
      <section className="bg-ink py-16 text-ink-foreground md:py-24">
        <div className="container-apb max-w-3xl">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">{serviceDemarche.title}</h2>
            <p className="mt-6 leading-relaxed text-ink-muted">{serviceDemarche.text}</p>
            <Link to="/reservation-rendez-vous" className="btn-primary mt-8 inline-flex">Obtenez un rendez-vous</Link>
          </Reveal>
        </div>
      </section>

      <QuoteCta text="Demandez votre devis gratuit" />

      {/* Autres services */}
      <section className="container-apb pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold">Nous offrons aussi</h2>
          <Link to="/services" className="font-semibold text-primary hover:underline">Tous nos services</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group flex items-center justify-between gap-4 rounded-xl bg-card p-6 font-semibold shadow-soft transition-colors hover:text-primary">
              {s.title}
              <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
