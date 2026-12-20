import type { Language } from "@/lib/i18n/translations";

type Trio = Record<Language, string>;

const t = (nl: string, en: string, fr: string): Trio => ({ nl, en, fr });

export const veyroCopy = {
  nav: {
    promises: t("Beloftes", "Promises", "Promesses"),
    system: t("Systeem", "System", "Système"),
    demo: t("Product", "Product", "Produit"),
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
    "Veyro Horizon · startpagina, spaces en Studio.",
    "Veyro Horizon · start page, spaces and Studio.",
    "Veyro Horizon · page d’accueil, espaces et Studio.",
  ),
  filmsTitle: t("Een werkdag in Veyro.", "A working day in Veyro.", "Une journée de travail dans Veyro."),
  filmsLead: t(
    "Eerst de startpagina, dan je ruimtes en je werk, daarna hoe het venster eruitziet, en tot slot wat de browser bewaart.",
    "First the start page, then your spaces and your work, then how the window looks, and finally what the browser keeps.",
    "D’abord la page d’accueil, puis vos espaces et votre travail, ensuite l’allure de la fenêtre, et enfin ce que le navigateur conserve.",
  ),
  acts: [
    {
      id: "horizon",
      kind: "pair" as const,
      kicker: t("Horizon", "Horizon", "Horizon"),
      title: t("De dag begint met overzicht.", "The day begins with a clear view.", "La journée commence avec une vue claire."),
      body: t(
        "Horizon is de startpagina van Veyro. Tijd, zoeken, je vaste sites, notities en een dagelijkse quote staan klaar voordat je de eerste pagina opent. Overdag helder, ’s avonds stiller: dezelfde indeling, ander licht.",
        "Horizon is the Veyro start page. Time, search, the sites you use, notes and a daily quote are ready before you open the first page. Clear by day, quieter in the evening: the same layout, a different light.",
        "Horizon est la page d’accueil de Veyro. L’heure, la recherche, vos sites, les notes et une citation du jour sont prêts avant la première page. Clair le jour, plus calme le soir : la même disposition, une autre lumière.",
      ),
      shots: [
        { src: "/veyro/shots/horizon-day.png", label: t("Dag", "Day", "Jour") },
        { src: "/veyro/shots/horizon-night.png", label: t("Nacht", "Night", "Nuit") },
      ],
    },
    {
      id: "work",
      kind: "work" as const,
      kicker: t("Werken", "Work", "Travailler"),
      title: t("Je sessies blijven bij elkaar.", "Your sessions stay together.", "Vos sessions restent ensemble."),
      body: t(
        "Spaces houdt tabbladen per context. Vastgezette apps houden een site open naast het tabblad waarin je werkt. Het menu brengt de rest van de browser binnen handbereik.",
        "Spaces keeps tabs with their context. Pinned apps keep a site open beside the tab you are using. The menu brings the rest of the browser within reach.",
        "Spaces garde les onglets avec leur contexte. Les apps épinglées gardent un site ouvert à côté de l’onglet en cours. Le menu met le reste du navigateur à portée de main.",
      ),
      beats: [
        {
          id: "spaces",
          layout: "pair" as const,
          kicker: t("Spaces", "Spaces", "Spaces"),
          title: t("Elke context krijgt een eigen ruimte.", "Every context gets a room of its own.", "Chaque contexte a son propre espace."),
          body: t(
            "Personal, werk, research: een workspace houdt zijn eigen tabbladen bij. Je maakt er een aan met een naam, een kleur en een optionele startpagina. Wisselen doe je in één beweging.",
            "Personal, work, research: a workspace keeps its own tabs. You create one with a name, a colour and an optional start page. Switching takes one move.",
            "Personnel, travail, recherche : un espace conserve ses propres onglets. Vous en créez un avec un nom, une couleur et une page d’accueil facultative. Un seul geste suffit pour changer.",
          ),
          shots: [
            { src: "/veyro/shots/spaces-menu.png", label: t("Ruimtes", "Spaces", "Espaces") },
            { src: "/veyro/shots/workspace-new.jpg", label: t("Nieuwe ruimte", "New space", "Nouvel espace") },
          ],
        },
        {
          id: "flow",
          layout: "split" as const,
          kicker: t("Flow", "Flow", "Flow"),
          title: t(
            "Je mail blijft open naast de inlogpagina.",
            "Your inbox stays open beside the sign-in page.",
            "Votre messagerie reste ouverte à côté de la page de connexion.",
          ),
          body: t(
            "Vastgezette apps houden een site in het venster, naast het tabblad waarin je werkt. Sta je op een inlogpagina, dan open je je mail ernaast, lees je de authenticatiecode, en ga je verder zonder tabbladen te zoeken.",
            "Pinned apps keep a site in the window, beside the tab you are using. On a sign-in page, you open your mail next to it, read the authentication code, and continue without hunting through tabs.",
            "Les apps épinglées gardent un site dans la fenêtre, à côté de l’onglet en cours. Sur une page de connexion, vous ouvrez votre messagerie à côté, lisez le code d’authentification, et continuez sans chercher parmi les onglets.",
          ),
          shots: [{ src: "/veyro/shots/split-view.jpg", label: t("Vastgezette apps", "Pinned apps", "Apps épinglées") }],
        },
        {
          id: "command",
          layout: "split" as const,
          kicker: t("Command", "Command", "Command"),
          title: t("Alles wat je nodig hebt, in één menu.", "Everything you need, in one menu.", "Tout ce dont vous avez besoin, dans un seul menu."),
          body: t(
            "Het Veyro-menu volgt de ruimte waarin je zit. Van nieuw tabblad en overzicht tot dashboard, library, vault en instellingen.",
            "The Veyro menu follows the space you are in. From a new tab and overview to dashboard, library, vault and settings.",
            "Le menu Veyro suit l’espace dans lequel vous êtes. Du nouvel onglet et de l’aperçu jusqu’au dashboard, à la library, au vault et aux réglages.",
          ),
          shots: [{ src: "/veyro/shots/command-menu.jpg", label: t("Menu", "Menu", "Menu") }],
        },
      ],
    },
    {
      id: "look",
      kind: "look" as const,
      kicker: t("Venster", "Window", "Fenêtre"),
      title: t("Het venster volgt jouw smaak en jouw ruimte.", "The window follows your taste and your space.", "La fenêtre suit votre goût et votre espace."),
      body: t(
        "Studio zet kleur en materiaal. Menu’s krijgen dezelfde hoeken en dekking. Window layout bepaalt hoeveel van het venster de pagina krijgt, met minimal mode als de smalste indeling.",
        "Studio sets colour and material. Menus take the same corners and opacity. Window layout decides how much of the window the page receives, with minimal mode as the slimmest arrangement.",
        "Studio définit la couleur et la matière. Les menus prennent les mêmes coins et la même opacité. Window layout décide de la place laissée à la page, le mode minimal étant la disposition la plus étroite.",
      ),
      studio: {
        kicker: t("Studio", "Studio", "Studio"),
        title: t("Kleur, tint en menu’s in één lijn.", "Colour, tint and menus in one line.", "Couleur, teinte et menus sur une même ligne."),
        body: t(
          "Je kiest een palet voor het hele venster, of je bewerkt één onderdeel. Menu’s volgen met hoeken, dekking en vervaging, van zacht tot strak.",
          "You choose a palette for the whole window, or edit one part. Menus follow with corners, opacity and blur, from soft to sharp.",
          "Vous choisissez une palette pour toute la fenêtre, ou vous modifiez une seule partie. Les menus suivent avec les coins, l’opacité et le flou, du doux au net.",
        ),
        shots: [
          { src: "/veyro/shots/studio.png", label: t("Studio", "Studio", "Studio") },
          { src: "/veyro/shots/menus-soft.png", label: t("Menu’s · zacht", "Menus · soft", "Menus · doux") },
          { src: "/veyro/shots/menus-flat.png", label: t("Menu’s · vlak", "Menus · flat", "Menus · plats") },
          { src: "/veyro/shots/menus-square.png", label: t("Menu’s · strak", "Menus · sharp", "Menus · nets") },
        ],
      },
      window: {
        kicker: t("Minimal mode", "Minimal mode", "Mode minimal"),
        title: t("Meer pagina. Minder chrome.", "More page. Less chrome.", "Plus de page. Moins d’interface."),
        body: t(
          "Minimal mode zet tabbladen en werkbalk in één smalle rij van rand tot rand. De zijbalk blijft verborgen tot je hem nodig hebt, zodat de pagina de ruimte krijgt. In Window layout zet je die rij aan, en kies je of tabbladen, werkbalk en zijbalk zweven als een eiland of van rand tot rand lopen.",
          "Minimal mode places tabs and toolbar in one slim edge-to-edge row. The sidebar stays hidden until you need it, so the page gets the room. In Window layout you turn that row on, and choose whether tabs, toolbar and sidebar float as an island or run edge to edge.",
          "Le mode minimal place onglets et barre d’outils sur une seule rangée étroite, de bord à bord. La barre latérale reste masquée jusqu’à ce que vous en ayez besoin, pour laisser la place à la page. Dans Window layout, vous activez cette rangée et choisissez si onglets, barre d’outils et barre latérale flottent comme une île ou vont de bord à bord.",
        ),
        shots: [
          { src: "/veyro/shots/minimal-mode.png", label: t("Minimal mode", "Minimal mode", "Mode minimal") },
          { src: "/veyro/shots/window-layout.png", label: t("Window layout", "Window layout", "Window layout") },
          { src: "/veyro/shots/window-toolbar.png", label: t("Indeling en hoeken", "Layout and corners", "Disposition et coins") },
        ],
      },
    },
    {
      id: "shield",
      kind: "solo" as const,
      kicker: t("Shield", "Shield", "Shield"),
      title: t("Controle over wat de browser bewaart.", "Control over what the browser keeps.", "Le contrôle de ce que le navigateur conserve."),
      body: t(
        "Shield brengt veiligheidscontrole, browsegegevens, cookies en sitemachtigingen samen. De pagina is leesbaar: wat aan staat, wat is toegestaan, en waar je het bijstuurt.",
        "Shield brings safety check, browsing data, cookies and site permissions together. The page is readable: what is on, what is allowed, and where you adjust it.",
        "Shield réunit le contrôle de sécurité, les données de navigation, les cookies et les autorisations de sites. La page est lisible : ce qui est actif, ce qui est autorisé, et où vous l’ajustez.",
      ),
      shots: [{ src: "/veyro/shots/privacy.png", label: t("Privacy", "Privacy", "Confidentialité") }],
    },
  ],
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
      q: t("Wat zie ik op deze pagina?", "What do the pictures show?", "Que montrent les images ?"),
      a: t(
        "Horizon, werken met Spaces en vastgezette apps, het venster met Studio en minimal mode, en Shield.",
        "Horizon, work with Spaces and pinned apps, the window with Studio and minimal mode, and Shield.",
        "Horizon, le travail avec Spaces et les apps épinglées, la fenêtre avec Studio et le mode minimal, et Shield.",
      ),
    },
  ],
};
