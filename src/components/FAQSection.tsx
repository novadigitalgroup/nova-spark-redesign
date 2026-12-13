import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { faqItems } from "@/data/faq";

export function FAQSection({
  showHeader = true,
  showPageLink = false,
}: {
  showHeader?: boolean;
  showPageLink?: boolean;
}) {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-background">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          {showHeader && (
            <>
              <h2 className="mb-4 text-center text-4xl font-bold tracking-tight md:text-5xl">
                {language === "nl"
                  ? "Veel Gestelde Vragen"
                  : language === "fr"
                    ? "Questions Fréquemment Posées"
                    : "Frequently Asked Questions"}
              </h2>
              <p className="mb-16 text-center text-lg text-muted-foreground">
                {language === "nl"
                  ? "Vind antwoorden op veelgestelde vragen"
                  : language === "fr"
                    ? "Trouvez des réponses aux questions fréquemment posées"
                    : "Find answers to your questions"}
              </p>
            </>
          )}

          <div className={`space-y-4 ${showHeader ? "" : "pt-4"}`}>
            {faqItems.map((faq, index) => (
              <button
                key={faq.nl.q}
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left"
              >
                <div className="overflow-hidden rounded-lg border border-border/30 transition-colors hover:border-primary/40">
                  <div className="flex items-center justify-between bg-background/60 p-6 transition-colors hover:bg-background">
                    <h3 className="pr-4 text-lg font-bold text-secondary">{faq[language].q}</h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {openIndex === index && (
                    <div className="border-t border-border/20 bg-primary/5 px-6 py-4">
                      <p className="leading-relaxed text-muted-foreground">{faq[language].a}</p>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {showPageLink && (
            <p className="mt-10 text-center">
              <Link to="/faq" className="text-sm font-medium text-foreground hover:text-primary">
                {language === "nl"
                  ? "Bekijk alle vragen →"
                  : language === "fr"
                    ? "Voir toutes les questions →"
                    : "View all questions →"}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
