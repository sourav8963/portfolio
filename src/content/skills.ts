export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  layer: "client" | "api" | "data" | "ops" | "core";
  skills: string[];
};

/** Sourced from the Dec 2026 resume. No proficiency percentages, by design. */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Component-driven, responsive interfaces.",
    layer: "client",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs, server-side logic and auth.",
    layer: "api",
    skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT", "RBAC", "Socket.io", "WebRTC"],
  },
  {
    id: "database",
    title: "Databases",
    blurb: "SQL and NoSQL data modelling.",
    layer: "data",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Prisma ORM"],
  },
  {
    id: "tools",
    title: "Cloud & Tools",
    blurb: "Shipping and running it.",
    layer: "ops",
    skills: ["AWS (EC2)", "Docker", "CI/CD", "Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
  {
    id: "mobile",
    title: "Mobile & Languages",
    blurb: "Beyond the browser.",
    layer: "core",
    skills: ["Flutter", "Kotlin (learning)", "Python", "C", "C++"],
  },
  {
    id: "other",
    title: "Foundations",
    blurb: "How I approach problems.",
    layer: "core",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "UI/UX Design",
      "Problem Solving",
      "Agile / Scrum",
    ],
  },
];
