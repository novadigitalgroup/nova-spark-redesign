import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";

const copy = {
  nl: {
    title: "Privacy",
    seo: "Privacy | Codevio",
    description: "Hoe Codevio omgaat met gegevens die u via het contactformulier stuurt.",
    intro: "Deze pagina zegt welke gegevens codevio.be ontvangt, waarvoor, en hoe u ze kunt laten schrappen.",
    identity: "Wie de site uitgeeft, staat op de pagina Juridische informatie.",
    identityLink: "Juridische informatie",
  },
  en: {
    title: "Privacy",
    seo: "Privacy | Codevio",
    description: "How Codevio handles data you send through the contact form.",
    intro: "This page states which data codevio.be receives, what it is used for, and how you can have it deleted.",
    identity: "Who publishes the site is on the legal information page.",
    identityLink: "Legal information",
  },
  fr: {
    title: "Confidentialité",
    seo: "Confidentialité | Codevio",
    description: "Comment Codevio traite les données que vous envoyez via le formulaire de contact.",
    intro: "Cette page indique quelles données codevio.be reçoit, à quelle fin, et comment les faire effacer.",
    identity: "L'éditeur du site est indiqué sur la page des informations légales.",
    identityLink: "Informations légales",
  },
} as const;

const sections: Record<Language, { title: string; body: string }[]> = {
  nl: [
    {
      title: "Verantwoordelijke",
      body: "Matisse Petereyns, Nova Digital Group, eenmanszaak, Hofstraat 20, 9160 Eksaarde. E-mail contact@codevio.be. Telefoon +32 493 39 85 13.",
    },
    {
      title: "Contactformulier",
      body: "Het formulier vraagt uw naam, e-mailadres, eventueel uw bedrijf, en een bericht. Dat is nodig om uw vraag te beantwoorden. Het bericht wordt als e-mail bezorgd bij contact@codevio.be, via de maildienst Resend. We verkopen de gegevens niet en zetten ze niet in een aparte klantenlijst.",
    },
    {
      title: "Bewaartermijn",
      body: "De mail blijft in de mailbox zolang de vraag of de verdere correspondentie dat nodig maakt. U kunt vragen om de mail te wissen.",
    },
    {
      title: "Taal en weergave",
      body: "Uw taalkeuze en het lichte of donkere thema blijven in uw browser. Die keuze wordt niet naar ons gestuurd. De site plaatst geen trackingcookies en gebruikt geen advertentienetwerk.",
    },
    {
      title: "Uw rechten",
      body: "U kunt inzage, verbetering of wissing vragen via contact@codevio.be. Een klacht kan bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel, gegevensbeschermingsautoriteit.be.",
    },
  ],
  en: [
    {
      title: "Controller",
      body: "Matisse Petereyns, Nova Digital Group, sole proprietorship, Hofstraat 20, 9160 Eksaarde, Belgium. Email contact@codevio.be. Phone +32 493 39 85 13.",
    },
    {
      title: "Contact form",
      body: "The form asks for your name, email address, optionally your company, and a message. That is needed to answer you. The message is delivered as email to contact@codevio.be, through the mail service Resend. We do not sell the data and we do not add it to a separate customer list.",
    },
    {
      title: "How long we keep it",
      body: "The email stays in the mailbox for as long as the question or the follow-up needs it. You can ask for the email to be deleted.",
    },
    {
      title: "Language and display",
      body: "Your language choice and the light or dark theme stay in your browser. That choice is not sent to us. The site does not set tracking cookies and does not use an ad network.",
    },
    {
      title: "Your rights",
      body: "You can ask for access, correction or deletion via contact@codevio.be. A complaint can go to the Belgian Data Protection Authority, Rue de la Presse 35, 1000 Brussels, gegevensbeschermingsautoriteit.be.",
    },
  ],
  fr: [
    {
      title: "Responsable",
      body: "Matisse Petereyns, Nova Digital Group, entreprise individuelle, Hofstraat 20, 9160 Eksaarde, Belgique. E-mail contact@codevio.be. Téléphone +32 493 39 85 13.",
    },
    {
      title: "Formulaire de contact",
      body: "Le formulaire demande votre nom, votre e-mail, éventuellement votre entreprise, et un message. C'est nécessaire pour répondre. Le message est livré par e-mail à contact@codevio.be, via le service Resend. Nous ne vendons pas les données et nous ne les ajoutons pas à une liste clients séparée.",
    },
    {
      title: "Durée de conservation",
      body: "L'e-mail reste dans la boîte aussi longtemps que la question ou la suite de la correspondance l'exige. Vous pouvez demander l'effacement.",
    },
    {
      title: "Langue et affichage",
      body: "Votre choix de langue et le thème clair ou sombre restent dans votre navigateur. Ce choix ne nous est pas envoyé. Le site ne place pas de cookies de suivi et n'utilise pas de réseau publicitaire.",
    },
    {
      title: "Vos droits",
      body: "Vous pouvez demander l'accès, la rectification ou l'effacement via contact@codevio.be. Une plainte peut être introduite auprès de l'Autorité de protection des données, Rue de la Presse 35, 1000 Bruxelles, gegevensbeschermingsautoriteit.be.",
    },
  ],
};

export default function Privacy() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <main className="min-h-screen">
      <Helmet>
        <title>{t.seo}</title>
        <meta name="description" content={t.description} />
      </Helmet>
      <section className="border-b border-border pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-secondary md:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <dl className="max-w-3xl border-t border-border">
            {sections[language].map((section) => (
              <div key={section.title} className="grid grid-cols-1 gap-2 border-b border-border py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="text-sm font-semibold text-secondary">{section.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{section.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
            {t.identity}{" "}
            <Link to="/juridisch" className="font-medium text-foreground hover:text-primary">
              {t.identityLink}
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
