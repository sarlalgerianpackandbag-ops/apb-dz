import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import heroAsset from "@/assets/fond-usine-sacs.jpg.asset.json";

export type Crumb = { label: string; to?: string; params?: Record<string, string> };

/** Fil d'Ariane visible + données structurées BreadcrumbList. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Accueil", to: "/" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-ink-muted">
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {c.to && i < all.length - 1 ? (
              <Link to={c.to} params={c.params as never} className="hover:text-primary">{c.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink-foreground">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageBanner({ eyebrow, title, sub, crumbs }: { eyebrow?: string; title: string; sub?: string; crumbs?: Crumb[] }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-ink-foreground">
      <img src={heroAsset.url} alt="" aria-hidden decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-apb relative">
        <Breadcrumbs items={crumbs ?? [{ label: title }]} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-ink-muted">{sub}</p>}
      </div>
    </section>
  );
}

export function QuoteCta({ text }: { text: string }) {
  return (
    <section className="container-apb py-16 md:py-20">
      <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-ink p-8 text-ink-foreground md:flex-row md:items-center md:p-12">
        <p className="max-w-2xl font-display text-xl font-semibold leading-snug md:text-2xl">{text}</p>
        <Link to="/demande-de-devis" className="btn-primary shrink-0">Demandez votre devis gratuit</Link>
      </div>
    </section>
  );
}
