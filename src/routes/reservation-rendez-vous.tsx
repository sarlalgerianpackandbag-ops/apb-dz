import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PageBanner } from "@/components/PageBanner";
import { Field, Honeypot, inputCls, SubmitRow, Success, useForm } from "@/components/FormKit";
import { appointmentSchema, submitAppointment } from "@/lib/forms.functions";
import { pageHead } from "@/lib/seo";
import { ServiceField } from "@/components/services/ServiceField";
import { serviceSearch, serviceRequestData } from "@/lib/service-request";

export const Route = createFileRoute("/reservation-rendez-vous")({
  validateSearch: serviceSearch,
  head: () => pageHead("/reservation-rendez-vous", "Prenez rendez-vous avec nos experts emballage | APB", "Réservez un rendez-vous avec l'équipe Algerian Pack and Bag : choisissez la date et l'heure souhaitées et présentez votre projet d'emballage."),
  component: AppointmentPage,
});

function AppointmentPage() {
  const { service } = Route.useSearch();
  const send = useServerFn(submitAppointment);
  const f = useForm(appointmentSchema, (fd) => {
    const d = serviceRequestData(fd, "sujet");
    if (d["date_souhaitee"]) d["date_souhaitee"] = new Date(d["date_souhaitee"]).toISOString();
    return send({ data: d });
  });
  return (
    <>
      <PageBanner eyebrow="Rendez-vous" title="Prenez rendez-vous" />
      <section className="container-apb py-16 md:py-20">
        <div className="mx-auto max-w-3xl rounded-xl bg-card p-6 shadow-soft md:p-10">
          {f.status === "done" ? (
            <Success title="Merci, votre demande de rendez-vous a bien été envoyée." text="Nous vous contacterons pour confirmer la date et l'heure." />
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <ServiceField slug={service} />
              <Field name="nom" label="Nom" required error={f.errors.nom}><input {...f.a("nom")} autoComplete="name" className={inputCls} /></Field>
              <Field name="societe" label="Société" error={f.errors.societe}><input {...f.a("societe")} autoComplete="organization" className={inputCls} /></Field>
              <Field name="email" label="Email" required error={f.errors.email}><input {...f.a("email")} type="email" autoComplete="email" className={inputCls} /></Field>
              <Field name="telephone" label="Téléphone" required error={f.errors.telephone}><input {...f.a("telephone")} type="tel" autoComplete="tel" className={inputCls} /></Field>
              <div className="sm:col-span-2"><Field name="date_souhaitee" label="Date et heure souhaitées" required error={f.errors.date_souhaitee}><input {...f.a("date_souhaitee")} type="datetime-local" className={inputCls} /></Field></div>
              <div className="sm:col-span-2"><Field name="sujet" label="Sujet" required error={f.errors.sujet}><textarea {...f.a("sujet")} rows={5} className={inputCls} /></Field></div>
              <SubmitRow status={f.status} message={f.message} label="Demander un rendez-vous" />
            </form>
          )}
        </div>
      </section>
    </>
  );
}
