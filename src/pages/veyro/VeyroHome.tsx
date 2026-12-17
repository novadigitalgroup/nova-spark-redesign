import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Language } from "@/lib/i18n/translations";
import { VEYRO_DOWNLOAD_URL, VEYRO_SITE_URL, VEYRO_VERSION } from "@/data/portfolio";
import { Landscape } from "./Landscape";
import { veyroCopy as c } from "./copy";
import "./veyro.css";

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
  if (shot) {
    return <img key={shot} src={shot} alt="" draggable={false} />;
  }
  return (
    <div key={index} className={`vp-mock m${index}`} aria-hidden>
      {index === 2 && (
        <>
          <div className="pill on">Personal</div>
          <div className="pill">Work</div>
          <div className="cols"><span /><span /><span /></div>
        </>
      )}
      {index === 5 && (
        <div className="meters">
          <label>CPU <b style={{ width: "34%" }} /></label>
          <label>RAM <b style={{ width: "58%" }} /></label>
          <label>GPU <b style={{ width: "22%" }} /></label>
        </div>
      )}
      {index === 6 && <div className="focus"><span>Focus</span></div>}
      {index === 7 && (
        <div className="cmd">
          <em>⌘ K</em>
          <i />
          <i />
          <i className="hit" />
        </div>
      )}
      {index === 8 && (
        <div className="sync">
          <span>Mac</span><b />
          <span>iPhone</span>
        </div>
      )}
      {index === 9 && (
        <div className="ai">
          <p>Summarise this page</p>
          <p className="reply" />
        </div>
      )}
      {index === 10 && (
        <ol>
          <li>Open</li>
          <li>Fill</li>
          <li>Save</li>
        </ol>
      )}
      {index === 11 && <div className="vault"><span /></div>}
      {index === 13 && (
        <div className="upd">
          <b />
          <small>1.8.0</small>
        </div>
      )}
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
      "og:image:alt": "Veyro Browser",
      "og:locale": L === "nl" ? "nl_BE" : L === "fr" ? "fr_BE" : "en_US",
    })) {
      document
        .querySelector(`meta[name="${name}"],meta[property="${name}"]`)
        ?.setAttribute("content", value);
    }
  }, [L]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".vp-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.18 },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [L]);

  const wordmark = (
    <img
      width="112"
      src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"}
      alt="Veyro"
    />
  );

  const [line1, line2] = c.heroTitle[L].split("\n");
  const scenes = [
    {
      src: "/veyro/shots/studio-core.png",
      kicker: "Veyro Studio",
      title: c.promises[1].title[L],
      body: c.promises[1].body[L],
    },
    {
      src: "/veyro/shots/flow-core.png",
      kicker: "Veyro Flow",
      title: c.promises[3].title[L],
      body: c.promises[3].body[L],
    },
    {
      src: "/veyro/shots/shield-core.png",
      kicker: "Veyro Shield",
      title: c.promises[2].title[L],
      body: c.promises[2].body[L],
    },
    {
      src: "/veyro/shots/menus-core.png",
      kicker: "Veyro Studio",
      title: c.promises[4].title[L],
      body: c.promises[4].body[L],
    },
    {
      src: "/veyro/shots/settings-core.png",
      kicker: "Veyro Core",
      title: c.promises[6].title[L],
      body: c.promises[6].body[L],
    },
  ];

  return (
    <div id="top" className={"veyro-site " + (dark ? "night" : "")}>
      <main>
        <section className="v-hero">
          <Landscape outer />
          <header>
            <a href="#top">{wordmark}</a>
            <nav>
              <a href="#promises">{c.nav.promises[L]}</a>
              <a href="#system">{c.nav.system[L]}</a>
              <a href="#look">{c.nav.demo[L]}</a>
              <a href="#faq">{c.nav.faq[L]}</a>
            </nav>
            <div>
              <div className="vp-langs" role="group" aria-label="Language">
                {langs.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={language === code}
                    onClick={() => setLanguage(code)}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <button aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")}>
                {dark ? <Sun /> : <Moon />}
              </button>
              <a className="v-btn" href={VEYRO_DOWNLOAD_URL}>
                <ArrowDownToLine size={16} />
                {c.download[L]}
              </a>
            </div>
          </header>
          <div className="v-intro">
            <p className="vp-kicker">{c.heroKicker[L]}</p>
            <h1>
              <span className="vp-line">{line1}</span>
              <br />
              <em className="vp-line delay">{line2}</em>
            </h1>
            <p>{c.heroLead[L]}</p>
            <div className="v-actions">
              <a className="v-btn" href={VEYRO_DOWNLOAD_URL}>
                <svg width="19" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17 0c.2 1.5-.6 3.1-1.5 4.1-1 1-2.3 1.7-3.8 1.6-.2-1.4.5-2.9 1.5-4A5.7 5.7 0 0117 0ZM21.6 17.5c-.5 1.4-1.2 2.8-2.2 4.2-1.1 1.5-2 2.3-3.4 2.3-1.3 0-2.3-.9-4.1-.9s-2.9.9-4.1.9c-1.4 0-2.5-1.1-3.5-2.6C1.4 17.3.1 10.3 4.4 7.3A5.9 5.9 0 018 6.1c1.6 0 3.1 1 4.1 1 1 0 2.9-1.2 4.8-1.1 1.8.1 3.3.8 4.4 2.3-4 2.4-3.6 7.5.3 9.2Z" />
                </svg>
                {c.downloadMac[L]}
              </a>
            </div>
          </div>
          <figure className="vp-frame" id="look">
            <img src="/veyro/shots/horizon.png" alt="Veyro Horizon" draggable={false} />
          </figure>
        </section>

        <div className="vp-marquee" aria-hidden>
          <div>
            {[0, 1].map((copy) => (
              <span key={copy}>
                {c.modules.map(([name]) => (
                  <b key={name + copy}>{name}</b>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="v-caption">
          <span />
          {c.caption[L]}
        </div>

        <section className="vp-chapters" id="look-detail">
          {scenes.map((scene, i) => (
            <article key={scene.src} className={i % 2 ? "is-flip vp-reveal" : "vp-reveal"}>
              <img src={scene.src} alt={scene.kicker} draggable={false} />
              <div>
                <p className="vp-kicker">{scene.kicker}</p>
                <h2>{scene.title}</h2>
                <p>{scene.body}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="v-section" id="promises">
          <h2 className="vp-reveal">{c.promisesTitle[L]}</h2>
          <p className="vp-lead vp-reveal">{c.promisesLead[L]}</p>
          <ol className="vp-promises">
            {c.promises.map((item, i) => (
              <li key={item.title.en} className="vp-reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <span>0{i + 1}</span>
                <h3>{item.title[L]}</h3>
                <p>{item.body[L]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="v-section" id="system">
          <h2 className="vp-reveal">{c.systemTitle[L]}</h2>
          <p className="vp-lead vp-reveal">{c.systemLead[L]}</p>
          <div
            className="vp-stage"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <figure className="vp-screen">
              <SystemVisual index={active} />
              <figcaption>
                <strong>{c.modules[active][0]}</strong>
                <span>{c.modules[active][1][L]}</span>
              </figcaption>
            </figure>
            <div className="vp-modules" role="tablist">
              {c.modules.map(([name], i) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={active === i ? "is-on" : ""}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {name.replace("Veyro ", "")}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="v-section v-faq" id="faq">
          <h2>{c.faqTitle[L]}</h2>
          {c.faq.map((item) => (
            <details key={item.q.en}>
              <summary>
                {item.q[L]}
                <span className="vp-plus">+</span>
              </summary>
              <p>{item.a[L]}</p>
            </details>
          ))}
        </section>

        <section className="v-end">
          <Landscape outer />
          <h2>
            {c.endTitle[L].split(" ").slice(0, -1).join(" ")} <em>{c.endTitle[L].split(" ").slice(-1)}</em>
          </h2>
          <a className="v-btn" href={VEYRO_DOWNLOAD_URL}>
            <svg width="19" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17 0c.2 1.5-.6 3.1-1.5 4.1-1 1-2.3 1.7-3.8 1.6-.2-1.4.5-2.9 1.5-4A5.7 5.7 0 0117 0ZM21.6 17.5c-.5 1.4-1.2 2.8-2.2 4.2-1.1 1.5-2 2.3-3.4 2.3-1.3 0-2.3-.9-4.1-.9s-2.9.9-4.1.9c-1.4 0-2.5-1.1-3.5-2.6C1.4 17.3.1 10.3 4.4 7.3A5.9 5.9 0 018 6.1c1.6 0 3.1 1 4.1 1 1 0 2.9-1.2 4.8-1.1 1.8.1 3.3.8 4.4 2.3-4 2.4-3.6 7.5.3 9.2Z" />
            </svg>
            {c.downloadMac[L]}
          </a>
          <a href={VEYRO_DOWNLOAD_URL}>
            Apple Silicon · v{VEYRO_VERSION} · DMG <ArrowUpRight size={14} />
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
