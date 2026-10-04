import { createFileRoute, notFound } from "@tanstack/react-router";
import { BadgeCheck, CheckCircle2, Palette, Printer, ShieldCheck } from "lucide-react";
import { PageBanner, QuoteCta } from "@/components/PageBanner";
import { ProductCard, productImages } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { productDetails, products } from "@/lib/site";

export const Route = createFileRoute("/produits/$slug")({
  loader: ({ params }) => {
    const p = products.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return { slug: p.slug, title: p.menu, text: p.text };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    const t = `${loaderData.title} — Algerian Pack & Bag`;
    const d = loaderData.text.slice(0, 155);
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }] };
  },
  component: ProductPage,
});

function IconList({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map(([k, v], i) => (
        <Reveal key={k} delay={(i % 2) * 80} className="flex gap-4 rounded-xl bg-card p-5 shadow-soft">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">{k}</p>
            {v && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{v}</p>}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

function Table({ title, head, rows }: { title: string; head: [string, string]; rows: [string, string][] }) {
  return (
    <Reveal>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-6 overflow-hidden rounded-xl bg-card shadow-soft">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink text-ink-foreground">
            <tr><th className="px-5 py-3 font-semibold">{head[0]}</th><th className="px-5 py-3 font-semibold">{head[1]}</th></tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(([k, v]) => <tr key={k}><td className="px-5 py-3 font-medium">{k}</td><td className="px-5 py-3 text-muted-foreground">{v}</td></tr>)}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = products.find((x) => x.slug === slug)!;
  const d = productDetails[slug] ?? {};
  const others = products.filter((x) => x.slug !== slug);
  return (
    <>
      <PageBanner eyebrow={p.ref} title={p.menu} />

      <section className="container-apb py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-xl shadow-soft">
            <img src={productImages[slug]} loading="lazy" decoding="async" alt={p.menu} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Fabriqués par Algerian Pack &amp; Bag</p>
            <h2 className="mt-3 text-3xl font-bold">{p.title}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{d.intro ?? p.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[[Palette, "Couleurs"], [Printer, "Impression"], [ShieldCheck, "Contrôle"]].map(([Icon, l]) => {
                const I = Icon as typeof Palette;
                return <span key={l as string} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground"><I className="h-4 w-4" />{l as string}</span>;
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {d.applications?.length ? (
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-apb">
            <p className="eyebrow">Usages</p>
            <h2 className="mt-3 text-3xl font-bold">Applications</h2>
            <IconList items={d.applications} />
            {d.applicationsNote && <p className="mt-8 max-w-3xl leading-relaxed text-muted-foreground">{d.applicationsNote}</p>}
          </div>
        </section>
      ) : null}

      {d.advantages?.length ? (
        <section className="container-apb py-16 md:py-24">
          <p className="eyebrow">Points forts</p>
          <h2 className="mt-3 text-3xl font-bold">Avantages</h2>
          <IconList items={d.advantages} />
        </section>
      ) : null}

      {(d.specs?.length || d.dimensions?.length) ? (
        <section className="container-apb grid gap-10 pb-8 lg:grid-cols-2">
          {d.specs?.length ? <Table title="Caractéristiques" head={["Caractéristique", "Valeur"]} rows={d.specs} /> : null}
          {d.dimensions?.length ? <Table title="Dimensions" head={["Contenance", "Dimensions"]} rows={d.dimensions} /> : null}
        </section>
      ) : null}

      <QuoteCta text="Travaillons le packaging de votre produit ensemble. Notre conseil est toujours en phase avec votre stratégie. Une expérience de 15 ans dans l'industrie de l'emballage mise à votre disposition." />

      <section className="container-apb pb-20 md:pb-28">
        <div className="flex items-center gap-3"><BadgeCheck className="h-6 w-6 text-primary" /><h2 className="text-3xl font-bold">Nous produisons aussi</h2></div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {others.map((o, i) => <ProductCard key={o.slug} p={o} delay={i * 100} />)}
        </div>
      </section>
    </>
  );
}
