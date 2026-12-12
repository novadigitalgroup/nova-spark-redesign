import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";

type Copy = Record<Language, string>;

const websites: { href: string; title: Copy; detail: Copy }[] = [
  {
    href: "/diensten/website-laten-maken",
    title: { nl: "Website laten maken", en: "Have a website built", fr: "Faire créer un site" },
    detail: { nl: "Bekijk alle formules", en: "View all options", fr: "Voir les formules" },
  },
  {
    href: "/diensten/betaalbare-website",
    title: { nl: "Betaalbare website", en: "Affordable website", fr: "Site abordable" },
    detail: { nl: "Vanaf €299/jaar", en: "From €299/year", fr: "Dès 299 €/an" },
  },
  {
    href: "/diensten/website-compleet",
    title: { nl: "Website compleet", en: "Complete website", fr: "Site complet" },
    detail: { nl: "Website, branding en juridisch", en: "Website, branding and legal", fr: "Site, branding et juridique" },
  },
  {
    href: "/diensten/webshop",
    title: { nl: "Webshop laten maken", en: "Have a webshop built", fr: "Faire créer une boutique" },
    detail: { nl: "Direct online verkopen", en: "Start selling online", fr: "Vendre en ligne" },
  },
  {
    href: "/diensten/analyse",
    title: { nl: "Website analyse", en: "Website analysis", fr: "Analyse de site" },
    detail: { nl: "Inzicht in bezoekersgedrag", en: "Visitor behaviour", fr: "Comportement des visiteurs" },
  },
  {
    href: "/diensten/herstel",
    title: { nl: "Website herstel", en: "Website recovery", fr: "Récupération de site" },
    detail: { nl: "Gehackt? Ik los het op", en: "Hacked? I fix it", fr: "Piraté ? Je le règle" },
  },
];

const services: { href: string; title: Copy; detail: Copy }[] = [
  {
    href: "/diensten/seo",
    title: { nl: "SEO diensten", en: "SEO services", fr: "Services SEO" },
    detail: { nl: "Hoger scoren in Google", en: "Rank higher in Google", fr: "Mieux se classer sur Google" },
  },
  {
    href: "/diensten/google-ads",
    title: { nl: "Google Ads", en: "Google Ads", fr: "Google Ads" },
    detail: { nl: "Direct zichtbaar in Google", en: "Visible in Google", fr: "Visible sur Google" },
  },
  {
    href: "/diensten/hosting",
    title: { nl: "Webhosting en onderhoud", en: "Hosting and maintenance", fr: "Hébergement et entretien" },
    detail: { nl: "Hosting, backups en support", en: "Hosting, backups and support", fr: "Hébergement, sauvegardes et support" },
  },
  {
    href: "/diensten/statistieken",
    title: { nl: "Bezoekersstatistieken", en: "Visitor statistics", fr: "Statistiques de visite" },
    detail: { nl: "Statistieken en heatmaps", en: "Statistics and heatmaps", fr: "Statistiques et heatmaps" },
  },
  {
    href: "/diensten/microsoft365",
    title: { nl: "Mail met Microsoft 365", en: "Mail with Microsoft 365", fr: "Mail avec Microsoft 365" },
    detail: { nl: "Professioneel mailadres", en: "Professional email address", fr: "Adresse mail professionnelle" },
  },
];

function Column({
  label,
  items,
  language,
}: {
  label: string;
  items: { href: string; title: Copy; detail: Copy }[];
  language: Language;
}) {
  return (
    <div className="p-5">
      <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className="block rounded-lg px-2 py-2 hover:bg-muted/60"
            >
              <span className="block text-sm font-semibold text-foreground">
                {item.title[language]}
              </span>
              <span className="block text-xs text-muted-foreground">
                {item.detail[language]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesDropdown({
  children,
  isActive,
  linkRef,
}: {
  children: React.ReactNode;
  isActive: boolean;
  linkRef?: (node: HTMLAnchorElement | null) => void;
}) {
  const { language } = useLanguage();

  const allServices: Copy = { nl: "Alle diensten", en: "All services", fr: "Tous les services" };
  const quote: Copy = { nl: "Offerte aanvragen", en: "Request a quote", fr: "Demander un devis" };

  return (
    <div className="group static">
      <Link
        ref={linkRef}
        to="/services"
        className={`relative z-10 inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm font-medium leading-5 transition-colors duration-300 ${
          isActive
            ? "text-primary-foreground"
            : "text-foreground/75 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground"
        }`}
      >
        {children}
        <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>

      <div className="invisible absolute left-0 top-full z-50 w-full max-w-[720px] pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="sm:border-r sm:border-border">
              <Column label="Websites" items={websites} language={language} />
            </div>
            <Column
              label={language === "nl" ? "Diensten" : language === "fr" ? "Services" : "Services"}
              items={services}
              language={language}
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3">
            <Link to="/services" className="text-sm font-medium text-foreground hover:text-primary">
              {allServices[language]}
            </Link>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/32493398513"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                WhatsApp
              </a>
              <Link to="/contact" className="text-sm font-semibold text-primary">
                {quote[language]}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
