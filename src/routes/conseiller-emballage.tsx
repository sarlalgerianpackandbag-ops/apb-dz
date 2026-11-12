import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { Field, inputCls } from "@/components/FormKit";
import { recommendPackaging, advisorSchema, type AdvisorResult } from "@/lib/advisor.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/conseiller-emballage")({
  head: () => pageHead("/conseiller-emballage", "Conseiller emballage — Trouvez le bon sac | APB", "Décrivez votre besoin d'emballage et recevez une recommandation de produit et de spécifications issue du catalogue Algerian Pack & Bag."),
  component: AdvisorPage,
});

function AdvisorPage() {
  const run = useServerFn(recommendPackaging);
  const [besoin, setBesoin] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<AdvisorResult | null>(null);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const v = advisorSchema.safeParse({ besoin });
    if (!v.success) { setErr(v.error.issues[0]?.message ?? ""); return; }
    setErr(""); setBusy(true); setRes(null);
    try { setRes(await run({ data: { besoin } })); }
    catch { setRes({ ok: false, error: "La recommandation n'a pas pu être générée. Réessayez." }); }
    finally { setBusy(false); }
  };
  return (
    <>
      <PageBanner eyebrow="Conseiller" title="Trouvez l'emballage adapté à votre produit" />
      <section className="container-apb py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-8">
          <form onSubmit={submit} noValidate className="rounded-xl bg-card p-6 shadow-soft md:p-10">
            <Field name="besoin" label="Décrivez votre besoin" required error={err} hint="Ex. : farine de blé, 25 kg par sac, stockage en entrepôt humide, logo en 2 couleurs.">
              <textarea id="besoin" name="besoin" rows={6} value={besoin} onChange={(e) => setBesoin(e.target.value)} aria-invalid={!!err} className={inputCls} />
            </Field>
            <button type="submit" disabled={busy} className="btn-primary mt-5 disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}Obtenir une recommandation
            </button>
            <p className="mt-3 text-xs text-muted-foreground">Recommandation indicative générée automatiquement à partir de notre catalogue. Notre équipe confirme chaque besoin lors du devis.</p>
          </form>

          {res && !res.ok && <p role="alert" className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{res.error}</p>}
          {res && res.ok && (
            <div role="status" className="space-y-6">
              <p className="text-lg">{res.intro}</p>
              {res.recommandations.map((r) => (
                <article key={r.slug} className="rounded-xl bg-card p-6 shadow-soft">
                  <h2 className="font-display text-2xl font-semibold">{r.name}</h2>
                  <p className="mt-2 text-muted-foreground">{r.raison}</p>
                  {r.specs.length > 0 && (
                    <dl className="mt-4 divide-y rounded-xl border">
                      {r.specs.map((s) => <div key={s.label} className="flex justify-between gap-4 px-4 py-2 text-sm"><dt className="text-muted-foreground">{s.label}</dt><dd className="font-medium text-right">{s.valeur}</dd></div>)}
                      {r.dimension && <div className="flex justify-between gap-4 px-4 py-2 text-sm"><dt className="text-muted-foreground">Dimensions conseillées</dt><dd className="font-medium">{r.dimension}</dd></div>}
                    </dl>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link to="/produits/$slug" params={{ slug: r.slug }} className="btn-outline">Voir la fiche</Link>
                    <Link to="/demande-de-devis" className="btn-primary">Demander un devis</Link>
                  </div>
                </article>
              ))}
              {res.questions.length > 0 && (
                <div className="rounded-xl bg-accent p-6 text-accent-foreground">
                  <h2 className="font-display text-lg font-semibold">À préciser pour votre devis</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5">{res.questions.map((q) => <li key={q}>{q}</li>)}</ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
