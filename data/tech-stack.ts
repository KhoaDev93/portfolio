import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiJavascript,
  SiGit,
  SiFigma,
  SiDocker,
  SiGraphql,
  SiVercel,
  SiFramer,
} from "react-icons/si";

export interface TechItem {
  name: string;
  icon: IconType;
  /** Brand color applied on hover. */
  color: string;
}

export const techStack: readonly TechItem[] = [
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "Framer Motion", icon: SiFramer, color: "#e2e8f0" },
  { name: "GraphQL", icon: SiGraphql, color: "#e10098" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "Figma", icon: SiFigma, color: "#f24e1e" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
] as const;
