import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Ellipsis,
  House,
  Layers,
  Maximize,
  Moon,
  PanelLeft,
  Plus,
  RotateCcw,
  Rows2,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  X,
} from "lucide-react";
import { Landscape } from "./Landscape";

const personal = [
  ["Codevio", "codevio.be", "C", "#a3832c"],
  ["Google", "google.com", "G", "#3367c0"],
  ["GitHub", "github.com", "GH", "#21252e"],
  ["YouTube", "youtube.com", "▶", "#c90030"],
  ["Reddit", "reddit.com", "R", "#bf3905"],
  ["Notion", "notion.so", "N", "#111216"],
  ["ChatGPT", "chatgpt.com", "AI", "#087961"],
];
const work = [
  personal[2],
  personal[5],
  personal[6],
  ["Gmail", "mail.google.com", "M", "#d44335"],
  ["Drive", "drive.google.com", "D", "#3367c0"],
];

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const hour = now.getHours();
  return (
    <div className="v-clock">
      Good{" "}
      {hour < 5
        ? "night"
        : hour < 12
          ? "morning"
          : hour < 18
            ? "afternoon"
            : "evening"}
      <strong>
        {now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </strong>
      {now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })}
    </div>
  );
}

function SearchBox({ bar = false }) {
  return (
    <form
      className={bar ? "v-address" : "v-search"}
      action="https://search.brave.com/search"
      target="_blank"
      rel="noopener noreferrer"
    >
      {bar ? <ShieldCheck /> : <Search />}
      <input
        required
        name="q"
        aria-label="Search Brave in a new tab"
        placeholder="Search Brave Search"
      />
      {!bar && (
        <button aria-label="Search in a new tab">
          <ArrowRight />
        </button>
      )}
    </form>
  );
}

export default function BrowserDemo({
  dark,
  open,
  onOpen,
}: {
  dark: boolean;
  open: boolean;
  onOpen: (open: boolean) => void;
}) {
  const [night, setNight] = useState(dark);
  useEffect(() => setNight(dark), [dark]);
  const [space, setSpace] = useState(0);
  const [sidebar, setSidebar] = useState(true);
  const [split, setSplit] = useState("");
  const [clock, setClock] = useState(true);
  const [shape, setShape] = useState("Tiles");
  const [focus, setFocus] = useState(false);
  const [ocean, setOcean] = useState(false);
  const [extras, setExtras] = useState<string[][][]>([[], []]);
  const [adding, setAdding] = useState(false);
  function close() {
    onOpen(false);
    setAdding(false);
  }
  function customize() {
    setAdding(false);
    onOpen(!open || adding);
  }
  function home(workspace: number) {
    return (
      <div className={"v-home " + (ocean ? "ocean" : "")}>
        <Landscape />
        <div className="v-head">
          {clock && <Clock />}
          <div>
            <img
              src={
                night ? "/veyro/wordmark-dark.png" : "/veyro/wordmark-light.png"
              }
              alt="Veyro"
            />
            A BROWSER BY CODEVIO
          </div>
          <button onClick={customize}>
            <SlidersHorizontal />
            Customize
          </button>
        </div>
        <SearchBox />
        <div className={"v-links " + shape}>
          {[...(workspace ? work : personal), ...extras[workspace]].map(
            ([name, host, letter, color]) => (
              <a
                key={host}
                href={"https://" + host}
                target="_blank"
                rel="noreferrer"
                style={{ "--tile": color } as CSSProperties}
              >
                <span>
                  <b>{letter}</b>
                </span>
                <small>{name}</small>
              </a>
            ),
          )}
          <button
            onClick={() => {
              setSpace(workspace);
              setAdding(true);
              onOpen(true);
            }}
          >
            <span>
              <Plus />
            </span>
            <small>Add a Site</small>
          </button>
        </div>
      </div>
    );
  }
  return (
    <div
      id="demo"
      aria-label="Interactive Veyro preview"
      role="region"
      className={
        "v-window " + (night ? "night " : "") + (focus ? "focused" : "")
      }
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="v-tabs">
        <i />
        <i />
        <i />
        <span>
          <img src="/veyro/icon.png" alt="" />
          New Tab
        </span>
        <button
          title="Open a second pane"
          onClick={() =>
            setSplit(window.innerWidth <= 760 ? "rows" : "columns")
          }
        >
          <Plus />
        </button>
        {split && (
          <button onClick={() => setSplit("")}>
            Exit split <X />
          </button>
        )}
        {focus && (
          <button onClick={() => setFocus(false)}>
            Exit focus <X />
          </button>
        )}
      </div>
      {!focus && (
        <div className="v-tools">
          <ChevronLeft />
          <ChevronRight />
          <RotateCcw />
          <button
            title="Home"
            onClick={() => {
              setSplit("");
              setSpace(0);
              close();
            }}
          >
            <House />
          </button>
          <SearchBox bar />
          <button title="Toggle sidebar" onClick={() => setSidebar(!sidebar)}>
            <PanelLeft />
          </button>
          <button
            title="Split side by side"
            aria-pressed={split === "columns"}
            onClick={() => setSplit(split === "columns" ? "" : "columns")}
          >
            <Columns2 />
          </button>
          <button
            title="Stack panes"
            aria-pressed={split === "rows"}
            onClick={() => setSplit(split === "rows" ? "" : "rows")}
          >
            <Rows2 />
          </button>
          <button title="Focus mode" onClick={() => setFocus(true)}>
            <Maximize />
          </button>
          <button title="Appearance" onClick={customize}>
            <Settings />
          </button>
          <button title="More settings" onClick={customize}>
            <Ellipsis />
          </button>
        </div>
      )}
      <div className="v-body">
        {sidebar && !focus && (
          <div className="v-rail">
            <Layers />
            {["Personal", "Work"].map((name, i) => (
              <button
                key={name}
                title={name + " workspace"}
                aria-pressed={space === i}
                onClick={() => setSpace(i)}
              >
                {name[0]}
              </button>
            ))}
            <button
              title="Change preview theme"
              onClick={() => setNight(!night)}
            >
              {night ? <Sun /> : <Moon />}
            </button>
          </div>
        )}
        <div className={"v-panes " + split}>
          {home(space)}
          {split && home(1 - space)}
        </div>
      </div>
      {open && (
        <div className="v-overlay" onClick={close}>
          <div className="v-options" onClick={(e) => e.stopPropagation()}>
            <div>
              <strong>{adding ? "Add a Site" : "Customize Veyro"}</strong>
              <button aria-label="Close settings" onClick={close}>
                <X size={18} />
              </button>
            </div>
            {adding ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = e.currentTarget.elements.namedItem(
                    "site",
                  ) as HTMLInputElement;
                  try {
                    const url = new URL(
                      "https://" +
                        input.value.trim().replace(/^https?:\/\//i, ""),
                    );
                    if (
                      !url.hostname.includes(".") ||
                      url.username ||
                      url.password
                    )
                      throw Error();
                    const host =
                      url.host + url.pathname + url.search + url.hash;
                    const label = url.hostname
                      .replace(/^www\./, "")
                      .split(".")[0];
                    setExtras(
                      extras.map((list, i) =>
                        i === space
                          ? [
                              ...list.filter((item) => item[1] !== host),
                              [label, host, label[0].toUpperCase(), "#64558e"],
                            ]
                          : list,
                      ),
                    );
                    close();
                  } catch {
                    input.setCustomValidity("Enter a website like example.com");
                    input.reportValidity();
                  }
                }}
              >
                <input
                  required
                  name="site"
                  aria-label="Website"
                  placeholder="example.com"
                  onChange={(e) => e.target.setCustomValidity("")}
                />
                <button>Add shortcut</button>
              </form>
            ) : (
              <>
                <div>
                  Theme
                  <button onClick={() => setNight(!night)}>
                    {night ? "Dark" : "Light"}{" "}
                    {night ? <Moon size={16} /> : <Sun size={16} />}
                  </button>
                </div>
                <div>
                  Wallpaper
                  <button onClick={() => setOcean(!ocean)}>
                    {ocean ? "Ocean" : "Sunset"}
                  </button>
                </div>
                <div>
                  Shortcuts
                  <select
                    value={shape}
                    aria-label="Shortcut style"
                    onChange={(e) => setShape(e.target.value)}
                  >
                    {["Tiles", "Circles", "Pills"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <label>
                  Clock
                  <input
                    type="checkbox"
                    checked={clock}
                    onChange={() => setClock(!clock)}
                  />
                </label>
                <label>
                  Focus mode
                  <input
                    type="checkbox"
                    checked={focus}
                    onChange={() => setFocus(!focus)}
                  />
                </label>
                <button onClick={close}>Done</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
