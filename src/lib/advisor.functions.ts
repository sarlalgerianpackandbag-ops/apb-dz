import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { products } from "@/data/products";

const input = z.object({ besoin: z.string().trim().min(15, "Décrivez votre besoin en quelques phrases (15 caractères min.).").max(2000) });
export const advisorSchema = input;

export type Recommendation = { slug: string; name: string; raison: string; specs: { label: string; valeur: string }[]; dimension: string | null };
export type AdvisorResult = { ok: true; intro: string; recommandations: Recommendation[]; questions: string[] } | { ok: false; error: string };

function catalog() {
  return products.map((p) => ({
    slug: p.slug, nom: p.name, intro: p.intro,
    applications: p.applications?.map((a) => a.title) ?? [],
    avantages: p.advantages?.map((a) => a.title) ?? [],
    caracteristiques: p.specs ?? [],
    dimensions: p.dimensions?.map(([c, l, w]) => `${c} : ${l} × ${w} cm`) ?? [],
  }));
}

const schema = {
  type: "object", additionalProperties: false, required: ["intro", "recommandations", "questions"],
  properties: {
    intro: { type: "string" },
    questions: { type: "array", items: { type: "string" } },
    recommandations: { type: "array", items: { type: "object", additionalProperties: false, required: ["slug", "raison", "specs", "dimension"], properties: {
      slug: { type: "string", enum: products.map((p) => p.slug) },
      raison: { type: "string" },
      specs: { type: "array", items: { type: "object", additionalProperties: false, required: ["label", "valeur"], properties: { label: { type: "string" }, valeur: { type: "string" } } } },
      dimension: { type: ["string", "null"] },
    } } },
  },
} as const;

export const recommendPackaging = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }): Promise<AdvisorResult> => {
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: `Tu es le conseiller emballage d'Algerian Pack & Bag (APB), fabricant algérien de sacs tissés en polypropylène. Réponds en français, ton professionnel et concis.
Recommande 1 ou 2 produits UNIQUEMENT parmi ce catalogue (JSON) :
${JSON.stringify(catalog())}
Règles strictes : n'invente aucun produit, chiffre, prix, délai, certification ou caractéristique. Les "specs" doivent reprendre des libellés et plages présents dans les caractéristiques du produit, choisis selon le besoin. "dimension" = une ligne exacte des dimensions du produit, ou null si aucune ne convient ou si le produit n'en a pas. "questions" : 0 à 3 précisions utiles à demander au client pour son devis. Si le besoin ne concerne pas l'emballage, renvoie recommandations vides et explique-le dans intro.`,
        input: data.besoin,
        text: { format: { type: "json_schema", name: "recommandation", strict: true, schema } },
      } as never);
      const r = res as unknown as { output_text?: string; output?: { type: string; content?: { type: string; text?: string }[] }[] };
      const text = r.output_text ?? r.output?.flatMap((o) => o.content ?? []).find((c) => c.type === "output_text")?.text ?? "";
      const parsed = JSON.parse(text) as { intro: string; questions: string[]; recommandations: Omit<Recommendation, "name">[] };
      const recommandations = parsed.recommandations
        .map((x) => ({ ...x, name: products.find((p) => p.slug === x.slug)?.name ?? "" }))
        .filter((x) => x.name);
      return { ok: true, intro: parsed.intro, questions: parsed.questions, recommandations };
    } catch (e) {
      console.error("advisor error", e);
      if (e instanceof GatewayError && e.code === "rate_limited") return { ok: false, error: "Le service est très sollicité. Réessayez dans quelques instants." };
      return { ok: false, error: "La recommandation n'a pas pu être générée. Réessayez ou demandez directement un devis." };
    }
  });
