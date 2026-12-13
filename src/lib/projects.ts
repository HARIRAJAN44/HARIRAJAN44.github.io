export type ProjectCategory = "all" | "ai" | "web" | "mobile" | "iot";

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

const catalog: ProjectItem[] = [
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

const leadProjects = ["p-deepguard", "p-ccms", "p-leetcode-monitor"];
export const PROJECTS = [
  ...leadProjects.map(id => catalog.find(project => project.id === id)!),
  ...catalog.filter(project => !leadProjects.includes(project.id)),
];

const labelNames: Record<string, string> = {
  "p-ccms": "Keystone CCMS", "p-leetcode-monitor": "Academy Monitor",
  "p-deepfake": "DeepFake Detection",
  "p-rotating-display": "Rotating Display", "p-leetcode-validator": "Contest Validator",
  "p-audit": "Audit Analytics", "p-easydrop": "Easy Drop",
};

export function diskTitle(project: ProjectItem) {
  return labelNames[project.id] ?? project.title.split(" — ")[0];
}

export const projectScreens: Record<string, string> = {
  "p-deepguard": "deepguard", "p-ccms": "keystone", "p-leetcode-monitor": "leetcode",
  "p-verigram": "verigram", "p-ai-study-room": "studyroom", "p-interview-ai": "interview",
  "p-indiafreelancing": "freelancing", "p-easydrop": "easydrop", "p-autopush": "autopush",
};
