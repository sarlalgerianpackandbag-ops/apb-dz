/** Point d'entrée unique pour les événements analytics (sans dépendance externe). */
export type TrackEventName = "quote_click" | "appointment_click" | "whatsapp_click" | "phone_click" | "faq_open";

export function trackEvent(name: TrackEventName, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event: name, ...params });
  window.dispatchEvent(new CustomEvent("apb:track", { detail: { name, ...params } }));
}
