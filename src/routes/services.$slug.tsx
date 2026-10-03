import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageBanner, QuoteCta } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";
import { serviceExtras } from "@/lib/service-extras";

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
  const extra = serviceExtras[d.slug];
  const others = services.filter((s) => s.slug !== d.slug);
  return (
    <>
      <PageBanner eyebrow="Services" title={d.title} />
      <section className="container-apb py-16 md:py-24">
        <Reveal className="max-w-3xl">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{d.text}</p>
        </Reveal>
        {extra && <div className="mt-12 max-w-3xl space-y-5 leading-relaxed text-muted-foreground">{extra}</div>}
      </section>
      <QuoteCta text="Demandez votre devis gratuit" />
      <section className="container-apb pb-20 md:pb-28">
        <h2 className="text-2xl font-bold">Nos autres services</h2>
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
