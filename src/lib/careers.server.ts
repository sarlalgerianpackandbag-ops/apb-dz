import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { JobOffer } from "@/lib/careers";

function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Configuration indisponible");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function readPublishedOffers() {
  const { data, error } = await publicClient().from("job_offers").select("*").eq("statut", "publiee").order("published_at", { ascending: false });
  if (error) { console.error(error); throw new Error("Chargement des offres impossible"); }
  return data as JobOffer[];
}

export async function readPublishedOffer(slug: string) {
  const sb = publicClient();
  const { data: offer, error } = await sb.from("job_offers").select("*").eq("slug", slug).eq("statut", "publiee").maybeSingle();
  if (error) { console.error(error); throw new Error("Chargement impossible"); }
  if (!offer) return null;
  const { data: others, error: otherError } = await sb.from("job_offers").select("*").eq("statut", "publiee").neq("id", offer.id).order("published_at", { ascending: false }).limit(3);
  if (otherError) { console.error(otherError); throw new Error("Chargement impossible"); }
  return { offer: offer as JobOffer, others: (others ?? []) as JobOffer[] };
}
