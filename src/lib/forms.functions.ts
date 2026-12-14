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
