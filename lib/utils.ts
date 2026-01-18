export const categories = ["all", "fullstack", "frontend", "backend", "mobile"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: Exclude<Category, "all">;
  githubUrl: string;
  liveUrl?: string;
};

 
export function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export const SKILLS = [
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "TypeScript", level: 80, category: "frontend" },
  { name: "React", level: 85, category: "frontend" },
  { name: "Next.js", level: 80, category: "frontend" },
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express", level: 75, category: "backend" },
  { name: "MongoDB", level: 70, category: "database" },
  { name: "MySQL", level: 70, category: "database" },
  { name: "Docker", level: 60, category: "tool" },
  { name: "Git", level: 85, category: "tool" },
];



export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Portfolio Website",
    description: "A modern portfolio built with Next.js & Tailwind.",
    technologies: ["Next.js", "Tailwind", "TypeScript"],
    category: "fullstack",
    githubUrl: "https://github.com/username/portfolio",
    liveUrl: "https://portfolio.com",
  },
  {
    id: "2",
    title: "E-commerce API",
    description: "REST API using Node.js + Express + MongoDB.",
    technologies: ["Node.js", "Express", "MongoDB"],
    category: "backend",
    githubUrl: "https://github.com/username/api",
  },
  {
    id: "3",
    title: "Landing Page",
    description: "Responsive landing page with animations.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "frontend",
    githubUrl: "https://github.com/username/landing",
    liveUrl: "https://landing.com",
  },
];
