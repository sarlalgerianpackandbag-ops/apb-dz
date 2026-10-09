// Écriture CSV compatible tableur : séparateur point-virgule, guillemets doublés,
// préfixe BOM pour Excel, lignes \r\n.

const cell = (v: string | number | null | undefined) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export function buildCsv(cols: string[], rows: (string | number | null)[][]) {
  return [cols, ...rows].map((r) => r.map(cell).join(";")).join("\r\n");
}

export function downloadCsv(name: string, cols: string[], rows: (string | number | null)[][]) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + buildCsv(cols, rows)], { type: "text/csv;charset=utf-8" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
