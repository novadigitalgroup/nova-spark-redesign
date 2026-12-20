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

function Shot({ src, label }: { src: string; label: string }) {
  return (
    <figure className="vx-shot">
      <img src={src} alt={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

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
      "og:image:alt": "Veyro Horizon",
      "og:locale": L === "nl" ? "nl_BE" : L === "fr" ? "fr_BE" : "en_US",
    })) {
      document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute("content", value);
    }
  }, [L]);

  return (
    <div className={dark ? "vx night" : "vx"} id="top">
      <header className="vx-bar">
        <a href="#top">
          <img src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"} alt="Veyro" />
        </a>
        <nav>
          <a href="#films">{c.nav.demo[L]}</a>
          <a href="#promises">{c.nav.promises[L]}</a>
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

      <section className="vx-films" id="films">
        <header className="vx-films-head">
          <p className="vx-kicker">{c.nav.demo[L]}</p>
          <h2>{c.filmsTitle[L]}</h2>
          <p>{c.filmsLead[L]}</p>
          <nav className="vx-jump" aria-label={c.nav.demo[L]}>
            {c.acts.map((act) => (
              <a key={act.id} href={"#" + act.id}>
                {act.kicker[L]}
              </a>
            ))}
          </nav>
        </header>
        {c.acts.map((act) => (
          <article key={act.id} id={act.id} className={"vx-act vx-act-" + act.kind}>
            <header>
              <p className="vx-kicker">{act.kicker[L]}</p>
              <h2>{act.title[L]}</h2>
              <p>{act.body[L]}</p>
            </header>
            {act.kind === "pair" || act.kind === "solo" ? (
              <div className={act.kind === "pair" ? "vx-shot-row" : "vx-shot-solo"}>
                {act.shots.map((shot) => (
                  <Shot key={shot.src} src={shot.src} label={shot.label[L]} />
                ))}
              </div>
            ) : null}
            {act.kind === "work"
              ? act.beats.map((beat, index) => (
                  <section
                    key={beat.id}
                    id={beat.id}
                    className={
                      "vx-beat" +
                      (beat.layout === "split" ? " vx-beat-split" : "") +
                      (beat.layout === "split" && index === 2 ? " is-flip" : "")
                    }
                  >
                    <header>
                      <p className="vx-kicker">{beat.kicker[L]}</p>
                      <h3>{beat.title[L]}</h3>
                      <p>{beat.body[L]}</p>
                    </header>
                    <div className={beat.layout === "pair" ? "vx-shot-row" : "vx-shot-solo"}>
                      {beat.shots.map((shot) => (
                        <Shot key={shot.src} src={shot.src} label={shot.label[L]} />
                      ))}
                    </div>
                  </section>
                ))
              : null}
            {act.kind === "look" ? (
              <>
                <section className="vx-look" id="studio">
                  <header>
                    <p className="vx-kicker">{act.studio.kicker[L]}</p>
                    <h3>{act.studio.title[L]}</h3>
                    <p>{act.studio.body[L]}</p>
                  </header>
                  <div className="vx-studio">
                    <Shot src={act.studio.shots[0].src} label={act.studio.shots[0].label[L]} />
                    <Shot src={act.studio.shots[1].src} label={act.studio.shots[1].label[L]} />
                    <div className="vx-shot-row">
                      {act.studio.shots.slice(2).map((shot) => (
                        <Shot key={shot.src} src={shot.src} label={shot.label[L]} />
                      ))}
                    </div>
                  </div>
                </section>
                <section className="vx-look vx-look-window" id="minimal">
                  <header>
                    <p className="vx-kicker">{act.window.kicker[L]}</p>
                    <h3>{act.window.title[L]}</h3>
                    <p>{act.window.body[L]}</p>
                  </header>
                  <div className="vx-shot-solo">
                    {act.window.shots.map((shot) => (
                      <Shot key={shot.src} src={shot.src} label={shot.label[L]} />
                    ))}
                  </div>
                </section>
              </>
            ) : null}
          </article>
        ))}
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
          Apple Silicon · v{VEYRO_VERSION} · DMG
        </a>
      </section>

      <footer className="vx-foot">
        <img src={dark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"} alt="Veyro" />
        <a href="https://www.codevio.be">Codevio</a>
      </footer>
    </div>
  );
}
