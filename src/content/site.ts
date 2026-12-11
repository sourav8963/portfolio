export const site = {
  name: "Sourav Kumar",
  initials: "SK",
  role: "Full Stack Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iamsourav.vercel.app",
  location: "Ranchi, India",
  email: "sourav12729@gmail.com",
  resume: "/resume.pdf",
  availability: "Open to full-time remote internships",
  headline: "Building Digital Experiences That Make an Impact.",
  intro:
    "I'm Sourav Kumar, a Full Stack Developer passionate about building scalable applications, solving real-world problems, and transforming ideas into meaningful digital products.",
  description:
    "Sourav Kumar — Full Stack Developer (B.Tech CSE, BIT Mesra). React, Next.js, Node.js, Express, TypeScript, PostgreSQL and MongoDB. Projects, case studies, blog and contact.",
  socials: {
    github: "https://github.com/sourav8963",
    githubUser: "sourav8963",
    linkedin: "https://www.linkedin.com/in/SouravKumar",
  },
} as const;

export const navLinks = [
  { href: "/#home", label: "Home", id: "home" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#skills", label: "Skills", id: "skills" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/blog", label: "Blog", id: "blog" },
  { href: "/#contact", label: "Contact", id: "contact" },
] as const;

export const about = {
  paragraphs: [
    "I build web apps end to end: React and Next.js up front, Node.js and Express behind them, PostgreSQL and MongoDB underneath.",
  ],
  focus: ["Real-time (Socket.io, WebRTC)", "REST APIs", "Auth & RBAC", "Database design", "Performance"],
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Birla Institute of Technology, Mesra",
    period: "Aug 2023 – Jul 2027",
    coursework: [
      "Data Structures",
      "Analysis of Algorithms",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Machine Learning",
    ],
  },
  goal: "Seeking a full-time, fully remote Software Engineering / Full Stack internship where I can ship production features on a real product team.",
} as const;
