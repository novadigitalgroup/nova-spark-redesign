import type { Language } from "@/lib/i18n/translations";

export type FaqItem = Record<Language, { q: string; a: string }>;

export const faqItems: FaqItem[] = [
  {
    nl: {
      q: "Hoeveel kost een website laten bouwen?",
      a: "De kosten variëren afhankelijk van de complexiteit en vereisten. We werken met vaste prijzen zodat je precies weet wat je betaalt. Contacteer ons voor een offerte.",
    },
    en: {
      q: "How much does it cost to build a website?",
      a: "The cost varies depending on complexity and requirements. We work with fixed pricing so you know exactly what you will pay. Contact us for a quote.",
    },
    fr: {
      q: "Combien coûte la création d'un site web?",
      a: "Le coût varie en fonction de la complexité et des exigences. Nous travaillons avec des prix fixes pour que vous sachiez exactement ce que vous paierez. Contactez-nous pour un devis.",
    },
  },
  {
    nl: {
      q: "Hoe lang duurt het voordat mijn website klaar is?",
      a: "Afhankelijk van het pakket: Starter in 2 werkdagen, Professional in 5 werkdagen, Business in 2 weken. Op maat hangt af van het project.",
    },
    en: {
      q: "How long does it take to build my website?",
      a: "Depending on the package: Starter in 2 business days, Professional in 5 business days, Business in 2 weeks. Custom timelines depend on the project.",
    },
    fr: {
      q: "Combien de temps faut-il pour construire mon site web?",
      a: "Selon le forfait : Starter en 2 jours ouvrables, Professionnel en 5 jours ouvrables, Business en 2 semaines. Sur mesure selon le projet.",
    },
  },
  {
    nl: {
      q: "Wat gebeurt er na lancering?",
      a: "We bieden voortdurende ondersteuning, updates en optimalisatieadviezen. Je bent nooit alleen na de lancering van je website.",
    },
    en: {
      q: "What happens after launch?",
      a: "We offer ongoing support, updates, and optimization suggestions. You are never alone after your website launches.",
    },
    fr: {
      q: "Que se passe-t-il après le lancement?",
      a: "Nous offrons un support continu, des mises à jour et des suggestions d'optimisation. Vous n'êtes jamais seul après le lancement de votre site.",
    },
  },
  {
    nl: {
      q: "Kan ik mijn website later updaten?",
      a: "Ja! De custom code betekent dat je website volledig van jou is. We kunnen je trainen of wijzigingen voor je implementeren.",
    },
    en: {
      q: "Can I update my website later?",
      a: "Yes! The custom code means your website is completely yours. We can train you or implement changes for you.",
    },
    fr: {
      q: "Puis-je mettre à jour mon site web plus tard?",
      a: "Oui! Le code personnalisé signifie que votre site est entièrement vôtre. Nous pouvons vous former ou mettre en œuvre des modifications pour vous.",
    },
  },
  {
    nl: {
      q: "Hoe zorgen jullie ervoor dat mijn website gevonden wordt?",
      a: "Elke website die we bouwen is SEO-klaar met technische optimalisaties, schema markup en best practices ingebouwd.",
    },
    en: {
      q: "How do you ensure my website gets found?",
      a: "Every website we build is SEO-ready with technical optimizations, schema markup, and best practices built-in.",
    },
    fr: {
      q: "Comment vous assurez-vous que mon site web est trouvé?",
      a: "Chaque site que nous construisons est prêt pour le référencement avec des optimisations techniques, un balisage de schéma et les meilleures pratiques intégrées.",
    },
  },
  {
    nl: {
      q: "Werken jullie ook voor KMO's en zelfstandigen?",
      a: "Ja. De meeste van onze klanten zijn KMO's, freelancers en lokale bedrijven in België. We houden de aanpak helder, de prijs vast en de oplevering realistisch.",
    },
    en: {
      q: "Do you also work with SMEs and freelancers?",
      a: "Yes. Most of our clients are SMEs, freelancers and local businesses in Belgium. We keep the process clear, pricing fixed and delivery realistic.",
    },
    fr: {
      q: "Travaillez-vous aussi avec des PME et indépendants?",
      a: "Oui. La plupart de nos clients sont des PME, freelances et entreprises locales en Belgique. Nous gardons le processus clair, le prix fixe et la livraison réaliste.",
    },
  },
];
