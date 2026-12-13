import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PackageSelect } from "@/components/PackageSelect";
import { useToast } from "@/hooks/use-toast";
import { Send, Mail, MapPin, Clock, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";
import { SEOHead } from "@/components/SEOHead";
import { ScrollReveal } from "@/components/ScrollReveal";
import { formatPackageLabel, getPackageById, type PackageId } from "@/data/packages";

const Contact = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { language } = useLanguage();
  const t = translations.contact;

  const selectedPackage = useMemo(
    () => getPackageById(searchParams.get("pakket")),
    [searchParams]
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const clearPackage = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("pakket");
    setSearchParams(next, { replace: true });
  };

  const setPackage = (id: PackageId | "") => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("pakket", id);
    else next.delete("pakket");
    setSearchParams(next, { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    const packageLabel = selectedPackage
      ? formatPackageLabel(selectedPackage, language)
      : null;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company || null,
          message: formData.message,
          package: packageLabel,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const serverError = typeof data.error === "string" ? data.error : "";
        if (serverError.includes("RESEND_API_KEY") || response.status === 503) {
          throw new Error(
            language === "nl"
              ? "Bericht kon niet worden verzonden: e-mail is niet geconfigureerd. Voeg RESEND_API_KEY toe aan je .env (lokaal) of Vercel Environment Variables (live)."
              : language === "fr"
                ? "Message non envoyé : e-mail non configuré. Ajoutez RESEND_API_KEY dans .env (local) ou Vercel Environment Variables (prod)."
                : "Message not sent: email is not configured. Add RESEND_API_KEY to your .env (local) or Vercel Environment Variables (live)."
          );
        }
        throw new Error(serverError || t.toast.errorDesc[language]);
      }

      setFormData({ name: "", email: "", company: "", message: "" });
      setFormError(null);
      navigate("/bedankt");
    } catch (err) {
      console.error("Contact form submission error:", err);
      const message = err instanceof Error ? err.message : t.toast.errorDesc[language];
      setFormError(message);
      toast({
        title: t.toast.errorTitle[language],
        description: message,
        variant: "destructive",
        duration: 15000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      <SEOHead page="contact" />
      <section className="relative overflow-hidden pt-32 pb-0 md:pt-40">
        <div className="pointer-events-none absolute top-1/4 right-[5%] h-[450px] w-[450px] rounded-full bg-primary/[0.06] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-[10%] h-[300px] w-[300px] rounded-full bg-primary/[0.04] blur-[100px]" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="pb-16 lg:sticky lg:top-40 md:pb-24">
              <ScrollReveal>
                <p className="mb-6 text-sm font-medium uppercase tracking-wide text-primary">
                  {language === "nl" ? "Neem Contact Op" : language === "fr" ? "Contactez-Nous" : "Get In Touch"}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={50}>
                <h1 className="mb-6 text-4xl font-bold leading-[0.95] tracking-tight text-secondary md:text-5xl lg:text-6xl">
                  {t.title[language]}
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <p className="mb-12 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  {t.subtitle[language]}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="mb-12 space-y-6">
                  <a
                    href="mailto:contact@codevio.be"
                    className="group flex items-center gap-4 text-foreground transition-colors hover:text-primary"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.info.email[language]}
                      </p>
                      <p className="font-semibold">contact@codevio.be</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.info.location[language]}
                      </p>
                      <p className="font-semibold text-foreground">{t.info.locationValue[language]}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.info.responseTime[language]}
                      </p>
                      <p className="font-semibold text-foreground">{t.info.responseTimeValue[language]}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="border-t border-border pt-8">
                  <p className="mb-5 text-sm font-semibold text-secondary">{t.info.whatHappens[language]}</p>
                  <div className="space-y-3">
                    {[t.info.step1[language], t.info.step2[language], t.info.step3[language]].map((step, i) => (
                      <div key={step} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {i + 1}
                        </span>
                        <span className="text-sm text-muted-foreground">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="pb-16 md:pb-24">
              <ScrollReveal delay={200}>
                <div className="rounded-2xl border border-border bg-background p-8 shadow-lg md:p-10 lg:p-12">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-secondary">
                      {language === "nl"
                        ? "Stuur ons een bericht"
                        : language === "fr"
                          ? "Envoyez-nous un message"
                          : "Send us a message"}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {language === "nl"
                        ? "Velden met * zijn verplicht"
                        : language === "fr"
                          ? "Les champs avec * sont obligatoires"
                          : "Fields marked with * are required"}
                    </p>
                  </div>

                  {selectedPackage && (
                    <div className="mb-6 flex items-start justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-primary">
                          {language === "nl"
                            ? "Gekozen pakket"
                            : language === "fr"
                              ? "Forfait choisi"
                              : "Selected package"}
                        </p>
                        <p className="mt-1 font-semibold text-secondary">
                          {formatPackageLabel(selectedPackage, language)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={clearPackage}
                        className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                        aria-label={
                          language === "nl"
                            ? "Pakket wissen"
                            : language === "fr"
                              ? "Effacer le forfait"
                              : "Clear package"
                        }
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="mb-6 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{t.toast.errorTitle[language]}</p>
                          <p className="mt-1 leading-relaxed">{formError}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormError(null)}
                          className="rounded-md p-1 text-destructive/70 transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label="Close"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-package" className="text-sm font-semibold text-foreground">
                        {language === "nl" ? "Pakket" : language === "fr" ? "Forfait" : "Package"}
                      </label>
                      <PackageSelect
                        id="contact-package"
                        value={selectedPackage?.id ?? ""}
                        onChange={setPackage}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className={`text-sm font-semibold transition-colors duration-200 ${
                          focusedField === "name" ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {t.form.name[language]}
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        placeholder={t.form.namePlaceholder[language]}
                        required
                        onChange={handleChange}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        className="h-12 border-border bg-muted/30 transition-all focus:border-primary/50 focus:bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className={`text-sm font-semibold transition-colors duration-200 ${
                          focusedField === "email" ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {t.form.email[language]}
                      </label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        placeholder={t.form.emailPlaceholder[language]}
                        required
                        onChange={handleChange}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className="h-12 border-border bg-muted/30 transition-all focus:border-primary/50 focus:bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-company"
                        className={`text-sm font-semibold transition-colors duration-200 ${
                          focusedField === "company" ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {t.form.company[language]}
                      </label>
                      <Input
                        id="contact-company"
                        name="company"
                        value={formData.company}
                        placeholder={t.form.companyPlaceholder[language]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("company")}
                        onBlur={() => setFocusedField(null)}
                        className="h-12 border-border bg-muted/30 transition-all focus:border-primary/50 focus:bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-message"
                        className={`text-sm font-semibold transition-colors duration-200 ${
                          focusedField === "message" ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {t.form.message[language]}
                      </label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        placeholder={
                          selectedPackage
                            ? language === "nl"
                              ? `Vertel kort over je project voor het ${selectedPackage.name.nl}-pakket…`
                              : language === "fr"
                                ? `Parlez brièvement de votre projet pour le forfait ${selectedPackage.name.fr}…`
                                : `Briefly describe your project for the ${selectedPackage.name.en} package…`
                            : t.form.messagePlaceholder[language]
                        }
                        required
                        onChange={handleChange}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => setFocusedField(null)}
                        className="min-h-[140px] resize-none border-border bg-muted/30 transition-all focus:border-primary/50 focus:bg-background"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 h-13 w-full rounded-lg bg-primary text-base font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t.form.sending[language]}
                        </span>
                      ) : (
                        <>
                          {t.form.submit[language]}
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="mt-6 text-center text-sm text-muted-foreground">
                    {language === "nl" ? (
                      <>
                        Liever eerst lezen? Bekijk de{" "}
                        <Link to="/faq" className="font-medium text-foreground hover:text-primary">
                          veelgestelde vragen
                        </Link>
                        .
                      </>
                    ) : language === "fr" ? (
                      <>
                        Préférez d'abord lire ? Voir la{" "}
                        <Link to="/faq" className="font-medium text-foreground hover:text-primary">
                          FAQ
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        Prefer to read first? Check the{" "}
                        <Link to="/faq" className="font-medium text-foreground hover:text-primary">
                          FAQ
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contact;
