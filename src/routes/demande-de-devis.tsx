import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PageBanner } from "@/components/PageBanner";
import { Field, Honeypot, inputCls, SubmitRow, Success, useForm } from "@/components/FormKit";
import { quoteSchema, submitQuote } from "@/lib/forms.functions";
import { pageHead } from "@/lib/seo";
import { ServiceField } from "@/components/services/ServiceField";
import { serviceSearch, serviceRequestData } from "@/lib/service-request";

export const Route = createFileRoute("/demande-de-devis")({
  validateSearch: serviceSearch,
  head: () => pageHead("/demande-de-devis", "Demande de devis gratuit — Sacs PP, BOPP, toiles | APB", "Demandez votre devis gratuit pour des sacs tissés en polypropylène, laminés, BOPP ou des toiles tissées : type, capacité, quantité et impression."),
  component: QuotePage,
});

const types = ["PP", "PP laminé", "BOPP", "Toile tissée"];
const caps = ["5 kg", "10 kg", "25 kg", "50 kg", "100 kg", "Autre"];

function QuotePage() {
  const { service } = Route.useSearch();
  const send = useServerFn(submitQuote);
  const f = useForm(quoteSchema, (fd) => send({ data: serviceRequestData(fd, "message") }));
  return (
    <>
      <PageBanner eyebrow="Devis" title="Demandez votre devis gratuit" />
      <section className="container-apb py-16 md:py-20">
        <div className="mx-auto max-w-3xl rounded-xl bg-card p-6 shadow-soft md:p-10">
          {f.status === "done" ? (
            <Success title="Merci, votre demande de devis a bien été envoyée." text="Notre équipe commerciale étudie votre besoin et revient vers vous rapidement." />
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <ServiceField slug={service} />
              <Field name="societe" label="Société" required error={f.errors.societe}><input {...f.a("societe")} autoComplete="organization" className={inputCls} /></Field>
              <Field name="nom" label="Nom" required error={f.errors.nom}><input {...f.a("nom")} autoComplete="name" className={inputCls} /></Field>
              <Field name="email" label="Email" required error={f.errors.email}><input {...f.a("email")} type="email" autoComplete="email" className={inputCls} /></Field>
              <Field name="telephone" label="Téléphone" required error={f.errors.telephone}><input {...f.a("telephone")} type="tel" autoComplete="tel" className={inputCls} /></Field>
              <Field name="type_produit" label="Type de produit" required error={f.errors.type_produit}>
                <select {...f.a("type_produit")} defaultValue="" className={inputCls}><option value="" disabled>Choisir…</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
              </Field>
              <Field name="capacite" label="Capacité" required error={f.errors.capacite}>
                <select {...f.a("capacite")} defaultValue="" className={inputCls}><option value="" disabled>Choisir…</option>{caps.map((t) => <option key={t}>{t}</option>)}</select>
              </Field>
              <Field name="quantite" label="Quantité" required error={f.errors.quantite} hint="Ex. : 50 000 sacs"><input {...f.a("quantite")} className={inputCls} /></Field>
              <Field name="couleurs" label="Nombre de couleurs d'impression" error={f.errors.couleurs}>
                <select {...f.a("couleurs")} defaultValue="" className={inputCls}><option value="">Non précisé</option>{["Sans impression", "1", "2", "3", "4"].map((t) => <option key={t}>{t}</option>)}</select>
              </Field>
              <div className="sm:col-span-2"><Field name="message" label="Message" error={f.errors.message}><textarea {...f.a("message")} rows={5} className={inputCls} /></Field></div>
              <SubmitRow status={f.status} message={f.message} label="Envoyer ma demande" />
            </form>
          )}
        </div>
      </section>
    </>
  );
}
