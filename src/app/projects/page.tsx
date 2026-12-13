import type { Metadata } from "next";
import ProjectCatalog from "@/components/ProjectCatalog";

export const metadata: Metadata = { title: "Projects · Hari Rajan N", alternates: { canonical: "/projects/" } };

export default function ProjectsPage() {
  return <main id="main" className="wrap inner-page">
    <header className="page-intro"><p className="eyebrow"><i />Software &amp; hardware</p><h1>Projects<span>.</span></h1>
      <p>Image forensics, mobile apps, classroom tools, and experiments from the lab.</p></header>
    <ProjectCatalog />
  </main>;
}
