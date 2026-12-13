"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, projectScreens, type ProjectCategory } from "@/lib/projects";

const filters = { all: "All", ai: "AI & research", web: "Web", mobile: "Mobile", iot: "Hardware" } as const;

export default function ProjectCatalog() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const visible = PROJECTS.filter(p => filter === "all" || p.cats.includes(filter));
  return <><div className="catalog-tools"><div className="filters" aria-label="Filter projects">{(Object.keys(filters) as ProjectCategory[]).map(k =>
    <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k}>{filters[k]}</button>)}</div>
    <small className="mono" aria-live="polite">{visible.length} projects</small></div>
    <div className="catalog-grid">{visible.map(p => {
      const screen = projectScreens[p.id];
      return <article className="catalog-card" id={p.id} key={p.id}>
        {screen && <div className={`screen-mat mat-${screen}`}><Image src={`/work/${screen}.webp`} alt={`${p.title.split(" — ")[0]} interface`} width={1200} height={750} sizes="(max-width:690px) 94vw, 32vw" /></div>}
        <p className="category">{p.cats.map(c => filters[c]).join(" / ")}</p>
        <h2>{p.title}</h2><p className="description">{p.description}</p><p className="stack">{p.tags.join(" · ")}</p>
        <div className="links">{p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">{p.liveLabel ?? "Live demo"} ↗</a>}{p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">Source code ↗</a>}</div>
      </article>;
    })}</div></>;
}
