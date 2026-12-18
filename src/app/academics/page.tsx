import type { Metadata } from "next";
import { ResumeButton } from "@/components/PortfolioControls";

export const metadata: Metadata = { title: "Academic record · Hari Rajan N", alternates: { canonical: "/academics/" } };
const awards = [
  ["1st", "Quantum Shield", "ISTE Student Chapter · IFET College of Engineering · 27 Aug 2026"],
  ["1st", "Market Bulls", "VIBEZ ’26 · IFET College of Engineering · Apr 2026"],
  ["1st", "ProCoder", "ISTE Student Chapter · IFET College of Engineering · 17 Feb 2026"],
  ["1st", "Thinkora ’26", "Department of Computer Science and Engineering · IFET College of Engineering"],
  ["1st", "Pixel Doodle · ₹2,000", "Techidoodle 2K25 · Sri Ramanujar Engineering College · 28 Mar 2025"],
  ["1st", "Code Debugging", "NISCOM 2.0 · Mailam Engineering College"],
  ["1st", "Code Relay 2K25", "IFET College of Engineering · 10 Mar 2025"],
  ["1st", "Battle of Brains", "IFET College of Engineering"],
  ["2nd", "Code Debugging", "Strobe 2K24 · Annamalai University"],
];
const hackathons = [
  ["HTGE Technologies hackathon", "3 Sep 2026"],
  ["HackIndia · South India Spark-3", "Web3 and AI · Mailam Engineering College · 13–14 Mar 2026"],
  ["Neurathon ’26", "30 hours · New Prince Shri Bhavani College of Engineering & Technology · 9–10 Feb 2026"],
  ["IFET Hack Warriors ’26", "24 hours · IFET College of Engineering · 23–24 Jan 2026"],
  ["Hackoholics 5.0", "24 hours · St. Joseph’s Institute of Technology"],
  ["Hack-a-Tank 2.0", "24 hours · SRM Valliammai Engineering College"],
];
const activities = [
  ["CodeFest ’26", "I served as a student organizer for the CSI Student Chapter at IFET College of Engineering on 6 April 2026."],
  ["Technovation 2K25", "I presented a paper, took part in the project expo and attended a workshop at Mailam Engineering College on 27 September 2025."],
  ["Security Tools in Linux", "I attended the ISTE Student Chapter workshop at IFET College of Engineering on 26 September 2025."],
  ["Visual Insights", "I attended a workshop on data storytelling with Python and Tableau at IFET College of Engineering on 29 April 2025."],
  ["JIGYASA 2025", "I reached the Debug Mania finals and competed in Code Golf at Puducherry Technological University on 10–11 April 2025."],
  ["Tech Expo · Deep Fake", "I presented my image authenticity project “Deep Fake” at Idhaya Engineering College for Women on 9 April 2025. I later explored the same question in DeepGuard."],
  ["Techidoodle 2K25", "I also competed in Cipher Doodle at Sri Ramanujar Engineering College on 28 March 2025."],
  ["DeepGuard · PiBi", "I registered our AI image authenticity and deepfake detection project for the PiBi Open Intelligence Student Project Awards 2026."],
];
const certificates = [
  ["Wipro Digital Skills Readiness Program", "TalentNext · Java Full Stack Development", "Jul–Oct 2026"],
  ["Cisco Networking Academy", "CCNA: Introduction to Networks", "", "https://www.credly.com/badges/1c3a7a9b-effb-4c1b-80e6-68525cedbda1/linked_in?t=sy7wo6"],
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
      <p>My education, internship, competitions, workshops and certifications.</p><ResumeButton /></header>
    <div className="record-layout"><aside><nav aria-label="Academic sections">{[["education","Education"],["internship","Experience"],["awards","Awards"],["hackathons","Hackathons"],["activities","Campus activities"],["certifications","Certifications"]].map(([id,name]) => <a href={"#" + id} key={id}>{name} ↘</a>)}</nav></aside>
      <div><section id="education" className="record-block record-feature"><h2>Education</h2>
        <article className="education-entry"><div><time>2023 — 2027</time><h3>IFET College of Engineering</h3><p>Bachelor of Engineering in Computer Science and Engineering</p></div><strong>8.6<small>CGPA</small></strong></article>
        <article className="education-entry"><div><time>2021 — 2023</time><h3>St. Joseph’s Higher Secondary School</h3><p>Higher Secondary Certificate · Cuddalore</p></div><strong>83%<small>HSC</small></strong></article>
      </section><section id="internship" className="record-block record-feature"><h2>Experience</h2><time>December 2024 · Pondicherry</time>
        <h3>Web Developer Intern, AAHA Solutions</h3>
        <p>I helped build a responsive web application for managing contacts and credentials.</p>
        <ul className="role-details"><li>Tested the interface across browsers and worked with the team to debug layout and interaction issues.</li><li>Tracked changes with Git and maintained the project documentation.</li></ul></section>
      <section id="awards" className="record-block"><h2>Competition results</h2>
        {awards.map(([place,event,host]) => <div className="award-row" key={event + host}><strong>{place}</strong><div><h3>{event}</h3><p>{host}</p></div></div>)}
        <h3 className="subhead">Personal milestones</h3><p>HackerRank Gold Star in Python Problem Solving and a 100-day Japanese learning streak on Duolingo.</p></section>
      <section id="hackathons" className="record-block">
        <h2>Hackathons</h2>
        {hackathons.map(([name, details]) => (
          <article className="event-entry" key={name}>
            <h3>{name}</h3><p>{details}</p>
          </article>
        ))}
      </section>
      <section id="activities" className="record-block">
        <h2>Campus activities</h2>
        {activities.map(([name, details]) => (
          <article className="event-entry" key={name}>
            <h3>{name}</h3><p>{details}</p>
          </article>
        ))}
      </section>
      <section id="certifications" className="record-block"><h2>Certifications</h2>{certificates.map(([issuer, name, year, badge]) => (
        <div className="cert-row" key={name}>
          <div><h3>{name}</h3><p>{issuer}</p></div>
          {year && <time>{year}</time>}
          {badge && <a className="text-link" href={badge}>View badge ↗</a>}
        </div>
      ))}</section>
    </div></div>
  </main>;
}
