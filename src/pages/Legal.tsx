import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";

const copy = {
  nl: {
    title: "Juridische informatie",
    seo: "Juridische informatie | Codevio",
    description: "Identiteit van de uitgever van codevio.be: Nova Digital Group, eenmanszaak van Matisse Petereyns.",
    intro: "Deze pagina vermeldt wie codevio.be uitgeeft.",
  },
  en: {
    title: "Legal information",
    seo: "Legal information | Codevio",
    description: "Identity of the publisher of codevio.be: Nova Digital Group, a sole proprietorship of Matisse Petereyns.",
    intro: "This page states who publishes codevio.be.",
  },
  fr: {
    title: "Informations légales",
    seo: "Informations légales | Codevio",
    description: "Identité de l'éditeur de codevio.be : Nova Digital Group, entreprise individuelle de Matisse Petereyns.",
    intro: "Cette page indique qui édite codevio.be.",
  },
} as const;

const labels: Record<Language, Record<string, string>> = {
  nl: {
    trade: "Handelsnaam",
    company: "Onderneming",
    form: "Rechtsvorm",
    formValue: "Eenmanszaak",
    owner: "Zaakvoerder",
    number: "Ondernemingsnummer",
    vat: "BTW-nummer",
    address: "Adres",
    email: "E-mail",
    register: "Kruispuntbank van Ondernemingen",
  },
  en: {
    trade: "Trade name",
    company: "Business",
    form: "Legal form",
    formValue: "Sole proprietorship",
    owner: "Owner",
    number: "Enterprise number",
    vat: "VAT number",
    address: "Address",
    email: "Email",
    register: "Crossroads Bank for Enterprises",
  },
  fr: {
    trade: "Nom commercial",
    company: "Entreprise",
    form: "Forme juridique",
    formValue: "Entreprise individuelle",
    owner: "Exploitant",
    number: "Numéro d'entreprise",
    vat: "Numéro de TVA",
    address: "Adresse",
    email: "E-mail",
    register: "Banque-Carrefour des Entreprises",
  },
};

export default function Legal() {
  const { language } = useLanguage();
  const t = copy[language];
  const l = labels[language];

  const rows: { label: string; value: string; href?: string }[] = [
    { label: l.trade, value: "Codevio" },
    { label: l.company, value: "Nova Digital Group" },
    { label: l.form, value: l.formValue },
    { label: l.owner, value: "Matisse Petereyns" },
    {
      label: l.number,
      value: "1041.574.716",
      href: "https://kbopub.economie.fgov.be/kbopub/toonondernemingps.html?ondernemingsnummer=1041574716",
    },
    { label: l.vat, value: "BE 1041.574.716" },
    { label: l.address, value: "Hofstraat 20, 9160 Eksaarde, België" },
    { label: l.email, value: "contact@codevio.be", href: "mailto:contact@codevio.be" },
  ];

  return (
    <main className="min-h-screen">
      <Helmet>
        <title>{t.seo}</title>
        <meta name="description" content={t.description} />
      </Helmet>
      <Navbar />

      <section className="border-b border-border pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-secondary md:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <dl className="max-w-3xl border-t border-border">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 gap-1 border-b border-border py-4 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="text-sm text-muted-foreground">{row.label}</dt>
                <dd className="text-sm font-semibold text-secondary">
                  {row.href ? (
                    <a href={row.href} className="hover:text-primary" {...(row.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
            <a
              href="https://kbopub.economie.fgov.be/kbopub/toonondernemingps.html?ondernemingsnummer=1041574716"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              {l.register}
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
