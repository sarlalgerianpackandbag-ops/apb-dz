import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Award, BadgeCheck, Check, ChevronLeft, ChevronRight, Handshake, Layers, Plus, Quote, Truck, X, Zap } from "lucide-react";
import hero from "@/assets/hero-factory.webp";
import { Reveal, useInView } from "@/components/Reveal";
import { SectionHead, StatsSection, ValuesSection } from "@/components/CompanySections";
import { Breadcrumbs } from "@/components/PageBanner";
import { pageHead } from "@/lib/seo";

const title = "À propos — Algerian Pack & Bag";
const desc = "Algerian Pack and Bag : spécialiste de l'emballage en Algérie. Qualité, innovation et service client au cœur de notre savoir-faire.";

export const Route = createFileRoute("/a-propos")({
  head: () => pageHead("/a-propos", title, desc),
  component: About,
});

function Gauge({ value, label, size = 120 }: { value: number; label: string; size?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const r = 52, c = 2 * Math.PI * r;
  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="8" className="stroke-border" />
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-[1600ms] ease-out"
            strokeDasharray={c} strokeDashoffset={inView ? c * (1 - value / 100) : c} />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-2xl font-bold">{value} %</span>
      </div>
      <p className="mt-3 max-w-[10rem] text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

const reasons = [
  { Icon: BadgeCheck, title: "Qualité et longévité du produit", text: "Une qualité irréprochable de nos produits" },
  { Icon: Award, title: "Expérience et savoir-faire", text: "Une expérience de plus de quinze ans dans le secteur de l'emballage" },
  { Icon: Truck, title: "Prix compétitifs et livraison rapide", text: "Nous offrons des tarifs compétitifs qui sont le meilleur rapport qualité/prix et une livraison sur site rapide et fiable." },
  { Icon: Layers, title: "Large gamme de produits et services", text: "Une gamme variée de produits et services, y compris des conceptions personnalisées" },
  { Icon: Zap, title: "Proximité et réactivité", text: "Une équipe de professionnels à l'écoute des attentes et besoins du client." },
  { Icon: Handshake, title: "Professionnalisme et bonne réputation", text: "Un professionnalisme reconnu et une réputation bâtie sur la confiance de nos partenaires." },
];

const faqs = [
  ["Quels types de sacs tissés en polypropylène proposez-vous ?", "Nous proposons une variété de sacs tissés en polypropylène, y compris des sacs laminés et non laminés, des sacs avec impression sur une ou deux faces, et des sacs de différentes capacités allant de 5 kg à 100 kg."],
  ["Où êtes-vous situés ?", "Nous sommes situés à Cité 1010 Logts, Bt 01, local N°07, Haï El Badr, Bachdjerah – Alger. Vous pouvez également nous contacter via notre site web pour plus d'informations."],
  ["Que fabrique Algerian Pack and Bag ?", "Algerian Pack and Bag est spécialisée dans la fabrication d'emballages en Algérie, y compris les sacs tissés en polypropylène (PP) et les sacs en polyéthylène (PE)."],
  ["Vos produits sont-ils aux normes internationales ?", "Effectivement, nos produits répondent aux normes nationales et internationales en matière d'emballage."],
  ["De quoi est fait l'emballage que vous produisez ?", "Nous produisons essentiellement des sacs à base de polypropylène, de contenance variant entre 5 et 100 kg, pour tout type d'usage, agroalimentaire ou chimique."],
  ["Faites-vous la livraison ?", "Nous distribuons nos sacs tissés sur site à travers tout le territoire national."],
  ["Quelle est votre capacité de production ?", "Nous pouvons fabriquer jusqu'à 12 millions de sacs tissés par an."],
];

const quotes = [
  "Je travaille avec la SARL APB depuis 2018 et elle m'offre des sacs de qualité exceptionnelle sans oublier la qualité de service, et tout cela avec de très bons prix.",
  "Je suis très satisfait de la qualité des produits et des services de cette entreprise et je n'hésiterais pas à la recommander à ceux qui utilisent les sacs tissés.",
  "Les produits tissés en polypropylène que la SARL APB m'offre sont robustes et durables. Dans le même temps, ils sont extrêmement légers et bénéficient d'une capacité d'impression durable et précise. La diversité des motifs et leur qualité esthétique font de mes produits des objets de qualité supérieure qui attirent l'attention des consommateurs.",
];

/** Équipe : laisser vide tant qu'aucun profil réel n'est fourni (la section reste masquée). */
const team: { name: string; role: string; photo: string }[] = [];

function ReasonModal({ item, onClose }: { item: (typeof reasons)[number] | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (item) ref.current?.showModal(); else ref.current?.close(); }, [item]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,32rem)] rounded-xl bg-card p-0 text-card-foreground shadow-soft backdrop:bg-ink/70">
      {item && (
        <div className="p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground"><item.Icon className="h-6 w-6" /></span>
            <button onClick={onClose} aria-label="Fermer" className="rounded-full p-2 hover:bg-muted"><X className="h-5 w-5" /></button>
          </div>
          <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
          <Link to="/reservation-rendez-vous" className="btn-primary mt-8">Prenez rendez-vous</Link>
        </div>
      )}
    </dialog>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + quotes.length) % quotes.length);
  useEffect(() => { const t = setInterval(() => go(1), 8000); return () => clearInterval(t); }, [i]);
  return (
    <section id="temoignages" className="scroll-mt-24 bg-ink py-20 text-ink-foreground md:py-28">
      <div className="container-apb">
        <SectionHead eyebrow="Témoignages" title="Nous générons des résultats avec nos partenaires" light />
        <div className="mt-12 overflow-hidden" aria-roledescription="carrousel">
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
            {quotes.map((q, k) => (
              <figure key={k} className="w-full shrink-0 pr-1" aria-hidden={k !== i}>
                <Quote className="h-10 w-10 text-primary" />
                <blockquote className="mt-6 max-w-4xl font-display text-xl font-semibold leading-snug md:text-3xl">« {q} »</blockquote>
                <figcaption className="mt-6 text-sm text-ink-muted">— Client partenaire</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-10 flex items-center gap-4">
          <button onClick={() => go(-1)} aria-label="Témoignage précédent" className="grid h-11 w-11 place-items-center rounded-full border border-ink-line hover:border-primary hover:bg-primary"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => go(1)} aria-label="Témoignage suivant" className="grid h-11 w-11 place-items-center rounded-full border border-ink-line hover:border-primary hover:bg-primary"><ChevronRight className="h-5 w-5" /></button>
          <div className="ml-2 flex gap-2">
            {quotes.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Témoignage ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-4 bg-ink-line"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const [open, setOpen] = useState<(typeof reasons)[number] | null>(null);
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-ink-foreground">
        <img src={hero} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-apb relative">
          <Breadcrumbs items={[{ label: "À propos" }]} />
          <p className="eyebrow">À propos</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">Algerian Pack &amp; Bag</h1>
        </div>
      </section>

      {/* QUI */}
      <section id="qui" className="container-apb scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="eyebrow">Qui sommes-nous</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Un savoir-faire au service de l'excellence</h2>
            <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
              <p>Algerian Pack and Bag, entreprise algérienne basée à Alger, spécialisée dans la fabrication d'emballages et de sacs, notamment les sacs tissés en polypropylène (PP). Notre unité de production se situe dans la wilaya de Tipaza. Nous faisons partie des principaux fabricants d'emballages et de sacs tissés PP dans le pays.</p>
              <p>Depuis notre création en 2016, nous avons produit une large gamme de produits, dont des sacs tissés en PP pour diverses applications : agroalimentaires et industrielles. Nous proposons également des sacs sur mesure, ainsi que des solutions innovantes et personnalisées pour répondre aux besoins spécifiques de nos clients.</p>
              <ul className="space-y-2 text-foreground">
                {["Production d'emballage", "Assistance technique pour nos clients en matière d'emballage", "Conseil et consulting dans le domaine de l'emballage"].map((t) => (
                  <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{t}</li>
                ))}
              </ul>
              <p>Nous sommes fiers de travailler dans le respect des normes de qualité nationales et internationales. Notre jeune équipe est composée d'experts qualifiés, qui mettent leur expérience et leur engagement au service de la qualité de nos produits et services.</p>
              <p>Nous aimerions partager notre expertise en matière de fabrication d'emballage avec vous et sommes toujours à la recherche de nouvelles collaborations et perspectives. Si vous cherchez des produits performants et personnalisés, n'hésitez pas à nous contacter.</p>
            </div>
            <Link to="/reservation-rendez-vous" className="btn-primary mt-8">Prenez rendez-vous dès aujourd'hui</Link>
          </Reveal>
          <Reveal delay={150} className="grid content-start gap-8 rounded-xl bg-card p-8 shadow-soft sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <Gauge value={99} label="Index de durabilité" />
            <Gauge value={96} label="Index de qualité" />
            <Gauge value={85} label="Indice de qualité des produits" />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-xl bg-ink p-8 text-ink-foreground md:p-10">
            <h3 className="text-2xl font-semibold">Accompagnement de plus près pour atteindre vos objectifs</h3>
            <p className="mt-4 text-ink-muted">La proximité est plus que primordiale pour Algerian Pack &amp; Bag</p>
            <ul className="mt-6 space-y-4">
              {["Une meilleure connaissance de l'environnement et de l'évolution de nos partenaires.", "Une anticipation des besoins de nos partenaires en matière de produits d'emballage.", "L'atteinte des objectifs communs, clés de réussite et de pérennité."].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="rounded-xl bg-card p-8 shadow-soft md:p-10">
            <h3 className="text-2xl font-semibold">Nous aspirons à la diversité et la fiabilité de nos produits</h3>
            <p className="mt-4 text-muted-foreground">La satisfaction de nos partenaires est au cœur de nos préoccupations absolues.</p>
            <div className="mt-8 flex flex-wrap justify-around gap-8">
              <Gauge value={99} label="Résistant & Solide" />
              <Gauge value={99} label="Durable & Fiable" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="scroll-mt-24 bg-secondary py-20 md:py-28">
        <div className="container-apb">
          <SectionHead eyebrow="Nos atouts" title="Pourquoi nous choisir ?" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 100} className="flex flex-col rounded-xl bg-card p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-primary"><r.Icon className="h-6 w-6" /></span>
                <h3 className="mt-6 flex-1 text-lg font-semibold">{r.title}</h3>
                <button onClick={() => setOpen(r)} className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-primary">Explorez plus <Plus className="h-4 w-4" /></button>
              </Reveal>
            ))}
          </div>
        </div>
        <ReasonModal item={open} onClose={() => setOpen(null)} />
      </section>

      <ValuesSection id="valeurs" />
      <StatsSection id="realisation" />

      {team.length > 0 && (
        <section id="team" className="container-apb scroll-mt-24 py-20 md:py-28">
          <SectionHead eyebrow="Équipe" title="Notre équipe" />
        </section>
      )}

      {/* FAQ */}
      <section id="faq" className="container-apb scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Des questions ? Notre équipe est là pour vous aider.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Nous offrons des ressources considérables pour vous aider à répondre à toutes les questions concernant l'emballage.</p>
            <Link to="/reservation-rendez-vous" className="btn-primary mt-8">Prenez rendez-vous</Link>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-xl font-semibold">Questions fréquemment posées</h3>
            <div className="mt-6 divide-y rounded-xl bg-card shadow-soft">
              {faqs.map(([q, a]) => (
                <details key={q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
