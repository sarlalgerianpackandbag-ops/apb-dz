import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { CV_MAX, CV_TYPES, jobApplicationSchema, type JobOffer } from "@/lib/careers";

async function admin() {
  return (await import("@/integrations/supabase/client.server")).supabaseAdmin;
}

export const listPublishedOffers = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await (await admin()).from("job_offers").select("*").eq("statut", "publiee").order("published_at", { ascending: false });
  if (error) { console.error(error); throw new Error("Chargement des offres impossible"); }
  return data as JobOffer[];
});

export const getPublishedOffer = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    const sb = await admin();
    const { data: offer, error } = await sb.from("job_offers").select("*").eq("slug", data.slug).eq("statut", "publiee").maybeSingle();
    if (error) { console.error(error); throw new Error("Chargement impossible"); }
    if (!offer) throw notFound();
    const { data: others } = await sb.from("job_offers").select("*").eq("statut", "publiee").neq("id", offer.id).order("published_at", { ascending: false }).limit(3);
    return { offer: offer as JobOffer, others: (others ?? []) as JobOffer[] };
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
    const sb = await admin();
    let poste = data.poste || "Candidature spontanée";
    let offerId: string | null = null;
    if (data.offer_id) {
      const { data: o } = await sb.from("job_offers").select("id, titre").eq("id", data.offer_id).eq("statut", "publiee").maybeSingle();
      if (!o) throw new Error("Cette offre n'est plus disponible");
      offerId = o.id; poste = o.titre;
    }
    const ext = data.cv.name.split(".").pop()?.toLowerCase().replace(/[^a-z]/g, "") || "pdf";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const up = await sb.storage.from("candidatures").upload(path, data.cv, { contentType: data.cv.type });
    if (up.error) { console.error(up.error); throw new Error("Envoi du CV impossible"); }
    const { error } = await sb.from("job_applications").insert({
      nom: data.nom, prenom: data.prenom, email: data.email, telephone: data.telephone, wilaya: data.wilaya,
      lettre: data.lettre || null, linkedin: data.linkedin || null, poste, offer_id: offerId, cv_path: path,
    });
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });
