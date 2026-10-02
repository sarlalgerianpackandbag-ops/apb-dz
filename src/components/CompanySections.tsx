import type { ReactNode } from "react";
import v1 from "@/assets/val-integrite.jpg.asset.json";
import v2 from "@/assets/val-excellence.jpg.asset.json";
import v3 from "@/assets/val-responsabilite.jpg.asset.json";
import v4 from "@/assets/val-collaboration.jpg.asset.json";
import v5 from "@/assets/val-respect.jpg.asset.json";
import { Counter, Reveal } from "@/components/Reveal";
import { stats } from "@/lib/site";

export function SectionHead({ eyebrow, title, sub, light, children }: { eyebrow?: string; title: string; sub?: string; light?: boolean; children?: ReactNode }) {
  return (
    <Reveal className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 text-3xl font-bold md:text-4xl ${light ? "text-ink-foreground" : "text-foreground"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-ink-muted" : "text-muted-foreground"}`}>{sub}</p>}
      {children}
    </Reveal>
  );
}

const values = [
  { img: v1.url, title: "L'intégrité", text: "Nous agissons avec intégrité et respectons les normes éthiques afin de gagner et de conserver la confiance et le respect des clients, des actionnaires, des fournisseurs, des collègues, des partenaires et des communautés." },
  { img: v2.url, title: "Excellence", text: "Nous nous engageons à offrir des performances exceptionnelles dans tout ce que nous faisons. De plus, nous devons être sensés, professionnels, persévérants et travailler en équipe." },
  { img: v3.url, title: "Responsabilité", text: "Nous nous efforçons de cultiver une culture axée sur la responsabilité et la transparence. Cela implique de prendre des décisions et de les exécuter. Nous assumons la responsabilité de nos décisions et tenons nos engagements à tous les niveaux de l'entreprise." },
  { img: v4.url, title: "Collaboration", text: "Notre force réside dans une collaboration étroite et efficace entre tous les membres de l'entreprise, ce qui permet de créer une synergie et une valeur ajoutée durable. Nous formons une équipe forte et solidaire et c'est grâce à elle que nous pouvons surmonter les défis qui se présentent à nous à l'avenir." },
  { img: v5.url, title: "Respect", text: "Tous ceux qui travaillent pour Algerian Pack and Bag contribuent à son succès et doivent être traités avec dignité. Nous devons gérer leurs droits, leurs sécurités et leurs développements personnels avec rigueur et priorité." },
];

export function ValuesSection({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 bg-secondary py-20 md:py-28">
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
  );
}

export function StatsSection({ id }: { id?: string }) {
  const shown = stats.filter((s) => s.value !== null);
  if (shown.length === 0) return null;
  return (
    <section id={id} className="scroll-mt-24 bg-ink py-20 text-ink-foreground md:py-24">
      <div className="container-apb">
        <p className="eyebrow">Nos chiffres clés</p>
        <div className={`mt-8 grid gap-10 ${shown.length > 1 ? "sm:grid-cols-2 lg:grid-cols-4" : ""}`}>
          {shown.map((s) => (
            <div key={s.label}>
              <p className="font-display text-5xl font-bold text-primary md:text-7xl"><Counter value={s.value!} suffix={s.suffix} /></p>
              <p className="mt-2 text-ink-muted">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl border-t border-ink-line pt-6 text-lg">Algerian Pack &amp; Bag offre une gamme complète de services d'emballage de haute qualité et innovants en Algérie.</p>
      </div>
    </section>
  );
}
