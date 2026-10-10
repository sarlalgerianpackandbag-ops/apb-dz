import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Palette, Printer, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/Reveal";
import { company } from "@/data/company";
import { products, type Item, type Product } from "@/data/products";

function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 2) * 80} className="flex gap-4 rounded-xl bg-card p-5 shadow-soft">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">{it.title} :</strong> {it.text}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}

function DataTable({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <Reveal>
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-6 overflow-x-auto rounded-xl bg-card shadow-soft">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="bg-ink text-ink-foreground">
            <tr>{head.map((h) => <th key={h} scope="col" className="px-5 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => i === 0
                  ? <th key={i} scope="row" className="px-5 py-3 font-medium">{c}</th>
                  : <td key={i} className="px-5 py-3 text-muted-foreground">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}

export function ProductPage({ product: p }: { product: Product }) {
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageBanner title={p.name} crumbs={[{ label: "Produits", to: "/produits" }, { label: p.name }]} />

      <nav aria-label="Nos produits" className="border-b bg-card">
        <ul className="container-apb flex gap-2 overflow-x-auto py-3">
          {products.map((o) => (
            <li key={o.slug} className="shrink-0">
              <Link
                to="/produits/$slug" params={{ slug: o.slug }}
                aria-current={o.slug === p.slug ? "page" : undefined}
                className={`inline-block rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${o.slug === p.slug ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
              >{o.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="container-apb py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Nos produits</p>
            <h2 className="mt-3 text-3xl font-bold">{p.name}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{p.intro}</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-xl bg-muted shadow-soft">
              <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            </div>
            <ul className="mt-6 flex flex-wrap gap-3">
              {([[Palette, "Couleurs"], [Printer, "Impression"], [ShieldCheck, "Contrôle"]] as const).map(([I, l]) => (
                <li key={l} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground"><I className="h-4 w-4" aria-hidden />{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {p.applications?.length ? (
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-apb">
            <h2 className="text-3xl font-bold">Applications</h2>
            {p.applicationsIntro && <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{p.applicationsIntro}</p>}
            <ItemList items={p.applications} />
            {p.applicationsConclusion && <p className="mt-8 max-w-3xl leading-relaxed text-muted-foreground">{p.applicationsConclusion}</p>}
          </div>
        </section>
      ) : null}

      {p.advantages?.length ? (
        <section className="container-apb py-16 md:py-24">
          <h2 className="text-3xl font-bold">Avantages</h2>
          {p.advantagesTitle && <h3 className="mt-3 text-lg font-semibold text-muted-foreground">{p.advantagesTitle}</h3>}
          <ItemList items={p.advantages} />
        </section>
      ) : null}

      {(p.specs?.length || p.dimensions?.length) ? (
        <section className="container-apb grid gap-10 pb-8 lg:grid-cols-2">
          {p.specs?.length ? <DataTable title="Caractéristiques" head={["Désignations", "Valeurs"]} rows={p.specs} /> : null}
          {p.dimensions?.length ? <DataTable title="Dimensions" head={["Type de sac", "Longueur (cm)", "Largeur (cm)"]} rows={p.dimensions} /> : null}
        </section>
      ) : null}

      <section className="container-apb py-16 md:py-20">
        <div className="rounded-2xl bg-ink p-8 text-ink-foreground md:p-12">
          <p className="eyebrow">Meilleures solutions</p>
          <p className="mt-3 text-ink-muted">Travaillons le packaging de votre produit ensemble.</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-bold md:text-3xl">Notre conseil est toujours en phase avec votre stratégie</h2>
          <p className="mt-4 max-w-2xl text-ink-muted">Une expérience de {company.yearsOfExperience} ans dans l'industrie de l'emballage mise à votre disposition.</p>
          <Link to="/demande-de-devis" className="btn-primary mt-8">Demandez votre devis gratuit</Link>
        </div>
      </section>

      <section className="container-apb pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Nous produisons aussi</h2>
          <Link to="/produits" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">Nos autres produits <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 100} className="group overflow-hidden rounded-xl bg-card shadow-soft">
              <li>
                <div className="overflow-hidden bg-muted">
                  <img src={o.image} alt={o.imageAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{o.name}</h3>
                  <Link to="/produits/$slug" params={{ slug: o.slug }} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">En savoir plus <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
