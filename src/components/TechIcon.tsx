import {
  siBootstrap, siC, siChartdotjs, siCplusplus, siCss, siDocker, siExpress, siFirebase, siFlutter, siGit,
  siGithub, siGraphql, siHtml5, siJavascript, siJsonwebtokens, siKotlin, siMongodb, siMui, siMysql,
  siNextdotjs, siNodedotjs, siOpencv, siPostgresql, siPostman, siPrisma, siPython, siPytorch, siReact,
  siScikitlearn, siSocketdotio, siTailwindcss, siTypescript, siVercel, siVite, siWebrtc, siGooglechrome,
  siFfmpeg,
} from "simple-icons";
import {
  Boxes, Brain, Cloud, Code2, GitBranch, Layers, Network, Puzzle, Repeat, ScanEye, ServerCog, ShieldCheck,
  Users, Workflow, Zap,
} from "lucide-react";
import type { ComponentType } from "react";

type SimpleIcon = { path: string; hex: string; title: string };

const brand: Record<string, SimpleIcon> = {
  "HTML5": siHtml5, "CSS3": siCss, "CSS": siCss, "JavaScript": siJavascript, "TypeScript": siTypescript,
  "React.js": siReact, "React": siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss,
  "Material UI": siMui, "Bootstrap": siBootstrap, "Node.js": siNodedotjs, "Express.js": siExpress,
  "GraphQL": siGraphql, "JWT": siJsonwebtokens, "Socket.io": siSocketdotio, "WebRTC": siWebrtc,
  "PostgreSQL": siPostgresql, "MySQL": siMysql, "MongoDB": siMongodb, "Firebase": siFirebase,
  "Prisma ORM": siPrisma, "Docker": siDocker, "Git": siGit, "GitHub": siGithub, "Postman": siPostman,
  "Vercel": siVercel, "Flutter": siFlutter, "Kotlin (learning)": siKotlin, "Python": siPython, "C": siC,
  "C++": siCplusplus, "PyTorch": siPytorch, "OpenCV": siOpencv, "Scikit-learn": siScikitlearn,
  "Recharts": siChartdotjs, "Vite": siVite, "Chrome Extension": siGooglechrome, "FFmpeg": siFfmpeg,
};

const generic: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  "REST APIs": Network, "RBAC": ShieldCheck, "AWS (EC2)": Cloud, "AWS": Cloud, "CI/CD": Repeat,
  "VS Code": Code2, "Data Structures & Algorithms": Boxes, "Object-Oriented Programming": Layers,
  "System Design": ServerCog, "UI/UX Design": Puzzle, "Problem Solving": Brain, "Agile / Scrum": Users,
  "Agile": Users, "SSE": Zap, "EfficientNetB0": Brain, "CNN": Brain, "HOG": ScanEye, "GLCM": ScanEye,
  "LBP": ScanEye, "CryptoJS": ShieldCheck, "Real-time": Workflow,
};

/** Monochrome by default (inherits currentColor); brand colour on hover via CSS var. */
export function TechIcon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  const b = brand[name];
  if (b) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        className={className}
      >
        <path d={b.path} />
      </svg>
    );
  }
  const G = generic[name] ?? GitBranch;
  return <G size={size} className={className} aria-hidden="true" />;
}

export function brandHex(name: string) {
  return brand[name]?.hex;
}
