import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { Footer } from "@/components/Footer";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const ThankYou = () => {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen">
      <SEOHead page="thankYou" />

      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="pointer-events-none absolute top-1/4 right-[8%] h-[400px] w-[400px] rounded-full bg-primary/[0.06] blur-[120px]" />
        <div className="container relative z-10">
          <div className="mx-auto max-w-xl text-center">
            <div className="relative mb-8 inline-flex items-center justify-center">
              <div className="absolute inset-0 h-20 w-20 animate-ping rounded-full bg-primary/10" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-secondary md:text-5xl">
              {language === "nl"
                ? "Bedankt voor je bericht"
                : language === "fr"
                  ? "Merci pour votre message"
                  : "Thanks for your message"}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {language === "nl"
                ? "We hebben je aanvraag ontvangen en reageren meestal binnen 24 uur op werkdagen."
                : language === "fr"
                  ? "Nous avons bien reçu votre demande et répondons généralement sous 24 heures les jours ouvrables."
                  : "We've received your request and usually reply within 24 hours on business days."}
            </p>

            <div className="mt-10 rounded-lg border border-border bg-background p-6 text-left">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-secondary">
                    {language === "nl"
                      ? "Check ook je inbox"
                      : language === "fr"
                        ? "Vérifiez aussi votre boîte mail"
                        : "Check your inbox too"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {language === "nl"
                      ? "Antwoord komt van contact@codevio.be. Niets gezien? Kijk even in spam."
                      : language === "fr"
                        ? "La réponse viendra de contact@codevio.be. Rien reçu ? Vérifiez les spams."
                        : "Replies come from contact@codevio.be. Nothing yet? Check spam."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <FlowHoverButton asChild size="lg" variant="default">
                <Link to="/">
                  {language === "nl" ? "Terug naar home" : language === "fr" ? "Retour à l'accueil" : "Back to home"}
                </Link>
              </FlowHoverButton>
              <FlowHoverButton asChild size="lg" variant="outline">
                <Link to="/work">
                  {language === "nl" ? "Bekijk portfolio" : language === "fr" ? "Voir le portfolio" : "View portfolio"}
                  <ArrowRight className="ml-2 h-4 w-4" />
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

export default ThankYou;
