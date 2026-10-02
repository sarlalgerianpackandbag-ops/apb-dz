import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function PageStub({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-ink-foreground">
        <div className="container-apb">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
        </div>
      </section>
      <section className="container-apb py-16">
        {children ?? <p className="text-muted-foreground">Cette page sera bientôt disponible.</p>}
        <Link to="/" className="btn-outline mt-8 text-foreground">Retour à l'accueil</Link>
      </section>
    </>
  );
}
