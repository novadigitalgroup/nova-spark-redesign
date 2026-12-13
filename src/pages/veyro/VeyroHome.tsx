import { useEffect } from "react";
import { Download, Moon, Sun, Zap, Shield, Sparkles } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { VEYRO_DMG_URL, VEYRO_DOWNLOAD_URL } from "@/data/portfolio";

const features = [
  {
    icon: Zap,
    title: "Fast by default",
    body: "A calm new tab, instant search, and a UI that stays out of the way.",
  },
  {
    icon: Sparkles,
    title: "Built for focus",
    body: "No cluttered chrome. Just the page, your shortcuts, and a clear address bar.",
  },
  {
    icon: Shield,
    title: "Made by Codevio",
    body: "Designed and shipped in-house — the same studio behind codevio.be.",
  },
];

export default function VeyroHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const wordmark = isDark ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png";

  useEffect(() => {
    document.title = "Veyro — A browser by Codevio";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Veyro is a clean macOS browser by Codevio. Download for Apple Silicon."
      );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#0c0e12" : "#f4f2ec");
  }, [isDark]);

  return (
    <div className="veyro-site min-h-screen bg-[hsl(var(--veyro-bg))] text-[hsl(var(--veyro-fg))] antialiased">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[hsl(var(--veyro-border))]/60 bg-[hsl(var(--veyro-bg))]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="block" aria-label="Veyro home">
            <img src={wordmark} alt="Veyro" className="h-7 w-auto sm:h-8" />
          </a>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--veyro-border))] text-[hsl(var(--veyro-muted))] transition hover:text-[hsl(var(--veyro-fg))]"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={VEYRO_DOWNLOAD_URL}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[hsl(var(--veyro-gold))] px-4 py-2 text-sm font-semibold text-[hsl(var(--veyro-gold-fg))] transition hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero — one composition */}
        <section className="relative isolate min-h-[100svh] overflow-hidden pt-16">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background: isDark
                ? "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(40 55% 35% / 0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 80% 60%, hsl(220 40% 20% / 0.5), transparent 50%), hsl(220 18% 6%)"
                : "radial-gradient(ellipse 80% 55% at 70% 10%, hsl(40 70% 70% / 0.35), transparent 50%), radial-gradient(ellipse 60% 40% at 10% 80%, hsl(40 40% 85% / 0.5), transparent 45%), hsl(40 20% 96%)",
            }}
          />

          <div className="mx-auto flex max-w-6xl flex-col px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pt-24">
            <img
              src={wordmark}
              alt="Veyro"
              className="veyro-fade-in mx-auto h-12 w-auto sm:h-16 md:h-20"
            />
            <p className="veyro-fade-in mt-5 text-center text-xs font-semibold uppercase tracking-[0.28em] text-[hsl(var(--veyro-gold))] [animation-delay:80ms]">
              A browser by Codevio
            </p>
            <h1 className="veyro-display veyro-fade-in mx-auto mt-6 max-w-3xl text-center text-4xl font-bold tracking-tight text-[hsl(var(--veyro-fg))] sm:text-5xl md:text-6xl [animation-delay:140ms]">
              Browse without the noise
            </h1>
            <p className="veyro-fade-in mx-auto mt-5 max-w-xl text-center text-base leading-relaxed text-[hsl(var(--veyro-muted))] sm:text-lg [animation-delay:200ms]">
              A focused macOS browser with a clean new tab, fast search, and an interface that stays out of your way.
            </p>
            <div className="veyro-fade-in mt-9 flex flex-col items-center justify-center gap-3 [animation-delay:260ms]">
              <a
                href={VEYRO_DOWNLOAD_URL}
                className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--veyro-gold))] px-6 py-3.5 text-sm font-semibold text-[hsl(var(--veyro-gold-fg))] shadow-[0_12px_40px_-12px_hsl(40_60%_40%/0.55)] transition hover:opacity-90"
              >
                <Download className="h-4 w-4" />
                Download for Mac (Apple Silicon)
              </a>
              <p className="max-w-sm text-center text-xs leading-relaxed text-[hsl(var(--veyro-muted))]">
                macOS · Apple Silicon · ZIP · ~126&nbsp;MB
                <br />
                Wait until the download finishes, then unzip and open Veyro.
              </p>
              <a
                href={VEYRO_DMG_URL}
                className="text-xs text-[hsl(var(--veyro-muted))] underline-offset-2 hover:underline"
              >
                Prefer a disk image? Get the DMG
              </a>
            </div>
          </div>

          <div className="veyro-rise mx-auto max-w-5xl px-4 sm:px-8 [animation-delay:320ms]">
            <div className="overflow-hidden rounded-t-2xl border border-b-0 border-[hsl(var(--veyro-border))] bg-[hsl(var(--veyro-panel))] shadow-[0_-20px_80px_-20px_hsl(0_0%_0%/0.45)]">
              <img
                src="/portfolio/veyro-browser.jpg"
                alt="Veyro browser new tab"
                className="block w-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--veyro-border))] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="veyro-display text-3xl font-bold tracking-tight sm:text-4xl">
              Why Veyro
            </h2>
            <p className="mt-3 max-w-lg text-[hsl(var(--veyro-muted))]">
              One job: get you to the web quickly, then disappear.
            </p>
            <ul className="mt-14 grid gap-12 sm:grid-cols-3">
              {features.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--veyro-border))] text-[hsl(var(--veyro-gold))]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--veyro-muted))]">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--veyro-border))] py-24 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2 className="veyro-display text-3xl font-bold tracking-tight sm:text-4xl">
              Ready when you are
            </h2>
            <p className="mt-4 text-[hsl(var(--veyro-muted))]">
              Download the ZIP (~126&nbsp;MB), unzip it, then open Veyro. Apple Silicon only for this build.
              If macOS blocks it, right-click the app → Open.
            </p>
            <a
              href={VEYRO_DOWNLOAD_URL}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--veyro-gold))] px-6 py-3.5 text-sm font-semibold text-[hsl(var(--veyro-gold-fg))] transition hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download Veyro
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[hsl(var(--veyro-border))] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <img src={wordmark} alt="Veyro" className="h-5 w-auto opacity-80" />
          <p className="text-xs text-[hsl(var(--veyro-muted))]">
            A browser by{" "}
            <a
              href="https://www.codevio.be"
              className="underline-offset-2 hover:underline"
              rel="noopener noreferrer"
            >
              Codevio
            </a>
            {" · "}
            © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
