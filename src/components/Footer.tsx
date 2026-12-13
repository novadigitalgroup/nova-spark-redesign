import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import codevioLogoDark from "@/components/codevio-logo.darkmode.png";
import { landingPages } from "@/data/landings";
import { VEYRO_SITE_URL } from "@/data/portfolio";

export function Footer() {
  const { language } = useLanguage();
  const t = translations.footer;
  const nav = translations.nav;

  const pageLinks = [
    { href: "/", label: nav.home[language] },
    { href: "/work", label: nav.work[language] },
    { href: "/services", label: nav.services[language] },
    { href: "/pricing", label: nav.pricing[language] },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: nav.about[language] },
    { href: "/contact", label: nav.contact[language] },
  ];

  const landingLinks = landingPages.map((page) => ({
    href: `/${page.slug}`,
    label: page.copy[language].eyebrow,
  }));

  const socialLinks = [
    { href: "https://linkedin.com", label: "LinkedIn" },
    { href: "https://instagram.com", label: "Instagram" },
    { href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <footer className="border-t border-border bg-secondary dark:bg-background">
      <div className="container">
        <div className="py-16 md:py-20 border-b border-background/10 dark:border-border/30">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-primary tracking-wide mb-3 uppercase">
                {language === "nl" ? "Klaar om te beginnen?" : language === "fr" ? "Prêt à commencer ?" : "Ready to start?"}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-background dark:text-foreground leading-tight max-w-lg">
                {language === "nl"
                  ? "Laten we samen iets geweldigs bouwen."
                  : language === "fr"
                    ? "Construisons quelque chose de grand ensemble."
                    : "Let's build something great together."}
              </h2>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 text-lg font-semibold text-primary hover:gap-4 transition-all duration-300 shrink-0"
            >
              {nav.contact[language]}
              <ArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="hover:opacity-80 transition-opacity inline-block">
              <img src={codevioLogoDark} alt="Codevio" className="h-10 w-auto" />
            </Link>
            <p className="mt-4 text-background/60 dark:text-muted-foreground max-w-sm leading-relaxed text-sm">
              {t.description[language]}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-background/40 dark:text-muted-foreground/60 mb-5">
              {t.pages[language]}
            </h4>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 dark:text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-background/40 dark:text-muted-foreground/60 mb-5">
              {language === "nl" ? "Voor wie" : language === "fr" ? "Pour qui" : "For whom"}
            </h4>
            <ul className="space-y-3">
              {landingLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 dark:text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mt-8 text-xs font-bold uppercase tracking-widest text-background/40 dark:text-muted-foreground/60 mb-5">
              {t.products[language]}
            </h4>
            <ul className="space-y-3 mb-8">
              <li>
                <a
                  href={VEYRO_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 dark:text-muted-foreground hover:text-primary transition-colors duration-200 inline-flex items-center gap-1.5"
                >
                  {t.veyro[language]}
                  <ArrowUpRight className="h-3 w-3 opacity-40" />
                </a>
              </li>
            </ul>
            <h4 className="text-xs font-bold uppercase tracking-widest text-background/40 dark:text-muted-foreground/60 mb-5">
              {t.connect[language]}
            </h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-background/70 dark:text-muted-foreground hover:text-primary transition-colors duration-200 inline-flex items-center gap-1.5"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-40" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-background/40 dark:text-muted-foreground/60 mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contact@codevio.be"
                  className="text-sm text-background/70 dark:text-muted-foreground hover:text-primary transition-colors duration-200 inline-flex items-center gap-2"
                >
                  <Mail className="h-3.5 w-3.5 text-primary/70" />
                  contact@codevio.be
                </a>
              </li>
              <li className="text-sm text-background/70 dark:text-muted-foreground inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary/70" />
                {t.basedIn[language]}
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-background/10 dark:border-border/30 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-background/40 dark:text-muted-foreground/60">
            © {new Date().getFullYear()} <span className="text-primary">Codevio</span>. {t.rights[language]}
            {" · "}
            <Link to="/juridisch" className="hover:text-primary">
              {language === "nl" ? "Juridische informatie" : language === "fr" ? "Informations légales" : "Legal information"}
            </Link>
            {" · "}
            <Link to="/privacy" className="hover:text-primary">
              {language === "nl" ? "Privacy" : language === "fr" ? "Confidentialité" : "Privacy"}
            </Link>
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs text-background/40 dark:text-muted-foreground/60">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {language === "nl" ? "Beschikbaar voor projecten" : language === "fr" ? "Disponible pour projets" : "Available for projects"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
