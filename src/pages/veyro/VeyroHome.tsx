import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";
import { VEYRO_DOWNLOAD_URL, VEYRO_SITE_URL, VEYRO_VERSION } from "@/data/portfolio";
import { Landscape } from "./Landscape";
import { veyroCopy as c } from "./copy";
import "./vx.css";

const langs: Language[] = ["nl", "en", "fr"];

export default function VeyroHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const dark = resolvedTheme === "dark";
  const L = language;

  useEffect(() => {
    document.title = c.metaTitle[L];
    const description = c.metaDesc[L];
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", VEYRO_SITE_URL);
    document.querySelector('link[rel="icon"]')?.setAttribute("href", "/veyro/icon.png");
    for (const [name, value] of Object.entries({
      description,
      "og:description": description,
      "og:title": document.title,
      "og:url": VEYRO_SITE_URL,
      "og:image": VEYRO_SITE_URL + "/veyro/shots/horizon.png",
      "og:image:alt": "Veyro",
      "og:locale": L === "nl" ? "nl_BE" : L === "fr" ? "fr_BE" : "en_US",
    })) {
      document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute("content", value);
    }
  }, [L]);

  const scenes = [
    ["/veyro/shots/studio-core.png", "Studio", c.promises[1]],
    ["/veyro/shots/flow-core.png", "Flow", c.promises[3]],
    ["/veyro/shots/shield-core.png", "Shield", c.promises[2]],
    ["/veyro/shots/menus-core.png", "Detail", c.promises[4]],
    ["/veyro/shots/settings-core.png", "Core", c.promises[6]],
  ] as const;

  return (
    <div className={dark ? "vx night" : "vx"} id="top">
      <header className="vx-bar">
        <a href="#top">
          <img src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"} alt="Veyro" />
        </a>
        <nav>
          <a href="#promises">{c.nav.promises[L]}</a>
          <a href="#films">{c.nav.demo[L]}</a>
          <a href="#faq">{c.nav.faq[L]}</a>
        </nav>
        <div className="vx-tools">
          <div className="vx-langs">
            {langs.map((code) => (
              <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a className="vx-dl" href={VEYRO_DOWNLOAD_URL}>
            {c.download[L]}
          </a>
        </div>
      </header>

      <section className="vx-hero">
        <Landscape outer />
        <div className="vx-hero-copy">
          <p className="vx-kicker">{c.heroKicker[L]}</p>
          <h1>
            {c.heroTitle[L].split("\n").map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </h1>
          <p>{c.heroLead[L]}</p>
          <a className="vx-dl" href={VEYRO_DOWNLOAD_URL}>
            {c.downloadMac[L]}
          </a>
        </div>
        <div className="vx-hero-shot">
          <img src="/veyro/shots/horizon.png" alt="Veyro Horizon" />
          <span>Horizon</span>
        </div>
      </section>

      <section className="vx-rail" id="promises">
        {c.promises.map((item, i) => (
          <article key={item.title.en}>
            <b>0{i + 1}</b>
            <div>
              <h3>{item.title[L]}</h3>
              <p>{item.body[L]}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="vx-films" id="films">
        {scenes.map(([src, kicker, copy]) => (
          <article key={src}>
            <img src={src} alt={kicker} />
            <div>
              <p className="vx-kicker">{kicker}</p>
              <div>
                <h2>{copy.title[L]}</h2>
                <p>{copy.body[L]}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="vx-faq" id="faq">
        <h2>{c.faqTitle[L]}</h2>
        {c.faq.map((item) => (
          <details key={item.q.en}>
            <summary>
              {item.q[L]}
              <span>+</span>
            </summary>
            <p>{item.a[L]}</p>
          </details>
        ))}
      </section>

      <section className="vx-end">
        <Landscape outer />
        <h2>{c.endTitle[L]}</h2>
        <a className="vx-dl" href={VEYRO_DOWNLOAD_URL}>
          {c.downloadMac[L]}
        </a>
        <a className="meta" href={VEYRO_DOWNLOAD_URL}>
          Apple Silicon · v{VEYRO_VERSION} · ZIP
        </a>
      </section>

      <footer className="vx-foot">
        <img src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"} alt="Veyro" />
        <a href="https://www.codevio.be">Codevio</a>
      </footer>
    </div>
  );
}
