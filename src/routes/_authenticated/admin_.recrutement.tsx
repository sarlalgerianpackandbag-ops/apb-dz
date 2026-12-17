import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Archive, Copy, Download, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { OfferForm } from "@/components/careers/OfferForm";
import { inputCls } from "@/components/FormKit";
import { downloadCsv } from "@/lib/csv";
import { APP_STATUTS, frDate, OFFER_STATUTS, statutLabel, type JobOffer } from "@/lib/careers";
import { deleteJobOffer, duplicateJobOffer, getCvDownloadUrl, listAdminApplications, listAdminOffers, setJobOfferStatus, updateJobApplication } from "@/lib/careers.functions";

type Application = Database["public"]["Tables"]["job_applications"]["Row"];

export const Route = createFileRoute("/_authenticated/admin_/recrutement")({
  head: () => ({ meta: [
    { title: "Recrutement — Administration APB" }, { name: "description", content: "Gestion des offres d'emploi et des candidatures APB." },
    { name: "robots", content: "noindex, nofollow" }, { property: "og:title", content: "Administration du recrutement APB" },
    { property: "og:description", content: "Gestion des offres d'emploi et des candidatures APB." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminCareersPage,
});

function AdminCareersPage() {
  const qc = useQueryClient();
  const nav = useNavigate();
  const [tab, setTab] = useState<"offres" | "candidatures">("offres");
  const [editing, setEditing] = useState<JobOffer | null | "new">(null);
  const [offerFilter, setOfferFilter] = useState("");
  const [openApplication, setOpenApplication] = useState<string | null>(null);
  const isAdmin = useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin");
      return (data?.length ?? 0) > 0;
    },
  });
  const fetchOffers = useServerFn(listAdminOffers);
  const offers = useQuery({ queryKey: ["admin-job-offers"], enabled: isAdmin.data === true, queryFn: () => fetchOffers() });
  const fetchApplications = useServerFn(listAdminApplications);
  const applications = useQuery({
    queryKey: ["admin-job-applications", offerFilter], enabled: isAdmin.data === true && tab === "candidatures",
    queryFn: () => fetchApplications({ data: offerFilter ? { offer_id: offerFilter } : {} }),
  });
  const invalidate = async () => { await qc.invalidateQueries({ queryKey: ["admin-job-offers"] }); };
  const statusFn = useServerFn(setJobOfferStatus);
  const statusMutation = useMutation({ mutationFn: statusFn, onSuccess: invalidate });
  const duplicateFn = useServerFn(duplicateJobOffer);
  const duplicateMutation = useMutation({ mutationFn: duplicateFn, onSuccess: invalidate });
  const deleteFn = useServerFn(deleteJobOffer);
  const deleteMutation = useMutation({ mutationFn: deleteFn, onSuccess: invalidate });
  const updateApplicationFn = useServerFn(updateJobApplication);
  const applicationMutation = useMutation({ mutationFn: updateApplicationFn, onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-job-applications"] }) });
  const cvFn = useServerFn(getCvDownloadUrl);
  const cvMutation = useMutation({
    mutationFn: cvFn,
    onSuccess: ({ url }) => { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noreferrer"; a.click(); },
  });
  const allOffers = offers.data ?? [];
  const rows = applications.data ?? [];
  const offerNames = useMemo(() => new Map(allOffers.map((o) => [o.id, o.titre])), [allOffers]);
  const actionError = [statusMutation.error, duplicateMutation.error, deleteMutation.error, applicationMutation.error, cvMutation.error].find(Boolean);
  async function signOut() { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); nav({ to: "/auth", replace: true }); }
  function exportApplications() {
    const cols = ["Date", "Offre", "Poste", "Prénom", "Nom", "Email", "Téléphone", "Wilaya", "LinkedIn", "Statut", "Lettre", "Notes internes"];
    downloadCsv("candidatures.csv", cols, rows.map((r) => [frDate(r.created_at), r.offer_id ? offerNames.get(r.offer_id) ?? "" : "Candidature spontanée", r.poste, r.prenom, r.nom, r.email, r.telephone, r.wilaya, r.linkedin, statutLabel(APP_STATUTS, r.statut), r.lettre, r.notes_internes]));
  }
  return <section className="container-apb min-h-screen pb-16 pt-28">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="eyebrow">Administration</p><h1 className="mt-2 font-display text-3xl font-semibold">Recrutement</h1></div><div className="flex flex-wrap gap-3"><Link to="/admin" className="btn-outline text-foreground">Demandes de devis</Link><button onClick={signOut} className="btn-outline text-foreground">Se déconnecter</button></div></div>
    {isAdmin.isLoading && <p className="mt-8 text-muted-foreground">Vérification des droits…</p>}
    {isAdmin.data === false && <p className="mt-8 rounded-xl bg-card p-6 text-muted-foreground shadow-soft">Votre compte n'a pas les droits d'administration.</p>}
    {isAdmin.data && <>
      <div className="mt-6 flex flex-wrap gap-2"><button onClick={() => setTab("offres")} className={tab === "offres" ? "btn-primary" : "btn-outline text-foreground"}>Offres</button><button onClick={() => setTab("candidatures")} className={tab === "candidatures" ? "btn-primary" : "btn-outline text-foreground"}>Candidatures</button></div>
      {actionError && <p role="alert" className="mt-5 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{actionError instanceof Error ? actionError.message : "L'action a échoué"}</p>}
      {tab === "offres" && <>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="text-muted-foreground">Créez, publiez et gérez vos offres d'emploi.</p><button className="btn-primary" onClick={() => setEditing("new")}><Plus className="h-4 w-4" />Créer une offre</button></div>
        {editing && <OfferForm {...(editing === "new" ? {} : { offer: editing })} onClose={() => setEditing(null)} />}
        {offers.isLoading && <p className="mt-8 text-muted-foreground">Chargement des offres…</p>}
        {offers.isError && <p role="alert" className="mt-8 text-destructive">Impossible de charger les offres.</p>}
        <div className="mt-6 space-y-4">{allOffers.map((o) => <article key={o.id} className="rounded-xl bg-card p-5 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex flex-wrap items-center gap-3"><h2 className="font-display text-xl font-semibold">{o.titre}</h2><span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{statutLabel(OFFER_STATUTS, o.statut)}</span></div><p className="mt-2 text-sm text-muted-foreground">{o.departement} · {o.lieu} · {o.type_contrat}</p><p className="mt-1 text-xs text-muted-foreground">/recrutement/{o.slug}{o.date_limite ? ` · Limite : ${frDate(o.date_limite)}` : ""}</p></div>{o.statut === "publiee" && <Link to="/recrutement/$slug" params={{ slug: o.slug }} className="text-sm font-medium text-primary hover:underline">Voir la page publique</Link>}</div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="btn-outline min-h-11 text-foreground" onClick={() => setEditing(o)}><Pencil className="h-4 w-4" />Modifier</button>
            <button className="btn-outline min-h-11 text-foreground" disabled={duplicateMutation.isPending} onClick={() => duplicateMutation.mutate({ data: { id: o.id } })}><Copy className="h-4 w-4" />Dupliquer</button>
            {(o.statut === "publiee" || o.statut === "brouillon" || o.statut === "cloturee") && <button className="btn-outline min-h-11 text-foreground" disabled={statusMutation.isPending} onClick={() => statusMutation.mutate({ data: { id: o.id, statut: o.statut === "publiee" ? "brouillon" : "publiee" } })}>{o.statut === "publiee" ? "Dépublier" : "Publier"}</button>}
            {o.statut !== "archivee" && <button className="btn-outline min-h-11 text-foreground" disabled={statusMutation.isPending} onClick={() => statusMutation.mutate({ data: { id: o.id, statut: "archivee" } })}><Archive className="h-4 w-4" />Archiver</button>}
            <button className="btn-outline min-h-11 text-destructive" disabled={deleteMutation.isPending} onClick={() => { if (window.confirm(`Supprimer définitivement l'offre « ${o.titre} » ? Les candidatures associées seront conservées.`)) deleteMutation.mutate({ data: { id: o.id } }); }}><Trash2 className="h-4 w-4" />Supprimer</button>
          </div>
        </article>)}</div>
        {!offers.isLoading && allOffers.length === 0 && <p className="mt-8 text-muted-foreground">Aucune offre créée.</p>}
      </>}
      {tab === "candidatures" && <>
        <div className="mt-6 flex flex-wrap items-end gap-3"><div className="min-w-64"><label htmlFor="admin-offer-filter" className="mb-1.5 block text-sm font-medium">Candidatures par offre</label><select id="admin-offer-filter" value={offerFilter} onChange={(e) => setOfferFilter(e.target.value)} className={inputCls}><option value="">Toutes les candidatures</option>{allOffers.map((o) => <option key={o.id} value={o.id}>{o.titre}</option>)}</select></div><button className="btn-primary" disabled={!rows.length} onClick={exportApplications}><Download className="h-4 w-4" />Exporter en CSV ({rows.length})</button></div>
        {applications.isLoading && <p className="mt-8 text-muted-foreground">Chargement des candidatures…</p>}
        {applications.isError && <p role="alert" className="mt-8 text-destructive">Impossible de charger les candidatures.</p>}
        <div className="mt-6 space-y-3">{rows.map((r) => <article key={r.id} className="rounded-xl bg-card p-5 shadow-soft">
          <button className="flex w-full flex-wrap items-center justify-between gap-3 text-left" onClick={() => setOpenApplication(openApplication === r.id ? null : r.id)} aria-expanded={openApplication === r.id}><div><h2 className="font-semibold">{r.prenom} {r.nom}</h2><p className="mt-1 text-sm text-muted-foreground">{r.poste} · {frDate(r.created_at)}</p></div><span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{statutLabel(APP_STATUTS, r.statut)}</span></button>
          {openApplication === r.id && <div className="mt-4 grid gap-5 border-t border-border pt-5 lg:grid-cols-2"><div className="space-y-2 text-sm"><p><a className="text-primary underline" href={`mailto:${r.email}`}>{r.email}</a></p><p><a className="text-primary underline" href={`tel:${r.telephone}`}>{r.telephone}</a></p><p>Wilaya : {r.wilaya || "Non renseignée"}</p>{r.linkedin && <p><a href={r.linkedin} target="_blank" rel="noreferrer" className="text-primary underline">Profil LinkedIn</a></p>}{r.lettre && <div><h3 className="font-medium">Lettre de motivation</h3><p className="mt-1 whitespace-pre-line text-muted-foreground">{r.lettre}</p></div>}<button className="btn-outline min-h-11 text-foreground" disabled={cvMutation.isPending} onClick={() => cvMutation.mutate({ data: { id: r.id } })}>{cvMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}Télécharger le CV</button></div><div className="space-y-4"><div><label htmlFor={`status-${r.id}`} className="mb-1.5 block text-sm font-medium">Statut</label><select id={`status-${r.id}`} value={r.statut} disabled={applicationMutation.isPending} onChange={(e) => applicationMutation.mutate({ data: { id: r.id, statut: e.target.value } })} className={inputCls}>{APP_STATUTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}</select></div><div><label htmlFor={`notes-${r.id}`} className="mb-1.5 block text-sm font-medium">Notes internes</label><textarea id={`notes-${r.id}`} rows={4} maxLength={5000} defaultValue={r.notes_internes ?? ""} onBlur={(e) => { if (e.target.value !== (r.notes_internes ?? "")) applicationMutation.mutate({ data: { id: r.id, statut: r.statut, notes_internes: e.target.value } }); }} className={inputCls} /></div></div></div>}
        </article>)}</div>
        {!applications.isLoading && rows.length === 0 && <p className="mt-8 rounded-xl bg-card p-6 text-muted-foreground shadow-soft">Aucune candidature pour cette sélection.</p>}
      </>}
    </>}
  </section>;
}
