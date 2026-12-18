"use client";
import { profiles } from "@/lib/profiles";
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  Folder,
  Terminal,
  FileText,
  Notebook,
  Calculator,
  Settings,
  GraduationCap,
  Mail,
  Grid2x2,
  Minus,
  Square,
  X,
} from "lucide-react";
import { PROJECTS, projectScreens, diskTitle } from "@/lib/projects";
import Link from "next/link";
import Shell from "./Shell";

function Sunset({ tone }: { tone: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!.getContext("2d")!;
    const grad = c.createLinearGradient(0, 0, 0, 320);
    [
      "#151738",
      "#51377f",
      "#c56589",
      "#ffb277",
      "#f59273",
      "#793e75",
      "#28224f",
    ].forEach((v, i) => grad.addColorStop(i / 6, v));
    c.fillStyle = grad;
    c.fillRect(0, 0, 560, 320);
    let seed = 7;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    c.fillStyle = "#fff3cb";
    for (let i = 0; i < 180; i++)
      c.fillRect(random() * 560, random() * 107, 1, 1);
    for (let y = -40; y <= 40; y++) {
      const w = Math.round(Math.sqrt(1600 - y * y));
      if (y < 6 || y % 5) c.fillRect(342 - w, 143 + y, 2 * w, 1);
    }
    for (let i = 0; i < 1700; i++) {
      const y = random() * 125,
        x = random() * 560;
      c.fillStyle =
        Math.abs(x - 342) < 32 + random() * y * 0.63
          ? "#ffd4889e"
          : "#542b682e";
      c.fillRect(x, 193 + y, random() * 16 + 2, 1);
    }
    for (let i = 0; i < 4; i++) {
      let noise = 0;
      c.fillStyle = ["#8f507e", "#643f79", "#392f63", "#191b40"][i];
      for (let x = 0; x < 560; x++) {
        noise = noise * 0.95 + random() * 3 - 1.5;
        const y = Math.floor(
          178 +
            i * 23 +
            Math.sin(x * 0.031 + i) * 12 +
            noise -
            Math.abs(335 - x) * (0.3 + i * 0.02),
        );
        const bottom = 192 + i * 9;
        if (y < bottom) c.fillRect(x, y, 1, bottom - y);
      }
    }
    c.fillStyle = "#101328";
    for (let x = 0; x < 560; x++) {
      const y = 327 - Math.pow(Math.abs(310 - x) / 310, 3) * 114;
      c.fillRect(x, y, 1, 140);
      if (random() < 0.24) {
        const h = Math.floor((330 - y) * (0.32 + random() * 0.95));
        for (let j = 0; j < h; j++) {
          const w = Math.floor(j * (0.07 + random() * 0.13));
          c.fillRect(x - w, y - h + j, 2 * w + 1, 2);
        }
      }
    }
  }, []);
  return (
    <canvas
      className="sunset"
      width={560}
      height={320}
      ref={ref}
      style={{ filter: "hue-rotate(" + tone + "deg)" }}
    />
  );
}

function Projects() {
  return (
    <div className="files">
      {PROJECTS.map((p) => (
        <details key={p.id}>
          <summary>
            <Folder size={18} />
            {diskTitle(p)}
          </summary>
          {projectScreens[p.id] && (
            <div
              style={{
                background:
                  "center / contain no-repeat url(/work/" +
                  projectScreens[p.id] +
                  ".webp)",
                height: 155,
              }}
            />
          )}
          <p>{p.description}</p>
          <small>{p.tags.join(" · ")}</small>
          <p>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}{" "}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
function Notes() {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    try {
      ref.current!.value = localStorage.getItem("hari-note") || "";
    } catch {}
  }, []);
  return (
    <textarea
      ref={ref}
      aria-label="Notes"
      placeholder="Write a note on this device…"
      onChange={(e) => {
        try {
          localStorage.setItem("hari-note", e.target.value);
        } catch {}
      }}
    />
  );
}
function Calc() {
  const [s, set] = useState("");
  function press(k: string) {
    if (k === "C") return set("");
    if (k === "⌫") return set(s.slice(0, -1));
    if (k !== "=") return set((s === "Error" ? "" : s) + k);
    const m = s.match(/^(-?[\d.]+)([+×÷-])(-?[\d.]+)$/);
    if (!m) return set("Error");
    const a = Number(m[1]),
      b = Number(m[3]),
      v =
        m[2] === "+"
          ? a + b
          : m[2] === "-"
            ? a - b
            : m[2] === "×"
              ? a * b
              : a / b;
    set(Number.isFinite(v) ? String(Number(v.toPrecision(12))) : "Error");
  }
  return (
    <div className="calc">
      <output>{s || "0"}</output>
      {Array.from("789÷456×123-0.⌫+C=").map((k) => (
        <button key={k} onClick={() => press(k)}>
          {k}
        </button>
      ))}
    </div>
  );
}
const apps = {
  Projects: Folder,
  Terminal,
  Resume: FileText,
  Academics: GraduationCap,
  Contact: Mail,
  Notes: Notebook,
  Calculator,
  Settings,
};
type App = keyof typeof apps;
const names = Object.keys(apps) as App[];
function Frame({
  name,
  focus,
  minimize,
  close,
  children,
  layer,
  hidden,
}: {
  name: App;
  focus: () => void;
  minimize: () => void;
  close: () => void;
  children: ReactNode;
  layer: number;
  hidden: boolean;
}) {
  const [full, toggle] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<number[] | null>(null);
  const Icon = apps[name];
  return (
    <div
      ref={ref}
      className={"frame " + (full ? "maxed" : "")}
      style={{ zIndex: layer + 1, display: hidden ? "none" : undefined }}
      onPointerDown={focus}
    >
      <div
        className="titlebar"
        onDoubleClick={() => toggle(!full)}
        onPointerDown={(e) => {
          if (full || (e.target as Element).closest("button")) return;
          const w = ref.current!;
          drag.current = [e.clientX - w.offsetLeft, e.clientY - w.offsetTop];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={() => (drag.current = null)}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const w = ref.current!,
            p = w.parentElement!;
          w.style.left =
            Math.max(
              0,
              Math.min(
                p.clientWidth - w.offsetWidth,
                e.clientX - drag.current[0],
              ),
            ) + "px";
          w.style.top =
            Math.max(
              0,
              Math.min(
                p.clientHeight - w.offsetHeight,
                e.clientY - drag.current[1],
              ),
            ) + "px";
        }}
      >
        <Icon size={16} />
        {name}
        <button aria-label="Minimize" onClick={minimize}>
          <Minus />
        </button>
        <button aria-label="Maximize" onClick={() => toggle(!full)}>
          <Square />
        </button>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      <div className="window-content">{children}</div>
    </div>
  );
}
export default function Desktop() {
  const [open, set] = useState<App[]>([]),
    [hidden, hide] = useState<App[]>([]),
    [menu, show] = useState(false),
    [time, tick] = useState(""),
    [tone, tint] = useState(0),
    [power, boot] = useState("boot");
  useEffect(() => {
    const update = () =>
      tick(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    update();
    const t = setInterval(update, 10000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (power === "boot") {
      const t = setTimeout(() => boot("on"), 850);
      return () => clearTimeout(t);
    }
  }, [power]);
  const launch = (a: App) => {
    show(false);
    set((o) => [...o.filter((x) => x !== a), a]);
    hide((h) => h.filter((x) => x !== a));
  };
  const resume = process.env.NEXT_PUBLIC_RESUME_URL!;
  const icons = names.map((a) => {
    const Icon = apps[a];
    return (
      <button key={a} onClick={() => launch(a)}>
        <Icon />
        {a}
      </button>
    );
  });
  return (
    <div className="desktop">
      <Sunset tone={tone} />
      {power !== "on" ? (
        <button className="boot" onClick={() => boot("on")}>
          {power === "boot" ? "HariOS_" : "Power on"}
        </button>
      ) : (
        <>
          <div className="workspace" onClick={() => show(false)}>
            <div className="shortcuts">{icons}</div>
            {open.map((a, i) => {
              const close = () => set((o) => o.filter((x) => x !== a));
              return (
                <Frame
                  key={a}
                  name={a}
                  layer={i}
                  hidden={hidden.includes(a)}
                  focus={() => launch(a)}
                  close={close}
                  minimize={() => hide((h) => [...h, a])}
                >
                  {a === "Terminal" ? (
                    <Shell embedded onClose={close} />
                  ) : a === "Projects" ? (
                    <Projects />
                  ) : a === "Notes" ? (
                    <Notes />
                  ) : a === "Calculator" ? (
                    <Calc />
                  ) : a === "Resume" ? (
                    <>
                      <a href={resume} target="_blank" rel="noreferrer">
                        Open PDF ↗
                      </a>
                      <iframe title="Resume" src={resume} />
                    </>
                  ) : a === "Settings" ? (
                    <div className="panel-items">
                      Wallpaper
                      {["Sunset", "Aurora", "Twilight"].map((v, i) => (
                        <button key={v} onClick={() => tint(i * 115)}>
                          {v}
                        </button>
                      ))}
                    </div>
                  ) : a === "Contact" ? (
                    <div className="panel-items">
                      <a href="mailto:harirajan.n2005@gmail.com">
                        Email Hari ↗
                      </a>
                      {profiles.map(({ name, url }) => (
                        <a key={name} href={url}>{name} ↗</a>
                      ))}
                      <Link href="/#contact">All contacts →</Link>
                    </div>
                  ) : (
                    <div className="panel-items">
                      {[
                        "education",
                        "internship",
                        "awards",
                        "hackathons",
                        "activities",
                        "certifications",
                      ].map((x) => (
                        <a key={x} href={"/academics/#" + x}>
                          {x} →
                        </a>
                      ))}
                    </div>
                  )}
                </Frame>
              );
            })}
          </div>
          {menu && (
            <div className="launcher">
              {icons}
              <button
                onClick={() => {
                  set([]);
                  show(false);
                  boot("boot");
                }}
              >
                Restart
              </button>
              <button
                onClick={() => {
                  set([]);
                  show(false);
                  boot("off");
                }}
              >
                Shut down
              </button>
            </div>
          )}
          <div className="taskbar">
            <button aria-expanded={menu} onClick={() => show(!menu)}>
              <Grid2x2 size={17} /> HariOS
            </button>
            {open.map((a) => {
              const Icon = apps[a];
              return (
                <button
                  title={a}
                  key={a}
                  aria-pressed={!hidden.includes(a)}
                  onClick={() => launch(a)}
                >
                  <Icon size={17} />
                </button>
              );
            })}
            <time>{time}</time>
          </div>
        </>
      )}
    </div>
  );
}
