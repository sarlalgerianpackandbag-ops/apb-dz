import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PageBanner } from "@/components/PageBanner";
import { Field, Honeypot, inputCls, SubmitRow, Success, useForm } from "@/components/FormKit";
import { applicationSchema, submitApplication } from "@/lib/forms.functions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/recrutement")({
  head: () => pageHead("/recrutement", "Recrutement — Candidature spontanée | Algerian Pack & Bag", "Envoyez votre candidature spontanée à Algerian Pack and Bag : indiquez le poste visé et joignez votre CV."),
  component: JobsPage,
});

function JobsPage() {
  const send = useServerFn(submitApplication);
  const f = useForm(applicationSchema, async (fd) => {
    const cv = fd.get("cv");
    if (!(cv instanceof File) || cv.size === 0) throw new Error("Joignez votre CV");
    if (cv.size > 5 * 1024 * 1024) throw new Error("Le CV ne doit pas dépasser 5 Mo");
    return send({ data: fd });
  });
  return (
    <>
      <PageBanner eyebrow="Carrières" title="Recrutement" />
      <section className="container-apb grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-2xl font-bold">Rejoignez-nous</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">Vous souhaitez mettre vos compétences au service d'une entreprise algérienne de l'emballage ? Envoyez-nous votre candidature spontanée. Nous l'étudierons avec attention et reviendrons vers vous si votre profil correspond à nos besoins.</p>
        </div>
        <div className="rounded-xl bg-card p-6 shadow-soft md:p-10">
          <h2 className="text-2xl font-bold">Candidature spontanée</h2>
          {f.status === "done" ? (
            <div className="mt-6"><Success title="Merci, votre candidature a bien été envoyée." text="Nous l'étudierons avec attention." /></div>
          ) : (
            <form onSubmit={f.onSubmit} noValidate encType="multipart/form-data" className="mt-6 grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <Field name="nom" label="Nom" required error={f.errors.nom}><input {...f.a("nom")} autoComplete="name" className={inputCls} /></Field>
              <Field name="email" label="Email" required error={f.errors.email}><input {...f.a("email")} type="email" autoComplete="email" className={inputCls} /></Field>
              <Field name="telephone" label="Téléphone" required error={f.errors.telephone}><input {...f.a("telephone")} type="tel" autoComplete="tel" className={inputCls} /></Field>
              <Field name="poste" label="Poste visé" required error={f.errors.poste}><input {...f.a("poste")} className={inputCls} /></Field>
              <div className="sm:col-span-2"><Field name="cv" label="CV" required hint="PDF, DOC ou DOCX — 5 Mo maximum"><input id="cv" name="cv" type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className={`${inputCls} file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-1.5 file:text-accent-foreground`} /></Field></div>
              <SubmitRow status={f.status} message={f.message} label="Envoyer ma candidature" />
            </form>
          )}
        </div>
      </section>
    </>
  );
}
