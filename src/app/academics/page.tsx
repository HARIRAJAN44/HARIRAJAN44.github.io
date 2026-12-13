import type { Metadata } from "next";
import { ResumeButton } from "@/components/PortfolioControls";

export const metadata: Metadata = { title: "Academic record · Hari Rajan N", alternates: { canonical: "/academics/" } };
const awards = [
  ["1st", "Code Debugging", "NISCOM 2.0 · Mailam Engineering College"],
  ["1st", "Pixel Doodle", "Techidoodle 2K25 · Sri Ramanujar Engineering College"],
  ["1st", "Code Relay & Battle of Brains", "IFET College of Engineering"],
  ["2nd", "Code Debugging", "Strobe 2K24 · Annamalai University"],
];
const certificates = [
  ["Cisco Networking Academy", "Cisco Certified Network Associate (CCNA)", "2024"],
  ["HackerRank", "Problem Solving", "02 Oct 2024"],
  ["HackerRank", "Python", "10 Jan 2025"],
  ["NPTEL SWAYAM", "Programming in Java · Elite", "2025"],
  ["NPTEL SWAYAM", "Python for Data Science · Elite", "2025"],
  ["NPTEL SWAYAM", "Cloud Computing", "2025"],
];
export default function AcademicsPage() {
  return <main id="main" className="wrap inner-page academic">
    <header className="page-intro"><p className="eyebrow"><i />IFET College of Engineering</p><h1>Academic record<span>.</span></h1>
      <p>My education, internship, and the competitions I’ve taken part in along the way.</p><ResumeButton /></header>
    <div className="record-layout"><aside><nav aria-label="Academic sections">{[["education","Education"],["internship","Experience"],["awards","Awards & hackathons"],["certifications","Certifications"]].map(([id,name]) => <a href={"#" + id} key={id}>{name} ↘</a>)}</nav></aside>
      <div><section id="education" className="record-block record-feature"><h2>Education</h2>
        <article className="education-entry"><div><time>2023 — 2027</time><h3>IFET College of Engineering</h3><p>Bachelor of Engineering in Computer Science and Engineering</p></div><strong>8.6<small>CGPA</small></strong></article>
        <article className="education-entry"><div><time>2021 — 2023</time><h3>St. Joseph’s Higher Secondary School</h3><p>Higher Secondary Certificate · Cuddalore</p></div><strong>83%<small>HSC</small></strong></article>
      </section><section id="internship" className="record-block record-feature"><h2>Experience</h2><time>December 2024 · Pondicherry</time>
        <h3>Web Developer Intern, AAHA Solutions</h3>
        <p>I helped build a responsive web application for managing contacts and credentials.</p>
        <ul className="role-details"><li>Tested the interface across browsers and worked with the team to debug layout and interaction issues.</li><li>Tracked changes with Git and maintained the project documentation.</li></ul></section>
      <section id="awards" className="record-block"><h2>Awards &amp; hackathons</h2>
        {awards.map(([place,event,host]) => <div className="award-row" key={host}><strong>{place}</strong><div><h3>{event}</h3><p>{host}</p></div></div>)}
        <h3 className="subhead">24-hour hackathons</h3><p>Hackoholics 5.0 at St. Joseph’s Institute of Technology and Hack-a-Tank 2.0 at SRM Valliammai Engineering College.</p>
        <h3 className="subhead">Personal milestones</h3><p>HackerRank Gold Star in Python Problem Solving and a 100-day Japanese learning streak on Duolingo.</p></section>
      <section id="certifications" className="record-block"><h2>Certifications</h2>{certificates.map(([issuer,name,year]) => <div className="cert-row" key={name}><div><h3>{name}</h3><p>{issuer}</p></div><time>{year}</time></div>)}</section>
    </div></div>
  </main>;
}
