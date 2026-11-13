import { PageBanner } from "@/components/PageBanner";
import type { LegalSection } from "@/lib/legal";

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <>
      <PageBanner eyebrow="Informations légales" title={title} />
      <article className="container-apb max-w-3xl py-16 md:py-20">
        {sections.map((s) => (
          <section key={s.title} className="mb-10">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            {s.paragraphs.map((p, i) => p.startsWith("### ") ? <h3 key={i} className="mt-6 text-lg font-semibold">{p.slice(4)}</h3> : <p key={i} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>)}
          </section>
        ))}
      </article>
    </>
  );
}
