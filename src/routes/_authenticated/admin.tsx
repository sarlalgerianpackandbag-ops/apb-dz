import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { inputCls } from "@/components/FormKit";
import type { Database } from "@/integrations/supabase/types";
import { downloadCsv } from "@/lib/csv";

type Quote = Database["public"]["Tables"]["quote_requests"]["Row"];

const STATUTS = [
  { v: "nouveau", l: "Nouveau" },
  { v: "en_cours", l: "En cours" },
  { v: "traite", l: "Traité" },
  { v: "archive", l: "Archivé" },
] as const;
const label = (v: string) => STATUTS.find((s) => s.v === v)?.l ?? v;


function History({ quoteId }: { quoteId: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ["quote-events", quoteId],
    queryFn: async () => {
      const { data, error } = await supabase.from("quote_events").select("*").eq("quote_id", quoteId).order("created_at", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  return (
    <div className="md:col-span-2">
      <h2 className="mb-2 text-sm font-semibold text-foreground">Historique</h2>
      {isLoading ? <p className="text-sm text-muted-foreground">Chargement…</p> : !data?.length ? (
        <p className="text-sm text-muted-foreground">Aucune modification pour l'instant.</p>
      ) : (
        <ol className="space-y-2 border-l border-border pl-4 text-sm">
          {data.map((e) => (
            <li key={e.id}>
              <p className="text-xs text-muted-foreground">
                {new Date(e.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })} · {e.actor_email ?? "Inconnu"}
              </p>
              {e.kind === "statut" ? (
                <p className="text-foreground">Statut : {label(e.old_value ?? "")} → <strong>{label(e.new_value ?? "")}</strong></p>
              ) : (
                <p className="whitespace-pre-line text-foreground">Note : {e.new_value || <em className="text-muted-foreground">supprimée</em>}</p>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

const PAGE_SIZE = 50;
const BATCH = 1000;

function Journal({ quotes }: { quotes: Quote[] }) {
  const [quoteId, setQuoteId] = useState("");
  const [admin, setAdmin] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(0);
  const [exporting, setExporting] = useState(false);
  const f = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(0); };

  const applyFilters = (qb: any) => {
    if (quoteId) qb = qb.eq("quote_id", quoteId);
    if (admin) qb = qb.eq("actor_email", admin);
    if (kind) qb = qb.eq("kind", kind);
    if (from) qb = qb.gte("created_at", new Date(from + "T00:00:00").toISOString());
    if (to) qb = qb.lte("created_at", new Date(to + "T23:59:59").toISOString());
    return qb;
  };

  const events = useQuery({
    queryKey: ["quote-events-page", quoteId, admin, kind, from, to, page],
    placeholderData: (prev) => prev,
    queryFn: async () => {
      const { data, error, count } = await applyFilters(
        supabase.from("quote_events").select("*", { count: "exact" }),
      ).order("created_at", { ascending: false }).range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: data as Database["public"]["Tables"]["quote_events"]["Row"][], count: (count ?? 0) as number };
    },
  });

  const adminsQ = useQuery({
    queryKey: ["quote-events-admins"],
    queryFn: async () => {
      const set = new Set<string>();
      for (let i = 0; ; i += BATCH) {
        const { data, error } = await supabase.from("quote_events").select("actor_email").order("created_at", { ascending: false }).range(i, i + BATCH - 1);
        if (error) throw error;
        data.forEach((d) => d.actor_email && set.add(d.actor_email));
        if (data.length < BATCH) break;
      }
      return [...set].sort();
    },
  });

  const byId = useMemo(() => new Map(quotes.map((x) => [x.id, x])), [quotes]);
  const rows = events.data?.rows ?? [];
  const total = events.data?.count ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  async function exportCsv() {
    setExporting(true);
    try {
      const all: typeof rows = [];
      for (let i = 0; ; i += BATCH) {
        const { data, error } = await applyFilters(supabase.from("quote_events").select("*"))
          .order("created_at", { ascending: false }).order("id").range(i, i + BATCH - 1);
        if (error) throw error;
        all.push(...data);
        if (data.length < BATCH) break;
      }
      downloadCsv("journal-des-demandes.csv",
        ["Date", "Heure", "Administrateur", "Demande", "Type", "Ancien statut", "Nouveau statut", "Note"],
        all.map((e) => {
          const d = new Date(e.created_at);
          const r = byId.get(e.quote_id);
          return [
            d.toLocaleDateString("fr-FR"),
            d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
            e.actor_email ?? "Inconnu",
            r ? `${r.societe} — ${r.nom}` : "Demande supprimée",
            e.kind === "statut" ? "Statut" : "Note",
            e.kind === "statut" ? label(e.old_value ?? "") : "",
            e.kind === "statut" ? label(e.new_value ?? "") : "",
            e.kind === "note" ? (e.new_value || "supprimée") : "",
          ];
        }));
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-end gap-3">
        <select className={`${inputCls} max-w-[240px]`} value={quoteId} onChange={(e) => f(setQuoteId)(e.target.value)} aria-label="Demande">
          <option value="">Toutes les demandes</option>
          {quotes.map((x) => <option key={x.id} value={x.id}>{x.societe} — {x.nom}</option>)}
        </select>
        <select className={`${inputCls} max-w-[220px]`} value={admin} onChange={(e) => f(setAdmin)(e.target.value)} aria-label="Administrateur">
          <option value="">Tous les administrateurs</option>
          {(adminsQ.data ?? []).map((a) => <option key={a}>{a}</option>)}
        </select>
        <select className={`${inputCls} max-w-[160px]`} value={kind} onChange={(e) => f(setKind)(e.target.value)} aria-label="Type">
          <option value="">Statuts et notes</option>
          <option value="statut">Statuts</option>
          <option value="note">Notes</option>
        </select>
        <label className="text-xs text-muted-foreground">Du<input type="date" className={inputCls} value={from} onChange={(e) => f(setFrom)(e.target.value)} /></label>
        <label className="text-xs text-muted-foreground">Au<input type="date" className={inputCls} value={to} onChange={(e) => f(setTo)(e.target.value)} /></label>
        <button onClick={exportCsv} disabled={total === 0 || exporting} className="btn-outline text-foreground disabled:opacity-50">
          {exporting ? "Export en cours…" : `Exporter le journal en CSV (${total})`}
        </button>
      </div>
      {events.isLoading ? <p className="mt-6 text-muted-foreground">Chargement…</p> : rows.length === 0 ? (
        <p className="mt-6 text-muted-foreground">Aucune entrée.</p>
      ) : (
        <>
          <ul className="mt-6 space-y-2">
            {rows.map((e) => {
              const r = byId.get(e.quote_id);
              return (
                <li key={e.id} className="rounded-xl bg-card p-4 text-sm shadow-soft">
                  <p className="text-xs text-muted-foreground">
                    {new Date(e.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })} · {e.actor_email ?? "Inconnu"} · {r ? `${r.societe} — ${r.nom}` : "Demande supprimée"}
                  </p>
                  {e.kind === "statut" ? (
                    <p className="text-foreground">Statut : {label(e.old_value ?? "")} → <strong>{label(e.new_value ?? "")}</strong></p>
                  ) : (
                    <p className="whitespace-pre-line text-foreground">Note : {e.new_value || <em className="text-muted-foreground">supprimée</em>}</p>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>{page * PAGE_SIZE + 1}–{page * PAGE_SIZE + rows.length} sur {total}</span>
            <div className="flex items-center gap-2">
              <button className="btn-outline text-foreground disabled:opacity-50" disabled={page === 0} onClick={() => setPage(page - 1)}>Précédent</button>
              <span>Page {page + 1} / {pages}</span>
              <button className="btn-outline text-foreground disabled:opacity-50" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Suivant</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Demandes de devis — Administration APB" },
      { name: "description", content: "Suivi des demandes de devis reçues." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Administration APB" },
      { property: "og:description", content: "Suivi des demandes de devis reçues." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const qc = useQueryClient();
  const nav = useNavigate();
  const isAdmin = useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user!.id).eq("role", "admin");
      return (data?.length ?? 0) > 0;
    },
  });
  const quotes = useQuery({
    queryKey: ["quotes"],
    enabled: isAdmin.data === true,
    queryFn: async () => {
      const { data, error } = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Quote[];
    },
  });
  const [q, setQ] = useState("");
  const [statut, setStatut] = useState("");
  const [produit, setProduit] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [tab, setTab] = useState<"demandes" | "journal">("demandes");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (quotes.data ?? []).filter((r) =>
      (!statut || r.statut === statut) && (!produit || r.type_produit === produit) &&
      (!s || [r.societe, r.nom, r.email, r.telephone].some((x) => x.toLowerCase().includes(s))));
  }, [quotes.data, q, statut, produit]);

  async function update(id: string, patch: Partial<Pick<Quote, "statut" | "notes_internes">>) {
    await supabase.from("quote_requests").update(patch).eq("id", id);
    qc.invalidateQueries({ queryKey: ["quotes"] });
    qc.invalidateQueries({ queryKey: ["quote-events", id] });
  }

  async function signOut() {
    await qc.cancelQueries(); qc.clear();
    await supabase.auth.signOut();
    nav({ to: "/auth", replace: true });
  }

  function exportCsv() {
    const cols = ["created_at", "statut", "societe", "nom", "email", "telephone", "type_produit", "capacite", "quantite", "couleurs", "message", "notes_internes"] as const;
    downloadCsv("demandes-de-devis.csv", [...cols], rows.map((r) => cols.map((c) => r[c])));
  }

  const all = quotes.data ?? [];
  return (
    <section className="container-apb min-h-screen pt-28 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-semibold text-foreground">Demandes de devis</h1>
        <button onClick={signOut} className="btn-outline text-foreground">Se déconnecter</button>
      </div>

      {isAdmin.data === false && (
        <p className="mt-8 rounded-xl bg-card p-6 text-muted-foreground shadow-soft">Votre compte n'a pas les droits d'administration.</p>
      )}

      {isAdmin.data && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[{ l: "Total", n: all.length }, ...STATUTS.slice(0, 3).map((s) => ({ l: s.l, n: all.filter((r) => r.statut === s.v).length }))].map((k) => (
              <div key={k.l} className="rounded-xl bg-card p-4 shadow-soft">
                <p className="text-sm text-muted-foreground">{k.l}</p>
                <p className="font-display text-2xl font-semibold text-foreground">{k.n}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2">
            {([["demandes", "Demandes"], ["journal", "Journal"]] as const).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={tab === k ? "btn-primary" : "btn-outline text-foreground"}>{l}</button>
            ))}
          </div>

          {tab === "journal" && <Journal quotes={all} />}

          <div className={`mt-6 flex flex-wrap gap-3 ${tab === "journal" ? "hidden" : ""}`}>
            <input className={`${inputCls} max-w-xs`} placeholder="Rechercher (société, nom, email, tél.)" value={q} onChange={(e) => setQ(e.target.value)} />
            <select className={`${inputCls} max-w-[180px]`} value={statut} onChange={(e) => setStatut(e.target.value)}>
              <option value="">Tous les statuts</option>
              {STATUTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
            <select className={`${inputCls} max-w-[180px]`} value={produit} onChange={(e) => setProduit(e.target.value)}>
              <option value="">Tous les produits</option>
              {["PP", "PP laminé", "BOPP", "Toile tissée"].map((p) => <option key={p}>{p}</option>)}
            </select>
            <button onClick={exportCsv} className="btn-outline text-foreground">Exporter CSV</button>
          </div>

          {tab === "demandes" && quotes.isLoading && <p className="mt-8 text-muted-foreground">Chargement…</p>}
          {tab === "demandes" && !quotes.isLoading && rows.length === 0 && <p className="mt-8 text-muted-foreground">Aucune demande.</p>}

          <ul className={`mt-6 space-y-3 ${tab === "journal" ? "hidden" : ""}`}>
            {rows.map((r) => {
              const wa = r.telephone.replace(/[^0-9]/g, "").replace(/^0/, "213");
              return (
                <li key={r.id} className="rounded-xl bg-card p-5 shadow-soft">
                  <button className="flex w-full flex-wrap items-center justify-between gap-2 text-left" onClick={() => setOpenId(openId === r.id ? null : r.id)}>
                    <div>
                      <p className="font-semibold text-foreground">{r.societe} — {r.nom}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString("fr-FR")} · {r.type_produit} · {r.capacite} · {r.quantite}
                      </p>
                    </div>
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{label(r.statut)}</span>
                  </button>
                  {openId === r.id && (
                    <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-2">
                      <div className="space-y-1 text-sm">
                        <p><a className="text-primary underline" href={`mailto:${r.email}`}>{r.email}</a></p>
                        <p><a className="text-primary underline" href={`tel:${r.telephone}`}>{r.telephone}</a> · <a className="text-primary underline" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">WhatsApp</a></p>
                        {r.couleurs && <p>Couleurs d'impression : {r.couleurs}</p>}
                        {r.message && <p className="whitespace-pre-line text-muted-foreground">{r.message}</p>}
                      </div>
                      <div className="space-y-3">
                        <select className={inputCls} value={r.statut} onChange={(e) => update(r.id, { statut: e.target.value })}>
                          {STATUTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
                        </select>
                        <textarea className={inputCls} rows={3} placeholder="Notes internes" defaultValue={r.notes_internes ?? ""}
                          onBlur={(e) => e.target.value !== (r.notes_internes ?? "") && update(r.id, { notes_internes: e.target.value || null })} />
                      </div>
                      <History quoteId={r.id} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
