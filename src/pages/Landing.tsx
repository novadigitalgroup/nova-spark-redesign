import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { FlowHoverButton } from "@/components/ui/flow-hover-button";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { getLandingBySlug } from "@/data/landings";

const Landing = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "");
  const { language } = useLanguage();
  const landing = getLandingBySlug(slug);

  if (!landing) {
    return <Navigate to="/" replace />;
  }

  const t = landing.copy[language];
  const secondaryHref = landing.slug === "webdesign-oost-vlaanderen" ? "/work" : "/pricing";

  return (
    <main className="min-h-screen">
      <SEOHead
        title={t.seoTitle}
        description={t.seoDescription}
        keywords={t.seoKeywords}
        path={`/${landing.slug}`}
      />

      <section className="border-b border-border pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container">
          <div className="max-w-3xl border-l-4 border-primary pl-6">
            <p className="mb-4 text-sm font-medium uppercase tracking-wide text-primary">{t.eyebrow}</p>
            <h1 className="text-4xl font-bold tracking-tight text-secondary md:text-6xl">{t.title}</h1>
            <p className="mt-6 text-xl text-muted-foreground">{t.subtitle}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <FlowHoverButton asChild variant="default" size="lg">
                <Link to="/contact">
                  {t.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </FlowHoverButton>
              <FlowHoverButton asChild variant="outline" size="lg">
                <Link to={secondaryHref}>{t.secondaryCta}</Link>
              </FlowHoverButton>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-16">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="mb-8 text-3xl font-bold text-secondary md:text-4xl">{t.bulletsTitle}</h2>
            <ul className="space-y-4">
              {t.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-muted-foreground leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
};

export default Landing;
