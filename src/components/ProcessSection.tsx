import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";

export function ProcessSection() {
  const { language } = useLanguage();
  const t = translations.process;

  const steps = [
    { number: "01", title: t.discover.title[language], description: t.discover.description[language] },
    { number: "02", title: t.design.title[language], description: t.design.description[language] },
    { number: "03", title: t.build.title[language], description: t.build.description[language] },
    { number: "04", title: t.launch.title[language], description: t.launch.description[language] },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary mb-3">
            {t.title[language]}
          </h2>
          <p className="text-muted-foreground">
            {t.subtitle[language]}
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-lg overflow-hidden">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col p-6 md:p-8 border-border border-b last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xs font-semibold tabular-nums tracking-widest text-primary">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden />
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
