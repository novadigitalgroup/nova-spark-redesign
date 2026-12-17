import type { Language } from "@/lib/i18n/translations";

type Trio = Record<Language, string>;

const t = (nl: string, en: string, fr: string): Trio => ({ nl, en, fr });

export const veyroCopy = {
  nav: {
    promises: t("Beloftes", "Promises", "Promesses"),
    system: t("Systeem", "System", "Système"),
    demo: t("Live demo", "Live demo", "Démo live"),
    faq: t("FAQ", "FAQ", "FAQ"),
  },
  download: t("Download", "Download", "Télécharger"),
  downloadMac: t("Download voor Mac", "Download for Mac", "Télécharger pour Mac"),
  heroKicker: t("Een browser van Codevio", "A browser by Codevio", "Un navigateur par Codevio"),
  heroTitle: t(
    "Gebouwd voor snelheid.\nGemaakt voor jou.",
    "Built for speed.\nMade for you.",
    "Conçu pour la vitesse.\nFait pour vous.",
  ),
  heroLead: t(
    "Veyro is een Chromium-browser voor Mac: snel, privé en volledig van jou — van de eerste tab tot je hele werkruimte.",
    "Veyro is a Chromium browser for Mac: fast, private, and entirely yours — from the first tab to your whole workspace.",
    "Veyro est un navigateur Chromium pour Mac : rapide, privé et entièrement à vous — du premier onglet à tout votre espace.",
  ),
  customize: t("Personaliseer live", "Customize live", "Personnaliser en direct"),
  caption: t(
    "Live preview · Druk op P en W om van werkruimte te wisselen.",
    "Live preview · Press P and W to switch workspaces.",
    "Aperçu live · Appuyez sur P et W pour changer d’espace.",
  ),
  promisesTitle: t("Zeven beloftes.", "Seven promises.", "Sept promesses."),
  promisesLead: t(
    "Geen feature-lijst om te scannen. Een browser die zo aanvoelt.",
    "Not a spec sheet. A browser that feels like this.",
    "Pas une fiche technique. Un navigateur qui se ressent ainsi.",
  ),
  promises: [
    {
      title: t("Prestaties zonder compromis", "Performance without compromise", "La performance sans compromis"),
      body: t(
        "Een snelle, responsieve browser met vloeiende interacties en efficiënt gebruik van systeembronnen.",
        "A fast, responsive browser with fluid interactions and efficient use of system resources.",
        "Un navigateur rapide et réactif, aux interactions fluides et à l’usage mesuré des ressources.",
      ),
    },
    {
      title: t("Jouw browser. Jouw regels.", "Your browser. Your rules.", "Votre navigateur. Vos règles."),
      body: t(
        "Uitgebreide personalisatie van thema’s, tabbladen, menu’s, werkbalken, sneltoetsen en de volledige interface.",
        "Deep customization of themes, tabs, menus, toolbars, shortcuts and the entire interface.",
        "Personnalisation poussée des thèmes, onglets, menus, barres, raccourcis et de toute l’interface.",
      ),
    },
    {
      title: t("Privacy by design", "Privacy by design", "Confidentialité dès la conception"),
      body: t(
        "Controle over trackers, cookies, advertenties, machtigingen en persoonlijke gegevens.",
        "Control over trackers, cookies, ads, permissions and personal data.",
        "Le contrôle des traceurs, cookies, publicités, autorisations et données personnelles.",
      ),
    },
    {
      title: t("Slimmer werken", "A smarter way to work", "Une façon plus intelligente de travailler"),
      body: t(
        "Workspaces, verticale tabbladen, tabgroepen, split-screen en geïntegreerde productiviteitstools.",
        "Workspaces, vertical tabs, tab groups, split screen and built-in productivity tools.",
        "Espaces, onglets verticaux, groupes, écran partagé et outils de productivité intégrés.",
      ),
    },
    {
      title: t("Ontworpen om anders te voelen", "Designed to feel different", "Conçu pour se sentir différent"),
      body: t(
        "Een premium interface met verfijnde animaties, moderne visuele effecten en aandacht voor elk detail.",
        "A premium interface with refined motion, modern visual effects and care in every detail.",
        "Une interface premium, des animations soignées, des effets modernes et le souci du détail.",
      ),
    },
    {
      title: t("Altijd in beweging", "Always evolving", "Toujours en évolution"),
      body: t(
        "Nieuwe lagen, stiller en scherper, zonder dat je browser een ander product wordt.",
        "New layers, quieter and sharper, without turning your browser into a different product.",
        "De nouvelles couches, plus calmes et plus nettes, sans en faire un autre produit.",
      ),
    },
    {
      title: t("Gebouwd voor het moderne web", "Built for the modern web", "Conçu pour le web moderne"),
      body: t(
        "Een Chromium-basis met brede websitecompatibiliteit en ondersteuning voor moderne webtechnologieën.",
        "A Chromium base with broad site compatibility and support for modern web technologies.",
        "Une base Chromium, une large compatibilité et le soutien des technologies web modernes.",
      ),
    },
  ],
  systemTitle: t("Het Veyro-systeem", "The Veyro system", "Le système Veyro"),
  systemLead: t(
    "Veertien namen. Eén browser.",
    "Fourteen names. One browser.",
    "Quatorze noms. Un navigateur.",
  ),
  modules: [
    ["Veyro Core", t("De vernieuwde browserarchitectuur", "The renewed browser architecture", "L’architecture de navigateur renouvelée")],
    ["Veyro Flow", t("Geavanceerd beheer van tabbladen", "Advanced tab management", "Gestion avancée des onglets")],
    ["Veyro Spaces", t("Persoonlijke en professionele werkruimtes", "Personal and professional workspaces", "Espaces personnels et professionnels")],
    ["Veyro Shield", t("Privacy- en beveiligingscentrum", "Privacy and security center", "Centre confidentialité et sécurité")],
    ["Veyro Studio", t("Volledige visuele personalisatie", "Complete visual personalization", "Personnalisation visuelle complète")],
    ["Veyro Pulse", t("Live overzicht van CPU, RAM en prestaties", "Live view of CPU, RAM and performance", "Vue en direct du CPU, de la RAM et des performances")],
    ["Veyro Focus", t("Browsen zonder afleidingen", "Browsing without distractions", "Naviguer sans distractions")],
    ["Veyro Command", t("Universeel commandocentrum", "Universal command center", "Centre de commande universel")],
    ["Veyro Sync", t("Synchronisatie tussen apparaten", "Sync across devices", "Synchronisation entre appareils")],
    ["Veyro Intelligence", t("Geïntegreerde AI-functionaliteit", "Built-in AI", "Intelligence artificielle intégrée")],
    ["Veyro Automate", t("Geautomatiseerde browserworkflows", "Automated browser workflows", "Flux de travail automatisés")],
    ["Veyro Vault", t("Beveiligde opslag van gevoelige gegevens", "Secure storage for sensitive data", "Stockage sécurisé des données sensibles")],
    ["Veyro Horizon", t("Interactieve, personaliseerbare startpagina", "Interactive, customizable start page", "Page d’accueil interactive et personnalisable")],
    ["Veyro Update", t("Naadloze browserupdates", "Seamless browser updates", "Mises à jour fluides du navigateur")],
  ] as const,
  endTitle: t("Maak Veyro van jou.", "Make Veyro yours.", "Faites de Veyro le vôtre."),
  metaTitle: t(
    "Veyro Browser voor Mac — Snel. Van jou.",
    "Veyro Browser for Mac — Built for speed. Made for you.",
    "Veyro Browser pour Mac — Conçu pour la vitesse.",
  ),
  metaDesc: t(
    "Chromium-browser voor Mac met workspaces, privacy, personalisatie en een premium interface.",
    "A Chromium browser for Mac with workspaces, privacy, customization and a premium interface.",
    "Un navigateur Chromium pour Mac : espaces, confidentialité, personnalisation et interface premium.",
  ),
  faqTitle: t("Vragen.", "Questions.", "Questions."),
  faq: [
    {
      q: t("Welke Macs draaien Veyro?", "Which Macs can run Veyro?", "Quels Mac peuvent lancer Veyro ?"),
      a: t(
        "De huidige download is voor Apple Silicon (M-chips). Kijk bij Over deze Mac welk chip je hebt.",
        "The current Mac download is built for Apple Silicon (M-series). Check About This Mac for your chip.",
        "Le téléchargement actuel est prévu pour Apple Silicon (puces M). Vérifiez la puce dans À propos de ce Mac.",
      ),
    },
    {
      q: t("Hoe installeer ik Veyro?", "How do I install Veyro?", "Comment installer Veyro ?"),
      a: t(
        "Download de DMG, open hem en sleep Veyro naar Programma’s. Bij een ‘beschadigd’-melding: rechtsklik → Open, of xattr -cr /Applications/Veyro.app.",
        "Download the DMG, open it and drag Veyro to Applications. If macOS says it is damaged: right-click → Open, or run xattr -cr /Applications/Veyro.app.",
        "Téléchargez le DMG, ouvrez-le et glissez Veyro dans Applications. Si macOS dit qu’il est endommagé : clic droit → Ouvrir, ou xattr -cr /Applications/Veyro.app.",
      ),
    },
    {
      q: t("Wat kan ik op deze pagina proberen?", "What can I try on this page?", "Que puis-je essayer sur cette page ?"),
      a: t(
        "Wissel tussen Personal en Work, probeer split view en thema’s. De preview reset bij een refresh.",
        "Switch between Personal and Work, try split view and themes. This preview resets on refresh.",
        "Passez de Personal à Work, essayez la vue partagée et les thèmes. L’aperçu se réinitialise au rafraîchissement.",
      ),
    },
  ],
};
