import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { inputCls } from "@/components/FormKit";
import { lovable } from "@/integrations/lovable";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

const GoogleG = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
);

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Connexion administration — APB" },
      { name: "description", content: "Accès réservé à l'équipe Algerian Pack & Bag." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Connexion administration — APB" },
      { property: "og:description", content: "Accès réservé à l'équipe Algerian Pack & Bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg("Email ou mot de passe incorrect.");
      nav({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth` } });
      setBusy(false);
      setMsg(error ? error.message : "Compte créé. Confirmez votre adresse via l'email reçu, puis connectez-vous.");
    }
  }

  async function social(p: "google" | "lovable") {
    setMsg(null);
    const r = await lovable.auth.signInWithOAuth(p, { redirect_uri: `${window.location.origin}/admin` });
    if (r.error) return setMsg("Connexion impossible. Veuillez réessayer.");
    if (!r.redirected) nav({ to: "/admin" });
  }

  const socialCls = "flex w-full items-center justify-center gap-3 rounded-xl border border-input bg-card px-4 py-3 text-sm font-medium text-foreground transition hover:bg-muted";

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-background px-4 pt-28 pb-16">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl bg-card p-8 shadow-soft">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {mode === "in" ? "Espace administration" : "Créer un compte"}
        </h1>
        <button type="button" className={socialCls} onClick={() => social("google")}><GoogleG />Continuer avec Google</button>
        <button type="button" className={socialCls} onClick={() => social("lovable")}><LovableMark className="h-[18px] w-[18px]" />Continuer avec Lovable</button>
        <p className="text-center text-xs text-muted-foreground">ou avec votre email</p>
        <input className={inputCls} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className={inputCls} type="password" required minLength={8} placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
        {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
        <button className="btn-primary w-full" disabled={busy}>{mode === "in" ? "Se connecter" : "Créer le compte"}</button>
        <button type="button" className="w-full text-sm text-muted-foreground underline" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "Pas encore de compte ? Créer un compte" : "Déjà un compte ? Se connecter"}
        </button>
      </form>
    </section>
  );
}
