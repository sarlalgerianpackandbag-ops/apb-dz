import { Link, useRouterState } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import logoWhite from "@/assets/logo-white.png.asset.json";
import { contact } from "@/lib/site";
import { selectedService } from "@/lib/service-request";

const links = [
  ["Accueil", "/"], ["À propos", "/a-propos"], ["Services", "/services"], ["Produits", "/produits"],
  ["Politique de confidentialité", "/politique-de-confidentialite"], ["Conditions d'utilisation", "/conditions-dutilisation"],
  ["Recrutement", "/recrutement"], ["Presse", "/presse"],
] as const;

export function SiteFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onServices = pathname === "/services" || pathname.startsWith("/services/");
  const service = onServices ? selectedService(pathname.split("/")[2]) : "";
  const socials = [
    { href: contact.youtube, label: "YouTube", Icon: Youtube },
    { href: contact.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: contact.whatsapp, label: "WhatsApp", Icon: MessageCircle },
    { href: `mailto:${contact.email}`, label: "Email", Icon: Mail },
    { href: `tel:${contact.phones[0]!.replace(/\s/g, "")}`, label: "Téléphone", Icon: Phone },
  ];
  return (
    <footer className={`bg-ink text-ink-foreground ${onServices ? "pb-20 md:pb-0" : ""}`}>
      <div className="container-apb">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ink-line py-12 md:flex-row md:items-center">
          <p className="font-display text-3xl font-bold md:text-4xl">Sublimez votre produit</p>
          <Link to="/reservation-rendez-vous" search={service ? { service } : {}} className="btn-primary">Prenez rendez-vous</Link>
        </div>
        <div className="grid gap-10 py-12 md:grid-cols-3">
          <div>
            <img src={logoWhite.url} alt="Algerian Pack & Bag" className="h-14 w-auto" loading="lazy" />
            <div className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink-line transition-colors hover:border-primary hover:bg-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Pied de page">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {links.map(([l, to]) => (
                <li key={to}><Link to={to} className="text-ink-muted transition-colors hover:text-primary">{l}</Link></li>
              ))}
            </ul>
          </nav>
          <address className="space-y-4 text-sm not-italic text-ink-muted">
            <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-ink-foreground">Siège :</strong> Cité 1010 Logts, Bt 01, local N°07, Haï El Badr, Bachdjerah (Alger)</span></p>
            <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span><strong className="text-ink-foreground">Unité :</strong> Zaouia Bou-Haroun (Tipaza)</span></p>
            <p className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{contact.phones.map((p, i) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-primary">{p}{i === 0 ? " · " : ""}</a>)}</span></p>
            <p className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a></p>
          </address>
        </div>
        <p className="border-t border-ink-line py-6 text-xs text-ink-muted">© 2026 Algerian Pack and Bag. Tous droits réservés.</p>
      </div>
      <a href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Écrivez-nous sur WhatsApp"
        className={`fixed bottom-5 right-5 z-40 h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-soft transition-transform hover:scale-105 ${onServices ? "hidden md:grid" : "grid"}`}>
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}
