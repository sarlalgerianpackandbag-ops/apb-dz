import { useRef } from "react";
import { Bold, List } from "lucide-react";
import { inputCls } from "@/components/FormKit";

/** Éditeur léger : gras et listes, stockés en texte sûr sans HTML injecté. */
export function RichTextEditor({ id, label, value, onChange, rows = 5 }: { id: string; label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  function surround(before: string, after = before) {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end);
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + before.length, end + before.length); });
  }
  function bullets() {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || "";
    const replacement = selected.split("\n").map((line) => line.startsWith("- ") ? line : `- ${line}`).join("\n");
    onChange(`${value.slice(0, start)}${replacement}${value.slice(end)}`);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start, start + replacement.length); });
  }
  return <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
    <div className="overflow-hidden rounded-xl border border-input bg-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
      <div className="flex gap-1 border-b border-border p-2" role="toolbar" aria-label={`Mise en forme : ${label}`}>
        <button type="button" onClick={() => surround("**")} className="grid h-9 w-9 place-items-center rounded-lg text-foreground hover:bg-accent" aria-label="Mettre en gras" title="Mettre en gras"><Bold className="h-4 w-4" /></button>
        <button type="button" onClick={bullets} className="grid h-9 w-9 place-items-center rounded-lg text-foreground hover:bg-accent" aria-label="Créer une liste à puces" title="Créer une liste à puces"><List className="h-4 w-4" /></button>
      </div>
      <textarea ref={ref} id={id} value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className={`${inputCls} rounded-none border-0 focus:ring-0`} />
    </div>
    <p className="mt-1 text-xs text-muted-foreground">Une mission ou un élément par ligne, en commençant par « - ».</p>
  </div>;
}
