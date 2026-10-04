import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { Field, Honeypot, inputCls, SubmitRow, Success, useForm } from "@/components/FormKit";
import { contactSchema, submitContact } from "@/lib/forms.functions";
import { contact } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("/contact", "Contact — Algerian Pack & Bag, Bachdjerah (Alger)", "Contactez Algerian Pack and Bag : siège à Bachdjerah (Alger), unité de production à Zaouia Bou-Haroun (Tipaza), téléphone, email et WhatsApp."),
  component: ContactPage,
});

function ContactPage() {
  const send = useServerFn(submitContact);
  const f = useForm(contactSchema, (fd) => send({ data: Object.fromEntries(fd) }));
  return (
    <>
      <PageBanner eyebrow="Contact" title="Contactez-nous" />
      <section className="container-apb grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-2xl font-bold">Nos coordonnées</h2>
          <address className="mt-6 space-y-5 not-italic">
            <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /><span><strong>Siège :</strong> Cité 1010 Logts, Bt 01, local N°07, Haï El Badr, Bachdjerah, Alger</span></p>
            <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /><span><strong>Unité :</strong> Zaouia Bou-Haroun, Tipaza</span></p>
            <p className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-primary" /><span>{contact.phones.map((p, i) => <span key={p}>{i > 0 && " · "}<a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-primary">{p}</a></span>)}</span></p>
            <p className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-primary" /><a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a></p>
            <p className="flex gap-3"><MessageCircle className="mt-1 h-5 w-5 shrink-0 text-primary" /><a href={contact.whatsapp} target="_blank" rel="noreferrer" className="hover:text-primary">WhatsApp : {contact.phones[0]}</a></p>
          </address>
          <div className="mt-8 overflow-hidden rounded-xl shadow-soft">
            <iframe title="Carte : siège APB à Bachdjerah, Alger" src="https://www.google.com/maps?q=Haï+El+Badr,+Bachdjerah,+Alger&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full border-0" />
          </div>
        </div>
        <div className="rounded-xl bg-card p-6 shadow-soft md:p-10">
          <h2 className="text-2xl font-bold">Envoyez-nous un message</h2>
          {f.status === "done" ? (
            <div className="mt-6"><Success title="Merci, votre message a bien été envoyé." text="Notre équipe vous répondra dans les meilleurs délais." /></div>
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <Field name="nom" label="Nom" required error={f.errors.nom}><input {...f.a("nom")} autoComplete="name" className={inputCls} /></Field>
              <Field name="societe" label="Société" error={f.errors.societe}><input {...f.a("societe")} autoComplete="organization" className={inputCls} /></Field>
              <Field name="email" label="Email" required error={f.errors.email}><input {...f.a("email")} type="email" autoComplete="email" className={inputCls} /></Field>
              <Field name="telephone" label="Téléphone" error={f.errors.telephone}><input {...f.a("telephone")} type="tel" autoComplete="tel" className={inputCls} /></Field>
              <div className="sm:col-span-2"><Field name="objet" label="Objet" required error={f.errors.objet}><input {...f.a("objet")} className={inputCls} /></Field></div>
              <div className="sm:col-span-2"><Field name="message" label="Message" required error={f.errors.message}><textarea {...f.a("message")} rows={6} className={inputCls} /></Field></div>
              <SubmitRow status={f.status} message={f.message} label="Envoyer le message" />
            </form>
          )}
        </div>
      </section>
    </>
  );
}
