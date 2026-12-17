import { getService } from "@/data/services";

/** Les liens acceptent une chaîne ; seuls les services du catalogue sont sélectionnés. */
export function serviceSearch(search: Record<string, unknown>): { service?: string } {
  return typeof search["service"] === "string" ? { service: search["service"] } : {};
}

export function selectedService(slug: string | undefined) {
  return slug ? getService(slug)?.slug ?? "" : "";
}

/** Conserve le service dans les champs déjà enregistrés, sans changer leur stockage. */
export function serviceRequestData(fd: FormData, field: "message" | "sujet") {
  const data = Object.fromEntries(fd) as Record<string, string>;
  const service = getService(data["service"] ?? "");
  delete data["service"];
  if (service) data[field] = [`Service : ${service.shortTitle}`, data[field] ?? ""].filter(Boolean).join("\n\n");
  return data;
}