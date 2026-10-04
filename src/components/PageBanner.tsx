import { Link } from "@tanstack/react-router";
import hero from "@/assets/hero-factory.webp";

export function PageBanner({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-ink-foreground">
      <img src={hero} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="container-apb relative">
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
