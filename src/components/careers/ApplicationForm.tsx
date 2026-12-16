import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Field, Honeypot, inputCls, SubmitRow, Success, useForm } from "@/components/FormKit";
import { CV_MAX, CV_TYPES, jobApplicationSchema, WILAYAS, type JobOffer } from "@/lib/careers";
import { submitJobApplication } from "@/lib/careers.functions";

export function ApplicationForm({ offer, formId = "candidature" }: { offer?: JobOffer; formId?: string }) {
  const send = useServerFn(submitJobApplication);
  const f = useForm(jobApplicationSchema, async (fd) => {
    const cv = fd.get("cv");
    if (!(cv instanceof File) || cv.size === 0) throw new Error("Joignez votre CV");
    if (cv.size > CV_MAX) throw new Error("Le CV ne doit pas dépasser 5 Mo");
    if (!CV_TYPES.includes(cv.type)) throw new Error("Format accepté : PDF, DOC ou DOCX");
    return send({ data: fd });
  });

  return (
    <div className="rounded-xl bg-card p-6 shadow-soft md:p-10">
      <h2 className="font-display text-2xl font-semibold text-foreground md:text-3xl">
        {offer ? `Postuler : ${offer.titre}` : "Candidature spontanée"}
      </h2>
      <p className="mt-3 text-muted-foreground">
        {offer ? "Complétez ce formulaire pour nous transmettre votre candidature." : "Vous ne trouvez pas l'offre qui vous correspond ? Présentez-nous votre profil et le poste que vous recherchez."}
      </p>
      {f.status === "done" ? (
        <div className="mt-6"><Success title="Merci, votre candidature a bien été envoyée." text="Nous l'étudierons avec attention et reviendrons vers vous si votre profil correspond à nos besoins." /></div>
      ) : (
        <form id={formId} onSubmit={f.onSubmit} noValidate encType="multipart/form-data" className="mt-8 grid scroll-mt-28 gap-5 sm:grid-cols-2">
          <Honeypot />
          {offer && <input type="hidden" name="offer_id" value={offer.id} />}
          <Field name="prenom" label="Prénom" required error={f.errors.prenom}><input {...f.a("prenom")} autoComplete="given-name" className={inputCls} /></Field>
          <Field name="nom" label="Nom" required error={f.errors.nom}><input {...f.a("nom")} autoComplete="family-name" className={inputCls} /></Field>
          <Field name="email" label="Email" required error={f.errors.email}><input {...f.a("email")} type="email" autoComplete="email" className={inputCls} /></Field>
          <Field name="telephone" label="Téléphone" required error={f.errors.telephone}><input {...f.a("telephone")} type="tel" autoComplete="tel" className={inputCls} /></Field>
          <Field name="wilaya" label="Wilaya de résidence" required error={f.errors.wilaya}>
            <select {...f.a("wilaya")} className={inputCls} defaultValue=""><option value="" disabled>Choisissez votre wilaya</option>{WILAYAS.map((w) => <option key={w}>{w}</option>)}</select>
          </Field>
          {!offer && <Field name="poste" label="Poste recherché" error={f.errors.poste}><input {...f.a("poste")} className={inputCls} maxLength={150} /></Field>}
          <div className="sm:col-span-2"><Field name="linkedin" label="Profil LinkedIn (optionnel)" error={f.errors.linkedin}><input {...f.a("linkedin")} type="url" inputMode="url" placeholder="https://www.linkedin.com/in/..." className={inputCls} /></Field></div>
          <div className="sm:col-span-2"><Field name="lettre" label="Lettre de motivation (optionnelle)" error={f.errors.lettre}><textarea {...f.a("lettre")} rows={6} maxLength={5000} className={inputCls} /></Field></div>
          <div className="sm:col-span-2"><Field name="cv" label="CV" required hint="PDF, DOC ou DOCX — 5 Mo maximum"><input id="cv" name="cv" type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className={`${inputCls} file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-1.5 file:text-accent-foreground`} /></Field></div>
          <div className="sm:col-span-2">
            <label htmlFor="consent" className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <input {...f.a("consent")} type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-primary" />
              <span>J'accepte que mes informations et mon CV soient utilisés pour l'étude de ma candidature, conformément à la <Link to="/politique-de-confidentialite" className="text-primary underline">politique de confidentialité</Link>. *</span>
            </label>
            {f.errors.consent && <p id="consent-err" className="mt-1 text-sm text-destructive">{f.errors.consent}</p>}
          </div>
          <SubmitRow status={f.status} message={f.message} label="Envoyer ma candidature" />
        </form>
      )}
    </div>
  );
}
