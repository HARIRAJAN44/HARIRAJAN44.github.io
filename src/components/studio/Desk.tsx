"use client";
import {
  FolderOpen,
  GraduationCap,
  Mail,
  UserRound,
  RotateCcw,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, Component, type ReactNode } from "react";
import { useRouter } from "next/navigation";
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <p>Building the desk…</p>,
});
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p>3D unavailable here. Use the navigation links.</p>
    ) : (
      this.props.children
    );
  }
}
const urls: Record<string, string> = {
  HariOS: "/os/",
  Terminal: "/terminal/",
  Projects: "/projects/",
  Academics: "/academics/",
  Contact: "/#contact",
  Awards: "/academics/#awards",
  About: "/#about",
};
export default function Desk() {
  const [night, toggle] = useState(false),
    [hint, set] = useState(""),
    [cups, add] = useState(0),
    [reset, resetView] = useState(0);
  const router = useRouter();
  function go(id: string) {
    if (id === "Lamp") toggle(!night);
    else if (id === "Coffee") add((c) => c + 1);
    else if (id === "Resume")
      window.open(
        process.env.NEXT_PUBLIC_RESUME_URL,
        "_blank",
        "noopener,noreferrer",
      );
    else if (urls[id].startsWith("/#") && window.location.pathname === "/") {
      window.location.hash = urls[id].slice(1);
    } else router.push(urls[id]);
  }
  return (
    <div className={"room " + (night ? "night" : "")}>
      <div className="guide">
        <small>Python &amp; backend developer</small>
        <strong>
          Hari’s desk<span>.</span>
        </strong>
        <p>Drag to look around · Select an object</p>
      </div>
      <div className="scene-tools">
        <button
          aria-label={night ? "Switch to day" : "Switch to night"}
          onClick={() => toggle(!night)}
        >
          {night ? <Sun /> : <Moon />}
        </button>
        <button
          aria-label="Reset view"
          onClick={() => {
            set("");
            resetView(reset + 1);
          }}
        >
          <RotateCcw />
        </button>
      </div>
      <div className="scene">
        <Boundary>
          <Scene key={reset} night={night} go={go} hover={set} />
        </Boundary>
      </div>
      <div className="phone-dock">
        <p>Swipe to rotate · Tap an object to explore</p>
        <div>
          {[
            { id: "About", Icon: UserRound },
            { id: "Projects", Icon: FolderOpen },
            { id: "Academics", Icon: GraduationCap },
            { id: "Contact", Icon: Mail },
          ].map(({ id, Icon }) => (
            <button key={id} onClick={() => go(id)}>
              <Icon />
              {id}
            </button>
          ))}
        </div>
        <Link href="/#about">
          Explore portfolio <ChevronDown size={16} />
        </Link>
      </div>
      <div className="desk-controls">
        <output>
          {hint === "Coffee" || (!hint && cups)
            ? "Coffee × " + cups + (cups >= 3 ? " · Ready to code!" : "")
            : hint}
        </output>
        <div>
          {[...Object.keys(urls), "Resume", "Lamp", "Coffee"].map((id) => (
            <button key={id} onClick={() => go(id)}>
              {id === "Lamp" ? (night ? "Lights on" : "Lights off") : id}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
