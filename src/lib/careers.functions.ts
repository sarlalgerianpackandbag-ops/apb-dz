import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { APP_STATUTS, CV_MAX, CV_TYPES, jobApplicationSchema, OFFER_STATUTS, slugify, type JobOffer } from "@/lib/careers";

type AuthContext = { supabase: SupabaseClient<Database>; userId: string };
async function assertAdmin(context: AuthContext) {
  const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (error || !data) throw new Error("Accès réservé aux administrateurs");
}

export const listPublishedOffers = createServerFn({ method: "GET" }).handler(async () => {
  const { readPublishedOffers } = await import("@/lib/careers.server");
  return readPublishedOffers();
});

export const getPublishedOffer = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    const { readPublishedOffer } = await import("@/lib/careers.server");
    const result = await readPublishedOffer(data.slug);
    if (!result) throw notFound();
    return result;
  });

export const submitJobApplication = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Données invalides");
    const keys = ["nom", "prenom", "email", "telephone", "wilaya", "lettre", "linkedin", "poste", "offer_id", "consent", "website"];
    const fields = jobApplicationSchema.parse(Object.fromEntries(keys.map((k) => [k, (d.get(k) as string | null) ?? undefined])));
    const cv = d.get("cv");
    if (!(cv instanceof File) || cv.size === 0) throw new Error("Joignez votre CV");
    if (cv.size > CV_MAX) throw new Error("Le CV ne doit pas dépasser 5 Mo");
    if (!CV_TYPES.includes(cv.type)) throw new Error("Format accepté : PDF, DOC ou DOCX");
    return { ...fields, cv };
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let poste = data.poste || "Candidature spontanée";
    let offerId: string | null = null;
    if (data.offer_id) {
      const { data: o, error } = await supabaseAdmin.from("job_offers").select("id, titre").eq("id", data.offer_id).eq("statut", "publiee").maybeSingle();
      if (error) { console.error(error); throw new Error("Envoi impossible"); }
      if (!o) throw new Error("Cette offre n'est plus disponible");
      offerId = o.id;
      poste = o.titre;
    }
    const ext = data.cv.name.split(".").pop()?.toLowerCase().replace(/[^a-z]/g, "") || "pdf";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const up = await supabaseAdmin.storage.from("candidatures").upload(path, data.cv, { contentType: data.cv.type });
    if (up.error) { console.error(up.error); throw new Error("Envoi du CV impossible"); }
    const { error } = await supabaseAdmin.from("job_applications").insert({
      nom: data.nom, prenom: data.prenom, email: data.email, telephone: data.telephone, wilaya: data.wilaya,
      lettre: data.lettre || null, linkedin: data.linkedin || null, poste, offer_id: offerId, cv_path: path,
    });
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });

export const listAdminOffers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const { data, error } = await context.supabase.from("job_offers").select("*").order("created_at", { ascending: false });
    if (error) { console.error(error); throw new Error("Chargement des offres impossible"); }
    return data as JobOffer[];
  });

const appStatusValues = APP_STATUTS.map((s) => s.v) as [string, ...string[]];
const offerStatusValues = OFFER_STATUTS.map((s) => s.v) as [string, ...string[]];

export const listAdminApplications = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ offer_id: z.string().uuid().optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    let query = context.supabase.from("job_applications").select("*").order("created_at", { ascending: false });
    if (data.offer_id) query = query.eq("offer_id", data.offer_id);
    const { data: rows, error } = await query;
    if (error) { console.error(error); throw new Error("Chargement des candidatures impossible"); }
    return rows;
  });

const offerSchema = z.object({
  id: z.string().uuid().optional(),
  titre: z.string().trim().min(1, "Le titre est obligatoire").max(150),
  slug: z.string().trim().max(120).optional(),
  departement: z.string().trim().min(1).max(80),
  lieu: z.string().trim().min(1).max(100),
  type_contrat: z.string().trim().min(1).max(40),
  extrait: z.string().trim().max(500).default(""),
  description: z.string().trim().max(10000).default(""),
  missions: z.string().trim().max(10000).default(""),
  profil: z.string().trim().max(10000).default(""),
  competences: z.string().trim().max(10000).default(""),
  avantages: z.string().trim().max(10000).default(""),
  date_limite: z.union([z.literal(""), z.string().date()]).optional(),
  statut: z.enum(offerStatusValues).default("brouillon"),
});

export const saveJobOffer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => offerSchema.parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const slug = slugify(data.slug || data.titre);
    if (!slug) throw new Error("Le titre doit permettre de générer une adresse valide");
    const row = {
      titre: data.titre, slug, departement: data.departement, lieu: data.lieu, type_contrat: data.type_contrat,
      extrait: data.extrait, description: data.description, missions: data.missions, profil: data.profil,
      competences: data.competences, avantages: data.avantages, date_limite: data.date_limite || null, statut: data.statut,
    };
    const query = data.id
      ? context.supabase.from("job_offers").update(row).eq("id", data.id).select().single()
      : context.supabase.from("job_offers").insert(row).select().single();
    const { data: saved, error } = await query;
    if (error) {
      console.error(error);
      if (error.code === "23505") throw new Error("Une offre utilise déjà cette adresse. Modifiez le slug.");
      throw new Error("Enregistrement de l'offre impossible");
    }
    return saved as JobOffer;
  });

export const setJobOfferStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), statut: z.enum(offerStatusValues) }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from("job_offers").update({ statut: data.statut }).eq("id", data.id);
    if (error) { console.error(error); throw new Error("Changement de statut impossible"); }
    return { ok: true };
  });

export const duplicateJobOffer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { data: source, error: readError } = await context.supabase.from("job_offers").select("*").eq("id", data.id).single();
    if (readError) throw new Error("Offre introuvable");
    const { id: _id, created_at: _created, updated_at: _updated, published_at: _published, ...fields } = source;
    const { data: copy, error } = await context.supabase.from("job_offers").insert({ ...fields, titre: `${source.titre} (copie)`, slug: `${source.slug}-copie-${Date.now()}`, statut: "brouillon", published_at: null }).select().single();
    if (error) { console.error(error); throw new Error("Duplication impossible"); }
    return copy as JobOffer;
  });

export const deleteJobOffer = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { error } = await context.supabase.from("job_offers").delete().eq("id", data.id);
    if (error) { console.error(error); throw new Error("Suppression impossible"); }
    return { ok: true };
  });

export const updateJobApplication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), statut: z.enum(appStatusValues), notes_internes: z.string().max(5000).optional() }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const patch: { statut: string; notes_internes?: string | null } = { statut: data.statut };
    if (data.notes_internes !== undefined) patch.notes_internes = data.notes_internes || null;
    const { error } = await context.supabase.from("job_applications").update(patch).eq("id", data.id);
    if (error) { console.error(error); throw new Error("Mise à jour impossible"); }
    return { ok: true };
  });

export const getCvDownloadUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ context, data }) => {
    await assertAdmin(context);
    const { data: application, error } = await context.supabase.from("job_applications").select("cv_path, nom, prenom").eq("id", data.id).single();
    if (error || !application) throw new Error("Candidature introuvable");
    const ext = application.cv_path.split(".").pop() || "pdf";
    const filename = `CV-${application.prenom ?? ""}-${application.nom}.${ext}`.replace(/[^a-zA-Z0-9_.-]/g, "-");
    const { data: signed, error: signError } = await context.supabase.storage.from("candidatures").createSignedUrl(application.cv_path, 60, { download: filename });
    if (signError || !signed) { console.error(signError); throw new Error("Téléchargement du CV impossible"); }
    return { url: signed.signedUrl };
  });
