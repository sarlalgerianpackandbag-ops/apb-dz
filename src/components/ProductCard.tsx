import { Link } from "@tanstack/react-router";
import pp from "@/assets/prod-pp.jpg.asset.json";
import lam from "@/assets/prod-lamine.jpg.asset.json";
import bopp from "@/assets/prod-bopp.jpg.asset.json";
import toile from "@/assets/prod-toile.jpg.asset.json";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/site";

export const productImages: Record<string, string> = {
  "sacs-tisses-en-polypropylene": pp.url,
  "sacs-tisses-lamines-en-polypropylene": lam.url,
  "sacs-tisses-bopp": bopp.url,
  "toiles-tissees": toile.url,
};

export function ProductCard({ p, delay = 0 }: { p: (typeof products)[number]; delay?: number }) {
  return (
    <Reveal delay={delay} className="group flex flex-col overflow-hidden rounded-xl bg-card shadow-soft">
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img src={productImages[p.slug]} alt={p.menu} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
  );
}
