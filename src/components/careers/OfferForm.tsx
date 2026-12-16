import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, X } from "lucide-react";
import { inputCls } from "@/components/FormKit";
import { RichTextEditor } from "@/components/careers/RichTextEditor";
import { saveJobOffer } from "@/lib/careers.functions";
import { CONTRATS, DEPARTEMENTS, LIEUX, OFFER_STATUTS, slugify, type JobOffer } from "@/lib/careers";

type FormState = {
  id?: string; titre: string; slug: string; departement: string; lieu: string; type_contrat: string;
  extrait: string; description: string; missions: string; profil: string; competences: string; avantages: string;
  date_limite: string; statut: string;
};

export function OfferForm({ offer, onClose }: { offer?: JobOffer; onClose: () => void }) {
  const qc = useQueryClient();
  const save = useServerFn(saveJobOffer);
  const [slugTouched, setSlugTouched] = useState(Boolean(offer));
  const [form, setForm] = useState<FormState>(() => offer ? {
    id: offer.id, titre: offer.titre, slug: offer.slug, departement: offer.departement, lieu: offer.lieu,
    type_contrat: offer.type_contrat, extrait: offer.extrait, description: offer.description, missions: offer.missions,
    profil: offer.profil, competences: offer.competences, avantages: offer.avantages,
    date_limite: offer.date_limite ?? "", statut: offer.statut,
  } : { titre: "", slug: "", departement: "Production", lieu: "Tipaza (usine)", type_contrat: "CDI", extrait: "", description: "", missions: "", profil: "", competences: "", avantages: "", date_limite: "", statut: "brouillon" });
  const set = (key: keyof FormState, value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: async () => { await qc.invalidateQueries({ queryKey: ["admin-job-offers"] }); onClose(); },
  });
  const error = mutation.error instanceof Error ? mutation.error.message : mutation.isError ? "Enregistrement impossible" : "";
  return <section className="mt-6 rounded-xl bg-card p-6 shadow-soft" aria-labelledby="offer-form-title">
    <div className="flex items-center justify-between gap-4"><h2 id="offer-form-title" className="font-display text-2xl font-semibold">{offer ? "Modifier l'offre" : "Créer une offre"}</h2><button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-lg border border-border" aria-label="Fermer le formulaire"><X className="h-5 w-5" /></button></div>
    <form className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); mutation.mutate({ data: { ...form, date_limite: form.date_limite || undefined } }); }}>
      <div><label htmlFor="offer-titre" className="mb-1.5 block text-sm font-medium">Intitulé du poste *</label><input id="offer-titre" required maxLength={150} value={form.titre} onChange={(e) => { set("titre", e.target.value); if (!slugTouched) set("slug", slugify(e.target.value)); }} className={inputCls} /></div>
      <div><label htmlFor="offer-slug" className="mb-1.5 block text-sm font-medium">Slug (adresse de l'offre) *</label><input id="offer-slug" required value={form.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} className={inputCls} /></div>
      <div><label htmlFor="offer-departement" className="mb-1.5 block text-sm font-medium">Département *</label><select id="offer-departement" value={form.departement} onChange={(e) => set("departement", e.target.value)} className={inputCls}>{DEPARTEMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
      <div><label htmlFor="offer-lieu" className="mb-1.5 block text-sm font-medium">Lieu *</label><select id="offer-lieu" value={form.lieu} onChange={(e) => set("lieu", e.target.value)} className={inputCls}>{LIEUX.map((l) => <option key={l}>{l}</option>)}</select></div>
      <div><label htmlFor="offer-contrat" className="mb-1.5 block text-sm font-medium">Type de contrat *</label><select id="offer-contrat" value={form.type_contrat} onChange={(e) => set("type_contrat", e.target.value)} className={inputCls}>{CONTRATS.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="offer-statut" className="mb-1.5 block text-sm font-medium">Statut *</label><select id="offer-statut" value={form.statut} onChange={(e) => set("statut", e.target.value)} className={inputCls}>{OFFER_STATUTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}</select></div>
      <div><label htmlFor="offer-date" className="mb-1.5 block text-sm font-medium">Date limite</label><input id="offer-date" type="date" value={form.date_limite} onChange={(e) => set("date_limite", e.target.value)} className={inputCls} /></div>
      <div className="md:col-span-2"><label htmlFor="offer-extrait" className="mb-1.5 block text-sm font-medium">Extrait (2 lignes sur la carte)</label><textarea id="offer-extrait" rows={3} maxLength={500} value={form.extrait} onChange={(e) => set("extrait", e.target.value)} className={inputCls} /></div>
      <div className="md:col-span-2"><RichTextEditor id="offer-description" label="Description du poste" value={form.description} onChange={(v) => set("description", v)} /></div>
      <div className="md:col-span-2"><RichTextEditor id="offer-missions" label="Missions" value={form.missions} onChange={(v) => set("missions", v)} rows={7} /></div>
      <div className="md:col-span-2"><RichTextEditor id="offer-profil" label="Profil recherché" value={form.profil} onChange={(v) => set("profil", v)} /></div>
      <div className="md:col-span-2"><RichTextEditor id="offer-competences" label="Compétences" value={form.competences} onChange={(v) => set("competences", v)} /></div>
      <div className="md:col-span-2"><RichTextEditor id="offer-avantages" label="Avantages" value={form.avantages} onChange={(v) => set("avantages", v)} /></div>
      <div className="md:col-span-2">{error && <p role="alert" className="mb-4 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}<button disabled={mutation.isPending} className="btn-primary disabled:opacity-60">{mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}{offer ? "Enregistrer les modifications" : "Créer l'offre"}</button></div>
    </form>
  </section>;
}
