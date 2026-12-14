import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import v1 from "@/assets/val-integrite.jpg.asset.json";
import v2 from "@/assets/val-excellence.jpg.asset.json";
import v3 from "@/assets/val-responsabilite.jpg.asset.json";
import v4 from "@/assets/val-collaboration.jpg.asset.json";
import v5 from "@/assets/val-respect.jpg.asset.json";
import { Counter, Reveal, useInView } from "@/components/Reveal";
import { stats } from "@/lib/site";

export function Gauge({ value, label, size = 120 }: { value: number; label: string; size?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const r = 52, c = 2 * Math.PI * r;
  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="8" className="stroke-border" />
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-[1600ms] ease-out"
            strokeDasharray={c} strokeDashoffset={inView ? c * (1 - Math.min(value, 100) / 100) : c} />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-2xl font-bold">{value} %</span>
      </div>
      <p className="mt-3 max-w-[10rem] text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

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

export const values = [
  { img: v1.url, title: "L'intégrité", text: "Nous agissons avec intégrité et respectons les normes éthiques afin de gagner et de conserver la confiance et le respect des clients, des actionnaires, des fournisseurs, des collègues, des partenaires et des communautés." },
  { img: v2.url, title: "Excellence", text: "Nous nous engageons à offrir des performances exceptionnelles dans tout ce que nous faisons. De plus, nous devons être sensés, professionnels, persévérants et travailler en équipe." },
  { img: v3.url, title: "Responsabilité", text: "Nous nous efforçons de cultiver une culture axée sur la responsabilité et la transparence. Cela implique de prendre des décisions et de les exécuter. Nous assumons la responsabilité de nos décisions et tenons nos engagements à tous les niveaux de l'entreprise." },
  { img: v4.url, title: "Collaboration", text: "Notre force réside dans une collaboration étroite et efficace entre tous les membres de l'entreprise, ce qui permet de créer une synergie et une valeur ajoutée durable. Nous formons une équipe forte et solidaire et c'est grâce à elle que nous pouvons surmonter les défis qui se présentent à nous à l'avenir." },
  { img: v5.url, title: "Respect", text: "Tous ceux qui travaillent pour Algerian Pack and Bag contribuent à son succès et doivent être traités avec dignité. Nous devons gérer leurs droits, leurs sécurités et leurs développements personnels avec rigueur et priorité." },
];

/** Nombre de cadres visibles : 3 en grand, 2 en tablette, 1 en mobile. */
function usePerView() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setN(lg.matches ? 3 : sm.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return n;
}

export function ValuesSection({ id }: { id?: string }) {
  const perView = usePerView();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const max = Math.max(0, values.length - perView);
  const go = (d: number) => setI((x) => (x + d < 0 ? max : x + d > max ? 0 : x + d));

  useEffect(() => {
    setI((x) => Math.min(x, max));
  }, [max]);

  useEffect(() => {
    if (paused || max === 0) return;
    const t = setInterval(() => setI((x) => (x >= max ? 0 : x + 1)), 5000);
    return () => clearInterval(t);
  }, [paused, max]);

  return (
    <section id={id} className="scroll-mt-24 bg-secondary py-20 md:py-28">
      <div className="container-apb">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Engagements" title="Nos valeurs" />
          <div className="flex gap-3">
            <button onClick={() => go(-1)} aria-label="Valeur précédente" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Valeur suivante" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <Reveal className="mt-12" >
          <div
            role="region"
            aria-roledescription="carrousel"
            aria-label="Nos valeurs"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="-mx-3 flex overflow-hidden">
              <div
                className="flex w-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${i * (100 / perView)}%)` }}
              >
                {values.map((v, k) => (
                  <div
                    key={v.title}
                    className="shrink-0 px-3"
                    style={{ width: `${100 / perView}%` }}
                    aria-hidden={k < i || k >= i + perView}
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-soft">
                      <img src={v.img} alt={v.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="text-lg font-semibold">{v.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: max + 1 }, (_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Afficher les valeurs à partir de ${values[k]?.title ?? ""}`}
                  aria-current={k === i}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-4 bg-border hover:bg-muted-foreground"}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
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
