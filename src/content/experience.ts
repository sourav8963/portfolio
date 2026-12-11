export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  stack: string[];
  project?: { name: string; href: string };
  /** Path under /public. Leave undefined until the real certificate is added. */
  certificate?: string;
};

export const experience: Experience[] = [
  {
    company: "Unified Mentor",
    role: "Fullstack Developer Intern",
    period: "Apr 2026 – Jun 2026",
    location: "Remote",
    summary:
      "Full-stack internship building modern web applications: frontend and backend features, API integration, and a real-world collaboration platform.",
    points: [
      "Shipped full-stack features on two cross-platform products (Flutter, React.js, Node.js, AWS) in an Agile team, from sprint planning to production.",
      "Built and maintained REST APIs integrated with AWS services, keeping data flow reliable across both apps.",
    ],
    stack: ["React.js", "Node.js", "Flutter", "AWS", "REST APIs", "Agile"],
    project: { name: "CollabSphere", href: "/projects/collabsphere" },
    // certificate: "/certificates/unified-mentor.pdf",
  },
];

export const education = [
  {
    school: "Birla Institute of Technology, Mesra",
    degree: "B.Tech — Computer Science & Engineering",
    period: "Aug 2023 – Jul 2027",
    detail:
      "Coursework: Data Structures, Analysis of Algorithms, Operating Systems, DBMS, Computer Networks, Machine Learning.",
  },
  {
    school: "Pitts Modern School, Bokaro",
    degree: "Senior Secondary (CS, Maths, Physics, Chemistry)",
    period: "Apr 2021 – May 2023",
    detail: "86.5% in Class 10 and 80% in Class 12.",
  },
];
