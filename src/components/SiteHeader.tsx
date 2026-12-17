import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logoWhite from "@/assets/logo-white.png.asset.json";
import logoColor from "@/assets/logo-color.png.asset.json";
import { aboutLinks, products, services } from "@/lib/site";
import { selectedService } from "@/lib/service-request";

type Item = { label: string; to: string; children?: { label: string; to: string; hash?: string; params?: Record<string, string> }[] };

const nav: Item[] = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos", children: aboutLinks.map(([l, h]) => ({ label: l, to: "/a-propos", hash: h })) },
  { label: "Services", to: "/services", children: services.map((s) => ({ label: s.title, to: "/services/$slug", params: { slug: s.slug } })) },
  { label: "Produits", to: "/produits", children: [...products.map((p) => ({ label: p.menu, to: "/produits/$slug", params: { slug: p.slug } })), { label: "Conseiller emballage", to: "/conseiller-emballage" }] },
  { label: "Recrutement", to: "/recrutement" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const service = pathname.startsWith("/services/") ? selectedService(pathname.split("/")[2]) : "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const solid = scrolled || pathname !== "/" || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-card/95 shadow-soft backdrop-blur" : "bg-transparent"}`}>
      <div className="container-apb flex h-20 items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="Algerian Pack & Bag — accueil">
          <img src={solid ? logoColor.url : logoWhite.url} alt="Algerian Pack & Bag" className="h-12 w-auto" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                to={item.to}
                className={`flex items-center gap-1 rounded-full px-3 py-2 font-display text-[13px] font-semibold uppercase tracking-wider transition-colors ${solid ? "text-foreground hover:text-primary" : "text-ink-foreground hover:text-primary"}`}
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-64 rounded-xl border bg-card p-2 shadow-soft">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link to={c.to} params={c.params as never} {...(c.hash ? { hash: c.hash } : {})} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/reservation-rendez-vous" search={service ? { service } : {}} className="btn-primary hidden !py-2.5 sm:inline-flex">Prenez rendez-vous</Link>
          <button onClick={() => setOpen((o) => !o)} className={`rounded-lg p-2 lg:hidden ${solid ? "text-foreground" : "text-ink-foreground"}`} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t bg-card lg:hidden" aria-label="Navigation mobile">
          <div className="container-apb py-4">
            {nav.map((item) => (
              <div key={item.label} className="border-b py-3 last:border-0">
                <Link to={item.to} className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">{item.label}</Link>
                {item.children && (
                  <ul className="mt-2 space-y-1 pl-3">
                    {item.children.map((c) => (
                      <li key={c.label}><Link to={c.to} params={c.params as never} {...(c.hash ? { hash: c.hash } : {})} className="block py-1 text-sm text-muted-foreground">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link to="/reservation-rendez-vous" search={service ? { service } : {}} className="btn-primary mt-4 w-full">Prenez rendez-vous</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
