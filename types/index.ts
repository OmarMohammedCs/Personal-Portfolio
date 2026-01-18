 
export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
    category: 'fullstack' | 'frontend' | 'backend' | 'mobile';
  }
  
  export interface Skill {
    id: string;
    name: string;
    category: 'backend' | 'frontend' | 'database' | 'tool';
    level: number; // 1-100
    icon?: string;
  }
  
  export interface Experience {
    id: string;
    title: string;
    company: string;
    period: string;
    description: string[];
    technologies: string[];
  }