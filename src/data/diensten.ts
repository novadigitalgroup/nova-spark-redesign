import type { LucideIcon } from "lucide-react";
import {
  Monitor, Tag, PenTool, ShoppingCart, BarChart, ShieldAlert,
  Search, Zap, Server, Users, Mail,
} from "lucide-react";

export type Lang = "nl" | "en" | "fr";
type Copy = Record<Lang, string>;
type Item = { title: Copy; detail: Copy };

export type Dienst = {
  icon: LucideIcon;
  showPricing?: boolean;
  title: Copy;
  subtitle: Copy;
  paragraphs: Record<Lang, string[]>;
  audience: Copy;
  deliverables: Item[];
  steps: Item[];
  facts: Item[];
};

const t = (nl: string, en: string, fr: string): Copy => ({ nl, en, fr });
const item = (title: Copy, detail: Copy): Item => ({ title, detail });

export const diensten: Record<string, Dienst> = {
  "website-laten-maken": {
    icon: Monitor,
    showPricing: true,
    title: t("Website laten maken", "Have a website built", "Faire créer un site"),
    subtitle: t(
      "Een site op maat, met een vaste prijs voor we starten. Domein, inhoud en code zijn van u.",
      "A custom site, with a fixed price before we start. The domain, content and code are yours.",
      "Un site sur mesure, avec un prix fixe avant de commencer. Le domaine, le contenu et le code sont à vous.",
    ),
    paragraphs: {
      nl: [
        "We bouwen de site zonder page builder en zonder een thema dat u deelt met andere bedrijven. Eerst spreken we af welke pagina's er komen en wat een bezoeker moet kunnen doen: bellen, mailen of een afspraak maken.",
        "Daarna ziet u het ontwerp, en pas dan bouwen we. De site is snel op een telefoon, de teksten kunnen in het Nederlands, Frans of Engels, en bij livegang leggen we uit wat u zelf kunt aanpassen.",
        "Een one-page start bij €199. Een site van meerdere pagina's start bij €399. Dezelfde bedragen staan op de prijspagina.",
      ],
      en: [
        "We build the site without a page builder and without a theme shared with other companies. First we agree which pages you need and what a visitor should be able to do: call, email or book.",
        "You see the design before we build. The site is fast on a phone, copy can be in Dutch, French or English, and at launch we show you what you can change yourself.",
        "A one-page site starts at €199. A site with several pages starts at €399. The same amounts are on the pricing page.",
      ],
      fr: [
        "Nous construisons le site sans page builder et sans thème partagé avec d'autres entreprises. D'abord nous convenons des pages et de ce qu'un visiteur doit pouvoir faire : appeler, écrire ou prendre rendez-vous.",
        "Vous voyez le design avant la construction. Le site est rapide sur téléphone, les textes peuvent être en néerlandais, français ou anglais, et à la mise en ligne nous montrons ce que vous pouvez modifier.",
        "Une page unique commence à 199 €. Un site de plusieurs pages commence à 399 €. Les mêmes montants sont sur la page des tarifs.",
      ],
    },
    audience: t(
      "Bedrijven die een eerste site willen, of een bestaande site die traag, onduidelijk of gedateerd is.",
      "Businesses that need a first site, or have one that is slow, unclear or out of date.",
      "Entreprises qui veulent un premier site, ou un site lent, confus ou daté.",
    ),
    deliverables: [
      item(t("Pagina's", "Pages", "Pages"), t("Home, aanbod, over ons en contact. Extra pagina's volgens de afspraak.", "Home, offer, about and contact. Extra pages as agreed.", "Accueil, offre, à propos et contact. Pages supplémentaires selon l'accord.")),
      item(t("Ontwerp", "Design", "Design"), t("Op uw kleuren en toon, niet op een kant-en-klaar thema.", "In your colours and tone, not a ready-made theme.", "Dans vos couleurs et votre ton, pas un thème prêt à l'emploi.")),
      item(t("Tekst", "Copy", "Textes"), t("We helpen de pagina's schrijven, in de taal van uw klanten.", "We help write the pages, in your customers' language.", "Nous aidons à écrire les pages, dans la langue de vos clients.")),
      item(t("Techniek", "Build", "Technique"), t("Snel op mobiel, met contactformulier, titels en een sitemap.", "Fast on mobile, with a contact form, titles and a sitemap.", "Rapide sur mobile, avec formulaire, titres et sitemap.")),
      item(t("Livegang", "Launch", "Mise en ligne"), t("De site staat op uw domein. U krijgt uitleg bij de oplevering.", "The site goes on your domain. You get a walkthrough at handover.", "Le site est sur votre domaine. Vous recevez une explication à la livraison.")),
    ],
    steps: [
      item(t("Scope", "Scope", "Cadrage"), t("Pagina's, prijs en planning liggen vast voor we starten.", "Pages, price and schedule are fixed before we start.", "Pages, prix et planning sont fixés avant de commencer.")),
      item(t("Ontwerp", "Design", "Design"), t("U keurt het ontwerp goed voor de bouw.", "You approve the design before the build.", "Vous validez le design avant la construction.")),
      item(t("Live", "Launch", "Mise en ligne"), t("Na een laatste controle zetten we de site online.", "After a last check we put the site online.", "Après un dernier contrôle, le site est en ligne.")),
    ],
    facts: [
      item(t("Vanaf", "From", "Dès"), t("€199", "€199", "199 €")),
      item(t("Duur", "Time", "Durée"), t("5 werkdagen tot 3 weken", "5 working days to 3 weeks", "5 jours ouvrables à 3 semaines")),
      item(t("Prijs", "Price", "Prix"), t("Vast, vooraf", "Fixed, upfront", "Fixe, à l'avance")),
    ],
  },
  "betaalbare-website": {
    icon: Tag,
    showPricing: true,
    title: t("Betaalbare website", "Affordable website", "Site abordable"),
    subtitle: t(
      "Een verzorgde site voor starters, met hosting inbegrepen en een vast bedrag per jaar.",
      "A tidy site for starters, with hosting included and a fixed yearly fee.",
      "Un site soigné pour les débutants, hébergement compris et un montant fixe par an.",
    ),
    paragraphs: {
      nl: [
        "Niet elk bedrijf heeft een traject van meerdere weken nodig. Voor een zelfstandige of een kleine zaak volstaat een korte site: wie u bent, wat u doet, en hoe iemand u bereikt.",
        "We vullen een strakke opzet met uw teksten, foto's en contactgegevens. Geen zwaar maatwerk, wel een site die er verzorgd uitziet, snel laadt, en die u jaarlijks kunt stopzetten.",
      ],
      en: [
        "Not every business needs a multi-week project. For a sole trader or a small shop, a short site is enough: who you are, what you do, and how to reach you.",
        "We fill a tight layout with your copy, photos and contact details. Not a heavy custom build, but a site that looks cared for, loads quickly, and can be stopped each year.",
      ],
      fr: [
        "Toute entreprise n'a pas besoin d'un projet de plusieurs semaines. Pour un indépendant ou un petit commerce, un site court suffit : qui vous êtes, ce que vous faites, et comment vous joindre.",
        "Nous remplissons une mise en page nette avec vos textes, photos et coordonnées. Pas un projet lourd, mais un site soigné, rapide, que vous pouvez arrêter chaque année.",
      ],
    },
    audience: t(
      "Zelfstandigen en kleine zaken die snel een geloofwaardige site willen, zonder hoge opstart.",
      "Sole traders and small shops that want a credible site quickly, without a high setup cost.",
      "Indépendants et petits commerces qui veulent un site crédible vite, sans gros frais de départ.",
    ),
    deliverables: [
      item(t("Opzet", "Structure", "Structure"), t("Een one-page of een korte site met de kernpagina's.", "A one-page site or a short site with the core pages.", "Une page unique ou un site court avec les pages essentielles.")),
      item(t("Hosting", "Hosting", "Hébergement"), t("Inbegrepen in het jaarbedrag, met SSL.", "Included in the yearly fee, with SSL.", "Compris dans le forfait annuel, avec SSL.")),
      item(t("Contact", "Contact", "Contact"), t("Een formulier, of een duidelijke knop om te bellen en te mailen.", "A form, or a clear button to call and email.", "Un formulaire, ou un bouton clair pour appeler et écrire.")),
      item(t("Aanpassen", "Updates", "Mises à jour"), t("Teksten werken we bij wanneer uw aanbod verandert.", "We update copy when your offer changes.", "Nous mettons les textes à jour quand votre offre change.")),
    ],
    steps: [
      item(t("Korte briefing", "Short brief", "Brief court"), t("U stuurt teksten, logo en een paar voorbeelden die u liggen.", "You send copy, a logo and a few examples you like.", "Vous envoyez textes, logo et quelques exemples qui vous plaisent.")),
      item(t("Invullen", "Build", "Mise en page"), t("Wij zetten de site in elkaar en sturen een voorbeeld.", "We assemble the site and send a preview.", "Nous assemblons le site et envoyons un aperçu.")),
      item(t("Online", "Online", "En ligne"), t("Na uw akkoord staat de site live, hosting inbegrepen.", "After your approval the site is live, hosting included.", "Après votre accord, le site est en ligne, hébergement compris.")),
    ],
    facts: [
      item(t("Vanaf", "From", "Dès"), t("€299 per jaar", "€299 per year", "299 € par an")),
      item(t("Duur", "Time", "Durée"), t("5–7 werkdagen", "5–7 working days", "5–7 jours ouvrables")),
      item(t("Opzeggen", "Cancel", "Résiliation"), t("Jaarlijks", "Yearly", "Chaque année")),
    ],
  },
  "website-compleet": {
    icon: PenTool,
    title: t("Website compleet", "Complete website", "Site complet"),
    subtitle: t(
      "Site, huisstijl, teksten en de juridische pagina's in één traject.",
      "Site, visual identity, copy and the legal pages in one project.",
      "Site, identité visuelle, textes et pages juridiques en un seul projet.",
    ),
    paragraphs: {
      nl: [
        "Soms ontbreekt niet alleen de site. Er is nog geen logo, de teksten staan in een notitie, en privacy of voorwaarden zijn er niet. Dit pakket pakt dat samen aan, met één aanspreekpunt.",
        "U krijgt een beperkte huisstijl die de site draagt, pagina's die geschreven zijn na een gesprek, en de documenten die een Belgische site nodig heeft. Geen losse freelancers die niet op elkaar aansluiten.",
      ],
      en: [
        "Sometimes the gap is more than the site. There is no logo yet, the copy lives in a note, and privacy or terms are missing. This package handles that together, with one point of contact.",
        "You get a small identity that carries the site, pages written after a conversation, and the documents a Belgian site needs. Not separate freelancers who do not line up.",
      ],
      fr: [
        "Parfois il manque plus que le site. Pas encore de logo, les textes sont dans une note, et la confidentialité ou les conditions n'existent pas. Ce forfait traite tout cela ensemble, avec un seul interlocuteur.",
        "Vous recevez une identité légère qui porte le site, des pages écrites après un entretien, et les documents dont un site belge a besoin. Pas des freelances séparés qui ne s'accordent pas.",
      ],
    },
    audience: t(
      "Nieuwe bedrijven, of bestaande bedrijven die hun uitstraling in één keer willen rechtzetten.",
      "New businesses, or existing ones that want to set their presentation straight in one go.",
      "Nouvelles entreprises, ou entreprises existantes qui veulent remettre leur image d'aplomb en une fois.",
    ),
    deliverables: [
      item(t("Huisstijl", "Identity", "Identité"), t("Logo en een klein palet van kleuren en letters voor de site.", "A logo and a small palette of colours and type for the site.", "Un logo et une petite palette de couleurs et de caractères pour le site.")),
      item(t("Tekst", "Copy", "Textes"), t("Pagina's geschreven op basis van een kort gesprek.", "Pages written from a short conversation.", "Pages écrites à partir d'un court entretien.")),
      item(t("Juridisch", "Legal", "Juridique"), t("Privacyverklaring en algemene voorwaarden voor een Belgische site.", "Privacy notice and terms for a Belgian site.", "Politique de confidentialité et conditions pour un site belge.")),
      item(t("Website", "Website", "Site"), t("De site zelf, gebouwd op die stijl en die teksten.", "The site itself, built on that identity and that copy.", "Le site lui-même, construit sur cette identité et ces textes.")),
    ],
    steps: [
      item(t("Gesprek", "Conversation", "Entretien"), t("We halen aanbod, klanten en toon boven.", "We draw out your offer, customers and tone.", "Nous clarifions offre, clients et ton.")),
      item(t("Stijl en tekst", "Identity and copy", "Style et textes"), t("Eerst de stijl en de pagina's, dan het ontwerp van de site.", "Identity and pages first, then the site design.", "D'abord le style et les pages, ensuite le design du site.")),
      item(t("Oplevering", "Handover", "Livraison"), t("Site live, documenten mee, en een map met het logo.", "Site live, documents included, and a folder with the logo.", "Site en ligne, documents inclus, et un dossier avec le logo.")),
    ],
    facts: [
      item(t("Prijs", "Price", "Prix"), t("Op aanvraag", "On request", "Sur demande")),
      item(t("Duur", "Time", "Durée"), t("3–5 weken", "3–5 weeks", "3–5 semaines")),
      item(t("Inhoud", "Includes", "Contenu"), t("Site, stijl en tekst", "Site, identity and copy", "Site, style et textes")),
    ],
  },
  webshop: {
    icon: ShoppingCart,
    showPricing: true,
    title: t("Webshop laten maken", "Have a webshop built", "Faire créer une boutique"),
    subtitle: t(
      "Producten, betalen en bestellingen, zonder een winkel vol plug-ins.",
      "Products, payment and orders, without a shop full of plugins.",
      "Produits, paiement et commandes, sans une boutique pleine d'extensions.",
    ),
    paragraphs: {
      nl: [
        "U beheert zelf producten, voorraad en bestellingen. Klanten betalen via Mollie of Stripe, met Bancontact en kaart. De checkout blijft kort: minder stappen, duidelijke verzending, en een bevestiging die geruststelt.",
        "We koppelen wat u nodig hebt, en laten de rest weg. Een boekhoudkoppeling kan, maar alleen als u die echt gebruikt.",
      ],
      en: [
        "You manage products, stock and orders yourself. Customers pay through Mollie or Stripe, including Bancontact and card. Checkout stays short: fewer steps, clear shipping, and a confirmation that reassures.",
        "We connect what you need and leave the rest out. An accounting link is possible, but only if you will actually use it.",
      ],
      fr: [
        "Vous gérez vous-même produits, stock et commandes. Les clients paient via Mollie ou Stripe, Bancontact et carte compris. Le paiement reste court : moins d'étapes, une livraison claire, et une confirmation rassurante.",
        "Nous connectons ce dont vous avez besoin et laissons le reste. Un lien comptable est possible, seulement si vous l'utilisez vraiment.",
      ],
    },
    audience: t(
      "Winkels en makers die online willen verkopen, en het beheer zelf willen doen.",
      "Shops and makers who want to sell online and manage it themselves.",
      "Commerces et créateurs qui veulent vendre en ligne et gérer eux-mêmes.",
    ),
    deliverables: [
      item(t("Catalogus", "Catalogue", "Catalogue"), t("Producten, varianten en een overzichtelijke winkelpagina.", "Products, variants and a clear shop page.", "Produits, variantes et une page boutique claire.")),
      item(t("Betalen", "Payment", "Paiement"), t("Mollie of Stripe, inclusief Bancontact.", "Mollie or Stripe, including Bancontact.", "Mollie ou Stripe, Bancontact compris.")),
      item(t("Beheer", "Admin", "Gestion"), t("Zelf producten en bestellingen opvolgen.", "Track products and orders yourself.", "Suivre vous-même produits et commandes.")),
      item(t("Praktisch", "Practical", "Pratique"), t("Verzendkosten, btw-weergave en een orderbevestiging.", "Shipping costs, VAT display and an order confirmation.", "Frais de livraison, affichage TVA et confirmation de commande.")),
    ],
    steps: [
      item(t("Aanbod", "Catalogue", "Offre"), t("We bekijken producten, verzending en btw.", "We look at products, shipping and VAT.", "Nous regardons produits, livraison et TVA.")),
      item(t("Bouw", "Build", "Construction"), t("Winkel, checkout en beheer, dan een testbestelling.", "Shop, checkout and admin, then a test order.", "Boutique, paiement et gestion, puis une commande test.")),
      item(t("Open", "Open", "Ouverture"), t("Live, met uitleg over producten toevoegen.", "Live, with a walkthrough on adding products.", "En ligne, avec une explication pour ajouter des produits.")),
    ],
    facts: [
      item(t("Prijs", "Price", "Prix"), t("Op aanvraag", "On request", "Sur demande")),
      item(t("Duur", "Time", "Durée"), t("3–6 weken", "3–6 weeks", "3–6 semaines")),
      item(t("Betalen", "Payment", "Paiement"), t("Mollie of Stripe", "Mollie or Stripe", "Mollie ou Stripe")),
    ],
  },
  analyse: {
    icon: BarChart,
    title: t("Website analyse", "Website analysis", "Analyse de site"),
    subtitle: t(
      "Waar bezoekers afhaken, en wat u eerst moet aanpakken.",
      "Where visitors drop off, and what to fix first.",
      "Où les visiteurs décrochent, et quoi traiter en premier.",
    ),
    paragraphs: {
      nl: [
        "We bekijken de site zoals een bezoeker, en zoals Google. Welke pagina traag is, waar het formulier te ver staat, en welke tekst de vraag niet beantwoordt.",
        "U krijgt geen lijst van vijftig opmerkingen. Wel een kort verslag met een volgorde: wat eerst, wat later, en wat u zelf kunt doen zonder een nieuwe site.",
      ],
      en: [
        "We look at the site as a visitor would, and as Google would. Which page is slow, where the form sits too far away, and which text does not answer the question.",
        "You do not get a list of fifty remarks. You get a short report with an order: what first, what later, and what you can do yourself without a new site.",
      ],
      fr: [
        "Nous regardons le site comme un visiteur, et comme Google. Quelle page est lente, où le formulaire est trop loin, et quel texte ne répond pas à la question.",
        "Vous ne recevez pas une liste de cinquante remarques. Vous recevez un court rapport avec un ordre : d'abord, ensuite, et ce que vous pouvez faire sans un nouveau site.",
      ],
    },
    audience: t(
      "Bedrijven met een site die wel bezoek krijgt, maar te weinig aanvragen.",
      "Businesses whose site gets visits, but too few enquiries.",
      "Entreprises dont le site reçoit des visites, mais trop peu de demandes.",
    ),
    deliverables: [
      item(t("Techniek", "Technical", "Technique"), t("Snelheid, mobiel en of Google de pagina's kan lezen.", "Speed, mobile, and whether Google can read the pages.", "Vitesse, mobile, et si Google peut lire les pages.")),
      item(t("Inhoud", "Content", "Contenu"), t("Of elke pagina de vraag van de bezoeker beantwoordt.", "Whether each page answers the visitor's question.", "Si chaque page répond à la question du visiteur.")),
      item(t("Aanvraag", "Enquiry", "Demande"), t("De weg naar bellen, mailen of het formulier.", "The path to a call, an email or the form.", "Le chemin vers un appel, un e-mail ou le formulaire.")),
      item(t("Verslag", "Report", "Rapport"), t("Prioriteiten op papier, geen open einde.", "Priorities in writing, not an open ending.", "Des priorités par écrit, pas une fin ouverte.")),
    ],
    steps: [
      item(t("Toegang", "Access", "Accès"), t("We krijgen de site, en cijfers als u die hebt.", "We get the site, and numbers if you have them.", "Nous recevons le site, et les chiffres si vous en avez.")),
      item(t("Nazicht", "Review", "Examen"), t("Techniek, tekst en de weg naar een aanvraag.", "Technical side, copy, and the path to an enquiry.", "Technique, textes et chemin vers une demande.")),
      item(t("Verslag", "Report", "Rapport"), t("U krijgt het schriftelijk, en we lopen het samen door.", "You get it in writing, and we walk through it together.", "Vous le recevez par écrit, et nous le parcourons ensemble.")),
    ],
    facts: [
      item(t("Vorm", "Format", "Forme"), t("Eenmalig", "One-off", "Ponctuel")),
      item(t("Duur", "Time", "Durée"), t("Ongeveer een week", "About a week", "Environ une semaine")),
      item(t("Resultaat", "Result", "Résultat"), t("Schriftelijk verslag", "Written report", "Rapport écrit")),
    ],
  },
  herstel: {
    icon: ShieldAlert,
    title: t("Website herstel", "Website recovery", "Récupération de site"),
    subtitle: t(
      "Gehackt, omgeleid of wit scherm. Eerst veilig, dan weer online.",
      "Hacked, redirected or a white screen. Safe first, then back online.",
      "Piraté, redirigé ou écran blanc. D'abord en sécurité, puis de nouveau en ligne.",
    ),
    paragraphs: {
      nl: [
        "Een gehackte site halen we eerst uit de gevarenzone: malware weg, verdachte toegang dicht, en een propere versie terug als er een back-up is. Een kapotte site zetten we weer recht tot ze bereikbaar is.",
        "Daarna zeggen we in gewone taal waar het binnenkwam. Een verouderde plug-in, een zwak wachtwoord, of software die jaren niet werd bijgewerkt. Dat zetten we recht, zodat het niet de week erna terugkomt.",
      ],
      en: [
        "A hacked site comes out of danger first: malware removed, suspicious access closed, and a clean version restored if a backup exists. A broken site is brought back until it is reachable.",
        "Then we say, in plain language, where it got in. An outdated plugin, a weak password, or software that has not been updated in years. We fix that so it does not return the week after.",
      ],
      fr: [
        "Un site piraté sort d'abord de la zone de danger : malware retiré, accès suspects fermés, et une version propre restaurée s'il existe une sauvegarde. Un site cassé est remis en état jusqu'à ce qu'il soit joignable.",
        "Ensuite nous disons, en langage clair, par où c'est entré. Une extension obsolète, un mot de passe faible, ou un logiciel non mis à jour depuis des années. Nous corrigeons cela pour que cela ne revienne pas la semaine suivante.",
      ],
    },
    audience: t(
      "Wie een melding van de host kreeg, een vreemde omleiding ziet, of een site die plots leeg is.",
      "Anyone who got a notice from their host, sees a strange redirect, or has a site that suddenly went blank.",
      "Quelqu'un qui a reçu un avis de l'hébergeur, voit une redirection étrange, ou un site soudainement vide.",
    ),
    deliverables: [
      item(t("Eerste hulp", "First response", "Première aide"), t("De site veilig stellen en weer bereikbaar maken.", "Make the site safe and reachable again.", "Mettre le site en sécurité et le rendre joignable.")),
      item(t("Opruimen", "Cleanup", "Nettoyage"), t("Malware en verdachte accounts weg.", "Malware and suspicious accounts removed.", "Malware et comptes suspects retirés.")),
      item(t("Oorzaak", "Cause", "Cause"), t("Waar het binnenkwam, zonder vakjargon.", "Where it got in, without jargon.", "Par où c'est entré, sans jargon.")),
      item(t("Daarna", "After", "Ensuite"), t("Updates, en een back-up die effectief teruggezet kan worden.", "Updates, and a backup that can actually be restored.", "Mises à jour, et une sauvegarde qui peut vraiment être restaurée.")),
    ],
    steps: [
      item(t("Melding", "Report", "Signalement"), t("U stuurt de url en wat u ziet. We starten zo snel we kunnen.", "You send the url and what you see. We start as soon as we can.", "Vous envoyez l'url et ce que vous voyez. Nous commençons dès que possible.")),
      item(t("Herstel", "Restore", "Restauration"), t("Schoonmaken of terugzetten, tot de site weer klopt.", "Clean or restore, until the site is right again.", "Nettoyage ou restauration, jusqu'à ce que le site soit correct.")),
      item(t("Dichtzetten", "Close the gap", "Fermer la brèche"), t("De ingang dicht, en een back-up die werkt.", "The way in closed, and a backup that works.", "L'entrée fermée, et une sauvegarde qui fonctionne.")),
    ],
    facts: [
      item(t("Start", "Start", "Début"), t("Zo snel mogelijk", "As soon as we can", "Dès que possible")),
      item(t("Vorm", "Format", "Forme"), t("Eenmalig", "One-off", "Ponctuel")),
      item(t("Daarna", "After", "Ensuite"), t("Onderhoud mogelijk", "Maintenance available", "Maintenance possible")),
    ],
  },
  seo: {
    icon: Search,
    title: t("SEO diensten", "SEO services", "Services SEO"),
    subtitle: t(
      "Gevonden worden op de zoekopdrachten die bij uw werk horen, in uw regio.",
      "Found on the searches that match your work, in your area.",
      "Être trouvé sur les recherches qui correspondent à votre travail, dans votre région.",
    ),
    paragraphs: {
      nl: [
        "We kiezen een klein aantal zoekopdrachten die een klant echt typt, niet een lijst van honderd trefwoorden. De site krijgt pagina's die die vraag beantwoorden, met een titel en een structuur die Google kan volgen.",
        "U kunt stoppen na de opzet, of maandelijks verdergaan. Dan sturen we bij op basis van wat er effectief wordt getoond, en krijgt u een kort overzicht in plaats van een dashboard dat u niet opent.",
      ],
      en: [
        "We pick a small set of searches a customer actually types, not a list of a hundred keywords. The site gets pages that answer that question, with a title and a structure Google can follow.",
        "You can stop after the setup, or continue monthly. Then we adjust based on what is actually shown, and you get a short summary instead of a dashboard you never open.",
      ],
      fr: [
        "Nous choisissons un petit nombre de recherches qu'un client tape vraiment, pas une liste de cent mots-clés. Le site reçoit des pages qui répondent à cette question, avec un titre et une structure que Google peut suivre.",
        "Vous pouvez vous arrêter après la mise en place, ou continuer chaque mois. Nous ajustons alors selon ce qui s'affiche vraiment, et vous recevez un court résumé plutôt qu'un tableau de bord que vous n'ouvrez pas.",
      ],
    },
    audience: t(
      "Lokale bedrijven die afhankelijk zijn van mensen die actief zoeken naar hun dienst.",
      "Local businesses that depend on people actively searching for their service.",
      "Entreprises locales qui dépendent de personnes qui cherchent activement leur service.",
    ),
    deliverables: [
      item(t("Zoeken", "Searches", "Recherches"), t("De woorden die uw klanten gebruiken, in uw taal.", "The words your customers use, in your language.", "Les mots que vos clients utilisent, dans votre langue.")),
      item(t("Pagina's", "Pages", "Pages"), t("Titels, teksten en links tussen de pagina's.", "Titles, copy and links between pages.", "Titres, textes et liens entre les pages.")),
      item(t("Lokaal", "Local", "Local"), t("Google Bedrijfsprofiel, als u een adres of werkgebied hebt.", "Google Business Profile, if you have an address or a service area.", "Fiche Google Business, si vous avez une adresse ou une zone.")),
      item(t("Opvolging", "Follow-up", "Suivi"), t("Een kort maandoverzicht, als u voor opvolging kiest.", "A short monthly note, if you choose follow-up.", "Une courte note mensuelle, si vous choisissez le suivi.")),
    ],
    steps: [
      item(t("Zoekwoorden", "Keywords", "Mots-clés"), t("We leggen vast waarop u gevonden wilt worden.", "We agree what you want to be found for.", "Nous fixons sur quoi vous voulez être trouvé.")),
      item(t("Site", "Site", "Site"), t("Pagina's en techniek worden daarop gezet.", "Pages and the technical base are set to that.", "Pages et base technique sont alignées là-dessus.")),
      item(t("Meten", "Measure", "Mesure"), t("Na enkele weken kijken we wat Google toont.", "After a few weeks we look at what Google shows.", "Après quelques semaines, nous regardons ce que Google affiche.")),
    ],
    facts: [
      item(t("Vorm", "Format", "Forme"), t("Opzet of maandelijks", "Setup or monthly", "Mise en place ou mensuel")),
      item(t("Eerste zicht", "First sign", "Premier signe"), t("Enkele weken", "A few weeks", "Quelques semaines")),
      item(t("Talen", "Languages", "Langues"), t("NL, FR of EN", "NL, FR or EN", "NL, FR ou EN")),
    ],
  },
  "google-ads": {
    icon: Zap,
    title: t("Google Ads", "Google Ads", "Google Ads"),
    subtitle: t(
      "Bovenaan in Google op een klein aantal zoekwoorden, met een pagina die daarbij past.",
      "At the top of Google for a small set of searches, with a page that matches.",
      "En haut de Google sur un petit nombre de recherches, avec une page qui correspond.",
    ),
    paragraphs: {
      nl: [
        "Ads zijn nuttig als u deze maand aanvragen nodig hebt. We zetten een campagne op rond weinig zoekwoorden, zodat het budget niet wegloopt op termen die niets opleveren.",
        "Het advertentiegeld betaalt u rechtstreeks aan Google. Wij rekenen de opzet en het beheer. U ziet wat een klik kost en welke zoekopdracht een aanvraag bracht.",
      ],
      en: [
        "Ads help when you need enquiries this month. We set up a campaign around few searches, so the budget does not leak into terms that lead nowhere.",
        "You pay the ad spend directly to Google. We charge for setup and management. You see what a click costs and which search brought an enquiry.",
      ],
      fr: [
        "Les annonces servent quand vous avez besoin de demandes ce mois-ci. Nous montons une campagne sur peu de recherches, pour que le budget ne parte pas sur des termes inutiles.",
        "Vous payez le budget pub directement à Google. Nous facturons la mise en place et la gestion. Vous voyez ce qu'un clic coûte et quelle recherche a amené une demande.",
      ],
    },
    audience: t(
      "Bedrijven die zichtbaar moeten zijn op zoekwoorden waar organisch scoren te lang duurt.",
      "Businesses that need to be visible on searches where organic ranking would take too long.",
      "Entreprises qui doivent être visibles sur des recherches où le référencement naturel prendrait trop de temps.",
    ),
    deliverables: [
      item(t("Campagne", "Campaign", "Campagne"), t("Zoekwoorden, advertenties en een dagbudget.", "Keywords, ads and a daily budget.", "Mots-clés, annonces et un budget quotidien.")),
      item(t("Landingspagina", "Landing page", "Page d'arrivée"), t("De pagina waar de klik naartoe gaat, als die nog ontbreekt.", "The page the click lands on, if you do not have one yet.", "La page où arrive le clic, si elle n'existe pas encore.")),
      item(t("Bijsturen", "Adjust", "Ajuster"), t("Zwakke zoekwoorden eruit, sterke houden we bij.", "Weak searches out, strong ones kept.", "Recherches faibles retirées, les fortes conservées.")),
      item(t("Inzicht", "Insight", "Lecture"), t("Wat u uitgeeft, en welke aanvragen daaruit komen.", "What you spend, and which enquiries come from it.", "Ce que vous dépensez, et quelles demandes en sortent.")),
    ],
    steps: [
      item(t("Doel", "Goal", "Objectif"), t("Welke aanvraag de advertentie moet opleveren.", "Which enquiry the ad should produce.", "Quelle demande l'annonce doit produire.")),
      item(t("Live", "Live", "En ligne"), t("Campagne aan, met een plafond per dag.", "Campaign on, with a daily cap.", "Campagne active, avec un plafond par jour.")),
      item(t("Maand", "Month", "Mois"), t("We schrappen wat niets oplevert en houden de rest.", "We cut what leads nowhere and keep the rest.", "Nous retirons ce qui ne mène nulle part et gardons le reste.")),
    ],
    facts: [
      item(t("Advertentiebudget", "Ad spend", "Budget pub"), t("Rechtstreeks aan Google", "Paid to Google", "Payé à Google")),
      item(t("Beheer", "Management", "Gestion"), t("Maandelijks", "Monthly", "Mensuel")),
      item(t("Start", "Start", "Début"), t("Binnen een week", "Within a week", "Sous une semaine")),
    ],
  },
  hosting: {
    icon: Server,
    title: t("Webhosting en onderhoud", "Hosting and maintenance", "Hébergement et entretien"),
    subtitle: t(
      "De site online, met back-up, updates en iemand die opneemt als er iets stuk is.",
      "The site online, with backups, updates and someone who answers when something breaks.",
      "Le site en ligne, avec sauvegardes, mises à jour et quelqu'un qui répond si quelque chose casse.",
    ),
    paragraphs: {
      nl: [
        "De site staat op snelle hosting, met SSL en een dagelijkse back-up buiten de server. Updates doen we voor u een melding krijgt.",
        "U hoeft geen paneel te leren. Als een formulier niet aankomt of een pagina stuk is, mailt u ons. Dat zit in het onderhoud, niet in een aparte ticketwachtrij.",
      ],
      en: [
        "The site sits on fast hosting, with SSL and a daily backup kept off the server. We apply updates before you get a warning.",
        "You do not need to learn a control panel. If a form does not arrive or a page breaks, you email us. That is part of maintenance, not a separate ticket queue.",
      ],
      fr: [
        "Le site est sur un hébergement rapide, avec SSL et une sauvegarde quotidienne hors du serveur. Nous faisons les mises à jour avant que vous receviez un avertissement.",
        "Vous n'avez pas à apprendre un panneau. Si un formulaire n'arrive pas ou qu'une page casse, vous nous écrivez. C'est compris dans l'entretien, pas dans une file de tickets à part.",
      ],
    },
    audience: t(
      "Wie een site bij ons liet bouwen, of een site heeft die nu bij een trage of onduidelijke host staat.",
      "Anyone who had a site built with us, or has one sitting with a slow or unclear host.",
      "Quelqu'un qui a fait construire un site chez nous, ou dont le site est chez un hébergeur lent ou confus.",
    ),
    deliverables: [
      item(t("Hosting", "Hosting", "Hébergement"), t("Snel, met SSL op uw domein.", "Fast, with SSL on your domain.", "Rapide, avec SSL sur votre domaine.")),
      item(t("Back-ups", "Backups", "Sauvegardes"), t("Dagelijks, en terug te zetten.", "Daily, and restorable.", "Quotidiennes, et restaurables.")),
      item(t("Updates", "Updates", "Mises à jour"), t("Software bijgewerkt voor het een probleem wordt.", "Software updated before it becomes a problem.", "Logiciel mis à jour avant que cela devienne un problème.")),
      item(t("Bereikbaar", "Reachable", "Joignable"), t("Een aanspreekpunt per mail als er iets stuk is.", "A person by email when something breaks.", "Un interlocuteur par e-mail si quelque chose casse.")),
    ],
    steps: [
      item(t("Overzet", "Move", "Transfert"), t("Bestaande site verhuizen we zonder onderbreking waar dat kan.", "We move an existing site without downtime where we can.", "Nous transférons un site existant sans interruption quand c'est possible.")),
      item(t("Inrichten", "Set up", "Mise en place"), t("SSL, back-up en monitoring aan.", "SSL, backup and monitoring on.", "SSL, sauvegarde et surveillance actifs.")),
      item(t("Doorlopend", "Ongoing", "Continu"), t("Updates en vragen lopen via hetzelfde adres.", "Updates and questions go through the same address.", "Mises à jour et questions passent par la même adresse.")),
    ],
    facts: [
      item(t("Vorm", "Format", "Forme"), t("Maandelijks of jaarlijks", "Monthly or yearly", "Mensuel ou annuel")),
      item(t("Back-up", "Backup", "Sauvegarde"), t("Dagelijks", "Daily", "Quotidienne")),
      item(t("Contact", "Contact", "Contact"), t("Per mail", "By email", "Par e-mail")),
    ],
  },
  statistieken: {
    icon: Users,
    title: t("Bezoekersstatistieken", "Visitor statistics", "Statistiques de visite"),
    subtitle: t(
      "Hoeveel mensen komen, welke pagina ze bekijken, en of ze het formulier invullen.",
      "How many people come, which page they view, and whether they complete the form.",
      "Combien de personnes viennent, quelle page elles voient, et si elles remplissent le formulaire.",
    ),
    paragraphs: {
      nl: [
        "U krijgt cijfers van uw eigen site, niet een tool die bezoekers over het hele web volgt. Bezoek, pagina's en afgeronde formulieren. Dat volstaat om te zien wat werkt.",
        "Op pagina's met veel bezoek en weinig aanvragen zetten we een heatmap: waar mensen klikken, en waar niet. We tonen waar u moet kijken, in plaats van alleen een login door te sturen.",
      ],
      en: [
        "You get numbers from your own site, not a tool that follows visitors across the web. Visits, pages and completed forms. That is enough to see what works.",
        "On pages with many visits and few enquiries we add a heatmap: where people click, and where they do not. We show you where to look, instead of only sending a login.",
      ],
      fr: [
        "Vous recevez les chiffres de votre propre site, pas un outil qui suit les visiteurs sur tout le web. Visites, pages et formulaires terminés. Cela suffit pour voir ce qui fonctionne.",
        "Sur les pages très visitées et peu demandées, nous ajoutons une heatmap : où les gens cliquent, et où non. Nous montrons où regarder, au lieu d'envoyer seulement un accès.",
      ],
    },
    audience: t(
      "Wie beslissingen over de site wil nemen op cijfers, niet op een indruk.",
      "Anyone who wants to decide about the site from numbers, not from a feeling.",
      "Quelqu'un qui veut décider du site à partir de chiffres, pas d'une impression.",
    ),
    deliverables: [
      item(t("Cijfers", "Numbers", "Chiffres"), t("Bezoek, pagina's en afgeronde formulieren.", "Visits, pages and completed forms.", "Visites, pages et formulaires terminés.")),
      item(t("Privacy", "Privacy", "Vie privée"), t("Een opzet die past bij de Belgische regels.", "A setup that fits Belgian rules.", "Une mise en place conforme aux règles belges.")),
      item(t("Heatmaps", "Heatmaps", "Heatmaps"), t("Waar mensen klikken, op de pagina's die ertoe doen.", "Where people click, on the pages that matter.", "Où les gens cliquent, sur les pages qui comptent.")),
      item(t("Uitleg", "Walkthrough", "Explication"), t("We tonen welke cijfers u maand na maand vergelijkt.", "We show which numbers to compare month to month.", "Nous montrons quels chiffres comparer mois après mois.")),
    ],
    steps: [
      item(t("Doel", "Goal", "Objectif"), t("Welk formulier of welke knop telt als aanvraag.", "Which form or button counts as an enquiry.", "Quel formulaire ou bouton compte comme une demande.")),
      item(t("Plaatsen", "Install", "Installation"), t("Meten en, waar nuttig, een heatmap.", "Measurement and, where useful, a heatmap.", "Mesure et, là où c'est utile, une heatmap.")),
      item(t("Lezen", "Read", "Lecture"), t("Een korte uitleg, zodat de cijfers bruikbaar zijn.", "A short explanation, so the numbers are usable.", "Une courte explication, pour que les chiffres soient utilisables.")),
    ],
    facts: [
      item(t("Vorm", "Format", "Forme"), t("Eenmalige opzet", "One-time setup", "Mise en place unique")),
      item(t("Gegevens", "Data", "Données"), t("Alleen uw site", "Your site only", "Uniquement votre site")),
      item(t("Cookies", "Cookies", "Cookies"), t("Alleen als het nodig is", "Only if required", "Seulement si nécessaire")),
    ],
  },
  microsoft365: {
    icon: Mail,
    title: t("Mail met Microsoft 365", "Mail with Microsoft 365", "Mail avec Microsoft 365"),
    subtitle: t(
      "Mail op uw eigen domein, in Outlook, op de telefoon en bij uw collega's.",
      "Mail on your own domain, in Outlook, on the phone and with your colleagues.",
      "Le mail sur votre propre domaine, dans Outlook, sur le téléphone et avec vos collègues.",
    ),
    paragraphs: {
      nl: [
        "info@uwbedrijf.be in plaats van een gratis adres. We zetten de mailboxen, de agenda en de koppeling op telefoon en computer. Office-apps zitten erbij als u dat plan neemt.",
        "De domeinrecords en de omleiding van uw oude adres doen wij. U hoeft niet zelf in een DNS-paneel te staan. Oude mail nemen we mee waar dat technisch kan.",
      ],
      en: [
        "info@yourcompany.be instead of a free address. We set up the mailboxes, the calendar and the link on phone and computer. Office apps are included if you take that plan.",
        "We handle the domain records and forwarding from your old address. You do not have to stand in a DNS panel. We bring old mail across where that is technically possible.",
      ],
      fr: [
        "info@votreentreprise.be à la place d'une adresse gratuite. Nous mettons en place les boîtes, l'agenda et la liaison sur téléphone et ordinateur. Les applications Office sont incluses si vous prenez ce plan.",
        "Nous gérons les enregistrements du domaine et le renvoi de votre ancienne adresse. Vous n'avez pas à rester dans un panneau DNS. Nous reprenons l'ancien mail là où c'est techniquement possible.",
      ],
    },
    audience: t(
      "Zelfstandigen en teams die nog mailen vanaf Gmail, Hotmail of een gratis adres.",
      "Sole traders and teams still emailing from Gmail, Hotmail or another free address.",
      "Indépendants et équipes qui écrivent encore depuis Gmail, Hotmail ou une adresse gratuite.",
    ),
    deliverables: [
      item(t("Mailboxen", "Mailboxes", "Boîtes"), t("Op uw domein, voor u en voor het team.", "On your domain, for you and the team.", "Sur votre domaine, pour vous et l'équipe.")),
      item(t("Overzet", "Move", "Transfert"), t("Oude mail mee, waar de provider dat toelaat.", "Old mail included, where the provider allows it.", "Ancien mail repris, là où le fournisseur le permet.")),
      item(t("Toestellen", "Devices", "Appareils"), t("Telefoon en computer gekoppeld aan Outlook.", "Phone and computer linked to Outlook.", "Téléphone et ordinateur liés à Outlook.")),
      item(t("Office", "Office", "Office"), t("Word, Excel en Teams volgens het gekozen plan.", "Word, Excel and Teams according to the plan you choose.", "Word, Excel et Teams selon le plan choisi.")),
    ],
    steps: [
      item(t("Namen", "Names", "Noms"), t("Welke adressen, en wie welke mailbox krijgt.", "Which addresses, and who gets which mailbox.", "Quelles adresses, et qui reçoit quelle boîte.")),
      item(t("Domein", "Domain", "Domaine"), t("Records gezet, mail begint binnen te komen.", "Records set, mail starts arriving.", "Enregistrements posés, le mail commence à arriver.")),
      item(t("Toestellen", "Devices", "Appareils"), t("We koppelen telefoon en computer, of we leggen het vast in een korte handleiding.", "We connect phone and computer, or write it down in a short guide.", "Nous lions téléphone et ordinateur, ou nous l'écrivons dans un court guide.")),
    ],
    facts: [
      item(t("Licenties", "Licences", "Licences"), t("Via Microsoft", "Through Microsoft", "Via Microsoft")),
      item(t("Opzet", "Setup", "Mise en place"), t("Door ons", "By us", "Par nous")),
      item(t("Duur", "Time", "Durée"), t("Enkele dagen", "A few days", "Quelques jours")),
    ],
  },
};
