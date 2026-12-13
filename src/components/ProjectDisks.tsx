"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { PROJECTS, diskTitle } from "@/lib/projects";

const colors = ["#df693f", "#8b9072", "#678394", "#ba9575"];
const pad = (n: number) => String(n).padStart(2, "0");
const wrap = (n: number) => (n + PROJECTS.length) % PROJECTS.length;

function Disk({ index, position }: { index: number; position: string }) {
  const project = PROJECTS[index];
  return <div className={`disk ${position}`} style={{ "--plastic": colors[index % colors.length], "--print": "#564d40" } as CSSProperties} aria-hidden="true">
    {[0, 1, 2, 3].map(n => <div key={n} className="plastic-edge" style={{ transform: `translateZ(${-n * 2}px)` }} />)}
    <div className="disk-face">
      <div className="shutter-well"><div className="shutter"><i /></div></div><div className="density">HD</div>
      <div className="disk-label"><div className="label-band"><span>HARI RAJAN N</span><span>3.5″ HD</span></div>
        <div className="paper"><span className="disk-title">{diskTitle(project)}</span>
          <div className="label-foot"><span>{project.tags.slice(0, 2).join(" / ")}</span><b>{pad(index + 1)}</b></div></div>
      </div><i className="write-notch" /><i className="protect-notch" /><div className="mold-lines" />
    </div><div className="disk-back"><div className="disk-hub" /></div>
  </div>;
}

export default function ProjectDisks() {
  const [view, setView] = useState({ index: 0, direction: 0, change: 0 });
  const scene = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const project = PROJECTS[view.index];
  function advance(direction: number) {
    setView(v => ({ index: wrap(v.index + direction), direction, change: v.change + 1 }));
  }
  useEffect(() => {
    const element = scene.current;
    if (!element) return;
    let distance = 0;
    let lastMove = 0;
    let advanced = false;
    function onWheel(event: WheelEvent) {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastMove > 150) { distance = 0; advanced = false; }
      lastMove = now;
      distance += event.deltaX;
      if (!advanced && Math.abs(distance) > 28) {
        advance(Math.sign(distance));
        advanced = true;
      }
    }
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);
  function finish(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || !start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    reset(e.currentTarget);
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) advance(dx < 0 ? 1 : -1);
  }
  function reset(el: HTMLElement) {
    start.current = null;
    el.style.removeProperty("--pull");
  }
  return <div className="shelf-layout">
    <figure className="exhibit"><div className="disk-scene swipe-scene" ref={scene} tabIndex={0} role="group" aria-label="Project shelf. Swipe left or right, or use the left and right arrow keys."
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        start.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e => {
        if (start.current && e.isPrimary) e.currentTarget.style.setProperty("--pull", Math.max(-85, Math.min(85, (e.clientX - start.current.x) * .55)) + "px");
      }}
      onPointerUp={finish} onPointerCancel={e => reset(e.currentTarget)} onLostPointerCapture={e => reset(e.currentTarget)}
      onKeyDown={e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault(); advance(e.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className="desk-grid" /><div className="disk-shadow" />
      <div className={`turntable ${view.direction === 1 ? "slide-next" : view.direction === -1 ? "slide-prev" : ""}`} key={view.change}>
        {[2, 1, 0].map(depth => <Disk key={depth} position={`depth-${depth}`} index={wrap(view.index + depth)} />)}
        {view.direction === 1 && <Disk position="outgoing" index={wrap(view.index - 1)} />}
      </div></div>
      <figcaption className="shelf-slider"><label htmlFor="disk-range">Slide through projects</label><input id="disk-range" type="range" min={1} max={PROJECTS.length} value={view.index + 1} aria-valuetext={`${view.index + 1} of ${PROJECTS.length}: ${project.title}`}
        onChange={e => setView({ index: Number(e.target.value) - 1, direction: 0, change: view.change + 1 })} /></figcaption>
    </figure>
    <div className="project-summary" aria-live="polite"><p className="eyebrow"><i />Disk {pad(view.index + 1)} / {pad(PROJECTS.length)}</p>
      <h3>{project.title.split(" — ")[0]}</h3><p>{project.description}</p><span className="stack">{project.tags.join(" · ")}</span>
      <div className="links"><Link href={`/projects/#${project.id}`}>View project ↗</Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel ?? "Live demo"} ↗</a>}</div>
    </div></div>;
}
