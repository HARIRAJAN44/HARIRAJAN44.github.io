"use client";

import { profiles } from "@/lib/profiles";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Maximize2, Minimize2, Terminal } from "lucide-react";
import { PROJECTS, diskTitle } from "@/lib/projects";
import Arcade from "./Arcade";

const info: Record<string, string> = {
  whoami: "Hari Rajan N · Python programmer & backend web developer",
  about:
    "I study Computer Science at IFET College of Engineering. I build APIs, web applications and image analysis tools.",
  skills:
    "Python · Django · FastAPI · React · TypeScript · MySQL · TensorFlow · Git",
  education:
    "IFET College of Engineering · B.E. CSE · 2023–2027 · CGPA 8.6\nSt. Joseph’s Higher Secondary School · 2021–2023 · 83%",
  experience:
    "AAHA Solutions · Web Developer Intern · December 2024\nContact and credential management, cross-browser testing and documentation.",
  achievements:
    "First place · Quantum Shield, Market Bulls, ProCoder, Thinkora, Code Debugging, Pixel Doodle, Code Relay & Battle of Brains\nSecond place · Strobe 2K24 Code Debugging\nFinalist · Debug Mania at JIGYASA 2025",
  certifications:
    "Wipro TalentNext · Java Full Stack Development (2026)\nCisco CCNA · CCNA: Introduction to Networks · HackerRank Python and Problem Solving · NPTEL Java, Python for Data Science and Cloud Computing",
  "git log":
    "2025   NPTEL · Java and Python for Data Science\n2024   Web developer internship · AAHA Solutions\n2023   Started B.E. Computer Science and Engineering",
  coffee:
    "    ( (\n     ) )\n   ┌─────┐_\n   │     │ )   Coffee break.\n   └─────┘´",
  neofetch:
    "  h   h  rrr    Hari Rajan N\n  hhhhh  r      HariOS · Web edition\n  h   h  r  •   " +
    PROJECTS.length +
    " projects · Python / React / Django",
  hostname: "harirajan.site",
  uname: "HariOS · Browser edition",
  version: "HariOS 1.0",
  pwd: "/home/hari",
  ls: "projects/   academics/   skills/   contact/   about.txt   resume.pdf",
};
const groups = {
  Explore: [
    "whoami",
    "about",
    "skills",
    "education",
    "experience",
    "achievements",
    "certifications",
    "contact",
    "resume",
    "git log",
  ],
  Navigate: [
    "ls",
    "ls -la",
    "ls skills",
    "ls projects",
    "tree",
    "pwd",
    "cd projects",
    "cd academics",
    "cd ..",
    "cat about.txt",
    "cat skills.json",
    "cat resume.pdf",
    "projects",
    "run deepguard",
    ...profiles.map(({ name }) => "open " + name.toLowerCase()),
    "os",
    "desk",
    "home",
  ],
  Session: [
    "help",
    "history",
    "date",
    "uptime",
    "hostname",
    "uname",
    "version",
    "neofetch",
    "theme amber",
    "theme green",
    "theme dark",
    "fullscreen",
    "clear",
    "reboot",
    "shutdown",
    "exit",
  ],
  Extras: ["coffee", "fortune", "snake", "matrix", "sudo hire hari"],
};
const names = PROJECTS.map((p) => p.id.slice(2)).map(
  (n) =>
    (
      ({
        ccms: "keystone",
        easydrop: "easy-drop",
        "leetcode-monitor": "leetcode-monitoring",
      }) as Record<string, string>
    )[n] ?? n,
);
const options = [
  ...new Set([
    ...Object.values(groups).flat(),
    ...names.map((n) => "run " + n),
  ]),
];
const pages: Record<string, string> = {
  home: "/",
  portfolio: "/#about",
  projects: "/projects/",
  academics: "/academics/",
  os: "/os/",
  desk: "/",
  terminal: "/terminal/",
  contact: "/#contact",
  skills: "/#record-heading",
  education: "/academics/#education",
  experience: "/academics/#internship",
  achievements: "/academics/#awards",
  certifications: "/academics/#certifications",
};
type Entry = { command: string; output: ReactNode };

export default function Shell({
  embedded = false,
  onClose,
}: {
  embedded?: boolean;
  onClose?: () => void;
}) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [theme, setTheme] = useState("green");
  const [game, setGame] = useState<"snake" | "matrix" | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [off, setOff] = useState(false);
  const [welcome, setWelcome] = useState(true);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const started = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => {
    started.current = Date.now();
  }, []);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
    if (!game && !off) input.current?.focus({ preventScroll: true });
  }, [entries, game, off]);
  function clear(restart = false) {
    setEntries([]);
    setWelcome(restart);
    setValue("");
    setOff(false);
    if (restart) {
      history.current = [];
      cursor.current = 0;
      started.current = Date.now();
      setTheme("green");
    }
  }
  function run(raw: string) {
    const command = raw.trim().toLowerCase().replace(/\s+/g, " ");
    if (!command) return;
    history.current.push(command);
    cursor.current = history.current.length;
    setValue("");
    if (command === "clear" || command === "reboot") {
      clear(command === "reboot");
      return;
    }
    const [verb, ...rest] = command.split(" ");
    const arg = rest.join(" ").replace(/^~?\//, "").replace(/\/$/, "");
    const profile = verb === "open"
      ? profiles.find(({ name }) => name.toLowerCase() === arg)
      : undefined;
    let output: ReactNode = Object.hasOwn(info, command) ? info[command] : null;
    const append = (result: ReactNode) =>
      setEntries((old) => [...old.slice(-99), { command, output: result }]);
    if (command === "help")
      output = Object.entries(groups).map(([label, commands]) => (
        <div key={label} className="command-list">
          <b>{label}</b>
          {commands.map((c) => (
            <button key={c} onClick={() => run(c)}>
              {c}
            </button>
          ))}
        </div>
      ));
    else if (command === "history")
      output = history.current.map((h, i) => `${i + 1}  ${h}`).join("\n");
    else if (command === "date") output = new Date().toLocaleString();
    else if (command === "uptime")
      output =
        Math.floor((Date.now() - started.current) / 1000) +
        " seconds in this terminal";
    else if (
      command === "tree" ||
      command === "ls projects" ||
      command === "ls projects/"
    )
      output = (
        <div className="command-list">
          {PROJECTS.map((p, i) => (
            <button key={p.id} onClick={() => run("run " + names[i])}>
              {names[i]}
            </button>
          ))}
        </div>
      );
    else if (command === "ls -la") output = info.ls + "   .config/";
    else if (command === "ls skills") output = info.skills;
    else if (command === "cat skills.json")
      output = JSON.stringify({ skills: info.skills.split(" · ") }, null, 2);
    else if (command === "cat about.txt") output = info.about;
    else if (command === "resume" || command === "cat resume.pdf")
      output = (
        <a
          href={process.env.NEXT_PUBLIC_RESUME_URL}
          target="_blank"
          rel="noreferrer"
        >
          Open Hari Rajan N’s resume (PDF) ↗
        </a>
      );
    else if (command === "contact" || command === "sudo hire hari")
      output = (
        <>
          <b>
            {command === "contact"
              ? "Contact Hari"
              : "Access granted. Let’s talk!"}
          </b>
          {"\n"}
          <a href="mailto:harirajan.n2005@gmail.com">
            harirajan.n2005@gmail.com ↗
          </a>
          {profiles.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {"\n"}{name} ↗
            </a>
          ))}
        </>
      );
    else if (command === "shutdown") {
      setOff(true);
      return;
    } else if (command === "exit") {
      if (onClose) onClose();
      else router.push("/");
      return;
    } else if (command === "fullscreen") {
      setExpanded(!expanded);
      output = expanded
        ? "Window restored"
        : "Expanded terminal · Esc to restore";
    } else if (command === "snake" || command === "matrix") {
      setGame(command);
      output = "Session ended";
    } else if (command === "fortune")
      output = [
        "Make it work, then make it clear.",
        "The smallest reproducible example is a good place to start.",
        "Take a break. The bug will wait.",
      ][Math.floor(Math.random() * 3)];
    else if (verb === "theme") {
      if (["green", "amber", "dark"].includes(arg)) {
        setTheme(arg);
        output = "Theme set to " + arg;
      } else output = "Try theme green, theme amber or theme dark.";
    } else if (verb === "run") {
      const index = PROJECTS.findIndex((p, i) =>
        [
          names[i],
          p.id.slice(2),
          diskTitle(p).toLowerCase(),
          p.liveUrl?.split("/")[3],
        ].includes(arg),
      );
      const project = PROJECTS[index];
      if (!project) output = "Use ls projects to see available names.";
      else if (project.liveUrl && !project.liveUrl.endsWith(".apk")) {
        window.open(project.liveUrl, "_blank", "noopener,noreferrer");
        output = (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            {project.title} ↗
          </a>
        );
      } else router.push("/projects/#" + project.id);
    } else if (profile) {
      const { url } = profile;
      window.open(url, "_blank", "noopener,noreferrer");
      output = (
        <a href={url} target="_blank" rel="noreferrer">
          {url}
        </a>
      );
    } else if (
      verb === "cd" ||
      verb === "open" ||
      ["desk", "os", "home", "projects", "academics"].includes(command)
    ) {
      const destination = verb === "cd" || verb === "open" ? arg : command;
      if (["..", "~", ""].includes(destination)) router.push("/");
      else if (Object.hasOwn(pages, destination))
        router.push(pages[destination]);
      else output = "Unknown destination. Try ls.";
    }
    append(output ?? "Command not found. Type help to see available commands.");
  }
  return (
    <section
      className={`shell ${theme} ${expanded ? "expanded" : ""} ${embedded ? "embedded" : ""}`}
      aria-label="Interactive terminal"
      onKeyDown={(e) => {
        if (e.key === "Escape" && !game) setExpanded(false);
      }}
    >
      {(!embedded || expanded) && (
        <div className="shell-top">
          <Terminal size={17} />
          hari@harirajan.site — ~
          <button
            aria-label={expanded ? "Restore terminal" : "Expand terminal"}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>
        </div>
      )}
      {off ? (
        <button className="power" onClick={() => clear(true)}>
          Power on ↵
        </button>
      ) : game ? (
        <Arcade game={game} close={() => setGame(null)} />
      ) : (
        <>
          <div
            className="transcript"
            ref={scroll}
            onClick={(e) => {
              if (e.target === e.currentTarget) input.current?.focus();
            }}
          >
            {welcome && (
              <div className="greeting">
                <strong>
                  Hari Rajan N<span>_</span>
                </strong>
                <p>Python &amp; backend developer · IFET CSE</p>
                <p>
                  Type <button onClick={() => run("help")}>help</button> for
                  commands. Tab completes a command, ↑ recalls it.
                </p>
              </div>
            )}
            <div aria-live="polite">
              {entries.map((entry, i) => (
                <div className="entry" key={i}>
                  <b>~ $ </b>
                  {entry.command}
                  <div className="reply">{entry.output}</div>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(value);
              }}
            >
              <label>
                <b>hari@site:~ $</b>
                <input
                  aria-label="Terminal command"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  ref={input}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Tab" && value && !e.shiftKey) {
                      const matches = options.filter((o) =>
                        o.startsWith(value.toLowerCase()),
                      );
                      if (matches.length && matches[0] !== value) {
                        e.preventDefault();
                        if (matches.length === 1) setValue(matches[0]);
                        else
                          setEntries((old) => [
                            ...old,
                            { command: value, output: matches.join("   ") },
                          ]);
                      }
                    }
                    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                      e.preventDefault();
                      cursor.current = Math.max(
                        0,
                        Math.min(
                          history.current.length,
                          cursor.current + (e.key === "ArrowUp" ? -1 : 1),
                        ),
                      );
                      setValue(history.current[cursor.current] ?? "");
                    }
                    if (e.ctrlKey && e.key === "l") {
                      e.preventDefault();
                      clear();
                    }
                    if (e.ctrlKey && e.key === "c") {
                      e.preventDefault();
                      setValue("");
                    }
                  }}
                />
              </label>
              <button aria-label="Run command">↵</button>
            </form>
          </div>
          <div className="suggestions">
            {[
              "help",
              "cd projects",
              "skills",
              "run deepguard",
              "os",
              "desk",
              "clear",
            ].map((c) => (
              <button key={c} onClick={() => run(c)}>
                {c}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
