import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { inputCls } from "@/components/FormKit";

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

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-background px-4 pt-28 pb-16">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl bg-card p-8 shadow-soft">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {mode === "in" ? "Espace administration" : "Créer un compte"}
        </h1>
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
