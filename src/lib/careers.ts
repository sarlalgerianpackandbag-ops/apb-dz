import { z } from "zod";

export const DEPARTEMENTS = ["Production", "Commercial", "Maintenance", "Logistique", "Administration", "Qualité"] as const;
export const LIEUX = ["Alger (siège)", "Tipaza (usine)"] as const;
export const CONTRATS = ["CDI", "CDD", "Stage", "Alternance"] as const;
export const OFFER_STATUTS = [
  { v: "brouillon", l: "Brouillon" }, { v: "publiee", l: "Publiée" }, { v: "cloturee", l: "Clôturée" }, { v: "archivee", l: "Archivée" },
] as const;
export const APP_STATUTS = [
  { v: "nouvelle", l: "Nouvelle" }, { v: "en_revue", l: "En revue" }, { v: "entretien", l: "Entretien" }, { v: "refusee", l: "Refusée" }, { v: "embauchee", l: "Embauchée" },
] as const;
export const statutLabel = (list: readonly { v: string; l: string }[], v: string) => list.find((s) => s.v === v)?.l ?? v;

export const WILAYAS = ["Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar","Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger","Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh","Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued","Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa","Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal","Béni Abbès","In Salah","In Guezzam","Touggourt","Djanet","El M'Ghair","El Meniaa"];

/** "Production d'emballage" -> "production-d-emballage" */
export function slugify(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

export const CV_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
export const CV_MAX = 5 * 1024 * 1024;

const phone = z.string().trim().regex(/^[+0-9 ()./-]{8,20}$/, "Numéro de téléphone invalide");
export const jobApplicationSchema = z.object({
  nom: z.string().trim().min(1, "Champ obligatoire").max(100),
  prenom: z.string().trim().min(1, "Champ obligatoire").max(100),
  email: z.string().trim().email("Adresse email invalide").max(255),
  telephone: phone,
  wilaya: z.string().refine((w) => WILAYAS.includes(w), "Choisissez votre wilaya"),
  lettre: z.string().trim().max(5000).optional(),
  linkedin: z.union([z.literal(""), z.string().trim().url("Lien invalide").max(300).refine((u) => /^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(u), "Lien LinkedIn invalide")]).optional(),
  poste: z.string().trim().max(150).optional(),
  offer_id: z.union([z.literal(""), z.string().uuid()]).optional(),
  consent: z.literal("on", { errorMap: () => ({ message: "Vous devez accepter la politique de confidentialité" }) }),
  website: z.string().max(0).optional(),
});

export type JobOffer = {
  id: string; slug: string; titre: string; departement: string; lieu: string; type_contrat: string; extrait: string;
  description: string; missions: string; profil: string; competences: string; avantages: string;
  date_limite: string | null; statut: string; published_at: string | null; created_at: string; updated_at: string;
};

export const frDate = (d: string | null) => (d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "");
