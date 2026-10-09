import { describe, expect, it } from "vitest";
import { buildCsv } from "../lib/csv";

describe("buildCsv", () => {
  it("sépare les colonnes par un point-virgule et les lignes par un retour chariot", () => {
    const csv = buildCsv(["Date", "Note"], [["09/10/2026", "Appel au client"], ["10/10/2026", "Devis envoyé"]]);
    expect(csv).toBe('"Date";"Note"\r\n"09/10/2026";"Appel au client"\r\n"10/10/2026";"Devis envoyé"');
  });

  it("double les guillemets et conserve les sauts de ligne internes", () => {
    const csv = buildCsv(["Note"], [['Dit "oui"\npuis rappeler']]);
    expect(csv).toBe('"Note"\r\n"Dit ""oui""\npuis rappeler"');
  });

  it("remplace une valeur manquante par une cellule vide", () => {
    expect(buildCsv(["Ancien statut", "Nouveau statut"], [[null, "En cours"]])).toBe(
      '"Ancien statut";"Nouveau statut"\r\n"";"En cours"',
    );
  });
});
