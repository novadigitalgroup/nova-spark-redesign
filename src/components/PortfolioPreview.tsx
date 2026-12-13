import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";
import { VEYRO_SITE_URL } from "@/data/portfolio";

export function PortfolioPreview() {
  const { language } = useLanguage();
  const t = translations.portfolio;

  const projects = [
    {
      id: "nova-studio",
      title: t.projects.novaStudio.title[language],
      category: t.projects.novaStudio.category[language],
      description: t.projects.novaStudio.description[language],
      image: "/portfolio/codevio-website.jpg",
      imageClass: "object-cover object-top p-0",
    },
    {
      id: "veyro",
      title: t.projects.veyro.title[language],
      category: t.projects.veyro.category[language],
      description: t.projects.veyro.description[language],
      image: "/portfolio/veyro-browser.jpg",
      imageClass: "object-cover object-top p-0",
      siteUrl: VEYRO_SITE_URL,
      siteLabel: t.projects.veyro.visit[language],
    },
    {
      id: "codeviobox",
      title: t.projects.codevioBox.title[language],
      category: t.projects.codevioBox.category[language],
      description: t.projects.codevioBox.description[language],
      image: "/codeviobox.svg",
      imageClass: "object-contain p-8",
    },
  ];

  return (
    <section className="section-padding bg-background hidden md:block">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-secondary mb-3">
              {t.title[language]}
            </h2>
            <p className="text-muted-foreground max-w-lg">
              {t.subtitle[language]}
            </p>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all shrink-0"
          >
            {t.viewAll[language]}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-border hover:border-primary/30 transition-all duration-300"
            >
              <Link to={`/work#${project.id}`} className="aspect-[4/3] bg-muted/30 overflow-hidden flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ${project.imageClass}`}
                />
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <Link to={`/work#${project.id}`}>
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-lg font-bold text-secondary mt-1 mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                </Link>
                {project.siteUrl && (
                  <a
                    href={project.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {project.siteLabel}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
