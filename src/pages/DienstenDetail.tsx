import { useParams, Link, Navigate } from "react-router-dom";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { diensten } from "@/data/diensten";

export default function DienstenDetail() {
  const { id } = useParams();
  const { language } = useLanguage();

  const service = diensten[id || ""];
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  const copy = {
    back: language === "nl" ? "Alle diensten" : language === "fr" ? "Tous les services" : "All services",
    audience: language === "nl" ? "Voor wie" : language === "fr" ? "Pour qui" : "Who it's for",
    gets: language === "nl" ? "Wat u krijgt" : language === "fr" ? "Ce que vous recevez" : "What you get",
    steps: language === "nl" ? "Hoe het verloopt" : language === "fr" ? "Comment ça se passe" : "How it goes",
    quote: language === "nl" ? "Offerte aanvragen" : language === "fr" ? "Demander un devis" : "Request a quote",
    pricing: language === "nl" ? "Bekijk prijzen" : language === "fr" ? "Voir les prix" : "View pricing",
    aside: language === "nl" ? "Vrijblijvend. Voor we starten weet u wat het kost en hoe lang het duurt." : language === "fr" ? "Sans engagement. Avant de commencer, vous savez le coût et la durée." : "No obligation. Before we start you know the cost and how long it takes.",
  };

  return (
    <main className="min-h-screen">
      <SEOHead page="services" />
      <Navbar />

      <section className="border-b border-border pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {copy.back}
          </Link>
          <div className="mt-8 flex items-center gap-3 text-primary">
            <Icon className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-widest">
              {language === "nl" ? "Diensten" : language === "fr" ? "Services" : "Services"}
            </span>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-secondary md:text-5xl">
            {service.title[language]}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {service.subtitle[language]}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-5">
              {service.paragraphs[language].map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="mb-3 mt-12 text-xl font-bold tracking-tight text-secondary">{copy.audience}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{service.audience[language]}</p>

            <h2 className="mb-2 mt-12 text-xl font-bold tracking-tight text-secondary">{copy.gets}</h2>
            <ul className="border-t border-border">
              {service.deliverables.map((row) => (
                <li key={row.title.nl} className="grid grid-cols-1 gap-1 border-b border-border py-4 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
                  <span className="text-sm font-semibold text-secondary">{row.title[language]}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{row.detail[language]}</span>
                </li>
              ))}
            </ul>

            <h2 className="mb-2 mt-12 text-xl font-bold tracking-tight text-secondary">{copy.steps}</h2>
            <ol className="border-t border-border">
              {service.steps.map((step, index) => (
                <li key={step.title.nl} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-border py-4">
                  <span className="text-xs font-semibold tabular-nums tracking-widest text-primary pt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-secondary">{step.title[language]}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail[language]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="h-fit rounded-lg border border-border p-6 lg:col-span-4 lg:col-start-9 lg:sticky lg:top-28">
            <dl className="divide-y divide-border border-b border-border">
              {service.facts.map((fact) => (
                <div key={fact.title.nl} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">{fact.title[language]}</dt>
                  <dd className="text-right text-sm font-semibold text-secondary">{fact.detail[language]}</dd>
                </div>
              ))}
            </dl>
            <p className="my-5 text-sm leading-relaxed text-muted-foreground">{copy.aside}</p>
            <div className="flex flex-col gap-3">
              <FlowHoverButton asChild className="w-full" icon={<ArrowRight className="h-4 w-4" />}>
                <Link to="/contact">{copy.quote}</Link>
              </FlowHoverButton>
              {service.showPricing ? (
                <FlowHoverButton asChild variant="outline" className="w-full">
                  <Link to="/pricing">{copy.pricing}</Link>
                </FlowHoverButton>
              ) : null}
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
