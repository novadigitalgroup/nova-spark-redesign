import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";
import { VEYRO_DOWNLOAD_URL, VEYRO_SITE_URL, VEYRO_VERSION } from "@/data/portfolio";
import { Landscape } from "./Landscape";
import { veyroCopy as c } from "./copy";
import "./vx.css";

const langs: Language[] = ["nl", "en", "fr"];

const moduleShots: Record<number, string> = {
  0: "/veyro/shots/settings-core.png",
  1: "/veyro/shots/flow-core.png",
  3: "/veyro/shots/shield-core.png",
  4: "/veyro/shots/studio-core.png",
  12: "/veyro/shots/horizon.png",
};

function SystemVisual({ index }: { index: number }) {
  const shot = moduleShots[index];
  if (shot) return <img key={shot} src={shot} alt="" draggable={false} />;
  const mock: Record<number, ReactNode> = {
    2: (
      <div className="row">
        <span className="chip on">Personal</span>
        <span className="chip">Work</span>
      </div>
    ),
    5: (
      <div className="bars">
        <i style={{ width: "34%" }} />
        <i style={{ width: "62%" }} />
        <i style={{ width: "24%" }} />
      </div>
    ),
    6: <div className="frame">FOCUS</div>,
    7: (
      <div className="list">
        <i className="hit" />
        <i />
        <i />
      </div>
    ),
    8: (
      <div className="row">
        <span className="chip">Mac</span>
        <span className="chip on">iPhone</span>
      </div>
    ),
    9: (
      <div className="list">
        <i />
        <i className="hit" />
      </div>
    ),
    10: (
      <div className="row">
        <span className="chip on">01</span>
        <span className="chip">02</span>
        <span className="chip">03</span>
      </div>
    ),
    11: <div className="frame">VAULT</div>,
    13: (
      <div className="bars">
        <i style={{ width: "78%" }} />
      </div>
    ),
  };
  return (
    <div className="vx-mock" aria-hidden>
      {mock[index]}
    </div>
  );
}

export default function VeyroHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const dark = resolvedTheme === "dark";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const L = language;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setActive((n) => (n + 1) % c.modules.length), 4200);
    return () => window.clearInterval(id);
  }, [paused]);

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
          <a href="#system">{c.nav.system[L]}</a>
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

      <section
        className="vx-system"
        id="system"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="vx-index">
          <h2>{c.systemTitle[L]}</h2>
          {c.modules.map(([name], i) => (
            <button key={name} type="button" className={active === i ? "is-on" : ""} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {name.replace("Veyro ", "")}
            </button>
          ))}
        </div>
        <figure className="vx-stage">
          <SystemVisual index={active} />
          <figcaption>
            <strong>{c.modules[active][0]}</strong>
            <span>{c.modules[active][1][L]}</span>
          </figcaption>
        </figure>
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
