import { describe, expect, it } from "vitest";
import { selectedService, serviceRequestData } from "@/lib/service-request";

describe("Service transmis aux formulaires", () => {
  it("présélectionne chaque service du catalogue", () => {
    for (const slug of ["production-demballage", "assistance-technique", "conseil-accompagnement", "support-de-normalisation"]) {
      expect(selectedService(slug)).toBe(slug);
    }
    expect(selectedService("inconnu")).toBe("");
    expect(selectedService(undefined)).toBe("");
  });
  it("conserve le service choisi et le message dans la demande de devis", () => {
    const fd = new FormData(); fd.set("service", "assistance-technique"); fd.set("message", "Mon besoin");
    expect(serviceRequestData(fd, "message")).toEqual({ message: "Service : Assistance technique\n\nMon besoin" });
  });
  it("conserve le service choisi et le sujet du rendez-vous", () => {
    const fd = new FormData(); fd.set("service", "conseil-accompagnement"); fd.set("sujet", "Mon projet");
    expect(serviceRequestData(fd, "sujet")).toEqual({ sujet: "Service : Conseil & Accompagnement\n\nMon projet" });
  });
  it("ne modifie pas le texte lorsque le service est effacé", () => {
    const fd = new FormData(); fd.set("service", ""); fd.set("message", "Mon besoin");
    expect(serviceRequestData(fd, "message")).toEqual({ message: "Mon besoin" });
  });
});