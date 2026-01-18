import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Portfolio Website",
    description: "Modern portfolio built with Next.js",
    technologies: ["Next.js", "Tailwind", "TypeScript"],
    category: "fullstack",  
    githubUrl: "https://github.com/username/portfolio",
    liveUrl: "https://portfolio.com",
  },
  {
    id: "2",
    title: "API Project",
    description: "REST API with Node.js",
    technologies: ["Node.js", "Express", "MongoDB"],
    category: "backend", // ✅
    githubUrl: "https://github.com/username/api",
  },
];
