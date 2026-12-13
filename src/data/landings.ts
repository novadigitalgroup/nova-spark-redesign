import type { Language } from "@/lib/i18n/translations";

export type LandingCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  bulletsTitle: string;
  bullets: string[];
  cta: string;
  secondaryCta: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
};

export type LandingPageData = {
  slug: string;
  copy: Record<Language, LandingCopy>;
};

export const landingPages: LandingPageData[] = [
  {
    slug: "websites-voor-kmo",
    copy: {
      nl: {
        eyebrow: "Voor KMO's & zelfstandigen",
        title: "Websites voor KMO's die klanten moeten opleveren",
        subtitle:
          "Geen eindeloze trajecten of onduidelijke uurtarieven. Codevio bouwt snelle, duidelijke websites voor Belgische KMO's — met vaste prijs en oplevering in 2 dagen tot 2 weken.",
        bulletsTitle: "Wat je krijgt",
        bullets: [
          "Vaste prijs vooraf, geen verrassingen",
          "Mobiel-eerst ontwerp dat professioneel aanvoelt",
          "SEO-basis zodat je lokaal gevonden wordt",
          "Hosting & onderhoud als je dat wilt meenemen",
        ],
        cta: "Vraag een offerte",
        secondaryCta: "Bekijk prijzen",
        seoTitle: "Websites voor KMO's | Vaste prijs | Codevio België",
        seoDescription:
          "Professionele websites voor KMO's en zelfstandigen in België. ✓ Vaste prijs ✓ 2 dagen tot 2 weken ✓ SEO & hosting. Start met Codevio.",
        seoKeywords:
          "websites voor kmo, website laten maken kmo, webdesign zelfstandigen, website bedrijf België, vaste prijs website",
      },
      en: {
        eyebrow: "For SMEs & freelancers",
        title: "Websites for SMEs that need to bring in customers",
        subtitle:
          "No endless projects or vague hourly rates. Codevio builds fast, clear websites for Belgian SMEs — fixed price, delivered in weeks.",
        bulletsTitle: "What you get",
        bullets: [
          "Fixed price upfront, no surprises",
          "Mobile-first design that feels professional",
          "SEO foundation so you can be found locally",
          "Hosting & maintenance if you want it included",
        ],
        cta: "Request a quote",
        secondaryCta: "See pricing",
        seoTitle: "Websites for SMEs | Fixed price | Codevio Belgium",
        seoDescription:
          "Professional websites for SMEs and freelancers in Belgium. ✓ Fixed price ✓ 2 days to 2 weeks ✓ SEO & hosting. Start with Codevio.",
        seoKeywords:
          "websites for smes, website for small business Belgium, web design freelancers, fixed price website",
      },
      fr: {
        eyebrow: "Pour PME & indépendants",
        title: "Sites web pour PME qui doivent amener des clients",
        subtitle:
          "Pas de projets sans fin ni tarifs horaires flous. Codevio crée des sites rapides et clairs pour les PME belges — prix fixe, livré en semaines.",
        bulletsTitle: "Ce que vous obtenez",
        bullets: [
          "Prix fixe dès le départ, sans surprises",
          "Design mobile-first et professionnel",
          "Base SEO pour être trouvé localement",
          "Hébergement & maintenance si vous le souhaitez",
        ],
        cta: "Demander un devis",
        secondaryCta: "Voir les tarifs",
        seoTitle: "Sites web pour PME | Prix fixe | Codevio Belgique",
        seoDescription:
          "Sites professionnels pour PME et indépendants en Belgique. ✓ Prix fixe ✓ 2 jours à 2 semaines ✓ SEO & hébergement. Démarrez avec Codevio.",
        seoKeywords:
          "sites web pme, création site pme Belgique, design web indépendants, site prix fixe",
      },
    },
  },
  {
    slug: "webdesign-oost-vlaanderen",
    copy: {
      nl: {
        eyebrow: "Webdesign Oost-Vlaanderen",
        title: "Webdesign vanuit Eksaarde, voor heel Oost-Vlaanderen",
        subtitle:
          "Lokale partner, moderne websites. Codevio helpt bedrijven in Lokeren, Gent, Dendermonde en omgeving aan een site die er goed uitziet én converteert.",
        bulletsTitle: "Waarom lokaal bij Codevio",
        bullets: [
          "Persoonlijk contact, geen callcenter",
          "Gebaseerd in Eksaarde (Oost-Vlaanderen)",
          "Duidelijke planning en vaste prijs",
          "Nederlands (en EN/FR) — zoals jij werkt",
        ],
        cta: "Plan een gesprek",
        secondaryCta: "Bekijk ons werk",
        seoTitle: "Webdesign Oost-Vlaanderen | Eksaarde & omgeving | Codevio",
        seoDescription:
          "Webdesign bureau in Oost-Vlaanderen (Eksaarde). Websites voor lokale bedrijven in Lokeren, Gent en omgeving. Vaste prijs, snelle oplevering.",
        seoKeywords:
          "webdesign oost-vlaanderen, website laten maken lokeren, webdesign eksaarde, webbureau gent, website oost-vlaanderen",
      },
      en: {
        eyebrow: "Web design East Flanders",
        title: "Web design from Eksaarde, across East Flanders",
        subtitle:
          "A local partner with modern websites. Codevio helps businesses in Lokeren, Ghent, Dendermonde and nearby get a site that looks sharp and converts.",
        bulletsTitle: "Why go local with Codevio",
        bullets: [
          "Personal contact, no call centre",
          "Based in Eksaarde (East Flanders)",
          "Clear timeline and fixed pricing",
          "Dutch (plus EN/FR) — how you work",
        ],
        cta: "Book a call",
        secondaryCta: "See our work",
        seoTitle: "Web design East Flanders | Eksaarde & area | Codevio",
        seoDescription:
          "Web design studio in East Flanders (Eksaarde). Websites for local businesses in Lokeren, Ghent and surroundings. Fixed price, fast delivery.",
        seoKeywords:
          "web design east flanders, website lokeren, web design eksaarde, web agency ghent",
      },
      fr: {
        eyebrow: "Design web Flandre orientale",
        title: "Design web depuis Eksaarde, partout en Flandre orientale",
        subtitle:
          "Partenaire local, sites modernes. Codevio aide les entreprises à Lokeren, Gand, Termonde et alentours à obtenir un site soigné qui convertit.",
        bulletsTitle: "Pourquoi Codevio en local",
        bullets: [
          "Contact personnel, pas de call center",
          "Basé à Eksaarde (Flandre orientale)",
          "Planning clair et prix fixe",
          "Néerlandais (et EN/FR) — comme vous travaillez",
        ],
        cta: "Planifier un appel",
        secondaryCta: "Voir nos projets",
        seoTitle: "Design web Flandre orientale | Eksaarde | Codevio",
        seoDescription:
          "Studio de design web en Flandre orientale (Eksaarde). Sites pour entreprises locales à Lokeren, Gand et environs. Prix fixe, livraison rapide.",
        seoKeywords:
          "design web flandre orientale, site lokeren, design web eksaarde, agence web gand",
      },
    },
  },
];

export function getLandingBySlug(slug: string): LandingPageData | undefined {
  return landingPages.find((page) => page.slug === slug);
}
