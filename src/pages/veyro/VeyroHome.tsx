import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Columns2,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Zap,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import {
  VEYRO_DOWNLOAD_URL,
  VEYRO_ZIP_URL,
  VEYRO_SITE_URL,
} from "@/data/portfolio";
import BrowserDemo from "./BrowserDemo";
import { Landscape } from "./Landscape";
import "./veyro.css";

const features = [
  [
    Palette,
    "A new tab of your own",
    "Pick a background and accent color. Keep the clock and favorite sites close, or clear the page for a single search field. Add bookmarks and recent visits as widgets.",
  ],
  [
    SlidersHorizontal,
    "Every detail in reach",
    "Move tabs to the side or keep them across the top. Choose square, rounded or pill-shaped tabs. Adjust spacing, blur and transparency, then move or hide the sidebar.",
  ],
  [
    Layers,
    "Separate workspaces",
    "Keep project tabs together and your personal tabs a click away. Switch spaces from the sidebar, then use session restore to pick up where you left off.",
  ],
  [
    Columns2,
    "Two pages, one window",
    "Read a brief beside a draft or stack two pages vertically. Exit split view when you’re done comparing, or turn on Focus mode to hide the toolbar and sidebar.",
  ],
  [
    ShieldCheck,
    "Privacy preferences",
    "Choose whether to request HTTPS, send Do Not Track and limit third-party cookies, ads and trackers. Blocking support depends on the desktop engine.",
  ],
  [
    Keyboard,
    "Controls that fit you",
    "Review keyboard shortcuts, turn down motion, increase contrast or make text larger. Choose a search engine, a homepage and where downloads go.",
  ],
] as const;

const commands = [
  [
    "Find a tab",
    "Search open tabs by title or address and jump straight back to the page you need.",
    "⇧ ⌘ A",
  ],
  [
    "Start a search",
    "Move directly to the address bar to type a URL or search with your chosen engine.",
    "⌘ L",
  ],
  [
    "Clear the sidebar",
    "Give a wide spreadsheet or a long article more room with a single shortcut.",
    "⌘ B",
  ],
  [
    "Open settings",
    "Change your layout, startup behavior and download preferences without looking through menus.",
    "⌘ ,",
  ],
];

function Download() {
  return (
    <a className="v-btn" href={VEYRO_DOWNLOAD_URL}>
      <svg
        width="19"
        height="21"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M17 0c.2 1.5-.6 3.1-1.5 4.1-1 1-2.3 1.7-3.8 1.6-.2-1.4.5-2.9 1.5-4A5.7 5.7 0 0117 0ZM21.6 17.5c-.5 1.4-1.2 2.8-2.2 4.2-1.1 1.5-2 2.3-3.4 2.3-1.3 0-2.3-.9-4.1-.9s-2.9.9-4.1.9c-1.4 0-2.5-1.1-3.5-2.6C1.4 17.3.1 10.3 4.4 7.3A5.9 5.9 0 018 6.1c1.6 0 3.1 1 4.1 1 1 0 2.9-1.2 4.8-1.1 1.8.1 3.3.8 4.4 2.3-4 2.4-3.6 7.5.3 9.2Z" />
      </svg>
      Download for Mac
    </a>
  );
}

export default function VeyroHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const [open, setOpen] = useState(false);
  const [command, setCommand] = useState(0);
  useEffect(() => {
    document.documentElement.lang = "en";
    document.title = "Veyro Browser for Mac — Built for speed. Made for you.";
    const description =
      "Customize your Mac browser with Veyro. Try workspaces, split view, themes and new tab shortcuts in a live preview.";
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", VEYRO_SITE_URL);
    document
      .querySelector('link[rel="icon"]')
      ?.setAttribute("href", "/veyro/icon.png");
    for (const [name, value] of Object.entries({
      description,
      "og:description": description,
      "og:title": document.title,
      "og:url": VEYRO_SITE_URL,
      "og:image": VEYRO_SITE_URL + "/portfolio/veyro-browser.jpg",
      "og:image:alt": "Veyro Browser",
      "og:locale": "en_US",
    })) {
      document
        .querySelector(`meta[name="${name}"],meta[property="${name}"]`)
        ?.setAttribute("content", value);
    }
  }, []);
  const wordmark = (
    <img
      width="112"
      src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"}
      alt="Veyro"
    />
  );
  function preview(customize: boolean) {
    setOpen(customize);
    document
      .getElementById("demo")
      ?.scrollIntoView({
        block: "center",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <div id="top" className={"veyro-site " + (dark ? "night" : "")}>
      <main>
        <section className="v-hero">
          <Landscape outer />
          <header>
            <a href="#top">{wordmark}</a>
            <nav>
              <a href="#features">Features</a>
              <a href="#performance">Performance</a>
              <button onClick={() => preview(false)}>Live demo</button>
              <a href="#faq">FAQ</a>
            </nav>
            <div>
              <button
                aria-label="Toggle theme"
                onClick={() => setTheme(dark ? "light" : "dark")}
              >
                {dark ? <Sun /> : <Moon />}
              </button>
              <a className="v-btn" href={VEYRO_DOWNLOAD_URL}>
                <ArrowDownToLine size={16} />
                Download
              </a>
            </div>
          </header>
          <div className="v-intro">
            <h1>
              Built for speed.
              <br />
              <em>Made for you.</em>
            </h1>
            <p>
              Veyro is a high-performance browser for Mac that lets you
              <br className="v-wide" /> customize everything from your first tab
              to your entire workspace.
            </p>
            <div className="v-actions">
              <Download />
              <button className="v-btn ghost" onClick={() => preview(true)}>
                <SlidersHorizontal size={18} />
                Customize live
              </button>
            </div>
          </div>
          <BrowserDemo dark={dark} open={open} onOpen={setOpen} />
        </section>
        <div className="v-caption">
          <span />
          Live preview · Try P and W to switch workspaces. Searches and links
          open in a new tab.
        </div>
        <section className="v-section" id="features">
          <h2>
            Your browser, <em>down to the details.</em>
          </h2>
          <div className="v-grid">
            {features.map(([Icon, title, body]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="v-section v-speed" id="performance">
          <div>
            <Zap />
            <h2>
              Fewer steps.
              <br />
              <em>More speed.</em>
            </h2>
            <p>
              Veyro keeps open tabs loaded as you switch between them. Use tab
              search to skip the hunt, or restore your last session instead of
              reopening each site.
            </p>
          </div>
          <div>
            {commands.map(([name, , keys], i) => (
              <button
                key={name}
                onClick={() => setCommand(i)}
                aria-pressed={command === i}
              >
                {name}
                <kbd>{keys}</kbd>
              </button>
            ))}
            <p aria-live="polite">{commands[command][1]}</p>
          </div>
        </section>
        <section className="v-section v-faq" id="faq">
          <h2>
            Questions? <em>Answered.</em>
          </h2>
          {[
            [
              "Which Macs can run Veyro?",
              <>
                The current Mac download is built for Apple Silicon (M-series
                chips). Choose About This Mac in the Apple menu to check your
                chip.
              </>,
            ],
            [
              "How do I install Veyro?",
              <>
                Download the DMG, open it and drag Veyro to Applications. You
                can also <a href={VEYRO_ZIP_URL}>download the ZIP</a> and move
                the extracted app there. This build is unsigned. If macOS warns
                that the app is damaged or can’t be verified, stop and contact{" "}
                <a href="https://www.codevio.be">Codevio</a>.
              </>,
            ],
            [
              "What can I try on this page?",
              <>
                Switch between Personal and Work, try split view, change themes
                and add shortcuts. This preview resets on refresh. It uses Brave
                Search as shown in the preview design. The 1.1.0 download offers
                Google, DuckDuckGo and Bing, and its layout and widget options
                differ.
              </>,
            ],
            [
              "Where do I find history and downloads?",
              <>
                Open History to revisit a page, or Downloads to check file
                progress. In Settings you can choose a default folder or have
                Veyro ask each time.
              </>,
            ],
            [
              "Does the AI sidebar work offline?",
              <>
                The AI sidebar is a preview in this release. You can explore
                provider and model settings, but it does not yet generate live
                answers or page summaries.
              </>,
            ],
          ].map(([question, answer]) => (
            <details key={String(question)}>
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section className="v-end">
          <Landscape outer />
          <h2>
            Make Veyro <em>yours.</em>
          </h2>
          <Download />
          <a href={VEYRO_ZIP_URL}>
            Apple Silicon · v1.1.0 · ZIP download <ArrowUpRight size={14} />
          </a>
        </section>
      </main>
      <footer>
        <a href="#top">{wordmark}</a>
        <a href="https://www.codevio.be">A browser by Codevio ↗</a>
      </footer>
    </div>
  );
}
