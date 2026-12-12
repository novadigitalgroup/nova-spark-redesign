import { Link } from "react-router-dom";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";

export function CTASection() {
  const { language } = useLanguage();
  const t = translations.cta;

  return (
    <section className="bg-accent py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl">
          <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-[hsl(217_32%_12%)] md:text-5xl">
            {t.title[language]}
          </h2>
          <p className="mb-10 text-lg leading-relaxed text-[hsl(217_32%_12%)]/75">
            {t.subtitle[language]}
          </p>

          <FlowHoverButton
            asChild
            variant="outline"
            icon={<ArrowRight className="h-5 w-5" />}
            className="border-transparent bg-[hsl(217_32%_12%)] text-white hover:text-white"
          >
            <Link to="/contact">{t.button[language]}</Link>
          </FlowHoverButton>
        </div>
      </div>
    </section>
  );
}
