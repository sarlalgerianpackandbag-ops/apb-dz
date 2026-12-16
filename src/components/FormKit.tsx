import { useState, type ReactNode, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { ZodSchema } from "zod";

type Errors = Record<string, string>;
type Keys = "nom"|"prenom"|"societe"|"email"|"telephone"|"objet"|"message"|"type_produit"|"capacite"|"quantite"|"couleurs"|"date_souhaitee"|"sujet"|"poste"|"wilaya"|"lettre"|"linkedin"|"offer_id"|"consent"|"cv";
export type FieldErrors = Partial<Record<Keys, string>>;

export const inputCls = "w-full rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 aria-[invalid=true]:border-destructive";

export function Field({ name, label, required, error, children, hint }: { name: string; label: string; required?: boolean; error?: string | undefined; children: ReactNode; hint?: string | undefined }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}{required && <span className="text-destructive"> *</span>}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      {error && <p id={`${name}-err`} className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

/** Formulaire générique : validation zod côté client, puis envoi au serveur (qui revalide). */
export function useForm(schema: ZodSchema | null, send: (fd: FormData) => Promise<unknown>) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (schema) {
      const obj = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string"));
      const r = schema.safeParse(obj);
      if (!r.success) {
        const errs: Errors = {};
        r.error.issues.forEach((i) => { const k = String(i.path[0]); errs[k] ??= i.message; });
        setErrors(errs);
        e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
        return;
      }
    }
    setErrors({});
    setStatus("sending");
    try {
      await send(fd);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      const m = err instanceof Error ? err.message : "";
      setMessage(m && m.length < 80 && !m.startsWith("[") ? m : "L'envoi a échoué. Veuillez réessayer ou nous contacter par téléphone.");
    }
  };
  const a = (name: string) => ({ id: name, name, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-err` : undefined });
  return { errors: errors as FieldErrors, status, message, onSubmit, a };
}

export function Honeypot() {
  return <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />;
}

export function SubmitRow({ status, message, label }: { status: string; message: string; label: string }) {
  return (
    <div className="sm:col-span-2">
      {status === "error" && <p role="alert" className="mb-4 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{message}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}{label}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">Les champs marqués d'un * sont obligatoires.</p>
    </div>
  );
}

export function Success({ title, text }: { title: string; text: string }) {
  return (
    <div role="status" className="rounded-xl bg-accent p-8 text-accent-foreground">
      <CheckCircle2 className="h-10 w-10 text-primary" />
      <p className="mt-4 font-display text-2xl font-semibold">{title}</p>
      <p className="mt-2">{text}</p>
    </div>
  );
}
