"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Monitor, Terminal, Box, UserRound } from "lucide-react";

const modes = [
  { title: "Portfolio", url: "/#about", icon: UserRound },
  { title: "Terminal", url: "/terminal/", icon: Terminal },
  { title: "HariOS", url: "/os/", icon: Monitor },
  { title: "3D Desk", url: "/", icon: Box },
];

export default function Modes() {
  const current = usePathname().split("/")[1];
  const palette = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const choices = [
    ...modes,
    { title: "Projects", url: "/projects/" },
    { title: "Academics", url: "/academics/" },
    { title: "Contact", url: "/#contact" },
    { title: "Resume", url: process.env.NEXT_PUBLIC_RESUME_URL! },
  ].filter((m) => m.title.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.current?.open) palette.current.close();
        else palette.current?.showModal();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <div className="mode-bar">
      <div className="wrap">
        <nav aria-label="Portfolio modes">
          {modes.map(({ title, url, icon: Icon }, i) => {
            const active =
              i === 0
                ? !["", "terminal", "desk", "os"].includes(current)
                : current === url.split("/")[1] || (current === "desk" && url === "/");
            return (
              <Link
                key={title}
                href={url}
                prefetch={false}
                aria-current={active ? "page" : undefined}
              >
                <Icon size={15} />
                {title}
              </Link>
            );
          })}
        </nav>
        <button
          aria-label="Open command palette"
          onClick={() => palette.current?.showModal()}
        >
          <Command size={14} /> Ctrl K
        </button>
        <dialog
          ref={palette}
          className="palette"
          aria-label="Quick navigation"
          onClose={() => setQuery("")}
          onClick={(e) => {
            if (e.target === palette.current) palette.current.close();
          }}
        >
          <input
            autoFocus
            value={query}
            placeholder="Go to…"
            aria-label="Find a page"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                palette.current?.querySelector("a")?.click();
            }}
          />
          {choices.map((m) => (
            <Link
              key={m.title}
              prefetch={false}
              href={m.url}
              onClick={() => palette.current?.close()}
            >
              {m.title} ↗
            </Link>
          ))}
          {!choices.length && <p>No matching pages</p>}
        </dialog>
      </div>
    </div>
  );
}
