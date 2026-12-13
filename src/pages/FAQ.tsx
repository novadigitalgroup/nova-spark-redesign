import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { FAQSection } from "@/components/FAQSection";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const FAQ = () => {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen">
      <SEOHead page="faq" />

      <section className="border-b border-border pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container">
          <div className="max-w-3xl border-l-4 border-primary pl-6">
            <h1 className="text-4xl font-bold tracking-tight text-secondary md:text-6xl">
              {language === "nl"
                ? "Veelgestelde vragen"
                : language === "fr"
                  ? "Questions fréquentes"
                  : "Frequently asked questions"}
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              {language === "nl"
                ? "Antwoorden over prijs, timing, SEO en wat er na lancering gebeurt."
                : language === "fr"
                  ? "Réponses sur le prix, le timing, le SEO et ce qui se passe après le lancement."
                  : "Answers about pricing, timing, SEO and what happens after launch."}
            </p>
          </div>
        </div>
      </section>

      <FAQSection showHeader={false} />

      <section className="border-t border-border bg-muted/30 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              {language === "nl"
                ? "Nog een vraag?"
                : language === "fr"
                  ? "Encore une question ?"
                  : "Still have a question?"}
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              {language === "nl"
                ? "Stuur een kort bericht. Je krijgt een duidelijk antwoord — zonder verplichtingen."
                : language === "fr"
                  ? "Envoyez un court message. Vous recevrez une réponse claire — sans engagement."
                  : "Send a short message. You'll get a clear answer — no obligation."}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <FlowHoverButton asChild size="lg" variant="default">
                <Link to="/contact">
                  {language === "nl" ? "Contacteer ons" : language === "fr" ? "Nous contacter" : "Contact us"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </FlowHoverButton>
              <FlowHoverButton asChild size="lg" variant="outline">
                <Link to="/pricing">
                  {language === "nl" ? "Bekijk prijzen" : language === "fr" ? "Voir les tarifs" : "See pricing"}
                </Link>
              </FlowHoverButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FAQ;
