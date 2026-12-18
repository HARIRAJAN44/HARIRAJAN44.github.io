import { profiles } from "@/lib/profiles";
import Desk from "@/components/studio/Desk";
import Image from "next/image";
import Link from "next/link";
import ProjectDisks from "@/components/ProjectDisks";
import { ResumeButton } from "@/components/PortfolioControls";

export default function HomePage() {
  return <main id="main">
    <section className="home-desk" aria-label="Interactive 3D desk"><Desk /></section>
    <section id="about" className="wrap personal-hero" aria-labelledby="intro">
      <div className="hero-identity">
        <a className="hero-portrait" href="https://github.com/HARIRAJAN44" aria-label="Hari Rajan N on GitHub">
          <Image src="/work/github-avatar.webp" alt="Hari Rajan N" width={460} height={460} sizes="(max-width: 690px) 84px, 176px" priority />
        </a>
        <div><p className="eyebrow"><i />Python &amp; backend developer</p>
          <h1 id="intro">Hari <br />Rajan N<span>.</span></h1></div>
      </div>
      <div className="hero-bio">
        <p className="hero-copy">I’m a computer science student at IFET College of Engineering. I build tools for the work people do by hand, from checking contest attendance to tracing where an image came from.</p>
        <div className="hero-actions"><Link className="primary" href="/projects/">Explore my projects ↗</Link><a className="text-link" href="#contact">Get in touch ↓</a></div>
      </div>
    </section>
    <section className="work-section" id="projects" aria-labelledby="work-title"><div className="wrap">
      <div className="section-head"><h2 id="work-title">Project shelf<span>.</span></h2><Link className="sub-link" href="/projects/">All projects ↗</Link></div>
      <ProjectDisks />
    </div></section>
    <section className="wrap home-record" aria-labelledby="record-heading">
      <div className="section-head"><h2 id="record-heading">Education &amp; experience<span>.</span></h2>
        <Link href="/academics/" className="sub-link">Academic record ↗</Link></div>
      <div className="record-pair">
        <article><p className="record-date">2023–2027</p><h3>IFET College of Engineering</h3>
          <p>Bachelor of Engineering in Computer Science and Engineering.</p><p className="record-detail">CGPA <strong>8.6</strong></p>
          <Link href="/academics/#education" className="text-link">Education details ↗</Link></article>
        <article><p className="record-date">December 2024 · Pondicherry</p><h3>Web Developer Intern</h3>
          <p className="record-detail">AAHA Solutions</p><p>I worked on a contact and credential management system, tested it across browsers, and documented changes for the team.</p>
          <Link href="/academics/#internship" className="text-link">Experience details ↗</Link></article>
      </div>
      <p className="home-tools"><strong>Wipro TalentNext</strong> I completed the Java Full Stack Development program in October 2026. <Link className="text-link" href="/academics/#certifications">View certifications ↗</Link></p>
      <p className="home-tools"><strong>Tools I use</strong> Python, Django, FastAPI, React, MySQL, and Git.</p>
    </section>
    <section id="contact" className="contact"><div className="wrap contact-inner"><div><p className="eyebrow"><i />Contact</p><h2>Get in touch<span>.</span></h2><p>I’m open to Python, backend, and full-stack developer roles.</p></div><div><a className="mail" href="mailto:harirajan.n2005@gmail.com">harirajan.n2005@gmail.com ↗</a>
      <div className="links">
        {profiles.map(({ name, url }) => (
          <a key={name} href={url}>{name} ↗</a>
        ))}
        <a href={process.env.NEXT_PUBLIC_RESUME_URL} download="Hari_Rajan_N_Resume.pdf">Download resume ↓</a></div><ResumeButton /></div></div></section>
  </main>;
}
