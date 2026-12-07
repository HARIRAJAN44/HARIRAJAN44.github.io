"use client";

import React, { useEffect, useRef, useState } from "react";

type ScreenKey =
  | "default"
  | "p"
  | "o1"
  | "r"
  | "t"
  | "f"
  | "o2"
  | "l"
  | "i"
  | "o3"
  | "star"
  | "return";

const SCREEN_DATA: Record<ScreenKey, { title: string; desc: string; status: string }> = {
  default: {
    title: "Hari's Portfolio",
    desc: "B.E. CSE (2023–2027) • Python, Backend Web, Full-Stack & AI/ML systems.",
    status: "READY",
  },
  p: {
    title: "Selected Projects",
    desc: "Explore web demos, Android apps, image forensics, and engineering research.",
    status: "PROJECTS [●]",
  },
  o1: {
    title: "About Hari Rajan N",
    desc: "Python Programmer & Backend Web Developer • IFET CSE • CGPA 8.6.",
    status: "PROFILE [●]",
  },
  r: {
    title: "Technical Arsenal",
    desc: "Python, Django, React, MySQL, PHP, React Native, PyTorch & CCNA.",
    status: "SKILLS [●]",
  },
  t: {
    title: "Experience & Internships",
    desc: "Web Developer Intern at AAHA Solutions, Pondicherry (Dec 2024).",
    status: "CAREER [●]",
  },
  f: {
    title: "Achievements & Certs",
    desc: "4x Competition Podiums, 24h Hackathons, CCNA, HackerRank & NPTEL.",
    status: "AWARDS [●]",
  },
  o2: {
    title: "AI / ML & Research",
    desc: "Semantic Communication (ECSA), DeepGuard, Deepfake Ensemble & Audit AI.",
    status: "AI / ML [●]",
  },
  l: {
    title: "Web & Mobile Apps",
    desc: "LeetCode Monitor (Live), MICER (APK), Keystone CCMS & Easy Drop.",
    status: "WEB / APP [●]",
  },
  i: {
    title: "Academic Foundation",
    desc: "IFET College of Engineering (CGPA 8.6) & St. Joseph's HSS (83%).",
    status: "DEGREE [●]",
  },
  o3: {
    title: "Engineering Ethos",
    desc: "Clean, maintainable code — strong problem-solving, debugging & API design.",
    status: "ETHOS [●]",
  },
  star: {
    title: "Official Resume (PDF)",
    desc: "Click to preview verified credentials in-browser or download PDF.",
    status: "DOCUMENT [●]",
  },
  return: {
    title: "Initialize Contact",
    desc: "Open for Python, Backend, Full-Stack & Software Developer roles.",
    status: "CONNECT [●]",
  },
};

const HERO_ROLES = [
  "Python Programmer & Backend Web Developer",
  "Full-Stack & Cross-Platform App Developer",
  "AI / Deep Learning & Computer Vision Builder",
  "REST API & Database Systems Engineer",
];

type ProjectCategory = "all" | "ai" | "web" | "mobile" | "iot";

interface ProjectItem {
  id: string;
  cats: Exclude<ProjectCategory, "all">[];
  badge: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "p-verigram",
    cats: ["web", "ai"],
    badge: "Social feed with image forensics",
    title: "VeriGram",
    description: "A social feed that sends uploaded images to DeepGuard. Readers can inspect the assessment, confidence score, and supporting evidence on a post.",
    tags: ["React", "Django", "MySQL"],
    githubUrl: "https://github.com/HARIRAJAN44/verigram",
  },
  {
    id: "p-ai-study-room",
    cats: ["mobile", "ai"],
    badge: "Collaborative interview practice",
    title: "AI Study Room",
    description: "An Android app where friends answer the same interview question on a shared timer, compare rubric scores, and review topics to practice.",
    tags: ["React Native", "TypeScript", "Cloudflare Workers", "Durable Objects"],
    githubUrl: "https://github.com/HARIRAJAN44/ai-study-room",
  },
  {
    id: "p-MAD_LAB",
    cats: ["mobile"],
    badge: "Android lab exercises",
    title: "Mobile Application Development Lab",
    description: "Ten Java exercises for Android, including a sensor service, XML and JSON parsing, text-to-speech, and a Google Maps activity.",
    tags: ["Java", "Android"],
    githubUrl: "https://github.com/HARIRAJAN44/MAD_LAB",
  },
  {
    id: "p-deepfake",
    cats: ["ai"],
    badge: "AI / Computer Vision",
    title: "DeepFake Detection (Multi-Model Ensemble)",
    description:
      "AI-powered deepfake detection system utilizing five distinct deep learning models to analyze color mismatch, face shape, and texture to identify manipulated facial content.",
    tags: ["Python", "Deep Learning", "Computer Vision", "Ensemble"],
    githubUrl: "https://github.com/HARIRAJAN44/deep-fake-full-project",
  },
  {
    id: "p-interview-ai",
    cats: ["ai", "web"],
    badge: "Local-First AI • TypeScript",
    title: "Local Interview AI — Mock Interview Studio",
    description:
      "Local-first desktop and web application for interview preparation that runs offline with local LLMs (Ollama/llama.cpp), simulating 5 rounds: Aptitude, Coding, GD, HR, and Technical.",
    tags: ["TypeScript", "Ollama", "Local LLM", "Interview Prep"],
    githubUrl: "https://github.com/HARIRAJAN44/local_interview_ai",
    liveUrl: "https://harirajan.site/local_interview_ai/",
    liveLabel: "Live Site",
  },
  {
    id: "p-indiafreelancing",
    cats: ["web"],
    badge: "Full-Stack • MERN + AI Matching",
    title: "IndiaFreelancing — AI Freelancing Platform",
    description:
      "Full-stack freelancing platform connecting Indian freelancers with employers using rule-based AI matching, role-based authentication, and project management.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/HARIRAJAN44/indiafreelancing",
    liveUrl: "https://harirajan.site/indiafreelancing/",
    liveLabel: "Live Site",
  },
  {
    id: "p-ccms",
    cats: ["web"],
    badge: "Full-Stack • React + Django + MySQL",
    title: "Keystone CCMS — Contact & Credential System",
    description:
      "Full-stack Contact and Credential Management System built with React, Vite, Tailwind CSS, Django REST Framework, SimpleJWT, and MySQL 8.0 featuring AES-256-GCM encrypted credential storage.",
    tags: ["React", "Django", "MySQL 8.0", "AES-256-GCM", "JWT"],
    githubUrl: "https://github.com/HARIRAJAN44/contact-credential-management-system",
    liveUrl: "https://harirajan.site/contact-credential-management-system/",
    liveLabel: "Live Site",
  },
  {
    id: "p-micer",
    cats: ["mobile"],
    badge: "Android Application • Published APK",
    title: "MICER — Live Bluetooth Microphone",
    description:
      "Cross-platform mobile application built with Expo SDK 58 and React Native that turns your smartphone and Bluetooth speaker into a live wireless microphone and speaker system.",
    tags: ["TypeScript", "React Native", "Expo SDK 58", "Audio"],
    githubUrl: "https://github.com/HARIRAJAN44/micrr",
    liveUrl: "https://expo.dev/artifacts/eas/5N0St4hFaoR8_9wZsg4gdpQr1JS8n_cRvWYlMxJe0PI.apk",
    liveLabel: "Download APK",
  },
  {
    id: "p-ecsa",
    cats: ["ai"],
    badge: "AI Research • Journal Paper Ongoing",
    title: "ECSA — Vision-Centered Semantic Communication",
    description:
      "Entropy-Coded Semantic Attention for Dual-Stream Object-Aware Maritime Image Transmission. Explores AI-driven semantic communication and intelligent object search and retrieval.",
    tags: ["Python", "PyTorch", "Semantic Comm", "Computer Vision"],
    githubUrl:
      "https://github.com/HARIRAJAN44/Entropy-Coded-Semantic-Attention-for-Dual-Stream-Object-Aware-Maritime-Image-Transmission",
  },
  {
    id: "p-audit",
    cats: ["ai"],
    badge: "Data Analytics • Python",
    title: "Audit Analytics & Red-Flag Detection System",
    description:
      "Production-style financial audit analytics system that ingests transactional financial data, cleans and validates records, and automatically flags high-risk anomalous behavior.",
    tags: ["Python", "Data Analytics", "Anomaly Detection"],
    githubUrl: "https://github.com/HARIRAJAN44/Audit-Analytics-Red-Flag-Detection-System",
  },
  {
    id: "p-easydrop",
    cats: ["web", "iot"],
    badge: "LAN & Tunnel File Sharing",
    title: "Easy Drop (LAN Drop) — Local & Public File Drop",
    description:
      "Share temporary files across a local network or through a public tunnel. The web interface connects to a running Easy Drop server for transfers.",
    tags: ["JavaScript", "Node.js", "Cloudflare Tunnel", "LAN"],
    githubUrl: "https://github.com/HARIRAJAN44/easy-drop",
    liveUrl: "https://harirajan.site/easy-drop/",
    liveLabel: "Live UI",
  },
  {
    id: "p-rotating-display",
    cats: ["iot"],
    badge: "IoT / Embedded System",
    title: "Automatic Rotating Display for Smart Advertising",
    description:
      "IoT-based smart advertising display that automatically rotates toward nearby users using motion detection sensors to improve advertisement visibility in retail environments.",
    tags: ["IoT", "Motion Sensors", "Embedded Systems", "Hardware"],
  },
  {
    id: "p-deepguard",
    cats: ["ai", "web"],
    badge: "AI / Deep Learning Platform",
    title: "DeepGuard — AI Deepfake Identification",
    description:
      "Inspects image provenance and EXIF metadata, then combines evidence from five TensorFlow models to estimate whether an image was generated or manipulated. VeriGram shows how the assessment appears in a social feed.",
    tags: ["Python", "FastAPI", "React", "TensorFlow", "Forensics"],
    githubUrl: "https://github.com/HARIRAJAN44/deep_guard",
    liveUrl: "https://harirajan.site/deepguard/",
    liveLabel: "Live Site",
  },
  {
    id: "p-leetcode-validator",
    cats: ["mobile"],
    badge: "Android Application • Expo / React Native",
    title: "LeetCode Contest Validator (Android App)",
    description:
      "Standalone Android mobile application built with Expo / React Native that monitors and validates student participation in LeetCode Weekly Contests directly from Excel rosters (.xlsx / .xlsm).",
    tags: ["Android App", "TypeScript", "React Native", "Expo", "LeetCode GraphQL"],
    githubUrl: "https://github.com/HARIRAJAN44/leetcode-validator",
  },
  {
    id: "p-leetcode-monitor",
    cats: ["web"],
    badge: "Live Web Dashboard • GitHub Pages",
    title: "LeetCode Academy Monitor",
    description:
      "Production-grade, responsive web dashboard for academies and university competitive programming clubs to automatically monitor and verify student participation in official LeetCode Weekly Contests.",
    tags: ["JavaScript", "LeetCode GraphQL", "GitHub Pages", "Dashboard"],
    githubUrl: "https://github.com/HARIRAJAN44/leetcode-monitoring",
    liveUrl: "https://harirajan.site/leetcode-monitoring/",
    liveLabel: "Live Site",
  },
  {
    id: "p-autopush",
    cats: ["web", "iot"],
    badge: "Developer Tool • Next.js",
    title: "Auto Push — Automated Repository Sync",
    description:
      "Next.js and TypeScript utility built to automatically push and sync public repositories to your GitHub account with streamlined workflow automation.",
    tags: ["TypeScript", "Next.js", "GitHub Automation"],
    githubUrl: "https://github.com/HARIRAJAN44/auto_push",
    liveUrl: "https://harirajan.site/auto_push/",
    liveLabel: "Live Site",
  },
];

export default function HomePage() {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [mobOpen, setMobOpen] = useState(false);
  const [typedRole, setTypedRole] = useState("");
  const [screenTitle, setScreenTitle] = useState("Hari's Portfolio");
  const [screenDesc, setScreenDesc] = useState(SCREEN_DATA.default.desc);
  const [screenStatus, setScreenStatus] = useState(SCREEN_DATA.default.status);
  const [isTypingScreen, setIsTypingScreen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  // Contact form state
  const [cfName, setCfName] = useState("");
  const [cfEmail, setCfEmail] = useState("");
  const [cfMsg, setCfMsg] = useState("");
  const [cfErrors, setCfErrors] = useState<{ name?: string; email?: string; msg?: string }>({});
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const screenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentKeyRef = useRef<ScreenKey>("default");

  const playKeyClick = (freq = 480) => {
    if (!audioEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // AudioContext blocked or unsupported
    }
  };

  const updateConsoleScreen = (key: ScreenKey) => {
    if (key === currentKeyRef.current && screenTitle.length > 0) return;
    currentKeyRef.current = key;
    const target = SCREEN_DATA[key] || SCREEN_DATA.default;
    if (screenTimerRef.current) clearTimeout(screenTimerRef.current);

    setScreenStatus(target.status);
    setScreenDesc(target.desc);
    setScreenTitle("");
    setIsTypingScreen(true);

    let i = 0;
    const typeChar = () => {
      if (i < target.title.length) {
        i++;
        setScreenTitle(target.title.slice(0, i));
        screenTimerRef.current = setTimeout(typeChar, 32);
      } else {
        setIsTypingScreen(false);
      }
    };
    typeChar();
  };

  const onKeyHover = (key: ScreenKey) => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    playKeyClick(560);
    updateConsoleScreen(key);
  };

  const onKeyLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      updateConsoleScreen("default");
    }, 350);
  };

  const triggerKeyNav = (selector: string, key: ScreenKey) => {
    updateConsoleScreen(key);
    playKeyClick(420);
    const el = document.querySelector(selector);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth" });
      }, 220);
    }
  };

  const triggerKeyFilter = (cat: ProjectCategory, key: ScreenKey) => {
    updateConsoleScreen(key);
    playKeyClick(480);
    setActiveFilter(cat);
    const projSec = document.getElementById("projects");
    if (projSec) {
      setTimeout(() => {
        projSec.scrollIntoView({ behavior: "smooth" });
      }, 220);
    }
  };

  const openResumeModal = () => {
    playKeyClick(580);
    setResumeOpen(true);
  };

  const closeResumeModal = () => {
    playKeyClick(380);
    setResumeOpen(false);
  };

  // Scroll & Active Nav Highlighting
  useEffect(() => {
    const secs = ["home", "console", "about", "skills", "experience", "projects", "achievements", "education", "contact"];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sp = window.scrollY + 140;
      for (const s of secs) {
        const el = document.getElementById(s);
        if (el && sp >= el.offsetTop && sp < el.offsetTop + el.offsetHeight) {
          setActiveNav(s);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hero Role Typing Effect
  useEffect(() => {
    let ri = 0;
    let ci = 0;
    let del = false;
    let timer: ReturnType<typeof setTimeout>;

    const typeHero = () => {
      const cur = HERO_ROLES[ri];
      if (!del) {
        ci++;
        setTypedRole(cur.slice(0, ci));
        if (ci === cur.length) {
          del = true;
          timer = setTimeout(typeHero, 1900);
          return;
        }
      } else {
        ci--;
        setTypedRole(cur.slice(0, ci));
        if (ci === 0) {
          del = false;
          ri = (ri + 1) % HERO_ROLES.length;
          timer = setTimeout(typeHero, 300);
          return;
        }
      }
      timer = setTimeout(typeHero, del ? 55 : 85);
    };
    timer = setTimeout(typeHero, 600);
    return () => clearTimeout(timer);
  }, []);

  // Scroll Fade-in IntersectionObserver
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("v");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    document.querySelectorAll(".fi").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [activeFilter]);

  // Body overflow lock & Escape handler
  useEffect(() => {
    document.body.style.overflow = mobOpen || resumeOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResumeOpen(false);
        setMobOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobOpen, resumeOpen]);

  // Visibility change for idle wave
  useEffect(() => {
    const onVis = () => setIsHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; email?: string; msg?: string } = {};
    if (!cfName.trim()) errs.name = "Name is required.";
    if (!cfEmail.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfEmail)) errs.email = "Enter a valid email.";
    if (cfMsg.trim().length < 10) errs.msg = "Message must be at least 10 characters.";

    setCfErrors(errs);
    if (Object.keys(errs).length > 0) {
      playKeyClick(300);
      return;
    }

    playKeyClick(680);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSentSuccess(true);
      setCfName("");
      setCfEmail("");
      setCfMsg("");
    }, 900);
  };

  const filteredProjects = PROJECTS.filter(
    (p) => activeFilter === "all" || p.cats.includes(activeFilter)
  );

  return (
    <>
      {/* Mobile Navigation Drawer */}
      <div id="mob-overlay" className={mobOpen ? "open" : ""} onClick={() => { setMobOpen(false); playKeyClick(420); }} />
      <div id="mob-menu" className={mobOpen ? "open" : ""} role="dialog" aria-label="Navigation">
        <button className="mob-close" onClick={() => { setMobOpen(false); playKeyClick(420); }} aria-label="Close">
          &#x2715;
        </button>
        <a href="#home" onClick={() => setMobOpen(false)}>Home</a>
        <a href="#console" onClick={() => setMobOpen(false)}>The Console</a>
        <a href="#about" onClick={() => setMobOpen(false)}>About</a>
        <a href="#skills" onClick={() => setMobOpen(false)}>Skills</a>
        <a href="#experience" onClick={() => setMobOpen(false)}>Experience</a>
        <a href="#projects" onClick={() => setMobOpen(false)}>Projects</a>
        <a href="#achievements" onClick={() => setMobOpen(false)}>Achievements</a>
        <a href="#education" onClick={() => setMobOpen(false)}>Education</a>
        <a href="#contact" onClick={() => setMobOpen(false)}>Contact</a>
        <button
          type="button"
          className="mob-link-btn"
          onClick={() => { setMobOpen(false); openResumeModal(); }}
          style={{ color: "var(--accent)", fontWeight: 700 }}
        >
          &#x1F441; Preview Resume
        </button>
        <a
          href={process.env.NEXT_PUBLIC_RESUME_URL}
          download="Hari_Rajan_N_Resume.pdf"
          onClick={() => setMobOpen(false)}
          style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}
        >
          &darr; Download PDF
        </a>
      </div>

      {/* NAVBAR */}
      <header id="nav" className={scrolled ? "scrolled" : ""}>
        <div className="nav-in">
          <a href="#home" className="logo">
            <span className="logo-badge">H</span>
            <span>harirajan<span className="dot">.</span></span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#home" className={activeNav === "home" ? "active" : ""}>Home</a>
            <a href="#console" className={activeNav === "console" ? "active" : ""}>Console</a>
            <a href="#about" className={activeNav === "about" ? "active" : ""}>About</a>
            <a href="#skills" className={activeNav === "skills" ? "active" : ""}>Skills</a>
            <a href="#experience" className={activeNav === "experience" ? "active" : ""}>Experience</a>
            <a href="#projects" className={activeNav === "projects" ? "active" : ""}>Projects</a>
            <a href="#achievements" className={activeNav === "achievements" ? "active" : ""}>Achievements</a>
            <a href="#contact" className={activeNav === "contact" ? "active" : ""}>Contact</a>
            <button
              type="button"
              onClick={openResumeModal}
              className="nav-link-btn nav-resume"
              title="Preview & Download Resume (PDF)"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Resume
            </button>
          </nav>
          <div className="nav-r">
            <button
              type="button"
              className={`sound-btn ${audioEnabled ? "active" : ""}`}
              onClick={() => {
                const next = !audioEnabled;
                setAudioEnabled(next);
                if (next) setTimeout(() => playKeyClick(600), 10);
              }}
              title="Toggle tactile key click sound"
            >
              {audioEnabled ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                  <span>AUDIO ON</span>
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                  <span>AUDIO OFF</span>
                </>
              )}
            </button>
            <a href="#contact" className="hire-btn">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
              </svg>
              Hire Me
            </a>
            <button className="hbg" onClick={() => { setMobOpen(true); playKeyClick(520); }} aria-label="Open menu">
              &#9776;
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home">
        <div className="con">
          <div className="hgrid">
            <div>
              <div className="recruiter-pill">
                <span className="status-pulse" aria-hidden="true" />
                <span className="pill-tag">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="7.5" cy="15.5" r="5.5" />
                    <path d="m21 2-9.6 9.6" />
                    <path d="m15.5 7.5 3 3L22 7l-3-3" />
                  </svg>
                  Recruiter Spotlight:
                </span>
                <span>Open to Work &bull; Python, Backend &amp; Full-Stack / AI Developer</span>
              </div>

              <h1 className="hname">
                Hello, I&apos;m
                <br />
                <span>Hari Rajan N</span>
              </h1>
              <div className="htyping" aria-label="Role">
                <span>{typedRole}</span>
                <span className="cursor" aria-hidden="true" />
              </div>
              <p className="htagline">
                Passionate Python Programmer and Backend Web Developer with hands-on experience building full-stack web applications using React, Django, MySQL, and PHP. Skilled in designing and integrating RESTful APIs, database management, cross-platform mobile apps, and AI/ML solutions.
              </p>
              <div className="hbtns">
                <a href="#projects" className="btn-p">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="4" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                  View My Projects
                </a>
                <button type="button" onClick={openResumeModal} className="btn-g" title="Preview Resume in browser">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Preview Resume
                </button>
                <a href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" download="Hari_Rajan_N_Resume.pdf" className="btn-o" title="Download Hari Rajan N Resume (PDF)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <polyline points="9 15 12 18 15 15" />
                  </svg>
                  Download Resume
                </a>
                <a href="#contact" className="btn-g">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
                  </svg>
                  Let&apos;s Connect
                </a>
              </div>
              <div className="hsocials">
                <a href="https://github.com/harirajan44" target="_blank" rel="noopener noreferrer" className="sicon" aria-label="GitHub">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                </a>
                <a href="https://linkedin.com/in/harirajan44" target="_blank" rel="noopener noreferrer" className="sicon" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="mailto:harirajan.n2005@gmail.com" className="sicon" aria-label="Email">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="3" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Glowing Circular Avatar Frame */}
            <div className="avwrap">
              <div className="av-outer">
                <div className="av-frame">
                  <img src="/profile.jpg" alt="Hari Rajan N" />
                </div>
                <div className="fbadges">
                  <span className="fbadge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    CGPA 8.6
                  </span>
                  <span className="fbadge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m10 15 5-3-5-3v6Z" />
                    </svg>
                    IFET CSE
                  </span>
                  <span className="fbadge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    </svg>
                    CCNA Certified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PORTFOLIO CONSOLE (INTERACTIVE HARDWARE DECK) */}
      <section id="console" style={{ paddingTop: "1rem" }}>
        <div className="con">
          <div className="console-section-title">
            <div className="console-header-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M7 7h10M7 12h10M7 17h10" />
              </svg>
              Interactive Developer Command Deck
            </div>
            <h2 className="console-tagline">
              The Portfolio <span>Console</span>
            </h2>
          </div>

          <div className="console-wrapper">
            <div className={`console-device ${!isHidden && !resumeOpen ? "idle-wave" : ""}`} id="console-device">
              {/* Terminal Screen in Lid */}
              <div className="console-screen" id="console-screen">
                <div className="screen-meta">
                  <span>[DECK] HARI_RAJAN // DEV_AI_CONSOLE</span>
                  <span className="screen-status">
                    <span
                      className="screen-status-dot"
                      style={isTypingScreen ? { background: "#f59e0b", boxShadow: "0 0 6px #f59e0b" } : undefined}
                    />
                    <span style={isTypingScreen ? { color: "#f59e0b" } : undefined}>{screenStatus}</span>
                  </span>
                </div>
                <div className="screen-main">
                  <div className="screen-title">
                    <span>{screenTitle}</span>
                    <span className="screen-cursor" />
                  </div>
                  <div className="screen-desc">{screenDesc}</div>
                </div>
              </div>

              {/* Upper Row of 5 Large Keycaps (P O R T F) */}
              <div
                className="keycap-anchor key-p"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#projects", "p")}
                onMouseEnter={() => onKeyHover("p")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("p")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#projects", "p"); } }}
                aria-label="Projects Key P"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">P</span>
                  <span className="keycap-sub">PROJECTS</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-o1"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#about", "o1")}
                onMouseEnter={() => onKeyHover("o1")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("o1")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#about", "o1"); } }}
                aria-label="About Key O"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">O</span>
                  <span className="keycap-sub">ABOUT</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-r"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#skills", "r")}
                onMouseEnter={() => onKeyHover("r")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("r")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#skills", "r"); } }}
                aria-label="Skills Key R"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">R</span>
                  <span className="keycap-sub">SKILLS</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-t"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#experience", "t")}
                onMouseEnter={() => onKeyHover("t")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("t")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#experience", "t"); } }}
                aria-label="Experience Key T"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">T</span>
                  <span className="keycap-sub">EXPERIENCE</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-f"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#achievements", "f")}
                onMouseEnter={() => onKeyHover("f")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("f")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#achievements", "f"); } }}
                aria-label="Achievements Key F"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">F</span>
                  <span className="keycap-sub">AWARDS</span>
                </div>
              </div>

              {/* Lower Row of Keys (O L I O ★ and LET'S TALK) */}
              <div
                className="keycap-anchor key-o2"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyFilter("ai", "o2")}
                onMouseEnter={() => onKeyHover("o2")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("o2")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyFilter("ai", "o2"); } }}
                aria-label="AI and ML Key O"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">O</span>
                  <span className="keycap-sub">AI / ML</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-l"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyFilter("web", "l")}
                onMouseEnter={() => onKeyHover("l")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("l")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyFilter("web", "l"); } }}
                aria-label="Web and Apps Key L"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">L</span>
                  <span className="keycap-sub">WEB</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-i"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#education", "i")}
                onMouseEnter={() => onKeyHover("i")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("i")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#education", "i"); } }}
                aria-label="Education Key I"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">I</span>
                  <span className="keycap-sub">ACADEMIC</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-o3"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#philosophy", "o3")}
                onMouseEnter={() => onKeyHover("o3")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("o3")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#philosophy", "o3"); } }}
                aria-label="Philosophy Key O"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">O</span>
                  <span className="keycap-sub">ETHOS</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-star"
                role="button"
                tabIndex={0}
                onClick={() => { updateConsoleScreen("star"); playKeyClick(620); openResumeModal(); }}
                onMouseEnter={() => onKeyHover("star")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("star")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); updateConsoleScreen("star"); playKeyClick(620); openResumeModal(); } }}
                aria-label="Resume Key Star"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">&#9733;</span>
                  <span className="keycap-sub">RESUME</span>
                </div>
              </div>

              <div
                className="keycap-anchor key-return"
                role="button"
                tabIndex={0}
                onClick={() => triggerKeyNav("#contact", "return")}
                onMouseEnter={() => onKeyHover("return")}
                onMouseLeave={onKeyLeave}
                onFocus={() => onKeyHover("return")}
                onBlur={onKeyLeave}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerKeyNav("#contact", "return"); } }}
                aria-label="Contact Return Key"
              >
                <div className="keycap-btn">
                  <span className="keycap-letter">
                    <span className="led-dot" /> LET&apos;S TALK &crarr;
                  </span>
                  <span className="keycap-sub">AVAILABLE FOR HIRE</span>
                </div>
              </div>
            </div>

            {/* Credibility Ticker Strip */}
            <div className="credibility-strip">
              <div className="ticker-track">
                {[0, 1].map((dup) => (
                  <React.Fragment key={dup}>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">PYTHON PROGRAMMER &amp; BACKEND WEB DEVELOPER</span></div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">AAHA SOLUTIONS INTERN</span> (Contact &amp; Credential System)</div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">B.E. COMPUTER SCIENCE &amp; ENGINEERING</span> &bull; 8.6 CGPA</div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">CCNA CERTIFIED</span> &bull; Cisco Networking Academy</div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">1ST PLACE CODE DEBUGGING</span> &bull; NISCOM 2.0 &amp; IFET</div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">HACKERRANK GOLD STAR</span> &bull; Python Problem Solving</div>
                    <div className="ticker-item"><span className="dot">&bull;</span> <span className="accent">{PROJECTS.length} FEATURED PROJECTS</span> &bull; Web, mobile &amp; research</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about">
        <div className="con">
          <div className="sbadge">01. About Me</div>
          <h2 className="stitle">Engineering <span>Profile</span></h2>
          <div className="about-grid">
            <div className="fi">
              <div className="card about-card">
                <p className="about-text">
                  I build Python backends and the interfaces that use them. In DeepGuard, a forensic API checks an image’s provenance, metadata, and visual patterns. In VeriGram, a Django backend calls that API and shows its findings alongside the original post.
                </p>
                <p className="about-text">
                  I also build tools for learning. AI Study Room lets friends practice interviews together on Android. LeetCode Contest Validator reads a class roster from Excel, checks weekly contest participation, and exports the results from the phone.
                </p>
                <div className="fpills">
                  <span className="fpill" style={{ borderColor: "rgba(6,182,212,0.4)", color: "#22d3ee", background: "rgba(6,182,212,0.1)" }}>&#x26A1; Python Developer</span>
                  <span className="fpill" style={{ borderColor: "rgba(6,182,212,0.4)", color: "#22d3ee", background: "rgba(6,182,212,0.1)" }}>&#x26A1; Backend Developer</span>
                  <span className="fpill" style={{ borderColor: "rgba(6,182,212,0.4)", color: "#22d3ee", background: "rgba(6,182,212,0.1)" }}>&#x26A1; React + Django + MySQL</span>
                  <span className="fpill">Software Developer</span>
                  <span className="fpill">RESTful APIs &amp; Django REST</span>
                  <span className="fpill">MySQL &amp; Database Design</span>
                  <span className="fpill">AI / ML &amp; Deep Learning</span>
                  <span className="fpill">React Native &amp; Flutter</span>
                  <span className="fpill">Networking (CCNA)</span>
                </div>
              </div>
            </div>
            <div className="scards fi d1">
              <div className="card scard">
                <div className="scard-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="scard-v">8.6<span>/10</span></div>
                <div className="scard-l">CGPA<br />B.E. CSE (2023–2027)</div>
              </div>
              <div className="card scard">
                <div className="scard-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect width="18" height="18" x="3" y="3" rx="4" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="9" y1="21" x2="9" y2="9" />
                  </svg>
                </div>
                <div className="scard-v">{PROJECTS.length}</div>
                <div className="scard-l">Featured Projects<br />Web, Mobile &amp; AI/ML</div>
              </div>
              <div className="card scard">
                <div className="scard-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                </div>
                <div className="scard-v">4<span>x</span></div>
                <div className="scard-l">Podium Wins<br />Coding &amp; Debugging</div>
              </div>
              <div className="card scard">
                <div className="scard-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M6 6h10M6 10h10M6 14h6" />
                  </svg>
                </div>
                <div className="scard-v">6<span>+</span></div>
                <div className="scard-l">Certifications<br />CCNA, NPTEL &amp; HackerRank</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills">
        <div className="con">
          <div className="sbadge">02. Skills</div>
          <h2 className="stitle">Technical <span>Arsenal</span></h2>

          <div className="skills-highlight-banner fi">
            <div className="shb-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              CORE SPECIALTY
            </div>
            <div className="shb-content">
              <div className="shb-title">
                Backend Architecture, REST APIs &amp; <span>Full-Stack / AI Systems</span>
              </div>
              <div className="shb-desc">
                Designing clean, scalable backend services with Python, Django, Django REST Framework, MySQL, and PHP, paired with responsive React interfaces, Expo / React Native mobile apps, and deep learning computer vision pipelines.
              </div>
              <div className="shb-tags">
                <span className="shb-tag hl">&#x26A1; Python &amp; Django</span>
                <span className="shb-tag hl">&#x26A1; React &amp; MySQL</span>
                <span className="shb-tag hl">&#x26A1; RESTful APIs</span>
                <span className="shb-tag hl">&#x26A1; PHP &amp; Full-Stack</span>
                <span className="shb-tag">React Native (Expo)</span>
                <span className="shb-tag">Deep Learning &amp; PyTorch</span>
              </div>
            </div>
          </div>

          <div className="skills-grid">
            <div className="card sg fi">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                Programming Languages
              </div>
              <div className="stags">
                <span className="stag highlight">&#9889; Python</span>
                <span className="stag highlight">&#9889; JavaScript</span>
                <span className="stag">TypeScript</span>
                <span className="stag">C</span>
                <span className="stag">Java</span>
                <span className="stag">Dart</span>
              </div>
            </div>

            <div className="card sg fi d1">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                  </svg>
                </span>
                Backend &amp; Database
              </div>
              <div className="stags">
                <span className="stag highlight">&#9889; Django</span>
                <span className="stag highlight">&#9889; MySQL</span>
                <span className="stag highlight">&#9889; REST APIs</span>
                <span className="stag">Django REST Framework</span>
                <span className="stag">FastAPI</span>
                <span className="stag">Cloudflare Workers</span>
                <span className="stag">PHP</span>
                <span className="stag">Node.js</span>
                <span className="stag">MongoDB</span>
              </div>
            </div>

            <div className="card sg fi d2">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </span>
                Web &amp; Mobile Development
              </div>
              <div className="stags">
                <span className="stag">HTML</span>
                <span className="stag">CSS</span>
                <span className="stag">JavaScript</span>
                <span className="stag">React</span>
                <span className="stag">Next.js</span>
                <span className="stag">React Native (Expo)</span>
                <span className="stag">Flutter</span>
              </div>
            </div>

            <div className="card sg fi">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="m12 3 1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z" />
                  </svg>
                </span>
                AI, ML &amp; Computer Vision
              </div>
              <div className="stags">
                <span className="stag highlight">&#9889; Deep Learning</span>
                <span className="stag">PyTorch</span>
                <span className="stag">TensorFlow</span>
                <span className="stag">Computer Vision</span>
                <span className="stag">Semantic Communication</span>
                <span className="stag">Local LLMs (Ollama)</span>
              </div>
            </div>

            <div className="card sg fi d1">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                Networking &amp; Version Control
              </div>
              <div className="stags">
                <span className="stag highlight">&#9889; Git &amp; GitHub</span>
                <span className="stag">IPv4</span>
                <span className="stag">IPv6</span>
                <span className="stag">DNS</span>
                <span className="stag">DHCP</span>
              </div>
            </div>

            <div className="card sg fi d2">
              <div className="sg-title">
                <span className="sg-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.5-6.5-2.1 2.1m-8.8 8.8-2.1 2.1m0-13 2.1 2.1m8.8 8.8 2.1 2.1" />
                  </svg>
                </span>
                Tools &amp; Core Competencies
              </div>
              <div className="stags">
                <span className="stag">VS Code</span>
                <span className="stag">PyCharm</span>
                <span className="stag">XAMPP</span>
                <span className="stag">Problem Solving</span>
                <span className="stag">Logical Reasoning</span>
                <span className="stag">Debugging</span>
                <span className="stag">Analytical Thinking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience">
        <div className="con">
          <div className="sbadge">03. Journey</div>
          <h2 className="stitle">Professional <span>Experience</span></h2>
          <div className="timeline">
            <div className="titem fi">
              <div className="tdot" />
              <div className="card tcard">
                <div className="exp-hd">
                  <div>
                    <div className="exp-t">Web Developer Intern</div>
                    <div className="exp-c">AAHA Solutions, Pondicherry</div>
                  </div>
                  <span className="exp-dur">December 2024</span>
                </div>
                <ul className="exp-pts">
                  <li>Built a responsive Contact and Credential Management System using HTML, CSS, PHP, and MySQL.</li>
                  <li>Used Git for version control and collaborated on debugging and cross-browser testing.</li>
                  <li>Maintained project documentation and contributed to UI/UX improvements and responsive web development.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects">
        <div className="con">
          <div className="sbadge">04. Projects</div>
          <h2 className="stitle">Key <span>Projects &amp; Repositories</span></h2>
          <div className="fbar" role="group" aria-label="Project filters">
            <button
              className={`fbtn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => { playKeyClick(460); setActiveFilter("all"); }}
            >
              All Projects ({PROJECTS.length})
            </button>
            <button
              className={`fbtn ${activeFilter === "web" ? "active" : ""}`}
              onClick={() => { playKeyClick(460); setActiveFilter("web"); }}
              style={activeFilter !== "web" ? { borderColor: "rgba(6,182,212,0.5)", color: "#22d3ee" } : undefined}
            >
              &#x26A1; Web &amp; Full-Stack
            </button>
            <button
              className={`fbtn ${activeFilter === "ai" ? "active" : ""}`}
              onClick={() => { playKeyClick(460); setActiveFilter("ai"); }}
            >
              AI / ML &amp; Research
            </button>
            <button
              className={`fbtn ${activeFilter === "mobile" ? "active" : ""}`}
              onClick={() => { playKeyClick(460); setActiveFilter("mobile"); }}
            >
              Mobile Apps
            </button>
            <button
              className={`fbtn ${activeFilter === "iot" ? "active" : ""}`}
              onClick={() => { playKeyClick(460); setActiveFilter("iot"); }}
            >
              IoT &amp; Tools
            </button>
          </div>

          <div className="pgrid">
            {filteredProjects.map((proj, idx) => (
              <div key={proj.id} className={`card pcard fi v ${idx % 4 === 1 ? "d1" : idx % 4 === 2 ? "d2" : idx % 4 === 3 ? "d3" : ""}`}>
                <span className="pcat">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  {proj.badge}
                </span>
                <h3 className="ptitle">{proj.title}</h3>
                <p className="pdesc">{proj.description}</p>
                <div className="ttags">
                  {proj.tags.map((t) => (
                    <span key={t} className="ttag">{t}</span>
                  ))}
                </div>
                <div className="plinks">
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="ghbtn">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                      </svg>
                      GitHub &rarr;
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="ghbtn live">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      {proj.liveLabel || "Live Demo"} &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & CERTIFICATIONS SECTION */}
      <section id="achievements">
        <div className="con">
          <div className="sbadge">05. Achievements &amp; Certifications</div>
          <h2 className="stitle">Recognition, Hackathons &amp; <span>Credentials</span></h2>
          <div className="agrid">
            <div className="card acard fi">
              <div className="aicon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              </div>
              <div>
                <div className="atitle">1st Place &ndash; Coding &amp; Debugging Wins</div>
                <div className="adesc">
                  Secured 1st Place in Code Debugging at NISCOM 2.0 (Mailam Engineering College), 1st Place in Pixel Doodle at Techidoodle 2K25 (Sri Ramanujar Engineering College), and 1st Place in Code Relay &amp; Battle of Brains (IFET College of Engineering).
                </div>
                <div className="ttags" style={{ marginTop: "0.45rem" }}>
                  <span className="ttag">NISCOM 2.0</span>
                  <span className="ttag">Techidoodle 2K25</span>
                  <span className="ttag">IFET</span>
                </div>
              </div>
            </div>

            <div className="card acard fi d1">
              <div className="aicon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <div>
                <div className="atitle">2nd Place &ndash; Strobe 2K24 &amp; 24-Hour Hackathons</div>
                <div className="adesc">
                  Won 2nd Place in Code Debugging at Strobe 2K24 (Annamalai University) and participated in 24-hour hackathons including Hackoholics 5.0 (St. Joseph&apos;s Institute of Technology) and Hack-a-Tank 2.0 (SRM Valliammai Engineering College).
                </div>
                <div className="ttags" style={{ marginTop: "0.45rem" }}>
                  <span className="ttag">Strobe 2K24</span>
                  <span className="ttag">Hackoholics 5.0</span>
                  <span className="ttag">Hack-a-Tank 2.0</span>
                </div>
              </div>
            </div>

            <div className="card acard fi d2">
              <div className="aicon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <div className="atitle">HackerRank Gold Star &amp; Learning Streak</div>
                <div className="adesc">
                  Earned Gold Star in Python Problem Solving on HackerRank and maintained a 100-Day Learning Streak in Duolingo Japanese Learning.
                </div>
                <div className="ttags" style={{ marginTop: "0.45rem" }}>
                  <span className="ttag">HackerRank Gold Star</span>
                  <span className="ttag">100-Day Streak</span>
                </div>
              </div>
            </div>

            <div className="card acard fi d3">
              <div className="aicon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                  <path d="M6 6h10M6 10h10M6 14h6" />
                </svg>
              </div>
              <div>
                <div className="atitle">Industry &amp; Networking Certifications</div>
                <div className="adesc">
                  Cisco Certified Network Associate (CCNA) — Cisco Networking Academy (2024), Python Certification — HackerRank (Jan 10, 2025), and Problem Solving Certification — HackerRank (Oct 2, 2024).
                </div>
                <div className="ttags" style={{ marginTop: "0.45rem" }}>
                  <span className="ttag">CCNA 2024</span>
                  <span className="ttag">HackerRank Python</span>
                  <span className="ttag">Problem Solving</span>
                </div>
              </div>
            </div>

            <div className="card acard fi d4">
              <div className="aicon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div>
                <div className="atitle">NPTEL SWAYAM Elite Certifications (2025)</div>
                <div className="adesc">
                  Completed Programming in Java (Elite, 2025), Python for Data Science (Elite, 2025), and Cloud Computing (2025) through NPTEL SWAYAM.
                </div>
                <div className="ttags" style={{ marginTop: "0.45rem" }}>
                  <span className="ttag">Java (Elite)</span>
                  <span className="ttag">Python Data Science (Elite)</span>
                  <span className="ttag">Cloud Computing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education">
        <div className="con">
          <div className="sbadge">06. Education</div>
          <h2 className="stitle">Academic <span>Foundation</span></h2>
          <div className="edugrid">
            <div className="card educard fi">
              <div className="edu-em">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <div className="edu-deg">Bachelor of Engineering &ndash; Computer Science and Engineering</div>
                <div className="edu-col">IFET College of Engineering</div>
                <div className="edu-meta">
                  <span className="edu-mi">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    2023 &mdash; 2027
                  </span>
                  <span className="edu-mi">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    CGPA: 8.6
                  </span>
                </div>
              </div>
            </div>

            <div className="card educard fi d1">
              <div className="edu-em">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                  <path d="M6 6h10M6 10h10M6 14h6" />
                </svg>
              </div>
              <div>
                <div className="edu-deg">Higher Secondary Certificate (HSC)</div>
                <div className="edu-col">St. Joseph&apos;s Higher Secondary School, Cuddalore</div>
                <div className="edu-meta">
                  <span className="edu-mi">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    2021 &mdash; 2023
                  </span>
                  <span className="edu-mi">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Percentage: 83%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING PHILOSOPHY SECTION */}
      <section id="philosophy">
        <div className="con">
          <div className="philosophy-card fi">
            <div className="philosophy-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <path d="m12 6 4 6h-8l4-6Z" />
                <path d="m8 16 4-2 4 2" />
              </svg>
              Engineering Philosophy
            </div>
            <h2 className="philosophy-quote">
              &ldquo;Clean, maintainable, and <span className="highlight-text">efficient code</span>.&rdquo;
            </h2>
            <p className="philosophy-lead">
              Focused on building reliable backend architectures, RESTful APIs, and innovative AI/ML software solutions while continuously sharpening problem-solving, debugging, and system design skills.
            </p>
            <div className="philosophy-pillars">
              <div className="p-pillar">
                <div className="p-pillar-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
                  </svg>
                </div>
                <div className="p-pillar-title">Solid Backend Foundations</div>
                <div className="p-pillar-desc">
                  Designing structured RESTful APIs and relational schemas with Python, Django, MySQL, and PHP for dependable React full-stack integration.
                </div>
              </div>
              <div className="p-pillar">
                <div className="p-pillar-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div className="p-pillar-title">Debugging &amp; Problem Solving</div>
                <div className="p-pillar-desc">
                  Proven competitive debugging mindset — breaking down complex runtime and logic issues systematically under time pressure.
                </div>
              </div>
              <div className="p-pillar">
                <div className="p-pillar-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div className="p-pillar-title">End-to-End Shipping</div>
                <div className="p-pillar-desc">
                  From GitHub Pages web dashboards to EAS Android APKs and PyTorch research pipelines — shipping working software people can use.
                </div>
              </div>
            </div>
            <div className="philosophy-actions">
              <button type="button" className="btn-p" onClick={openResumeModal}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Preview My Resume
              </button>
              <a href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" download="Hari_Rajan_N_Resume.pdf" className="btn-o">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <polyline points="9 15 12 18 15 15" />
                </svg>
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact">
        <div className="con">
          <div className="sbadge">07. Contact</div>
          <h2 className="stitle">Let&apos;s <span>Connect</span></h2>
          <div className="cgrid">
            <div className="cinfo fi">
              <p className="cintro">
                Seeking opportunities as a Python Developer, Backend Developer, Software Developer, or Full Stack Developer. Interested in backend development, AI/ML, web technologies, APIs, and software engineering.
              </p>
              <div className="card citem">
                <div className="citem-icon-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="3" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <div className="citem-label">Email</div>
                  <a href="mailto:harirajan.n2005@gmail.com" className="citem-val" style={{ color: "var(--accent)", textDecoration: "none" }}>
                    harirajan.n2005@gmail.com
                  </a>
                </div>
              </div>
              <div className="card citem">
                <div className="citem-icon-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 5.18 2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.73 10.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="citem-label">Phone</div>
                  <a href="tel:+919342868079" className="citem-val" style={{ color: "var(--text)", textDecoration: "none" }}>
                    +91 9342868079
                  </a>
                </div>
              </div>
              <div className="card citem">
                <div className="citem-icon-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="citem-label">Location</div>
                  <div className="citem-val">Pondicherry, India</div>
                </div>
              </div>
              <div className="card citem">
                <div className="citem-icon-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <polyline points="9 15 12 18 15 15" />
                  </svg>
                </div>
                <div>
                  <div className="citem-label">Official Resume</div>
                  <a href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" download="Hari_Rajan_N_Resume.pdf" className="citem-val" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 700 }}>
                    Download Hari_Rajan_N_Resume.pdf &darr;
                  </a>
                </div>
              </div>
            </div>

            <div className="card cform fi d1">
              <form id="cf" onSubmit={handleContactSubmit} noValidate>
                <div className="fg">
                  <label htmlFor="cf-n" className="flabel">Your Name</label>
                  <input
                    type="text"
                    id="cf-n"
                    className={`finput ${cfErrors.name ? "err" : ""}`}
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    value={cfName}
                    onChange={(e) => setCfName(e.target.value)}
                  />
                  {cfErrors.name && <div className="ferr">{cfErrors.name}</div>}
                </div>
                <div className="fg">
                  <label htmlFor="cf-e" className="flabel">Email Address</label>
                  <input
                    type="email"
                    id="cf-e"
                    className={`finput ${cfErrors.email ? "err" : ""}`}
                    placeholder="alex@company.com"
                    autoComplete="email"
                    value={cfEmail}
                    onChange={(e) => setCfEmail(e.target.value)}
                  />
                  {cfErrors.email && <div className="ferr">{cfErrors.email}</div>}
                </div>
                <div className="fg">
                  <label htmlFor="cf-m" className="flabel">Message</label>
                  <textarea
                    id="cf-m"
                    className={`ftarea ${cfErrors.msg ? "err" : ""}`}
                    placeholder="Hi Hari, we have a Python / Backend / Full-Stack opportunity..."
                    value={cfMsg}
                    onChange={(e) => setCfMsg(e.target.value)}
                  />
                  {cfErrors.msg && <div className="ferr">{cfErrors.msg}</div>}
                </div>
                <button type="submit" className="btn-p fsub" disabled={sending}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  {sending ? "Transmitting..." : "Send Message"}
                </button>
                <div className={`smsg ${sentSuccess ? "show" : ""}`}>
                  &#x2713; Message received! I&apos;ll get back to you within 24 hours.
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* RESUME PREVIEW MODAL */}
      <div
        id="resume-modal"
        className={`resume-modal ${resumeOpen ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Resume Preview Modal"
        tabIndex={-1}
      >
        <div className="resume-modal-backdrop" onClick={closeResumeModal} />
        <div className="resume-modal-container">
          <div className="resume-modal-header">
            <div className="resume-modal-title-wrap">
              <div className="resume-modal-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Resume Console Preview
              </div>
              <h3 className="resume-modal-title">Hari Rajan N &mdash; Resume</h3>
              <span className="resume-modal-sub">Python Programmer &amp; Backend Web Developer &bull; B.E. CSE</span>
            </div>
            <div className="resume-modal-actions">
              <a href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" rel="noopener noreferrer" className="rm-btn rm-btn-secondary" title="Open in New Tab">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>Open Fullscreen</span>
              </a>
              <a href={process.env.NEXT_PUBLIC_RESUME_URL} download="Hari_Rajan_N_Resume.pdf" className="rm-btn rm-btn-primary" title="Download PDF">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download PDF</span>
              </a>
              <button type="button" className="rm-btn-close" onClick={closeResumeModal} aria-label="Close Resume Preview">
                &times;
              </button>
            </div>
          </div>

          <div className="resume-modal-body">
            {resumeOpen && (
              <iframe
                id="resume-frame"
                src={`${process.env.NEXT_PUBLIC_RESUME_URL}#toolbar=1&navpanes=0&scrollbar=1`}
                title="Hari Rajan N Resume Preview"
                className="resume-frame"
              />
            )}
            <div className="resume-fallback-bar">
              <a href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" rel="noopener noreferrer" className="fallback-link">Open full résumé (2 pages)</a>
              <span className="divider">&bull;</span>
              <a href="/resume-backend.pdf" target="_blank" rel="noopener noreferrer" className="fallback-link">One-page backend résumé</a>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="con">
          <div className="footer-in">
            <div className="fcopy">
              &copy; 2026 <span>Hari Rajan N</span>. Python Programmer &amp; Backend Web Developer &bull; The Portfolio Console.
            </div>
            <a
              href="#home"
              className="btt"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 15-6-6-6 6" />
              </svg>
              Back to Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
