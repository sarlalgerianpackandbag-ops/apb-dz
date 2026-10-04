import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const str = (max: number) => z.string().trim().max(max);
const req = (max: number, msg = "Champ obligatoire") => z.string().trim().min(1, msg).max(max);
const email = z.string().trim().email("Adresse email invalide").max(255);
const phone = z.string().trim().regex(/^[+0-9 ()./-]{8,20}$/, "Numéro de téléphone invalide");
const hp = { website: z.string().max(0).optional() }; // champ piège anti-robots

export const contactSchema = z.object({ nom: req(100), societe: str(150).optional(), email, telephone: z.union([phone, z.literal("")]).optional(), objet: req(150), message: req(3000), ...hp });
export const quoteSchema = z.object({
  societe: req(150), nom: req(100), email, telephone: phone,
  type_produit: z.enum(["PP", "PP laminé", "BOPP", "Toile tissée"], { errorMap: () => ({ message: "Choisissez un type de produit" }) }),
  capacite: z.enum(["5 kg", "10 kg", "25 kg", "50 kg", "100 kg", "Autre"], { errorMap: () => ({ message: "Choisissez une capacité" }) }),
  quantite: req(50), couleurs: str(20).optional(), message: str(3000).optional(), ...hp,
});
export const appointmentSchema = z.object({
  nom: req(100), societe: str(150).optional(), email, telephone: phone,
  date_souhaitee: req(40).refine((v) => !Number.isNaN(Date.parse(v)) && Date.parse(v) > Date.now(), "Choisissez une date à venir"),
  sujet: req(1000), ...hp,
});
export const applicationSchema = z.object({ nom: req(100), email, telephone: phone, poste: req(150), ...hp });

async function admin() {
  return (await import("@/integrations/supabase/client.server")).supabaseAdmin;
}
const clean = <T extends Record<string, unknown>>(o: T) => {
  const { website: _w, ...rest } = o as T & { website?: string };
  return Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, v === "" ? null : v]));
};

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await (await admin()).from("contact_submissions").insert(clean(data) as never);
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => quoteSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await (await admin()).from("quote_requests").insert(clean(data) as never);
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });

export const submitAppointment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => appointmentSchema.parse(d))
  .handler(async ({ data }) => {
    const row = clean(data);
    row["date_souhaitee"] = new Date(data.date_souhaitee).toISOString();
    const { error } = await (await admin()).from("appointment_requests").insert(row as never);
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });

const CV_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Données invalides");
    const fields = applicationSchema.parse(Object.fromEntries(["nom", "email", "telephone", "poste", "website"].map((k) => [k, (d.get(k) as string | null) ?? undefined])));
    const cv = d.get("cv");
    if (!(cv instanceof File) || cv.size === 0) throw new Error("Joignez votre CV");
    if (cv.size > 5 * 1024 * 1024) throw new Error("Le CV ne doit pas dépasser 5 Mo");
    if (!CV_TYPES.includes(cv.type)) throw new Error("Format accepté : PDF, DOC ou DOCX");
    return { ...fields, cv };
  })
  .handler(async ({ data }) => {
    const sb = await admin();
    const ext = data.cv.name.split(".").pop()?.toLowerCase().replace(/[^a-z]/g, "") || "pdf";
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const up = await sb.storage.from("candidatures").upload(path, data.cv, { contentType: data.cv.type });
    if (up.error) { console.error(up.error); throw new Error("Envoi du CV impossible"); }
    const { cv: _cv, ...rest } = data;
    const { error } = await sb.from("job_applications").insert({ ...clean(rest), cv_path: path } as never);
    if (error) { console.error(error); throw new Error("Envoi impossible"); }
    return { ok: true };
  });
