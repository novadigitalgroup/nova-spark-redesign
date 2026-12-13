import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/CTASection";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";
import { SEOHead } from "@/components/SEOHead";
import { VEYRO_DOWNLOAD_URL } from "@/data/portfolio";
import { Download } from "lucide-react";

type ProjectMeta = {
  id: string;
  year: string;
  color: string;
  image: string;
  imageClass?: string;
  downloadUrl?: string;
  downloadLabelKey?: "veyro";
};

const projects: ProjectMeta[] = [
  {
    id: "nova-studio",
    year: "2024",
    color: "bg-muted/40",
    image: "/portfolio/codevio-website.jpg",
    imageClass: "object-cover object-top p-0",
  },
  {
    id: "veyro",
    year: "2026",
    color: "bg-slate-900/90",
    image: "/portfolio/veyro-browser.jpg",
    imageClass: "object-cover object-top p-0",
    downloadUrl: VEYRO_DOWNLOAD_URL,
    downloadLabelKey: "veyro",
  },
  { id: "codeviobox", year: "2025", color: "bg-amber-600/10", image: "/codeviobox.svg" },
  { id: "novail", year: "2025", color: "bg-violet-500/10", image: "/novail.svg" },
  { id: "powerplan-app", year: "2025", color: "bg-emerald-500/10", image: "/powerplan.svg" },
  { id: "sleepreset-app", year: "2023", color: "bg-amber-500/10", image: "/sleepreset.svg" },
  { id: "advanced-notes", year: "2023", color: "bg-slate-500/10", image: "/advanced-notes.svg" },
];

const Work = () => {
  const { language } = useLanguage();
  const t = translations.work;
  const p = translations.portfolio.projects;

  const projectData = [
    {
      ...projects[0],
      title: p.novaStudio.title[language],
      category: "Web Design & Development",
      problem: t.projects.novaStudio.problem[language],
      solution: t.projects.novaStudio.solution[language],
      value: t.projects.novaStudio.value[language],
    },
    {
      ...projects[1],
      title: p.veyro.title[language],
      category: p.veyro.category[language],
      problem: t.projects.veyro.problem[language],
      solution: t.projects.veyro.solution[language],
      value: t.projects.veyro.value[language],
      downloadLabel: p.veyro.download[language],
    },
    {
      ...projects[2],
      title: p.codevioBox.title[language],
      category: p.codevioBox.category[language],
      problem: t.projects.codevioBox.problem[language],
      solution: t.projects.codevioBox.solution[language],
      value: t.projects.codevioBox.value[language],
    },
    {
      ...projects[3],
      title: p.novail.title[language],
      category: p.novail.category[language],
      problem: t.projects.novail.problem[language],
      solution: t.projects.novail.solution[language],
      value: t.projects.novail.value[language],
    },
    {
      ...projects[4],
      title: p.powerPlan.title[language],
      category: p.powerPlan.category[language],
      problem: t.projects.powerPlan.problem[language],
      solution: t.projects.powerPlan.solution[language],
      value: t.projects.powerPlan.value[language],
    },
    {
      ...projects[5],
      title: p.sleepReset.title[language],
      category: p.sleepReset.category[language],
      problem: t.projects.sleepReset.problem[language],
      solution: t.projects.sleepReset.solution[language],
      value: t.projects.sleepReset.value[language],
    },
    {
      ...projects[6],
      title: t.projects.advancedNotes.title[language],
      category: t.projects.advancedNotes.category[language],
      problem: t.projects.advancedNotes.problem[language],
      solution: t.projects.advancedNotes.solution[language],
      value: t.projects.advancedNotes.value[language],
    },
  ];

  return (
    <main className="min-h-screen">
      <SEOHead page="work" />
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 border-b border-border">
        <div className="container">
          <div className="max-w-3xl border-l-4 border-primary pl-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{t.title[language]}</h1>
            <p className="mt-6 text-xl text-muted-foreground">{t.subtitle[language]}</p>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container">
          <div className="space-y-32">
            {projectData.map((project, index) => (
              <article key={project.id} id={project.id} className="scroll-mt-32 pb-24 border-b border-border last:border-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div
                      className={`aspect-[4/3] ${project.color} rounded-md flex items-center justify-center overflow-hidden border border-border/20`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full ${project.imageClass ?? "object-contain p-8"}`}
                      />
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-4 text-sm text-primary font-medium mb-6 uppercase tracking-wider">
                      <span>{project.category}</span>
                      <span>•</span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-8">{project.title}</h2>
                    <div className="space-y-8">
                      <div className="border-l-4 border-primary pl-6">
                        <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-3">{t.problem[language]}</h3>
                        <p className="text-foreground leading-relaxed">{project.problem}</p>
                      </div>
                      <div className="border-l-4 border-primary pl-6">
                        <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-3">{t.solution[language]}</h3>
                        <p className="text-foreground leading-relaxed">{project.solution}</p>
                      </div>
                      <div className="border-l-4 border-primary pl-6">
                        <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-3">{t.value[language]}</h3>
                        <p className="text-foreground leading-relaxed">{project.value}</p>
                      </div>
                    </div>
                    {"downloadUrl" in project && project.downloadUrl && (
                      <a
                        href={project.downloadUrl}
                        download
                        className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        <Download className="h-4 w-4" />
                        {"downloadLabel" in project ? project.downloadLabel : "Download"}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
      <Footer />
    </main>
  );
};

export default Work;
